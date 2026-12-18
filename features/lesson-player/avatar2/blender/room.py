# --- background room for the lesson videos (render preview). exec'd by build.py when cfg["room"] is set ---
import bpy, bmesh, math
from mathutils import Vector, Matrix
RM = cfg["room"]
RCOL = bpy.data.collections.new("room"); bpy.context.scene.collection.children.link(RCOL)

def rmat(name, hexc, r=0.6, m=0.0, emit=0.0, img=None):
    mm = bpy.data.materials.new(name); mm.use_nodes = True; nt = mm.node_tree
    b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(hexc), 1)
    b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m
    if emit: b.inputs["Emission Color"].default_value = (*lin(hexc), 1); b.inputs["Emission Strength"].default_value = emit
    if img:
        tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(img); nt.links.new(tx.outputs[0], b.inputs["Base Color"])
    return mm

def link(o):
    for c in o.users_collection: c.objects.unlink(o)
    RCOL.objects.link(o); return o

def cube(name, loc, size, matl, rot=(0, 0, 0)):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); RCOL.objects.link(o)
    o.location = loc; o.scale = size; o.rotation_euler = rot; o.data.materials.append(matl); return o

def cyl(name, loc, r, depth, matl, rot=(0, 0, 0), verts=32):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=r, radius2=r, depth=depth); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); RCOL.objects.link(o); o.location = loc; o.rotation_euler = rot; o.data.materials.append(matl)
    for p in o.data.polygons: p.use_smooth = True
    return o

def slab(name, pts, depth, matl, frame, bevel=0.004):
    """extrude a 2D outline (u, v) by depth along -w, placed with frame matrix"""
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    vs = [bm.verts.new((a, b, 0)) for a, b in pts]; f = bm.faces.new(vs)
    ex = bmesh.ops.extrude_face_region(bm, geom=[f])
    for e in ex["geom"]:
        if isinstance(e, bmesh.types.BMVert): e.co.z -= depth
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); RCOL.objects.link(o); o.matrix_world = frame
    for m_ in matl: o.data.materials.append(m_)
    if len(matl) > 1:
        for p in o.data.polygons: p.material_index = 0 if abs(p.normal.z) > 0.9 else 1
    if bevel:
        bv = o.modifiers.new("bv", 'BEVEL'); bv.width = bevel; bv.segments = 2
    return o

def frame_of(origin, u, w):
    u = Vector(u).normalized(); w = Vector(w).normalized(); v = w.cross(u).normalized()
    M = Matrix((u, v, w)).transposed().to_4x4(); M.translation = Vector(origin); return M

# ---- generic guitar outlines (u along the neck, v across) ----
def acoustic_outline(scale=1.0, n=72):
    pts = []
    for k in range(n):
        t = 2 * math.pi * k / n; x = math.cos(t); y = math.sin(t)
        uu = -0.02 + 0.25 * x
        rad = 0.19 if uu < -0.02 else 0.19 - (uu + 0.02) * 0.2
        waist = 1 - 0.18 * math.exp(-((uu - 0.02) / 0.05) ** 2)
        pts.append((uu * scale, y * rad * waist * scale))
    return pts

def electric_outline(n=96):
    pts = []
    for k in range(n):
        t = 2 * math.pi * k / n; x = math.cos(t); y = math.sin(t)
        uu = -0.02 + 0.22 * x
        rad = 0.165 if uu < -0.03 else 0.165 - (uu + 0.03) * 0.35
        waist = 1 - 0.22 * math.exp(-((uu - 0.0) / 0.045) ** 2)
        # two horns reaching up the neck, the upper one longer
        horn = 0.0
        if uu > 0.03:
            horn = (0.09 if y > 0 else 0.06) * math.exp(-((abs(y) - 0.75) / 0.22) ** 2)
        pts.append((uu + horn * max(0, x), y * max(rad * waist, 0.035)))
    return pts

