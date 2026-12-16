/* Lesson 3-8: two voices on one staff — melody stems up, bass stems down — with TAB, read and played. */
import { tips } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label,voices:true,tab:true},x);
const L=(p,d,s,f)=>({p,d,s,f});
export default { title:"Two voices on one staff", minutes:15,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"In fingerstyle and classical guitar, you play a melody and a bass line at the same time. Both are written on one staff. The trick is the stems: the melody's stems point up, and the bass notes' stems point down. Read them as two separate lines that happen to share a staff.",
      do:async a=>{ a.mus(M([G("E5","h",{low:L("E3","h",6,0)}),G("G5","h",{low:L("C4","h",5,3)})],"Melody: stems up · bass: stems down")); } } ]},
  { label:"One voice at a time", shot:"face", chord:null, steps:[
    { say:"First, just the bass voice: stems down, played with the thumb, p. Open E, then A, then D.",
      do:async a=>{ const n=[G("r","h",{low:L("E3","h",6,0)}),G("r","h",{low:L("A3","h",5,0)}),G("r","w",{low:L("D4","w",4,0)})].map(x=>Object.assign(x,{p:"r"})); await show(a, M(n,"Bass voice alone (thumb)"), 72); } },
    { say:"Now just the melody: stems up, played with the fingers.",
      do:async a=>{ await show(a, M(Gs("B4 C5 D5 E5 D5 C5 B4h"),"Melody voice alone (fingers)"), 72); } },
    { say:"And both together. Each bass note sounds with the melody note above it, and rings while the melody moves on.",
      do:async a=>{ const n=Gs("B4 C5 D5 E5 D5 C5 B4h"); n[0].low=L("E3","h",6,0); n[2].low=L("A3","h",5,0); n[4].low=L("D4","h",4,0); n[6].low=L("G3","h",6,3); await show(a, M(n,"Both voices together"), 72); } } ]},
  { label:"Rests in a voice", shot:"face", chord:null, steps:[
    { say:"Each voice must add up to a full bar on its own. When one voice is silent, it shows a rest, placed high for the melody, or low for the bass. Here the melody starts after the bass, on beat two.",
      do:async a=>{ const n=[G("r","q",{low:L("A3","w",5,0)}),...Gs("C5 E5 A5"), G("r","q",{low:L("E3","w",6,0)}),...Gs("B4 D5 G#5")]; await show(a, M(n,"The melody rests on beat 1"), 80); } } ]},
  { label:"Arpeggio pattern", shot:"pick", chord:null, steps:[
    { say:"In fingerstyle patterns, the bass often holds a half or whole note while the fingers play an arpeggio above. Read the bass note first, then the eighth notes above it.",
      do:async a=>{ const n=Gs("G4e B4e D5e B4e G4e B4e D5e B4e G4e C5e E5e C5e G4e C5e E5e C5e"); n[0].low=L("G3","w",6,3); n[8].low=L("C4","w",5,3); await show(a, M(n,"Bass whole notes under an eighth-note arpeggio"), 92); } } ]},
  { label:"Classical example", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a short classical-style study, in the style of a Carulli or Sor exercise. The thumb plays the bass on beats one and three, while the melody moves above. Read the stems carefully.",
      do:async a=>{ const n=Gs("E5 D5 C5 B4 C5 D5 E5h"); n[0].low=L("A3","h",5,0); n[2].low=L("E3","h",6,0); n[4].low=L("A3","h",5,0); n[6].low=L("C4","h",5,3); await show(a, M(n,"Two-voice study"), 76, {wait:5000}); } },
    { say:"And a second study, with the bass moving in quarter notes under a slower melody.",
      do:async a=>{ const m=Gs("E5 E5 E5 D5 C5 C5 C5 B4"); const lows=[["C4",5,3],["G3",6,3],["E4",4,2],["G3",6,3],["F3",6,1],["A3",5,0],["G3",6,3],["G3",6,3]]; m.forEach((x,i)=>x.low=L(lows[i][0],"q",lows[i][1],lows[i][2])); m[0].tie=true; m[1].tie=true; m[4].tie=true; m[5].tie=true;
        await show(a, M(m,"Bass in quarters under a tied melody"), 76, {wait:4000}); } } ]},
  { label:"How to read it", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading two voices",["Stems up = melody (fingers i m a)","Stems down = bass (thumb p)","Each voice fills the bar on its own","Read the bass first, then the melody","Let bass notes ring for their full value"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Two voices", text:"Open a classical piece in play-along, such as the Minuet. Play only the stems-down notes, then only the stems-up notes, then both. Continue when you're ready." } },
    { say:"Two voices on one staff is how guitar music speaks. Separate them in your eyes, and your hands will follow." } ]}
 ]};
