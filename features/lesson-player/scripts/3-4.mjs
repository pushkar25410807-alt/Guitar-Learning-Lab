/* Lesson 3-4: the road map — repeats, endings, D.C., D.S., Coda and Fine — with the cursor following the jumps. */
import { tips } from "../lib.mjs";
import { Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
export default { title:"The road map: repeats, endings, dynamics", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Songs repeat a lot: verses, choruses, endings. Instead of writing everything out again, the score uses road signs that tell you where to jump. In this lesson, watch the blue cursor: it follows the road map exactly as you should.",
      do:async a=>{ a.mus(M([{bar:"|:"},...Gs("G4 A4 B4 C5 D5w"),{bar:":|"}],"A repeat sign")); } } ]},
  { label:"Repeat signs", shot:"face", chord:null, steps:[
    { say:"A thick and thin bar line with two dots is a repeat sign. When you reach the end repeat, go back to the start repeat, and play that section again. If there's no start repeat, go back to the very beginning. Follow the cursor.",
      do:async a=>{ await show(a, M([{bar:"|:"},...Gs("G4 A4 B4 C5 D5 C5 B4h"),{bar:":|"},...Gs("G4w")],"Play bars 1–2 twice, then go on"), 110, {repeats:true}); } },
    { say:"Here, only the middle bars repeat. The first bar is played once, then bars two and three twice.",
      do:async a=>{ await show(a, M([...Gs("C5 B4 A4 G4"),{bar:"|:"},...Gs("E4 F4 G4 A4 B4 A4 G4h"),{bar:":|"},...Gs("C5w")],"Only the section inside the dots repeats"), 120, {repeats:true}); } } ]},
  { label:"First and second endings", shot:"face", chord:null, steps:[
    { say:"First and second endings, also called volta brackets, change the last bar of a repeat. Play through the first ending and repeat. The second time, skip the first ending and jump to the second.",
      do:async a=>{ await show(a, M([{bar:"|:"},...Gs("G4 B4 D5 B4 C5 A4 F4 A4"),{volta:"1."},...Gs("G4 F4 E4 D4"),{bar:":|"},{volta:"end"},{volta:"2."},...Gs("G4w"),{volta:"end"}],"1st time: ending 1 · 2nd time: ending 2"), 120, {repeats:true}); } },
    { say:"Songs use this all the time: a verse repeats, with a turnaround the first time and a strong ending the second time." } ]},
  { label:"D.C. and Fine", shot:"face", chord:null, steps:[
    { say:"D.C. stands for Da Capo, from the head: go back to the very beginning. D.C. al Fine means go back to the start, and stop at the word Fine, which means the end.",
      do:async a=>{ await show(a, M([...Gs("C5 D5 E5 C5 G4w"),{bar:"||"},{fine:true},...Gs("A4 B4 C5 A4 G4w"),{dc:true,text:"D.C. al Fine"}],"D.C. al Fine: back to the start, stop at Fine"), 120, {repeats:true}); } } ]},
  { label:"D.S. and Coda", shot:"face", chord:null, steps:[
    { say:"D.S. stands for Dal Segno, from the sign. The segno looks like a slanted S with dots. D.S. al Coda means: jump back to the sign, play until To Coda, then jump to the coda symbol, a circle with a cross, which is the ending.",
      do:async a=>{ await show(a, M([...Gs("G4 A4 B4 C5"),{segno:true},...Gs("D5 C5 B4 A4"),{tocoda:true},...Gs("G4 A4 B4 G4"),{ds:true,text:"D.S. al Coda"},{bar:"||"},{coda:true},...Gs("G4h D5h G5w")],"D.S. al Coda: sign → To Coda → Coda"), 130, {repeats:true}); } },
    { say:"Before you play, trace the road map with your eyes, or a finger: start, sign, to coda, coda. It takes ten seconds, and saves you from getting lost." } ]},
  { label:"Rehearsal marks", shot:"face", chord:null, steps:[
    { say:"Boxed letters, called rehearsal marks, label sections so the band can say: from letter B. And a thick bar with a number means rest for that many bars.",
      do:async a=>{ a.mus(M([{mark:"A"},...Gs("G4 B4 D5 B4 C5 A4 G4h"),{bar:"||"},{mark:"B"},{mrest:4},...Gs("D5 C5 B4 A4 G4w")],"A, B: rehearsal marks · 4-bar rest")); await a.sleep(9000); } } ]},
  { label:"Read the map", shot:"face", chord:null, steps:[
    { say:"Your turn to read the road map. Pause and work out the order of the bars, then watch the cursor to check.",
      do:async a=>{ const o=M([{bar:"|:"},...Gs("E5 D5 C5 D5"),{volta:"1."},...Gs("E5 E5 E5h"),{bar:":|"},{volta:"end"},{volta:"2."},...Gs("D5 D5 C5h"),{volta:"end"},{bar:"||"},...Gs("G5 E5 C5 E5 D5w"),{dc:true,text:"D.C. al Fine"}],"What order?"); o.notes.splice(o.notes.findIndex(n=>n.volta==="2.")+4,0,{fine:true}); a.mus(o); await a.sleep(9000); await a.playScore(o.notes, 130, {repeats:true, click:true}); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Road map",["‖: :‖ repeat the section","1. 2. endings: first time, second time","D.C. = from the start · Fine = the end","D.S. = from the sign 𝄋","To Coda → jump to the coda ⊕","Trace the map before you play"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Trace the road map", text:"Open a song in play-along. Before playing, trace its repeats, endings and any D.C., D.S. or Coda with your finger. Then play it through. Continue when you're ready." } },
    { say:"Road signs keep scores short and clear. Read the map first, and you'll never get lost in a song." } ]}
 ]};