def guitar(name, kind, origin, u, w, top, side, board="2a1a12", pick=None, scale=1.0):
    M = frame_of(origin, u, w)
    mt, ms, mb = rmat(name + "_top", top, 0.35), rmat(name + "_side", side, 0.45), rmat(name + "_board", board, 0.6)
    if FIN.get(name):
        fz = FIN[name]; nt = mt.node_tree; b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        if fz.get("burst"):   # colour fades from the centre of the body to a dark edge, with fine wood grain
            gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = 'SPHERICAL'
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (4.2, 4.2, 4.2); mp.inputs["Location"].default_value = (0.15, 0, 0)
            nt.links.new(tc.outputs["Object"], mp.inputs[0]); nt.links.new(mp.outputs[0], gr.inputs[0])
            cr = nt.nodes.new("ShaderNodeValToRGB"); el = cr.color_ramp.elements
            el[0].position = 0.0; el[0].color = (*lin(fz["burst"][2]), 1); el[1].position = 0.75; el[1].color = (*lin(fz["burst"][0]), 1)
            e2 = el.new(0.35); e2.color = (*lin(fz["burst"][1]), 1)
            nt.links.new(gr.outputs["Fac"], cr.inputs[0])
            wv = nt.nodes.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 40; wv.inputs["Distortion"].default_value = 3
            nt.links.new(tc.outputs["Object"], wv.inputs[0])
            mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 0.12
            mi = [i for i in mx.inputs if i.type == 'RGBA']; mo = [x for x in mx.outputs if x.type == 'RGBA']
            nt.links.new(cr.outputs["Color"], mi[0]); nt.links.new(wv.outputs["Color"], mi[1]); nt.links.new(mo[0], b.inputs["Base Color"])
            b.inputs["Roughness"].default_value = 0.18; b.inputs["Coat Weight"].default_value = 0.6
        if fz.get("sparkle"):  # metal-flake finish
            nz = nt.nodes.new("ShaderNodeTexVoronoi"); nz.inputs["Scale"].default_value = 900
            nt.links.new(tc.outputs["Object"], nz.inputs[0])
            mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs[3].default_value = 0.15; mr.inputs[4].default_value = 0.55
            nt.links.new(nz.outputs["Distance"], mr.inputs[0]); nt.links.new(mr.outputs[0], b.inputs["Roughness"])
            b.inputs["Metallic"].default_value = fz["sparkle"]; b.inputs["Coat Weight"].default_value = 0.8
    metal = rmat(name + "_metal", "cfd2d6", 0.25, 1.0)
    if kind == "electric":
        slab(name + "_body", electric_outline(), 0.045, [mt, mt], M, 0.008); depth = 0.045; nut = 0.50
    else:
        s = 0.92 if kind == "classical" else 1.0
        slab(name + "_body", acoustic_outline(s), 0.10 * s, [mt, ms], M, 0.006); depth = 0.10 * s; nut = 0.53 * s
    def bx(nm, c, sz, mm):
        o = cube(name + nm, (0, 0, 0), sz, mm); o.matrix_world = M @ Matrix.Translation(Vector(c)) @ Matrix.Diagonal((*sz, 1)); o.scale = (1, 1, 1)
        o.matrix_world = M @ Matrix.Translation(Vector(c)) @ Matrix.Diagonal((*sz, 1)); return o
    neck_start = 0.14 if kind == "electric" else 0.2
    bx("_neck", ((neck_start + nut) / 2, 0, -0.012), (nut - neck_start, 0.05, 0.024), ms if kind != "electric" else rmat(name + "_maple", "c99a5e", 0.5))
    bx("_fb", ((neck_start - 0.06 + nut) / 2, 0, 0.004), (nut - neck_start + 0.06, 0.052, 0.008), mb)
    hs_c = rmat(name + "_head", top if kind == "electric" else board, 0.4)
    bx("_head", (nut + 0.09, 0, -0.006), (0.18, 0.075 if kind != "electric" else 0.065, 0.016), hs_c)
    for i in range(3):
        for sgn in (-1, 1):
            o = cyl(name + "_peg", (0, 0, 0), 0.006, 0.03, metal); o.matrix_world = M @ Matrix.Translation((nut + 0.05 + i * 0.045, sgn * 0.045, -0.006)) @ Matrix.Rotation(math.pi / 2, 4, 'X')
    for n_ in range(1, 20):
        uu = nut - 0.645 * scale * (1 - 2 ** (-n_ / 12))
        if uu < neck_start - 0.05: break
        bx("_fret", (uu, 0, 0.0095), (0.0022, 0.052, 0.002), metal)
    if kind == "electric":
        pg = rmat(name + "_pg", pick or "f4f1ea", 0.4)
        bx("_pu1", (-0.02, 0, 0.003), (0.03, 0.075, 0.006), rmat(name + "_pu", "1b1b1b", 0.5))
        bx("_pu2", (0.07, 0, 0.003), (0.03, 0.075, 0.006), rmat(name + "_pu", "1b1b1b", 0.5))
        bx("_br", (-0.12, 0, 0.004), (0.035, 0.08, 0.008), metal)
        for i, (a, b) in enumerate([(-0.15, -0.09), (-0.12, -0.12), (-0.18, -0.06)]):
            o = cyl(name + "_knob", (0, 0, 0), 0.011, 0.016, pg); o.matrix_world = M @ Matrix.Translation((a, b, 0.006))
        brg = -0.12
    else:
        hole = rmat(name + "_hole", "0d0a08", 0.9)
        o = cyl(name + "_sh", (0, 0, 0), 0.043 * (0.95 if kind == "classical" else 1), 0.002, hole, verts=48); o.matrix_world = M @ Matrix.Translation((0.08, 0, 0.001))
        ring = cyl(name + "_ring", (0, 0, 0), 0.05, 0.0012, rmat(name + "_ringm", "3a2a1e", 0.5), verts=48); ring.matrix_world = M @ Matrix.Translation((0.08, 0, 0.0004))
        brg = nut - 0.645 * scale
        bx("_bridge", (brg, 0, 0.005), (0.03, 0.15 if kind == "classical" else 0.14, 0.01), mb)
        if pick and kind == "acoustic":
            pts = [(0.02 + 0.07 * math.cos(t), -0.075 + 0.05 * math.sin(t)) for t in [2 * math.pi * k / 24 for k in range(24)]]
            slab(name + "_pg", pts, 0.001, [rmat(name + "_pgm", pick, 0.4)], M @ Matrix.Translation((0, 0, 0.0015)), 0)
    sm = rmat(name + "_str", "d8d6d0", 0.3, 1.0)
    for i in range(6):
        vv = (i - 2.5) * 0.0085
        o = cube(name + "_s", (0, 0, 0), (1, 1, 1), sm)
        L = nut - brg; o.matrix_world = M @ Matrix.Translation(((nut + brg) / 2, vv, 0.011)) @ Matrix.Diagonal((L, 0.0008, 0.0008, 1))
    return M, depth

