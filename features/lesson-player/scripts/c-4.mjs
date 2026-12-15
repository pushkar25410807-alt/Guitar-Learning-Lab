/* Lesson c-4: reading classical fingering, string circles and positions. */
import { tips } from "../lib.mjs";
export default { title:"Reading classical fingering, string circles and positions", minutes:6, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Classical guitar music is full of small markings that tell you exactly how to play each note: which finger, which string, and which position. Once you can read them, the composer's intentions become clear." } ]},
  { label:"Fingering", shot:"face", chord:null, steps:[
    { say:"Numbers one to four next to a note are left-hand fingers. Zero means an open string. The letters p, i, m and a are right-hand fingers.", do:async a=>{ a.board(tips("Fingering marks",["1 2 3 4: left-hand fingers · 0: open","p i m a: right-hand fingers","Circled number ②: play on that string","Roman numeral V: fifth position","Dashed line: hold the barre / position"])); await a.sleep(10000); } } ]},
  { label:"String circles", shot:"fret", chord:null, steps:[
    { say:"A number in a circle means play the note on that string. The same pitch can be played on different strings, each with a different colour. A circled three on a high note means play it on the G string, higher up the neck, for a warmer sound.", do:async a=>{ await a.posture("classical",10); a.board(""); await a.sleep(9000); a.pluck(1,0.6); await a.sleep(900); await a.seq([[2,5,1]],60,4); await a.sleep(400); await a.seq([[3,9,1]],60,8); } } ]},
  { label:"Positions and barres", shot:"neck", chord:null, steps:[
    { say:"Roman numerals show the position: V means put your first finger at the fifth fret. A C with a Roman numeral means a barre at that fret, and a half C means a half barre across some of the strings.", do:async a=>{ await a.sleep(8000); await a.shape([5,7,7,6,5,5],[1,3,4,2,1,1],900); await a.chordStrum(); await a.sleep(1000); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Follow the markings", text:"Open the Minuet in G and find the fingering numbers and any string circles. Play the first line following every mark. Continue when you're ready." } },
    { say:"Respecting the fingerings makes difficult passages suddenly feel easy. Composers and editors chose them for a reason.", do:async a=>{ await a.sleep(2500); await a.posture("normal",1200); } } ]}
 ]};
