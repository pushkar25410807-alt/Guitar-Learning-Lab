/* App core: icons, storage, router, themes, background patterns, sheets, toasts, practice log. */
(function(){
"use strict";
const $ = (s, r=document)=>r.querySelector(s);
const $$ = (s, r=document)=>[...r.querySelectorAll(s)];
const h = (tag, attrs={}, ...kids)=>{
  const e=document.createElement(tag);
  for(const k in attrs){ const v=attrs[k]; if(v==null||v===false) continue;
    if(k==="class") e.className=v; else if(k==="html") e.innerHTML=v; else if(k==="text") e.textContent=v;
    else if(k.startsWith("on")) e.addEventListener(k.slice(2), v); else if(k==="style") e.setAttribute("style",v); else e.setAttribute(k, v===true?"":v); }
  kids.flat().forEach(c=>{ if(c==null||c===false) return; e.appendChild(typeof c==="string"? document.createTextNode(c) : c); });
  return e;
};
const escH = s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const ICON={
 today:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
 learn:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h6"/>',
 play:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 7v10M13 7v10M3 10h18M3 14h18"/>',
 songs:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 tools:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 back:'<path d="M15 5l-7 7 7 7"/>', chev:'<path d="M9 5l7 7-7 7"/>', close:'<path d="M6 6l12 12M18 6L6 18"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', rotate:'<rect x="3" y="8" width="13" height="9" rx="2"/><path d="M14 3a6 6 0 0 1 6 6M20 9l-2-1.5M20 9l1-2.3"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', text:'<path d="M4 7V5h16v2M12 5v14M9 19h6"/>', bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>', raga:'<path d="M12 3v18M7 7c3 0 3 4 5 4s2-4 5-4M7 15c3 0 3 4 5 4s2-4 5-4"/>', strum:'<path d="M8 4v12M8 16l-3-3M8 16l3-3M16 20V8M16 8l-3 3M16 8l3 3"/>', sight:'<path d="M3 7h18M3 11h18M3 15h18"/><circle cx="9" cy="15" r="2.2" fill="currentColor"/><path d="M11.2 15V6"/>',
 playf:'<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>', pause:'<path d="M8 5v14M16 5v14"/>', stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
 loop:'<path d="M4 12a6 6 0 0 1 6-6h8l-3-3M20 12a6 6 0 0 1-6 6H6l3 3"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 check:'<path d="M5 12l4 4 10-10"/>', flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 2 3 4"/>',
 spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l2-3h4l2 3"/>',
 metro:'<path d="M8 21h8l-3-17h-2zM12 14l5-7"/>', pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>', upload:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/>', rec:'<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14a5 5 0 0 1 6 6"/>',
 ear:'<path d="M8 15a5 5 0 1 1 8-4c0 3-3 3-3 6a3 3 0 0 1-5 2"/>', wand:'<path d="M4 20L16 8M14 4v3M18 6h3M19 10v1M10 4h1"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3"/><path d="M20 4v14h-6"/>',
 circle:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', transpose:'<path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 tuner:'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M12 16l4-6"/>', drone:'<path d="M3 12h3l2-5 3 10 3-8 2 3h5"/>', hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/>',
 notes:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', download:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>', minus:'<path d="M5 12h14"/>', clap:'<path d="M7 14l5-9M10 15l5-8M13 16l4-6M5 19c2 2 8 2 11-1l4-5"/>'
};
/* colour behind each tool's icon (white icon on a colour tile, iOS style); the same tool keeps its colour on every page */
const TILE_C={"Scales":"#3b6cff","Chords":"#ff9f1a","Right hand":"#f2b72e","Strumming library":"#32c766","Raga studio":"#18b6a5","Daily reading":"#2fa8ff",
  "Technique studio":"#5b6cff","Ear training":"#7a5cff","Drills":"#b35cff","Circle of fifths":"#ff5cb3","Backing tracks":"#ff7a45","Band score":"#4cc3e6",
  "Notation builder":"#ff5e57","Notation":"#ff5e57","Ask the teacher":"#f2b72e","Metronome":"#ff9f1a","Tuner":"#32c766","Tanpura and taal":"#18b6a5","My rig":"#2fa8ff",
  "Recorder":"#3b6cff","Transpose for a singer":"#7a5cff","Progress":"#ff7a45","Guide":"#4cc3e6","Appearance":"#ff5e57","Settings":"#8a8d92",
  "Syllabus":"#3b6cff","Lessons":"#3b6cff","Tanpura":"#18b6a5","Taal":"#e0623a"};
function tileColor(t){ if(TILE_C[t]) return TILE_C[t]; const P=["#ff5e57","#ff9f1a","#f2b72e","#32c766","#18b6a5","#2fa8ff","#3b6cff","#7a5cff","#b35cff","#ff5cb3"]; let h=0; for(const c of String(t)) h=(h*31+c.charCodeAt(0))>>>0; return P[h%P.length]; }
function icon(name, size=22, sw=1.9){ return `<svg aria-hidden="true" data-ic="${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON[name]||""}</svg>`; }

/* ---------- storage (uses the Lab's store, which already falls back to memory) ---------- */
const S = {
  get:(k,d)=>store.get("ap-"+k,d),
  set:(k,v)=>store.set("ap-"+k,v),
};

/* ---------- toast ---------- */
let toastT=null;
function toast(msg, ms=2600){ const t=$("#toast"); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>{ t.hidden=true; }, ms); }

/* ---------- bottom sheet ---------- */
function sheet(build, opts={}){
  closeSheet();
  const bg=h("div",{class:"sheetbg", onclick:()=>closeSheet()});
  const sh=h("div",{class:"sheet", role:"dialog", "aria-modal":"true", "aria-label":opts.label||"Options"});
  sh.appendChild(h("div",{class:"grab"}));
  document.body.append(bg, sh);
  build(sh, closeSheet);
  /* a panel made for typing starts in its box; a tall one with a box among other things doesn't, or the keyboard would open over it */
  const f=sh.querySelector("button, input, select, textarea"), typing=f&&f.matches("textarea, input:not([type=range]):not([type=checkbox]):not([type=radio])"), tall=sh.offsetHeight>innerHeight*.5;
  if(f) try{ if(typing&&tall){ sh.tabIndex=-1; sh.style.outline="none"; sh.focus({preventScroll:true}); } else f.focus({preventScroll:true}); }catch(e){}
  App._sheet=[bg,sh]; App._sheetClose=opts.onClose||null; sheetFit(); const vv=window.visualViewport; if(vv){ vv.addEventListener("resize",sheetFit); vv.addEventListener("scroll",sheetFit); }
  document.addEventListener("keydown", escClose);
}
function escClose(e){ if(e.key==="Escape") closeSheet(); }
/* while the phone's keyboard is up, keep the panel between the clock and the keyboard */
function sheetFit(){ const sh=App._sheet&&App._sheet[1], vv=window.visualViewport; if(!sh||!vv||sh.classList.contains("showroom-sheet")) return; const st=sh.style, z=parseFloat(getComputedStyle(sh).zoom)||1; if(vv.scale>1.05) return;
  if(innerHeight-vv.height<90){ st.bottom=st.top=st.maxHeight=""; return; } const probe=App._safe||(App._safe=document.body.appendChild(h("div",{"aria-hidden":"true",style:"position:fixed;top:0;left:-9px;width:1px;height:var(--safe-t);visibility:hidden;pointer-events:none"}))), t=probe.offsetHeight;
  st.maxHeight=(vv.height-t-8)/z+"px"; if(sh.classList.contains("n2-top")) st.top=vv.offsetTop/z+"px"; else st.bottom=Math.max(0,innerHeight-vv.offsetTop-vv.height)/z+"px"; }
/* a heading that stays at the top of a long panel, with a way out */
function sheetHead(title,close){ return h("div",{class:"sh-head"},h("h2",{text:title}),h("button",{type:"button",class:"sh-done",text:"Done",onclick:()=>close()})); }
function closeSheet(){ if(App._sheet){ const a=document.activeElement; if(a&&a!==document.body&&App._sheet[1].contains(a)) try{ a.blur(); }catch(e){} if(!App._sheet) return; const vv=window.visualViewport; if(vv){ vv.removeEventListener("resize",sheetFit); vv.removeEventListener("scroll",sheetFit); } const oc=App._sheetClose; App._sheetClose=null; try{ oc&&oc(); }catch(e){} App._sheet.forEach(n=>n.remove()); App._sheet=null; document.removeEventListener("keydown", escClose); } }

/* ---------- theme & background ---------- */
const Look = {
  get(){ return Object.assign({th:"calm", bgp:"notes", mode:"auto", motion:"auto", sargam:true, lefty:false}, S.get("look",{})); },
  set(p){ const v=Object.assign(Look.get(), p); S.set("look", v); Look.apply(); },
  apply(){
    const v=Look.get(); const r=document.documentElement;
    const dark = v.mode==="dark" || (v.mode==="auto" && (v.th==="warm" || matchMedia("(prefers-color-scheme: dark)").matches));
    r.dataset.th=v.th; r.dataset.mode= dark?"dark":"light"; r.dataset.motion= v.motion==="reduce"?"reduce":"auto";
    r.classList.toggle("lefty", !!v.lefty);
    // the colour iOS/Android tint the status bar with: the header's own colour when a stylesheet sets --theme-meta (the header band), else the page
    { const cs=getComputedStyle(r), c=(cs.getPropertyValue("--theme-meta").trim() || cs.getPropertyValue("--bg").trim() || "#FBFCFE");
      document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.setAttribute("content", c)); }
    drawBg();
  }
};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ()=>Look.apply());
function noteGlyph(kind, c){
  if(kind==="pair") return `<ellipse cx="0" cy="0" rx="6" ry="4.4" transform="rotate(-20)" fill="${c}"/><rect x="4.6" y="-28" width="1.6" height="28" fill="${c}"/><ellipse cx="18" cy="-5" rx="6" ry="4.4" transform="rotate(-20 18 -5)" fill="${c}"/><rect x="22.6" y="-33" width="1.6" height="28" fill="${c}"/><path d="M4.6 -28 L24.2 -33 L24.2 -29 L4.6 -24 Z" fill="${c}"/>`;
  if(kind==="sharp") return `<rect x="-3" y="-10" width="1.4" height="20" fill="${c}"/><rect x="2" y="-12" width="1.4" height="20" fill="${c}"/><path d="M-7 -2 L7 -6 L7 -3 L-7 1 Z M-7 5 L7 1 L7 4 L-7 8 Z" fill="${c}"/>`;
  if(kind==="flat") return `<rect x="-3" y="-20" width="1.4" height="26" fill="${c}"/><path d="M-2.4 6 C 8 0 8 -8 -2.4 -2" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  const hollow=kind==="h";
  return `<ellipse cx="0" cy="0" rx="6" ry="4.4" transform="rotate(-20)" fill="${hollow?"none":c}" stroke="${c}" stroke-width="1.8"/><rect x="4.6" y="-28" width="1.6" height="28" fill="${c}"/>${kind==="e"?`<path d="M5.6 -28 c1 7 10 9 8 18" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`:""}`;
}
function drawBg(){
  const v=Look.get(), L=$("#bgLayer"); if(!L) return;
  const cs=getComputedStyle(document.documentElement); const c=cs.getPropertyValue("--pattern").trim(); const o=parseFloat(cs.getPropertyValue("--pattern-o"))||.13;
  const W=Math.max(390,innerWidth), H=Math.max(844,innerHeight);
  let s="";
  if(v.bgp==="notes"){
    const spots=[[.07,.05,"e",1.1,-12],[.30,.11,"q",.8,10],[.53,.04,"pair",1,8],[.77,.14,"sharp",1.1,-8],[.91,.05,"h",.9,14],[.05,.25,"flat",1,6],[.95,.30,"e",.9,-10],[.9,.5,"pair",.85,-14],[.05,.56,"q",1,12],[.94,.73,"sharp",.9,10],[.06,.83,"h",1,-8],[.5,.96,"pair",.9,6],[.18,.95,"e",.8,-6],[.85,.95,"q",.9,12],[.64,.22,"q",.7,-16],[.4,.66,"e",.8,8],[.7,.6,"flat",.9,-6]];
    s=spots.map(([x,y,k,sc,r],i)=>`<g transform="translate(${(x*W).toFixed(0)} ${(y*H).toFixed(0)}) rotate(${r}) scale(${sc*1.1})" opacity="${(o*(0.8+0.4*((i*7)%5)/4)).toFixed(3)}">${noteGlyph(k,c)}</g>`).join("");
  } else if(v.bgp==="rosette"){
    const cx=W-60, cy=96;
    s=[[56,1,2],[64,.6,1],[70,1.1,3],[78,.6,1],[140,.35,1],[150,.5,2],[230,.3,1],[320,.25,1]].map(([r,k,w])=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-opacity="${(o*k*1.2).toFixed(3)}" stroke-width="${w}"/>`).join("");
    for(let k=0;k<36;k++){ const a=k*Math.PI/18, px=cx+Math.cos(a)*102, py=cy+Math.sin(a)*102; s+=`<rect x="${(px-2).toFixed(1)}" y="${(py-2).toFixed(1)}" width="4" height="4" transform="rotate(${k*10} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${c}" fill-opacity="${(o*1.0).toFixed(3)}"/>`; }
  } else if(v.bgp==="staff"){
    const yb=x=>150-46*Math.sin((x+20)/W*Math.PI);
    for(let i=0;i<5;i++){ let pts=""; for(let x=-10;x<=W+10;x+=12) pts+=`${x},${(yb(x)-i*8).toFixed(1)} `; s+=`<polyline points="${pts}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="1.2"/>`; }
    [[.1,3,"q"],[.24,5,"e"],[.38,4,"q"],[.5,7,"h"],[.63,6,"q"],[.77,8,"e"],[.9,5,"q"]].forEach(([fx,st,k])=>{ const x=fx*W; s+=`<g transform="translate(${x.toFixed(0)} ${(yb(x)-st*4).toFixed(1)}) scale(.8)" opacity="${Math.min(1,o*2.2).toFixed(2)}">${noteGlyph(k,c)}</g>`; });
  }
  L.innerHTML = s? `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice">${s}</svg>` : "";
}
addEventListener("resize", ()=>{ clearTimeout(drawBg._t); drawBg._t=setTimeout(drawBg,200); });

