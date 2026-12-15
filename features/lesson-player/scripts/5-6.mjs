/* Lesson 5-6: triads and inversions. */
import { tips } from "../lib.mjs";
const tri=async(a,frets,fingers)=>{ await a.shape(frets,fingers,600); await a.sleep(150); for(const s of [3,2,1]) { a.pluck(s,0.5); await a.sleep(220); } await a.chordStrum(); await a.sleep(500); };
export default { title:"Triads and inversions", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Big open chords sound full, but small three-note triads on the top strings sound light and clear. They're perfect for a second guitar, for funk, and for adding sparkle to a song. Here's C major three ways.", do:async a=>{ await a.sleep(7000); await tri(a,[-1,-1,-1,5,5,3],[0,0,0,3,4,1]); await tri(a,[-1,-1,-1,9,8,8],[0,0,0,2,1,1]); await tri(a,[-1,-1,-1,12,13,12],[0,0,0,1,2,1]); await a.clear(); } } ]},
  { label:"What's an inversion", shot:"face", chord:null, steps:[
    { say:"A triad has three notes, so there are three ways to stack them. Root position has the root at the bottom: C, E, G. First inversion puts the third at the bottom: E, G, C. Second inversion puts the fifth at the bottom: G, C, E.", do:async a=>{ a.board(tips("C major inversions",["Root position: C E G","1st inversion: E G C","2nd inversion: G C E","Same chord, different colour"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"On the top strings", shot:"fret", chord:null, steps:[
    { say:"On strings three, two and one, the three shapes climb the neck. Second inversion near the fifth fret, root position near the eighth, and first inversion around the twelfth.", do:async a=>{ await a.sleep(7000); await tri(a,[-1,-1,-1,5,5,3],[0,0,0,3,4,1]); await tri(a,[-1,-1,-1,9,8,8],[0,0,0,2,1,1]); await tri(a,[-1,-1,-1,12,13,12],[0,0,0,1,2,1]); } },
    { say:"Lower the third by one fret in each shape, and they become minor. Here's C minor.", do:async a=>{ await a.sleep(3500); await tri(a,[-1,-1,-1,5,4,3],[0,0,0,3,2,1]); await tri(a,[-1,-1,-1,8,8,8],[0,0,0,1,1,1]); await a.clear(); } } ]},
  { label:"Using them", shot:"neck", chord:null, steps:[
    { say:"In a song, choose the inversion that's closest to where your hand already is. G to C, for example, can move by just one or two frets. That's smooth voice leading.", do:async a=>{ await a.sleep(6500); await tri(a,[-1,-1,-1,7,8,7],[0,0,0,1,2,1]); await tri(a,[-1,-1,-1,9,8,8],[0,0,0,2,1,1]); await tri(a,[-1,-1,-1,7,8,7],[0,0,0,1,2,1]); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Three inversions", text:"Play C major in three inversions on strings 3, 2 and 1, going up and back down the neck. Then try C minor. Continue when you're ready." } },
    { say:"Triads are small, but they unlock the whole neck. Use them everywhere.", do:async a=>{ await tri(a,[-1,-1,-1,5,5,3],[0,0,0,3,4,1]); await a.clear(); } } ]}
 ]};
