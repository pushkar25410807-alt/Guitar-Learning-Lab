/* Lesson 3-13: note and rest values, beaming and grouping, with many examples. */
import { tips } from "../lib.mjs";
import { G, Gs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
export default { title:"Note and rest values at a glance", minutes:14,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"On the staff, the shape of a note tells you how long it lasts. Whole, half, quarter, eighth and sixteenth notes, each half as long as the one before. Every note has a matching rest, a silence of the same length. Let's see and hear each one.",
      do:async a=>{ a.mus(M(counts(Gs("G4w G4h G4h G4q G4q G4q G4q")),"Each value is half the one before")); } } ]},
  { label:"Whole, half, quarter", shot:"face", chord:null, steps:[
    { say:"A whole note is an open oval with no stem. It lasts four beats: count one, two, three, four, and hold it all the way.",
      do:async a=>{ await show(a, M(counts(Gs("G4w")),"Whole note: 4 beats"), 70); } },
    { say:"A half note has an open head and a stem. Two beats each. Two half notes fill a bar of four.",
      do:async a=>{ await show(a, M(counts(Gs("G4h A4h")),"Half notes: 2 beats each"), 70); } },
    { say:"A quarter note has a filled head and a stem. One beat each. It's the beat you tap your foot to in four-four.",
      do:async a=>{ await show(a, M(counts(Gs("G4 A4 B4 A4")),"Quarter notes: 1 beat each"), 70); } } ]},
  { label:"Eighths and sixteenths", shot:"face", chord:null, steps:[
    { say:"An eighth note adds a flag. Two eighths fill one beat, so we count one and, two and. When eighths come in groups, the flags join into a beam, which shows you where each beat starts.",
      do:async a=>{ await show(a, M(counts(Gs("G4e A4e B4e A4e G4e A4e B4e G4e")),"Eighth notes: two per beat, beamed in beats"), 70); } },
    { say:"A sixteenth note has two flags, or two beams. Four sixteenths fill one beat: one e and a, two e and a.",
      do:async a=>{ await show(a, M(counts(Gs("G4s A4s B4s A4s G4s A4s B4s A4s G4q G4q")),"Sixteenths: four per beat"), 60); } },
    { say:"Here they are all together in one bar: a half note, a quarter, and two eighths. Count it as you listen.",
      do:async a=>{ await show(a, M(counts(Gs("B4h A4 G4e A4e B4w")),"Mixing values"), 70); } } ]},
  { label:"Rests", shot:"face", chord:null, steps:[
    { say:"Every value has a rest. The whole rest hangs below the fourth line. The half rest sits on top of the middle line. A trick: the half rest looks like a hat, the whole rest like a hole.",
      do:async a=>{ a.mus(M(counts(Gs("r:w r:h r:h")),"Whole rest (hangs) · half rests (sit)")); await a.sleep(8000); } },
    { say:"The quarter rest is a squiggle, the eighth rest looks like a seven, and the sixteenth rest has two hooks. In this example, listen to the silences. They are counted just like notes.",
      do:async a=>{ await show(a, M(counts(Gs("G4 r:q G4 r:q G4e r:e G4e r:e G4 r:q")),"Rests are counted silences"), 70); } },
    { say:"When you reach a rest, stop the string. Lift the finger slightly, or touch the open string with your hand. A rest is part of the rhythm, not a pause to look at the next note." } ]},
  { label:"Beaming and grouping", shot:"face", chord:null, steps:[
    { say:"Beams group notes into beats, so you can see the beat at a glance. In this bar, each beamed group is exactly one beat long: two eighths, then four sixteenths, then two eighths. Find the four beats by looking at the groups.",
      do:async a=>{ await show(a, M(counts(Gs("G4e A4e A4s B4s A4s G4s B4e A4e G4")),"Beams start a new group on each beat"), 66); } },
    { say:"And in six-eight time, beams group eighths in threes, because the beat is a dotted quarter.",
      do:async a=>{ await show(a, M(counts(Gs("G4e A4e B4e C5e B4e A4e G4q. r:q."),{eighths:true,beats:6}),"6/8: beamed in groups of three",{time:"6/8"}), 120); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Now you read. The counts are hidden. Tap the beat, and count each bar in your head. Then the counts will appear and we'll play it together.",
      do:async a=>{ await readFirst(a, M(counts(Gs("G4 A4e B4e C5h B4 r:q A4e G4e A4")),"Exercise 1"), 70, 7000); } },
    { say:"Here's another, with sixteenths and rests.",
      do:async a=>{ await readFirst(a, M(counts(Gs("G4s A4s B4s A4s G4 r:e G4e A4 B4h. r:q")),"Exercise 2"), 64, 7000); } },
    { say:"And one more, a little longer.",
      do:async a=>{ await readFirst(a, M(counts(Gs("E5e D5e C5 D5e E5e C5 B4 A4s B4s C5e B4h D5e C5e B4e A4e G4h")),"Exercise 3"), 72, 8000); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Values in 4/4",["Whole 4 · half 2 · quarter 1","Eighth ½ (1 &) · sixteenth ¼ (1 e & a)","Every note has a matching rest","Beams show where each beat starts","Stop the string on a rest"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count the values", text:"Open the rhythm trainer, or a song in play-along with counts hidden. Clap each bar while counting out loud before playing it. Continue when you're ready." } },
    { say:"Note values are the alphabet of rhythm. Read them every day, and they'll become second nature." } ]}
 ]};
