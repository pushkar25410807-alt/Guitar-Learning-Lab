/* Completeness layer: fills the remaining gaps so nothing in a complete musician's training is missed.
   - New quizzes (musical terms, time signatures, cadences, note values, guitar notation symbols, progressions by ear)
   - Left-hand and advanced picking routines; ear training for progressions and dictation
   - Missing lessons for guitar (shared and per type) and the shared theory/ear/performance lessons for bass
   - A practice tool for every lesson; all quizzes available as drills
   - The syllabus map in Learn, showing every area and how far you've come */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, sheet, bar, Log} = App;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.slice().sort(()=>Math.random()-0.5);
const mc=(q,right,wrongs,extra={})=>{ const o=shuf([right].concat(shuf([...new Set(wrongs)].filter(w=>w!==right)).slice(0,3))); return Object.assign({q,o,a:o.indexOf(right)},extra); };
const G=Lessons.GEN;

/* ---------------- quizzes ---------------- */
const TERMS=[["Allegro","fast and lively"],["Andante","at a walking pace"],["Adagio","slow"],["Moderato","at a moderate speed"],["Presto","very fast"],["Largo","very slow and broad"],["rit. (ritardando)","gradually slower"],["accel. (accelerando)","gradually faster"],["a tempo","back to the original speed"],["Fermata (𝄐)","hold the note longer than written"],["cresc. (crescendo)","gradually louder"],["dim. (diminuendo)","gradually softer"],["p (piano)","soft"],["f (forte)","loud"],["mf (mezzo forte)","moderately loud"],["pp (pianissimo)","very soft"],["ff (fortissimo)","very loud"],["Staccato (dot)","short and detached"],["Legato (slur)","smooth and connected"],["Accent (>)","play that note stronger"],["Tenuto (line)","hold for the full value, slightly leaned on"],["D.C. al Fine","go back to the start and end at Fine"],["D.S. al Coda","go back to the sign 𝄋, then jump to the Coda"],["sfz (sforzando)","a sudden strong accent"],["dolce","sweetly"],["cantabile","in a singing style"],["rubato","with flexible, expressive timing"]];
G.terms=()=>{ const [t,m]=rnd(TERMS); return Math.random()<0.6? mc(`What does "${t}" mean?`, m, TERMS.map(x=>x[1])) : mc(`Which marking means "${m}"?`, t, TERMS.map(x=>x[0])); };
const METERS=[["4/4","4 quarter-note beats (simple quadruple)"],["3/4","3 quarter-note beats (simple triple)"],["2/4","2 quarter-note beats (simple duple)"],["2/2","2 half-note beats (cut time)"],["6/8","2 dotted-quarter beats, each split in 3 (compound duple)"],["9/8","3 dotted-quarter beats (compound triple)"],["12/8","4 dotted-quarter beats (compound quadruple)"],["5/4","5 quarter beats, usually grouped 3+2 or 2+3"],["7/8","7 eighths, usually grouped 3+2+2 or 2+2+3"]];
const EIGHTHS={"4/4":8,"3/4":6,"2/4":4,"2/2":8,"6/8":6,"9/8":9,"12/8":12,"5/4":10,"7/8":7};
G.meters=()=>{ const [t,m]=rnd(METERS); const r=Math.random(); if(r<0.5) return mc(`What does the time signature ${t} mean?`, m, METERS.map(x=>x[1])); if(r<0.8) return mc(`How many eighth notes fill one bar of ${t}?`, String(EIGHTHS[t]), ["4","6","7","8","9","10","12"]); return mc(`Which of these is a compound time signature?`, rnd(["6/8","9/8","12/8"]), ["4/4","3/4","2/4","5/4","2/2"]); };
const KEYS=[["C",["C","Dm","Em","F","G","Am","B°"]],["G",["G","Am","Bm","C","D","Em","F♯°"]],["D",["D","Em","F♯m","G","A","Bm","C♯°"]],["F",["F","Gm","Am","B♭","C","Dm","E°"]],["A",["A","Bm","C♯m","D","E","F♯m","G♯°"]]];
G.cadences=()=>{ const r=Math.random();
  if(r<0.45){ const c=rnd([["V → I","Perfect (authentic)"],["IV → I","Plagal (the 'Amen')"],["I → V (ending on V)","Half (imperfect)"],["V → vi","Deceptive (interrupted)"]]); return mc(`A phrase ending ${c[0]} is called a…`, c[1], ["Perfect (authentic)","Plagal (the 'Amen')","Half (imperfect)","Deceptive (interrupted)"]); }
  if(r<0.75){ const [k,ch]=rnd(KEYS); const f=rnd([[0,"tonic (I)"],[3,"subdominant (IV)"],[4,"dominant (V)"],[5,"relative minor (vi)"]]); return mc(`In ${k} major, which chord is the ${f[1]}?`, ch[f[0]], ch); }
  const [k,ch]=rnd(KEYS); return mc(`In ${k} major, what is V of V (the secondary dominant leading to the dominant)?`, {C:"D7",G:"A7",D:"E7",F:"G7",A:"B7"}[k], ["D7","A7","E7","G7","B7","C7","F7"]); };
