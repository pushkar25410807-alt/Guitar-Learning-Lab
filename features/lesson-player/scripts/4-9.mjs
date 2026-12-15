/* Lesson 4-9: modes of harmonic and melodic minor. */
import { tips } from "../lib.mjs";
const play=async(a,ints,bpm=110)=>{ a.pluck(5,0.4); for(const i of ints){ a.pluckAt(3, i*100+200, 0.55); await a.sleep(a.beat(bpm)); } };
export default { title:"Modes of harmonic and melodic minor", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"The natural minor has two famous variations: harmonic minor and melodic minor. They add exotic and jazzy colours, and they're everywhere in film music.", do:async a=>{ await a.sleep(6000); await play(a,[0,2,3,5,7,8,11,12]); } } ]},
  { label:"Harmonic minor", shot:"both", chord:null, steps:[
    { say:"Harmonic minor raises the seventh note of the natural minor. That creates a step and a half between the sixth and the seventh: an exotic gap you'll recognise instantly.", do:async a=>{ await a.sleep(7500); await play(a,[0,2,3,5,7,8,11,12]); } },
    { say:"Its fifth mode, called Phrygian dominant, starts on the fifth note. It's the sound of Middle Eastern and Spanish music, and close to some Indian ragas.", do:async a=>{ await a.sleep(6500); await play(a,[0,1,4,5,7,8,10,12]); } } ]},
  { label:"Melodic minor", shot:"both", chord:null, steps:[
    { say:"Melodic minor raises both the sixth and the seventh. It's minor at the bottom and major at the top, smooth and sophisticated, a favourite of jazz players.", do:async a=>{ await a.sleep(7500); await play(a,[0,2,3,5,7,9,11,12]); } },
    { say:"Its fourth mode, Lydian dominant, sounds bright and playful. Its seventh mode, the altered scale, is the jazz sound over tense dominant chords." } ]},
  { label:"Summary", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Minor variations",["Natural minor: 1 2 ♭3 4 5 ♭6 ♭7","Harmonic minor: raise the 7th → exotic gap","Phrygian dominant: mode 5 of harmonic minor","Melodic minor: raise the 6th and 7th","Lydian dominant and altered: its modes 4 and 7"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Exotic colours", text:"In scale practice, play A harmonic minor in position. Listen for the gap between F and G sharp. Continue when you're ready." } },
    { say:"These scales add spice to your playing. Use them where the music calls for drama.", do:async a=>{ await play(a,[0,1,4,5,7,8,10,12],140); } } ]}
 ]};
