/* Lesson 3-6: guitar-specific notation — fingering, strings, positions, technique marks, TAB and chord charts — on the staff with TAB. */
import { tips, chordBox } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label,tab:true},x);
export default { title:"TAB, chord charts and guitar marks", minutes:12,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Guitar music has its own extra marks, because the same note can be played in several places on the neck. Fingering numbers, string numbers and position marks tell you where. Technique marks tell you how. And TAB, written under the staff, shows the exact string and fret. Let's read them all, one example at a time.",
      do:async a=>{ const n=Gs("G4 A4 B4 C5 D5w"); a.mus(M(n,"Staff with TAB underneath")); } } ]},
  { label:"Staff and TAB together", shot:"fret", pip:true, chord:null, steps:[
    { say:"The staff shows pitch and rhythm. The TAB below has six lines, one for each string, with the high E at the top. Each number is a fret. Zero means the open string. Read the rhythm from the staff, and the place from the TAB.",
      do:async a=>{ await show(a, M(Gs("G4 A4 B4 C5 D5 C5 B4 A4 G4w"),"Read the rhythm above, the frets below"), 84); } },
    { say:"Chords in TAB are numbers stacked vertically: play them together. Here are C and G.",
      do:async a=>{ const c=G(["C4","E4","G4","C5","E5"],"h",{sf:[[5,3],[4,2],[3,0],[2,1],[1,0]],ch:"C"}), g=G(["G3","B3","D4","G4","B4","G5"],"h",{sf:[[6,3],[5,2],[4,0],[3,0],[2,0],[1,3]],ch:"G"});
        a.mus(M([c,g],"Stacked numbers = a chord")); await a.shape([-1,3,2,0,1,0],[0,3,2,0,1,0],400); await a.chordStrum(); await a.sleep(900); await a.shape([3,2,0,0,0,3],[2,1,0,0,0,3],400); await a.chordStrum(); await a.sleep(900); await a.clear(); } } ]},
  { label:"Fingering numbers", shot:"fret", pip:true, chord:null, steps:[
    { say:"Small numbers beside the notes are left-hand fingers: one is the index, two the middle, three the ring, four the little finger, and zero means an open string. In classical music, the right hand uses letters: p for thumb, i, m and a for index, middle and ring.",
      do:async a=>{ const n=Gs("C5 D5 E5 F5 G5 F5 E5 D5 C5w"); const fz=["1","3","0","1","3","1","0","3","1"]; n.forEach((x,i)=>x.fing=fz[i]); await show(a, M(n,"Left-hand fingers: 0 1 2 3 4"), 84); } } ]},
  { label:"Strings and positions", shot:"neck", chord:null, steps:[
    { say:"A number in a circle is a string number. This E is played on the second string, fifth fret, instead of the open first string. It sounds the same pitch, but warmer.",
      do:async a=>{ const n=[G("E5","h",{s:1,f:0}), G("E5","h",{s:2,f:5,fi:4,str:2})]; await show(a, M(n,"Same E: open string 1, then ② at fret 5"), 60); } },
    { say:"A Roman numeral marks the position: the fret where your first finger sits. Position five means the first finger at the fifth fret. Here's a scale in fifth position.",
      do:async a=>{ const n=[G("A4","q",{s:3,f:2,fi:1}),G("B4","q",{s:3,f:4,fi:3}),G("C5","q",{s:2,f:1,fi:1}),G("D5","q",{s:2,f:3,fi:3})]; const p5=[G("A4","q",{s:4,f:7,fi:3,pos:"V"}),G("B4","q",{s:4,f:9,fi:4}),G("C5","q",{s:3,f:5,fi:1}),G("D5","q",{s:3,f:7,fi:3})];
        await show(a, M(n.concat(p5),"Same notes: first position, then position V"), 76); } } ]},
  { label:"Technique marks", shot:"fret", pip:true, chord:null, steps:[
    { say:"Technique marks sit above the staff or between TAB numbers. H is a hammer-on, P is a pull-off, and a slanted line or s l is a slide. The notes are joined by a slur, and only the first is picked.",
      do:async a=>{ const n=[G("A4","q",{s:3,f:2}),G("B4","q",{s:3,f:4,tech:"H"}),G("B4","q",{s:3,f:4}),G("A4","q",{s:3,f:2,tech:"P"}),G("C5","q",{s:2,f:1}),G("D5","q",{s:2,f:3,tech:"sl."}),G("E5","h",{s:1,f:0})];
        n[0].sl="("; n[1].sl=")"; n[2].sl="("; n[3].sl=")"; n[4].sl="("; n[5].sl=")"; a.mus(M(n,"H · P · sl.")); await a.sleep(1000);
        await a.hammer(3,2,4,1,3); await a.sleep(300); await a.pull(3,4,2,3,1); await a.sleep(300); await a.slide(2,1,3,1); await a.sleep(300); a.pluck(1); await a.sleep(900); } },
    { say:"A bend is marked B U or with a curved arrow in TAB, with the amount: full means a whole step. P M under notes means palm mute, and a dashed line shows how long to keep it. Let ring means let the notes sustain into each other.",
      do:async a=>{ const n=[G("D5","h",{s:3,f:7,fi:3,tech:"BU full"}),G("E3","q",{s:6,f:0,tech:"P.M."}),G("E3","q",{s:6,f:0})]; a.mus(M(n,"Bend (full = whole step) · palm mute")); await a.sleep(800); await a.bend(3,7,2,3,true); await a.sleep(300); a.palmNote(6); await a.sleep(300); a.palmNote(6); await a.sleep(700); } } ]},
  { label:"Chord symbols and diagrams", shot:"face", chord:null, steps:[
    { say:"Chord symbols, like G or E minor or D seven, are written above the staff. Often you'll also see a chord diagram: a picture of the fretboard with dots for the fingers, an O for open strings and an X for strings not played.",
      do:async a=>{ a.board(`<div class="lp-cards">${chordBox("G",[3,2,0,0,0,3],[2,1,0,0,0,3])}${chordBox("Em",[0,2,2,0,0,0],[0,2,3,0,0,0])}${chordBox("D7",[-1,-1,0,2,1,2],[0,0,0,2,1,3])}</div>`); await a.sleep(9000); } },
    { say:"Slash notation shows rhythm without exact notes: slashes for each beat, with the chord symbol above. Strum the chord in that rhythm. Here, four strums of G, then two of C and two of D.",
      do:async a=>{ const sl=(ch,d)=>({p:"B4",d,head:"/",ch,sound:false}); const n=[sl("G","q"),sl(undefined,"q"),sl(undefined,"q"),sl(undefined,"q"),sl("C","q"),sl(undefined,"q"),sl("D","q"),sl(undefined,"q")]; a.mus(Object.assign(M(n,"Slash notation: strum the rhythm"),{tab:false}));
        for(const [c,k] of [["G",4],["C",2],["D",2]]){ const CH={G:[[3,2,0,0,0,3],[2,1,0,0,0,3]],C:[[-1,3,2,0,1,0],[0,3,2,0,1,0]],D:[[-1,-1,0,2,3,2],[0,0,0,1,3,2]]}[c]; await a.shape(CH[0],CH[1],250); for(let i=0;i<k;i++){ await a.chordStrum(); await a.sleep(a.beat(90)-120); } } await a.clear(); } } ]},
  { label:"Read it all", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a short phrase using everything: staff, TAB, fingers, a hammer-on and a slide. Read the marks first, then watch and listen.",
      do:async a=>{ const n=[G("E4","q",{s:4,f:2,fing:"2"}),G("G4","q",{s:3,f:0,fing:"0"}),G("A4","e",{s:3,f:2,fing:"2"}),G("B4","e",{s:3,f:4,fing:"4",tech:"H"}),G("C5","q",{s:2,f:1,fing:"1"}),G("D5","q",{s:2,f:3,fing:"3"}),G("E5","q",{s:2,f:5,fing:"4",tech:"sl.",str:2}),G("D5","h",{s:2,f:3,fing:"3"})];
        n[2].sl="("; n[3].sl=")"; n[5].sl="("; n[6].sl=")"; a.mus(M(n,"Staff + TAB + fingers + techniques")); await a.sleep(7000); await a.playScore(n, 76, {click:true}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read guitar marks", text:"Open a song in play-along with TAB shown. Read the fingering and any H, P or slide marks before you play. Then try it with TAB hidden. Continue when you're ready." } },
    { say:"The staff tells you what. The marks and TAB tell you where and how. Together, they tell you everything." } ]}
 ]};
