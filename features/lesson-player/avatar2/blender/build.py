import bpy, addon_utils, sys, os, gzip, json, math, time
import numpy as np
from mathutils import Vector, Matrix
addon_utils.enable("bl_ext.user_default.mpfb", default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
from bl_ext.user_default.mpfb.entities.objectproperties import HumanObjectProperties
T = "/tmp/mpfb2/src/mpfb/data/targets"
cfg = json.loads(sys.argv[sys.argv.index("--") + 1])

def lin(hexs):
    hexs = hexs.lstrip("#"); c = [int(hexs[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]

for o in list(bpy.data.objects): bpy.data.objects.remove(o)
h = HumanService.create_human()
for k, v in cfg["macro"].items(): HumanObjectProperties.set_value(k, v, entity_reference=h)
TargetService.reapply_macro_details(h)
eth = cfg.get("eth", "caucasian")
for name, w in cfg.get("targets", {}).items():
    p = os.path.join(T, name) if "/" in name else os.path.join(T, "expression", "units", eth, name)
    TargetService.load_target(h, p + ".target.gz", weight=w)

def rest_pos():
    mods = [(m, m.show_viewport) for m in h.modifiers]
    for m, _ in mods: m.show_viewport = False
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); ev = h.evaluated_get(dg); me = ev.to_mesh()
    p = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", p); ev.to_mesh_clear()
    for m, s in mods: m.show_viewport = s
    return p.reshape(-1, 3)
P = rest_pos()
bi = h.vertex_groups["body"].index
bodyidx = [v.index for v in h.data.vertices if any(g.group == bi for g in v.groups)]
H = P[bodyidx, 2].max()

rig = HumanService.add_builtin_rig(h, "default")
try:
    eyes = HumanService.add_mhclo_asset("/tmp/mh/makehuman/data/eyes/low-poly/low-poly.mhclo", h, asset_type="Eyes", subdiv_levels=1)
except Exception as e:
    print("eyes fail", repr(e)[:300]); eyes = None

AS = cfg.get("assets", {})
AD = "/tmp/mhassets/ex"
def add_asset(kind, rel, tint=None):
    p = os.path.join(AD, rel)
    try:
        o = HumanService.add_mhclo_asset(p, h, asset_type=kind, subdiv_levels=1)
        print("asset ok", kind, rel); return o
    except Exception as e:
        print("asset fail", kind, rel, repr(e)[:300]); return None
asset_objs = {}
for kind in ("Hair", "Eyebrows", "Eyelashes", "Teeth"):
    if AS.get(kind.lower()): asset_objs[kind] = add_asset(kind, AS[kind.lower()])
cloth_objs = []
for rel in AS.get("clothes", []):
    o = add_asset("Clothes", rel)
    if o: cloth_objs.append((rel, o))
if AS.get("skin"):
    HumanService.set_character_skin(os.path.join(AD, AS["skin"]), h, skin_type=AS.get("skintype", "ENHANCED_SSS"))
    print("skin set", AS["skin"])
def tint_material(o, hexc, amt=1.0):
    if not o: return
    for m in o.data.materials:
        if not m or not m.use_nodes: continue
        nt = m.node_tree
        for n in nt.nodes:
            if n.type == 'BSDF_PRINCIPLED' and n.inputs["Base Color"].links:
                src = n.inputs["Base Color"].links[0].from_socket
                mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = amt
                ins = [i for i in mx.inputs if i.type == 'RGBA']; outs = [x for x in mx.outputs if x.type == 'RGBA']
                nt.links.new(src, ins[0]); ins[1].default_value = (*lin(hexc), 1); nt.links.new(outs[0], n.inputs["Base Color"])
            if n.type == 'BSDF_PRINCIPLED' and not n.inputs["Base Color"].links and cfg.get("flatcolor"):
                pass

def region(fname, thr):
    d = {}
    with gzip.open(os.path.join(T, fname + ".target.gz"), "rt") as f:
        for ln in f:
            p = ln.split()
            if len(p) == 4 and p[0].isdigit():
                d[int(p[0])] = (float(p[1])**2 + float(p[2])**2 + float(p[3])**2) ** .5
    m = max(d.values()); return {i: min(1, max(0, (v/m - thr) / (1 - thr))) for i, v in d.items()}
def add_attr(obj, name, reg):
    a = obj.data.attributes.new(name, 'FLOAT', 'POINT'); vals = [0.0] * len(obj.data.vertices)
    for i, v in reg.items():
        if i < len(vals): vals[i] = v
    a.data.foreach_set("value", vals)
def gmean(name):
    gi = h.vertex_groups[name].index
    ids = [v.index for v in h.data.vertices if any(g.group == gi for g in v.groups)]
    return P[ids].mean(0), P[ids]
eL, eLp = gmean("helper-l-eye"); eR, _ = gmean("helper-r-eye")
er = (eLp[:, 2].max() - eLp[:, 2].min()) / 2
ex, ez = (abs(eL[0]) + abs(eR[0])) / 2, (eL[2] + eR[2]) / 2
bw = {}
bh, bt, arch = cfg.get("browh", 1.55), cfg.get("browt", 0.0042), cfg.get("arch", 0.004)
for i in bodyidx:
    x, y, z = P[i]
    if y > eL[1] + 0.01: continue
    dx = abs(x) - ex
    u = (dx + 0.022) / 0.05          # 0 inner .. 1 outer
    if u < 0 or u > 1: continue
    zc = ez + er * bh + arch * math.sin(math.pi * min(1, u * 1.3)) - 0.004 * u
    thick = bt * (1.25 - 0.6 * u)
    w = math.exp(-((z - zc) / thick) ** 2) * min(1, u / 0.12) * min(1, (1 - u) / 0.25)
    if w > 0.02: bw[i] = w
add_attr(h, "brow", bw)
li = h.vertex_groups["lips"].index
add_attr(h, "lip", {v.index: 1.0 for v in h.data.vertices if any(g.group == li for g in v.groups)})
# trousers region from rest (A-pose) positions
add_attr(h, "shoe", {i: 1.0 for i in range(len(P)) if P[i, 2] < cfg.get("shoeh", 0.045) * H})
add_attr(h, "pants", {i: 1.0 for i in range(len(P)) if P[i, 2] < cfg.get("waist", 0.575) * H and abs(P[i, 0]) < 0.3})

def helper(vg, keep):
    c = h.copy(); c.data = h.data.copy(); bpy.context.collection.objects.link(c)
    gi = c.vertex_groups[vg].index
    ids = [v.index for v in c.data.vertices if any(g.group == gi and g.weight > 0 for g in v.groups) and keep(P[v.index])]
    kg = c.vertex_groups.new(name="keep"); kg.add(ids, 1.0, 'REPLACE')
    first = True
    for m in list(c.modifiers):
        if m.type == 'MASK':
            if first: m.vertex_group = "keep"; m.invert_vertex_group = False; first = False
            else: c.modifiers.remove(m)
    return c
hi = h.vertex_groups["helper-hair"].index
hairidx = [v.index for v in h.data.vertices if any(g.group == hi for g in v.groups)]
yc = P[hairidx, 1].mean()
hl, fr, back = cfg.get("hairlen", 0.88), cfg.get("fringe", 0.955), cfg.get("hairback", 0.0)
hair = None
if cfg.get("hair", True) and not AS.get("hair"):
    hair = h.copy(); hair.data = h.data.copy(); bpy.context.collection.objects.link(hair)
    si = hair.vertex_groups["scalp"].index
    sc_ids = [v.index for v in hair.data.vertices if any(g.group == si for g in v.groups)]
    extra = [i for i in bodyidx if P[i, 2] > cfg.get("hairnape", 0.89) * H and P[i, 1] > yc + cfg.get("hairback", 0.025)]
    kg = hair.vertex_groups.new(name="keep"); kg.add(sc_ids + extra, 1.0, 'REPLACE')
    tg = hair.vertex_groups.new(name="taper")
    ids = sc_ids + extra
    # boundary = keep verts adjacent to non-keep verts; weight by graph distance from boundary
    kset = set(ids); adj = {i: [] for i in ids}
    for e in hair.data.edges:
        a, b = e.vertices
        if a in kset and b in kset: adj[a].append(b); adj[b].append(a)
    bnd = set()
    for e in hair.data.edges:
        a, b = e.vertices
        if (a in kset) != (b in kset): bnd.add(a if a in kset else b)
    dist = {i: 0 for i in bnd}; fr = list(bnd)
    while fr:
        nf = []
        for i in fr:
            for j in adj[i]:
                if j not in dist: dist[j] = dist[i] + 1; nf.append(j)
        fr = nf
    R = cfg.get("taper", 3)
    for i in ids: tg.add([i], min(1.0, 0.15 + dist.get(i, R) / R), 'REPLACE')
    first = True
    for m in list(hair.modifiers):
        if m.type == 'MASK':
            if first: m.vertex_group = "keep"; m.invert_vertex_group = False; first = False
            else: hair.modifiers.remove(m)
    print("hair verts", len(sc_ids), len(extra))
neck, sx = cfg.get("neck", 0.835), cfg.get("sleeve", 9)
nc = cfg.get("neckr", 0.085)
suit = helper("helper-tights", lambda p: abs(p[0]) < sx and p[2] < 0.875 * H and not (p[2] > neck * H and (p[0]**2 + ((p[1] - yc) * 1.2)**2) < nc**2))
for o in [h, suit] + ([hair] if hair else []):
    s = o.modifiers.new("sub", 'SUBSURF'); s.levels = 1; s.render_levels = 2
    for p in o.data.polygons: p.use_smooth = True
if hair:
    dp = hair.modifiers.new("disp", 'DISPLACE'); dp.strength = cfg.get("hairvol", 0.012); dp.mid_level = 0; dp.vertex_group = "taper"
    so = hair.modifiers.new("sol", 'SOLIDIFY'); so.thickness = 0.006; so.offset = -1; so.vertex_group = "taper"; so.thickness_vertex_group = 0.1
    order = ["ARMATURE", "MASK", "DISPLACE", "SOLIDIFY", "SUBSURF"]
    for i, t in enumerate(order):
        for m in hair.modifiers:
            if m.type == t: hair.modifiers.move(list(hair.modifiers).index(m), i)
bun = None
if cfg.get("bun") and hair:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=cfg.get("bunr", 0.055), location=(0, yc + cfg.get("buny", 0.1), H * cfg.get("bunz", 0.935)))
    bun = bpy.context.active_object; bun.scale = (1, 0.85, 0.9)
    for p in bun.data.polygons: p.use_smooth = True
    mw = bun.matrix_world.copy(); bun.parent = rig; bun.parent_type = 'BONE'; bun.parent_bone = "head"
    bpy.context.view_layer.update()
    bun.matrix_world = mw

def rot_bone(name, axis, deg):
    pb = rig.pose.bones[name]; hd = pb.head.copy()
    R = Matrix.Translation(hd) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-hd)
    pb.matrix = R @ pb.matrix; bpy.context.view_layer.update()
