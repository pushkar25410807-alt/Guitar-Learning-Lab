/* Bass b5-3: root-fifth and root-octave lines. */
import { tips, bline } from "../lib.mjs";
const R=[[3,3],[4,3],[3,0],[4,1]];
export default { title:"Root–fifth and root–octave lines", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Root and fifth is the bass line of country, folk and many bhajans. Root and octave is the bouncing sound of disco and dance music. Both are simple, and powerful.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); for(const [s,f] of R) await bline(a,[[s,f,1],[s-1,f+2,3]],120,1,Math.max(0,f-1)); a.rig(null); } } ]},
  { label:"Root–fifth", shot:"fret", pip:true, chord:null, steps:[
    { say:"Play the root on beat one, and the fifth on beat three. Or the fifth below, on the same fret on the next string down, for a deeper sound. Two-beat feel: boom, chick, boom, chick.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); for(const [s,f] of R){ await bline(a,[[s,f,1]],60,1,Math.max(0,f-1)); await bline(a,[[s===4?3:s+1, s===4?f+2:f, s===4?3:1]],60,1,Math.max(0,f-1)); } a.rig(null); } } ]},
  { label:"Root–octave", shot:"fret", pip:true, chord:null, steps:[
    { say:"For disco, play eighth notes alternating root and octave: low, high, low, high. Keep the octave short and bouncy.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); for(const [s,f] of R) await bline(a,[[s,f,1],[s-2,f+2,4],[s,f,1],[s-2,f+2,4]],240,1,Math.max(0,f-1)); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Two classics", text:"Play root–fifth on beats 1 and 3, then root–octave eighths, over C–G–A–F. Continue when you're ready." } },
    { say:"With these two patterns, you can play along with almost anything.", do:async a=>{ a.rig("bassdi"); for(const [s,f] of R) await bline(a,[[s,f,1],[s-2,f+2,4],[s,f,1],[s-2,f+2,4]],260,1,Math.max(0,f-1)); a.rig(null); } } ]}
 ]};
