/* Lesson 2-9: tone and dynamics. */
import { tips } from "../lib.mjs";
const Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]];
export default { title:"Tone and dynamics", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Two players can play the same notes and sound completely different. The difference is tone and dynamics: where you pick, how you pick, and how loudly. These are your musical colours.", do:async a=>{ await a.shape(...Em,10); await a.sleep(6500); await a.chordStrum(); } } ]},
  { label:"Where you pick", shot:"body", chord:"Em", steps:[
    { say:"Pick near the bridge, and the sound is bright and thin. Pick over the end of the fretboard, and it's warm and round. Listen to the same note in both places.", do:async a=>{ await a.shape(...Em,10); await a.sleep(6500); a.pluck(2,0.55); await a.sleep(1300); a.pluck(2,0.55); } },
    { say:"Use the bright sound to cut through, and the warm sound for soft, gentle passages." } ]},
  { label:"Loud and soft", shot:"pick", chord:"Em", steps:[
    { say:"Dynamics means how loud or soft you play. In music it's written with Italian letters: p for piano, soft; f for forte, loud; and mf, medium loud.", do:async a=>{ await a.sleep(1000); } },
    { say:"Here's a strum going from soft to loud. Notice the strum doesn't get faster, it just gets fuller and stronger. That's called a crescendo.", do:async a=>{ await a.sleep(6000); for(let k=0;k<8;k++){ await a.chordStrum(k%2===0); await a.sleep(a.beat(150)-160); } } },
    { say:"Playing soft is harder than playing loud. Practise keeping a steady rhythm at a whisper." } ]},
  { label:"In a song", shot:"wide", chord:null, steps:[
    { say:"In a song, play the verse softer and the chorus louder. It makes the chorus lift, and the whole song comes alive. A singer will love you for it.", do:async a=>{ a.board(tips("Colours",["Near the bridge: bright","Over the fretboard: warm","p soft · mf medium · f loud","Verse softer, chorus fuller"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play with colour", text:"Strum E minor near the bridge, then over the fretboard. Then play four bars, starting very soft and getting louder. Continue when you're ready." } },
    { say:"Next, the lessons for your own guitar, and a couple of fretting-hand exercises to finish the level.", do:async a=>{ await a.shape(...Em,400); await a.chordStrum(); } } ]}
 ]};
