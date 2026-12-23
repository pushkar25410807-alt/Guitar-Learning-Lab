/* Guitar profiles: one shared core course, plus a track for each guitar type, and practice tools that follow
   the instrument you choose (lesson track, technique demos, routines, strum patterns, scale system, chord
   voicings, Today warm-ups, recitals). Bass has its own course in js/app/bass.js. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips} = App;

/* ---------------- track lessons ---------------- */
const SELF=(...items)=>({type:"self", items});
const T=(lv,inst,id,t,g,sec,extra={})=>Object.assign({lv,inst,id,t,g:[g],sec},extra);
const AC=["acoustic","twelve"], SC=["electric_sc"], HB=["electric_hb"], EL2=["electric_sc","electric_hb"], ELA=["electric_sc","electric_hb","hollow"];
const TRACK=[
 // classical
 T(0,["classical"],"c-1","Classical posture: support, footstool and hands","g-cl","g-cl-posture",{demo:"posture", go:["technique","posture","Posture demo"], chk:SELF("Guitar rests on the left leg, raised","Right forearm on the lower bout","Left thumb behind the neck")}),
 T(2,["classical"],"c-2","Free stroke and rest stroke","g-cl","g-cl-strokes",{demo:"reststroke", go:["technique","reststroke","Rest-stroke demo"], chk:{type:"timing", tempo:70, notes:16, sub:2}}),
 T(2,["classical"],"c-3","Arpeggio patterns with p-i-m-a","g-cl","g-cl-arp",{demo:"pima", go:["routine","rh-pima","p-i-m-a routine"], chk:SELF("p-i-m-a, p-a-m-i and p-i-m-a-m-i on C and Am","Fingers prepared on their strings")}),
 T(3,["classical"],"c-4","Reading classical fingering, string circles and positions","g-cl","g-cl-read",{chk:SELF("I know what 1–4, p-i-m-a and circled numbers mean","I can read a position marking like V or VII")}),
 T(4,["classical"],"c-5","Two-octave scales with classical fingering","g-cl","g-cl-scales",{go:["scales","practise:7:major:1:two","G major, two octaves"], chk:SELF("Two octaves, rest strokes, i-m alternating, even")}),
 T(6,["classical"],"c-6","Tremolo","g-cl","g-cl-tremolo",{demo:"tremolo", go:["technique","tremolo","Tremolo demo"], chk:SELF("p-a-m-i evenly at a slow tempo")}),
 T(6,["classical"],"c-7","Rasgueado","g-cl","g-cl-rasg",{demo:"rasg", go:["strum","rasg","Rasgueado pattern"], chk:SELF("Four clear flicks then the up-stroke")}),
 T(6,["classical"],"c-8","Your first classical piece: Minuet in G","g-cl","g-cl-rep",{go:["playalong","lib-minuet","Play the Minuet"], chk:SELF("I played the Minuet through at 80 % tempo","Melody with rest strokes")}),
 // acoustic and 12-string
 T(1,AC,"a-1","Open chords that ring: Cadd9, Em7, Dsus2","g-ac","g-ac-chords",{go:["chords","explore","Voicings for your guitar"], chk:SELF("G (3-4) → Cadd9 → Em7 → Dsus2 with fingers 3 and 4 anchored")}),
 T(2,AC,"a-2","Percussive strumming: chucks and boom-chicka","g-ac","g-ac-perc",{demo:"percslap", go:["strum","boom","Boom-chicka"], chk:{type:"timing", tempo:80, notes:16, sub:2}}),
 T(2,["acoustic"],"a-3","Fingerpicking on steel strings","g-ac","g-ac-finger",{demo:"travis", go:["routine","rh-travis","Travis routine"], chk:SELF("Thumb steady on every beat while the fingers add notes")}),
 T(5,AC,"a-4","Using a capo like a pro","g-ac","g-ac-capo",{go:["transpose",null,"Capo helper"], chk:SELF("I can choose shapes and capo for any Safed/Kali scale")}),
 T(5,["acoustic"],"a-5","Bass runs between chords","g-ac","g-ac-runs",{go:["backing",null,"Play over a progression"], chk:SELF("G–A–B into C and C–B–A into Am in time")}),
 T(6,AC,"a-6","Unplugged Bollywood accompaniment","g-ac","g-ac-unplugged",{go:["strum","keh","Keherwa strum"], chk:SELF("Capo set to the singer's scale","Lighter verse, fuller chorus")}),
 T(0,["twelve"],"w-1","How the 12-string is strung and tuned","g-tw","g-tw-strings",{go:["tuner",null,"Tune the pairs"], chk:SELF("I know which pairs are octaves and which are unisons")}),
 T(0,["twelve"],"w-5","Care: neck tension and tuning down","g-tw","g-tw-care",{chk:SELF("I know why many players tune a 12-string down")}),
 T(1,["twelve"],"w-2","Fretting paired strings cleanly","g-tw","g-tw-fret",{go:["chords","explore","Open voicings"], chk:SELF("Both strings of each pair ring clearly")}),
 T(2,["twelve"],"w-3","Strumming and picking pairs","g-tw","g-tw-strum",{go:["strum","slow","Ringing pattern"], chk:SELF("Light strum, both strings of every pair heard")}),
 T(5,["twelve"],"w-4","Ringing arpeggios","g-tw","g-tw-arp",{demo:"arpring", go:["technique","arpring","Ringing arpeggio"], chk:SELF("Notes ring into each other like a harp")}),
 T(6,["twelve"],"w-6","Where the 12-string shines","g-tw","g-tw-style",{go:["rig",null,"Hear it in My rig"]}),
 // electric: single-coil
 T(1,SC,"s-1","Pickup selector, volume and tone","g-sc","g-sc-pickups",{go:["rig",null,"Try the pickups"], chk:SELF("I heard neck, middle and bridge","I used the volume knob to clean up a driven sound")}),
 T(2,SC,"s-2","Funk rhythm: muted sixteenths","g-sc","g-sc-funk",{demo:"funkmute", go:["strum","funk16","Funk strum"], chk:{type:"timing", tempo:84, notes:16, sub:4}}),
 T(5,SC,"s-3","Triads and double-stops on the top strings","g-sc","g-sc-triads",{demo:"dstop", go:["chords","explore","Triad voicings"], chk:SELF("Three inversions of a major triad on strings 3-2-1")}),
 T(6,SC,"s-5","Country and hybrid picking","g-sc","g-sc-country",{demo:"travis", chk:SELF("Pick plus m and a fingers, in time")}),
 T(7,SC,"s-6","Vintage film and surf tones","g-sc","g-sc-vintage",{go:["rig","preset:hawaiian","Hawaiian preset"]}),
 T(8,SC,"s-4","Vibrato arm and clean expression","g-sc","g-sc-trem",{demo:"vibrato", chk:SELF("Gentle dips with the arm, guitar stays in tune")}),
 // electric: humbucker and shared electric
 T(2,EL2,"h-1","Power chords and palm-muted riffs","g-hb","g-hb-power",{demo:"pmriff", go:["strum","chug","Palm-muted chug"], chk:{type:"timing", tempo:96, notes:16, sub:2}}),
 T(4,ELA,"h-2","Pentatonic boxes for soloing","g-hb","g-hb-penta",{go:["scales","practise:9:minpent:0","A minor pentatonic"], chk:SELF("Box 1 and box 2 of the minor pentatonic, up and down")}),
 T(4,HB,"h-6","Three notes per string","g-hb","g-hb-3nps",{go:["scales","practise:9:minor:0","Scales: choose 3 notes per string"], chk:SELF("A minor, 3 notes per string, even picking")}),
 T(7,HB,"h-7","Gain, noise and muting","g-hb","g-hb-gain",{go:["rig","preset:rock","Rock rig"], chk:SELF("Unused strings stay silent at high gain")}),
 T(8,EL2,"h-3","Bends that hit the pitch","g-hb","g-hb-bends",{demo:"bend", go:["technique","bend","Bend demo with meter"], chk:SELF("Whole-step bends land on the target pitch")}),
 T(8,HB,"h-4","Vibrato that sings","g-hb","g-hb-bends",{demo:"vibrato", chk:SELF("Even vibrato on a held note")}),
 T(8,EL2,"h-5","Legato runs: hammer-ons, pull-offs, slides","g-hb","g-hb-legato",{demo:"hammer", chk:SELF("Three-note legato groups at an even volume")}),
 // hollow-body jazz
 T(5,["hollow"],"j-1","Seventh chords and shell voicings","g-jz","g-jz-shells",{demo:"shell", go:["chords","explore","Shell voicings"], chk:{type:"quiz", gen:"chordTones7", n:5}}),
 T(5,["hollow"],"j-2","The ii–V–I","g-jz","g-jz-251",{demo:"shell", go:["technique","shell","ii–V–I shells"], chk:SELF("Dm7 → G7 → Cmaj7 shells in time")}),
 T(5,["hollow"],"j-4","Drop-2 voicings","g-jz","g-jz-drop2",{go:["chords","explore","Drop-2 voicings"], chk:SELF("maj7, 7 and m7 drop-2 voicings on strings 5-4-3-2")}),
 T(6,["hollow"],"j-3","Comping and swing feel","g-jz","g-jz-comp",{go:["strum","charleston","Charleston comping"], chk:SELF("Short stabs on 1 and the & of 2")}),
 T(6,["hollow"],"j-5","Chord-melody basics","g-jz","g-jz-melody",{go:["playalong","lib-twinkle","A melody to arrange"], chk:SELF("Melody on top, a chord under the main beats")}),
 T(7,["hollow"],"j-6","Archtop tone and controlling feedback","g-jz","g-jz-tone",{go:["rig","preset:ballad","Clean jazz tone"]})
];
// weave the tracks into the guitar course levels (bass keeps its own course)
const GC=window.COURSE;
TRACK.forEach(l=>{ const lv=GC.find(x=>x.lv===l.lv); if(lv && !lv.L.some(x=>x.id===l.id)) lv.L.push(l); });
// the earlier type lessons now belong to specific instruments
GC.forEach(lv=>lv.L.forEach(l=>{ if(l.id==="2-ac") l.inst=AC; if(l.id==="2-cl") l.inst=["classical"]; if(l.id==="2-el") l.inst=ELA; }));

