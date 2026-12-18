# --- seated playing pose with a simple generic acoustic guitar (test prop) ---
from mathutils import Vector, Matrix, Quaternion
import bmesh
def W(name, end="head"):
    pb = rig.pose.bones[name]; return rig.matrix_world @ (pb.head if end == "head" else pb.tail)
# legs: thighs forward, shins down
STAND = cfg.get("pose") == "standing"
LAT = {}
for sd in ("L", "R"):
    bb = rig.data.bones[f"wrist.{sd}"]; M3 = bb.matrix_local.to_3x3()
    lat = (rig.data.bones[f"finger2-1.{sd}"].head_local - rig.data.bones[f"finger5-1.{sd}"].head_local).normalized()
    best = max(((ax, sg) for ax in (0, 2) for sg in (1, -1)), key=lambda t: sg_dot(M3, t, lat) if False else (M3.col[t[0]] * t[1]).dot(lat))
    LAT[sd] = best
    print("LAT", sd, "axis", "XZ"[best[0] // 2], best[1], round((M3.col[best[0]] * best[1]).dot(lat), 2))
for side in (("L", "R") if not STAND else ()):
    rot_bone(f"upperleg01.{side}", 'X', -cfg.get("thigh", 88))
    rot_bone(f"lowerleg01.{side}", 'X', cfg.get("knee", 86))
    rot_bone(f"upperleg01.{side}", 'Z', (8 if side == "L" else -8) * cfg.get("spread", 1))
bpy.context.view_layer.update()
kneeR, hipR, kneeL = W("lowerleg01.R"), W("upperleg01.R"), W("lowerleg01.L")
footz = min(W("foot.R")[2], W("foot.L")[2])
thigh_top = max(hipR[2], kneeR[2]) + cfg.get("thighr", 0.075)
seat_z = min(hipR[2], kneeR[2]) - cfg.get("thighr", 0.075)
print("SEAT", round(seat_z, 3), "thigh_top", round(thigh_top, 3), "foot", round(footz, 3))
# stool
if STAND: thigh_top = None
if not STAND:
  bpy.ops.mesh.primitive_cylinder_add(radius=0.2, depth=0.04, location=(0, hipR[1] - 0.02, seat_z - 0.02)); stool = bpy.context.active_object
  bpy.ops.mesh.primitive_cylinder_add(radius=0.025, depth=max(0.05, seat_z - 0.04 - footz + 0.06), location=(0, hipR[1] - 0.02, (seat_z - 0.04 + footz - 0.06) / 2)); leg = bpy.context.active_object
# guitar frame
tilt_up, tilt_back = math.radians(cfg.get("neckup", 24 if STAND else 17)), math.radians(cfg.get("topback", 8 if STAND else 12))
u = Vector((math.cos(tilt_up), 0, math.sin(tilt_up)))
w0 = Vector((0, -1, 0)); w = (Quaternion(u, -tilt_back) @ w0).normalized()
v = w.cross(u).normalized()
torso_front = min(P[i, 1] for i in bodyidx if 0.6 * H < P[i, 2] < 0.66 * H and abs(P[i, 0]) < 0.06)
if STAND: bc = Vector((-0.075 + cfg.get("gx", 0.0), torso_front - 0.112 + cfg.get("gy", 0.0), 0.585 * H + cfg.get("gz", 0.0)))
else: bc = Vector((kneeR[0] * 0.55 + cfg.get("gx", 0.0), torso_front - 0.115 + cfg.get("gy", 0.0), thigh_top + 0.165 + cfg.get("gz", 0.0)))
GM = Matrix((u, v, w)).transposed().to_4x4(); GM.translation = bc
def G(uu, vv, ww): return GM @ Vector((uu, vv, ww))
GT.update(u=u, v=v, w=w, bc=bc, G=G)
def outline():
    pts = []
    for k in range(64):
        t = 2 * math.pi * k / 64; x = math.cos(t); y = math.sin(t)
        uu = -0.02 + 0.25 * x
        rad = 0.19 if uu < -0.02 else 0.19 - (uu + 0.02) * 0.2
        waist = 1 - 0.18 * math.exp(-((uu - 0.02) / 0.05) ** 2)
        pts.append((uu, y * rad * waist))
    return pts
gm_ = bpy.data.meshes.new("gbody"); bm = bmesh.new()
top = [bm.verts.new((a, b, 0)) for a, b in outline()]; f = bm.faces.new(top)
ext = bmesh.ops.extrude_face_region(bm, geom=[f])
for e in ext["geom"]:
    if isinstance(e, bmesh.types.BMVert): e.co.z -= 0.1
bm.to_mesh(gm_); bm.free()
body = bpy.data.objects.new("gbody", gm_); bpy.context.collection.objects.link(body); body.matrix_world = GM
bv = body.modifiers.new("bv", 'BEVEL'); bv.width = 0.006; bv.segments = 3
def box(name, c, size, matl):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.active_object; o.name = name
    o.matrix_world = GM @ Matrix.Translation(Vector(c)); o.scale = size; o.data.materials.append(matl); return o
def pm(name, hexc, r=0.4, m=0.0):
    mm = bpy.data.materials.new(name); mm.use_nodes = True
    b = mm.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(hexc), 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m
    return mm
wood, dark, metal_, hole = pm("spruce", "d9b27a", 0.35), pm("rosewood", "2b1a12", 0.5), pm("strings", "c9c6bf", 0.25, 1.0), pm("hole", "0d0a08", 0.9)
sides = pm("mahog", "6b3a1f", 0.4)
body.data.materials.append(wood); body.data.materials.append(sides)
for p in body.data.polygons: p.material_index = 0 if abs(p.normal.z) > 0.9 else 1
NUT = 0.53; BR = NUT - 0.645
neck = box("neck", ((0.2 + NUT) / 2, 0, -0.012), (NUT - 0.2, 0.05, 0.024), sides)
fb = box("fretboard", ((0.12 + NUT) / 2, 0, 0.004), (NUT - 0.12, 0.052, 0.008), dark)
hs = box("headstock", (NUT + 0.09, 0, -0.008), (0.18, 0.07, 0.016), dark)
bridge = box("bridge", (BR, 0, 0.005), (0.03, 0.14, 0.01), dark)
bpy.ops.mesh.primitive_cylinder_add(radius=0.043, depth=0.002); sh = bpy.context.active_object
sh.matrix_world = GM @ Matrix.Translation((0.08, 0, 0.001)); sh.data.materials.append(hole)
for n in range(1, 20):
    d = 0.645 * (1 - 2 ** (-n / 12)); uu = NUT - d
    if uu < 0.125: break
    box("fret", (uu, 0, 0.0095), (0.0025, 0.052, 0.002), metal_)
def fret_u(n): return NUT - 0.645 * (1 - 2 ** (-n / 12))
GT["fret_u"] = fret_u; GT["NUT"] = NUT
for sidx in range(6):
    vv = -0.021 + sidx * 0.0084        # string 1 (high E) at -v ... string 6 at +v
    c = G((BR + NUT) / 2, vv, 0.012)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.0006 + sidx * 0.00012, depth=NUT - BR + 0.01, location=c)
    st = bpy.context.active_object; st.rotation_euler = u.to_track_quat('Z', 'Y').to_euler(); st.data.materials.append(metal_)
GT["string_v"] = lambda s_: -0.021 + (s_ - 1) * 0.0084
# --- arms by IK
def empty(name, loc):
    e = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(e); e.location = loc; return e
fr = cfg.get("fret", 3); uf = (fret_u(fr) + fret_u(fr - 1)) / 2
tL = empty("tgtL", G(uf + cfg.get("lhu", 0.035), cfg.get("lhv", -0.075), cfg.get("lhw", -0.035)))
lp = cfg.get("lpole")
pL = empty("poleL", G(*lp) if lp else G(uf + 0.1, -0.45, -0.25) + Vector((0, 0.1, -0.2)))
tR = empty("tgtR", G(cfg.get("rhu", -0.01), cfg.get("rhv", 0.035), cfg.get("rhw", 0.085)))
pR = empty("poleR", G(cfg.get("rpu", -0.25), cfg.get("rpv", 0.9), cfg.get("rpw", 0.25)))
def ik(side, tgt, pole, pa):
    pb = rig.pose.bones[f"lowerarm02.{side}"]
    c = pb.constraints.new('IK'); c.target = tgt; c.pole_target = pole; c.chain_count = 4; c.pole_angle = math.radians(pa)
ik("L", tL, pL, cfg.get("poleaL", -90)); ik("R", tR, pR, cfg.get("poleaR", -90))
bpy.context.view_layer.update()
# wrists / fingers: world-space aim after IK
def aim_bone(name, target_pt, lat_pt=None):
    pb = rig.pose.bones[name]
    c = pb.constraints.new('DAMPED_TRACK'); e = empty(name + "_aim", target_pt); c.target = e; c.track_axis = 'TRACK_Y'
    if lat_pt is not None:
        sd = name[-1]; ax, sg = LAT[sd]
        c2 = pb.constraints.new('LOCKED_TRACK'); e2 = empty(name + "_lat", lat_pt); c2.target = e2; c2.lock_axis = 'LOCK_Y'
        c2.track_axis = {(0, 1): 'TRACK_X', (0, -1): 'TRACK_NEGATIVE_X', (2, 1): 'TRACK_Z', (2, -1): 'TRACK_NEGATIVE_Z'}[(ax, sg)]
    return e
wL = tL.location
fdirL = (v * cfg.get("lfv", 1.0) + w * cfg.get("lfw", 0.55) + u * cfg.get("lfu", 0.0)).normalized()
aim_bone("wrist.L", wL + fdirL * 0.1, wL + (u * cfg.get("llu", 1.0) + w * cfg.get("llw", 0.0) + v * cfg.get("llv", 0.0)).normalized() * 0.1)

wR = tR.location
fdirR = (-v * cfg.get("rfv", 1.0) - w * cfg.get("rfw", 0.25) + u * cfg.get("rfu", 0.15)).normalized()
aim_bone("wrist.R", wR + fdirR * 0.1, wR + (u * cfg.get("rlu", 1.0) + w * cfg.get("rlw", 0.0) + v * cfg.get("rlv", 0.0)).normalized() * 0.1)
bpy.context.view_layer.update()
def curl(side, fingers, angs):
    for fi in fingers:
        for j, a_ in enumerate(angs):
            n = f"finger{fi}-{j+1}.{side}"
            if n in rig.pose.bones:
                pb = rig.pose.bones[n]; pb.rotation_mode = 'XYZ'; pb.rotation_euler[cfg.get("curlaxis", 0)] += math.radians(a_ * cfg.get("curlsign", 1))
curl("L", [2, 3, 4, 5], cfg.get("curlL", [35, 55, 35]))
curl("R", [2], cfg.get("idxR", [45, 70, 45]))
curl("R", [3, 4, 5], cfg.get("curlR", [30, 45, 30]))
curl("L", [1], cfg.get("thumbL", [0, 15, 10])); curl("R", [1], cfg.get("thumbR", [5, 25, 15]))
bpy.context.view_layer.update()
def twist(sd):
    fa = rig.pose.bones[f"lowerarm02.{sd}"].matrix.to_3x3(); hm = rig.pose.bones[f"wrist.{sd}"].matrix.to_3x3()
    y = hm.col[1].normalized(); a = fa.col[2] - y * fa.col[2].dot(y); b = hm.col[2] - y * hm.col[2].dot(y)
    ang = math.degrees(a.angle(b)) if a.length > 1e-6 and b.length > 1e-6 else 0
    return ang if a.cross(b).dot(y) >= 0 else -ang
# --- bake constraints into the pose, then spread wrist twist along the forearm
if cfg.get("spread_twist", True):
    order = [pb for pb in rig.pose.bones]
    order.sort(key=lambda pb: len(pb.parent_recursive))
    saved = {pb.name: pb.matrix.copy() for pb in order}
    for pb in order:
        for c in list(pb.constraints): pb.constraints.remove(c)
    for pb in order:
        pb.matrix = saved[pb.name]; bpy.context.view_layer.update()
    def roll(name, deg):
        pb = rig.pose.bones[name]; M = pb.matrix.copy(); ax = M.col[1].to_3d().normalized(); hd = M.translation.copy()
        R_ = Matrix.Translation(hd) @ Matrix.Rotation(math.radians(deg), 4, ax) @ Matrix.Translation(-hd)
        pb.matrix = R_ @ M; bpy.context.view_layer.update()
    fr1, fr2 = cfg.get("tw1", 0.3), cfg.get("tw2", 0.7)
    for sd in ("L", "R"):
        T0 = twist(sd); keep = {n: rig.pose.bones[n].matrix.copy() for n in [f"wrist.{sd}"]}
        # find the rotation sign that reduces the wrist twist
        for sgn in (1, -1):
            roll(f"lowerarm01.{sd}", sgn * fr1 * T0); roll(f"lowerarm02.{sd}", sgn * fr2 * T0)
            rig.pose.bones[f"wrist.{sd}"].matrix = keep[f"wrist.{sd}"]; bpy.context.view_layer.update()
            if abs(twist(sd)) < abs(T0): break
            roll(f"lowerarm02.{sd}", -sgn * fr2 * T0); roll(f"lowerarm01.{sd}", -sgn * fr1 * T0)
            rig.pose.bones[f"wrist.{sd}"].matrix = keep[f"wrist.{sd}"]; bpy.context.view_layer.update()
        print("TWIST spread", sd, round(T0, 1), "->", round(twist(sd), 1))
# pick between thumb tip and index finger
pk = None
if cfg.get("pick", True):
    a_ = W("finger1-3.R", "tail"); b_ = W("finger2-2.R", "tail")
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.013, depth=0.0014, location=(a_ + b_) / 2)
    pk = bpy.context.active_object; pk.scale = (1.0, 0.8, 1.0)
    pk.rotation_euler = (a_ - b_).normalized().to_track_quat('Z', 'Y').to_euler()
    pk.data.materials.append(pm("pick", "b0322a", 0.35))