def art(name, img, center, w, h, frame_hex="2b2621", mat_border=0.05, canvas=False):
    # frame on the back wall (facing -y); canvas=True: a gallery-wrapped canvas, no frame or mat
    cx, cy, cz = center
    if canvas:
        cube(name + "_canvas", (cx, cy - 0.018, cz), (w, 0.034, h), rmat(name + "_edge", frame_hex, 0.9))
        mat_border = 0.0
    else:
        fr = rmat(name + "_fr", frame_hex, 0.5); pm_ = rmat(name + "_mat", "f6f3ee", 0.9)
        cube(name + "_frame", (cx, cy - 0.012, cz), (w + 0.04, 0.025, h + 0.04), fr)
        cube(name + "_matb", (cx, cy - 0.026, cz), (w, 0.002, h), pm_)
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    iw, ih = w - 2 * mat_border, h - 2 * mat_border
    vs = [bm.verts.new(p) for p in ((-iw / 2, 0, -ih / 2), (iw / 2, 0, -ih / 2), (iw / 2, 0, ih / 2), (-iw / 2, 0, ih / 2))]
    f = bm.faces.new(vs); uvl = bm.loops.layers.uv.new()
    for lp, uv in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): lp[uvl].uv = uv
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); RCOL.objects.link(o); o.location = (cx, cy - (0.0365 if canvas else 0.028), cz)
    o.data.materials.append(rmat(name + "_img", "ffffff", 0.8, img=img))

