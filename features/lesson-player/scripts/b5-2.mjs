/* Bass b5-2: chord tones and arpeggios. */
import { tips, bline } from "../lib.mjs";
const maj=(s,f)=>[[s,f,2],[s-1,f-1,1],[s-1,f+2,4],[s-2,f+2,4]], min=(s,f)=>[[s,f,1],[s,f+3,4],[s-1,f+2,3],[s-2,f+2,3]];
export default { title:"Chord tones and arpeggios", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Chord tones, the root, third and fifth, are the strongest notes you can play under a chord. Playing them one after another is an arpeggio, and it's a key bass-line ingredient.", do:async a=>{ a.rig("bassdi"); await a.sleep(7500); await bline(a,maj(3,3),140,1,1); await bline(a,min(4,5),140,1,4); a.rig(null); } } ]},
  { label:"Major arpeggio", shot:"fret", pip:true, chord:null, steps:[
    { say:"C major: C on the A string third fret, E on the D string second fret, G on the D string fifth fret, and C on the G string fifth fret.", do:async a=>{ await a.sleep(8500); await bline(a,maj(3,3),70,1,1); } } ]},
  { label:"Minor arpeggio", shot:"fret", pip:true, chord:null, steps:[
    { say:"A minor from the E string fifth fret: A, C at the eighth fret, E on the A string seventh fret, and A on the D string seventh fret.", do:async a=>{ await a.sleep(8000); await bline(a,min(4,5),70,1,4); } } ]},
  { label:"Over a progression", shot:"both", chord:null, steps:[
    { say:"Over C, A minor, F and G, play each chord's arpeggio. It sounds musical, and always fits.", do:async a=>{ a.rig("bassdi"); await a.sleep(5500); await bline(a,maj(3,3),140,1,1); await bline(a,min(4,5),140,1,4); await bline(a,maj(4,1),140,1,0); await bline(a,maj(4,3),140,1,1); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Arpeggios", text:"Play the C major and A minor arpeggios, then play arpeggios over C–Am–F–G with the progression builder. Continue when you're ready." } },
    { say:"Chord tones are your safest, strongest notes. Use them freely.", do:async a=>{ a.rig("bassdi"); await bline(a,maj(3,3),160,1,1); a.rig(null); } } ]}
 ]};