const VALUES=[["whole note (𝅝)","4"],["half note (𝅗𝅥)","2"],["quarter note (♩)","1"],["eighth note (♪)","½"],["sixteenth note","¼"],["dotted half note","3"],["dotted quarter note","1½"],["dotted eighth note","¾"],["eighth-note triplet (one of three)","⅓"],["quarter rest","1"],["half rest","2"]];
G.values=()=>{ const [n,v]=rnd(VALUES); return mc(`In 4/4, how many beats does a ${n} last?`, v, ["4","2","1","½","¼","3","1½","¾","⅓"]); };
const MARKS=[["h","hammer-on"],["p","pull-off"],["/  or  \\","slide up or down"],["b","bend"],["r","release a bend"],["P.M.","palm mute"],["let ring","let the notes sustain together"],["x","dead (muted) note"],["~~~","vibrato"],["T or +","tap with the picking hand"],["<12>  or  Harm.","natural harmonic"],["⊓","down-stroke"],["V","up-stroke"],["0","open string"],["Roman numeral (e.g. V)","play in that position (fret)"],["circled number","play on that string"]];
G.gtrmarks=()=>{ const [m,t]=rnd(MARKS); return mc(`In guitar notation or TAB, what does "${m}" mean?`, t, MARKS.map(x=>x[1])); };
const PROGS=[["I – IV – V – I",[0,5,7,0]],["I – V – vi – IV",[0,7,9,5]],["ii – V – I",[2,7,0,0]],["I – vi – IV – V",[0,9,5,7]],["vi – IV – I – V",[9,5,0,7]],["I – IV – I – V",[0,5,0,7]]];
const triad=(r,minor)=>[r, r+(minor?3:4), r+7];
function playProg(p, key=48){ ctx(); p[1].forEach((iv,i)=>{ const minor=[2,4,9].includes(iv); const ch=triad(key+iv, minor); [key+iv-12].concat(ch).forEach((m,j)=>play(m, 0.05+i*1.0+j*0.015, 0.36)); }); }
G.earprog=()=>{ const p=rnd(PROGS); const key=rnd([45,48,50,52,55]); return mc("Listen: which progression is this?", p[0], PROGS.map(x=>x[0]), {listen:()=>playProg(p,key)}); };
G.form=()=>{ const f=rnd([["Mukhda","the song's opening hook, which returns after each verse"],["Antara","a verse section, usually higher, between returns of the mukhda"],["Chorus","the repeated section with the main hook"],["Bridge","a contrasting section before the last chorus"],["Interlude","an instrumental passage between sections"],["Coda","the ending section"]]); return mc(`In song form, what is the "${f[0]}"?`, f[1], ["the song's opening hook, which returns after each verse","a verse section, usually higher, between returns of the mukhda","the repeated section with the main hook","a contrasting section before the last chorus","an instrumental passage between sections","the ending section"]); };

const GEAR=[["Tuner","first, so it hears the clean guitar"],["Wah","early, before drive, so the sweep shapes what gets distorted"],["Compressor","early, to even out the level going into drive"],["Overdrive / distortion","in the middle, after filters and compression"],["Chorus, phaser, flanger","after drive, so the swirl isn't distorted"],["Delay","near the end, so echoes repeat the finished sound"],["Reverb","last, the room around everything"]];
const GEARQ=[["What does a DI box do?","converts the instrument signal to a balanced mic-level line for the mixer"],["Why do humbuckers hum less than single coils?","two coils wired in opposite polarity cancel the hum"],["What does a cabinet simulator or mic model add?","the tone of a speaker and microphone, needed when going direct"],["What does 'gain' on an amp control?","how hard the preamp is driven, so how much distortion"],["What is a noise gate for?","it silences hiss and hum when you aren't playing"],["Why use a capo instead of transposing chords?","to keep open-chord shapes and ringing strings in a new key"],["What does a piezo pickup sense?","the vibration of the bridge saddle, for amplified acoustics"]];
G.gear=()=>{ if(Math.random()<0.55){ const [g,w]=rnd(GEAR); return mc(`Where does a ${g} usually go in the chain, and why?`, w, GEAR.map(x=>x[1])); } const [q,a]=rnd(GEARQ); return mc(q, a, GEARQ.map(x=>x[1])); };

