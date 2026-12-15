/* Bass b4-5: pentatonic and blues. */
import { tips, BSC, bline } from "../lib.mjs";
export default { title:"Pentatonic and blues", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The pentatonic scale has five notes, and almost any of them sounds good over the chords. It's the source of endless bass riffs in rock, blues and funk.", do:async a=>{ a.rig("bassrock"); await a.sleep(6500); await bline(a,[[4,5,1],[4,5,1],[4,8,4],[3,5,1],[3,7,3],[3,5,1],[4,8,4],[4,5,1]],200,1,4); a.rig(null); } } ]},
  { label:"Minor pentatonic", shot:"fret", pip:true, chord:null, steps:[
    { say:"A minor pentatonic, from the fifth fret: E string five and eight, A string five and seven, D string five and seven, G string five and seven.", do:async a=>{ await a.sleep(8000); await bline(a,BSC.Apent,80,1,4); } } ]},
  { label:"Blues scale", shot:"fret", chord:null, steps:[
    { say:"Add the flat fifth, the blue note, on the A string sixth fret, and it becomes the blues scale. Use it as a passing note.", do:async a=>{ await a.sleep(6500); await bline(a,BSC.Ablues,90,1,4); } } ]},
  { label:"A riff", shot:"both", chord:null, steps:[
    { say:"Here's a classic riff using the pentatonic: root, root, flat three, four, with the blue note sliding through.", do:async a=>{ a.rig("bassrock"); await a.sleep(5000); for(let i=0;i<2;i++) await bline(a,[[4,5,1],[4,5,1],[4,8,4],[3,5,1],[3,6,2],[3,7,3],[3,5,1],[4,8,4]],220,1,4); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Riff it", text:"Play the A minor pentatonic box, then the blues scale, then make up a two-bar riff. Continue when you're ready." } },
    { say:"The pentatonic is a bass player's playground. Have fun.", do:async a=>{ a.rig("bassrock"); await bline(a,[[4,5,1],[4,5,1],[4,8,4],[3,5,1],[3,6,2],[3,7,3],[3,5,1],[4,8,4]],220,1,4); a.rig(null); } } ]}
 ]};
