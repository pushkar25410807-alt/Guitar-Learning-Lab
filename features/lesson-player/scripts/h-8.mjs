/* Lesson h-8: tapping and sweep picking. */
import { tips } from "../lib.mjs";
const tapRun=async(a,n=2)=>{ for(let i=0;i<n;i++){ a.pluck(2,0.5); await a.sleep(110); await a.pull(2,12,5,4,1); await a.hammer(2,5,8,1,4); await a.sleep(60); } };
export default { title:"Tapping and sweep picking", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Tapping and sweep picking are showpiece techniques of rock and metal. Tapping uses the picking hand to hammer onto the fretboard, and sweeping glides the pick across strings for fast arpeggios.", do:async a=>{ a.rig("rock"); await a.sleep(8000); await tapRun(a,2); a.rig(null); } } ]},
  { label:"Tapping", shot:"fret", pip:true, chord:null, steps:[
    { say:"Tap the twelfth fret with the picking hand's middle finger, then pull it off to the first finger at the fifth fret, hammer on to the eighth fret, and tap again. Tap, pull, hammer: one smooth cycle.", do:async a=>{ a.rig("rock"); await a.sleep(9000); await tapRun(a,3); a.rig(null); } },
    { say:"Mute the other strings carefully; with high gain, they'll ring otherwise." } ]},
  { label:"Sweep picking", shot:"pick", chord:null, steps:[
    { say:"For a sweep, let the pick fall through the strings in one motion, like a slow strum, while the fretting hand plays one note at a time and lifts each finger right after. Start with three strings, very slowly.", do:async a=>{ a.rig("rock"); await a.sleep(9000); await a.seq([[3,9,3],[2,10,4],[1,9,3]],200,8); await a.seq([[1,12,4],[1,9,1],[2,10,2],[3,9,1]],200,8); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Tapping & sweeping",["Tap firmly, pull off with a flick","Tap, pull, hammer: even rhythm","Sweep: one motion, not separate picks","Lift each finger after its note","Start slow; clean beats fast"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tap and sweep", text:"Try the tap–pull–hammer cycle on string 2, then a slow three-string sweep. Open the sweep routine. Continue when you're ready." } },
    { say:"Use these sparingly, like fireworks, and they'll always impress.", do:async a=>{ a.rig("rock"); await tapRun(a,2); a.rig(null); } } ]}
 ]};
