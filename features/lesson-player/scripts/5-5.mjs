/* Lesson 5-5: barre chords. */
import { tips, prog } from "../lib.mjs";
export default { title:"Barre chords", minutes:8,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Barre chords are a milestone. One finger lies flat across all the strings, like a movable nut. Learn one shape, and you can play every major and minor chord, anywhere on the neck.", do:async a=>{ await a.sleep(6500); await prog(a,["F"],{strums:2,ms:900}); } } ]},
  { label:"The E-shape barre", shot:"fret", pip:true, chord:null, steps:[
    { say:"This is F major. It's an E chord shape moved up one fret, with the first finger barring the first fret. Fingers two, three and four make the E shape.", do:async a=>{ await a.clear(); await a.shape([0,2,2,1,0,0],[0,3,4,2,0,0],800); await a.chordStrum(); await a.sleep(1200); await a.shape([1,3,3,2,1,1],[1,3,4,2,1,1],1000); await a.chordStrum(); } },
    { say:"The barring finger should be close to the fret, rolled slightly onto its bony side. The thumb goes behind the neck, around the middle. Pull back gently with the arm, instead of squeezing hard with the thumb.", do:async a=>{ await a.sleep(10000); for(const s of [6,5,4,3,2,1]){ a.pluck(s); await a.sleep(380); } } } ]},
  { label:"Checking each string", shot:"fret", chord:null, steps:[
    { say:"Pick each string one at a time. If one buzzes, adjust that spot. Usually it's the second or third string, under the barre finger's crease. Move the finger slightly up or down to find a firm spot.", do:async a=>{ await a.sleep(5000); for(const s of [6,5,4,3]){ a.pluck(s); await a.sleep(400); } a.buzz(2); await a.sleep(600); a.pluck(2); a.pluck(1); } } ]},
  { label:"Minor and moving", shot:"neck", chord:null, steps:[
    { say:"Lift the second finger, and the E shape becomes E minor shape: F minor.", do:async a=>{ await a.sleep(3000); await a.shape([1,3,3,1,1,1],[1,3,4,1,1,1],700); await a.chordStrum(); await a.sleep(800); } },
    { say:"Now slide the whole shape. At the third fret, it's G. At the fifth, it's A. The root on the sixth string names the chord.", do:async a=>{ await a.sleep(2000); for(const f of [3,5]){ await a.shape([f,f+2,f+2,f+1,f,f],[1,3,4,2,1,1],700); await a.chordStrum(); await a.sleep(900); } } },
    { say:"There's also the A-shape barre, with the root on the fifth string. Here's B flat at the first fret, and C at the third.", do:async a=>{ await a.sleep(2500); for(const f of [1,3]){ await a.shape([-1,f,f+2,f+2,f+2,f],[0,1,2,3,4,1],700); await a.chordStrum(); await a.sleep(900); } } } ]},
  { label:"Building strength", shot:"wide", chord:null, steps:[
    { say:"Barre chords take a few weeks. Practise in short bursts: one minute, then rest. Starting higher up the neck, around the fifth fret, is easier. And remember: it's technique, not force.", do:async a=>{ await a.clear(); a.board(tips("Barre chords",["Barre close to the fret, on the bony side","Thumb behind the neck; pull back with the arm","Check each string","Start at fret 5, work down to fret 1","Short bursts; it's technique, not force"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ chord:"F", title:"Play F", text:"Play the F barre chord. Tap the mic pill if you want me to check it, or continue." } },
    { say:"Every barre you play makes the next one easier. Stick with it.", do:async a=>{ await prog(a,["F","G","Am"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
