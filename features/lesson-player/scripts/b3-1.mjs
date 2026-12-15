/* Bass b3-1: ledger lines above and below. */
import { tips, bscore, NB } from "../lib.mjs";
const LO=[NB("E2"),NB("D2"),NB("C2"),NB("B1")], HI=[NB("A3"),NB("B3"),NB("C4")];
export default { title:"Ledger lines above and below", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Bass notes often go below or above the staff. Short extra lines, called ledger lines, extend the staff. Learning the common ones means you'll never stall on the lowest notes of a line.", do:async a=>{ a.score(bscore({notes:[...LO,...HI],label:"Below and above the staff"})); await a.sleep(8000); } } ]},
  { label:"Below", shot:"face", chord:null, steps:[
    { say:"The space under the bottom line is F. The first ledger line below is E, your open E string. Below that, D sits under the first ledger line, C is on the second ledger line, and B on the five-string is under it.", do:async a=>{ a.score(bscore({notes:LO,label:"E D C B below the staff"})); await a.sleep(11000); await a.playScore(LO,80); } } ]},
  { label:"Above", shot:"face", chord:null, steps:[
    { say:"Above the staff: the top line is A, the space above is B, and the first ledger line above is middle C. You'll meet these in melodic bass lines and solos.", do:async a=>{ a.score(bscore({notes:HI,label:"A B C at the top"})); await a.sleep(9000); await a.playScore(HI,80); } } ]},
  { label:"Count the lines", shot:"face", chord:null, steps:[
    { say:"Tip: count ledger lines from the staff, line, space, line. And remember landmarks: one ledger line below is E, one above is middle C.", do:async a=>{ a.board(tips("Ledger lines",["1 below · E (open E)","2 below · C","Space below · F","Top line · A","1 above · middle C"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Ledger notes", text:"In the bass clef trainer, enable ledger lines and name twenty notes. Continue when you're ready." } },
    { say:"Low notes are your home. Now you can read them all.", do:async a=>{ a.score(bscore({notes:[...LO,...HI],label:"Below and above"})); await a.playScore([...LO,...HI],110); } } ]}
 ]};
