/* Lesson 5-14: cadences and chord function. */
import { tips, prog } from "../lib.mjs";
export default { title:"Cadences and chord function", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Chords have jobs. Some feel like home, some like leaving, and some like a strong pull back. And the way a phrase ends, called a cadence, works like punctuation in a sentence.", do:async a=>{ await a.sleep(7000); await prog(a,["C","F","G7","C"],{strums:1,gap:350}); } } ]},
  { label:"Three functions", shot:"face", chord:null, steps:[
    { say:"Tonic chords, like one and six, feel at rest. Subdominant chords, like four and two, move away. Dominant chords, like five and seven, create tension that wants to return home.", do:async a=>{ a.board(tips("Chord functions",["Tonic · home: I, vi (iii)","Subdominant · away: IV, ii","Dominant · tension: V, V7, vii°"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Four cadences", shot:"neck", chord:null, steps:[
    { say:"The perfect cadence, five to one, is a full stop. It's final and satisfying.", do:async a=>{ await a.sleep(3500); await prog(a,["G7","C"],{strums:2,gap:350}); } },
    { say:"The plagal cadence, four to one, is softer. It's the Amen at the end of hymns.", do:async a=>{ await a.sleep(3500); await prog(a,["F","C"],{strums:2,gap:350}); } },
    { say:"The half cadence ends on five. It's a comma, or a question: the music isn't finished.", do:async a=>{ await a.sleep(3500); await prog(a,["C","Am","Dm","G"],{strums:1,gap:350}); } },
    { say:"And the deceptive cadence goes from five to six minor, instead of home. It's a surprise, a twist in the story.", do:async a=>{ await a.sleep(3500); await prog(a,["G7","Am"],{strums:2,gap:350}); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear cadences", text:"Play each of the four cadences in C. Then take the cadences quiz and see if you can name them by ear. Continue when you're ready." } },
    { say:"Listen for cadences in songs. They'll tell you where every phrase begins and ends.", do:async a=>{ await prog(a,["F","G7","C"],{strums:1,gap:350}); await a.clear(); } } ]}
 ]};
