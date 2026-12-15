/* Lesson w-4: ringing arpeggios on 12-string. */
import { tips, CHD } from "../lib.mjs";
const arp=async(a,n,order,gap=260)=>{ const c=CHD[n]; await a.shape(c[0],c[1],350); for(const s of order){ a.pluck(s,0.5); await a.sleep(gap); } };
export default { title:"Ringing arpeggios", minutes:6, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"On a twelve-string, single picked notes bloom into a shimmering chorus, because each note sounds with its octave or unison partner. Arpeggios are where this guitar truly shines.", do:async a=>{ await a.sleep(7000); await arp(a,"G",[6,4,3,2,1,2,3,4]); await arp(a,"C",[5,4,3,2,1,2,3,4]); } } ]},
  { label:"Let it ring", shot:"fret", pip:true, chord:null, steps:[
    { say:"Hold the full chord shape and keep every finger down. Pick one string at a time and let each one sustain into the next. Don't lift fingers until the chord changes.", do:async a=>{ await a.sleep(7000); await arp(a,"D",[4,3,2,1,2,3]); await arp(a,"Em",[6,4,3,2,1,2,3,4]); } } ]},
  { label:"Patterns", shot:"pick", chord:null, steps:[
    { say:"Try a pattern of bass, three, two, one, two, three. Then vary it: bass, three, two, three, one, three. Each gives a different shimmer.", do:async a=>{ await a.sleep(6000); await arp(a,"Am",[5,3,2,1,2,3]); await arp(a,"Am",[5,3,2,3,1,3]); } },
    { say:"Use a light pick with a relaxed grip. Hit each course, the pair of strings, as one; pick through both strings evenly." } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ await a.clear(); a.board(tips("Ringing arpeggios",["Hold the whole shape","Let each note sustain","Pick through both strings of each pair","Light pick, relaxed grip","Try sus2 and add9 shapes for sparkle"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Shimmer", text:"Play G, C, D and Em as ringing arpeggios with the bass–3–2–1–2–3 pattern. Continue when you're ready." } },
    { say:"Close your eyes and listen. That's the twelve-string magic.", do:async a=>{ await arp(a,"Cadd9",[5,4,3,2,1,2,3,4]); await a.clear(); } } ]}
 ]};
