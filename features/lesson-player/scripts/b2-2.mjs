/* Bass b2-2: raking and string crossing. */
import { tips, bline } from "../lib.mjs";
export default { title:"Raking and string crossing", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Moving between strings smoothly is where many bassists stumble. Two tricks help: raking, using the same finger when moving to a lower-pitched, thinner string, and careful finger choice when crossing.", do:async a=>{ await a.sleep(8000); await bline(a,[[4,0],[3,0],[2,0],[1,0],[2,0],[3,0]],160,1,0); } } ]},
  { label:"Crossing upwards", shot:"pick", chord:null, steps:[
    { say:"When moving from a lower string to a higher one, like E to A to D to G, the finger that just played can rake through, falling onto the next string and plucking it in one motion. It's efficient and smooth.", do:async a=>{ await a.sleep(10000); await bline(a,[[4,0],[3,0],[2,0],[1,0]],100,1,0); } } ]},
  { label:"Crossing downwards", shot:"pick", chord:null, steps:[
    { say:"Going back down, from G to E, keep alternating, and lead with the finger that's naturally closer. Practise the pattern slowly until your fingers choose automatically.", do:async a=>{ await a.sleep(8000); await bline(a,[[1,0],[2,0],[3,0],[4,0]],100,1,0); } } ]},
  { label:"An exercise", shot:"both", chord:null, steps:[
    { say:"Try this: root, fifth and octave patterns across strings. It's a real bass-line shape, and great crossing practice.", do:async a=>{ a.rig("bassdi"); await a.sleep(5000); for(let i=0;i<2;i++) await bline(a,[[3,3,2],[2,5,4],[1,5,4],[2,5,4]],140,1,2); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Cross smoothly", text:"Play open strings E-A-D-G-D-A, raking up and alternating down, at 80. Then play the root–fifth–octave shape. Continue when you're ready." } },
    { say:"Smooth crossings make your lines flow.", do:async a=>{ await bline(a,[[4,0],[3,0],[2,0],[1,0],[2,0],[3,0],[4,0]],170,1,0); } } ]}
 ]};
