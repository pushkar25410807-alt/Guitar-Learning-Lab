/* Lesson 5-9: minor-key harmony. */
import { tips, prog } from "../lib.mjs";
export default { title:"Minor-key harmony", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Many film songs and ballads are in a minor key. Minor keys have their own family of chords, and one important twist that gives them their drama.", do:async a=>{ await a.sleep(5500); await prog(a,["Am","Dm","E","Am"],{strums:1,gap:350}); } } ]},
  { label:"Chords of A minor", shot:"face", chord:null, steps:[
    { say:"The natural minor key has these chords: one minor, two diminished, three major, four minor, five minor, six major and seven major. In A minor: A minor, B diminished, C, D minor, E minor, F and G.", do:async a=>{ await a.clear(); a.board(tips("Chords of a minor key",["i · ii° · III · iv · v · VI · VII","A minor: Am B° C Dm Em F G","Same chords as C major, home on Am","Harmonic minor: v → V (E major)"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"The major five", shot:"neck", chord:null, steps:[
    { say:"Listen to E minor going home to A minor. It's gentle, a bit weak.", do:async a=>{ await a.sleep(3500); await prog(a,["Em","Am"],{strums:2,gap:300}); } },
    { say:"Now E major to A minor. The G sharp in E major pulls strongly up to A. That's borrowed from the harmonic minor scale, and it's what makes minor-key songs so dramatic.", do:async a=>{ await a.sleep(3000); await prog(a,["E","Am"],{strums:2,gap:300}); } } ]},
  { label:"Common progressions", shot:"neck", chord:null, steps:[
    { say:"Some favourites: A minor, F, C, G, which is used in countless songs. And A minor, D minor, E, A minor, a classic sad sequence. And A minor, G, F, E, which descends with real passion.", do:async a=>{ await a.sleep(3000); await prog(a,["Am","F","C","G"],{strums:1,gap:250}); await a.sleep(800); await prog(a,["Am","G","F","E"],{strums:1,gap:250}); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Minor keys", text:"Play A minor, D minor, E, A minor, then A minor, G, F, E. Then try the minor-key chords quiz. Continue when you're ready." } },
    { say:"Minor keys give you a whole new palette of moods. Enjoy them.", do:async a=>{ await prog(a,["Am","Dm","E","Am"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
