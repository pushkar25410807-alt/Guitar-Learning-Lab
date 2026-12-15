/* Lesson h-5: legato runs. */
import { tips } from "../lib.mjs";
export default { title:"Legato runs: hammer-ons, pull-offs, slides", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Legato means smooth and connected. With hammer-ons, pull-offs and slides, you pick only some of the notes, and the rest flow from the fretting hand. With a little gain, legato sounds fluid and fast.", do:async a=>{ a.rig("rock"); await a.sleep(7000); await a.hammer(1,5,7,1,3); await a.hammer(1,7,8,3,4); await a.pull(1,8,7,4,3); await a.pull(1,7,5,3,1); await a.slide(1,5,7,1); a.rig(null); } } ]},
  { label:"Three-note groups", shot:"fret", pip:true, chord:null, steps:[
    { say:"Pick the first note, hammer the second and third. Then on the way down: pick the first, pull off to the second and third. Every note should be equally loud.", do:async a=>{ a.rig("crunch"); await a.sleep(8000); await a.hammer(2,5,6,1,2); await a.hammer(2,6,8,2,4); await a.sleep(200); await a.pull(2,8,6,4,2); await a.pull(2,6,5,2,1); a.rig(null); } } ]},
  { label:"Slides to shift", shot:"fret", chord:null, steps:[
    { say:"Slides move you along the neck without picking, connecting one position to the next. A run that slides between positions sounds seamless.", do:async a=>{ a.rig("rock"); await a.sleep(6000); await a.hammer(3,5,7,1,3); await a.slide(3,7,9,3); await a.hammer(3,9,10,3,4); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Legato",["Hammer hard, right behind the fret","Pull off with a small downward pluck","Even volume on every note","Mute other strings with both hands","Slow first, then speed up"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Legato groups", text:"Play three-note legato groups up and down the pentatonic box at an even volume, at 60. Continue when you're ready." } },
    { say:"Smooth and fluid. Let the left hand sing.", do:async a=>{ a.rig("rock"); await a.hammer(1,5,8,1,4); await a.pull(1,8,5,4,1); a.rig(null); } } ]}
 ]};
