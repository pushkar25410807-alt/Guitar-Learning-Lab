/* Lesson 3-11: simple, compound and odd time signatures, with examples in each. */
import { tips } from "../lib.mjs";
import { Gs, counts, show, readFirst } from "../rd.mjs";
const M=(time,notes,label,x={})=>Object.assign({time,notes,label},x);
export default { title:"Compound and odd time signatures", minutes:14,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"The time signature is the pair of numbers after the clef. The top number tells you how many beats are in a bar. The bottom number tells you which note gets one beat: four means a quarter note, eight means an eighth note. Let's hear the common ones, and then the unusual ones.",
      do:async a=>{ a.mus(M("4/4", counts(Gs("G4 A4 B4 C5")), "4/4: four quarter-note beats")); } } ]},
  { label:"Simple time", shot:"face", chord:null, steps:[
    { say:"Four-four, also called common time, has four quarter-note beats. Most pop and film songs use it. Feel the strong first beat.",
      do:async a=>{ await show(a, M("4/4", counts(Gs("C5 E5 G5 E5 F5 D5 B4 G4")), "4/4: ONE two three four"), 96); } },
    { say:"Three-four has three beats per bar: the waltz feel. ONE two three, ONE two three.",
      do:async a=>{ await show(a, M("3/4", counts(Gs("G4 B4 D5 C5 E5 G5 B4h. "),{beats:3}), "3/4: a waltz"), 108); } },
    { say:"Two-four has two beats per bar: a march, or a quick folk tune.",
      do:async a=>{ await show(a, M("2/4", counts(Gs("G4e G4e D5 E5e D5e C5 B4 A4 G4h"),{beats:2}), "2/4: two beats, like a march"), 96); } },
    { say:"And two-two, also called cut time and sometimes written as a C with a line through it, counts the half note as the beat. It looks busy, but feels like two big beats.",
      do:async a=>{ await show(a, M("2/2", Gs("G4h D5h E5 D5 C5 B4 A4w").map((n,i)=>Object.assign(n,{lab:["1","2","1","&","2","&","1"][i]})), "2/2 (cut time): the half note gets the beat"), 120); } } ]},
  { label:"Compound time", shot:"face", chord:null, steps:[
    { say:"In compound time, each beat divides into three, not two. Six-eight has six eighth notes per bar, grouped in two groups of three. So it has two beats, each a dotted quarter. Count one two three, four five six, with the stress on one and four.",
      do:async a=>{ await show(a, M("6/8", counts(Gs("G4e A4e B4e C5e B4e A4e G4q. D5q."),{eighths:true,beats:6}), "6/8: two beats, each split in three"), 150); } },
    { say:"Six-eight is the lilt of many lullabies, folk songs and dadra-style film songs. Here's a dotted-quarter and eighth pattern that's very typical.",
      do:async a=>{ await show(a, M("6/8", counts(Gs("D5q G4e B4q D5e C5q. A4q. B4q G4e A4q F#4e G4q. r:q."),{eighths:true,beats:6}), "Typical 6/8 lilt: long-short"), 150); } },
    { say:"Nine-eight has three of those beats, and twelve-eight has four. Twelve-eight is the slow blues and many ballads: four beats, each with a triplet feel.",
      do:async a=>{ await show(a, M("12/8", counts(Gs("G4e B4e D5e G4e B4e D5e A4e C5e E5e A4e C5e E5e"),{eighths:true,beats:12}), "12/8: four beats of three"), 170); } } ]},
  { label:"Odd times", shot:"face", chord:null, steps:[
    { say:"Odd time signatures combine groups of two and three. Five-four is often felt as three plus two. Listen for the uneven, rolling feel.",
      do:async a=>{ await show(a, M("5/4", Gs("G4 B4 D5 C5 A4 G4 B4 D5 E5 D5").map((n,i)=>Object.assign(n,{lab:String(i%5+1), art: i%5===0||i%5===3? ">" : undefined})), "5/4 as 3 + 2 (accents show the groups)"), 120); } },
    { say:"Seven-eight is often two plus two plus three: a quick, dancing feel heard in Balkan music and some Indian rhythms like rupak, which has seven beats.",
      do:async a=>{ await show(a, M("7/8", Gs("G4e A4e B4e A4e G4e B4e D5e G4e A4e B4e A4e G4e B4e D5e").map((n,i)=>Object.assign(n,{lab:String(i%7+1), art: [0,2,4].includes(i%7)? ">" : undefined})), "7/8 as 2 + 2 + 3",{groups:[1,1,1.5]}), 220); } } ]},
  { label:"Read it first", shot:"face", chord:null, steps:[
    { say:"Your turn to read. Look at the time signature first, and decide how you'll count. Then count the bar in your head before the counts appear.",
      do:async a=>{ await readFirst(a, M("3/4", counts(Gs("D5 B4e C5e D5 G4h. E5 C5e D5e E5 A4h."),{beats:3}), "Exercise 1: 3/4"), 100, 7000); } },
    { say:"And this one in six-eight. Remember: two groups of three.",
      do:async a=>{ await readFirst(a, M("6/8", counts(Gs("B4q A4e G4q A4e B4e C5e D5e G4q. A4q B4e C5e B4e A4e G4q. r:q."),{eighths:true,beats:6}), "Exercise 2: 6/8"), 150, 7000); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Time signatures",["Top: beats per bar · bottom: the beat's note","4/4, 3/4, 2/4: simple, beats split in two","2/2 (cut time): half-note beats","6/8, 9/8, 12/8: compound, beats split in three","5/4, 7/8: mixed groups of 2 and 3"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Feel the meters", text:"Open the metronome and set it to 3/4, then 6/8, then 7/8. Clap along, stressing the first beat of each group. Continue when you're ready." } },
    { say:"Every time signature has its own feel. Count it, then feel it, and soon you won't need to count." } ]}
 ]};
