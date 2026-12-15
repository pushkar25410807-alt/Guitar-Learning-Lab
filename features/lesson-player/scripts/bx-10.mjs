/* Bass bx-10: writing bass lines and songs. */
import { tips, bline, bscore, NB } from "../lib.mjs";
const L=[NB("A2"),NB("A2","e"),NB("C3","e"),NB("E3"),NB("G2"),NB("F2"),NB("F2","e"),NB("A2","e"),NB("C3"),NB("E2")];
export default { title:"Writing bass lines and songs", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Writing your own bass line is where everything you've learned comes together. A great line supports the song, has a memorable shape, and grooves with the drums.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:L,label:"A written line over Am – F"})); await a.sleep(7500); await a.playScore(L,96); a.rig(null); } } ]},
  { label:"Start from roots", shot:"fret", chord:null, steps:[
    { say:"Step one: play just the roots, in time, through the whole song. That's your skeleton. Step two: choose a rhythm that fits the drums, and repeat it.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[3,0],[3,0],[3,0],[3,0],[4,1,1],[4,1,1],[4,1,1],[4,1,1]],120,1,0); a.rig(null); } } ]},
  { label:"Add shape", shot:"fret", pip:true, chord:null, steps:[
    { say:"Step three: add chord tones, a fifth or octave, and an approach note before each change. Step four: give the chorus a different, bigger line than the verse.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[3,0],[3,0],[2,2,2],[4,0],[4,1,1],[4,1,1],[2,3,4],[4,0]],140,1,0); a.rig(null); } } ]},
  { label:"Writing it down", shot:"face", chord:null, steps:[
    { say:"Write your line in bass clef in the notation builder, with chord symbols above. Then you can share it with the band, and you'll never forget it.", do:async a=>{ a.board(tips("Writing a line",["1 · roots in time","2 · a rhythm that fits the drums","3 · chord tones and approach notes","4 · verse vs chorus contrast","5 · write it in bass clef"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Write a line", text:"Choose a four-chord progression. Write a two-bar bass line for it using the five steps, and enter it in the notation builder. Continue when you're ready." } },
    { say:"Your line, your groove. That's the joy of writing music.", do:async a=>{ a.rig("bassdi"); await a.playScore(L,100); a.rig(null); } } ]}
 ]};
