/* Lesson h-6: three notes per string (humbucker). */
import { tips, SC, down } from "../lib.mjs";
export default { title:"Three notes per string", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Rock and metal players use three-notes-per-string scales for fast, even runs. The regular pattern suits alternate picking and legato, and with a humbucker's sustain it sounds smooth and powerful.", do:async a=>{ a.rig("rock"); await a.sleep(7000); await a.seq(SC.Am3nps,200,4); a.rig(null); } } ]},
  { label:"The pattern", shot:"fret", chord:null, steps:[
    { say:"Each string has three notes, so the picking is always down, up, down, then up, down, up on the next string. The pattern repeats perfectly.", do:async a=>{ a.rig("crunch"); await a.sleep(6500); await a.seq(SC.Am3nps.slice(0,9),120,4); a.rig(null); } } ]},
  { label:"Legato", shot:"fret", chord:null, steps:[
    { say:"For a smooth, flowing sound, pick only the first note on each string, and hammer on the other two. That's legato. Listen.", do:async a=>{ a.rig("rock"); await a.sleep(5500); for(const st of [6,5,4]){ const n=SC.Am3nps.filter(x=>x[0]===st); await a.moveFinger(n[0][2]-1,st,n[0][1],200); a.pluck(st); await a.sleep(160); for(let k=1;k<n.length;k++){ await a.hammer(st, n[k-1][1], n[k][1], n[k-1][2], n[k][2]); } } a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("3 notes per string",["Same picking pattern on every string","Legato: pick once, hammer two","Mute idle strings with both hands","Raise the tempo 4 bpm at a time"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Run the scale", text:"Play the A minor 3-notes-per-string pattern with alternate picking at 70, then with legato. Continue when you're ready." } },
    { say:"Speed comes from relaxed, efficient motion. Keep it clean, and it will come.", do:async a=>{ a.rig("rock"); await a.seq(down(SC.Am3nps).slice(0,9),220,4); a.rig(null); } } ]}
 ]};
