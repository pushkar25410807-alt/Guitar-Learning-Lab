# Export the posed teacher as an app-ready glTF: rest pose + rig, baked albedo colours, wrist morph targets,
# static attachments parented to bones, and a JSON with the seated pose / guitar frame (three.js coordinates).
import bpy, json, os, math, numpy as np
from mathutils import Vector, Matrix, Quaternion
OUT = cfg["export"]; os.makedirs(OUT, exist_ok=True)
def to3(v): return [v[0], v[2], -v[1]]                     # Blender Z-up -> three.js Y-up
info = {}
# ---- seated data recorded from the posed scene
G_ = GT
info["guitar"] = {"u": to3(G_["u"]), "v": to3(G_["v"]), "w": to3(G_["w"]), "origin": to3(G_["G"](cfg.get("g_origin_u", 0.13), 0, -0.01))}
info["seat"] = {"thigh": cfg.get("thigh", 88), "knee": cfg.get("knee", 86), "spread": cfg.get("spread", 1)}
def W(name, end="head"):
    pb = rig.pose.bones[name]; return rig.matrix_world @ (pb.head if end == "head" else pb.tail)
info["feet_y"] = min(W("foot.R")[2], W("foot.L")[2]) - 0.075
info["H"] = float(H)
# ---- remove props created by the posing step, reset to rest pose
for o in list(bpy.data.objects):
    if o.name in PROPS and not o.name.startswith("strap"): bpy.data.objects.remove(o, do_unlink=True)
for pb in rig.pose.bones:
    for c in list(pb.constraints): pb.constraints.remove(c)
    pb.matrix_basis = Matrix.Identity(4)
bpy.context.view_layer.update()
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 1
# ---- helpers
def bake_albedo(obj, img_name, res, target='IMAGE_TEXTURES'):
    for x_ in [y for y in bpy.data.objects if y]: x_.select_set(False)
    obj.select_set(True); bpy.context.view_layer.objects.active = obj
    img = None
    if target == 'IMAGE_TEXTURES':
        img = bpy.data.images.new(img_name, res, res, alpha=False)
        for m in obj.data.materials:
            if not m or not m.use_nodes: continue
            n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = img; m.node_tree.nodes.active = n; n.select = True
    else:
        if "bakecol" not in obj.data.color_attributes: obj.data.color_attributes.new("bakecol", 'BYTE_COLOR', 'POINT')
        obj.data.color_attributes.active_color = obj.data.color_attributes["bakecol"]
    sc.render.bake.target = target; sc.render.bake.use_pass_direct = False; sc.render.bake.use_pass_indirect = False; sc.render.bake.use_pass_color = True
    sc.render.bake.margin = 6
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, use_clear=True)
    return img
def bake_normal(obj, img_name, res):
    for x_ in [y for y in bpy.data.objects if y]: x_.select_set(False)
    obj.select_set(True); bpy.context.view_layer.objects.active = obj
    img = bpy.data.images.new(img_name, res, res, alpha=False); img.colorspace_settings.name = 'Non-Color'
    for m in obj.data.materials:
        if not m or not m.use_nodes: continue
        nn = m.node_tree.nodes.new("ShaderNodeTexImage"); nn.image = img; m.node_tree.nodes.active = nn; nn.select = True
    sc.render.bake.target = 'IMAGE_TEXTURES'; sc.render.bake.normal_space = 'TANGENT'; sc.render.bake.margin = 6
    bpy.ops.object.bake(type='NORMAL', use_clear=True)
    return img
def add_normal(m, img, strength=1.0):
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]; t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
    try: img.colorspace_settings.name = 'Non-Color'
    except Exception: pass
    nm_ = nt.nodes.new("ShaderNodeNormalMap"); nm_.inputs["Strength"].default_value = strength
    nt.links.new(t.outputs["Color"], nm_.inputs["Color"]); nt.links.new(nm_.outputs["Normal"], b.inputs["Normal"])
