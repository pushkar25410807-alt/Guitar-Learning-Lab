/* Bass b6-3: funk 16ths and ghost notes. */
import { tips } from "../lib.mjs";
const funk=async(a,bpm=95,bars=1)=>{ const s=a.beat(bpm)/4; const P="R-xRx-o-R-xr-xo-"; for(let b=0;b<bars;b++) for(const c of P){ if(c==="R") a.pluckAt(4,0,0.7); else if(c==="r") a.pluckAt(4,300,0.6); else if(c==="o") a.pluckAt(2,200,0.6); else if(c==="x") a.deadNote(4); await a.sleep(s); } };
export default { title:"Funk 16ths and ghost notes", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Funk bass is built on sixteenth notes: four per beat. Not all of them are played, but the hand feels every one. Real notes, ghost notes and rests make a tight, syncopated groove.", do:async a=>{ a.rig("bassfunk"); await a.sleep(8000); await funk(a,95,2); a.rig(null); } } ]},
  { label:"Counting sixteenths", shot:"face", chord:null, steps:[
    { say:"Count one e and a, two e and a, three e and a, four e and a. Tap your foot on the numbers. Funk lines often land on the e or the a, the off-beats within each beat.", do:async a=>{ await a.sleep(6000); const s=a.beat(80)/4; for(let i=0;i<16;i++){ a.click(0,i%4===0); await a.sleep(s); } } } ]},
  { label:"Ghost notes", shot:"both", chord:null, steps:[
    { say:"Fill the gaps between real notes with muted ghost notes. Listen slowly: root, ghost, root, octave, ghost.", do:async a=>{ a.rig("bassfunk"); await a.sleep(5000); await funk(a,60,1); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Funk",["Feel all 16ths: 1 e & a","Real notes on the 1, always","Ghost notes in the gaps","Short, punchy notes","Lock with the hi-hat and snare"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Get funky", text:"At 70, play the funk line slowly with ghost notes, counting sixteenths out loud. Then raise the tempo. Continue when you're ready." } },
    { say:"On the one! That's where funk lives.", do:async a=>{ a.rig("bassfunk"); await funk(a,100,2); a.rig(null); } } ]}
 ]};