/* ---------------- routines: fretting hand and advanced picking ---------------- */
const O={1:64,2:59,3:55,4:50,5:45,6:40};
const seqEv=(arr,step=0.5,vol=0.5)=>arr.map(([s,f],i)=>({beat:i*step, midi:O[s]+f, vol}));
Object.assign(window.ROUTINES,{
 "lh-spider":{t:"Spider: finger independence", g:"g-tech", demo:"posture", tempo:60, how:"Fingers 1-2-3-4 on frets 5-6-7-8, then the order 1-3-2-4, across all strings. Keep each finger down until it's needed and the others hovering close.", ev:()=>{ const a=[]; [6,5,4,3,2,1].forEach(s=>[5,7,6,8].forEach(f=>a.push([s,f]))); return seqEv(a); }, len:12, tab:"e|------------------------5-7-6-8|\nB|-------------------5-7-6-8-----|\n…\nE|-5-7-6-8-----------------------|  fingers 1-3-2-4"},
 "lh-shift":{t:"Position shifts", g:"g-positions-read", demo:"slide", tempo:66, how:"On string 2: frets 1-2-3-4 with fingers 1-2-3-4, shift the whole hand to fret 5 and play 5-6-7-8, then back. Slide the thumb along with the hand; don't stretch.", ev:()=>seqEv([1,2,3,4,5,6,7,8,8,7,6,5,4,3,2,1].map(f=>[2,f])), len:8, tab:"B|-1-2-3-4-5-6-7-8-8-7-6-5-4-3-2-1-|\n   1 2 3 4 1 2 3 4 (shift)"},
 "lh-stretch":{t:"Gentle stretches", g:"g-tech", demo:"posture", tempo:56, how:"Play frets 7-8-9-10 on string 6 with fingers 1-2-3-4, then move one fret lower each time (6-7-8-9, 5-6-7-8…). Stop if anything hurts.", ev:()=>{ const a=[]; [7,6,5,4,3].forEach(b=>[0,1,2,3].forEach(k=>a.push([6,b+k]))); return seqEv(a); }, len:10, tab:"E|-7-8-9-10-6-7-8-9-5-6-7-8-…|"},
 "lh-trill":{t:"Trills: hammer and pull", g:"g-tech", demo:"hammer", tempo:60, how:"Pluck fret 5 on string 3, then hammer fret 7 and pull back to 5 repeatedly, picking only the first note. Keep both notes equally loud.", ev:()=>seqEv([5,7,5,7,5,7,5,7,5,7,5,7,5,7,5,7].map(f=>[3,f]),0.25,0.42), len:4, tab:"G|-5h7p5h7p5h7p5h7-|"},
 "rh-skip":{t:"String skipping", g:"g-tech", demo:"altpick", tempo:66, how:"Octaves that jump a string: frets 5 on string 6 then 7 on string 4, alternate picking. Mute the string you skip with the fretting finger.", ev:()=>seqEv([[6,5],[4,7],[5,5],[3,7],[4,5],[2,6],[3,5],[1,7]]), len:4, tab:"e|-------------7-|\nB|----------6----|\nG|-------7----5--|\nD|----7----5-----|\nA|-------5-------|\nE|-5-------------|"},
 "rh-economy":{t:"Economy picking and sweeps", g:"g-tech2", demo:"altpick", tempo:60, how:"Am arpeggio on strings 3-2-1: one down-stroke sweeps through all three (5, 5, 5), then one up-stroke back. Lift each finger as the next note sounds so they don't ring together.", ev:()=>seqEv([[3,5],[2,5],[1,5],[1,8],[1,5],[2,5],[3,5],[3,2]],0.33,0.45), len:8/3, tab:"e|-----5-8-5------|\nB|---5-------5----|\nG|-5-----------5--|\n  ⊓ ⊓ ⊓ V V V"}
});

/* ---------------- ear training: progressions and dictation ---------------- */
window.EarExtra=function(mode, area){
  if(mode==="prog"){ let q=null; const st=S.get("earStats",{}); const s=st.prog||{n:0,c:0};
    const c=card(h2row("Name the progression", s.n? `${Math.round(s.c/s.n*100)} % of ${s.n}` : "new")); area.appendChild(c);
    c.appendChild(h("p",{class:"p", text:"Listen for the bass: I sounds like home, IV lifts, V wants to return, vi sounds sad. Sing the bass notes to help."}));
    const out=h("div"); c.appendChild(out); const tiles=h("div",{class:"tiles"}); c.appendChild(tiles);
    PROGS.forEach(p=>tiles.appendChild(h("button",{type:"button", class:"tile", onclick:()=>{ if(!q) return; const ok=p[0]===q[0]; const all=S.get("earStats",{}); const v=all.prog||{n:0,c:0}; v.n++; if(ok) v.c++; all.prog=v; S.set("earStats",all); out.innerHTML=`<div class="listen"><span class="mi">${icon(ok?"check":"x",18,2.4)}</span><span><b>${ok?"Right":"It was"}: ${escH(q[0])}</b></span></div>`; if(ok) setTimeout(nq,1100); }}, h("b",{text:p[0]}))));
    let key=48; function nq(){ q=rnd(PROGS); key=rnd([45,48,50,52,55]); out.innerHTML=`<div class="listen"><span class="mi">${icon("ear",18,2.2)}</span><span>Which progression?</span></div>`; playProg(q,key); }
    c.appendChild(h("div",{class:"row2"}, btn("New progression",{pri:true, icon:"playf", on:nq}), btn("Again",{icon:"loop", on:()=>q&&playProg(q,key)})));
  }
  if(mode==="dict"){ const SW=["Sa","Re","Ga","Ma","Pa","Dha","Ni","Sa'"], IV=[0,2,4,5,7,9,11,12]; let tgt=[], ans=[], len=S.get("dictLen",3); const sa=48+Tanpura.sa+(Tanpura.sa<4?12:0);
    const c=card(h2row("Melodic dictation","write what you hear")); area.appendChild(c);
    c.appendChild(h("p",{class:"p", text:"The app plays a short phrase starting on Sa. Tap the swaras you hear, in order. It's how musicians write down songs by ear."}));
    c.appendChild(chips([[3,"3 notes"],[4,"4 notes"],[5,"5 notes"],[6,"6 notes"]], len, v=>{ len=+v; S.set("dictLen",len); }));
    const show=h("div",{class:"chipset"}), res=h("div"); c.append(show,res);
    const pad=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"}); SW.forEach((n,i)=>pad.appendChild(h("button",{type:"button", class:"bx", text:n, onclick:()=>{ if(!tgt.length||ans.length>=tgt.length) return; ans.push(i); ctx(); play(sa+IV[i],0,0.5); draw(); if(ans.length===tgt.length) check(); }}))); c.appendChild(pad);
    const draw=()=>{ show.innerHTML=tgt.map((t,i)=>`<span class="pill" style="${i<ans.length?"":"background:var(--chip);color:var(--muted)"}">${i<ans.length?SW[ans[i]]:"?"}</span>`).join(""); };
    const playT=()=>{ ctx(); tgt.forEach((i,k)=>play(sa+IV[i],0.1+k*0.6,0.55)); };
    function nq(){ tgt=[0]; for(let k=1;k<len;k++){ const p=tgt[k-1]; tgt.push(Math.max(0,Math.min(7,p+rnd([-2,-1,1,1,2,3,-3])))); } ans=[]; res.innerHTML=""; draw(); playT(); }
    function check(){ const ok=ans.every((a,i)=>a===tgt[i]); res.innerHTML=`<div class="listen"><span class="mi">${icon(ok?"check":"x",18,2.4)}</span><span><b>${ok?"Exactly right":"Answer"}: ${tgt.map(i=>SW[i]).join(" ")}</b></span></div>`; Log.event("ear",{kind:"dict", ok}); }
    c.appendChild(h("div",{class:"row2"}, btn("New phrase",{pri:true, icon:"playf", on:nq}), btn("Play again",{icon:"loop", on:()=>tgt.length&&playT()}), btn("Clear",{on:()=>{ ans=[]; res.innerHTML=""; draw(); }}), h("button",{type:"button", class:"bx", "data-tanpura":"", onclick:()=>{ Tanpura.on? Tanpura.stop():Tanpura.start(); }}))); Tanpura.ui();
  }
};