POSE = cfg.get("pose")
GT = {}
PROPS = set()
if POSE in ("seated", "standing"):
    _before = set(o.name for o in bpy.data.objects)
    exec(open("/tmp/av/posing.py").read())
    PROPS = set(o.name for o in bpy.data.objects) - _before
a = cfg.get("armdown", 38) if not POSE else 0
for side in (("L", "R") if not POSE else ()):
    x = rig.pose.bones[f"upperarm01.{side}"].head.x
    rot_bone(f"upperarm01.{side}", 'Y', a if x > 0 else -a)
for n, d in cfg.get("bones", {}).items(): rot_bone(n, d[0], d[1])

def mat(name, build):
    m = bpy.data.materials.new(name); m.use_nodes = True; build(m.node_tree); return m
def setmat(o, m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.material_index = 0
S = lin(cfg["skin"])
def newmix(nt):
    m = nt.nodes.new("ShaderNodeMix"); m.data_type = 'RGBA'
    ins = [i for i in m.inputs if i.type == 'RGBA']; return m, ins[0], ins[1], [o for o in m.outputs if o.type == 'RGBA'][0]
def skin(nt):
    b = nt.nodes["Principled BSDF"]
    att = nt.nodes.new("ShaderNodeAttribute"); att.attribute_name = "brow"
    lat = nt.nodes.new("ShaderNodeAttribute"); lat.attribute_name = "lip"
    mix, a1, b1, o1 = newmix(nt)
    a1.default_value = (*S, 1); b1.default_value = (*lin(cfg.get("browc", "2a1d16")), 1)
    br = nt.nodes.new("ShaderNodeMapRange"); br.inputs[1].default_value = 0.0; br.inputs[2].default_value = 0.7
    nt.links.new(att.outputs["Fac"], br.inputs[0])
    bm = nt.nodes.new("ShaderNodeMath"); bm.operation = 'MULTIPLY'; bm.inputs[1].default_value = cfg.get("browamt", 0.85)
    nt.links.new(br.outputs[0], bm.inputs[0]); nt.links.new(bm.outputs[0], mix.inputs[0])
    mix2, a2, b2, o2 = newmix(nt)
    b2.default_value = (*lin(cfg.get("lipc", "9a5a52")), 1)
    lr = nt.nodes.new("ShaderNodeMapRange"); lr.inputs[1].default_value = 0.0; lr.inputs[2].default_value = 1.0
    nt.links.new(lat.outputs["Fac"], lr.inputs[0])
    mm = nt.nodes.new("ShaderNodeMath"); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = cfg.get("lipamt", 0.5)
    nt.links.new(lr.outputs[0], mm.inputs[0]); nt.links.new(mm.outputs[0], mix2.inputs[0])
    nt.links.new(o1, a2); nt.links.new(o2, b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.48
    b.inputs["Subsurface Weight"].default_value = 0.2
    b.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.2)
    b.inputs["Subsurface Scale"].default_value = 0.006
if not AS.get("skin"): setmat(h, mat("skin", skin))
else:
    if AS.get("skintint"):
        for m in h.data.materials:
            for n in m.node_tree.nodes:
                if n.type == 'GROUP' and "colorMixIn" in n.inputs:
                    n.inputs["colorMixIn"].default_value = (*lin(AS["skintint"]), 1)
                    n.inputs["colorMixInStrength"].default_value = AS.get("skinmix", 0.5)
                    if "Brightness" in n.inputs: n.inputs["Brightness"].default_value += AS.get("skinbright", 0.0)
def lower_tint(o, zc, hexc, upper=None):
    for m in o.data.materials:
        if not m or not m.use_nodes: continue
        nt = m.node_tree
        for n in nt.nodes:
            if n.type == 'BSDF_PRINCIPLED' and n.inputs["Base Color"].links:
                src = n.inputs["Base Color"].links[0].from_socket
                gm = nt.nodes.new("ShaderNodeAttribute"); gm.attribute_name = "restz"
                lt = nt.nodes.new("ShaderNodeMath"); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = zc * H; nt.links.new(gm.outputs["Fac"], lt.inputs[0])
                # desaturate + darken (keeps fabric detail)
                hs = nt.nodes.new("ShaderNodeHueSaturation"); hs.inputs["Saturation"].default_value = 0.15; hs.inputs["Value"].default_value = 0.35
                nt.links.new(src, hs.inputs["Color"])
                mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
                ins = [i for i in mx.inputs if i.type == 'RGBA']; outs = [x for x in mx.outputs if x.type == 'RGBA']
                nt.links.new(hs.outputs["Color"], ins[0]); ins[1].default_value = (*lin(hexc if hexc != "keep" else "ffffff"), 1)
                sw = nt.nodes.new("ShaderNodeMix"); sw.data_type = 'RGBA'
                si = [i for i in sw.inputs if i.type == 'RGBA']; so_ = [x for x in sw.outputs if x.type == 'RGBA']
                upsrc = src
                if upper:
                    bw = nt.nodes.new("ShaderNodeRGBToBW"); nt.links.new(src, bw.inputs[0])
                    # flat fabric colour with only a hint of the original shading
                    mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs[1].default_value = 0; mr.inputs[2].default_value = 1; mr.inputs[3].default_value = 0.93; mr.inputs[4].default_value = 1.0
                    nt.links.new(bw.outputs[0], mr.inputs[0])
                    cm = nt.nodes.new("ShaderNodeMix"); cm.data_type = 'RGBA'; cm.blend_type = 'MULTIPLY'; cm.inputs[0].default_value = 1
                    ci = [i for i in cm.inputs if i.type == 'RGBA']; co = [x for x in cm.outputs if x.type == 'RGBA']
                    ci[0].default_value = (*lin(upper), 1)
                    cv = nt.nodes.new("ShaderNodeCombineColor"); nt.links.new(mr.outputs[0], cv.inputs[0]); nt.links.new(mr.outputs[0], cv.inputs[1]); nt.links.new(mr.outputs[0], cv.inputs[2])
                    nt.links.new(cv.outputs[0], ci[1]); upsrc = co[0]
                nt.links.new(upsrc, si[0]); nt.links.new(src if hexc == "keep" else outs[0], si[1]); nt.links.new(lt.outputs[0], sw.inputs[0])
                nt.links.new(so_[0], n.inputs["Base Color"])
for rel, o in cloth_objs:
    if "restz" not in o.data.attributes:
        at = o.data.attributes.new("restz", 'FLOAT', 'POINT'); zs = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", zs)
        zz = zs.reshape(-1, 3); at.data.foreach_set("value", zz[:, 2].tolist())
        for ax, nm in ((0, "restx"), (1, "resty")):
            a2 = o.data.attributes.new(nm, 'FLOAT', 'POINT'); a2.data.foreach_set("value", zz[:, ax].tolist())
    if AS.get("lowertint") and "suit" in rel: lower_tint(o, AS.get("lowerz", 0.555), AS["lowertint"], AS.get("uppercolor"))
if cfg.get("jacket") and AS.get("hidetee", True):
    ow_ = cfg["jacket"].get("open", 0.05)
    for rel, o in cloth_objs:
        if "suit" not in rel: continue
        co_ = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", co_); co_ = co_.reshape(-1, 3)
        jl_ = cfg["jacket"].get("len", 0.555)
        torso = (co_[:, 2] > (jl_ + 0.006) * H) & (co_[:, 2] < 0.86 * H) & (np.abs(co_[:, 0]) < 0.22)
        hide = torso & ~((np.abs(co_[:, 0]) < ow_ + cfg.get("tee_keep", 0.012)) & (co_[:, 1] < 0.0))
        hide |= (np.abs(co_[:, 0]) >= 0.2) & (co_[:, 2] > 0.7 * H)    # tee sleeves sit under the jacket sleeves
        g = o.vertex_groups.new(name="show"); g.add([int(i) for i in np.where(~hide)[0]], 1.0, 'REPLACE')
        mk = o.modifiers.new("hideunder", 'MASK'); mk.vertex_group = "show"
        o.modifiers.move(list(o.modifiers).index(mk), 1)
EC = cfg.get("eyecolor")
if EC:
    for o in bpy.data.objects:
        if o.type == 'MESH' and "low-poly" in o.name:
            for m in o.data.materials:
                for n in m.node_tree.nodes:
                    if n.type == 'TEX_IMAGE' and n.image and "eye" in n.image.name.lower() and "normal" not in n.image.name.lower():
                        n.image = bpy.data.images.load(f"/tmp/mhassets/ex/eyes/materials/{EC}_eye.png")
                        print("eye set", EC, m.name)
TP = AS.get("teeprint")
if TP:
    for rel, o in cloth_objs:
        if "suit" not in rel: continue
        for m in o.data.materials:
            if not m or not m.use_nodes: continue
            nt = m.node_tree
            for n in [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED']:
                if not n.inputs["Base Color"].links: continue
                src = n.inputs["Base Color"].links[0].from_socket
                ax_ = nt.nodes.new("ShaderNodeAttribute"); ax_.attribute_name = "restx"
                az_ = nt.nodes.new("ShaderNodeAttribute"); az_.attribute_name = "restz"
                ay_ = nt.nodes.new("ShaderNodeAttribute"); ay_.attribute_name = "resty"
                x0, x1, z0, z1 = TP["rect"]
                mu = nt.nodes.new("ShaderNodeMapRange"); mu.inputs[1].default_value = x0; mu.inputs[2].default_value = x1; mu.clamp = False
                mv = nt.nodes.new("ShaderNodeMapRange"); mv.inputs[1].default_value = z0 * H; mv.inputs[2].default_value = z1 * H; mv.clamp = False
                nt.links.new(ax_.outputs["Fac"], mu.inputs[0]); nt.links.new(az_.outputs["Fac"], mv.inputs[0])
                cv = nt.nodes.new("ShaderNodeCombineXYZ"); nt.links.new(mu.outputs[0], cv.inputs[0]); nt.links.new(mv.outputs[0], cv.inputs[1])
                im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(TP["img"]); im.extension = 'CLIP'; im.interpolation = 'Cubic'
                nt.links.new(cv.outputs[0], im.inputs[0])
                fr_ = nt.nodes.new("ShaderNodeMath"); fr_.operation = 'LESS_THAN'; fr_.inputs[1].default_value = TP.get("ymax", float(P[bodyidx][(P[bodyidx, 2] > 0.6 * H) & (P[bodyidx, 2] < 0.8 * H), 1].mean()))
                nt.links.new(ay_.outputs["Fac"], fr_.inputs[0])
                fa = nt.nodes.new("ShaderNodeMath"); fa.operation = 'MULTIPLY'; nt.links.new(im.outputs["Alpha"], fa.inputs[0]); nt.links.new(fr_.outputs[0], fa.inputs[1])
                mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'
                ins = [i for i in mx.inputs if i.type == 'RGBA']; outs = [x for x in mx.outputs if x.type == 'RGBA']
                nt.links.new(src, ins[0]); nt.links.new(im.outputs["Color"], ins[1]); nt.links.new(fa.outputs[0], mx.inputs[0]); nt.links.new(outs[0], n.inputs["Base Color"])
if asset_objs.get("Teeth"):
    def tw(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin("e9e2d4"), 1); b.inputs["Roughness"].default_value = 0.3
    setmat(asset_objs["Teeth"], mat("teethw", tw))
for kind in ("Hair", "Eyebrows"):
    if AS.get(kind.lower() + "tint") and asset_objs.get(kind): tint_material(asset_objs[kind], AS[kind.lower() + "tint"])
def suitm(nt):
    b = nt.nodes["Principled BSDF"]
    pa = nt.nodes.new("ShaderNodeAttribute"); pa.attribute_name = "pants"
    mx, A, B, O = newmix(nt); A.default_value = (*lin(cfg["shirt"]), 1); B.default_value = (*lin(cfg["pants"]), 1)
    gt = nt.nodes.new("ShaderNodeMath"); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = 0.5
    nt.links.new(pa.outputs["Fac"], gt.inputs[0]); nt.links.new(gt.outputs[0], mx.inputs[0])
    sa = nt.nodes.new("ShaderNodeAttribute"); sa.attribute_name = "shoe"
    ms, A2, B2, O2 = newmix(nt); B2.default_value = (*lin(cfg.get("shoes", "17130f")), 1)
    nt.links.new(O, A2); nt.links.new(sa.outputs["Fac"], ms.inputs[0]); nt.links.new(O2, b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.85; b.inputs["Sheen Weight"].default_value = 0.3
setmat(suit, mat("suit", suitm))
if cfg.get("nosuit"): suit.hide_render = True
ss = suit.modifiers.new("sol", 'SOLIDIFY'); ss.thickness = 0.004; ss.offset = 1
suit.modifiers.move(len(suit.modifiers) - 1, 2)
if hair:
    def hm(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(cfg.get("hairc", "201712")), 1)
        b.inputs["Roughness"].default_value = 0.45
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 400; nz.inputs["Detail"].default_value = 4
        tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, 0.08)
        nt.links.new(tc.outputs["Object"], mp.inputs[0]); nt.links.new(mp.outputs[0], nz.inputs[0])
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.35
        nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    hmm = mat("hair", hm); setmat(hair, hmm)
    if bun: setmat(bun, hmm)

ti_ = h.vertex_groups["helper-tights"].index
_tids = [v.index for v in h.data.vertices if any(g.group == ti_ for g in v.groups)]
ybody_s = P[_tids][(P[_tids, 2] > 0.6 * H) & (P[_tids, 2] < 0.8 * H), 1].mean()
tset_s = None
# --- leather jacket (open front) built from the bodysuit helper shape
J = cfg.get("jacket")
if J:
    ti = h.vertex_groups["helper-tights"].index
    tids = [v.index for v in h.data.vertices if any(g.group == ti for g in v.groups)]
    ybody = P[tids][(P[tids, 2] > 0.6 * H) & (P[tids, 2] < 0.8 * H), 1].mean()
    ow, jl, jn = J.get("open", 0.045), J.get("len", 0.555), J.get("neck", 0.85)
    ARM = {}
    for sd in ("L", "R"):
        S_ = rig.data.bones[f"upperarm01.{sd}"].head_local; E_ = rig.data.bones[f"lowerarm01.{sd}"].head_local; Wr_ = rig.data.bones[f"wrist.{sd}"].head_local
        ax_ = Wr_ - S_; ARM[sd] = (S_, ax_, (E_ - S_).length / ax_.length)
    def arm_t(p):
        sd = "L" if p[0] > 0 else "R"; S_, ax_, te = ARM[sd]
        return (Vector(p) - S_).dot(ax_) / ax_.length_squared, te
    RS = J.get("rolled")
    def jkeep(p):
        x, y, z = p
        if RS and abs(x) > 0.16:
            t_, te = arm_t(p)
            if t_ > te + RS: return False
        if z > jn * H: return False
        if abs(x) < 0.3 and z < (jl - (0.025 if J.get("cut") else 0)) * H: return False          # torso hem (and legs)
        if abs(x) < 0.21 and z < 0.6 * H and abs(x) < 0.2 and P is not None and False: return False
        # open front: a V that widens towards the collar
        if not J.get("cut"):
            w = ow + max(0, (z / H - J.get("veez", 0.775))) * J.get("vee", 0.9)
            if abs(x) < w and y < ybody: return False
        return True
    jk = helper("helper-tights", jkeep)
    if RS:
        wv = jk.vertex_groups.new(name="loftw"); cbv = {}
        extra = J.get("cuffup", 0.012); L0 = J.get("loft", 0.011)
        for v_ in jk.data.vertices:
            p_ = P[v_.index]; wgt = L0 / (L0 + extra); cb = 0.0
            if abs(p_[0]) > 0.16:
                t_, te = arm_t(p_)
                d_ = (te + RS) - t_
                if 0 <= d_ < J.get("cuffw", 0.07):
                    cb = 1.0; wgt = 1.0 - 0.35 * abs(d_ / J.get("cuffw", 0.07) - 0.5) * 2 * (L0 / (L0 + extra))
            wv.add([v_.index], wgt, 'REPLACE'); cbv[v_.index] = cb
        add_attr(jk, "cuffband", cbv); print("CUFFBAND", sum(1 for x in cbv.values() if x > 0), "RS", RS)
    if False:
        def ckeep2(p):
            if abs(p[0]) <= 0.16: return False
            t_, te = arm_t(p); return te + RS - J.get("cuffw", 0.09) < t_ <= te + RS
        cuff = helper("helper-tights", ckeep2); cuff.name = "cuffs"
        for m in list(cuff.modifiers):
            if m.type == 'SUBSURF': cuff.modifiers.remove(m)
        dc = cuff.modifiers.new("disp", 'DISPLACE'); dc.strength = J.get("loft", 0.011) + J.get("cuffup", 0.009); dc.mid_level = 0
        sc_ = cuff.modifiers.new("sol", 'SOLIDIFY'); sc_.thickness = 0.006; sc_.offset = 1; sc_.use_rim = True; sc_.material_offset_rim = 1; sc_.material_offset = 1
        sbc = cuff.modifiers.new("sub", 'SUBSURF'); sbc.levels = 2; sbc.render_levels = 2
        for p in cuff.data.polygons: p.use_smooth = True
    tset = set(v.index for v in jk.data.vertices if any(g.group == jk.vertex_groups["keep"].index for g in v.groups)); tset_s = tset
    jk.name = "jacket"
    for m in list(jk.modifiers):
        if m.type == 'SUBSURF': jk.modifiers.remove(m)
    dp = jk.modifiers.new("disp", 'DISPLACE'); dp.strength = J.get("loft", 0.011); dp.mid_level = 0
    if J.get("rolled"): dp.strength = J.get("loft", 0.011) + J.get("cuffup", 0.012); dp.vertex_group = "loftw"
    if J.get("cut"):
        # straight front opening: boolean-cut a box out of the front
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, ybody - 0.25, H * 0.7)); cutter = bpy.context.active_object
        cutter.scale = (2 * ow, 0.5, H * 0.6); cutter.hide_render = True; cutter.hide_viewport = True; cutter.display_type = 'WIRE'
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, ybody, jl * H - 0.25)); hemc = bpy.context.active_object
        hemc.scale = (0.4, 0.8, 0.5); hemc.hide_render = True; hemc.hide_viewport = True
        bpy.ops.object.select_all(action='DESELECT'); cutter.hide_viewport = False; hemc.hide_viewport = False
        bpy.context.view_layer.objects.active = cutter; cutter.select_set(True); hemc.select_set(True); bpy.ops.object.join()
        cutter.hide_viewport = True
        bo = jk.modifiers.new("cut", 'BOOLEAN'); bo.operation = 'DIFFERENCE'; bo.object = cutter; bo.solver = 'EXACT'; bo.use_hole_tolerant = True; bo.use_self = False
        # put boolean right after displace
        while list(jk.modifiers).index(bo) > list(jk.modifiers).index(dp) + 1: jk.modifiers.move(list(jk.modifiers).index(bo), list(jk.modifiers).index(bo) - 1)
    so = jk.modifiers.new("sol", 'SOLIDIFY'); so.thickness = 0.005; so.offset = 1; so.use_rim = True; so.material_offset_rim = 1; so.material_offset = 1; so.use_flip_normals = False
    sb = jk.modifiers.new("sub", 'SUBSURF'); sb.levels = 1; sb.render_levels = 2
    for p in jk.data.polygons: p.use_smooth = True
    # collar: band around the neck opening, pushed out further
    def ckeep(p):
        x, y, z = p
        r = (x**2 + ((y - yc) * 1.2)**2) ** .5
        return (jn - 0.03) * H < z < 0.875 * H and r < cfg.get("neckr", 0.085) + 0.045 and not (abs(x) < ow + 0.03 and y < ybody - 0.02 and z < (jn - 0.005) * H)
    col = helper("helper-tights", ckeep) if J.get("collar") else None
    if col: col.name = "collar"

    def leather(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(J["color"]), 1)
        b.inputs["Roughness"].default_value = J.get("rough", 0.38); b.inputs["Coat Weight"].default_value = 0.0 if J.get("fabric") else 0.25
        if J.get("fabric"): b.inputs["Sheen Weight"].default_value = 0.15; b.inputs["Sheen Roughness"].default_value = 0.6
        b.inputs["Coat Roughness"].default_value = 0.3
        tc = nt.nodes.new("ShaderNodeTexCoord")
        n1 = nt.nodes.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 9; n1.inputs["Detail"].default_value = 3
        n2 = nt.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 140; n2.inputs["Detail"].default_value = 6
        nt.links.new(tc.outputs["Object"], n1.inputs[0]); nt.links.new(tc.outputs["Object"], n2.inputs[0])
        ad = nt.nodes.new("ShaderNodeMath"); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 0.25
        nt.links.new(n2.outputs["Fac"], ad.inputs[0]); nt.links.new(n1.outputs["Fac"], ad.inputs[2])
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = J.get("bump", 0.15); bp.inputs["Distance"].default_value = 0.006
        nt.links.new(ad.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
        # slight colour variation (worn leather)
        cr = nt.nodes.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].color = (*[c * 0.75 for c in lin(J["color"])], 1)
        cr.color_ramp.elements[1].color = (*[min(1, c * 1.25) for c in lin(J["color"])], 1)
        nt.links.new(n1.outputs["Fac"], cr.inputs[0])
        if J.get("seam"):
            sp_ = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sp_.inputs[0])
            sd = nt.nodes.new("ShaderNodeMath"); sd.operation = 'SUBTRACT'; sd.inputs[1].default_value = J["seam"] * H
            ab = nt.nodes.new("ShaderNodeMath"); ab.operation = 'ABSOLUTE'
            lt = nt.nodes.new("ShaderNodeMath"); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = 0.0018
            nt.links.new(sp_.outputs["Z"], sd.inputs[0]); nt.links.new(sd.outputs[0], ab.inputs[0]); nt.links.new(ab.outputs[0], lt.inputs[0])
            mxs, A_, B_, O_ = newmix(nt); B_.default_value = (*[c * 0.45 for c in lin(J["color"])], 1)
            nt.links.new(lt.outputs[0], mxs.inputs[0]); nt.links.new(cr.outputs[0], A_); nt.links.new(O_, b.inputs["Base Color"])
        else:
            nt.links.new(cr.outputs[0], b.inputs["Base Color"])
    def rim(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(J.get("lining", "2a2522")), 1); b.inputs["Roughness"].default_value = 0.7
    lm, rm = mat("leather", leather), mat("rim", rim)
    for o in [x for x in (jk, col) if x]:
        o.data.materials.clear(); o.data.materials.append(lm); o.data.materials.append(rm)
        for p in o.data.polygons: p.material_index = 0
    if RS:
        nt = lm.node_tree; b = nt.nodes["Principled BSDF"]
        src = b.inputs["Base Color"].links[0].from_socket
        ca = nt.nodes.new("ShaderNodeAttribute"); ca.attribute_name = "cuffband"
        mxc = nt.nodes.new("ShaderNodeMix"); mxc.data_type = 'RGBA'
        ci = [i for i in mxc.inputs if i.type == 'RGBA']; co = [x for x in mxc.outputs if x.type == 'RGBA']
        nt.links.new(src, ci[0]); ci[1].default_value = (*([1,0,0] if cfg.get("dbgred") else [x * J.get("cuffdark", 0.7) for x in lin(J["color"])]), 1)
        gt_ = nt.nodes.new("ShaderNodeMath"); gt_.operation = 'GREATER_THAN'; gt_.inputs[1].default_value = 0.3
        nt.links.new(ca.outputs["Fac"], gt_.inputs[0]); nt.links.new(gt_.outputs[0], mxc.inputs[0]); nt.links.new(co[0], b.inputs["Base Color"])
    if False:
        def cuffmat(nt):
            b = nt.nodes["Principled BSDF"]; c = [x * J.get("cuffdark", 0.62) for x in lin(J["color"])]
            b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = 0.85; b.inputs["Sheen Weight"].default_value = 0.2
            nz = nt.nodes.new("ShaderNodeTexWave"); nz.wave_type = 'RINGS'; nz.inputs["Scale"].default_value = 3; nz.inputs["Distortion"].default_value = 4
            bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.3; nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
        cuff.data.materials[0] = mat("cuff", cuffmat)