# penetration check: sample the right forearm and hand in guitar space
GMi = GM.inverted()
def inside_body(pt):
    q = GMi @ pt; uu, vv, ww = q
    if not (-0.27 < uu < 0.23): return None
    rad = 0.19 if uu < -0.02 else 0.19 - (uu + 0.02) * 0.2
    if abs(vv) > rad: return None
    return ww
worst = 9
for bn in ("upperarm02.R", "lowerarm01.R", "lowerarm02.R", "wrist.R"):
    for f_ in (0, 0.25, 0.5, 0.75, 1.0):
        pt = W(bn, "head").lerp(W(bn, "tail"), f_); ww = inside_body(pt)
        if ww is not None: worst = min(worst, ww)
print("PENETRATION check: closest bone w over guitar body =", round(worst, 3), "(needs > ~0.045 for forearm radius)")
for sd in ("L", "R"):
    print("TWIST", sd, round(twist(sd), 1), "| forearm roll vs upperarm:", round(math.degrees(rig.pose.bones[f"upperarm02.{sd}"].matrix.to_3x3().col[2].angle(rig.pose.bones[f"lowerarm01.{sd}"].matrix.to_3x3().col[2])), 1))
for sd in ("L", "R"):
    fa = (W(f"lowerarm02.{sd}", "tail") - W(f"lowerarm02.{sd}")).normalized(); hd = (W(f"wrist.{sd}", "tail") - W(f"wrist.{sd}")).normalized()
    print("WRIST BEND", sd, round(math.degrees(fa.angle(hd)), 1))
