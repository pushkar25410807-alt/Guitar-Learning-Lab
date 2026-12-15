/* Lesson j-2: the ii–V–I. */
import { tips, CHD } from "../lib.mjs";
const v=async(a,n,pat="D-D-D-D-")=>{ const c=CHD[n]; await a.shape(c[0],c[1],350); await a.pattern(pat,120,1,8); };
export default { title:"The ii–V–I", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"The two, five, one is the most important progression in jazz. It's tension and release in three chords. In C major: D minor seven, G seven, C major seven. Listen.", do:async a=>{ a.pickup("neck"); await a.sleep(7000); for(const n of ["Dm7j","G7j","Cmaj7j","Cmaj7j"]) await v(a,n); } } ]},
  { label:"Why it works", shot:"face", chord:null, steps:[
    { say:"Two minor prepares, five dominant creates tension, and one resolves home. The roots move down in fifths, the strongest movement in music. And the seventh of each chord falls by a half step into the third of the next. That's beautiful voice leading.", do:async a=>{ a.board(tips("ii – V – I",["ii · prepares: Dm7","V · tension: G7","I · home: Cmaj7","Roots fall by fifths","7ths fall into 3rds"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"The shapes", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a compact way to play it: D minor seven with the root on the fifth string, G seven with the root on the sixth string, and C major seven back on the fifth string. The hand barely moves.", do:async a=>{ await a.sleep(9000); for(const n of ["Dm7j","G7j","Cmaj7j"]){ const c=CHD[n]; await a.shape(c[0],c[1],600); await a.chordStrum(); await a.sleep(900); } } } ]},
  { label:"In other keys", shot:"neck", chord:null, steps:[
    { say:"Because these shapes are movable, slide them up two frets for the two, five, one in D: E minor seven, A seven, D major seven. Jazz standards move through many keys, so practise in several.", do:async a=>{ await a.sleep(8000); for(const n of ["Dm7j","G7j","Cmaj7j"]){ const c=CHD[n]; await a.shape(c[0].map(f=>f<0?f:f+2),c[1],350); await a.pattern("D-D-D-D-",120,1,8); } await a.clear(); a.pickup(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the ii–V–I", text:"Play Dm7–G7–Cmaj7 with four light strums each, then in D. Try the cadences quiz. Continue when you're ready." } },
    { say:"Master the two, five, one, and you hold the key to hundreds of jazz standards.", do:async a=>{ a.pickup("neck"); for(const n of ["Dm7j","G7j","Cmaj7j"]) await v(a,n,"D---D---"); await a.clear(); a.pickup(null); } } ]}
 ]};
