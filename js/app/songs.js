/* Songs: library + reading/playing coach (carried over) and the new play-along: five stages, fading support,
   mic scoring per note and bar, smart loops and chaining, results with recording, mastery map. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, bar, chips, seg, heat, legend, sheet, Log, Look} = App;

const ME=()=> (window.Inst&&Inst.isBass())? "bass" : "guitar";
function bassify(song){ if(!song || !(window.Inst&&Inst.isBass()) || song.bassNative) return song; const s2=JSON.parse(JSON.stringify(song)); s2.bars.forEach(b=>b.ev.forEach(n=>{ if(!n.r && n.oct!=null) n.oct-=1; })); s2.bassNative=true; return s2; }
function getSong(id){ return bassify(getSong0(id)); }
function getSong0(id){
  if(!id) return null;
  if(String(id).startsWith("gen-")){ const g=(S.get("genSongs",{})||{})[id]; return g? JSON.parse(JSON.stringify(g)) : null; }
  if(sc.song && sc.song.id===id) return sc.song;
  if(String(id).startsWith("lib-")){ const d=SC_LIB.find(x=>"lib-"+x.id===id); if(d) return scParse(Object.assign({},d,{id:"lib-"+d.id, src:"lib"})).song; }
  const s=nbSongs().find(x=>x.id===id); const c= s? JSON.parse(JSON.stringify(s)) : null; return c && window.nbReady? nbReady(c) : c;
}
const MS = { all(){ return S.get("songMastery",{}); }, get(id){ return MS.all()[id]||null; }, put(id,p){ const a=MS.all(); a[id]=Object.assign({}, a[id]||{}, p); S.set("songMastery",a); } };

/* ---------------- Songs (legacy coach inside, with continue + play-along) ---------------- */
App.screen("songs", { tab:"songs", root:true, title:"Learn from sheet music", kicker:"Songs", legacy:"songs",
  build(b, p, el){
    const le=document.getElementById("view-songs"); const top=h("div",{class:"stack", style:"gap:14px"}); b.insertBefore(top, le); el._top=top;
    // play-along button inside the coach's song header
    const obs=()=>{ const bt=document.querySelector("#scSong .scbtns"); if(bt && !bt.querySelector(".pa")){ const pa=h("button",{type:"button", class:"btn pa", html:"🎯 Play along (mic)"}); pa.onclick=()=>{ if(sc.song) go("playalong", sc.song.id); }; bt.prepend(pa); } };
    new MutationObserver(obs).observe(le,{childList:true, subtree:true}); obs();
  },
  show(b, p, el){
    const top=el._top; top.innerHTML="";
    const last=S.get("lastPlay",null); const ms=last && MS.get(last.id);
    if(last) top.appendChild(card(h("span",{class:"kick", text:"Continue"}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, h("div",{class:"stack", style:"gap:2px;flex:1;min-width:0"}, h("b",{style:"font-size:18px", text:last.title}), h("span",{class:"tiny muted", text: ms? `Stage ${ms.stage||1} of 5 · best ${ms.best||0} % · tempo ${ms.tempo||100} %` : "Play-along"})), btn("Resume",{pri:true, icon:"playf", on:()=>go("playalong", last.id)})), ms&&ms.bars? heat(ms.bars):null, ms&&ms.bars? legend():null));
    const due=Object.keys(MS.all()).map(id=>[id,MS.get(id)]).filter(([id,m])=>m.next && m.next<Date.now()).slice(0,4);
    if(due.length) top.appendChild(card(h2row("Review due","keeps learnt songs fresh"), h("div",{class:"chipset"}, ...due.map(([id,m])=>h("button",{type:"button", class:"cx", onclick:()=>go("playalong",id)}, m.title||id)))));
    if(p==="import"){ setTimeout(()=>{ const d=document.getElementById("scImp"); if(d){ d.hidden=false; d.open=true; d.scrollIntoView({behavior:"smooth"}); } },100); }
    if(!Teacher.ready()) top.appendChild(h("p",{class:"tiny muted", html:`Finding songs by name and reading photos or PDFs of sheet music use Claude. <a href="#settings">Connect Claude in Settings</a> to turn them on.`}));
  }
});

