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

## v2b export (the model the app loads now)

    . ./p9.sh; JKF3=$(echo "$JKF" | sed 's/"len":0.5,/"len":0.52,/')
    python build.py -- "{\"out\":\"x.png\",\"export\":\"exp2\",\"body_normal\":false,\"tee_cut\":0.575,\"waist_straight\":true,\"tuck_top\":0.595,$GS3,$SEAT,\"wristfix_amt\":1.5,\"res\":[16,16],\"samples\":1,\"nosuit\":true,$MF,$JKF3,\"assets\":{$AS,$CLF,\"tee_keep\":0.05}}"
    npx gltfpack -i exp2/teacher_raw.glb -o exp2/teacher.glb -cc -kn -km -ke -vp 14

v2b changes: fuller hair (two-pass alpha), denim kept from the source texture, one straight
waistline between tee and jeans (fixes the jagged white patch between the legs), tee tucked
into the waistband, leg weights moved to the hips for the jacket and tee.

## v3: the two teachers (male and female) and the studio room

Configs are in `configs/` (shell snippets; `final2.sh` defines the male teacher, `fem2.sh` the female one).

Export (each writes teacher.glb + teacher.json; copy them here as teacher_m.* / teacher_f.*):

    . configs/final2.sh
    python build.py -- "{\"out\":\"x.png\",\"export\":\"expM\",\"body_normal\":false,\"tee_cut\":0.575,\"waist_straight\":true,\"tuck_top\":0.595,$GS3,$SEAT,\"wristfix_amt\":1.5,\"res\":[16,16],\"samples\":1,\"strap\":true,\"strapout\":0.03,\"strapfront\":0.07,\"nosuit\":true,$MV,\"eyecolor\":\"grey\",$JKF,\"assets\":{$AV,$CLB$MPR,\"tee_keep\":0.05}}"
    . configs/fem2.sh; ORN='"chain":0.862,"chaindrop":0.075,"chainoff":0.007,"pendant":true,"earrings":{"drop":0.02,"r":0.0028}'
    python build.py -- "{\"out\":\"x.png\",\"export\":\"expF\",\"body_normal\":false,\"tee_cut\":0.548,\"waist_straight\":true,\"tuck_top\":0.565,$GS3,$SEAT,\"wristfix_amt\":1.5,\"res\":[16,16],\"samples\":1,\"strap\":true,\"strapout\":0.02,\"strapfront\":0.05,\"nosuit\":true,$F,$ORN,$(JS b98a86),\"assets\":{$HB,$BTP,\"hidetee\":false}}"
    npx gltfpack -i expM/teacher_raw.glb -o expM/teacher.glb -cc -kn -km -ke -vp 14

export.py adds face morphs for lip sync and blinks from the MPFB expression units (vis_* and blink_L/R; the eyelashes are
refitted for the blink), hair colour as vertex colours (the ombré), the jewellery and the strap.

Room (lesson-player/room/room.glb), from `lesson-player/room/blender/room_app.json`:

    python build.py -- "{\"out\":\"x.png\",\"room_export\":\"expR\",$GS3,$SEAT,\"shot\":\"g_front\",\"nosuit\":true,$MV,$JKF,\"room\":$(cat room_app.json),\"assets\":{$AV,$CLB}}"
    npx gltfpack -i expR/room_raw.glb -o expR/room.glb -cc -kn -km

The walls, floor and rug are baked (Cycles, colour + light) into one texture; the props keep their own materials.
Wall items are 0.405 m lower than in the render scenes because the app stands the teacher on the floor.
