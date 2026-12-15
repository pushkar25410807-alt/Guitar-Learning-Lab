/* Lesson 3-13: note and rest values at a glance. */
import { tips, score } from "../lib.mjs";
const G=(d,extra={})=>Object.assign({p:"G4", d, s:3, f:0}, extra);
export default { title:"Note and rest values at a glance", minutes:5,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"This is a quick review of every note and rest value, so you can read rhythms at a glance. Think of it as your rhythm cheat sheet." } ]},
  { label:"The tree", shot:"face", chord:null, steps:[
    { say:"Start with a whole note: four beats. Split it in two: two half notes. Split again: four quarter notes. Again: eight eighths. And again: sixteen sixteenths. Each level is exactly half the one above.", do:async a=>{ for(const [d,n] of [["w",1],["h",2],["q",4],["e",8],["s",16]]){ const ns=[...Array(n)].map(()=>G(d)); a.score(score({notes:ns,label:"Note values"})); await a.playScore(ns,90); } } } ]},
  { label:"Rests", shot:"face", chord:null, steps:[
    { say:"Every note has a matching rest of the same length: whole rest, half rest, quarter rest, eighth rest and sixteenth rest. Rests are counted exactly like notes.", do:async a=>{ a.score(score({notes:[{p:"r",d:"w"},{p:"r",d:"h"},{p:"r",d:"h"},{p:"r",d:"q"},{p:"r",d:"q"},{p:"r",d:"e"},{p:"r",d:"e"},{p:"r",d:"h"}],label:"Rests"})); await a.sleep(9000); } } ]},
  { label:"Dots", shot:"face", chord:null, steps:[
    { say:"And a dot adds half again: dotted half is three beats, dotted quarter is one and a half, dotted eighth is three quarters of a beat.", do:async a=>{ a.board(tips("Values in 4/4",["𝅝 whole 4 · 𝅗𝅥 half 2 · ♩ quarter 1","♪ eighth ½ · 𝅘𝅥𝅯 sixteenth ¼","Dot: + half (𝅗𝅥. = 3, ♩. = 1½)","Every note has a matching rest"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Test yourself", text:"Take the note and rest values quiz in Drills, and aim for 80 percent or more. Continue when you're ready." } },
    { say:"With these values automatic, every rhythm becomes simple arithmetic. Well done.", do:async a=>{ await a.playScore([G("q"),G("e"),G("e"),G("h")],100); } } ]}
 ]};
