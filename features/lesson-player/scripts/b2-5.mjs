/* Bass b2-5: dead notes and ghost notes. */
import { tips, bline } from "../lib.mjs";
export default { title:"Dead notes and ghost notes", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Dead notes are percussive thuds with no pitch, made by plucking a string that's muted by the fretting hand. They add rhythm and groove between real notes, like a drummer's ghost notes.", do:async a=>{ a.rig("bassfunk"); await a.sleep(8000); for(let i=0;i<2;i++){ await bline(a,[[4,0]],200,1,0); a.deadNote(4); await a.sleep(150); a.deadNote(4); await a.sleep(150); await bline(a,[[3,3,2]],200,1,2); a.deadNote(3); await a.sleep(150); } a.rig(null); } } ]},
  { label:"Making the sound", shot:"fret", chord:null, steps:[
    { say:"Lay the fretting fingers lightly across the string, without pressing it down to the frets. Then pluck. You'll hear a short click or thud. Too much pressure, and you'll hear a pitch.", do:async a=>{ await a.sleep(9000); for(let i=0;i<4;i++){ a.deadNote(3); await a.sleep(300); } } } ]},
  { label:"In a groove", shot:"both", chord:null, steps:[
    { say:"Add dead notes between the real notes of a line, and it suddenly grooves. Listen to a line without, then with.", do:async a=>{ a.rig("bassfunk"); await a.sleep(5000); await bline(a,[[4,0],[4,0],[4,3,2],[3,0]],120,1,0); await a.sleep(300); for(const [s,f] of [[4,0],[0,0],[4,0],[0,0],[4,3],[0,0],[3,0],[0,0]]){ if(s) await bline(a,[[s,f,f?2:0]],240,1,0); else { a.deadNote(4); await a.sleep(a.beat(240)); } } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Ghost it", text:"Play a simple root line on E and add dead notes in the gaps, in eighth notes at 80. Continue when you're ready." } },
    { say:"Those little thuds are where the groove lives.", do:async a=>{ a.rig("bassfunk"); for(let i=0;i<2;i++){ await bline(a,[[4,0]],200,1,0); a.deadNote(4); await a.sleep(150); await bline(a,[[4,3,2]],200,1,2); a.deadNote(4); await a.sleep(150); } a.rig(null); } } ]}
 ]};
