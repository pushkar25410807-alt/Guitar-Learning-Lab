/* Lesson j-3: comping and swing feel. */
import { tips, CHD } from "../lib.mjs";
const stab=async(a,n,hits,bpm=120)=>{ const c=CHD[n]; await a.shape(c[0],c[1],200); const e=a.beat(bpm)/3; for(const h of hits){ if(h===1){ await a.chordStrum(true); await a.sleep(e*1.2); } else await a.sleep(e*1.2+ (h===0?0:0)); } };
export default { title:"Comping and swing feel", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Comping means accompanying, and complementing, a soloist or singer. Jazz comping is rhythmic, short and conversational. And it all sits on the swing feel.", do:async a=>{ a.pickup("neck"); await a.sleep(7000); for(const n of ["Dm7j","G7j","Cmaj7j"]){ await stab(a,n,[1,0,0,0,0,1,0,0,1,0,0,0]); } } } ]},
  { label:"Swing eighths", shot:"face", chord:null, steps:[
    { say:"In swing, eighth notes aren't even. The first of each pair is longer, and the second shorter, like a triplet with the middle note missing: daa-ba, daa-ba. Listen to straight, then swung.", do:async a=>{ await a.sleep(9000); const b=a.beat(120); for(let i=0;i<8;i++){ a.click(0,i%2===0); await a.sleep(b/2); } await a.sleep(400); for(let i=0;i<8;i++){ a.click(0,i%2===0); await a.sleep(i%2===0? b*2/3 : b/3); } } } ]},
  { label:"Freddie Green", shot:"pick", chord:null, steps:[
    { say:"The classic big-band style plays four short, even strums per bar, with the accent on two and four. Lift the fretting fingers slightly after each strum, so the chord is short.", do:async a=>{ await a.sleep(8000); for(const n of ["Dm7j","G7j"]){ const c=CHD[n]; await a.shape(c[0],c[1],200); await a.pattern("D-D-D-D-",130,1,8); } } } ]},
  { label:"Charleston", shot:"pick", chord:null, steps:[
    { say:"The Charleston rhythm: a stab on beat one, and another on the and of two. It's the most common comping rhythm in jazz. Short, crisp, and leaving space.", do:async a=>{ await a.sleep(7000); for(const n of ["Dm7j","G7j","Cmaj7j","Cmaj7j"]) await stab(a,n,[1,0,0,0,0,1,0,0,0,0,0,0]); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ await a.clear(); a.board(tips("Comping",["Swing: long-short eighths","Accent 2 and 4","Short stabs; lift the fingers","Charleston: 1 and the and of 2","Leave space for the soloist"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Comp", text:"Open the Charleston comping pattern and play short stabs on 1 and the and of 2 over Dm7–G7–Cmaj7. Continue when you're ready." } },
    { say:"Listen to the band, and leave space. That's the heart of comping.", do:async a=>{ for(const n of ["Dm7j","G7j","Cmaj7j"]) await stab(a,n,[1,0,0,0,0,1,0,0,0,0,0,0]); await a.clear(); a.pickup(null); } } ]}
 ]};
