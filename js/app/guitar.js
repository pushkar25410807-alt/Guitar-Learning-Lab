/* Your guitar: type (acoustic steel / classical nylon / electric clean or overdrive), recorded sample playback
   that replaces the synthesised pluck everywhere, a small room reverb, first-run setup, and the "My guitar" card.
   Samples: FluidR3 GM soundfont (CC BY 3.0) via gleitz/midi-js-soundfonts. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, sheet, closeSheet, Look} = App;
const TYPES={
  acoustic:{name:"Acoustic", sub:"steel strings, bright and loud", folder:"steel", gain:1.15},
  classical:{name:"Classical", sub:"nylon strings, warm and soft", folder:"nylon", gain:1.3},
  electric:{name:"Electric", sub:"through an amp: clean or overdrive", folder:"electric", gain:1.1}
};
const SM=[]; for(let m=40;m<=88;m+=3) SM.push(m);
const synthPlay=window.play;
const Guitar = {
  TYPES,
  get type(){ return TYPES[S.get("gtype","acoustic")]? S.get("gtype","acoustic") : "acoustic"; },
  get tone(){ return S.get("gtone","clean"); },
  get engine(){ return S.get("gsound","real"); },
  get room(){ return S.get("groom",true); },
  sets:{}, loading:{},
  folder(){ return this.type==="electric" && this.tone==="drive"? "drive" : TYPES[this.type].folder; },
  gain(){ return this.folder()==="drive"? 0.8 : TYPES[this.type].gain; },
  ready(){ if(this.engine!=="real") return null; const s=this.sets[this.folder()]; return s && s.done? s.b : null; },
  async load(f=this.folder()){
    if(this.sets[f] && this.sets[f].done) return true; if(this.loading[f]) return this.loading[f];
    const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext; const dec=new OAC(1,1,44100);
    this.loading[f]=(async()=>{ const b={}; let ok=0;
      await Promise.all(SM.map(async m=>{ try{ const r=await fetch(`sounds/${f}/m${m}.mp3`); if(!r.ok) return; const ab=await r.arrayBuffer(); b[m]=await new Promise((res,rej)=>{ const p=dec.decodeAudioData(ab,res,rej); if(p&&p.then) p.then(res,rej); }); ok++; }catch(e){} }));
      if(ok>=SM.length-2){ this.sets[f]={done:true, b}; return true; } this.loading[f]=null; return false; })();
    return this.loading[f];
  },
  set(o){ ["type","tone","engine","room"].forEach(k=>{ if(o[k]!==undefined) S.set({type:"gtype",tone:"gtone",engine:"gsound",room:"groom"}[k], o[k]); }); this.load(); document.dispatchEvent(new CustomEvent("guitarchange")); },
  bus(c){ if(c._gbus) return c._gbus; const comp=c.createDynamicsCompressor(); comp.threshold.value=-14; comp.knee.value=10; comp.ratio.value=3; comp.attack.value=0.005; comp.release.value=0.2; comp.connect(c.destination);
    const dry=c.createGain(); dry.connect(comp); const wet=c.createGain(); wet.gain.value= this.room? (this.type==="electric"? 0.12 : 0.2) : 0; const cv=c.createConvolver(); cv.buffer=irBuf(c); cv.connect(wet); wet.connect(comp);
    const inp=c.createGain(); inp.connect(dry); inp.connect(cv); c._gbus=inp; c._gwet=wet; return inp; },
  strum(names){ /* quick demo strum of a G chord */ ctx(); [43,47,50,55,59,67].forEach((m,i)=>play(m, 0.05+i*0.035, 0.5)); }
};
function irBuf(c){ const len=Math.floor(c.sampleRate*1.4), b=c.createBuffer(2,len,c.sampleRate); for(let ch=0;ch<2;ch++){ const d=b.getChannelData(ch); for(let i=0;i<len;i++){ const t=i/c.sampleRate; d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)*Math.exp(-t*3.2)*(t<0.012?t/0.012:1); } } return b; }
window.Guitar=Guitar;

