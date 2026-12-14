/* Bass mode: when your instrument is a bass, the app becomes a bass app.
   Bass course (9 levels + tone and gear), bass neck (4 or 5 strings), scales/arpeggios/neck-notes practice,
   groove and bass-line library with drums or tabla, bass technique studio, bass clef everywhere. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, seg, Log, Look} = App;
const BASS=()=>Inst.isBass();
const NOTE=["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"];

/* ======================= BASS NECK ======================= */
function bassBoard(svg, o){
  const open=Inst.open(); const ns=open.length; const from=o.from||0, to=o.to||12; const W=o.width||(60+(to-from+1)*62), H=26+ns*30+22;
  const L=40, R=W-10; const fx=f=> f<=from? L : L+(f-from)/(to-from+1)*(R-L); const mid=f=> f===0? L-16 : (fx(f-1)+fx(f))/2; const sy=s=>20+(s-1)*30;
  let x=`<rect x="${L}" y="8" width="${R-L}" height="${(ns-1)*30+24}" rx="4" fill="var(--board,#3b2a1f)"/>`;
  [3,5,7,9,15,17].forEach(f=>{ if(f>from&&f<=to) x+=`<circle cx="${mid(f)}" cy="${20+(ns-1)*15}" r="5" fill="rgba(255,255,255,.35)"/>`; }); if(12>from&&12<=to) x+=`<circle cx="${mid(12)}" cy="${20+(ns-1)*15-18}" r="5" fill="rgba(255,255,255,.35)"/><circle cx="${mid(12)}" cy="${20+(ns-1)*15+18}" r="5" fill="rgba(255,255,255,.35)"/>`;
  for(let f=from; f<=to; f++) x+=`<line x1="${fx(f)}" y1="8" x2="${fx(f)}" y2="${(ns-1)*30+32}" stroke="${f===0?"#e8e2d6":"#b9b2a6"}" stroke-width="${f===0?6:2}"/>`;
  for(let s=1;s<=ns;s++) x+=`<line x1="${L-4}" y1="${sy(s)}" x2="${R}" y2="${sy(s)}" stroke="#d8cdb8" stroke-width="${1.6+s*0.7}"/><text x="${L-28}" y="${sy(s)+4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)" font-family="Manrope,sans-serif">${NOTE[open[s-1]%12]}</text>`;
  for(let f=Math.max(1,from); f<=to; f++) if([1,3,5,7,9,12,15,17].includes(f)) x+=`<text x="${mid(f)}" y="${(ns-1)*30+48}" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="Manrope,sans-serif">${f}</text>`;
  (o.marks||[]).forEach(m=>{ const cx=mid(m.f), cy=sy(m.s); const fill= m.cls==="root"? "var(--root,#F2A93B)" : m.cls==="hl"? "#E5534B" : m.cls==="ghost"? "rgba(255,255,255,.25)" : "var(--accent)"; const ink= m.cls==="ghost"? "#fff" : (m.cls==="root"?"#1b1b1b":"#fff");
    x+=`<g${m.id?` data-n="${m.id}"`:""}><circle cx="${cx}" cy="${cy}" r="11.5" fill="${fill}" stroke="rgba(0,0,0,.35)"/>${m.label?`<text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="${String(m.label).length>2?8.5:10.5}" font-weight="800" fill="${ink}" font-family="Manrope,sans-serif">${escH(m.label)}</text>`:""}${m.badge!=null?`<circle cx="${cx+10}" cy="${cy-10}" r="6.5" fill="#16181D"/><text x="${cx+10}" y="${cy-7}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">${m.badge}</text>`:""}</g>`; });
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`); svg.style.minWidth="0"; svg.style.width="100%"; svg.style.height="auto"; svg.innerHTML=x; svg.setAttribute("role","img"); svg.setAttribute("aria-label","Bass neck: "+(o.marks||[]).slice(0,20).map(m=>`${m.label||""} string ${m.s} fret ${m.f}`).join("; "));
  if(o.onTap){ svg.onclick=e=>{ const r=svg.getBoundingClientRect(); const sc=W/r.width; const px=(e.clientX-r.left)*sc, py=(e.clientY-r.top)*sc; const s=Math.max(1,Math.min(ns,Math.round((py-20)/30)+1)); let f=from; for(let k=from;k<=to;k++){ if(px<fx(k)+ (k===0?0:0)){ f=k; break; } f=k; } if(px<L) f=0; else { for(let k=Math.max(1,from);k<=to;k++){ if(px>=fx(k-1)&&px<fx(k)){ f=k; break; } } } o.onTap(s,f); }; }
}
window.bassBoard=bassBoard;
const posOf=(midi, near=5, maxF=14)=>{ const open=Inst.open(); let best=null; open.forEach((om,i)=>{ const f=midi-om; if(f<0||f>maxF) return; const sc=Math.abs(f-near)+(i*0.1); if(!best||sc<best.sc) best={s:i+1,f,sc}; }); return best; };
const nameOf=(m,root)=> Look.get().sargam? SAR[mod(m-root,12)] : spellIn(m,root);
function spellIn(m,root){ try{ const n=scaleInfo(root,"major").notes.find(q=>q.pc===mod(m,12)); if(n) return LETTERS[n.letter]+(n.acc>0?"♯":n.acc<0?"♭":""); }catch(e){} return NOTE[mod(m,12)]; }

/* ======================= BASS SCALES, ARPEGGIOS, NECK NOTES ======================= */
const ARPS=[["maj","Major",[0,4,7,12]],["min","Minor",[0,3,7,12]],["7","Dom 7",[0,4,7,10,12]],["maj7","Maj 7",[0,4,7,11,12]],["m7","Min 7",[0,3,7,10,12]],["m7b5","Min 7♭5",[0,3,6,10,12]],["dim","Dim",[0,3,6,12]],["sus4","Sus 4",[0,5,7,12]]];
const BSEQ=[["updown","Up and down"],["in3","In 3s"],["in4","In 4s"],["thirds","Thirds"],["two","Two octaves"]];
App.screen("bscales", { tab:"play", parent:"play", rebuild:true, title:"Scales and patterns", kicker:"Play · Bass",
  build(b, p){
    let mode=S.get("bsMode","scale"); if(p && /^(scale|arp|neck)/.test(p)) mode=p.split(":")[0];
    const parts=String(p||"").split(":"); if(parts[1]){ ex.root=+parts[1]; store.set("root",ex.root); } if(parts[2]){ if(mode==="arp") S.set("bsArp",parts[2]); else { ex.scale=parts[2]; store.set("scale",ex.scale); } }
    S.set("bsMode",mode);
    b.appendChild(seg([["scale","Scales"],["arp","Arpeggios"],["neck","Notes on the neck"]], mode, v=>{ S.set("bsMode",v); go("bscales",v,{replace:true}); }));
    const inf=()=>scaleInfo(ex.root, ex.scale);
    const cb=h("button",{type:"button", class:"ctxbar"}); const drawCb=()=>{ cb.innerHTML=`<span class="m"><b>${escH(KEYNAMES[ex.root])} ${escH(mode==="arp"? ARPS.find(a=>a[0]===S.get("bsArp","maj"))[1]+" arpeggio" : mode==="neck"? "on the neck" : inf().sc.name.split(" (")[0])}</b><span class="s">Sa = ${escH(INDIAN_SCALE[ex.root])} · tap to change the key${mode==="scale"?" or scale":""}</span></span><span class="chg">Change</span>`; };
    cb.onclick=()=>App.keyPicker({noPos:true, onDone:()=>go("bscales",mode,{replace:true})}); drawCb(); b.appendChild(cb);
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); const bw=h("div",{class:"boardwrap"}); bw.appendChild(svg);
    const lab=chips([["sargam","Sa Re Ga"],["west","C D E"]], Look.get().sargam?"sargam":"west", v=>{ Look.set({sargam:v==="sargam"}); draw(); });
    const bc=card(h2row("On the neck"), lab, bw, h("p",{class:"tiny muted", text: mode==="neck"? "Tap the neck to find every place the note lives." : "Small numbers are fingers: one finger per fret. The orange dot is the root (Sa)."})); b.appendChild(bc);
    if(mode==="neck") return neckMode(b, svg);
    // position chooser: root on the lowest strings
    const open=Inst.open(), ns=open.length; const roots=[]; [ns, ns-1, ns>4? ns-2 : null].filter(Boolean).forEach(s=>{ for(let f=0;f<=12;f++) if(mod(open[s-1]+f-ex.root,12)===0) roots.push({s,f}); });
    let posI=Math.min(S.get("bsPos",0), roots.length-1); if(posI<0) posI=0;
    b.insertBefore(chips(roots.map((r,i)=>[i, `${NOTE[open[r.s-1]%12]} string · fret ${r.f}`]), posI, v=>{ posI=+v; S.set("bsPos",posI); draw(); stop(); }, "scroll"), bc);
    let arp=S.get("bsArp","maj"); if(mode==="arp"){ const kc=card(h2row("Chord type")); kc.appendChild(chips(ARPS.map(a=>[a[0],a[1]]), arp, v=>{ arp=v; S.set("bsArp",v); drawCb(); draw(); stop(); }, ""));
      const qi=scaleInfo(ex.root,"major").notes; const q=["maj","min","min","maj","7","min","m7b5"]; const row=h("div",{style:"display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px"});
      qi.forEach((n,i)=>row.appendChild(h("button",{type:"button", class:"cx", style:"padding:0;min-height:46px;flex-direction:column;display:flex;align-items:center;justify-content:center;line-height:1.15", html:`<b>${LETTERS[n.letter]}${n.acc>0?"♯":n.acc<0?"♭":""}${q[i]==="min"?"m":q[i]==="7"?"7":q[i]==="m7b5"?"ø":""}</b><span style="font-size:10px;color:var(--muted)">${["I","ii","iii","IV","V7","vi","viiø"][i]}</span>`, onclick:()=>{ ex.root=n.pc; arp=q[i]; S.set("bsArp",arp); go("bscales","arp",{replace:true}); }})));
      kc.appendChild(h("span",{class:"lbl2", text:`Chord tones of ${KEYNAMES[ex.root]} major (tap to practise)`})); kc.appendChild(row); b.insertBefore(kc, bc); }
    let seqId=S.get("bsSeq","updown");
    b.appendChild(h("span",{class:"lbl2", text:"Sequence"})); b.appendChild(chips(BSEQ.filter(x=>mode==="scale"||["updown","two"].includes(x[0])), seqId, v=>{ seqId=v; S.set("bsSeq",v); draw(); stop(); }, ""));
    function notes(){ const r=roots[posI]||{s:ns,f:3}; const rootM=open[r.s-1]+r.f; const w0=Math.max(0, r.f-1);
      const pcs= mode==="arp"? ARPS.find(a=>a[0]===arp)[2] : inf().notes.map(n=>mod(n.pc-ex.root,12)).concat([12]);
      const span= seqId==="two"? 24 : 12; const asc=[];
      for(let m=rootM; m<=rootM+span; m++){ const iv=m-rootM; if(!pcs.includes(iv%12===0&&iv>0?12:iv%12) && !(mode==="arp"&&pcs.includes(iv))) continue; if(mode==="arp" && !pcs.includes(iv>12? iv-12 : iv) && !pcs.includes(iv)) continue;
        // place in the box: strings from the root string upward, frets w0..w0+4, else shift
        let pos=null; for(let s=r.s; s>=1; s--){ const f=m-open[s-1]; if(f>=w0 && f<=w0+4){ pos={s,f}; break; } }
        if(!pos) pos=posOf(m, r.f+(m-rootM>12?5:0)); if(pos) asc.push({midi:m, s:pos.s, f:pos.f, finger: pos.f===0? 0 : Math.max(1,Math.min(4,pos.f-w0+1))}); }
      const n=asc.length; let seq=[]; const ud=a=>a.concat(a.slice(0,-1).reverse());
      if(seqId==="updown"||seqId==="two") seq=ud(asc);
      else if(seqId==="in3"||seqId==="in4"){ const k=seqId==="in3"?3:4; for(let i=0;i+k<=n;i++) seq.push(...asc.slice(i,i+k)); const rr=asc.slice().reverse(); for(let i=0;i+k<=n;i++) seq.push(...rr.slice(i,i+k)); }
      else if(seqId==="thirds"){ for(let i=0;i+2<n;i++) seq.push(asc[i],asc[i+2]); const rr=asc.slice().reverse(); for(let i=0;i+2<n;i++) seq.push(rr[i],rr[i+2]); }
      return {asc, seq, w0, rootM}; }
    function draw(hi){ const {asc,w0,rootM}=notes(); const fr=asc.map(x=>x.f); const lo=Math.max(0,Math.min(...fr)-1), hiF=Math.max(...fr)+1;
      bassBoard(svg,{from: lo<=1?0:lo, to: Math.max(hiF, (lo<=1?0:lo)+5), marks: asc.map(x=>({s:x.s, f:x.f, cls: mod(x.midi-ex.root,12)===0? "root" : (hi&&hi.midi===x.midi&&hi.s===x.s?"hl":"note"), label:nameOf(x.midi,ex.root), badge:x.finger})).concat(hi? [{s:hi.s,f:hi.f,cls:"hl",label:nameOf(hi.midi,ex.root)}] : []), onTap:(s,f)=>{ ctx(); play(open[s-1]+f,0,0.6); }}); }
    draw();
    // player
    let tempo=S.get("bsTempo",70), hnd=null, un=null, clean=0; const best=S.get("bsBest",{});
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", html:icon("playf",18), "aria-label":"Play"}); const lb=h("button",{type:"button", class:"pb g"+(S.get("bsLoop",true)?" on":""), html:icon("loop",18,2), "aria-label":"Loop"}); const mb=h("button",{type:"button", class:"pb g"+(S.get("bsMic",false)?" on":""), html:icon("mic",18,2), "aria-label":"Check with the microphone"});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"200", value:String(tempo), "aria-label":"Tempo"}); tm.append(h("span",{text:"Tempo · eighth notes · +5 after 3 clean runs"}), tr); const bp=h("b",{class:"bpm", text:String(tempo)}); pl.append(pb,lb,mb,tm,bp); b.appendChild(pl);
    const stat=h("div"); b.appendChild(stat); const key=()=>[ex.root, mode, mode==="arp"?arp:ex.scale, posI, seqId].join("|");
    const showStat=(r)=>{ stat.innerHTML=""; stat.appendChild(card(h2row("Mic feedback", S.get("bsMic",false)?"on":"turn on the mic button"), h("div",{class:"statrow", html:`<div class="stat"><b style="color:var(--bad)">${r&&r.wrong!=null?r.wrong:"–"}</b><span>wrong or missed</span></div><div class="stat"><b style="color:var(--accent)">${r&&r.even!=null?r.even+" %":"–"}</b><span>evenness</span></div><div class="stat"><b>${best[key()]||"–"}</b><span>best clean bpm</span></div>`}))); };
    showStat(null);
    tr.oninput=()=>{ tempo=+tr.value; bp.textContent=tempo; S.set("bsTempo",tempo); if(hnd) hnd.tempo=tempo; };
    lb.onclick=()=>{ const v=!S.get("bsLoop",true); S.set("bsLoop",v); lb.classList.toggle("on",v); };
    mb.onclick=async()=>{ const v=!S.get("bsMic",false); if(v && !(await Mic.start())) return; S.set("bsMic",v); mb.classList.toggle("on",v); };
    pb.onclick=()=>{ if(hnd){ stop(); return; } const {seq}=notes(); const ev=seq.map((x,i)=>({beat:i*0.5, midi:x.midi, vol:0.6, x})); let heard=[], t0=null; const micOn=S.get("bsMic",false); if(micOn) un=Mic.listen(e=>{ if(e.type==="note") heard.push(e); });
      pb.innerHTML=icon("stop",18);
      hnd=Sound.sched(ev,{tempo, loop:S.get("bsLoop",true), countIn:4, onCountIn:(s,q)=>{ t0=s+4*q; }, onEvent:e=>draw(e.x),
        onLoop:n=>{ let res=null; if(micOn){ res=score(seq, heard, t0, 60/hnd.tempo); heard=[]; showStat(res); } t0=hnd.start+n*(seq.length*0.5)*(60/hnd.tempo); const ok= res? res.clean : true; clean= ok? clean+1 : 0; if(res&&res.clean&&(best[key()]||0)<hnd.tempo){ best[key()]=hnd.tempo; S.set("bsBest",best); }
          if(clean>=3){ clean=0; tempo=Math.min(200,hnd.tempo+5); tr.value=tempo; bp.textContent=tempo; S.set("bsTempo",tempo); toast("Clean ×3: tempo "+tempo); return tempo; } return null; },
        onEnd:()=>{ if(micOn) showStat(score(seq, heard, t0, 60/tempo)); stop(); } }); };
    function score(seq, heard, t0, q){ if(t0==null) return null; let wrong=0; const offs=[]; seq.forEach((x,i)=>{ const exp=t0+i*0.5*q; const m=heard.find(e=>Math.abs(e.start-exp)<Math.max(0.2,q*0.45) && e.midi%12===x.midi%12); if(!m) wrong++; else offs.push(m.start-exp); });
      let even=null; if(offs.length>3){ const a=offs.reduce((x,y)=>x+y,0)/offs.length; const sd=Math.sqrt(offs.reduce((x,y)=>x+(y-a)*(y-a),0)/offs.length); even=Math.max(0,Math.round(100-sd*1000/0.6)); } return {wrong, even, clean: wrong<=1 && (even==null||even>=75)}; }
    function stop(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } pb.innerHTML=icon("playf",18); draw(); }
    App.screens.bscales._stop=stop;
    b.appendChild(h("div",{class:"row2"}, h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.set({sa:ex.root}); Tanpura.on? Tanpura.stop() : Tanpura.start(); }}), btn("Grooves with this key",{icon:"loop", on:()=>{ S.set("bgKey",ex.root); go("bgroove"); }}))); Tanpura.ui();
  },
  onHide(){ const s=App.screens.bscales; if(s._stop) s._stop(); }
});
function neckMode(b, svg){
  let target=S.get("bnTarget",0), found=new Set(); const open=Inst.open();
  const all=()=>{ const r=[]; open.forEach((om,i)=>{ for(let f=0;f<=12;f++) if(mod(om+f,12)===target) r.push(`${i+1}-${f}`); }); return r; };
  const info=h("p",{class:"p"}); b.appendChild(card(h2row("Find every"), chips(NOTE.map((n,i)=>[i,n]), target, v=>{ target=+v; S.set("bnTarget",target); found=new Set(); draw(); }, "scroll"), info, h("div",{class:"row2"}, btn("Show them all",{on:()=>{ all().forEach(k=>found.add(k)); draw(); }}), btn("Random note",{pri:true, icon:"spark", on:()=>{ target=Math.floor(Math.random()*12); S.set("bnTarget",target); found=new Set(); go("bscales","neck",{replace:true}); }})), h("p",{class:"tiny muted", text:"Tip: the same note is 5 frets higher on the next lower string, and an octave is two strings up and two frets higher."})));
  function draw(){ const a=all(); bassBoard(svg,{from:0,to:12, marks:[...found].map(k=>{ const [s,f]=k.split("-").map(Number); return {s,f,cls:"root",label:NOTE[target]}; }), onTap:(s,f)=>{ ctx(); play(open[s-1]+f,0,0.6); const k=`${s}-${f}`; if(mod(open[s-1]+f,12)===target){ found.add(k); if(found.size===a.length){ toast(`All ${a.length} found!`); Log.event("check",{id:"bass-neck", score:1}); } } else toast(`That's ${NOTE[mod(open[s-1]+f,12)]}`,1200); draw(); }});
    info.innerHTML=`Tap every <b>${NOTE[target]}</b> on frets 0–12: <b>${found.size} of ${a.length}</b> found.`; }
  draw();
}