if J and J.get("biker"):
    # lapels: raised panels on the chest beside the opening, widening towards the collar
    lz0, lz1, lwid = J.get("lapz0", 0.745), J.get("lapz1", 0.858), J.get("lapw", 0.07)
    def lkeep(p):
        x, y, z = p
        if y > ybody or not (lz0 * H < z < lz1 * H): return False
        t = (z / H - lz0) / (lz1 - lz0)                 # 0 bottom .. 1 top
        wl = lwid * min(1, t / J.get("lapgrow", 0.75)) * (1 if t < 0.85 else max(0.45, 1 - (t - 0.85) * 3.5))
        return ow <= abs(x) < ow + wl
    lap = helper("helper-tights", lkeep); lap.name = "lapels"
    for m in list(lap.modifiers):
        if m.type == 'SUBSURF': lap.modifiers.remove(m)
    d3 = lap.modifiers.new("disp", 'DISPLACE'); d3.strength = J.get("loft", 0.011) + J.get("lapup", 0.0075); d3.mid_level = 0
    s3 = lap.modifiers.new("sol", 'SOLIDIFY'); s3.thickness = 0.006; s3.offset = 1; s3.use_rim = True; s3.material_offset_rim = 1
    b3 = lap.modifiers.new("sub", 'SUBSURF'); b3.levels = 1; b3.render_levels = 2
    for p in lap.data.polygons: p.use_smooth = True
    lap.data.materials.clear(); lap.data.materials.append(lm); lap.data.materials.append(rm)
    for p in lap.data.polygons: p.material_index = 0
    def metal(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (0.75, 0.74, 0.72, 1)
        b.inputs["Metallic"].default_value = 1.0; b.inputs["Roughness"].default_value = 0.25
    mm_ = mat("metal", metal)
    def teeth(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Metallic"].default_value = 1.0; b.inputs["Roughness"].default_value = 0.3
        tc = nt.nodes.new("ShaderNodeTexCoord"); sp = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sp.inputs[0])
        wv = nt.nodes.new("ShaderNodeMath"); wv.operation = 'SINE'
        ml = nt.nodes.new("ShaderNodeMath"); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = 2 * math.pi / 0.0045
        nt.links.new(sp.outputs["Z"], ml.inputs[0]); nt.links.new(ml.outputs[0], wv.inputs[0])
        cr = nt.nodes.new("ShaderNodeValToRGB"); cr.color_ramp.interpolation = 'CONSTANT'
        cr.color_ramp.elements[0].color = (0.08, 0.08, 0.08, 1); cr.color_ramp.elements[1].position = 0.45; cr.color_ramp.elements[1].color = (0.78, 0.77, 0.74, 1)
        mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 1
        nt.links.new(wv.outputs[0], mr.inputs[0]); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs["Base Color"])
    tm = mat("teeth", teeth)
    # zip line along the wearer's left open edge (hem -> lapel bottom), from the posed, lofted jacket surface
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    side = J.get("zipside", 1)
    for zf in np.linspace(J.get("len", 0.555) + 0.004, lz0 + 0.004, 16):
        cand = [i for i in tids if y_ok(i)] if False else None
        band = np.where((np.abs(P[:, 2] - zf * H) < 0.006) & (P[:, 1] < ybody) & (side * P[:, 0] >= ow) & (side * P[:, 0] < ow + 0.03))[0]
        band = [i for i in band if i in tset]
        if not band: continue
        i = min(band, key=lambda k: side * P[k, 0])
        pts.append(Vector((side * (ow + 0.004), P[i, 1] - J.get("loft", 0.011) - 0.0045, zf * H)))
    cu = bpy.data.curves.new("zip", 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
    cu.bevel_depth = 0.0032; cu.bevel_resolution = 1
    zo = bpy.data.objects.new("zip", cu); bpy.context.collection.objects.link(zo); zo.data.materials.append(tm)
    zo.scale = (1, 1, 1)
    # zip pull near the bottom and snaps on the lapel tips
    if pts:
        bpy.ops.mesh.primitive_cube_add(size=1, location=pts[1] + Vector((0, -0.004, -0.012)))
        pull = bpy.context.active_object; pull.scale = (0.008, 0.002, 0.022); pull.data.materials.append(mm_)
        bv = pull.modifiers.new("bv", 'BEVEL'); bv.width = 0.15; bv.segments = 2
    for sx_ in (1, -1):
        tz = (lz0 + (lz1 - lz0) * 0.72) * H
        band = np.where((np.abs(P[:, 2] - tz) < 0.008) & (P[:, 1] < ybody) & (np.abs(P[:, 0] - sx_ * (ow + lwid * 0.82)) < 0.01))[0]
        print("SNAP band", sx_, len(band))
        if len(band):
            yy = P[band, 1].min() - J.get("loft", 0.011) - J.get("lapup", 0.0075) - 0.009
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.0055, location=(sx_ * (ow + lwid * 0.8), yy, tz)); sn = bpy.context.active_object
            sn.scale = (1, 0.45, 1); sn.data.materials.append(mm_)
            for p in sn.data.polygons: p.use_smooth = True

