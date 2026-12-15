/* Lesson t-12: bass rigs. */
import { tips } from "../lib.mjs";
const line=async a=>{ await a.seq([[4,0],[4,0],[4,3,4],[4,5,1],[3,0],[3,2,2],[4,5,1],[4,3,4]],130,0); };
export default { title:"Bass rigs", minutes:6, inst:"bass4",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The bass needs a rig that handles deep low frequencies cleanly, with punch and clarity. Bass amps, cabinets and pedals are built for that job.", do:async a=>{ a.rig("bassdi"); await a.sleep(6000); await line(a); a.rig(null); } } ]},
  { label:"DI and amp", shot:"face", chord:null, steps:[
    { say:"Many bassists send a clean DI signal straight to the PA, and use the amp on stage for their own monitoring and character. A compressor keeps the notes even, which is vital for a steady foundation.", do:async a=>{ a.board(tips("Bass rig",["Clean DI to the PA","Amp + cab for stage sound","Compressor for even notes","Big speakers: 10s or 15s","EQ: lows for weight, mids to be heard"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Three sounds", shot:"both", chord:null, steps:[
    { say:"Clean and round for pop and film songs.", do:async a=>{ a.rig("bassdi"); await line(a); } },
    { say:"Driven and growling for rock.", do:async a=>{ a.rig("bassrock"); await line(a); } },
    { say:"And deep, dark and warm for dub and reggae.", do:async a=>{ a.rig("bassdub"); await line(a); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Bass tones", text:"Open My rig with the rock bass preset, then try the DI and dub presets. Notice how the low end and the mids change. Continue when you're ready." } },
    { say:"A great bass tone is felt as much as heard." } ]}
 ]};
