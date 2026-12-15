/* Lesson a-4: using a capo like a pro. */
import { tips, prog } from "../lib.mjs";
export default { title:"Using a capo like a pro", minutes:6, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"A capo clamps all the strings at one fret, raising the pitch of the open strings. It lets you play in any key with familiar open shapes, and it makes the guitar ring like a bell.", do:async a=>{ await a.sleep(7000); await prog(a,["G","C","D"],{strums:1,gap:300}); await a.clear(); } } ]},
  { label:"Placing it", shot:"fret", chord:null, steps:[
    { say:"Put the capo just behind the fret, not on top of it, and straight across. Not too tight, or the strings go sharp. After placing it, check the tuning.", do:async a=>{ a.fretMark([2]); await a.sleep(7500); for(const s of [6,5,4,3,2,1]){ a.pluck(s); await a.sleep(300); } a.fretMark(null); } } ]},
  { label:"Shapes and keys", shot:"face", chord:null, steps:[
    { say:"With a capo, chord names refer to shapes. A G shape with the capo at the second fret actually sounds as A. Every fret adds a semitone.", do:async a=>{ a.board(tips("Capo maths",["Sounding key = shape + capo fret","G shape, capo 2 → A","C shape, capo 3 → E♭","D shape, capo 2 → E","Am shape, capo 5 → Dm"])); await a.sleep(11000); } },
    { say:"To find the best capo for a key, pick an easy shape family, like G, C or D, and count up. In the Indian system, singers often name their key by the black and white keys of the harmonium: safed and kali. The capo helper in the app does this for you.", do:async a=>{ await a.sleep(12000); a.board(""); } } ]},
  { label:"Two guitars", shot:"neck", chord:null, steps:[
    { say:"A pro trick: when two guitars play together, one plays open shapes, and the other uses a capo higher up with different shapes in the same key. The sound becomes rich and full.", do:async a=>{ await a.sleep(8000); await prog(a,["D","A"],{strums:1}); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Capo helper", text:"Open the capo helper. Find the best capo and shapes for a song in E♭ and for one in B. Continue when you're ready." } },
    { say:"The capo is the acoustic guitarist's best friend. Use it freely.", do:async a=>{ await prog(a,["C","G"],{strums:1}); await a.clear(); } } ]}
 ]};
