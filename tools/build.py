"""Assembles index.html, the service worker and the manifest from the parts.
Run:  python3 tools/extract_legacy.py   (only when legacy/lab-source.html changes)
      python3 tools/build.py
"""
import json, os, re, hashlib, time
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
rd = lambda p: open(os.path.join(ROOT, p), encoding="utf-8").read()

views = json.load(open(os.path.join(ROOT, "build/legacy_views.json"), encoding="utf-8"))
float_html = rd("build/legacy_float.html")

# --- new Guide chapters go into the Guide ---
guide = views["guide"]
new = rd("content/guide_new.html")
chunks = re.split(r"<!--(before:[\w-]+|part:[^>]+?)-->", new)
added = []
for i in range(1, len(chunks), 2):
    tag, body = chunks[i], chunks[i + 1].strip()
    if tag.startswith("before:"):
        gid = tag.split(":", 1)[1]
        m = re.search(r'<section class="gch" id="%s"' % re.escape(gid), guide)
        assert m, "guide anchor not found: " + gid
        guide = guide[:m.start()] + body + "\n\n" + guide[m.start():]
    else:
        part = tag.split(":", 1)[1].strip()
        k = guide.rfind("</article>")
        # insert the new part before the Reference part so reference stays last
        ref = guide.find('data-part="Part VII · Reference"')
        if ref > 0:
            k = guide.rfind("<section", 0, ref)
            part_html = '<section class="gpart" data-part="%s">\n%s\n</section>\n\n' % (part, body)
            # renumber: the reference part becomes Part VIII → keep its label, name the new part VII·b to avoid clashes
        else:
            part_html = '<section class="gpart" data-part="%s">\n%s\n</section>\n' % (part, body)
        guide = guide[:k] + part_html + guide[k:]
    added += re.findall(r'<section class="gch" id="([\w-]+)"', body)
guide = guide.replace('data-part="Part VII · Reference"', 'data-part="Part VIII · Reference"')
views["guide"] = guide

files_js = ["js/legacy.js", "js/app/core.js", "js/app/sound.js", "js/app/guitar.js", "js/app/rig.js", "js/app/course.js", "js/app/lessons.js", "js/app/technique.js",
            "js/app/screens.js", "js/app/songs.js", "js/app/ear.js", "js/app/teacher.js", "js/app/notation_plus.js", "js/app/session.js", "js/app/reading.js", "js/app/indian.js", "js/app/profiles.js", "js/app/rigui.js", "js/app/bass.js", "js/app/review.js", "js/app/a11y.js", "js/app/guitarart.js", "js/app/complete.js", "js/app/tuner.js", "js/app/users.js", "js/app/polish.js", "js/app/update.js", "js/app/dock.js", "js/app/main.js"]
files_css = ["css/legacy.css", "css/app.css", "css/dock.css"]
# optional, self-contained features (see features/README.md): switched on by features/enabled.json
_fe = os.path.join(ROOT, "features", "enabled.json")
feature_assets = []   # extra files a feature wants cached for offline use
for _name in (json.load(open(_fe)) if os.path.exists(_fe) else []):
    _man = os.path.join(ROOT, "features", _name, "feature.json")
    if os.path.exists(_man):
        _m = json.load(open(_man)); _i = files_js.index("js/app/main.js"); files_js[_i:_i] = _m.get("js", []); files_css += _m.get("css", []); feature_assets += _m.get("assets", [])
h = hashlib.sha1()
for f in files_js + files_css: h.update(open(os.path.join(ROOT, f), "rb").read())
h.update(guide.encode())
h.update(open(os.path.abspath(__file__), "rb").read())      # the page and the offline worker are written here, so a change here is a new version too
# lessons for offline use: every file a lesson needs (narration in both voices, its script, the teachers, the room), each with a
# fingerprint, so the app can download them all once and later fetch only what changed
_lp=os.path.join(ROOT, "features", "lesson-player")
if os.path.isdir(_lp):
    _files=[]
    for _sub in ("audio", "scripts"):   # narration, and each lesson's own script
        for _dp, _dn, _fn in sorted(os.walk(os.path.join(_lp, _sub))):
            _dn.sort()
            for _f in sorted(_fn): _files.append(os.path.join(_dp, _f))
    for _f in ("avatar2/teacher_m.glb", "avatar2/teacher_m.json", "avatar2/teacher_f.glb", "avatar2/teacher_f.json", "avatar2/preview_m.webp", "avatar2/preview_f.webp", "room/room.glb", "room/wallfix.webp",
               *(f"room/{a}_{b}.webp" for a in ("planter", "planter_glow") for b in ("hexagons", "diamonds", "wave"))):
        if os.path.exists(os.path.join(_lp, _f)): _files.append(os.path.join(_lp, _f))
    for _d in (os.path.join(_lp, "room"), os.path.join(ROOT, "features", "rigroom", "floors"), os.path.join(ROOT, "features", "rigroom", "walls")):   # every rug, for both rooms, and the rig room's walls
        if os.path.isdir(_d): _files += [os.path.join(_d, _f) for _f in sorted(os.listdir(_d)) if _f.endswith(".webp") and (_f.startswith("rug_") or _d.endswith(("floors", "walls")))]
    _list=[]
    for _f in _files:
        _b=open(_f, "rb").read(); _list.append([os.path.relpath(_f, ROOT).replace(os.sep, "/"), hashlib.sha1(_b).hexdigest()[:10], len(_b)])
    _off=json.dumps({"files": _list}, separators=(",", ":"))
    open(os.path.join(_lp, "offline.json"), "w").write(_off)
    h.update(_off.encode())
