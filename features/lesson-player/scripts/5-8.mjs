/* Lesson 5-8: sevenths, sus and added chords. */
import { tips, prog } from "../lib.mjs";
export default { title:"Sevenths, sus and added chords", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Add one more note to a triad, and you get richer colours. Sevenths, suspended and added chords appear in pop, blues, jazz and film music. Listen.", do:async a=>{ await a.sleep(5500); await prog(a,["G7","Cmaj7","Am7","Dsus4","D","Cadd9"],{strums:1,gap:350}); await a.clear(); } } ]},
  { label:"Seventh chords", shot:"fret", chord:null, steps:[
    { say:"A dominant seventh, like G7, adds the flat seventh to a major chord. It sounds bluesy and wants to resolve. G7 pulls strongly to C.", do:async a=>{ await a.sleep(6500); await prog(a,["G7","C"],{strums:2,gap:350}); } },
    { say:"A major seventh, like C major 7, adds the natural seventh. It's soft and dreamy. A minor seventh, like A minor 7, is mellow and smooth.", do:async a=>{ await a.sleep(5500); await prog(a,["Cmaj7","Am7"],{strums:2,gap:350}); } } ]},
  { label:"Sus chords", shot:"fret", chord:null, steps:[
    { say:"In a sus chord, the third is replaced by the second or the fourth. With no third, it's neither major nor minor; it's suspended, open and waiting. Listen how D sus four resolves to D.", do:async a=>{ await a.sleep(9000); await prog(a,["Dsus4","D","Dsus2","D"],{strums:1,gap:300}); } } ]},
  { label:"Added chords", shot:"fret", chord:null, steps:[
    { say:"An add nine chord keeps the triad, and adds the ninth on top. C add nine is a favourite of acoustic players: it shimmers.", do:async a=>{ await a.sleep(6000); await prog(a,["C","Cadd9"],{strums:2,gap:350}); await a.clear(); } } ]},
  { label:"Summary", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Chord colours",["7: 1 3 5 ♭7 · bluesy, wants to move","maj7: 1 3 5 7 · dreamy","m7: 1 ♭3 5 ♭7 · mellow","sus2 / sus4: no 3rd · open, waiting","add9: triad + 9 · shimmering"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ chord:"G7", title:"Play G7", text:"Play G7 and let it resolve to C. Tap the mic pill if you want me to check the G7, or continue." } },
    { say:"Try swapping a plain chord for one of these in a song you know. It's instant colour.", do:async a=>{ await prog(a,["Am7","Dsus4","D"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