if J and J.get("tape"):
    bpy.context.view_layer.update()
    def tapem(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(J["tape"]), 1); b.inputs["Roughness"].default_value = 0.8
    tpm = mat("tape", tapem)
    for side in (1, -1):
        pts = []
        for zf in np.linspace(J.get("len", 0.555) + 0.012, J.get("neck", 0.87) - J.get("tapetop", 0.03), 22):
            if J.get("cut"):
                band = [i for i in np.where((np.abs(P[:, 2] - zf * H) < 0.008) & (P[:, 1] < ybody) & (np.abs(P[:, 0] - side * ow) < 0.012))[0] if i in tset]
                if not band: continue
                yy = min(P[k, 1] for k in band)
                pts.append(Vector((side * (ow + J.get("tapein", 0.002)), yy - J.get("loft", 0.011) - 0.0035, zf * H))); continue
            band = [i for i in np.where((np.abs(P[:, 2] - zf * H) < 0.006) & (P[:, 1] < ybody) & (side * P[:, 0] >= ow) & (side * P[:, 0] < ow + 0.03))[0] if i in tset]
            if not band: continue
            i = min(band, key=lambda k: side * P[k, 0])
            pts.append(Vector((P[i, 0] + side * J.get("tapein", 0.0), P[i, 1] - J.get("loft", 0.011) - 0.0035, zf * H)))
        if len(pts) < 2: continue
        # smooth the edge line so the tape runs straight-ish
        xs = [p.x for p in pts]
        for k in range(len(pts)):
            win = xs[max(0, k - 2):k + 3]; pts[k].x = sum(win) / len(win)
        cu = bpy.data.curves.new("tape", 'CURVE'); cu.dimensions = '3D'
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
        cu.bevel_depth = J.get("tapew", 0.0045); cu.bevel_resolution = 1
        to = bpy.data.objects.new("tape", cu); bpy.context.collection.objects.link(to); to.data.materials.append(tpm)
        to.scale = (1, 1, 1)

