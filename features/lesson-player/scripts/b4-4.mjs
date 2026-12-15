/* Bass b4-4: minor scale and Dorian. */
import { tips, BSC, bline } from "../lib.mjs";
export default { title:"Minor scale and Dorian", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The minor scale gives a sad or serious mood, and the Dorian mode, minor with a brighter sixth, is the favourite minor sound for funk, soul and many film grooves.", do:async a=>{ await a.sleep(7000); await bline(a,BSC.Amin,150,1,4); await bline(a,BSC.Ador,150,1,4); } } ]},
  { label:"Natural minor", shot:"fret", pip:true, chord:null, steps:[
    { say:"A natural minor, from the E string fifth fret: five, seven, eight; on the A string five, seven, eight; on the D string five and seven. Fingers one, three, four.", do:async a=>{ await a.sleep(9000); await bline(a,BSC.Amin,80,1,4); } } ]},
  { label:"Dorian", shot:"fret", pip:true, chord:null, steps:[
    { say:"Dorian raises the sixth note by one fret. Instead of F, play F sharp. That single change makes the minor sound cooler and more hopeful. Listen to the difference.", do:async a=>{ await a.sleep(8000); await bline(a,BSC.Amin.slice(4,7),80,1,4); await a.sleep(300); await bline(a,[[3,7,3],[2,4,1],[2,5,1]],80,1,3); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Minor colours",["Natural minor: 1 2 ♭3 4 5 ♭6 ♭7","Dorian: raise the 6th","Dorian = Kafi thaat","Funk and soul love Dorian"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Minor and Dorian", text:"Play A natural minor, then A Dorian, from the 5th fret. Listen for the changed note. Continue when you're ready." } },
    { say:"Two moods, one small change.", do:async a=>{ await bline(a,BSC.Ador,170,1,4); } } ]}
 ]};
