/* Lesson 6-4: the five learning stages. */
import { tips, score, ODE1 } from "../lib.mjs";
export default { title:"The five learning stages", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"How do you learn a new piece without getting overwhelmed? The play-along in this app guides you through five stages. Each one adds a little, so you're always successful.", do:async a=>{ a.board(tips("Five stages",["1 · Listen","2 · Rhythm only","3 · Notes slowly, with help","4 · Up to tempo with support","5 · Perform, no help"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Listen and rhythm", shot:"face", chord:null, steps:[
    { say:"Stage one is listening. Hear the whole piece several times while following the score. Get the tune in your head before your fingers.", do:async a=>{ a.score(score({notes:ODE1,label:"Listen"})); await a.sleep(4000); await a.playScore(ODE1,100); } },
    { say:"Stage two is rhythm. Clap or tap the rhythm on one note, ignoring pitch. If the rhythm's right, the music already makes sense.", do:async a=>{ await a.sleep(5000); await a.playScore(ODE1.map(n=>Object.assign({},n,{s:null,m:67})),96,{click:true}); } } ]},
  { label:"Notes, then tempo", shot:"fret", pip:true, chord:null, steps:[
    { say:"Stage three: notes, slowly, with note names and fingering shown. Accuracy, not speed.", do:async a=>{ await a.sleep(4000); await a.playScore(ODE1,60,{click:true}); } },
    { say:"Stage four: raise the tempo step by step, with the metronome and the backing. Stay at each tempo until it's comfortable.", do:async a=>{ await a.sleep(5000); await a.playScore(ODE1,92); } } ]},
  { label:"Perform", shot:"wide", chord:null, steps:[
    { say:"Stage five is performance: from start to finish, without stopping, no matter what. If you slip, keep going. That's what performers do. Record it, and listen back." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Five stages", text:"Start the play-along with a song and work through all five stages, even if it takes a few days. Continue when you're ready." } },
    { say:"Step by step, any piece becomes yours.", do:async a=>{ a.score(score({notes:ODE1,label:"Perform"})); await a.playScore(ODE1,100); } } ]}
 ]};
