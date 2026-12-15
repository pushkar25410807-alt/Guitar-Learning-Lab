/* Lesson 2-8: Travis picking. */
import { tips } from "../lib.mjs";
const C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], Am=[[-1,0,2,2,1,0],[0,0,2,3,1,0]];
const travis=async(a,b1,b2,bpm=80)=>{ const e=a.beat(bpm*2); for(let k=0;k<8;k++){ const bass=k%4===0? b1 : k%4===2? b2 : null; if(k%2===0) a.pluck(k===0||k===4? b1 : (k===2||k===6? b2 : b1),0.6); if(k===1||k===5) a.pluck(1,0.45); if(k===3) a.pluck(2,0.45); if(k===7) a.pluck(3,0.45); await a.sleep(e); } };
export default { title:"Travis picking", minutes:8,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Travis picking, named after the country guitarist Merle Travis, uses the thumb as a steady drummer, alternating between two bass strings, while the fingers add notes in between. It sounds like two guitarists at once.", do:async a=>{ await a.shape(...C,10); await a.sleep(8000); for(let r=0;r<2;r++) await travis(a,5,4,88); } } ]},
  { label:"The thumb", shot:"pick", chord:"C", steps:[
    { say:"First, the thumb alone. On C, it alternates between the fifth string and the fourth string, on every beat: five, four, five, four. Keep it steady as a clock.", do:async a=>{ await a.shape(...C,10); await a.sleep(6500); for(let k=0;k<8;k++){ a.click(0,k%4===0); a.pluck(k%2?4:5,0.6); await a.sleep(a.beat(80)); } } },
    { say:"This thumb pattern must become automatic. Practise it for a minute or two on its own, until you can do it without thinking." } ]},
  { label:"Adding fingers", shot:"pick", chord:"C", steps:[
    { say:"Now add the fingers, in between the thumb notes, on the ands. Middle finger on the first string after beat one, index on the second string after beat two.", do:async a=>{ await a.sleep(6500); for(let r=0;r<2;r++) await travis(a,5,4,70); } },
    { say:"Go slowly. The thumb never changes; the fingers just fill the gaps." } ]},
  { label:"Chord changes", shot:"both", chord:null, steps:[
    { say:"On G, the thumb alternates between the sixth and fourth strings. On A minor, fifth and fourth. Listen to C, A minor, G and back to C.", do:async a=>{ await a.sleep(6000); for(const [sh,b1,b2] of [[C,5,4],[Am,5,4],[G,6,4],[C,5,4]]){ await a.shape(...sh,360); await travis(a,b1,b2,84); } } },
    { say:"", do:async a=>{ a.board(tips("Travis picking",["Thumb alternates two bass strings on every beat","Fingers play between, on the 'ands'","C and Am: strings 5–4 · G: 6–4","Learn the thumb alone first"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Travis picking", text:"Play the alternating thumb on C for a minute at 60, then add the fingers. Change to G when it's steady. Continue when you're ready." } },
    { say:"Take your time with this one. It can take a few weeks, and it's worth every minute.", do:async a=>{ await a.shape(...C,400); await travis(a,5,4,96); } } ]}
 ]};
