/* Ear training: call and response (with mic), intervals, chord quality, sargam singing against the tanpura. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, seg, Log} = App;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const INTERVALS=[[1,"Minor 2nd","Komal Re"],[2,"Major 2nd","Re"],[3,"Minor 3rd","Komal Ga"],[4,"Major 3rd","Ga"],[5,"Perfect 4th","Ma"],[6,"Tritone","Tivra Ma"],[7,"Perfect 5th","Pa"],[8,"Minor 6th","Komal Dha"],[9,"Major 6th","Dha"],[10,"Minor 7th","Komal Ni"],[11,"Major 7th","Ni"],[12,"Octave","Sa'"]];
const QUAL=[["maj","Major","bright"],["min","Minor","sad"],["7","Dominant 7","bluesy, wants to move"],["maj7","Major 7","dreamy"],["m7","Minor 7","soft, jazzy"],["dim","Diminished","tense"]];
const stats=()=>S.get("earStats",{}); const addStat=(k,ok)=>{ const s=stats(); const v=s[k]||{n:0,c:0}; v.n++; if(ok) v.c++; s[k]=v; S.set("earStats",s); };

const Ear = {
  /* Call and response: the app plays a short phrase in the scale; you play it back. */
  mountCR(el, o={}){
    const rounds=o.rounds||5; let r=0, score=0, un=null, dead=false, len=S.get("crLen",3);
    const sa=48+Tanpura.sa+12; const deg=[0,2,4,5,7,9,11,12];
    const box=h("div",{class:"stack"}); el.appendChild(box);
    const lens=chips([[2,"2 notes"],[3,"3 notes"],[4,"4 notes"],[5,"5 notes"]], len, v=>{ len=+v; S.set("crLen",len); }); el.prepend(lens);
    el.prepend(h("p",{class:"p", html:`Phrases use the major scale on <b>Sa = ${escH(INDIAN_SCALE[Tanpura.sa])}</b> (around the 3rd string). Listen, then play them back. Any octave counts.`}));
    let phrase=[];
    const ask=()=>{ if(un){ un(); un=null; } if(r>=rounds){ box.innerHTML=""; box.appendChild(h("b",{style:"font-size:22px", text:`${score} of ${rounds} phrases`})); o.onDone && o.onDone(score/rounds); Log.event("ear",{kind:"cr", score:score/rounds}); return; }
      phrase=[sa]; for(let i=1;i<len;i++){ const prev=deg.indexOf(phrase[i-1]-sa); let nd=Math.max(0,Math.min(7,prev+rnd([-2,-1,1,1,2]))); phrase.push(sa+deg[nd]); }
      box.innerHTML=""; box.appendChild(h("span",{class:"kick", text:`Phrase ${r+1} of ${rounds}`}));
      const dots=h("div",{class:"chipset"}); phrase.forEach(()=>dots.appendChild(h("span",{class:"pill", style:"background:var(--chip);color:var(--muted)", text:"?"}))); box.appendChild(dots);
      const st=h("div",{class:"listen", html:`<span class="mi">${icon("ear",18,2.2)}</span><span>Listen…</span>`}); box.appendChild(st);
      const row=h("div",{class:"row2"}, btn("Play again",{sm:true, icon:"playf", on:playIt}), btn("Show answer",{sm:true, on:()=>{ [...dots.children].forEach((d,i)=>{ d.textContent=SAR[mod(phrase[i]-sa,12)]; }); }}), btn("Skip",{sm:true, on:()=>{ r++; ask(); }})); box.appendChild(row);
      let got=0, miss=0;
      function playIt(){ ctx(); phrase.forEach((m,i)=>play(m, 0.1+i*0.55, 0.55)); }
      playIt(); setTimeout(async()=>{ if(dead) return; if(!(await Mic.start())) return; if(dead) return; st.lastChild.textContent="Your turn: play it back."; got=0; miss=0;
        un=Mic.listen(e=>{ if(e.type!=="note") return; const want=phrase[got]; if(e.midi%12===want%12){ const d=dots.children[got]; d.textContent=SAR[mod(want-sa,12)]; d.style.cssText=""; got++; if(got===phrase.length){ un(); un=null; const ok=miss<=1; if(ok) score++; addStat("cr"+len, ok); st.lastChild.textContent= ok? "Exactly right!" : "Got there. Listen again before the next one."; setTimeout(()=>{ r++; ask(); }, 1200); } } else { miss++; st.lastChild.textContent=`That was ${Sound.NOTE[e.midi%12]} (${SAR[mod(e.midi-sa,12)]}). Try again from where you are.`; } }); }, phrase.length*550+250);
    };
    ask();
    return ()=>{ dead=true; if(un) un(); };
  }
};
window.Ear=Ear;

