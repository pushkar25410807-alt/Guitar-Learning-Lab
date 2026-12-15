/* Lesson s-5: country and hybrid picking. */
import { tips, CHD } from "../lib.mjs";
const travis=async(a,n,b1,b2,bpm=100,bars=1)=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); const e=a.beat(bpm)/2; for(let r=0;r<bars;r++){ a.pluck(b1,0.5); await a.sleep(e); a.pluck(2,0.42); await a.sleep(e); a.pluck(b2,0.45); await a.sleep(e); a.pluck(3,0.42); await a.sleep(e); a.pluck(b1,0.5); a.pluck(1,0.4); await a.sleep(e); a.pluck(2,0.42); await a.sleep(e); a.pluck(b2,0.45); await a.sleep(e); a.pluck(3,0.4); await a.sleep(e); } };
export default { title:"Country and hybrid picking", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Country guitar on a bright single-coil electric has a snappy, sparkling sound. The secret is hybrid picking: the pick and the fingers together, so you can play bass notes and treble notes at the same time.", do:async a=>{ a.rig("natural"); a.pickup("bridge"); await a.sleep(8000); await travis(a,"C",5,4,110,2); } } ]},
  { label:"Hybrid grip", shot:"pick", chord:null, steps:[
    { say:"Hold the pick normally between thumb and index finger. The middle and ring fingers, m and a, hang free above the high strings. The pick takes the bass strings, and the fingers pluck the top strings.", do:async a=>{ await a.sleep(8000); await a.shape(CHD.G[0],CHD.G[1],300); for(let i=0;i<3;i++){ a.pluck(6,0.5); await a.sleep(300); a.pluck(2,0.45); a.pluck(1,0.4); await a.sleep(300); } } } ]},
  { label:"Travis pattern", shot:"pick", pip:true, chord:null, steps:[
    { say:"The classic pattern: the pick alternates bass notes, root then another string, like a steady bass player. In between, the fingers pluck the higher strings. Start with the bass alone, then add the fingers.", do:async a=>{ await a.sleep(8000); await a.shape(CHD.C[0],CHD.C[1],300); const e=a.beat(90); for(let i=0;i<4;i++){ a.pluck(i%2?4:5,0.5); await a.sleep(e); } await travis(a,"C",5,4,90,2); } } ]},
  { label:"Chicken picking", shot:"fret", chord:null, steps:[
    { say:"Country leads use snappy fingered notes, and muted clucks. Pull a string with the middle finger so it snaps against the frets, and you get that bright, popping chicken-pickin' sound.", do:async a=>{ await a.sleep(8000); for(const [s,f] of [[3,2],[3,4],[2,3],[2,5]]){ await a.seq([[s,f,2]],200,1); a.deadNote(s); await a.sleep(150); } } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Country picking",["Pick on bass strings, m and a on top","Steady alternating bass","Fingers snap the strings","Bridge pickup, clean and bright","Start slow, keep the bass steady"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hybrid picking", text:"Hold C. Play the alternating bass with the pick, then add m and a on the top strings, in time at 70. Continue when you're ready." } },
    { say:"Keep that bass steady, and the rest will start to bounce.", do:async a=>{ await travis(a,"G",6,4,110,2); await a.clear(); a.rig(null); a.pickup(null); } } ]}
 ]};