/* ======================= GROOVE AND BASS-LINE LIBRARY ======================= */
const GROOVES=[
 {id:"roots", name:"Roots in quarters", feel:"The foundation: one root per beat, perfectly even.", n:4, beats:4, acc:"drums", tempo:84, pat:[[0,"R"],[1,"R"],[2,"R"],[3,"R"]]},
 {id:"rock8", name:"Rock eighths", feel:"Driving eighth notes on the root: rock and pop energy.", n:8, beats:4, acc:"drums", tempo:96, pat:[0,1,2,3,4,5,6,7].map(i=>[i,"R"])},
 {id:"r5", name:"Root–fifth", feel:"Country, folk, Latin and much film music.", n:4, beats:4, acc:"drums", tempo:88, pat:[[0,"R",2],[2,"5",2]]},
 {id:"r58", name:"Root–fifth–octave", feel:"A singing, moving line that outlines each chord.", n:8, beats:4, acc:"drums", tempo:88, pat:[[0,"R",2],[2,"5",2],[4,"8",2],[6,"5",2]]},
 {id:"disco", name:"Octave disco", feel:"Bouncing octaves on every eighth: dance and disco.", n:8, beats:4, acc:"drums", tempo:112, pat:[0,1,2,3,4,5,6,7].map(i=>[i,i%2?"8":"R"])},
 {id:"approach", name:"Approach notes", feel:"Three roots, then a half step into the next chord.", n:4, beats:4, acc:"drums", tempo:84, pat:[[0,"R"],[1,"R"],[2,"R"],[3,"A"]]},
 {id:"walk", name:"Walking bass", feel:"Jazz and swing: root, chord tones, then an approach note.", n:4, beats:4, acc:"drums", tempo:110, pat:[[0,"R"],[1,"3"],[2,"5"],[3,"A"]]},
 {id:"motown", name:"Melodic pop", feel:"Root, fifth and sixth: a classic singing pop line.", n:8, beats:4, acc:"drums", tempo:96, pat:[[0,"R",3],[3,"5",1],[4,"6",2],[6,"5",2]]},
 {id:"funk", name:"Funk 16ths with ghost notes", feel:"Short notes, octaves, the ♭7 and percussive dead notes (x).", n:16, beats:4, acc:"drums", tempo:92, pat:[[0,"R",2],[3,"x"],[4,"8",1],[6,"R",1],[7,"x"],[10,"5",1],[11,"b7",1],[12,"8",1],[14,"x"]]},
 {id:"reggae", name:"Reggae one-drop", feel:"Leave beat 1 empty; deep, round notes around beat 3.", n:8, beats:4, acc:"drums", tempo:76, pat:[[2,"R",1],[3,"R",1],[4,"5",2],[6,"8",1],[7,"5",1]]},
 {id:"keh", name:"Keherwa bass (tabla)", feel:"Root with the dha on sam, answering the second half of the theka.", n:8, beats:4, acc:"keherwa", tempo:84, pat:[[0,"R",2],[3,"R",1],[4,"5",2],[6,"R",1],[7,"8",1]]},
 {id:"dad", name:"Dadra bass (tabla, 6)", feel:"Root on 1, fifth on 4: the gentle swing of film ballads.", n:6, beats:3, acc:"dadra", tempo:70, pat:[[0,"R",2],[3,"5",2],[5,"R",1]]},
 {id:"ghazal", name:"Ghazal / ballad (6)", feel:"Long, soft notes that leave space for the voice.", n:6, beats:3, acc:"dadra", tempo:60, pat:[[0,"R",3],[3,"5",3]]},
 {id:"bhangra", name:"Bhangra bounce", feel:"Short, bouncing notes and octave jumps with the dhol feel.", n:8, beats:4, acc:"keherwa", tempo:112, pat:[[0,"R",1],[2,"R",1],[3,"8",1],[5,"R",1],[6,"5",1]]},
 {id:"qawwali", name:"Qawwali drive", feel:"Steady, driving eighths with the claps on 2 and 4.", n:8, beats:4, acc:"keherwa", tempo:100, pat:[[0,"R"],[1,"R"],[2,"8"],[3,"R"],[4,"R"],[5,"5"],[6,"8"],[7,"5"]]}
];
const BPROGS=[["I–V–vi–IV",[0,"maj"],[7,"maj"],[9,"min"],[5,"maj"]],["I–vi–IV–V",[0,"maj"],[9,"min"],[5,"maj"],[7,"maj"]],["ii–V–I–I (jazz)",[2,"min"],[7,"maj"],[0,"maj"],[0,"maj"]],["I–IV–V–IV",[0,"maj"],[5,"maj"],[7,"maj"],[5,"maj"]],["i–♭VII–♭VI–♭VII",[9,"min"],[7,"maj"],[5,"maj"],[7,"maj"]],["One chord",[0,"maj"],[0,"maj"],[0,"maj"],[0,"maj"]]];
window.BASS_GROOVES=GROOVES;
function lineFor(G, key, pi){ const ch=BPROGS[pi].slice(1).map(([iv,q])=>[mod(key+iv,12),q]); const ev=[]; const per=G.beats/G.n; const open=Inst.open(); const lowOpen=open[open.length-1];
  ch.forEach(([pc,q],bar)=>{ let R=lowOpen+mod(pc-lowOpen,12); if(R-lowOpen>7) R-=0; const third=q==="min"?3:4; const nx=ch[(bar+1)%ch.length]; let NR=lowOpen+mod(nx[0]-lowOpen,12);
    G.pat.forEach(([slot,tok,len])=>{ let m=R, dead=false; if(tok==="5") m=R+7; else if(tok==="8") m=R+12; else if(tok==="3") m=R+third; else if(tok==="6") m=R+9; else if(tok==="b7") m=R+10; else if(tok==="A") m= NR>R? NR-1 : NR+1; else if(tok==="x"){ dead=true; m=R; }
      ev.push({beat:bar*G.beats+slot*per, midi:m, dur:(len||1)*per, tok, dead, bar, slot, chord:[pc,q]}); }); });
  let last=5; ev.forEach(e=>{ const p=posOf(e.midi, last, 12)||{s:open.length,f:0}; e.s=p.s; e.f=p.f; last=Math.max(2,p.f); }); return {ev, ch}; }
