/* Bass b1-1: notes in the bass clef. */
import { tips, bscore, NB } from "../lib.mjs";
const LINES=["G2","B2","D3","F3","A3"].map(p=>NB(p)), SPACES=["A2","C3","E3","G3"].map(p=>NB(p));
export default { title:"Notes in the bass clef", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Bass music is written in the bass clef, also called the F clef. Its two dots sit either side of the F line. Learning to read it opens up every bass part ever written.", do:async a=>{ a.score(bscore({notes:[NB("F2"),NB("F3","h")],label:"The F clef: dots around the F line"})); await a.sleep(9000); } } ]},
  { label:"The lines", shot:"face", chord:null, steps:[
    { say:"The five lines, from bottom to top, are G, B, D, F, A. A memory trick: Good Boys Do Fine Always.", do:async a=>{ a.score(bscore({notes:LINES,label:"Lines: G B D F A"})); await a.sleep(6000); await a.playScore(LINES,80); } } ]},
  { label:"The spaces", shot:"face", chord:null, steps:[
    { say:"The four spaces, from bottom to top, are A, C, E, G. All Cows Eat Grass.", do:async a=>{ a.score(bscore({notes:SPACES,label:"Spaces: A C E G"})); await a.sleep(5000); await a.playScore(SPACES,80); } } ]},
  { label:"Below the staff", shot:"face", chord:null, steps:[
    { say:"The open E string, the lowest note on a four-string bass, sits below the staff. F is the space just under the bottom line, and E is on the first ledger line below. Bass music sounds an octave lower than written, just like guitar music.", do:async a=>{ a.score(bscore({notes:[NB("E2"),NB("F2"),NB("G2"),NB("A2")],label:"E F G A from the open E string"})); await a.sleep(10000); await a.playScore([NB("E2"),NB("F2"),NB("G2"),NB("A2")],80); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Name the notes", text:"Open the bass clef note trainer and name twenty notes. Say Good Boys Do Fine Always and All Cows Eat Grass as you go. Continue when you're ready." } },
    { say:"Reading is a superpower. A few minutes a day, and it'll come naturally.", do:async a=>{ a.score(bscore({notes:[...LINES,...SPACES],label:"Lines and spaces"})); await a.playScore([...LINES,...SPACES],110); } } ]}
 ]};
