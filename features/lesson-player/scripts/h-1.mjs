/* Lesson h-1: power chords and palm-muted riffs. */
import { tips, tab } from "../lib.mjs";
const P=f=>[[f,f+2,f+2,-1,-1,-1],[1,3,4,0,0,0]];
const P5=f=>[[-1,f,f+2,f+2,-1,-1],[0,1,3,4,0,0]];
export default { title:"Power chords and palm-muted riffs", minutes:8, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Power chords and palm muting are the backbone of rock and metal rhythm guitar. With a humbucker and some gain, these simple shapes sound huge.", do:async a=>{ a.rig("rock"); await a.sleep(5500); for(const f of [0,3,5,3]){ await a.shape(...P(f||0),280); for(let k=0;k<4;k++){ if(k<3) a.palmNote(6); else await a.chordStrum(); await a.sleep(a.beat(150)); } } a.rig(null); } } ]},
  { label:"The shape", shot:"fret", chord:null, steps:[
    { say:"A power chord on the sixth string: first finger on the root, third and fourth fingers two frets higher on the next two strings. Here's A five at the fifth fret.", do:async a=>{ a.rig("rock"); await a.sleep(5500); await a.shape(...P(5),800); await a.chordStrum(); await a.sleep(1200); } },
    { say:"The same shape on the fifth string gives you D five at the fifth fret. The root is always under the first finger.", do:async a=>{ await a.sleep(4500); await a.shape(...P5(5),700); await a.chordStrum(); await a.sleep(1200); a.rig(null); } } ]},
  { label:"Palm-muted chug", shot:"pick", chord:null, steps:[
    { say:"Rest the edge of the picking hand on the strings at the bridge, and play steady down strokes on the low string. That chugging is the engine of a riff.", do:async a=>{ a.rig("rock"); await a.shape(...P(0),10); await a.sleep(6000); for(let k=0;k<8;k++){ a.click(0,k%4===0); a.palmNote(6); await a.sleep(a.beat(240)); } a.rig(null); } },
    { say:"Use all down strokes for a heavier, more even sound, even at quite fast tempos." } ]},
  { label:"A riff", shot:"both", chord:null, steps:[
    { say:"Here's a riff: chug on the open E, then power chords on G, A and back. Muted chugs, open chords, muted chugs.", do:async a=>{ a.board(tab(["6:0","6:0","6:3 5:5","6:0","6:0","6:5 5:7","6:3 5:5","6:0"])); await a.sleep(6000); a.rig("rock"); for(let r=0;r<2;r++){ await a.clear(80); a.palmNote(6); await a.sleep(a.beat(200)); a.palmNote(6); await a.sleep(a.beat(200)); await a.shape(...P(3),150); await a.chordStrum(); await a.sleep(a.beat(200)); await a.clear(80); a.palmNote(6); await a.sleep(a.beat(200)); a.palmNote(6); await a.sleep(a.beat(200)); await a.shape(...P(5),150); await a.chordStrum(); await a.sleep(a.beat(200)); await a.shape(...P(3),150); await a.chordStrum(); await a.sleep(a.beat(200)); await a.clear(80); a.palmNote(6); await a.sleep(a.beat(200)); } a.rig(null); a.board(""); } } ]},
  { label:"Control the noise", shot:"pick", chord:null, steps:[
    { say:"With high gain, mute everything you're not playing. The picking palm covers the low strings, and the fretting fingers lightly touch the high strings. Lift the fretting pressure between chords to stop them ringing.", do:async a=>{ a.board(tips("Rock rhythm",["Power chord: root + fifth (+ octave)","Palm-muted chugs on the low string","All downstrokes for weight","Mute everything else, both hands"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the riff", text:"Use the rock preset in My rig. Chug on the open E, then play G5 and A5. Keep it tight with palm muting. Continue when you're ready." } },
    { say:"Now you've got the foundation of rock rhythm. Turn it up, and keep it tight.", do:async a=>{ a.rig("rock"); await a.shape(...P(5),400); await a.chordStrum(); await a.sleep(1500); a.rig(null); } } ]}
 ]};