/* ---------------- profiles ---------------- */
const PROFILES={
 acoustic:{track:["2-ac","a-1","a-2","a-3","a-4","a-5","a-6"], demos:["percslap","strum","travis","chordchange","palm","hammer","slide","harmonics"], routines:["rh-strum","rh-dyn","rh-travis","rh-keherwa","rh-accent"], strums:["boom","keh","kehx","dad","slow"], scaleSys:"open",
   today:[["strum","boom","Boom-chicka strum"],["technique","percslap","Percussive strumming"],["routine","rh-travis","Travis picking"],["routine","rh-dyn","Soft to loud"]], recitalHow:"Melody with a pick; add a chord strum on the first beat of each bar if you can.", voicings:"open-ac"},
 twelve:{track:["2-ac","w-1","w-5","w-2","a-1","w-3","a-2","w-4","a-4","a-6","w-6"], demos:["arpring","strum","chordchange","percslap"], routines:["rh-strum","rh-dyn","rh-keherwa"], strums:["slow","dad","keh","boom"], scaleSys:"open",
   today:[["technique","arpring","Ringing arpeggio"],["strum","slow","Ringing ballad pattern"],["routine","rh-strum","Light strumming"]], recitalHow:"Pick the melody lightly so both strings of each pair ring.", voicings:"open-ac"},
 classical:{track:["2-cl","c-1","c-2","c-3","c-4","c-5","c-6","c-7","c-8"], demos:["reststroke","pima","tremolo","rasg","travis","barre","slide","harmonics"], routines:["rh-pima","rh-dyn","rh-travis"], strums:["rasg","ghz","slow","dad2"], scaleSys:"pos",
   today:[["technique","reststroke","Rest strokes"],["routine","rh-pima","p-i-m-a arpeggios"],["technique","tremolo","Tremolo"],["scales","practise:7:major:1:two","Two-octave scale"]], recitalHow:"Fingerstyle: rest strokes for the melody, alternating i and m.", voicings:"open-cl",
   recitals:{1:["lib-twinkle",80],2:["lib-mary",90],3:["lib-ode",90],4:["lib-minuet",85],5:["lib-amazing",100],6:["lib-greensleeves",100],8:["lib-silent",100]}},
 electric_sc:{track:["2-el","s-1","s-2","h-1","h-2","s-3","s-5","s-6","h-3","h-5","s-4"], demos:["funkmute","dstop","altpick","palm","bend","vibrato","slide","hammer"], routines:["rh-alt","rh-accent","rh-cross"], strums:["funk16","off","kehx","chug"], scaleSys:"pos",
   today:[["technique","funkmute","Funk muted 16ths"],["technique","dstop","Double-stops"],["strum","funk16","Funk strum"],["routine","rh-alt","Alternate picking"]], recitalHow:"Clean tone on the neck pickup; let the melody sing.", voicings:"sc"},
 electric_hb:{track:["2-el","h-1","h-2","h-6","h-7","h-3","h-4","h-5"], demos:["pmriff","bend","vibrato","hammer","pull","slide","altpick","palm","tapping"], routines:["rh-alt","rh-accent","rh-cross"], strums:["chug","kehx","bhg","funk16"], scaleSys:"3nps",
   today:[["technique","pmriff","Palm-muted riff"],["technique","bend","Bends to pitch"],["scales","practise:9:minpent:0","Minor pentatonic box"],["routine","rh-alt","Alternate picking"]], recitalHow:"Neck pickup with light overdrive; add vibrato on long notes.", voicings:"hb"},
 hollow:{track:["2-el","j-1","j-2","j-4","h-2","j-3","j-5","j-6"], demos:["shell","chordchange","altpick","slide","vibrato","harmonics"], routines:["rh-alt","rh-dyn"], strums:["charleston","slow","dad2"], scaleSys:"pos",
   today:[["technique","shell","Shell voicings: ii–V–I"],["strum","charleston","Charleston comping"],["chords","explore","Drop-2 voicings"],["routine","rh-alt","Alternate picking"]], recitalHow:"Clean jazz tone on the neck pickup; swing the eighths if it suits.", voicings:"jazz"},
 bass4:{track:[], demos:[], routines:[], strums:[], scaleSys:"pos", today:null}, bass5:{track:[], demos:[], routines:[], strums:[], scaleSys:"pos", today:null}
};
window.PROFILES=PROFILES; window.PROFILE=()=>PROFILES[Guitar.id]||PROFILES.acoustic;
document.addEventListener("guitarchange",()=>{ S.set("scSys",null); });