App.screen("ear", { tab:"play", parent:"play", rebuild:true, title:"Ear training", kicker:"Play",
  build(b, p){
    let mode=p||S.get("earMode","cr");
    b.appendChild(chips([["cr","Call & response"],["intervals","Intervals"],["chords","Chord quality"],["prog","Progressions"],["dict","Dictation"],["sing","Sing sargam"]], mode, v=>{ S.set("earMode",v); go("ear",v,{replace:true}); }, "scroll"));
    const area=h("div",{class:"stack", style:"gap:14px"}); b.appendChild(area);
    const s=stats();
    if(mode==="cr"){ const c=card(h2row("Call and response","mic")); area.appendChild(c); App.screens.ear._stop=Ear.mountCR(c,{rounds:8}); }
    if(mode==="intervals"){
      let pool=S.get("ivPool",[3,4,5,7,12]), dir="up", q=null;
      const c=card(h2row("Name the interval", `${s.iv? Math.round(s.iv.c/s.iv.n*100)+" % of "+s.iv.n : "new"}`)); area.appendChild(c);
      c.appendChild(chips(INTERVALS.map(x=>[x[0],x[1].replace("Perfect ","P").replace("Major ","M").replace("Minor ","m")]), null, v=>{ v=+v; pool= pool.includes(v)? pool.filter(x=>x!==v) : pool.concat(v); if(pool.length<2) pool=[v, v===12?7:12]; S.set("ivPool",pool); draw(); }, "")); const chipEl=c.lastChild;
      c.appendChild(chips([["up","Rising"],["down","Falling"],["harm","Together"]], dir, v=>{ dir=v; }));
      const out=h("div",{class:"stack"}); c.appendChild(out);
      const ansBox=h("div",{class:"tiles"}); c.appendChild(ansBox);
      c.appendChild(h("div",{class:"row2"}, btn("New question",{pri:true, icon:"playf", on:newQ}), btn("Play again",{icon:"loop", on:()=>q&&playQ()})));
      function draw(){ chipEl.querySelectorAll(".cx").forEach(x=>x.setAttribute("aria-pressed", String(pool.includes(+x.dataset.v)))); ansBox.innerHTML=""; pool.slice().sort((a,b)=>a-b).forEach(iv=>{ const I=INTERVALS.find(x=>x[0]===iv); ansBox.appendChild(h("button",{type:"button", class:"tile", onclick:()=>answer(iv)}, h("b",{text:I[1]}), h("span",{text:"Sa → "+I[2]}))); }); }
      function playQ(){ ctx(); const [a,b2]= dir==="down"? [q.lo+q.iv, q.lo] : [q.lo, q.lo+q.iv]; if(dir==="harm"){ play(a,0.05,0.5); play(b2,0.05,0.5); } else { play(a,0.05,0.55); play(b2,0.7,0.55); } }
      function newQ(){ q={iv:rnd(pool), lo:rnd([48,50,52,53,55,57])}; out.innerHTML=`<div class="listen"><span class="mi">${icon("ear",18,2.2)}</span><span>Which interval?</span></div>`; playQ(); }
      function answer(iv){ if(!q) return; const ok=iv===q.iv; addStat("iv",ok); const I=INTERVALS.find(x=>x[0]===q.iv); out.innerHTML=`<div class="listen"><span class="mi">${icon(ok?"check":"x",18,2.4)}</span><span><b>${ok?"Right":"It was"}: ${I[1]}</b> (Sa → ${I[2]}).</span></div>`; if(ok) setTimeout(newQ,900); }
      draw();
      area.appendChild(card(h2row("Song hooks to remember them"), h("p",{class:"p", html:"Perfect 4th: <i>Here comes the bride</i>. Perfect 5th: <i>Twinkle, twinkle</i>. Major 6th: <i>My Bonnie</i>. Octave: <i>Somewhere over the rainbow</i>. Better: sing Sa then the swara: Sa–Ma, Sa–Pa."})));
    }
    if(mode==="chords"){
      let q=null; const c=card(h2row("Major, minor or…?", `${s.cq? Math.round(s.cq.c/s.cq.n*100)+" % of "+s.cq.n : "new"}`)); area.appendChild(c);
      const out=h("div",{class:"stack"}); c.appendChild(out); const tiles=h("div",{class:"tiles"}); c.appendChild(tiles);
      QUAL.forEach(([id,nm,feel])=>tiles.appendChild(h("button",{type:"button", class:"tile", onclick:()=>ans(id)}, h("b",{text:nm}), h("span",{text:feel}))));
      c.appendChild(h("div",{class:"row2"}, btn("New chord",{pri:true, icon:"playf", on:nq}), btn("Again",{icon:"loop", on:()=>q&&pl()}), btn("Arpeggiate",{on:()=>q&&pl(true)})));
      function pl(arp){ ctx(); const base=q.r; const ints=CHORD_TYPES.find(t=>t.id===q.id)?.ints || [0,4,7]; ints.forEach((iv,i)=>play(base+iv, 0.05+(arp?i*0.35:i*0.02), 0.45)); }
      function nq(){ q={id:rnd(QUAL)[0], r:rnd([45,47,48,50,52])}; out.innerHTML=`<div class="listen"><span class="mi">${icon("ear",18,2.2)}</span><span>What kind of chord?</span></div>`; pl(); }
      function ans(id){ if(!q) return; const ok=id===q.id; addStat("cq",ok); const Q=QUAL.find(x=>x[0]===q.id); out.innerHTML=`<div class="listen"><span class="mi">${icon(ok?"check":"x",18,2.4)}</span><span><b>${ok?"Right":"It was"}: ${Q[1]}</b> · ${Q[2]}</span></div>`; if(ok) setTimeout(nq,900); }
    }
    if((mode==="prog"||mode==="dict") && window.EarExtra){ window.EarExtra(mode, area); }
    if(mode==="sing"){
      const c=card(h2row("Sing sargam with the tanpura","mic")); area.appendChild(c);
      c.appendChild(h("p",{class:"p", html:`Sa = <b>${escH(INDIAN_SCALE[Tanpura.sa])}</b>. Sing the swara shown; the needle shows how close you are. Singing trains the ear faster than anything.`}));
      const seqs={aroh:[0,2,4,5,7,9,11,12], avroh:[12,11,9,7,5,4,2,0], alankar:[0,2,4,2,4,5,4,5,7,5,7,9,7,9,11,9,11,12]};
      let seq="aroh", i=0, held=0, un=null;
      c.appendChild(chips([["aroh","Aroh"],["avroh","Avroh"],["alankar","Alankar"]], seq, v=>{ seq=v; i=0; draw(); }));
      const big=h("b",{style:"font-size:56px;line-height:1;text-align:center"}); const meter=h("div",{class:"bar"}); const note=h("span",{class:"small muted", style:"text-align:center"}); c.append(big, meter, note);
      const draw=()=>{ const sw=seqs[seq][i]; big.textContent= SAR[sw%12]+(sw>=12?"'":""); note.textContent=`${i+1} of ${seqs[seq].length} · hold it steady for a moment`; meter.innerHTML=`<i style="width:0%"></i>`; };
      draw();
      c.appendChild(h("div",{class:"row2"}, h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop():Tanpura.start(); }}), btn("Start listening",{pri:true, icon:"mic", on:async()=>{ if(!(await Mic.start())) return; if(un) un(); un=Mic.listen(e=>{ if(e.type!=="pitch"||e.clarity<0.8) return; const want=Tanpura.sa+seqs[seq][i]; let diff=((e.exact-want)%12+18)%12-6; const cents=Math.round(diff*100); const close=Math.abs(cents)<30; meter.innerHTML=`<i style="width:${Math.max(4,100-Math.min(100,Math.abs(cents)))}%;background:${close?"var(--accent)":"var(--m2)"}"></i>`; note.textContent= close? `On it (${cents>0?"+":""}${cents}¢)` : cents<0? "A little higher" : "A little lower"; if(close){ held++; if(held>10){ held=0; i++; if(i>=seqs[seq].length){ i=0; toast("Well sung!"); Log.event("ear",{kind:"sing"}); } draw(); } } else held=0; }); App.screens.ear._stop=()=>{ if(un) un(); }; }})));
      Tanpura.ui();
    }
  },
  onHide(){ const s=App.screens.ear; if(s._stop){ s._stop(); s._stop=null; } }
});
})();
