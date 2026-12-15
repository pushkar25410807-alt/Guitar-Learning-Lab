/* Lesson c-2: free stroke and rest stroke in detail. */
import { tips } from "../lib.mjs";
export default { title:"Free stroke and rest stroke", minutes:7, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Now let's build both strokes properly, the foundation of all classical playing. A good stroke gives a round, warm tone, even on a simple open string.", do:async a=>{ await a.posture("classical",10); await a.sleep(5500); a.pluck(1,0.6); } } ]},
  { label:"Preparation", shot:"pick", chord:null, steps:[
    { say:"Every stroke begins with preparation: the fingertip touches the string before it plucks. Place, then press slightly into the string, then release. Place, press, release.", do:async a=>{ await a.sleep(7000); for(let k=0;k<4;k++){ a.pluck(2,0.55); await a.sleep(700); } } },
    { say:"Preparing the finger gives you control and accuracy, and it keeps the hand quiet and relaxed." } ]},
  { label:"Rest stroke", shot:"pick", chord:null, steps:[
    { say:"For the rest stroke, the finger pushes through the string toward the soundboard, and lands on the next string. Use it for single melody notes you want to sing out. Alternate i and m: index, middle, index, middle.", do:async a=>{ await a.sleep(8000); for(let k=0;k<8;k++){ a.click(0,k%4===0); a.pluck(1,0.7); await a.sleep(a.beat(80)); } } },
    { say:"Keep the two fingers equal in volume and tone. Record yourself, and listen for any difference between i and m." } ]},
  { label:"Free stroke", shot:"pick", chord:null, steps:[
    { say:"For the free stroke, the finger plucks slightly outward and passes over the next string, curling into the palm. It's lighter, and lets neighbouring strings keep ringing.", do:async a=>{ await a.sleep(6500); for(let k=0;k<8;k++){ a.click(0,k%4===0); a.pluck(k%2?2:1,0.45); await a.sleep(a.beat(80)); } } },
    { say:"Use free strokes for arpeggios and chords, where the notes should blend together." } ]},
  { label:"A short study", shot:"both", chord:null, steps:[
    { say:"Here's a short study. The melody on the first string uses rest strokes, and the accompaniment uses free strokes.", do:async a=>{ await a.sleep(5000); for(const m of [0,1,3,1]){ a.pluck(5,0.5); await a.sleep(200); await a.seq([[1,m]],140); a.pluck(3,0.35); await a.sleep(250); a.pluck(2,0.35); await a.sleep(250); } } },
    { say:"", do:async a=>{ a.board(tips("Strokes",["Prepare: place, press, release","Rest stroke: through to the next string, melody","Free stroke: over the next string, arpeggios","Alternate i and m; never the same finger twice"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Practise both strokes", text:"Play 8 rest strokes on string 1 alternating i and m, then 8 free strokes across strings 2 and 1. Listen for an even tone. Continue when you're ready." } },
    { say:"Beautiful. Next, arpeggio patterns with p, i, m and a.", do:async a=>{ await a.sleep(2000); await a.posture("normal",1200); } } ]}
 ]};
