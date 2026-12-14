/* Technique studio: animated demos in time with the sound, views (player / audience / left-handed),
   speed control, right-vs-wrong, practice mirror (camera) and microphone meters. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips} = App;
const ST=[null,64,59,55,50,45,40]; // open strings (sounding midi), 1 = high e

/* glide a plucked note: path = [[seconds, semitones], ...] */
function glide(midi, when, path, vol=0.55){
  const c=ctx(); const src=c.createBufferSource(); src.buffer=pluckBuf(midi); const g=c.createGain(); g.gain.value=vol;
  src.playbackRate.setValueAtTime(1, when); let t=when;
  path.forEach(([dt,semi])=>{ t+=dt; src.playbackRate.linearRampToValueAtTime(Math.pow(2,semi/12), t); });
  src.connect(g); g.connect(c.destination); src.start(when); src.stop(when+2.2); live.push(src);
}
function mute(midi, when, vol=0.5){ const c=ctx(); const src=c.createBufferSource(); src.buffer=pluckBuf(midi); const g=c.createGain(); g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001, when+0.12); const lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=900; src.connect(lp); lp.connect(g); g.connect(c.destination); src.start(when); src.stop(when+0.15); live.push(src); }
function chordMidis(frets){ return frets.map((f,i)=>f==null?null:ST[6-i]+f).filter(x=>x!=null); }

/* Each demo: frames with t (beats), dur, fingers [{s,f,n}], pick {s, dir}, barre {f, from, to}, palm, hand (thumb/fingers),
   play: function(when, q) for sound, label. */
