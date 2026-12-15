/* Bass b3-3: syncopation for bass. */
import { tips, bscore, NB } from "../lib.mjs";
const S=[NB("E2","q."),NB("E2","e"),NB("r","e"),NB("E2","e"),NB("G2"),NB("A2","q."),NB("A2","e"),NB("r","e"),NB("G2","e"),NB("E2")];
export default { title:"Syncopation for bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Syncopation means playing off the beat: on the ands, between the main beats. It creates excitement and forward motion. Most groove-based bass lines are full of it.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:S,label:"A syncopated line"})); await a.sleep(7500); await a.playScore(S,96); a.rig(null); } } ]},
  { label:"Feel the and", shot:"face", chord:null, steps:[
    { say:"Count one and two and three and four and, and clap only on the ands. It feels strange at first, because we're used to the downbeat. Tap your foot on the beats, and clap between.", do:async a=>{ await a.sleep(5000); const b=a.beat(90); for(let i=0;i<8;i++){ a.click(0,true); await a.sleep(b/2); a.deadNote(3); await a.sleep(b/2); } } } ]},
  { label:"Anticipation", shot:"both", chord:null, steps:[
    { say:"A common bass trick is the anticipation: playing the next chord's root on the and of four, just before the bar line, and tying it over. It pushes the music forward.", do:async a=>{ a.rig("bassdi"); await a.sleep(7500); await a.playScore([NB("E2"),NB("E2"),NB("E2"),NB("E2","e"),NB("A2","e"),NB("A2","h"),NB("A2"),NB("r")],90,{click:true}); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Off the beat", text:"Read the syncopated line slowly with the click at 60. Tap your foot on the beats and play the ands with confidence. Continue when you're ready." } },
    { say:"Syncopation is the spice of groove. Feel it in your body.", do:async a=>{ a.rig("bassdi"); await a.playScore(S,100); a.rig(null); } } ]}
 ]};