def wall_hanger(x, z, wall_y, matl):
    cube("hanger", (x, wall_y - 0.02, z), (0.07, 0.04, 0.07), matl)
    cyl("hanger_arm", (x, wall_y - 0.07, z), 0.006, 0.1, matl, rot=(math.pi / 2, 0, 0), verts=12)

def floor_stand(x, y, matl):
    for a in (-0.5, 0.5, math.pi):
        cube("stand_leg", (x + 0.12 * math.sin(a), y + 0.12 * math.cos(a) * 0.6, 0.02), (0.02, 0.26, 0.02), matl, rot=(0, 0, a))
    cube("stand_post", (x, y + 0.1, 0.3), (0.02, 0.02, 0.55), matl, rot=(-0.25, 0, 0))

FIN = {g["name"]: g.get("finish", {}) for g in RM.get("guitars", [])}
# ---- room shell ----
WY = RM.get("wall_y", 1.7)
wall = rmat("wall", RM["wall"], 0.9); floor_m = rmat("floor", RM.get("floor", "9c7350"), 0.55)
cube("backwall", (0, WY + 0.05, 1.5), (8, 0.1, 3.4), wall)
cube("floor", (0, 0, -0.05), (8, 8, 0.1), floor_m)
if RM.get("floor_planks", True):
    seam = rmat("seam", RM.get("floor_seam", "6e4e36"), 0.7)
    for i in range(-20, 21):
        cube("plank", (i * 0.16, 0.5, 0.0005), (0.003, 7, 0.001), seam)
cube("skirting", (0, WY - 0.01, 0.05), (8, 0.02, 0.1), rmat("skirt", RM.get("skirt", "f2eee8"), 0.5))
if RM.get("slats"):
    sl = RM["slats"]; smat = rmat("slat", sl["color"], 0.5)
    n = int(sl["width"] / 0.06)
    for i in range(n):
        cube("slat", (sl["x"] - sl["width"] / 2 + i * 0.06 + 0.02, WY - 0.02, sl["z0"] + sl["h"] / 2), (0.035, 0.03, sl["h"]), smat)
if RM.get("rug"):
    rg = RM["rug"]; cube("rug", (0, 0.15, 0.004), (rg["w"], rg["d"], 0.008), rmat("rug", rg["color"], 0.95))
hm = rmat("hanger", "2a2a2a", 0.4, 0.6)
for g in RM.get("guitars", []):
    k = g["kind"]
    if g.get("mount") == "wall":
        x, z = g["x"], g["z"]
        guitar(g["name"], k, (x, WY - 0.07 - (0.1 if k != "electric" else 0.045), z), (0, 0, 1), (0, -1, 0), g["top"], g.get("side", "6b3a1f"), pick=g.get("pick"))
        wall_hanger(x, z + (0.66 if k != "electric" else 0.62), WY, hm)
    else:
        x, y = g["x"], g.get("y", WY - 0.35); lean = math.radians(g.get("lean", 14))
        u = (math.sin(g.get("yaw", 0)) * 0.0, math.sin(lean), math.cos(lean)); w = (0, -math.cos(lean), math.sin(lean))
        guitar(g["name"], k, (x, y, 0.36), u, w, g["top"], g.get("side", "6b3a1f"), pick=g.get("pick"))
        floor_stand(x, y + 0.08, hm)
for a in RM.get("art", []):
    art(a["name"], a["img"], (a["x"], WY, a["z"]), a["w"], a["h"], a.get("frame", "2b2621"), a.get("mat", 0.05), a.get("canvas", False))
if RM.get("lamp"):
    lx, ly = RM["lamp"]["x"], RM["lamp"].get("y", WY - 0.3)
    bm_ = rmat("lampmetal", "222222", 0.4, 0.8)
    cyl("lamp_base", (lx, ly, 0.01), 0.13, 0.02, bm_); cyl("lamp_pole", (lx, ly, 0.75), 0.01, 1.5, bm_, verts=12)
    cyl("lamp_shade", (lx, ly, 1.55), 0.18, 0.28, rmat("shade", "f3e6cf", 0.9, emit=RM["lamp"].get("glow", 2.0)))
    L = bpy.data.objects.new("lampL", bpy.data.lights.new("lampL", 'POINT')); RCOL.objects.link(L); L.location = (lx, ly, 1.5); L.data.energy = RM["lamp"].get("energy", 60); L.data.color = (1, 0.82, 0.6)
