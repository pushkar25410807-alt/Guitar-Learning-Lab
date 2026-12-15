/* Lesson 2-1: holding the pick and anchoring. */
import { tips } from "../lib.mjs";
export default { title:"Holding the pick and anchoring", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Level two is all about the picking hand: the hand that makes the sound. A relaxed, accurate picking hand is what makes playing sound clean and confident. We start with the pick itself.", do:async a=>{ await a.sleep(6000); for(let k=0;k<8;k++){ a.pluck(k%2?3:4,0.5); await a.sleep(250); } } } ]},
  { label:"The grip", shot:"pick", chord:null, steps:[
    { say:"Curl your first finger loosely, and lay the pick on the side of its last joint, pointing away from you. Then bring your thumb down flat on top of it.", do:async a=>{ await a.sleep(1000); } },
    { say:"Only a few millimetres of the tip should show. If too much sticks out, the pick flaps and catches the strings. If too little, you'll miss notes." },
    { say:"Grip just firmly enough that someone could pull the pick out with a little tug. A tight grip makes your whole arm tense and your tone harsh.", do:async a=>{ a.board(tips("The grip",["Pick on the side of the curled index finger","Thumb flat on top","2–3 mm of tip showing","Firm, not tight"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Pick angle", shot:"pick", chord:null, steps:[
    { say:"Hold the pick nearly flat to the strings, tilted just slightly. A slight tilt helps it glide through the string instead of snagging. Listen to a smooth, even stroke.", do:async a=>{ await a.sleep(6000); for(let k=0;k<6;k++){ a.pluck(2,0.55); await a.sleep(400); } } },
    { say:"Thicker picks give more control and a fuller tone for single notes. Thinner picks are easier for strumming. Medium is a good place to start." } ]},
  { label:"Anchoring", shot:"pick", chord:null, steps:[
    { say:"Where does the hand rest? Your forearm rests on the edge of the guitar body. For single notes, many players lightly touch the bridge or the strings behind the bridge with the side of the palm. That's called anchoring." },
    { say:"An anchor gives your hand a reference point, so it always knows where the strings are. Keep it light, so the hand can still glide across the strings.", do:async a=>{ await a.sleep(3500); for(const s of [6,5,4,3,2,1,2,3,4,5]){ a.pluck(s,0.5); await a.sleep(260); } } },
    { say:"Some players float the hand without touching anything. Both are fine. What matters is that the hand stays relaxed and repeatable." } ]},
  { label:"Small motions", shot:"pick", chord:null, steps:[
    { say:"Keep the motion small. The pick only needs to travel a few millimetres past the string. Big movements waste time and lose accuracy. Watch how little the hand moves.", do:async a=>{ await a.sleep(5500); for(let k=0;k<12;k++){ a.pluck(3,0.5); await a.sleep(a.beat(180)); } } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Grip and pick", text:"Hold the pick as shown, anchor lightly, and play eight slow down strokes on each string from 6 to 1. Watch for tension. Continue when you're ready." } },
    { say:"Next up: alternate picking, down and up, the engine of all single-note playing.", do:async a=>{ await a.sleep(2500); await a.strum(6,1); } } ]}
 ]};
