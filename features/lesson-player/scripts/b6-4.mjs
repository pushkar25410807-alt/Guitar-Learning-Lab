/* Bass b6-4: reggae and Latin feel. */
import { tips } from "../lib.mjs";
const reggae=async(a,bpm=76,bars=2)=>{ const e=a.beat(bpm)/2; const P=[null,null,[4,0],null,[3,0],[3,0],[4,3],null]; for(let b=0;b<bars;b++) for(const n of P){ if(n) a.pluckAt(n[0],n[1]*100,0.65); await a.sleep(e); } };
const tumbao=async(a,bpm=100,bars=2)=>{ const e=a.beat(bpm)/2; const P=[null,null,null,[3,0],null,null,[4,5],null]; for(let b=0;b<bars;b++) for(const n of P){ if(n) a.pluckAt(n[0],n[1]*100,0.65); await a.sleep(e); } };
export default { title:"Reggae and Latin feel", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Reggae and Latin music give the bass a starring role, with deep tones and rhythms that leave the downbeat open. They feel very different from rock.", do:async a=>{ a.rig("bassdub"); await a.sleep(6500); await reggae(a); a.rig(null); } } ]},
  { label:"Reggae", shot:"both", chord:null, steps:[
    { say:"Reggae bass is deep and round, played near the neck with a soft touch. It often leaves beat one empty, the famous one drop, and plays melodic phrases that are as catchy as the vocal.", do:async a=>{ a.rig("bassdub"); await a.sleep(9000); await reggae(a,72,2); a.rig(null); } } ]},
  { label:"Latin tumbao", shot:"both", chord:null, steps:[
    { say:"In Latin music, the tumbao pattern anticipates: the bass plays on the and of two, and on beat four, tied into the next bar. It floats over the clave rhythm and pushes the band forward.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await tumbao(a,100,3); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Feel",["Reggae: deep tone, one drop, melodic","Latin: and-of-2 and beat 4, tied","Leave the downbeat open","Lock with the percussion"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Feel it", text:"Choose the dub preset and play a reggae line leaving beat 1 empty. Then try the tumbao rhythm at 90. Continue when you're ready." } },
    { say:"Different feels open new worlds. Enjoy them.", do:async a=>{ a.rig("bassdub"); await reggae(a); a.rig(null); } } ]}
 ]};
