/* Lesson w-2: fretting paired strings cleanly. */
import { tips } from "../lib.mjs";
export default { title:"Fretting paired strings cleanly", minutes:6, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"On a twelve-string, every fingertip has to press two strings at once. It takes a little more care, but with good technique the pairs ring together beautifully.", do:async a=>{ await a.sleep(5500); await a.shape([0,2,2,0,0,0],[0,2,3,0,0,0],500); await a.chordStrum(); } } ]},
  { label:"Both strings", shot:"fret", chord:null, steps:[
    { say:"Place the fingertip so it covers both strings of the pair, landing a little flatter than on a six-string, right in the middle of the pair.", do:async a=>{ await a.sleep(4500); await a.moveFinger(1,5,2,900); a.pluck(5); } },
    { say:"Press right behind the fret. Close to the fret, you need much less force, and that matters more than ever with double the strings." },
    { say:"Then check: pluck the pair slowly. You should hear both strings, the low note and its octave. If the high one is quiet or buzzing, roll the fingertip slightly to cover it.", do:async a=>{ await a.sleep(5000); a.buzz(5); await a.sleep(900); a.pluck(5); } } ]},
  { label:"Arched fingers", shot:"fret", chord:null, steps:[
    { say:"The pairs sit close to their neighbours, so arched fingers are essential. A finger leaning over will mute the next pair.", do:async a=>{ await a.sleep(4500); await a.shape([-1,0,2,2,1,0],[0,0,2,3,1,0],900); for(const s of [5,4,3,2,1]){ a.pluck(s); await a.sleep(500); } } },
    { say:"Check every chord string by string, pair by pair, especially when you're learning it." } ]},
  { label:"Easier on the hand", shot:"neck", chord:null, steps:[
    { say:"Barre chords are hard work on a twelve-string. Most players favour open chords and partial shapes, and use a capo to change key.", do:async a=>{ a.board(tips("Make it easier",["Light-gauge strings","A good setup with low action","Tune down a half step, capo on fret 1","Favour open and partial chords"])); await a.sleep(8000); a.board(""); } },
    { say:"And take breaks. Twelve strings ask more of your hand, especially in the first few weeks." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check the pairs", text:"Play E minor, then A minor, pair by pair. Make every pair ring with both strings. Continue when you're ready." } },
    { say:"Clean pairs are the whole secret of a beautiful twelve-string sound. Well done.", do:async a=>{ await a.sleep(3000); await a.chordStrum(); } } ]}
 ]};
