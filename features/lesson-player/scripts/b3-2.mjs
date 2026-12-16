/* Bass b3-2: eighths, dots and ties in bass clef. */
import { tips } from "../lib.mjs";
import { Bs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
const tie=(arr,...i)=>{ i.forEach(k=>arr[k].tie=true); return arr; };
export default { title:"Eighths, dots and ties", minutes:14,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Eighth notes, dotted notes and ties create the long-short patterns that make bass lines bounce. Let's read each one in bass clef and hear it in a groove.",
      do:async a=>{ a.rig("bassdi"); a.mus(M(counts(Bs("A2q. A2e A2q. A2e D3h")),"Dotted quarter + eighth")); } } ]},
  { label:"Eighths", shot:"face", chord:null, steps:[
    { say:"Two eighth notes fill one beat. Count one and, two and. Beams join them in beat groups.",
      do:async a=>{ a.rig("bassdi"); await show(a, M(counts(Bs("A2e A2e C3e C3e D3e D3e E3e E3e")),"Eighths in pairs"), 84); } },
    { say:"Root and octave in eighths, the disco sound.",
      do:async a=>{ await show(a, M(counts(Bs("A2e A3e A2e A3e G2e G3e G2e G3e")),"Root–octave eighths"), 96); } } ]},
  { label:"Dots", shot:"face", chord:null, steps:[
    { say:"A dot adds half the note's value. A dotted quarter is one and a half beats, usually followed by an eighth: one, two and. This long-short is one of the most common bass rhythms in pop and film songs.",
      do:async a=>{ await show(a, M(counts(Bs("A2q. A2e A2h F2q. F2e F2h")),"Dotted quarter + eighth"), 84); } },
    { say:"A dotted half is three beats. In three-four, it fills the bar.",
      do:async a=>{ await show(a, M(counts(Bs("G2h. C3h. D3h. G2h."),{beats:3}),"Dotted half = 3 beats",{time:"3/4"}), 100); } },
    { say:"A dotted eighth and a sixteenth make a skip: one, a. It gives a shuffle feel.",
      do:async a=>{ await show(a, M(counts(Bs("E2e. E2s G2e. A2s E2e. E2s G2e. A2s")),"Dotted eighth + sixteenth"), 76); } } ]},
  { label:"Ties", shot:"face", chord:null, steps:[
    { say:"A tie joins two notes of the same pitch: pluck once, hold for both. Ties let a note cross the bar line, or start on an off-beat.",
      do:async a=>{ await show(a, M(counts(tie(Bs("A2 A2 A2 D3 D3h E3 E3"),3)),"Tie across the bar"), 84); } },
    { say:"Here's the classic anticipation: the next root comes in on the and of four, tied over the bar line. It pushes the music forward.",
      do:async a=>{ await show(a, M(counts(tie(Bs("A2 A2 A2 A2e D3e D3h D3 r:q"),4)),"Anticipation: the root arrives early"), 84); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Read these. Find the dots and ties first.",
      do:async a=>{ await readFirst(a, M(counts(tie(Bs("E2q. E2e G2 A2e A2e A2h E2q. G2e"),5)),"Exercise 1"), 84, 8000); } },
    { say:"And one more.",
      do:async a=>{ await readFirst(a, M(counts(tie(Bs("C3e C3e E3 G2q. G2e G2 B2e D3e D3h"),7)),"Exercise 2"), 84, 8000); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count and play", text:"Clap, then play, the dotted rhythm and the anticipation on the open A string with the click at 70. Count out loud. Continue when you're ready." } },
    { say:"Long, short, long, short. Now that's a bounce." } ]}
 ]};
