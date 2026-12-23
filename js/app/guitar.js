/* Your instrument: acoustic, classical, 12-string, electric (single-coil / humbucker, pickup position),
   hollow-body jazz, and bass (4 or 5 strings; finger, pick, slap or fretless). Recorded samples replace the
   synthesised pluck everywhere and play through your rig (js/app/rig.js).
   Samples: FluidR3 GM soundfont (CC BY 3.0) via gleitz/midi-js-soundfonts. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, sheet, Look} = App;
const INSTR={
  acoustic:{name:"Acoustic", sub:"steel strings", fam:"acoustic", folder:"steel", gain:1.15},
  classical:{name:"Classical", sub:"nylon strings", fam:"classical", folder:"nylon", gain:1.3},
  twelve:{name:"12-string", sub:"paired strings", fam:"acoustic", folder:"steel", gain:0.95, twelve:true},
  electric_sc:{name:"Electric", sub:"single-coil, bright", fam:"electric", folder:"electric", gain:1.1, pick:"sc"},
  electric_hb:{name:"Electric", sub:"humbucker, thick", fam:"electric", folder:"electric", gain:1.1, pick:"hb"},
  hollow:{name:"Hollow-body", sub:"jazz, mellow", fam:"electric", folder:"jazz", gain:1.2, pick:"hb"},
  bass4:{name:"Bass", sub:"4 strings · E A D G", fam:"bass", bass:true, open:[43,38,33,28]},
  bass5:{name:"Bass", sub:"5 strings · B E A D G", fam:"bass", bass:true, open:[43,38,33,28,23]}
};
const BSTYLE={finger:["Fingers","bfinger"], pick:["Pick","bpick"], slap:["Slap","bslap"], fretless:["Fretless","bfretless"]};
const GT_SM=[]; for(let m=40;m<=88;m+=3) GT_SM.push(m);
const BS_SM=[]; for(let m=22;m<=70;m+=3) BS_SM.push(m);
const synthPlay=window.play;
// one-time move from the earlier setting
if(!S.get("inst",null)){ const old=S.get("gtype",null); if(old){ S.set("inst", old==="electric"? "electric_sc" : old); if(old==="electric" && S.get("gtone","clean")==="drive") S.set("rigPresetPending","crunch"); } }
const Guitar = {
  INSTR, BSTYLE,
  _peek:null,   // set briefly to preview another instrument's sound without choosing it (the showroom's Hear it)
  get id(){ if(this._peek && INSTR[this._peek]) return this._peek; return INSTR[S.get("inst","acoustic")]? S.get("inst","acoustic") : "acoustic"; },
  /* wakes the audio inside the tap itself: iPhones put it to sleep when the app goes to the background and only let a tap wake it,
     so waiting for the samples first (an await) would leave the riff silent */
  wake(){ if(window.APP_MUTED){ try{ window.soundMute(false); App.toast("Phone sound is on"); }catch(e){} }   // asking to hear it turns phone sound back on
    try{ const c=ctx(); if(c){ const b=c.createBuffer(1,1,22050), s0=c.createBufferSource(); s0.buffer=b; s0.connect(c.destination); s0.start(0); } }catch(e){} return true; },
  preview(id){ this.wake(); this._peek=id; const p=this.load(); this._peek=null; return p.then(()=>{ this._peek=id; try{ this.riff(); } finally { this._peek=null; } }); },
  get def(){ return INSTR[this.id]; },
  get type(){ return this.def.fam; },               // acoustic | classical | electric | bass (used by lessons)
  get bstyle(){ return BSTYLE[S.get("bstyle","finger")]? S.get("bstyle","finger") : "finger"; },
  get pickpos(){ return S.get("pickpos","bridge"); },
  get engine(){ return S.get("gsound","real"); },
  get room(){ return S.get("groom",true); },
  sets:{}, loading:{},
  folder(){ return this.def.bass? BSTYLE[this.bstyle][1] : this.def.folder; },
  sm(f){ return f.startsWith("b")? BS_SM : GT_SM; },
  gain(){ return this.def.bass? 1.25 : this.def.gain; },
  ready(f=this.folder()){ if(this.engine!=="real") return null; const s=this.sets[f]; return s && s.done? s.b : null; },
  async load(f=this.folder()){
    if(this.sets[f] && this.sets[f].done) return true; if(this.loading[f]) return this.loading[f];
    const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext; const dec=new OAC(1,1,44100); const SM=this.sm(f);
    this.loading[f]=(async()=>{ const b={}; let ok=0;
      await Promise.all(SM.map(async m=>{ try{ const r=await fetch(`sounds/${f}/m${m}.mp3`); if(!r.ok) return; const ab=await r.arrayBuffer(); b[m]=await new Promise((res,rej)=>{ const p=dec.decodeAudioData(ab,res,rej); if(p&&p.then) p.then(res,rej); }); ok++; }catch(e){} }));
      if(ok>=SM.length-2){ this.sets[f]={done:true, b, sm:SM}; return true; } this.loading[f]=null; return false; })();
    return this.loading[f];
  },
  set(o){ const famBefore=this.type;
    if(o.inst!==undefined) S.set("inst",o.inst); if(o.bstyle!==undefined) S.set("bstyle",o.bstyle); if(o.pickpos!==undefined) S.set("pickpos",o.pickpos);
    if(o.engine!==undefined) S.set("gsound",o.engine); if(o.room!==undefined) S.set("groom",o.room);
    this.load(); document.dispatchEvent(new CustomEvent("guitarchange")); try{ Rig.rebuild(); }catch(e){}
    if((famBefore==="bass") !== (this.type==="bass") && !o.quiet){ famSwitch(this.type==="bass"); } },
  /* plays one sample set straight to the speakers (other band parts, comping), not through your rig */
  playDirect(f, midi, when=0, vol=0.5){ const set=this.ready(f); if(!set){ this.load(f); return synthPlay(midi, when, vol); } const c=ctx(); if(!c) return; playBuf(c, set, this.sets[f].sm, midi, c.currentTime+when, vol, directBus(c)); },
  riff(){ ctx(); if(this.def.bass){ [[28,0],[28,.5],[35,1],[33,1.5],[31,2],[28,2.5],[40,3],[38,3.5]].forEach(([m,t])=>play(m+(this.id==="bass5"?0:0), 0.05+t*0.32, 0.6)); }
    else { [40,47,52,55,59,64].forEach((m,i)=>play(m, 0.05+i*0.03, 0.42)); [[64,1.2],[67,1.45],[69,1.7],[71,2.2],[69,2.45],[67,2.7]].forEach(([m,t])=>play(m, t, 0.5)); } }
};
function directBus(c){ if(c._dbus) return c._dbus; const g=c.createGain(); g.gain.value=0.9; g.connect(c.destination); c._dbus=g; return g; }
function playBuf(c, set, SM, midi, t, vol, dest, rate=1){
  let best=SM[0]; for(const m of SM) if(Math.abs(m-midi)<Math.abs(best-midi)) best=m;
  const buf=set[best]; if(!buf) return;
  const src=c.createBufferSource(); src.buffer=buf; src.playbackRate.value=Math.pow(2,(midi-best)/12)*rate;
  const g=c.createGain(); g.gain.setValueAtTime(vol, t);
  const nd=Guitar._dur, dur=Math.min(buf.duration/src.playbackRate.value, nd||3.2); if(nd&&nd<1.2) g.gain.setTargetAtTime(0.0001, t+dur*0.8, 0.025); else g.gain.setTargetAtTime(0.0001, t+dur-0.35, 0.12);   // _dur: a riff's own note length (My rig)
  src.connect(g); g.connect(dest); src.start(t); src.stop(t+dur+0.4);
  try{ live.push(src); trimLive(); }catch(e){}
}
/* switching between guitar and bass restarts the app (the course, notation and lessons are set up for one or the
   other at start-up); a calm "Switching to bass" screen covers the restart, the startup animation is skipped and the
   screen fades away on the other side */
