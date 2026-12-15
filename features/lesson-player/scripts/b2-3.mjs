/* Bass b2-3: playing with a pick. */
import { tips, bline } from "../lib.mjs";
export default { title:"Playing with a pick", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Many rock and punk bassists play with a pick. It gives a brighter, punchier attack, and makes fast eighth-note lines easy to keep even.", do:async a=>{ a.rig("bassrock"); await a.sleep(6500); await bline(a,Array(8).fill([4,0]).concat(Array(8).fill([3,0])),220,1,0); a.rig(null); } } ]},
  { label:"Holding the pick", shot:"pick", chord:null, steps:[
    { say:"Use a medium or heavy pick. Hold it between the thumb and the side of the index finger, with just the tip showing. Pick from the wrist, not the whole arm." } ]},
  { label:"Down and alternate", shot:"pick", chord:null, steps:[
    { say:"All downstrokes give a driving, aggressive sound, great for rock at medium tempos. Alternate picking, down up down up, is better for faster lines.", do:async a=>{ a.rig("bassrock"); await a.sleep(7000); await bline(a,Array(8).fill([4,0]),180,1,0); await a.sleep(300); await bline(a,Array(8).fill([3,0]),240,1,0); a.rig(null); } } ]},
  { label:"Palm muting", shot:"pick", chord:null, steps:[
    { say:"Rest the side of your picking hand lightly on the strings near the bridge for a short, thumpy, muted sound. It's a classic for pop and rock.", do:async a=>{ a.rig("bassrock"); await a.sleep(6000); for(let i=0;i<8;i++){ a.palmNote(4); await a.sleep(200); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Pick it", text:"With a pick, play eighth notes on E with downstrokes at 100, then alternate picking at 130. Try palm muting. Continue when you're ready." } },
    { say:"Fingers or pick: both are valid. Use whichever suits the song.", do:async a=>{ a.rig("bassrock"); await bline(a,[[4,0],[4,0],[4,3,4],[4,3,4],[4,5,1],[4,5,1],[4,3,4],[4,3,4]],220,1,0); a.rig(null); } } ]}
 ]};