App.screen("bgroove", { tab:"play", parent:"play", rebuild:true, title:p=>{ const g=GROOVES.find(x=>x.id===p); return g? g.name : "Grooves and bass lines"; }, kicker:"Play · Bass",
  build(b, id){
    const G=GROOVES.find(x=>x.id===id);
    if(!G){ b.appendChild(h("p",{class:"p", text:"Fifteen bass-line styles over real progressions, with drums or tabla and the chords. Pick one, choose the key, and play along."}));
      const c=card(); GROOVES.forEach(x=>c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("bgroove",x.id)}, h("span",{class:"t"}, h("b",{text:x.name}), h("span",{text:x.feel})), h("span",{class:"pill", text: x.acc==="drums"? "drums" : TAAL_DEFS[x.acc].name})))); b.appendChild(c); return; }
    let key=S.get("bgKey",Tanpura.sa), pi=S.get("bgProg",0), tempo=S.get("bg-"+G.id,G.tempo), useAcc=S.get("bgAcc",true), useCh=S.get("bgCh",true), hnd=null, un=null, ons=[];
    b.appendChild(h("p",{class:"p", text:G.feel}));
    const tabBox=h("div",{class:"stack", style:"gap:6px"}); b.appendChild(card(h2row("The line","TAB · string and fret"), tabBox));
    const kc=card(h2row("Key and progression"));
    kc.appendChild(chips(Array.from({length:12},(_,k)=>[k,`${KEYNAMES[k].split("/")[0]} · ${INDIAN_SCALE[k]}`]), key, v=>{ key=+v; S.set("bgKey",key); draw(); stop(); }, "scroll"));
    kc.appendChild(chips(BPROGS.map((p,i)=>[i,p[0]]), pi, v=>{ pi=+v; S.set("bgProg",pi); draw(); stop(); }, "")); b.appendChild(kc);
    let L=lineFor(G,key,pi);
    function draw(cur){ L=lineFor(G,key,pi); tabBox.innerHTML=""; const open=Inst.open(), ns=open.length; const wide=(tabBox.clientWidth||340)>520; const per= G.n>=16? (wide?2:1) : (wide?4:2);
      for(let b0=0;b0<4;b0+=per){ const W=340, bw=(W-30)/per, H=22+ns*15+6; let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;color:var(--ink)">`;
        for(let i=0;i<ns;i++) s+=`<line x1="24" x2="${W-4}" y1="${22+i*15}" y2="${22+i*15}" stroke="currentColor" stroke-opacity=".45"/><text x="10" y="${26+i*15}" font-size="9" font-weight="800" fill="var(--muted)" text-anchor="middle">${NOTE[open[i]%12]}</text>`;
        for(let k=0;k<=per;k++) s+=`<line x1="${24+k*bw}" x2="${24+k*bw}" y1="22" y2="${22+(ns-1)*15}" stroke="currentColor" stroke-opacity=".7"/>`;
        for(let k=0;k<per;k++){ const bar=b0+k; const [pc,q]=L.ch[bar]; s+=`<text x="${28+k*bw}" y="13" font-size="10.5" font-weight="800" fill="currentColor">${NOTE[pc]}${q==="min"?"m":""}</text>`;
          L.ev.filter(e=>e.bar===bar).forEach(e=>{ const x=30+k*bw+(e.slot/G.n)*(bw-14), y=22+(e.s-1)*15; const on=cur&&cur===e; s+=`<rect x="${x-3}" y="${y-6}" width="${String(e.f).length>1?15:9}" height="12" rx="3" fill="${on?"var(--accent)":"var(--surface)"}"/><text x="${x}" y="${y+4}" font-size="10.5" font-weight="800" fill="${on?"var(--accent-ink)":e.dead?"var(--muted)":"currentColor"}">${e.dead?"x":e.f}</text>`; }); }
        tabBox.appendChild(h("div",{html:s+"</svg>"})); } }
    draw();
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", html:icon("playf",18), "aria-label":"Play"}); const ab=h("button",{type:"button", class:"pb g"+(useAcc?" on":""), html:icon(G.acc==="drums"?"metro":"drone",18,2), "aria-label":G.acc==="drums"?"Drums":"Tabla"}); const cbn=h("button",{type:"button", class:"pb g"+(useCh?" on":""), html:icon("songs",18,2), "aria-label":"Chords"}); const mb=h("button",{type:"button", class:"pb g", html:icon("mic",18,2), "aria-label":"Check my timing"});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"180", value:String(tempo), "aria-label":"Tempo"}); tm.append(h("span",{text:"Tempo · loops the 4 bars"}), tr); const bp=h("b",{class:"bpm", text:String(tempo)}); pl.append(pb,ab,cbn,mb,tm,bp); b.appendChild(pl);
    const graph=h("div",{class:"timing"}); const fb=h("p",{class:"p", text:"Turn on the mic to see how tightly you lock with the groove."}); b.appendChild(card(h2row("Your timing","mic"), graph, fb));
    tr.oninput=()=>{ tempo=+tr.value; bp.textContent=tempo; S.set("bg-"+G.id,tempo); if(hnd) hnd.tempo=tempo; };
    ab.onclick=()=>{ useAcc=!useAcc; S.set("bgAcc",useAcc); ab.classList.toggle("on",useAcc); }; cbn.onclick=()=>{ useCh=!useCh; S.set("bgCh",useCh); cbn.classList.toggle("on",useCh); };
    mb.onclick=async()=>{ if(!Mic.on){ if(await Mic.start()) mb.classList.add("on"); } else { Mic.stop(); mb.classList.remove("on"); } };
    pb.onclick=()=>{ if(hnd){ stop(); return; } pb.innerHTML=icon("stop",18); const len=G.beats*4; const ev=L.ev.map(e=>e.dead? {beat:e.beat, e, dead:true} : {beat:e.beat, midi:e.midi, vol:0.65, e});
      if(useCh) L.ch.forEach(([pc,q],bar)=>{ const ms=[pc+48,(pc+(q==="min"?3:4))%12+60,(pc+7)%12+60].sort((a,b)=>a-b); ev.push({beat:bar*G.beats, comp:ms}); if(G.beats===4) ev.push({beat:bar*4+2, comp:ms}); });
      if(useAcc && G.acc==="drums") for(let bar=0;bar<4;bar++) for(let k=0;k<G.beats*2;k++){ const beat=bar*G.beats+k*0.5; ev.push({beat, drum:"hat"}); if(k===0||k===4||(G.id==="funk"&&k===3)) ev.push({beat, drum:"kick"}); if(k===2||k===6) ev.push({beat, drum:"snare"}); }
      if(Mic.on){ ons=[]; un=Mic.listen(e=>{ if(e.type==="onset") ons.push(e.t); }); }
      hnd=Sound.sched(ev,{tempo, loop:true, countIn:Math.round(G.beats), click:!(useAcc), length:len, beatsPerBar:G.beats,
        onCountIn:(s,q)=>{ if(useAcc && G.acc!=="drums"){ Taal.set({id:G.acc, bpm:Math.round(tempo*2)}); setTimeout(()=>Taal.start(), Math.max(0,(s+Math.round(G.beats)*q-ctx().currentTime)*1000-60)); } },
        onEvent:(x,when)=>{ if(x.drum) Sound.Kit.hit(x.drum, when, 0.55); else if(x.comp) x.comp.forEach((m,i)=>Guitar.playDirect("electric", m, Math.max(0,when-ctx().currentTime)+i*0.012, 0.13)); else if(x.dead){ Sound.Kit.hit("hat", when, 0.25); Sound.toneAt(x.e.midi+12, when, 0.08, 0.06, "triangle"); } if(x.e) draw(x.e); },
        onLoop:(n)=>{ if(!Mic.on) return null; const q=60/hnd.tempo; const start=hnd.start+(n-1)*len*q; const res=L.ev.map(e=>{ const exp=start+e.beat*q; let bst=null; ons.forEach(x=>{ if(bst==null||Math.abs(x-exp)<Math.abs(bst-exp)) bst=x; }); return bst==null||Math.abs(bst-exp)>0.15? null : bst-exp; }); ons=ons.filter(x=>x>start+len*q-0.3);
          Lessons.drawTiming(graph, res.slice(0,32)); const ok=res.filter(d=>d!=null&&Math.abs(d)<0.05).length; const pct=Math.round(ok/Math.max(1,res.length)*100); fb.textContent=`${pct} % of notes within 50 ms.`+(pct<70?" Listen to the kick (or the tabla's dha) and land with it.":""); Log.event("strum",{id:"b-"+G.id, pct, bpm:hnd.tempo}); return null; } }); };
    function stop(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } Taal.stop(); pb.innerHTML=icon("playf",18); draw(); }
    App.screens.bgroove._stop=stop;
    const i=GROOVES.indexOf(G); b.appendChild(btn("Next groove: "+GROOVES[(i+1)%GROOVES.length].name,{icon:"chev", on:()=>go("bgroove",GROOVES[(i+1)%GROOVES.length].id,{replace:true})}));
  },
  onHide(){ const s=App.screens.bgroove; if(s._stop) s._stop(); }
});

