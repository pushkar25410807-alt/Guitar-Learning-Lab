/* Lesson s-4: vibrato arm and clean expression. */
import { tips } from "../lib.mjs";
export default { title:"Vibrato arm and clean expression", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Many single-coil guitars have a vibrato arm, sometimes called a whammy bar or tremolo. With a clean tone, gentle dips of the arm add a shimmering, vocal expression to chords and melodies.", do:async a=>{ a.rig("natural"); await a.sleep(8000); a.pluck(1); await a.sleep(300); await a.vibrato(1,0,1,0.4,1800); } } ]},
  { label:"Gentle dips", shot:"pick", chord:null, steps:[
    { say:"Hold the arm with your picking hand, resting the tip between your fingers so you can still pick. After playing a note or chord, press gently down and release, in time. A small movement is plenty.", do:async a=>{ await a.sleep(9000); for(let i=0;i<2;i++){ a.pluck(2); await a.sleep(200); await a.vibrato(2,0,1,0.3,1200); } } } ]},
  { label:"Shimmer on chords", shot:"both", chord:null, steps:[
    { say:"On a ringing chord, a slow, gentle wobble creates the shimmering sound of old ballads and surf music.", do:async a=>{ await a.sleep(5000); await a.shape([0,2,2,1,0,0],[0,2,3,1,0,0],300); await a.chordStrum(); await a.vibrato(1,0,1,0.3,2000); await a.clear(); } } ]},
  { label:"Staying in tune", shot:"wide", chord:null, steps:[
    { say:"Big dives can knock the guitar out of tune. Keep movements gentle, stretch new strings well, and check the tuning often. A floating bridge needs regular care.", do:async a=>{ a.board(tips("Vibrato arm",["Gentle dips, in time","Rest the arm in your hand","Shimmer on ringing chords","Stretch strings; check tuning","Clean tone shows it best"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Gentle dips", text:"With a clean tone, play a slow melody and add gentle dips with the arm on long notes. Check the guitar is still in tune afterwards. Continue when you're ready." } },
    { say:"Subtle is beautiful. Let the arm breathe with the music.", do:async a=>{ a.pluck(1); await a.vibrato(1,0,1,0.3,1500); a.rig(null); } } ]}
 ]};
