/* Bass b1-6: muting basics. */
import { tips, bline } from "../lib.mjs";
export default { title:"Muting basics", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Bass strings ring for a long time, and the open strings vibrate in sympathy with the notes you play. Without muting, the low end gets muddy. Good bassists control every string.", do:async a=>{ await a.sleep(7000); a.pluck(4,0.5); a.pluck(3,0.4); a.pluck(2,0.4); await a.sleep(1500); } } ]},
  { label:"Stopping notes", shot:"fret", chord:null, steps:[
    { say:"To stop a fretted note, simply release the pressure, keeping the finger touching the string. To stop an open string, touch it with a free fretting finger, or with the plucking finger.", do:async a=>{ await a.sleep(9000); await bline(a,[[4,3,4],[4,3,4]],90,1,0); a.deadNote(4); await a.sleep(400); } } ]},
  { label:"Floating thumb", shot:"pick", chord:null, steps:[
    { say:"In the plucking hand, rest the thumb on the E string when playing higher strings, so it stays silent. When you play the D or G strings, the thumb can slide down to rest across the lower strings. This is called the floating thumb.", do:async a=>{ await a.sleep(11000); await bline(a,[[2,0],[2,2,2],[1,0],[1,2,2]],90,1,0); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Muting",["Release pressure to stop a note","Touch open strings to silence them","Thumb rests on lower strings","Plucking finger rests on the next string","Only the note you want should ring"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Silence the rest", text:"Play notes on the D and G strings while keeping the E and A strings completely silent. Stop each note exactly on beat 4. Continue when you're ready." } },
    { say:"Clean low end makes the whole band sound better. Great work.", do:async a=>{ await bline(a,[[2,2,2],[2,3,4],[1,0],[1,2,2]],100,1,0); a.deadNote(1); } } ]}
 ]};
