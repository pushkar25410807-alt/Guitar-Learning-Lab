/* Screens: Today, Play hub, Scales (Explore ↔ Practice), Chords (Explore ↔ Practice), right-hand routines, drills,
   circle, metronome, backing, guide, Tools hub, tuner, drone (tanpura + taal), recorder, progress, appearance, settings. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, bar, chips, seg, heat, legend, sheet, Log, Look} = App;
const KEYS=[0,1,2,3,4,5,6,7,8,9,10,11];

/* ======================= TODAY ======================= */
App.screen("today", { tab:"today", root:true, rebuild:true, title:()=>greet(), kicker:()=>new Date().toLocaleDateString(undefined,{weekday:"long", day:"numeric", month:"long"}),
  build(b, p, el){
    el.querySelector(".shead .act").appendChild(h("span",{class:"pill", html:icon("flame",14,2.2)+` ${Log.streak()} day${Log.streak()===1?"":"s"}`}));
    // continue card
    const lastSong=S.get("lastPlay",null), ms=lastSong && S.get("songMastery",{})[lastSong.id];
    if(lastSong){ b.appendChild(card(h("span",{class:"kick", text:"Continue learning"}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, h("div",{class:"stack", style:"gap:2px; flex:1; min-width:0"}, h("b",{style:"font-size:20px", text:lastSong.title}), h("span",{class:"tiny muted", text: ms? `Stage ${ms.stage||1} of 5 · best ${ms.best||0} % · ${ms.tempo||100} % tempo` : "Play-along"})), h("button",{class:"ic pri", type:"button", "aria-label":"Resume", style:"width:52px;height:52px;border-radius:50%", html:icon("playf",22), onclick:()=>go("playalong", lastSong.id)})),
      ms&&ms.bars? heat(ms.bars) : null, ms&&ms.bars? legend() : null)); }
    else { const l=Lessons.LS.suggested(); b.appendChild(card(h("span",{class:"kick", text:"Start here"}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, h("div",{class:"stack", style:"gap:2px; flex:1"}, h("b",{style:"font-size:20px", text:l.t}), h("span",{class:"tiny muted", text:`Level ${l.lv} lesson`})), btn("Start",{pri:true, icon:"playf", on:()=>go("lesson",l.id)})))); }
    // plan
    const plan=Today.plan(); const done=Today.done();
    const minDone=plan.filter(x=>done.includes(x.key)).reduce((a,x)=>a+x.min,0), minAll=plan.reduce((a,x)=>a+x.min,0);
    const pc=card(h2row("Today's plan", `${done.filter(k=>plan.some(x=>x.key===k)).length} of ${plan.length} · ${minDone} of ${minAll} min`));
    // a vertical roadmap: one line, a stop per item; green up to what's ticked, "Up next" opens out with Start
    const nextI=plan.findIndex(it=>!done.includes(it.key)); const road=h("ol",{class:"road", "aria-label":"Today's plan steps"});
    plan.forEach((it,i)=>{ const isDone=done.includes(it.key), isNext=i===nextI, last=i===plan.length-1;
      const st=h("li",{class:"rstep"+(isDone?" done":"")+(isNext?" next":""), "data-key":it.key});
      const dot=h("button",{type:"button", class:"rdot", "aria-label":`${it.t}: ${isDone?"done. Tap to untick":isNext?"up next. Tap to tick when finished":"not started. Tap to tick when finished"}`, "aria-pressed":String(isDone), html:isDone?icon("check",13,3.2):(isNext?'<i></i>':""),
        onclick:()=>{ Today.toggle(it.key); go("today",null,{replace:true, keepScroll:true}); }});
      const rail=h("div",{class:"rrail"}, dot, last? null : h("span",{class:"rline"+(isDone?" on":"")}));
      const body=h("div",{class:"rbody"}, isNext? h("span",{class:"rnext", text:"Up next"}) : null,
        h("button",{type:"button", class:"rt", onclick:()=>it.open()}, h("b",{text:it.t}), h("span",{text:it.why})),
        isNext? btn(`Start · ${it.min} min`,{pri:true, icon:"playf", on:()=>it.open()}) : null);
      st.append(rail, body, h("span",{class:"rmin", text:it.min+" min"})); road.appendChild(st); });
    pc.appendChild(road);
    b.appendChild(pc);
    // quick tools
    b.appendChild(h("div",{class:"tiles"},
      tile("tuner","Tune up","Tuner and tanpura",()=>go("tuner")), tile("metro","Metronome","Loops until you stop",()=>go("metronome")),
      tile("learn","Your course",`${Lessons.ALL().filter(l=>Lessons.LS.get(l.id).status==="mastered").length} lessons mastered`,()=>go("learn")),
      tile("chart","Progress",`${Math.round(weekMinutes())} min this week`,()=>go("progress"))));
  }
});
function greet(){ const hr=new Date().getHours(); return hr<12? "Good morning" : hr<17? "Good afternoon" : "Good evening"; }
function weekMinutes(){ const m=Log.minutes(); let t=0; for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()-i); const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; t+=m[k]||0; } return t; }
function tile(ic,t,sub,on,hl){ return h("button",{type:"button", class:"tile"+(hl?" hl":""), onclick:on}, h("span",{class:"ti", html:icon(ic,19,2)}), h("b",{text:t}), h("span",{text:sub})); }
App.tile=tile;

const Today = {
  plan(){
    const day=Log.day(); const seed=[...day].reduce((a,c)=>a+c.charCodeAt(0),0)+S.get("planSet",0);
    const keyOrder=[0,7,2,9,4,11,5,10,3,8,1,6]; const kd=keyOrder[seed%12];
    const items=[];
    items.push({key:"tune", t:"Tune up with the tanpura", why:`Sa = ${INDIAN_SCALE[Tanpura.sa]}`, min:2, open:()=>go("tuner"), go:["tuner"]});
    const rot=(window.PROFILE&&PROFILE().today)||[["routine","rh-alt","Alternate picking ladder"],["routine","rh-strum","Strumming pendulum"],["routine","rh-keherwa","Keherwa strum"]]; const rr=rot[seed%rot.length];
    items.push({key:"rh", t:"Warm-up: "+rr[2], why:"chosen for your "+Guitar.def.name.toLowerCase(), min:5, open:()=>go(rr[0],rr[1]), go:[rr[0],rr[1]]});
    { const tl=(window.PROFILE&&PROFILE().track||[]).map(id=>Lessons.byId(id)).filter(Boolean).find(l=>Lessons.LS.get(l.id).status!=="mastered"); if(tl) items.push({key:"track:"+tl.id, t:"Your guitar: "+tl.t, why:Guitar.def.name+" track", min:8, open:()=>go("lesson",tl.id), go:["lesson",tl.id]}); }
    items.push({key:"scale", t:`Key focus: ${KEYNAMES[kd]} major`, why:"next on the circle of fifths · position 2 · in 3s", min:8, open:()=>go("scales",`practise:${kd}:major:1:in3`), go:["scales",`practise:${kd}:major:1:in3`]});
    const due=Lessons.LS.due()[0]; const sug=Lessons.LS.suggested();
    const l= due||sug; items.push({key:"lesson:"+l.id, t:(due?"Review: ":"Lesson: ")+l.t, why:`Level ${l.lv}`, min:10, open:()=>go("lesson",l.id), go:["lesson",l.id]});
    items.push({key:"read", t:"Daily reading: sight-reading and rhythm", why:"one take each, new every day", min:4, open:()=>go("sight"), go:["sight"]});
    const last=S.get("lastPlay",null); if(last) items.push({key:"song", t:"Song: "+last.title, why:"weakest bars first", min:10, open:()=>go("playalong",last.id), go:["playalong",last.id]});
    const weak=Drills.weak()[0]; if(weak) items.push({key:"weak", t:"Weak spot: "+weak.t, why:`${weak.pct} % so far`, min:3, open:weak.open});
    (S.get("planAdds",[])||[]).filter(a=>a.day===day).forEach(a=>{ const ll=Lessons.byId(a.id); if(ll) items.push({key:"add:"+a.id, t:"Added: "+ll.t, why:"from a lesson or the teacher", min:5, open:()=>go("lesson",a.id), go:["lesson",a.id]}); if(a.kind==="exercise") items.push({key:"ex:"+a.t, t:a.t, why:a.why||"from the teacher", min:a.min||5, open:()=>go(a.route||"today", a.param), go:[a.route||"today", a.param]}); });
    return items;
  },
  done(){ return S.get("planDone",{})[Log.day()]||[]; },
  toggle(key, only){ const all=S.get("planDone",{}); const d=Log.day(); const l=all[d]||[]; const i=l.indexOf(key); if(i>=0 && !only) l.splice(i,1); else if(i<0) l.push(key); all[d]=l; S.set("planDone",all); }
};
window.Today=Today;