SPLIT = []
def simple_mat(name, img=None, color=(0.8, 0.8, 0.8), rough=0.7, metal=0.0, alpha_img=False, vcol=None, vcol_mul=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
        if vcol_mul:   # texture x vertex colour (glTF: baseColorTexture with COLOR_0)
            c = nt.nodes.new("ShaderNodeVertexColor"); c.layer_name = vcol_mul
            mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
            mi = [i for i in mx.inputs if i.type == 'RGBA']; mo = [x for x in mx.outputs if x.type == 'RGBA']
            nt.links.new(t.outputs["Color"], mi[0]); nt.links.new(c.outputs["Color"], mi[1]); nt.links.new(mo[0], b.inputs["Base Color"])
        else: nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        if alpha_img: nt.links.new(t.outputs["Alpha"], b.inputs["Alpha"]); m.blend_method = 'CLIP' if hasattr(m, "blend_method") else None
    elif vcol:
        c = nt.nodes.new("ShaderNodeVertexColor"); c.layer_name = vcol; nt.links.new(c.outputs["Color"], b.inputs["Base Color"])
    else:
        b.inputs["Base Color"].default_value = (*color, 1)
    return m
def first_image(mat):
    def walk(nt):
        for n in nt.nodes:
            if n.type == 'TEX_IMAGE' and n.image and "normal" not in n.image.name.lower() and "_ao" not in n.image.name.lower(): return n.image
            if n.type == 'GROUP' and n.node_tree:
                r = walk(n.node_tree)
                if r: return r
    return walk(mat.node_tree) if mat and mat.use_nodes else None
def tinted_alpha_image(src, hexc, res, name):
    tmp = src.copy()
    if tmp.size[0] > res: tmp.scale(res, res)
    im = bpy.data.images.new(name, tmp.size[0], tmp.size[1], alpha=True); im.pixels[:] = tmp.pixels[:]
    px = np.array(im.pixels[:]).reshape(-1, 4); c = lin(hexc)
    px[:, :3] = px[:, :3] * np.array(c) / max(1e-3, px[:, :3][px[:, 3] > 0.5].mean() if (px[:, 3] > 0.5).any() else 1)
    px[:, :3] = np.clip(px[:, :3], 0, 1); im.pixels[:] = px.ravel().tolist(); im.pack(); return im
def grey_alpha_image(src, HOx, res, name):
    """strand detail only: the source brightness, lifted like the render shader, colour comes from the vertex colours"""
    tmp = src.copy()
    if tmp.size[0] > res: tmp.scale(res, res)
    im = bpy.data.images.new(name, tmp.size[0], tmp.size[1], alpha=True); im.pixels[:] = tmp.pixels[:]
    px = np.array(im.pixels[:]).reshape(-1, 4); L = px[:, :3].mean(1)
    if HOx.get("lmax"): g = 0.55 + np.clip(L / HOx["lmax"], 0, 1) * 0.6
    else: g = L * HOx.get("lift", 2.2)
    g = np.clip(g / 1.1, 0, 1); px[:, 0] = g; px[:, 1] = g; px[:, 2] = g
    im.pixels[:] = px.ravel().tolist(); im.pack(); return im
if h.data.shape_keys:
    for k in h.data.shape_keys.key_blocks:
        if k.name.startswith("wristfix"): k.value = 0.0
# ---- body: keep original index for mapping the wrist morphs through the mask
oi = h.data.attributes.new("oidx", 'INT', 'POINT'); oi.data.foreach_set("value", list(range(len(h.data.vertices))))
skinned = [h] + [o for o in bpy.data.objects if o.type == 'MESH' and o is not h and any(m.type == 'ARMATURE' for m in o.modifiers) and not o.hide_render]
def bake_mesh(o):
    mods = [(m, m.show_viewport) for m in o.modifiers]
    for m, _ in mods:
        if m.type in ('ARMATURE', 'SUBSURF'): m.show_viewport = False
    bpy.context.view_layer.update()
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
    me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=bpy.context.evaluated_depsgraph_get())
    for m, s_ in mods: m.show_viewport = s_
    n = bpy.data.objects.new(o.name + "_x", me); bpy.context.collection.objects.link(n)
    for g in o.vertex_groups: n.vertex_groups.new(name=g.name)
    return n
exported = []
for o in skinned:
    n = bake_mesh(o); n["src"] = o.name; exported.append((o, n))