const G=[3,2,0,0,0,3], C=[null,3,2,0,1,0], Fb=[1,3,3,2,1,1];
const D = {
 posture:{t:"Posture and hand position", tempo:50, from:1, frets:5,
  explain:"Sit tall, guitar body on your leg, neck tilted up slightly. The fretting thumb sits behind the neck, roughly behind the middle finger. Press with fingertips just behind the fret wire, fingers arched so they don't touch other strings.",
  right:"Fingertips just behind the fret, fingers arched", wrong:"Flat fingers touching the next string; thumb wrapped high over the neck",
  frames:[
   {t:0, dur:2, fingers:[{s:3,f:2,n:1}], label:"Fingertip just behind fret 2", play:(w)=>play(ST[3]+2,0,0.5)},
   {t:2, dur:2, fingers:[{s:3,f:2,n:1},{s:2,f:3,n:2}], label:"Arch the finger so string 2 rings too", play:()=>{ play(ST[3]+2,0,0.45); play(ST[2]+3,0.05,0.45); }},
   {t:4, dur:2, fingers:[{s:3,f:2,n:1},{s:2,f:3,n:2},{s:1,f:3,n:3}], label:"One finger per fret; thumb behind the neck", thumb:true, play:()=>{ [ST[3]+2,ST[2]+3,ST[1]+3].forEach((m,k)=>play(m,k*0.05,0.4)); }}
  ]},
 pick:{t:"Holding the pick", tempo:60, from:1, frets:5, view:"pick",
  explain:"Pick between the thumb pad and the side of the index finger, tip showing 2–3 mm, angled slightly so it slices the string.",
  right:"Small tip showing, slight angle, relaxed grip", wrong:"Large tip, flat pick slapping the string, tense fingers",
  frames:[0,1,2,3].map(k=>({t:k, dur:1, pick:{s:4, dir:k%2?"up":"down"}, label:k%2?"Up-stroke":"Down-stroke", play:()=>play(ST[4],0,0.5)}))},
 altpick:{t:"Alternate picking across strings", tempo:72, from:1, frets:5, view:"pick", meter:"evenness",
  explain:"Down on the beat, up on the '&'. Keep the motion small and from the wrist. When you change string, keep alternating: never two downs in a row.",
  right:"Small, even motion; pick stays close to the strings", wrong:"Big swings, picking only downwards, hand stops between notes",
  frames:[[4,"down"],[4,"up"],[3,"down"],[3,"up"],[4,"down"],[3,"up"],[4,"down"],[3,"up"]].map(([s,d],k)=>({t:k*0.5, dur:0.5, pick:{s,dir:d}, label:d==="down"?"⊓ down":"V up", play:()=>play(ST[s],0,0.5)}))},
 strum:{t:"The strumming pendulum", tempo:76, from:1, frets:5, view:"strum",
  explain:"The arm swings down on every beat and up on every '&' without stopping. Ghost strokes (dashed) miss the strings. This pattern is ↓ ↓↑ ↑↓↑.",
  right:"Constant down-up motion, ghost strokes in the air", wrong:"Stopping the hand on rests, which ruins the timing",
  frames:[["down",1],["up",0],["down",1],["up",1],["down",0],["up",1],["down",1],["up",1]].map(([d,hit],k)=>({t:k*0.5, dur:0.5, strum:{dir:d, hit:!!hit}, label:hit?(d==="down"?"↓":"↑"):"ghost", play:()=>{ if(!hit) return; const ms=chordMidis(G); (d==="down"?ms:ms.slice().reverse()).forEach((m,j)=>play(m,j*0.012,0.32)); }}))},
 palm:{t:"Palm muting and accents", tempo:84, from:1, frets:5, view:"pick",
  explain:"Rest the edge of the picking hand lightly on the strings right by the bridge. Notes become short and punchy but keep their pitch. Accent beats 2 and 4.",
  right:"Palm right on the saddle: short notes with clear pitch", wrong:"Palm too far forward: dead thuds with no pitch",
  frames:[0,1,2,3,4,5,6,7].map(k=>({t:k*0.5, dur:0.5, pick:{s:6, dir:"down"}, palm:true, label:k%4===2?"accent":"mute", play:()=>mute(ST[6], ctx().currentTime, k%4===2?0.7:0.45)}))},
 pima:{t:"Fingerstyle: p-i-m-a", tempo:70, from:1, frets:5, view:"pima",
  explain:"Thumb (p) plays the bass strings, index (i) string 3, middle (m) string 2, ring (a) string 1. Keep the hand still; only the fingers move.",
  right:"One finger per string, hand still, thumb ahead of the fingers", wrong:"Whole hand bouncing; fingers swapping strings",
  frames:[[5,"p",48],[3,"i",55],[2,"m",60],[1,"a",64],[2,"m",60],[3,"i",55]].map(([s,f,m],k)=>({t:k*0.5, dur:0.5, pluck:{s, f}, fingers:[{s:5,f:3,n:3},{s:4,f:2,n:2},{s:2,f:1,n:1}], label:f.toUpperCase()+" plucks string "+s, play:()=>play(m,0,0.5)}))},
 travis:{t:"Travis picking", tempo:80, from:1, frets:5, view:"pima",
  explain:"The thumb alternates two bass strings on every beat while the fingers add notes between them. Practice the thumb alone first.",
  right:"Thumb steady on every beat", wrong:"Thumb waiting for the fingers",
  frames:[[5,"p",48],[2,"m",60],[4,"p",52],[1,"a",64],[5,"p",48],[2,"m",60],[4,"p",52],[3,"i",55]].map(([s,f,m],k)=>({t:k*0.5, dur:0.5, pluck:{s,f}, fingers:[{s:5,f:3,n:3},{s:4,f:2,n:2},{s:2,f:1,n:1}], label:f==="p"?"thumb":"finger "+f, play:()=>play(m,0,0.5)}))},
 chordchange:{t:"Changing chords: G to C", tempo:60, from:1, frets:5,
  explain:"Move fingers as one shape along the shortest path. Lift them only just off the strings. Practice the change slowly in the air before strumming.",
  right:"Fingers travel together, low over the strings", wrong:"Placing one finger at a time; lifting the hand far away",
  frames:[
   {t:0, dur:2, fingers:[{s:6,f:3,n:2},{s:5,f:2,n:1},{s:1,f:3,n:3}], label:"G major", play:()=>chordMidis(G).forEach((m,j)=>play(m,j*0.02,0.35))},
   {t:2, dur:0.6, fingers:[{s:5,f:3,n:3},{s:4,f:2,n:2},{s:2,f:1,n:1}], move:true, label:"moving…"},
   {t:2.6, dur:1.4, fingers:[{s:5,f:3,n:3},{s:4,f:2,n:2},{s:2,f:1,n:1}], label:"C major", play:()=>chordMidis(C).forEach((m,j)=>play(m,j*0.02,0.35))}
  ]},
 barre:{t:"Building a barre chord (F)", tempo:50, from:1, frets:5,
  explain:"Lay the index finger flat across fret 1, using its bony outer edge. Add fingers 3, 4 and 2. Start higher up the neck (fret 5) where it is easier, then move down.",
  right:"Index slightly rolled, thumb low behind the neck, elbow relaxed", wrong:"Pressing harder everywhere; thumb squeezing over the top",
  frames:[
   {t:0, dur:2, barre:{f:1}, label:"1 · Barre alone: pick each string", play:()=>[1,1,1,1,1,1].forEach((f,i)=>play(ST[6-i]+f,i*0.18,0.4))},
   {t:2, dur:2, barre:{f:1}, fingers:[{s:5,f:3,n:3},{s:4,f:3,n:4}], label:"2 · Add fingers 3 and 4"},
   {t:4, dur:2, barre:{f:1}, fingers:[{s:5,f:3,n:3},{s:4,f:3,n:4},{s:3,f:2,n:2}], label:"3 · Add finger 2: F major", play:()=>chordMidis(Fb).forEach((m,j)=>play(m,j*0.02,0.35))}
  ]},
 hammer:{t:"Hammer-on", tempo:70, from:4, frets:5, meter:"volume",
  explain:"Pick the first note, then bring a finger down hard and fast onto the higher fret, close to the fret wire. The second note sounds without picking.",
  right:"Finger comes from above, lands near the fret", wrong:"Slow, weak finger: the second note is too quiet",
  frames:[{t:0, dur:1, fingers:[{s:3,f:5,n:1}], pick:{s:3,dir:"down"}, label:"pick fret 5", play:()=>play(ST[3]+5,0,0.55)},{t:1, dur:1, fingers:[{s:3,f:5,n:1},{s:3,f:7,n:3}], hit:{s:3,f:7}, label:"hammer fret 7", play:()=>play(ST[3]+7,0,0.42)}]},
 pull:{t:"Pull-off", tempo:70, from:4, frets:5,
  explain:"With both fingers down, pick the higher note, then pull the top finger slightly sideways off the string so it plucks the lower note.",
  right:"Small sideways flick", wrong:"Lifting straight up: the note dies",
  frames:[{t:0, dur:1, fingers:[{s:3,f:5,n:1},{s:3,f:7,n:3}], pick:{s:3,dir:"down"}, label:"pick fret 7", play:()=>play(ST[3]+7,0,0.55)},{t:1, dur:1, fingers:[{s:3,f:5,n:1}], label:"pull off to fret 5", play:()=>play(ST[3]+5,0,0.42)}]},
 slide:{t:"Slide", tempo:60, from:4, frets:6,
  explain:"Pick the first note and keep the pressure on as the finger slides to the new fret. The pitch glides.",
  right:"Constant pressure", wrong:"Pressure drops mid-slide",
  frames:[{t:0, dur:0.6, fingers:[{s:2,f:5,n:3}], pick:{s:2,dir:"down"}, label:"fret 5", play:()=>glide(ST[2]+5, ctx().currentTime, [[0.25,0],[0.25,2]])},{t:0.6, dur:1.4, fingers:[{s:2,f:7,n:3}], move:true, label:"slide to 7"}]},
 bend:{t:"Bend (with the pitch meter)", tempo:60, from:5, frets:5, meter:"bend",
  explain:"Push the string towards the ceiling with fingers 3, supported by 1 and 2 behind it, until it reaches the target pitch (a whole step up).",
  right:"Three fingers push together; reaches the target", wrong:"One finger alone; bend falls short (flat)",
  frames:[{t:0, dur:0.5, fingers:[{s:3,f:7,n:3},{s:3,f:6,n:2},{s:3,f:5,n:1}], pick:{s:3,dir:"down"}, label:"pick fret 7", play:()=>glide(ST[3]+7, ctx().currentTime, [[0.3,0],[0.4,2],[0.8,2]])},{t:0.5, dur:1.5, fingers:[{s:3,f:7,n:3,dy:-12},{s:3,f:6,n:2,dy:-12},{s:3,f:5,n:1,dy:-12}], label:"bend up a whole step", move:true}]},
 vibrato:{t:"Vibrato", tempo:60, from:5, frets:5,
  explain:"Small, regular bends up and back from the wrist, like turning a doorknob. Even speed and width matter more than size.",
  right:"Even, from the wrist", wrong:"Shaky finger only, uneven",
  frames:[0,1,2,3,4,5].map(k=>({t:k*0.33, dur:0.33, fingers:[{s:2,f:8,n:3,dy:k%2?-5:0}], label:"vibrato", play:k===0?()=>glide(ST[2]+8, ctx().currentTime, [[0.15,0.3],[0.15,0],[0.15,0.3],[0.15,0],[0.15,0.3],[0.15,0],[0.15,0.3],[0.15,0]]):null}))},
 meend:{t:"Meend (Indian glide)", tempo:54, from:3, frets:6,
  explain:"Meend is a slow, expressive glide between swaras, like a singer. On guitar, slide or bend so the pitch passes through every point between Ga and Ma, then settles.",
  right:"Slow and singing; you hear the whole path", wrong:"A quick slide that jumps to the note",
  frames:[{t:0, dur:0.5, fingers:[{s:2,f:5,n:2}], pick:{s:2,dir:"down"}, label:"Ga (E)", play:()=>glide(ST[2]+5, ctx().currentTime, [[0.4,0],[0.9,1],[0.6,1]])},{t:0.5, dur:2, fingers:[{s:2,f:6,n:2}], move:true, label:"glide to Ma (F)"}]},
 gamak:{t:"Gamak (oscillation)", tempo:60, from:3, frets:6,
  explain:"Gamak is a heavy, regular shake between two swaras. Alternate quickly between the note and the one above using hammer-ons and pull-offs, or a wide bend.",
  right:"Strong, even oscillation", wrong:"Uneven speed",
  frames:[0,1,2,3,4,5].map(k=>({t:k*0.25, dur:0.25, fingers:[{s:2,f:5,n:1}].concat(k%2?[{s:2,f:7,n:3}]:[]), label:k%2?"Re":"Sa", play:()=>play(ST[2]+(k%2?7:5),0,0.4)}))},
 kan:{t:"Kan and murki (grace notes)", tempo:60, from:3, frets:6,
  explain:"Kan is a tiny touch of a neighbouring note before the main note. Murki is a quick turn of 3–4 notes around it. Both are played as fast hammer-on/pull-off clusters.",
  right:"So quick it colours the note", wrong:"Slow enough to sound like separate notes",
  frames:[{t:0, dur:0.15, fingers:[{s:2,f:7,n:3}], label:"kan", play:()=>play(ST[2]+7,0,0.35)},{t:0.15, dur:1, fingers:[{s:2,f:5,n:1}], label:"main note", play:()=>play(ST[2]+5,0,0.5)},{t:1.5, dur:0.12, fingers:[{s:2,f:7,n:3}], label:"murki", play:()=>{ [7,5,3,5].forEach((f,k)=>play(ST[2]+f,k*0.09,0.38)); }},{t:1.62, dur:0.12, fingers:[{s:2,f:5,n:1}]},{t:1.74, dur:0.12, fingers:[{s:2,f:3,n:1}]},{t:1.86, dur:1, fingers:[{s:2,f:5,n:1}], label:"land"}]},
 harmonics:{t:"Natural harmonics", tempo:50, from:4, frets:9,
  explain:"Touch the string lightly directly over fret 12, 7 or 5 (don't press), pick, then lift the finger. You hear a bell-like tone.",
  right:"Touch exactly above the fret wire", wrong:"Pressing down, or touching between frets",
  frames:[[12,24],[7,19],[5,12]].map(([f,iv],k)=>({t:k*1.3, dur:1.3, fingers:[{s:4,f,n:"○", touch:true}], label:"harmonic at fret "+f, play:()=>Sound.toneAt(ST[4]+iv, ctx().currentTime, 0.3, 1.4, "sine")}))},
 tapping:{t:"Tapping", tempo:80, from:5, frets:9,
  explain:"The picking hand taps a fret with its middle finger and pulls off to a note held by the fretting hand, which then hammers on.",
  right:"Tap and pull off sideways", wrong:"Tap lands weakly between frets",
  frames:[[12,"tap"],[5,"pull"],[8,"hammer"]].map(([f,l],k)=>({t:k*0.5, dur:0.5, fingers:[{s:2,f:5,n:1},{s:2,f:8,n:4}].concat(l==="tap"?[{s:2,f:12,n:"T"}]:[]), label:l+" "+f, play:()=>play(ST[2]+f,0,0.45)}))}
};
/* ---- any chord change: build the demo from two chord names ---- */
const CC_LIST=["C","D","E","F","G","A","B","Am","Bm","Dm","Em","F♯m","C7","D7","E7","G7","A7","B7","Am7","Dm7","Em7","Cmaj7","Fmaj7","Gmaj7"];
function shapeOf(name){ const pc=window.parseChordSym? parseChordSym(name) : null; if(!pc) return null; const v=voicings(pc[0],pc[1])[0]; if(!v) return null;
  const fing={}; let barre=null; const by1=[];
  v.frets.forEach((f,i)=>{ const st=6-i, n=v.fg[i]; if(f===null||f===0||!n) return; if(n===1) by1.push({s:st,f}); if(!fing[n] || st>fing[n].s) fing[n]={s:st,f,n}; });
  if(by1.length>1 && by1.every(x=>x.f===by1[0].f)){ const ss=by1.map(x=>x.s); barre={f:by1[0].f, from:Math.min(...ss), to:Math.max(...ss)}; }
  const ox=v.frets.map(f=>f===null?"x":f===0?"o":"");
  return {name, v, fing, barre, ox}; }