/* ======================= BASS TECHNIQUE STUDIO ======================= */
const lowS=()=>Inst.open().length;  // string number of the lowest string
const BT={
 twofinger:{t:"Two-finger alternation", tempo:72, how:"Alternate index (i) and middle (m) strictly, even across strings. Rest each finger on the next string after plucking.", tips:["Keep the plucking hand relaxed","Same volume from both fingers"], seq:()=>{ const s=lowS()-1; return [0,0,0,0,2,2,2,2].map((f,i)=>({s: i<4? s : s-1, f, lab:i%2?"m":"i"})); }},
 rake:{t:"Raking across strings", tempo:66, how:"Moving to a thicker string, let the same finger fall onto it (rake) instead of alternating.", tips:["Let the finger rest on the next string","Move the thumb anchor with you"], seq:()=>{ const n=lowS(); return [[1,2],[2,2],[3,2],[4,0],[3,2],[2,2],[1,2],[2,4]].map(([s,f],i)=>({s:Math.min(n,s), f, lab: i>=1&&i<=3? "rake" : i%2?"m":"i"})); }},
 chrom:{t:"1-2-3-4 warm-up", tempo:70, how:"One finger per fret: frets 1-2-3-4 on each string, up and back. Keep fingers close to the neck.", tips:["Leave fingers down until needed","Thumb behind the middle finger"], seq:()=>{ const n=lowS(); const out=[]; for(let s=n;s>=1;s--) [1,2,3,4].forEach(f=>out.push({s,f,lab:String(f)})); return out; }},
 mute:{t:"Muting and note length", tempo:80, how:"Play short notes: release pressure (don't lift off) right after each pluck, so the note stops on time.", tips:["Silence is part of the groove","Spare fingers rest on other strings"], seq:()=>{ const s=lowS()-1; return [3,null,3,null,5,null,5,3].map((f,i)=>f==null? {rest:true} : {s, f, lab:"short"}); }},
 ghost:{t:"Dead (ghost) notes", tempo:84, how:"Touch the string lightly with the fretting hand and pluck: a percussive click (x) between real notes.", tips:["Don't press the string down","Keep the x as loud as a hi-hat, not more"], seq:()=>{ const s=lowS(); return [{f:3},{x:1},{f:3},{x:1},{f:5},{x:1},{f:3},{f:5,s:s-1}].map(o=>o.x? {s, f:3, dead:true, lab:"x"} : {s:o.s||s, f:o.f, lab:"i"}); }},
 octaves:{t:"Octave shape", tempo:84, how:"Root with finger 1, octave two strings up and two frets higher with finger 3 or 4. Mute the string in between.", tips:["Index finger mutes the middle string","Pluck the octave with m"], seq:()=>{ const s=lowS(); return [0,1,0,1,0,1,0,1].map((k,i)=>({s: k? s-2 : s, f: (i<4?3:5)+(k?2:0), lab:k?"8":"R"})); }},
 pick:{t:"Pick: down and up", tempo:96, how:"Alternate down (⊓) and up (V) strokes on eighth notes. Small motions from the wrist.", tips:["Anchor lightly on the bridge","Try all-downstrokes for punch"], seq:()=>{ const s=lowS()-1; return [0,0,0,0,3,3,5,5].map((f,i)=>({s, f, lab:i%2?"V":"⊓"})); }},
 slap:{t:"Slap and pop", tempo:76, style:"bslap", how:"Thumb (T) bounces off the low string; index pops (P) the octave two strings up. Then add a dead note.", tips:["Slap near the end of the neck","Pop by hooking, not pulling hard"], seq:()=>{ const s=lowS(); return [{s,f:0,lab:"T"},{s:s-2,f:2,lab:"P"},{s,f:0,lab:"T"},{s,f:3,dead:true,lab:"x"},{s,f:3,lab:"T"},{s:s-2,f:5,lab:"P"},{s,f:5,lab:"T"},{s:s-2,f:7,lab:"P"}]; }},
 legato:{t:"Hammer-ons and slides", tempo:70, how:"Pluck fret 5, hammer fret 7 (H) without plucking; then slide 7 → 9 (S) keeping pressure.", tips:["Hammer with the fingertip, firmly","Keep pressure through the slide"], seq:()=>{ const s=lowS()-1; return [{s,f:5,lab:"i"},{s,f:7,lab:"H",soft:true},{s,f:5,lab:"m"},{s,f:7,lab:"H",soft:true},{s,f:7,lab:"i"},{s,f:9,lab:"S",soft:true},{s,f:7,lab:"m"},{s,f:5,lab:"S",soft:true}]; }},
 harm:{t:"Harmonics at 12, 7 and 5", tempo:60, how:"Touch the string right above the fret wire (don't press) and pluck: bell-like tones.", tips:["Touch exactly over the fret","Pluck near the bridge for clarity"], seq:()=>{ const s=lowS()-1; return [12,7,5,12].map(f=>({s, f, harm:f, lab:"◇"})); }}
};
App.screen("btech", { tab:"play", parent:"play", rebuild:true, title:p=>BT[p]? BT[p].t : "Bass technique", kicker:"Play · Bass technique",
  build(b, id){
    if(!BT[id]){ b.appendChild(h("p",{class:"p", text:"Ten bass techniques. Each shows the notes on the neck with the finger to use, plays the pattern in a loop with a speed trainer, and checks your timing with the mic."})); const c=card(); Object.keys(BT).forEach(k=>c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("btech",k)}, h("span",{class:"t"}, h("b",{text:BT[k].t}), h("span",{text:BT[k].how}))))); b.appendChild(c); b.appendChild(btn("Read: plucking, picking and muting",{icon:"book", on:()=>go("guide","g-b-hands")})); return; }
    const T=BT[id]; const seq=T.seq(); const open=Inst.open();
    b.appendChild(h("p",{class:"p", text:T.how})); b.appendChild(h("div",{class:"chipset", html:T.tips.map(t=>`<span class="pill">${escH(t)}</span>`).join("")}));
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); const bw=h("div",{class:"boardwrap"}); bw.appendChild(svg); const cap=h("b",{style:"font-size:18px;text-align:center"}); b.appendChild(card(bw, cap));
    const fr=seq.filter(x=>!x.rest).map(x=>x.f); const from=Math.max(0,Math.min(...fr)-1), to=Math.max(from+5,Math.max(...fr)+1);
    const draw=(k)=>{ const notes=seq.map((x,i)=>({x,i})).filter(o=>!o.x.rest); bassBoard(svg,{from: from<=1?0:from, to, marks: notes.map(({x,i})=>({s:x.s, f:x.f, cls: i===k? "hl" : x.dead? "ghost" : "note", label:x.lab})).filter((m,j,arr)=>arr.findIndex(q=>q.s===m.s&&q.f===m.f&&q.cls!=="hl")===j || m.cls==="hl")}); cap.textContent= k!=null&&seq[k]? (seq[k].rest? "rest" : seq[k].lab) : " "; };
    draw(null);
    let tempo=S.get("bt-"+id,T.tempo), hnd=null, un=null, ons=[], clean=0;
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", html:icon("playf",18), "aria-label":"Play"}); const mb=h("button",{type:"button", class:"pb g", html:icon("mic",18,2), "aria-label":"Check my timing"});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"200", value:String(tempo), "aria-label":"Tempo"}); tm.append(h("span",{text:"Tempo · eighths · +5 after 3 even loops"}), tr); const bp=h("b",{class:"bpm", text:String(tempo)}); pl.append(pb,mb,tm,bp); b.appendChild(pl);
    const graph=h("div",{class:"timing"}); const fb=h("p",{class:"p", text:"Turn on the mic to check evenness."}); b.appendChild(card(h2row("Your timing","mic"), graph, fb));
    tr.oninput=()=>{ tempo=+tr.value; bp.textContent=tempo; S.set("bt-"+id,tempo); if(hnd) hnd.tempo=tempo; };
    mb.onclick=async()=>{ if(!Mic.on){ if(await Mic.start()) mb.classList.add("on"); } else { Mic.stop(); mb.classList.remove("on"); } };
    pb.onclick=()=>{ if(hnd){ stop(); return; } pb.innerHTML=icon("stop",18); const ev=seq.map((x,i)=>({beat:i*0.5, i, x})); const len=seq.length*0.5; if(Mic.on){ ons=[]; un=Mic.listen(e=>{ if(e.type==="onset") ons.push(e.t); }); }
      hnd=Sound.sched(ev,{tempo, loop:true, countIn:4, length:len, onEvent:(e,when)=>{ const x=e.x; draw(e.i); if(x.rest) return; const m=open[x.s-1]+x.f; const dt=Math.max(0,when-ctx().currentTime);
          if(x.harm) Sound.toneAt(open[x.s-1]+({12:12,7:19,5:24})[x.harm], when, 0.22, 1.6, "sine"); else if(x.dead){ Sound.Kit.hit("hat", when, 0.3); } else if(T.style) Guitar.playDirect(T.style, m, dt, 0.7); else play(m, dt, x.soft?0.35:0.65); },
        onLoop:(n)=>{ if(!Mic.on){ clean++; } else { const q=60/hnd.tempo; const start=hnd.start+(n-1)*len*q; const res=seq.map((x,i)=>{ if(x.rest||x.soft) return undefined; const exp=start+i*0.5*q; let bst=null; ons.forEach(o=>{ if(bst==null||Math.abs(o-exp)<Math.abs(bst-exp)) bst=o; }); return bst==null||Math.abs(bst-exp)>0.15? null : bst-exp; }).filter(v=>v!==undefined); ons=ons.filter(o=>o>start+len*q-0.3);
            Lessons.drawTiming(graph,res); const ok=res.filter(d=>d!=null&&Math.abs(d)<0.05).length; const pct=Math.round(ok/Math.max(1,res.length)*100); fb.textContent=`${pct} % of notes within 50 ms.`; clean= pct>=80? clean+1 : 0; Log.event("routine",{id:"b-"+id, pct, bpm:hnd.tempo}); }
          if(clean>=3){ clean=0; tempo=Math.min(200,hnd.tempo+5); tr.value=tempo; bp.textContent=tempo; S.set("bt-"+id,tempo); toast("Tempo "+tempo); return tempo; } return null; } }); };
    function stop(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } pb.innerHTML=icon("playf",18); draw(null); }
    App.screens.btech._stop=stop;
    const keys=Object.keys(BT); const nx=keys[(keys.indexOf(id)+1)%keys.length]; b.appendChild(btn("Next: "+BT[nx].t,{icon:"chev", on:()=>go("btech",nx,{replace:true})}));
  },
  onHide(){ const s=App.screens.btech; if(s._stop) s._stop(); }
});

