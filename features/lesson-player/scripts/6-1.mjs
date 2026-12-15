/* Lesson 6-1: melody and phrasing. */
import { tips, score, ODE1, N } from "../lib.mjs";
const flat=ODE1.map(n=>Object.assign({},n));
export default { title:"Melody and phrasing", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Playing the right notes is only half of music. Phrasing is how you shape them: where you breathe, which notes you lean on, how loud or soft, how short or long. It's the difference between reading words and telling a story.", do:async a=>{ a.score(score({notes:ODE1,label:"Ode to Joy"})); await a.sleep(9000); } } ]},
  { label:"Flat versus shaped", shot:"fret", chord:null, steps:[
    { say:"Here's the melody played flat: every note the same.", do:async a=>{ await a.sleep(2500); await a.playScore(flat,96); } },
    { say:"Now shaped: rising a little in volume towards the top of the phrase, G, then relaxing as it comes down, with a slight lengthening at the end. Listen to the difference.", do:async a=>{ await a.sleep(7000); await a.playScore(ODE1.map((n,i)=>Object.assign({},n,{d: i===12?"h":n.d})),88); } } ]},
  { label:"Think like a singer", shot:"face", chord:null, steps:[
    { say:"The best guide to phrasing is your voice. Sing the melody first, and notice where you naturally breathe and which notes you stress. Then make the guitar do the same.", do:async a=>{ a.board(tips("Phrasing tools",["Breathe between phrases","Grow towards the high point, relax after","Lean on long and important notes","Short (staccato) vs smooth (legato)","Slides, vibrato and bends = expression"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Expression on guitar", shot:"fret", chord:null, steps:[
    { say:"The guitar has its own tools: a slide into a note, a hammer-on for a smooth connection, and vibrato on a long note, like a singer's voice.", do:async a=>{ await a.sleep(6000); await a.slide(1,1,3,3); await a.sleep(300); await a.hammer(1,0,1,1,1); await a.sleep(300); await a.vibrato(1,3,3,0.3,1500); } },
    { say:"Use them sparingly, on the notes that matter. Like spice in cooking, a little goes a long way." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Shape a phrase", text:"Open a song. Sing its first phrase, then play it, shaping it the way you sang it: grow, breathe, and add one vibrato. Continue when you're ready." } },
    { say:"Phrasing is where your personality comes through. Make every melody sing.", do:async a=>{ a.score(score({notes:ODE1,label:"Ode to Joy"})); await a.playScore(ODE1,92); } } ]}
 ]};
