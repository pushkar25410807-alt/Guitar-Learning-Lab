/* Microphone engine (pitch + onsets), tuner, tanpura, tabla/taal, shared scheduler, recorder. */
(function(){
"use strict";
const {h, icon, escH, S, toast} = App;
const midiToF = m=>440*Math.pow(2,(m-69)/12);
const fToMidi = f=>69+12*Math.log2(f/440);
const NOTE = ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
const NOTEF = ["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"];

/* ============ MICROPHONE ============ */
const Mic = {
  on:false, stream:null, src:null, an:null, buf:null, timer:null, subs:new Set(), last:null, rmsAvg:0.002, lastOnset:0,
  stable:{midi:null, n:0, start:0, emitted:false}, gate:0.006, latency: S.get("micLatency",0.09),
  async start(){
    if(Mic.on) return true;
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ toast("This browser can't use the microphone."); return false; }
    try{ if(navigator.audioSession) navigator.audioSession.type="play-and-record"; }catch(e){}
    try{
      Mic.stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}});
    }catch(e){ try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(_){} toast("Microphone not allowed. Turn it on for this app in Settings → Safari → Microphone (or in the browser)."); return false; }
    const c=ctx(); Mic.src=c.createMediaStreamSource(Mic.stream); Mic.an=c.createAnalyser(); Mic.an.fftSize=(window.Inst&&Inst.isBass())? 4096 : 2048; Mic.src.connect(Mic.an);
    Mic.buf=new Float32Array(Mic.an.fftSize); Mic.on=true; Mic.timer=setInterval(Mic.tick, 30); Mic._started=Date.now();
    document.querySelectorAll(".micbadge").forEach(b=>b.classList.add("on"));
    return true;
  },
  stop(){
    if(!Mic.on) return; clearInterval(Mic.timer); Mic.on=false;
    try{ Mic.src.disconnect(); }catch(e){} try{ Mic.stream.getTracks().forEach(t=>t.stop()); }catch(e){}
    Mic.stream=null; try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
    Sound.resetRoute();
    document.querySelectorAll(".micbadge").forEach(b=>b.classList.remove("on"));
  },
  listen(fn){ Mic.subs.add(fn); if(!Mic.on) Mic.start(); return ()=>{ Mic.subs.delete(fn); Mic.idleCheck(); }; },
  /* While the mic is on, iPhone routes all sound to the quiet earpiece. So the mic switches itself off
     as soon as nothing is listening, and sound goes back to the loudspeaker. */
  idleCheck(){ clearTimeout(Mic._idle); Mic._idle=setTimeout(()=>{ if(Mic.on && !Mic.subs.size && !(window.Rec && Rec.on)) Mic.stop(); }, 1500); },
  emit(ev){ Mic.subs.forEach(f=>{ try{ f(ev); }catch(e){ console.error(e); } }); },
  tick(){
    const an=Mic.an; if(!an) return; an.getFloatTimeDomainData(Mic.buf);
    const b=Mic.buf; let rms=0; for(let i=0;i<b.length;i++) rms+=b[i]*b[i]; rms=Math.sqrt(rms/b.length);
    const t=ctx().currentTime - Mic.latency;
    // onset: a sharp rise in loudness
    if(rms>Mic.gate && rms>Mic.rmsAvg*2.2 && t-Mic.lastOnset>0.09){ Mic.lastOnset=t; Mic.emit({type:"onset", t, rms}); Mic.stable={midi:null,n:0,start:t,emitted:false}; }
    Mic.rmsAvg = Mic.rmsAvg*0.85 + rms*0.15;
    let f=null, clarity=0;
    if(rms>Mic.gate*0.8){ const r=yin(b, ctx().sampleRate); if(r){ f=r.f; clarity=r.p; } }
    if(f){
      const m=fToMidi(f), mr=Math.round(m), cents=Math.round((m-mr)*100);
      const ev={type:"pitch", f, midi:mr, exact:m, cents, clarity, rms, t};
      Mic.last=ev; Mic.emit(ev);
      const st=Mic.stable;
      if(st.midi===mr){ st.n++; if(st.n>=2 && !st.emitted){ st.emitted=true; Mic.emit({type:"note", midi:mr, cents, start:st.start, t}); } }
      else { if(st.midi!==null && st.emitted===false){} Mic.stable={midi:mr, n:1, start: (t-Mic.lastOnset<0.25? Mic.lastOnset : t), emitted:false}; }
    } else { Mic.last=null; if(rms<Mic.gate*0.6) Mic.stable={midi:null,n:0,start:t,emitted:false}; Mic.emit({type:"silence", rms, t}); }
  },
  badge(label="Mic"){ const b=h("button",{type:"button", class:"micbadge"+(Mic.on?" on":""), html:icon("mic",14,2.2)+label}); b.onclick=async()=>{ if(Mic.on) Mic.stop(); else await Mic.start(); }; return b; }
};
/* YIN pitch detection, tuned for guitar (about 70 Hz to 1400 Hz) */
function yin(buf, sr){
  const LO=(window.Inst&&Inst.isBass())? 28 : 70; const minLag=Math.floor(sr/1400), maxLag=Math.min(Math.floor(sr/LO), (buf.length>>1)-1), W=buf.length-maxLag;
  const d=new Float32Array(maxLag+1);
  for(let tau=minLag; tau<=maxLag; tau++){ let s=0; for(let i=0;i<W;i+=2){ const x=buf[i]-buf[i+tau]; s+=x*x; } d[tau]=s; }
  let run=0; const cm=new Float32Array(maxLag+1); cm[0]=1;
  for(let tau=1; tau<=maxLag; tau++){ run+= (tau>=minLag? d[tau]:0); cm[tau]= tau<minLag? 1 : d[tau]*(tau-minLag+1)/(run||1); }
  let tau=-1;
  for(let t=minLag+1; t<maxLag; t++){ if(cm[t]<0.14){ while(t+1<maxLag && cm[t+1]<cm[t]) t++; tau=t; break; } }
  if(tau<0) return null;
  const a=cm[tau-1], b=cm[tau], c=cm[tau+1]||b; const den=a+c-2*b; const sh= den? (a-c)/(2*den) : 0;
  const f=sr/(tau+sh); if(f<LO||f>1400) return null;
  return {f, p:1-b};
}

