# How the trial teacher was made (not loaded by the app)

Blender 5.1 (`pip install bpy`) + MPFB 2 (github.com/makehumancommunity/mpfb2) + the CC0 MakeHuman asset packs
(makehuman_system_assets, hair01, skins01, eyebrows01 from files2.makehumancommunity.org/asset_packs/).

- `build.py` builds the character from a JSON config (body, face, hair, clothes, jacket, tee print, mic) and renders it.
- `posing.py` seats him with a guitar: leg pose, arm IK, wrist orientation, twist spread along the forearm, finger curls,
  wrist corrective shapes.
- `export.py` (run via `"export": "<dir>"` in the config) bakes colours, converts to glTF with the rig and wrist morphs,
  and writes `teacher.json` (seat pose and guitar frame in three.js coordinates).
- `final.sh`, `base6.sh`, `p9.sh` hold the chosen settings; `teeart.py` draws the tee artwork.
- After export: `gltfpack -i teacher_raw.glb -o teacher.glb -cc -kn -km -ke -vp 14`.

The scripts use absolute paths under /tmp (assets in /tmp/mhassets/ex, MPFB in /tmp/mpfb2); adjust before re-running.
