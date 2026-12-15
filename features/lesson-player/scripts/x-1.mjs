/* Lesson x-1: slide guitar and Hawaiian style. */
import { tips } from "../lib.mjs";
export default { title:"Slide guitar and Hawaiian style", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Slide guitar glides between notes with a smooth, singing, voice-like sound. In Indian film music, the Hawaiian guitar style gave so many old songs their dreamy, floating feel. Listen.", do:async a=>{ a.rig("hawaiian"); await a.sleep(8000); await a.slide(1,3,5,3); await a.vibrato(1,5,3,0.4,1200); await a.slide(1,5,7,3); await a.vibrato(1,7,3,0.4,1400); } } ]},
  { label:"The slide", shot:"fret", chord:null, steps:[
    { say:"Wear a glass or metal slide on the ring or little finger. Touch the strings lightly, directly over the fret wire, not behind it like normal fretting. Don't press down to the fretboard.", do:async a=>{ await a.sleep(9000); a.fretMark([5]); await a.slide(2,3,5,4); a.fretMark(null); } },
    { say:"Rest the other fingers lightly on the strings behind the slide, to stop unwanted ringing." } ]},
  { label:"Gliding and vibrato", shot:"fret", chord:null, steps:[
    { say:"Glide into notes from below, and add a slow, wide vibrato by moving the slide back and forth across the fret. It should sound like a voice, so think of the melody as sung.", do:async a=>{ await a.sleep(8000); await a.slide(1,0,5,4); await a.vibrato(1,5,4,0.5,1600); await a.slide(1,5,3,4); await a.vibrato(1,3,4,0.5,1400); } } ]},
  { label:"Open tuning and lap steel", shot:"face", chord:null, steps:[
    { say:"Many slide players use open tunings so a straight slide makes a full chord, and the Hawaiian lap steel is played flat on the lap with a steel bar. In this course we keep standard tuning, so play slide mostly on single notes and two-string shapes.", do:async a=>{ a.board(tips("Slide tips",["Slide over the fret, not behind","Light touch; don't press down","Mute behind the slide","Slow, wide vibrato","Standard tuning: single notes and pairs"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Slide", text:"Open My rig with the Hawaiian preset. Using a slide, or a finger lightly gliding, play a simple melody on the top string with slides and vibrato. Continue when you're ready." } },
    { say:"Let the guitar sing. That's the soul of slide.", do:async a=>{ await a.slide(1,5,7,3); await a.vibrato(1,7,3,0.5,1800); a.rig(null); } } ]}
 ]};