/* ============ SCHEDULER: plays a list of events in beats, optional loop, count-in, click ============ */
function sched(events, o={}){
  // events: [{beat, dur, midi|midis|perc, vol, id}]; o: tempo, loop, countIn(beats), click(bool), beatsPerBar, onEvent(ev,whenSec), onLoop(n), onEnd()
  const c=ctx(); if(!c) return {stop(){}};
  const handle={on:true, timers:[], n:0, t0:0, tempo:o.tempo||80};
  const total = o.length || Math.max(...events.map(e=>e.beat+(e.dur||1)), 0);
  const bpb=o.beatsPerBar||4;
  function runOnce(startAt){
    const q=60/handle.tempo; handle.t0=startAt;
    events.forEach(ev=>{
      const when=startAt+ev.beat*q;
      if(ev.midi!=null) playAt(ev.midi, when, ev.vol, ev.voice);
      if(ev.midis) ev.midis.forEach((m,k)=>playAt(m, when+(ev.strum? k*0.018:0), (ev.vol||0.4), ev.voice));
      if(ev.perc) Tabla.hit(ev.perc, when, ev.vol);
      const ms=(when-c.currentTime)*1000;
      if(o.onEvent) handle.timers.push(setTimeout(()=>{ if(handle.on) o.onEvent(ev, when); }, Math.max(0,ms)));
    });
    if(o.click!==false){ for(let b=0;b<total-1e-6;b+=(o.clickEvery||1)){ clickAt(startAt+b*q, Math.abs(b%bpb)<1e-6); } }
    const endMs=(startAt+total*q-c.currentTime)*1000;
    handle.timers.push(setTimeout(()=>{
      if(!handle.on) return; handle.n++;
      if(o.loop){ const nt=o.onLoop? o.onLoop(handle.n) : null; if(nt) handle.tempo=nt; if(handle.on) runOnce(Math.max(c.currentTime+0.05, startAt+total*q)); }
      else { handle.on=false; o.onEnd && o.onEnd(); }
    }, Math.max(0,endMs-30)));
  }
  let start=c.currentTime+0.12;
  const cin=o.countIn||0; const q0=60/handle.tempo;
  for(let b=0;b<cin;b++) clickAt(start+b*q0, b%bpb===0, true);
  if(o.onCountIn) o.onCountIn(start, q0);
  start+=cin*q0; handle.start=start;
  runOnce(start);
  handle.stop=()=>{ handle.on=false; handle.timers.forEach(clearTimeout); handle.timers=[]; stopAll(); o.onStop && o.onStop(); };
  return handle;
}
function clickAt(when, accent, countIn){ const c=ctx(); click(Math.max(0,when-c.currentTime), accent); }
function playAt(midi, when, vol=0.55, voice){ const c=ctx(); const dt=Math.max(0,when-c.currentTime); if(voice==="tone") toneAt(midi, when, vol); else if((voice==="gtr"||voice==="bass") && window.Guitar) Guitar.playDirect(voice==="gtr"?"steel":"bfinger", midi, dt, vol==null?0.5:vol*(voice==="bass"?1.2:1)); else play(midi, dt, vol==null?0.55:vol); }
function toneAt(midi, when, vol=0.3, dur=0.5, type="triangle"){ const c=ctx(); const o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.value=midiToF(midi); g.gain.setValueAtTime(0.0001,when); g.gain.exponentialRampToValueAtTime(vol,when+0.02); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(c.destination); o.start(when); o.stop(when+dur+0.05); live.push(o); }

