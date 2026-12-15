/* Bass b1-4: roots of the chords. */
import { tips, bline } from "../lib.mjs";
const R={C:[3,3,4],G:[4,3,4],A:[3,0],Am:[3,0],D:[2,0],E:[4,0],Em:[4,0],F:[4,1,1]};
const roots=async(a,names,beats=4,bpm=90)=>{ for(const n of names){ const r=R[n]; await bline(a,Array(beats).fill(r),bpm,1,0); } };
export default { title:"Roots of the chords", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The most important note a bass player plays is the root: the note a chord is named after. On a C chord, play C. On G, play G. On A minor, play A. Simple, and incredibly effective.", do:async a=>{ a.rig("bassdi"); await a.sleep(8500); await roots(a,["C","G","Am","F"],4,100); a.rig(null); } } ]},
  { label:"Reading chord symbols", shot:"face", chord:null, steps:[
    { say:"In a chord chart, the letter is the root. C, C minor, C seven and C major seven all have C as the root. Ignore the rest for now: just find the letter.", do:async a=>{ a.board(tips("Find the root",["C, Cm, C7, Cmaj7 → C","Am, A7 → A","F♯m → F♯","G/B → play B (the note after the slash)"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"A progression", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a common progression: C, G, A minor, F. Play each root four times, in quarter notes. C on the A string third fret; G on the E string third fret; A open; F on the E string first fret.", do:async a=>{ a.rig("bassdi"); await a.sleep(9500); await roots(a,["C","G","Am","F"],4,80); a.rig(null); } } ]},
  { label:"Changing in time", shot:"both", chord:null, steps:[
    { say:"The new root must land exactly on beat one of the new bar. Look ahead to the next chord while you play the current one.", do:async a=>{ a.rig("bassdi"); await a.sleep(5000); await roots(a,["G","D","Em","C"],4,90); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Roots", text:"Open the progression builder, choose C–G–Am–F, and play the roots in quarter notes along with it. Continue when you're ready." } },
    { say:"Roots on time: that alone makes you a useful bass player in any band.", do:async a=>{ a.rig("bassdi"); await roots(a,["C","G","Am","F"],2,100); a.rig(null); } } ]}
 ]};