print("IK reach L", round((W("wrist.L") - tL.location).length, 3), "R", round((W("wrist.R") - tR.location).length, 3))

if (STAND and cfg.get("strap", True)) or cfg.get("strap"):
    if STAND: dl, dl2 = Vector((0, 0, 0)), Vector((0, 0, 0))
    else:   # seated: the torso has moved; carry the body-side points along with the neck and the lower spine
        bpy.context.view_layer.update()
        dl = W("neck01") - rig.matrix_world @ rig.data.bones["neck01"].head_local
        dl2 = W("spine03") - rig.matrix_world @ rig.data.bones["spine03"].head_local
    pts = [G(-0.265, 0.0, -0.05), G(-0.28, 0.02, -0.11), Vector((-0.16, 0.09, 0.6 * H)) + dl2, Vector((-0.02, 0.13, 0.72 * H)) + (dl + dl2) / 2,
           Vector((0.12, 0.08, 0.835 * H)) + dl, Vector((0.15, -0.03, 0.835 * H)) + dl, Vector((0.13, -0.10, 0.76 * H)) + dl, G(0.19, 0.03, -0.035)]
    so = cfg.get("strapout", 0.0)   # clothing thickness: keep the strap on top of a jacket
    if so:
        pts[2] += Vector((0, so, 0)); pts[3] += Vector((0, so, 0)); pts[4] += Vector((0.01, so * 0.6, so)); pts[5] += Vector((0.012, 0, so))
        pts[5] += Vector((0, -cfg.get("strapfront", 0.0) * 0.5, 0)); pts[6] += Vector((0.01, -so - cfg.get("strapfront", 0.0), 0))
    cu = bpy.data.curves.new("strap", 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1)
    for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
    sp.use_endpoint_u = True; sp.order_u = 3; cu.bevel_depth = 0.003; cu.extrude = 0.02; cu.resolution_u = 16
    so_ = bpy.data.objects.new("strap", cu); bpy.context.collection.objects.link(so_); so_.data.materials.append(pm("strapm", cfg.get("strapc", "2b211b"), 0.6))

