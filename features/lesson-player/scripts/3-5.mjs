/* Lesson 3-5: ornaments and octave signs. */
import { tips, score } from "../lib.mjs";
export default { title:"Ornaments and octave signs", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Ornaments are small decorations that make a melody more expressive: grace notes, trills, mordents and turns. Indian music has its own rich set too, which we'll meet later. And octave signs save writing lots of ledger lines." } ]},
  { label:"Grace notes", shot:"fret", chord:null, steps:[
    { say:"A grace note is a tiny note with a slash through its stem, played just before the main note, as quickly as possible. On guitar it's often a quick hammer-on or slide into the note.", do:async a=>{ await a.sleep(6500); await a.hammer(3,0,2,1,2); await a.sleep(800); await a.slide(2,2,3,3); } } ]},
  { label:"Trills", shot:"fret", chord:null, steps:[
    { say:"A trill, marked t r, is a rapid alternation between the written note and the one above it. On guitar, pick once and alternate with hammer-ons and pull-offs.", do:async a=>{ await a.sleep(6000); await a.moveFinger(0,1,1,300); a.pluck(1); for(let k=0;k<8;k++){ await a.moveFinger(2,k%2?null:1,k%2?null:3,70); a.pluck(1,0.3); } } } ]},
  { label:"Mordents and turns", shot:"fret", chord:null, steps:[
    { say:"A mordent is a short trill: the note, the note above, and back, very quickly. A turn wraps around the note: above, the note, below, the note. Like a small flourish.", do:async a=>{ await a.sleep(7500); await a.seq([[2,1,1],[2,3,3],[2,1,1]],400); await a.sleep(600); await a.seq([[2,3,3],[2,1,1],[2,0],[2,1,1]],360); } } ]},
  { label:"Octave signs", shot:"face", chord:null, steps:[
    { say:"When notes go very high, the score writes 8 v a over them, with a dotted line. It means play an octave higher than written. 8 v b, below the notes, means an octave lower.", do:async a=>{ a.score(score({notes:[{p:"E5"},{p:"G5"},{p:"B5"},{p:"E6"}],label:"High notes"})); await a.sleep(9000); } },
    { say:"And loco means go back to normal pitch.", do:async a=>{ a.board(tips("Ornaments and signs",["Grace note: tiny, slashed, just before the beat","tr: trill with the note above","Mordent: note-above-note, quick","Turn: above, note, below, note","8va: an octave higher · 8vb: lower · loco: back"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Decorate a melody", text:"Play a C on string 2, then add a grace-note hammer-on into it, then a quick trill with the D above. Continue when you're ready." } },
    { say:"Ornaments are the spice of melody. Use them with taste. See you next time.", do:async a=>{ await a.hammer(2,0,1,1,1); } } ]}
 ]};