/* ---------- practice log: minutes per day, events ---------- */
const Log = {
  day(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; },
  addMinutes(m){ const k=Log.day(); const all=S.get("minutes",{}); all[k]=Math.round(((all[k]||0)+m)*10)/10; S.set("minutes",all); if(typeof markPracticed==="function") markPracticed(); },
  minutes(){ return S.get("minutes",{}); },
  today(){ return Log.minutes()[Log.day()]||0; },
  event(type, data={}){ const ev=S.get("events",[]); ev.push(Object.assign({t:Date.now(), type}, data)); S.set("events", ev.slice(-1500)); },
  events(type){ return S.get("events",[]).filter(e=>!type || e.type===type); },
  streak(){ const days=new Set(Object.keys(Log.minutes()).filter(k=>Log.minutes()[k]>0)); (store.get("days",[])||[]).forEach(d=>days.add(d)); let n=0; const d=new Date(); for(;;){ const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; if(days.has(k)){ n++; d.setDate(d.getDate()-1); } else { if(n===0){ d.setDate(d.getDate()-1); const k2=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; if(days.has(k2)){ continue; } } break; } } return n; }
};
/* count active practice time while the app is visible and the user is interacting */
let lastAct=Date.now(), acc=0;
["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{ lastAct=Date.now(); },{passive:true,capture:true}));
setInterval(()=>{ if(document.visibilityState!=="visible") return; const busy=(Date.now()-lastAct<90000) || (window.Mic && Mic.on) || (typeof audioBusy==="function" && audioBusy()); if(busy){ acc+=15; if(acc>=60){ Log.addMinutes(1); acc=0; } } }, 15000);

/* ---------- screens & router ---------- */
const screens={}; const LEGACY_ROUTE={today:"progress", explorer:"scales", chords:"chords", guide:"guide", practice:"backing", metro:"metronome", notation:"notation", songs:"songs", circle:"circle", drills:"drills"};
let cur=null, curParam=null, navStack=[];
function screen(name, def){ screens[name]=def; }
function headerHTML(def, param){
  const title = typeof def.title==="function"? def.title(param) : def.title;
  const kick = typeof def.kicker==="function"? def.kicker(param) : (def.kicker||"");
  return `<header class="shead${def.root?"":" sub"}">${def.root?"":`<button class="back" type="button" aria-label="Back" data-back>${icon("back",20,2.2)}</button>`}<div class="tt">${kick?`<span class="kick">${escH(kick)}</span>`:""}<h1>${escH(title)}</h1>${def.subtitle?`<span class="ssub">${escH(typeof def.subtitle==="function"?def.subtitle(param):def.subtitle)}</span>`:""}</div><div class="act"></div></header>`;
}
function ensureEl(name){
  let el=document.getElementById("s-"+name);
  if(!el){ el=h("section",{class:"screen", id:"s-"+name, hidden:true}); $("#app").appendChild(el); }
  return el;
}
function go(name, param=null, opts={}){
  if(App.redirect){ const r=App.redirect(name,param); if(r){ name=r[0]; param=r[1]; } }
  if(!screens[name]) name="today";
  const def=screens[name];
  if(cur && (cur!==name || curParam!==param)){
    const od=screens[cur]; try{ od.onHide && od.onHide(); }catch(e){ console.error(e); }
    if(!opts.back && !opts.replace) navStack.push([cur,curParam]);
    if(navStack.length>40) navStack.shift();
  }
  closeSheet();
  Object.keys(screens).forEach(n=>{ const e=document.getElementById("s-"+n); if(e) e.hidden = n!==name; });
  // legacy views live inside their screens; keep their hidden flags in step (some legacy code reads them)
  Object.keys(LEGACY_ROUTE).forEach(v=>{ const le=document.getElementById("view-"+v); if(le) le.hidden = LEGACY_ROUTE[v]!==name || (def.legacyHidden && def.legacyHidden(param)); });
  const el=ensureEl(name); el.hidden=false;
  if(!el._built || def.rebuild){
    el.querySelectorAll("section.panel[id^='view-']").forEach(le=>{ const hold=document.getElementById("legacyHold"); if(hold) hold.appendChild(le); });
    el.innerHTML = headerHTML(def, param); el._built=true;
    const body=h("div",{class:"sbody", style:"display:flex; flex-direction:column; gap:14px"}); el.appendChild(body);
    if(def.legacy){ const le=document.getElementById("view-"+def.legacy); if(le) body.appendChild(le); }
    try{ def.build && def.build(body, param, el); }catch(e){ console.error(e); body.prepend(h("p",{class:"p", text:"Something went wrong drawing this screen: "+e.message})); }
  } else if(def.retitle){ const t=el.querySelector(".shead h1"); if(t) t.textContent = typeof def.title==="function"? def.title(param):def.title; const k=el.querySelector(".shead .kick"); if(k && def.kicker) k.textContent= typeof def.kicker==="function"? def.kicker(param):def.kicker; }
  const prev=cur; cur=name; curParam=param;
  el.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>App.back());
  try{ if(typeof legacyInit==="function") legacyInit(def.legacy || "none"); }catch(e){ console.error(e); }
  try{ def.show && def.show(el.querySelector(".sbody"), param, el, prev); }catch(e){ console.error(e); }
  document.body.classList.toggle("fullscreen", !!(def.fullscreen && def.fullscreen()));
  const hash="#"+name+(param!=null&&param!==""?"/"+encodeURIComponent(param):"");
  try{ if(location.hash!==hash) history[opts.back||opts.replace?"replaceState":"pushState"](null,"",hash); }catch(e){}
  if(!opts.keepScroll) window.scrollTo(0,0);
  S.set("last",[name,param]);
  try{ document.dispatchEvent(new CustomEvent("screen",{detail:name})); }catch(e){}
  try{ App.hdr && App.hdr(); }catch(e){}
}
function back(){
  const p=navStack.pop();
  if(p) go(p[0], p[1], {back:true});
  else { const def=screens[cur]; go(def && def.parent || def.tab || "today", null, {back:true}); }
}
addEventListener("popstate", ()=>{ const [n,p]=parseHash(); if(n && (n!==cur || p!==curParam)) go(n,p,{back:true}); });
function parseHash(){ const raw=(location.hash||"").slice(1); if(!raw) return [null,null]; const i=raw.indexOf("/"); return i<0? [raw,null] : [raw.slice(0,i), decodeURIComponent(raw.slice(i+1))]; }

