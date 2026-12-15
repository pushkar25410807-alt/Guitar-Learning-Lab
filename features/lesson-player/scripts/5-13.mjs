/* Lesson 5-13: transposing for a singer. */
import { tips, prog } from "../lib.mjs";
export default { title:"Transposing for a singer", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"A song written for one singer might be too high or too low for another. Transposing means moving the whole song to a new key. As a guitarist, you'll do it all the time.", do:async a=>{ await a.sleep(6500); await prog(a,["G","C","D"],{strums:1,gap:300}); await a.clear(); } } ]},
  { label:"Moving by steps", shot:"face", chord:null, steps:[
    { say:"To transpose, move every chord by the same number of steps in the musical alphabet. Up two semitones: G becomes A, C becomes D, D becomes E. Minor stays minor, seventh stays seventh.", do:async a=>{ a.board(tips("Transpose up 2",["G → A","C → D","D → E","Em → F♯m","Count semitones, keep the chord type"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Using numbers", shot:"face", chord:null, steps:[
    { say:"An even easier way: think in numbers. G, C, D in G major is one, four, five. In A major, one, four, five is A, D, E. The numbers stay the same; only the key changes." } ]},
  { label:"Finding the singer's key", shot:"neck", chord:null, steps:[
    { say:"Ask the singer to sing the highest part of the song. If they strain, go down a step or two. If it sounds weak and low, go up. Try a few keys quickly: the right one feels effortless.", do:async a=>{ await a.sleep(10000); await prog(a,["G"],{strums:1}); await prog(a,["A"],{strums:1}); await prog(a,["E"],{strums:1}); await a.clear(); } },
    { say:"Remember the capo too. A capo lets you keep easy shapes and change the key. We'll go deeper into that in the capo lesson." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Transpose", text:"Open Transpose for a singer. Take G, C, D, Em and move it up two semitones, then down three. Try the transposing quiz. Continue when you're ready." } },
    { say:"Being able to transpose makes you the musician every singer wants to work with.", do:async a=>{ await prog(a,["A","D","E"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