function famScreen(bass, pct){ const d=document.createElement("div"); d.className="famswitch"; d.setAttribute("role","status");
  const art=(Guitar.art? Guitar.art(Guitar.id,{w:94,h:250}) : "");
  d.innerHTML=`<div class="fs-art"><div class="fs-glow"></div>${art}</div><div class="fs-k">SWITCHING TO ${bass?"BASS":"GUITAR"}</div>
    <div class="fs-t">Setting up your<br>${bass?"bass":"guitar"} lessons</div><div class="fs-bar"><i style="width:${pct}%"></i></div>
    <div class="fs-s">${bass?"Bass clef, bass lines and the bass course":"Treble clef, chords and the guitar course"}<br>Back in a moment</div>`;
  document.body.appendChild(d); return d; }
function famSwitch(bass){ try{ sessionStorage.setItem("fl-famswitch", bass?"bass":"guitar"); }catch(e){}
  const d=famScreen(bass, 8); requestAnimationFrame(()=>{ d.classList.add("in"); const i=d.querySelector(".fs-bar i"); i.style.transition="width 1.1s ease-out"; requestAnimationFrame(()=>i.style.width="70%"); });
  setTimeout(()=>location.reload(), 1100); }
(function(){ let was=null; try{ was=sessionStorage.getItem("fl-famswitch"); sessionStorage.removeItem("fl-famswitch"); }catch(e){}
  if(!was) return; window.__famSwitched=true;
  const show=()=>{ const d=famScreen(was==="bass", 100); d.classList.add("in","now"); setTimeout(()=>{ d.classList.remove("in"); setTimeout(()=>d.remove(), 600); }, 700); };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", show); else setTimeout(show, 0); })();
window.Guitar=Guitar; window.Inst={ isBass:()=>Guitar.def.bass===true, open:()=>Guitar.def.open||[64,59,55,50,45,40], id:()=>Guitar.id };
window.SCORE_CLEF = Inst.isBass()? "bass" : "treble";

/* replaces the old synth pluck used by every screen: your instrument, through your rig */
let soundingT=null;
window.play=function(midi, when=0, vol=0.55){
  document.body.classList.add("sounding"); clearTimeout(soundingT); soundingT=setTimeout(()=>document.body.classList.remove("sounding"), (when+1.2)*1000);
  const f=Guitar.folder(), set=Guitar.ready(f); const c=ctx(); if(!c) return;
  const dest= window.Rig? Rig.input(c) : c.destination;
  if(!set) return synthPlay(midi, when, vol);
  const t=c.currentTime+when, v=vol*Guitar.gain(), SM=Guitar.sets[f].sm;
  playBuf(c, set, SM, midi, t, v, dest);
  if(Guitar.def.twelve){ const up= midi<55? midi+12 : midi; playBuf(c, set, SM, up, t+0.012, v*(midi<55?0.55:0.5), dest, midi>=55? 1.004 : 1); }
};
setTimeout(()=>Guitar.load(), 1200);

/* ---------- pictures ---------- */
function instSVG(id, on, w=44, hgt=64){ const ink=on?"var(--accent-ink)":"var(--ink)", body=on?"rgba(255,255,255,.18)":"var(--soft)"; const d=INSTR[id];
  const ac=`<path d="M30 58c-12 0-18 8-18 16 0 10 9 16 19 16s19-6 19-16c0-6-4-9-4-13 0-5 4-7 4-13 0-8-8-12-15-12s-15 4-15 12c0 6 4 8 4 13" fill="${body}" stroke="${ink}" stroke-width="2"/><circle cx="31" cy="66" r="5" fill="none" stroke="${ink}" stroke-width="2"/>`;
  const shapes={
    acoustic: ac+`<rect x="29" y="6" width="4" height="34" fill="${ink}"/><rect x="26" y="2" width="10" height="7" rx="2" fill="${ink}"/>`,
    twelve: ac+`<rect x="29" y="8" width="4" height="32" fill="${ink}"/><rect x="25" y="0" width="12" height="11" rx="2" fill="${ink}"/><g fill="${body}">${[2,5,8].map(y=>`<circle cx="28" cy="${y+1}" r="1"/><circle cx="34" cy="${y+1}" r="1"/>`).join("")}</g>`,
    classical:`<path d="M30 58c-11 0-16 7-16 15 0 9 8 15 17 15s17-6 17-15c0-5-4-8-4-12 0-5 3-7 3-12 0-7-7-10-13-10s-14 3-14 10c0 5 3 7 3 12" fill="${body}" stroke="${ink}" stroke-width="2"/><circle cx="31" cy="64" r="6" fill="none" stroke="${ink}" stroke-width="2"/><rect x="28.5" y="8" width="5" height="32" fill="${ink}"/><rect x="25" y="1" width="12" height="9" rx="1" fill="none" stroke="${ink}" stroke-width="2"/>`,
    electric_sc:`<path d="M22 50c-8 2-12 10-10 20s10 16 20 15 17-8 16-16c0-5-4-7-3-11 1-5 6-8 4-12-2-3-6-2-9 1-3 2-5 2-7 0" fill="${body}" stroke="${ink}" stroke-width="2"/>${[58,64,70].map(y=>`<rect x="25" y="${y}" width="12" height="2.6" rx="1" fill="${ink}"/>`).join("")}<rect x="29" y="6" width="4" height="46" fill="${ink}"/><path d="M27 2h10l-2 8h-8z" fill="${ink}"/>`,
    electric_hb:`<path d="M30 46c-9 0-16 7-16 18 0 12 7 21 17 21s17-8 17-19c0-6-3-9-3-13 0-3 3-5 1-8-3-3-6 1-9 1-2 0-4 0-7 0" fill="${body}" stroke="${ink}" stroke-width="2"/><rect x="24" y="58" width="14" height="5" rx="1.5" fill="none" stroke="${ink}" stroke-width="1.6"/><rect x="24" y="68" width="14" height="5" rx="1.5" fill="none" stroke="${ink}" stroke-width="1.6"/><rect x="29" y="6" width="4" height="42" fill="${ink}"/><path d="M26 1h10l-1 8h-8z" fill="${ink}"/>`,
    hollow:`<path d="M31 46c-12 0-19 9-19 21s8 20 19 20 19-8 19-20-7-21-19-21z" fill="${body}" stroke="${ink}" stroke-width="2"/><path d="M20 58c2 5 2 10 0 14M42 58c-2 5-2 10 0 14" stroke="${ink}" stroke-width="1.8" fill="none"/><rect x="25" y="62" width="12" height="4" rx="1" fill="${ink}"/><rect x="29" y="6" width="4" height="42" fill="${ink}"/><path d="M26 1h10l-1 8h-8z" fill="${ink}"/>`,
    bass4:`<path d="M22 56c-8 2-12 10-10 19s10 14 19 13 16-7 15-15c0-4-3-6-2-10 1-4 5-7 3-10-2-3-5-2-8 1-3 2-4 2-6 0" fill="${body}" stroke="${ink}" stroke-width="2"/><rect x="24" y="68" width="14" height="3" rx="1" fill="${ink}"/><rect x="29.2" y="4" width="3.6" height="54" fill="${ink}"/><rect x="26" y="0" width="10" height="7" rx="1.5" fill="${ink}"/>`,
  };
  shapes.bass5=shapes.bass4.replace('width="10" height="7"','width="12" height="8"');
  return `<svg viewBox="0 0 62 92" width="${w}" height="${hgt}" aria-hidden="true">${shapes[id]||shapes.acoustic}</svg>`; }
Guitar.instSVG=instSVG;

function instPicker(onPick, opts={}){ const g=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"});
  Object.keys(INSTR).forEach(k=>{ const on=Guitar.id===k; const d=INSTR[k]; g.appendChild(h("button",{type:"button", class:"tile", "aria-pressed":String(on), "aria-label":`${d.name}, ${d.sub}`, style:`align-items:center;text-align:center;padding:8px 2px;gap:2px;${on?"background:var(--accent);color:var(--accent-ink);border-color:var(--accent)":""}`, onclick:()=>onPick(k), html:`<span class="instpic">${Guitar.instSVG(k,on,34,92)}</span><b style="color:inherit;font-size:12.5px">${d.name}</b><span style="color:inherit;opacity:.8;font-size:10.5px;line-height:1.2">${d.sub}</span>`})); }); return g; }
Guitar.instPicker=instPicker;
function instOptions(onChange){ const d=Guitar.def; const box=h("div",{class:"stack", style:"gap:6px"});
  if(d.pick) { box.appendChild(h("span",{class:"lbl2", text:"Pickup position"})); box.appendChild(chips([["neck","Neck · warm"],["middle","Middle"],["bridge","Bridge · bright"]], Guitar.pickpos, v=>{ Guitar.set({pickpos:v}); onChange&&onChange(); })); }
  if(d.bass){ box.appendChild(h("span",{class:"lbl2", text:"Playing style"})); box.appendChild(chips(Object.keys(BSTYLE).map(k=>[k,BSTYLE[k][0]]), Guitar.bstyle, v=>{ Guitar.set({bstyle:v}); Guitar.load().then(()=>Guitar.riff()); onChange&&onChange(); })); }
  return box; }
Guitar.instOptions=instOptions;

/* ---------- "My instrument" card (Settings) ---------- */
Guitar.card=function(){
  const c=card(h2row("My instrument","sound and lessons follow it"));
  const draw=()=>{ while(c.children.length>1) c.removeChild(c.lastChild);
    c.appendChild(instPicker(k=>{ const wasBass=Inst.isBass(); Guitar.set({inst:k}); if(wasBass===Inst.isBass()){ draw(); Guitar.load().then(()=>Guitar.riff()); } }));
    c.appendChild(instOptions(draw));
    c.appendChild(btn("Open my rig (amps and pedals)",{icon:"bolt", on:()=>go("rig")}));
    c.appendChild(h("span",{class:"lbl2", text:"Sound"}));
    c.appendChild(chips([["real","Recorded instrument"],["synth","Classic synth (lighter)"]], Guitar.engine, v=>{ Guitar.set({engine:v}); Guitar.riff(); }));
    c.appendChild(h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Room sound"}), h("span",{text:"a little natural reverb when your rig has none"})), h("input",{type:"checkbox", class:"sw", ...(Guitar.room?{checked:true}:{}), onchange:e=>Guitar.set({room:e.target.checked})})));
    const st=h("span",{class:"tiny muted"}); c.appendChild(h("div",{class:"row2"}, btn("Hear it",{pri:true, icon:"playf", on:async()=>{ st.textContent="Loading…"; await Guitar.load(); st.textContent= Guitar.ready()? "Recorded samples ready" : (Guitar.engine==="synth"? "Using the classic synth" : "Couldn't load the samples (offline?). Using the synth for now."); Guitar.riff(); }}), st));
    c.appendChild(h("p",{class:"tiny muted", text:"Choosing a bass turns the whole app into a bass app: bass clef, a 4- or 5-string neck, the bass course and bass practice."}));
  }; draw(); return c; };

/* ---------- first-run setup ---------- */
Guitar.onboard=function(){
  let step=0; const ans={inst:Guitar.id, hand: Look.get().lefty?"left":"right", lvl:"new", goal:20, names: Look.get().sargam?"sargam":"west"};
  sheet((sh, close)=>{
    const body=h("div",{class:"stack", style:"gap:12px"}); sh.appendChild(body);
    const steps=[
      ()=>[h("h2",{style:"margin:0;font-size:22px", text:"Welcome, Pushkar"}), h("p",{class:"p", text:"Four quick questions so the lessons, sounds and plan fit you. You can change all of this later in Settings."}), h("span",{class:"lbl2", text:"What do you play?"}), instPicker(k=>{ ans.inst=k; Guitar.set({inst:k, quiet:true}); Guitar.load().then(()=>Guitar.riff()); render(); }), instOptions(()=>{})],
      ()=>[h("span",{class:"lbl2", text:"Which hand plucks or strums?"}), chips([["right","Right hand (standard)"],["left","Left hand"]], ans.hand, v=>{ ans.hand=v; }), h("span",{class:"lbl2", text:"Note names on the neck"}), chips([["sargam","Indian · Sa Re Ga"],["west","Western · C D E"]], ans.names, v=>{ ans.names=v; })],
      ()=>[h("span",{class:"lbl2", text:"Where are you now?"}), chips([["new","Just starting"],["chords","I know the basics"],["songs","I play simple songs"],["read","I can read some notation"]], ans.lvl, v=>{ ans.lvl=v; }, ""), h("p",{class:"tiny muted", text:"Every lesson stays open; this only chooses where your plan starts."})],
      ()=>[h("span",{class:"lbl2", text:"How long can you practice on most days?"}), chips([[10,"10 min"],[20,"20 min"],[30,"30 min"],[45,"45 min"],[60,"1 hour"]], ans.goal, v=>{ ans.goal=+v; }), h("p",{class:"p", text:"Short and daily beats long and rare. Today's session is sized to this."})]
    ];
    const render=()=>{ body.innerHTML=""; body.appendChild(h("div",{class:"row2", style:"justify-content:space-between"}, h("span",{class:"kick", text:`Step ${step+1} of ${steps.length}`}), h("div",{style:"display:flex;gap:4px", html:steps.map((_,i)=>`<i style="width:22px;height:5px;border-radius:3px;background:${i<=step?"var(--accent)":"var(--line)"}"></i>`).join("")})));
      steps[step]().forEach(x=>x&&body.appendChild(x));
      body.appendChild(h("div",{class:"row2"}, step>0? btn("Back",{on:()=>{ step--; render(); }}) : null, btn(step<steps.length-1?"Next":"Start learning",{pri:true, icon:step<steps.length-1?"chev":"check", on:()=>{ if(step<steps.length-1){ step++; render(); } else finish(); }}))); };
    function finish(){ Look.set({lefty: ans.hand==="left", sargam: ans.names==="sargam"}); S.set("dailyGoal",ans.goal); S.set("weekGoal",ans.goal*7);
      const bass=Inst.isBass(); const start= bass? {new:"b0-1", chords:"b2-1", songs:"b4-1", read:"b5-1"}[ans.lvl] : {new:"0-1", chords:"2-1", songs:"3-1", read:"4-1"}[ans.lvl];
      S.set("startLesson",start); const all=Lessons.ALL(); const i=all.findIndex(l=>l.id===start); if(i>0) S.set("lastLesson", all[i-1].id);
      S.set("onboarded",true); close(); const needReload= (window.SCORE_CLEF==="bass")!==bass; if(needReload){ toast("Setting up the app for "+(bass?"bass":"guitar")+"…"); setTimeout(()=>location.reload(),700); } else { toast("All set. Today's plan is ready."); go("today",null,{replace:true}); } }
    render();
  },{label:"Set up the app"});
};
})();
