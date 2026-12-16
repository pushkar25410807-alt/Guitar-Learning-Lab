/* Lesson 3-5: ornaments, grace notes, octave signs and other marks — each shown written, then written out and played. */
import { tips } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
async function pair(a, written, realised, label1, label2, bpm=72){ a.mus(M(written,label1)); await a.sleep(3500); a.mus(M(realised,label2)); await a.sleep(1200); await a.playScore(realised,bpm,{click:true}); }
export default { title:"Ornaments and octave signs", minutes:15,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Ornaments are small decorations on a note: trills, mordents, turns and grace notes. They're written as small symbols, to keep the page clean, and you play them as quick groups of notes. For each one, we'll see the symbol, then the notes it stands for, and hear it.",
      do:async a=>{ const n=Gs("E5 D5 C5 B4"); n[0].orn="tr"; n[1].orn="mord"; n[2].orn="turn"; n[3].gr="C5"; a.mus(M(n,"tr · mordent · turn · grace note")); } } ]},
  { label:"Trill", shot:"face", chord:null, steps:[
    { say:"A trill, marked t r, is a rapid alternation between the written note and the note above it in the key. On guitar, trills are played with hammer-ons and pull-offs.",
      do:async a=>{ const w=Gs("D5h C5h"); w[0].orn="tr"; const r=Gs("D5s E5s D5s E5s D5s E5s D5s E5s C5h"); await pair(a, w, r, "Written: tr on D", "Played: D E D E… very fast", 66); } },
    { say:"Here's the trill on the guitar: hammer on and pull off between the two frets, as fast and evenly as you can.",
      do:async a=>{ for(let k=0;k<4;k++){ await a.hammer(2,3,5,3,4); await a.pull(2,5,3,4,3); } } } ]},
  { label:"Mordent and turn", shot:"face", chord:null, steps:[
    { say:"A mordent, a short squiggle, is one quick flick: the note, the note above, and back. With a line through it, it goes to the note below instead.",
      do:async a=>{ const w=Gs("C5 G4 A4 B4"); w[0].orn="mord"; const r=Gs("C5s D5s C5e G4 A4 B4"); await pair(a, w, r, "Written: mordent on C", "Played: C D C", 70); } },
    { say:"A turn, the sideways S, wraps around the note: the note above, the note, the note below, and the note again.",
      do:async a=>{ const w=Gs("E5h D5h"); w[0].orn="turn"; const r=Gs("F5s E5s D5s E5s E5 D5h"); await pair(a, w, r, "Written: turn on E", "Played: F E D E", 70); } } ]},
  { label:"Grace notes", shot:"face", chord:null, steps:[
    { say:"A grace note is a small note before the main note. With a slash through its stem, called an acciaccatura, it's crushed in as fast as possible, right on the beat. On guitar, it's usually a quick hammer-on or slide.",
      do:async a=>{ const w=Gs("E5 D5 C5h"); w[0].gr="D5"; w[2].gr="B4"; await show(a, M(w,"Grace notes: crushed in quickly"), 72); } },
    { say:"Without the slash, it's an appoggiatura: it leans, taking about half the main note's value. Listen to the difference: the lean is slower and more expressive.",
      do:async a=>{ const w=Gs("D5h C5h"); w[0].gr="E5"; w[0].app=true; const r=Gs("E5 D5 C5h"); await pair(a, w, r, "Written: appoggiatura (leaning note)", "Played: E takes half the value", 72); } } ]},
  { label:"Octave signs", shot:"face", chord:null, steps:[
    { say:"High notes need many ledger lines, which are hard to read. The sign 8 v a, with a dashed line, means: play everything under the line an octave higher than written. These notes look like they're in the staff, but they sound an octave up.",
      do:async a=>{ const w=Gs("C5 D5 E5 G5 E5 C5h"); w[0].oct="8va"; w[5].oct="end"; const MID={C5:72,D5:74,E5:76,G5:79}; await show(a, M(w.map(n=>Object.assign({},n,{m: MID[n.p], s:undefined})), "8va: play an octave higher"), 96); } },
    { say:"Here's what that saves you from writing: the same notes with ledger lines. Much harder to read!",
      do:async a=>{ const n=Gs("C6 D6 E6 G6 E6 C6h"); await show(a, M(n,"Without 8va: many ledger lines"), 96); } },
    { say:"8 v b, below the notes, means an octave lower. And the word loco means: back to normal." } ]},
  { label:"Other marks", shot:"face", chord:null, steps:[
    { say:"A few more marks you'll meet. A comma above the staff is a breath mark: a tiny break. Two slanted lines, a caesura, is a full stop before continuing. A wavy line before a chord means arpeggiate it, rolling it from the bottom up.",
      do:async a=>{ a.board(tips("Other marks",["tr · trill","Squiggle = mordent · sideways S = turn","Small note · grace note","8va / 8vb · octave up / down, loco · back","’ breath mark · // caesura","Wavy line · roll the chord"])); await a.sleep(11000); a.board(""); } },
    { say:"Here's a rolled chord: notice how each note sounds just after the last.",
      do:async a=>{ a.mus(M([G(["C4","E4","G4","C5"],"w",{roll:true})],"Rolled (arpeggiated) chord")); await a.shape([-1,3,2,0,1,0],[0,3,2,0,1,0],400); await a.strum(5,1,true); await a.sleep(1500); await a.clear(); } } ]},
  { label:"In a melody", shot:"face", chord:null, steps:[
    { say:"Now read a short melody with ornaments. Spot each one, then listen to how it's played.",
      do:async a=>{ const w=Gs("G4 B4 D5 C5 B4 A4 G4h"); w[3].orn="mord"; w[2].gr="C5"; w[6].orn="tr"; a.mus(M(w,"Find the ornaments")); await a.sleep(6000);
        const r=Gs("G4 B4 D5 C5s D5s C5e B4 A4 G4s A4s G4s A4s G4s A4s G4s A4s"); a.mus(M(r,"How it's played")); await a.sleep(1000); await a.playScore(r, 80, {click:true}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play an ornament", text:"On the B string, play C (1st fret) and add a mordent with a quick hammer-on to D (3rd fret) and pull-off back. Then try a trill for two beats. Continue when you're ready." } },
    { say:"Ornaments are the sparkle on a melody. Learn the symbols, and play them lightly." } ]}
 ]};
