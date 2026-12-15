/* Lesson s-2: funk rhythm, muted sixteenths. */
import { tips } from "../lib.mjs";
const E9=[[-1,7,6,7,7,7],[0,2,1,3,3,3]];
export default { title:"Funk rhythm: muted sixteenths", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Funk guitar is a rhythm instrument first. It's a constant stream of sixteenth notes, most of them muted, with a few chords that pop out. Listen.", do:async a=>{ a.rig("funk"); await a.shape([-1,-1,7,7,7,7],[0,0,1,1,1,1],10); await a.sleep(5500); await a.pattern("xxDxxUxDxxUxDxxx",96,2,16); a.rig(null); } } ]},
  { label:"Sixteenths", shot:"pick", chord:null, steps:[
    { say:"Sixteenth notes are four per beat: one e and a, two e and a. The picking hand moves down and up twice as fast as eighth notes, all the time, from the wrist.", do:async a=>{ await a.sleep(7000); a.rig("funk"); await a.pattern("xxxxxxxxxxxxxxxx",80,1,16); a.rig(null); } },
    { say:"Keep the hand loose, and the motion small. Funk is about relaxation, not effort." } ]},
  { label:"Muting", shot:"fret", chord:null, steps:[
    { say:"The muted strokes come from the fretting hand. Lay the fingers lightly across the strings, touching but not pressing. You hear a scratchy chk instead of notes.", do:async a=>{ await a.sleep(6000); a.rig("funk"); for(let k=0;k<8;k++){ a.chuck(); await a.sleep(a.beat(320)); } a.rig(null); } },
    { say:"To let a chord sound, squeeze the fingers down for just that stroke, then relax them again. Press, release. That's the whole trick." } ]},
  { label:"A groove", shot:"both", chord:null, steps:[
    { say:"Here's a classic funk pattern on a small chord shape high on the neck. Muted strokes everywhere, and the chord pops on the and of one and the e of three.", do:async a=>{ await a.sleep(7500); a.rig("funk"); await a.shape([-1,-1,7,7,7,7],[0,0,1,1,1,1],400); await a.pattern("xxDxxUxDxxUxDxxx",88,4,16); a.rig(null); } },
    { say:"", do:async a=>{ a.board(tips("Funk rhythm",["Constant 16ths from a loose wrist","Fretting hand lifts to mute","Squeeze for the chords that pop","Small chord shapes on the top strings","Bridge or middle pickup, clean amp"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Get funky", text:"Set the metronome to 70. Play muted sixteenths for a bar, then let the chord pop on one stroke per beat. Continue when you're ready." } },
    { say:"Funk is a lifelong groove. Keep the hand loose and the time tight.", do:async a=>{ a.rig("funk"); await a.pattern("xxDxxUxDxxUxDxxx",96,1,16); a.rig(null); } } ]}
 ]};
