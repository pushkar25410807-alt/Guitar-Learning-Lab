/* Lesson 8-3: improvisation. */
import { tips, SC } from "../lib.mjs";
export default { title:"Improvisation", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Improvising is making up music on the spot. It's like a conversation: you don't need many words to say something meaningful. Let's start with a few notes and some simple ideas.", do:async a=>{ await a.sleep(7000); await a.seq([[2,5,1],[2,8,4],[1,5,1]],140,4); await a.sleep(400); await a.seq([[1,8,4],[1,5,1],[2,8,4],[2,5,1]],140,4); } } ]},
  { label:"Call and answer", shot:"fret", chord:null, steps:[
    { say:"Play a short phrase: the call. Then respond with a similar phrase that ends differently: the answer. Leave silence between them.", do:async a=>{ await a.sleep(6000); await a.seq([[3,5,1],[3,7,3],[2,5,1]],130,4); await a.sleep(900); await a.seq([[3,5,1],[3,7,3],[2,8,4],[2,5,1]],130,4); } } ]},
  { label:"Few notes", shot:"fret", chord:null, steps:[
    { say:"Limit yourself to three notes from the pentatonic scale. With fewer choices, you focus on rhythm and expression. Repeat an idea, change its rhythm, add a bend.", do:async a=>{ await a.sleep(8000); await a.seq([[2,5,1],[2,8,4],[1,5,1],[1,5,1]],160,4); await a.sleep(300); await a.seq([[2,5,1],[2,5,1],[2,8,4],[1,5,1]],160,4); await a.bend(2,8,2,3,true); } } ]},
  { label:"Target the chords", shot:"fret", chord:null, steps:[
    { say:"End phrases on notes from the current chord, especially the root. That makes your solo sound connected to the song, rather than floating above it." } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Improvising",["Short phrases, with space","Call and answer","Few notes, strong rhythm","Repeat, then vary","End on chord tones"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Improvise", text:"Open Improvise over backing in A minor. Use three notes from the pentatonic box, play call-and-answer phrases for two minutes. Continue when you're ready." } },
    { say:"There are no wrong notes, only notes you haven't learned to resolve yet. Keep playing.", do:async a=>{ await a.seq(SC.Apent1.slice(6),180,4); } } ]}
 ]};
