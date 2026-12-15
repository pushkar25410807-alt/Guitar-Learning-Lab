/* Lesson 6-3: harmonic analysis of a song. */
import { tips, prog } from "../lib.mjs";
export default { title:"Harmonic analysis of a song", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Analysis sounds academic, but it's a superpower. When you can see the numbers behind a song's chords, you can transpose it instantly, remember it easily, and understand why it sounds the way it does." } ]},
  { label:"Find the key", shot:"neck", chord:null, steps:[
    { say:"Step one: find the key. Usually the first and last chords are the home chord. Look for the chord the song keeps returning to. Take this progression: G, E minor, C, D, G.", do:async a=>{ await a.sleep(9000); await prog(a,["G","Em","C","D","G"],{strums:1,gap:300}); } } ]},
  { label:"Write the numbers", shot:"face", chord:null, steps:[
    { say:"Step two: write the Roman numerals. In G major, G is one, E minor is six, C is four, D is five. So the song is one, six, four, five, one. The famous fifties progression.", do:async a=>{ await a.clear(); a.board(tips("G – Em – C – D – G",["G = I","Em = vi","C = IV","D = V","→ I – vi – IV – V – I"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Spot the surprises", shot:"neck", chord:null, steps:[
    { say:"Step three: look for chords that don't belong to the key. They're the interesting bits. In G major, an E major chord instead of E minor is a secondary dominant, leading to A minor.", do:async a=>{ await a.sleep(9000); await prog(a,["G","E","Am","D"],{strums:1,gap:300}); } },
    { say:"A B flat chord in a G major song is borrowed from G minor, and it sounds bittersweet and cinematic.", do:async a=>{ await a.sleep(5000); await prog(a,["G","Bb","C","G"],{strums:1,gap:300}); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Analyse a song", text:"Take the chords of a song you know. Find its key, write the Roman numerals under each chord, and circle any chord from outside the key. Continue when you're ready." } },
    { say:"Once you see songs as numbers, you'll notice the same patterns everywhere.", do:async a=>{ await prog(a,["C","Am","F","G"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