# --- tee print (original abstract line art) on the chest
if cfg.get("print"):
    nt = suit.data.materials[0].node_tree; b = nt.nodes["Principled BSDF"]
    src = b.inputs["Base Color"].links[0].from_socket
    tc = nt.nodes.new("ShaderNodeTexCoord"); sp_ = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sp_.inputs[0])
    def rng(sock, lo, hi):
        a_ = nt.nodes.new("ShaderNodeMath"); a_.operation = 'GREATER_THAN'; a_.inputs[1].default_value = lo; nt.links.new(sock, a_.inputs[0])
        c_ = nt.nodes.new("ShaderNodeMath"); c_.operation = 'LESS_THAN'; c_.inputs[1].default_value = hi; nt.links.new(sock, c_.inputs[0])
        m_ = nt.nodes.new("ShaderNodeMath"); m_.operation = 'MULTIPLY'; nt.links.new(a_.outputs[0], m_.inputs[0]); nt.links.new(c_.outputs[0], m_.inputs[1]); return m_.outputs[0]
    px = cfg["print"]
    rx = rng(sp_.outputs["X"], px[0], px[1]); rz = rng(sp_.outputs["Z"], px[2] * H, px[3] * H); ry = rng(sp_.outputs["Y"], -1, ybody_s)
    m1 = nt.nodes.new("ShaderNodeMath"); m1.operation = 'MULTIPLY'; nt.links.new(rx, m1.inputs[0]); nt.links.new(rz, m1.inputs[1])
    m2 = nt.nodes.new("ShaderNodeMath"); m2.operation = 'MULTIPLY'; nt.links.new(m1.outputs[0], m2.inputs[0]); nt.links.new(ry, m2.inputs[1])
    vo = nt.nodes.new("ShaderNodeTexVoronoi"); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs["Scale"].default_value = 28
    wv = nt.nodes.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 25; wv.inputs["Distortion"].default_value = 8
    nt.links.new(tc.outputs["Object"], vo.inputs["Vector"]); nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
    l1 = nt.nodes.new("ShaderNodeMath"); l1.operation = 'LESS_THAN'; l1.inputs[1].default_value = 0.025; nt.links.new(vo.outputs["Distance"], l1.inputs[0])
    l2 = nt.nodes.new("ShaderNodeMath"); l2.operation = 'GREATER_THAN'; l2.inputs[1].default_value = 0.93; nt.links.new(wv.outputs["Fac"], l2.inputs[0])
    mx_ = nt.nodes.new("ShaderNodeMath"); mx_.operation = 'MAXIMUM'; nt.links.new(l1.outputs[0], mx_.inputs[0]); nt.links.new(l2.outputs[0], mx_.inputs[1])
    m3 = nt.nodes.new("ShaderNodeMath"); m3.operation = 'MULTIPLY'; nt.links.new(m2.outputs[0], m3.inputs[0]); nt.links.new(mx_.outputs[0], m3.inputs[1])
    mxp, A_, B_, O_ = newmix(nt); B_.default_value = (*lin("55565a"), 1)
    nt.links.new(src, A_); nt.links.new(m3.outputs[0], mxp.inputs[0]); nt.links.new(O_, b.inputs["Base Color"])