/* ---------------- new technique demos ---------------- */
const D=Tech.D, ST=Tech.ST;
const shape=(fr)=>fr.map((f,i)=>f==null?null:ST[6-i]+f).filter(x=>x!=null);
const strumMs=(ms,dir,vol=0.3)=>(dir==="up"?ms.slice().reverse():ms).forEach((m,j)=>play(m,j*0.012,vol));
const AM=[null,0,2,2,1,0], AMF=[{s:4,f:2,n:2},{s:3,f:2,n:3},{s:2,f:1,n:1}], GC6=[3,2,0,0,3,3], GF=[{s:6,f:3,n:2},{s:5,f:2,n:1},{s:2,f:3,n:3},{s:1,f:3,n:4}];
Object.assign(D,{
 rasg:{t:"Rasgueado", tempo:60, from:1, frets:5, view:"strum",
   explain:"Curl the fingers into the palm, then flick e (little finger), a, m and i out across the strings one after another, and finish with an up-stroke of i. Keep each flick sharp and even.",
   right:"Four distinct flicks, wrist relaxed", wrong:"All fingers together in one blurred strum",
   frames:[["e",0],["a",.25],["m",.5],["i",.75]].map(([f,t])=>({t, dur:.25, strum:{dir:"down",hit:true}, fingers:AMF, label:f+" flick", play:()=>strumMs(shape(AM),"down",0.26)})).concat([{t:1,dur:1,strum:{dir:"up",hit:true},fingers:AMF,label:"i up",play:()=>strumMs(shape(AM).slice(-4),"up",0.3)},{t:2,dur:1,strum:{dir:"down",hit:true},fingers:AMF,label:"down (i)",play:()=>strumMs(shape(AM),"down",0.32)},{t:3,dur:1,strum:{dir:"down",hit:true},fingers:AMF,label:"down (i)",play:()=>strumMs(shape(AM),"down",0.32)}])},
 tremolo:{t:"Tremolo (p-a-m-i)", tempo:60, from:1, frets:5, view:"pima",
   explain:"The thumb plays a bass note, then a, m and i repeat one treble note: p-a-m-i. Played evenly, the treble sounds like a single sustained note.",
   right:"Even repeated notes, small finger movements", wrong:"Uneven 'gallop' or the hand bouncing",
   frames:[[5,"p",45],[1,"a",64],[1,"m",64],[1,"i",64],[4,"p",52],[1,"a",64],[1,"m",64],[1,"i",64]].map(([s,f,m],k)=>({t:k*0.5, dur:.5, pluck:{s,f}, fingers:AMF, label:f==="p"?"p: bass":f+" on string 1", play:()=>play(m,0,f==="p"?0.5:0.4)}))},
 reststroke:{t:"Rest stroke (apoyando)", tempo:70, from:1, frets:5, view:"pima",
   explain:"Pluck through the string and let the finger come to rest on the next string. Alternate i and m strictly for melodies and scales.",
   right:"Finger lands on the next string; i and m alternate", wrong:"Plucking upward; the same finger twice",
   frames:[[1,"i",64],[1,"m",65],[1,"i",67],[1,"m",65],[2,"i",59],[2,"m",60],[2,"i",62],[2,"m",60]].map(([s,f,m],k)=>({t:k*0.5, dur:.5, pluck:{s,f}, label:f+" rest stroke", play:()=>play(m,0,0.55)}))},
 percslap:{t:"Percussive strumming", tempo:84, from:1, frets:5, view:"strum",
   explain:"Down-strum on the beat, then let the palm land on the strings for a 'chuck' on 2 and 4. The arm never stops moving.",
   right:"Crisp chuck on 2 and 4, arm keeps swinging", wrong:"Stopping the hand to make the chuck",
   frames:[["down",1,0],["up",0,0],["down",1,1],["up",1,0],["down",1,0],["up",1,0],["down",1,1],["up",1,0]].map(([d,hit,ch],k)=>({t:k*0.5, dur:.5, strum:{dir:d,hit:!!hit}, fingers:GF, label:ch?"chuck":hit?(d==="down"?"↓":"↑"):"ghost", play:()=>{ if(ch){ Sound.Kit.hit("snare", ctx().currentTime, 0.35); shape(GC6).forEach(m=>Tech.mute(m, ctx().currentTime, 0.18)); } else if(hit) strumMs(d==="down"?shape(GC6):shape(GC6).slice(-4), d, 0.28); }}))},
 funkmute:{t:"Funk muted sixteenths", tempo:84, from:5, frets:5, view:"strum",
   explain:"The hand keeps moving in sixteenths. Relax the fretting pressure for scratches (x) and press only on the accented hits of the 9th chord.",
   right:"Constant 16ths; only accents ring", wrong:"Stopping the hand; every stroke ringing",
   frames:[..."HxUxHxUHxUxHxUxU"].map((c,k)=>({t:k*0.25, dur:.25, strum:{dir:k%2?"up":"down", hit:c!=="."}, fingers:[{s:5,f:7,n:2},{s:4,f:6,n:1},{s:3,f:7,n:3},{s:2,f:7,n:3},{s:1,f:7,n:3}], label:c==="H"?"hit":c==="x"?"x scratch":"↑", play:()=>{ const ms=shape([null,7,6,7,7,7]); if(c==="H") strumMs(ms,"down",0.3); else ms.forEach(m=>Tech.mute(m,ctx().currentTime,0.12)); }}))},
 dstop:{t:"Double-stops in thirds", tempo:66, from:3, frets:7,
   explain:"Two notes together on strings 3 and 2, sliding up the scale in thirds. Use two fingers and slide the shape as one.",
   right:"Both notes ring evenly", wrong:"One note louder or muted",
   frames:[[4,3],[5,5],[7,7],[9,8]].flatMap(([a,b],k)=>[{t:k*1.5, dur:1, fingers:[{s:3,f:a,n:2},{s:2,f:b,n:1}], label:"thirds", play:()=>{ play(ST[3]+a,0,0.45); play(ST[2]+b,0,0.45); }}, {t:k*1.5+1, dur:.5, fingers:[{s:3,f:a,n:2},{s:2,f:b,n:1}], move:true, label:"slide…"}])},
 pmriff:{t:"Palm-muted power-chord riff", tempo:100, from:1, frets:8, view:"pick",
   explain:"Power chords (root and fifth) chugged in eighths with the palm on the bridge. Lift the palm on the accent to let it ring.",
   right:"Tight, even chugs; accents ring out", wrong:"Palm too far forward (pitch disappears)",
   frames:[[0,null],[0,null],[0,null],[0,"acc"],[3,null],[3,"acc"],[5,null],[5,"acc"]].map(([f,a],k)=>({t:k*0.5, dur:.5, pick:{s:6,dir:"down"}, palm:!a, fingers: f===0? [{s:5,f:2,n:1},{s:4,f:2,n:2}] : [{s:6,f,n:1},{s:5,f:f+2,n:3},{s:4,f:f+2,n:4}], label:a?"accent: ring":"palm mute", play:()=>{ const ms=[ST[6]+f, ST[5]+f+2, ST[4]+f+2]; if(a) ms.forEach((m,j)=>play(m,j*0.01,0.4)); else ms.forEach(m=>Tech.mute(m,ctx().currentTime,0.4)); }}))},
 shell:{t:"Shell voicings: ii–V–I", tempo:60, from:1, frets:6,
   explain:"Root, third and seventh only. Dm7 (root on string 5) → G7 (root on string 6) → Cmaj7 (root on string 5): the upper notes move by a step or stay put.",
   right:"Three clean notes, other strings muted", wrong:"Strumming all six strings",
   frames:[{t:0,dur:2,fingers:[{s:5,f:5,n:2},{s:4,f:3,n:1},{s:3,f:5,n:3}],label:"Dm7",play:()=>[50,53,60].forEach((m,j)=>play(m,j*0.02,0.4))},{t:2,dur:.6,fingers:[{s:6,f:3,n:2},{s:4,f:3,n:3},{s:3,f:4,n:4}],move:true,label:"→"},{t:2.6,dur:1.4,fingers:[{s:6,f:3,n:2},{s:4,f:3,n:3},{s:3,f:4,n:4}],label:"G7",play:()=>[43,53,59].forEach((m,j)=>play(m,j*0.02,0.4))},{t:4,dur:.6,fingers:[{s:5,f:3,n:2},{s:4,f:2,n:1},{s:3,f:4,n:4}],move:true,label:"→"},{t:4.6,dur:1.4,fingers:[{s:5,f:3,n:2},{s:4,f:2,n:1},{s:3,f:4,n:4}],label:"Cmaj7",play:()=>[48,52,59].forEach((m,j)=>play(m,j*0.02,0.4))}]},
 arpring:{t:"Ringing arpeggio", tempo:72, from:1, frets:5, view:"pima",
   explain:"Pick the chord one string at a time and let every note keep ringing: harp-like on a 12-string or with open voicings.",
   right:"Fingers stay down; notes overlap", wrong:"Lifting fingers so notes stop",
   frames:[[5,"p",48],[3,"i",55],[2,"m",62],[1,"a",64],[2,"m",62],[3,"i",55],[4,"p",52],[2,"m",62]].map(([s,f,m],k)=>({t:k*0.5, dur:.5, pluck:{s,f}, fingers:[{s:5,f:3,n:2},{s:4,f:2,n:1},{s:2,f:3,n:3},{s:1,f:3,n:4}], label:"Cadd9 · "+f, play:()=>play(m,0,0.45)}))}
});
["rasg","tremolo","reststroke","percslap","funkmute","dstop","pmriff","shell","arpring"].forEach(k=>{ if(!Tech.LIST.includes(k)) Tech.LIST.push(k); });

