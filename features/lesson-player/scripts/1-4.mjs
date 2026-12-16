/* Lesson 1-4: low notes and ledger lines. */import { walk } from "../rd.mjs";
import { tips, score } from "../lib.mjs";
const N=(p,s,f,fi,d="q")=>({p,s,f,fi,d});
const S4=[N("D4",4,0),N("E4",4,2,2),N("F4",4,3,3)], S5=[N("A3",5,0),N("B3",5,2,2),N("C4",5,3,3)], S6=[N("E3",6,0),N("F3",6,1,1),N("G3",6,3,3)];
export default { title:"Low notes and ledger lines", minutes:10,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"The bass strings give the guitar its depth. In this lesson you'll learn the notes on strings four, five and six, and how to read notes that sit below the staff, on short extra lines called ledger lines.", do:async a=>{ await a.sleep(6000); await a.seq([[6,0],[6,1,1],[6,3,3],[5,0],[5,2,2],[5,3,3]],110); } } ]},
  { label:"Ledger lines", shot:"face", chord:null, steps:[
    { say:"When a note is too low for the staff, we add little ledger lines below it, as if the staff were extending downward. The note just below the bottom line is D, in the space under the staff.", do:async a=>{ a.score(score({notes:[{p:"E4",lab:"E"},{p:"D4",lab:"D"},{p:"C4",lab:"C"},{p:"B3",lab:"B"},{p:"A3",lab:"A"}],label:"Going below the staff"})); await a.sleep(9000); } },
    { say:"One ledger line below the staff is C. Below that, B, then A on the second ledger line. Keep going down the alphabet: each line or space is one more step lower.", do:async a=>{ await a.sleep(5000); await a.playScore([N("E4",4,2,2),N("D4",4,0),N("C4",5,3,3),N("B3",5,2,2),N("A3",5,0)],66); } } ]},
  { label:"String 4: D E F", shot:"fret", chord:null, steps:[
    { say:"String four, open, is D, the space just below the staff. Second fret, second finger, is E on the bottom line. Third fret, third finger, is F in the first space.", do:async a=>{ a.score(score({notes:S4,label:"D E F on string 4"})); await a.sleep(3500); for(const n of S4){ await a.playScore([n],50); await a.sleep(1100); } } } ]},
  { label:"String 5: A B C", shot:"fret", chord:null, steps:[
    { say:"String five, open, is A, on the second ledger line below. Second fret is B, just below the first ledger line. Third fret is C, on the first ledger line.", do:async a=>{ a.score(score({notes:S5,label:"A B C on string 5"})); await a.sleep(3500); for(const n of S5){ await a.playScore([n],50); await a.sleep(1100); } } } ]},
  { label:"String 6: E F G", shot:"fret", chord:null, steps:[
    { say:"And the thick low E string. Open, it's E, three ledger lines below the staff. First fret is F, and third fret is G.", do:async a=>{ a.score(score({notes:S6,label:"E F G on string 6"})); await a.sleep(3500); for(const n of S6){ await a.playScore([n],50); await a.sleep(1100); } } },
    { say:"Here's a shortcut: you don't need to count ledger lines every time. Remember that open low E has three ledger lines, open A has two, and C sits on one. Read the others as steps from those landmarks." } ]},
  { label:"All the way up", shot:"fret", pip:true, chord:null, steps:[
    { say:"Now you know every natural note in first position, from low E to high G. Two whole octaves and a bit. Listen to all of them, bottom to top.", do:async a=>{ const all=[...S6,...S5,...S4,N("G4",3,0),N("A4",3,2,2),N("B4",2,0),N("C5",2,1,1),N("D5",2,3,3),N("E5",1,0),N("F5",1,1,1),N("G5",1,3,3)]; a.score(score({notes:all,label:"Every natural note in first position"})); await a.sleep(6000); await a.playScore(all,104); } },
    { say:"And a little bass line to read. Take it slowly.", do:async a=>{ const t=[N("E3",6,0),N("G3",6,3,3),N("A3",5,0),N("C4",5,3,3),N("B3",5,2,2),N("A3",5,0),N("G3",6,3,3,"h"),N("E3",6,0,null,"w")]; a.score(score({notes:t,label:"A bass line"})); await a.sleep(2000); await a.playScore(t,76,{click:true}); } } ]},
  { label:"Read the bass line", shot:"fret", chord:null, steps:[
    { say:"Let's read that bass line note by note: where each low note sits below the staff, and where it's played. Then slowly, and at tempo.", do:async a=>{ const t=[N("E3",6,0),N("G3",6,3,3),N("A3",5,0),N("C4",5,3,3),N("B3",5,2,2),N("A3",5,0),N("G3",6,3,3,"h"),N("E3",6,0,null,"w")]; await walk(a,{notes:t,label:"A low bass line"},66,{tempo:96}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read low notes", text:"Play E F G on string 6, A B C on string 5 and D E F on string 4, saying each name. Then read the bass line slowly. Continue when you're ready." } },
    { say:"Great. You can now read every natural note in first position. Next, chords!", do:async a=>{ await a.sleep(3000); await a.strum(6,1); } } ]}
 ]};
