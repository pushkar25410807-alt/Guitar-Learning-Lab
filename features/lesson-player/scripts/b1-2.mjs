/* Bass b1-2: note values and counting. */
import { tips, bscore, NB } from "../lib.mjs";
const V=[NB("A2","w"),NB("A2","h"),NB("A2","h"),NB("A2"),NB("A2"),NB("A2"),NB("A2"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e")];
export default { title:"Note values and counting", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"For a bass player, rhythm is everything. The length of each note, and exactly when it stops, makes the groove. Let's learn the note values and how to count them.", do:async a=>{ a.score(bscore({notes:V,label:"Whole, half, quarter, eighth"})); await a.sleep(7500); } } ]},
  { label:"Whole to quarter", shot:"face", chord:null, steps:[
    { say:"A whole note lasts four beats. A half note, two beats. A quarter note, one beat. Count one, two, three, four, steady, and hold each note for its full length.", do:async a=>{ await a.sleep(8000); await a.playScore(V.slice(0,7),80,{click:true}); } } ]},
  { label:"Eighths", shot:"face", chord:null, steps:[
    { say:"Eighth notes divide each beat in two. Count one and two and three and four and. They're the driving pulse of rock bass.", do:async a=>{ await a.sleep(6500); await a.playScore(V.slice(7),80,{click:true}); } } ]},
  { label:"Rests", shot:"face", chord:null, steps:[
    { say:"Rests are silences with the same values. On bass, stopping a note exactly on time, by lifting the fretting finger or touching the string, is as important as starting it. Space is part of the groove.", do:async a=>{ a.board(tips("Values",["Whole · 4 beats","Half · 2 beats","Quarter · 1 beat","Eighth · ½ beat: 1 & 2 &","Rests: same lengths, silent"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count it", text:"With the metronome at 70, play the open A string: one whole note, two halves, four quarters, eight eighths. Count out loud. Continue when you're ready." } },
    { say:"Count, always. It's the bass player's secret weapon." } ]}
 ]};