/* ---------------- missing lessons ---------------- */
const L=(lv,id,t,g,sec,extra={})=>Object.assign({lv,id,t,g:Array.isArray(g)?g:[g]},sec?{sec}:{},extra);
const SELF=(...items)=>({type:"self", items});
const GUITAR_ADD=[
 L(0,"0-6","Glossary, reference tables and cheat sheets",["g-glossary","g-ref","g-cheat"],null,{go:["guide","g-cheat","Open the cheat sheets"], chk:SELF("I know where to look up a term, a chord or a scale")}),
 L(2,"2-10","Fretting hand: independence, stretches and shifts","g-tech",null,{demo:"posture", go:["routine","lh-spider","Spider routine"], chk:{type:"timing", tempo:60, notes:16, sub:2}}),
 L(2,"2-11","String skipping, economy picking and sweeps","g-tech2",null,{demo:"altpick", go:["routine","rh-skip","String-skipping routine"], chk:SELF("Octave skips cleanly at 66 bpm","A three-string sweep with separate notes")}),
 L(3,"3-11","Compound and odd time signatures","g-rhythm","g-rhythm-time",{go:["sight",null,"Rhythm reading"], chk:{type:"quiz", gen:"meters", n:6}}),
 L(3,"3-12","Tempo, dynamics and articulation terms","g-roadmap","g-roadmap-dyn",{go:["playalong","lib-minuet","Read the marks in a piece"], chk:{type:"quiz", gen:"terms", n:8}}),
 L(3,"3-13","Note and rest values at a glance","g-rhythm","g-rhythm-values",{go:["metronome",null,"Count with the metronome"], chk:{type:"quiz", gen:"values", n:8}}),
 L(5,"5-14","Cadences and chord function","g-harmony",null,{go:["backing",null,"Hear cadences in progressions"], chk:{type:"quiz", gen:"cadences", n:6}}),
 L(6,"6-10","Writing your own music","g-compose",null,{go:["notation",null,"Write it in the notation builder"], chk:SELF("I wrote an 8-bar melody with chords","I recorded a demo")}),
 L(8,"8-10","Hearing chord progressions","g-ear",null,{go:["ear","prog","Progression ear training"], chk:{type:"quiz", gen:"earprog", n:5}}),
 L(8,"8-11","Dictation: writing down what you hear","g-earplan",null,{go:["ear","dict","Melodic dictation"], chk:SELF("I wrote down five 4-note phrases correctly")}),
 L(8,"8-12","Performing and memorising","g-perform",null,{go:["recorder",null,"Record a performance run"], chk:SELF("I played a piece from memory, recorded, without stopping","I restarted from a section start")}),
 // per guitar type
 L(6,"c-9","Tone colour and slurs (ligados)","g-cl","g-cl-tone",{inst:["classical"], demo:"hammer", go:["technique","hammer","Ligado (hammer-on) demo"], chk:SELF("I can play ponticello and tasto","Ascending and descending ligados")}),
 L(0,"a-7","Caring for an acoustic: humidity and setup","g-ac","g-ac-care",{inst:["acoustic","twelve"], chk:SELF("I know the right humidity range","I know when the guitar needs a setup")}),
 L(7,"x-1","Slide guitar and Hawaiian style","g-sc","g-sc-slide",{inst:["acoustic","electric_sc","electric_hb"], demo:"slide", go:["rig","preset:hawaiian","Hawaiian tone"], chk:SELF("Slide sits over the fret wire","Muting behind the slide")}),
 L(8,"h-8","Tapping and sweep picking","g-hb","g-hb-tap",{inst:["electric_hb","electric_sc"], demo:"tapping", go:["routine","rh-economy","Sweep routine"], chk:SELF("Clean tapped triplets","Three-string sweeps with separate notes")}),
 L(6,"j-7","Scales and arpeggios over changes","g-jz","g-jz-scales",{inst:["hollow"], go:["scales","explore:0:major:all:arp","Arpeggios"], chk:SELF("I outline Dm7–G7–Cmaj7 with arpeggios","I target 3rds and 7ths on strong beats")})
];
const BASS_ADD=[
 L(0,"bx-11","Glossary, reference tables and cheat sheets",["g-glossary","g-ref","g-cheat"],null,{go:["guide","g-cheat","Open the cheat sheets"]}),
 L(1,"bx-1","Key signatures","g-keysig",null,{go:["circle",null,"Circle of fifths"], chk:{type:"quiz", gen:"keysig", n:6}}),
 L(1,"bx-13","Sharps, flats and naturals","g-accidentals",null,{chk:{type:"quiz", gen:"accidentals", n:6}}),
 L(2,"bx-12","Fretting hand: independence and shifts","g-b-hands","g-b-ofpf",{go:["btech","chrom","1-2-3-4 warm-up"], chk:SELF("1-2-3-4 and 1-3-2-4 on every string")}),
 L(3,"bx-2","Tempo, dynamics, articulation and the road map","g-roadmap",null,{go:["playalong","lib-minuet","Read the marks in a piece"], chk:{type:"quiz", gen:"terms", n:8}}),
 L(3,"bx-3","Compound and odd time signatures","g-rhythm","g-rhythm-time",{go:["sight",null,"Rhythm reading"], chk:{type:"quiz", gen:"meters", n:6}}),
 L(3,"bx-14","Note and rest values at a glance","g-rhythm","g-rhythm-values",{chk:{type:"quiz", gen:"values", n:8}}),
 L(5,"bx-4","Cadences and chord function","g-harmony",null,{go:["bgroove",null,"Hear cadences in grooves"], chk:{type:"quiz", gen:"cadences", n:6}}),
 L(6,"bx-5","Song form: mukhda, antara, verse and chorus","g-form",null,{go:["band",null,"Follow the band score's form"], chk:{type:"quiz", gen:"form", n:5}}),
 L(6,"bx-10","Writing bass lines and songs","g-compose",null,{go:["notation",null,"Notation builder"], chk:SELF("I wrote a bass line for a 4-chord progression")}),
 L(8,"bx-6","Hearing chord progressions","g-ear",null,{go:["ear","prog","Progression ear training"], chk:{type:"quiz", gen:"earprog", n:5}}),
 L(8,"bx-7","Transcription and dictation","g-earplan",null,{go:["ear","dict","Melodic dictation"], chk:SELF("I transcribed a 4-bar bass line by ear")}),
 L(8,"bx-8","Sargam, thaats, ragas and taals","g-indian",null,{go:["drone","taal","Tanpura and taal"], chk:{type:"quiz", gen:"sargam", n:6}}),
 L(8,"bx-9","Performing and memorising","g-perform",null,{go:["recorder",null,"Record a performance run"], chk:SELF("I played a bass line from memory, recorded, without stopping")})
];
function addTo(course, list){ list.forEach(l=>{ const lv=course.find(x=>x.lv===l.lv); if(lv && !lv.L.some(x=>x.id===l.id)) lv.L.push(l); }); }
addTo(window.GUITAR_COURSE, GUITAR_ADD); addTo(window.BASS_COURSE, BASS_ADD);

