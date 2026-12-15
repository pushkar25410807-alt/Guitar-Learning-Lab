/* Bass b1-7: your first bass line from notation. */
import { tips, bscore, NB } from "../lib.mjs";
const L1=[NB("C3"),NB("C3"),NB("C3"),NB("C3"),NB("G2"),NB("G2"),NB("G2"),NB("G2"),NB("A2"),NB("A2"),NB("A2"),NB("A2"),NB("F2"),NB("F2"),NB("G2"),NB("G2")];
const L2=[NB("C3","h"),NB("E3"),NB("G2"),NB("G2","h"),NB("B2"),NB("D3"),NB("A2","h"),NB("C3"),NB("E3"),NB("F2"),NB("A2"),NB("G2","h")];
export default { title:"Your first bass line from notation", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Time to read a real bass line. It's built on the roots of C, G, A minor and F, in quarter notes. Read along as you listen.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:L1,label:"Bass line 1"})); await a.sleep(6500); await a.playScore(L1,90); a.rig(null); } } ]},
  { label:"Slowly", shot:"fret", pip:true, chord:null, steps:[
    { say:"Now slowly, with the click. C on the A string, third fret; G on the E string, third fret; open A; F on the E string, first fret; and G to finish.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await a.playScore(L1,66,{click:true}); a.rig(null); } } ]},
  { label:"A moving line", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a version that moves more, adding chord notes after each root. Half notes last two beats. Watch the score and follow the fingers.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:L2,label:"Bass line 2"})); await a.sleep(7000); await a.playScore(L2,70,{click:true}); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading a line",["Clap the rhythm first","Name the notes, then play slowly","Look ahead to the next bar","Hold half notes for 2 full beats","Then play along at tempo"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read and play", text:"Open the first bass line in play-along. Play it slowly with the click, then at full speed. Continue when you're ready." } },
    { say:"You just read and played a real bass line. That's a big step.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:L2,label:"Bass line 2"})); await a.playScore(L2,90); a.rig(null); } } ]}
 ]};