/* ---------------- strum patterns for each type ---------------- */
[{id:"rasg", name:"Rasgueado", feel:"A fan of finger flicks (e-a-m-i) then an up-stroke, plus two downs: flamenco fire.", taal:null, slots:"DDDDU...D...D...", beats:4, tempo:66, acc:[0,8,12], types:["classical"]},
 {id:"boom", name:"Boom-chicka (bass and strum)", feel:"Bass note on the beat, brush on the &: folk and country accompaniment.", taal:null, slots:"BUBUBUBU", beats:4, tempo:92, acc:[0,4], types:AC},
 {id:"funk16", name:"Funk muted sixteenths", feel:"Constant 16ths: chord hits on the accents, muted scratches between.", taal:null, slots:"DXUXDXUDXUXDXUXU", beats:4, tempo:88, acc:[0,7,11], types:ELA},
 {id:"chug", name:"Palm-muted chug", feel:"Power chords in eighths; accents on 1, the & of 2 and 4.", taal:null, slots:"DDDDDDDD", beats:4, tempo:110, acc:[0,3,6], power:true, types:EL2},
 {id:"charleston", name:"Jazz comping (Charleston)", feel:"Short seventh-chord stabs on beat 1 and the & of 2.", taal:null, slots:"D..D....", beats:4, tempo:120, acc:[0,3], sevenths:true, types:ELA}
].forEach(p=>{ if(!STRUM_PATTERNS.some(x=>x.id===p.id)) STRUM_PATTERNS.push(p); });