# ---- face morphs for lip sync and blinks: MPFB expression units as shape keys (value 0), eyelashes refitted for the blinks
from bl_ext.user_default.mpfb.services.targetservice import TargetService as _TS
from bl_ext.user_default.mpfb.services.clothesservice import ClothesService as _CS
UNITS = cfg.get("face_units", {"vis_pursing": "mouth-pursing", "vis_protusion": "mouth-protusion", "vis_compression": "mouth-compression",
                                "vis_puller": "mouth-corner-puller", "vis_retraction": "mouth-retraction", "vis_eversion": "mouth-eversion",
                                "blink_L": "eye-left-closure", "blink_R": "eye-right-closure"})
_TU = os.path.join(T, "expression", "units", "caucasian")
_lash = [(o, n) for o, n in exported if "eyelash" in o.name.lower()]
LASH_D = {}
for kn, unit in UNITS.items():
    sk = _TS.load_target(h, os.path.join(_TU, unit + ".target.gz"), weight=0.0, name=kn)
    if kn.startswith("blink") and _lash:
        for lo, ln in _lash:
            c0 = np.zeros(len(lo.data.vertices) * 3); lo.data.vertices.foreach_get("co", c0)
            sk.value = 1.0; bpy.context.view_layer.update()
            try:
                from bl_ext.user_default.mpfb.entities.clothes.mhclo import Mhclo as _Mh
                _mh = _Mh(); _mh.load(os.path.join("/tmp/mhassets/ex", AS["eyelashes"])); _mh.clothes = lo
                _CS.fit_clothes_to_human(lo, h, _mh, set_parent=False)
                c1 = np.zeros(len(lo.data.vertices) * 3); lo.data.vertices.foreach_get("co", c1)
                LASH_D[(ln.name, kn)] = (c1 - c0).reshape(-1, 3)
            except Exception as e: print("lash refit failed", e)
            sk.value = 0.0; bpy.context.view_layer.update()
            lo.data.vertices.foreach_set("co", c0); lo.data.update()
print("FACE UNITS", list(UNITS), "lash deltas", len(LASH_D))
# wrist morph targets on the body
bodyx = [n for o, n in exported if o is h][0]
kb = h.data.shape_keys.key_blocks if h.data.shape_keys else {}
if "wristfix_L" in kb:
    base = kb["Basis"]; idx = np.zeros(len(bodyx.data.vertices), dtype=np.int64); bodyx.data.attributes["oidx"].data.foreach_get("value", idx)
    bodyx.shape_key_add(name="Basis")
    for kn in ("wristfix_L", "wristfix_R"):
        k = bodyx.shape_key_add(name=kn, from_mix=False)
        co = np.zeros(len(bodyx.data.vertices) * 3); k.data.foreach_get("co", co); co = co.reshape(-1, 3)
        src = np.array([kb[kn].data[i].co - base.data[i].co for i in range(len(base.data))])
        co += src[idx] * cfg.get("wristfix_amt", 1.5) / max(1e-6, 1.0)
        k.data.foreach_set("co", co.ravel()); k.value = 0
    for kn in UNITS:
        k = bodyx.shape_key_add(name=kn, from_mix=False)
        co = np.zeros(len(bodyx.data.vertices) * 3); k.data.foreach_get("co", co); co = co.reshape(-1, 3)
        src = np.array([kb[kn].data[i].co - base.data[i].co for i in range(len(base.data))])
        co += src[idx]; k.data.foreach_set("co", co.ravel()); k.value = 0
for (lname, kn), d in LASH_D.items():
    ln = bpy.data.objects[lname]
    if not ln.data.shape_keys: ln.shape_key_add(name="Basis")
    k = ln.shape_key_add(name=kn, from_mix=False)
    co = np.zeros(len(ln.data.vertices) * 3); k.data.foreach_get("co", co); co = co.reshape(-1, 3)
    if len(d) == len(co): co += d
    k.data.foreach_set("co", co.ravel()); k.value = 0
