/* Bass b5-4: approach notes. */
import { tips, bline } from "../lib.mjs";
export default { title:"Approach notes", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"An approach note is a note just before a chord change that leads smoothly into the new root. It's what makes a bass line sound like it's going somewhere.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); await bline(a,[[3,3,2],[3,3,2],[3,3,2],[4,4,4],[3,0],[3,0],[3,0],[3,2,2],[3,3,2]],100,1,1); a.rig(null); } } ]},
  { label:"Chromatic approach", shot:"fret", pip:true, chord:null, steps:[
    { say:"The simplest: one fret below or above the next root, on the last beat. To get to A, play G sharp, or B flat, just before.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[3,3,2],[3,3,2],[3,3,2],[4,4,4],[3,0]],90,1,1); await a.sleep(300); await bline(a,[[3,3,2],[3,3,2],[3,3,2],[3,1,1],[3,0]],90,1,0); a.rig(null); } } ]},
  { label:"Scale approach", shot:"fret", chord:null, steps:[
    { say:"Or approach from a scale note: a step above or below the target. To get from C to F, walk C, D, E, F.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,[[3,3,2],[2,0],[2,2,2],[2,3,4]],90,1,1); a.rig(null); } } ]},
  { label:"Fifth approach", shot:"fret", chord:null, steps:[
    { say:"And the dominant approach: the fifth of the next chord, leading strongly into its root. It's the sound of a perfect cadence in miniature.", do:async a=>{ a.rig("bassdi"); await a.sleep(6500); await bline(a,[[4,3,2],[4,3,2],[4,3,2],[3,2,2],[4,0]],90,1,1); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Lead in", text:"Over C–Am–F–G, play roots on beats 1–3 and an approach note on beat 4 into each change. Continue when you're ready." } },
    { say:"Approach notes give your lines direction. Use them on purpose.", do:async a=>{ a.rig("bassdi"); await bline(a,[[3,3,2],[3,3,2],[3,3,2],[4,4,4],[3,0]],110,1,1); a.rig(null); } } ]}
 ]};