function makePairDemo(a,b){
  const A=shapeOf(a), B=shapeOf(b); if(!A||!B) return null;
  const all=[A,B].flatMap(x=>x.v.frets.filter(f=>f)); const lo=Math.min(...all), hi=Math.max(...all);
  const from= hi<=5? 1 : lo, frets=Math.max(5, hi-from+1);
  const ns=[1,2,3,4].filter(n=>A.fing[n]||B.fing[n]);
  const pos=(S1,n)=>S1.fing[n]? {s:S1.fing[n].s, f:S1.fing[n].f, n} : null;
  const still=(S1)=>ns.map(n=>pos(S1,n)||{s:3,f:from,n,hide:true});
  const moving=(P,Q)=>ns.map(n=>{ const q=pos(Q,n), p=pos(P,n); if(q) return q; return Object.assign({},p,{touch:true}); });
  const prevFix=(P,Q)=>ns.map(n=>{ const p=pos(P,n), q=pos(Q,n); return p || Object.assign({},q); });
  const notes=[]; ns.forEach(n=>{ const p=pos(A,n), q=pos(B,n); if(p&&q&&p.s===q.s&&p.f===q.f) notes.push(`finger ${n} stays down (anchor)`); else if(p&&q&&p.s===q.s) notes.push(`finger ${n} slides along the ${["","e","B","G","D","A","E"][p.s]} string (guide finger)`); });
  const hint= notes.length? notes.join("; ") : "no shared finger: lift all fingers together, low, and land them as one shape";
  const strum=sh=>()=>chordMidis(sh.v.frets).forEach((m,j)=>play(m,j*0.02,0.35));
  return {t:`Changing chords: ${a} to ${b}`, tempo:60, from, frets, pair:[a,b],
    explain:`Move all fingers as one shape along the shortest path. Tip for this change: ${hint}. Practice the change slowly in the air before strumming, then use the one-minute changes trainer.`,
    right:"Fingers travel together, low over the strings"+(notes.length?"; anchor/guide finger keeps contact":""), wrong:"Placing one finger at a time; lifting the hand far away",
    frames:[
      {t:0, dur:2, fingers:still(A), barre:A.barre, ox:A.ox, label:a, play:strum(A)},
      {t:2, dur:1.2, fingers:moving(A,B), move:true, label:`moving to ${b}… ${notes[0]||""}`, _prev:prevFix(A,B)},
      {t:3.2, dur:2, fingers:still(B), barre:B.barre, ox:B.ox, label:b, play:strum(B)},
      {t:5.2, dur:1.2, fingers:moving(B,A), move:true, label:`back to ${a}…`, _prev:prevFix(B,A)},
      {t:6.4, dur:0.6, fingers:still(A), barre:A.barre, ox:A.ox, label:a}
    ]};
}
const LIST=["posture","pick","altpick","strum","palm","pima","travis","chordchange","barre","hammer","pull","slide","bend","vibrato","meend","gamak","kan","harmonics","tapping"];