def leaf_mesh(name, L, W, matl, shape="oval", segs=10, bend=0.25, holes=False):
    """a flat leaf along +Z (length L, width W) curving forward by bend*L, built once and reused"""
    me = bpy.data.meshes.new(name); bm = bmesh.new(); rows = []
    for i in range(segs + 1):
        t = i / segs
        if shape == "sword": w = W * (1 - t) ** 0.6 * (0.6 + 0.4 * math.sin(math.pi * min(1, t * 1.6)))
        elif shape == "frond": w = W * math.sin(math.pi * t) ** 0.7 * (1 - 0.3 * t)
        else: w = W * math.sin(math.pi * min(1, t * 0.98)) ** 0.8 * (1 - 0.15 * t)
        z = L * t; y = -bend * L * t * t
        rows.append([bm.verts.new((-w / 2, y, z)), bm.verts.new((0, y - 0.004 * L * (1 - t), z)), bm.verts.new((w / 2, y, z))])
    for i in range(segs):
        for j in range(2):
            if holes and 2 < i < segs - 2 and (i + j) % 3 == 0: continue
            bm.faces.new((rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]))
    bm.to_mesh(me); bm.free(); me.materials.append(matl)
    for p_ in me.polygons: p_.use_smooth = True
    return me

def place(me, name, base, yaw, tilt, roll=0.0, scale=1.0):
    o = bpy.data.objects.new(name, me); RCOL.objects.link(o); o.location = base
    o.rotation_mode = 'YXZ'; o.rotation_euler = (tilt, roll, yaw); o.scale = (scale, scale, scale); return o

