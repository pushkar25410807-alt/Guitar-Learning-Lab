/* Bass b7-4: fills and transitions. */
import { tips, bline } from "../lib.mjs";
export default { title:"Fills and transitions", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"A fill is a short phrase at the end of a section that leads into the next. Bass fills tell the band and the listener: something new is coming. They should be short, tasteful and in time.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[3,0],[3,0],[3,0],[3,0],[3,0],[3,0],[4,5,1],[4,7,3],[3,5,1],[3,7,3],[2,5,1],[2,7,3],[3,3,2]],200,1,4); a.rig(null); } } ]},
  { label:"Where", shot:"face", chord:null, steps:[
    { say:"Fills usually come in the last beat or two of a four or eight-bar section: before a chorus, before a bridge, or at the end of a verse. Watch the drummer: if they're filling, you might keep it simple, so you don't collide." } ]},
  { label:"Types", shot:"fret", pip:true, chord:null, steps:[
    { say:"A walk up the scale to the next root. An octave jump. A quick pentatonic run. Or simply a pause, a dramatic silence before the downbeat.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await bline(a,[[4,3,2],[4,5,4],[3,2,1],[3,3,2]],180,1,1); await a.sleep(500); await bline(a,[[3,0],[1,2,4],[3,0]],180,1,1); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Fill it", text:"Play an eight-bar root line and add a one-beat fill at the end of bar 8, leading back to the start. Try three types. Continue when you're ready." } },
    { say:"A good fill is like a wink: brief, but noticed." } ]}
 ]};
