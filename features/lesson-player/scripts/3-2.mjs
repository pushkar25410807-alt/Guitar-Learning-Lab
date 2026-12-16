/* Lesson 3-2: dots, ties, holds and other duration marks, with worked examples. */
import { tips } from "../lib.mjs";
import { G, Gs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
const tie=(arr,...idx)=>{ idx.forEach(i=>arr[i].tie=true); return arr; };
export default { title:"Dots, ties and holds", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Note shapes give you whole, half, quarter and eighth lengths. But music needs other lengths too: one and a half beats, three beats, a note that crosses the bar line, or a note held longer than counted. Dots, ties and holds do that. We'll see each one on the staff, and hear it.",
      do:async a=>{ a.mus(M(counts(Gs("G4q. A4e B4h.")),"A dot adds half the note's value")); } } ]},
  { label:"The dot", shot:"face", chord:null, steps:[
    { say:"A dot after a note adds half of its value. A half note is two beats, so a dotted half is three. It fills a whole bar of three-four.",
      do:async a=>{ await show(a, M(counts(Gs("G4h. B4h. D5h. G4h."),{beats:3}),"Dotted half = 2 + 1 = 3 beats",{time:"3/4"}), 100); } },
    { say:"A dotted quarter is one and a half beats. It's nearly always followed by an eighth note to complete the second beat. Count: one, two and. The eighth falls on the and.",
      do:async a=>{ await show(a, M(counts(Gs("G4q. A4e B4q. C5e D5q. C5e B4h")),"Dotted quarter + eighth: 1 (2) &"), 76); } },
    { say:"A dotted eighth is three quarters of a beat, followed by a sixteenth. It makes a bouncy, skipping rhythm: one, a, two, a.",
      do:async a=>{ await show(a, M(counts(Gs("G4e. A4s B4e. C5s D5e. C5s B4e. A4s G4h")),"Dotted eighth + sixteenth: a skip"), 66); } },
    { say:"Two dots add a half, and then a quarter. A double-dotted half note is three and a half beats. You'll see these rarely, mostly in classical music.",
      do:async a=>{ await show(a, M(counts(Gs("G4h.. A4e B4w")),"Double-dotted half = 2 + 1 + ½"), 76); } } ]},
  { label:"Ties", shot:"face", chord:null, steps:[
    { say:"A tie is a curved line joining two notes of the same pitch. Play only the first note, and hold it for both values added together. Here, a half note tied to a quarter lasts three beats.",
      do:async a=>{ await show(a, M(counts(tie(Gs("D5h D5 B4 A4w"),0)),"Tie: play once, hold 2 + 1"), 80); } },
    { say:"Ties are the only way to hold a note across a bar line, because a bar can't hold more beats than the time signature allows. Listen to the note that carries over.",
      do:async a=>{ await show(a, M(counts(tie(Gs("G4 A4 B4 C5 C5h B4 A4"),3)),"Tie across the bar line"), 80); } },
    { say:"Ties also show syncopation clearly. A note that starts on the and of two, tied over beat three, is easier to read than one long note in the middle of the bar.",
      do:async a=>{ await show(a, M(counts(tie(Gs("G4 A4e B4e B4e A4e G4 B4h G4h"),2)),"Tied eighths show the off-beat"), 76); } } ]},
  { label:"Tie or slur?", shot:"face", chord:null, steps:[
    { say:"A tie and a slur look alike, but they mean different things. A tie joins notes of the same pitch: play once, hold. A slur joins different pitches: play them smoothly connected, and on guitar, often with hammer-ons and pull-offs.",
      do:async a=>{ const n=Gs("G4h G4h A4e B4e C5e D5e E5h"); n[0].tie=true; n[2].sl="("; n[5].sl=")"; await show(a, M(n,"Tie (same pitch) · slur (different pitches)"), 76); } },
    { say:"So, quick check: same note, it's a tie. Different notes, it's a slur." } ]},
  { label:"Holds and pauses", shot:"face", chord:null, steps:[
    { say:"The fermata, a curve with a dot, means hold this note longer than its value, as long as feels right, and then continue. Here, the last note of each phrase is held.",
      do:async a=>{ const n=Gs("C5 D5 E5 G5 A5 G5 E5 D5 C5w"); n[3].art="f"; n[8].art="f"; await show(a, M(n,"Fermata: hold, then go on"), 80); } } ]},
  { label:"Pickups and long rests", shot:"face", chord:null, steps:[
    { say:"Many songs start before beat one, with a short first bar called a pickup or anacrusis. This one starts on beat four. Count one, two, three silently, then play.",
      do:async a=>{ await show(a, M(Gs("D4 G4 G4 A4 B4 G4h r:q D4 G4w").map((n,i)=>Object.assign(n,{lab:["4","1","2","3","4","1","3","4","1"][i]})),"Pickup: the first bar is short",{pickup:1}), 90); } },
    { say:"When a part rests for several bars, it uses a multi-bar rest: a thick bar with the number of bars above. Count every bar, one, two, three, four, so you come in at the right moment.",
      do:async a=>{ await show(a, M([{mrest:4}, ...Gs("G4 B4 D5 G5")],"Rest for 4 bars, then play"), 120); } } ]},
  { label:"Tuplets", shot:"face", chord:null, steps:[
    { say:"A triplet fits three notes into the space of two. Three triplet eighths fill one beat, marked with a three. Count: one trip-let, two trip-let.",
      do:async a=>{ const n=Gs("G4e A4e B4e C5e D5e E5e G4 G4").map((x,i)=>i<6? Object.assign(x,{tri:true}) : x); await show(a, M(counts(n),"Triplet eighths: 3 in the time of 2"), 72); } },
    { say:"Compare straight eighths with triplets. Two notes per beat, then three per beat.",
      do:async a=>{ const n=Gs("G4e A4e B4e C5e D5e C5e B4e A4e G4e A4e G4e A4e").map((x,i)=>i>=4? Object.assign(x,{tri:true}) : x); n.length=10; await show(a, M(counts(n.concat(Gs("G4w"))),"Eighths, then triplets"), 72); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Now read these. Find the dots and ties before you count.",
      do:async a=>{ await readFirst(a, M(counts(tie(Gs("E5q. D5e C5 D5 E5h E5 r:q"),4)),"Exercise 1"), 76, 7000); } },
    { say:"And this one mixes a pickup, a dotted rhythm and a triplet.",
      do:async a=>{ const n=Gs("G4 C5q. D5e E5 C5 D5e E5e F5e D5 C5h"); [5,6,7].forEach(i=>n[i].tri=true); const L=["4","1","&","3","4","1","trip","let","2","3"]; await readFirst(a, M(n.map((x,i)=>Object.assign(x,{lab:L[i]})),"Exercise 2",{pickup:1}), 76, 8000); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Duration marks",["Dot: + half the value (♩. = 1½)","Double dot: + ½ + ¼","Tie: same pitch, play once, add values","Slur: different pitches, play smoothly","Fermata: hold, then go on","Pickup bar · multi-bar rest · triplets"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Dots and ties", text:"Clap the two exercises again, counting out loud, then play them on the open G string. Try Ode to Joy in play-along: find its dotted quarter. Continue when you're ready." } },
    { say:"Dots and ties are just addition. Add the values, count carefully, and every long note will land in the right place." } ]}
 ]};