/* ============ TANPURA ============ */
const drBufs={};
function droneBuf(midi){
  const key=midi; if(drBufs[key]) return drBufs[key];
  const c=ctx(), sr=c.sampleRate, len=Math.floor(sr*4.2), b=c.createBuffer(1,len,sr), d=b.getChannelData(0), f0=midiToF(midi);
  const H=Math.min(24, Math.floor(5000/f0));
  for(let n=1;n<=H;n++){
    const fr=f0*n*(1+0.0004*n), amp=(1/Math.pow(n,0.85)), ph=Math.random()*6.28, sw=0.25+0.11*n, sp=n*0.9;
    const w=2*Math.PI*fr/sr;
    for(let i=0;i<len;i++){ const t=i/sr; const env=Math.exp(-t/(2.6+0.4/n)) * (0.55+0.45*Math.sin(2*Math.PI*sw*t*0.35+sp)); d[i]+=amp*env*Math.sin(w*i+ph); }
  }
  let mx=0; for(let i=0;i<len;i++) mx=Math.max(mx,Math.abs(d[i])); for(let i=0;i<len;i++){ d[i]=d[i]/mx*0.6; }
  const fade=Math.floor(sr*0.01); for(let i=0;i<fade;i++) d[i]*=i/fade;
  drBufs[key]=b; return b;
}
const Tanpura = {
  on:false, timer:null, next:0, i:0, sa: S.get("sa", 7), first: S.get("tanFirst","Pa"), vol:S.get("tanVol",0.5), speed:1.3,
  notes(){ const sa=48+Tanpura.sa; const f={Pa:sa-5, Ma:sa-7, Ni:sa-1}[Tanpura.first]; return [f, sa+12, sa+12, sa]; },
  start(){ const c=ctx(); if(Tanpura.on) return; Tanpura.on=true; Tanpura.next=c.currentTime+0.1; Tanpura.i=0; Tanpura.tick(); Tanpura.timer=setInterval(Tanpura.tick, 200); Tanpura.ui(); },
  stop(){ Tanpura.on=false; clearInterval(Tanpura.timer); (Tanpura.nodes||[]).forEach(n=>{ try{ n.stop(); }catch(e){} }); Tanpura.nodes=[]; Tanpura.ui(); },
  tick(){ const c=ctx(); const ns=Tanpura.notes(); Tanpura.nodes=Tanpura.nodes||[];
    while(Tanpura.next < c.currentTime+0.6){ const m=ns[Tanpura.i%4]; const s=c.createBufferSource(); s.buffer=droneBuf(m); const g=c.createGain(); g.gain.value=Tanpura.vol*(Tanpura.i%4===3?0.9:0.7); s.connect(g); g.connect(c.destination); s.start(Tanpura.next); s.stop(Tanpura.next+4.2); Tanpura.nodes.push(s); if(Tanpura.nodes.length>12) Tanpura.nodes.shift(); Tanpura.next += Tanpura.speed*(Tanpura.i%4===3?1.6:1); Tanpura.i++; } },
  set(p){ Object.assign(Tanpura,p); S.set("sa",Tanpura.sa); S.set("tanFirst",Tanpura.first); S.set("tanVol",Tanpura.vol); },
  ui(){ document.querySelectorAll("[data-tanpura]").forEach(b=>{ b.innerHTML=(Tanpura.on?icon("stop",16):icon("playf",16))+'<span class="bl">'+(Tanpura.on?"Stop drone":"Play drone")+"</span>"; b.classList.toggle("pri", !Tanpura.on); }); }
};

