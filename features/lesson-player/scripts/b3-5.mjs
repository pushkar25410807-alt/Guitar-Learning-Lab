/* Bass b3-5: daily sight-reading. */
import { tips, bscore, NB } from "../lib.mjs";
const R=[NB("C3"),NB("E3"),NB("G2"),NB("B2"),NB("A2"),NB("C3"),NB("F2"),NB("A2"),NB("D3","h"),NB("G2","h"),NB("C3","w")];
export default { title:"Daily sight-reading", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sight-reading is playing music you've never seen before, at the first attempt. It's a skill like any other, and it grows with a few minutes of daily practice on easy material." } ]},
  { label:"Before you play", shot:"face", chord:null, steps:[
    { say:"Take thirty seconds to scan: the key signature, the time signature, the highest and lowest notes, any tricky rhythms, repeats and endings. Then choose a tempo you can keep, even if it's slow.", do:async a=>{ a.board(tips("Scan first",["Key and time signature","Highest and lowest notes","Tricky rhythms","Repeats and endings","Pick a safe tempo"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"While you play", shot:"face", chord:null, steps:[
    { say:"Keep going, no matter what. Never stop to fix a mistake. Keep your eyes a little ahead of what you're playing. If a bar is too hard, play just the first note, and catch the next bar.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:R,label:"Sight-read this"})); await a.sleep(10000); await a.playScore(R,80,{click:true}); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read something new", text:"Open the sight-reading drill and read three new short lines at a slow tempo, without stopping. Continue when you're ready." } },
    { say:"Five minutes a day. In a few months, you'll be amazed." } ]}
 ]};
