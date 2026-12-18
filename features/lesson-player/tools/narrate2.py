"""Render lesson-video narration in the teacher voices, with mouth shapes for lip sync.
Run from the repo root:
    python3 features/lesson-player/tools/narrate2.py m 1-5 2-1 ...     (one voice, some lessons)
    python3 features/lesson-player/tools/narrate2.py f all              (one voice, every lesson)
Voices: m = bm_george (male teacher), f = bf_alice (female teacher).
Writes features/lesson-player/audio/<lesson>/<m|f>/narration.json and the mp3 files beside it.
Each line entry: {"f": file, "d": seconds, "v": mouth cues "cs:shape,..." (Rhubarb shapes A-H, X)}.
Needs: pip install kokoro-onnx soundfile; the model files kokoro-v1.0.int8.onnx and voices-v1.0.bin in $KOKORO_DIR;
node; ffmpeg; Rhubarb Lip Sync (MIT) at $RHUBARB.
Only lines that are new or changed are rendered; files for lines no longer in the script are removed."""
import sys, os, json, hashlib, subprocess, tempfile, re, time

VOICES = {"m": "bm_george", "f": "bf_alice"}
# spoken spellings for words the voice model does not know (the subtitles keep the real spelling)
PRON = {
    "Keherwa": "Keh-her-vaa", "keherwa": "keh-her-vaa", "Dadra": "Daad-raa", "dadra": "daad-raa",
    "Sargam": "Sur-gum", "sargam": "sur-gum", "raga": "raa-gaa", "ragas": "raa-gaas", "Raga": "Raa-gaa",
    "taal": "taal", "Tabla": "Tub-laa", "tabla": "tub-laa", "thaat": "taat", "thaats": "taats",
    "komal": "koe-mul", "Komal": "Koe-mul", "tivra": "teev-ruh", "Tivra": "Teev-ruh", "rupak": "roo-puck",
    "Yaman": "Yuh-mun", "Todi": "Toe-dee", "Purvi": "Poor-vee", "Marwa": "Maar-vaa", "Kafi": "Kaa-fee",
    "Khamaj": "Khaa-maaj", "Bilawal": "Bi-laa-wul", "Kalyan": "Kul-yaan", "Asavari": "Aa-saa-vuh-ree",
    "Bhairav": "Bhai-ruv", "Bhairavi": "Bhai-ruh-vee", "Bhupali": "Bhoo-paa-lee", "Bhatkhande": "Bhaat-khun-day",
    "meend": "meend", "Meend": "Meend", "Gamak": "Guh-muk", "gamak": "guh-muk", "Murki": "Moor-kee", "murki": "moor-kee",
    "Kan": "Kun", "dholak": "dhoe-luck", "Dha": "Dhaa", "dhin": "dhin", "pakad": "puh-kud", "vadi": "vaa-dee",
    "samvadi": "sum-vaa-dee", "khali": "khaa-lee", "Sa": "Saa", "Ga": "Gaa", "Ma": "Maa", "Ni": "Nee", "PA": "Paa",
    "Holi": "Hoe-lee", "Harmonium": "Harmonium",
}
PRON_VER = "p1"
WORD = re.compile(r"[A-Za-z\u00C0-\u017F]+")

def spoken(t):
    return WORD.sub(lambda m: PRON.get(m.group(0), m.group(0)), t)

here = os.path.dirname(os.path.abspath(__file__)); feat = os.path.dirname(here)
g = sys.argv[1]; voice = VOICES[g]
ids = sys.argv[2:]
if ids == ["all"]:
    ids = sorted(f[:-4] for f in os.listdir(os.path.join(feat, "scripts")) if f.endswith(".mjs"))
kd = os.environ.get("KOKORO_DIR", "/tmp/tts"); rhub = os.environ.get("RHUBARB", "/tmp/rhub/Rhubarb-Lip-Sync-1.13.0-Linux/rhubarb")
k = None
for lesson in ids:
    sp = os.path.join(feat, "scripts", lesson + ".mjs")
    info = json.loads(subprocess.check_output(["node", "-e", f"import('{sp}').then(m=>console.log(JSON.stringify({{au:m.default.audio||'',lines:m.default.scenes.flatMap(s=>s.steps.filter(x=>x.say).map(x=>x.say))}})))"]))
    if info["au"]: continue
    out = os.path.join(feat, "audio", lesson, g); os.makedirs(out, exist_ok=True)
    man_p = os.path.join(out, "narration.json")
    man = json.load(open(man_p)) if os.path.exists(man_p) else {"voice": voice, "lines": {}}
    if man.get("voice") != voice: man = {"voice": voice, "lines": {}}
    new = {}; t0 = time.time(); made = 0
    for t in dict.fromkeys(info["lines"]):
        fid = hashlib.sha1((voice + "|" + PRON_VER + "|" + t).encode()).hexdigest()[:12] + ".mp3"
        e = man["lines"].get(t)
        if e and e["f"] == fid and "v" in e and os.path.exists(os.path.join(out, fid)): new[t] = e; continue
        if k is None:
            from kokoro_onnx import Kokoro; import soundfile as sf
            k = Kokoro(os.path.join(kd, "kokoro-v1.0.int8.onnx"), os.path.join(kd, "voices-v1.0.bin"))
        a, sr = k.create(spoken(t), voice=voice, speed=0.97, lang="en-gb")
        with tempfile.TemporaryDirectory() as td:
            raw, norm = os.path.join(td, "a.wav"), os.path.join(td, "n.wav")
            sf.write(raw, a, sr)
            # even loudness across lines and voices
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", "loudnorm=I=-17:TP=-1.5:LRA=11", "-ar", "24000", "-ac", "1", norm], check=True)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", norm, "-c:a", "libmp3lame", "-b:a", "48k", os.path.join(out, fid)], check=True)
            cues = json.loads(subprocess.check_output([rhub, "-q", "-r", "phonetic", "-f", "json", "--extendedShapes", "GHX", norm]))["mouthCues"]
        v = ",".join(f"{round(c['start'] * 100)}{c['value']}" for c in cues)
        new[t] = {"f": fid, "d": round(len(a) / sr, 2), "v": v}; made += 1
    keep = {x["f"] for x in new.values()}
    for f in os.listdir(out):
        if f.endswith(".mp3") and f not in keep: os.remove(os.path.join(out, f))
    json.dump({"voice": voice, "lines": new}, open(man_p, "w"), indent=1, ensure_ascii=False)
    print(f"{g} {lesson}: {len(new)} lines ({made} new) {round(time.time() - t0)}s", flush=True)
