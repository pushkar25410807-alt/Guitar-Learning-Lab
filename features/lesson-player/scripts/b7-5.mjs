/* Bass b7-5: your bass tone for the band. */
import { tips } from "../lib.mjs";
const line=async a=>{ for(const [s,f] of [[4,3],[4,3],[3,2],[3,5],[4,5],[4,5],[3,0],[3,3]]){ a.pluckAt(s,f*100,0.65); await a.sleep(a.beat(180)); } };
export default { title:"Your bass tone for the band", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Alone, a bass with lots of deep low end sounds great. In a band, that same tone can disappear or turn to mud. A good band tone has enough mids to be heard and controlled lows to support.", do:async a=>{ a.rig([["eq",{b100:7,b300:2,b800:-6,b2k:-6,b5k:-6}],["amp",{model:3,gain:2}],["cab",{model:3}]]); await a.sleep(9000); await line(a); a.rig("bassrock"); await line(a); a.rig(null); } } ]},
  { label:"Mids matter", shot:"face", chord:null, steps:[
    { say:"The low end gives weight, but the low mids, around five hundred to eight hundred hertz, let people hear the notes on small speakers and in a busy mix. Cut a little extreme low end, and add some mids.", do:async a=>{ a.board(tips("Band tone",["Lows · weight (don't overdo)","Low mids · note definition","Upper mids · finger and pick attack","Compressor for evenness","Match the style"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Styles", shot:"both", chord:null, steps:[
    { say:"For pop and film songs, clean and round with a compressor. For rock, a little drive. For funk, bright and punchy. For modern ballads, deep and smooth.", do:async a=>{ await a.sleep(5000); for(const p of ["bassdi","bassrock","bassfunk","bassdub"]){ a.rig(p); await line(a); } a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tone for the band", text:"Open My rig, play along with a backing track, and adjust the EQ until every note is clear without getting thin. Continue when you're ready." } },
    { say:"The right tone makes your part sit perfectly in the band." } ]}
 ]};