/* ======================= BASS COURSE ======================= */
const L=(id,t,g,sec,goR,chk)=>{ const o={id,t,g:[g]}; if(sec) o.sec=sec; if(goR) o.go=goR; if(chk) o.chk=chk; return o; };
const S_=(...items)=>({type:"self", items});
const BASS_COURSE=[
 {lv:0, t:"Start here", d:"Your bass, tuning, posture and both hands.", L:[
  L("b0-1","How the bass works in a band","g-b-start","g-b-parts",["band",null,"Hear the band, then just the bass"],S_("I know what the bass does in a band","I found Today, Learn, Play, Songs and Tools")),
  L("b0-2","Tuning your bass","g-b-start","g-b-tune",["tuner",null,"Open the bass tuner"],{type:"tune"}),
  L("b0-3","Posture and both hands","g-b-start","g-b-posture",["btech","twofinger","See the plucking hand"],S_("Strap set so the bass sits at the same height sitting and standing","Thumb anchored on the pickup or E string","Fingertips just behind the fret")),
  L("b0-4","Four or five strings","g-b-start","g-b-5string",["settings",null,"Choose 4 or 5 strings"],S_("I know the open strings of my bass")),
  L("b0-5","Strings, setup and care","g-gear",null,null,S_("I know when to change strings","I wipe the strings after playing"))]},
 {lv:1, t:"Foundations", d:"Bass clef, counting, first notes and roots.", L:[
  L("b1-1","Notes in the bass clef","g-b-read","g-b-clef",["sight",null,"Daily reading in bass clef"],{type:"quiz", gen:"bassstaff", n:8}),
  L("b1-2","Note values and counting","g-rhythm",null,["metronome",null,"Count with the metronome"],{type:"clap", pattern:"q q h | q q q q", tempo:72}),
  L("b1-3","Open strings and first notes","g-b-neck","g-b-notes",["bscales","neck","Notes on the neck"],{type:"micnotes", pool:[28,29,31,33,35,36,38,40,41,43], n:6}),
  L("b1-4","Roots of the chords","g-b-harm","g-b-roots",["bgroove","roots","Roots in quarters"],{type:"micnotes", pool:[28,31,33,36,38,40], n:6}),
  L("b1-5","A steady quarter-note pulse","g-b-groove","g-b-pocket",["bgroove","roots","Play roots with the drums"],{type:"timing", tempo:80, notes:16, sub:1}),
  L("b1-6","Muting basics","g-b-hands","g-b-mute",["btech","mute","Muting and note length"],S_("Notes stop exactly when I want","Unplayed strings stay silent")),
  L("b1-7","Your first bass line from notation","g-b-read","g-b-rhythm",["sight",null,"One-take sight-reading"],S_("I read a 4-bar line in bass clef","I counted while playing"))]},
 {lv:2, t:"Plucking hand", d:"Two fingers, raking, pick, muting, ghost notes, first slap.", L:[
  L("b2-1","Two-finger alternation","g-b-hands","g-b-twofinger",["btech","twofinger","Two-finger routine"],{type:"timing", tempo:72, notes:16, sub:2}),
  L("b2-2","Raking and string crossing","g-b-hands","g-b-rake",["btech","rake","Raking routine"],S_("I rake to a thicker string with the same finger","My thumb anchor moves with me")),
  L("b2-3","Playing with a pick","g-b-hands","g-b-pick",["btech","pick","Pick routine"],{type:"timing", tempo:90, notes:16, sub:2}),
  L("b2-4","Chromatic warm-up, one finger per fret","g-b-hands","g-b-ofpf",["btech","chrom","1-2-3-4 warm-up"],S_("I play 1-2-3-4 on every string, up and back, evenly")),
  L("b2-5","Dead notes and ghost notes","g-b-groove","g-b-funk",["btech","ghost","Dead-note routine"],S_("My dead notes click without a pitch")),
  L("b2-6","First slap and pop","g-b-adv","g-b-slap",["btech","slap","Slap and pop"],S_("I can slap the open low string","I can pop the octave two strings up"))]},
 {lv:3, t:"Reading bass", d:"Ledger lines, rhythms, TAB and charts.", L:[
  L("b3-1","Ledger lines above and below","g-b-read","g-b-ledger",null,{type:"quiz", gen:"bassstaff", n:10}),
  L("b3-2","Eighths, dots and ties","g-rhythm2",null,["sight",null,"Rhythm reading"],{type:"clap", pattern:"q. e q q | e e q h", tempo:76}),
  L("b3-3","Syncopation for bass","g-b-read","g-b-rhythm",["sight",null,"Rhythm reading level 4"],{type:"clap", pattern:"e q e q q | q e e h", tempo:76}),
  L("b3-4","Bass TAB, chord charts and number charts","g-b-read","g-b-tab",["bgroove","r5","See a line in TAB"],S_("I can read bass TAB with its rhythm","I can build a root line from a chord chart")),
  L("b3-5","Daily sight-reading","g-sight",null,["sight",null,"Daily reading"],S_("I did the daily one-take piece 5 days this week"))]},
 {lv:4, t:"The neck and scales", d:"Notes, boxes, minor, pentatonic and modes.", L:[
  L("b4-1","Notes on the E and A strings","g-b-neck","g-b-notes",["bscales","neck","Find the notes"],{type:"quiz", gen:"bassfret", n:8}),
  L("b4-2","Octaves and fifths","g-b-neck","g-b-notes",["btech","octaves","Octave shape"],S_("I can find the octave and fifth of any root")),
  L("b4-3","The major scale box","g-b-neck","g-b-major",["bscales","scale:0:major","Major scale box"],{type:"timing", tempo:70, notes:15, sub:2}),
  L("b4-4","Minor scale and Dorian","g-b-neck","g-b-minor",["bscales","scale:9:minor","Minor scale box"],S_("I play the minor box up and down evenly","I know how Dorian differs from minor")),
  L("b4-5","Pentatonic and blues","g-b-neck","g-b-penta",["bscales","scale:9:minpent","Minor pentatonic"],S_("I play both pentatonics in two keys")),
  L("b4-6","Modes and ragas on bass","g-b-neck","g-b-modes",["drone","","Play over the tanpura"],S_("I played Mixolydian and Dorian over a drone"))]},
 {lv:5, t:"Harmony for bass", d:"Chord tones, root–fifth, approach notes and walking.", L:[
  L("b5-1","Intervals for bass","g-intervals",null,["ear","intervals","Interval ear training"],{type:"quiz", gen:"intervals", n:6}),
  L("b5-2","Chord tones and arpeggios","g-b-harm","g-b-arp",["bscales","arp","Arpeggios"],{type:"quiz", gen:"chordTones", n:5}),
  L("b5-3","Root–fifth and root–octave lines","g-b-harm","g-b-r5",["bgroove","r58","Root–fifth–octave"],{type:"timing", tempo:84, notes:16, sub:1}),
  L("b5-4","Approach notes","g-b-harm","g-b-approach",["bgroove","approach","Approach notes"],S_("I approach each new root by a half step")),
  L("b5-5","Walking bass basics","g-b-harm","g-b-walk",["bgroove","walk","Walking bass"],S_("I walk a ii–V–I with one note per beat")),
  L("b5-6","Chords of a key and progressions","g-circle",null,["bgroove",null,"Grooves over progressions"],{type:"quiz", gen:"chordsInKey", n:5}),
  L("b5-7","Following a singer's scale","g-b-band","g-b-singer",["transpose",null,"Transpose for a singer"],S_("I can move a bass line to any Safed or Kali scale"))]},
 {lv:6, t:"Groove and styles", d:"Pocket, rock, funk, reggae, tabla grooves, Bollywood.", L:[
  L("b6-1","Playing in the pocket","g-b-groove","g-b-pocket",["bgroove","rock8","Rock eighths"],{type:"timing", tempo:90, notes:16, sub:2}),
  L("b6-2","Rock and pop lines","g-b-groove","g-b-rock",["bgroove","motown","Melodic pop"],S_("I played rock eighths and a melodic pop line with drums")),
  L("b6-3","Funk 16ths and ghost notes","g-b-groove","g-b-funk",["bgroove","funk","Funk groove"],S_("I played the funk groove at 80 bpm with clear dead notes")),
  L("b6-4","Reggae and Latin feel","g-b-groove","g-b-reggae",["bgroove","reggae","Reggae one-drop"],S_("I left beat 1 empty in the one-drop")),
  L("b6-5","Keherwa and Dadra bass with tabla","g-b-groove","g-b-indian",["bgroove","keh","Keherwa bass"],{type:"timing", tempo:84, notes:16, sub:2}),
  L("b6-6","Bollywood bass styles","g-b-groove","g-b-film",["bgroove","bhangra","Bhangra and qawwali grooves"],S_("I played a ballad, a bhangra and a qawwali groove")),
  L("b6-7","Songs in bass clef","g-b-read",null,["songs",null,"Play-along in bass clef"],S_("I took one song through the five stages"))]},
 {lv:7, t:"Playing in a band", d:"Locking with drums and tabla, charts, fills.", L:[
  L("b7-1","Locking with the kick and the tabla","g-b-band","g-b-kick",["bgroove","keh","Lock with the tabla"],S_("I can hear and match the kick or the dha")),
  L("b7-2","Charts, counting and road maps","g-b-band","g-b-charts",null,S_("I marked the form of a song","I count rests without losing my place")),
  L("b7-3","Your part in the band score","g-score","g-score-sync",["band","rehearse","Rehearse the bass part"],S_("I rehearsed the bass part from letter B")),
  L("b7-4","Fills and transitions","g-b-band","g-b-fills",["bgroove","approach","Approach-note fills"],S_("My fills land on the next root on beat 1")),
  L("b7-5","Your bass tone for the band","g-tonegear","g-tg-bass",["rig","preset:bassrock","Bass rigs"],S_("I made a clean and a driven bass sound"))]},
 {lv:8, t:"Advanced bass", d:"Slap, harmonics, fretless, 5-string, melody.", L:[
  L("b8-1","Slap and pop in depth","g-b-adv","g-b-slap",["btech","slap","Slap routine"],S_("Thumb, pop and dead note in time at 80 bpm")),
  L("b8-2","Harmonics and chords on bass","g-b-adv","g-b-harmonics",["btech","harm","Harmonics"],S_("I play clear harmonics at 12, 7 and 5")),
  L("b8-3","Fretless, slides and meend","g-b-adv","g-b-fretless",["btech","legato","Hammer-ons and slides"],S_("My slides keep pressure to the target note")),
  L("b8-4","The 5-string and the low B","g-b-start","g-b-5string",null,S_("I can use the low B to stay in one position")),
  L("b8-5","Melody and soloing on bass","g-b-adv","g-b-solo",["raga",null,"Improvise over a drone"],S_("I played a melody an octave down","I improvised for 2 minutes over the tanpura")),
  L("b8-6","Practice and progress","g-practice",null,["progress",null,"Your progress"],S_("I practice daily and do the weekly review"))]}
];
BASS_COURSE.push(window.GEAR_LEVEL);
window.BASS_COURSE=BASS_COURSE;
const GUITAR_COURSE=window.COURSE; window.GUITAR_COURSE=GUITAR_COURSE;
Object.defineProperty(window,"COURSE",{configurable:true, get(){ return BASS()? BASS_COURSE : GUITAR_COURSE; }});
if(BASS()){ window.LEARN_FILTERS=[["all","All"],["rh","Plucking hand"],["reading","Reading"],["scales","Scales"],["harm","Harmony"],["groove","Groove"],["band","Band"],["gear","Tone & gear"]]; window.LEARN_FMAP={rh:[2], reading:[1,3], scales:[4], harm:[5], groove:[6], band:[7], gear:[9]}; }

