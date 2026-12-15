/* Bass b8-2: harmonics and chords on bass. */
import { tips } from "../lib.mjs";
export default { title:"Harmonics and chords on bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"The bass can do much more than single low notes. Harmonics give bell-like tones, and small chords, played higher on the neck, add colour in quiet songs and solos.", do:async a=>{ await a.sleep(7000); for(const s of [4,3,2,1]) await a.harmonic(s,12); for(const s of [2,1]) await a.harmonic(s,7); } } ]},
  { label:"Natural harmonics", shot:"neck", chord:null, steps:[
    { say:"Touch the string lightly directly over the twelfth fret, pluck, and lift. Over the seventh fret, you get the fifth above; over the fifth fret, two octaves up. Plucking near the bridge makes them ring brighter.", do:async a=>{ a.fretMark([12,7,5]); await a.sleep(9000); for(const f of [12,7,5]) await a.harmonic(2,f); a.fretMark(null); } } ]},
  { label:"Double stops and chords", shot:"fret", chord:null, steps:[
    { say:"Chords on bass work best as two or three notes, played higher up so they don't sound muddy. A root and a tenth, or a third and seventh shell, sound rich and clear.", do:async a=>{ await a.sleep(9000); await a.shape([5,-1,-1,6],[1,0,0,4],300); a.pluck(4,0.55); a.pluck(1,0.5); await a.sleep(900); await a.shape([-1,-1,4,4],[0,0,2,3],300); a.pluck(2,0.5); a.pluck(1,0.5); await a.sleep(900); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Harmonics and chords", text:"Play natural harmonics at frets 12, 7 and 5 on every string. Then try a root and 10th shape over a slow progression. Continue when you're ready." } },
    { say:"Use these colours sparingly. They shine in the quiet moments.", do:async a=>{ for(const s of [3,2,1]) await a.harmonic(s,12); } } ]}
 ]};
