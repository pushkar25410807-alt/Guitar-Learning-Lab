/* Strumming library (film, folk and Indian taal patterns with progressions and tabla) and the raga studio
   (notes on the neck, aroh/avroh/pakad, tanpura and taal, call and response, improvising with mic feedback). */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, seg, bar, Log} = App;

/* ======================= STRUMMING LIBRARY ======================= */
/* strokes: D down, U up, X chuck (muted hit), B bass note, A arpeggio note, . swing without touching */
const PATTERNS = [
 {id:"keh", name:"Keherwa: the universal film strum", feel:"Bright, moving. Most film and pop songs in 4.", taal:"keherwa", slots:"D.DU.UDU", beats:4, tempo:84, acc:[0,4]},
 {id:"kehx", name:"Keherwa with chucks", feel:"Punchy and percussive: the chuck lands where the tabla's 'na' falls.", taal:"keherwa", slots:"D.XU.UXU", beats:4, tempo:88, acc:[0,4]},
 {id:"dad", name:"Dadra ballad (6)", feel:"Gentle sway for romantic songs and ghazals in 6.", taal:"dadra", slots:"D.DUDU", beats:3, tempo:70, acc:[0,3]},
 {id:"dad2", name:"Dadra waltz", feel:"Lilting three-feel, accent on 1 and 4.", taal:"dadra", slots:"DDUDDU", beats:3, tempo:76, acc:[0,3]},
 {id:"ghz", name:"Ghazal arpeggio (fingers)", feel:"Soft broken chords: bass on 1 and 4, upper notes between.", taal:"dadra", slots:"BAABAA", beats:3, tempo:64, acc:[0,3], finger:true},
 {id:"slow", name:"Slow ballad arpeggio in 4", feel:"Pick bass then three upper strings, twice per bar.", taal:"keherwa", slots:"BAAABAAA", beats:4, tempo:68, acc:[0,4], finger:true},
 {id:"qaw", name:"Qawwali clap feel", feel:"Driving, with the hand-clap accents on 2 and 4 as chucks.", taal:"keherwa", slots:"D.XUD.XU", beats:4, tempo:96, acc:[0,4]},
 {id:"bhg", name:"Folk / bhangra drive", feel:"Fast and bouncy: think dhol, short strokes, strong 1.", taal:"keherwa", slots:"D.UD.UDU", beats:4, tempo:116, acc:[0,3,6]},
 {id:"rup", name:"Rupak (7)", feel:"Seven beats grouped 3+2+2; the cycle starts on the 'khali'.", taal:"rupak", slots:"D.UDUDU", beats:3.5, tempo:90, acc:[0,3,5]},
 {id:"off", name:"Off-beat party skank", feel:"Up-strokes on every '&' with the palm muting: reggae and party songs.", taal:"keherwa", slots:".U.U.U.U", beats:4, tempo:100, acc:[1,5]}
];
const PROGS = [
 ["I–V–vi–IV", [0,"maj"],[7,"maj"],[9,"min"],[5,"maj"]],
 ["I–vi–IV–V", [0,"maj"],[9,"min"],[5,"maj"],[7,"maj"]],
 ["I–IV–V–IV", [0,"maj"],[5,"maj"],[7,"maj"],[5,"maj"]],
 ["vi–IV–I–V (minor feel)", [9,"min"],[5,"maj"],[0,"maj"],[7,"maj"]],
 ["i–♭VII–♭VI–♭VII (Aeolian)", [9,"min"],[7,"maj"],[5,"maj"],[7,"maj"]],
 ["One chord (practice the hand)", [0,"maj"],[0,"maj"],[0,"maj"],[0,"maj"]]
];
window.STRUM_PATTERNS=PATTERNS;
function chordName(pc,q){ const L=["C","D♭","D","E♭","E","F","F♯","G","A♭","A","B♭","B"][pc]; return L+({min:"m","5":"5","7":"7",maj7:"maj7",m7:"m7"}[q]||""); }
function chordMid(pc,q){ const v=voicings(pc,q)[0]; return v.frets.map((f,i)=>f==null?null:OPEN[6-i]+f).filter(x=>x!=null); }
App.screen("strum", { tab:"play", parent:"play", rebuild:true, title:p=>{ const x=PATTERNS.find(q=>q.id===p); return x? x.name : "Strumming library"; }, kicker:"Play · Strumming library",
  build(b, id){
    const P=PATTERNS.find(x=>x.id===id);
    if(!P){ b.appendChild(h("p",{class:"p", text:"Ten patterns that cover most film, folk and pop songs, each with its taal. Pick one, choose a progression and play along with the tabla. The arm keeps swinging; '·' is a swing that misses the strings."}));
      const rec=(window.PROFILE?PROFILE().strums:[]); const ordered=rec.map(id=>PATTERNS.find(x=>x.id===id)).filter(Boolean).concat(PATTERNS.filter(x=>!rec.includes(x.id)&&(!x.types||x.types.includes(Guitar.id)||S.get("allTracks",false))));
      if(rec.length) b.appendChild(h("span",{class:"lbl2", text:`★ first: best for your ${Guitar.def.name.toLowerCase()}`}));
      const c=card(); ordered.forEach(x=>c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("strum",x.id)}, h("span",{class:"t"}, h("b",{text:(rec.includes(x.id)?"★ ":"")+x.name}), h("span",{text:`${x.taal?TAAL_DEFS[x.taal].name:"metronome"} · ${x.feel}`})), h("span",{class:"pill", style:"font-family:ui-monospace,Menlo,monospace;letter-spacing:.08em", text:x.slots.replace(/\./g,"·").replace(/D/g,"↓").replace(/U/g,"↑").replace(/X/g,"✕")})))); b.appendChild(c);
      b.appendChild(btn("Read: right-hand technique",{icon:"book", on:()=>go("guide","g-rh-indian")})); return; }
    let key=S.get("strKey",Tanpura.sa), prog=S.get("strProg",0), tempo=S.get("str-"+P.id,P.tempo), hnd=null, un=null, ons=[], useTabla=!!P.taal && S.get("strTabla",true);
    b.appendChild(h("p",{class:"p", text:P.feel}));
    // grid
    const grid=h("div",{class:"strumgrid", style:`grid-template-columns:repeat(${P.slots.length},minmax(0,1fr))`});
    const arrows={D:"↓",U:"↑",X:"✕",B:"B",A:"a",".":"·"};
    const cells=[...P.slots].map((s,i)=>{ const c=h("div",{class:"sg"+(P.acc.includes(i)?" acc":"")+(s==="."?" ghost":"")}, h("b",{text:arrows[s]}), h("span",{text: P.slots.length===8? ["1","&","2","&","3","&","4","&"][i] : String(i+1)})); grid.appendChild(c); return c; });
    const chordRow=h("div",{class:"chipset"});
    b.appendChild(card(h2row("The pattern", P.taal?TAAL_DEFS[P.taal].name:"with the metronome"), grid, h("p",{class:"tiny muted", text: P.finger? "B = bass note with the thumb, a = an upper string with a finger." : "↓ down · ↑ up · ✕ chuck (strum with the palm or fingers resting on the strings) · · swing past"}), chordRow));
    const kc=card(h2row("Key and progression","one chord per bar"));
    kc.appendChild(chips(Array.from({length:12},(_,k)=>[k, `${KEYNAMES[k].split("/")[0]} · ${INDIAN_SCALE[k]}`]), key, v=>{ key=+v; S.set("strKey",key); drawChords(); }, "scroll"));
    kc.appendChild(chips(PROGS.map((p,i)=>[i,p[0]]), prog, v=>{ prog=+v; S.set("strProg",prog); drawChords(); }, ""));
    b.appendChild(kc);
    const chordsNow=()=>PROGS[prog].slice(1).map(([iv,q])=>[mod(key+iv,12), P.power? "5" : P.sevenths? (q==="min"?"m7": iv===7?"7":"maj7") : q]);
    function drawChords(){ chordRow.innerHTML=""; chordsNow().forEach((c,i)=>chordRow.appendChild(h("span",{class:"pill", "data-i":i, style:"background:var(--chip);color:var(--ink);font-size:14px", text:`${i+1}: ${chordName(c[0],c[1])}`}))); }
    drawChords();
    // player
    const pl=h("div",{class:"player"}); const pb=h("button",{type:"button", class:"pb", "aria-label":"Play", html:icon("playf",18)}); const tb=h("button",{type:"button", class:"pb g"+(useTabla?" on":""), "aria-label":"Tabla", html:icon("drone",18,2)}); const mb=h("button",{type:"button", class:"pb g", "aria-label":"Check my timing with the microphone", html:icon("mic",18,2)});
    const tm=h("div",{class:"tm"}); const tr=h("input",{type:"range", min:"40", max:"180", value:String(tempo), "aria-label":"Tempo"}); tm.append(h("span",{text:"Tempo · loops the 4 bars"}), tr); const bp=h("b",{class:"bpm", text:String(tempo)}); pl.append(pb, tb, mb, tm, bp); b.appendChild(pl);
    const graph=h("div",{class:"timing"}); const fb=h("p",{class:"p", text:"Turn on the mic to check how evenly you strum."}); b.appendChild(card(h2row("Your timing","mic"), graph, fb));
    tr.oninput=()=>{ tempo=+tr.value; bp.textContent=tempo; S.set("str-"+P.id,tempo); if(hnd) hnd.tempo=tempo; if(useTabla) Taal.set({bpm:Math.round(tempo*(P.taal==="dadra"?2:P.taal==="rupak"?2:2))}); };
    tb.onclick=()=>{ if(!P.taal){ toast("This pattern uses the metronome"); return; } useTabla=!useTabla; S.set("strTabla",useTabla); tb.classList.toggle("on",useTabla); };
    mb.onclick=async()=>{ if(!Mic.on){ if(await Mic.start()) mb.classList.add("on"); } else { Mic.stop(); mb.classList.remove("on"); } };
    function events(){ const ev=[]; const n=P.slots.length, per=P.beats/n; let arp=0;
      chordsNow().forEach(([pc,q],bar)=>{ const ms=chordMid(pc,q); const up=ms.slice(-4).reverse();
        [...P.slots].forEach((s,i)=>{ const beat=bar*P.beats+i*per; const v=P.acc.includes(i)?0.42:0.3;
          if(s==="D") ev.push({beat, midis:ms, strum:true, vol:v, i, bar}); else if(s==="U") ev.push({beat, midis:up, strum:true, vol:v*0.8, i, bar});
          else if(s==="X") ev.push({beat, perc:"chuck", vol:v, i, bar}); else if(s==="B") ev.push({beat, midi:ms[0], vol:v+0.1, i, bar});
          else if(s==="A"){ const top=ms.slice(-3); ev.push({beat, midi:top[arp++%top.length], vol:v, i, bar}); } else ev.push({beat, i, bar, ghost:true}); }); });
      return ev; }
    pb.onclick=()=>{ if(hnd){ stop(); return; } pb.innerHTML=icon("stop",18); const ev=events().map(e=>e.perc==="chuck"? Object.assign({},e,{perc:null, chuck:true}) : e); const len=P.beats*4;
      if(Mic.on){ ons=[]; un=Mic.listen(e=>{ if(e.type==="onset") ons.push(e.t); }); }
      hnd=Sound.sched(ev,{tempo, loop:true, countIn:Math.round(P.beats), click:!useTabla, length:len, beatsPerBar:P.beats,
        onCountIn:(s,q)=>{ if(useTabla){ Taal.set({id:P.taal, bpm:Math.round(tempo*2)}); setTimeout(()=>Taal.start(), Math.max(0,(s+Math.round(P.beats)*q-ctx().currentTime)*1000-60)); } },
        onEvent:(e,when)=>{ if(e.chuck){ try{ Sound.Kit.hit("hat", when, 0.5); Sound.Kit.hit("snare", when, 0.12); }catch(err){} } cells.forEach((c,k)=>c.classList.toggle("on",k===e.i)); chordRow.querySelectorAll(".pill").forEach(p=>p.style.outline= +p.dataset.i===e.bar? "2px solid var(--accent)":"none"); },
        onLoop:(n)=>{ if(!Mic.on) return null; const q=60/hnd.tempo; const start=hnd.start+(n-1)*len*q; const hits=ev.filter(e=>!e.ghost); const res=hits.map(e=>{ const exp=start+e.beat*q; let best=null; ons.forEach(x=>{ if(best==null||Math.abs(x-exp)<Math.abs(best-exp)) best=x; }); return best==null||Math.abs(best-exp)>0.15? null : best-exp; }); ons=ons.filter(x=>x>start+len*q-0.3);
          Lessons.drawTiming(graph, res.slice(0,32)); const ok=res.filter(d=>d!=null&&Math.abs(d)<0.05).length; const pct=Math.round(ok/Math.max(1,res.length)*100); fb.textContent=`${pct} % of strokes within 50 ms.`+(pct<70?" Keep the arm swinging on the '·' slots too.":""); Log.event("strum",{id:P.id, pct, bpm:hnd.tempo}); return null; } }); };
    function stop(){ if(hnd){ hnd.stop(); hnd=null; } if(un){ un(); un=null; } Taal.stop(); pb.innerHTML=icon("playf",18); cells.forEach(c=>c.classList.remove("on")); }
    App.screens.strum._stop=stop;
    const i=PATTERNS.indexOf(P); b.appendChild(btn("Next pattern: "+PATTERNS[(i+1)%PATTERNS.length].name,{icon:"chev", on:()=>go("strum",PATTERNS[(i+1)%PATTERNS.length].id,{replace:true})}));
  },
  onHide(){ const s=App.screens.strum; if(s._stop) s._stop(); }
});

