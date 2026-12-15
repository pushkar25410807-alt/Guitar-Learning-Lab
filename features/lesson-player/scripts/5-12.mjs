/* Lesson 5-12: Bollywood progressions. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat="D-DU-UDU",bpm=88)=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); await a.pattern(pat,bpm,1,8); };
export default { title:"Bollywood progressions", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Film songs use some progressions again and again. Learn these patterns, and you'll be able to play along with a huge number of songs, and work out new ones by ear.", do:async a=>{ await a.sleep(6000); for(const n of ["Am","G","F","G"]) await bar(a,n); } } ]},
  { label:"The romantic minor", shot:"neck", chord:null, steps:[
    { say:"The minor ballad: A minor, G, F, G. It's moody and romantic, and countless film ballads are built on it or something close.", do:async a=>{ await a.sleep(6000); for(const n of ["Am","G","F","G"]) await bar(a,n,"D--UDU-U",76); } },
    { say:"Its cousin: A minor, F, C, G. It sounds hopeful within the sadness.", do:async a=>{ await a.sleep(4000); for(const n of ["Am","F","C","G"]) await bar(a,n,"D--UDU-U",76); } } ]},
  { label:"The bright major", shot:"neck", chord:null, steps:[
    { say:"For happy songs: G, E minor, C, D, sometimes called the fifties progression. And G, D, E minor, C for anthems.", do:async a=>{ await a.sleep(6500); for(const n of ["G","Em","C","D"]) await bar(a,n,"D-DU-UDU",96); } } ]},
  { label:"The bhajan and folk feel", shot:"neck", chord:null, steps:[
    { say:"Devotional and folk songs often stay on one chord and use just the four and five: G, C, G, D, G. With a dadra or keherwa strum, it sounds instantly familiar.", do:async a=>{ await a.sleep(7500); for(const n of ["G","C","G","D"]) await bar(a,n,"D-UD-U",90); await a.clear(); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Film progressions",["Am – G – F – G · romantic minor","Am – F – C – G · hopeful minor","G – Em – C – D · happy, classic","G – C – G – D · folk and bhajan","Use a capo to match the singer"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Two film progressions", text:"Open the strumming library with progressions. Play two of these progressions with a matching strum, and hum a tune over them. Continue when you're ready." } },
    { say:"Now listen to your favourite songs. You'll start hearing these progressions everywhere.", do:async a=>{ for(const n of ["Am","G","F","G"]) await bar(a,n,"D--UDU-U",80); await a.clear(); } } ]}
 ]};
