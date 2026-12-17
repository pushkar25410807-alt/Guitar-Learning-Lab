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
    if o.name in PROPS: bpy.data.objects.remove(o, do_unlink=True)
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
def simple_mat(name, img=None, color=(0.8, 0.8, 0.8), rough=0.7, metal=0.0, alpha_img=False, vcol=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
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
    im = src.copy(); im.name = name
    if im.size[0] > res: im.scale(res, res)
    px = np.array(im.pixels[:]).reshape(-1, 4); c = lin(hexc)
    px[:, :3] = px[:, :3] * np.array(c) / max(1e-3, px[:, :3][px[:, 3] > 0.5].mean() if (px[:, 3] > 0.5).any() else 1)
    px[:, :3] = np.clip(px[:, :3], 0, 1); im.pixels[:] = px.ravel().tolist(); return im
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
# ---- materials: bake colours
for o, n in exported:
    nm = o.name.lower()
    if any(k in nm for k in ("hair", "eyebrow", "eyelash")):
        src = first_image(o.data.materials[0]) if o.data.materials else None
        tint = AS.get("hairtint") if "hair" in nm else AS.get("eyebrowstint", "5a5048") if "eyebrow" in nm else "2a2420"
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
    else:
        res = 1024 if (o is h or "suit" in nm) else 512
        img = bake_albedo(o, n.name + "_c", res)
        mt = simple_mat(n.name + "_m", img, rough=0.55 if o is h else 0.8)
    if mt:
        n.data.materials.clear(); n.data.materials.append(mt)
        for p in n.data.polygons: p.material_index = 0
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
    metal = 1.0 if any(k in nm for k in ("chain", "cube")) else 0.0
    mt = simple_mat(o.name + "_m", color=base, rough=0.4 if metal else 0.7, metal=metal)
    for mm in list(o.modifiers):
        for x in [y for y in bpy.data.objects if y]: x.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active = o
        try: bpy.ops.object.modifier_apply(modifier=mm.name)
        except Exception as e: print("apply fail", o.name, mm.name, e)
    o.data.materials.clear(); o.data.materials.append(mt)
    bone_parent(o, "head" if "mic" in nm or nm.startswith("sphere") else "neck01" if "chain" in nm else "spine01")
    statics.append(o)
# ---- finalize skinned exports: armature modifier + parent to rig, drop originals
for o, n in exported:
    n.parent = rig; am = n.modifiers.new("Armature", 'ARMATURE'); am.object = rig
for o, n in exported: bpy.data.objects.remove(o, do_unlink=True)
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
