# Optional features

Each folder here is a self-contained feature. `enabled.json` lists the ones built into the app.

To switch a feature off: remove its name from `enabled.json` and run `python3 tools/build.py`.
To remove it completely: also delete its folder. Nothing outside `features/` refers to it except `tools/build.py`, which reads `enabled.json`.

- `header2` — every screen header the same height: the startup guitar as the logo (live with soft colour shifts, or static: Settings → Header logo), a gold "Guitar Learning Lab" line over the title, and a soundhole of controls on the right (guitar picker in the middle; user, app updates, progress, appearance, phone sound and settings round it). Sub-screens show their back button where the logo sits.
- `splash` — 6-second startup animation (particle soundhole that becomes an electric guitar) with an original soundtrack (`startup.mp3`, made with `tools/soundtrack.py G1E3`). Settings → Startup has switches for the animation and its music. The music plays by default and follows the phone's silent mode; where the phone needs a touch before sound (iPhone), the soundhole waits with a glowing pick ("Tap the pick to / Enter the world of guitar") while its dots twinkle, and the tap is the first strum. Once playing, a tap skips. Skipped when the phone asks for reduced motion.
- `lesson-player` — animated teacher videos (prototype, lesson 1-5). The 3D player and three.js (MIT licence) load only when a video is opened.

### Lesson-player narration
Narration is pre-recorded with the open Kokoro voice model (Apache-2.0) into `features/lesson-player/audio/<lesson>/` (MP3, about 0.35 MB a minute, downloaded only when a video plays). Regenerate after editing a script:
`features/lesson-player/tools/narrate2.py` (usage at its top; only new or changed lines are rendered; one folder per voice, `m` and `f`). Without audio files the player falls back to the phone's voice.


- **showroom** — the instrument chooser as a 3D guitar shop: walnut wall, glass plates, a lit cone on the chosen guitar, amps and a touch-screen kiosk (Hear it, Guitar types & pickups, My rig). Take `showroom` out of `enabled.json` to bring back the original chooser.

- **spin3d** — the guitar in the header soundhole as a 3D model turning once every 10 seconds (Settings > Header guitar: Turning 3D / Still picture). Take `spin3d` out of `enabled.json` to go back to the still picture.

- **metro3** — four small buttons on the pinned metronome card: Classic (the original), Dial, Pendulum, Pick. Same engine and settings. Take `metro3` out of `enabled.json` to go back to the original alone.

- **band2** — Band: a player where instruments switch on and off while the score follows, pages on how each instrument is written, a listening quiz, and the Band writer. Songs written here are kept apart from My songs (`ap-bandScores`). Sounds (about 1.5 MB) are fetched on first use. Take `band2` out of `enabled.json` to bring back the original Band score screen and remove the Band writer card.

- **bandstage** — the Band player on a 3D concert stage: overhead lights that follow each part, a big screen with the chord, its guitar shape and the next chord, up to four scores with the note now, a Full score page with every part, a close-up of each instrument, and a sideways view with your score on the big screen. It drives the band2 player, so take it out of `enabled.json` (or open it on a phone without 3D) and the plain player is back. Settings: Lessons and Rig Room > Concert stage.

- **notation2, position marks** — bars with a chosen position (TAB tools) show it on the staff: a Roman numeral with a dashed line, and if switched on, circled string numbers and finger numbers (`D.marks` in draw.js, setting `n2marks`).
