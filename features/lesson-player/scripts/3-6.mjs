/* Lesson 3-6: TAB, chord charts and guitar marks. */
import { tips, tab, chordBox } from "../lib.mjs";
export default { title:"TAB, chord charts and guitar marks", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Guitarists have their own notations alongside the staff: TAB, chord boxes and a set of special marks for slides, bends and more. They're quick to learn, and you'll see them everywhere." } ]},
  { label:"TAB", shot:"fret", chord:null, steps:[
    { say:"TAB has six lines, one for each string, with the thin high E on top, like looking down at the neck. The numbers are frets. Zero means open.", do:async a=>{ a.board(tab(["1:0","1:1","1:3","2:0","2:1","2:3"])); await a.sleep(6500); await a.seq([[1,0],[1,1,1],[1,3,3],[2,0],[2,1,1],[2,3,3]],100); } },
    { say:"Numbers stacked vertically are played together, as a chord. TAB is great for showing where to play, but it usually doesn't show rhythm, which is why it's often printed under a staff.", do:async a=>{ a.board(tab(["6:3 5:2 4:0 3:0 2:0 1:3"])); await a.sleep(5000); await a.shape([3,2,0,0,0,3],[2,1,0,0,0,3],600); await a.chordStrum(); await a.sleep(800); a.board(""); } } ]},
  { label:"Chord boxes", shot:"face", chord:null, steps:[
    { say:"A chord box shows the neck upright: vertical lines are strings, low E on the left; horizontal lines are frets. Dots are fingers, with numbers for which finger. O means open, and X means don't play.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("C",[-1,3,2,0,1,0],[0,3,2,0,1,0])}${chordBox("D",[-1,-1,0,2,3,2],[0,0,0,1,3,2])}</div>`); await a.sleep(11000); a.board(""); } },
    { say:"Chord charts and lead sheets just write the chord names above the lyrics or melody, with slashes for beats. You choose the strum." } ]},
  { label:"Guitar marks", shot:"fret", chord:null, steps:[
    { say:"In TAB, h means hammer-on. Pick the first note, then bring a finger down hard to sound the second.", do:async a=>{ await a.sleep(4500); await a.hammer(3,0,2,1,2); } },
    { say:"P means pull-off: pull the finger off sideways to sound the lower note.", do:async a=>{ await a.sleep(2500); await a.pull(3,2,0,2,1); } },
    { say:"A slash means slide: keep pressing as you move the finger along the string.", do:async a=>{ await a.sleep(2500); await a.slide(2,3,5,3); } },
    { say:"B means bend: push the string to raise the pitch. The number tells you how far, like a half or a full step. R means release the bend.", do:async a=>{ await a.sleep(4500); await a.bend(2,7,2,3,true); } },
    { say:"And there are more: P M for palm mute, x for a dead note, a wavy line for vibrato, and angle brackets for harmonics.", do:async a=>{ a.board(tips("Guitar marks",["h hammer-on · p pull-off · / \\ slide","b bend · r release","P.M. palm mute · x dead note","~~~ vibrato · <12> harmonic","⊓ down-stroke · V up-stroke"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read the marks", text:"Try the guitar-notation quiz, then play a hammer-on and a pull-off on string 3, frets 0 and 2. Continue when you're ready." } },
    { say:"With TAB, chord boxes and these marks, you can read almost any guitar book. See you next time.", do:async a=>{ await a.hammer(3,0,2,1,2); } } ]}
 ]};
