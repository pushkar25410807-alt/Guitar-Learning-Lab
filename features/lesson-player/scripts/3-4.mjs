/* Lesson 3-4: the road map: repeats, endings, dynamics. */
import { tips } from "../lib.mjs";
export default { title:"The road map: repeats, endings, dynamics", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sheet music isn't always read straight through. Signs send you back, skip you forward, and tell you where to end. Together they form the road map of a piece. Learn them once, and no score will confuse you." } ]},
  { label:"Repeats", shot:"face", chord:null, steps:[
    { say:"A repeat sign is a double bar with two dots. When you reach the end repeat, go back to the start repeat, or to the beginning if there isn't one, and play that section again.", do:async a=>{ a.board(tips("Repeats",["‖: start of the repeat","  :‖ go back to ‖: (or the beginning)","Play the section twice, then carry on"])); await a.sleep(9000); } },
    { say:"First and second endings: the first time through, play the bar under the bracket marked one. The second time, skip it and play the bar marked two instead.", do:async a=>{ await a.sleep(7000); a.board(""); } } ]},
  { label:"D.C. and D.S.", shot:"face", chord:null, steps:[
    { say:"D C, da capo, means go back to the beginning. D S, dal segno, means go back to the sign, a stylised S with a slash.", do:async a=>{ a.board(tips("Jumps",["D.C. (da capo): from the beginning","D.S. (dal segno): from the sign 𝄋","al Fine: …and stop at Fine","al Coda: …jump to the coda 𝄌 at 'To Coda'"])); await a.sleep(9000); } },
    { say:"They're usually followed by al Fine, meaning stop at the word Fine, or al Coda, meaning when you reach To Coda, jump to the coda, the ending section, marked with a circle and cross.", do:async a=>{ await a.sleep(8000); a.board(""); } },
    { say:"Before you play a new piece, trace the road map with your finger. Find every repeat and jump. Five seconds of planning saves a lot of confusion." } ]},
  { label:"Dynamics", shot:"face", chord:null, steps:[
    { say:"Dynamics tell you how loudly to play. P, piano, soft. F, forte, loud. M P and M F are medium soft and medium loud. Double p is very soft, double f very loud.", do:async a=>{ await a.shape([-1,0,2,2,1,0],[0,0,2,3,1,0],10); await a.sleep(3000); for(const v of [0,1,2,3,4,5]){ await a.chordStrum(); await a.sleep(500); } } },
    { say:"Hairpins, the wedge shapes, mean get gradually louder, crescendo, or gradually softer, diminuendo.", do:async a=>{ a.board(tips("Dynamics",["pp · p · mp · mf · f · ff","< crescendo: gradually louder","> diminuendo: gradually softer","sfz: a sudden strong accent"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Trace the road map", text:"Open a song in the Songs screen and trace its road map: repeats, endings, any D.C. or D.S. Try the terms quiz too. Continue when you're ready." } },
    { say:"Now you can follow any road map a composer draws. Next, ornaments and octave signs.", do:async a=>{ await a.sleep(2500); await a.chordStrum(); } } ]}
 ]};