/* practice tools for lessons that had none */
const ROUTE={"a-7":["tuner",null,"Tune after a string change"],"0-4":["guide","g-gear","Strings and care"],"1-4":["drills","read","Read-the-staff drill"],"1-6":["drills","read","Staff drill"],"3-2":["sight",null,"Rhythm reading"],"3-3":["sight",null,"Rhythm reading"],"3-5":["notation",null,"Write ornaments in the builder"],"3-6":["songs",null,"Read TAB in a song"],"3-8":["playalong","lib-minuet","A piece with two voices to study"],"3-10":["scales","practise:7:major:3","Read in a higher position"],"c-4":["playalong","lib-minuet","Read the Minuet"],"4-9":["scales","practise:9:harm:0","Harmonic minor"],"5-9":["chords","explore:9:min","Chords in A minor"],"5-10":["technique","chordchange","Smooth chord changes"],"6-2":["band",null,"See form in the band score"],"6-3":["songs",null,"Analyse a song"],"s-5":["routine","rh-travis","Hybrid-picking pattern"],"7-2":["band",null,"Concert vs written pitch"],"7-4":["band","rehearse","Rehearse with the band"],"7-5":["band",null,"Each role in the score"],"8-8":["tuner",null,"Tune with harmonics"],"s-4":["technique","vibrato","Vibrato demo"],"h-4":["technique","vibrato","Vibrato demo"],"h-5":["technique","hammer","Legato demo"],"t-11":["recorder",null,"Recorder"],"w-5":["tuner",null,"Tuner"],"b0-5":["guide","g-gear","Strings and care"],"b3-1":["sight",null,"Bass-clef reading"],"b7-2":["band",null,"Follow the band score"],"b8-4":["bscales","neck","Notes on the neck"]};
/* stronger checks where a quiz fits */
const CHK={"5-6":{type:"quiz", gen:"chordTones", n:6},"j-2":{type:"quiz", gen:"cadences", n:6},"j-4":{type:"quiz", gen:"chordTones7", n:6},"4-8":{type:"quiz", gen:"modes", n:6},"4-9":{type:"quiz", gen:"modes", n:6},"4-11":{type:"quiz", gen:"thaats", n:6},"5-11":{type:"quiz", gen:"chordsInKey", n:6},"5-12":{type:"quiz", gen:"chordsInKey", n:6},"a-4":{type:"quiz", gen:"transpose", n:5},"6-9":{type:"quiz", gen:"transpose", n:5},"3-5":{type:"quiz", gen:"terms", n:6},"c-4":{type:"quiz", gen:"gtrmarks", n:6},"t-1":{type:"quiz", gen:"gear", n:6},"t-2":{type:"quiz", gen:"gear", n:6},"t-9":{type:"quiz", gen:"gear", n:6},"t-10":{type:"quiz", gen:"gear", n:6},"2-5":{type:"timing", tempo:80, notes:16, sub:2},"6-1":{type:"quiz", gen:"form", n:5},"b7-5":{type:"quiz", gen:"gear", n:6},"t-12":{type:"quiz", gen:"gear", n:6},"3-4":{type:"quiz", gen:"terms", n:8},"3-6":{type:"quiz", gen:"gtrmarks", n:8},"6-2":{type:"quiz", gen:"form", n:5},"6-3":{type:"quiz", gen:"cadences", n:6},"8-5":{type:"quiz", gen:"earprog", n:5}};
Lessons._fixups=function(){ const all=window.GUITAR_COURSE.concat(window.BASS_COURSE).flatMap(l=>l.L); all.forEach(l=>{ if(!l.go && ROUTE[l.id]) l.go=ROUTE[l.id]; if(CHK[l.id] && (!l.chk || l.chk.type==="self")) l.chk=CHK[l.id]; }); };
Lessons._fixups();

