/* Lesson 3-10: reading in every position. */
import { tips, score } from "../lib.mjs";
export default { title:"Reading in every position", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"So far you've read in first position, near the nut. But the same notes exist in several places on the neck. Reading in higher positions opens up the whole fretboard.", do:async a=>{ await a.sleep(6000); await a.seq([[1,0],[2,5],[3,9]],60,0); } } ]},
  { label:"Same note, many places", shot:"neck", chord:null, steps:[
    { say:"The open high E sounds exactly the same as the fifth fret on the B string, and the ninth fret on the G string. Listen.", do:async a=>{ await a.sleep(5000); a.pluck(1); await a.sleep(900); await a.seq([[2,5,1]],60,4); await a.sleep(300); await a.seq([[3,9,1]],60,8); } },
    { say:"A position is named after the fret where your first finger sits. In fifth position, the first finger covers fret five, and the other fingers cover six, seven and eight." } ]},
  { label:"Fifth position", shot:"fret", chord:null, steps:[
    { say:"Here's the C major scale in fifth position. Notice how the hand stays still while the fingers do the work.", do:async a=>{ await a.sleep(4500); await a.seq([[5,8,4],[4,5,1],[4,7,3],[4,8,4],[3,5,1],[3,7,3],[2,5,1],[2,6,2]],110,4); } },
    { say:"To read in fifth position, think of the notes under each finger. It's like learning a new map, but it's built from the same notes you already know." } ]},
  { label:"Why it matters", shot:"neck", chord:null, steps:[
    { say:"Higher positions let you play melodies without big jumps, reach notes above the first-position range, and choose the tone: the same note sounds warmer on a thicker string higher up.", do:async a=>{ a.board(tips("Positions",["Position = fret under finger 1","One finger per fret within the position","Same note, several places on the neck","Higher on a thicker string = warmer"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read in fifth position", text:"Open scale practice in fifth position and play the C major scale slowly, naming notes. Then read a simple melody there. Continue when you're ready." } },
    { say:"Each new position you learn makes the neck a little more familiar. Take them one at a time.", do:async a=>{ await a.seq([[2,5,1],[2,6,2],[2,8,4],[1,5,1]],120,4); } } ]}
 ]};
