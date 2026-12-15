/* Lesson h-4: vibrato that sings. */
import { tips } from "../lib.mjs";
export default { title:"Vibrato that sings", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Great guitarists can be recognised by their vibrato alone. It's the voice of the instrument. A good vibrato is even, in tune, and matched to the music.", do:async a=>{ a.rig("crunch"); await a.sleep(6500); await a.seq([[2,8,3]],60,6); await a.vibrato(2,8,3,0.4,2000); a.rig(null); } } ]},
  { label:"Bending vibrato", shot:"fret", pip:true, chord:null, steps:[
    { say:"On electric, vibrato is a series of small bends: push the string up a little and let it back to pitch, again and again, rotating the wrist. The note should always return to the true pitch.", do:async a=>{ a.rig("crunch"); await a.sleep(8000); await a.vibrato(3,7,3,0.3,2200); a.rig(null); } } ]},
  { label:"Speed and width", shot:"fret", chord:null, steps:[
    { say:"Slow and wide sounds bluesy and emotional. Fast and narrow sounds intense. Practise with a metronome: two wobbles per beat, then three, then four, so the vibrato sits in time.", do:async a=>{ a.rig("crunch"); await a.sleep(8000); await a.vibrato(2,8,3,0.6,2000); await a.sleep(300); await a.vibrato(2,8,3,0.2,1500); a.rig(null); } } ]},
  { label:"After a bend", shot:"fret", chord:null, steps:[
    { say:"The hardest vibrato is on top of a bend: hold the bent note, and wobble by releasing slightly and pushing back, without going sharp.", do:async a=>{ a.rig("crunch"); await a.sleep(6000); await a.bend(3,7,2,3,false); await a.vibrato(3,7,3,0.3,1500); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Sing with vibrato", text:"Hold a note on string 2 at fret 8 and add even vibrato in time at 60: two, then three wobbles per beat. Continue when you're ready." } },
    { say:"Develop your own vibrato. It's your signature on the guitar.", do:async a=>{ a.rig("crunch"); await a.vibrato(2,8,3,0.4,2000); a.rig(null); } } ]}
 ]};