/* ---------------- a public-domain piece for the classical track ---------------- */
if(!SC_LIB.some(x=>x.id==="minuet")) SC_LIB.push({id:"minuet", title:"Minuet in G", by:"Christian Petzold (1725), public domain", key:7, time:"3/4", tempo:96, pickup:0, level:3,
  bars:"[G]q:D5 e:G4 e:A4 e:B4 e:C5 | q:D5 q:G4 q:G4 | [C]q:E5 e:C5 e:D5 e:E5 e:F#5 | [G]q:G5 q:G4 q:G4 | [C]q:C5 e:D5 e:C5 e:B4 e:A4 | [G]q:B4 e:C5 e:B4 e:A4 e:G4 | [D]q:F#4 e:G4 e:A4 e:B4 e:G4 | h.:A4 | [G]q:D5 e:G4 e:A4 e:B4 e:C5 | q:D5 q:G4 q:G4 | [C]q:E5 e:C5 e:D5 e:E5 e:F#5 | [G]q:G5 q:G4 q:G4 | [C]q:C5 e:D5 e:C5 e:B4 e:A4 | [G]q:B4 e:C5 e:B4 e:A4 e:G4 | [D]q:A4 e:B4 e:A4 e:G4 e:F#4 | [G]h.:G4"});

/* ---------------- chord voicings for each type ---------------- */
const OPENC={C:[null,3,2,0,1,0], G:[3,2,0,0,0,3], "G (3-4)":[3,2,0,0,3,3], D:[null,null,0,2,3,2], A:[null,0,2,2,2,0], E:[0,2,2,1,0,0], Am:[null,0,2,2,1,0], Em:[0,2,2,0,0,0], Dm:[null,null,0,2,3,1], Cadd9:[null,3,2,0,3,0], Dsus2:[null,null,0,2,3,0], Asus2:[null,0,2,2,0,0], Em7:[0,2,2,0,3,0], Fmaj7:[null,null,3,2,1,0], E7:[0,2,0,1,0,0], A7:[null,0,2,0,2,0], B7:[null,2,1,2,0,2], G7:[3,2,0,0,0,1]};
const SETS={"open-ac":["G (3-4)","Cadd9","Em7","Dsus2","D","Asus2","A","C","Am","E","Em","Fmaj7"], "open-cl":["C","Am","Dm","E","E7","A7","G7","D","Em","G","Fmaj7","B7"]};
function fg(fr){ const idx=fr.map((f,i)=>[f,i]).filter(([f])=>f!=null&&f>0); const minF=Math.min(...idx.map(x=>x[0])); const barre= idx.filter(([f])=>f===minF).length>=3 && minF>0; const out=fr.map(()=>null); let n= barre? 2 : 1;
  idx.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([f,i])=>{ if(barre && f===minF) out[i]=1; else out[i]=Math.min(4,n++); }); return out; }