/* quiz generators for bass */
const G2=Lessons.GEN; const rnd=a=>a[Math.floor(Math.random()*a.length)];
const mc=(q,right,wrongs,extra={})=>{ const o=[right].concat(wrongs.filter(w=>w!==right).sort(()=>Math.random()-0.5).slice(0,3)).sort(()=>Math.random()-0.5); return Object.assign({q,o,a:o.indexOf(right)},extra); };
G2.bassstaff=function(){ const pool=[["G",2],["A",2],["B",2],["C",3],["D",3],["E",3],["F",3],["G",3],["A",3],["E",2],["F",2],["B",3],["C",4],["D",4]]; const [Lt,o]=rnd(pool); let svg=""; try{ svg=scoreSVG({notes:`w:${Lt}${o} |`,time:"4/4"},{hideTime:true, clef:"bass"}).svg.outerHTML; }catch(e){} return mc("What is this note (bass clef)?", Lt, ["C","D","E","F","G","A","B"], {svg, listen:()=>play(NATPC[LETTERS.indexOf(Lt)]+12*(o+1)-12,0,0.7)}); };
G2.bassfret=function(){ const open=Inst.open(); const s=rnd([open.length, open.length-1]); const f=Math.floor(Math.random()*12)+1; const m=open[s-1]+f; return mc(`What note is the ${NOTE[open[s-1]%12]} string, fret ${f}?`, NOTE[m%12], NOTE.slice(), {listen:()=>play(m,0,0.7)}); };

