/* Bass b7-2: charts, counting and road maps. */
import { tips } from "../lib.mjs";
export default { title:"Charts, counting and road maps", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"In a band, you'll often get a chart, not a full part. Counting bars and following the road map, the repeats, endings, signs and codas, keeps you in the right place, even when the singer improvises." } ]},
  { label:"Counting bars", shot:"face", chord:null, steps:[
    { say:"Count bars as you play: one two three four, two two three four, three two three four. Sections are usually four, eight or sixteen bars. Count rests too, so you come back in exactly at the right moment.", do:async a=>{ await a.sleep(4000); const b=a.beat(110); for(let bar=0;bar<2;bar++) for(let i=0;i<4;i++){ a.click(0,i===0); await a.sleep(b); } } } ]},
  { label:"Road map", shot:"face", chord:null, steps:[
    { say:"Repeat signs send you back. First and second endings change the last bars. D.S. means from the sign, D.C. from the beginning, and To Coda jumps to the ending. Mark them in pencil before you play.", do:async a=>{ a.board(tips("Road map",["‖: :‖ repeat","1. 2. endings","D.C. · from the start","D.S. · from the sign","To Coda · jump to the end","Count every bar"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Follow the map", text:"Open the band score. Trace its road map and count the bars of each section, then play through without getting lost. Continue when you're ready." } },
    { say:"Counting is your safety net. Never stop counting." } ]}
 ]};
