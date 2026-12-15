/* Bass b6-6: Bollywood bass styles. */
import { tips, bline } from "../lib.mjs";
export default { title:"Bollywood bass styles", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Film-song bass has changed over the decades: from the walking, jazzy lines of the golden era, to the disco octaves of the eighties, to the deep synth-like grooves of today. Let's hear each style.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); a.rig(null); } } ]},
  { label:"Golden era", shot:"both", chord:null, steps:[
    { say:"Golden-era songs often used upright bass or bass guitar with walking lines and root–fifth patterns, gentle and swinging.", do:async a=>{ a.rig("bassdi"); await a.sleep(5500); await bline(a,[[3,3,2],[4,3,2],[3,3,2],[4,3,2],[3,0],[4,0],[3,2,2],[3,3,2]],120,1,1); a.rig(null); } } ]},
  { label:"Disco era", shot:"both", chord:null, steps:[
    { say:"The disco era brought bouncing octaves in eighth notes, with funky slides. Pure dance energy.", do:async a=>{ a.rig("bassfunk"); await a.sleep(5000); for(const [s,f] of [[3,0],[3,0],[4,3],[4,5]]) await bline(a,[[s,f,1],[s-2,f+2,4],[s,f,1],[s-2,f+2,4]],250,1,Math.max(0,f-1)); a.rig(null); } } ]},
  { label:"Modern", shot:"both", chord:null, steps:[
    { say:"Modern film songs favour deep, sustained, synth-like bass: long notes, few of them, sitting low and warm under the mix. Sometimes just one note a bar.", do:async a=>{ a.rig("bassdub"); await a.sleep(6500); for(const [s,f] of [[3,0],[4,1],[4,3],[4,3]]){ a.pluckAt(s,f*100,0.7); await a.sleep(a.beat(90)*2); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Three styles", text:"Over Am–F–C–G, play a golden-era root–fifth line, a disco octave line, and a modern long-note line. Continue when you're ready." } },
    { say:"Know the styles, and you'll always play the right part for the song." } ]}
 ]};
