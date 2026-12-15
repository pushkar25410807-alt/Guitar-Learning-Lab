/* Bass b5-5: walking bass basics. */
import { tips, bline } from "../lib.mjs";
const W=[[3,3,2],[2,2,1],[2,5,4],[2,2,1],[2,3,2],[3,3,2],[3,5,4],[2,2,1],[4,3,2],[4,5,4],[3,2,1],[3,4,3],[3,3,2],[3,3,2],[4,3,2],[4,4,3]];
export default { title:"Walking bass basics", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Walking bass moves in steady quarter notes, one per beat, walking from chord to chord. It's the heartbeat of jazz, swing and blues.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); await bline(a,W,140,1,1); a.rig(null); } } ]},
  { label:"The recipe", shot:"face", chord:null, steps:[
    { say:"A simple recipe for each bar: beat one, the root. Beats two and three, chord tones or scale notes. Beat four, an approach note leading to the next root.", do:async a=>{ a.board(tips("Walking recipe",["Beat 1 · root","Beats 2–3 · chord tones or scale","Beat 4 · approach to the next root","Steady quarter notes, legato","Swing feel: lean on 2 and 4"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"A walk", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a walk over C, F, G, C. Listen for the root on each beat one, and how beat four leads you in.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,W,100,1,1); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Walk", text:"Using the recipe, walk over C–F–G–C at 80, one note per beat. Continue when you're ready." } },
    { say:"Keep walking: it's a skill that grows for a lifetime.", do:async a=>{ a.rig("bassdi"); await bline(a,W,150,1,1); a.rig(null); } } ]}
 ]};
