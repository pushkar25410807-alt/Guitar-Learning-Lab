/* Lesson s-6: vintage film and surf tones. */
import { tips, CHD } from "../lib.mjs";
export default { title:"Vintage film and surf tones", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Old film songs and surf music have a magical guitar sound: clean, bright single-coils, lots of spring reverb, tremolo and a touch of echo. Let's build that tone and play in its style.", do:async a=>{ a.rig("hawaiian"); a.pickup("bridge"); await a.sleep(7000); await a.seq([[1,0],[1,3,3],[1,5,4],[1,3,3],[2,5,4],[2,3,2]],150,2); await a.vibrato(2,3,2,0.3,1200); } } ]},
  { label:"Building the tone", shot:"wide", chord:null, steps:[
    { say:"Start clean, with no distortion. Choose the bridge or middle pickup for sparkle. Add spring reverb generously, a slow tremolo for that wobble, and a short slapback echo.", do:async a=>{ a.board(tips("Vintage tone",["Clean amp, no gain","Bridge or middle pickup","Spring reverb: generous","Tremolo: slow and gentle","Slapback echo: short"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Surf picking", shot:"pick", chord:null, steps:[
    { say:"Surf guitar uses fast tremolo picking on single notes: rapid down-up strokes on one note, gliding along the low strings like a wave.", do:async a=>{ a.rig("hawaiian"); await a.sleep(6000); for(const f of [0,2,3,5,3,2]){ if(f>0) await a.moveFinger(1,6,f,120); for(let k=0;k<6;k++){ a.pluck(6,0.42); await a.sleep(55); } } } } ]},
  { label:"Film melody style", shot:"fret", chord:null, steps:[
    { say:"For the film-song style, play the melody on the higher strings with slides into notes, gentle vibrato, and let the reverb carry each note.", do:async a=>{ await a.sleep(5500); await a.slide(2,3,5,3); await a.seq([[2,3,1],[1,0]],120,0); await a.vibrato(1,3,3,0.3,1500); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Vintage tone", text:"Open My rig and choose the Hawaiian preset. Play a simple film melody with slides and vibrato, then some tremolo picking on the low E. Continue when you're ready." } },
    { say:"That sound takes you straight back to the golden age. Enjoy it.", do:async a=>{ await a.vibrato(1,3,3,0.3,1500); a.rig(null); a.pickup(null); } } ]}
 ]};