/* ======================= RAGA STUDIO ======================= */
const RAGAS = {
 yaman:{name:"Yaman", thaat:"Kalyan", time:"Early night", mood:"Devotional, romantic, serene", pcs:[0,2,4,6,7,9,11], aroh:"N. R G M# D N S'", avroh:"S' N D P M# G R S", pakad:"N. R G R S, P M# G R S", vadi:"Ga", samvadi:"Ni", first:"Pa",
   tips:"Ma is always tivra (sharp). Phrases often start from Ni below Sa: N, R G. Pa is lightly touched going up.", film:"One of the most used ragas in film music for romantic melodies."},
 bhupali:{name:"Bhupali", thaat:"Kalyan", time:"Early night", mood:"Peaceful, joyful", pcs:[0,2,4,7,9], aroh:"S R G P D S'", avroh:"S' D P G R S", pakad:"G R S D., S R G, P G D P G R S", vadi:"Ga", samvadi:"Dha", first:"Pa",
   tips:"Five notes, no Ma and no Ni: it's the major pentatonic, but with Ga and Dha as the resting notes.", film:"Its pentatonic sound appears in many cheerful and devotional songs."},
 kafi:{name:"Kafi", thaat:"Kafi", time:"Night, spring (Holi)", mood:"Light, playful, folk", pcs:[0,2,3,5,7,9,10], aroh:"S R g M P D n S'", avroh:"S' n D P M g R S", pakad:"S S R R g g M M P", vadi:"Pa", samvadi:"Sa", first:"Pa",
   tips:"Komal Ga and komal Ni: the Dorian mode. Great for folk tunes and thumri-style phrases.", film:"Common in folk-flavoured and Holi songs."},
 bhairav:{name:"Bhairav", thaat:"Bhairav", time:"Dawn", mood:"Serious, devotional", pcs:[0,1,4,5,7,8,11], aroh:"S r G M P d N S'", avroh:"S' N d P M G r S", pakad:"G M d d P, G M r r S", vadi:"dha", samvadi:"re", first:"Pa",
   tips:"Komal Re and komal Dha are played with a slow oscillation (andolan). Let them sway slightly.", film:"Used for morning and devotional moods."},
 desh:{name:"Desh", thaat:"Khamaj", time:"Night, monsoon", mood:"Longing, monsoon, patriotic", pcs:[0,2,4,5,7,9,10,11], aroh:"S R M P N S'", avroh:"S' n D P, D M G R, G N. S", pakad:"R M P N S', R n D P, D M G R G N. S", vadi:"Re", samvadi:"Pa", first:"Pa",
   tips:"Shuddha Ni going up, komal Ni coming down. Ga and Dha are skipped going up.", film:"Strongly linked with monsoon and patriotic songs."},
 malkauns:{name:"Malkauns", thaat:"Bhairavi", time:"Late night", mood:"Deep, meditative", pcs:[0,3,5,8,10], aroh:"S g M d n S'", avroh:"S' n d M g S", pakad:"M g M d n d M g S", vadi:"Ma", samvadi:"Sa", first:"Ma",
   tips:"No Re and no Pa (so the tanpura's first string is tuned to Ma). Every note is komal except Sa and Ma.", film:"Used for mysterious, deep night moods."},
 bhairavi:{name:"Bhairavi", thaat:"Bhairavi", time:"Morning; often the closing piece", mood:"Tender, devotional", pcs:[0,1,3,5,7,8,10], aroh:"S r g M P d n S'", avroh:"S' n d P M g r S", pakad:"M g r g S r n. S", vadi:"Ma", samvadi:"Sa", first:"Pa",
   tips:"All four variable notes are komal. Light classical styles freely add other notes for colour.", film:"Countless sad and devotional melodies sit in Bhairavi."}
};
window.RAGAS=RAGAS;
const SW={S:0,r:1,R:2,g:3,G:4,M:5,"M#":6,P:7,d:8,D:9,n:10,N:11};
function parseSw(str){ return str.replace(/,/g," ").split(/\s+/).filter(Boolean).flatMap(tok=>{ const m=/^(M#|[SrRgGMPdDnN])(['.]*)$/.exec(tok); if(!m) return []; let o=0; for(const c of m[2]) o+= c==="'"?1:-1; return [SW[m[1]]+12*o]; }); }
const SWN=["Sa","re","Re","ga","Ga","Ma","Ma♯","Pa","dha","Dha","ni","Ni"];
App.screen("raga", { tab:"play", parent:"play", rebuild:true, title:p=>RAGAS[p]? "Raga "+RAGAS[p].name : "Raga studio", kicker:"Play · Indian music",
  build(b, id){
    id= RAGAS[id]? id : S.get("ragaLast","yaman"); S.set("ragaLast",id); const R=RAGAS[id];
    b.appendChild(chips(Object.keys(RAGAS).map(k=>[k,RAGAS[k].name]), id, v=>go("raga",v,{replace:true}), "scroll"));
    const sa=Tanpura.sa; const base=48+sa+(sa>4?0:12);   // Sa around the 4th–3rd string
    b.appendChild(card(h2row(`Raga ${R.name}`, `${R.thaat} thaat · ${R.time}`), h("p",{class:"p", text:R.mood+". "+R.film}),
      h("div",{class:"stack", style:"gap:6px", html:[["Aroh (up)",R.aroh],["Avroh (down)",R.avroh],["Pakad (signature)",R.pakad]].map(([k,v])=>`<div class="h2row"><span class="lbl2">${k}</span><b style="font-family:ui-monospace,Menlo,monospace;font-size:13.5px">${escH(v)}</b></div>`).join("")+`<div class="h2row"><span class="lbl2">Vadi · samvadi</span><b>${escH(R.vadi)} · ${escH(R.samvadi)}</b></div>`}),
      h("p",{class:"p", text:R.tips}),
      h("p",{class:"tiny muted", text:`Sa = ${INDIAN_SCALE[sa]} (${KEYNAMES[sa]}). Change Sa in Tools → Tanpura and taal. lowercase = komal, M# = tivra, ' = upper octave, . = lower octave, commas separate phrases.`})));
    // fretboard
    const bw=h("div",{class:"boardwrap"}); const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); svg.setAttribute("viewBox",`0 0 ${Math.round(fx(12)+20)} 222`); bw.appendChild(svg);
    b.appendChild(card(h2row("On the neck","frets 0–12"), bw));
    buildBoard(svg,(s,f)=>{ ctx(); play(OPEN[s]+f,0,0.5); });
    const marks=hl=>{ const ms=[]; for(let s=1;s<=6;s++) for(let f=0;f<=12;f++){ const m=OPEN[s]+f; const iv=mod(m-sa,12); if(!R.pcs.includes(iv)) continue; const isV=SWN[iv]===R.vadi; ms.push({s,f, cls: iv===0?"root": isV?"hl":"note", label:SWN[iv].replace("Ma♯","M♯")}); } if(hl!=null){ const pos=bestPos(hl); if(pos) ms.push({s:pos.s, f:pos.f, cls:"hl", label:"●"}); } drawMarks(svg, ms); };
    const bestPos=m=>{ let best=null; for(let s=6;s>=1;s--){ const f=m-OPEN[s]; if(f>=0&&f<=12){ if(!best||Math.abs(f-5)<Math.abs(best.f-5)) best={s,f}; } } return best; };
    marks();
    // drone + play phrases
    let tm=[]; const stopP=()=>{ tm.forEach(clearTimeout); tm=[]; marks(); };
    const playSeq=(str,spd=0.42)=>{ stopP(); ctx(); const ms=parseSw(str).map(x=>base+x); ms.forEach((m,i)=>{ play(m, 0.05+i*spd, 0.55); tm.push(setTimeout(()=>marks(m), (0.05+i*spd)*1000)); }); tm.push(setTimeout(()=>marks(), (ms.length*spd+0.4)*1000)); };
    const dr=card(h2row("Listen and play")); dr.appendChild(h("div",{class:"row2"}, btn("Aroh",{icon:"playf", on:()=>playSeq(R.aroh)}), btn("Avroh",{icon:"playf", on:()=>playSeq(R.avroh)}), btn("Pakad",{pri:true, icon:"playf", on:()=>playSeq(R.pakad,0.5)})));
    dr.appendChild(h("div",{class:"row2"}, h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.set({first:R.first}); Tanpura.on? Tanpura.stop():Tanpura.start(); }}), h("button",{type:"button", class:"bx", "data-taal":"", onclick:()=>{ Taal.on? Taal.stop():Taal.start(); }}), btn("Taal settings",{sm:true, on:()=>go("drone","taal")})));
    b.appendChild(dr); Tanpura.ui(); Taal.ui();
    // call and response from the raga
    const cr=card(h2row("Call and response","mic")); const crOut=h("div",{class:"stack"}); cr.appendChild(h("p",{class:"p", text:"The app plays a short phrase in the raga; play it back. Any octave counts."})); cr.appendChild(crOut);
    let crUn=null; const phrases=[R.pakad].concat(R.aroh.split(" ").length>4? [R.aroh.split(" ").slice(0,4).join(" "), R.avroh.split(" ").slice(-4).join(" ")] : []).concat(R.pakad.split(",").map(x=>x.trim()).filter(x=>x.split(" ").length>=3));
    cr.appendChild(btn("Play me a phrase",{pri:true, icon:"ear", on:async()=>{ if(crUn){ crUn(); crUn=null; } const ph=phrases[Math.floor(Math.random()*phrases.length)]; const ms=parseSw(ph).map(x=>base+x); playSeq(ph,0.48); crOut.innerHTML=`<div class="chipset">${ms.map(()=>`<span class="pill" style="background:var(--chip);color:var(--muted)">?</span>`).join("")}</div>`;
      setTimeout(async()=>{ if(!(await Mic.start())) return; let k=0; const dots=crOut.querySelectorAll(".pill"); crUn=Mic.listen(e=>{ if(e.type!=="note"||k>=ms.length) return; if(e.midi%12===ms[k]%12){ dots[k].textContent=SWN[mod(ms[k]-base,12)]; dots[k].style.cssText=""; k++; if(k===ms.length){ crUn(); crUn=null; toast("Exactly right!"); Log.event("ear",{kind:"raga", id}); } } else { toast(`That was ${SWN[mod(e.midi-sa,12)]}`,1400); } }); }, ms.length*480+300); }}));
    b.appendChild(cr);
    // improvise
    const im=card(h2row("Improvise","2 minutes · mic")); const live=h("div",{class:"listen", html:`<span class="mi">${icon("mic",18,2.2)}</span><span>Start the tanpura, then improvise using only the raga's notes. Rest on ${R.vadi} and Sa.</span>`}); const sum=h("div"); im.append(live, sum);
    let imUn=null, imT=null; const counts={}; let tot=0, outN=0;
    const startB=btn("Start 2 minutes",{pri:true, icon:"mic", on:async()=>{ if(imUn){ fin(); return; } if(!(await Mic.start())) return; if(!Tanpura.on){ Tanpura.set({first:R.first}); Tanpura.start(); }
      Object.keys(counts).forEach(k=>delete counts[k]); tot=0; outN=0; let left=120; startB.innerHTML=icon("stop",18)+"Stop";
      imT=setInterval(()=>{ left--; if(left<=0) fin(); }, 1000);
      imUn=Mic.listen(e=>{ if(e.type!=="note") return; const iv=mod(e.midi-sa,12); tot++; counts[iv]=(counts[iv]||0)+1; const ok=R.pcs.includes(iv); if(!ok) outN++;
        live.innerHTML=`<span class="mi" style="background:${ok?"var(--m0)":"var(--m3)"};color:#fff">${ok?"✓":"✗"}</span><span><b style="font-size:20px">${SWN[iv]}</b> ${ok?"":`· not in ${escH(R.name)}`}<br><span class="small">${tot} notes · ${Math.round((tot-outN)/tot*100)} % in the raga</span></span>`; marks(e.midi); }); }});
    function fin(){ clearInterval(imT); if(imUn){ imUn(); imUn=null; } startB.innerHTML=icon("mic",18,2.2)+"Start 2 minutes"; if(!tot){ return; } const pct=Math.round((tot-outN)/tot*100);
      const rows=Object.keys(counts).map(Number).sort((a,b)=>counts[b]-counts[a]);
      sum.innerHTML=`<p class="p"><b>${pct} %</b> of ${tot} notes were in ${escH(R.name)}.</p>`+rows.slice(0,8).map(iv=>`<div class="h2row" style="gap:8px"><span style="width:48px;font-weight:800;color:${R.pcs.includes(iv)?"var(--ink)":"var(--m3)"}">${SWN[iv]}</span><div class="bar" style="flex:1"><i style="width:${counts[iv]/counts[rows[0]]*100}%;background:${R.pcs.includes(iv)?"var(--accent)":"var(--m3)"}"></i></div><span class="aside">${counts[iv]}</span></div>`).join("")+`<p class="tiny muted">${(counts[SWN.indexOf(R.vadi)]||0)>=tot*0.08? "" : "Tip: dwell on the vadi ("+escH(R.vadi)+") more; it gives the raga its identity."}</p>`;
      Log.event("raga",{id, pct, n:tot}); }
    im.appendChild(startB); b.appendChild(im);
    App.screens.raga._stop=()=>{ stopP(); if(crUn){ crUn(); crUn=null; } fin(); };
  },
  onHide(){ const s=App.screens.raga; if(s._stop) s._stop(); }
});
})();