/* ======================= switch the app to bass ======================= */
if(BASS()){
  // Play hub: bass tiles
  const ph=App.screens.play; ph.build=function(b){ const T=App.tile;
    b.appendChild(card(h2row("Tuner","bass"), h("p",{class:"p", text:`Tune ${Inst.open().slice().reverse().map(m=>NOTE[m%12]).join(" ")} with the needle tuner.`}), btn("Open the tuner",{pri:true, icon:"tuner", on:()=>go("tuner")})));
    b.appendChild(h("div",{class:"tiles"},
      T("play","Scales and patterns","Boxes, arpeggios, notes on the neck",()=>go("bscales")),
      T("loop","Grooves and bass lines","15 styles with drums or tabla",()=>go("bgroove")),
      T("hand","Bass technique","Two fingers, raking, slap, ghost notes",()=>go("btech")),
      T("bolt","My rig","Bass amps, cabinets and pedals",()=>go("rig")),
      T("sight","Daily reading","Bass clef, one take",()=>go("sight")),
      T("ear","Ear training","Intervals, call and response",()=>go("ear")),
      T("people","Band score","Play the bass part with the band",()=>go("band")),
      T("drone","Tanpura and taal","Play over Sa with the tabla",()=>go("drone")),
      T("circle","Circle of fifths","Keys and chords",()=>go("circle")))); };
  // routes that make sense only for guitar go to the bass versions
  const redirect={scales:"bscales", chords:"bscales", routine:"btech", technique:"btech", strum:"bgroove", drills:"bscales"};
  App.redirect=(n,p)=>{ if(!redirect[n]) return null; const pp= n==="chords"? "arp" : n==="drills"? "neck" : (n==="technique"||n==="routine"||n==="strum")? (BT[p]? p : null) : (n==="scales"? "scale" : p); return [redirect[n], pp]; };
  // Today plan
  Today.plan=function(){ const day=Log.day(); const seed=[...day].reduce((a,c)=>a+c.charCodeAt(0),0)+S.get("planSet",0); const order=[0,7,2,9,4,11,5,10,3,8,1,6]; const kd=order[seed%12];
    const tk=Object.keys(BT)[seed%Object.keys(BT).length], gk=GROOVES[seed%GROOVES.length]; const items=[];
    items.push({key:"tune", t:"Tune your bass", why:"low strings settle slowly: pluck, wait, read", min:2, open:()=>go("tuner"), go:["tuner"]});
    items.push({key:"rh", t:"Technique: "+BT[tk].t, why:"evenness first, then speed", min:5, open:()=>go("btech",tk), go:["btech",tk]});
    items.push({key:"scale", t:`Key focus: ${KEYNAMES[kd]} major box`, why:"one finger per fret, in 3s", min:6, open:()=>{ ex.root=kd; ex.scale="major"; S.set("bsSeq","in3"); go("bscales","scale"); }});
    const due=Lessons.LS.due()[0], sug=Lessons.LS.suggested(), l=due||sug; items.push({key:"lesson:"+l.id, t:(due?"Review: ":"Lesson: ")+l.t, why:"Level "+l.lv, min:10, open:()=>go("lesson",l.id), go:["lesson",l.id]});
    items.push({key:"read", t:"Daily reading in bass clef", why:"one take each, new every day", min:4, open:()=>go("sight"), go:["sight"]});
    items.push({key:"groove", t:"Groove: "+gk.name, why:"lock with the drums or tabla", min:6, open:()=>go("bgroove",gk.id), go:["bgroove",gk.id]});
    (S.get("planAdds",[])||[]).filter(a=>a.day===day && a.kind==="exercise").forEach(a=>items.push({key:"ex:"+a.t, t:a.t, why:a.why||"from your review", min:a.min||5, open:()=>go(a.route||"today", a.param), go:[a.route||"today", a.param]}));
    return items; };
  // tools hub: rig tile already there; songs: bass clef play-along list instead of the guitar coach
  const sg=App.screens.songs; delete sg.legacy; sg.build=function(b){ b.appendChild(h("p",{class:"p", text:"Play any song in bass clef, an octave down from the melody: a great way to practise reading. Five stages from listening to performing."}));
    const c=card(h2row("Song library")); SC_LIB.forEach(d=>c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("playalong","lib-"+d.id)}, h("span",{class:"t"}, h("b",{text:d.title}), h("span",{text:`${d.by} · ${d.time} · level ${d.level}`})), icon("chev",16,2)))); b.appendChild(c);
    const mine=nbSongs(); if(mine.length){ const m=card(h2row("Your songs")); mine.slice(0,12).forEach(s=>m.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("playalong",s.id)}, h("span",{class:"t"}, h("b",{text:s.title})), icon("chev",16,2)))); b.appendChild(m); }
    b.appendChild(btn("Band score: play the bass part",{icon:"people", on:()=>go("band")})); };
  sg.show=function(){};
  document.documentElement.classList.add("bassmode");
}
})();
