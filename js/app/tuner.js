/* Tuner: a horizontal needle gauge over a picture of your guitar's tuning head.
   "Start tuning" goes string by string, low to high: the string being tuned is blue, it turns green once it
   holds within ±5 cents for about a second (soft chime), then the next string. Picking one string in the String
   section tunes only that one (others grey). The head follows the selected instrument. */
(function(){
"use strict";
const {h, icon, S, toast, card, h2row, btn, chips} = App;
const NOTE=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const GREEN="#1f9d6b", BLUE="#2f7be5", RED="#d9443a";
const CENTS_OK=5, HOLD_MS=1000;

/* strings, low to high, with ids; a 12-string course has a main string then its partner (octave for E A D G, unison for B e) */
function units(){
  const open=Inst.open().slice().reverse();                     // low → high
  const bass=Inst.isBass(), id=Guitar.id;
  const names=open.map((m,i)=>{ const n=NOTE[m%12]; return (!bass && i===open.length-1)? "e" : (bass && i===0 && open.length===5? "B" : n); });
  const out=[]; open.forEach((m,i)=>{ const c=names[i], lab=NOTE[m%12];
    out.push({id:c, course:c, midi:m, label:lab, th:open.length-i});
    if(Guitar.def.twelve) out.push({id:c+"2", course:c, midi: i<4? m+12 : m, label:lab, th:Math.max(1,(open.length-i)/2), partner:true}); });
  return out;
}
/* which keys sit on which side, top to bottom */
function layout(){
  const id=Guitar.id, u=units().map(x=>x.id);
  if(Inst.isBass()) return Inst.open().length===5? {L:["D","A","E","B"], R:["G"], kind:"bass"} : {L:["A","E"], R:["D","G"], kind:"bass"};
  if(Guitar.def.twelve) return {L:["D2","D","A2","A","E2","E"], R:["G2","G","B2","B","e2","e"], kind:"twelve"};
  if(id==="electric_sc") return {L:["e","B","G","D","A","E"], R:[], kind:"inline"};
  if(id==="classical") return {L:["D","A","E"], R:["G","B","e"], kind:"slot"};
  return {L:["D","A","E"], R:["G","B","e"], kind:"three"};
}

/* ---------- drawing: illustrated headstock ---------- */
function headSVG(state){ // state: {id: "done"|"now"|"wait"|"off"}
  const lay=layout(), U=units(), byId=Object.fromEntries(U.map(u=>[u.id,u]));
  const W=340, H=lay.kind==="twelve"?300:(lay.kind==="inline"?280:240), top=16, nutY=H-20, cx=W/2;
  const hw= lay.kind==="inline"? 44 : lay.kind==="twelve"? 58 : lay.kind==="bass"? 50 : 52;
  const nutHW= lay.kind==="twelve"? 34 : lay.kind==="bass"? 24 : 26;
  const wood= lay.kind==="slot"? "#B57C46" : lay.kind==="bass"? "#9C6A3C" : Guitar.type==="electric"&&lay.kind==="inline"? "#D19A5B" : "#B07A45";
  let body="";
  if(lay.kind==="inline") body=`<path d="M${cx-hw} ${top+12} Q${cx-hw} ${top} ${cx-hw+16} ${top} L${cx+hw-22} ${top} Q${cx+hw} ${top+2} ${cx+hw} ${top+40} L${cx+hw-14} ${nutY-46} Q${cx+nutHW+4} ${nutY-12} ${cx+nutHW} ${nutY} L${cx-nutHW} ${nutY} Q${cx-hw} ${nutY-24} ${cx-hw} ${nutY-64}Z" fill="${wood}"/>`;
  else body=`<path d="M${cx-hw+6} ${top} Q${cx} ${top-12} ${cx+hw-6} ${top} L${cx+hw} ${nutY-44} Q${cx+hw-4} ${nutY-14} ${cx+nutHW} ${nutY} L${cx-nutHW} ${nutY} Q${cx-hw+4} ${nutY-14} ${cx-hw} ${nutY-44}Z" fill="${wood}"/>`;
  if(lay.kind==="slot") body+=`<rect x="${cx-30}" y="${top+20}" width="16" height="${nutY-top-80}" rx="8" fill="#5a3a1f"/><rect x="${cx+14}" y="${top+20}" width="16" height="${nutY-top-80}" rx="8" fill="#5a3a1f"/>`;
  body+=`<path d="M${cx-hw+10} ${top+4} Q${cx} ${top-6} ${cx+hw-10} ${top+4}" stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none"/>`;
  body+=`<rect x="${cx-nutHW-3}" y="${nutY-4}" width="${2*nutHW+6}" height="7" rx="2" fill="#EFE8D8"/>`;
  const span=nutY-top-62, pegs=[];
  const place=(ids, side)=>ids.forEach((sid,i)=>{ const n=ids.length; const y= top+28+ i*(span/Math.max(Math.max(n,3)-(lay.kind==="inline"?0.3:0.6),1)); const xIn= side<0? (lay.kind==="inline"? cx-hw+16 : cx-hw+12) : cx+hw-12; pegs.push({u:byId[sid], y, side, xIn}); });
  place(lay.L,-1); place(lay.R,1);
  const order=U.map(u=>u.id); let strings="", keys="";
  const col=st=> st==="done"? GREEN : st==="now"? BLUE : null;
  pegs.forEach(p=>{ if(!p.u) return; const st=state[p.u.id]||"wait", c=col(st);
    const si=order.indexOf(p.u.id), nx=cx-nutHW+5+si*((2*nutHW-10)/Math.max(order.length-1,1)), th=Math.max(0.8, p.u.th*0.38+0.5);
    strings+=`<line x1="${p.xIn}" y1="${p.y}" x2="${nx}" y2="${nutY}" stroke="${c||"#d7d2c8"}" stroke-width="${c? th+0.9 : th}" opacity="${st==="off"?0.45:1}"/>`;
    const kx= p.side<0? p.xIn-32 : p.xIn+32, ky=p.y;
    keys+=`<g class="tkey" data-id="${p.u.id}" role="button" tabindex="0" aria-label="${p.u.label} string${p.u.partner?" (pair)":""}: ${st==="done"?"in tune":st==="now"?"tuning now":st==="off"?"not selected":"not tuned yet"}" style="cursor:pointer">
      <rect x="${Math.min(p.xIn,kx)}" y="${ky-3}" width="${Math.abs(kx-p.xIn)}" height="6" fill="#c3c7cd"/>
      <ellipse cx="${kx}" cy="${ky}" rx="${lay.kind==="twelve"?10:13}" ry="${lay.kind==="twelve"?8:10}" fill="${c||"#cfd3d9"}" stroke="${c? c : "#9aa1aa"}" stroke-width="1.2" opacity="${st==="off"?0.55:1}"/>
      <circle cx="${p.xIn}" cy="${ky}" r="4.2" fill="#e3e3e3" stroke="#8a8a8a"/>
      <rect x="${p.side<0? kx-58 : kx+12}" y="${ky-14}" width="46" height="28" fill="transparent"/>
      <text x="${p.side<0? kx-20 : kx+20}" y="${ky+5.5}" font-size="${lay.kind==="twelve"?13:16}" font-weight="800" text-anchor="${p.side<0?"end":"start"}" fill="${c||"var(--ink)"}" opacity="${st==="off"?0.4:1}">${p.u.label}${p.u.partner&&p.u.midi!==byId[p.u.course].midi?"<tspan font-size='10' dy='-6'>8va</tspan>":""}</text></g>`; });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-width:360px;margin:0 auto" role="group" aria-label="Tuning head of your ${Guitar.def.name}">${body}${strings}${keys}</svg>`;
}

/* ---------- drawing: horizontal needle gauge ----------
   The scale is linear for ±50 cents (the ticks) and compressed beyond, out to ±6 semitones at the ends, so a string
   that is far off still shows where it is and slides in continuously as it is tuned. The needle is drawn once and
   moved every frame (see the screen below). */
const GX0=18, GX1=322, GCX=170, INNER=0.8, FAR=600;
function gx(c){ const a=Math.abs(c), sg=c<0?-1:1, half=GX1-GCX;
  const f= a<=50? a/50*INNER : INNER+(1-INNER)*Math.min(1, Math.log1p((a-50)/80)/Math.log1p((FAR-50)/80));
  return GCX+sg*f*half; }
function gaugeSVG(){
  let t=""; for(let i=-50;i<=50;i+=5){ const x=gx(i), big=i%25===0; t+=`<line x1="${x}" x2="${x}" y1="${big?20:27}" y2="38" stroke="var(--muted)" stroke-width="${big?1.6:1}"/>`; if(big) t+=`<text x="${x}" y="54" font-size="11" fill="var(--muted)" text-anchor="middle">${i>0?"+":""}${i}</text>`; }
  [-1,1].forEach(sg=>{ for(const st of [1,2,4]){ const x=gx(sg*st*100); t+=`<line x1="${x}" x2="${x}" y1="30" y2="38" stroke="var(--muted)" stroke-width="1" opacity=".55"/>`; } });
  const fl=gx(-50), fr=gx(50);
  return `<svg viewBox="0 0 340 60" width="100%" style="display:block;overflow:visible" role="img" aria-label="Tuning gauge">
    <rect x="${GX0}" y="22" width="${fl-GX0-3}" height="16" rx="4" fill="#d9443a" opacity=".08"/><rect x="${fr+3}" y="22" width="${GX1-fr-3}" height="16" rx="4" fill="#d9443a" opacity=".08"/>
    <rect x="${gx(-CENTS_OK)-6}" y="16" width="${gx(CENTS_OK)-gx(-CENTS_OK)+12}" height="26" rx="5" fill="${GREEN}" opacity=".16"/>${t}<line x1="${GX0}" x2="${GX1}" y1="38" y2="38" stroke="var(--muted)"/>
    <g class="tneedle" opacity="0" transform="translate(${GCX} 0)"><polygon points="-7,4 7,4 0,15"/><line x1="0" x2="0" y1="12" y2="42" stroke-width="3.5" stroke-linecap="round"/></g></svg>`;
}
/* ---------- soft chime ---------- */
function chime(){ try{ const c=ctx(), t=c.currentTime+0.02; Sound.toneAt(91, t, 0.09, 0.5, "sine"); Sound.toneAt(96, t+0.11, 0.08, 0.7, "sine"); }catch(e){} }

/* ---------- the tuner's own ear ----------
   The shared microphone engine is made for note checks: it looks 33 times a second and ignores anything quiet, so a needle
   on it dies while the string still rings. This one reads the sound on every screen frame, follows a string down to just
   above the room's own noise, and uses the string being tuned to tell a note from its octave. */
function Ear(){
  const c=ctx(), sr=c.sampleRate, bass=Inst.isBass(), D=Math.max(1,Math.floor(sr/12000)), fs=sr/D;
  const LO=bass?27:62, HI=700, minL=Math.floor(fs/HI), maxL=Math.ceil(fs/LO), M=Math.min(Math.floor(8192/D), Math.round(fs*(bass?0.158:0.085)));
  const F=(t,f)=>{ const n=c.createBiquadFilter(); n.type=t; n.frequency.value=f; n.Q.value=0.6; return n; };
  const hp=F("highpass",bass?24:58), l1=F("lowpass",1000), l2=F("lowpass",1000), an=c.createAnalyser(); an.fftSize=8192;
  const src=Mic.src; src.connect(hp); hp.connect(l1); l1.connect(l2); l2.connect(an);
  const raw=new Float32Array(8192), x=new Float32Array(M), nd=new Float32Array(maxL+2), pre=new Float64Array(M+1);
  let floor=0.0006, hist=[], held=false, odd=0, sum=0, still=0, lastT=0;
  /* how alike the sound is to itself, moved by L samples (1 = a perfect repeat) */
  const like=L=>{ let a=0; const n=M-L; for(let i=0;i<n;i++) a+=x[i]*x[i+L]; return 2*a/((pre[n]+pre[M]-pre[L])||1e-12); };
  const peak=(a,b,cc)=>{ const d=a+cc-2*b; return d? (a-cc)/(2*d) : 0; };
  return {
    c, src, stuck:()=>still,
    close(){ try{ src.disconnect(hp); }catch(e){} try{ l2.disconnect(); }catch(e){} },
    /* → {exact, on} for a note, or null */
    read(want, now){
      an.getFloatTimeDomainData(raw); const dt=Math.min(0.2,(now-lastT)/1000||0.016); lastT=now;
      let e=0, h=0; for(let i=0,j=8192-M*D;i<M;i++,j+=D){ const v=raw[j]; x[i]=v; e+=v*v; pre[i+1]=e; h+=v*(i%7+1); }
      still= h===sum? still+dt : 0; sum=h;                                  // the very same samples again: the microphone has stopped delivering
      const rms=Math.sqrt(e/M); floor= rms<floor? Math.max(0.00006,floor+(rms-floor)*Math.min(1,dt*6)) : Math.min(0.004,floor*Math.pow(1.12,dt));
      if(rms<Math.max(0.00018,floor*1.8)){ hist=[]; held=false; return null; }
      for(let L=minL-1;L<=maxL+1&&L<M-60;L++){ nd[L]=like(L); }
      let L=minL; while(L<maxL && nd[L]>0) L++;                              // past the first fall
      const pk=[]; let best=0; for(L=Math.max(L,minL);L<=maxL;L++) if(nd[L]>0.4 && nd[L]>=nd[L-1] && nd[L]>nd[L+1]){ pk.push(L); if(nd[L]>best) best=nd[L]; }
      if(!pk.length || best<(held?0.66:0.82)){ if(hist.length && ++odd>5){ hist=[]; held=false; } return null; }
      let t0=pk.find(q=>nd[q]>=best*0.88);
      /* a low string's octave can outshine the string itself: take the longer repeat when it fits clearly better and lies by the wanted string */
      const wl=fs/(440*Math.pow(2,(want-69)/12)), near=pk.filter(q=>Math.abs(12*Math.log2(q/wl))<2.5).sort((a,b)=>nd[b]-nd[a])[0];
      if(near && near>t0*1.5 && nd[near]>nd[t0]+0.012) t0=near;
      let T=t0+peak(nd[t0-1],nd[t0],nd[t0+1]);
      for(let k=2;k*T<maxL;k++){ let q=Math.round(k*T); if(q+1>maxL) break; if(nd[q+1]>nd[q]) q++; else if(nd[q-1]>nd[q]) q--; if(!(nd[q]>=nd[q-1]&&nd[q]>=nd[q+1]) || nd[q]<nd[t0]*0.9) break; T=(q+peak(nd[q-1],nd[q],nd[q+1]))/k; }   // many repeats measured together: a finer reading
      const m=69+12*Math.log2(fs/T/440);
      /* one odd reading among steady ones is dropped; a real change is taken after a few */
      if(hist.length && Math.abs(m-hist[hist.length-1])>0.7){ if(++odd<4) return null; hist=[]; }
      odd=0; held=true; hist.push(m); if(hist.length>5) hist.shift();
      return {exact:[...hist].sort((a,b)=>a-b)[hist.length>>1]};
    } };
}

/* ---------- the screen ---------- */
App.screen("tuner", { tab:"tools", parent:"tools", rebuild:true, title:"Tuner", kicker:"Tools",
  build(b){
    const scr=App.screens.tuner; const U=units(); const courses=[...new Set(U.map(u=>u.course))];
    const T=scr.T={ sel:"auto", queue:U.map(u=>u.id), i:0, done:new Set(), running:false, okSince:0, sm:null };
    const top=card(); top.classList.add("tunercard"); b.appendChild(top);
    const noteEl=h("b",{class:"tnote", text:"–"}), info=h("span",{class:"tinfo", text:"Press Start tuning, then play the blue string"});
    const gauge=h("div",{class:"tgauge"}), hint=h("div",{class:"thint"}, h("span",{text:"Flat · tune up"}), h("span",{text:"Sharp · tune down"}));
    const head=h("div",{class:"thead"}); const status=h("div",{class:"tstatus"});
    top.append(h("div",{class:"trow"}, noteEl, info), gauge, hint, head, status);
    const mb=btn("Start tuning",{pri:true, full:true, icon:"mic"}); const skip=h("button",{type:"button", class:"tskip", text:"Skip this string", hidden:true});
    top.append(mb, skip);
    const uById=id=>U.find(u=>u.id===id);
    const cur=()=>T.queue[T.i];
    function stateMap(){ const m={}; U.forEach(u=>{ const inQ=T.queue.includes(u.id); m[u.id]= T.done.has(u.id)? "done" : !inQ? "off" : (u.id===cur()? "now" : "wait"); }); return m; }
    function paint(){ head.innerHTML=headSVG(stateMap());
      head.querySelectorAll(".tkey").forEach(k=>{ const go_=()=>{ const u=uById(k.dataset.id); pick(u.course); }; k.addEventListener("click",go_); k.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go_(); } }); });
      const c=uById(cur());
      status.innerHTML= T.i>=T.queue.length? `<span class="ok">${icon("check",16,2.6)} ${T.queue.length>2?"All strings in tune":"In tune"}</span>` :
        `<span>${T.sel==="auto"? `String ${T.i+1} of ${T.queue.length}` : "Selected string"}: <b style="color:${BLUE}">${c.label}${c.partner? (c.midi!==uById(c.course).midi?" (octave)":" (pair)") : ""}</b> · ${NOTE[c.midi%12]}${Math.floor(c.midi/12)-1}</span>`;
      skip.hidden= !T.running || T.i>=T.queue.length || T.queue.length<2; }
    function reset(sel){ T.sel=sel; T.queue= sel==="auto"? U.map(u=>u.id) : U.filter(u=>u.course===sel).map(u=>u.id); T.i=0; T.done=new Set(); T.okSince=0; T.sm=null; gauge.innerHTML=gaugeSVG(); noteEl.textContent="–"; noteEl.style.color=""; info.textContent= T.running? "Play the blue string" : "Press Start tuning, then play the blue string"; paint(); }
    function next(){ T.done.add(cur()); T.i++; T.okSince=0; T.sm=null; T.target=null; T.ignoreMidi=uById(T.queue[T.i-1]).midi; T.ignAt=performance.now(); paint();   // the tuned string keeps ringing: ignore it until it stops or a new pluck
      if(T.i>=T.queue.length){ info.textContent= T.queue.length>2? "Every string is in tune." : "That string is in tune."; if(T.queue.length>2 && App.confetti) setTimeout(App.confetti,300); setTimeout(()=>{ if(T.running) stop(); }, 1200); } else info.textContent="Next: play the blue string"; }
    // string chips (kept): Auto or one string
    const sc=chips([["auto","Auto"]].concat(courses.map(c=>[c, uById(c).label + (c==="e"?" (high)":(c==="E"&&!Inst.isBass()?" (low)":""))])), "auto", v=>{ reset(v); }, "");
    function pick(course){ const bt=sc.querySelectorAll("button")[courses.indexOf(course)+1]; if(bt) bt.click(); else reset(course); }
    b.appendChild(card(h2row("String"), sc, h("div",{class:"row2"}, ...courses.map(c=>btn(uById(c).label+" tone",{sm:true, on:()=>{ ctx(); Sound.toneAt(uById(c).midi, ctx().currentTime, 0.25, 2, "triangle"); }})))));
    // listening
    function stop(){ if(scr._un){ scr._un(); scr._un=null; } T.running=false; if(T.ear){ T.ear.close(); T.ear=null; } mb.innerHTML=icon("mic",18,2.2)+"Start tuning"; paint(); }
    mb.onclick=async()=>{ if(T.running){ stop(); return; }
      if(T.i>=T.queue.length) reset(T.sel);
      if(!(await Mic.start())) return; T.running=true; mb.innerHTML=icon("stop",18)+"Stop"; info.textContent="Play the blue string"; paint();
      T.heard=null; T.lastHeard=0; T.pos=null; T.vis=0; T.ignoreMidi=null; T.tries=0; startNeedle();
      scr._un=Mic.listen(()=>{});                                            // keeps the microphone on; the reading itself is done by the ear, in step with the screen
    };
    function heard(exact, now){ const e={exact, midi:Math.round(exact)};
        if(T.ignoreMidi!=null && Math.abs(e.exact-T.ignoreMidi)<0.6){ T.ignHeard=now; return; }
        const u=uById(cur()), d=e.exact-u.midi, c=d*100, same=e.midi===u.midi, words=now-(T.wordsAt||0)>90;
        T.lastHeard=now; T.target=c; T.same=same;
        if(words) T.wordsAt=now;                                             // the needle moves every frame; the words change 11 times a second, so they can be read
        // the note heard, all the time it rings: red when it is not the string being tuned
        noteEl.textContent=NOTE[e.midi%12]+(Math.floor(e.midi/12)-1);
        if(!same){ T.okSince=0; noteEl.style.color=RED; const st=Math.abs(d), n=st>=1.5? `${Math.round(st)} semitone${Math.round(st)===1?"":"s"}` : `${Math.round(Math.abs(c))} cents`;
          if(words) info.textContent=`That's ${NOTE[e.midi%12]}, ${n} ${d<0?"below":"above"} ${NOTE[u.midi%12]}${Math.floor(u.midi/12)-1} · ${d<0? "tune up (tighten)" : "tune down (loosen)"}`; return; }
        const sm=T.target, ok=Math.abs(sm)<=CENTS_OK;
        noteEl.style.color= ok? GREEN : BLUE;
        if(words) info.textContent=`${Math.round(midiF(u.midi)*10)/10} Hz · ${sm>0?"+":""}${Math.round(sm)} cents · ${ok? "hold it…" : sm<0? "tune up (tighten)" : "tune down (loosen)"}`;
        if(ok){ if(!T.okSince) T.okSince=now; else if(now-T.okSince>=HOLD_MS){ chime(); next(); } } else T.okSince=0;
    }
    function listen(now){ if(!Mic.on || !Mic.src || T.i>=T.queue.length) return;
      if(!T.ear || T.ear.src!==Mic.src){ if(T.ear) T.ear.close(); try{ T.ear=Ear(); }catch(e){ T.ear=null; return; } }
      if(T.ear.c.state!=="running"){ try{ T.ear.c.resume(); }catch(e){} }
      const r=T.ear.read(uById(cur()).midi, now); if(r) heard(r.exact, now);
      else if(T.ignoreMidi!=null && now-Math.max(T.ignHeard||0,T.ignAt||0)>300) T.ignoreMidi=null;           // the string before has died away
      /* iPhone can leave the microphone frozen after a call, a lock or a change of headphones: open it again */
      if(T.ear.stuck()>1.2 && !T.reopen && (T.tries=(T.tries||0)+1)<=3){ T.reopen=true; const un=scr._un; scr._un=null; if(un) un(); Mic.stop(); Mic.start().then(ok=>{ T.reopen=false; if(!T.running) return; if(ok) scr._un=Mic.listen(()=>{}); else stop(); }); }
    }
    /* the needle glides to the reading every frame, like a clip-on tuner, and fades away once the string stops ringing */
    function startNeedle(){ cancelAnimationFrame(T.raf); let last=performance.now();
      const step=now=>{ if(!T.running){ hideNeedle(); return; } const dt=Math.min(0.1,(now-last)/1000); last=now;
        listen(now);
        const g=gauge.querySelector(".tneedle"); const ringing= now-T.lastHeard < 450;
        if(ringing && T.target!=null){ const tx=gx(Math.max(-FAR,Math.min(FAR,T.target))); T.pos= T.pos==null? tx : T.pos+(tx-T.pos)*(1-Math.exp(-dt*(20+Math.min(20,Math.abs(tx-T.pos)*4)))); }
        T.vis+= ((ringing?1:0)-T.vis)*(1-Math.exp(-dt*(ringing?16:6)));
        if(!ringing && T.vis<0.04 && noteEl.textContent!=="–"){ noteEl.textContent="–"; noteEl.style.color=""; T.target=null; T.pos=null; T.okSince=0; if(T.i<T.queue.length) info.textContent=`Play the blue ${uById(cur()).label} string`; }
        if(g && T.pos!=null){ const col= !T.same? RED : Math.abs(T.target||0)<=CENTS_OK? GREEN : BLUE; g.setAttribute("transform",`translate(${T.pos.toFixed(2)} 0)`); g.setAttribute("opacity",T.vis.toFixed(3)); g.setAttribute("fill",col); g.setAttribute("stroke",col); }
        else if(g) g.setAttribute("opacity","0");
        T.raf=requestAnimationFrame(step); };
      T.raf=requestAnimationFrame(step); }
    function hideNeedle(){ cancelAnimationFrame(T.raf); const g=gauge.querySelector(".tneedle"); if(g) g.setAttribute("opacity","0"); T.target=null; T.pos=null; T.vis=0; }
    skip.onclick=()=>{ T.i++; T.okSince=0; T.sm=null; if(T.i>=T.queue.length){ info.textContent="Done (some strings skipped)."; setTimeout(stop,900); } paint(); };
    const midiF=m=>440*Math.pow(2,(m-69)/12);
    reset("auto"); gauge.innerHTML=gaugeSVG();
    b.appendChild(card(h2row("Tanpura", INDIAN_SCALE[Tanpura.sa]), h("p",{class:"p", text:"Tune each string, then play a few notes against the drone to check your ear."}), h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop():Tanpura.start(); }}))); Tanpura.ui();
  },
  onHide(){ const s=App.screens.tuner; if(s._un){ s._un(); s._un=null; } if(s.T){ s.T.running=false; if(s.T.ear){ s.T.ear.close(); s.T.ear=null; } } }
});
})();
