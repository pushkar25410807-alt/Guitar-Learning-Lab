/* Lesson j-1: seventh chords and shell voicings. */
import { tips, CHD } from "../lib.mjs";
const v=async(a,n,strums=1)=>{ const c=CHD[n]; await a.shape(c[0],c[1],450); for(let i=0;i<strums;i++){ await a.chordStrum(); await a.sleep(500); } };
export default { title:"Seventh chords and shell voicings", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Jazz is built on seventh chords. Jazz guitarists play them as compact voicings that leave room for the bass and other instruments. The simplest are shell voicings: just root, third and seventh.", do:async a=>{ a.rig("natural"); a.pickup("neck"); await a.sleep(8000); for(const n of ["Dm7j","G7j","Cmaj7j"]) await v(a,n); } } ]},
  { label:"Why shells", shot:"face", chord:null, steps:[
    { say:"The third tells you major or minor. The seventh tells you the type of seventh. The fifth adds little, so we leave it out. Three notes, and the chord's identity is complete.", do:async a=>{ a.board(tips("Shell voicings",["Root · 3rd · 7th","3rd: major or minor","7th: maj7, 7 or m7","Leave out the 5th","Mute the strings in between"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Sixth-string shapes", shot:"fret", pip:true, chord:null, steps:[
    { say:"With the root on the sixth string at the third fret: G major seven, G seven, and G minor seven. Only one note changes between them each time.", do:async a=>{ await a.sleep(6500); await v(a,"Gmaj7j"); await v(a,"G7j"); await a.shape([3,-1,3,3,-1,-1],[2,0,3,4,0,0],350); await a.chordStrum(); await a.sleep(500); } } ]},
  { label:"Fifth-string shapes", shot:"fret", chord:null, steps:[
    { say:"With the root on the fifth string: C major seven, and D minor seven. Mute the sixth and first strings by touching them lightly with your fingers.", do:async a=>{ await a.sleep(7000); await v(a,"Cmaj7j"); await v(a,"Dm7j"); } } ]},
  { label:"Comping", shot:"pick", chord:null, steps:[
    { say:"Jazz rhythm guitar, called comping, often plays short chords on beats two and four, or in the classic swing style, four soft strums per bar. Keep it light, and let the music breathe.", do:async a=>{ await a.sleep(6500); await a.shape(CHD.Dm7j[0],CHD.Dm7j[1],300); await a.pattern("D-D-D-D-",120,1,8); await a.shape(CHD.G7j[0],CHD.G7j[1],300); await a.pattern("D-D-D-D-",120,1,8); await a.clear(); a.rig(null); a.pickup(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Shells", text:"Play Gmaj7, G7 and Gm7 shells from the 6th string, then Cmaj7 and Dm7 from the 5th. Try the seventh-chords quiz. Continue when you're ready." } },
    { say:"Three notes are all you need to sound like a jazz player. Enjoy the colours.", do:async a=>{ a.pickup("neck"); for(const n of ["Dm7j","G7j","Cmaj7j"]) await v(a,n); await a.clear(); a.pickup(null); } } ]}
 ]};
