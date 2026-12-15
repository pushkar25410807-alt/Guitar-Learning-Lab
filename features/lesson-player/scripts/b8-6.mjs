/* Bass b8-6: practice and progress. */
import { tips } from "../lib.mjs";
export default { title:"Practice and progress", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"To keep improving as a bassist, practise a balanced mix every week: time and groove, technique, reading, theory and ear, and playing real songs. Short, focused sessions beat long, unfocused ones." } ]},
  { label:"A session", shot:"face", chord:null, steps:[
    { say:"A twenty-minute bass session: three minutes of chromatic warm-up, five of groove with a drum loop, five of a song or reading, four of scales or arpeggios, and three of ear training or just jamming.", do:async a=>{ a.board(tips("20-minute bass session",["3 · chromatic warm-up","5 · groove with drums","5 · song or reading","4 · scales and arpeggios","3 · ear or free jam"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Track progress", shot:"face", chord:null, steps:[
    { say:"Set a weekly goal and track it. Record a groove once a month and compare. Note tempos you can play cleanly. Progress on bass shows up most in feel, so listen back with fresh ears.", do:async a=>{ a.board(tips("Progress",["Weekly goal, tracked","Monthly groove recording","Clean tempos written down","Listen for feel, not just notes","Rest days count"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Set a goal", text:"Open Progress and set a weekly bass practice goal. Plan this week with the 20-minute template. Continue when you're ready." } },
    { say:"Steady practice, like a steady groove, gets you everywhere." } ]}
 ]};
