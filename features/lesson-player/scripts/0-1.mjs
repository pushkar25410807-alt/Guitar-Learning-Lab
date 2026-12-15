/* Lesson 0-1: how this app teaches. */
import { tips } from "../lib.mjs";
export default { title:"How this app teaches", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Hello, and welcome to the Guitar Learning Lab! I'm your teacher for these lesson videos. Before we play a single note, let me show you how this app works, so you always know what to do next.", do:async a=>{ await a.sleep(6500); await a.strum(6,1); } },
    { say:"Learning the guitar is a bit like learning a language. A little every day beats a lot once a week. Twenty minutes a day, done well, will take you a very long way." },
    { say:"Everything in this app is built around one idea: you learn something, you see it, you try it, you check it, and then you come back to it later so it sticks." } ]},
  { label:"How a lesson works", shot:"face", chord:null, steps:[
    { say:"Every lesson follows the same five steps. First, Explain: a short piece of reading, with the key ideas at a glance.", do:async a=>{ a.board(tips("Every lesson, five steps",["<b>Explain</b>: the idea, in plain words","<b>Watch</b>: an animated demo or a video like this one","<b>Try</b>: a practice tool, at your own speed","<b>Check</b>: a short quiz, or the app listens to you play","<b>Review</b>: it comes back a few days later"])); } },
    { say:"Second, Watch: an animated demonstration, or one of these videos, so you can see and hear exactly what to do." },
    { say:"Third, Try: every lesson links to a practice tool, like the chord explorer, the metronome or a strumming pattern. Take your time here. This is where the real learning happens." },
    { say:"Fourth, Check: a short quiz, or a check where the app listens through the microphone while you play. Pass it at eighty percent and the lesson is marked as mastered." },
    { say:"And fifth, Review: a few days later the lesson comes back for a quick refresh. That's called spaced repetition, and it's the most reliable way to remember things for good." },
    { say:"Nothing is ever locked. You can jump to any lesson, any time, and skip what you already know.", do:async a=>{ await a.sleep(5000); a.board(""); } } ]},
  { label:"Today's plan", shot:"wide", chord:null, steps:[
    { say:"Each day, the Today screen gives you a plan: a warm-up, a lesson, some reading and a short practice. It's a vertical line of steps. Tap a step to open it, and tick the circle when you've finished." },
    { say:"Your plan stays the same until every step is ticked, even if that takes a few days. So there's never any pressure to rush." },
    { say:"If you'd like to be guided, press Start session. The app will walk you through each step, one after another, with a timer." } ]},
  { label:"Good habits", shot:"both", chord:null, steps:[
    { say:"Here are four habits that make practice work. One: go slowly. If you can play something slowly and cleanly, speed comes by itself. If you rush, you practise mistakes.", do:async a=>{ a.board(tips("Four habits",["Slow and clean beats fast and messy","Say names out loud: notes, chords, finger numbers","Short daily sessions: 15 to 30 minutes","Rest when your hands ache; fingertips toughen in a few weeks"])); await a.sleep(9000); } },
    { say:"Two: say things out loud. Name the notes, the chords and the fingers as you play. It builds a map in your head much faster than playing in silence." },
    { say:"Three: short, regular sessions. Fifteen to thirty minutes, most days, is perfect. Your fingers and your memory both grow while you rest." },
    { say:"And four: be kind to your hands. Sore fingertips are normal for the first two or three weeks. Take breaks, and never play through sharp pain.", do:async a=>{ await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Set your goal", text:"Think about how many minutes a day you can practise. You can set your daily goal in Progress. Continue when you're ready." } },
    { say:"That's it for this first lesson. Next, we'll tune your guitar, because a guitar in tune sounds wonderful, and one out of tune makes everything sound wrong. See you there!", do:async a=>{ await a.sleep(4000); await a.strum(6,1); } } ]}
 ]};
