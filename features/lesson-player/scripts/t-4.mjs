/* Lesson t-4: speakers, cabinets and microphones. */
import { tips, TONE } from "../lib.mjs";
const R=(cab,mic)=>[["amp",{model:1,gain:5}],["cab",cab],...(mic?[["mic",mic]]:[])];
export default { title:"Speakers, cabinets and microphones", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The speaker cabinet is often forgotten, but it shapes the sound as much as the amp. A small single speaker sounds tight and boxy, a big four-by-twelve sounds huge and deep.", do:async a=>{ await a.sleep(6500); a.rig(R({model:0})); await TONE.riff(a); a.rig(R({model:2})); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Cabinets", shot:"both", chord:null, steps:[
    { say:"Open-back cabinets sound airy and spread out. Closed-back cabinets have punchier bass. More speakers move more air. Listen to a small open-back, then a closed four-by-twelve.", do:async a=>{ await a.sleep(8000); a.rig(R({model:0})); await TONE.lead(a); a.rig(R({model:2})); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Microphones", shot:"face", chord:null, steps:[
    { say:"On stage and in the studio, a microphone picks up the speaker. Pointed at the centre of the cone, it's bright. Towards the edge, it's darker. Further away, you hear more room.", do:async a=>{ a.board(tips("Mic placement",["Centre of the cone · bright","Edge · warmer, darker","Close · tight and direct","Further · more room","Dynamic mics are the stage standard"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Cabinets", text:"Open the rock preset and try the cabinet models and mic positions while you play. Continue when you're ready." } },
    { say:"The speaker is the final voice of your amp. Choose it with your ears." } ]}
 ]};
