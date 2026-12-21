/* Reading and teaching depth: daily sight-reading (one take), rhythm reading (clap-back),
   lesson "at a glance" cards (goal, why, common mistakes, practice plan, done when), and level recitals. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, bar, Log} = App;

/* ---------------- seeded random ---------------- */
function rng(seed){ let x=0; for(const c of String(seed)) x=(x*31+c.charCodeAt(0))>>>0; return ()=>{ x^=x<<13; x>>>=0; x^=x>>17; x^=x<<5; x>>>=0; return x/4294967296; }; }
const pick=(r,a)=>a[Math.floor(r()*a.length)];

/* ---------------- sight-reading generator ---------------- */
const LETTER=["C","D","E","F","G","A","B"];
const KEYS_BY_LV={1:[0],2:[0,7],3:[0,7,5],4:[0,7,5,2,9],5:[0,7,5,2,9,10,4]};
const RHY={ // bar patterns in beats (4/4) per level; "r" = rest
  1:[[1,1,1,1],[2,1,1],[1,1,2],[2,2]],
  2:[[1,1,1,1],[.5,.5,1,1,1],[1,.5,.5,2],[1,1,.5,.5,1],[2,1,1]],
  3:[[1.5,.5,1,1],[1,1.5,.5,1],[.5,.5,.5,.5,2],[1,"r1",1,1],[1.5,.5,2]],
  4:[[1.5,.5,1.5,.5],[.5,1,.5,2],[1,.5,.5,"r1",1],[.5,.5,1,.5,.5,1],[1.5,.5,1,"r.5",.5]],
  5:[[.5,1,1,.5,1],[.25,.25,.5,1,2],[1,.5,1,.5,1],[.75,.25,1,1,1],[.5,.5,.5,.5,1.5,.5]]
};
const DUR={4:"w",3:"h.",2:"h",1.5:"q.",1:"q",.75:"e.",.5:"e",.25:"s"};
function sightLevel(){ const ls=Lessons.LS.all(); const m=Object.keys(ls).filter(k=>["practised","mastered"].includes(ls[k].status)).map(k=>parseInt(k)); const top=Math.max(1,...m.filter(x=>!isNaN(x))); return S.get("sightLv", Math.min(5, Math.max(1, top-1))); }
function genSight(lv, seed){
  const r=rng(seed); const key=pick(r, KEYS_BY_LV[lv]); const sc=scaleInfo(key,"major").notes;
  // diatonic pool in a comfortable written range around the key's Sa
  const lo= lv<=2? 0 : -2, hi= lv<=1? 4 : lv<=2? 7 : 9; // scale degrees from Sa
  const baseOct = (window.Inst&&Inst.isBass())? (key<=4? 3 : 2) : (key<=7? 4 : 3); let deg=0, out=[];
  const name=d=>{ const n=sc[mod(d,7)]; const oct=baseOct+Math.floor((d + (n.letter<sc[0].letter? 7:0) )/7) + (n.letter<sc[0].letter? 0:0); return {n, d}; };
  const chordFor=d=>{ const x=mod(d,7); return [0,2,4].includes(x)&&r()<.6? 0 : [3,5,1].includes(x)? 3 : 4; };
  const bars=[];
  for(let b=0;b<4;b++){ let pat= b===3? (lv<=2? [2,2]:[1,1,2]) : pick(r, RHY[lv]);
    const toks=[]; let first=true;
    pat.forEach((p,k)=>{ const isRest=typeof p==="string"; const beats= isRest? +p.slice(1) : p;
      if(isRest){ toks.push(`${DUR[beats]}:r`); return; }
      const last= b===3 && k===pat.length-1;
      if(last) deg= 0; else if(!(b===0&&k===0)){ const step= lv<=1? pick(r,[-1,1,1,-1,0,2,-2]) : lv<=3? pick(r,[-1,1,-2,2,1,-1,3,-3,0]) : pick(r,[-1,1,-2,2,3,-3,4,-4,1,-1]); deg=Math.max(lo, Math.min(hi, deg+step)); }
      const n=sc[mod(deg,7)]; const octUp=Math.floor(deg/7); const wrap= n.letter < sc[0].letter ? 1 : 0; const oct=baseOct+octUp+wrap;
      const acc= n.acc>0? "#" : n.acc<0? "b" : "";
      let tok=`${DUR[beats]}:${LETTER[n.letter]}${acc}${oct}`;
      if(first){ const deg0=chordFor(deg); const rn=sc[deg0]; tok=`[${LETTER[rn.letter]}${rn.acc>0?"#":rn.acc<0?"b":""}]`+tok; first=false; }
      toks.push(tok); });
    bars.push(toks.join(" ")); }
  const tempo= [0,60,66,72,80,88][lv];
  return {bars:bars.join(" | "), key, tempo};
}
function genRhythm(lv, seed){
  const r=rng(seed+"r"); const bars=[];
  const P={1:RHY[1],2:RHY[2],3:RHY[3].concat([[1,"r1",2]]),4:RHY[4],5:RHY[5]}[lv];
  for(let b=0;b<4;b++){ const pat= b===3? [2,2] : pick(r,P); bars.push(pat.map(p=>{ const isR=typeof p==="string"; const be= isR? +p.slice(1):p; return `${DUR[be]}:${isR?"r":((window.Inst&&Inst.isBass())?"D3":"B4")}`; }).join(" ")); }
  return {bars:bars.join(" | "), key:0, tempo:[0,70,76,80,84,88][lv]};
}
function makeSong(kind, lv, seed){
  const g= kind==="sight"? genSight(lv,seed) : genRhythm(lv,seed);
  const id=`gen-${kind}-${seed}-${lv}${(window.Inst&&Inst.isBass())?"-b":""}`;
  const res=scParse({id, title: kind==="sight"? `Sight-reading · level ${lv}` : `Rhythm reading · level ${lv}`, key:g.key, time:"4/4", tempo:g.tempo, bars:g.bars, src:"gen"});
  const song=res.song; song.id=id; song.src="gen"; if(window.Inst&&Inst.isBass()) song.bassNative=true;
  song.drill= kind==="sight"? {kind:"sight", stage:"tempo", support:2, tempo:100, rec:false, label:"Sight-reading: one take", how:"Look through it for 30 seconds: key, time, rhythm, highest and lowest notes. Then play it once without stopping. Your first run is the score that counts."}
                           : {kind:"rhythm", stage:"clap", support:2, tempo:100, rec:false, label:"Rhythm reading: clap it back", how:"Count one bar out loud, then clap or tap each note. Rests are silent. Only timing is scored."};
  const all=S.get("genSongs",{}); Object.keys(all).forEach(k=>{ if(Date.now()-(all[k].made||0)>8*864e5) delete all[k]; }); song.made=Date.now(); all[id]=song; S.set("genSongs",all);
  return song;
}

