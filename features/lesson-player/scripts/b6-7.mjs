/* Bass b6-7: songs in bass clef — complete bass parts read and played. */
import { tips } from "../lib.mjs";
import { Bs, counts, show, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
export default { title:"Songs in bass clef", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Let's read complete bass parts for songs, in bass clef. We'll use traditional and public-domain tunes, each with a different style of bass line: roots, root and fifth, walking, and a groove." } ]},
  { label:"Twinkle: roots", shot:"fret", pip:true, chord:null, steps:[
    { say:"First, Twinkle Twinkle Little Star, a traditional tune. The bass plays the roots of the chords, C, F and G, in half notes. Notice the last line: G to C, a perfect cadence.",
      do:async a=>{ a.rig("bassdi"); const n=Bs("C3h C3h F2h C3h F2h C3h G2h C3h"); ["C","","F","C","F","C","G","C"].forEach((c,i)=>{ if(c) n[i].ch=c; }); await show(a, M(n,"Twinkle Twinkle: roots"), 100, {wait:4000}); } } ]},
  { label:"Ode to Joy: root and fifth", shot:"fret", pip:true, chord:null, steps:[
    { say:"Ode to Joy, by Beethoven, in the public domain. This bass part alternates root and fifth: C and G under C, G and D under G.",
      do:async a=>{ const n=Bs("C3 G2 C3 G2 G2 D3 G2 D3 C3 G2 C3 G2 G2 D3 C3h"); [["C",0],["G",4],["C",8],["G",12]].forEach(([c,i])=>n[i].ch=c); await show(a, M(n,"Ode to Joy: root–fifth"), 104, {wait:4000}); } } ]},
  { label:"When the Saints: walking", shot:"fret", pip:true, chord:null, steps:[
    { say:"When the Saints Go Marching In, a traditional spiritual, with a walking bass: one note per beat, walking between chords, with an approach note on beat four.",
      do:async a=>{ const n=Bs("C3 E3 G2 B2 C3 E3 G3 F#3 G2 B2 D3 G2 C3 G2 E2 C3"); n.forEach(x=>{ if(x.p==="F#3") x.acc=undefined; }); [["C",0],["C",4],["G",8],["C",12]].forEach(([c,i])=>n[i].ch=c); await show(a, M(n,"When the Saints: walking bass"), 110, {wait:4000}); } } ]},
  { label:"A minor groove", shot:"fret", pip:true, chord:null, steps:[
    { say:"And a groove in A minor with a repeat and first and second endings, like a real song form. Trace the road map first.",
      do:async a=>{ const n=[{bar:"|:"},...Bs("A2q. A2e r:e A2e C3 D3q. D3e r:e D3e F3"),{volta:"1."},...Bs("E3q. E3e r:e E3e G2"),{bar:":|"},{volta:"end"},{volta:"2."},...Bs("E3 E2 A2h"),{volta:"end"}]; a.mus(M(n,"A minor groove")); await a.sleep(7000); await a.playScore(n,96,{repeats:true,click:true}); } } ]},
  { label:"Read it yourself", shot:"fret", pip:true, chord:null, steps:[
    { say:"Your turn: a new bass part, in G major. Scan the key, the rhythm and the range, then read along.",
      do:async a=>{ const n=Bs("G2 G2 D3 D3 C3 C3 G2h C3 C3 G2 G2 D3 D3 G2h"); await readFirst(a, M(counts(n),"New part: G major",{key:1}), 100, 8000); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play a song", text:"Open Songs, choose one with a bass part, and play it from the bass clef with the play-along. Continue when you're ready." } },
    { say:"You're reading real bass parts now. Brilliant." } ]}
 ]};
