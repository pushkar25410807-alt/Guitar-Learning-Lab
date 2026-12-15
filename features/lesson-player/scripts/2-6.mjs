/* Lesson 2-6: Keherwa and Dadra strums. */
import { tips } from "../lib.mjs";
const G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], D=[[-1,-1,0,2,3,2],[0,0,0,1,3,2]];
export default { title:"Keherwa and Dadra strums", minutes:8,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Most Hindi film songs ride on two rhythms from the tabla: Keherwa, in eight beats, and Dadra, in six. Learn these two strums and you can accompany a huge number of songs.", do:async a=>{ await a.shape(...G,10); await a.sleep(6500); await a.pattern("D-DUxUDU",92,2); } } ]},
  { label:"Keherwa", shot:"pick", chord:"G", steps:[
    { say:"Keherwa is eight beats: dha ge na ti, na ka dhi na. Think of it as one bar of four, counted in eighth notes. Its feel is a gentle sway.", do:async a=>{ await a.shape(...G,10); await a.sleep(7000); } },
    { say:"A classic guitar Keherwa: down, then down up, a chuck, up, then down up. One, two and, three, and four and. Listen with the click.", do:async a=>{ await a.sleep(6500); await a.pattern("D-DUxUDU",80,4); } },
    { say:"The chuck on beat three is like the tabla's khali, the lighter part of the cycle. It gives the rhythm its lilt." } ]},
  { label:"Keherwa with chords", shot:"both", chord:null, steps:[
    { say:"Here it is with G, E minor, C and D, one bar each. This progression and this strum fit countless songs.", do:async a=>{ await a.sleep(4500); for(let r=0;r<2;r++) for(const sh of [G,Em,C,D]){ await a.shape(...sh,360); await a.pattern("D-DUxUDU",88,1); } } } ]},
  { label:"Dadra", shot:"pick", chord:"Em", steps:[
    { say:"Dadra is six beats: dha dhi na, dha ti na. It's a lilting three-plus-three, like a waltz that sways. Count: one two three, four five six.", do:async a=>{ await a.shape(...Em,10); await a.sleep(7500); } },
    { say:"A simple guitar Dadra: down, down up, down up, on the first three, then the same on the second three. Accent beat one, and a little on beat four.", do:async a=>{ await a.sleep(6000); await a.pattern("DDUDUDDUDU".slice(0,6),76,4,6); } },
    { say:"Here it is again with chords: E minor and A minor, in six.", shot:"both", do:async a=>{ await a.sleep(3500); for(let r=0;r<2;r++) for(const sh of [Em,[[-1,0,2,2,1,0],[0,0,2,3,1,0]]]){ await a.shape(...sh,360); await a.pattern("DDUDDU",80,2,6); } } } ]},
  { label:"Feel it", shot:"wide", chord:null, steps:[
    { say:"The best way to feel these rhythms is to strum along with a tabla. In the app, the Strumming library has both patterns with a tabla loop, and you can slow them down.", do:async a=>{ a.board(tips("Indian rhythms",["Keherwa: 8 beats, dha ge na ti | na ka dhi na","Guitar: D · DU · chuck U · DU","Dadra: 6 beats, dha dhi na | dha ti na","Guitar: D DU | D DU, accent 1"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Keherwa and Dadra", text:"Play Keherwa on G for four bars, then Dadra on E minor. Use the Strumming library's tabla loop if you can. Continue when you're ready." } },
    { say:"With these two strums, you can already accompany a singer on many film songs. Next, fingerstyle with p, i, m and a.", do:async a=>{ await a.shape(...G,400); await a.sleep(2500); await a.pattern("D-DUxUDU",92,1); } } ]}
 ]};
