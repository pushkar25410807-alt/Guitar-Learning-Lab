/* Lesson t-2: pickups and guitar types. */
import { tips, TONE } from "../lib.mjs";
export default { title:"Pickups and guitar types", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Pickups are magnets wrapped in wire, sitting under the strings. Their type and position have a huge effect on the sound, before any pedal or amp.", do:async a=>{ a.rig("ballad"); await a.sleep(6000); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Single-coil and humbucker", shot:"face", chord:null, steps:[
    { say:"Single-coil pickups are bright, clear and glassy, with a little hum. Humbuckers use two coils to cancel the hum, and sound thicker, warmer and louder, great for distortion. Piezo pickups on acoustics read the vibration of the bridge directly.", do:async a=>{ a.board(tips("Pickup types",["Single-coil · bright, glassy, some hum","Humbucker · thick, warm, quiet","P90 · in between, gritty","Piezo · acoustic bridge pickup","Bass: P and J pickups"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Position", shot:"both", chord:null, steps:[
    { say:"The neck pickup sits where the string swings widely: warm and round. The bridge pickup sits where it moves less: bright and biting. Listen to neck, middle, then bridge.", do:async a=>{ a.rig("ballad"); await a.sleep(7000); for(const p of ["neck","middle","bridge"]){ a.pickup(p); await TONE.note(a); await a.sleep(300); } a.pickup(null); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Neck vs bridge", text:"Open My rig. Play the same phrase on the neck and bridge pickups, and on two different guitar types. Continue when you're ready." } },
    { say:"Neck for warmth, bridge for bite. Choose your pickup like choosing a voice." } ]}
 ]};
