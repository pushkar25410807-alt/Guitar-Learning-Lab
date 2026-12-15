/* Lesson 8-5: a 12-week ear plan. */
import { tips } from "../lib.mjs";
export default { title:"A 12-week ear plan", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Ear training works best like exercise: a little, regularly. Ten minutes, four days a week, for twelve weeks, will transform how you hear music. Here's a plan." } ]},
  { label:"The plan", shot:"face", chord:null, steps:[
    { say:"Weeks one to three: intervals, starting with the octave, fifth and major third. Weeks four to six: major versus minor chords, and sargam singing with the tanpura. Weeks seven to nine: chord progressions, the one, four, five and six. Weeks ten to twelve: melodic dictation and transcribing short songs.", do:async a=>{ a.board(tips("12 weeks",["1–3 · intervals","4–6 · chord quality + sargam","7–9 · progressions","10–12 · dictation and songs","10 min × 4 days a week"])); await a.sleep(18000); a.board(""); } } ]},
  { label:"Each session", shot:"fret", chord:null, steps:[
    { say:"A session: two minutes of singing sargam with the drone, five minutes of the week's drill, and three minutes of working out a tune by ear. Track your scores to see progress.", do:async a=>{ a.pluck(5,0.35); await a.sleep(7000); for(const c of [0,200,400,500,700,900,1100,1200]){ a.pluckAt(3,c+200,0.5); await a.sleep(350); } } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Schedule it", text:"Open Ear training and plan four sessions this week. Start with intervals. Continue when you're ready." } },
    { say:"Twelve weeks from now, you'll hear music in a completely new way." } ]}
 ]};