# ---- materials: bake colours
for o, n in exported:
    nm = o.name.lower()
    if any(k in nm for k in ("hair", "eyebrow", "eyelash")):
        src = first_image(o.data.materials[0]) if o.data.materials else None
        tint = AS.get("hairtint") if "hair" in nm else AS.get("eyebrowstint", "5a5048") if "eyebrow" in nm else "2a2420"
        HOx = AS.get("hairombre") if "hair" in nm else None
        if HOx and src:
            im = grey_alpha_image(src, HOx, cfg.get("hair_res", 1024), n.name + "_c")
            rzh = np.zeros(len(n.data.vertices))
            if "restz" in n.data.attributes: n.data.attributes["restz"].data.foreach_get("value", rzh)
            t_ = np.clip((rzh - HOx["z0"] * H) / max(1e-4, (HOx["z1"] - HOx["z0"]) * H), 0, 1); t_ = t_ * t_ * (3 - 2 * t_)
            cb_, ct_ = np.array(lin(HOx["bottom"])), np.array(lin(HOx["top"]))
            vc = cb_[None, :] * (1 - t_[:, None]) + ct_[None, :] * t_[:, None]
            ca = n.data.color_attributes.new("haircol", 'FLOAT_COLOR', 'POINT')
            ca.data.foreach_set("color", np.concatenate([vc, np.ones((len(vc), 1))], 1).ravel())
            mt = simple_mat(n.name + "_m", im, alpha_img=True, rough=0.55, vcol_mul="haircol")
        else:
            im = tinted_alpha_image(src, tint, 512, n.name + "_c") if src else None
            mt = simple_mat(n.name + "_m", im, alpha_img=True, rough=0.55)
    elif nm.startswith("jacket"):
        # camel fabric with the darker rolled cuffs as vertex colours; inner faces keep a dark lining
        base = np.array(lin(cfg["jacket"]["color"])); cb = np.zeros(len(n.data.vertices))
        if "cuffband" in n.data.attributes: n.data.attributes["cuffband"].data.foreach_get("value", cb)
        col = n.data.color_attributes.new("bakecol", 'FLOAT_COLOR', 'POINT')
        fac = 1 - (1 - cfg["jacket"].get("cuffdark", 0.7)) * (cb > 0.3)
        cols = np.concatenate([base[None, :] * fac[:, None], np.ones((len(cb), 1))], 1)
        col.data.foreach_set("color", cols.ravel())
        mats = [simple_mat(n.name + "_m", vcol="bakecol", rough=0.85), simple_mat(n.name + "_lining", color=lin("2a2522"), rough=0.8)]
        n.data.materials.clear(); [n.data.materials.append(m_) for m_ in mats]
        mt = None
    elif "teeth" in nm:
        mt = simple_mat(n.name + "_m", color=lin("e9e2d4"), rough=0.3)
    elif "suit" in nm:
        mt = None; SPLIT.append((o, n))
    else:
        res = cfg.get("body_res", 2048) if o is h else 512
        img = bake_albedo(o, n.name + "_c", res)
        mt = simple_mat(n.name + "_m", img, rough=0.55 if o is h else 0.8)
        if o is h and cfg.get("body_normal", True):
            try:
                nimg = bake_normal(o, n.name + "_n", 1024); add_normal(mt, nimg, 0.6)
            except Exception as e: print("normal bake failed", e)
    if mt:
        n.data.materials.clear(); n.data.materials.append(mt)
        for p in n.data.polygons: p.material_index = 0
# ---- outfit: split into tee and jeans by texture colour; jeans keep the original denim, tee becomes plain white with a print decal
import bmesh
EXTRA = []
_split_ids = {id(n) for _, n in SPLIT}
exported = [(o, n) for o, n in exported if id(n) not in _split_ids]
def load_px(img, maxres=1024, name=None):
    tmp = img.copy()
    if tmp.size[0] > maxres: tmp.scale(maxres, maxres)
    im = bpy.data.images.new(name or (img.name + "_s"), tmp.size[0], tmp.size[1], alpha=True); im.pixels[:] = tmp.pixels[:]; im.pack()
    w_, h_ = im.size; px = np.array(im.pixels[:], dtype=np.float32).reshape(h_, w_, 4); return px, im
