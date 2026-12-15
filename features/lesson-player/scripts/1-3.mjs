/* Lesson 1-3: first notes on strings 1–3. */
import { tips, score } from "../lib.mjs";
const N=(p,s,f,fi,d="q")=>({p,s,f,fi,d});
const E1=[N("E5",1,0),N("F5",1,1,1),N("G5",1,3,3)], B2=[N("B4",2,0),N("C5",2,1,1),N("D5",2,3,3)], G3=[N("G4",3,0),N("A4",3,2,2)];
export default { title:"First notes on strings 1–3", minutes:8,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Now let's connect the staff to the guitar. In this lesson you'll learn eight notes on the top three strings, and play your first little tunes from notation.", do:async a=>{ await a.sleep(5000); await a.seq([[1,0],[1,1,1],[1,3,3],[1,1,1],[1,0]],110); } },
    { say:"We'll stay in first position: your first finger plays fret one, second finger fret two, and third finger fret three. Fret number equals finger number. Easy." } ]},
  { label:"String 1: E F G", shot:"fret", chord:null, steps:[
    { say:"Start with the thinnest string, string one. Played open, it's E, the top space of the staff.", do:async a=>{ a.score(score({notes:E1,label:"E F G on string 1"})); await a.sleep(4500); await a.playScore([E1[0]],60); } },
    { say:"First fret, first finger, is F, the top line. Third fret, third finger, is G, just above the staff.", do:async a=>{ await a.sleep(1500); await a.playScore([E1[1]],50); await a.sleep(1600); await a.playScore([E1[2]],50); } },
    { say:"Play them going up and down: E, F, G, F, E. Keep your fingers close to the strings.", do:async a=>{ a.score(score({notes:[...E1,E1[1],E1[0]],label:"Up and down"})); await a.sleep(3500); await a.playScore([...E1,E1[1],E1[0]],72); } } ]},
  { label:"String 2: B C D", shot:"fret", chord:null, steps:[
    { say:"String two, open, is B, the middle line. First fret is C, in the third space. Third fret is D, the fourth line.", do:async a=>{ a.score(score({notes:B2,label:"B C D on string 2"})); await a.sleep(3000); for(const n of B2){ await a.playScore([n],50); await a.sleep(1200); } } },
    { say:"Notice C is on the first fret with the first finger, and D on the third fret with the third finger. Use the right finger every time. It makes everything easier later.", do:async a=>{ await a.sleep(4500); await a.playScore([...B2,B2[1],B2[0]],72); } } ]},
  { label:"String 3: G A", shot:"fret", chord:null, steps:[
    { say:"String three, open, is G, on the second line, the line the treble clef curls around. Second fret, second finger, is A, in the second space.", do:async a=>{ a.score(score({notes:G3,label:"G A on string 3"})); await a.sleep(4000); for(const n of G3){ await a.playScore([n],50); await a.sleep(1200); } } },
    { say:"So now you have eight notes, from G up to G: G, A, B, C, D, E, F, G. That's a full octave. Listen.", do:async a=>{ const all=[...G3,...B2,...E1]; a.score(score({notes:all,label:"G to G"})); await a.sleep(5500); await a.playScore(all,84); } } ]},
  { label:"Little tunes", shot:"fret", pip:true, chord:null, steps:[
    { say:"Let's play a few short tunes. Read the notes, say their names, then play along with me.", do:async a=>{ const t=[N("E5",1,0),N("D5",2,3,3),N("C5",2,1,1),N("D5",2,3,3),N("E5",1,0),N("E5",1,0),N("E5",1,0,null,"h")]; a.score(score({notes:t,label:"Tune 1"})); await a.sleep(4000); await a.playScore(t,72,{click:true}); } },
    { say:"Here's another one that uses the G string.", do:async a=>{ const t=[N("G4",3,0),N("A4",3,2,2),N("B4",2,0),N("C5",2,1,1),N("D5",2,3,3,"h"),N("B4",2,0,null,"h"),N("C5",2,1,1),N("B4",2,0),N("A4",3,2,2),N("B4",2,0),N("G4",3,0,null,"w")]; a.score(score({notes:t,label:"Tune 2"})); await a.sleep(2500); await a.playScore(t,76,{click:true}); } } ]},
  { label:"Tips", shot:"fret", chord:null, steps:[
    { say:"A few tips. Keep your fingers hovering just above the strings when they're not pressing. Press right behind the fret. And let open notes ring for their full value.", do:async a=>{ a.board(tips("First position",["Fret number = finger number","Fingertips, right behind the fret","Fingers hover close when not pressing","Say each note name as you play"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play G to G", text:"Play the eight notes from open G up to G on the first string and back down, saying each name. Then try Tune 1 slowly. Continue when you're ready." } },
    { say:"Brilliant. Next we'll go down to the bass strings, and learn to read notes below the staff with ledger lines.", do:async a=>{ await a.sleep(3500); await a.seq([[3,0],[3,2,2],[2,0],[2,1,1],[2,3,3],[1,0],[1,1,1],[1,3,3]],120); } } ]}
 ]};
