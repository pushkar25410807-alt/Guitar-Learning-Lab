/* Lesson c-8: Minuet in G (Petzold, public domain). */import { walk } from "../rd.mjs";
import { tips, score, MIN1, MIN2 } from "../lib.mjs";
export default { title:"Your first classical piece: Minuet in G", minutes:11, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"The Minuet in G, from the notebook Bach wrote for his wife Anna Magdalena and now credited to Christian Petzold, is one of the best-loved first pieces. It's elegant, it's in three-four time, and it sits beautifully on the guitar. Listen.", do:async a=>{ await a.posture("classical",10); a.score(score({key:1,time:"3/4",notes:MIN1,label:"Minuet in G, bars 1–4"})); await a.sleep(9000); await a.playScore(MIN1,120); } } ]},
  { label:"Three-four time", shot:"face", chord:null, steps:[
    { say:"A minuet is a dance in three. Count one, two, three, with a gentle stress on one. Notice the key signature: one sharp, F sharp. Every F is played as F sharp.", do:async a=>{ await a.sleep(9000); await a.playScore(MIN1.map(n=>Object.assign({},n,{s:null,m:67})),110,{click:true}); } } ]},
  { label:"Bars one to four", shot:"fret", pip:true, chord:null, steps:[
    { say:"The first bar: D, then G, A, B, C as eighth notes, flowing up. Then D, G, G. Use rest strokes, alternating i and m.", do:async a=>{ await a.sleep(7000); await a.playScore(MIN1.slice(0,8),72,{click:true}); } },
    { say:"Bars three and four: E, then C, D, E, F sharp, and G, G, G. The same shape, one step higher.", do:async a=>{ await a.sleep(5000); await a.playScore(MIN1.slice(8),72,{click:true}); } } ]},
  { label:"Bars five to eight", shot:"fret", pip:true, chord:null, steps:[
    { say:"The next phrase winds back down: C, D C B A, B, C B A G, F sharp, G A B G, and ends on a long A, a question that the next phrase answers.", do:async a=>{ a.score(score({key:1,time:"3/4",notes:MIN2,label:"Bars 5–8"})); await a.sleep(9000); await a.playScore(MIN2,80,{click:true}); } } ]},
  { label:"Making it dance", shot:"wide", chord:null, steps:[
    { say:"Once the notes are secure, make it dance: lighter eighth notes, a slight lean on each downbeat, and a lift at the end of each phrase. Later, you can add the bass line with your thumb.", do:async a=>{ a.board(tips("Minuet tips",["Count 1-2-3, lean on 1","F is always F♯","Rest strokes, alternate i–m","Light eighths, lifted phrase ends","Later: add the bass line"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Note by note", shot:"fret", chord:null, steps:[
    { say:"Let's go through bars one to four note by note: each note on the staff, and where it's played. Remember the key signature: F is F sharp. Then slowly, and then at tempo.", do:async a=>{ await walk(a,{key:1,time:"3/4",notes:MIN1,label:"Bars 1–4"},66,{tempo:112}); } },
    { say:"And bars five to eight.", do:async a=>{ await walk(a,{key:1,time:"3/4",notes:MIN2,label:"Bars 5–8"},66,{tempo:112}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the Minuet", text:"Open the Minuet in play-along and learn bars 1–4 slowly, then 5–8. Continue when you're ready." } },
    { say:"Your first classical piece. Enjoy every elegant bar.", do:async a=>{ a.score(score({key:1,time:"3/4",notes:[...MIN1,...MIN2],label:"Minuet in G, bars 1–8"})); await a.playScore([...MIN1,...MIN2],116); await a.posture("normal",1200); } } ]}
 ]};