const V=(name,fr)=>({n:name, frets:fr, fg:fg(fr)});
function movable(root, kind, q){ // classic movable shapes; returns [{name, frets}]
  const r6=mod(root-4,12)||12, r5=mod(root-9,12)||12; const R=NOTE12[root]; const out=[];
  if(kind==="power"){ out.push(V(R+"5 (6th string)",[r6,r6+2,r6+2,null,null,null])); out.push(V(R+"5 (5th string)",[null,r5,r5+2,r5+2,null,null])); const f=r6<=7? r6 : r6-12; if(f>=1) out.push(V(R+"5 (with octave, low)",[f,f+2,f+2,null,null,null])); }
  if(kind==="barre"){ const m=q==="min"; out.push(V(R+(m?"m":"")+" (E shape)", m?[r6,r6+2,r6+2,r6,r6,r6]:[r6,r6+2,r6+2,r6+1,r6,r6])); out.push(V(R+(m?"m":"")+" (A shape)", m?[null,r5,r5+2,r5+2,r5+1,r5]:[null,r5,r5+2,r5+2,r5+2,r5])); out.push(V(R+"7 (E shape)",[r6,r6+2,r6,r6+1,r6,r6])); }
  if(kind==="shell"){ out.push(V(R+"maj7 shell (6th)",[r6,null,r6+1,r6+1,null,null])); out.push(V(R+"7 shell (6th)",[r6,null,r6,r6+1,null,null])); out.push(V(R+"m7 shell (6th)",[r6,null,r6,r6,null,null])); out.push(V(R+"maj7 shell (5th)",[null,r5,r5-1<0?null:r5-1,r5+1,null,null])); out.push(V(R+"7 shell (5th)",[null,r5,r5-1,r5,null,null])); out.push(V(R+"m7 shell (5th)",[null,r5,r5-2,r5,null,null])); }
  if(kind==="ninth"){ out.push(V(R+"9 (funk)",[null,r5,r5-1,r5,r5,r5])); }
  return out.filter(v=>v.frets.every(f=>f==null||f>=0)); }