/* ============ TABLA & TAAL ============ */
const Tabla = {
  saMidi(){ return 60+Tanpura.sa; },
  hit(bol, when, vol=0.8){
    const c=ctx(); bol=bol.toLowerCase();
    const bass = ["dha","dhin","dhi","ge","ghe","dhe","dhaa"].includes(bol);
    const ring = ["na","ta","tin","dhin","dha","tun","thun","dhi","tu"].includes(bol);
    const dry = ["ti","te","ka","ke","tit","re","kat","tirakita"].includes(bol);
    if(bass){ const o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.setValueAtTime(95,when); o.frequency.exponentialRampToValueAtTime(bol==="ge"||bol==="ghe"?125:70, when+0.25); g.gain.setValueAtTime(0.0001,when); g.gain.exponentialRampToValueAtTime(0.7*vol,when+0.008); g.gain.exponentialRampToValueAtTime(0.0001,when+0.55); o.connect(g); g.connect(c.destination); o.start(when); o.stop(when+0.6); live.push(o); }
    if(ring){ const f=midiToF(Tabla.saMidi()+12); const long = ["tin","dhin","tun","thun","dhi"].includes(bol); [1,2.01,3.02,4.1].forEach((k,i)=>{ const o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.value=f*k; const a=(0.32/(i+1))*vol; g.gain.setValueAtTime(0.0001,when); g.gain.exponentialRampToValueAtTime(a,when+0.004); g.gain.exponentialRampToValueAtTime(0.0001,when+(long?0.7:0.22)/(1+i*0.5)); o.connect(g); g.connect(c.destination); o.start(when); o.stop(when+0.8); live.push(o); }); }
    if(dry || ring){ const n=noiseSrc(c, 0.05), bp=c.createBiquadFilter(), g=c.createGain(); bp.type="bandpass"; bp.frequency.value= dry? 2400:3800; bp.Q.value=1.2; g.gain.setValueAtTime((dry?0.5:0.18)*vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+(dry?0.06:0.03)); n.connect(bp); bp.connect(g); g.connect(c.destination); n.start(when); n.stop(when+0.08); live.push(n); }
  }
};
function noiseSrc(c, dur){ const len=Math.floor(c.sampleRate*dur), b=c.createBuffer(1,len,c.sampleRate), d=b.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const s=c.createBufferSource(); s.buffer=b; return s; }
/* drum kit for band arrangements */
const Kit = {
  hit(kind, when, vol=0.7){ const c=ctx();
    if(kind==="kick"){ const o=c.createOscillator(), g=c.createGain(); o.frequency.setValueAtTime(130,when); o.frequency.exponentialRampToValueAtTime(45,when+0.15); g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+0.3); o.connect(g); g.connect(c.destination); o.start(when); o.stop(when+0.32); live.push(o); }
    else if(kind==="snare"){ const n=noiseSrc(c,0.2), hp=c.createBiquadFilter(), g=c.createGain(); hp.type="highpass"; hp.frequency.value=1200; g.gain.setValueAtTime(vol*0.55,when); g.gain.exponentialRampToValueAtTime(0.0001,when+0.16); n.connect(hp); hp.connect(g); g.connect(c.destination); n.start(when); n.stop(when+0.2); live.push(n); }
    else { const n=noiseSrc(c,0.06), hp=c.createBiquadFilter(), g=c.createGain(); hp.type="highpass"; hp.frequency.value=7000; g.gain.setValueAtTime(vol*0.25,when); g.gain.exponentialRampToValueAtTime(0.0001,when+0.045); n.connect(hp); hp.connect(g); g.connect(c.destination); n.start(when); n.stop(when+0.06); live.push(n); }
  }
};
const TAALS = {
  keherwa:{name:"Keherwa", beats:8, bols:["dha","ge","na","ti","na","ka","dhi","na"], vibhag:[4,4], tali:[0], khali:[4]},
  dadra:{name:"Dadra", beats:6, bols:["dha","dhi","na","dha","ti","na"], vibhag:[3,3], tali:[0], khali:[3]},
  teentaal:{name:"Teentaal", beats:16, bols:["dha","dhin","dhin","dha","dha","dhin","dhin","dha","dha","tin","tin","ta","ta","dhin","dhin","dha"], vibhag:[4,4,4,4], tali:[0,4,12], khali:[8]},
  rupak:{name:"Rupak", beats:7, bols:["tin","tin","na","dhi","na","dhi","na"], vibhag:[3,2,2], tali:[3,5], khali:[0]},
  jhaptaal:{name:"Jhaptaal", beats:10, bols:["dhi","na","dhi","dhi","na","ti","na","dhi","dhi","na"], vibhag:[2,3,2,3], tali:[0,2,7], khali:[5]},
  ektaal:{name:"Ektaal", beats:12, bols:["dhin","dhin","dhage","tirakita","tu","na","kat","ta","dhage","tirakita","dhi","na"], vibhag:[2,2,2,2,2,2], tali:[0,4,8,10], khali:[2,6]}
};
const Taal = {
  on:false, timer:null, next:0, i:0, id: S.get("taal","keherwa"), bpm: S.get("taalBpm",84), subs:new Set(),
  start(){ const c=ctx(); if(Taal.on) return; Taal.on=true; Taal.i=0; Taal.next=c.currentTime+0.1; Taal.tick(); Taal.timer=setInterval(Taal.tick,40); Taal.ui(); },
  stop(){ Taal.on=false; clearInterval(Taal.timer); Taal.ui(); Taal.subs.forEach(f=>f(-1)); },
  tick(){ const c=ctx(), T=TAALS[Taal.id], q=60/Taal.bpm;
    while(Taal.next < c.currentTime+0.15){ const k=Taal.i%T.beats; const bol=T.bols[k]; const parts= bol==="dhage"? ["dha","ge"] : bol==="tirakita"? ["ti","re","ki","ta"] : [bol];
      parts.forEach((p,j)=>Tabla.hit(p, Taal.next + j*q/parts.length, k===0?1:0.8));
      const when=Taal.next, kk=k; setTimeout(()=>{ if(Taal.on) Taal.subs.forEach(f=>f(kk)); }, Math.max(0,(when-c.currentTime)*1000));
      Taal.next+=q; Taal.i++; } },
  set(p){ Object.assign(Taal,p); S.set("taal",Taal.id); S.set("taalBpm",Taal.bpm); },
  ui(){ document.querySelectorAll("[data-taal]").forEach(b=>{ b.innerHTML=(Taal.on?icon("stop",16):icon("metro",16))+'<span class="bl">'+(Taal.on?"Stop taal":"Start taal")+"</span>"; b.classList.toggle("pri", !Taal.on); }); }
};