const Reading = {
  todaySong(kind){ return makeSong(kind, sightLevel(), Log.day()); },
  result(song, dr, res){
    if(dr.kind==="recital"){ if(!res.full) return; const rc=S.get("recitals",{}); const prev=rc[dr.lv]||{}; const pass=res.overall>=85 && res.pct>=dr.tempo;
      rc[dr.lv]={best:Math.max(prev.best||0,res.overall), pct:res.pct, date:Date.now(), passed: prev.passed||pass}; S.set("recitals",rc); S.set("recitalNext",null); S.set("paRec",false);
      toast(pass? `Level ${dr.lv} recital passed: ${res.overall} %! 🎉` : `Recital: ${res.overall} %. 85 % passes; keep the weak bars looping and try again.`, 5000); Log.event("recital",{lv:dr.lv, score:res.overall}); return; }
    const logk= dr.kind==="sight"? "sightLog" : "rhythmLog"; const lg=S.get(logk,[]); const today=Log.day(); const first=!lg.some(x=>x.day===today && x.id===song.id);
    lg.push({day:today, id:song.id, score:res.overall, first, lv:+((song.id.match(/-(\d)(?:-b)?$/)||[0,0])[1])}); S.set(logk, lg.slice(-400));
    if(first) toast(`${dr.kind==="sight"?"Sight-reading":"Rhythm"}: ${res.overall} % on the first take${res.overall>=85?" 🎯":""}`, 4000);
  }
};
window.Reading=Reading;

