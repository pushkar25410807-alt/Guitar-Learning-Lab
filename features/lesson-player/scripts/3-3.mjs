/* Lesson 3-3: subdivisions and syncopation. */
import { tips, score } from "../lib.mjs";
const G=(d,extra={})=>Object.assign({p:"G4", d, s:3, f:0}, extra);
export default { title:"Subdivisions and syncopation", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Rhythm gets exciting when notes land between the beats. In this lesson: sixteenth notes, triplets, and syncopation, the off-beat accents that make music groove." } ]},
  { label:"Sixteenths", shot:"face", chord:null, steps:[
    { say:"Sixteenth notes have two flags, and fit four in each beat. Count them: one e and a, two e and a.", do:async a=>{ const n=[...Array(16)].map(()=>G("s")); a.score(score({notes:n,label:"Sixteenth notes"})); await a.sleep(6000); await a.playScore(n,66,{click:true}); } } ]},
  { label:"Triplets", shot:"face", chord:null, steps:[
    { say:"A triplet squeezes three notes into the time of two. Eighth-note triplets are three per beat, marked with a small three. Count: one trip let, two trip let.", do:async a=>{ await a.sleep(7000); for(let b=0;b<4;b++){ a.click(0,b===0); for(let k=0;k<3;k++){ a.pluck(3,k?0.45:0.6); await a.sleep(a.beat(72*3)); } } } },
    { say:"Triplets give a rolling, swinging feel. Many slow ballads and blues are written with a triplet pulse." } ]},
  { label:"Syncopation", shot:"face", chord:null, steps:[
    { say:"Syncopation means accenting a note that falls off the beat, on an and, often tied over the next beat. It creates a push that makes listeners want to move.", do:async a=>{ await a.sleep(7000); } },
    { say:"Listen: one, two and, hold, four. The note on the and of two is held over beat three. The beat is still there, you just don't play on it.", do:async a=>{ const n=[G("q"),G("e"),G("q"),G("e"),G("q"),G("q"),G("e"),G("q"),G("e"),G("h")]; a.score(score({notes:n,label:"Syncopation"})); await a.sleep(5000); await a.playScore(n,80,{click:true}); } },
    { say:"The secret is to keep counting the beats in your head, even when you're not playing on them. Tap your foot on every beat." } ]},
  { label:"Practice", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Subdivisions",["16ths: 1 e & a, four per beat","Triplets: 1 trip-let, three per beat","Syncopation: accent off the beat, often tied","Keep the foot on the beat, always"])); await a.sleep(7000); a.board(""); } },
    { say:"The rhythm reading tool in the app generates new syncopated rhythms every day. Clap them with the click, and you'll read these patterns at a glance." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Feel the off-beats", text:"Open Rhythm reading and clap two rhythms with syncopation, tapping your foot on every beat. Continue when you're ready." } },
    { say:"Next, the road map of a piece: repeats, endings and signs.", do:async a=>{ await a.sleep(2500); a.pluck(3); } } ]}
 ]};
