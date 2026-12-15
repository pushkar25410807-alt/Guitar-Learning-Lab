/* Bass b2-6: first slap and pop. */
import { tips } from "../lib.mjs";
const slap=async(a,s,v=0.7)=>{ a.pluck(s,v); a.deadNote(s); await a.sleep(10); };
export default { title:"First slap and pop", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Slap bass is the explosive, percussive sound of funk and disco. The thumb slaps the low strings, and the fingers pop the high strings. It's great fun, and it starts simply.", do:async a=>{ a.rig("bassfunk"); await a.sleep(7500); for(let i=0;i<2;i++){ await slap(a,4); await a.sleep(220); await slap(a,4); await a.sleep(220); a.pluck(2,0.75); await a.sleep(220); a.deadNote(4); await a.sleep(220); } a.rig(null); } } ]},
  { label:"The thumb", shot:"pick", chord:null, steps:[
    { say:"Make a loose fist with the thumb pointing up. Rotate the forearm, like turning a doorknob, so the side of the thumb strikes the E string at the end of the neck, and bounces straight off. It's a slap, not a push.", do:async a=>{ a.rig("bassfunk"); await a.sleep(10000); for(let i=0;i<4;i++){ await slap(a,4); await a.sleep(450); } a.rig(null); } } ]},
  { label:"The pop", shot:"pick", chord:null, steps:[
    { say:"Hook the index finger under the D or G string, and pull it away from the body, letting it snap back against the frets. That's the pop.", do:async a=>{ a.rig("bassfunk"); await a.sleep(7500); for(let i=0;i<3;i++){ a.pluck(1,0.8); await a.sleep(500); } a.rig(null); } } ]},
  { label:"Together", shot:"both", chord:null, steps:[
    { say:"Combine them: slap on E, pop the octave on D. Thumb, pop, thumb, pop. Start slowly, it's a rotation of the forearm, back and forth.", do:async a=>{ a.rig("bassfunk"); await a.sleep(6500); for(let i=0;i<4;i++){ await slap(a,4); await a.sleep(250); a.pluck(2,0.8); await a.sleep(250); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Slap and pop", text:"Slap the open E four times, then pop the G string four times. Then alternate slap and pop at 60. Continue when you're ready." } },
    { say:"Funky! Keep it loose and bouncy.", do:async a=>{ a.rig("bassfunk"); for(let i=0;i<4;i++){ await slap(a,4); await a.sleep(220); a.pluck(2,0.8); await a.sleep(220); } a.rig(null); } } ]}
 ]};
