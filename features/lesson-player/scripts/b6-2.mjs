/* Bass b6-2: rock and pop lines. */
import { tips, bline } from "../lib.mjs";
const R={C:[3,3,2],G:[4,3,2],Am:[3,0],F:[4,1,1]};
const eights=async(a,names,bpm=240)=>{ for(const n of names) await bline(a,Array(8).fill(R[n]),bpm,1,1); };
export default { title:"Rock and pop lines", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Rock and pop bass is about driving eighth notes, solid roots and a few well-placed melodic moves. It's the engine under the guitars and vocals.", do:async a=>{ a.rig("bassrock"); await a.sleep(6500); await eights(a,["C","G","Am","F"]); a.rig(null); } } ]},
  { label:"Driving eighths", shot:"pick", chord:null, steps:[
    { say:"The classic: eighth notes on the root, steady and even, all the way through. With fingers or a pick. It sounds simple, but holding it perfectly even for a whole song is a real skill.", do:async a=>{ a.rig("bassrock"); await a.sleep(9000); await eights(a,["C","G"],220); a.rig(null); } } ]},
  { label:"Adding movement", shot:"fret", pip:true, chord:null, steps:[
    { say:"Pop lines add movement: root, octave, fifth, and passing notes into the next chord. Here's a melodic pop line over the same chords.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,[[3,3,2],[3,3,2],[1,5,4],[3,3,2],[4,3,2],[4,3,2],[2,5,4],[4,5,4],[3,0],[3,0],[2,2,2],[3,0],[4,1,1],[4,1,1],[2,3,4],[4,3,2]],220,1,1); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Rock and pop", text:"Play driving eighths over C–G–Am–F for two minutes, then a melodic version with octaves and passing notes. Continue when you're ready." } },
    { say:"Solid and steady, with a touch of melody. That's great pop bass.", do:async a=>{ a.rig("bassrock"); await eights(a,["C","G"],240); a.rig(null); } } ]}
 ]};
