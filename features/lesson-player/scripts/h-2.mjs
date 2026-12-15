/* Lesson h-2: pentatonic boxes for soloing. */
import { tips, SC } from "../lib.mjs";
const B2=[[6,8,1],[6,10,3],[5,7,1],[5,10,4],[4,7,1],[4,10,4],[3,7,1],[3,9,3],[2,8,1],[2,10,3],[1,8,1],[1,10,3]];
export default { title:"Pentatonic boxes for soloing", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"With an electric guitar and a little overdrive, the pentatonic scale becomes a soloing machine. In this lesson, you'll connect the first two boxes and play your first licks.", do:async a=>{ a.rig("crunch"); await a.sleep(6500); await a.seq([[1,8,4],[1,5,1],[2,8,4],[2,5,1]],170,4); await a.bend(3,7,2,3,true); a.rig(null); } } ]},
  { label:"Box one", shot:"fret", chord:null, steps:[
    { say:"Box one of A minor pentatonic sits at the fifth fret. You know it already. Play it with some gain, and let the notes sustain.", do:async a=>{ a.rig("crunch"); await a.sleep(5500); await a.seq(SC.Apent1,130,4); a.rig(null); } } ]},
  { label:"Box two", shot:"fret", chord:null, steps:[
    { say:"Box two starts where box one ends, around the eighth fret. Its top notes on the first and second strings are perfect for bends.", do:async a=>{ a.rig("crunch"); await a.sleep(6000); await a.seq(B2,130,7); a.rig(null); } },
    { say:"Moving between the two boxes lets your phrases climb higher, and gives you more places to bend." } ]},
  { label:"Licks", shot:"fret", pip:true, chord:null, steps:[
    { say:"A lick is a short phrase you can reuse. Here's a classic one: down the top strings of box one, with a bend on the G string that reaches up one whole step.", do:async a=>{ a.rig("crunch"); await a.sleep(7000); await a.seq([[1,8,4],[1,5,1],[2,8,4],[2,5,1]],150,4); await a.bend(3,7,2,3,true); await a.seq([[3,5,1]],150,4); a.rig(null); } },
    { say:"And one that slides from box one into box two, ending on the root.", do:async a=>{ a.rig("crunch"); await a.sleep(3500); await a.seq([[3,5,1],[3,7,3]],150,4); await a.slide(3,7,9,3); await a.seq([[2,8,1],[2,10,3],[1,10,3]],150,7); await a.vibrato(1,10,3,0.3,1500); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Soloing tips",["Start and end phrases on the root","Leave space between phrases","Bend up to scale notes, in tune","Add vibrato to long notes","Steal licks, then change them"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Solo", text:"Use the crunch preset. Play box 1 and box 2, then improvise over the A minor backing track using the two licks. Continue when you're ready." } },
    { say:"Soloing is a conversation. Say something short, listen, then answer. Have fun.", do:async a=>{ a.rig("crunch"); await a.bend(2,10,2,3,true); a.rig(null); } } ]}
 ]};
