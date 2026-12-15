/* Lesson 8-12: performing and memorising. */
import { tips, score, ODE1 } from "../lib.mjs";
export default { title:"Performing and memorising", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Playing for others is the goal of all practice, and it's a skill of its own. Memorising your music securely, and handling nerves, make performing a joy rather than a fear." } ]},
  { label:"Memorising", shot:"face", chord:null, steps:[
    { say:"Memorise in layers. The ear: can you sing it? The hands: can you play it without looking? The eyes: can you picture the score or the shapes? And the mind: do you know the chords and form? The more layers, the more secure.", do:async a=>{ a.board(tips("Memory layers",["Ear · sing it","Hands · muscle memory","Eyes · picture the page","Mind · chords and form","Start from any section"])); await a.sleep(14000); a.board(""); } },
    { say:"Practise starting from any section, not just the beginning. If you slip, you'll be able to jump back in." } ]},
  { label:"Performing", shot:"wide", chord:null, steps:[
    { say:"Before you perform, do run-throughs as if it's real: no stopping, no matter what. Record them. Nerves are normal; slow breathing and a steady first phrase help. And remember: listeners want you to do well.", do:async a=>{ a.score(score({notes:ODE1,label:"Run-through: no stopping"})); await a.sleep(10000); await a.playScore(ODE1,96); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Performance run", text:"Open the recorder. Play a piece from memory, from start to finish without stopping, and listen back. Continue when you're ready." } },
    { say:"Share your music. That's what it's for." } ]}
 ]};
