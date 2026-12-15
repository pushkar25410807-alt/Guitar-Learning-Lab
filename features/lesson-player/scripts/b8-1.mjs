/* Bass b8-1: slap and pop in depth. */
import { tips } from "../lib.mjs";
const T=(a,s,c)=>{ a.pluckAt(s,c,0.75); a.deadNote(s); };
const groove=async(a,bpm=95,bars=2)=>{ const s=a.beat(bpm)/4; const P="T-tPT-hPT-tPTpH-"; for(let b=0;b<bars;b++) for(const c of P){ if(c==="T") T(a,4,0); else if(c==="t") a.deadNote(4); else if(c==="P") a.pluckAt(2,200,0.8); else if(c==="p") a.pluckAt(2,400,0.75); else if(c==="h") a.pluckAt(4,300,0.65); else if(c==="H") a.pluckAt(3,200,0.65); await a.sleep(s); } };
export default { title:"Slap and pop in depth", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Now let's take slap further: octave patterns, thumb ghost notes, hammer-ons and the double thumb. These turn simple slaps into real funk grooves.", do:async a=>{ a.rig("bassfunk"); await a.sleep(7000); await groove(a); a.rig(null); } } ]},
  { label:"Octave pattern", shot:"pick", chord:null, steps:[
    { say:"The basic slap groove: slap the root on E, pop the octave on D. Add muted thumb ghosts in between: slap, ghost, pop.", do:async a=>{ a.rig("bassfunk"); await a.sleep(7000); for(let i=0;i<4;i++){ T(a,4,0); await a.sleep(200); a.deadNote(4); await a.sleep(200); a.pluckAt(2,200,0.8); await a.sleep(200); } a.rig(null); } } ]},
  { label:"Hammer-ons", shot:"fret", chord:null, steps:[
    { say:"Slap a note, then hammer onto a higher fret with the fretting hand. It adds notes without more slaps, and sounds slinky.", do:async a=>{ a.rig("bassfunk"); await a.sleep(6000); for(let i=0;i<3;i++){ T(a,4,0); await a.sleep(140); a.pluckAt(4,300,0.6); await a.sleep(260); } a.rig(null); } } ]},
  { label:"Double thumb", shot:"pick", chord:null, steps:[
    { say:"The double thumb: the thumb slaps down through the string, then plucks it upwards on the way back, like a pick. Two notes for one motion. It's advanced, so practise it very slowly.", do:async a=>{ a.rig("bassfunk"); await a.sleep(9000); for(let i=0;i<8;i++){ T(a,i%2?3:4,0); await a.sleep(180); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Slap groove", text:"With the funk slap preset, play slap–ghost–pop at 70 for two minutes, then add a hammer-on. Continue when you're ready." } },
    { say:"Keep it loose, keep it in time, and keep it funky.", do:async a=>{ a.rig("bassfunk"); await groove(a,100,2); a.rig(null); } } ]}
 ]};
