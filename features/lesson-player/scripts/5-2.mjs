/* Lesson 5-2: chords of a key. */
import { tips, prog } from "../lib.mjs";
export default { title:"The circle in depth: chords of a key", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Every key has seven chords, built on each note of its scale. Learn them, and you'll know which chords will sound right together, and you'll start predicting the chords of songs by ear.", do:async a=>{ await a.sleep(6000); await prog(a,["G","Am","Bm","C","D","Em"],{strums:1,gap:250}); await a.clear(); } } ]},
  { label:"The pattern", shot:"face", chord:null, steps:[
    { say:"In any major key, the chords follow one pattern: one is major, two is minor, three is minor, four is major, five is major, six is minor, and seven is diminished. Musicians write them in Roman numerals: capitals for major, small letters for minor.", do:async a=>{ a.board(tips("Chords of a major key",["I · ii · iii · IV · V · vi · vii°","Major · minor · minor · Major · Major · minor · dim","C: C Dm Em F G Am B°","G: G Am Bm C D Em F♯°","D: D Em F♯m G A Bm C♯°"])); await a.sleep(13000); } } ]},
  { label:"G major", shot:"neck", chord:null, steps:[
    { say:"In G major, that gives G, A minor, B minor, C, D and E minor. Listen how they all belong together.", do:async a=>{ a.board(""); await a.sleep(5000); await prog(a,["G","Am","Bm","C","D","Em","G"],{strums:1,gap:350}); await a.clear(); } } ]},
  { label:"The strong chords", shot:"neck", chord:null, steps:[
    { say:"The three major chords, one, four and five, are the backbone. Thousands of songs use just these three. Add the six minor, and you have the most popular progression of all: one, five, six, four.", do:async a=>{ await a.sleep(8000); await prog(a,["G","D","Em","C"],{strums:2,gap:350}); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Chords of a key", text:"Open the chord explorer for G major and play all seven chords in order. Then try the quiz. Continue when you're ready." } },
    { say:"Next time you hear a song, try to guess: is that the four chord, or the five?", do:async a=>{ await prog(a,["C","G","Am","F"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
