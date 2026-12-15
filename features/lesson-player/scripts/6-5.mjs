/* Lesson 6-5: fading support - reading without names. */
import { tips, score, ODE1 } from "../lib.mjs";
const plain=ODE1.map(n=>Object.assign({},n,{lab:undefined}));
export default { title:"Fading support: reading without names", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Note names and tab are great training wheels. But to really read, you need to let them go. The app can fade them out gradually, so you rely more and more on the staff itself.", do:async a=>{ a.score(score({notes:ODE1.map(n=>Object.assign({},n,{lab:n.p.replace(/\d/,"")})),label:"With names"})); await a.sleep(9000); } } ]},
  { label:"Removing names", shot:"face", chord:null, steps:[
    { say:"Here's the same line without names. Read it by landmarks: the top line is F, the space above is G, the bottom line is E. Everything else is one step up or down from a landmark.", do:async a=>{ a.score(score({notes:plain,label:"Staff only"})); await a.sleep(10000); await a.playScore(plain,80); } } ]},
  { label:"Read by shape", shot:"face", chord:null, steps:[
    { say:"Good readers don't read note by note. They see the shape: up a step, repeated note, down a skip. Your fingers learn the same shapes. Look for patterns, and read a little ahead of where you're playing.", do:async a=>{ a.board(tips("Reading tips",["Use landmarks: F top line, E bottom line, G above","Read steps, skips and repeats","Keep your eyes a little ahead","Don't look at your hand","Easy music, every day"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Staff only", text:"Open a song and set the display to staff only. Play it slowly without names or tab. Continue when you're ready." } },
    { say:"Every time you read without help, the skill grows. Soon the names won't be needed at all.", do:async a=>{ a.score(score({notes:plain,label:"Staff only"})); await a.playScore(plain,92); } } ]}
 ]};
