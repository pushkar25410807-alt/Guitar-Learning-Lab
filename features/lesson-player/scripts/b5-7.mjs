/* Bass b5-7: following a singer's scale. */
import { tips, bline } from "../lib.mjs";
export default { title:"Following a singer's scale", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"In Indian music, songs are often played in the singer's scale, like kali do or safed paanch. The guitarist can use a capo, but the bassist can't. You need to move your lines to the new key yourself.", do:async a=>{ await a.sleep(8500); } } ]},
  { label:"Find Sa", shot:"neck", chord:null, steps:[
    { say:"First find Sa: ask the singer to sing it, and find the matching note on the E or A string. That's the key. Safed paanch is G; kali do is E flat; safed char is F.", do:async a=>{ await a.sleep(5000); for(const f of [0,1,2,3]){ await bline(a,[[4,f,1]],60,1,f?f-1:0); } } } ]},
  { label:"Shift the shapes", shot:"neck", chord:null, steps:[
    { say:"Because bass shapes are movable, just slide the whole line so the root lands on the new Sa. A line in G at the third fret becomes a line in A at the fifth fret, with exactly the same shape.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await bline(a,[[4,3,1],[3,2,1],[3,5,4],[4,5,3]],120,1,2); await bline(a,[[4,5,1],[3,4,1],[3,7,4],[4,7,3]],120,1,4); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Singer's scale",["Find Sa on the E or A string","Safed 1 C · 2 D · 3 E · 4 F · 5 G · 6 A · 7 B","Kali 1 C♯ · 2 E♭ · 3 F♯ · 4 A♭ · 5 B♭","Slide the whole shape","Think in numbers, not letters"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Follow the singer", text:"Open Transpose for a singer. Enter a scale, like kali do, and play the root line of a song in that key. Continue when you're ready." } },
    { say:"A bassist who follows the singer's scale is gold in any group." } ]}
 ]};
