/* Lesson a-3: fingerpicking on steel strings. */
import { tips } from "../lib.mjs";
const C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], Am=[[-1,0,2,2,1,0],[0,0,2,3,1,0]], F=[[-1,-1,3,2,1,1],[0,0,3,2,1,1]];
const pat=async(a,b1,b2,bpm=84)=>{ const e=a.beat(bpm*2); const seq=[[b1,1],[null,3],[b2,2],[null,1],[b1,3],[null,2],[b2,1],[null,3]]; for(const [b,t] of seq){ if(b) a.pluck(b,0.6); if(t) a.pluck(t,0.42); await a.sleep(e); } };
export default { title:"Fingerpicking on steel strings", minutes:7, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Fingerpicking on a steel-string acoustic has a bright, sparkling sound, heard on countless singer-songwriter records. Steel strings feel different from nylon, so let's adapt the technique.", do:async a=>{ await a.shape(...C,10); await a.sleep(6500); await pat(a,5,4,92); } } ]},
  { label:"Nails or flesh", shot:"pick", chord:null, steps:[
    { say:"Steel strings wear down fingernails quickly. Many players pluck with the flesh of the fingertip for a warm sound, and some use a thumb pick for a stronger bass." },
    { say:"Pluck a little more firmly than on nylon, and let the thumb rest briefly on the next string after each bass note, which keeps the bass punchy." } ]},
  { label:"A pattern", shot:"pick", chord:"C", steps:[
    { say:"Here's a pattern that mixes Travis picking with a melody on top: the thumb alternates bass strings, while the fingers pinch and fill. Slowly first.", do:async a=>{ await a.shape(...C,10); await a.sleep(6000); await pat(a,5,4,66); await pat(a,5,4,66); } },
    { say:"When the thumb and a finger play together, it's called a pinch. It gives the pattern its shape." } ]},
  { label:"A progression", shot:"both", chord:null, steps:[
    { say:"Through C, G, A minor and F. For the F, a small four-string shape keeps it easy: the first finger flattens across the top two strings at the first fret.", do:async a=>{ await a.sleep(6500); for(const [sh,b1,b2] of [[C,5,4],[G,6,4],[Am,5,4],[F,4,3]]){ await a.shape(...sh,360); await pat(a,b1,b2,84); } } },
    { say:"", do:async a=>{ a.board(tips("Steel-string fingerpicking",["Flesh or a thumb pick on steel","Thumb alternates two bass strings","Pinch: thumb and finger together","Pluck firmly; let the bass punch"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Fingerpick", text:"Hold C and play the pattern slowly until it flows. Then add G, A minor and F. Continue when you're ready." } },
    { say:"Once this pattern is in your hands, you can use it on almost any song. Enjoy it.", do:async a=>{ await a.shape(...C,400); await pat(a,5,4,96); } } ]}
 ]};
