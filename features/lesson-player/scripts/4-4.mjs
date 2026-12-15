/* Lesson 4-4: five positions (CAGED). */
import { tips } from "../lib.mjs";
const S=[["C",[-1,3,2,0,1,0],[0,3,2,0,1,0]],["A shape",[-1,3,5,5,5,3],[0,1,2,3,4,1]],["G shape",[8,7,5,5,5,8],[3,2,1,1,1,4]],["E shape",[8,10,10,9,8,8],[1,3,4,2,1,1]],["D shape",[-1,-1,10,12,13,12],[0,0,1,2,4,3]]];
export default { title:"Five positions (CAGED)", minutes:8,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"The CAGED system connects the whole neck using five chord shapes you already know: C, A, G, E and D. Each shape is a window onto one area of the neck, and together they cover everything.", do:async a=>{ await a.sleep(7500); for(const [n,f,fi] of S){ await a.shape(f,fi,500); await a.chordStrum(); await a.sleep(600); } await a.clear(); } } ]},
  { label:"One chord, five places", shot:"neck", chord:null, steps:[
    { say:"Here's a C major chord in five places. First the open C shape.", do:async a=>{ await a.shape(S[0][1],S[0][2],700); await a.chordStrum(); await a.sleep(1000); } },
    { say:"Move up, and C becomes the A shape, barred at the third fret.", do:async a=>{ await a.sleep(2000); await a.shape(S[1][1],S[1][2],800); await a.chordStrum(); await a.sleep(1000); } },
    { say:"Then the G shape around the fifth fret, the E shape barred at the eighth fret, and the D shape around the tenth fret. After that, the C shape again, an octave higher at fret twelve. C, A, G, E, D, and round again.", do:async a=>{ await a.sleep(2000); for(const k of [2,3,4]){ await a.shape(S[k][1],S[k][2],800); await a.chordStrum(); await a.sleep(1200); } } } ]},
  { label:"Scale positions", shot:"fret", chord:null, steps:[
    { say:"Around each chord shape sits a scale position. The chord tones are the strong notes, and the scale fills in between. So when you know where the chord is, you know where the scale is.", do:async a=>{ await a.sleep(1000); await a.clear(); } },
    { say:"Here's the C major scale built around the A shape at the third fret.", do:async a=>{ await a.sleep(2500); await a.seq([[5,3,1],[5,5,3],[4,2,1],[4,3,2],[4,5,4],[3,2,1],[3,4,3],[3,5,4],[2,3,2],[2,5,4],[2,6,4],[1,3,1]].slice(0,10),110,2); } } ]},
  { label:"Learning them", shot:"neck", chord:null, steps:[
    { say:"Learn one position at a time. Spend a week with each: play the chord, the arpeggio and the scale, and find the root notes. Then link two neighbouring positions together.", do:async a=>{ a.board(tips("CAGED",["C · A · G · E · D, then repeat up the neck","Each chord shape has a scale position around it","Learn one per week: chord, arpeggio, scale","Find the roots in every shape"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find C everywhere", text:"Play C in the open shape, then the A shape at fret 3, then the E shape at fret 8. Open scale practice and play the major scale in position 1. Continue when you're ready." } },
    { say:"CAGED turns the fretboard from a mystery into a map. Take it one shape at a time.", do:async a=>{ await a.shape(S[3][1],S[3][2],600); await a.chordStrum(); await a.sleep(800); await a.clear(); } } ]}
 ]};
