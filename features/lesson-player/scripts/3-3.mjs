/* Lesson 3-3: subdivisions, sixteenth figures, syncopation, triplets and swing, with worked examples. */
import { tips } from "../lib.mjs";
import { G, Gs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
const tri=(arr,from,to)=>{ for(let i=from;i<=to;i++) arr[i].tri=true; return arr; };
export default { title:"Subdivisions and syncopation", minutes:17,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Every rhythm sits on a grid. The beat can be split into two, three or four equal parts. If you can feel that grid, you can read any rhythm, however tricky it looks. Let's build the grid, then read real rhythms on it.",
      do:async a=>{ a.mus(M(counts(Gs("G4 G4e G4e G4s G4s G4s G4s").concat(tri(Gs("G4e G4e G4e"),0,2))),"One beat, split into 1, 2, 4 and 3")); } } ]},
  { label:"The grid", shot:"face", chord:null, steps:[
    { say:"Here's one beat at a time: a quarter, then two eighths, then four sixteenths, then a triplet. Count along: one, two and, three e and a, four trip let.",
      do:async a=>{ await show(a, M(counts(Gs("G4 G4e G4e G4s G4s G4s G4s").concat(tri(Gs("G4e G4e G4e"),0,2))),"1 · 2 & · 3 e & a · 4 trip let"), 60); } },
    { say:"The secret: always count the smallest value in the bar. If there are sixteenths anywhere, count every e and a, even through longer notes." } ]},
  { label:"Sixteenth figures", shot:"face", chord:null, steps:[
    { say:"Sixteenth notes combine with eighths into a few common figures. An eighth and two sixteenths: one, and a. Played: long, short short.",
      do:async a=>{ await show(a, M(counts(Gs("G4e A4s B4s G4e A4s B4s G4e A4s B4s G4")),"Eighth + two sixteenths: 1 & a"), 66); } },
    { say:"Two sixteenths and an eighth: one e and. Short short, long.",
      do:async a=>{ await show(a, M(counts(Gs("G4s A4s B4e G4s A4s B4e G4s A4s B4e G4")),"Two sixteenths + eighth: 1 e &"), 66); } },
    { say:"And the gallop: sixteenth, eighth, sixteenth. One e, a. It's common in strumming patterns.",
      do:async a=>{ await show(a, M(counts(Gs("G4s A4e B4s G4s A4e B4s G4h")),"Sixteenth–eighth–sixteenth: 1 e (&) a"), 66); } } ]},
  { label:"Syncopation", shot:"face", chord:null, steps:[
    { say:"Syncopation means the accent falls off the beat, on an and or an e or a, instead of on the numbers. The classic syncopation is a quarter note starting on the and of a beat. Listen: one, and two, and.",
      do:async a=>{ await show(a, M(counts(Gs("G4e A4 A4 A4e G4")),"Quarter on the &: off-beat"), 72); } },
    { say:"The same rhythm is often written with a tie, so you can see where each beat starts. It sounds identical.",
      do:async a=>{ const n=Gs("G4e A4e A4e A4e A4e A4e G4"); n[1].tie=true; n[3].tie=true; await show(a, M(counts(n),"Same rhythm, written with ties"), 72); } },
    { say:"This rhythm, three plus three plus two eighths, is everywhere in film music and pop. Feel the accents: one, and of two, four.",
      do:async a=>{ const n=Gs("G4q. G4q. G4"); n.forEach(x=>x.art=">"); await show(a, M(counts(n.concat(Gs("D5q. C5q. B4"))),"3 + 3 + 2: the most common syncopation"), 84); } } ]},
  { label:"Triplets and swing", shot:"face", chord:null, steps:[
    { say:"Triplets divide a beat into three equal parts. Here are two beats of eighth-note triplets. Count: one trip let, two trip let, and keep the three notes perfectly even.",
      do:async a=>{ await show(a, M(counts(tri(Gs("G4e A4e B4e C5e B4e A4e"),0,5).concat(Gs("G4h"))),"Eighth-note triplets"), 66); } },
    { say:"Swing is written as straight eighths, but played long-short, like a triplet with the middle note left out. Here's the same line, straight, and then swung.",
      do:async a=>{ const n=Gs("G4e A4e B4e C5e D5e C5e B4e A4e"); const o=M(counts(n),"Written as eighths…",{}); await show(a, o, 80); a.mus(M(counts(n),"…played swung: long-short")); await a.sleep(400); await a.playScore(n.map((x,i)=>Object.assign({},x,{pdur: i%2? 1/3 : 2/3})), 80, {click:true}); } } ]},
  { label:"Indian cycles", shot:"face", chord:null, steps:[
    { say:"The same grid works for taals. Keherwa's eight beats fit in two bars of four. The bols sit under the beats: dha ge na ti, na ka dhi na. Here's a strumming rhythm aligned with them.",
      do:async a=>{ const L=["dha","ge","na","ti","na","ka","dhi","na"]; const notes=Gs("G4 G4e G4e G4 G4 G4 G4e G4e G4 G4"); const pos=[0,1,1.5,2,3,4,5,5.5,6,7]; notes.forEach((x,i)=>{ x.lab= Number.isInteger(pos[i])? L[pos[i]] : "&"; x.art= pos[i]===0||pos[i]===4? ">" : undefined; });
        await show(a, M(notes,"Keherwa: 8 beats over two bars"), 90); } },
    { say:"Dadra's six beats fit in one bar of six-eight: dha dhi na, dha ti na.",
      do:async a=>{ const notes=Gs("G4e G4e G4e G4e G4e G4e G4q G4e G4q G4e"); const L=["dha","dhi","na","dha","ti","na"]; notes.forEach((x,i)=>{ x.lab= i<6? L[i] : ["dha","na","dha","na"][i-6]; }); await show(a, M(notes,"Dadra: 6/8",{time:"6/8"}), 160); } } ]},
  { label:"A method", shot:"face", chord:null, steps:[
    { say:"Here's a method for any rhythm. One: find the smallest value and count that grid. Two: write or say the count under each note. Three: clap it slowly, saying the counts. Four: play it on one string. Five: add the real notes.",
      do:async a=>{ a.board(tips("Read any rhythm",["1 · find the smallest value","2 · count that grid: 1 e & a","3 · say the count under each note","4 · clap it slowly","5 · play it on one note, then the real notes"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Now you try. The counts are hidden. Find the smallest value, count it in your head, then listen.",
      do:async a=>{ await readFirst(a, M(counts(Gs("G4e A4s B4s G4 G4s A4s B4e A4 G4h G4e A4e G4")),"Exercise 1"), 66, 8000); } },
    { say:"Here's one with syncopation.",
      do:async a=>{ const n=Gs("G4e A4e A4e B4e B4e A4e G4 A4e B4 B4 A4e G4"); n[1].tie=true; n[3].tie=true; await readFirst(a, M(counts(n),"Exercise 2"), 72, 8000); } },
    { say:"And a last one mixing triplets and sixteenths.",
      do:async a=>{ const n=tri(Gs("G4e A4e B4e"),0,2).concat(Gs("C5 B4s A4s G4s A4s B4 A4h G4h")); await readFirst(a, M(counts(n),"Exercise 3"), 64, 8000); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count the grid", text:"Open the rhythm trainer or the strumming library. Pick a syncopated pattern, say its counts out loud (1 e & a), clap it, then strum it. Continue when you're ready." } },
    { say:"The grid is always there, under every rhythm. Feel it, and syncopation stops being scary and starts being fun." } ]}
 ]};
