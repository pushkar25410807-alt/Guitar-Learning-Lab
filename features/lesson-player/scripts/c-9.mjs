/* Lesson c-9: tone colour and slurs (ligados). */
import { tips } from "../lib.mjs";
export default { title:"Tone colour and slurs (ligados)", minutes:6, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The classical guitar is like a small orchestra. Where you pluck the string changes its colour, and slurs, called ligados, connect notes smoothly, like a singer.", do:async a=>{ await a.posture("classical",10); await a.sleep(6500); await a.hammer(2,1,3,1,3); await a.pull(2,3,1,3,1); } } ]},
  { label:"Tone colour", shot:"pick", chord:null, steps:[
    { say:"Pluck near the bridge, and the sound is bright and metallic: ponticello. Pluck over the soundhole, and it's round and normal. Pluck near the neck, and it's warm and soft: tasto, or dolce.", do:async a=>{ await a.sleep(3000); for(const [p,v] of [["bridge",0.6],["middle",0.5],["neck",0.4]]){ await a.pickup(p); a.pluck(1,v); await a.sleep(900); } await a.pickup(null); } },
    { say:"Use colour to contrast phrases. Repeat a phrase dolce, and it sounds like an echo." } ]},
  { label:"Ascending ligado", shot:"fret", chord:null, steps:[
    { say:"An ascending ligado is a hammer-on. Pluck the first note, then bring the finger down firmly and quickly on the higher fret, right behind it. The second note sounds without plucking.", do:async a=>{ await a.sleep(8500); await a.hammer(1,0,2,1,2); await a.sleep(400); await a.hammer(2,1,3,1,3); } } ]},
  { label:"Descending ligado", shot:"fret", chord:null, steps:[
    { say:"A descending ligado is a pull-off. With both fingers down, pull the upper finger slightly sideways off the string, almost plucking it, so the lower note sounds.", do:async a=>{ await a.sleep(7000); await a.pull(1,2,0,2,1); await a.sleep(400); await a.pull(2,3,1,3,1); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Colour and ligados",["Near bridge: bright (ponticello)","Over the neck: warm (dolce)","Hammer firmly, right behind the fret","Pull slightly sideways","Both notes equally loud"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Ligados", text:"Open the ligado demo. Play hammer-ons and pull-offs on each string, making both notes equally loud. Then play a phrase dolce. Continue when you're ready." } },
    { say:"Colour and slurs make your playing speak. Use them with taste.", do:async a=>{ await a.hammer(1,0,2,1,2); await a.pull(1,2,0,2,1); await a.posture("normal",1200); } } ]}
 ]};