/* ---------- small UI helpers ---------- */
function seg(items, sel, on){ const d=h("div",{class:"segx", role:"group"}); items.forEach(([v,l])=>{ d.appendChild(h("button",{type:"button","aria-pressed":String(v===sel), onclick:()=>{ [...d.children].forEach(b=>b.setAttribute("aria-pressed","false")); d.querySelector(`[data-v="${CSS.escape(String(v))}"]`).setAttribute("aria-pressed","true"); on(v); }, "data-v":String(v)}, l)); }); return d; }
function chips(items, sel, on, cls=""){ const d=h("div",{class:"chipset "+cls}); items.forEach(([v,l])=>{ const b=h("button",{type:"button", class:"cx", "aria-pressed":String(v===sel), "data-v":String(v)}, l); b.onclick=()=>{ [...d.children].forEach(x=>x.setAttribute("aria-pressed","false")); b.setAttribute("aria-pressed","true"); on(v,b); }; d.appendChild(b); }); return d; }
function card(...kids){ return h("section",{class:"card"}, ...kids); }
function h2row(t, aside){ return h("div",{class:"h2row"}, h("h2",{text:t}), aside? h("span",{class:"aside", text:aside}) : null); }
function btn(label, opts={}){ const b=h("button",{type:"button", class:"bx"+(opts.pri?" pri":"")+(opts.full?" full":"")+(opts.sm?" sm":""), onclick:opts.on, html:(opts.icon?icon(opts.icon,18,2.2):"")+escH(label)}); if(opts.id) b.id=opts.id; return b; }
function bar(pct, color){ return h("div",{class:"bar", html:`<i style="width:${Math.max(0,Math.min(100,pct))}%;${color?`background:${color}`:""}"></i>`}); }
function heat(levels){ return h("div",{class:"heat", html: levels.map(l=>`<i style="background:var(--m${l<0?1:l})${l<0?";opacity:.35":""}"></i>`).join("")}); }
function legend(){ return h("div",{class:"legend", html:["Mastered","Learning","Shaky","Needs work"].map((l,i)=>`<span><i style="background:var(--m${i})"></i>${l}</span>`).join("")}); }

window.App = { $, $$, h, escH, icon, ICON, tileColor, S, toast, sheet, sheetHead, closeSheet, Look, drawBg, Log, screen, screens, go, back, seg, chips, card, h2row, btn, bar, heat, legend,
  get cur(){ return cur; }, get param(){ return curParam; }, parseHash, LEGACY_ROUTE,
  openLegacy(view){ go(LEGACY_ROUTE[view] || (screens[view]? view : "today")); } };
})();
