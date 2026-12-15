/* Lesson j-4: drop-2 voicings. */
import { tips } from "../lib.mjs";
const V={ Cmaj7:[[-1,-1,10,12,12,12],[0,0,1,3,3,3]], C7:[[-1,-1,10,12,11,12],[0,0,1,3,2,4]], Cm7:[[-1,-1,10,12,11,11],[0,0,1,4,2,3]],
  Cmaj7b:[[-1,-1,2,4,1,3],[0,0,2,4,1,3]], Cmaj7c:[[-1,-1,5,5,5,7],[0,0,1,1,1,3]], Cmaj7d:[[-1,-1,9,9,8,8],[0,0,2,3,1,1]] };
const v=async(a,k)=>{ await a.shape(V[k][0],V[k][1],500); await a.chordStrum(); await a.sleep(700); };
export default { title:"Drop-2 voicings", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Drop-2 voicings are the jazz guitarist's favourite four-note chords. They sound full but smooth, they fit easily under the fingers, and they let you play the same chord in four places on just four strings.", do:async a=>{ a.pickup("neck"); await a.sleep(8000); for(const k of ["Cmaj7b","Cmaj7c","Cmaj7d","Cmaj7"]) await v(a,k); } } ]},
  { label:"What drop-2 means", shot:"face", chord:null, steps:[
    { say:"Take a seventh chord stacked closely, like C, E, G, B. Take the second note from the top, G, and drop it down an octave. The result spreads out nicely on the guitar.", do:async a=>{ a.board(tips("Drop-2",["Close: C E G B","Drop the 2nd from the top (G) an octave","Result: G C E B","4 inversions on strings 4–3–2–1"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Four inversions", shot:"fret", pip:true, chord:null, steps:[
    { say:"On the top four strings, C major seven has four inversions. Each one has a different note on top, so you can choose the melody note you want.", do:async a=>{ await a.sleep(7000); for(const k of ["Cmaj7b","Cmaj7c","Cmaj7d","Cmaj7"]) await v(a,k); } } ]},
  { label:"Changing quality", shot:"fret", chord:null, steps:[
    { say:"From any drop-2 shape, lower the seventh by one fret for a dominant seven, then lower the third for minor seven. One finger at a time.", do:async a=>{ await a.sleep(6000); for(const k of ["Cmaj7","C7","Cm7"]) await v(a,k); await a.clear(); a.pickup(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Drop-2", text:"Play the four inversions of Cmaj7 on the top four strings, then change one into C7 and Cm7. Try the seventh-chords quiz. Continue when you're ready." } },
    { say:"With drop-2 voicings, you can harmonise any melody. They're worth every minute.", do:async a=>{ a.pickup("neck"); for(const k of ["Cmaj7d","Cmaj7"]) await v(a,k); await a.clear(); a.pickup(null); } } ]}
 ]};