for o, n in SPLIT:
    src = first_image(o.data.materials[0]); px, small = load_px(src, 1024); H_, W_ = px.shape[:2]
    nrm_src = next((i for i in bpy.data.images if i.name.lower().startswith(src.name.lower().split("_diffuse")[0]) and "normal" in i.name.lower()), None)
    if nrm_src is None:
        p_ = os.path.join(os.path.dirname(bpy.path.abspath(src.filepath)), os.path.basename(src.filepath).replace("_diffuse", "_normal"))
        nrm_src = bpy.data.images.load(p_) if os.path.exists(p_) else None
    me = n.data; uvl = me.uv_layers.active.data
    rz = np.zeros(len(me.vertices)); me.attributes["restz"].data.foreach_get("value", rz)
    tee_faces = []
    def samp(uv): return px[min(H_ - 1, max(0, int(uv[1] * H_))), min(W_ - 1, max(0, int(uv[0] * W_)))][:3]
    for p in me.polygons:
        uvs = [np.array(uvl[li].uv[:]) for li in p.loop_indices]; cen = np.mean(uvs, axis=0)
        pts = [cen] + [cen * 0.5 + u * 0.5 for u in uvs]
        c = np.mean([samp(u) for u in pts], axis=0); sat = c.max() - c.min()
        tee_faces.append(bool(sat < 0.07 and c.mean() > 0.55 and not (c[2] - c[0] > 0.04)))
    # neighbours vote, to remove stray faces
    adj = {}
    ek = {}
    for p in me.polygons:
        for e in p.edge_keys: ek.setdefault(e, []).append(p.index)
    for fl in ek.values():
        for a in fl:
            adj.setdefault(a, set()).update(x for x in fl if x != a)
    for _ in range(2):
        nt_ = list(tee_faces)
        for i in range(len(tee_faces)):
            nb = adj.get(i, ());
            if len(nb) >= 2:
                k = sum(tee_faces[j] for j in nb)
                if k >= len(nb) - 0 and not tee_faces[i]: nt_[i] = True
                if k == 0 and tee_faces[i]: nt_[i] = False
        tee_faces = nt_
    tee_faces = np.array(tee_faces)
    zc = cfg.get("tee_cut", 0.565) * H
    if cfg.get("waist_straight"):  # one straight waistline: everything above the cut is tee, everything below is denim
        _fzc = np.array([np.mean([rz[v] for v in p.vertices]) for p in me.polygons])
        _hi = _fzc >= zc; _was = tee_faces.copy(); tee_faces = _hi | (tee_faces & ~_hi)
    def make_part(name, keep_fn, mat, srcobj=None):
        srcobj = srcobj or n
        x = srcobj.copy(); x.data = srcobj.data.copy(); x.name = name; bpy.context.collection.objects.link(x)
        bm = bmesh.new(); bm.from_mesh(x.data); bm.faces.ensure_lookup_table()
        dele = [f for f in bm.faces if not keep_fn(f.index, f)]
        bmesh.ops.delete(bm, geom=dele, context='FACES'); bm.to_mesh(x.data); bm.free()
        x.data.materials.clear(); x.data.materials.append(mat)
        for p in x.data.polygons: p.material_index = 0
        return x
    fz = lambda f: np.mean([rz[v.index] for v in f.verts])
    jimg = small
    jm = simple_mat("jeans_m", jimg, rough=0.85)
    tm = simple_mat("tee_m", color=lin(AS.get("uppercolor", "f2f0ec")), rough=0.9)
    if nrm_src:
        _, nsm = load_px(nrm_src, 1024, "outfit_n"); nsm.colorspace_settings.name = 'Non-Color'
        add_normal(jm, nsm, 0.8); add_normal(tm, nsm, 0.6)
    # tee faces that become denim (below the waist cut) take their texture from the nearest real denim face
    _cen = np.array([p.center[:] for p in me.polygons]); _uvc = np.array([np.mean([uvl[li].uv[:] for li in p.loop_indices], axis=0) for p in me.polygons])
    _den = np.where(~tee_faces)[0]
    for p in me.polygons:
        if tee_faces[p.index] and np.mean([rz[v] for v in p.vertices]) < zc:
            j = _den[np.argmin(((_cen[_den] - _cen[p.index]) ** 2).sum(1))]
            for li in p.loop_indices:
                uvl[li].uv = tuple(_uvc[j] + (np.array(uvl[li].uv[:]) - _uvc[p.index]) * 0.3)
    jeans = make_part("jeans", lambda i, f: (not tee_faces[i]) or fz(f) < zc, jm)  # straight waistline: tee faces below the cut become denim
    tee = make_part("tee", lambda i, f: tee_faces[i] and fz(f) >= zc, tm)
    # tuck the tee into the jeans: its lowest band slides just inside the waistband (no overlap flicker, clean line)
    tz = np.zeros(len(tee.data.vertices)); tee.data.attributes["restz"].data.foreach_get("value", tz)
    bm = bmesh.new(); bm.from_mesh(tee.data); bm.normal_update(); bm.verts.ensure_lookup_table()
    top = cfg.get("tuck_top", 0.585) * H
    for v in bm.verts:
        z_ = tz[v.index]
        if z_ < top: v.co -= v.normal * min(1.0, (top - z_) / 0.02) * cfg.get("tuck_depth", 0.007)
    bm.to_mesh(tee.data); bm.free()
    EXTRA += [(o, jeans), (o, tee)]
    # print decal: front chest faces of the tee, lifted 2 mm, with a front-projected UV
    TPx = AS.get("teeprint")
    if TPx:
        x0, x1, z0, z1 = TPx["rect"]; ybd = float(P[bodyidx][(P[bodyidx, 2] > 0.6 * H) & (P[bodyidx, 2] < 0.8 * H), 1].mean())
        rx = np.zeros(len(tee.data.vertices)); ry = np.zeros(len(tee.data.vertices)); rz2 = np.zeros(len(tee.data.vertices))
        tee.data.attributes["restx"].data.foreach_get("value", rx); tee.data.attributes["resty"].data.foreach_get("value", ry); tee.data.attributes["restz"].data.foreach_get("value", rz2)
        pad = 0.01
        def inrect(i, f):
            vs = [v.index for v in f.verts]
            return all(x0 - pad <= rx[j] <= x1 + pad and z0 * H - pad <= rz2[j] <= z1 * H + pad and ry[j] < ybd for j in vs)
        dimg = bpy.data.images.load(TPx["img"]); dimg.name = "teeprint"
        dm = simple_mat("print_m", dimg, alpha_img=True, rough=0.9)
        dec = make_part("teeprint", inrect, dm, tee)
        bm = bmesh.new(); bm.from_mesh(dec.data); bm.normal_update()
        for v in bm.verts: v.co += v.normal * 0.0022
        bm.to_mesh(dec.data); bm.free()
        while dec.data.uv_layers: dec.data.uv_layers.remove(dec.data.uv_layers[0])
        uv = dec.data.uv_layers.new(name="print")
        drx = np.zeros(len(dec.data.vertices)); drz = np.zeros(len(dec.data.vertices))
        dec.data.attributes["restx"].data.foreach_get("value", drx); dec.data.attributes["restz"].data.foreach_get("value", drz)
        for p in dec.data.polygons:
            for li in p.loop_indices:
                vi = dec.data.loops[li].vertex_index
                uv.data[li].uv = ((drx[vi] - x0) / (x1 - x0), (drz[vi] - z0 * H) / ((z1 - z0) * H))
        EXTRA.append((o, dec))
        print("DECAL faces", len(dec.data.polygons))
    print("SPLIT tee faces", int(tee_faces.sum()), "of", len(tee_faces), "-> tee", len(tee.data.polygons), "jeans", len(jeans.data.polygons))
    bpy.data.objects.remove(n, do_unlink=True)