const NOTE12=["C","D♭","D","E♭","E","F","F♯","G","A♭","A","B♭","B"];
function search(root, ints, strs, maxSpan=3, minF=1, maxF=15){ const pcs=ints.map(i=>mod(root+i,12)); const res=[]; const cur={};
  const rec=(k)=>{ if(k===strs.length){ const fs=strs.map(s=>cur[s]); const span=Math.max(...fs)-Math.min(...fs); if(span>maxSpan) return; const got=new Set(strs.map(s=>mod(OPEN[s]+cur[s],12))); if(pcs.every(p=>got.has(p))) res.push(Object.assign({},cur)); return; }
    const s=strs[k]; for(let f=minF; f<=maxF; f++){ if(!pcs.includes(mod(OPEN[s]+f,12))) continue; cur[s]=f; rec(k+1); } };
  rec(0); return res.sort((a,b)=>Math.min(...Object.values(a))-Math.min(...Object.values(b))); }
function toFr(o){ const fr=[null,null,null,null,null,null]; Object.entries(o).forEach(([s,f])=>fr[6-s]=f); return fr; }
function voicingSet(kind, root, q){
  if(kind==="open-ac"||kind==="open-cl") return SETS[kind].map(n=>V(n,OPENC[n]));
  const qq= q==="min"? "min" : "maj"; const nm=NOTE12[root]+(qq==="min"?"m":"");
  if(kind==="sc"){ const tri=search(root, qq==="min"?[0,3,7]:[0,4,7], [3,2,1], 4).slice(0,3).map((o,i)=>V(`${nm} triad, ${["first","second","third"][i]} shape`, toFr(o))); return tri.concat(movable(root,"ninth")).concat(movable(root,"barre",qq).slice(0,2)); }
  if(kind==="hb") return movable(root,"power").concat(movable(root,"barre",qq));
  if(kind==="jazz"){ const d2=[["maj7",[0,4,7,11]],["7",[0,4,7,10]],["m7",[0,3,7,10]],["m7♭5",[0,3,6,10]]].map(([n,ints])=>{ const o=search(root,ints,[5,4,3,2],4,1,12).find(x=>mod(OPEN[5]+x[5],12)===root); return o? V(`${NOTE12[root]}${n} drop-2`, toFr(o)) : null; }).filter(Boolean); return movable(root,"shell").concat(d2); }
  return []; }
