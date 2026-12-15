/* Bass b8-4: the 5-string and the low B. */
import { tips, bline } from "../lib.mjs";
export default { title:"The 5-string and the low B", minutes:6, inst:"bass5",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The five-string bass adds a low B string, extending the range down to B. It gives modern pop, gospel, metal and film scores their deep, powerful low end.", do:async a=>{ a.rig("bassdi"); await a.sleep(7500); await bline(a,[[5,0],[5,3,4],[4,0],[5,5,1],[5,3,4]],120,1,0); a.rig(null); } } ]},
  { label:"Notes on B", shot:"neck", chord:null, steps:[
    { say:"On the B string: open B, C at one, D at three, E at five, the same E as your open E string, F at six, G at eight, and A at ten.", do:async a=>{ a.fretMark([1,3,5,8,10]); await a.sleep(3000); for(const f of [0,1,3,5,6,8,10]){ await bline(a,[[5,f,1]],70,1,f?f-1:0); } a.fretMark(null); } } ]},
  { label:"Positions", shot:"fret", pip:true, chord:null, steps:[
    { say:"The low B lets you play lines in one position instead of shifting. A line in D can stay around the third to fifth frets, using the B string for the low notes.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[5,3,1],[4,0],[5,5,3],[4,2,1],[5,3,1],[4,5,4]],120,1,2); a.rig(null); } } ]},
  { label:"Muting", shot:"pick", chord:null, steps:[
    { say:"More strings means more muting. Rest the thumb on the B string when playing higher, and use the floating thumb technique across both low strings.", do:async a=>{ a.board(tips("5-string",["B E A D G","Low B: B0 C1 D3 E5 F6 G8 A10","Stay in position, less shifting","Thumb mutes B and E","Don't overuse the lowest notes"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Low B", text:"If you have a 5-string, find every D and E on the B string, and play a line in D using the low B. Keep the B string silent when not used. Continue when you're ready." } },
    { say:"Use the low B for impact. A little goes a long way.", do:async a=>{ a.rig("bassdi"); await bline(a,[[5,3,1],[5,3,1],[5,0],[5,1,1],[5,3,3]],140,1,0); a.rig(null); } } ]}
 ]};
