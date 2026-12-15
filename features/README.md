# Optional features

Each folder here is a self-contained feature. `enabled.json` lists the ones built into the app.

To switch a feature off: remove its name from `enabled.json` and run `python3 tools/build.py`.
To remove it completely: also delete its folder. Nothing outside `features/` refers to it except `tools/build.py`, which reads `enabled.json`.

- `lesson-player` — animated teacher videos (prototype, lesson 1-5). The 3D player and three.js (MIT licence) load only when a video is opened.
