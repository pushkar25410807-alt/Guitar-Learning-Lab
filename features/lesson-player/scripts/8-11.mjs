/* Lesson 8-11: dictation. */
import { tips, score, N } from "../lib.mjs";
const P1=[N("C5"),N("D5"),N("E5"),N("C5")], P2=[N("E5"),N("D5"),N("C5"),N("G4")];
export default { title:"Dictation: writing down what you hear", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Dictation means hearing a melody and writing it down. It joins your ear and your reading together. Start with short phrases of four notes." } ]},
  { label:"Step by step", shot:"face", chord:null, steps:[
    { say:"Listen to this phrase. First, find the rhythm: here, four even notes. Then the shape: up, up, down. Then the first note, compared with home. Then fill in the rest.", do:async a=>{ await a.sleep(3000); await a.playScore(P1,90); await a.sleep(9000); await a.playScore(P1,90); } },
    { say:"Here it is written: C, D, E, C.", do:async a=>{ a.score(score({notes:P1,label:"Phrase 1"})); await a.sleep(2000); await a.playScore(P1,90); } } ]},
  { label:"Another", shot:"face", chord:null, steps:[
    { say:"Try this one. Sing it back, work out the shape, then write it down.", do:async a=>{ a.board(""); await a.sleep(3000); await a.playScore(P2,90); await a.sleep(5000); await a.playScore(P2,90); await a.sleep(1500); a.score(score({notes:P2,label:"Phrase 2: E D C G"})); await a.playScore(P2,90); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Dictation",["Rhythm first","Shape: up, down, same?","First note against home","Steps or leaps?","Check by playing it back"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Melodic dictation", text:"Open Melodic dictation and write down five 4-note phrases. Continue when you're ready." } },
    { say:"Each phrase you write strengthens the bridge between ear and page." } ]}
 ]};
