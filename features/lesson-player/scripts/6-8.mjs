/* Lesson 6-8: the notation builder. */
import { tips, score, N } from "../lib.mjs";
const M=[N("C5"),N("D5"),N("E5","h"),N("G5"),N("E5"),N("D5","h")];
export default { title:"Write it yourself: the notation builder", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Writing music down is the best way to really understand notation. The notation builder lets you enter notes, rhythms and chords, then hear them played back." } ]},
  { label:"Enter notes", shot:"face", chord:null, steps:[
    { say:"Choose a duration first, like a quarter or a half note, then tap the staff where the note goes. The app snaps it to the right line or space. Add sharps and flats with the accidental buttons.", do:async a=>{ for(let i=1;i<=M.length;i++){ a.score(score({notes:M.slice(0,i),label:"Building…"})); await a.sleep(1200); } } },
    { say:"Listen back after every bar or two. Your ear will tell you if something's wrong.", do:async a=>{ await a.sleep(2000); await a.playScore(M,90); } } ]},
  { label:"Chords and lyrics", shot:"face", chord:null, steps:[
    { say:"You can add chord symbols above the staff, making a lead sheet: melody plus chords. That's how most songs are written for bands. Add lyrics underneath to remember the words.", do:async a=>{ a.board(tips("Lead sheet",["Melody on the staff","Chord symbols above","Lyrics below","Key and time signature at the start"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Write a phrase", text:"Open the notation builder and write a four-bar melody you know, by ear. Add chord symbols. Play it back. Continue when you're ready." } },
    { say:"When you can write music, you can keep every idea you ever have.", do:async a=>{ a.score(score({notes:M,label:"Your phrase"})); await a.playScore(M,96); } } ]}
 ]};
