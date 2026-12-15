/* Lesson c-7: rasgueado. */
import { tips, CHD } from "../lib.mjs";
const flick=async(a,n,gap=80)=>{ for(let k=0;k<n;k++){ await a.chordStrum(true); await a.sleep(gap); } };
export default { title:"Rasgueado", minutes:6, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Rasgueado is the fiery, rolling strum of flamenco. Instead of a pick, the fingers flick out one after another across the strings, creating a burst of rhythm.", do:async a=>{ await a.posture("classical",10); await a.shape(CHD.E[0],CHD.E[1],300); await a.sleep(6000); await flick(a,4,40); await a.sleep(400); await flick(a,4,40); } } ]},
  { label:"The flick", shot:"pick", chord:null, steps:[
    { say:"Curl the fingers into the palm, with the thumb resting on the sixth string for support. Then flick the little finger out, then ring, middle and index, one after another, striking the strings with the backs of the nails.", do:async a=>{ await a.sleep(9000); await flick(a,4,250); } },
    { say:"Start slowly, with four separate flicks. Then bring them closer together, until they make one rolling sound.", do:async a=>{ await a.sleep(4000); await flick(a,4,160); await a.sleep(400); await flick(a,4,80); await a.sleep(400); await flick(a,4,40); } } ]},
  { label:"In rhythm", shot:"both", chord:null, steps:[
    { say:"A classic rhythm: a four-finger roll, then a single index strum down and up. Try it on E and F, the flamenco sound.", do:async a=>{ await a.sleep(5500); for(const n of ["E","F","E"]){ await a.shape(CHD[n][0],CHD[n][1],250); await flick(a,4,40); await a.sleep(200); await a.chordStrum(true); await a.sleep(250); await a.chordStrum(false); await a.sleep(300); } } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Rasgueado",["Thumb anchored on string 6","Flick e · a · m · i outward","Strike with the nails","Slow and separate, then rolling","Relax between flicks"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Four flicks", text:"Hold E. Play four clear separate flicks, then roll them together. Try the rasgueado pattern in the strumming library. Continue when you're ready." } },
    { say:"Olé! Keep it relaxed, and the fire will come.", do:async a=>{ await flick(a,4,40); await a.chordStrum(true); await a.clear(); await a.posture("normal",1200); } } ]}
 ]};