def surf_pt(x, z, side_off=0.0):
    band = np.where((np.abs(P[:, 2] - z) < 0.014) & (np.abs(P[:, 0] - x) < 0.014) & (P[:, 1] < yc + 0.02))[0]
    band = [i for i in band if i in tset_s] if tset_s else list(band)
    if not band: return None
    i = min(band, key=lambda k: P[k, 1]); return Vector((x, P[i, 1] - side_off, z))
def curve_obj(name, pts, depth, matl):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
    cu.bevel_depth = depth; cu.bevel_resolution = 1
    o = bpy.data.objects.new(name, cu); bpy.context.collection.objects.link(o); o.data.materials.append(matl); return o
def plainmat(name, hexc, rough=0.7, metal=0.0):
    def f(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(hexc), 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    return mat(name, f)
if J and J.get("pockets"):
    tpm2 = plainmat("ptape", J.get("tape", "4a4b4e")); mtl = plainmat("pmetal", "b9b7b2", 0.3, 1.0)
    for sgn in (1, -1):
        pts = []
        for t in np.linspace(0, 1, 8):
            x = sgn * (J["pockets"][0] + 0.02 * (1 - t)); z = (J["pockets"][1] + (J["pockets"][2] - J["pockets"][1]) * t) * H
            p = surf_pt(x, z, J.get("loft", 0.011) + 0.0085)
            if p: pts.append(p)
        print("POCKET pts", sgn, len(pts))
        if len(pts) > 1:
            curve_obj("pocket", pts, 0.0022, tpm2)
            bpy.ops.mesh.primitive_cube_add(size=1, location=pts[-1] + Vector((0, -0.003, -0.01))); pl = bpy.context.active_object
            pl.scale = (0.006, 0.002, 0.018); pl.data.materials.append(mtl)
if cfg.get("chain"):
    gm = plainmat("gold", "d8b25a", 0.25, 1.0)
    nz = cfg["chain"] * H
    ring = [i for i in bodyidx if abs(P[i, 2] - nz) < 0.012]
    pts = []
    for ang in np.linspace(-math.pi * 0.95, math.pi * 0.95, 40):
        dx, dy = math.sin(ang), -math.cos(ang)
        best = max(ring, key=lambda i: (P[i, 0] * dx + (P[i, 1] - yc) * dy) - 3 * abs(P[i, 0] * dy - (P[i, 1] - yc) * dx))
        r = (P[best, 0]**2 + (P[best, 1] - yc)**2) ** .5 + 0.004
        drop = 0.035 * max(0, math.cos(ang)) ** 2
        pts.append(Vector((dx * r, yc + dy * r, nz - drop)))
    curve_obj("chain", pts, 0.0011, gm)
if cfg.get("wristband"):
    bm_ = plainmat("band", "2d2621", 0.6)
    for side in cfg["wristband"]:
        pb = rig.pose.bones[f"lowerarm02.{side}"]; tail = rig.matrix_world @ pb.tail; hd = rig.matrix_world @ pb.head
        ax_ = (tail - hd).normalized()
        for k in range(3):
            bpy.ops.mesh.primitive_torus_add(major_radius=0.031, minor_radius=0.0022, location=tail - ax_ * (0.012 + k * 0.006))
            tor = bpy.context.active_object; tor.rotation_euler = ax_.to_track_quat('Z', 'Y').to_euler(); tor.data.materials.append(bm_)
            for p in tor.data.polygons: p.use_smooth = True

if J and J.get("standcollar"):
    cz = J["standcollar"][0] * H; ch = J["standcollar"][1]; gap = J["standcollar"][2]
    ring = [i for i in bodyidx if abs(P[i, 2] - cz) < 0.01 and (P[i, 0]**2 + (P[i, 1] - yc)**2) ** .5 < 0.08]
    vs, fs = [], []
    angs = np.linspace(gap, 2 * math.pi - gap, 36)
    for k, ang in enumerate(angs):
        dx, dy = math.sin(ang), -math.cos(ang)
        best = max(ring, key=lambda i: (P[i, 0] * dx + (P[i, 1] - yc) * dy) - 3 * abs(P[i, 0] * dy - (P[i, 1] - yc) * dx))
        r = (P[best, 0]**2 + (P[best, 1] - yc)**2) ** .5 + J.get("collar_off", 0.016)
        vs.append((dx * r, yc + dy * r, cz - 0.01)); vs.append((dx * (r + 0.006), yc + dy * (r + 0.006), cz + ch))
        if k: fs.append((2 * k - 2, 2 * k, 2 * k + 1, 2 * k - 1))
    me_ = bpy.data.meshes.new("collar"); me_.from_pydata(vs, [], fs); me_.update()
    co_ = bpy.data.objects.new("collar", me_); bpy.context.collection.objects.link(co_)
    sl = co_.modifiers.new("sol", 'SOLIDIFY'); sl.thickness = 0.005; sl.use_rim = True; sl.material_offset_rim = 0
    sb_ = co_.modifiers.new("sub", 'SUBSURF'); sb_.levels = 2; sb_.render_levels = 2
    for p in co_.data.polygons: p.use_smooth = True
    co_.data.materials.append(lm); co_.data.materials.append(rm)

# --- teeth from the basemesh helpers
if cfg.get("teeth"):
    tth = []
    for vg in ("helper-upper-teeth", "helper-lower-teeth"):
        t_ = helper(vg, lambda p: True)
        for m in list(t_.modifiers):
            if m.type == 'SUBSURF': t_.modifiers.remove(m)
        sb_ = t_.modifiers.new("sub", 'SUBSURF'); sb_.levels = 1; sb_.render_levels = 2
        for p in t_.data.polygons: p.use_smooth = True
        tth.append(t_)
    def tm_(nt):
        b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin("ece6da"), 1); b.inputs["Roughness"].default_value = 0.3
        b.inputs["Subsurface Weight"].default_value = 0.1
    tmat = mat("teeth_w", tm_)
    for t_ in tth: setmat(t_, tmat)

