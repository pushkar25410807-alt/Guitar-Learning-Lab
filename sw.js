/* Offline support: everything the app needs is cached on install; fonts and pdf.js are cached the first time they load. */
const V="gll-2026.12.22-ebf4a75";
const ASSETS=["./", "index.html", "manifest.webmanifest", "js/legacy.js", "js/app/core.js", "js/app/sound.js", "js/app/guitar.js", "js/app/rig.js", "js/app/course.js", "js/app/lessons.js", "js/app/technique.js", "js/app/screens.js", "js/app/songs.js", "js/app/ear.js", "js/app/teacher.js", "js/app/notation_plus.js", "js/app/session.js", "js/app/reading.js", "js/app/indian.js", "js/app/profiles.js", "js/app/rigui.js", "js/app/bass.js", "js/app/review.js", "js/app/a11y.js", "js/app/guitarart.js", "js/app/complete.js", "js/app/tuner.js", "js/app/users.js", "js/app/polish.js", "js/app/update.js", "js/app/dock.js", "features/lesson-player/catalog.js", "features/lesson-player/entry.js", "features/splash/splash.js", "features/header2/header2.js", "features/showroom/showroom.js", "features/spin3d/spin3d.js", "features/settings-groups/groups.js", "features/songs2/songs2.js", "features/notation2/model.js", "features/notation2/draw.js", "features/notation2/editor.js", "features/notation2/landing.js", "js/app/main.js", "css/legacy.css", "css/app.css", "css/dock.css", "features/lesson-player/player.css", "features/splash/splash.css", "features/header2/header2.css", "features/showroom/showroom.css", "features/spin3d/spin3d.css", "features/settings-groups/groups.css", "features/songs2/songs2.css", "features/notation2/notation2.css", "features/lesson-player/player.mjs", "features/lesson-player/lib.mjs", "features/lesson-player/rd.mjs", "features/lesson-player/notation.mjs", "features/lesson-player/songdata.mjs", "features/lesson-player/songlib.mjs", "features/lesson-player/room/room.mjs", "features/lesson-player/avatar2/avatar2.mjs", "features/lesson-player/avatar2/gltf.js", "features/splash/startup.mp3", "features/lesson-player/three.module.min.js", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener("install", e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"}))))); self.skipWaiting(); });
self.addEventListener("activate", e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V && k.startsWith("gll-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  if(u.pathname.endsWith("/version.json") || u.pathname.endsWith("/offline.json")) return;
  if(u.hostname==="api.anthropic.com" || u.pathname.endsWith("/v1/messages")) return;
  const cdn=/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u.hostname);
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(V).then(c=>c.put(e.request,cp)); } return res; }).catch(()=>caches.match("index.html"))));
  } else if(cdn){
    e.respondWith(caches.open("gll-cdn").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{ if(res.ok||res.type==="opaque") c.put(e.request,res.clone()); return res; }))));
  }
});