/* ======================= PLAY HUB ======================= */
App.screen("play", { tab:"play", root:true, rebuild:true, title:"Practice room", kicker:"Play",
  build(b){
    b.appendChild(card(h2row("Tuner","mic"), h("p",{class:"p", text:"Needle tuner for every string, with a reference tone."}), btn("Open the tuner",{pri:true, icon:"tuner", on:()=>go("tuner")})));
    b.appendChild(card(h2row("Tanpura", `Sa = ${INDIAN_SCALE[Tanpura.sa]} · ${KEYNAMES[Tanpura.sa]}`), h("div",{class:"row2"}, h("button",{type:"button", class:"bx"+(Tanpura.on?"":" pri"), "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop() : Tanpura.start(); }}), btn("Settings",{on:()=>go("drone")}))));
    b.appendChild(card(h2row("Taal", `${TAAL_DEFS[Taal.id].name} · ${Taal.bpm} bpm`), h("div",{class:"row2"}, h("button",{type:"button", class:"bx"+(Taal.on?"":" pri"), "data-taal":"", onclick:()=>{ Taal.on? Taal.stop() : Taal.start(); }}), btn("Choose taal",{on:()=>go("drone","taal")}))));
    Tanpura.ui(); Taal.ui();
    b.appendChild(h("div",{class:"tiles"},
      tile("play","Scales","Explore the neck, then practice with the mic",()=>go("scales")),
      tile("songs","Chords","Chords of each key, changes trainer",()=>go("chords")),
      tile("hand","Right hand","Picking, strumming, fingerstyle routines",()=>go("routine")),
      tile("strum","Strumming library","Film, folk and taal patterns with tabla",()=>go("strum")),
      tile("raga","Raga studio","Yaman, Bhupali, Kafi… improvise with the tanpura",()=>go("raga")),
      tile("sight","Daily reading","Sight-reading and rhythm, one take",()=>go("sight")),
      tile("camera","Technique studio","Animated demos, practice mirror",()=>go("technique")),
      tile("ear","Ear training","Call and response, intervals, sargam",()=>go("ear")),
      tile("check","Drills","Weak spots first, mic answers",()=>go("drills")),
      tile("circle","Circle of fifths","Keys, signatures and chords",()=>go("circle")),
      tile("loop","Backing tracks","Progressions to play over",()=>go("backing")),
      tile("people","Band score","Play your part with a band",()=>go("band"))));
  }
});

/* ======================= KEY PICKER (circle of fifths) ======================= */
function keyPicker(opts={}){
  sheet((sh, close)=>{
    let root=ex.root, scale=ex.scale, pos=ex.pos, mode="west";
    sh.appendChild(h2row("Key and scale")); const sw=h("div"); sh.appendChild(sw);
    sw.appendChild(seg([["west","Western key"],["indian","Safed / Kali"]], mode, v=>{ mode=v; drawKeys(); }));
    const keys=h("div"); sh.appendChild(keys);
    const info=h("p",{class:"p"}); sh.appendChild(info);
    sh.appendChild(h("span",{class:"lbl2", text:"Scale"}));
    sh.appendChild(chips(SCALES.map(s=>[s.id, s.name.split(" (")[0]+(s.name.includes("(")?" · "+s.name.split("(")[1].replace(")",""):"")]), scale, v=>{ scale=v; drawInfo(); }, ""));
    if(!opts.noPos){ sh.appendChild(h("span",{class:"lbl2", text:"Position"})); const pc=h("div"); sh.appendChild(pc);
      const drawPos=()=>{ pc.innerHTML=""; const ps=positions(scaleInfo(root,scale).parent); pc.appendChild(chips([["all","Whole neck"]].concat(ps.map((x,i)=>[i,`${i+1} · frets ${x.a}–${x.b}`])), pos, v=>{ pos=v; })); }; drawPos(); sh._drawPos=drawPos; }
    const go_=btn("Show it",{pri:true, full:true, icon:"check", on:()=>{ ex.root=root; ex.scale=scale; ex.pos=pos; ex.step=-1; ex.chord=null; ex.changed=null; store.set("root",root); store.set("scale",scale); store.set("pos",pos); try{ renderEx(); }catch(e){} close(); opts.onDone && opts.onDone(); }}); sh.appendChild(go_);
    sh.appendChild(btn("Open the full circle of fifths",{full:true, icon:"circle", on:()=>{ close(); go("circle"); }}));
    function drawInfo(){ const inf=scaleInfo(root,scale); info.innerHTML=`<b>${escH(KEYNAMES[root])} ${escH(inf.sc.name.split(" (")[0])}</b> · Sa = ${escH(INDIAN_SCALE[root])} · ${inf.sigCount? inf.sigCount+" "+(inf.flats?"flat":"sharp")+(inf.sigCount>1?"s":"") : "no sharps or flats"}${THAAT_OF[scale]?" · "+escH(THAAT_OF[scale]):""}`; go_.lastChild && (go_.innerHTML=icon("check",18,2.2)+`Show ${escH(KEYNAMES[root])} ${escH(inf.sc.name.split(" (")[0])}`); if(sh._drawPos) sh._drawPos(); }
    function drawKeys(){ keys.innerHTML="";
      if(mode==="west") keys.appendChild(circleSVG(root, r=>{ root=r; drawKeys(); drawInfo(); }));
      else { const g=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"}); KEYS.forEach(k=>{ const kali=INDIAN_SCALE[k].startsWith("Kali"); const b=h("button",{type:"button", class:"bx", style:`flex-direction:column;gap:0;line-height:1.2;min-height:50px;${k===root?"background:var(--accent);color:var(--accent-ink);border-color:var(--accent)":kali?"background:#22252C;color:#fff":""}`, html:`<b>${escH(KEYNAMES[k].split("/")[0])}</b><span style="font-size:11px">${escH(INDIAN_SCALE[k])}</span>`}); b.onclick=()=>{ root=k; drawKeys(); drawInfo(); }; g.appendChild(b); }); keys.appendChild(g); } }
    drawKeys(); drawInfo();
  },{label:"Key and scale"});
}
function circleSVG(sel, onPick){
  const order=[0,7,2,9,4,11,6,1,8,3,10,5], maj=["C","G","D","A","E","B","F♯","D♭","A♭","E♭","B♭","F"], mi=["Am","Em","Bm","F♯m","C♯m","G♯m","D♯m","B♭m","Fm","Cm","Gm","Dm"];
  const si=order.indexOf(sel);
  let s=`<svg viewBox="0 0 300 300" role="img" aria-label="Circle of fifths" style="display:block;width:100%;max-width:340px;margin:0 auto"><circle cx="150" cy="150" r="140" fill="var(--soft)"/><circle cx="150" cy="150" r="92" fill="var(--surface)"/><circle cx="150" cy="150" r="52" fill="var(--soft)"/>`;
  for(let i=0;i<12;i++){ const a=(i*30-90-15)*Math.PI/180; s+=`<line x1="${150+52*Math.cos(a)}" y1="${150+52*Math.sin(a)}" x2="${150+140*Math.cos(a)}" y2="${150+140*Math.sin(a)}" stroke="var(--line)"/>`; }
  for(let i=0;i<12;i++){ const a=(i*30-90)*Math.PI/180, X=150+116*Math.cos(a), Y=150+116*Math.sin(a), x=150+72*Math.cos(a), y=150+72*Math.sin(a); const isSel=i===si, nb=i===(si+1)%12||i===(si+11)%12;
    s+=`<g data-k="${order[i]}" style="cursor:pointer">${isSel?`<circle cx="${X}" cy="${Y}" r="21" fill="var(--accent)"/>`: nb?`<circle cx="${X}" cy="${Y}" r="21" fill="var(--accent-soft)" stroke="var(--accent)"/>`:`<circle cx="${X}" cy="${Y}" r="21" fill="transparent"/>`}<text x="${X}" y="${Y+5}" text-anchor="middle" font-size="15" font-weight="800" fill="${isSel?"var(--accent-ink)":"var(--ink)"}">${maj[i]}</text><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="${isSel?"var(--accent)":"var(--muted)"}">${mi[i]}</text></g>`; }
  s+=`<text x="150" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${maj[si]} major</text><text x="150" y="162" text-anchor="middle" font-size="10" fill="var(--muted)">IV and V outlined</text></svg>`;
  const d=h("div",{html:s}); d.querySelectorAll("g[data-k]").forEach(g=>g.addEventListener("click",()=>onPick(+g.dataset.k))); return d;
}
App.keyPicker=keyPicker; App.circleSVG=circleSVG;
function ctxText(){ const inf=scaleInfo(ex.root, ex.scale); const ps=positions(inf.parent); const pos= ex.pos==="all"? "whole neck" : `position ${ex.pos+1} · frets ${ps[ex.pos].a}–${ps[ex.pos].b}`; return [`${KEYNAMES[ex.root]} ${inf.sc.name.split(" (")[0]}`, `Sa = ${INDIAN_SCALE[ex.root]} · ${pos} · same choice in Explore and Practice`]; }
function ctxbar(onChange){ const b=h("button",{type:"button", class:"ctxbar"}); const draw=()=>{ const [m,s]=ctxText(); b.innerHTML=`<span class="m"><b>${escH(m)}</b><span class="s">${escH(s)}</span></span><span class="chg">Change</span>`; }; b.onclick=()=>keyPicker({onDone:()=>{ draw(); onChange && onChange(); }}); draw(); b._draw=draw; return b; }

/* ======================= SCALES ======================= */
function parsePreset(p){ if(!p) return {}; const [mode,root,scale,pos,extra]=String(p).split(":"); const o={mode}; if(root!==undefined && root!=="") o.root=+root; if(scale) o.scale=scale; if(pos!==undefined && pos!=="") o.pos= pos==="all"?"all":+pos; if(extra) o.extra=extra; return o; }
App.screen("scales", { tab:"play", parent:"play", title:"Scales", kicker:"Play", legacy:"explorer", legacyHidden:p=>parsePreset(p).mode==="practise" || (!p && S.get("scMode2","explore")==="practise"),
  build(b, p, el){
    const le=document.getElementById("view-explorer");
    const sw=h("div"); const cb=ctxbar(()=>{ SP.redraw(); }); const prac=h("div",{class:"stack", style:"gap:14px", id:"scalesPractice"});
    b.insertBefore(sw, le); b.insertBefore(cb, le); b.appendChild(prac);
    el._cb=cb; el._sw=sw; el._prac=prac;
  },
  show(b, p, el){
    const o=parsePreset(p); let changed=false;
    if(o.root!==undefined){ ex.root=o.root; store.set("root",o.root); changed=true; }
    if(o.scale){ ex.scale=o.scale; store.set("scale",o.scale); changed=true; }
    if(o.pos!==undefined){ ex.pos=o.pos; store.set("pos",o.pos); changed=true; }
    if(changed){ ex.step=-1; ex.chord=null; ex.changed=null; try{ renderEx(); }catch(e){} }
    if(o.extra==="arp"){ try{ showPanel("arp"); }catch(e){} }
    const mode= o.mode || S.get("scMode2","explore"); S.set("scMode2",mode);
    el._sw.innerHTML=""; el._sw.appendChild(seg([["explore","Explore"],["practise","Practice"]], mode, v=>{ S.set("scMode2",v); go("scales", v, {replace:true, keepScroll:true}); }));
    el._cb._draw();
    const le=document.getElementById("view-explorer"); le.hidden= mode==="practise"; el._prac.hidden= mode!=="practise";
    if(mode==="practise"){ if(o.extra && o.extra!=="arp") S.set("seqId", o.extra); SP.mount(el._prac); }
    if(!el._exExtras){ el._exExtras=btn("Practice this scale",{pri:true, full:true, icon:"chev", on:()=>go("scales","practise",{replace:true})}); le.parentNode.insertBefore(el._exExtras, le.nextSibling); }
    el._exExtras.hidden= mode==="practise";
  },
  onHide(){ SP.stop(); }
});
const SEQS=[["straight","Straight up and down"],["in3","In 3s · Sa Re Ga, Re Ga Ma"],["in4","In 4s · Sa Re Ga Ma"],["thirds","Thirds · Sa Ga, Re Ma"],["sixths","Sixths"],["two","Two octaves"],["alankar","Alankar · Sa Re Sa Re Ga…"]];
const SP = { h:null, el:null, best:S.get("scaleBest",{}), clean:0, runRes:[], micUn:null,
  seq(){
    const info=scaleInfo(ex.root, ex.scale); const ps=positions(info.parent); const win= ex.pos==="all"? ps[1]||ps[0] : ps[ex.pos];
    const id=S.get("seqId","straight"); const sys=SP.sys(); let asc;
    if(sys==="3nps") asc=SP.threeNps(info); else if(sys==="open") asc=SP.openPos(info); else { asc= id==="two"? twoOctSeq(info, win) : fingerSeq(info, win); if(!asc.length) asc=fingerSeq(info, ps[0]); }
    const n=asc.length; let out=[];
    const updown=a=>a.concat(a.slice(0,-1).reverse());
    if(id==="straight"||id==="two") out=updown(asc);
    else if(id==="in3"||id==="in4"){ const k=id==="in3"?3:4; const up=[]; for(let i=0;i+k<=n;i++) up.push(...asc.slice(i,i+k)); const dn=[]; const r=asc.slice().reverse(); for(let i=0;i+k<=n;i++) dn.push(...r.slice(i,i+k)); out=up.concat(dn); }
    else if(id==="thirds"||id==="sixths"){ const k=id==="thirds"?2:5; const up=[]; for(let i=0;i+k<n;i++) up.push(asc[i],asc[i+k]); const r=asc.slice().reverse(); const dn=[]; for(let i=0;i+k<n;i++) dn.push(r[i],r[i+k]); out=up.concat(dn); }
    else if(id==="alankar"){ const up=[]; for(let i=0;i+2<n;i++) up.push(asc[i],asc[i+1],asc[i],asc[i+1],asc[i+2]); out=up.concat(updown(asc).slice(asc.length-1)); }
    return {info, win, asc, notes:out};
  },
  key(){ return [ex.root, ex.scale, SP.sys()==="pos"? ex.pos : SP.sys(), S.get("seqId","straight")].join("|"); },
  sys(){ const s=S.get("scSys",null); return s || ((window.PROFILE&&PROFILE().scaleSys)||"pos"); },
  threeNps(info){ const pcs=info.notes.map(n=>n.pc); const f0=mod(ex.root-40,12)||12; const out=[]; let m=40+f0; const notes=[]; while(notes.length<18 && m<100){ if(pcs.includes(mod(m,12))) notes.push(m); m++; }
    for(let s=6;s>=1;s--){ const grp=notes.slice((6-s)*3,(6-s)*3+3); if(grp.length<3) break; const fr=grp.map(x=>x-OPEN[s]); if(fr.some(x=>x<0)) continue; const a=fr[0], span=Math.max(3,fr[2]-a); grp.forEach((x,i)=>{ const f=fr[i]; out.push({s,f,midi:x,finger:Math.max(1,Math.min(4,1+Math.round((f-a)*3/span))),idx:out.length}); }); }
    const last=out[out.length-1]; return out.filter(x=>x.midi<=last.midi); },
  openPos(info){ const pcs=info.notes.map(n=>n.pc); const out=[]; let start=null; for(let s=6;s>=1;s--) for(let f=0;f<=3;f++){ const m=OPEN[s]+f; if(start==null && mod(m,12)===ex.root) start=m; } if(start==null) start=40;
    const used=new Set(); for(let s=6;s>=1;s--) for(let f=0;f<=4;f++){ const m=OPEN[s]+f; if(m<start || !pcs.includes(mod(m,12))) continue; if(f===4 && pcs.includes(mod(m,12)) && s>1 && OPEN[s-1]<=m) continue; if(used.has(m)) continue; used.add(m); out.push({s,f,midi:m,finger:f,idx:out.length}); }
    out.sort((a,b)=>a.midi-b.midi); let endI=out.length-1; for(let i=out.length-1;i>=0;i--){ if(mod(out[i].midi,12)===ex.root){ endI=i; break; } } return out.slice(0,endI+1); },
  mount(el){
    SP.el=el; el.innerHTML="";
    const info=scaleInfo(ex.root, ex.scale); const ps=positions(info.parent);
    if(SP.sys()==="pos") el.appendChild(chips(ps.map((x,i)=>[i,`${i+1} · frets ${x.a}–${x.b}`]).concat([["all","Whole neck"]]), ex.pos, v=>{ ex.pos=v; store.set("pos",v); try{ renderEx(); }catch(e){} App.$("#s-scales")._cb._draw(); SP.mount(el); }, "scroll"));
    const bw=h("div",{class:"boardwrap"}); const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); svg.setAttribute("viewBox","0 0 1060 222"); svg.setAttribute("role","img"); svg.setAttribute("aria-label","Fretboard with the practice notes"); bw.appendChild(svg);
    const lab=chips([["sargam","Indian · Sa Re Ga"],["west","Western · C D E"]], App.Look.get().sargam?"sargam":"west", v=>{ App.Look.set({sargam:v==="sargam"}); SP.marks(); });
    el.appendChild(card(h2row("Note names"), lab, bw, h("p",{class:"tiny muted", text:"Small numbers are fingers (0 = open). The orange dot is the root (Sa). During playback the current note lights up."})));
    buildBoard(svg, (s,f)=>{ ctx(); play(OPEN[s]+f,0,0.5); }); SP.svg=svg;
    { const {asc}=SP.seq(); const fr=asc.map(x=>x.f); const lo=Math.max(0,Math.min(...fr)), hi=Math.min(FRETS,Math.max(...fr)); const x0= lo<=1? 0 : fx(lo-2)-10, x1=fx(Math.min(FRETS,hi+1))+14; svg.setAttribute("viewBox", `${x0.toFixed(0)} 0 ${(x1-x0).toFixed(0)} 222`); svg.style.minWidth="0"; svg.style.width="100%"; }
    SP.marks();
    { const rec=(window.PROFILE&&PROFILE().scaleSys)||"pos"; const SYS=[["pos","5 positions"],["3nps","3 notes per string"],["open","Open position"]]; el.appendChild(h("span",{class:"lbl2", text:"Fingering system"})); el.appendChild(chips(SYS.map(([k,l])=>[k,(k===rec?"★ ":"")+l]), SP.sys(), v=>{ S.set("scSys",v); SP.mount(el); }, "")); }
    el.appendChild(h("span",{class:"lbl2", text:"Sequence"}));
    el.appendChild(chips(SEQS, S.get("seqId","straight"), v=>{ S.set("seqId",v); SP.marks(); SP.stat(); }, ""));
    // player
    const tempo=S.get("scTempo",76);
    const pl=h("div",{class:"player"});
    const pb=h("button",{type:"button", class:"pb", "aria-label":"Play", html:icon("playf",18)});
    const lb=h("button",{type:"button", class:"pb g"+(S.get("scLoop",true)?" on":""), "aria-label":"Loop", html:icon("loop",18,2)});
    const mb=h("button",{type:"button", class:"pb g"+(S.get("scMic",false)?" on":""), "aria-label":"Check with the microphone", html:icon("mic",18,2)});
    const tm=h("div",{class:"tm"}); const tl=h("span",{text:"Tempo · speed trainer +5 after 3 clean"}); const tr=h("input",{type:"range", min:"40", max:"200", step:"1", value:String(tempo), "aria-label":"Tempo"}); tm.append(tl,tr);
    const bpm=h("b",{class:"bpm", text:String(tempo)});
    pl.append(pb, lb, mb, tm, bpm); el.appendChild(pl);
    const trn=h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Speed trainer"}), h("span",{text:"+5 bpm after 3 clean runs (or 3 loops without the mic)"})), h("input",{type:"checkbox", class:"sw", ...(S.get("scTrainer",true)?{checked:true}:{}), onchange:e=>S.set("scTrainer",e.target.checked)}));
    el.appendChild(trn);
    tr.oninput=()=>{ bpm.textContent=tr.value; S.set("scTempo",+tr.value); if(SP.h) SP.h.tempo=+tr.value; };
    lb.onclick=()=>{ const v=!S.get("scLoop",true); S.set("scLoop",v); lb.classList.toggle("on",v); };
    mb.onclick=async()=>{ const v=!S.get("scMic",false); if(v && !(await Mic.start())) return; S.set("scMic",v); mb.classList.toggle("on",v); };
    pb.onclick=()=>{ if(SP.h){ SP.stop(); return; } SP.play(pb, tr, bpm); };
    SP.statEl=h("div"); el.appendChild(SP.statEl); SP.stat();
    // routine card
    const order=[0,7,2,9,4,11,5,10,3,8,1,6]; const day=Log.day(); const kd=order[[...day].reduce((a,c)=>a+c.charCodeAt(0),0)%12];
    el.appendChild(card(h2row("Today's routine"), h("p",{class:"p", html:`Key of the day: <b>${escH(KEYNAMES[kd])} major</b>, next on the circle of fifths. Play it in position 2 over the tanpura, then a sequence, then improvise for 2 minutes over a backing track.`}),
      h("div",{class:"row2"}, btn(`Use ${KEYNAMES[kd]} major`,{sm:true, on:()=>go("scales",`practise:${kd}:major:1`,{replace:true})}), h("button",{type:"button", class:"bx sm", "data-tanpura":"", onclick:()=>{ Tanpura.set({sa:ex.root}); Tanpura.on? Tanpura.stop() : Tanpura.start(); }}), btn("Backing track",{sm:true, on:()=>go("backing")}))));
    Tanpura.ui();
  },
  marks(hlIdx){
    if(!SP.svg) return; const {asc, notes, info}=SP.seq(); const rootPc=ex.root;
    const spell=m=>{ const n=info.notes.find(q=>q.pc===mod(m,12)); return n? LETTERS[n.letter]+(n.acc>1?"𝄪":n.acc>0?"♯":n.acc<-1?"𝄫":n.acc<0?"♭":"") : Sound.NOTE[mod(m,12)]; };
    const marks=asc.map(x=>({s:x.s, f:x.f, cls:(x.midi%12)===rootPc?"root":"note", label: Look.get().sargam? SAR[mod(x.midi-rootPc,12)] : spell(x.midi), badge:x.finger}));
    if(hlIdx!=null && notes[hlIdx]){ const n=notes[hlIdx]; marks.push({s:n.s, f:n.f, cls:"hl", label:"●"}); }
    drawMarks(SP.svg, marks);
  },
  stat(){ if(!SP.statEl) return; const b=SP.best[SP.key()]; const r=SP.runRes;
    SP.statEl.innerHTML=""; SP.statEl.appendChild(card(h2row("Mic feedback", S.get("scMic",false)?"listening on":"turn on the mic button"),
      h("div",{class:"statrow", html:`<div class="stat"><b style="color:var(--bad)">${r.wrong!=null?r.wrong:"–"}</b><span>wrong or missed notes</span></div><div class="stat"><b style="color:var(--accent)">${r.even!=null?r.even+" %":"–"}</b><span>evenness</span></div><div class="stat"><b>${b||"–"}</b><span>best clean bpm</span></div>`}),
      h("p",{class:"p", text: r.tip || "Press play, then play along with the mic on. Clean runs raise the tempo when the speed trainer is on."}))); },
  play(pb, tr, bpmEl){
    const {notes}=SP.seq(); const ev=notes.map((n,i)=>({beat:i*0.5, midi:n.midi, vol:0.5, i}));
    const micOn=S.get("scMic",false); let heard=[]; let t0=null;
    if(micOn){ SP.micUn=Mic.listen(e=>{ if(e.type==="note") heard.push(e); }); }
    pb.innerHTML=icon("stop",18); SP.clean=0;
    const q=()=>60/SP.h.tempo;
    SP.h=Sound.sched(ev,{tempo:+tr.value, loop:S.get("scLoop",true), countIn:4, clickEvery:1, beatsPerBar:4,
      onCountIn:(s,qq)=>{ t0=s+4*qq; },
      onEvent:(e)=>SP.marks(e.i),
      onLoop:(n)=>{ let res=null; if(micOn) res=SP.score(notes, heard, t0, 60/SP.h.tempo); heard=[]; t0=SP.h.start+n*(notes.length*0.5)*(60/SP.h.tempo);
        const clean= res? res.clean : true; if(clean) SP.clean++; else SP.clean=0;
        if(res){ SP.runRes=res; if(res.clean){ const k=SP.key(); if((SP.best[k]||0)<SP.h.tempo){ SP.best[k]=SP.h.tempo; S.set("scaleBest",SP.best); Log.event("scaleBest",{k, bpm:SP.h.tempo}); } } SP.stat(); }
        if(S.get("scTrainer",true) && SP.clean>=3){ SP.clean=0; const nt=Math.min(200, SP.h.tempo+5); tr.value=nt; bpmEl.textContent=nt; S.set("scTempo",nt); toast(`Clean ×3: tempo ${nt}`); return nt; }
        return null; },
      onEnd:()=>{ if(micOn){ SP.runRes=SP.score(notes, heard, t0, 60/SP.h.tempo); SP.stat(); } SP.stop(); }
    });
  },
  score(notes, heard, t0, q){
    if(t0==null) return null; let wrong=0; const offs=[];
    notes.forEach((n,i)=>{ const exp=t0+i*0.5*q; const m=heard.find(e=>Math.abs(e.start-exp)<Math.max(0.18,q*0.4) && (e.midi===n.midi || e.midi%12===n.midi%12)); if(!m) wrong++; else offs.push(m.start-exp); });
    let even=null; if(offs.length>3){ const avg=offs.reduce((a,b)=>a+b,0)/offs.length; const sd=Math.sqrt(offs.reduce((a,b)=>a+(b-avg)*(b-avg),0)/offs.length); even=Math.max(0,Math.round(100-sd*1000/0.6)); }
    let tip=null; if(wrong>2) tip="Several notes were missed: slow down 10 bpm and say the sargam aloud."; else if(even!=null && even<80) tip="Notes are uneven: keep the picking hand moving down-up constantly.";
    return {wrong, even, clean: wrong<=1 && (even==null || even>=75), tip};
  },
  redraw(){ if(SP.el && !SP.el.hidden) SP.mount(SP.el); },
  stop(){ if(SP.h){ SP.h.stop(); SP.h=null; } if(SP.micUn){ SP.micUn(); SP.micUn=null; } const pb=SP.el&&SP.el.querySelector(".player .pb"); if(pb) pb.innerHTML=icon("playf",18); SP.marks(); }
};
window.ScalePractice=SP;

/* ======================= CHORDS ======================= */
const ROMAN=["I","ii","iii","IV","V","vi","vii°"];
App.screen("chords", { tab:"play", parent:"play", title:"Chords", kicker:"Play", legacy:"chords", legacyHidden:p=>String(p||S.get("chMode2","explore")).startsWith("practise"),
  build(b, p, el){
    const le=document.getElementById("view-chords");
    const sw=h("div"); const key=h("div",{class:"stack"}); const prac=h("div",{class:"stack", style:"gap:14px"});
    b.insertBefore(sw, le); b.insertBefore(key, le); b.appendChild(prac); el._sw=sw; el._key=key; el._prac=prac;
  },
  show(b, p, el){
    const parts=String(p||"").split(":"); let mode=parts[0]||S.get("chMode2","explore"); if(mode!=="practise") mode="explore"; S.set("chMode2",mode);
    if(parts[1]!==undefined && parts[1]!==""){ ch.root=+parts[1]; store.set("chRoot",ch.root); if(parts[2]){ ch.type=parts[2]; store.set("chType",ch.type); } try{ renderChordTab(); }catch(e){} }
    el._sw.innerHTML=""; el._sw.appendChild(seg([["explore","Explore"],["practise","Practice"]], mode, v=>{ S.set("chMode2",v); go("chords", v, {replace:true, keepScroll:true}); }));
    // chords of the current key
    el._key.innerHTML=""; const inf=scaleInfo(ex.root,"major"); const sc=inf.notes;
    const qual=["maj","min","min","maj","maj","min","dim"];
    const cb=h("button",{type:"button", class:"ctxbar", html:`<span class="m"><b>Chords in ${escH(KEYNAMES[ex.root])} major</b><span class="s">the seven chords of the key · tap one</span></span><span class="chg">Change</span>`, onclick:()=>keyPicker({noPos:true, onDone:()=>App.screens.chords.show(b,p,el)})});
    el._key.appendChild(cb);
    const row=h("div",{style:"display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px"});
    sc.forEach((n,i)=>{ const nm=LETTERS[n.letter]+(n.acc>0?"♯":n.acc<0?"♭":"")+(qual[i]==="min"?"m":qual[i]==="dim"?"°":""); const sel= ch.root===n.pc && ch.type===qual[i];
      const bt=h("button",{type:"button", class:"cx", "aria-pressed":String(sel), style:"padding:0;min-height:50px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15", html:`<b>${escH(nm)}</b><span style="font-size:10px;color:var(--muted)">${ROMAN[i]}</span>`});
      bt.onclick=()=>{ ch.root=n.pc; ch.type=qual[i]; store.set("chRoot",ch.root); store.set("chType",ch.type); try{ renderChordTab(); }catch(e){} if(mode!=="explore") go("chords","explore",{replace:true}); else App.screens.chords.show(b,"explore",el); };
      row.appendChild(bt); });
    el._key.appendChild(row);
    const le=document.getElementById("view-chords"); le.hidden= mode==="practise"; el._prac.hidden= mode!=="practise";
    if(mode==="practise") CP.mount(el._prac);
    if(!el._chExtras){ el._chExtras=btn("Practice changes with these chords",{pri:true, full:true, icon:"chev", on:()=>go("chords","practise",{replace:true})}); le.parentNode.insertBefore(el._chExtras, le.nextSibling); }
    el._chExtras.hidden= mode==="practise";
  },
  onHide(){ CP.stop(); }
});
const PAIRS=[["G","C"],["C","G"],["D","A"],["Em","Am"],["A","E"],["C","Am"],["G","D"],["Am","F"],["F","C"],["E","Am"]];
function parseChord(nm){ const m=/^([A-G])([♯#♭b]?)(m|°|7|maj7|m7)?$/.exec(nm); if(!m) return null; let pc=[0,2,4,5,7,9,11]["CDEFGAB".indexOf(m[1])]; if(m[2]==="♯"||m[2]==="#") pc++; if(m[2]==="♭"||m[2]==="b") pc--; pc=mod(pc,12); const q= m[3]==="m"?"min": m[3]==="°"?"dim": m[3]==="7"?"7": m[3]==="maj7"?"maj7": m[3]==="m7"?"m7":"maj"; return [pc,q]; }
const CP = { timer:null, un:null, el:null,
  mount(el){
    CP.el=el; el.innerHTML="";
    const inf=scaleInfo(ex.root,"major"); const keyCh=inf.notes.map((n,i)=>LETTERS[n.letter]+(n.acc>0?"♯":n.acc<0?"♭":"")+(["","m","m","","","m","°"][i])).filter(x=>!x.includes("°"));
    let pair=S.get("chPair",["G","C"]);
    const best=S.get("changesBest",{});
    const top=card(); el.appendChild(top);
    const head=h("div",{class:"row2", style:"justify-content:space-between"}); const timeEl=h("b",{style:"font-size:44px;letter-spacing:-0.02em", text:"1:00"}); const cntEl=h("b",{style:"font-size:44px;color:var(--accent)", text:"0"});
    head.append(h("div",{class:"stack", style:"gap:0"}, h("span",{class:"kick", text:pair.join(" ↔ ")+" · time left"}), timeEl), h("div",{class:"stack", style:"gap:0;align-items:flex-end"}, cntEl, h("span",{class:"tiny muted", text:"changes · best "+(best[pair.join("-")]||0)})));
    top.appendChild(head);
    const boxes=h("div",{class:"grid2"}); pair.forEach(nm=>{ const pc=parseChord(nm); const d=h("div",{class:"stack", style:"align-items:center;gap:4px"}, h("b",{text:nm})); try{ const v=voicings(pc[0],pc[1])[0]; d.appendChild(chordBox(v,{})); }catch(e){} boxes.appendChild(d); }); top.appendChild(boxes);
    top.appendChild(btn(`Watch the ${pair[0]} → ${pair[1]} change animated`,{full:true, icon:"camera", on:()=>go("technique",`chordchange:${pair[0]}-${pair[1]}`)}));
    top.appendChild(h("p",{class:"p", text:"Strum once on each change. Count with the mic (every strum after a change counts) or tap the big button."}));
    const tap=h("button",{type:"button", class:"bx full", style:"min-height:64px;font-size:18px", text:"Tap on each change"}); top.appendChild(tap);
    const row=h("div",{class:"row2"}); const start=btn("Start 60 seconds",{pri:true, icon:"playf"}); const micB=btn("Count with mic",{icon:"mic"}); row.append(start, micB); top.appendChild(row);
    let count=0, on=false, left=60, useMic=false, lastOn=0;
    tap.onclick=()=>{ if(!on) return; count++; cntEl.textContent=count; };
    micB.onclick=async()=>{ if(await Mic.start()){ useMic=true; micB.classList.add("pri"); } };
    start.onclick=()=>{ if(on){ fin(); return; } on=true; count=0; left=60; cntEl.textContent="0"; start.innerHTML=icon("stop",18)+"Stop"; ctx(); click(0,true);
      if(useMic){ if(CP.un) CP.un(); CP.un=Mic.listen(e=>{ if(e.type==="onset" && on && e.t-lastOn>0.45){ lastOn=e.t; count++; cntEl.textContent=count; } }); }
      CP.timer=setInterval(()=>{ left--; timeEl.textContent=`0:${String(Math.max(0,left)).padStart(2,"0")}`; if(left<=0) fin(); },1000); };
    function fin(){ on=false; clearInterval(CP.timer); if(CP.un){ CP.un(); CP.un=null; } start.innerHTML=icon("playf",18)+"Start 60 seconds"; ctx(); click(0,true); const k=pair.join("-"); if(count>(best[k]||0)){ best[k]=count; S.set("changesBest",best); toast("New best: "+count+" changes"); } Log.event("changes",{pair:k, n:count}); try{ const c=store.get("changes",{}); c[k]=Math.max(c[k]||0,count); store.set("changes",c); }catch(e){} }
    { let a=pair[0], z=pair[1]; const setP=()=>{ if(a===z) return; S.set("chPair",[a,z]); CP.stop(); CP.mount(el); };
      const list=[...new Set(keyCh.concat(Tech.CC_LIST))];
      el.appendChild(card(h2row("Choose the change","any two chords"),
        h("span",{class:"lbl2", text:"From"}), chips(list.map(x=>[x,x]), a, v=>{ a=v; setP(); }, "scroll"),
        h("span",{class:"lbl2", text:"To"}), chips(list.map(x=>[x,x]), z, v=>{ z=v; setP(); }, "scroll"),
        h("span",{class:"lbl2", text:"Popular pairs"}), chips(PAIRS.map(p=>[p.join("-"),p.join(" ↔ ")]), pair.join("-"), v=>{ S.set("chPair", v.split("-")); CP.stop(); CP.mount(el); }, "scroll"))); }
    // clean ring check
    const ring=card(h2row("Clean ring check","mic"), h("p",{class:"p", text:"Strum the chord once and let it ring. Missing notes point to a muted string."}));
    const ringOut=h("div",{class:"chipset"}); ring.appendChild(ringOut);
    const rc=chips(pair.map(n=>[n,n]), pair[0], v=>{ ringFor=v; }); ring.appendChild(rc); let ringFor=pair[0];
    ring.appendChild(btn("Listen for one strum",{icon:"mic", on:async()=>{ if(!(await Mic.start())) return; if(CP.un) CP.un(); ringOut.innerHTML='<span class="pill">Listening…</span>'; CP.un=Mic.listen(e=>{ if(e.type!=="onset") return; setTimeout(()=>{ const pc=parseChord(ringFor); const pcs=Lessons.chordPcs(pc[0],pc[1]); const r=Lessons.Chroma.match(Lessons.Chroma.read()||new Array(12).fill(0), pcs); ringOut.innerHTML=pcs.map(x=>`<span class="pill" style="${r.found.includes(x)?"":"background:var(--chip);color:var(--muted)"}">${Sound.NOTE[x]} ${r.found.includes(x)?"✓":"missing"}</span>`).join("")+(r.extra.length?`<span class="pill" style="background:var(--m2);color:#111">extra ${r.extra.map(x=>Sound.NOTE[x]).join(" ")}</span>`:""); if(CP.un){ CP.un(); CP.un=null; } },260); }); }}));
    el.appendChild(ring);
    el.appendChild(card(h2row("Use it in music"), chips([["prog","Progression builder"],["film","Film-song progressions"],["strum","Strumming routine"]], null, v=>{ if(v==="prog") go("backing"); if(v==="film") go("backing","songs"); if(v==="strum") go("routine","rh-strum"); })));
  },
  stop(){ clearInterval(CP.timer); if(CP.un){ CP.un(); CP.un=null; } }
};

/* ======================= RIGHT-HAND ROUTINES ======================= */
const ROUTINES = {
 "rh-alt":{t:"Subdivision ladder", g:"g-rh-alt", demo:"altpick", tempo:60, how:"On the open D string: 4 beats of quarters, then eighths, triplets and 16ths, without stopping. Down on the beat, up in between.", ev:()=>{ const e=[]; let b=0; [1,2,3,4].forEach(n=>{ for(let k=0;k<4*n;k++){ e.push({beat:b, midi:50, vol:k%n===0?0.55:0.35}); b+=1/n; } }); return e; }, len:16, tab:"D|-0-0-0-0-|-00-00-00-00-|-000-000-000-000-|-0000-0000-0000-0000-|"},
 "rh-cross":{t:"String crossing", g:"g-rh-cross", demo:"altpick", tempo:66, how:"Alternate D and G strings in eighths (outside picking), then G and D (inside picking). Keep the pick close to the strings.", ev:()=>{ const e=[]; for(let k=0;k<16;k++) e.push({beat:k*0.5, midi:k%2?55:50, vol:0.45}); for(let k=0;k<16;k++) e.push({beat:8+k*0.5, midi:k%2?50:55, vol:0.45}); return e; }, len:16, tab:"G|---0---0---0---0-|-0---0---0---0---|\nD|-0---0---0---0---|---0---0---0---0-|"},
 "rh-strum":{t:"Strumming pendulum: ↓ ↓↑ ↑↓↑", g:"g-rh-strum", demo:"strum", tempo:76, how:"Keep the arm swinging down-up on every eighth. Hit: 1, 2, &, (3 ghost), &, 4, &.", ev:()=>strumEv([1,0,1,1,0,1,1,1],[7,"maj"],4), len:16, tab:"1 & 2 & 3 & 4 &\n↓   ↓ ↑   ↑ ↓ ↑"},
 "rh-accent":{t:"Accents and palm muting", g:"g-rh-strum", demo:"palm", tempo:84, how:"Palm-muted eighths on the low E, accenting beats 2 and 4. Then move the accent to every 3rd note.", ev:()=>{ const e=[]; for(let k=0;k<32;k++) e.push({beat:k*0.5, midi:40, vol:(k%4===2)?0.75:0.3}); return e; }, len:16, tab:"E|-x-x->x-x-x-x->x-x-|  (> = accent)"},
 "rh-keherwa":{t:"Keherwa strum with tabla", g:"g-rh-indian", demo:"strum", tempo:80, taal:"keherwa", how:"8-beat Keherwa: ↓ · ↓ ↑ · ↑ ↓ ↑. Accent 1 and 5 with the tabla's dha.", ev:()=>strumEv([1,0,1,1,0,1,1,1],[9,"min"],8,true), len:8, tab:"dha ge na ti | na ka dhi na\n↓    ↓  ↑     ↑  ↓  ↑"},
 "rh-dadra":{t:"Dadra strum (6 beats)", g:"g-rh-indian", demo:"strum", tempo:90, taal:"dadra", how:"↓ ↓ ↑ ↓ ↓ ↑ with the accent on 1, lighter on 4.", ev:()=>strumEv([1,1,1,1,1,1],[2,"maj"],6,true,[0,0.5,0.75,1.5,2,2.25].map(x=>x*2/1.5)), len:6, tab:"dha dhi na | dha ti na"},
 "rh-pima":{t:"Fingerstyle p-i-m-a", g:"g-rh-finger", demo:"pima", tempo:60, how:"C chord: p on string 5, then i, m, a on strings 3, 2, 1, then back m, i.", ev:()=>{ const seq=[48,55,60,64,60,55]; const e=[]; for(let r=0;r<4;r++) seq.forEach((m,k)=>e.push({beat:r*3+k*0.5, midi:m, vol:k===0?0.55:0.42})); return e; }, len:12, tab:"e|-------0-------|\nB|-----1---1-----|\nG|---0-------0---|\nA|-3-------------|\n   p i m a m i"},
 "rh-travis":{t:"Travis picking", g:"g-rh-finger", demo:"travis", tempo:80, how:"Thumb alternates strings 5 and 4 on every beat; fingers add notes on the '&'.", ev:()=>{ const s=[[48,60],[52,64],[48,60],[52,55]]; const e=[]; for(let r=0;r<4;r++) s.forEach(([b,t],k)=>{ e.push({beat:r*4+k, midi:b, vol:0.5}); e.push({beat:r*4+k+0.5, midi:t, vol:0.4}); }); return e; }, len:16, tab:"thumb: 5 4 5 4 · fingers on the &"},
 "rh-dyn":{t:"Soft to loud", g:"g-rh-daily", demo:"altpick", tempo:70, how:"Play the same G major scale pp, mp, f, then back. Keep the tone clean at every volume.", ev:()=>{ const ns=[55,57,59,60,62,64,66,67]; const e=[]; const vols=[0.15,0.3,0.55,0.8]; vols.forEach((v,r)=>ns.forEach((m,k)=>e.push({beat:r*4+k*0.5, midi:m, vol:v}))); return e; }, len:16, tab:"pp → mp → f → ff"}
};
function strumEv(pattern, [r,q], beats, taal, times){ const v=voicings(r,q)[0]; const ms=v.frets.map((f,i)=>f==null?null:OPEN[6-i]+f).filter(x=>x!=null); const e=[]; const per=pattern.length; const reps=Math.max(1,Math.round(16/beats));
  for(let rep=0;rep<reps;rep++) pattern.forEach((hit,k)=>{ if(!hit) return; const down= times? true : k%2===0; const b= rep*beats + (times? times[k] : k*beats/per); e.push({beat:b, midis: down? ms : ms.slice().reverse(), strum:true, vol: k===0?0.4:0.3}); }); return e; }
window.ROUTINES=ROUTINES;
App.screen("routine", { tab:"play", parent:"play", rebuild:true, title:p=>ROUTINES[p]? ROUTINES[p].t : "Right-hand routines", kicker:p=>ROUTINES[p]?"Play · Right hand":"Play",
  build(b, id){
    if(!ROUTINES[id]){ b.appendChild(h("p",{class:"p", text:"Ten minutes a day: pick one or go through them in order. Each has a demo, a pattern, the player with speed trainer, and a mic timing check."})); const c=card(); const recR=(window.PROFILE&&PROFILE().routines)||[]; recR.filter(k=>ROUTINES[k]).concat(Object.keys(ROUTINES).filter(k=>!recR.includes(k))).forEach(k=>{ c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("routine",k), html:`<span class="t"><b>${recR.includes(k)?"★ ":""}${escH(ROUTINES[k].t)}</b><span>${escH(ROUTINES[k].how)}</span></span>${icon("chev",16,2)}`})); }); b.appendChild(c); b.appendChild(btn("Read: right-hand technique and routines",{icon:"book", on:()=>go("guide","g-rhroutine")})); return; }
    const R=ROUTINES[id];
    const dm=card(); b.appendChild(dm); Tech.mount(dm, R.demo, {compact:true});
    b.appendChild(card(h2row("The pattern"), h("p",{class:"p", text:R.how}), h("pre",{style:"margin:0;font:600 13px ui-monospace,Menlo,monospace;white-space:pre-wrap;background:var(--soft);padding:10px;border-radius:10px", text:R.tab})));
    let tempo=S.get("rt-"+id, R.tempo), hnd=null, clean=0, un=null, ons=[];
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", html:icon("playf",18), "aria-label":"Play"}); const mb=h("button",{type:"button", class:"pb g", html:icon("mic",18,2), "aria-label":"Mic timing"});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"200", value:String(tempo), "aria-label":"Tempo"}); tm.append(h("span",{text:"Tempo · loops until you stop · +5 after 3 even loops"}), tr); const bp=h("b",{class:"bpm", text:String(tempo)}); pl.append(pb, mb, tm, bp); b.appendChild(pl);
    const graph=h("div",{class:"timing"}); const fb=h("p",{class:"p", text:"Turn on the mic to see how even your notes are."}); b.appendChild(card(h2row("Your timing","mic"), graph, fb));
    tr.oninput=()=>{ tempo=+tr.value; bp.textContent=tempo; S.set("rt-"+id,tempo); if(hnd) hnd.tempo=tempo; };
    mb.onclick=async()=>{ if(!Mic.on){ if(await Mic.start()) mb.classList.add("on"); } else { Mic.stop(); mb.classList.remove("on"); } };
    pb.onclick=()=>{ if(hnd){ stop(); return; } pb.innerHTML=icon("stop",18); const ev=R.ev(); let t0=null; ons=[];
      if(R.taal){ Taal.set({id:R.taal, bpm:tempo}); }
      if(Mic.on){ un=Mic.listen(e=>{ if(e.type==="onset") ons.push(e.t); }); }
      hnd=Sound.sched(ev,{tempo, loop:true, countIn:4, click:!R.taal, length:R.len, onCountIn:(s)=>{ t0=s; if(R.taal){ Taal.next=s+4*60/tempo; Taal.i=0; Taal.start(); } },
        onLoop:(n)=>{ const q=60/hnd.tempo; const start=hnd.start+(n-1)*R.len*q; const res=ev.map(e=>{ const exp=start+e.beat*q; let best=null; ons.forEach(x=>{ if(best==null||Math.abs(x-exp)<Math.abs(best-exp)) best=x; }); return best==null||Math.abs(best-exp)>0.2? null : best-exp; }); ons=ons.filter(x=>x>start+R.len*q-0.3);
          if(Mic.on){ Lessons.drawTiming(graph, res.slice(0,32)); const ok=res.filter(d=>d!=null&&Math.abs(d)<0.05).length; const pct=Math.round(ok/res.length*100); fb.textContent=`${pct} % of notes within 50 ms.`+(pct<70?" Slow down and keep the hand moving.":""); if(pct>=80) clean++; else clean=0; Log.event("routine",{id, pct, bpm:hnd.tempo}); }
          else clean++;
          if(clean>=3){ clean=0; tempo=Math.min(200,hnd.tempo+5); tr.value=tempo; bp.textContent=tempo; S.set("rt-"+id,tempo); if(R.taal) Taal.set({bpm:tempo}); toast("Tempo "+tempo); return tempo; } return null; } }); };
    function stop(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } if(R.taal) Taal.stop(); pb.innerHTML=icon("playf",18); }
    App.screens.routine._stop=stop;
    b.appendChild(btn("Read about it in the Guide",{icon:"book", on:()=>go("guide",R.g)}));
    const keys=Object.keys(ROUTINES); const nx=keys[(keys.indexOf(id)+1)%keys.length]; b.appendChild(btn("Next routine: "+ROUTINES[nx].t,{icon:"chev", on:()=>go("routine",nx,{replace:true})}));
  },
  onHide(){ const s=App.screens.routine; if(s._stop) s._stop(); Tech.stopAll(); }
});

/* ======================= DRILLS (legacy drills + weak spots) ======================= */
const Drills = {
  weak(){ const out=[]; try{ const st=store.get("stats",null); }catch(e){}
    const checks=Log.events("check"); const by={}; checks.forEach(c=>{ (by[c.id]=by[c.id]||[]).push(c.score); });
    Object.keys(by).forEach(id=>{ const arr=by[id].slice(-3); const avg=arr.reduce((a,b)=>a+b,0)/arr.length; const l=Lessons.byId(id); if(l && avg<0.8) out.push({t:l.t, pct:Math.round(avg*100), open:()=>go("lesson",id)}); });
    const heat=store.get("heat",null); if(heat && typeof heat==="object"){ Object.keys(heat).forEach(k=>{ const v=heat[k]; if(v && v.n>=3 && v.c/v.n<0.7){ const [s,f]=k.split("-"); out.push({t:`Note on string ${s}, fret ${f}`, pct:Math.round(v.c/v.n*100), open:()=>go("drills","find")}); } }); }
    return out.sort((a,b)=>a.pct-b.pct).slice(0,6); }
};
window.Drills=Drills;
App.screen("drills", { tab:"play", parent:"play", title:"Drills", kicker:"Play", legacy:"drills",
  build(b, p, el){
    const le=document.getElementById("view-drills"); const top=h("div",{class:"stack"}); b.insertBefore(top, le); el._top=top;
  },
  show(b, p, el){
    if(p && p!=="none"){ try{ dr.mode=p; dr.quiz=null; renderDrillCtl(); newQ(); }catch(e){} }
    el._top.innerHTML=""; const w=Drills.weak();
    const c=card(h2row("Weak spots first","built from your mistakes"));
    if(w.length) w.slice(0,4).forEach(x=>{ c.appendChild(h("div",{class:"stack", style:"gap:4px"}, h("div",{class:"h2row"}, h("b",{style:"font-size:13.5px", text:x.t}), h("span",{class:"aside", text:x.pct+" %"})), bar(x.pct, x.pct<60?"var(--m3)":"var(--m2)"))); c.lastChild.style.cursor="pointer"; c.lastChild.onclick=x.open; });
    else c.appendChild(h("p",{class:"p", text:"No weak spots yet. Do a few drills and lesson checks; anything below 80 % shows up here and in your Today plan."}));
    c.appendChild(btn("Mic drill: play the note on the staff",{icon:"mic", on:()=>{ const l={id:"drill-mic", chk:{type:"micnotes", pool:[52,53,55,57,59,60,62,64,65,67,69,71], n:10}}; sheet(sh=>{ sh.appendChild(App.h2row("Play the note")); const cc=h("div",{class:"stack"}); sh.appendChild(cc); Lessons.Check.run(cc, l, s=>Log.event("check",{id:"drill-mic", score:s})); }, {label:"Mic drill"}); }}));
    el._top.appendChild(c);
  }
});

/* ======================= LEGACY-HOSTED: circle, metronome, backing, guide ======================= */
App.screen("circle", { tab:"play", parent:"play", title:"Circle of fifths", kicker:"Play", legacy:"circle" });
App.screen("metronome", { tab:"tools", parent:"tools", title:"Metronome", kicker:"Tools", legacy:"metro",
  build(b){ b.prepend(h("p",{class:"p", text:"Keeps going until you press Stop, even when you switch screens. Taal modes, accents, speed trainer and silent bars are below."})); } });
App.screen("backing", { tab:"tools", parent:"tools", title:"Backing and progressions", kicker:"Tools", legacy:"practice",
  show(b,p){ if(p){ const t=document.querySelector(`#view-practice .prtab[data-p="${CSS.escape(p)}"]`); if(t) t.click(); } } });
App.screen("guide", { tab:"learn", parent:"learn", title:"The Guitar Guide", kicker:"Learn · Guide", legacy:"guide",
  show(b,p){ if(p){ setTimeout(()=>{ try{ buildGuide(); goGuide(p); }catch(e){} }, 60); } } });

/* ======================= TOOLS HUB ======================= */
App.screen("tools", { tab:"tools", root:true, rebuild:true, title:"Toolbox", kicker:"Tools",
  build(b){
    b.appendChild(h("div",{class:"tiles"},
      tile("pen","Notation builder","Full screen, sargam typing, magnifier",()=>go("notation"),true),
      tile("spark","Ask the teacher","Questions about any screen or bar",()=>go("teacher"),true),
      tile("metro","Metronome","Loops until you stop it",()=>go("metronome")),
      tile("tuner","Tuner","Needle, cents, every string",()=>go("tuner")),
      tile("drone","Tanpura and taal","Drone on your Sa, Keherwa, Teentaal",()=>go("drone")),
      tile("bolt","My rig","Amps, pedals and speakers: build your sound",()=>go("rig"),true),
      tile("rec","Recorder","Takes with dates, compare over weeks",()=>go("recorder")),
      tile("transpose","Transpose for a singer","Safed/Kali → new chords and capo",()=>go("transpose")),
      tile("loop","Backing tracks","Progression builder, film songs",()=>go("backing")),
      tile("check","Drills","Notes, staff, rhythm, chords, ear",()=>go("drills")),
      tile("chart","Progress","Minutes, accuracy, speeds, songs",()=>go("progress")),
      tile("book","Guide","Full textbook, search, audiobook",()=>go("guide")),
      tile("circle","Circle of fifths","Keys, chords, modulation",()=>go("circle")),
      tile("drop","Appearance","Calm or Warm, background, dark",()=>go("appearance")),
      tile("gear","Settings","Claude connection, backup, mic",()=>go("settings"))));
  }
});

/* ======================= TUNER ======================= */
App.screen("tuner", { tab:"tools", parent:"tools", rebuild:true, title:"Tuner", kicker:"Tools",
  build(b){
    const g=h("div",{class:"card", style:"align-items:center"}); b.appendChild(g);
    const note=h("b",{style:"font-size:64px;line-height:1", text:"–"}); const cents=h("span",{class:"small muted", text:"Play an open string"});
    const svg=h("div",{style:"width:100%;max-width:360px"}); g.append(svg, note, cents);
    const strings= Inst.isBass()? Inst.open().map((m,i)=>[i+1,m,Sound.NOTE[m%12]]).reverse() : [[6,40,"E"],[5,45,"A"],[4,50,"D"],[3,55,"G"],[2,59,"B"],[1,64,"e"]]; let target=null;
    const sc=chips([["auto","Auto"]].concat(strings.map(([s,m,n])=>[s,n])), "auto", v=>{ target= v==="auto"? null : strings.find(x=>x[0]===+v); }, ""); b.appendChild(card(h2row("String"), sc, h("div",{class:"row2"}, ...strings.map(([s,m,n])=>btn(n+" tone",{sm:true, on:()=>{ ctx(); Sound.toneAt(m, ctx().currentTime, 0.25, 2, "triangle"); }})))));
    const draw=(c)=>{ let s=`<svg viewBox="0 0 300 130" role="img" aria-label="Tuning needle" style="display:block;width:100%">`; for(let k=-50;k<=50;k+=5){ const a=(180+(k+50)*1.8)*Math.PI/180; const r1=k%25?96:86, r2=106; s+=`<line x1="${150+r1*Math.cos(a)}" y1="${120+r1*Math.sin(a)}" x2="${150+r2*Math.cos(a)}" y2="${120+r2*Math.sin(a)}" stroke="${Math.abs(k)<=5?"var(--accent)":"var(--other)"}" stroke-width="${k%25?1.4:2.6}"/>`; }
      if(c!=null){ const a=(180+(Math.max(-50,Math.min(50,c))+50)*1.8)*Math.PI/180; s+=`<line x1="150" y1="120" x2="${150+90*Math.cos(a)}" y2="${120+90*Math.sin(a)}" stroke="${Math.abs(c)<=5?"var(--accent)":"var(--ink)"}" stroke-width="3.5" stroke-linecap="round"/>`; } s+=`<circle cx="150" cy="120" r="7" fill="var(--ink)"/></svg>`; svg.innerHTML=s; };
    draw(null);
    const mb=btn("Start listening",{pri:true, full:true, icon:"mic", on:async()=>{ if(App.screens.tuner._un){ App.screens.tuner._un(); App.screens.tuner._un=null; mb.innerHTML=icon("mic",18,2.2)+"Start listening"; return; } if(!(await Mic.start())) return; mb.innerHTML=icon("stop",18)+"Stop";
      let sm=null; App.screens.tuner._un=Mic.listen(e=>{ if(e.type!=="pitch" || e.clarity<0.8) return; const tgt= target? target[1] : (strings.reduce((a,x)=>Math.abs(x[1]-e.exact)<Math.abs(a[1]-e.exact)?x:a)[1]); const useT= Math.abs(e.exact-tgt)<2.5; const ref= useT? tgt : e.midi; const c=(e.exact-ref)*100; sm= sm==null? c : sm*0.6+c*0.4;
        note.textContent=Sound.NOTE[ref%12]+(Math.floor(ref/12)-1); cents.textContent=`${sm>0?"+":""}${Math.round(sm)} cents · ${Math.abs(sm)<=5?"in tune":sm<0?"tune up (tighten)":"tune down (loosen)"}`; draw(sm); }); }});
    g.appendChild(mb);
    b.appendChild(card(h2row("Tanpura", INDIAN_SCALE[Tanpura.sa]), h("p",{class:"p", text:"Tune each string, then play a few notes against the drone to check your ear."}), h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop():Tanpura.start(); }}))); Tanpura.ui();
  },
  onHide(){ const s=App.screens.tuner; if(s._un){ s._un(); s._un=null; } }
});

/* ======================= DRONE: TANPURA + TAAL ======================= */
App.screen("drone", { tab:"tools", parent:"tools", rebuild:true, title:"Tanpura and taal", kicker:"Tools",
  build(b, p){
    const t=card(h2row("Tanpura","drone"));
    const g=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"});
    const drawG=()=>{ g.innerHTML=""; KEYS.forEach(k=>{ const kali=INDIAN_SCALE[k].startsWith("Kali"); const on=k===Tanpura.sa; g.appendChild(h("button",{type:"button", class:"bx", style:`flex-direction:column;gap:0;line-height:1.2;min-height:50px;${on?"background:var(--accent);color:var(--accent-ink);border-color:var(--accent)":kali?"background:#22252C;color:#fff":""}`, html:`<b>${escH(KEYNAMES[k].split("/")[0])}</b><span style="font-size:11px">${escH(INDIAN_SCALE[k])}</span>`, onclick:()=>{ Tanpura.set({sa:k}); drawG(); if(Tanpura.on){ Tanpura.stop(); Tanpura.start(); } }})); }); };
    drawG(); t.appendChild(h("span",{class:"lbl2", text:"Sa (your scale)"})); t.appendChild(g);
    t.appendChild(h("span",{class:"lbl2", text:"First string"})); t.appendChild(chips([["Pa","Pa (most ragas)"],["Ma","Ma (no Pa: Malkauns…)"],["Ni","Ni"]], Tanpura.first, v=>{ Tanpura.set({first:v}); }));
    const vol=h("input",{type:"range", min:"0.1", max:"1", step:"0.05", value:String(Tanpura.vol), style:"accent-color:var(--accent)", oninput:e=>Tanpura.set({vol:+e.target.value})}); t.appendChild(h("label",{class:"fld"}, h("label",{text:"Volume"}), vol));
    t.appendChild(h("button",{type:"button", class:"bx full", "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop():Tanpura.start(); }})); b.appendChild(t);
    const tl=card(h2row("Taal","tabla theka")); tl.id="taalCard";
    tl.appendChild(chips(Object.keys(TAAL_DEFS).map(k=>[k, `${TAAL_DEFS[k].name} · ${TAAL_DEFS[k].beats}`]), Taal.id, v=>{ const was=Taal.on; Taal.stop(); Taal.set({id:v}); drawBeats(); if(was) Taal.start(); }));
    const beats=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"}); tl.appendChild(beats);
    function drawBeats(){ const T=TAAL_DEFS[Taal.id]; beats.style.gridTemplateColumns=`repeat(${Math.min(8,T.beats)},minmax(0,1fr))`; beats.innerHTML=T.bols.map((bo,i)=>{ const mk= i===0?"×": T.khali.includes(i)?"0": T.tali.includes(i)? String(T.tali.indexOf(i)+1):""; return `<div data-i="${i}" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;border-radius:10px;background:var(--soft)"><span style="font-size:11px;font-weight:800;color:var(--accent)">${mk}&nbsp;</span><b style="font-size:13px">${bo}</b><span style="font-size:10px;color:var(--muted)">${i+1}</span></div>`; }).join(""); }
    drawBeats(); const sub=k=>{ beats.querySelectorAll("[data-i]").forEach(d=>{ d.style.background= +d.dataset.i===k? "var(--accent-soft)":"var(--soft)"; d.style.outline= +d.dataset.i===k? "2px solid var(--accent)":"none"; }); }; Taal.subs.add(sub); App.screens.drone._sub=sub;
    const bp=h("b",{class:"bpm", text:String(Taal.bpm)}); const tr=h("input",{type:"range", min:"40", max:"240", value:String(Taal.bpm), style:"flex:1;accent-color:var(--accent)", oninput:e=>{ Taal.set({bpm:+e.target.value}); bp.textContent=e.target.value; }});
    tl.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"}, h("span",{class:"small", text:"Tempo"}), tr, bp));
    tl.appendChild(h("p",{class:"tiny muted", text:"× sam (beat 1) · numbers = tali (clap) · 0 = khali (wave)"}));
    tl.appendChild(h("button",{type:"button", class:"bx full", "data-taal":"", onclick:()=>{ Taal.on? Taal.stop():Taal.start(); }})); b.appendChild(tl);
    Tanpura.ui(); Taal.ui();
    if(p==="taal") setTimeout(()=>tl.scrollIntoView({behavior:"smooth"}),100);
  },
  onHide(){ const s=App.screens.drone; if(s._sub) Taal.subs.delete(s._sub); }
});

/* ======================= RECORDER ======================= */
App.screen("recorder", { tab:"tools", parent:"tools", rebuild:true, title:"Recorder", kicker:"Tools",
  build(b){
    const rb=btn("Record a take",{pri:true, full:true, icon:"rec"}); const ti=h("input",{class:"inp", placeholder:"Name the take (optional)", "aria-label":"Take name"});
    b.appendChild(card(h2row("New take","kept on this phone"), ti, rb, h("p",{class:"tiny muted", text:"Takes stay on this device. Compare them over the weeks to hear your progress."})));
    const list=h("div",{class:"card"}); b.appendChild(list);
    rb.onclick=async()=>{ if(Rec.on){ const t=await Rec.stop(); rb.innerHTML=icon("rec",18)+"Record a take"; draw(); if(t) toast("Saved: "+t.title); return; } if(await Rec.start(ti.value||("Take "+new Date().toLocaleString()))) rb.innerHTML=icon("stop",18)+"Stop and save"; };
    async function draw(){ list.innerHTML=""; list.appendChild(h2row("Your takes")); let takes=[]; try{ takes=await TakeDB.all(); }catch(e){} takes.sort((a,b)=>b.date-a.date);
      if(!takes.length) list.appendChild(h("p",{class:"p", text:"No takes yet."}));
      takes.forEach(t=>{ const url=URL.createObjectURL(t.blob); const a=h("audio",{controls:true, src:url, style:"width:100%"}); list.appendChild(h("div",{class:"stack", style:"gap:4px;padding:8px 0;border-top:1px solid var(--line)"}, h("div",{class:"h2row"}, h("b",{style:"font-size:14px", text:t.title}), h("span",{class:"aside", text:new Date(t.date).toLocaleDateString()+" · "+Math.round(t.ms/1000)+" s"})), a, h("div",{class:"row2"}, btn("Delete",{sm:true, icon:"trash", on:async()=>{ await TakeDB.del(t.id); draw(); }})))); }); }
    draw();
  },
  onHide(){ if(Rec.on) Rec.stop(); }
});

/* ======================= PROGRESS ======================= */
App.screen("progress", { tab:"tools", parent:"tools", title:"Progress", kicker:"Tools", legacy:"today", rebuild:true,
  build(b, p, el){
    const le=document.getElementById("view-today"); const top=h("div",{class:"stack", style:"gap:14px"}); b.insertBefore(top, le);
    const m=Log.minutes(); const days=[]; for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; days.push([d.toLocaleDateString(undefined,{weekday:"narrow"}), Math.round(m[k]||0), i===0]); }
    const mx=Math.max(30,...days.map(d=>d[1])); const goal=S.get("weekGoal",S.get("dailyGoal",20)*7);
    top.appendChild(card(h2row("This week", `${days.reduce((a,d)=>a+d[1],0)} min · goal ${goal}`), h("div",{style:"display:flex;align-items:flex-end;gap:8px;height:120px", html:days.map(([l,v,today])=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:120px"><span style="font-size:10px;color:var(--muted)">${v}</span><div style="width:100%;height:${Math.max(3,v/mx*90)}px;border-radius:6px;background:${today?"var(--accent)":"var(--m1)"}"></div><span style="font-size:11px;font-weight:700">${l}</span></div>`).join("")}),
      chips([[90,"90 min"],[150,"150 min"],[210,"210 min"],[300,"300 min"]], goal, v=>{ S.set("weekGoal",+v); go("progress",null,{replace:true}); })));
    const songs=S.get("songMastery",{}); const learnt=Object.values(songs).filter(s=>(s.best||0)>=85).length; const checks=Log.events("check"); const acc=checks.length? Math.round(checks.slice(-20).reduce((a,c)=>a+c.score,0)/Math.min(20,checks.length)*100) : null;
    top.appendChild(h("div",{class:"statrow", html:`<div class="stat"><b>${learnt}</b><span>songs learnt (85 %+)</span></div><div class="stat"><b>${acc!=null?acc+" %":"–"}</b><span>recent check accuracy</span></div><div class="stat"><b>${Log.streak()}</b><span>day streak</span></div>`}));
    const sb=S.get("scaleBest",{}), cb=S.get("changesBest",{});
    const sp=card(h2row("Top speeds")); const rows=Object.keys(sb).slice(-4).map(k=>{ const [r,sc,pos,seq]=k.split("|"); return [`${KEYNAMES[+r]} ${sc}, position ${pos==="all"?"all":(+pos+1)}, ${seq}`, sb[k]+" bpm"]; }).concat(Object.keys(cb).slice(-3).map(k=>[k.replace("-"," ↔ ")+" changes", cb[k]+" / min"]));
    if(!rows.length) sp.appendChild(h("p",{class:"p", text:"Your best clean tempos and chord-change counts appear here."})); rows.forEach(([t,v])=>sp.appendChild(h("div",{class:"h2row", style:"padding:4px 0"}, h("b",{style:"font-size:13.5px", text:t}), h("span",{class:"aside", style:"font-weight:800;color:var(--ink)", text:v}))));
    top.appendChild(sp);
    const ls=Lessons.LS.all(); const mastered=Object.values(ls).filter(x=>x.status==="mastered").length;
    const ms=[["First lesson mastered", mastered>=1],["10 lessons mastered", mastered>=10],["First song at 85 %", learnt>=1],["7-day streak", Log.streak()>=7],["Read without note names", Object.values(songs).some(s=>s.support===2 && (s.best||0)>=80)],["100 bpm club", Object.values(sb).some(v=>v>=100)]];
    top.appendChild(card(h2row("Milestones"), h("div",{class:"chipset", html:ms.map(([t,ok])=>`<span class="pill" style="${ok?"":"background:var(--chip);color:var(--muted)"}">${ok?"✓ ":""}${escH(t)}</span>`).join("")}), h("p",{class:"tiny muted", text:"No pressure: a missed day never resets your progress."})));
    top.appendChild(h("h2",{style:"margin:6px 0 0;font-size:18px", text:"Practice history and drill statistics"}));
  }
});

/* ======================= APPEARANCE ======================= */
App.screen("appearance", { tab:"tools", parent:"tools", rebuild:true, title:"Appearance", kicker:"Tools · Settings",
  build(b){
    const v=Look.get();
    const tileT=(id,name,sub,bgc,cardc,inkc,heatc)=>{ const on=v.th===id; return h("button",{type:"button", "aria-pressed":String(on), class:"tile", style:`padding:0;overflow:hidden;${on?"box-shadow:0 0 0 3px var(--accent)":""}`, onclick:()=>{ Look.set({th:id}); go("appearance",null,{replace:true}); }, html:`<div style="height:90px;background:${bgc};padding:10px;display:flex;flex-direction:column;gap:6px;box-sizing:border-box"><div style="height:8px;width:60%;border-radius:4px;background:${inkc};opacity:.85"></div><div style="flex:1;border-radius:8px;background:${cardc};padding:7px;display:flex;flex-direction:column;gap:5px"><div style="height:5px;width:70%;border-radius:3px;background:${inkc};opacity:.5"></div><div style="display:flex;gap:2px">${heatc.map(c=>`<span style="flex:1;height:8px;border-radius:2px;background:${c}"></span>`).join("")}</div></div></div><div style="padding:8px 12px"><b>${name}</b><br><span>${sub}</span></div>`}); };
    b.appendChild(card(h2row("Theme"), h("div",{class:"grid2"}, tileT("calm","Calm","Light, clean","#FBFCFE","#FFFFFF","#16181D",["#1F6FEB","#C9DBFB","#F2A93B","#B93A0B"]), tileT("warm","Warm","Rosewood and brass","#1C130E","#2A1D15","#F2E6D6",["#2F7F73","#A8D5CB","#F3C45A","#C8432B"]))));
    b.appendChild(card(h2row("Background"), chips([["notes","Scattered notes"],["rosette","Soundhole rosette"],["staff","Staff ribbon"],["plain","Plain"]], v.bgp, x=>Look.set({bgp:x}))));
    b.appendChild(card(h2row("Light or dark"), chips([["auto","Auto"],["light","Light"],["dark","Dark"]], v.mode, x=>Look.set({mode:x})), h("p",{class:"tiny muted", text:"Auto follows your phone; Warm defaults to dark."})));
    b.appendChild(card(h2row("Progress colours in this theme"), heat([0,0,1,0,2,2,0,1,0,0,3,3]), legend()));
    const tg=(label,sub,key,inv)=>h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:14.5px", text:label}), h("span",{text:sub})), h("input",{type:"checkbox", class:"sw", ...((inv? v[key]==="reduce" : v[key])?{checked:true}:{}), onchange:e=>{ Look.set({[key]: inv? (e.target.checked?"reduce":"auto") : e.target.checked}); }}));
    b.appendChild(card(tg("Sargam on fretboards","Sa Re Ga instead of letter names in practice screens","sargam"), tg("Reduce motion","Fewer animations","motion",true), tg("Left-handed fretboards","Mirror the neck diagrams","lefty")));
  }
});

/* ======================= SOUND CHECK ======================= */
function soundCheckCard(){
  const out=h("p",{class:"p"});
  const c=card(h2row("Sound check"), h("p",{class:"p", text:"Tap the button: you should hear a G chord. If not, the status line below shows why."}), out);
  const status=()=>{ const st=(typeof actx!=="undefined" && actx)? actx.state : "not started"; const sess=navigator.audioSession? navigator.audioSession.type : "n/a"; out.innerHTML=`Audio: <b>${escH(st)}</b> · route: <b>${escH(sess)}</b> · microphone: <b>${Mic.on?"on (sound goes to the earpiece)":"off"}</b>`; };
  c.appendChild(h("div",{class:"row2"},
    btn("Play test chord",{pri:true, icon:"playf", on:()=>{ if(Mic.on) Mic.stop(); else Sound.resetRoute(); const cx=ctx(); [43,47,50,55,59,67].forEach((m,i)=>play(m, 0.05+i*0.03, 0.6)); setTimeout(status,400); }}),
    btn("Reset sound",{icon:"loop", on:()=>{ if(Mic.on) Mic.stop(); Sound.resetRoute(); toast("Sound reset. Try the test chord again."); setTimeout(status,300); }})));
  c.appendChild(h("p",{class:"tiny muted", html:"Still silent? Turn the volume up with the side buttons (not just the ringer), switch off Bluetooth if headphones are connected elsewhere, and close the app fully (swipe it up from the app switcher), then open it again."}));
  status(); return c;
}
App.soundCheckCard=soundCheckCard;

/* ======================= SETTINGS ======================= */
App.screen("settings", { tab:"tools", parent:"tools", rebuild:true, title:"Settings", kicker:"Tools",
  build(b){
    b.appendChild(Guitar.card());
    b.appendChild(soundCheckCard());
    b.appendChild(Teacher.settingsCard());
    const lat=h("input",{type:"range", min:"0", max:"250", step:"10", value:String(Math.round(Mic.latency*1000)), style:"flex:1;accent-color:var(--accent)"}); const lv=h("b",{text:Math.round(Mic.latency*1000)+" ms"});
    lat.oninput=()=>{ Mic.latency=+lat.value/1000; S.set("micLatency",Mic.latency); lv.textContent=lat.value+" ms"; };
    b.appendChild(card(h2row("Microphone timing"), h("p",{class:"p", text:"If timing scores say you are always late or early by the same amount, adjust this. 90 ms suits most iPhones."}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, lat, lv)));
    const exp=btn("Copy a backup",{icon:"download", on:async()=>{ const data={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith("fl-")) data[k]=localStorage.getItem(k); } const txt=JSON.stringify({app:"guitar-learning-lab", v:1, at:Date.now(), data}); try{ await navigator.clipboard.writeText(txt); toast("Backup copied. Paste it into Notes to keep it."); }catch(e){ ta.value=txt; toast("Select all and copy the text below."); } }});
    const ta=h("textarea",{class:"inp", placeholder:"Paste a backup here to restore it", "aria-label":"Backup text"});
    const imp=btn("Restore from pasted backup",{on:()=>{ try{ const o=JSON.parse(ta.value); if(!o.data) throw 0; Object.keys(o.data).forEach(k=>{ if(k.startsWith("fl-")) localStorage.setItem(k,o.data[k]); }); toast("Restored. Reloading…"); setTimeout(()=>location.reload(),800); }catch(e){ toast("That doesn't look like a backup."); } }});
    b.appendChild(card(h2row("Backup and move to another device"), h("p",{class:"p", text:"Your songs, progress and settings live on this phone. Copy a backup to keep them safe or move them to another device. To bring a song from the old Lab, open it there in Notation → Song settings → Export, then Import it here in the Notation builder."}), exp, ta, imp));
    b.appendChild(card(h2row("Install on iPhone"), h("p",{class:"p", html:"In Safari: tap <b>Share</b> → <b>Add to Home Screen</b> → keep <b>Open as Web App</b> on → <b>Add</b>. The app then opens full screen and works offline."})));
    b.appendChild(card(h2row("About"), h("p",{class:"p", html:`Guitar Learning Lab · version ${escH(window.APP_VERSION||"")}<br>Made for Pushkar P Gijare.<br><span class="tiny muted">Guitar sounds: FluidR3 GM soundfont by Frank Wen, CC BY 3.0 (via gleitz/midi-js-soundfonts).</span>`})));
  }
});
})();
