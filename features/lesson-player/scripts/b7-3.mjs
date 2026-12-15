/* Bass b7-3: your part in the band score. */
import { tips, bscore, NB } from "../lib.mjs";
const P=[NB("A2"),NB("A2"),NB("E2"),NB("A2"),NB("F2"),NB("F2"),NB("C3"),NB("F2"),NB("C3"),NB("C3"),NB("G2"),NB("C3"),NB("G2"),NB("B2"),NB("D3"),NB("G2")];
export default { title:"Your part in the band score", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"A band score shows every instrument together. Your part is the bass clef line near the bottom, just above the drums. Knowing where it sits, and what the others play, makes you a better band member.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:P,label:"Bass part"})); await a.sleep(9000); await a.playScore(P,100); a.rig(null); } } ]},
  { label:"Reading in context", shot:"face", chord:null, steps:[
    { say:"Look up at the chord symbols and the melody above your part. If the vocal has a long note, your line might move. If the drums have a fill, you might hold. The score tells you who leads at each moment.", do:async a=>{ a.board(tips("Band score",["Bass · bass clef, above the drums","Chords above help you understand","Watch for hits, the whole band together","Rehearsal letters A B C","Dynamics: p, mf, f"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Your part", text:"Open the band score, find the bass line, and play it with the full band playback. Continue when you're ready." } },
    { say:"Reading in context makes you a true ensemble player." } ]}
 ]};