const Tech = {
  players:new Set(),
  stopAll(){ Tech.players.forEach(p=>p.stop()); },
  mount(el, id, o={}){
    const d=D[id]; if(!d){ el.textContent="Demo not found."; return; }
    let speed=S.get("techSpeed",0.5), view=S.get("techView","player"), raf=null, t0=0, on=false, loopN=0;
    const W=340, H=150, x0=24, x1=W-10, y0=22, y1=H-26;
    const svg=h("div",{class:"demo"}); el.appendChild(svg);
    const cap=h("p",{class:"p", style:"font-weight:700; color:var(--ink)"}); el.appendChild(cap);
    const ctrl=h("div",{class:"row2"}); el.appendChild(ctrl);
    const pbtn=h("button",{type:"button", class:"ic pri", "aria-label":"Play", html:icon("playf",18)});
    const sp=h("input",{type:"range", min:"25", max:"100", step:"25", value:String(speed*100), "aria-label":"Speed", style:"flex:1; accent-color:var(--accent)"});
    const spl=h("b",{style:"min-width:44px; text-align:right", text:Math.round(speed*100)+" %"});
    ctrl.append(pbtn, sp, spl);
    el.appendChild(chips([["player","Player's view"],["audience","Audience view"],["lefty","Left-handed"]], view, v=>{ view=v; S.set("techView",v); draw(curFrame(), 0); }, "scroll"));
    if(!o.compact){ el.appendChild(h("p",{class:"p", text:d.explain})); }
    sp.oninput=()=>{ speed=sp.value/100; spl.textContent=sp.value+" %"; S.set("techSpeed",speed); };
    const frames=d.frames, total=Math.max(...frames.map(f=>f.t+f.dur));
    const fx=f=>{ const rel=(f-d.from+0.5)/d.frets; return x0+rel*(x1-x0); };
    const sy=s=>y0+(s-1)*(y1-y0)/5;
    function tr(x,y){ let X=x, Y=y; if(view==="audience"){ X=W-x; Y=y0+y1-y; } else if(view==="lefty"){ X=W-x; } return [X,Y]; }
    function curFrame(){ return frames[0]; }
    function draw(fr, prog, prevFr){
      let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escH(d.t)} animation"><rect x="${Math.min(...[x0,x1].map(x=>tr(x,0)[0]))-6}" y="${y0-10}" width="${x1-x0+12}" height="${y1-y0+20}" rx="8" fill="#F7F3EC"/>`;
      for(let f=0; f<=d.frets; f++){ const x=x0+f*(x1-x0)/d.frets; const [X]=tr(x,0); s+=`<rect x="${X-1}" y="${y0-8}" width="${f===0&&d.from===1?4:2}" height="${y1-y0+16}" fill="${f===0&&d.from===1?"#16181D":"#B9B2A6"}"/>`; }
      for(let f=d.from; f<d.from+d.frets; f++){ const [X]=tr(fx(f),0); s+=`<text x="${X}" y="${H-6}" text-anchor="middle" font-size="10" fill="#5C6370" font-family="Manrope,sans-serif">${f}</text>`; if([3,5,7,9,12].includes(f)){ const [Xi,Yi]=tr(fx(f),(y0+y1)/2); s+=`<circle cx="${Xi}" cy="${Yi}" r="4" fill="#D9D1C4"/>`; } }
      for(let st=1; st<=6; st++){ const [,Y]=tr(0,sy(st)); const vib = fr && fr.pluck && fr.pluck.s===st ? Math.sin(prog*40)*1.5 : 0; s+=`<rect x="${x0-6}" y="${Y-0.6-st*0.15+vib}" width="${x1-x0+12}" height="${1.2+st*0.3}" fill="#8C8577"/>`; const [Xl]=tr(fr&&fr.ox? x0-17 : x0-14,0); s+=`<text x="${Xl}" y="${Y+3}" text-anchor="middle" font-size="9" fill="#5C6370" font-family="Manrope,sans-serif">${["","e","B","G","D","A","E"][st]}</text>`; }
      if(fr){
        if(fr.ox){ fr.ox.forEach((m,i)=>{ if(!m) return; const [X,Y]=tr(x0-5, sy(6-i)); s+=`<text x="${X}" y="${Y+3}" text-anchor="middle" font-size="9" font-weight="800" fill="${m==="x"?"#B93A0B":"#16181D"}" font-family="Manrope,sans-serif">${m}</text>`; }); }
        if(fr.barre){ const x=fx(fr.barre.f); const [X,Ya]=tr(x,sy(fr.barre.from||1)-6); const [,Yb]=tr(x,sy(fr.barre.to||6)+6); s+=`<rect x="${X-8}" y="${Math.min(Ya,Yb)}" width="16" height="${Math.abs(Yb-Ya)}" rx="8" fill="var(--accent)" opacity=".85"/><text x="${X}" y="${Math.min(Ya,Yb)-3}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)" font-family="Manrope,sans-serif">1</text>`; }
        const fingers=fr.fingers||[];
        const pf0= fr._prev || (prevFr && prevFr.fingers);
        if(fr.move && pf0){ fingers.forEach((g,k)=>{ const p=pf0[k]; if(!p||g.hide||p.hide||(p.s===g.s&&p.f===g.f)) return; const [Xa,Ya]=tr(fx(p.f),sy(p.s)), [Xb,Yb]=tr(fx(g.f),sy(g.s)); s+=`<circle cx="${Xb}" cy="${Yb}" r="10" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2" opacity=".7"/><path d="M${Xa} ${Ya} L${Xb} ${Yb}" stroke="#F2A93B" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/>`; }); }
        fingers.forEach((g,k)=>{ if(g.hide) return; let gx=fx(g.f), gy=sy(g.s)+(g.dy||0)*Math.min(1,prog*1.5);
          const pf= fr._prev || (prevFr && prevFr.fingers); if(fr.move && pf && pf[k]){ const p=pf[k]; const e0=Math.min(1,prog*1.25), e=e0<.5?2*e0*e0:1-Math.pow(-2*e0+2,2)/2; gx=fx(p.f)+(gx-fx(p.f))*e; gy=sy(p.s)+(gy-sy(p.s))*e; }
          const [X,Y]=tr(gx,gy); const col=g.touch?"#FFFFFF":(g.n===4?"#B93A0B":g.n==="T"?"#7C3AED":"var(--accent)");
          s+=`<circle cx="${X}" cy="${Y}" r="10" fill="${col}" ${g.touch?'stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2"':""}/><text x="${X}" y="${Y+4}" text-anchor="middle" font-size="10" font-weight="800" fill="${g.touch?"var(--accent)":"#fff"}" font-family="Manrope,sans-serif">${g.n}</text>`; });
        if(fr.hit){ const [X,Y]=tr(fx(fr.hit.f), sy(fr.hit.s)); s+=`<path d="M${X} ${Y-30} v12" stroke="#F2A93B" stroke-width="3"/><path d="M${X-5} ${Y-22} l5 6 5-6" fill="none" stroke="#F2A93B" stroke-width="3"/>`; }
        const bx=x1-26;
        if(fr.pick){ const y=sy(fr.pick.s)+(fr.pick.dir==="down"? -10+prog*20 : 10-prog*20); const [X,Y]=tr(bx,y); s+=`<path d="M${X} ${Y-9} l9 8 l-9 8 l-9 -8 z" fill="var(--accent)"/>`; const [,Ya]=tr(0,sy(fr.pick.s)-14); s+=`<text x="${X+14}" y="${Ya}" font-size="12" font-weight="800" fill="var(--ink)" font-family="Manrope,sans-serif">${fr.pick.dir==="down"?"⊓":"V"}</text>`; }
        if(fr.palm){ const [X]=tr(x1-10,0); s+=`<rect x="${X-12}" y="${y0-12}" width="24" height="${y1-y0+24}" rx="10" fill="#F2A93B" opacity=".35"/>`; }
        if(fr.strum){ const d0=fr.strum.dir==="down"; const yA=sy(1)-14, yB=sy(6)+14; const y= d0? yA+(yB-yA)*prog : yB-(yB-yA)*prog; const [X,Y]=tr(bx,y); s+=`<path d="M${X} ${Y-9} l9 8 l-9 8 l-9 -8 z" fill="${fr.strum.hit?"var(--accent)":"none"}" stroke="var(--accent)" stroke-width="2" ${fr.strum.hit?"":'stroke-dasharray="3 2"'}/>`; const [Xa,Ya]=tr(bx-30,d0?yA:yB), [,Yb]=tr(0,d0?yB:yA); s+=`<path d="M${Xa} ${Ya} L${Xa} ${Yb}" stroke="#F2A93B" stroke-width="2.5" ${fr.strum.hit?"":'stroke-dasharray="5 4"'}/><path d="M${Xa-5} ${Yb+(d0===(view!=="audience")?-6:6)} l5 ${d0===(view!=="audience")?6:-6} 5 ${d0===(view!=="audience")?-6:6}" fill="none" stroke="#F2A93B" stroke-width="2.5"/>`; }
        if(fr.pluck){ const [X,Y]=tr(bx, sy(fr.pluck.s)); s+=`<circle cx="${X}" cy="${Y}" r="11" fill="#F2A93B"/><text x="${X}" y="${Y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#16181D" font-family="Manrope,sans-serif">${fr.pluck.f}</text>`; }
        if(fr.thumb){ const [X,Y]=tr(fx(d.from+1.5), y1+8); s+=`<ellipse cx="${X}" cy="${Y}" rx="12" ry="6" fill="#B9B2A6"/><text x="${X}" y="${Y+3}" text-anchor="middle" font-size="8" font-weight="800" fill="#16181D" font-family="Manrope,sans-serif">thumb</text>`; }
      }
      s+="</svg>"; svg.innerHTML=s; cap.textContent= fr&&fr.label? fr.label : d.t;
    }
    function frameAt(beat){ let cur=frames[0], prev=null; for(let i=0;i<frames.length;i++){ if(frames[i].t<=beat){ prev=frames[i-1]||null; cur=frames[i]; } } return [cur,prev]; }
    let fired=new Set();
    /* the animation runs on the screen clock, so it moves even if the phone has paused audio */
    const now=()=>performance.now()/1000;
    function loop(){ if(!on) return; const q=60/(d.tempo*speed); const beat=(now()-t0)/q;
      if(beat>=total+0.5){ loopN++; t0=now(); fired=new Set(); }
      const [fr,prev]=frameAt(Math.max(0,beat)); const prog=Math.max(0,Math.min(1,(beat-fr.t)/fr.dur));
      const i=frames.indexOf(fr); if(!fired.has(i) && beat>=fr.t){ fired.add(i); if(fr.play) try{ fr.play(); }catch(e){} }
      draw(fr, prog, prev); raf=requestAnimationFrame(loop); }
    const P={ stop(){ on=false; cancelAnimationFrame(raf); pbtn.innerHTML=icon("playf",18); } };
    pbtn.onclick=()=>{ if(on){ P.stop(); return; } Tech.stopAll(); try{ ctx(); }catch(e){} on=true; t0=now()+0.05; fired=new Set(); pbtn.innerHTML=icon("pause",18,2.4); Tech.players.add(P); loop(); };
    draw(frames[0],0);
    if(!o.compact){
      el.appendChild(h("div",{class:"grid2"},
        h("div",{class:"card flat", style:"gap:4px; padding:10px 12px; background:var(--accent-soft); border-color:transparent"}, h("b",{style:"color:var(--accent-strong); font-size:13px", text:"✓ Right"}), h("span",{class:"tiny", text:d.right})),
        h("div",{class:"card flat", style:"gap:4px; padding:10px 12px; background:color-mix(in srgb, var(--bad) 12%, var(--surface)); border-color:transparent"}, h("b",{style:"color:var(--bad); font-size:13px", text:"✗ Wrong"}), h("span",{class:"tiny", text:d.wrong}))));
    } else { el.appendChild(h("p",{class:"tiny muted", text:"✓ "+d.right+"   ·   ✗ "+d.wrong})); }
    return P;
  },
  D, LIST, glide, CC_LIST, makePairDemo, mute, ST
};

