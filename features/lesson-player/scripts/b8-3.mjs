/* Bass b8-3: fretless, slides and meend. */
import { tips } from "../lib.mjs";
export default { title:"Fretless, slides and meend", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The bass can sing like a voice, with slides and glides between notes. A fretless bass takes this further, with a smooth, vocal mwah. And in Indian music, that glide is called meend.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await a.slide(2,5,7,3); await a.vibrato(2,7,3,0.3,1400); await a.slide(2,7,5,3); a.rig(null); } } ]},
  { label:"Slides", shot:"fret", chord:null, steps:[
    { say:"Pluck a note and slide the finger to the new fret, keeping pressure so it sounds the whole way. Slide into a note from a couple of frets below for a smooth entrance, or slide off a note at the end of a phrase.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await a.slide(3,3,5,1); await a.sleep(300); await a.slide(4,1,3,1); await a.sleep(300); await a.slide(3,5,1,1); a.rig(null); } } ]},
  { label:"Meend on bass", shot:"fret", chord:null, steps:[
    { say:"For a meend, slide slowly, so every pitch between the notes is heard, like a singer gliding from Ga to Ma. Combine it with gentle vibrato on the target note.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await a.slide(2,4,5,3); await a.vibrato(2,5,3,0.3,1600); a.rig(null); } } ]},
  { label:"Fretless", shot:"face", chord:null, steps:[
    { say:"On a fretless bass, there are no frets, only lines. Place the finger directly on the line, not behind it, and use your ears to stay in tune. Vibrato and slides become part of every note.", do:async a=>{ a.board(tips("Gliding bass",["Keep pressure while sliding","Slide in from below","Meend: slow, every pitch heard","Fretless: finger on the line","Vibrato from the wrist"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Glide", text:"Play a slow melody on the D string, sliding between notes. Add a meend from Ga to Ma and vibrato on the long notes. Continue when you're ready." } },
    { say:"Let the bass sing. It has a beautiful voice.", do:async a=>{ a.rig("bassdi"); await a.slide(1,2,4,3); await a.vibrato(1,4,3,0.3,1500); a.rig(null); } } ]}
 ]};
