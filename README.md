# Guitar Learning Lab

A guitar teacher that runs on the iPhone as an installed web app (no App Store). It is made for Pushkar P Gijare.

What it includes:
- a guided course in 9 levels;
- sheet-music reading with sargam;
- scale and chord practice with microphone feedback;
- right-hand routines and animated technique demos;
- ear training, tanpura and taal;
- play-along songs with scoring, and a band score;
- a notation builder;
- "Ask the teacher", powered by Claude.

Since the first release:
- choice of guitar type with recorded guitar sound;
- a guided daily session;
- daily sight-reading and rhythm reading;
- level recitals;
- a strumming library and a raga studio;
- a weekly review from the teacher;
- accessibility options;
- a rig builder (pedals, amps, speakers, mics) that every sound plays through, with "Tone and gear" lessons;
- a full bass mode: course, scales, grooves, technique, bass clef;
- a track of lessons for each guitar type;
- several users on one phone, each with their own progress, plan, instrument and rig (Tools → Settings → Users);
- a Phone sound switch on Today;
- a complete syllabus map in Learn, 24 theory and ear quizzes as drills, progression and dictation ear training, and lessons on composition and performance.

## Install on iPhone
1. Open **https://pushkar25410807-alt.github.io/Guitar-Learning-Lab/** in **Safari**.
2. Tap **Share** → **Add to Home Screen**.
3. Keep **Open as Web App** on, then tap **Add**.

The app works offline after the first visit. Claude features (the teacher, song lookup and reading sheet music) need internet and your own API key, added in **Tools → Settings**.

## Build
No build tools are needed: the app is static files.
- After changing anything under `js/`, `css/` or `content/`, run `python3 tools/build.py`. It rebuilds `index.html`, `sw.js` (the offline cache, versioned) and the manifest.
- `js/legacy.js` started as an extract of the original Lab (`tools/extract_legacy.py`). It now has direct patches (for example, bass clef), so don't re-extract it.
- `worker/` holds an optional Cloudflare proxy, so the API key can stay off the phone.

Your progress, songs and settings stay on your device. **Tools → Settings → Backup** copies them out.

## Credits
Guitar sounds: FluidR3 GM soundfont by Frank Wen, licensed CC BY 3.0, via [gleitz/midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts). The Band instruments in `features/band2/sounds/` are rendered from the same soundfont. The crowd at the end of a band song (`features/bandstage/cheer.mp3`) is mixed from two CC0 recordings by AlaskaRobotics on Freesound ([221567](https://freesound.org/people/AlaskaRobotics/sounds/221567/), [221568](https://freesound.org/people/AlaskaRobotics/sounds/221568/)).
