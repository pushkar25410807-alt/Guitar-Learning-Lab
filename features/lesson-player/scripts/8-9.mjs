/* Lesson 8-9: practice and progress. */
import { tips } from "../lib.mjs";
export default { title:"Practice and progress", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"How you practise matters more than how long. Short, focused, regular sessions with clear goals beat long, unfocused ones every time. Let's design a practice routine that works for life." } ]},
  { label:"A balanced session", shot:"face", chord:null, steps:[
    { say:"A good session has a warm-up, technique, a piece or song, ear or theory, and something fun at the end. Even twenty minutes can cover all of it.", do:async a=>{ a.board(tips("20-minute session",["3 · warm-up","5 · technique or scales","7 · song or piece","3 · ear or theory","2 · play for fun"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Deliberate practice", shot:"face", chord:null, steps:[
    { say:"Deliberate practice means working at the edge of your ability, on a specific weakness, with feedback. Slow it down until it's right. Record yourself. Use the metronome. And stop before you're exhausted." } ]},
  { label:"Tracking progress", shot:"face", chord:null, steps:[
    { say:"Set a weekly goal, like five sessions, and track it. Note one thing that improved each week. Progress on guitar feels slow day to day, but looking back a month, it's always there. Rest days count too; your brain consolidates skills while you rest.", do:async a=>{ a.board(tips("Progress",["Weekly goal, tracked","One win per week, written down","Record monthly and compare","Rest days help learning"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Set a goal", text:"Open Progress and set a weekly practice goal. Plan this week's sessions using the 20-minute template. Continue when you're ready." } },
    { say:"Consistency is the real secret. A little, every day, and you'll get there." } ]}
 ]};
