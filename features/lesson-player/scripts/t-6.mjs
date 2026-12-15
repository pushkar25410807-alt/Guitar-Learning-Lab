/* Lesson t-6: compressor, EQ, wah and volume. */
import { tips, TONE } from "../lib.mjs";
const A=[["amp",{model:0,gain:2}],["cab",{model:1}]];
export default { title:"Compressor, EQ, wah and volume", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Some pedals don't add distortion; they shape dynamics and tone. Compressor, EQ, wah and volume pedals are the tools that make a sound polished and expressive.", do:async a=>{ a.rig("funk"); await a.sleep(6500); await TONE.chord(a); a.rig(null); } } ]},
  { label:"Compressor", shot:"both", chord:null, steps:[
    { say:"A compressor evens out loud and soft notes, and adds sustain. It makes funk rhythms snappy and clean leads smooth. Listen without, then with.", do:async a=>{ await a.sleep(5500); a.rig(A); await TONE.lead(a); a.rig([["comp",{sustain:8,attack:2}],...A]); await TONE.lead(a); a.rig(null); } } ]},
  { label:"EQ", shot:"both", chord:null, steps:[
    { say:"An EQ boosts or cuts frequency bands. Cut the low mud, boost the mids to cut through a band, or scoop the mids for a heavy metal sound.", do:async a=>{ await a.sleep(6000); a.rig([["eq",{b100:-4,b300:0,b800:5,b2k:2,b5k:0}],...A]); await TONE.riff(a); a.rig([["eq",{b100:4,b300:0,b800:-7,b2k:0,b5k:4}],...A]); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Wah and volume", shot:"both", chord:null, steps:[
    { say:"A wah pedal sweeps a filter as you rock it, making the guitar say wah. Auto-wah does it automatically, following your playing. A volume pedal lets you fade notes in, like a violin.", do:async a=>{ await a.sleep(8000); a.rig([["wah",{auto:1,rate:2}],...A]); await TONE.chord(a); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Shape the dynamics", text:"Open the funk preset with wah and compressor. Switch each off and on while you play. Try the tone quiz. Continue when you're ready." } },
    { say:"Subtle tools, big difference. They're the polish on your sound." } ]}
 ]};
