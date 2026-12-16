/* Bass b3-4: bass TAB, chord charts and number charts — TAB under the bass staff, slash charts and numbers. */
import { tips } from "../lib.mjs";
import { B, Bs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
const sl=(ch)=>({p:"D3",d:"q",head:"/",ch,sound:false});
const R={C:[3,3,4],G:[4,3,4],Am:[3,0,0],F:[4,1,1],D:[2,0,0],Em:[4,0,0]};
async function roots(a,chords,bpm=100,per=4){ for(const c of chords){ const [s,f,fi]=R[c]; for(let i=0;i<per;i++){ await a.seq([[s,f,fi||1]],bpm,0); } } }
export default { title:"Bass TAB, chord charts and number charts", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Besides the bass clef, bassists read TAB, chord charts and number charts. Each shows something different. In this lesson we'll read the same bass line in each, so you can move between them easily.",
      do:async a=>{ a.rig("bassdi"); a.mus(M(Bs("A2 C3 E3 C3 D3 F3 A3 F3"),"Staff with bass TAB",{tab:true})); } } ]},
  { label:"Bass TAB", shot:"fret", pip:true, chord:null, steps:[
    { say:"Bass TAB has four lines, one per string: G at the top, E at the bottom. Each number is a fret. Under the staff, the TAB tells you exactly where; the staff above tells you the rhythm.",
      do:async a=>{ a.rig("bassdi"); await show(a, M(Bs("A2 C3 E3 C3 D3 F3 A3 F3"),"Staff (rhythm) + TAB (where)",{tab:true}), 92); } },
    { say:"TAB alone often leaves out the rhythm. Here's a line with eighths and a dotted note; without the staff, you'd have to know the song to play it right.",
      do:async a=>{ await show(a, M(Bs("E2q. E2e G2e A2e r:e E2e D3q. C3e A2 G2"),"Rhythm comes from the staff",{tab:true}), 92); } } ]},
  { label:"Chord charts", shot:"face", chord:null, steps:[
    { say:"A chord chart shows only chords and slashes for the beats. You make up the bass line: start with roots on beat one, then add rhythm and passing notes to suit the style. Here's a chart, and a simple root line from it.",
      do:async a=>{ const n=[sl("C"),sl(),sl(),sl(),sl("Am"),sl(),sl(),sl(),sl("F"),sl(),sl("G"),sl(),sl("C"),sl(),sl(),sl()]; a.mus(M(n,"| C | Am | F  G | C |")); await a.sleep(5000); await roots(a,["C","Am"],110,4); await roots(a,["F","G"],110,2); await roots(a,["C"],110,4); } },
    { say:"And a more interesting line from the same chart: root, fifth and an approach note into each chord.",
      do:async a=>{ const n=Bs("C3 G2 C3 B2 A2 E2 A2 G#2 F2 C3 G2 D3 C3w"); [["C",0],["Am",4],["F",8],["G",10],["C",12]].forEach(([c,i])=>n[i].ch=c); await show(a, M(n,"A line you could write from the chart",{tab:true}), 100); } } ]},
  { label:"Number charts", shot:"face", chord:null, steps:[
    { say:"Number charts write chords as numbers in the key: one, six minor, four, five. In C, that's C, A minor, F, G. Say the key, and you know every root. Change the key, and the same chart still works.",
      do:async a=>{ a.board(tips("| 1 | 6- | 4 | 5 |",["Key of C: C · A · F · G","Key of G: G · E · C · D","Key of A: A · F♯ · D · E","Roots = scale degrees 1, 6, 4, 5"])); await a.sleep(10000); a.board(""); } },
    { say:"Here's that chart in C, then in G.",
      do:async a=>{ await roots(a,["C","Am","F","G"],120,4); await a.sleep(300); await roots(a,["G","Em","C","D"],120,4); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read three ways", text:"Play the TAB line above, then make up a root line for | 1 | 6- | 4 | 5 | in G, then add a passing note before each change. Continue when you're ready." } },
    { say:"Staff, TAB, chords and numbers: four ways into the same music. Use whichever the band hands you." } ]}
 ]};
