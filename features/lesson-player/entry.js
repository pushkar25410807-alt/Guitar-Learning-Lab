/* Lesson videos (prototype) — the only piece loaded with the app. It adds a "Watch the lesson" card to lessons that
   have a video script and a switch in Settings. The 3D player itself (player.mjs + three.js, ~0.7 MB) loads only when
   a video is opened. Nothing else in the app depends on this feature.
   3D teachers (male or female, chosen in Settings): lessons whose script says  avatar:"v2"  (currently 1-5) use avatar2/ (~0.8 MB, loaded
   only when that video opens; the standard teacher is used if it can't load). Remove the flag to go back. */
(function(){
"use strict";
if(!window.App || !App.screens || !App.screens.lesson) return;
const {h, icon, S, go, card, h2row, btn} = App;
const BASE="features/lesson-player/";
const CAT=window.LP_CATALOG||{}; const HAS=Object.keys(CAT);   // lessons with a video (catalog.js)
const on=()=>S.get("lessonVideos", true);
const vid='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="3"/><path d="M16.5 10l5-3v10l-5-3z"/></svg>';
let player=null;
/* the learner's teacher: male (bm_george voice) or female (bf_alice voice); remembered per user */
const TKEY=()=>"lessonTeacher-"+(window.USER_ID||"u1");
const teacher=()=>S.get(TKEY(), "m")==="f"? "f" : "m";
/* phone voice when a line has no recording: a voice of the same gender as the teacher, British or Indian English first */
const MALE=/(daniel|arthur|oliver|rishi|aaron|fred|alex|tom|james|george|male|guy|ravi|prabhat|rocko|reed|eddy|grandpa)/i,
      FEMALE=/(serena|kate|stephanie|martha|veena|isha|samantha|karen|moira|tessa|fiona|victoria|female|susan|zira|heera|neerja|flo|sandy|shelley|grandma)/i;
function teacherVoice(g){ try{ const vs=(speechSynthesis.getVoices()||[]).filter(v=>/^en/i.test(v.lang)); const want=g==="f"? FEMALE : MALE, avoid=g==="f"? MALE : FEMALE;
  const rank=v=>(want.test(v.name)?4:avoid.test(v.name)?-4:0)+(/en[-_]GB/i.test(v.lang)?2:/en[-_]IN/i.test(v.lang)?1.5:0)+(v.localService?0.5:0);
  const best=vs.slice().sort((a,b)=>rank(b)-rank(a))[0]; if(best && rank(best)>0) return best;
  return typeof pickVoice==="function"? pickVoice() : null; }catch(e){ return null; } }
/* chord check for the "Your turn" pauses: which pitch classes ring after a strum (same idea as the lesson check) */
function onChord(pcs, cb){ return Mic.listen(e=>{ if(e.type!=="onset") return; setTimeout(()=>{ const an=Mic.an; if(!an) return; const N=an.frequencyBinCount, d=new Float32Array(N); an.getFloatFrequencyData(d); const sr=ctx().sampleRate, ch=new Array(12).fill(0);
  for(let i=2;i<N;i++){ const f=i*sr/an.fftSize; if(f<75||f>1600) continue; const db=d[i]; if(db<-75) continue; if(!(d[i]>=d[i-1]&&d[i]>=d[i+1])) continue; const m=Math.round(69+12*Math.log2(f/440)); ch[((m%12)+12)%12]+=Math.pow(10,db/20); }
  const mx=Math.max(...ch)||1, n=ch.map(v=>v/mx); const found=pcs.filter(pc=>n[pc]>0.12), extra=n.map((v,pc)=>[v,pc]).filter(([v,pc])=>!pcs.includes(pc)&&v>0.45);
  cb({ok:found.length===pcs.length && !extra.length, missing:found.length<pcs.length}); }, 260); }); }
async function openVideo(id, force){
  if(player) return; try{ ctx(); }catch(e){}
  try{
    const mod=await import(new URL(BASE+"player.mjs", location.href).href);
    const host={ hasAudio:x=>!!(CAT[x]&&CAT[x].a), audioOf:x=>(CAT[x]&&CAT[x].au)||x, kind:()=>{ if(force) return force; const t=window.Guitar&&Guitar.id; return t==='bass5'?'bass5':t==='bass4'?'bass4':t==='classical'?'classical':t==='twelve'?'twelve':/electric|hollow/.test(t||'')?'electric':'acoustic'; },
      midi:(n)=>{ const m=/^([A-G])([#b♯♭]?)(-?\d)$/.exec(n); if(!m) return 60; return 12*(+m[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(/[#♯]/.test(m[2])?1:/[b♭]/.test(m[2])?-1:0); },
      pickup:(p)=>{ try{ if(p===null){ if(host._pp){ Guitar.set({pickpos:host._pp}); host._pp=null; } return; } if(!host._pp) host._pp=Guitar.pickpos; Guitar.set({pickpos:p}); }catch(e){} },
      rig:(name)=>{ try{ if(!name){ Rig.temp(null); return; } if(Array.isArray(name)){ Rig.temp(name); return; } const pr=Rig.PRESETS[name]; if(pr) Rig.temp(pr.items); }catch(e){} }, art:(id,o)=>{ try{ return Guitar.art(id,o||{w:70,h:180}); }catch(e){ return ''; } }, icon:(n,s,w)=>icon(n,s,w), play:(m,t,d)=>play(m,t,d), ctx:()=>ctx(), micStart:()=>Mic.start(), micStop:()=>{ try{ Mic.stop(); }catch(e){} }, onChord:onChord, voice:(g)=>teacherVoice(g), teacher:()=>teacher(), roomOn:()=>S.get("lessonRoom", true),
      endCard:(el,Sx)=>{ el.innerHTML=""; el.append(h("div",{class:"lp-end"}, btn("Practise the change",{pri:true, icon:"loop", on:()=>{ player&&player.close(); player=null; go("technique","chordchange"); }}), btn("Try the check",{icon:"check", on:()=>{ player&&player.close(); player=null; go("lesson",id); }}))); } };
    player=await mod.open(id, host);
    const ob=new MutationObserver(()=>{ if(!document.querySelector(".lp-root")){ player=null; ob.disconnect(); } }); ob.observe(document.body,{childList:true});
  }catch(e){ console.error(e); App.toast("The lesson video couldn't start on this device"); player=null; }
}
window.LessonVideos={ open:openVideo, has:id=>HAS.includes(id) };
/* lesson screen: a card at the top */
const ls=App.screens.lesson, lb=ls.build;
ls.build=function(b,p,el){ lb.call(this,b,p,el); if(!on() || !HAS.includes(p)) return;
  const c=h("button",{type:"button", class:"card lp-entry", onclick:()=>openVideo(p), "aria-label":"Watch the lesson video"},
    h("span",{class:"lp-thumb", html:vid}), h("span",{class:"lp-et"}, h("b",{text:"Watch the lesson"}), h("span",{text:`Animated teacher · about ${(CAT[p]||{}).m||6} min · preview`})), h("span",{class:"mi", html:icon("playf",20,2.4)}));
  b.insertBefore(c, b.firstChild); };
/* song play-along: a card for the song's explainer video (guitar or bass version) */
const pa=App.screens.playalong; if(pa && pa.build){ const pb=pa.build; pa.build=function(b,p,el){ const r=pb.call(this,b,p,el); try{ if(!on() || !/^lib-/.test(p||"")) return r; const bass=!!(window.Inst&&Inst.isBass()); const vid2=(bass?"bsong-":"song-")+p.slice(4); if(!HAS.includes(vid2)) return r;
    const c=h("button",{type:"button", class:"card lp-entry", onclick:()=>openVideo(vid2), "aria-label":"Watch the song lesson video"},
      h("span",{class:"lp-thumb", html:vid}), h("span",{class:"lp-et"}, h("b",{text:"Watch the song lesson"}), h("span",{text:`Read it and play it note by note · about ${(CAT[vid2]||{}).m||8} min`})), h("span",{class:"mi", html:icon("playf",20,2.4)}));
    b.insertBefore(c, b.firstChild); }catch(e){} return r; }; }
/* guide chapters: a "Watch" row listing the lesson videos that teach each chapter */
/* extra videos that teach a chapter beyond the course's own links (staff-reading chapters) */
const EXTRA={ "g-rhythmvis":["3-13","3-2","3-3","3-12"], "g-rhythm2":["3-2"], "g-durations":["3-3"], "g-roadmap":["3-12"], "g-guitarnot":["3-10"], "g-b-read":["b1-2","b3-2","b3-5","b7-3"] };
function guideLinks(){ if(!on()) return; const all=(window.GUITAR_COURSE||[]).concat(window.BASS_COURSE||[]).flatMap(l=>l.L); const bass=!!(window.Inst&&Inst.isBass());
  const isB=id=>/^b\d|^bx/.test(id), shared=id=>/^t-/.test(id);   // tone lessons suit both instruments
  document.querySelectorAll("section.gch").forEach(sec=>{ const old=sec.querySelector(".lp-watch"); if(old){ if(old.dataset.bass===String(bass)) return; old.remove(); }
    const ls=all.filter(l=>HAS.includes(l.id) && ((l.g||[]).includes(sec.id) || (EXTRA[sec.id]||[]).includes(l.id))).filter((l,i,a)=>a.findIndex(x=>x.id===l.id)===i); if(!ls.length) return;
    const mine=ls.filter(l=>shared(l.id) || isB(l.id)===bass);
    // no video for this instrument: show the other instrument's videos, tagged, played on that instrument
    const show=mine.length? mine : ls, other=!mine.length;
    const row=h("div",{class:"lp-watch", "data-bass":String(bass)}, h("span",{class:"lp-wl", html:vid+"<b>Watch</b>"}),
      ...show.map(l=>h("button",{type:"button", class:"chip", onclick:()=>openVideo(l.id, other? (isB(l.id)?"bass4":"acoustic") : null)}, document.createTextNode(`${l.id} · ${l.t}`), other? h("span",{class:"lp-tag", text: isB(l.id)?"bass":"guitar"}) : null)));
    const h2=sec.querySelector("h2"); if(h2) h2.after(row); else sec.prepend(row); }); }
const gs=App.screens.guide; if(gs){ const gsh=gs.show; gs.show=function(){ const r=gsh&&gsh.apply(this,arguments); setTimeout(guideLinks,50); return r; }; const gb=gs.build; if(gb) gs.build=function(){ const r=gb.apply(this,arguments); setTimeout(guideLinks,50); return r; }; }
/* Offline lessons: every lesson file (narration in both voices, the teachers, the room) can be saved on the phone at
   once, in a store that app updates never clear. offline.json lists each file with a fingerprint; after an update only
   the changed or new files are fetched, and files no longer used are removed. */
const OFF={ cache:"lessons-offline", busy:false, done:0, total:0, bytes:0, need:null, have:0, all:0, err:"", persisted:null, subs:new Set(),
  url:p=>new URL(p, location.href).href,
  emit(){ this.subs.forEach(f=>{ try{ f(); }catch(e){} }); },
  async list(){ const r=await fetch(this.url("features/lesson-player/offline.json")+"?t="+Date.now(), {cache:"no-store"}); if(!r.ok) throw new Error("list "+r.status); return (await r.json()).files; },
  async check(){ try{ this.err=""; const files=await this.list(), c=await caches.open(this.cache), need=[]; let have=0, all=0;
      for(let i=0;i<files.length;i+=200){ const part=files.slice(i,i+200), rs=await Promise.all(part.map(f=>c.match(this.url(f[0])))); part.forEach((f,k)=>{ all+=f[2]; if(rs[k] && rs[k].headers.get("x-h")===f[1]) have+=f[2]; else need.push(f); }); }
      this.need=need; this.have=have; this.all=all; this.files=files;
      if(navigator.storage && navigator.storage.persisted) this.persisted=await navigator.storage.persisted();
    }catch(e){ this.err= navigator.onLine===false? "offline" : "check"; } this.emit(); },
  async download(){ if(this.busy || !this.need || !this.need.length) return; this.busy=true; this.err="";
    try{ if(navigator.storage && navigator.storage.persist) this.persisted=await navigator.storage.persist(); }catch(e){}
    const c=await caches.open(this.cache), q=this.need.slice(); this.total=q.reduce((a,f)=>a+f[2],0); this.done=0; this.emit();
    const one=async f=>{ for(let t=0;t<3;t++){ try{ const r=await fetch(this.url(f[0]), {cache:"no-store"}); if(!r.ok) throw 0; const b=await r.blob();
          await c.put(this.url(f[0]), new Response(b,{headers:{"content-type": r.headers.get("content-type")||"application/octet-stream", "x-h":f[1]}})); this.done+=f[2]; return true; }catch(e){ await new Promise(z=>setTimeout(z,800*(t+1))); } } return false; };
    let failed=0; const worker=async()=>{ while(q.length){ const f=q.shift(); if(!(await one(f))) failed++; if(this.done%5===0||!q.length) this.emit(); } };
    let last=0; const tick=setInterval(()=>this.emit(), 400);
    await Promise.all([1,2,3,4,5,6].map(worker)); clearInterval(tick);
    // files that are no longer part of any lesson
    try{ const keep=new Set(this.files.map(f=>this.url(f[0]))); (await c.keys()).forEach(r=>{ if(!keep.has(r.url)) c.delete(r); }); }catch(e){}
    this.busy=false; if(failed) this.err= navigator.onLine===false? "offline" : "some"; await this.check(); }
};
/* lessons saved on a phone before December 2026 hold an older single voice (audio/<lesson>/<file>, beside m/ and f/) that nothing plays any more: free its 96 MB, once */
if(!S.get("offOldVoice",false) && window.caches) setTimeout(async()=>{ try{ if(await caches.has(OFF.cache)){ const c=await caches.open(OFF.cache), old=(await c.keys()).filter(r=>/\/lesson-player\/audio\/[^\/]+\/[^\/]+$/.test(new URL(r.url).pathname)); for(let i=0;i<old.length;i+=50) await Promise.all(old.slice(i,i+50).map(r=>c.delete(r))); } S.set("offOldVoice",true); }catch(e){} }, 12000);
const mb=n=>n>=1e9? (n/1e9).toFixed(1)+" GB" : Math.max(1,Math.round(n/1e6))+" MB";
function offlineCard(){
  const bar=h("div",{class:"off-bar", style:"height:8px;border-radius:4px;background:var(--line,rgba(0,0,0,.1));overflow:hidden;margin:10px 0 6px"}, h("div",{class:"off-fill", style:"height:100%;width:0;background:var(--accent,#2f7be5);transition:width .3s"}));
  const line=h("p",{class:"p", style:"margin:0", text:"Checking what's on this phone…"}), store=h("p",{class:"tiny muted", style:"margin:6px 0 0"});
  const btn=h("button",{type:"button", class:"bx pri", style:"margin-top:10px", disabled:true, onclick:()=>OFF.download()}, document.createTextNode("Download all lessons"));
  const paint=()=>{ const fill=bar.firstChild, need=OFF.need;
    if(OFF.busy){ const pc=OFF.total? OFF.done/OFF.total : 0; fill.style.width=(pc*100).toFixed(1)+"%"; line.textContent=`Downloading… ${mb(OFF.done)} of ${mb(OFF.total)}`; btn.disabled=true; btn.textContent="Downloading…"; }
    else if(need==null){ fill.style.width="0"; line.textContent= OFF.err==="offline"? "No connection right now. Lessons already saved still play offline." : OFF.err? "Couldn't check right now. Try again later." : "Checking what's on this phone…"; btn.disabled=true; btn.textContent="Download all lessons"; }
    else if(!need.length){ fill.style.width="100%"; line.textContent=`All lessons are saved on this phone (${mb(OFF.all)}). They play without internet.`; btn.disabled=true; btn.textContent="Download all lessons"; }
    else { const nb=need.reduce((a,f)=>a+f[2],0); fill.style.width=(OFF.all? OFF.have/OFF.all*100 : 0).toFixed(1)+"%";
      line.textContent= OFF.have? `${mb(nb)} of new or updated lessons to download. Saved: ${mb(OFF.have)}.` : `Save every lesson (${mb(nb)}) so they play without internet.`;
      if(OFF.err==="offline") line.textContent+=" No connection: try again when you're online."; else if(OFF.err==="some") line.textContent+=" A few files didn't download: tap to try again.";
      btn.disabled=false; btn.textContent="Download all lessons"; }
    store.textContent= OFF.persisted===true? "Kept permanently on this phone. Removed only if you delete the app." : OFF.persisted===false? "Saved on this phone. Updates never clear it." : ""; };
  OFF.subs.add(paint); paint(); if(!OFF.busy) OFF.check();
  return card(h2row("Offline lessons"), h("p",{class:"tiny muted", style:"margin:0 0 4px", text:"Every lesson: its narration in both voices, the teachers, and every rug for the lessons room and the rig room."}), bar, line, btn, store);
}

/* ---------- Settings: one card for the lessons room; the rig room adds its own (features/rigroom/entry.js) ---------- */
/* the rugs both rooms can use. Each has a sample in room/samples */
const RUGS=App.RUGS=[["facets","Stone facets"],["ripples","Sand ripples"],["weave","Ivory weave"],["gilded","Gilded shards"],["lanes","Slanted lanes"],["heritage","Faded heritage"],["silver","Silver vintage"],["marble","Poured marble"],["brush","Brushed abstract"]];
const SAMPLE=BASE+"room/samples/";
/* a choice made from pictures: the chosen one carries a tick and its name stands beside the heading */
const tiles=App.tiles=(title,key,def,opts,pre,cols,then)=>{ const nm=h("span",{class:"rm-now"}), cur=()=>{ const v=S.get(key,def); return opts.some(o=>o[0]===v)? v : def; };
  const g=h("div",{class:"rm-tiles", role:"radiogroup", "aria-label":title, style:`--n:${cols}`});
  const paint=()=>{ const v=cur(); nm.textContent=opts.find(o=>o[0]===v)[1]; [...g.children].forEach((b,i)=>{ const on=opts[i][0]===v; b.classList.toggle("on",on); b.setAttribute("aria-checked",String(on)); }); };
  opts.forEach(([v,l])=>g.appendChild(h("button",{type:"button", role:"radio", "aria-label":l, title:l, onclick:()=>{ S.set(key,v); paint(); then&&then(v); }}, h("img",{src:SAMPLE+pre+v+".webp", alt:"", width:"120", height:"102", loading:"lazy"}))));
  paint(); return h("div",{class:"rm-pick"}, h("div",{class:"rm-lbl"}, h("b",{text:title}), nm), g); };
const roomCard=App.roomCard=(id,name,sub,...kids)=>{ const d=h("details",{class:"card rm-card"}, h("summary",{}, h("span",{class:"rm-st"}, h("h2",{class:"h2", text:name}), h("span",{class:"tiny muted", text:sub})), h("span",{class:"rm-chev","aria-hidden":"true",text:"›"})), h("div",{class:"rm-body"}, ...kids)); d.open=roomCard.open===id; d.addEventListener("toggle",()=>{ if(d.open) roomCard.open=id; else if(roomCard.open===id) roomCard.open=null; }); return d; };
/* a light's choice: warm white, colour cycle, or one steady colour picked from the twelve swatches; a dot shows the light */
const PAL=[["#EF6A4A","Coral"],["#F2B24D","Amber"],["#F3D35A","Yellow"],["#A8D65A","Lime"],["#5CC9A0","Mint"],["#4FA391","Teal"],["#4CC3E6","Sky"],["#5B95F5","Blue"],["#6F6BF0","Indigo"],["#A78BFA","Violet"],["#D46BE0","Magenta"],["#EF6A9A","Rose"]];
const lightPick=App.lightPick=(title,key,hueKey,more)=>{ const nm=h("span",{class:"rm-now"}), sw=h("div",{class:"lp-swatches rm-sw", role:"radiogroup", "aria-label":title+", steady colour"}), O=more||[["warm","Warm white"],["color","Colour cycle"],["solid","Steady"]], g=h("div",{class:"rm-lights"+(O.length===4?" four":""), role:"radiogroup", "aria-label":title});
  const paint=()=>{ const v=S.get(key,"warm"), c=PAL[+S.get(hueKey,0)||0]||PAL[0]; nm.textContent= v==="solid"? c[1] : O.find(o=>o[0]===v)[1]; [...g.children].forEach((b,i)=>{ const on=O[i][0]===v; b.classList.toggle("on",on); b.setAttribute("aria-checked",String(on)); }); g.lastChild.querySelector("i").style.background=c[0]; sw.hidden=v!=="solid"; [...sw.children].forEach((b,i)=>{ const on=PAL[i]===c; b.classList.toggle("on",on); b.setAttribute("aria-checked",String(on)); }); };
  O.forEach(([v,l])=>g.appendChild(h("button",{type:"button", role:"radio", onclick:()=>{ S.set(key,v); paint(); }}, h("i",{class:"rm-dot "+v}), document.createTextNode(l))));
  PAL.forEach(([c,n],i)=>sw.appendChild(h("button",{type:"button", role:"radio", "aria-label":n, title:n, style:`background:${c}`, onclick:()=>{ S.set(hueKey,i); paint(); }})));
  paint(); return h("div",{class:"rm-pick"}, h("div",{class:"rm-lbl"}, h("b",{text:title}), nm), g, sw); };
const st=App.screens.settings, sb=st.build;
st.build=function(b,p,el){ sb.call(this,b,p,el);
  const line=(t,c)=>h("label",{class:"row2", style:"justify-content:space-between; flex-wrap:nowrap"}, h("span",{class:"p", style:"margin:0", text:t}), c), part=(t,...k)=>h("div",{class:"rm-part"}, t? h("h3",{text:t}) : null, ...k);
  const sw=h("input",{type:"checkbox", class:"sw", "aria-label":"Lesson videos"}); sw.checked=on(); sw.onchange=()=>S.set("lessonVideos", sw.checked);
  /* teacher choice, with a small picture of each */
  const pick=(g)=>{ S.set(TKEY(), g); row.querySelectorAll(".lp-tch").forEach(x=>{ const on=x.dataset.g===g; x.classList.toggle("on",on); x.setAttribute("aria-pressed",String(on)); }); };
  const opt=(g,name,line)=>h("button",{type:"button", class:"lp-tch"+(teacher()===g?" on":""), "data-g":g, "aria-pressed":String(teacher()===g), onclick:()=>pick(g)},
    h("img",{src:BASE+"avatar2/preview_"+g+".webp", alt:"", width:"84", height:"104", loading:"lazy"}), h("b",{text:name}), h("span",{class:"tiny muted", text:line}));
  const row=h("div",{class:"lp-tchs"}, opt("m","Male","British voice"), opt("f","Female","British voice"));
  const rsw=h("input",{type:"checkbox", class:"sw", "aria-label":"Studio room background"}); rsw.checked=S.get("lessonRoom", true); rsw.onchange=()=>S.set("lessonRoom", rsw.checked);
  const off=offlineCard(), offKids=[...off.childNodes].slice(1);
  b.appendChild(roomCard("lessons","Lessons room","Teacher, wall, lights, rug, plant, offline lessons",
    part("Lesson videos", line(`Show “Watch the lesson” on lessons that have an animated teacher video (${HAS.length} so far), and video links in the guide chapters.`, sw)),
    part("Teacher", h("p",{class:"p", text:"Who teaches in the lesson videos: the 3D teacher (where a lesson has one) and the voice."}), row),
    part("Studio", line("Show the studio room behind the teacher. Turn off for a plain background.", rsw),
      tiles("Back wall","lessonWall","clock",[["clock","Record clock"],["frames","Art frames"]],"wall_",2),
      tiles("Floor lamp","lessonFloorLamp","led",[["led","LED lamp"],["bronze","Studio lamp, bronze"],["black","Studio lamp, black"]],"lamp_",3),
      lightPick("Floor lamp light","lessonLamp","lessonLampHue"),
      tiles("Rug","lessonRug","facets",RUGS,"rug_",3),
      tiles("Plant","lessonPlant","snake",[["snake","Snake plant"],["zz","ZZ plant"],["areca","Areca palm"]],"plant_",3),
      tiles("Planter pattern","lessonPlanterPattern","hexagons",[["hexagons","Hexagons"],["diamonds","Diamond studs"],["wave","Sound wave"],["plain","Plain"]],"pot_",4),
      lightPick("Planter light","lessonPlanter","lessonPlanterHue"),
      h("p",{class:"tiny muted", style:"margin:0", text:"The app remembers every choice. A change shows the next time you open a lesson."})),
    part("Offline lessons", ...offKids))); };
})();
