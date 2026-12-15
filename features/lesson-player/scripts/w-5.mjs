/* Lesson w-5: 12-string care. */
import { tips } from "../lib.mjs";
export default { title:"Care: neck tension and tuning down", minutes:6, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Twelve strings put almost twice the tension on the neck of a six-string. A twelve-string is built for it, but a little care keeps it playing well for years.", do:async a=>{ await a.sleep(6000); await a.strum(6,1); } } ]},
  { label:"Tuning down", shot:"head", chord:null, steps:[
    { say:"Many twelve-string players tune the whole guitar down by a half step, or even a whole step. That reduces the tension on the neck and makes the strings easier to press.", do:async a=>{ await a.sleep(6000); for(const s of [6,5,4]){ await a.peg(s,-0.3,600); } } },
    { say:"Then, to play in the usual keys, they put a capo on the first fret. The capo brings everything back up to normal pitch, while the neck enjoys less pull.", do:async a=>{ await a.sleep(3000); a.fretMark([1]); await a.sleep(5000); a.fretMark(null); } },
    { say:"Tuning down also gives a darker, deeper shimmer that many players love." } ]},
  { label:"Storing it", shot:"wide", chord:null, steps:[
    { say:"If you won't play the guitar for a few weeks, loosen all the strings a little, about a half step. Tune it back up when you start again." },
    { say:"Keep it in its case, away from sun, heaters and damp, just like any wooden guitar." } ]},
  { label:"Warning signs", shot:"neck", chord:null, steps:[
    { say:"Look along the neck from the headstock now and then. If the strings get higher and higher above the frets, especially in the middle of the neck, the neck may be bending forward under the tension." },
    { say:"Other signs: the bridge lifting at its back edge, or the top of the guitar bulging behind the bridge. If you see any of these, loosen the strings and take the guitar to a technician.", do:async a=>{ a.board(tips("See a technician if",["the strings get much higher over time","the bridge starts to lift","the top bulges behind the bridge","the neck looks bent when you sight along it"])); await a.sleep(9000); a.board(""); } },
    { say:"A yearly setup, where a technician checks the neck and adjusts the action, keeps a twelve-string comfortable and safe." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check your 12-string", text:"Look along the neck, check the bridge, and decide whether you'd like to tune down a half step with a capo on fret 1. Continue when you're ready." } },
    { say:"Look after the neck, and your twelve-string will reward you with that wonderful sound for a long time. See you in the next lesson.", do:async a=>{ await a.sleep(4500); await a.strum(6,1); } } ]}
 ]};
