/* Lesson h-7: gain, noise and muting. */
import { tips } from "../lib.mjs";
const pc=async(a,root,s,pat="x--x--x-")=>{ await a.shape([s===6?root:-1, s===6?root+2:root, s===6?-1:root+2,-1,-1,-1].map(x=>x===undefined?-1:x),[1,3,3,0,0,0],200); };
export default { title:"Gain, noise and muting", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"High gain makes everything louder, including mistakes and noise. Great rock and metal players sound tight because they control every string that isn't meant to ring. Listen to a sloppy riff, then a tight one.", do:async a=>{ a.rig("metal"); await a.sleep(8000); await a.shape([0,2,2,-1,-1,-1],[0,1,2,0,0,0],200); await a.strum(6,1,true); await a.sleep(600); await a.strum(6,4,true); await a.sleep(300); a.palmNote(6); await a.sleep(170); a.palmNote(6); await a.sleep(170); a.rig(null); } } ]},
  { label:"Gain staging", shot:"wide", chord:null, steps:[
    { say:"Use less gain than you think. Too much turns chords to mush and adds hiss. Set it so chords are still clear, then add a noise gate if needed.", do:async a=>{ a.board(tips("Gain",["Less than you think","Chords should still be clear","Noise gate for hiss","Volume knob cleans up the sound"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Fretting-hand muting", shot:"fret", chord:null, steps:[
    { say:"The fretting hand mutes strings below and above the notes you play. The tip of the finger touches the next string down, and the underside of the fingers rests lightly on the higher strings. Lift slightly off a note to stop it instantly.", do:async a=>{ a.rig("rock"); await a.sleep(9000); for(const f of [5,7,8,7]){ await a.shape([f,f+2,-1,-1,-1,-1],[1,3,0,0,0,0],150); await a.strum(6,5,true); await a.sleep(350); } a.rig(null); } } ]},
  { label:"Picking-hand muting", shot:"pick", chord:null, steps:[
    { say:"The picking hand palm rests on the low strings you aren't playing, and moves with you as you cross strings. Together, both hands cover every string.", do:async a=>{ a.rig("metal"); await a.sleep(7000); for(let i=0;i<8;i++) a.palmNote(6); await a.sleep(170); a.rig(null); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tight at high gain", text:"Open My rig with the rock preset. Play power chords and single notes, keeping every unused string silent. Continue when you're ready." } },
    { say:"Silence between notes is as important as the notes. That's what makes it tight.", do:async a=>{ a.rig("rock"); await a.shape([5,7,-1,-1,-1,-1],[1,3,0,0,0,0],150); await a.strum(6,5,true); await a.sleep(500); a.rig(null); await a.clear(); } } ]}
 ]};
