/* Bass b4-2: octaves and fifths. */
import { tips, bline } from "../lib.mjs";
export default { title:"Octaves and fifths", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Two shapes are the bass player's best friends: the octave and the fifth. With the root, they make countless classic bass lines, from disco to rock to film songs.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); for(let i=0;i<2;i++) await bline(a,[[3,3,1],[1,5,4],[3,3,1],[1,5,4],[4,3,1],[2,5,4],[4,3,1],[2,5,4]],200,1,2); a.rig(null); } } ]},
  { label:"The octave", shot:"fret", pip:true, chord:null, steps:[
    { say:"From any root on the E or A string, the octave is two strings up and two frets higher. Root with the first finger, octave with the fourth.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,[[3,3,1],[1,5,4],[4,5,1],[2,7,4]],80,1,2); a.rig(null); } } ]},
  { label:"The fifth", shot:"fret", pip:true, chord:null, steps:[
    { say:"The fifth is one string up and two frets higher. It sounds strong and supportive under both major and minor chords. And the fifth below the root is on the same fret, one string down.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await bline(a,[[3,3,1],[2,5,3],[3,3,1],[4,3,1]],80,1,2); a.rig(null); } } ]},
  { label:"Root, fifth, octave", shot:"both", chord:null, steps:[
    { say:"Put them together: root, fifth, octave, fifth. Move the shape to each chord's root, and you have a full line.", do:async a=>{ a.rig("bassdi"); await a.sleep(5000); for(const [s,f] of [[3,3],[4,3],[3,0],[4,1]]){ const r=f; await bline(a,[[s,f,1],[s-1,f+2,3],[s-2,f+2,4],[s-1,f+2,3]],160,1,Math.max(0,f-1)); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Octaves and fifths", text:"Play root–fifth–octave–fifth over C, G, A and F, at 80. Continue when you're ready." } },
    { say:"Simple shapes, endless grooves.", do:async a=>{ a.rig("bassdi"); await bline(a,[[3,3,1],[1,5,4],[3,3,1],[1,5,4]],200,1,2); a.rig(null); } } ]}
 ]};
