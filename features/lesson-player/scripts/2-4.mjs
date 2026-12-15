/* Lesson 2-4: the strumming pendulum. */
import { tips } from "../lib.mjs";
const Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]], Am=[[-1,0,2,2,1,0],[0,0,2,3,1,0]], G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]];
export default { title:"The strumming pendulum", minutes:8,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Good strumming isn't about speed. It's about a steady, relaxed motion that never stops: the pendulum. Once you have it, any strumming pattern becomes easy.", do:async a=>{ await a.shape(...Em,10); await a.sleep(4500); await a.pattern("D-DU-UDU",88,2); } } ]},
  { label:"The pendulum", shot:"pick", chord:"Em", steps:[
    { say:"Your strumming hand moves down and up all the time, like a pendulum, in eighth notes. Down on every beat, up on every and. One and two and three and four and.", do:async a=>{ await a.shape(...Em,10); await a.sleep(5500); await a.pattern("DUDUDUDU",76,2); } },
    { say:"The trick is: the hand never stops. To play a pattern, you simply miss the strings on some strokes, but keep the motion going. That keeps you perfectly in time." } ]},
  { label:"Missing on purpose", shot:"pick", chord:"Em", steps:[
    { say:"Let's try. Down, down, down, down, with the up strokes in the air. Your hand still moves up, it just doesn't touch the strings.", do:async a=>{ await a.shape(...Em,10); await a.sleep(5500); await a.pattern("D-D-D-D-",80,2); } },
    { say:"Now the classic pattern: down, down up, up down up. Count it: one, two and, and four and. The missed stroke is the down on beat three.", do:async a=>{ await a.sleep(5500); await a.pattern("D-DU-UDU",80,4); } } ]},
  { label:"Relaxed wrist", shot:"pick", chord:null, steps:[
    { say:"The motion comes mostly from the wrist and forearm rotating, like shaking water off your hand. The arm stays loose. Brush the strings, don't dig in." },
    { say:"Down strokes usually catch more of the bass strings. Up strokes just catch the top three or four strings. That's natural, and it sounds good.", do:async a=>{ await a.shape(...G,500); await a.sleep(3000); await a.chordStrum(true); await a.sleep(700); await a.strum(1,4,false); await a.sleep(700); await a.chordStrum(true); } } ]},
  { label:"With chord changes", shot:"both", chord:null, steps:[
    { say:"Now with chord changes: G, E minor, C and D, one bar each. Change chords on the last up stroke, so the new chord is ready on beat one.", do:async a=>{ await a.sleep(6000); for(const sh of [G,Em,C,[[-1,-1,0,2,3,2],[0,0,0,1,3,2]]]){ await a.shape(...sh,360); await a.pattern("D-DU-UDU",80,1); } } },
    { say:"If a change is late, it's fine to let the last up stroke hit open strings. Professional players do it all the time. Keeping the rhythm is more important than a perfect chord.", do:async a=>{ a.board(tips("The pendulum",["Hand moves down-up every eighth note","Patterns = choosing which strokes hit","Relaxed wrist, brush the strings","Keep time over perfect chords"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Strum the pendulum", text:"On E minor, play the pendulum in eighth notes, then the pattern down, down-up, up-down-up, with the metronome at 70. Continue when you're ready." } },
    { say:"Great strumming is just a steady pendulum with choices. Next, we'll add accents, palm muting and the chuck.", do:async a=>{ await a.shape(...Em,400); await a.sleep(2500); await a.pattern("D-DU-UDU",90,1); } } ]}
 ]};
