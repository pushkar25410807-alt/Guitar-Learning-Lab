/* Lesson 2-11: string skipping, economy picking and sweeps. */
import { tips, tab } from "../lib.mjs";
export default { title:"String skipping, economy picking and sweeps", minutes:7,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Three picking skills for more advanced lines: string skipping, jumping over a string; economy picking, using one stroke to cross strings; and sweeps, gliding through several strings in one motion.", do:async a=>{ await a.sleep(7500); await a.seq([[6,5],[4,7],[5,5],[3,7],[4,5],[2,6],[3,5],[1,7]],170,4); } } ]},
  { label:"String skipping", shot:"pick", chord:null, steps:[
    { say:"Octaves are a great skipping exercise: a note on the sixth string, then the same note two strings higher, on the fourth string. The picking hand jumps over the string in between, and the fretting finger mutes it.", do:async a=>{ a.board(tab(["6:5","4:7","5:5","3:7","4:5","2:6","3:5","1:7"])); await a.sleep(8000); await a.seq([[6,5,1],[4,7,3],[5,5,1],[3,7,3],[4,5,1],[2,6,2],[3,5,1],[1,7,3]],120,4); a.board(""); } } ]},
  { label:"Economy picking", shot:"pick", chord:null, steps:[
    { say:"Economy picking: when you cross to the next string in the same direction the pick is already moving, just keep going. Down on the G, and continue the same down stroke onto the B. It saves motion and sounds smooth.", do:async a=>{ await a.sleep(8500); await a.seq([[3,5],[3,7],[2,5],[2,6],[2,8],[1,5],[1,7],[1,8]],150,4); } } ]},
  { label:"Sweeps", shot:"pick", chord:null, steps:[
    { say:"A sweep is economy picking stretched across several strings: one smooth down stroke through three strings, then one up stroke back. The fretting hand plays one note per string and lifts each finger as the next note sounds, so they don't ring together.", do:async a=>{ await a.sleep(9000); for(let r=0;r<3;r++){ await a.seq([[3,5,1],[2,5,1],[1,5,1],[1,8,4],[1,5,1],[2,5,1],[3,5,1]],240,4); } } },
    { say:"Start with three-string sweeps, very slowly. Every note must be separate, like a melody, not a strummed chord.", do:async a=>{ a.board(tips("Advanced picking",["Skipping: jump a string, mute it","Economy: keep going in the same direction","Sweeps: one motion, one note per string","Lift each finger as the next note sounds","Slow and separate first"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Advanced picking", text:"Play the octave skipping exercise at 66, then a slow three-string sweep on strings 3-2-1. Continue when you're ready." } },
    { say:"These take time, so keep them slow and clean. Speed will follow.", do:async a=>{ await a.seq([[3,5,1],[2,5,1],[1,5,1],[1,8,4],[1,5,1],[2,5,1],[3,5,1]],260,4); } } ]}
 ]};
