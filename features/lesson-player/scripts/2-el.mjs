/* Lesson 2-el: electric amp, gain, muting and power chords. */
import { tips } from "../lib.mjs";
export default { title:"Electric: amp, gain, muting and power chords", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"An electric guitar is really half an instrument. The other half is the amplifier. In this lesson: what gain does, why muting matters so much, and the power chord, the electric guitar's favourite shape.", do:async a=>{ a.rig("crunch"); await a.sleep(7000); await a.shape([3,5,5,-1,-1,-1],[1,3,4,0,0,0],400); for(let k=0;k<4;k++){ await a.chordStrum(); await a.sleep(a.beat(120)); } a.rig(null); } } ]},
  { label:"Gain", shot:"body", chord:null, steps:[
    { say:"Gain is how hard the amp is pushed. Low gain is clean: every note clear and glassy.", do:async a=>{ a.rig("natural"); await a.sleep(3500); await a.shape([-1,0,2,2,2,0],[0,0,1,2,3,0],400); await a.chordStrum(); await a.sleep(1200); } },
    { say:"Turn the gain up, and the sound starts to break up into a warm crunch. Further still, and it becomes thick, sustained distortion.", do:async a=>{ a.rig("crunch"); await a.sleep(3500); await a.chordStrum(); await a.sleep(1300); a.rig("rock"); await a.chordStrum(); await a.sleep(1500); a.rig(null); } } ]},
  { label:"Muting", shot:"pick", chord:null, steps:[
    { say:"With gain, every unwanted string rings and hums. So electric players mute constantly: the side of the picking palm lightly rests on strings below the one you're playing, and fretting fingers touch the strings above.", do:async a=>{ await a.sleep(3000); } },
    { say:"Listen to a riff without muting, then with muting. The second one is tight and clean.", do:async a=>{ a.rig("rock"); await a.sleep(3500); await a.seq([[6,0],[6,3,3],[5,0],[6,3,3]],150); await a.sleep(400); for(const n of [[6,0],[6,3],[5,0],[6,3]]){ a.palmNote(n[0]); await a.sleep(a.beat(150)); } a.rig(null); } } ]},
  { label:"Power chords", shot:"fret", chord:null, steps:[
    { say:"A power chord is just two notes: the root and the fifth, often with the root doubled on top. First finger on the sixth string, third fret. Third finger on the fifth string, fifth fret. That's G five.", do:async a=>{ a.rig("crunch"); await a.sleep(6500); await a.shape([3,5,-1,-1,-1,-1],[1,3,0,0,0,0],800); await a.chordStrum(); await a.sleep(1000); } },
    { say:"Add your little finger on the fourth string, fifth fret, for a fuller sound. Strum only those three strings.", do:async a=>{ await a.sleep(3000); await a.shape([3,5,5,-1,-1,-1],[1,3,4,0,0,0],600); await a.chordStrum(); await a.sleep(1000); } },
    { say:"The shape moves anywhere. Slide it to the fifth fret for A five, and the seventh fret for B five. Power chords sound strong with distortion, where full chords get muddy.", do:async a=>{ await a.sleep(4500); for(const f of [3,5,7,5]){ await a.shape([f,f+2,f+2,-1,-1,-1],[1,3,4,0,0,0],300); for(let k=0;k<2;k++){ await a.chordStrum(); await a.sleep(a.beat(130)); } } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Power and control", text:"In My rig, try the crunch preset. Play G5, A5 and B5 power chords, palm-muting the low strings between them. Continue when you're ready." } },
    { say:"Gain, muting and power chords: that's the foundation of rock guitar. More in the electric track.", do:async a=>{ a.rig("crunch"); await a.shape([5,7,7,-1,-1,-1],[1,3,4,0,0,0],400); await a.chordStrum(); await a.sleep(1500); a.rig(null); } } ]}
 ]};
