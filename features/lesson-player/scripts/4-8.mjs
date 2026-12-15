/* Lesson 4-8: hearing modes over a drone. */
import { tips } from "../lib.mjs";
const MODES=[["Dorian",[0,2,3,5,7,9,10,12]],["Mixolydian",[0,2,4,5,7,9,10,12]],["Lydian",[0,2,4,6,7,9,11,12]],["Phrygian",[0,1,3,5,7,8,10,12]]];
const play=async(a,ints,drone=true)=>{ if(drone){ a.pluck(5,0.4); a.pluck(4,0.3); } for(const i of ints){ a.pluckAt(3, i*100+200, 0.55); await a.sleep(a.beat(110)); } };
export default { title:"Hearing modes over a drone", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"A mode only shows its true colour against a fixed root. That's exactly how Indian music works: everything is heard against the tanpura's Sa. So let's listen to the modes over a drone.", do:async a=>{ await a.sleep(7000); await play(a,MODES[0][1]); } } ]},
  { label:"The drone", shot:"both", chord:null, steps:[
    { say:"Here the drone is A, the open fifth string, with E above it. Every note of the scale is heard in relation to that A." },
    { say:"Dorian over A: minor, but with a bright, hopeful sixth. Listen for that raised sixth near the top.", do:async a=>{ await a.sleep(5000); await play(a,MODES[0][1]); } },
    { say:"Mixolydian: major, with a relaxed flat seventh. It sounds like folk music and rock.", do:async a=>{ await a.sleep(4500); await play(a,MODES[1][1]); } },
    { say:"Lydian: the raised fourth floats and shimmers. Film composers love it for magical scenes.", do:async a=>{ await a.sleep(5000); await play(a,MODES[2][1]); } },
    { say:"Phrygian: the flat second right above the root sounds dark and dramatic, like Bhairavi or flamenco.", do:async a=>{ await a.sleep(5500); await play(a,MODES[3][1]); } } ]},
  { label:"Practise with the tanpura", shot:"wide", chord:null, steps:[
    { say:"In the app, turn on the tanpura and set Sa to your root. Play a mode slowly, and hold on the characteristic note, like the sixth in Dorian or the fourth in Lydian. Notice how it feels against the drone.", do:async a=>{ a.board(tips("Characteristic notes",["Dorian: the natural 6th","Mixolydian: the flat 7th","Lydian: the sharp 4th","Phrygian: the flat 2nd","Hold them against the drone and listen"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Feel the modes", text:"Turn on the tanpura on A, play each mode slowly and hold its characteristic note. Then try the modes quiz. Continue when you're ready." } },
    { say:"Hearing modes over a drone trains the ear like nothing else. Enjoy the colours.", do:async a=>{ await play(a,MODES[2][1]); } } ]}
 ]};
