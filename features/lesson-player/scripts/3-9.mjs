/* Lesson 3-9: how to sight-read. */
import { tips, score } from "../lib.mjs";
const P={E5:[1,0],F5:[1,1,1],G5:[1,3,3],B4:[2,0],C5:[2,1,1],D5:[2,3,3],G4:[3,0],A4:[3,2,2]};
const N=(p,d="q")=>({p,d,s:P[p][0],f:P[p][1],fi:P[p][2]});
export default { title:"How to sight-read", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sight-reading means playing music you've never seen before, at first sight. It's a skill of its own, and like any skill, it grows with a little daily practice. Here's how to do it well." } ]},
  { label:"Before you play", shot:"face", chord:null, steps:[
    { say:"Take thirty seconds to scan the music before you play. Check the key signature, the time signature and the tempo. Look for the highest and lowest notes, any tricky rhythms, and the road map.", do:async a=>{ a.board(tips("The 30-second scan",["Key and time signature","Tempo and style","Highest and lowest notes","Tricky rhythms and accidentals","Repeats and endings"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Keep going", shot:"face", chord:null, steps:[
    { say:"The golden rule: never stop. If you miss a note, keep the beat going and catch the next one. In sight-reading, rhythm is more important than every single note.", do:async a=>{ const t=[N("G4"),N("A4"),N("B4"),N("C5"),N("D5","h"),N("B4","h"),N("C5"),N("A4"),N("B4"),N("G4"),N("A4","w")]; a.score(score({notes:t,label:"A sight-reading example"})); await a.sleep(7000); await a.playScore(t,72,{click:true}); } },
    { say:"Choose a slow tempo, one where you can keep going without stopping. Slow and steady beats fast and broken." } ]},
  { label:"Read ahead", shot:"face", chord:null, steps:[
    { say:"Train your eyes to look one note, or even a beat, ahead of what you're playing. While your fingers play this note, your eyes are already finding the next." },
    { say:"Read shapes, not just single notes: a step up, a skip down, a repeated note. Melodies move in patterns, and your eye will learn to spot them." } ]},
  { label:"Daily habit", shot:"face", chord:null, steps:[
    { say:"The best way to improve is a little new music every day: just five minutes. The app's Daily reading gives you fresh exercises at your level, every day, for melody and for rhythm.", do:async a=>{ a.board(tips("Sight-reading",["Scan for 30 seconds first","Pick a tempo you can keep","Never stop: rhythm first","Eyes one note ahead","Five minutes of new music daily"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Sight-read", text:"Open Daily reading, scan the exercise for 30 seconds, then play it once without stopping, slowly. Continue when you're ready." } },
    { say:"Sight-reading is a superpower that grows quietly, day by day. Keep at it.", do:async a=>{ await a.seq([[3,0],[3,2,2],[2,0],[2,1,1]],120); } } ]}
 ]};
