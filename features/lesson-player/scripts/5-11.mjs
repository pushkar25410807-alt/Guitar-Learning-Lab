/* Lesson 5-11: progressions with a backing track. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat="D-DU-UDU")=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); await a.pattern(pat,90,1,8); };
export default { title:"Progressions with a backing track", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Playing with a backing track is the closest thing to playing in a band. You'll learn to keep time, change on the beat, and listen while you play. Let's take the most famous progression: one, five, six, four.", do:async a=>{ await a.sleep(8000); for(const n of ["G","D","Em","C"]) await bar(a,n); } } ]},
  { label:"Changing on time", shot:"fret", pip:true, chord:null, steps:[
    { say:"The rule is simple: the new chord must land exactly on beat one. To make that happen, start moving on the last upstroke of the bar, and let those last strums be open strings. Nobody will notice.", do:async a=>{ await a.sleep(9000); for(const n of ["G","D"]) await bar(a,n); } },
    { say:"If a change is too hard, simplify: strum only on beat one of each bar, then add more strums as it gets easier.", do:async a=>{ await a.sleep(5000); for(const n of ["Em","C"]){ const c=CHD[n]; await a.shape(c[0],c[1],300); await a.pattern("D-------",90,1,8); } } } ]},
  { label:"In another key", shot:"neck", chord:null, steps:[
    { say:"The same progression in C major is C, G, A minor, F. Same numbers, different chords. Practising one progression in several keys teaches your ear and your hands the pattern.", do:async a=>{ await a.sleep(7000); for(const n of ["C","G","Am","F"]) await bar(a,n); await a.clear(); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Playing along",["Land the new chord on beat 1","Start moving on the last upstroke","Simplify the strum if needed","Never stop: skip a chord, not the beat","Same numbers, many keys"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play with the band", text:"Open the progression builder, choose I–V–vi–IV in G at 80, and strum along for two minutes. Then try it in C. Continue when you're ready." } },
    { say:"Keep going even when you slip. The band never stops, and neither do you.", do:async a=>{ for(const n of ["G","D","Em","C"]) await bar(a,n,"D-D-D-D-"); await a.clear(); } } ]}
 ]};