# modules a feature loads later (e.g. the lesson room) count too, so a change to them alone still updates installed apps
for _dp, _dn, _fn in sorted(os.walk(os.path.join(ROOT, "features"))):
    _dn.sort()
    for _f in sorted(_fn):
        if _f.endswith(".mjs"): h.update(open(os.path.join(_dp, _f), "rb").read())
VERSION = time.strftime("%Y.%m.%d") + "-" + h.hexdigest()[:7]


holder = "\n".join(views[k] for k in ["today", "explorer", "chords", "guide", "practice", "metro", "notation", "songs", "circle", "drills"])

# the very first frame is dark (as the startup animation), before any style sheet has arrived; splash.js lifts it with the class splash-off
BOOT = "<style>html:not(.splash-off){background:#080b10}</style>" if os.path.exists(os.path.join(ROOT, "features/splash/splash.js")) and "features/splash/splash.js" in files_js else ""

html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">{BOOT}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Guitar Learning Lab</title>
<meta name="description" content="Guitar Learning Lab for Pushkar P Gijare: a guided guitar course with sheet music, sargam, practice tools and microphone feedback.">
<meta name="theme-color" content="#16181D" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0F131A" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Guitar Lab">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" href="icons/favicon-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Noto+Music&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap">
{chr(10).join(f'<link rel="stylesheet" href="{f}?v={VERSION}">' for f in files_css)}
<script>window.APP_VERSION="{VERSION}";</script>
</head>
<body>
<div id="bgLayer" aria-hidden="true"></div>
<main id="app"></main>
<div id="legacyHold" hidden>
{holder}
</div>
{float_html}
<div id="toast" role="status" aria-live="polite" hidden></div>
{"".join(f'<script src="{f}?v={VERSION}"></script>' + chr(10) for f in files_js)}</body>
</html>
"""
open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8").write(html)

assets = ["./", "index.html", "manifest.webmanifest"] + files_js + files_css + feature_assets + ["icons/" + f for f in sorted(os.listdir(os.path.join(ROOT, "icons")))]
assets = list(dict.fromkeys(assets))   # each file once: the offline cache refuses a list with repeats
sw = f"""/* Offline support: everything the app needs is cached on install; fonts and pdf.js are cached the first time they load. */
const V="gll-{VERSION}";
const ASSETS={json.dumps(assets)};
self.addEventListener("install", e=>{{ e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{{cache:"reload"}}))))); self.skipWaiting(); }});
self.addEventListener("activate", e=>{{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V && k!=="gll-cdn" && k.startsWith("gll-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); }});
self.addEventListener("fetch", e=>{{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  if(u.pathname.endsWith("/version.json") || u.pathname.endsWith("/offline.json")) return;
  if(u.hostname==="api.anthropic.com" || u.pathname.endsWith("/v1/messages")) return;
  const cdn=/fonts\\.(googleapis|gstatic)\\.com|cdnjs\\.cloudflare\\.com/.test(u.hostname);
  if(u.origin===location.origin){{
    e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(res=>{{ if(res.ok){{ const cp=res.clone(); caches.open(V).then(c=>c.put(e.request,cp)); }} return res; }}).catch(()=>caches.match("index.html"))));
  }} else if(cdn){{
    e.respondWith(caches.open("gll-cdn").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{{ if(res.ok||res.type==="opaque") c.put(e.request,res.clone()); return res; }}))));
  }}
}});
"""
open(os.path.join(ROOT, "sw.js"), "w").write(sw)
open(os.path.join(ROOT, "version.json"), "w").write(json.dumps({"version": VERSION}) + "\n")

manifest = {"name": "Guitar Learning Lab", "short_name": "Guitar Lab", "id": "./", "start_url": "./#today", "scope": "./",
            "display": "standalone", "orientation": "any", "background_color": "#080B10", "theme_color": "#1F6FEB",
            "description": "A guided guitar course with sheet music, sargam, practice tools and microphone feedback.",
            "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
                      {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
                      {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
json.dump(manifest, open(os.path.join(ROOT, "manifest.webmanifest"), "w"), indent=2)
print("built", VERSION, "· new guide chapters:", added, "· index.html", len(html) // 1024, "KB")
