/* Bass b1-5: a steady quarter-note pulse. */
import { tips, bline } from "../lib.mjs";
export default { title:"A steady quarter-note pulse", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The bass player's first duty is time. A rock-steady quarter-note pulse, every note even in volume and length, is the foundation of every groove.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); for(let i=0;i<8;i++){ a.click(0,i%4===0); a.pluck(3,0.55); await a.sleep(a.beat(90)); } a.rig(null); } } ]},
  { label:"With the metronome", shot:"pick", chord:null, steps:[
    { say:"Set the metronome to sixty. Play one note per click, so exactly on the click that the click seems to disappear. That's called burying the click.", do:async a=>{ await a.sleep(8000); for(let i=0;i<8;i++){ a.click(0,i%4===0); a.pluck(4,0.55); await a.sleep(a.beat(60)); } } } ]},
  { label:"Even notes", shot:"pick", chord:null, steps:[
    { say:"Alternate index and middle fingers, and make both equally loud. Let each note ring for the full beat, right up to the next one. That's called legato, and it makes the bass sound full.", do:async a=>{ await a.sleep(9000); for(let i=0;i<8;i++){ a.click(0,i%4===0); a.pluck(3,0.55); await a.sleep(a.beat(80)); } } } ]},
  { label:"Clicks on 2 and 4", shot:"face", chord:null, steps:[
    { say:"A great exercise: set the metronome to half speed and hear the clicks as beats two and four, like a snare drum. You supply one and three yourself. It builds a strong inner pulse.", do:async a=>{ a.board(tips("Time drills",["Bury the click","Even volume, both fingers","Full-length notes","Clicks on 2 and 4 only","Record and listen back"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Steady pulse", text:"Play quarter notes on the open A string for two minutes with the metronome at 70. Try to bury the click. Continue when you're ready." } },
    { say:"Steady time is the most valuable skill a bass player can have.", do:async a=>{ a.rig("bassdi"); await bline(a,[[3,0],[3,0],[3,0],[3,0],[2,0],[2,0],[2,0],[2,0]],90,1,0); a.rig(null); } } ]}
 ]};