/* ============ RECORDER (takes kept on this device in IndexedDB) ============ */
const DB = {
  db:null,
  open(){ return new Promise((ok,no)=>{ if(DB.db) return ok(DB.db); let r; try{ r=indexedDB.open("gll",1); }catch(e){ return no(e); } r.onupgradeneeded=()=>{ r.result.createObjectStore("takes",{keyPath:"id"}); }; r.onsuccess=()=>{ DB.db=r.result; ok(DB.db); }; r.onerror=()=>no(r.error); }); },
  async put(o){ const d=await DB.open(); return new Promise((ok,no)=>{ const tx=d.transaction("takes","readwrite"); tx.objectStore("takes").put(o); tx.oncomplete=ok; tx.onerror=()=>no(tx.error); }); },
  async all(){ const d=await DB.open(); return new Promise((ok,no)=>{ const r=d.transaction("takes").objectStore("takes").getAll(); r.onsuccess=()=>ok(r.result||[]); r.onerror=()=>no(r.error); }); },
  async del(id){ const d=await DB.open(); return new Promise(ok=>{ const tx=d.transaction("takes","readwrite"); tx.objectStore("takes").delete(id); tx.oncomplete=ok; }); }
};
const Rec = {
  mr:null, chunks:[], t0:0, title:"",
  async start(title="Practice take"){
    if(!window.MediaRecorder){ toast("Recording isn't supported in this browser."); return false; }
    if(!Mic.on && !(await Mic.start())) return false;
    Rec.chunks=[]; Rec.title=title; Rec.t0=Date.now();
    try{ Rec.mr=new MediaRecorder(Mic.stream); }catch(e){ toast("Couldn't start recording."); return false; }
    Rec.mr.ondataavailable=e=>{ if(e.data && e.data.size) Rec.chunks.push(e.data); };
    Rec.mr.start(); return true;
  },
  stop(){ return new Promise(ok=>{ if(!Rec.mr || Rec.mr.state==="inactive") return ok(null); Rec.mr.onstop=async()=>{ const blob=new Blob(Rec.chunks,{type:Rec.mr.mimeType||"audio/mp4"}); const take={id:"t"+Date.now().toString(36), title:Rec.title, date:Date.now(), ms:Date.now()-Rec.t0, blob}; try{ await DB.put(take); }catch(e){} ok(take); }; Rec.mr.stop(); }); },
  get on(){ return !!(Rec.mr && Rec.mr.state==="recording"); }
};

