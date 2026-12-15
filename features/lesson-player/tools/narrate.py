"""Render lesson-video narration to audio files with the open Kokoro voice model (Apache-2.0).
Run from the repo root:  python3 features/lesson-player/tools/narrate.py 1-5 [voice]
Needs: pip install kokoro-onnx soundfile; the model files kokoro-v1.0.int8.onnx and voices-v1.0.bin in $KOKORO_DIR; node; ffmpeg.
Only lines that are new or changed are rendered; files for lines no longer in the script are removed."""
import sys, os, json, hashlib, subprocess, tempfile
lesson=sys.argv[1]; voice=sys.argv[2] if len(sys.argv)>2 else "af_heart"
here=os.path.dirname(os.path.abspath(__file__)); feat=os.path.dirname(here)
au=subprocess.check_output(["node","-e",f"import('{os.path.join(feat,'scripts',lesson+'.mjs')}').then(m=>console.log(m.default.audio||''))"]).decode().strip()
if au: print('uses the audio of', au); sys.exit(0)
out=os.path.join(feat,"audio",lesson); os.makedirs(out, exist_ok=True)
lines=json.loads(subprocess.check_output(["node","-e",f"import('{os.path.join(feat,'scripts',lesson+'.mjs')}').then(m=>console.log(JSON.stringify(m.default.scenes.flatMap(s=>s.steps.filter(x=>x.say).map(x=>x.say)))))"]))
man_p=os.path.join(out,"narration.json"); man=json.load(open(man_p)) if os.path.exists(man_p) else {"voice":voice,"lines":{}}
if man.get("voice")!=voice: man={"voice":voice,"lines":{}}
from kokoro_onnx import Kokoro; import soundfile as sf
kd=os.environ.get("KOKORO_DIR","/tmp/tts"); k=None
new={}
for t in lines:
    fid=hashlib.sha1((voice+"|"+t).encode()).hexdigest()[:12]+".mp3"
    if t in man["lines"] and man["lines"][t]["f"]==fid and os.path.exists(os.path.join(out,fid)): new[t]=man["lines"][t]; continue
    if k is None: k=Kokoro(os.path.join(kd,"kokoro-v1.0.int8.onnx"), os.path.join(kd,"voices-v1.0.bin"))
    a,sr=k.create(t, voice=voice, speed=0.97, lang="en-us" if voice[0]=="a" else "en-gb")
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name,a,sr); subprocess.run(["ffmpeg","-y","-loglevel","error","-i",w.name,"-ac","1","-ar","24000","-c:a","libmp3lame","-b:a","48k",os.path.join(out,fid)],check=True)
    new[t]={"f":fid,"d":round(len(a)/sr,2)}; print("rendered",fid,new[t]["d"],"s", flush=True)
for f in os.listdir(out):
    if f.endswith((".m4a",".mp3")) and f not in {v["f"] for v in new.values()}: os.remove(os.path.join(out,f))
json.dump({"voice":voice,"lines":new}, open(man_p,"w"), indent=1, ensure_ascii=False)
print("done", len(new), "lines,", round(sum(v["d"] for v in new.values())/60,1), "min")