/* replaces the old synth pluck used by every screen */
window.play=function(midi, when=0, vol=0.55){
  const set=Guitar.ready(); if(!set) return synthPlay(midi, when, vol);
  const c=ctx(); if(!c) return;
  let best=SM[0]; for(const m of SM) if(Math.abs(m-midi)<Math.abs(best-midi)) best=m;
  const buf=set[best]; if(!buf) return synthPlay(midi, when, vol);
  const src=c.createBufferSource(); src.buffer=buf; src.playbackRate.value=Math.pow(2,(midi-best)/12);
  const g=c.createGain(); const t=c.currentTime+when; g.gain.setValueAtTime(vol*Guitar.gain(), t);
  const dur=Math.min(buf.duration/src.playbackRate.value, 3.2); g.gain.setTargetAtTime(0.0001, t+dur-0.35, 0.12);
  src.connect(g); g.connect(Guitar.bus(c)); src.start(t); src.stop(t+dur+0.4);
  try{ live.push(src); trimLive(); }catch(e){}
};
document.addEventListener("guitarchange",()=>{ try{ if(typeof actx!=="undefined" && actx && actx._gwet) actx._gwet.gain.value= Guitar.room? (Guitar.type==="electric"?0.12:0.2) : 0; }catch(e){} });
// start loading after the page settles (and again on first tap, which is when audio is allowed)
setTimeout(()=>Guitar.load(), 1200);

/* ---------- pictures of the three guitars ---------- */
function gtSVG(t, on){ const ink=on?"var(--accent-ink)":"var(--ink)", body=on?"rgba(255,255,255,.18)":"var(--soft)";
  const shapes={
    acoustic:`<path d="M30 58c-12 0-18 8-18 16 0 10 9 16 19 16s19-6 19-16c0-6-4-9-4-13 0-5 4-7 4-13 0-8-8-12-15-12s-15 4-15 12c0 6 4 8 4 13" fill="${body}" stroke="${ink}" stroke-width="2"/><circle cx="31" cy="66" r="5" fill="none" stroke="${ink}" stroke-width="2"/><rect x="29" y="6" width="4" height="34" fill="${ink}"/><rect x="26" y="2" width="10" height="7" rx="2" fill="${ink}"/>`,
    classical:`<path d="M30 58c-11 0-16 7-16 15 0 9 8 15 17 15s17-6 17-15c0-5-4-8-4-12 0-5 3-7 3-12 0-7-7-10-13-10s-14 3-14 10c0 5 3 7 3 12" fill="${body}" stroke="${ink}" stroke-width="2"/><circle cx="31" cy="64" r="6" fill="none" stroke="${ink}" stroke-width="2"/><rect x="28.5" y="8" width="5" height="32" fill="${ink}"/><rect x="25" y="1" width="12" height="9" rx="1" fill="none" stroke="${ink}" stroke-width="2"/>`,
    electric:`<path d="M22 50c-8 2-12 10-10 20s10 16 20 15 17-8 16-16c0-5-4-7-3-11 1-5 6-8 4-12-2-3-6-2-9 1-3 2-5 2-7 0" fill="${body}" stroke="${ink}" stroke-width="2"/><rect x="24" y="60" width="14" height="3" fill="${ink}"/><rect x="24" y="68" width="14" height="3" fill="${ink}"/><rect x="29" y="6" width="4" height="46" fill="${ink}"/><path d="M27 2h10l-2 8h-8z" fill="${ink}"/>`};
  return `<svg viewBox="0 0 62 92" width="44" height="64" aria-hidden="true">${shapes[t]}</svg>`; }
function typePicker(onPick){ const g=h("div",{class:"grid3", style:"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"});
  Object.keys(TYPES).forEach(k=>{ const on=Guitar.type===k; g.appendChild(h("button",{type:"button", class:"tile", "aria-pressed":String(on), style:`align-items:center;text-align:center;padding:12px 6px;${on?"background:var(--accent);color:var(--accent-ink);border-color:var(--accent)":""}`, onclick:()=>onPick(k), html:`${gtSVG(k,on)}<b style="color:inherit">${TYPES[k].name}</b><span style="color:inherit;opacity:.8;font-size:11.5px">${TYPES[k].sub}</span>`})); }); return g; }