/* After the mic, iPhone keeps the old audio route (earpiece, quiet) until the audio context is rebuilt. */
function resetRoute(){
  try{ if(typeof actx==="undefined" || !actx) return; const old=actx; actx=null; try{ old.close(); }catch(e){}
    const c=ctx(); if(!c) return; const t=c.currentTime+0.1;
    if(Tanpura.on){ Tanpura.next=t; } if(Taal.on){ Taal.next=t; }
  }catch(e){}
}
/* iPhone: a short silent <audio> clip played from the first tap moves web audio to the media channel,
   so it plays even with the ring/silent switch on (older iOS without navigator.audioSession). */
let unlocked=false;
function unlock(){ if(unlocked) return; unlocked=true;
  try{ if(navigator.audioSession && !(Mic.on)) navigator.audioSession.type="playback"; }catch(e){}
  try{ const a=new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="); a.setAttribute("playsinline",""); a.volume=0.01; const p=a.play(); if(p&&p.catch) p.catch(()=>{}); }catch(e){}
  try{ ctx(); }catch(e){}
}
["touchend","click","keydown"].forEach(ev=>document.addEventListener(ev, unlock, {capture:true, passive:true}));
setInterval(()=>{ if(Mic.on && !Mic.subs.size && !(window.Rec && Rec.on) && Date.now()-(Mic._started||0)>20000) Mic.stop(); }, 5000);
window.Mic=Mic; window.Sound={ resetRoute, sched, playAt, toneAt, clickAt, midiToF, fToMidi, NOTE, NOTEF, Kit, noiseSrc }; window.Tanpura=Tanpura; window.Tabla=Tabla; window.Taal=Taal; window.TAAL_DEFS=TAALS; window.Rec=Rec; window.TakeDB=DB;
})();
