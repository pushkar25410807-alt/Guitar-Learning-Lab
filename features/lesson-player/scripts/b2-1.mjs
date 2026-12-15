/* Bass b2-1: two-finger alternation. */
import { tips, bline } from "../lib.mjs";
const run=async(a,s,n,bpm)=>{ for(let i=0;i<n;i++){ a.pluck(s,0.55); await a.sleep(a.beat(bpm)); } };
export default { title:"Two-finger alternation", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Alternating index and middle fingers is the core plucking technique on bass. Done well, it's even, fast and effortless, like walking: left, right, left, right.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await run(a,3,16,200); a.rig(null); } } ]},
  { label:"The motion", shot:"pick", chord:null, steps:[
    { say:"Pluck with the index, letting it come to rest on the next string. Then the middle finger plucks while the index recovers. Strict alternation: never the same finger twice in a row.", do:async a=>{ await a.sleep(8000); await run(a,3,8,80); } },
    { say:"Listen for evenness. If one finger is louder, slow down and match them. Many bassists find the middle finger is stronger at first." } ]},
  { label:"Building speed", shot:"pick", chord:null, steps:[
    { say:"Use the metronome. Quarter notes at sixty, then eighth notes, then triplets, then sixteenths. Raise the tempo only when every note is even.", do:async a=>{ await a.sleep(7500); for(const [n,bpm] of [[4,60],[8,120],[12,180],[16,240]]) await run(a,4,n,bpm); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Alternation",["i · m · i · m, never repeat","Rest stroke onto the next string","Match the volume of both fingers","Keep the hand relaxed","Speed comes last"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Alternate", text:"With the metronome at 80, play eighth notes on the open A string with strict alternation for one minute. Then try the E string. Continue when you're ready." } },
    { say:"Smooth alternation is the engine of your bass playing.", do:async a=>{ a.rig("bassdi"); await bline(a,[[4,0],[4,0],[4,0],[4,0],[3,0],[3,0],[3,0],[3,0]],200,1,0); a.rig(null); } } ]}
 ]};
