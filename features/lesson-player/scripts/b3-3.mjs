/* Bass b3-3: syncopation for bass, in bass clef. */
import { tips } from "../lib.mjs";
import { Bs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
const tie=(arr,...i)=>{ i.forEach(k=>arr[k].tie=true); return arr; };
export default { title:"Syncopation for bass", minutes:14,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Syncopation means playing off the beat, on the ands and e's and a's between the numbers. Groove-based bass lines are full of it. Let's read syncopated rhythms in bass clef, one at a time.",
      do:async a=>{ a.rig("bassdi"); a.mus(M(counts(Bs("E2q. E2e r:e E2e G2")),"Off-beat notes")); } } ]},
  { label:"Feel the and", shot:"face", chord:null, steps:[
    { say:"First, just the ands. Tap your foot on the numbers, and play only between them.",
      do:async a=>{ a.rig("bassdi"); await show(a, M(counts(Bs("r:e A2e r:e A2e r:e A2e r:e A2e")),"Only the &s"), 84); } },
    { say:"Now a quarter note that starts on an and. It crosses the beat, which is what makes it syncopated.",
      do:async a=>{ await show(a, M(counts(Bs("A2e C3 C3 C3e A2")),"Quarters on the &"), 84); } } ]},
  { label:"Three-three-two", shot:"both", chord:null, steps:[
    { say:"The three-three-two rhythm, two dotted quarters and a quarter, is the most common syncopation in pop, Latin and film music.",
      do:async a=>{ await show(a, M(counts(Bs("A2q. A2q. A2 F2q. F2q. G2")),"3 + 3 + 2"), 92); } } ]},
  { label:"Anticipation", shot:"both", chord:null, steps:[
    { say:"An anticipation plays the next chord's root on the and of four, tied over the bar line. Here it is over A minor to F to C to G.",
      do:async a=>{ await show(a, M(counts(tie(Bs("A2 A2 A2 A2e F2e F2 F2 F2 F2e C3e C3 C3 C3 C3e G2e G2w"),4,9,14)),"Roots arrive early"), 92); } } ]},
  { label:"Sixteenth syncopation", shot:"both", chord:null, steps:[
    { say:"In funk, the syncopation is on the sixteenths: the e and the a. Count one e and a, and lock onto each note.",
      do:async a=>{ a.rig("bassfunk"); await show(a, M(counts(Bs("E2s r:s E2s E3s r:s E2s r:e G2s r:s A2s r:s E2 ")),"Sixteenth syncopation"), 70); a.rig("bassdi"); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Your turn. Read and count before it plays.",
      do:async a=>{ await readFirst(a, M(counts(tie(Bs("D3e D3 D3e D3e D3e C3 C3 A2e G2e A2h"),5)),"Exercise 1"), 84, 8000); } },
    { say:"And a funkier one.",
      do:async a=>{ await readFirst(a, M(counts(Bs("E2s r:s E2s G2s r:s A2s r:e E2e E3e D3e B2e")),"Exercise 2"), 72, 8000); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Off the beat", text:"Read the 3+3+2 and anticipation lines slowly with the click at 60. Tap your foot on the beats and play the off-beats with confidence. Continue when you're ready." } },
    { say:"Syncopation is the spice of groove. Feel it in your body." } ]}
 ]};
