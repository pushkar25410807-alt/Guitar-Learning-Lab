/* Lesson a-5: bass runs between chords. */
import { tips, prog } from "../lib.mjs";
export default { title:"Bass runs between chords", minutes:6, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"A bass run is a short walk of single notes on the low strings that leads from one chord to the next. It's what makes country and folk strumming sound so complete.", do:async a=>{ await a.sleep(6500); await prog(a,["G"],{strums:2}); await a.seq([[5,0],[5,2,2]],120,0); await prog(a,["C"],{strums:2}); } } ]},
  { label:"G to C", shot:"fret", pip:true, chord:null, steps:[
    { say:"From G to C, walk up: G, A, B, and land on C. Play G on the sixth string, then the open fifth string, A, then B at the second fret, and the C chord arrives on the next beat.", do:async a=>{ await a.sleep(8000); await prog(a,["G"],{strums:2,gap:300}); await a.clear(300); await a.seq([[6,3,2],[5,0],[5,2,2]],100,0); await prog(a,["C"],{strums:2,gap:300}); } } ]},
  { label:"C to A minor", shot:"fret", chord:null, steps:[
    { say:"From C to A minor, walk down: C, B, A. The bass falls into the new chord.", do:async a=>{ await a.sleep(5000); await prog(a,["C"],{strums:2,gap:300}); await a.clear(300); await a.seq([[5,3,3],[5,2,2],[5,0]],100,0); await prog(a,["Am"],{strums:2,gap:300}); } },
    { say:"And from G to E minor, walk G, F sharp, E.", do:async a=>{ await a.sleep(3000); await a.seq([[6,3,2],[6,2,1],[6,0]],100,0); await prog(a,["Em"],{strums:2,gap:300}); await a.clear(); } } ]},
  { label:"Timing", shot:"wide", chord:null, steps:[
    { say:"The run replaces the strums of the last beat or two of the bar. The new chord still lands on beat one. Count out loud until it feels natural.", do:async a=>{ a.board(tips("Bass runs",["G → C: G A B → C","C → Am: C B A → Am","G → Em: G F♯ E → Em","Run on the last beats; chord on beat 1"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Walk the bass", text:"Play G–A–B into C and C–B–A into Am in time over a progression. Continue when you're ready." } },
    { say:"Bass runs make one guitar sound like a whole band. Have fun with them.", do:async a=>{ await prog(a,["G"],{strums:1}); await a.clear(200); await a.seq([[6,3,2],[5,0],[5,2,2]],110,0); await prog(a,["C"],{strums:1}); await a.clear(); } } ]}
 ]};