exported = exported + EXTRA
# ---- upper-body clothes follow the hips, not the thighs (so seated thighs don't drag the jacket hem or tee down)
def legs_to_hips(obj):
    names = {g.index: g.name for g in obj.vertex_groups}
    tgt = {"L": obj.vertex_groups.get("pelvis.L") or obj.vertex_groups.new(name="pelvis.L"), "R": obj.vertex_groups.get("pelvis.R") or obj.vertex_groups.new(name="pelvis.R")}
    moved = 0
    for v in obj.data.vertices:
        for g in list(v.groups):
            nm_ = names.get(g.group, "")
            if nm_.startswith(("upperleg", "lowerleg")) and g.weight > 0:
                sd = nm_[-1] if nm_[-1] in "LR" else "L"; tgt[sd].add([v.index], g.weight, 'ADD'); obj.vertex_groups[nm_].remove([v.index]); moved += 1
    return moved
for o, n in exported:
    if n.name.startswith(("jacket", "tee", "teeprint")): print("LEGS->HIPS", n.name, legs_to_hips(n))
# ---- static attachments -> meshes parented to bones
def bone_parent(o, bone):
    mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = bone
    bpy.context.view_layer.update(); o.matrix_world = mw
statics = []
for o in list(bpy.data.objects):
    if o in [n for _, n in exported] or o in skinned or o is rig or o.type not in ('MESH', 'CURVE'): continue
    if o.hide_render: continue
    nm = o.name.lower()
    col = None
    if o.type == 'CURVE':
        for x in [y for y in bpy.data.objects if y]: x.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.convert(target='MESH')
    m0 = o.data.materials[0] if o.data.materials else None
    base = (0.5, 0.5, 0.5)
    if m0 and m0.use_nodes:
        b = next((n_ for n_ in m0.node_tree.nodes if n_.type == 'BSDF_PRINCIPLED'), None)
        if b and not b.inputs["Base Color"].links: base = tuple(b.inputs["Base Color"].default_value[:3])
        elif nm.startswith("collar"): base = tuple(lin(cfg["jacket"]["color"]))
    metal = 1.0 if any(k in nm for k in ("chain", "cube", "pendant", "earring", "cylinder")) else 0.0
    mt = simple_mat(o.name + "_m", color=base, rough=0.4 if metal else 0.7, metal=metal)
    for mm in list(o.modifiers):
        for x in [y for y in bpy.data.objects if y]: x.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active = o
        try: bpy.ops.object.modifier_apply(modifier=mm.name)
        except Exception as e: print("apply fail", o.name, mm.name, e)
    o.data.materials.clear(); o.data.materials.append(mt)
    bone_parent(o, "head" if ("mic" in nm or nm.startswith(("sphere", "earring", "cylinder"))) else "neck01" if ("chain" in nm or "pendant" in nm) else "spine03" if nm.startswith("strap") else "spine01")
    statics.append(o)