if RM.get("plant"):
    PL = RM["plant"]; px, py = PL["x"], PL.get("y", WY - 0.35); kind = PL.get("kind", "slabs")
    import random; rnd = random.Random(PL.get("seed", 3))
    potc = PL.get("pot", "d9d2c5"); pr, ph = PL.get("potr", 0.13), PL.get("poth", 0.32)
    if PL.get("pottype") == "basket":
        cyl("pot", (px, py, ph / 2), pr, ph, rmat("pot", potc, 0.95), verts=40)
        for k in range(6): cyl("weave", (px, py, 0.03 + k * ph / 6), pr + 0.003, 0.006, rmat("weave", "8a6a45", 0.9), verts=40)
    else:
        me = bpy.data.meshes.new("pot"); bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=40, radius1=pr * 0.78, radius2=pr, depth=ph); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new("pot", me); RCOL.objects.link(o); o.location = (px, py, ph / 2); o.data.materials.append(rmat("pot", potc, 0.5 if PL.get("glaze") else 0.85))
        for p_ in o.data.polygons: p_.use_smooth = True
    cyl("soil", (px, py, ph - 0.01), pr * 0.95, 0.01, rmat("soil", "3b2a1e", 1.0))
    top = ph
    if kind == "slabs":
        leaf = rmat("leaf", "4f7a45", 0.6)
        for i in range(22):
            a = rnd.uniform(0, 2 * math.pi); r = rnd.uniform(0.02, 0.12); hh = rnd.uniform(0.35, 0.85)
            cube("leaf", (px + r * math.cos(a), py + r * math.sin(a), 0.32 + hh / 2), (0.06, 0.006, hh), leaf, rot=(rnd.uniform(-0.35, 0.35), rnd.uniform(-0.35, 0.35), a))
    elif kind == "snake":     # upright sword leaves with lighter edges
        lm = rmat("snake", "3f6b3a", 0.5); lm2 = rmat("snake2", "6f8f4a", 0.5)
        for i in range(PL.get("n", 26)):
            a = rnd.uniform(0, 2 * math.pi); r = rnd.uniform(0.0, pr * 0.7); L = rnd.uniform(0.4, 0.85)
            me = leaf_mesh("sl%d" % i, L, rnd.uniform(0.07, 0.095), lm if i % 3 else lm2, "sword", 8, rnd.uniform(0.03, 0.12))
            place(me, "snake", (px + r * math.cos(a), py + r * math.sin(a), top), a + rnd.uniform(-0.6, 0.6), rnd.uniform(-0.22, 0.22))
    elif kind == "fiddle":    # fiddle-leaf fig: a slim trunk with big round leaves
        bark = rmat("bark", "6b5038", 0.8); lm = rmat("fig", "355e2f", 0.45)
        H_ = PL.get("h", 1.35); cyl("trunk", (px, py, top + H_ / 2 * 0.85), 0.018, H_ * 0.85, bark, verts=12)
        me = leaf_mesh("fig", 0.26, 0.17, lm, "oval", 10, 0.18)
        from mathutils import Euler
        n_ = PL.get("n", 30)
        for i in range(n_):
            z = top + 0.45 + (H_ - 0.45) * (i / n_) ** 0.9; a = i * 2.4; tl = rnd.uniform(0.9, 1.35)
            dv = Euler((tl, 0, a), 'YXZ').to_matrix() @ Vector((0, 0, 1))
            scf = rnd.uniform(0.8, 1.1) * (1.15 - 0.35 * i / n_)
            place(me, "figleaf", (px + dv.x * 0.03, py + dv.y * 0.03, z), a, tl, scale=scf)
    elif kind == "monstera":  # wide split leaves on long stems
        stem = rmat("stem", "4c7a3a", 0.6); lm = rmat("monst", "2f5e2c", 0.45)
        me = leaf_mesh("mon", 0.34, 0.4, lm, "oval", 16, 0.3)
        for i in range(PL.get("n", 9)):
            a = i * 2.39 + rnd.uniform(-0.2, 0.2); L = rnd.uniform(0.35, 0.65); tl = rnd.uniform(0.35, 0.8)
            tip = Vector((px + math.sin(a) * L * math.sin(tl), py - math.cos(a) * L * math.sin(tl), top + L * math.cos(tl)))
            mid = (Vector((px, py, top)) + tip) / 2
            o = cyl("mstem", mid, 0.006, L, stem, verts=8); o.rotation_euler = (Vector((0, 0, 1))).rotation_difference((tip - Vector((px, py, top))).normalized()).to_euler()
            place(me, "mleaf", tip, -a + math.pi, rnd.uniform(0.9, 1.25), scale=rnd.uniform(0.8, 1.15))
    elif kind == "olive":     # small olive tree: thin trunk, cloud of small silvery leaves
        bark = rmat("bark", "7a6a58", 0.8); lm = rmat("olive", "7d8f6a", 0.6)
        H_ = PL.get("h", 1.3); cyl("trunk", (px, py, top + H_ * 0.35), 0.016, H_ * 0.7, bark, verts=10)
        me = leaf_mesh("ol", 0.085, 0.022, lm, "sword", 4, 0.05)
        for i in range(PL.get("n", 480)):
            u = rnd.random(); a = rnd.uniform(0, 2 * math.pi); r = 0.26 * math.sqrt(rnd.random())
            c = Vector((px + r * math.cos(a), py + r * math.sin(a) * 0.8, top + H_ * 0.6 + rnd.uniform(-0.2, 0.22) * (1 - 0.5 * r / 0.26)))
            place(me, "oleaf", c, rnd.uniform(0, 6.28), rnd.uniform(0.3, 2.2), rnd.uniform(-0.5, 0.5))
    elif kind == "palm":      # areca-style palm: arching fronds of narrow leaflets
        stem = rmat("stem", "6f8a3c", 0.6); lm = rmat("palm", "4d7d36", 0.5)
        lf = leaf_mesh("pl", 0.16, 0.018, lm, "sword", 4, 0.05)
        for f in range(PL.get("n", 8)):
            a = f * 2.39; tl = rnd.uniform(0.12, 0.45); L = rnd.uniform(0.75, 1.05)
            pts = []
            for k in range(14):
                t = k / 13; d = Vector((math.sin(a) * math.sin(tl), -math.cos(a) * math.sin(tl), math.cos(tl)))
                pts.append(Vector((px, py, top)) + d * L * t + Vector((math.sin(a), -math.cos(a), 0)) * 0.35 * L * t * t - Vector((0, 0, 0.28 * L * t ** 2.2)))
            for k in range(2, 13):
                for sg in (-1, 1):
                    dirv = (pts[k + 1] - pts[k]).normalized(); side = dirv.cross(Vector((0, 0, 1))).normalized() * sg
                    o = place(lf, "pleaf", pts[k], 0, 0, scale=1.1 - 0.5 * abs(k - 6) / 7)
                    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference((side * 0.9 + dirv * 0.5 + Vector((0, 0, -0.25))).normalized())
            cu = bpy.data.curves.new("frond", 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
            for k, p_ in enumerate(pts): sp.points[k].co = (*p_, 1)
            cu.bevel_depth = 0.004; o = bpy.data.objects.new("frond", cu); RCOL.objects.link(o); o.data.materials.append(stem)
if RM.get("sideboard"):
    sb = RM["sideboard"]; wd = rmat("sb", sb.get("color", "8a5a3a"), 0.5)
    cube("sideboard", (sb["x"], WY - 0.23, 0.3), (sb["w"], 0.42, 0.6), wd)
    if sb.get("amp"):
        cube("amp", (sb["x"] + sb["w"] * 0.22, WY - 0.25, 0.75), (0.36, 0.2, 0.3), rmat("amp", "1f1f21", 0.6))
        cube("ampgrill", (sb["x"] + sb["w"] * 0.22, WY - 0.351, 0.73), (0.32, 0.002, 0.2), rmat("grill", "3a3630", 0.9))
        cube("amppanel", (sb["x"] + sb["w"] * 0.22, WY - 0.351, 0.865), (0.32, 0.003, 0.04), rmat("amppanel", "c9a86a", 0.4, 0.6))
    if sb.get("books"):
        for i, c in enumerate(["7a3b2e", "2f4a5e", "c9a24a", "3f5d45"]):
            cube("book", (sb["x"] - sb["w"] * 0.3 + i * 0.035, WY - 0.25, 0.69), (0.03, 0.2, 0.18 + 0.02 * (i % 2)), rmat("bk" + c, c, 0.7))
for sc_ in RM.get("sconces", []):
    cyl("sconce", (sc_["x"], WY - 0.06, sc_["z"]), 0.06, 0.12, rmat("sconce", "e9c99a", 0.6, emit=sc_.get("glow", 0.8)), rot=(math.pi / 2, 0, 0))
    L = bpy.data.objects.new("scL", bpy.data.lights.new("scL", 'SPOT')); RCOL.objects.link(L)
    L.location = (sc_["x"], WY - 0.15, sc_["z"] + 0.05); L.data.energy = sc_.get("energy", 40); L.data.color = (1, 0.8, 0.55); L.data.spot_size = 1.6
    L.rotation_euler = (0, 0, 0)
if RM.get("ceiling_light", 0):
    L = bpy.data.objects.new("ceil", bpy.data.lights.new("ceil", 'AREA')); RCOL.objects.link(L)
    L.location = (0, 0.5, 2.9); L.data.energy = RM["ceiling_light"]; L.data.size = 2.5; L.data.color = (1, 0.96, 0.9)

# ---- the app's wide camera: target (0.04, -0.05, 1.12), 2.25 m in front, 38 degree vertical field of view ----
tgtW = Vector(RM.get("cam_t", (0.04, -0.05, 1.12))); cam.location = tgtW + Vector(RM.get("cam_o", (0.05, -2.25, 0.12)))
cam.rotation_euler = (tgtW - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(38)
# the rim light sits between the teacher and the wall; in the room it paints a bright patch on the wall, so tone it down
for _ln in ("rim",):
    _o = bpy.data.objects.get(_ln)
    if _o: _o.data.energy *= RM.get("rim_scale", 0.35)
if cfg.get("room_export"): exec(open("/tmp/av/room_export.py").read())
