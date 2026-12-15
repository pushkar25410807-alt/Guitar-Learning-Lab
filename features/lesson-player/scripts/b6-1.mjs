/* Bass b6-1: playing in the pocket. */
import { tips, bline } from "../lib.mjs";
const kit=async(a,beats,bpm,line)=>{ const b=a.beat(bpm); for(let i=0;i<beats;i++){ a.click(0,i%2===0); if(i%2===1) a.deadNote(1); const n=line[i%line.length]; if(n) a.pluckAt(n[0],n[1]*100,0.6); await a.sleep(b); } };
export default { title:"Playing in the pocket", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The pocket is that magical feeling when the bass and drums lock together so tightly that the music feels effortless and irresistible. It's less about notes and more about time and feel.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await kit(a,16,96,[[4,0],null,[4,0],[3,0]]); a.rig(null); } } ]},
  { label:"Lock with the kick", shot:"face", chord:null, steps:[
    { say:"Listen to the kick drum, and play your notes exactly with it. When the kick plays, you play. When it rests, you leave space. The kick and bass should sound like one instrument." } ]},
  { label:"Note length", shot:"both", chord:null, steps:[
    { say:"In the pocket, the length of notes matters as much as their start. Short notes feel punchy and tight; long notes feel smooth and full. Listen to the same line, short then long.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); for(let i=0;i<4;i++){ a.pluckAt(4,0,0.6); await a.sleep(150); a.deadNote(4); await a.sleep(a.beat(96)-150); } for(let i=0;i<4;i++){ a.pluckAt(4,0,0.6); await a.sleep(a.beat(96)); } a.rig(null); } } ]},
  { label:"Ahead, on, behind", shot:"face", chord:null, steps:[
    { say:"You can play slightly ahead of the beat for urgency, right on it for precision, or slightly behind it for a laid-back, heavy feel. Great bassists choose deliberately.", do:async a=>{ a.board(tips("The pocket",["Lock with the kick","Note length = feel","Ahead · on · behind the beat","Leave space","Repeat a part with total consistency"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find the pocket", text:"Play a simple root line along with a drum loop for three minutes, matching the kick exactly. Try short notes, then long notes. Continue when you're ready." } },
    { say:"When the room starts nodding, you've found the pocket.", do:async a=>{ a.rig("bassdi"); await kit(a,16,100,[[4,0],null,[4,0],[3,0]]); a.rig(null); } } ]}
 ]};
