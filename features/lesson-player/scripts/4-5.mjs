/* Lesson 4-5: connecting positions, 3 notes per string. */
import { tips, SC, down } from "../lib.mjs";
export default { title:"Connecting positions, 3 notes per string", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Once you know a few positions, the next step is connecting them, so you can travel smoothly up and down the neck. Three notes per string patterns are the perfect tool.", do:async a=>{ await a.sleep(6500); await a.seq(SC.Am3nps,170,4); } } ]},
  { label:"Three per string", shot:"fret", chord:null, steps:[
    { say:"In a three-notes-per-string pattern, every string has exactly three notes of the scale. The pattern is very regular, which makes it great for picking and for speed.", do:async a=>{ await a.sleep(7000); await a.seq(SC.Am3nps.slice(0,9),110,4); } },
    { say:"Because each string has three notes, the hand shifts slightly as you go up. That shift is the link between positions.", do:async a=>{ await a.sleep(3500); await a.seq(SC.Am3nps.slice(9),110,4); } } ]},
  { label:"Shifting", shot:"neck", chord:null, steps:[
    { say:"Another way to connect positions is to shift along one string. Play up a position, and when you reach the third string, slide up with the first finger into the next position. Listen.", do:async a=>{ await a.sleep(7000); await a.seq([[4,5,1],[4,7,3],[3,4,1],[3,5,2],[3,7,4]],110,4); await a.slide(3,7,9,1); await a.seq([[2,8,1],[2,10,3],[1,8,1],[1,10,3],[1,12,4]],110,7); } },
    { say:"Practise slowly, and look ahead to where the hand is going next." } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Connecting the neck",["3 notes per string: regular and fast","Shift with the first finger on a slide","Link two neighbouring positions at a time","Name the notes as you shift"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Travel the neck", text:"Play the A minor three-notes-per-string pattern slowly up and down. Then link two positions with a slide on string 3. Continue when you're ready." } },
    { say:"Now the neck is one connected space, not separate boxes. Well done.", do:async a=>{ await a.seq(down(SC.Am3nps).slice(0,9),150,4); } } ]}
 ]};
