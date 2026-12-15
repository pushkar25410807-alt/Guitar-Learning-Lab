/* Lesson t-13: build your own sound. */
import { tips, TONE } from "../lib.mjs";
export default { title:"Build your own sound", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Now you know every link in the chain, it's time to build your own sound. Start simple, listen carefully, and change one thing at a time.", do:async a=>{ a.rig("crunch"); await a.sleep(6000); await TONE.lead(a); a.rig(null); } } ]},
  { label:"A method", shot:"face", chord:null, steps:[
    { say:"Start with the amp: get a good clean sound first, with no pedals. Then add drive if the music needs it. Then a little reverb or delay for space. Then, only if it helps, modulation. Play a real song as you adjust, not just single notes.", do:async a=>{ a.board(tips("Build a sound",["1 · Clean amp, no pedals","2 · Add drive if needed","3 · Space: reverb or delay","4 · Modulation, only if it helps","5 · Test with a real song","6 · Save it as a preset"])); await a.sleep(15000); a.board(""); } } ]},
  { label:"Two presets", shot:"both", chord:null, steps:[
    { say:"Most players need only two or three sounds: a clean one, a crunchy rhythm, and a lead with a bit more gain and delay. Here's an example of each.", do:async a=>{ await a.sleep(6000); a.rig([["comp",{sustain:4}],["amp",{model:0,gain:2}],["cab",{model:1}],["reverb",{size:2,mix:3}]]); await TONE.chord(a); a.rig([["overdrive",{drive:4}],["amp",{model:1,gain:5}],["cab",{model:2}]]); await TONE.riff(a); a.rig([["overdrive",{drive:6}],["amp",{model:1,gain:6,mid:7}],["cab",{model:2}],["delay",{time:380,fb:3,mix:3}],["reverb",{size:2,mix:3}]]); await TONE.lead(a); await a.sleep(1200); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Your presets", text:"Open My rig and build a clean sound and a crunchy one, then save each as your own preset. Continue when you're ready." } },
    { say:"Your sound is part of your identity as a musician. Enjoy shaping it." } ]}
 ]};
