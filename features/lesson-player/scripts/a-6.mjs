/* Lesson a-6: unplugged Bollywood accompaniment. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat,bpm=90)=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); await a.pattern(pat,bpm,1,8,{click:false}); };
export default { title:"Unplugged Bollywood accompaniment", minutes:7, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"An unplugged film song on one acoustic guitar: the kind of thing everyone gathers around. Let's put together a full, warm accompaniment with keherwa strumming, a capo for the singer, and little fills.", do:async a=>{ await a.sleep(8000); for(const n of ["Am","G","F","G"]) await bar(a,n,"D-DUxUDU"); } } ]},
  { label:"Keherwa strum", shot:"pick", chord:null, steps:[
    { say:"Keherwa is an eight-beat taal. On the guitar, a common version is: down, down up, chuck, up down up. The chuck, a muted slap, gives it the beat of the dholak.", do:async a=>{ await a.sleep(9000); for(const n of ["G","G"]) await bar(a,n,"D-DUxUDU",80); } } ]},
  { label:"Set the capo", shot:"neck", chord:null, steps:[
    { say:"First, find the singer's scale and set the capo. Then use easy shapes like G, C, D and E minor, or A minor, F and G.", do:async a=>{ a.fretMark([2]); await a.sleep(6000); a.fretMark(null); } } ]},
  { label:"Dynamics and fills", shot:"both", chord:null, steps:[
    { say:"In the mukhda, keep it light: fewer strums, maybe just down strokes. In the antara, open up. Between lines, add a short fill: a hammer-on or a bass run into the next chord.", do:async a=>{ await a.sleep(9000); await bar(a,"Am","D---D---"); await bar(a,"G","D-DUxUDU"); await a.clear(200); await a.seq([[6,3,2],[5,0],[5,2,2]],110,0); await bar(a,"C","D-DUxUDU"); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ await a.clear(); a.board(tips("Unplugged",["Capo to the singer's Sa","Keherwa: D DU x UDU","Light in the mukhda, full in the antara","Fills between lines","Keep steady; the room follows you"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Unplugged", text:"Set the capo to a singer's scale, play the keherwa strum over Am–G–F–G, and add one fill. Continue when you're ready." } },
    { say:"Now you're ready for the next jam session. Have fun.", do:async a=>{ for(const n of ["Am","G"]) await bar(a,n,"D-DUxUDU"); await a.clear(); } } ]}
 ]};