/* ---------------- Reading screen ---------------- */
App.screen("sight", { tab:"learn", parent:"learn", rebuild:true, title:"Daily reading", kicker:"Learn · Sight-reading and rhythm",
  build(b){
    const lv=sightLevel();
    b.appendChild(h("p",{class:"p", text:"Two minutes a day builds a reader: a new short piece every day, played once without stopping. It's matched to your course progress; change the level if it feels too easy or too hard."}));
    b.appendChild(card(h2row("Level"), chips([[1,"1 · steps, ♩ 𝅗𝅥"],[2,"2 · ♫ eighths"],[3,"3 · dotted, rests"],[4,"4 · syncopation"],[5,"5 · 16ths, more keys"]], lv, v=>{ S.set("sightLv",+v); go("sight",null,{replace:true}); }, "")));
    const mk=(kind,ttl,txt,ic)=>{ const lg=S.get(kind==="sight"?"sightLog":"rhythmLog",[]); const today=lg.filter(x=>x.day===Log.day() && x.first)[0]; const last7=lg.filter(x=>x.first).slice(-7);
      const c=card(h2row(ttl, today? `today: ${today.score} %` : "not done today"), h("p",{class:"p", text:txt}));
      if(last7.length) c.appendChild(h("div",{style:"display:flex;align-items:flex-end;gap:6px;height:64px", html:last7.map(x=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px"><div title="${x.score} %" style="width:100%;height:${Math.max(4,x.score*0.5)}px;border-radius:5px;background:${x.score>=85?"var(--m0)":x.score>=60?"var(--m2)":"var(--m3)"}"></div><span style="font-size:10px;color:var(--muted)">${x.day.slice(8)}</span></div>`).join("")}));
      c.appendChild(h("div",{class:"row2"}, btn(today? "Play today's again (practice)" : "Start today's one take",{pri:!today, icon:ic, on:()=>{ const s=Reading.todaySong(kind); go("playalong", s.id); }}), btn("Extra piece",{icon:"plus", on:()=>{ const s=makeSong(kind, lv, Log.day()+"-"+Date.now()); go("playalong", s.id); }})));
      return c; };
    b.appendChild(mk("sight","Sight-reading","Staff only, no names or TAB. Before you start: find the key and time signature, clap the rhythm in your head, spot the highest and lowest notes.","sight"));
    b.appendChild(mk("rhythm","Rhythm reading","One pitch, rhythm only. Count a bar out loud, then clap or tap every note. Rests are silent beats.","clap"));
    b.appendChild(btn("Read: how to sight-read",{icon:"book", on:()=>go("guide","g-sight")}));
  }
});

/* ---------------- lesson anatomy ---------------- */
const A = {
 "0-1":["The app works best as a daily habit: short, guided, measured.",["Jumping between screens without a plan","Skipping tuning"],"5 min: explore each tab once"],
 "0-2":["Everything you play sounds wrong on an out-of-tune guitar, and your ear learns from what it hears.",["Tuning down to a note instead of up to it","Tuning once and never checking again"],"Tune at the start of every session; check against the tanpura"],
 "0-3":["Good posture prevents pain and makes every skill easier.",["Thumb wrapped high over the neck for single notes","Pressing in the middle of the fret instead of just behind it"],"2 min in front of the mirror before each session this week"],
 "0-5":["Each guitar type has its own touch and tone; the app adapts its sounds and lessons to yours.",["Using an electric with too much gain","Fighting a classical neck with a steel-string grip"],"Set your guitar in Settings, then read your guitar's section"],
 "0-4":["Fresh strings and a clean guitar sound better and stay in tune.",["Leaving old, rusty strings on","Never wiping the strings after playing"],"Wipe strings after every session"],
 "1-1":["Reading the staff opens every piece of written music, for any instrument.",["Counting lines from the top instead of the bottom","Guessing instead of using a landmark note"],"5 min daily reading drill until 90 %"],
 "1-2":["Rhythm is what makes music feel like music; a wrong note in time beats a right note late.",["Rushing half notes","Counting silently instead of out loud"],"Clap each line at 72 bpm, counting aloud"],
 "1-3":["These notes are your first melody notes and connect the staff to the fretboard.",["Looking at the fretboard instead of the page","Pressing too hard"],"Find-the-note drill, 5 min daily"],
 "1-4":["Low notes carry bass lines and many melodies; ledger lines are just more lines.",["Mixing up E2 and E3","Reading ledger lines by guesswork"],"10 low notes a day from the staff"],
 "1-5":["Five chords already accompany hundreds of songs.",["Muting the next string with the underside of a finger","Placing fingers one at a time"],"One-minute changes Em↔Am, D↔A, daily"],
 "1-6":["Accidentals change a note by a semitone; reading them correctly keeps you in tune with the band.",["Forgetting an accidental lasts the whole bar","Confusing ♭ with b"],"Accidentals quiz until 6/6"],
 "1-7":["Putting reading and playing together is the core skill of this course.",["Stopping at every mistake","Playing too fast to read ahead"],"Twinkle at 60 %, then 80 %, counting aloud"],
 "2-1":["A relaxed, consistent pick grip gives control and tone.",["Too much pick showing","Gripping so tight the hand tenses"],"Check the grip at the start of every session"],
 "2-2":["Alternate picking is the engine of speed and evenness.",["Two downstrokes in a row","Picking from the fingers instead of the wrist"],"Subdivision ladder at 60 bpm, +5 after three clean runs"],
 "2-3":["Smooth string crossing keeps lines connected.",["Big pick motions","Only practicing one crossing direction"],"String-crossing routine, 5 min"],
 "2-4":["A constant pendulum gives steady strumming in any pattern.",["Stopping the arm on missed strokes","Strumming from the shoulder"],"Pendulum pattern with the metronome, 5 min"],
 "2-5":["Accents, muting and the chuck turn strumming into groove.",["Palm too far from the bridge (notes die completely)","Accenting every beat"],"Accent routine, then add the chuck on 2 and 4"],
 "2-6":["Keherwa and Dadra are the heartbeat of film and folk songs.",["Ignoring the tabla's sam","Rushing the khali half"],"Keherwa strum with tabla, 5 min daily"],
 "2-7":["Fingerstyle lets one guitar play bass, harmony and melody.",["Thumb and fingers on the wrong strings","Lifting the hand off the strings"],"p-i-m-a on C, Am, G at 60 bpm"],
 "2-8":["Travis picking is a steady thumb with melody on top.",["Thumb losing the beat when fingers play","Starting too fast"],"Thumb alone first, then add fingers"],
 "2-9":["Dynamics make music expressive.",["Playing everything at one volume","Getting louder and faster together"],"Soft-to-loud routine on one scale"],
 "2-ac":["Dynamics and the capo let one acoustic accompany any singer.",["Capo crooked or too far from the fret","Strumming the whole song at one volume"],"Play one song with a soft verse and a loud chorus"],
 "2-cl":["Rest and free strokes are the classical sound.",["Nails ragged","Guitar flat on the right leg"],"Alternate i-m rest strokes on one string, 5 min"],
 "2-el":["Muting and gain control are most of electric technique.",["Too much gain","Unplayed strings ringing"],"Palm-muted power chords, low gain, with the click"],
 "3-1":["Key signatures tell you which notes are sharp or flat before you play a note.",["Forgetting the signature halfway through","Not checking the signature first"],"Name the key of 10 signatures a day"],
 "3-2":["Dots and ties stretch notes; misreading them breaks the rhythm.",["Re-striking a tied note","Holding a dotted note too short"],"Clap dotted rhythms before playing them"],
 "3-3":["Syncopation is the off-beat feel in most film and pop music.",["Losing the beat while playing off it","Tapping the foot on the syncopation"],"Rhythm reading level 3–4 daily"],
 "3-4":["Road maps (repeats, endings, D.S.) tell you the order to play.",["Missing the second ending","Not scanning the road map first"],"Trace the road map with a finger before playing"],
 "3-5":["Ornaments and octave signs appear in film-song notation.",["Playing 8va an octave too low","Rushing grace notes"],"Spot every ornament before playing a piece"],
 "3-6":["TAB and chord charts are the most common guitar formats; knowing both makes you flexible.",["Reading TAB without the rhythm","Wrong string order in TAB"],"Read one TAB and one chord chart a day"],
 "3-7":["Lead sheets and sargam charts are how most bands share songs.",["Ignoring slash rhythms","Mixing sargam octaves"],"Convert one sargam line to staff"],
 "3-8":["Two voices on one staff show melody and bass together.",["Reading only the top voice","Cutting the long bass note short"],"Play each voice alone, then together"],
 "3-9":["Sight-reading is a skill of its own: reading ahead and never stopping.",["Stopping to fix mistakes","Looking at the hands"],"Daily one-take sight-reading"],
 "3-10":["Reading in every position frees you from the open strings.",["Always returning to position 1","Changing position mid-phrase"],"Read the same melody in two positions"],
 "4-1":["Knowing the neck is the foundation of soloing and reading.",["Memorising shapes without names","Ignoring the octave shapes"],"One string per day: name every note"],
 "4-2":["Intervals are the building blocks of melody and chords.",["Counting frets instead of hearing","Mixing up major and minor thirds"],"Interval ear training, 5 min"],
 "4-3":["The major scale is the reference for all other scales.",["Uneven notes","Changing fingering each time"],"One position, in 3s, with the speed trainer"],
 "4-4":["Five positions connect the whole neck.",["Learning shapes without the root","Only practicing position 1"],"One position per day across the week"],
 "4-5":["Connecting positions lets you move along the neck freely.",["Jerky shifts","Sliding on the wrong finger"],"Three-notes-per-string runs, slow"],
 "4-6":["Sequences and alankars make scales musical and build technique.",["Rushing the turnaround","Practising only ascending"],"One alankar a day over the tanpura"],
 "4-7":["Minor scales and modes give each melody its mood.",["Treating modes as shapes, not sounds","Ignoring the drone"],"Play each mode over its drone"],
 "4-8":["Hearing modes over a drone trains the ear for raga and film music.",["Playing too fast to hear the colour","No drone"],"2 minutes per mode with tanpura"],
 "4-9":["Harmonic and melodic minor modes add exotic colours.",["Confusing harmonic and melodic minor","Overusing the augmented second"],"Play both over Am"],
 "4-10":["Pentatonic and blues scales are the easiest way to improvise.",["Running up and down without phrasing","Ignoring the blue note"],"Improvise 2 minutes over a backing track"],
 "4-11":["Raga scales underlie many film songs.",["Treating a raga as just a scale","Playing forbidden notes"],"Improvise in the raga module"],
 "5-1":["The circle of fifths shows how keys relate.",["Memorising without understanding","Forgetting relative minors"],"Name the I–IV–V of 3 keys daily"],
 "5-2":["Knowing the chords of a key lets you play by ear.",["Using chords outside the key by accident","Forgetting the diminished chord"],"Play I–vi–IV–V in 3 keys"],
 "5-3":["Chord construction explains every chord name.",["Mixing up maj7 and 7","Forgetting the third decides major or minor"],"Build 5 chords from their intervals"],
 "5-4":["Fast, clean changes are what make songs flow.",["Lifting fingers too high","Stopping the strum to change"],"One-minute changes on your weakest pair"],
 "5-5":["Barre chords unlock every key.",["Pressing with the whole finger flat","Thumb too high"],"F and Bm, 5 slow strums each, daily"],
 "5-6":["Triads and inversions give smooth, light voicings.",["Always using root position","Missing the root"],"C triad in three inversions on the top strings"],
 "5-7":["Arpeggios outline chords in solos and accompaniment.",["Letting notes ring into each other","Random fingering"],"Arpeggios of the I–IV–V"],
 "5-8":["Sevenths and sus chords add colour.",["Using a 7 where maj7 is written","Resolving sus chords too late"],"Swap one chord in a song for its 7th"],
 "5-9":["Minor-key harmony uses a few borrowed chords.",["Forgetting the major V in minor","Playing the natural minor v"],"Play i–iv–V in Am and Em"],
 "5-10":["Voice leading makes changes smooth.",["Jumping all over the neck","Ignoring common tones"],"Find the common tone in each change"],
 "5-11":["Playing with a backing track trains time and listening.",["Rushing ahead of the track","Not listening for the change"],"One progression, 3 minutes, no stops"],
 "5-12":["These progressions accompany most Bollywood songs.",["Wrong strum feel for the taal","Ignoring the singer's scale"],"Play two progressions with Keherwa and Dadra"],
 "5-13":["Transposing lets you follow any singer.",["Transposing chords but not the capo position","Mixing sharps and flats"],"Transpose one song into two scales"],
 "6-1":["Phrasing makes a melody sing.",["Playing every note the same length","No breath between phrases"],"Play one phrase three ways"],
 "6-2":["Knowing song form helps you memorise and lead.",["Losing your place at the antara","Not marking the form"],"Label the sections of one song"],
 "6-3":["Harmonic analysis shows why a song works.",["Analysing without playing","Ignoring the bass"],"Write Roman numerals under a song"],
 "6-4":["The five stages turn a piece into a performance.",["Skipping Listen and Clap","Raising tempo too early"],"Take one song through all five stages this week"],
 "6-5":["Fading support makes you a true reader.",["Staying on names too long","Dropping support too early"],"Drop one support level once you hit 90 %"],
 "6-6":["Smart loops fix weak bars fastest.",["Practising the whole song every time","Looping too fast"],"Loop the two weakest bars at 70 %"],
 "6-7":["Importing sheet music lets you learn any score you own.",["Not checking the import against the original","Wrong key or time"],"Import one page and check it bar by bar"],
 "6-8":["Writing music deepens reading.",["Not checking beats per bar","Forgetting accidentals"],"Write 4 bars of a tune you know"],
 "6-9":["Accompanying a singer is the most common guitar job.",["Playing too loud","Ignoring their scale"],"Accompany a recording in its scale"],
 "7-1":["Score literacy lets you join any ensemble.",["Reading only your own line","Missing the rehearsal letters"],"Follow one full score while listening"],
 "7-2":["Transposing instruments read different notes for the same sound.",["Assuming all parts are in concert pitch","Forgetting guitar sounds an octave lower"],"Compare written and concert views of the band score"],
 "7-3":["Drum and tabla notation tell you where the groove sits.",["Ignoring the kick and snare","Losing the tabla's sam"],"Count a Keherwa theka while reading it"],
 "7-4":["Bands stay together by listening and counting.",["Following the singer instead of the beat","Not counting rests"],"Play along with the band score, then mute your part"],
 "7-5":["Knowing each role tells you when to play less.",["Playing over the singer","Doubling the bass"],"Play only rhythm, then only fills"],
 "7-6":["Rehearsal skills: start anywhere, count in, recover.",["Needing to start from the top","Panicking after a mistake"],"Rehearse from letter B three times"],
 "8-1":["Advanced techniques add expression.",["Out-of-tune bends","Vibrato too fast"],"Bend to pitch with the meter, 5 min"],
 "8-2":["Indian ornaments make the guitar sing like a voice.",["Meend that misses the target","Gamak too wide"],"Meend Ga→Ma with tanpura"],
 "8-3":["Improvisation is composing in real time.",["Running scales instead of phrases","Never leaving space"],"Call and response, then 2 min free improvising"],
 "8-4":["Transcription is the fastest way to learn music.",["Guessing whole phrases","Not slowing the recording"],"Transcribe 4 bars of a tune by ear"],
 "8-5":["A steady ear plan compounds over weeks.",["Doing it irregularly","Only intervals, no melodies"],"10 min ear training daily for 12 weeks"],
 "8-6":["Thaats and ragas organise Indian melody.",["Confusing thaat with raga","Ignoring the pakad"],"Learn one raga's aroh, avroh and pakad"],
 "8-7":["Indian notation conventions help you read film and classical scores.",["Missing octave dots in sargam","Misreading taal marks"],"Read one bandish in sargam and staff"],
 "8-8":["Understanding sound and tuning explains why notes blend.",["Tuning only by machine","Ignoring harmonics for tuning"],"Tune with harmonics once a week"],
 "8-9":["Good practice habits decide your progress more than talent.",["No plan","Never reviewing"],"Daily session + weekly review"]
};
function doneWhen(l){ const c=l.chk||{}; switch(c.type){
  case "quiz": return `${c.n||8} of ${c.n||8} right in the quiz`; case "clap": return `90 % of claps on time at ${c.tempo||72} bpm`; case "timing": return `90 % of notes on time at ${c.tempo} bpm`;
  case "micnotes": return `${c.n||6} notes played right from the staff`; case "micscale": return "the scale played up and down with no wrong notes"; case "micchord": return "each chord rings with every note clear";
  case "tune": return "all six strings within 5 cents"; case "callresp": return "4 of 5 phrases played back correctly"; case "self": return (c.items||[]).join(" · ");
  default: return "you can do it slowly, cleanly and in time, twice in a row"; } }
const RECITAL0={1:["lib-twinkle",80],2:["lib-mary",90],3:["lib-ode",90],4:["lib-frere",100],5:["lib-amazing",100],6:["lib-greensleeves",100],8:["lib-silent",100]};
const RECITAL=new Proxy({}, {get:(t,k)=> ((window.PROFILE&&PROFILE().recitals)||RECITAL0)[k], ownKeys:()=>Reflect.ownKeys((window.PROFILE&&PROFILE().recitals)||RECITAL0), getOwnPropertyDescriptor:()=>({enumerable:true, configurable:true})});
Reading.RECITAL=RECITAL;
Reading.startRecital=function(lv){ const [id,tempo]=RECITAL[lv]; const t=(getSong(id)||{}).title||id; S.set("recitalNext",{id, lv, kind:"recital", stage:"perform", support:2, tempo, rec:true, label:`Level ${lv} recital: ${t}`, how:`Perform it once, start to finish, at ${tempo} % tempo, staff only. ${(window.PROFILE&&PROFILE().recitalHow)||""} It's recorded so you can hear your progress. 85 % passes.`}); go("playalong", id); };

/* lesson screen: "At a glance" card */
const L=App.screens.lesson; const lb=L.build;
L.build=function(b,id,el){ lb.call(this,b,id,el); const l=Lessons.byId(id); if(!l) return; const a=A[l.id]||["",[],""];
  const d=h("details",{class:"card glance", open: S.get("glanceOpen",true)?true:null}); d.addEventListener("toggle",()=>S.set("glanceOpen",d.open));
  d.appendChild(h("summary",{html:`<b>At a glance</b><span class="aside">goal · why · mistakes · done when</span>`}));
  const row=(ic,k,v)=>h("div",{class:"gl-row"}, h("span",{class:"gl-ic", html:icon(ic,16,2.2)}), h("div",{}, h("span",{class:"lbl2", text:k}), typeof v==="string"? h("p",{class:"p", style:"margin:0", text:v}) : v));
  d.appendChild(row("spark","Goal", l.t));
  if(a[0]) d.appendChild(row("bolt","Why it matters", a[0]));
  if(a[1]&&a[1].length) d.appendChild(row("x","Watch out for", h("ul",{style:"margin:0;padding-left:18px"}, ...a[1].map(x=>h("li",{text:x})))));
  if(a[2]) d.appendChild(row("metro","Practice plan", a[2]));
  d.appendChild(row("check","Done when", doneWhen(l)));
  b.insertBefore(d, b.querySelector(".steps"));
};

/* Learn map: daily reading + recital cards */
const LM=App.screens.learn; const lmb=LM.build;
LM.build=function(b,p,el){ lmb.call(this,b,p,el); if(p==="lessons") return;
  const lg=S.get("sightLog",[]).filter(x=>x.day===Log.day()&&x.first); const rg=S.get("rhythmLog",[]).filter(x=>x.day===Log.day()&&x.first);
  const c=card(h2row("Daily reading", `${lg.length+rg.length} of 2 today`), h("p",{class:"p", text:"A new sight-reading piece and rhythm every day. One take each, about 3 minutes."}), btn("Open daily reading",{pri:!(lg.length&&rg.length), icon:"sight", on:()=>go("sight")}));
  const rc=S.get("recitals",{}); const r=h("details",{class:"card trackcard"}); r.appendChild(h("summary",{}, h2row("Level recitals","perform, record, pass at 85 %")));
  Object.keys(RECITAL).forEach(lv=>{ const [id,tempo]=RECITAL[lv]; const s=getSong(id); const x=rc[lv];
    r.appendChild(h("div",{class:"lrow"}, h("span",{class:"t"}, h("b",{text:`Level ${lv}: ${s?s.title:id}`}), h("span",{text: x? `${x.passed?"✓ Passed":"Best"} ${x.best} %` : `${tempo} % tempo · staff only`})), btn(x&&x.passed?"Again":"Perform",{sm:true, icon:"rec", on:()=>Reading.startRecital(+lv)}))); });
  b.appendChild(r);
};
})();
