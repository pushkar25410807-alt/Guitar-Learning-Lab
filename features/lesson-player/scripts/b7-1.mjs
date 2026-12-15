/* Bass b7-1: locking with the kick and the tabla. */
import { tips } from "../lib.mjs";
const lock=async(a,bpm,kick,line)=>{ const e=a.beat(bpm)/2; for(let i=0;i<kick.length;i++){ if(kick[i]==="K"){ a.deadNote(4); if(line[i]) a.pluckAt(line[i][0],line[i][1]*100,0.65); } if(i%4===2) a.click(0,false); await a.sleep(e); } };
export default { title:"Locking with the kick and the tabla", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"In a band, the bass and the kick drum, or the tabla's bass strokes, act as one instrument. When they lock, the band sounds huge. When they don't, it sounds messy, however good the notes.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await lock(a,100,"K--K-K--K--K-K--",[[4,3],0,0,[4,3],0,[3,2],0,0,[4,5],0,0,[4,5],0,[3,0],0,0]); a.rig(null); } } ]},
  { label:"Learn the kick pattern", shot:"face", chord:null, steps:[
    { say:"First, learn the drummer's kick pattern: tap it with your foot or clap it. Then play your notes only where the kick plays. That's the simplest way to lock.", do:async a=>{ await a.sleep(8000); await lock(a,90,"K--K-K--K--K-K--",[]); } } ]},
  { label:"With the tabla", shot:"face", chord:null, steps:[
    { say:"With tabla, listen to the bayan, the bass drum, and its dha and ge strokes. Place your roots with them, and let the khali, the lighter part, breathe." } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Locking",["Learn the kick pattern","Notes on the kick","Watch the drummer's foot","Tabla: lock with dha and ge","Same length notes every time"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Lock in", text:"Open the band score, listen to the drum line, and play roots only where the kick plays. Continue when you're ready." } },
    { say:"Lock with the drums, and you'll never be out of a band." } ]}
 ]};
