/* Lesson 1-7: your first melody from sheet music (Ode to Joy, Beethoven, public domain). */import { walk } from "../rd.mjs";
import { tips, score } from "../lib.mjs";
const N=(p,d="q")=>{ const P={C5:[2,1,1],D5:[2,3,3],E5:[1,0],F5:[1,1,1],G5:[1,3,3],B4:[2,0]}[p]; return {p,d,s:P[0],f:P[1],fi:P[2]}; };
const L1=[N("E5"),N("E5"),N("F5"),N("G5"),N("G5"),N("F5"),N("E5"),N("D5"),N("C5"),N("C5"),N("D5"),N("E5"),N("E5","q."),N("D5","e"),N("D5","h")];
const L2=[N("E5"),N("E5"),N("F5"),N("G5"),N("G5"),N("F5"),N("E5"),N("D5"),N("C5"),N("C5"),N("D5"),N("E5"),N("D5","q."),N("C5","e"),N("C5","h")];
export default { title:"Your first melody from sheet music", minutes:11,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Time to put it all together and play a real melody from sheet music: the Ode to Joy, by Beethoven. You've almost certainly heard it. Here's how it goes.", do:async a=>{ a.score(score({notes:L1,label:"Ode to Joy, line 1"})); await a.sleep(5500); await a.playScore(L1,104); } },
    { say:"We'll learn it the way good musicians learn any piece: rhythm first, then the notes, then slowly with both together, and finally up to speed." } ]},
  { label:"The rhythm", shot:"face", chord:null, steps:[
    { say:"First, just the rhythm. It's mostly quarter notes: one beat each. Near the end of the line there's a dotted quarter and an eighth, then a half note.", do:async a=>{ await a.sleep(7000); } },
    { say:"A dot adds half the note's value. So a dotted quarter lasts one and a half beats, and the eighth note fills the last half. Clap along: one, two, three, four, one, two, three, four, one, two, three, four, one, and two, three four.", do:async a=>{ await a.sleep(9000); await a.playScore(L1.map(n=>Object.assign({},n,{s:null,m:67})),96,{click:true}); } } ]},
  { label:"The notes", shot:"face", chord:null, steps:[
    { say:"Now the note names. Read along: E, E, F, G, G, F, E, D, C, C, D, E, E, D, D.", do:async a=>{ await a.sleep(1500); await a.playScore(L1,80); } },
    { say:"It only uses five notes: C and D on the second string, and E, F and G on the first string. Here they are.", do:async a=>{ a.board(tips("Five notes",["C · string 2, fret 1, finger 1","D · string 2, fret 3, finger 3","E · string 1, open","F · string 1, fret 1, finger 1","G · string 1, fret 3, finger 3"])); await a.sleep(8000); a.score(score({notes:L1,label:"Ode to Joy, line 1"})); } } ]},
  { label:"Note by note", shot:"fret", chord:null, steps:[
    { say:"Now let's read line one note by note. For each note: where it sits on the staff, and where your finger goes. Then we'll play it slowly, and then at a good tempo.", do:async a=>{ await walk(a,{notes:L1,label:"Ode to Joy, line 1"},66,{tempo:104}); } },
    { say:"And line two the same way. Only the last few notes are new.", do:async a=>{ await walk(a,{notes:L2,label:"Ode to Joy, line 2"},66,{tempo:104}); } } ]},
  { label:"Slowly", shot:"fret", pip:true, chord:null, steps:[
    { say:"Now slowly, with the fingers. Watch which finger plays each note, and keep the hand relaxed.", do:async a=>{ await a.sleep(3500); await a.playScore(L1,66,{click:true}); } },
    { say:"Notice how the melody moves mostly by step, to the very next note. That's what makes it so singable." } ]},
  { label:"Line two", shot:"fret", pip:true, chord:null, steps:[
    { say:"The second line is almost the same. Only the ending changes: D, then C, landing home on C.", do:async a=>{ a.score(score({notes:L2,label:"Ode to Joy, line 2"})); await a.sleep(5500); await a.playScore(L2,66,{click:true}); } },
    { say:"When a phrase ends on C here, it feels finished, like the full stop at the end of a sentence. The first line ends on D, which feels like a question. That question and answer is how melodies breathe." } ]},
  { label:"Play along", shot:"fret", pip:true, chord:null, steps:[
    { say:"Let's play the whole thing together, a little faster. Ready? One, two, three, four.", do:async a=>{ await a.sleep(3500); a.score(score({notes:L1,label:"Line 1"})); await a.playScore(L1,84,{click:true}); a.score(score({notes:L2,label:"Line 2"})); await a.playScore(L2,84); } },
    { say:"Lovely. If you made mistakes, that's completely normal. Practise each line on its own, slowly, until it's clean, then join them." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the Ode to Joy", text:"Play line 1 slowly, then line 2. When both are clean, play them together. The Songs screen has it with a play-along. Continue when you're ready." } },
    { say:"Congratulations: you just played your first melody from sheet music. That's a real milestone. In Level two, we'll work on the picking hand.", do:async a=>{ await a.sleep(5000); await a.playScore(L2.slice(-3),90); } } ]}
 ]};
