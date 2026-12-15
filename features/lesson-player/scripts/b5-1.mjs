/* Bass b5-1: intervals for bass. */
import { tips, bline } from "../lib.mjs";
export default { title:"Intervals for bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"On bass, intervals are shapes on the fretboard. Because the bass is tuned in fourths, every interval has the same shape anywhere on the neck. Learn the shapes, and you can build any line.", do:async a=>{ await a.sleep(7500); await bline(a,[[3,3,1],[3,7,4],[2,5,3],[1,5,4]],100,1,2); } } ]},
  { label:"Shapes from the root", shot:"fret", pip:true, chord:null, steps:[
    { say:"From a root on the A string, third fret: the minor third is three frets up, or one string up, two frets back. The major third is one string up, one fret back.", do:async a=>{ await a.sleep(9000); await bline(a,[[3,3,1],[2,1,1],[3,3,2],[2,2,1]],70,1,0); } },
    { say:"The perfect fourth is one string up, same fret. The fifth is one string up, two frets higher. The octave is two strings up, two frets higher.", do:async a=>{ await a.sleep(8000); await bline(a,[[3,3,1],[2,3,1],[3,3,1],[2,5,3],[3,3,1],[1,5,4]],70,1,2); } } ]},
  { label:"Sevenths", shot:"fret", chord:null, steps:[
    { say:"The flat seventh is two strings up, same fret. Two frets below the octave. It's the bluesy note in dominant chords.", do:async a=>{ await a.sleep(7000); await bline(a,[[3,3,1],[1,3,1],[1,5,4]],70,1,2); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Interval shapes (from root)",["♭3 · up 1 string, back 2","3 · up 1 string, back 1","4 · up 1 string, same fret","5 · up 1 string, +2","♭7 · up 2 strings, same fret","8 · up 2 strings, +2"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Interval shapes", text:"From C on the A string, play every interval shape and name it. Then try Ear training intervals on bass. Continue when you're ready." } },
    { say:"Shapes plus ears: the toolkit for every bass line.", do:async a=>{ await bline(a,[[3,3,1],[2,2,1],[2,5,3],[1,5,4]],120,1,2); } } ]}
 ]};
