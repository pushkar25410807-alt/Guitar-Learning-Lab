/* Lesson 3-11: compound and odd time signatures. */
import { tips, score } from "../lib.mjs";
const G=(d,extra={})=>Object.assign({p:"G4", d, s:3, f:0}, extra);
export default { title:"Compound and odd time signatures", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Not all music is in four. Waltzes are in three, many folk and film songs are in six-eight, and some music uses odd meters like five or seven. Let's learn to count them all." } ]},
  { label:"Three-four", shot:"face", chord:null, steps:[
    { say:"Three-four means three quarter-note beats per bar: one, two, three. It's the waltz: strong, weak, weak.", do:async a=>{ const n=[G("q"),G("q"),G("q"),G("q"),G("q"),G("q")]; a.score(score({time:"3/4",notes:n,label:"3/4"})); await a.sleep(5500); await a.playScore(n,96,{click:true}); } } ]},
  { label:"Six-eight", shot:"face", chord:null, steps:[
    { say:"Six-eight has six eighth notes per bar, but they're grouped in two sets of three. So it feels like two big beats, each divided into three: one two three, four five six. This is called compound time.", do:async a=>{ await a.sleep(9000); for(let b=0;b<2;b++) for(let k=0;k<6;k++){ if(k%3===0) a.click(0,k===0); a.pluck(3,k%3===0?0.62:0.4); await a.sleep(a.beat(200)); } } },
    { say:"Dadra, the six-beat tala, has exactly this feel. Nine-eight is three groups of three, and twelve-eight is four groups of three, the rolling feel of slow blues." } ]},
  { label:"Odd meters", shot:"face", chord:null, steps:[
    { say:"Five-four has five beats, usually grouped three plus two, or two plus three. Listen: one two three, four five.", do:async a=>{ await a.sleep(5000); for(let b=0;b<2;b++) for(let k=0;k<5;k++){ a.click(0,k===0||k===3); a.pluck(3,(k===0||k===3)?0.62:0.4); await a.sleep(a.beat(150)); } } },
    { say:"Seven-eight is seven quick beats, often two plus two plus three: one two, three four, five six seven. Indian music knows this well: Rupak tala has seven beats.", do:async a=>{ await a.sleep(6000); for(let b=0;b<2;b++) for(let k=0;k<7;k++){ a.click(0,k===0||k===2||k===4); a.pluck(3,(k===0||k===2||k===4)?0.6:0.4); await a.sleep(a.beat(240)); } } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Meters",["Simple: 2/4, 3/4, 4/4 · beats split in 2","Compound: 6/8, 9/8, 12/8 · beats split in 3","Odd: 5/4 (3+2), 7/8 (2+2+3)","Count the groups, feel the big beats"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count the meters", text:"Clap a bar of 3/4, then 6/8 in two groups of three, then 7/8 as 2+2+3. Try the time-signature quiz. Continue when you're ready." } },
    { say:"Different meters are different ways of dancing. Feel the groups, and they'll come naturally.", do:async a=>{ for(let k=0;k<6;k++){ a.pluck(3,k%3===0?0.6:0.4); await a.sleep(a.beat(220)); } } } ]}
 ]};
