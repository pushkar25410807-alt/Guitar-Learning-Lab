/* Lesson 3-1: key signatures, with many worked examples on the staff. */
import { tips } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const K=(key,notes,label,x={})=>Object.assign({key,notes,label},x);
const inKey=(str,key)=>Gs(str).map(n=>/[#b]/.test(n.p)? Object.assign(n,{acc:false}) : n);
export default { title:"Key signatures", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Imagine a song where every F is sharp. Writing a sharp in front of every single F would clutter the page. So musicians write the sharp once, at the start of every line, right after the clef. That's a key signature. In this lesson we'll read lots of them, and play melodies in each key, so you see exactly how they work.",
      do:async a=>{ a.mus(K(1, inKey("G4 A4 B4 C5 D5 E5 F#5 G5"), "G major: one sharp, F♯")); } } ]},
  { label:"What it means", shot:"face", chord:null, steps:[
    { say:"Here are two ways to write the same scale. On the left, without a key signature, the F needs its own sharp sign.",
      do:async a=>{ await show(a, K(0, Gs("G4 A4 B4 C5 D5 E5 F#5 G5"), "No key signature: the sharp is written on the note"), 110); } },
    { say:"Now with the key signature. The sharp sits on the top line, which is F. There's no sign on the note itself, but it's still F sharp. It sounds exactly the same.",
      do:async a=>{ await show(a, K(1, inKey("G4 A4 B4 C5 D5 E5 F#5 G5"), "Key signature: every F is F♯"), 110); } },
    { say:"And the rule covers every octave. The sharp is written on the top-line F, but the F in the bottom space is sharp too. Listen to both F sharps in this little phrase.",
      do:async a=>{ await show(a, K(1, inKey("E4 F#4 G4 D5 E5 F#5 G5"), "Both F's are F♯: low and high"), 96); } } ]},
  { label:"The order of sharps", shot:"face", chord:null, steps:[
    { say:"Sharps always appear in the same order: F, C, G, D, A, E, B. A handy sentence: Father Charles Goes Down And Ends Battle. One sharp is G major. Two sharps, F and C, is D major.",
      do:async a=>{ await show(a, K(2, inKey("D4 E4 F#4 G4 A4 B4 C#5 D5"), "D major: F♯ and C♯"), 110); } },
    { say:"Three sharps, F, C and G, is A major. Listen to the G sharp near the top, leading up to A.",
      do:async a=>{ await show(a, K(3, inKey("A3 B3 C#4 D4 E4 F#4 G#4 A4"), "A major: F♯ C♯ G♯"), 110); } },
    { say:"Four sharps is E major, and so on up to seven sharps for C sharp major, which you'll rarely meet on guitar.",
      do:async a=>{ await show(a, K(4, inKey("E4 F#4 G#4 A4 B4 C#5 D#5 E5"), "E major: F♯ C♯ G♯ D♯"), 110); } } ]},
  { label:"The order of flats", shot:"face", chord:null, steps:[
    { say:"Flats come in the reverse order: B, E, A, D, G, C, F. Battle Ends And Down Goes Charles' Father. One flat, B flat, is F major.",
      do:async a=>{ await show(a, K(-1, inKey("F4 G4 A4 Bb4 C5 D5 E5 F5"), "F major: B♭"), 110); } },
    { say:"Two flats, B and E, is B flat major.",
      do:async a=>{ await show(a, K(-2, inKey("Bb3 C4 D4 Eb4 F4 G4 A4 Bb4"), "B♭ major: B♭ E♭"), 110); } },
    { say:"Three flats, B, E and A, is E flat major. Notice each flat sits on the line or space of the note it flattens.",
      do:async a=>{ await show(a, K(-3, inKey("Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5"), "E♭ major: B♭ E♭ A♭"), 110); } } ]},
  { label:"Naming the key", shot:"face", chord:null, steps:[
    { say:"Two quick tricks name any key. For sharps: take the last sharp, and go up a half step. Last sharp C sharp: the key is D. Last sharp G sharp: the key is A.",
      do:async a=>{ a.board(tips("Name the key",["Sharps: last sharp + a half step","F♯ → G · C♯ → D · G♯ → A · D♯ → E","Flats: the second-last flat","B♭ E♭ → B♭ · B♭ E♭ A♭ → E♭","One flat = F major","No sharps or flats = C major (or A minor)"])); await a.sleep(9000); } },
    { say:"For flats: the second-to-last flat is the key. B flat, E flat, A flat: the second-last is E flat, so it's E flat major. One flat on its own is F major. And no sharps or flats at all means C major." } ]},
  { label:"Quiz: name these keys", shot:"face", chord:null, steps:[
    { say:"Try these. Pause after each one and name the key before I do. First: two sharps.",
      do:async a=>{ a.mus(K(2, [G("r","w")], "Two sharps: which key?")); await a.sleep(3500); a.mus(K(2, [G("r","w")], "Last sharp C♯ → D major")); await a.sleep(2000); } },
    { say:"Next: two flats.",
      do:async a=>{ a.mus(K(-2, [G("r","w")], "Two flats: which key?")); await a.sleep(3500); a.mus(K(-2, [G("r","w")], "Second-last flat B♭ → B♭ major")); await a.sleep(2000); } },
    { say:"And four sharps.",
      do:async a=>{ a.mus(K(4, [G("r","w")], "Four sharps: which key?")); await a.sleep(3500); a.mus(K(4, [G("r","w")], "Last sharp D♯ → E major")); await a.sleep(2000); } } ]},
  { label:"Major or minor?", shot:"face", chord:null, steps:[
    { say:"Every key signature is shared by a major key and its relative minor, three half steps lower. One sharp is G major or E minor. To tell which, look at the last note, and the chords. This melody in one sharp ends on E, and sounds sad: it's E minor.",
      do:async a=>{ await show(a, K(1, inKey("E4 G4 B4 A4 G4 F#4 E4h"), "One sharp, ending on E: E minor"), 90); } } ]},
  { label:"Naturals cancel", shot:"face", chord:null, steps:[
    { say:"Sometimes a melody leaves the key for a moment. A natural sign cancels the key signature, but only until the bar line. In this example, the second F has a natural, so it's F, not F sharp. In the next bar, F is sharp again.",
      do:async a=>{ await show(a, K(1, [G("G4"),G("F#4","q",{acc:false}),G("Fn4","q",{s:4,f:3,fi:3,m:53}),G("E4"), G("D4"),G("F#4","q",{acc:false}),G("G4","h")], "The natural lasts only until the bar line"), 84); } } ]},
  { label:"Reading in a key", shot:"fret", pip:true, chord:null, steps:[
    { say:"Before you play any piece, look at the key signature and say the sharps or flats out loud. Then play. Here's a melody in D major. Remember: every F and every C is sharp.",
      do:async a=>{ await show(a, K(2, inKey("D5 C#5 B4 A4 B4 C#5 D5h F#4 G4 A4 B4 A4w"), "D major: watch the F♯ and C♯"), 88, {wait:4000}); } },
    { say:"And one in F major, where every B is B flat.",
      do:async a=>{ await show(a, K(-1, inKey("F4 A4 C5 Bb4 A4 G4 F4h C5 Bb4 A4 G4 F4w"), "F major: every B is B♭"), 88, {wait:3000}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read key signatures", text:"Open the circle of fifths. For the keys with 1–4 sharps and 1–3 flats, name the key from the signature using the two tricks. Then play the D major melody slowly. Continue when you're ready." } },
    { say:"Key signatures save a lot of ink, and once you know them, a lot of thinking too. Always check the key signature first." } ]}
 ]};
