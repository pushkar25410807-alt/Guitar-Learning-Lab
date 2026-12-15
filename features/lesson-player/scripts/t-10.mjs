/* Lesson t-10: acoustic on stage. */
import { tips, prog } from "../lib.mjs";
export default { title:"Acoustic on stage: pickups, DI and PA", minutes:6, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"On stage, an acoustic guitar needs amplifying without losing its natural sound, and without feedback. The usual path is a pickup, a DI box, and the PA system.", do:async a=>{ a.rig("acoustic"); await a.sleep(7000); await prog(a,["G","C","D"],{strums:1,gap:300}); await a.clear(); a.rig(null); } } ]},
  { label:"Pickups and mics", shot:"face", chord:null, steps:[
    { say:"Under-saddle piezo pickups are common and feedback-resistant, but can sound a bit quacky. Soundhole magnetic pickups are warmer. A microphone sounds most natural but feeds back easily on loud stages. Many players blend a pickup with a mic.", do:async a=>{ a.board(tips("Acoustic pickups",["Piezo · resists feedback, can be quacky","Soundhole magnetic · warm","Microphone · natural, feedback-prone","Blend pickup + mic"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"DI and EQ", shot:"face", chord:null, steps:[
    { say:"A DI box converts the guitar's signal for the mixing desk, over a long cable without noise. Use EQ to cut the boomy low end and any frequency that starts to feed back, and a little compression and reverb to smooth it out.", do:async a=>{ a.board(tips("Stage chain",["Guitar → (preamp) → DI → PA","Cut boom around 100–200 Hz","Notch out feedback","Light compression and reverb","Monitor away from the soundhole"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Stage rig", text:"Open the acoustic stage rig. Change the EQ to cut boom, add a little reverb, and strum. Continue when you're ready." } },
    { say:"A good stage sound lets the audience hear the real you." } ]}
 ]};
