/* Lesson 3-9: how to sight-read — a method, then graded exercises read before they play. */
import { tips } from "../lib.mjs";
import { G, Gs, counts, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
export default { title:"How to sight-read", minutes:17,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sight-reading means playing music you've never seen, at the first attempt, without stopping. It's not a talent; it's a skill built from a simple method and a little easy reading every day. In this lesson we'll learn the method, then practise it on six short pieces, from very easy to a bit harder." } ]},
  { label:"The method", shot:"face", chord:null, steps:[
    { say:"Before you play, take thirty seconds to scan. Check the key signature and time signature. Find the highest and lowest notes, so you know the range. Spot any tricky rhythms, accidentals and repeats. Then choose a tempo slow enough that you never have to stop.",
      do:async a=>{ a.board(tips("Scan for 30 seconds",["Key and time signature","Highest and lowest notes","Tricky rhythms and accidentals","Repeats and endings","Choose a slow, steady tempo"])); await a.sleep(12000); } },
    { say:"While you play, keep your eyes a little ahead of your hands, and keep going no matter what. A wrong note is fine. Stopping is not. If a bar is too hard, play just its first note, and catch the next bar.",
      do:async a=>{ a.board(tips("While you play",["Eyes one beat ahead","Never stop","Skip, don't fix","Read shapes: steps, skips, repeats","Count the whole time"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Read by shape", shot:"face", chord:null, steps:[
    { say:"Good readers don't name every note. They read the shape. A step goes to the next line or space. A skip jumps over one. A repeated note stays put. Look at this line: step up, step up, skip down, repeat, step down.",
      do:async a=>{ const n=Gs("G4 A4 B4 G4 G4 F#4 G4h"); const L=["start","step","step","skip","same","step","step"]; n.forEach((x,i)=>x.lab=L[i]); n[5].p="F4"; n[5].s=4; n[5].f=3; await readFirst(a, M(n,"Read the shape"), 84, 4000); } } ]},
  { label:"Exercise 1", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise one: quarter and half notes, in C major, in four-four. Scan it now. I'll give you a few seconds, then it will play. Play along if you have your guitar.",
      do:async a=>{ await readFirst(a, M(counts(Gs("C5 D5 E5 C5 D5 E5 D5h C5 E5 D5 B4 C5w")),"Exercise 1: C major, 4/4"), 76, 9000); } } ]},
  { label:"Exercise 2", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise two adds eighth notes and a rest. Find the beamed pairs before it plays.",
      do:async a=>{ await readFirst(a, M(counts(Gs("G4 A4e B4e C5 r:q B4e A4e G4 A4h E4 G4 A4e G4e E4 G4w")),"Exercise 2: eighths and a rest"), 76, 9000); } } ]},
  { label:"Exercise 3", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise three is in three-four, with a dotted half note. Count in three.",
      do:async a=>{ await readFirst(a, M(counts(Gs("E5 D5 C5 D5h E5 F5 E5 D5 C5h. B4 C5 D5 C5h."),{beats:3}),"Exercise 3: 3/4",{time:"3/4"}), 100, 9000); } } ]},
  { label:"Exercise 4", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise four is in G major. Check the key signature: every F is sharp. There's also a dotted quarter.",
      do:async a=>{ const n=Gs("G4 B4 D5 B4 C5q. B4e A4h B4 D5 F#5 D5 G5w"); n.forEach(x=>{ if(x.p==="F#5") x.acc=false; }); await readFirst(a, M(counts(n),"Exercise 4: G major",{key:1}), 80, 9000); } } ]},
  { label:"Exercise 5", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise five has a repeat and an accidental. Look for the sharp, and remember it lasts until the bar line.",
      do:async a=>{ const n=[{bar:"|:"},...Gs("A4 C5 E5 C5 D5 C#5 D5h E5 C5 A4 G#4 A4w"),{bar:":|"}]; await readFirst(a, M(counts(n),"Exercise 5: repeat and accidentals"), 84, 9000, {repeats:true}); } } ]},
  { label:"Exercise 6", shot:"fret", pip:true, chord:null, steps:[
    { say:"The last one mixes everything: a pickup, eighths, a tie and a dynamic. Scan carefully, and choose your tempo.",
      do:async a=>{ const n=Gs("D5 G5 F#5e E5e D5 B4 C5 A4e B4e C5 D5 D5 C5e B4e A4h G4w"); n[1].dyn="mf"; n[2].acc=false; n[10].tie=true; n[0].lab="4"; const c=counts(n.slice(1)); await readFirst(a, M([n[0],...c],"Exercise 6: everything together",{key:1,pickup:1}), 84, 10000); } } ]},
  { label:"Daily habit", shot:"face", chord:null, steps:[
    { say:"Read something new for five minutes every day: easy songs, exercises, or the app's sight-reading drill. Read music that's easier than what you practise. The goal is flow, not perfection. In a few months, you'll be amazed how much you can read at first sight." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Sight-read daily", text:"Open the sight-reading drill. Scan for 30 seconds, then read three new lines at a slow tempo without stopping. Continue when you're ready." } },
    { say:"Scan, choose a tempo, keep going. That's the whole secret." } ]}
 ]};