# --- moustache (shell over the upper lip, with bars down past the mouth corners)
MU = cfg.get("moustache")
if MU:
    li = h.vertex_groups["lips"].index
    lids = [v.index for v in h.data.vertices if any(g.group == li for g in v.groups)]
    LP = P[lids]; mcz = LP[:, 2].mean(); mtop = LP[:, 2].max(); mbot = LP[:, 2].min(); mw = np.abs(LP[:, 0]).max(); mfront = LP[:, 1].min()
    lset = set(lids)
    def mkeep(p):
        x, y, z = p
        if y > mfront + MU.get('depth', 0.045): return False
        ax = abs(x)
        top = mtop + MU.get("h", 0.013) - 0.004 * (ax / mw) ** 2
        if ax <= mw * 0.95 and mtop - 0.0005 < z < top: return True        # over the upper lip
        if MU.get("bars") and mw * 0.82 < ax < mw * 0.82 + MU.get("barw", 0.009) and mbot - MU.get("drop", 0.02) < z < top: return True
        return False
    mo = h.copy(); mo.data = h.data.copy(); bpy.context.collection.objects.link(mo)
    ids = [i for i in bodyidx if mkeep(P[i]) and i not in lset]
    kg = mo.vertex_groups.new(name="keep"); kg.add(ids, 1.0, 'REPLACE')
    for m in mo.modifiers:
        if m.type == 'MASK': m.vertex_group = "keep"
    print("moustache verts", len(ids))
    smm = mo.modifiers.new("sm", 'SMOOTH'); smm.factor = 0.8; smm.iterations = 4
    dpm = mo.modifiers.new("disp", 'DISPLACE'); dpm.strength = MU.get("vol", 0.0035); dpm.mid_level = 0
    som = mo.modifiers.new("sol", 'SOLIDIFY'); som.thickness = 0.002; som.offset = -1
    sbm = mo.modifiers.new("sub", 'SUBSURF'); sbm.levels = 1; sbm.render_levels = 2
    for p in mo.data.polygons: p.use_smooth = True
    if hair: setmat(mo, hmm)

sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = cfg.get("samples", 48); sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = cfg.get("res", (600, 760))
sc.view_settings.view_transform = cfg.get('vt','Standard'); sc.view_settings.exposure = cfg.get("exp", 0)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (*lin(cfg.get("bg", "c9ced6")), 1)
w.node_tree.nodes["Background"].inputs[1].default_value = cfg.get("bgE", 0.5)
shot = cfg.get("shot", "portrait")
if shot.startswith("g_"):
    bcn = GT["bc"]
    if shot == "g_front": tgt = bcn + Vector((0.12, 0, 0.18)); dist = 2.3; lens = 50
    elif shot == "g_lefthand": tgt = GT["G"](GT["fret_u"](cfg.get("fret", 3)), -0.01, 0.0); dist = 0.55; lens = 60
    elif shot == "g_righthand": tgt = GT["G"](0.04, 0.0, 0.03); dist = 0.6; lens = 60
    elif shot == "g_side": tgt = bcn + Vector((0, 0, 0.1)); dist = 2.3; lens = 50
    elif shot == "g_full": tgt = Vector((0, yc, H * 0.5)); dist = H * 1.95; lens = 50
    elif shot in ("g_wristL", "g_wristR"):
        sd_ = shot[-1]; pbw = rig.pose.bones[f"wrist.{sd_}"]; tgt = (pbw.head + pbw.tail) / 2 * 0.5 + pbw.head * 0.5; dist = 0.42; lens = 60
    elif shot == "g_top": tgt = GT["G"](-0.05, 0.1, 0.05); dist = 0.9; lens = 50
if shot == "portrait": tgt = Vector((0, yc - 0.02, H * 0.78)); dist = H * 1.0; lens = 60
elif shot == "face": tgt = Vector((0, yc - 0.05, H * 0.925)); dist = H * 0.55; lens = 70
elif shot == "full": tgt = Vector((0, yc, H * 0.5)); dist = H * 1.95; lens = 50
yaw = math.radians(cfg.get("yaw", 22))
camd = Vector((math.sin(yaw), -math.cos(yaw), 0.06)).normalized()
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = lens; cam.location = tgt + camd * dist
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
def light(name, loc, energy, size, col):
    l = bpy.data.objects.new(name, bpy.data.lights.new(name, 'AREA')); sc.collection.objects.link(l)
    l.location = loc; l.data.energy = energy; l.data.color = col; l.data.size = size
    l.rotation_euler = (tgt - l.location).to_track_quat('-Z', 'Y').to_euler()
k = cfg.get("kE", 22)
light("key", tgt + Vector((-1.1, -1.7, 0.8)), k * 4, 1.0, (1, 0.95, 0.88))
light("fill", tgt + Vector((1.7, -1.3, 0.1)), k * 1.4, 1.6, (0.88, 0.94, 1))
light("rim", tgt + Vector((0.7, 1.6, 0.9)), k * 3, 0.7, (1, 1, 1))
print("ATTRS", [a.name for a in h.data.attributes], h.data.attributes["brow"].data[0].value if "brow" in h.data.attributes else None, max(x.value for x in h.data.attributes["brow"].data))
if cfg.get("mic"):
    li_ = h.vertex_groups["lips"].index
    lp_ = [v.index for v in h.data.vertices if any(g.group == li_ for g in v.groups)]
    mc = P[max(lp_, key=lambda i: P[i, 0])]
    ear = [i for i in bodyidx if 0.915 * H < P[i, 2] < 0.95 * H and P[i, 0] > 0]
    ep = P[max(ear, key=lambda i: P[i, 0])]
    print("MIC ear", ep.round(3), "mouth", mc.round(3), "H", round(H,3))
    pts = [Vector((ep[0] - 0.006, ep[1] + 0.012, ep[2] + 0.03)), Vector((ep[0] + 0.004, ep[1] - 0.004, ep[2] + 0.004)),
           Vector((ep[0] + 0.002, ep[1] - 0.02, ep[2] - 0.016)), Vector(((ep[0] + mc[0]) / 2 + 0.018, (ep[1] + mc[1]) / 2 - 0.012, (ep[2] + mc[2]) / 2 - 0.006)),
           Vector((mc[0] + 0.014, mc[1] - 0.012, mc[2] - 0.002))]
    cu = bpy.data.curves.new("mic", 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1)
    for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
    sp.use_endpoint_u = True; sp.order_u = 3; cu.bevel_depth = 0.0011; cu.resolution_u = 12
    mo_ = bpy.data.objects.new("mic", cu); bpy.context.collection.objects.link(mo_)
    def micm(nt):
        bb = nt.nodes["Principled BSDF"]; bb.inputs["Base Color"].default_value = (*lin("d8c6a6"), 1); bb.inputs["Roughness"].default_value = 0.35
    mm_ = mat("micm", micm); mo_.data.materials.append(mm_)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.0032, location=pts[-1]); cap = bpy.context.active_object; cap.scale = (1, 1, 1.6); cap.data.materials.append(mm_)
if cfg.get("hidejacket"):
    for o in bpy.data.objects:
        if o.name.startswith("jacket"): o.hide_render = True
if cfg.get("dbg"):
    for o in bpy.data.objects:
        if not o.hide_render and o.type in ("MESH","CURVE"): print("OBJ", o.name, o.type, [m.name for m in o.data.materials if m], tuple(round(x,3) for x in o.dimensions), tuple(round(x,3) for x in o.location), [m.type for m in getattr(o,'modifiers',[])][:8])
if cfg.get("export"):
    exec(open("/tmp/av/export.py").read()); sys.exit(0)
if cfg.get("blend"): bpy.ops.wm.save_as_mainfile(filepath=cfg["blend"])
sc.render.filepath = cfg["out"]
t = time.time(); bpy.ops.render.render(write_still=True); print("RENDER", round(time.time() - t, 1), cfg["out"])
