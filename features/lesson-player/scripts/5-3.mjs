/* Lesson 5-3: how chords are built. */
import { tips, prog } from "../lib.mjs";
export default { title:"How chords are built", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Every chord is built from a few notes stacked in thirds. Once you know how, you can work out any chord yourself, instead of memorising hundreds of shapes.", do:async a=>{ await a.sleep(6000); await a.seq([[5,3,3],[4,2,2],[3,0]],80,0); await prog(a,["C"],{strums:1}); } } ]},
  { label:"Triads", shot:"face", chord:null, steps:[
    { say:"A triad has three notes: the root, the third and the fifth. Take C major: C, skip D, E, skip F, G. C, E, G.", do:async a=>{ await a.clear(); a.board(tips("Triads",["Major: 1 · 3 · 5 (4 frets + 3 frets)","Minor: 1 · ♭3 · 5 (3 + 4)","Diminished: 1 · ♭3 · ♭5 (3 + 3)","Augmented: 1 · 3 · ♯5 (4 + 4)"])); await a.sleep(8000); } },
    { say:"The third decides major or minor. A major third, four frets above the root, sounds bright. A minor third, three frets, sounds darker. Listen to C major, then C minor.", shot:"fret", do:async a=>{ a.board(""); await a.sleep(6500); await a.seq([[5,3,1],[5,7,4],[4,5,2]],80,2); await a.sleep(400); await a.seq([[5,3,1],[5,6,3],[4,5,2]],80,2); } } ]},
  { label:"Diminished and augmented", shot:"fret", chord:null, steps:[
    { say:"Lower the fifth of a minor triad, and you get diminished: tense and unstable. Raise the fifth of a major triad, and you get augmented: dreamy and suspenseful.", do:async a=>{ await a.sleep(5500); await a.seq([[5,3,1],[5,6,3],[4,4,2]],80,2); await a.sleep(400); await a.seq([[5,3,1],[5,7,4],[4,6,3]],80,2); } } ]},
  { label:"Open chords decoded", shot:"neck", chord:null, steps:[
    { say:"Now look at an open C chord. From low to high: C, E, G, C, E. Just the three triad notes, some doubled. Every open chord you know works the same way.", do:async a=>{ await prog(a,["C"],{strums:0}); await a.sleep(3000); for(const s of [5,4,3,2,1]){ a.pluck(s); await a.sleep(500); } await a.chordStrum(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Build chords", text:"Open the chord explorer and look at C major's notes. Work out the notes of G major and D minor yourself, then try the quiz. Continue when you're ready." } },
    { say:"Root, third, fifth. With these, no chord will ever be a mystery.", do:async a=>{ await prog(a,["G","Dm"],{strums:1}); await a.clear(); } } ]}
 ]};
