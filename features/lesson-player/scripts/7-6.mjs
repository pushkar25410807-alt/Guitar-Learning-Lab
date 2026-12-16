/* Lesson 7-6: rehearse from letter B. */
import { tips, CHD } from "../lib.mjs";
import { Gs } from "../rd.mjs";
const PART=()=>{ const A=Gs("G4 B4 D5 B4 C5 A4 F#4 A4 G4w"), B=Gs("E5 D5 C5 B4 A4 B4 C5 D5 G4w"), C=Gs("D5 D5 E5 E5 D5h B4h G4w"); [A,B,C].forEach(x=>x.forEach(n=>{ if(n.p==="F#4") n.acc=false; })); B[0].ch="Em"; B[4].ch="Am"; B[8].ch="G"; A[0].ch="G"; A[4].ch="C"; A[6].ch="D"; C[0].ch="D"; C[2].ch="C"; C[4].ch="G"; return [{mark:"A"},...A,{bar:"||"},{mark:"B"},...B,{bar:"||"},{mark:"C"},...C]; };
const bar=async(a,n,pat="D-DU-UDU",bpm=96)=>{ const c=CHD[n]; await a.shape(c[0],c[1],200); await a.pattern(pat,bpm,1,8,{click:false}); };
export default { title:"Rehearse from letter B", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"In rehearsal, the leader says: let's take it from letter B, bar four. Everyone must find the spot and start together, instantly. It's a key professional skill, and you can practise it." } ]},
  { label:"Rehearsal marks", shot:"face", chord:null, steps:[
    { say:"Rehearsal marks are the boxed letters A, B, C in the score, usually at the start of each section. Bar numbers often appear at the start of each line. Count bars from the letter or the number to find your place quickly.", do:async a=>{ a.board(tips("Finding the spot",["Boxed letters mark sections","Bar numbers start each line","Count bars from the nearest mark","Check the chord and the key there","Wait for the count-in"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Find letter B", shot:"face", chord:null, steps:[
    { say:"Here's a short part with three sections, A, B and C. The leader calls: from letter B. Find the box with B, look at its first note and chord, Em, and get ready. Then come in after the count.",
      do:async a=>{ const n=PART(); a.mus({key:1,notes:n,label:"Letters A, B, C"}); await a.sleep(8000); const from=n.findIndex(x=>x.mark==="B"); for(let k=0;k<4;k++){ a.click(0,k===0); await a.sleep(a.beat(100)); } await a.playScore(n.map((x,i)=>i<from? Object.assign({},x,{p:undefined}) : x),100); } },
    { say:"And now, from letter C. Eyes to the C box, first chord D, count, and in.",
      do:async a=>{ const n=PART(); a.mus({key:1,notes:n,label:"From letter C"}); await a.sleep(4000); const from=n.findIndex(x=>x.mark==="C"); for(let k=0;k<4;k++){ a.click(0,k===0); await a.sleep(a.beat(100)); } await a.playScore(n.map((x,i)=>i<from? Object.assign({},x,{p:undefined}) : x),100); } } ]},
  { label:"Starting cold", shot:"neck", chord:null, steps:[
    { say:"Starting in the middle is hard because there's no run-up. Before the count-in, look at the first chord, put your fingers on it, and hear the tempo in your head. Then come in confidently on one.", do:async a=>{ await a.sleep(9000); await a.shape(CHD.C[0],CHD.C[1],600); for(let i=0;i<4;i++){ a.click(0,i===0); await a.sleep(a.beat(96)); } await bar(a,"C"); await bar(a,"D"); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"From letter B", text:"Open Rehearse with the band. Start from letter B: find it, place your first chord, and come in on the count. Continue when you're ready." } },
    { say:"Fast, confident starts make you a musician every band wants." } ]}
 ]};
