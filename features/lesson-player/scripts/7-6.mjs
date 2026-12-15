/* Lesson 7-6: rehearse from letter B. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat="D-DU-UDU",bpm=96)=>{ const c=CHD[n]; await a.shape(c[0],c[1],200); await a.pattern(pat,bpm,1,8,{click:false}); };
export default { title:"Rehearse from letter B", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"In rehearsal, the leader says: let's take it from letter B, bar four. Everyone must find the spot and start together, instantly. It's a key professional skill, and you can practise it." } ]},
  { label:"Rehearsal marks", shot:"face", chord:null, steps:[
    { say:"Rehearsal marks are the boxed letters A, B, C in the score, usually at the start of each section. Bar numbers often appear at the start of each line. Count bars from the letter or the number to find your place quickly.", do:async a=>{ a.board(tips("Finding the spot",["Boxed letters mark sections","Bar numbers start each line","Count bars from the nearest mark","Check the chord and the key there","Wait for the count-in"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Starting cold", shot:"neck", chord:null, steps:[
    { say:"Starting in the middle is hard because there's no run-up. Before the count-in, look at the first chord, put your fingers on it, and hear the tempo in your head. Then come in confidently on one.", do:async a=>{ await a.sleep(9000); await a.shape(CHD.C[0],CHD.C[1],600); for(let i=0;i<4;i++){ a.click(0,i===0); await a.sleep(a.beat(96)); } await bar(a,"C"); await bar(a,"D"); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"From letter B", text:"Open Rehearse with the band. Start from letter B: find it, place your first chord, and come in on the count. Continue when you're ready." } },
    { say:"Fast, confident starts make you a musician every band wants." } ]}
 ]};
