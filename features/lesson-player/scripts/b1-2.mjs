/* Bass b1-2: note values and counting, in bass clef, with many examples. */
import { tips } from "../lib.mjs";
import { Bs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
export default { title:"Note values and counting", minutes:14,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"For a bass player, rhythm is everything. The length of each note, and exactly when it stops, is the groove. On the staff, the shape of a note tells you its length. Let's read every value in bass clef, and play it.",
      do:async a=>{ a.rig("bassdi"); a.mus(M(counts(Bs("A2w A2h A2h A2 A2 A2 A2")),"Whole, half, quarter")); } } ]},
  { label:"Whole, half, quarter", shot:"face", chord:null, steps:[
    { say:"A whole note, an open oval with no stem, lasts four beats. Hold it the whole bar.",
      do:async a=>{ a.rig("bassdi"); await show(a, M(counts(Bs("E2w")),"Whole note: 4 beats"), 70); } },
    { say:"Half notes last two beats. Two fill a bar. Notice the stems: on low notes they point up, on high notes down.",
      do:async a=>{ await show(a, M(counts(Bs("E2h A2h")),"Half notes: 2 beats"), 70); } },
    { say:"Quarter notes last one beat. They're the steady pulse of most bass lines.",
      do:async a=>{ await show(a, M(counts(Bs("E2 G2 A2 B2")),"Quarter notes: 1 beat"), 80); } } ]},
  { label:"Eighths and sixteenths", shot:"face", chord:null, steps:[
    { say:"Eighth notes split the beat in two: one and, two and. Driving eighths on the root are the sound of rock bass.",
      do:async a=>{ await show(a, M(counts(Bs("E2e E2e E2e E2e G2e G2e A2e A2e")),"Eighths: 1 & 2 & …"), 90); } },
    { say:"Sixteenths split it in four: one e and a. Funk bass lives here.",
      do:async a=>{ await show(a, M(counts(Bs("E2s E2s E3s E2s G2e A2e E2s E2s E3s E2s D3 ")),"Sixteenths: 1 e & a"), 70); } } ]},
  { label:"Rests", shot:"face", chord:null, steps:[
    { say:"Rests are silences, and on bass they matter as much as notes. At a rest, stop the string: lift the fretting finger, or touch the open string with your plucking hand. Listen to how the rests make this line punchy.",
      do:async a=>{ await show(a, M(counts(Bs("E2e r:e E2e r:e G2 r:q A2e r:e A2e G2e E2h")),"Short notes and rests = punch"), 90); } },
    { say:"Compare the same notes held for their full length. Note length changes the whole feel.",
      do:async a=>{ await show(a, M(counts(Bs("E2 E2 G2h A2 A2e G2e E2h")),"Long notes = smooth"), 90); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Your turn. The counts are hidden. Count the bar in your head, then listen.",
      do:async a=>{ await readFirst(a, M(counts(Bs("A2 A2e C3e E3 A2 D3h F3e E3e D3")),"Exercise 1"), 80, 7000); } },
    { say:"And one with rests.",
      do:async a=>{ await readFirst(a, M(counts(Bs("G2e r:e G2e B2e D3 r:q C3 E3e C3e G2h")),"Exercise 2"), 80, 7000); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Values",["Whole 4 · half 2 · quarter 1","Eighth ½ · sixteenth ¼","Rests: same lengths, silent","Stop the string on rests","Note length = feel"])); await a.sleep(9000); a.board(""); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count it", text:"With the metronome at 70, play the open A string: a whole note, two halves, four quarters, eight eighths. Count out loud. Then play Exercise 2. Continue when you're ready." } },
    { say:"Count, always. It's the bass player's secret weapon." } ]}
 ]};
