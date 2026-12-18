# Export the lesson room for the app: the shell (walls, floor, rug) with its lighting baked into one texture,
# and the props (guitars, plant, artwork) with their own materials. exec'd by build.py after room.py when cfg["room_export"] is set.
import bpy, os, numpy as np
OUTR = cfg["room_export"]; os.makedirs(OUTR, exist_ok=True)
sc = bpy.context.scene
room_objs = [o for o in RCOL.objects]
# hide everything that is not the room while baking (the teacher, his stool and guitar are drawn by the app)
for o in bpy.data.objects:
    if o.type in ('MESH', 'CURVE') and o not in room_objs: o.hide_render = True
def sel(objs, active=None):
    for o in bpy.context.view_layer.objects: o.select_set(False)
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = active or objs[0]
def apply_mods(o):
    sel([o])
    for m in list(o.modifiers):
        try: bpy.ops.object.modifier_apply(modifier=m.name)
        except Exception as e: print("apply", o.name, m.name, e)
SHELL_PREFIX = ("backwall", "floor", "skirting", "rug", "slat")
shell = [o for o in room_objs if o.type == 'MESH' and o.name.startswith(SHELL_PREFIX)]
props = [o for o in room_objs if o not in shell and o.type in ('MESH', 'CURVE')]
_keep = []
for o in props:
    if o.name.startswith("plank"):
        if abs(o.location.x) > 3.4: bpy.data.objects.remove(o, do_unlink=True); continue
        o.scale.y = (WY + 2.6) / 1.0; o.location.y = (WY - 2.6) / 2
    _keep.append(o)
props = _keep
# ---- shell: join, lightmap UVs, bake full lighting (colour + light + shadows from the props)
for o in shell: apply_mods(o)
sel(shell); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bpy.ops.object.join(); S_ = bpy.context.view_layer.objects.active; S_.name = "room_shell"
# trim the huge floor and wall to what any camera can see, so texels are not wasted
import bmesh
bm = bmesh.new(); bm.from_mesh(S_.data)
lim = RM.get("shell_clip", {"x": 3.4, "yfront": -2.6, "ztop": 3.0})
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(lim["x"], 0, 0), plane_no=(1, 0, 0), clear_outer=True)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(-lim["x"], 0, 0), plane_no=(-1, 0, 0), clear_outer=True)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, lim["yfront"], 0), plane_no=(0, -1, 0), clear_outer=True)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, lim["ztop"]), plane_no=(0, 0, 1), clear_outer=True)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, WY + 0.002, 0), plane_no=(0, 1, 0), clear_outer=True)
# drop faces nobody sees (backs of the wall, the floor slab's underside and sides)
dele = [f for f in bm.faces if f.normal.z < -0.5 or f.normal.y > 0.5 or f.calc_area() < 1e-7]
bmesh.ops.delete(bm, geom=dele, context='FACES')
bm.to_mesh(S_.data); bm.free()
sel([S_]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.01, area_weight=1.0, correct_aspect=True, scale_to_bounds=False)
bpy.ops.uv.pack_islands(margin=0.006, rotate=True)
bpy.ops.object.mode_set(mode='OBJECT')
RES = RM.get("bake_res", 2048)
img = bpy.data.images.new("room_shell_bake", RES, RES, alpha=False)
for m in S_.data.materials:
    n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = img; m.node_tree.nodes.active = n
sc.render.engine = 'CYCLES'; sc.cycles.samples = RM.get("bake_samples", 96); sc.render.bake.margin = 8
sc.render.bake.use_pass_direct = True; sc.render.bake.use_pass_indirect = True; sc.render.bake.use_pass_color = True
sel([S_]); bpy.ops.object.bake(type='COMBINED', use_clear=True)
# denoise lightly (bake has no denoiser): small blur in numpy
px = np.array(img.pixels[:], dtype=np.float32).reshape(RES, RES, 4)
k = np.array([1, 4, 6, 4, 1], np.float32); k /= k.sum()
for ax in (0, 1):
    px[..., :3] = sum(np.roll(px[..., :3], s - 2, axis=ax) * k[s] for s in range(5))
img.pixels[:] = px.ravel(); img.filepath_raw = os.path.join(OUTR, "room_shell.png"); img.file_format = 'PNG'; img.save()
mat = bpy.data.materials.new("room_shell_m"); mat.use_nodes = True; nt = mat.node_tree
for nn in list(nt.nodes):
    if nn.type != 'OUTPUT_MATERIAL': nt.nodes.remove(nn)
em = nt.nodes.new("ShaderNodeEmission"); tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img
nt.links.new(tx.outputs["Color"], em.inputs["Color"]); nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
S_.data.materials.clear(); S_.data.materials.append(mat)
# keep only the lightmap UV
uvs = S_.data.uv_layers
for u in [u for u in uvs if u.name != uvs.active.name]: uvs.remove(u)
# ---- props: apply modifiers, bake procedural finishes to small textures, export as normal lit materials
def has_proc(m):
    return m and m.use_nodes and any(n.type in ('TEX_GRADIENT', 'TEX_WAVE', 'TEX_VORONOI', 'TEX_NOISE') for n in m.node_tree.nodes)
for o in props:
    if o.type == 'CURVE':
        sel([o]); bpy.ops.object.convert(target='MESH')
    apply_mods(o)
    if any(has_proc(m) for m in o.data.materials):
        sel([o]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(island_margin=0.02); bpy.ops.object.mode_set(mode='OBJECT')
        pi = bpy.data.images.new(o.name + "_col", 512, 512, alpha=False)
        for m in o.data.materials:
            n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = pi; m.node_tree.nodes.active = n
        sc.render.bake.use_pass_direct = False; sc.render.bake.use_pass_indirect = False
        sel([o]); bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, use_clear=True)
        for m in o.data.materials:
            b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
            for l in list(b.inputs["Base Color"].links): m.node_tree.links.remove(l)
            t = m.node_tree.nodes.new("ShaderNodeTexImage"); t.image = pi; m.node_tree.links.new(t.outputs["Color"], b.inputs["Base Color"])
            b.inputs["Roughness"].default_value = 0.3; b.inputs["Metallic"].default_value = 0.0
            for l in list(b.inputs["Roughness"].links): m.node_tree.links.remove(l)
sel([S_] + props)
path = os.path.join(OUTR, "room_raw.glb")
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_image_format='WEBP', export_image_quality=86,
                          export_yup=True, export_lights=False, export_cameras=False, export_animations=False)
print("ROOM EXPORTED", path, os.path.getsize(path), "shell", len(S_.data.polygons), "props", len(props))
sys.exit(0)
