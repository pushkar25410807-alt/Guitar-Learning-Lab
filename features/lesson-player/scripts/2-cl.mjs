/* Lesson 2-cl: classical rest stroke, free stroke and posture. */
import { tips } from "../lib.mjs";
export default { title:"Classical: rest stroke, free stroke and posture", minutes:6, inst:"classical", avatar:"off",   // posture lesson: the simple teacher shows the classical position
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"On the classical guitar, the right hand plays with the fingers, and two strokes do almost all the work: the free stroke and the rest stroke. Let's learn both, and make sure the posture supports them.", do:async a=>{ await a.posture("classical",1600); await a.sleep(5000); for(const s of [5,3,2,1,2,3]){ a.pluck(s,0.5); await a.sleep(320); } } } ]},
  { label:"Free stroke", shot:"pick", chord:null, steps:[
    { say:"In a free stroke, called tirando, the finger plucks the string and moves into the air above the next string, without touching it. It's light and lets everything ring, perfect for arpeggios and chords.", do:async a=>{ await a.sleep(6500); for(const s of [3,2,1,2,3,2,1,2]){ a.pluck(s,0.45); await a.sleep(300); } } } ]},
  { label:"Rest stroke", shot:"pick", chord:null, steps:[
    { say:"In a rest stroke, apoyando, the finger plucks through the string and comes to rest on the next string down. It's fuller and louder, and it's how classical players make a melody sing out.", do:async a=>{ await a.sleep(6500); for(const s of [1,1,2,1]){ a.pluck(s,0.75); await a.sleep(560); } } },
    { say:"Alternate i and m for melodies: index, middle, index, middle. Never pluck twice in a row with the same finger." , do:async a=>{ await a.sleep(5000); await a.seq([[1,0],[1,1,1],[1,3,3],[1,1,1],[1,0],[2,3,3],[2,1,1],[2,0]],150); } } ]},
  { label:"Posture check", shot:"wide", chord:null, steps:[
    { say:"Both strokes need the hand to hang freely: forearm on the edge of the guitar, wrist gently arched, fingers moving from the big knuckles. The guitar should sit steady on four points without any help from the hands.", do:async a=>{ a.board(tips("Two strokes",["Free stroke (tirando): into the air, for arpeggios","Rest stroke (apoyando): lands on the next string, for melody","Alternate i and m","Hand hangs freely, wrist gently arched"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Two strokes", text:"Play the open first string with rest strokes, alternating i and m, then free strokes on strings 3-2-1. Continue when you're ready." } },
    { say:"Next, we'll practise both strokes in detail in the classical track.", do:async a=>{ await a.sleep(2500); await a.posture("normal",1200); } } ]}
 ]};