# --- wrist corrective shapes: restore skin thickness around bent wrists (rest-space deltas = morph targets)
if cfg.get("wristfix", True):
    import numpy as _np
    def eval_posed():
        mods = [(m, m.show_viewport) for m in h.modifiers]
        for m, _ in mods: m.show_viewport = (m.type == 'ARMATURE')
        bpy.context.view_layer.update()
        ev = h.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = ev.to_mesh()
        a = _np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", a); ev.to_mesh_clear()
        for m, s_ in mods: m.show_viewport = s_
        return a.reshape(-1, 3)
    def seg_dist(p, a, b):
        ab = b - a; t = max(0.0, min(1.0, (p - a).dot(ab) / ab.length_squared)); q = a + ab * t; return (p - q).length, q
    def poly_near(p, pts):
        best = None
        for i in range(len(pts) - 1):
            d_, q = seg_dist(p, pts[i], pts[i + 1])
            if best is None or d_ < best[0]: best = (d_, q)
        return best
    Pp = eval_posed()
    gidx = {g.name: g.index for g in h.vertex_groups}
    if not h.data.shape_keys: h.shape_key_add(name="Basis")
    report = {}
    for sd in cfg.get("wristfix_sides", ("L", "R")):
        bones = [f"lowerarm02.{sd}", f"wrist.{sd}"]
        rb = rig.data.bones; pbn = rig.pose.bones
        rest_line = [rb[bones[0]].head_local.copy(), rb[bones[1]].head_local.copy(), rb[bones[1]].tail_local.copy()]
        pose_line = [pbn[bones[0]].head.copy(), pbn[bones[1]].head.copy(), pbn[bones[1]].tail.copy()]
        wc = rb[bones[1]].head_local; R0 = cfg.get("wristfix_r", 0.065)
        rel = set(n for n in gidx if n.startswith(("lowerarm", "wrist", "finger", "metacarpal")) and n.endswith("." + sd))
        key = h.shape_key_add(name=f"wristfix_{sd}", from_mix=False)
        before, after = [], []
        for v_ in h.data.vertices:
            i = v_.index; pr = Vector(P[i])
            dist_c = (pr - wc).length
            if dist_c > R0: continue
            ws = [(h.vertex_groups[g.group].name, g.weight) for g in v_.groups if h.vertex_groups[g.group].name in rel and g.weight > 0]
            if not ws: continue
            r_rest, _ = poly_near(pr, rest_line)
            pp = Vector(Pp[i]); r_pose, q = poly_near(pp, pose_line)
            if r_pose < 1e-5: continue
            deficit = r_rest - r_pose
            if deficit <= 0: continue
            fall = (1 - dist_c / R0) ** 1.5
            dpose = (pp - q).normalized() * deficit * fall * cfg.get("wristfix_amt", 1.0)
            # skinning matrix for this vertex (armature space), to map the posed delta back to rest space
            tw = sum(w for _, w in ws); Msk = Matrix(((0,) * 3,) * 3)
            allw = [(h.vertex_groups[g.group].name, g.weight) for g in v_.groups if h.vertex_groups[g.group].name in rig.pose.bones and g.weight > 0]
            tot = sum(w for _, w in allw) or 1
            for n, w in allw:
                Mi = (pbn[n].matrix @ rb[n].matrix_local.inverted()).to_3x3()
                Msk = Msk + Mi * (w / tot)
            drest = Msk.inverted_safe() @ dpose
            key.data[i].co = key.data[i].co + drest
            if dist_c < 0.02: before.append(r_rest - r_pose)
        key.value = 1.0
        report[sd] = (len(before), round(1000 * max(before or [0]), 1))
    bpy.context.view_layer.update()
    # measure remaining thinning
    Pp2 = eval_posed()
    for sd in cfg.get("wristfix_sides", ("L", "R")):
        rb = rig.data.bones; pbn = rig.pose.bones; bones = [f"lowerarm02.{sd}", f"wrist.{sd}"]
        rest_line = [rb[bones[0]].head_local, rb[bones[1]].head_local, rb[bones[1]].tail_local]
        pose_line = [pbn[bones[0]].head, pbn[bones[1]].head, pbn[bones[1]].tail]
        wc = rb[bones[1]].head_local; worst0 = worst1 = 0
        for v_ in h.data.vertices:
            i = v_.index
            if (Vector(P[i]) - wc).length > 0.02: continue
            if not any(h.vertex_groups[g.group].name in (bones[0], bones[1]) for g in v_.groups): continue
            r0 = poly_near(Vector(P[i]), rest_line)[0]
            worst0 = max(worst0, r0 - poly_near(Vector(Pp[i]), pose_line)[0]); worst1 = max(worst1, r0 - poly_near(Vector(Pp2[i]), pose_line)[0])
        print("WRISTFIX", sd, "max skin thinning near wrist: before", round(worst0 * 1000, 1), "mm  after", round(worst1 * 1000, 1), "mm")