/* ---------- "My guitar" card (Settings) ---------- */
Guitar.card=function(){
  const c=card(h2row("My guitar","sound and lessons follow it"));
  const draw=()=>{ while(c.children.length>1) c.removeChild(c.lastChild);
    c.appendChild(typePicker(k=>{ Guitar.set({type:k}); draw(); Guitar.load().then(()=>Guitar.strum()); }));
    if(Guitar.type==="electric") c.appendChild(chips([["clean","Clean amp"],["drive","Overdrive"]], Guitar.tone, v=>{ Guitar.set({tone:v}); Guitar.load().then(()=>Guitar.strum()); }));
    c.appendChild(h("span",{class:"lbl2", text:"Sound"}));
    c.appendChild(chips([["real","Recorded guitar"],["synth","Classic synth (lighter)"]], Guitar.engine, v=>{ Guitar.set({engine:v}); Guitar.strum(); }));
    c.appendChild(h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Room sound"}), h("span",{text:"a little reverb, like playing in a room"})), h("input",{type:"checkbox", class:"sw", ...(Guitar.room?{checked:true}:{}), onchange:e=>Guitar.set({room:e.target.checked})})));
    const st=h("span",{class:"tiny muted"}); c.appendChild(h("div",{class:"row2"}, btn("Hear it",{pri:true, icon:"playf", on:async()=>{ st.textContent="Loading…"; await Guitar.load(); st.textContent= Guitar.ready()? "Recorded samples ready" : (Guitar.engine==="synth"? "Using the classic synth" : "Couldn't load the samples (offline?). Using the synth for now."); Guitar.strum(); }}), st));
    c.appendChild(h("p",{class:"tiny muted", text:"Lessons, tips and the course adapt to the guitar you choose (for example: amp and gain lessons for electric, rest strokes for classical)."}));
  }; draw(); return c; };

/* ---------- first-run setup ---------- */
Guitar.onboard=function(){
  let step=0; const ans={type:Guitar.type, tone:"clean", hand: Look.get().lefty?"left":"right", lvl:"new", goal:20, names: Look.get().sargam?"sargam":"west"};
  sheet((sh, close)=>{
    const body=h("div",{class:"stack", style:"gap:12px"}); sh.appendChild(body);
    const steps=[
      ()=>[h("h2",{style:"margin:0;font-size:22px", text:"Welcome, Pushkar"}), h("p",{class:"p", text:"Four quick questions so the lessons, sounds and plan fit you. You can change all of this later in Settings."}), h("span",{class:"lbl2", text:"Which guitar do you play?"}), typePicker(k=>{ ans.type=k; Guitar.set({type:k}); Guitar.load().then(()=>Guitar.strum()); render(); }), ans.type==="electric"? chips([["clean","Clean amp"],["drive","Overdrive"]], ans.tone, v=>{ ans.tone=v; Guitar.set({tone:v}); }) : null],
      ()=>[h("span",{class:"lbl2", text:"Which hand strums or picks?"}), chips([["right","Right hand (standard)"],["left","Left hand"]], ans.hand, v=>{ ans.hand=v; }), h("span",{class:"lbl2", text:"Note names on fretboards"}), chips([["sargam","Indian · Sa Re Ga"],["west","Western · C D E"]], ans.names, v=>{ ans.names=v; })],
      ()=>[h("span",{class:"lbl2", text:"Where are you now?"}), chips([["new","Just starting"],["chords","I know a few chords"],["songs","I play simple songs"],["read","I can read some notation"]], ans.lvl, v=>{ ans.lvl=v; }, ""), h("p",{class:"tiny muted", text:"Every lesson stays open; this only chooses where your plan starts. You can also take the placement test in Learn."})],
      ()=>[h("span",{class:"lbl2", text:"How long can you practice on most days?"}), chips([[10,"10 min"],[20,"20 min"],[30,"30 min"],[45,"45 min"],[60,"1 hour"]], ans.goal, v=>{ ans.goal=+v; }), h("p",{class:"p", text:"Short and daily beats long and rare. Today's session is sized to this."})]
    ];
    const render=()=>{ body.innerHTML=""; body.appendChild(h("div",{class:"row2", style:"justify-content:space-between"}, h("span",{class:"kick", text:`Step ${step+1} of ${steps.length}`}), h("div",{style:"display:flex;gap:4px", html:steps.map((_,i)=>`<i style="width:22px;height:5px;border-radius:3px;background:${i<=step?"var(--accent)":"var(--line)"}"></i>`).join("")})));
      steps[step]().forEach(x=>x&&body.appendChild(x));
      body.appendChild(h("div",{class:"row2"}, step>0? btn("Back",{on:()=>{ step--; render(); }}) : null, btn(step<steps.length-1?"Next":"Start learning",{pri:true, icon:step<steps.length-1?"chev":"check", on:()=>{ if(step<steps.length-1){ step++; render(); } else finish(); }}))); };
    function finish(){ Guitar.set({type:ans.type, tone:ans.tone}); Look.set({lefty: ans.hand==="left", sargam: ans.names==="sargam"}); S.set("dailyGoal",ans.goal); S.set("weekGoal",ans.goal*7);
      const start={new:"0-1", chords:"2-1", songs:"3-1", read:"4-1"}[ans.lvl]; S.set("startLesson",start); const all=Lessons.ALL(); const i=all.findIndex(l=>l.id===start); if(i>0) S.set("lastLesson", all[i-1].id);
      S.set("onboarded",true); close(); toast("All set. Today's plan is ready."); go("today",null,{replace:true}); }
    render();
  },{label:"Set up the app"});
};
})();
