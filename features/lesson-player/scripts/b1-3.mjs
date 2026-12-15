/* Bass b1-3: open strings and first notes. */
import { tips, bscore, NB } from "../lib.mjs";
const M=[NB("E2"),NB("F2"),NB("G2"),NB("A2"),NB("B2"),NB("C3"),NB("D3"),NB("E3"),NB("F3"),NB("G3")];
export default { title:"Open strings and first notes", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Let's find the first notes on the bass, in first position: the open strings, plus the notes on the first three frets. With these, you can play hundreds of bass lines.", do:async a=>{ a.score(bscore({notes:M,label:"First position, natural notes"})); await a.sleep(7000); await a.playScore(M,100); } } ]},
  { label:"E and A strings", shot:"fret", pip:true, chord:null, steps:[
    { say:"On the E string: open E, F at the first fret with the first finger, G at the third fret with the ring and little fingers together.", do:async a=>{ await a.sleep(7500); await a.playScore(M.slice(0,3),70,{click:true}); } },
    { say:"On the A string: open A, B at the second fret with the second finger, and C at the third fret.", do:async a=>{ await a.sleep(5500); await a.playScore(M.slice(3,6),70,{click:true}); } } ]},
  { label:"D and G strings", shot:"fret", pip:true, chord:null, steps:[
    { say:"On the D string: open D, E at the second fret, F at the third. On the G string: open G, and A at the second fret.", do:async a=>{ await a.sleep(7500); await a.playScore([...M.slice(6),NB("A3")],70,{click:true}); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("First position",["E: open E · F (1) · G (3)","A: open A · B (2) · C (3)","D: open D · E (2) · F (3)","G: open G · A (2)","Finger = fret number"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"First notes", text:"Play E to G in first position, up and back down, with alternating fingers, at 60. Say each note's name. Continue when you're ready." } },
    { say:"Those are your first notes. Everything else builds on them.", do:async a=>{ await a.playScore([...M].reverse(),110); } } ]}
 ]};