# ---- finalize skinned exports: armature modifier + parent to rig, drop originals
for o, n in exported:
    n.parent = rig; am = n.modifiers.new("Armature", 'ARMATURE'); am.object = rig
for o in {id(o): o for o, _ in exported}.values():
    if o.name in bpy.data.objects: bpy.data.objects.remove(o, do_unlink=True)
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT', 'EMPTY'): bpy.data.objects.remove(o, do_unlink=True)
# bone rest data for the app (three.js coords)
bones = {}
for b in rig.data.bones:
    bones[b.name] = {"head": to3(b.head_local), "tail": to3(b.tail_local)}
info["bones"] = {k: v for k, v in bones.items() if k.split(".")[0].startswith(("upperarm", "lowerarm", "wrist", "finger", "metacarpal", "shoulder", "clavicle", "upperleg", "lowerleg", "foot", "head", "neck", "spine", "jaw", "root"))}
bpy.context.view_layer.update()
for x in [y for y in bpy.data.objects if y]: x.select_set(False)
sel = [rig] + [n for _, n in exported] + statics
print("SEL", [getattr(x, "name", None) for x in sel])
for o in sel:
    if o is not None: o.select_set(True)
path = os.path.join(OUT, "teacher_raw.glb")
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_skins=True, export_morph=True,
                          export_morph_normal=False, export_animations=False, export_apply=False, export_image_format=cfg.get('imgfmt','WEBP'), export_image_quality=cfg.get('imgq', 82),
                          export_def_bones=False, export_yup=True, export_extras=False, export_lights=False, export_cameras=False)
json.dump(info, open(os.path.join(OUT, "teacher.json"), "w"), indent=1)
print("EXPORTED", path, os.path.getsize(path), "meshes", [n.name for _, n in exported], "statics", [s.name for s in statics])
