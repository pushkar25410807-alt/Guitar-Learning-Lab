/* Lesson t-9: why the order matters. */
import { tips, TONE } from "../lib.mjs";
export default { title:"Why the order matters", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"The same pedals in a different order can sound completely different. There's a standard order that works for most players, and knowing why helps you break the rules on purpose." } ]},
  { label:"The usual order", shot:"face", chord:null, steps:[
    { say:"Tuner first. Then filters and dynamics, like wah and compressor. Then drive pedals. Then modulation. Then delay and reverb last, because they recreate a space, which should come after the sound is shaped.", do:async a=>{ a.board(tips("Typical order",["Tuner","Wah · compressor","Overdrive · distortion · fuzz","Chorus · phaser · flanger","Delay · reverb"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Delay before drive", shot:"both", chord:null, steps:[
    { say:"Listen to delay after distortion: clean, separate repeats.", do:async a=>{ a.rig([["distortion",{dist:6}],["amp",{model:1,gain:4}],["cab",{model:2}],["delay",{time:380,fb:4,mix:5}]]); await a.sleep(3500); await TONE.lead(a); await a.sleep(1500); a.rig(null); } },
    { say:"Now delay before distortion: the repeats get distorted too, and turn into a messy wash.", do:async a=>{ a.rig([["delay",{time:380,fb:4,mix:5}],["distortion",{dist:6}],["amp",{model:1,gain:4}],["cab",{model:2}]]); await a.sleep(5000); await TONE.lead(a); await a.sleep(1500); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Free order", text:"Open My rig, switch on free order, and move the delay before the drive. Listen, then put it back. Continue when you're ready." } },
    { say:"Learn the rules, then break them when it sounds good." } ]}
 ]};
