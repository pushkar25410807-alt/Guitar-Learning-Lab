/* Lesson c-6: tremolo. */
import { tips } from "../lib.mjs";
const trem=async(a,bass,s,f,fi,bpm=60,groups=4)=>{ if(f>0) await a.moveFinger(fi-1,s,f,200); const b=a.beat(bpm)/4; for(let g=0;g<groups;g++){ a.pluck(bass,0.45); await a.sleep(b); for(let k=0;k<3;k++){ a.pluck(s,0.42); await a.sleep(b); } } };
export default { title:"Tremolo", minutes:6, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Classical tremolo makes a single melody note sound like it's sustained, shimmering above a bass line. It's one of the most beautiful sounds the guitar can make, and one of the hardest to master.", do:async a=>{ await a.posture("classical",10); await a.sleep(7500); await trem(a,5,1,0,1,90,4); await trem(a,4,1,2,2,90,4); } } ]},
  { label:"p a m i", shot:"pick", chord:null, steps:[
    { say:"The pattern is p, a, m, i. The thumb plays a bass note, then the ring, middle and index fingers play the same treble note three times in a row.", do:async a=>{ await a.sleep(7000); await trem(a,5,1,0,1,40,3); } },
    { say:"Start very slowly, with all four notes evenly spaced and equally loud. Evenness matters far more than speed.", do:async a=>{ await a.sleep(5000); await trem(a,4,1,0,1,50,3); } } ]},
  { label:"Building speed", shot:"pick", chord:null, steps:[
    { say:"Practise on open strings first. Then, with the metronome, raise the speed four beats at a time. Practise the fingers a, m, i alone too, as quick, light, relaxed movements close to the string.", do:async a=>{ await a.sleep(9000); for(const bpm of [60,75,90]) await trem(a,6,1,0,1,bpm,2); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Tremolo",["Pattern: p · a · m · i","Evenness before speed","Open strings first, then melodies","Fingers light and close to the string","Metronome, 4 bpm at a time"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tremolo", text:"Play p-a-m-i on the open 5th and 1st strings at 50, then 60, keeping every note even. Continue when you're ready." } },
    { say:"Tremolo takes months, but every week it gets smoother. Be patient with it.", do:async a=>{ await trem(a,5,1,0,1,90,4); await a.posture("normal",1200); } } ]}
 ]};