/* ---------------- technique studio screen ---------------- */
function ccPairFrom(p){ const raw=String(p||""); if(!raw.startsWith("chordchange")) return null; const pr=raw.split(":")[1]; const pair= pr? pr.split("-") : S.get("ccPair",["G","C"]); return pair.length===2? pair : ["G","C"]; }
function ensurePair(pair){ const d=makePairDemo(pair[0],pair[1]); if(d){ D.chordchange=d; S.set("ccPair",pair); } return d; }
App.screen("technique", { tab:"play", parent:"play", rebuild:true, title:p=>{ const pr=ccPairFrom(p); if(pr) return `Changing chords: ${pr[0]} to ${pr[1]}`; const id=String(p||""); return (D[id]||D[S.get("techLast","hammer")]||D.hammer).t; }, kicker:"Play · Technique studio",
  build(b, id){
    const pair=ccPairFrom(id); if(pair){ ensurePair(pair); id="chordchange"; }
    id = D[id]? id : S.get("techLast","hammer"); S.set("techLast",id);
    if(id==="chordchange" && !pair) ensurePair(S.get("ccPair",["G","C"]));
    const d=D[id];
    if(id==="chordchange"){ const cur=S.get("ccPair",["G","C"]); let a=cur[0], z=cur[1];
      const pc=card(h2row("Choose the change","any two chords"));
      pc.appendChild(h("span",{class:"lbl2", text:"From"})); pc.appendChild(chips(CC_LIST.map(x=>[x,x]), a, v=>{ a=v; if(a!==z) go("technique",`chordchange:${a}-${z}`,{replace:true}); }, "scroll"));
      pc.appendChild(h("span",{class:"lbl2", text:"To"})); pc.appendChild(chips(CC_LIST.map(x=>[x,x]), z, v=>{ z=v; if(a!==z) go("technique",`chordchange:${a}-${z}`,{replace:true}); }, "scroll"));
      pc.appendChild(h("div",{class:"row2"}, btn("Swap",{sm:true, icon:"loop", on:()=>go("technique",`chordchange:${z}-${a}`,{replace:true})}), btn("Practice this change (one-minute)",{sm:true, icon:"chev", on:()=>{ S.set("chPair",[a,z]); go("chords","practise"); }})));
      b.appendChild(pc); }
    const c=card(); b.appendChild(c); Tech.mount(c, id);
    // practice mirror
    const mir=card(h2row("Practice mirror","your camera beside the demo"), h("p",{class:"p", text:"Turn on the front camera and copy the animation. Nothing is recorded or sent anywhere."}));
    const vids=h("div",{class:"mirror"}); const vid=h("video",{playsinline:true, muted:true, autoplay:true}); const demoClone=h("div",{class:"demo"}); vids.append(vid, demoClone); vids.hidden=true; mir.appendChild(vids);
    let stream=null; const mb=btn("Turn on the camera",{icon:"camera", on:async()=>{ if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; vids.hidden=true; mb.innerHTML=icon("camera",18,2.2)+"Turn on the camera"; return; } try{ stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"}, audio:false}); vid.srcObject=stream; vids.hidden=false; demoClone.innerHTML=c.querySelector(".demo").innerHTML; mb.innerHTML=icon("close",18,2.2)+"Turn off the camera"; }catch(e){ toast("Camera not available or not allowed."); } }});
    mir.appendChild(mb); b.appendChild(mir);
    App.screens.technique._cam=()=>{ if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; } };
    // meters
    if(d.meter==="bend"||d.meter==="volume"||d.meter==="evenness"){
      const m=card(h2row(d.meter==="bend"?"Bend meter":d.meter==="volume"?"Hammer volume":"Evenness", "mic")); const out=h("div",{class:"stack"}); m.appendChild(out); b.appendChild(m);
      let un=null, lastRms=[], ons=[];
      const start=()=>{ if(un) un(); un=Mic.listen(e=>{
        if(d.meter==="bend" && e.type==="pitch"){ const target=ST[3]+9; const cents=Math.round((e.exact-target)*100); const pct=Math.max(0,Math.min(100,50+cents/2)); out.innerHTML=`<div class="row2"><b style="font-size:24px">${cents>0?"+":""}${cents}¢</b><span class="muted small">${Math.abs(cents)<15?"on target":cents<0?"push a little more":"too far"}</span></div><div class="bar"><i style="width:${pct}%;background:${Math.abs(cents)<15?"var(--m0)":"var(--m2)"}"></i></div><span class="tiny muted">Target: A (G string fret 7 bent a whole step)</span>`; }
        if(d.meter==="volume" && e.type==="onset"){ lastRms.push(e.rms); if(lastRms.length>=2){ const a=lastRms[lastRms.length-2], bb=lastRms[lastRms.length-1]; const r=Math.round(bb/a*100); out.innerHTML=`<div class="bar"><i style="width:${Math.min(100,r)}%"></i></div><span class="small">${r} % of the picked note · aim for 85 % or more</span>`; } }
        if(d.meter==="evenness" && e.type==="onset"){ ons.push(e.t); ons=ons.slice(-9); if(ons.length>=4){ const gaps=ons.slice(1).map((t,i)=>t-ons[i]); const avg=gaps.reduce((a,b)=>a+b,0)/gaps.length; const dev=Math.sqrt(gaps.reduce((a,g)=>a+(g-avg)*(g-avg),0)/gaps.length); const ev=Math.max(0,Math.round(100-dev/avg*200)); out.innerHTML=`<div class="bar"><i style="width:${ev}%"></i></div><span class="small">Evenness ${ev} % · ${Math.round(60/avg)} notes per minute</span>`; } }
      }); };
      const mbtn=btn("Start listening",{icon:"mic", on:async()=>{ if(await Mic.start()) start(); }}); m.appendChild(mbtn);
      App.screens.technique._un=()=>{ if(un) un(); };
    }
    { const rec=(window.PROFILE? PROFILE().demos : []).filter(k=>D[k]); const rest=LIST.filter(k=>D[k] && !rec.includes(k));
      const c2=card(); if(rec.length){ c2.appendChild(h2row("For your "+Guitar.def.name.toLowerCase(), Guitar.def.sub)); c2.appendChild(chips(rec.map(k=>[k,D[k].t.split(" (")[0]]), id, v=>go("technique",v,{replace:true}))); }
      c2.appendChild(h2row(rec.length?"More demos":"Demos")); c2.appendChild(chips(rest.map(k=>[k,D[k].t.split(" (")[0]]), id, v=>go("technique",v,{replace:true}))); b.appendChild(c2); }
  },
  onHide(){ Tech.stopAll(); const s=App.screens.technique; if(s._cam) s._cam(); if(s._un) s._un(); }
});
window.Tech=Tech;
})();
