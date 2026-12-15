/* Bass bx-12: fretting hand independence and shifts. */
import { tips, bline } from "../lib.mjs";
export default { title:"Fretting hand: independence and shifts", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"A strong, independent fretting hand lets you play any line cleanly, and smooth shifts let you move around the neck without gaps. A few targeted exercises build both.", do:async a=>{ await a.sleep(6500); await bline(a,[[4,5,1],[4,7,3],[4,6,2],[4,8,4],[3,5,1],[3,7,3],[3,6,2],[3,8,4]],170,1,4); } } ]},
  { label:"Finger permutations", shot:"fret", pip:true, chord:null, steps:[
    { say:"Instead of always one, two, three, four, mix the order: one, three, two, four. Then two, four, one, three. Each permutation trains a different finger combination.", do:async a=>{ await a.sleep(8000); await bline(a,[[4,5,1],[4,7,3],[4,6,2],[4,8,4]],90,1,4); await bline(a,[[3,6,2],[3,8,4],[3,5,1],[3,7,3]],90,1,4); } } ]},
  { label:"Shifts", shot:"neck", chord:null, steps:[
    { say:"To shift, slide the hand along the neck with a light touch, guided by a finger on the string. Look ahead to the target fret, and shift on the beat before you need it.", do:async a=>{ await a.sleep(8000); await bline(a,[[3,3,1],[3,5,3]],100,1,2); await a.slide(3,5,7,1); await bline(a,[[3,9,3],[3,10,4]],100,1,6); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Fretting hand",["Permutations: 1324, 2413, 1423…","Fingers stay close to the strings","Shift with a guide finger","Look ahead to the target","Relax; never squeeze"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Independence", text:"Play the 1-3-2-4 permutation across all strings at the 5th fret, then practise a shift from the 3rd to the 7th fret on the A string. Continue when you're ready." } },
    { say:"A free, relaxed hand makes every line easier.", do:async a=>{ await bline(a,[[4,5,1],[4,7,3],[4,6,2],[4,8,4]],170,1,4); } } ]}
 ]};
