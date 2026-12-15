/* Lesson 8-2: meend, gamak, kan and murki. */
import { tips } from "../lib.mjs";
export default { title:"Meend, gamak, kan and murki", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Indian music lives between the notes. Meend, gamak, kan and murki are ornaments that give a melody its Indian soul. On the guitar, we use bends, slides and quick finger movements to create them.", do:async a=>{ a.pluck(5,0.35); await a.sleep(8000); await a.slide(2,5,7,3); await a.bend(2,7,1,3,true); await a.seq([[2,8,4],[2,7,3],[2,5,1],[2,7,3]],320,4); } } ]},
  { label:"Meend", shot:"fret", chord:null, steps:[
    { say:"Meend is a smooth glide from one note to another, with every pitch in between. On the guitar, slide slowly, or bend up from Ga to Ma. Let it be unhurried, like a singer's voice.", do:async a=>{ await a.sleep(8000); await a.bend(2,5,1,3,false); await a.sleep(300); await a.slide(2,5,8,3); } } ]},
  { label:"Kan", shot:"fret", chord:null, steps:[
    { say:"Kan is a grace note: a very quick touch of a neighbouring note just before the main note. On guitar, a quick hammer-on or pull-off does it.", do:async a=>{ await a.sleep(6500); for(let i=0;i<2;i++){ await a.hammer(2,5,7,1,3); await a.sleep(600); } } } ]},
  { label:"Murki", shot:"fret", chord:null, steps:[
    { say:"Murki is a fast, delicate cluster of notes around the main note, like a little turn. Play it lightly with hammer-ons and pull-offs, almost as one gesture.", do:async a=>{ await a.sleep(6500); for(let i=0;i<2;i++){ await a.seq([[2,8,4],[2,7,3],[2,5,1],[2,7,3]],360,4); await a.sleep(500); } } } ]},
  { label:"Gamak", shot:"fret", chord:null, steps:[
    { say:"Gamak is a heavy, oscillating shake between notes, much wider than vibrato. Push the string up and down repeatedly, reaching the next note each time.", do:async a=>{ await a.sleep(6500); await a.vibrato(2,7,3,1,2000); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Indian ornaments",["Meend · smooth glide (slide or bend)","Kan · grace note (quick hammer/pull)","Murki · fast turn around a note","Gamak · wide shake between notes","Listen to singers; copy their voice"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Ornaments", text:"Open the meend demo. Slide Ga to Ma smoothly, then add a kan and a murki to a simple phrase. Continue when you're ready." } },
    { say:"These ornaments will make your film-song melodies sound truly Indian.", do:async a=>{ await a.slide(2,5,7,3); await a.vibrato(2,7,3,0.4,1500); } } ]}
 ]};