/* ---------------- all quizzes as drills ---------------- */
const QUIZ_NAMES={staffnames:"Notes on the staff",accidentals:"Sharps and flats",keysig:"Key signatures",sargam:"Sargam",fretnotes:"Notes on the neck",intervals:"Intervals",modes:"Modes",circle:"Circle of fifths",chordsInKey:"Chords of a key",chordTones:"Chord tones",chordTones7:"Seventh-chord tones",chordsInMinor:"Minor-key chords",transpose:"Transposing",thaats:"Thaats",scoreTypes:"Score types",transposing:"Transposing instruments",terms:"Musical terms",meters:"Time signatures",cadences:"Cadences and function",values:"Note and rest values",gtrmarks:"Guitar notation symbols",earprog:"Progressions by ear",form:"Song form",gear:"Tone and gear",bassstaff:"Bass-clef notes",bassfret:"Notes on the bass neck"};
function quizSheet(gen){ sheet((sh)=>{ sh.appendChild(h2row(QUIZ_NAMES[gen]||gen, "8 questions")); const box=h("div",{class:"stack"}); sh.appendChild(box); Lessons.Check.run(box, {id:"drill-"+gen, chk:{type:"quiz", gen, n:8}}, s=>{ Log.event("check",{id:"drill-"+gen, score:s}); const d=S.get("quizBest",{}); d[gen]=Math.max(d[gen]||0, Math.round(s*100)); S.set("quizBest",d); }); },{label:QUIZ_NAMES[gen]||gen}); }
const QGROUPS=[["Reading music",["staffnames","bassstaff","accidentals","keysig","values","meters","terms","gtrmarks","scoreTypes"]],["Theory and harmony",["intervals","modes","circle","chordsInKey","chordTones","chordTones7","chordsInMinor","cadences","form","transpose","transposing"]],["Your instrument",["fretnotes","bassfret","gear"]],["Ear",["earprog"]],["Indian music",["sargam","thaats"]]];
function quizCard(){ const best=S.get("quizBest",{}); const avail=Object.keys(QUIZ_NAMES).filter(k=>G[k] && (Inst.isBass()? !["fretnotes","staffnames"].includes(k) : !["bassstaff","bassfret"].includes(k)));
  const chip=k=>h("button",{type:"button", class:"cx", onclick:()=>quizSheet(k), html:`${escH(QUIZ_NAMES[k])}${best[k]!=null?` <span class="aside" style="color:${best[k]>=80?"var(--m0)":"var(--m3)"}">${best[k]}%</span>`:""}`});
  // recommended: weakest first, then quizzes from the lessons you're on that you haven't tried
  const sug=Lessons.LS.suggested(); const near=Lessons.ALL().filter(l=>Math.abs(l.lv-sug.lv)<=1 && l.chk && l.chk.type==="quiz").map(l=>l.chk.gen);
  const rec=[...new Set(avail.filter(k=>best[k]!=null && best[k]<80).sort((a,b)=>best[a]-best[b]).concat(near.filter(k=>avail.includes(k) && best[k]==null)).concat(avail.filter(k=>best[k]==null)))].slice(0,4);
  const c=h("div",{class:"card quizdrills"}); c.appendChild(h2row("Theory and ear quizzes", `${avail.length}`)); c.appendChild(h("p",{class:"p", text:"Your best score is shown; anything under 80 % also appears in Weak spots."}));
  c.appendChild(h("span",{class:"lbl2", text:"Recommended for you"})); c.appendChild(h("div",{class:"chipset"}, ...rec.map(chip)));
  QGROUPS.forEach(([t,ks])=>{ const list=ks.filter(k=>avail.includes(k)); if(!list.length) return; const d=h("details",{class:"qgroup"}); d.appendChild(h("summary",{html:`<b>${escH(t)}</b><span class="aside">${list.length}</span>`})); d.appendChild(h("div",{class:"chipset"}, ...list.map(chip))); c.appendChild(d); });
  return c; }
App.screen("quizzes", { tab:"learn", parent:"learn", rebuild:true, title:"Theory and ear drills", kicker:"Learn", build(b){ b.appendChild(quizCard()); } });
const dr=App.screens.drills, ds=dr.show;
dr.show=function(b,p,el){ ds.call(this,b,p,el); const old=el.querySelector(".quizdrills"); if(old) old.remove(); el._top.appendChild(quizCard()); };
const ow=Drills.weak; Drills.weak=function(){ const out=ow.call(Drills); const best=S.get("quizBest",{}); Object.keys(best).forEach(k=>{ if(best[k]<80 && QUIZ_NAMES[k]) out.push({t:QUIZ_NAMES[k]+" quiz", pct:best[k], open:()=>quizSheet(k)}); }); return out.sort((a,b)=>a.pct-b.pct).slice(0,6); };

