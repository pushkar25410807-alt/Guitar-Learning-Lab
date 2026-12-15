/* Bass b6-7: songs in bass clef. */
import { tips, bscore, NB } from "../lib.mjs";
const S=[NB("C3"),NB("C3"),NB("G2"),NB("G2"),NB("A2"),NB("A2"),NB("G2","h"),NB("F2"),NB("F2"),NB("E2"),NB("E2"),NB("D3"),NB("G2"),NB("C3","h")];
export default { title:"Songs in bass clef", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Let's read a complete song bass part in bass clef. This one follows the roots of Twinkle Twinkle Little Star, a traditional tune, with a cadence at the end.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:S,label:"Twinkle (traditional): bass part"})); await a.sleep(8000); await a.playScore(S,96); a.rig(null); } } ]},
  { label:"Slowly", shot:"fret", pip:true, chord:null, steps:[
    { say:"Read slowly with the click. Notice how the last bar goes D, G, C: a perfect cadence, five to one, that makes the end feel final.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await a.playScore(S,70,{click:true}); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading songs",["Scan key, time and road map","Clap tricky rhythms first","Find each new position before you need it","Listen to the song while reading","Play along at tempo"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play a song", text:"Open Songs, choose one with a bass part, and play it from the bass clef with the play-along. Continue when you're ready." } },
    { say:"You're reading real bass parts now. Brilliant.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:S,label:"Twinkle: bass part"})); await a.playScore(S,110); a.rig(null); } } ]}
 ]};