/* ---------------- play-along ---------------- */
const STAGES=[["read","Read it"],["listen","Listen"],["clap","Clap"],["wait","Wait"],["tempo","Tempo"],["perform","Perform"]];
const SUPPORT=[[0,"Staff + TAB + names"],[1,"Staff + TAB"],[2,"Staff only"]];
const PA = { song:null, A:null, uidG:{}, h:null, un:null, run:null, last:null };
App.screen("playalong", { tab:"songs", parent:"songs", rebuild:true, title:p=>{ const s=getSong(String(p||"").split("@")[0]); return s? s.title : "Play along"; }, kicker:"Songs · Play along",
  build(b, id){
    let force=null; if(String(id||"").includes("@")){ [id,force]=String(id).split("@"); }
    const song=getSong(id); if(!song){ b.appendChild(h("p",{class:"p", text:"Choose a song in Songs first."})); b.appendChild(btn("Open Songs",{on:()=>go("songs")})); return; }
    PA.song=song; PA.A=scAnalyze(song); S.set("lastPlay",{id:song.id, title:song.title});
    const m=MS.get(song.id)||{}; MS.put(song.id,{title:song.title});
    let stage=(force&&force!=="practice"&&STAGES.some(x=>x[0]===force))? force : (m.stageId||"read"), support= m.support!=null? m.support : 0, pct=m.tempo||70;
    const rn=S.get("recitalNext",null); const dr= song.drill || (rn && rn.id===song.id ? rn : null);
    if(dr){ if(dr.stage) stage=dr.stage; if(dr.support!=null) support=dr.support; if(dr.tempo) pct=dr.tempo; if(dr.rec!=null) S.set("paRec",!!dr.rec);
      b.appendChild(h("div",{class:"listen", style:"border:1.5px solid var(--accent)", html:`<span class="mi">${icon(dr.kind==="recital"?"rec":dr.kind==="rhythm"?"clap":"sight",18,2.2)}</span><span><b>${escH(dr.label||"")}</b><br><span class="small">${escH(dr.how||"")}</span></span>`})); }
    const nb=song.bars.length; let r0=0, r1=nb-1;
    // stages
    const st=h("div",{style:"display:flex;gap:4px"}); b.appendChild(st);
    const drawStages=()=>{ st.innerHTML=""; STAGES.forEach(([k,l],i)=>{ const cur=k===stage, done=STAGES.findIndex(x=>x[0]===stage)>i; const d=h("button",{type:"button", style:"flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;cursor:pointer;color:var(--ink);font:inherit", "aria-pressed":String(cur)}); d.innerHTML=`<span style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;background:${done?"var(--accent)":cur?"var(--accent-soft)":"var(--soft)"};color:${done?"var(--accent-ink)":cur?"var(--accent-strong)":"var(--muted)"};${cur?"box-shadow:0 0 0 2px var(--accent)":""}">${done?"✓":i+1}</span><span style="font-size:11.5px;font-weight:700;color:${cur||done?"var(--ink)":"var(--muted)"}">${l}</span>`; d.onclick=()=>{ stop(); stage=k; MS.put(song.id,{stageId:k, stage:i+1}); drawStages(); describe(); }; st.appendChild(d); }); };
    const desc=h("p",{class:"p"}); b.appendChild(desc);
    const describe=()=>{ desc.innerHTML={read:"<b>Read it</b>: before playing, scan the page in order: clef → key signature → time signature → tempo → repeats → the notes. Press play to hear it once while you read. <a href=\"#\" class=\"pa-coach\">Show me step by step</a>", listen:"<b>Listen</b>: the song plays and the cursor follows. Read along and count.", clap:"<b>Clap</b>: after a count-in, clap or tap on every note. The mic scores your rhythm.", wait:"<b>Wait</b>: the cursor waits until you play the right note. No hurry: accuracy first.", tempo:"<b>Tempo</b>: play in time at the tempo below. Each note is scored for pitch and timing.", perform:"<b>Perform</b>: full speed with a strummed backing. No stopping, no help."}[stage]; drawSupport(); const ca=desc.querySelector(".pa-coach"); if(ca) ca.onclick=ev=>{ ev.preventDefault(); App.songCoach&&App.songCoach(song); }; };
    // support
    const sup=h("div"); b.appendChild(h("div",{class:"pa-sup"}, h("span",{class:"pa-sup-l", text:"Reading support"}), sup));
    const drawSupport=()=>{ sup.innerHTML=""; sup.appendChild(chips(Inst.isBass()? [[0,"Staff + names"],[2,"Staff only"]] : SUPPORT, support===1&&Inst.isBass()?0:support, v=>{ support=+v; MS.put(song.id,{support}); render(); })); if(support<2 && (m.best||0)>=90) sup.appendChild(h("p",{class:"tiny muted", text:"Suggested: try one level less support. Your best run is "+m.best+" %."})); };
    // score
    const sb=h("div",{class:"stack", style:"gap:2px"}); const status=h("div",{class:"listen", html:`<span class="mi">${icon("mic",18,2.2)}</span><span>Press play to begin.</span>`});
    b.appendChild(card(sb, status, h("div",{class:"legend", html:`<span><i style="background:var(--m0)"></i>right, on time</span><span><i style="background:var(--m2)"></i>right, off time</span><span><i style="background:var(--m3)"></i>wrong or missed</span>`})));
    function render(){ PA.uidG={}; sb.innerHTML=""; const w=sb.clientWidth||Math.min(760,innerWidth-60); const per= w<420?2: w<640?3:4;
      for(let s0=0;s0<nb;s0+=per){ const s1=Math.min(nb-1,s0+per-1);
        const ev=scWith(song,()=>nbEventsForBars(s0,s1,{tab:support<2&&!Inst.isBass()? PA.A.tabMap : {}})).filter(e=>e.type!=="sp" || !song.bars[e.nbBar].ev.length);
        ev.forEach(e=>{ if(e.type==="n"){ e.sel = e.nbBar>=r0 && e.nbBar<=r1 && (r0>0||r1<nb-1); e.warn=false; if(support===0 && !e.rest){ const n=song.bars[e.nbBar].ev[e.nbI]; if(n && !n.r){ const wm=scWritten(song,n); e.sar= Look.get().sargam? SAR[mod(wm-song.key,12)] : Sound.NOTE[wm%12]; } } } });
        const res=scoreSVG({time:song.time, key:song.key, events:ev, pickup: s0===0? song.pickup:0, label:`${song.title}, bars ${s0+1} to ${s1+1}`},{hideTime:s0>0, barNum:String(s0+1), tab:support<2&&!Inst.isBass(), sargam:support===0});
        res.svg.style.width="100%"; res.svg.style.height="auto"; const wrap=h("div",{class:"scorebox2"}); wrap.appendChild(res.svg); sb.appendChild(wrap);
        { const a0=s0, a1=s1; const part=(r0>0||r1<nb-1); if(part && (a1<r0||a0>r1)) wrap.classList.add("pa-dim"); if(part && a0<=r1 && a1>=r0) wrap.classList.add("pa-inloop");
          wrap.onclick=ev=>{ if(PA.h||PA.waiting) return; const rc=wrap.getBoundingClientRect(); const x=(ev.clientX-rc.left)/rc.width; const lead= a0===0? 0.16 : 0.08; const bi=Math.max(a0,Math.min(a1, a0+Math.floor(Math.max(0,x-lead)/(1-lead)*(a1-a0+1)))); tapBar(bi); }; }
        res.notes.forEach(n=>{ if(n.uid) PA.uidG[n.uid]=n.g; }); }
      if(PA.last) paint(PA.last); }
    /* tap one bar to start a loop, another to end it (tap the same bar twice for a one-bar loop) */
    function tapBar(bi){ if(PA.tapA==null){ PA.tapA=bi; setR(bi,bi); toast("Loop from bar "+(bi+1)+": now tap the last bar"); } else { const a=Math.min(PA.tapA,bi), z=Math.max(PA.tapA,bi); PA.tapA=null; setR(a,z); S.set("paLoop",true); lb.classList.add("on"); toast("Looping bars "+(a+1)+"–"+(z+1)); } drawLoops(); }
    // range + player
    const rng=card(h2row("Bars to practice", "tap the music")); rng.appendChild(h("p",{class:"tiny muted", style:"margin:0 0 8px", text:"Tap a bar to start a loop, then tap the last bar. Tap one bar twice to loop just that bar."})); const rr=h("div",{class:"row2"}); rng.appendChild(rr);
    const fromI=h("input",{type:"number", class:"inp", style:"width:84px", min:"1", max:String(nb), value:"1", "aria-label":"From bar"}); const toI=h("input",{type:"number", class:"inp", style:"width:84px", min:"1", max:String(nb), value:String(nb), "aria-label":"To bar"});
    const setR=(a,z)=>{ r0=Math.max(0,Math.min(nb-1,a)); r1=Math.max(r0,Math.min(nb-1,z)); fromI.value=r0+1; toI.value=r1+1; render(); };
    fromI.onchange=()=>setR(+fromI.value-1, r1); toI.onchange=()=>setR(r0, +toI.value-1);
    fromI.hidden=true; toI.hidden=true; rr.append(fromI, toI, btn("Whole song",{sm:true, on:()=>{ PA.tapA=null; setR(0,nb-1); drawLoops(); }}), btn("Weakest bars",{sm:true, icon:"loop", on:()=>{ smartLoop(); drawLoops(); }}));
    /* saved loops: name a section and come back to it */
    const loopsBox=h("div",{class:"chipset", style:"margin-top:10px"}); rng.appendChild(loopsBox);
    const drawLoops=()=>{ loopsBox.innerHTML=""; const L=(MS.get(song.id)||{}).loops||[]; L.forEach((l,k)=>{ const on=l.a===r0&&l.z===r1; const c=h("button",{type:"button", class:"cx", "aria-pressed":String(on), text:l.name}); c.onclick=()=>{ setR(l.a,l.z); S.set("paLoop",true); lb.classList.add("on"); drawLoops(); }; loopsBox.appendChild(c); if(on){ loopsBox.appendChild(h("button",{type:"button", class:"cx", "aria-label":"Delete this loop", text:"✕", onclick:()=>{ const L2=L.slice(); L2.splice(k,1); MS.put(song.id,{loops:L2}); drawLoops(); }})); } });
      if((r0>0||r1<nb-1) && !L.some(l=>l.a===r0&&l.z===r1)){ const nameI=h("input",{class:"inp", style:"flex:1;min-width:120px;min-height:38px", placeholder:"Name, e.g. the climb", "aria-label":"Loop name"}); loopsBox.append(nameI, h("button",{type:"button", class:"cx", text:"+ Save loop", onclick:()=>{ const nm=(nameI.value.trim()||"Section")+" · bars "+(r0+1)+"–"+(r1+1); MS.put(song.id,{loops:L.concat([{a:r0,z:r1,name:nm}]).slice(-8)}); drawLoops(); toast("Loop saved"); }})); } };
    const chainT=h("input",{type:"checkbox", class:"sw", ...(S.get("chain",true)?{checked:true}:{}), onchange:e=>S.set("chain",e.target.checked)});
    rng.appendChild(h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Chain"}), h("span",{text:"after 3 clean runs, add the bar before (backward chaining)"})), chainT));
    const spT=h("input",{type:"checkbox", class:"sw", ...(S.get("speedTrainer",false)?{checked:true}:{}), onchange:e=>S.set("speedTrainer",e.target.checked)});
    rng.appendChild(h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Speed trainer"}), h("span",{text:"+5% after each clean run of the loop, up to full speed"})), spT));
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", html:icon("playf",18), "aria-label":"Play"}); const lb=h("button",{type:"button", class:"pb g"+(S.get("paLoop",false)?" on":""), html:icon("loop",18,2), "aria-label":"Loop"}); const rb=h("button",{type:"button", class:"pb g"+(S.get("paRec",false)?" on":""), html:icon("rec",16), "aria-label":"Record the run"});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"120", step:"5", value:String(pct), "aria-label":"Tempo percent"}); const tl=h("span",{text:`Tempo ${Math.round(song.tempo*pct/100)} bpm · count-in · click`}); tm.append(tl,tr); const bp=h("b",{class:"bpm", text:pct+"%"}); pl.append(pb, lb, rb, tm, bp);
    tr.oninput=()=>{ pct=+tr.value; bp.textContent=pct+"%"; tl.textContent=`Tempo ${Math.round(song.tempo*pct/100)} bpm · count-in · click`; MS.put(song.id,{tempo:pct}); };
    lb.onclick=()=>{ const v=!S.get("paLoop",false); S.set("paLoop",v); lb.classList.toggle("on",v); };
    rb.onclick=()=>{ const v=!S.get("paRec",false); S.set("paRec",v); rb.classList.toggle("on",v); };
    const step=d=>{ tr.value=Math.max(40,Math.min(120,pct+d)); tr.oninput(); };
    pl.append(h("button",{type:"button", class:"pb g pa-st", text:"−5", "aria-label":"Slower", onclick:()=>step(-5)}), h("button",{type:"button", class:"pb g pa-st", text:"+5", "aria-label":"Faster", onclick:()=>step(5)}));
    pl.classList.add("pa-dock"); b.appendChild(pl); b.appendChild(rng); drawLoops();
    const resBox=h("div",{class:"stack", style:"gap:14px"}); b.appendChild(resBox);
    const mapC=card(h2row("Song mastery map", `${nb} bars`)); const mapH=h("div"); mapC.appendChild(mapH); mapC.appendChild(legend()); b.appendChild(mapC);
    const drawMap=()=>{ const mm=MS.get(song.id)||{}; mapH.innerHTML=""; const lv=mm.bars||new Array(nb).fill(-1); const hm=heat(lv); [...hm.children].forEach((c,i)=>{ c.style.cursor="pointer"; c.title="Bar "+(i+1); c.onclick=()=>setR(i, Math.min(nb-1,i+1)); }); mapH.appendChild(hm); };
    b.appendChild(h("div",{class:"row2"}, btn("Show me step by step",{icon:"book", on:()=>App.songCoach(song)}), btn("Transpose for a singer",{icon:"transpose", on:()=>go("transpose", song.id)}), btn("Ask the teacher",{icon:"spark", on:()=>go("teacher","song:"+song.id)})));
    pb.onclick=()=>{ if(PA.h || PA.waiting){ stop(); return; } start(); };
    function stop(){ if(PA.h){ PA.h.stop(); PA.h=null; } if(PA.un){ PA.un(); PA.un=null; } PA.waiting=false; pb.innerHTML=icon("playf",18); if(Rec.on) Rec.stop(); }
    App.screens.playalong._stop=stop;

    function order(){ const o=[]; for(let b2=r0;b2<=r1;b2++) song.bars[b2].ev.forEach((n,i)=>o.push({rest:!!n.r, beats:nbBeats(n), tie:!!n.tie, midi:n.r?0:scWritten(song,n)-12, uid:n.uid, nbBar:b2, chord:n.chord})); let t=0, held=false; o.forEach(e=>{ e.beat=t; t+=e.beats; e.cont=held; held=!e.rest && e.tie; }); return {o, len:t}; }
    function target(o){ return o.filter(e=>!e.rest && !e.cont); }
    async function start(){
      const {o, len}=order(); const tg=target(o); const tempo=Math.round(song.tempo*(stage==="perform"?100:pct)/100); const ti=timeInfo(song.time); const bpb=ti.num*4/ti.den;
      PA.last=null; clearPaint();
      if((stage!=="listen"&&stage!=="read")){ if(!(await Mic.start())) return; }
      if(S.get("paRec",false) && (stage!=="listen"&&stage!=="read")) await Rec.start(`${song.title} · ${STAGES.find(x=>x[0]===stage)[1]} · ${pct}%`);
      pb.innerHTML=icon("stop",18);
      if(stage==="wait") return waitMode(tg);
      const ev=[]; if((stage==="listen"||stage==="read")||stage==="perform"&&false) o.forEach(e=>{ if(!e.rest && !e.cont) ev.push({beat:e.beat, midi:e.midi, vol:0.5, e}); });
      if((stage==="listen"||stage==="read")) {} else o.forEach(e=>{ if(!e.rest && !e.cont) ev.push({beat:e.beat, e, silent:true}); });
      if(stage==="perform"){ o.forEach(e=>{ if(e.chord){ const pc=parseChordSym(e.chord); if(pc){ try{ const v=voicings(pc[0],pc[1])[0]; const ms=v.frets.map((f,i)=>f==null?null:OPEN[6-i]+f).filter(x=>x!=null); ev.push({beat:e.beat, midis:ms, strum:true, vol:0.22}); }catch(err){} } } }); }
      const heard=[]; let t0=null; if((stage!=="listen"&&stage!=="read")) PA.un=Mic.listen(e2=>{ if((stage==="clap" && e2.type==="onset") || (stage!=="clap" && e2.type==="note")) heard.push(e2); });
      status.innerHTML=`<span class="mi">${icon((stage==="listen"||stage==="read")?"playf":"mic",18,2.2)}</span><span>${(stage==="listen"||stage==="read")?"Listening: read along and count.":"Count-in, then play. The cursor shows where you should be."}</span>`;
      PA.h=Sound.sched(ev.map(x=>x.silent? {beat:x.beat, e:x.e} : x), {tempo, countIn:bpb*1, beatsPerBar:bpb, length:len, loop:S.get("paLoop",false) && stage!=="perform",
        onCountIn:(s,q)=>{ t0=s+bpb*q; },
        onEvent:(x)=>{ if(x.e) cursor(x.e.uid); },
        onLoop:(n)=>{ const r=scoreRun(tg, heard.splice(0), t0, 60/PA.h.tempo); t0=PA.h.start+n*len*(60/PA.h.tempo); if(r) finishRun(r, true); return chainStep(r); },
        onEnd:()=>{ const r= (stage==="listen"||stage==="read")? null : scoreRun(tg, heard, t0, 60/tempo); stop(); if(r) finishRun(r); else status.lastChild.textContent="Done. Try Clap or Wait next."; }});
    }
    function waitMode(tg){
      PA.waiting=true; let i=0; const res=tg.map(()=>({ok:false, tries:0}));
      const next=()=>{ if(i>=tg.length){ PA.waiting=false; stop(); finishRun({per:res.map((r,k)=>({e:tg[k], ok:r.ok && r.tries<=1, partial:r.ok && r.tries>1, off:0})), timed:false}); return; } const e=tg[i]; cursor(e.uid); const nm=Sound.NOTE[e.midi%12]; const tb=PA.A.tabMap[e.uid]; status.innerHTML=`<span class="mi">${icon("mic",18,2.2)}</span><span><b>Waiting for ${nm}</b>${tb?` · string ${tb.s}, fret ${tb.f}`:""}<br><span class="tiny muted">The cursor moves when you play it.</span></span>`; };
      PA.un=Mic.listen(ev=>{ if(ev.type!=="note" || i>=tg.length) return; const e=tg[i]; if(ev.midi===e.midi || (S.get("anyOct",true) && ev.midi%12===e.midi%12)){ res[i].ok=true; colorNote(e.uid, res[i].tries? "var(--m2)":"var(--m0)"); i++; next(); } else { res[i].tries++; colorNote(e.uid,"var(--m3)"); } });
      status.appendChild(h("div",{class:"row2", style:"margin-left:auto"}, btn("Skip",{sm:true, on:()=>{ i++; next(); }})));
      next();
    }
    function scoreRun(tg, heard, t0, q){
      if(t0==null) return null; const used=new Set();
      const per=tg.map(e=>{ const exp=t0+e.beat*q; let best=null, bi=-1; heard.forEach((x,k)=>{ if(used.has(k)) return; const t=stage==="clap"? x.t : x.start; const d=t-exp; if(Math.abs(d)>0.3) return; const pitchOk= stage==="clap"? true : (x.midi===e.midi || x.midi%12===e.midi%12); if(!pitchOk) return; if(best==null||Math.abs(d)<Math.abs(best)){ best=d; bi=k; } }); if(bi>=0) used.add(bi); return {e, ok:best!=null && Math.abs(best)<0.09, partial:best!=null && Math.abs(best)>=0.09, off:best}; });
      return {per, timed:true};
    }
    function finishRun(r, inLoop){
      if(Rec.on && !inLoop) Rec.stop().then(t=>{ if(t) showTake(t); });
      const per=r.per; const ok=per.filter(x=>x.ok).length, part=per.filter(x=>x.partial).length; const total=per.length||1;
      const pitch=Math.round((ok+part)/total*100), timing=r.timed? Math.round(ok/Math.max(1,ok+part)*100) : null, overall=Math.round((ok+part*0.5)/total*100);
      per.forEach(x=>colorNote(x.e.uid, x.ok?"var(--m0)": x.partial?"var(--m2)":"var(--m3)"));
      // bars
      const mm=MS.get(song.id)||{}; const levels=(mm.bars||new Array(nb).fill(-1)).slice(); const offBars={};
      for(let b2=r0;b2<=r1;b2++){ const xs=per.filter(x=>x.e.nbBar===b2); if(!xs.length) continue; const a=xs.reduce((s,x)=>s+(x.ok?1:x.partial?0.6:0),0)/xs.length; levels[b2]= a>=0.95?0:a>=0.8?1:a>=0.6?2:3; const offs=xs.filter(x=>x.off!=null).map(x=>x.off); offBars[b2]=offs.length? offs.reduce((s,v)=>s+v,0)/offs.length : null; }
      const best=Math.max(mm.best||0, r0===0&&r1===nb-1? overall : (mm.best||0));
      const runs=(mm.runs||[]).concat([{t:Date.now(), overall, pitch, timing, tempo:pct, stage, r0, r1}]).slice(-30);
      const reps=(mm.reps||0)+(overall>=85 && r0===0 && r1===nb-1 ? 1:0);
      MS.put(song.id,{bars:levels, best, runs, reps, next: overall>=85 && r0===0 && r1===nb-1 ? Date.now()+[3,7,14,30,60][Math.min(4,reps)]*864e5 : mm.next});
      Log.event("songrun",{id:song.id, overall, stage});
      if(dr && window.Reading && !inLoop) Reading.result(song, dr, {overall, pitch, timing, pct, full: r0===0 && r1===nb-1});
      PA.last=r; drawMap();
      resBox.innerHTML="";
      const sc_=card(h2row(inLoop?"Last loop":"Your run", `${STAGES.find(x=>x[0]===stage)[1]} · ${pct} %`), h("div",{class:"statrow", html:`<div class="stat"><b>${overall} %</b><span>overall</span></div><div class="stat"><b style="color:var(--accent)">${pitch} %</b><span>${stage==="clap"?"claps heard":"right notes"}</span></div><div class="stat"><b style="color:var(--warn)">${timing!=null?timing+" %":"–"}</b><span>on time</span></div>`}));
      if(r.timed){ const g=h("div",{class:"timing"}); const vals=[]; for(let b2=r0;b2<=r1;b2++) vals.push(offBars[b2]); Lessons.drawTiming(g, vals); sc_.appendChild(h("span",{class:"lbl2", text:"Timing per bar (above the line = late)"})); sc_.appendChild(g); }
      const weakest=levels.map((l,i)=>[l,i]).filter(x=>x[0]>=2).sort((a,b)=>b[0]-a[0]);
      const tip= weakest.length? `Weakest: bar${weakest.length>1?"s":""} ${weakest.slice(0,2).map(x=>x[1]+1).join(" and ")}.` : "Clean run!";
      sc_.appendChild(h("p",{class:"p", text:tip}));
      const acts=h("div",{class:"row2"});
      if(weakest.length) acts.appendChild(btn("Practice weakest bars",{pri:true, icon:"loop", on:smartLoop}));
      if(overall>=85 && pct<120) acts.appendChild(btn(`Raise tempo to ${Math.min(120,pct+10)} %`,{on:()=>{ tr.value=Math.min(120,pct+10); tr.oninput(); }}));
      if(overall>=80 && support<2) acts.appendChild(btn(support===0?"Hide note names":"Hide TAB",{on:()=>{ support= Inst.isBass()? 2 : support+1; MS.put(song.id,{support}); drawSupport(); render(); }}));
      const si=STAGES.findIndex(x=>x[0]===stage); if(overall>=80 && si<STAGES.length-1) acts.appendChild(btn("Next stage: "+STAGES[si+1][1],{icon:"chev", on:()=>{ stage=STAGES[si+1][0]; MS.put(song.id,{stageId:stage, stage:si+2}); drawStages(); describe(); }}));
      sc_.appendChild(acts); resBox.appendChild(sc_);
      status.innerHTML=`<span class="mi">${icon(overall>=85?"check":"loop",18,2.4)}</span><span>${overall>=85?"Great run.":"Keep going: loop the weak bars."}</span>`;
    }
    function showTake(t){ const url=URL.createObjectURL(t.blob); resBox.appendChild(card(h2row("Recording","yours vs the app"), h("audio",{controls:true, src:url, style:"width:100%"}), btn("Play the app's version",{icon:"playf", on:()=>{ const {o,len}=order(); Sound.sched(target(o).map(e=>({beat:e.beat, midi:e.midi})),{tempo:Math.round(song.tempo*pct/100), length:len, click:false}); }}))); }
    function chainStep(r){ if(!r) return null; const ok=r.per.filter(x=>x.ok).length/Math.max(1,r.per.length); PA.clean= ok>=0.9 ? (PA.clean||0)+1 : 0; tl.textContent=`Tempo ${Math.round(song.tempo*pct/100)} bpm · clean runs ${PA.clean} of 3`;
      if(ok>=0.9 && S.get("speedTrainer",false) && pct<100){ tr.value=Math.min(100,pct+5); tr.oninput(); toast("Speed trainer: "+pct+" %"); return Math.round(song.tempo*pct/100); }
      if(PA.clean>=3){ PA.clean=0; if(S.get("chain",true) && r0>0){ setR(r0-1, r1); toast("Chained: bar "+(r0+1)+" added"); } else if(pct<100){ tr.value=Math.min(120,pct+5); tr.oninput(); toast("Tempo "+pct+" %"); return Math.round(song.tempo*pct/100); } } return null; }
    function smartLoop(){ const mm=MS.get(song.id)||{}; const lv=mm.bars||[]; let bi=0, bs=-1; for(let i=0;i<nb-1;i++){ const s=(lv[i]||0)+(lv[i+1]||0); if(s>bs){ bs=s; bi=i; } } setR(bi, Math.min(nb-1,bi+1)); stage= stage==="perform"||(stage==="listen"||stage==="read")? "tempo" : stage; drawStages(); describe(); tr.value=Math.min(pct,70); tr.oninput(); S.set("paLoop",true); lb.classList.add("on"); toast(`Looping bars ${bi+1}–${Math.min(nb,bi+2)} at ${pct} %`); }
    function cursor(uid){ Object.values(PA.uidG).forEach(g=>g.classList.remove("sc-on")); const g=PA.uidG[uid]; if(g){ g.classList.add("sc-on"); const sys=g.closest(".scorebox2"); if(sys){ const r=sys.getBoundingClientRect(); if(r.top<60||r.bottom>innerHeight-120) sys.scrollIntoView({block:"center", behavior:"smooth"}); } } }
    function colorNote(uid,c){ const g=PA.uidG[uid]; if(!g) return; g.classList.remove("sc-on"); g.style.color=c; g.style.fill=c;
      try{ const old=g.querySelector(".notemark"); if(old) old.remove(); const bb=g.getBBox(); const ch= c.includes("m0")?"✓": c.includes("m2")?"~":"✗"; const t=document.createElementNS("http://www.w3.org/2000/svg","text"); t.setAttribute("class","notemark"); t.setAttribute("x",bb.x+bb.width/2); t.setAttribute("y",bb.y-3); t.setAttribute("text-anchor","middle"); t.setAttribute("fill",c); t.textContent=ch; g.appendChild(t); g.setAttribute("aria-label", ch==="✓"?"right":ch==="~"?"off time":"wrong or missed"); }catch(e){} }
    function clearPaint(){ Object.values(PA.uidG).forEach(g=>{ g.style.color=""; g.style.fill=""; g.classList.remove("sc-on"); const m=g.querySelector(".notemark"); if(m) m.remove(); }); }
    function paint(r){ r.per.forEach(x=>colorNote(x.e.uid, x.ok?"var(--m0)": x.partial?"var(--m2)":"var(--m3)")); }
    drawStages(); describe(); render(); drawMap();
    if(force==="practice") setTimeout(()=>{ sb.scrollIntoView({block:"start", behavior:"smooth"}); toast("Tap a bar to start a loop"); },350);
  },
  onHide(){ const s=App.screens.playalong; if(s._stop) s._stop(); }
});
function parseChordSym(c){ const m=/^([A-G])([♯#♭b]?)(.*)$/.exec(String(c).trim()); if(!m) return null; let pc=[0,2,4,5,7,9,11]["CDEFGAB".indexOf(m[1])]; if(m[2]==="♯"||m[2]==="#") pc++; if(m[2]==="♭"||m[2]==="b") pc--; const rest=m[3]; const q= /^m7/.test(rest)?"m7": /^maj7/.test(rest)?"maj7": /^m/.test(rest)?"min": /^7/.test(rest)?"7": /^(dim|°)/.test(rest)?"dim":"maj"; return [mod(pc,12), q]; }
window.parseChordSym=parseChordSym; window.getSong=getSong; window.SongMastery=MS;
/* open the step-by-step coach (the older read/play walk-through) for a song */
App.songCoach=function(song){ sc.song=song; go("songs","coach"); setTimeout(()=>{ try{ sc.saved=!String(song.id).startsWith("lib-"); sc.step=0; scBuild(); scRender(); }catch(e){} },60); };

/* ---------------- Band score: an original arrangement for six instruments ---------------- */
const CH={G:[55,59,62], Em:[52,55,59], C:[52,55,60], D:[54,57,62]};
const PROG=["G","Em","C","D","Em","C","G","D"];
const BAND = { title:"Monsoon Evening", tempo:84, bars:8, letters:{0:"A",4:"B"},
  parts:[
   {id:"voice", name:"Voice", clef:"treble", voice:"tone", notes:[[71,1],[74,1],[71,2], [69,1],[67,1],[64,2], [64,1],[67,1],[72,1],[71,1], [69,3],[null,1], [76,1],[74,1],[71,2], [72,1],[71,1],[69,2], [67,1],[71,1],[74,1],[71,1], [69,2],[66,1],[62,1]]},
   {id:"guitar", name:"Guitar", clef:"guitar", notes:PROG.flatMap(c=>{ const [a,b2,c2]=CH[c]; return [[a,.5],[b2,.5],[c2,.5],[b2,.5],[a,.5],[b2,.5],[c2,.5],[b2,.5]]; })},
   {id:"keys", name:"Keys", clef:"treble", voice:"tone", chords:true, notes:PROG.flatMap(c=>[[CH[c].map(x=>x+12),2],[CH[c].map(x=>x+12),2]])},
   {id:"bass", name:"Bass", clef:"bass", notes:PROG.flatMap(c=>{ const r={G:43,Em:40,C:36,D:38}[c]; return [[r,2],[r+7,2]]; })},
   {id:"drums", name:"Drums", clef:"perc", drums:true},
   {id:"tabla", name:"Tabla", clef:"tabla", tabla:true}
  ]};
App.screen("band", { tab:"songs", parent:"songs", rebuild:true, title:"Band score", kicker:"Songs · The complete score",
  build(b, p){
    let view=S.get("bandView","full"), pitch=S.get("bandPitch","written"); const mix=S.get("bandMix",{});
    b.appendChild(h("p",{class:"p", html:`<b>${BAND.title}</b> · an original film-style arrangement in G major, Keherwa feel, ♩ = ${BAND.tempo}. Every instrument's part is stacked and bar-aligned; one cursor follows them all.`}));
    const leader=h("div",{class:"row2", style:"flex-wrap:nowrap;align-items:flex-start"}); b.appendChild(leader);
    b.appendChild(h("div",{class:"row2"}, chips([["full","Full score"],["mine","My part only"]], view, v=>{ view=v; S.set("bandView",v); draw(); }), chips([["written","Written"],["concert","Concert pitch"]], pitch, v=>{ pitch=v; S.set("bandPitch",v); draw(); })));
    const scoreC=card(); scoreC.style.gap="6px"; b.appendChild(scoreC);
    const mixer=h("div",{class:"mixer"}); b.appendChild(card(h2row("Mixer","tap: on → mute → solo"), mixer));
    const live=h("div",{class:"statrow"}); const ctl=h("div",{class:"row2"});
    b.appendChild(card(h2row("Play or rehearse"), ctl, live));
    b.appendChild(btn("Read: how a whole band reads one song",{icon:"book", on:()=>go("guide","g-score")}));
    const st=(id)=>mix[id]||"on";
    function drawMixer(){ mixer.innerHTML=""; BAND.parts.forEach(pt=>{ const s=st(pt.id); mixer.appendChild(h("button",{type:"button", "data-st":s, onclick:()=>{ mix[pt.id]= s==="on"?"mute": s==="mute"?"solo":"on"; S.set("bandMix",mix); drawMixer(); }, html:`<span>${pt.name}</span><span>${s==="on"?"●":s==="mute"?"M":"S"}</span>`})); }); }
    const audible=id=>{ const solo=BAND.parts.some(p=>st(p.id)==="solo"); return solo? st(id)==="solo" : st(id)!=="mute"; };
    let cursors=[], hnd=null, un=null;
    function draw(){
      scoreC.innerHTML=""; cursors=[];
      const per= (scoreC.clientWidth||innerWidth)<520? 2 : 4;
      for(let s0=0;s0<BAND.bars;s0+=per){
        const parts=BAND.parts.filter(pt=>view==="full"||pt.id===ME());
        const W=340, rowH=40, H=parts.length*rowH+18, xs=62, bw=(W-xs-6)/per;
        let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Band score bars ${s0+1} to ${s0+per}" style="display:block;width:100%;height:auto">`;
        if(BAND.letters[s0]!==undefined) s+=`<rect x="${xs}" y="0" width="16" height="14" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="${xs+8}" y="11" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">${BAND.letters[s0]}</text>`;
        s+=`<text x="${W-4}" y="11" text-anchor="end" font-size="9" fill="var(--muted)">bar ${s0+1}</text>`;
        s+=`<rect x="${xs-4}" y="16" width="2" height="${H-18}" fill="var(--ink)"/>`;
        parts.forEach((pt,k)=>{ const y=18+k*rowH; s+=partSVG(pt, s0, per, xs, y, bw, pitch); });
        s+=`<rect class="bcur" x="-10" y="14" width="2.5" height="${H-14}" fill="var(--accent)"/></svg>`;
        const d=h("div",{html:s}); scoreC.appendChild(d); cursors.push({s0, per, el:d.querySelector(".bcur"), xs, bw});
      }
      scoreC.appendChild(h("p",{class:"tiny muted", text: pitch==="written"? "Written: guitar and bass shown as they read (an octave above how they sound)." : "Concert pitch: every part shown as it sounds. Guitar and bass drop an octave (more ledger lines)."}));
    }
    function moveCursor(beat){ const bar_=Math.floor(beat/4), inb=beat%4; cursors.forEach(c=>{ if(bar_>=c.s0 && bar_<c.s0+c.per){ c.el.setAttribute("x", c.xs+(bar_-c.s0)*c.bw+inb/4*c.bw+2); } else c.el.setAttribute("x",-10); }); }
    function events(fromBar, exclude){ const ev=[]; const off=fromBar*4;
      BAND.parts.forEach(pt=>{ if(!audible(pt.id) || pt.id===exclude) return;
        if(pt.notes){ let t=0; pt.notes.forEach(([m,d])=>{ if(t>=off && m!=null){ if(Array.isArray(m)) ev.push({beat:t-off, midis:m, vol:0.16, voice:pt.voice}); else ev.push({beat:t-off, midi:m, vol: pt.id==="bass"?0.55:0.4, voice: pt.id===ME()? undefined : ({guitar:"gtr", bass:"bass"}[pt.id]||pt.voice)}); } t+=d; }); }
        if(pt.drums){ for(let b2=fromBar;b2<BAND.bars;b2++) for(let k=0;k<8;k++){ const beat=(b2-fromBar)*4+k*0.5; ev.push({beat, drum:"hat"}); if(k===0||k===4||k===5) ev.push({beat, drum:"kick"}); if(k===2||k===6) ev.push({beat, drum:"snare"}); } }
        if(pt.tabla){ const T=TAAL_DEFS.keherwa; for(let b2=fromBar;b2<BAND.bars;b2++) T.bols.forEach((bol,k)=>ev.push({beat:(b2-fromBar)*4+k*0.5, perc:bol, vol:0.6})); }
      }); return ev; }
    function play(fromBar, rehearse){
      if(hnd){ stopB(); return; } ctx();
      const ev=events(fromBar, rehearse?ME():null); const len=(BAND.bars-fromBar)*4;
      const custom=ev.map(e=>e.drum? Object.assign({},e,{perc:null}) : e);
      const target=[]; if(rehearse){ let t=0; BAND.parts.find(x=>x.id===ME()).notes.forEach(([m,d])=>{ if(t>=fromBar*4) target.push({beat:t-fromBar*4, midi:m}); t+=d; }); }
      const heard=[]; let t0=null; if(rehearse){ un=Mic.listen(e=>{ if(e.type==="note") heard.push(e); }); }
      hnd=Sound.sched(custom,{tempo:BAND.tempo, countIn:rehearse?8:4, length:len, click:false,
        onCountIn:(s,q)=>{ t0=s+(rehearse?8:4)*q; for(let k=0;k<len*2;k++){} },
        onEvent:(e,when)=>{ if(e.drum) Sound.Kit.hit(e.drum, when, 0.7); moveCursor(fromBar*4+e.beat); },
        onEnd:()=>{ if(rehearse){ const q=60/BAND.tempo; let ok=0, offs=[]; target.forEach(tg=>{ const exp=t0+tg.beat*q; const m=heard.find(x=>Math.abs(x.start-exp)<0.2 && x.midi%12===tg.midi%12); if(m){ ok++; offs.push(m.start-exp); } }); const avg=offs.length? Math.round(offs.reduce((a,b)=>a+Math.abs(b),0)/offs.length*1000):null; const first=target[0] && heard.some(x=>Math.abs(x.start-(t0))<0.25);
          live.innerHTML=`<div class="stat"><b style="color:var(--accent)">${Math.round(ok/Math.max(1,target.length)*100)} %</b><span>notes</span></div><div class="stat"><b>${avg!=null?"±"+avg+" ms":"–"}</b><span>with the band</span></div><div class="stat"><b style="color:var(--warn)">${first?0:1}</b><span>missed entry cue</span></div>`; Log.event("rehearsal",{pct:ok/Math.max(1,target.length)}); }
          stopB(); }});
      // drums need their own scheduling: Sound.sched only fires perc for tabla; schedule drum hits here
      ctl.querySelectorAll("button").forEach(x=>x.disabled=true); stopBtn.disabled=false;
    }
    function stopB(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } ctl.querySelectorAll("button").forEach(x=>x.disabled=false); moveCursor(-99); }
    const stopBtn=btn("Stop",{icon:"stop", on:stopB});
    ctl.append(btn("Play the band",{pri:true, icon:"playf", on:()=>play(0,false)}), btn("Rehearse from letter B",{icon:"people", on:async()=>{ if(!(await Mic.start())) return; leaderSay(`From letter B, two-bar count-in. ${Inst.isBass()? "Bass, you're on: roots and fifths, lock with the drums." : "Guitar, you're on: arpeggios on every chord."}`); play(4,true); }}), stopBtn);
    function leaderSay(t){ leader.innerHTML=`<span style="width:38px;height:38px;border-radius:50%;background:var(--cock-bg);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:800;flex:none">BL</span><div class="msg ai" style="max-width:none"><b>Band leader:</b> “${escH(t)}”</div>`; }
    leaderSay(p==="rehearse"? "When you're ready: from letter B, two-bar count-in." : "Listen once with the full score, then rehearse your guitar part from letter B.");
    drawMixer(); draw();
    App.screens.band._stop=stopB;
  },
  onHide(){ const s=App.screens.band; if(s._stop) s._stop(); }
});
function partSVG(pt, s0, per, xs, y, bw, pitch){
  let s=`<text x="2" y="${y+16}" font-size="9.5" font-weight="${pt.id===ME()?800:700}" fill="${pt.id===ME()?"var(--accent)":"var(--ink)"}">${pt.name}</text>`;
  if(pt.id===ME()) s=`<rect x="0" y="${y-3}" width="340" height="38" rx="6" fill="var(--accent-soft)"/>`+s;
  const top=y+2, gap=6;
  if(pt.tabla){ const T=TAAL_DEFS.keherwa; for(let b=0;b<per;b++) T.bols.forEach((bol,k)=>{ const x=xs+b*bw+(k+0.5)*bw/8; s+=`<text x="${x}" y="${y+20}" text-anchor="middle" font-size="7.5" font-weight="${k===0?800:600}" fill="var(--ink)">${bol}</text>`; }); s+=`<text x="${xs+2}" y="${y+31}" font-size="7" fill="var(--muted)">× sam · 0 khali on 5</text>`; return s; }
  for(let i=0;i<5;i++) s+=`<rect x="${xs}" y="${top+i*gap}" width="${per*bw}" height=".8" fill="var(--ink)" fill-opacity=".55"/>`;
  for(let b=0;b<=per;b++) s+=`<rect x="${xs+b*bw-0.6}" y="${top}" width="1.2" height="${4*gap}" fill="var(--ink)" fill-opacity=".6"/>`;
  const clefCh= pt.clef==="bass"?"𝄢": pt.clef==="perc"?"𝄥":"𝄞";
  s+=`<text x="${xs-2}" y="${top+(pt.clef==="bass"?16:pt.clef==="perc"?20:22)}" text-anchor="end" font-family="Noto Music, serif" font-size="${pt.clef==="bass"?18:pt.clef==="perc"?16:26}" fill="var(--ink)">${clefCh}</text>`;
  if(pt.clef==="guitar") s+=`<text x="${xs-12}" y="${top+31}" font-size="6" fill="var(--ink)">8</text>`;
  if(pt.clef!=="perc") s+=`<text x="${xs+3}" y="${top+(pt.clef==="bass"?gap*1+2:0+2)}" font-size="10" fill="var(--ink)">♯</text>`;
  const bottomDia = pt.clef==="bass"? dia(4,2) : dia(2,4); // G2 or E4 bottom line
  if(pt.drums){ for(let b=0;b<per;b++) for(let k=0;k<8;k++){ const x=xs+14+b*bw+k*(bw-14)/8; s+=`<text x="${x}" y="${top-1}" text-anchor="middle" font-size="7" fill="var(--ink)">×</text>`; if(k===0||k===4||k===5) s+=`<ellipse cx="${x}" cy="${top+3.5*gap}" rx="3" ry="2.2" fill="var(--ink)"/>`; if(k===2||k===6) s+=`<ellipse cx="${x}" cy="${top+1.5*gap}" rx="3" ry="2.2" fill="var(--ink)"/>`; } return s; }
  let t=0; const from=s0*4, to=(s0+per)*4;
  pt.notes.forEach(([m,d])=>{ if(t>=from && t<to){ const x=xs+14+((t-from)/4)*bw*(1-14/bw)+ ((t-from)%4===0?0:0); const ms= m==null? [] : (Array.isArray(m)? m : [m]);
      if(!ms.length){ s+=`<rect x="${x-3}" y="${top+gap*1.6}" width="6" height="3" fill="var(--ink)"/>`; }
      ms.forEach(m0=>{ let wm=m0; if(pitch==="written" && (pt.clef==="guitar"||pt.clef==="bass")) wm=m0+12; const sp=spellG(wm); const step=dia(sp.l, sp.o)-bottomDia; const ny=top+4*gap-step*gap/2;
        for(let L=-2; L>=step; L-=2) s+=`<rect x="${x-5}" y="${top+4*gap-L*gap/2}" width="10" height=".8" fill="var(--ink)"/>`;
        for(let L=10; L<=step; L+=2) s+=`<rect x="${x-5}" y="${top+4*gap-L*gap/2}" width="10" height=".8" fill="var(--ink)"/>`;
        const hollow=d>=2; s+=`<ellipse cx="${x}" cy="${ny}" rx="3.4" ry="2.5" transform="rotate(-20 ${x} ${ny})" fill="${hollow?"none":"var(--ink)"}" stroke="var(--ink)" stroke-width="1.1"/>`;
        if(d<4 && !Array.isArray(m)) s+=`<rect x="${x+2.6}" y="${ny-14}" width=".9" height="14" fill="var(--ink)"/>`; if(d===0.5 && !Array.isArray(m)) s+=`<path d="M${x+3.4} ${ny-14} c1 4 5 5 4 9" fill="none" stroke="var(--ink)" stroke-width="1"/>`; });
      if(d===3) s+=`<circle cx="${x+6}" cy="${top+2*gap}" r="1" fill="var(--ink)"/>`;
    } t+=d; });
  return s;
}
function spellG(m){ const pc=mod(m,12), o=Math.floor(m/12)-1; const map={0:[0,0],2:[1,0],4:[2,0],5:[3,0],6:[3,1],7:[4,0],9:[5,0],11:[6,0],1:[0,1],3:[1,1],8:[4,1],10:[5,1]}; const [l]=map[pc]; return {l, o}; }
window.BAND=BAND;
})();