/* ---------------- syllabus map ---------------- */
const SYL=[
 ["Instrument and setup",[["Parts, tuning and posture",["0-2","0-3","c-1","w-1","b0-2","b0-3"]],["Your instrument type",["0-5","2-ac","2-cl","2-el","b0-4"]],["Strings, care and setup",["0-4","a-7","w-5","b0-5"]],["Using the app and reference",["0-1","0-6","b0-1","bx-11"]]]],
 ["Fretting hand",[["Fingers, independence, stretches, shifts",["2-10","bx-12","b2-4","b1-6"]],["Chord shapes and changes",["1-5","5-4","5-5","a-1","w-2"]],["Legato, slides, bends, vibrato",["8-1","h-3","h-4","h-5","b8-3"]],["Advanced: tapping, harmonics, slide, whammy",["h-8","x-1","s-4","8-8","b8-1","b8-2"]]]],
 ["Picking hand",[["Pick technique",["2-1","2-2","2-3","b2-3"]],["Strumming and rhythm guitar",["2-4","2-5","2-6","a-2","s-2","w-3"]],["Fingerstyle",["2-7","2-8","c-2","c-3","a-3","b2-1","b2-2"]],["Dynamics, tone and special techniques",["2-9","c-6","c-7","c-9","2-11","b2-5","b2-6"]]]],
 ["Reading: pitch",[["Notes on the staff and ledger lines",["1-1","1-3","1-4","b1-1","b1-3","b3-1"]],["Accidentals and key signatures",["1-6","3-1","bx-1","bx-13"]],["Reading in positions",["3-9","3-10","c-4","b1-7"]],["Two voices, TAB, charts, lead sheets",["3-6","3-7","3-8","b3-4"]]]],
 ["Reading: rhythm and meter",[["Note and rest values, counting",["1-2","3-13","b1-2","b1-5","bx-14"]],["Dots, ties, syncopation",["3-2","3-3","b3-2","b3-3"]],["Compound and odd meters",["3-11","bx-3"]],["Sight-reading every day",["3-9","b3-5"]]]],
 ["Reading: symbols and road maps",[["Repeats, endings, D.C./D.S.",["3-4","bx-2"]],["Tempo, dynamics, articulation",["3-12","bx-2"]],["Ornaments and octave signs",["3-5","8-7"]]]],
 ["Theory: scales and keys",[["Neck map and intervals",["4-1","4-2","b4-1","b4-2","b5-1","b8-4"]],["Major, minor and modes",["4-3","4-4","4-5","4-7","4-9","b4-3","b4-4","b4-6"]],["Pentatonic, blues, sequences",["4-6","4-10","h-2","h-6","b4-5"]],["Keys, circle of fifths, transposing",["5-1","5-13","a-4","b5-7"]]]],
 ["Theory: chords and harmony",[["Building chords, triads, sevenths",["5-3","5-6","5-8","j-1","j-4","s-3","b1-4","b5-2"]],["Chords of a key, progressions",["5-2","5-11","5-12","b5-6"]],["Cadences, function, minor harmony",["5-14","5-9","bx-4"]],["Voice leading, substitutions, analysis",["5-10","6-3","j-2"]],["Arpeggios and bass-line building",["5-7","j-7","w-4","b5-3","b5-4","b5-5"]]]],
 ["Ear training",[["Intervals, chord qualities, modes by ear",["4-2","4-8","8-4","b5-1"]],["Progressions by ear",["8-10","bx-6"]],["Dictation and transcription",["8-11","8-5","bx-7"]]]],
 ["Musicianship",[["Melody, phrasing and form",["6-1","6-2","bx-5"]],["Improvisation",["8-3","b8-5"]],["Writing your own music",["6-10","bx-10"]],["Accompanying a singer",["6-9","a-6","b5-7"]]]],
 ["Repertoire and performance",[["Learning songs from sheet music",["1-7","6-4","6-5","6-6","6-7","c-8","b6-7"]],["Writing and importing scores",["6-7","6-8"]],["Performing and memorising",["8-12","bx-9"]],["Practice planning",["8-9","b8-6"]]]],
 ["Indian music",[["Sargam, thaats, ragas",["4-11","8-6","bx-8"]],["Taals and Indian rhythm",["2-6","8-7","b6-5"]],["Ornaments: meend, gamak, kan",["8-2"]],["Bollywood styles",["5-12","a-6","b6-6"]]]],
 ["Ensemble and scores",[["Score types, clefs, transposing instruments",["7-1","7-2","b7-3"]],["Drums and tabla notation",["7-3"]],["Playing in a band, rehearsing",["7-4","7-5","7-6","b7-1","b7-2","b7-4"]]]],
 ["Tone and gear",[["Signal chain, pickups, amps",["t-1","t-2","t-3","t-4","s-1"]],["Effects and their order",["t-5","t-6","t-7","t-8","t-9"]],["Stage, recording, your own sound",["t-10","t-11","t-13","t-12","b7-5"]]]],
 ["Styles for your guitar",[["Classical",["c-5","c-6","c-7","c-8"]],["Acoustic and 12-string",["a-5","a-6","w-6"]],["Electric",["s-5","s-6","h-1","h-7"]],["Jazz",["j-3","j-5","j-6"]],["Bass grooves",["b6-1","b6-2","b6-3","b6-4"]]]]
];
window.SYLLABUS=SYL;
App.screen("syllabus", { tab:"learn", parent:"learn", rebuild:true, title:"Your complete syllabus", kicker:"Learn",
  build(b){ const vis=new Set(Lessons.ALL().map(l=>l.id));
    b.appendChild(h("p",{class:"p", text:`Everything a complete ${Inst.isBass()?"bassist":"guitarist"} learns, grouped by area. Each topic links to its lessons; the bar shows how much you've mastered. Lessons for other instruments are left out.`}));
    let tot=0, done=0;
    SYL.forEach(([area,topics])=>{ const rows=topics.map(([tn,ids])=>[tn, ids.filter(id=>vis.has(id)).map(id=>Lessons.byId(id)).filter(Boolean)]).filter(r=>r[1].length); if(!rows.length) return;
      const ls=[...new Set(rows.flatMap(r=>r[1]))]; const m=ls.filter(l=>Lessons.LS.get(l.id).status==="mastered").length; tot+=ls.length; done+=m;
      const c=h("details",{class:"card syl"}); c.appendChild(h("summary",{html:`<span class="t"><b>${escH(area)}</b><span class="aside">${m} of ${ls.length} mastered</span></span>`})); c.firstChild.appendChild(bar(ls.length? m/ls.length*100 : 0));
      rows.forEach(([tn,list])=>{ c.appendChild(h("div",{class:"syl-topic"}, h("span",{class:"lbl2", text:tn}), h("div",{class:"chipset"}, ...list.map(l=>{ const st=Lessons.LS.get(l.id).status; return h("button",{type:"button", class:"cx", onclick:()=>go("lesson",l.id), html:`<span class="dot ${st}" style="display:inline-block;width:9px;height:9px;margin-right:5px"></span>${escH(l.t)}`}); })))); });
      b.appendChild(c); });
    b.insertBefore(card(h2row("Overall", `${done} of ${tot} lessons mastered`), bar(tot? done/tot*100 : 0)), b.children[1]); }
});
const lm=App.screens.learn, lb=lm.build;
lm.build=function(b,p,el){ lb.call(this,b,p,el); };
})();