window.voicingSet=voicingSet;
const cw=App.screens.chords, cshow=cw.show;
cw.show=function(b,p,el){ cshow.call(this,b,p,el); if(Inst.isBass()) return;
  const old=el.querySelector(".voicecard"); if(old) old.remove(); const mode=S.get("chMode2","explore"); if(mode!=="explore") return;
  const pr=PROFILE(); const root=(typeof ch!=="undefined"? ch.root : 0), q=(typeof ch!=="undefined"? ch.type : "maj"); const list=voicingSet(pr.voicings, root, q); if(!list.length) return;
  const movableKind=!(pr.voicings||"").startsWith("open");
  const c=h("div",{class:"card voicecard"}); c.appendChild(h2row(`Voicings for your ${Guitar.def.name.toLowerCase()}`, movableKind? `in ${NOTE12[root]} · change the root below` : "tap to hear"));
  const grid=h("div",{class:"voicegrid"}); list.forEach(v=>{ const t=h("button",{type:"button", class:"voicetile", "aria-label":v.n}); try{ t.appendChild(chordBox(v,{title:v.n, aria:v.n})); }catch(e){ t.appendChild(h("b",{text:v.n})); } t.onclick=()=>{ ctx(); const ms=v.frets.map((f,i)=>f==null?null:OPEN[6-i]+f).filter(x=>x!=null); if(pr.voicings==="open-cl") ms.forEach((m,i)=>play(m,i*0.18,0.45)); else ms.forEach((m,i)=>play(m,i*0.02,0.4)); }; grid.appendChild(t); });
  c.appendChild(grid);
  if(pr.voicings==="open-ac") c.appendChild(h("div",{class:"row2"}, h("span",{class:"tiny muted", text:"With a capo these shapes play in any key."}), btn("Capo helper",{sm:true, icon:"transpose", on:()=>go("transpose")})));
  const le=document.getElementById("view-chords"); le.parentNode.insertBefore(c, le); };

/* ---------------- Learn: your track ---------------- */
const lm=App.screens.learn, lb=lm.build;
lm.build=function(b,p,el){ lb.call(this,b,p,el); if(p==="lessons"||Inst.isBass()) return; const pr=PROFILE(); const ls=pr.track.map(id=>Lessons.byId(id)).filter(Boolean); if(!ls.length) return;
  const done=ls.filter(l=>Lessons.LS.get(l.id).status==="mastered").length;
  const c=h("details",{class:"card trackcard"}); const sm=h("summary",{}, h2row(`Your ${Guitar.def.name.toLowerCase()} track`, `${done} of ${ls.length} mastered`)); c.appendChild(sm);
  c.appendChild(h("div",{class:"trackhead", html:`<span class="th-art">${Guitar.art(Guitar.id,{w:22,h:58,rotate:30})}</span><span class="small">Lessons made for the ${escH(Guitar.def.name.toLowerCase())} (${escH(Guitar.def.sub)}). They also appear inside the levels below, next to the shared lessons.</span>`}));
  ls.forEach(l=>{ const st=Lessons.LS.get(l.id).status; c.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("lesson",l.id), html:`<span class="dot ${st}"></span><span class="t"><b>${escH(l.t)}</b><span>Level ${l.lv}</span></span>${icon("chev",16,2)}`})); });
  c.appendChild(h("label",{class:"toggle2", style:"padding:0"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:"Show lessons for every guitar type"}), h("span",{text:"for players with more than one guitar"})), h("input",{type:"checkbox", class:"sw", ...(S.get("allTracks",false)?{checked:true}:{}), onchange:e=>{ S.set("allTracks",e.target.checked); go("learn",null,{replace:true}); }})));
  const lsec=b.querySelector(".lcont")||b.querySelector(".sg-list"); if(lsec) lsec.after(c); else b.insertBefore(c, b.children[1]||null); };
})();
