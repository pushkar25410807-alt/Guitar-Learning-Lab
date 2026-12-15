/* Bass b4-3: the major scale box. */
import { tips, BSC, bline } from "../lib.mjs";
export default { title:"The major scale box", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The major scale is Sa Re Ga Ma Pa Dha Ni Sa. On bass, it fits into one compact, movable box shape. Learn it once, and you can play it in any key.", do:async a=>{ await a.sleep(6500); await bline(a,BSC.Cmaj,150,1,1); } } ]},
  { label:"The box", shot:"fret", pip:true, chord:null, steps:[
    { say:"Start on C, the A string, third fret, with the second finger. Then fifth fret with the fourth. On the D string: frets two, three and five. On the G string: two, four and five.", do:async a=>{ await a.sleep(9000); await bline(a,BSC.Cmaj,80,1,1); } },
    { say:"And back down. Keep one finger per fret, and the hand still.", do:async a=>{ await a.sleep(2500); await bline(a,[...BSC.Cmaj].reverse(),80,1,1); } } ]},
  { label:"Moving it", shot:"neck", chord:null, steps:[
    { say:"Slide the whole box: starting on the A string, fifth fret, it's D major. On the E string, third fret, with the same shape one string lower, it's G major.", do:async a=>{ await a.sleep(9000); await bline(a,BSC.Cmaj.map(([s,f,fi])=>[s,f+2,fi]),140,1,3); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Major box", text:"Play the C major box up and down at 70, saying the sargam. Then move it to D and G. Continue when you're ready." } },
    { say:"This box is your map of every major key.", do:async a=>{ await bline(a,BSC.Cmaj,170,1,1); } } ]}
 ]};