/* ---------------- Today's plan stays until every item is done ----------------
   The plan is saved as a "set". It carries over to the next day until all items are ticked;
   only then is a fresh set made (the next day automatically, or straight away with "Start the next set"). */
(function(){
  const {h, S, go, btn, Log} = App;
  const gen=Today.plan.bind(Today), tog=Today.toggle.bind(Today);
  const snap=it=>({key:it.key, t:it.t, why:it.why, min:it.min, go:it.go||null, weak:it.key==="weak"? it.t.replace(/^Weak spot: /,"") : null});
  const opener=it=>()=>{ if(it.weak){ const w=Drills.weak().find(x=>x.t===it.weak); return w? w.open() : go("drills"); } if(it.go) return go(it.go[0], it.go[1]); go("learn"); };
  function fresh(){ const items=gen(); const set={id:Date.now(), day:Log.day(), items:items.map(snap), done:[]}; S.set("planHold",set); return set; }
  function current(){ let set=S.get("planHold",null);
    const all=set && set.items.length && set.items.every(i=>set.done.includes(i.key));
    if(!set || !set.items || (all && set.doneDay && set.doneDay!==Log.day())) set=fresh();
    // lessons or exercises added later (from a lesson, the teacher or the weekly review) join the current set
    gen().filter(it=>/^(add|ex):/.test(it.key) && !set.items.some(x=>x.key===it.key)).forEach(it=>{ set.items.push(snap(it)); if(set.doneDay){ delete set.doneDay; } });
    S.set("planHold",set); return set; }
  Today.plan=function(){ const set=current(); const live=gen(); return set.items.map(it=>{ const l=live.find(x=>x.key===it.key && x.t===it.t); return Object.assign({}, it, {open: l? l.open : opener(it)}); }); };
  Today.done=function(){ return current().done.slice(); };
  Today.toggle=function(key, only){ tog(key, only); const set=current(); const i=set.done.indexOf(key); if(i>=0 && !only) set.done.splice(i,1); else if(i<0) set.done.push(key);
    const all=set.items.every(x=>set.done.includes(x.key)); if(all){ set.doneDay=set.doneDay||Log.day(); } else delete set.doneDay; S.set("planHold",set); };
  Today.nextSet=function(){ S.set("planSet", S.get("planSet",0)+1); fresh(); };
  Today.setInfo=function(){ const set=current(); return {since:set.day, all:set.items.every(x=>set.done.includes(x.key)), left:set.items.filter(x=>!set.done.includes(x.key)).length}; };
  const ts=App.screens.today, tb=ts.build;
  ts.build=function(b,p,el){ tb.call(this,b,p,el); const pc=[...b.querySelectorAll(".card")].find(c=>{ const t=c.querySelector(".h2row h2"); return t && t.textContent==="Today's plan"; }); if(!pc) return;
    const inf=Today.setInfo();
    if(inf.since!==Log.day() && !inf.all){ const d=new Date(inf.since+"T12:00"); pc.insertBefore(h("p",{class:"tiny muted", style:"margin:-4px 0 6px", text:`Carried over from ${d.toLocaleDateString(undefined,{weekday:"long", day:"numeric", month:"short"})}: ${inf.left} left. A new set starts once these are done.`}), pc.children[1]); }
    if(inf.all){ pc.appendChild(h("div",{class:"listen", style:"margin-top:8px", html:`<span class="mi">${App.icon("check",18,2.4)}</span><span><b>All done.</b> A fresh set comes tomorrow, or start it now.</span>`})); pc.appendChild(btn("Start the next set",{pri:true, full:true, icon:"playf", on:()=>{ Today.nextSet(); go("today",null,{replace:true}); }})); } };
})();
