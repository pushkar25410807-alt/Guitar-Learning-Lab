/* Bass b3-5: daily sight-reading in bass clef — the method, then graded exercises. */
import { tips } from "../lib.mjs";
import { Bs, counts, readFirst } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({clef:"bass",notes,label},x);
export default { title:"Daily sight-reading", minutes:15,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sight-reading is playing music you've never seen before, at the first attempt, without stopping. For a bassist, it's a huge asset: you can walk into any session and play the part. It's a skill that grows with a few minutes of easy reading every day. Let's learn the method, and read six short bass lines." } ]},
  { label:"The method", shot:"face", chord:null, steps:[
    { say:"Scan for thirty seconds: key and time signature, highest and lowest notes, tricky rhythms, and the road map. Choose a tempo you can keep. Then play, eyes slightly ahead, and never stop. Skip a note rather than fix it.",
      do:async a=>{ a.board(tips("Sight-reading",["Scan: key, time, range, rhythms, repeats","Pick a safe tempo","Eyes one beat ahead","Never stop: skip, don't fix","Count all the way through"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Exercise 1", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise one: roots in quarter notes. Scan, then play along.",
      do:async a=>{ a.rig("bassdi"); await readFirst(a, M(counts(Bs("C3 C3 C3 C3 A2 A2 A2 A2 F2 F2 G2 G2 C3w")),"Exercise 1"), 90, 8000); } } ]},
  { label:"Exercise 2", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise two adds half notes and a rest.",
      do:async a=>{ await readFirst(a, M(counts(Bs("G2h D3h E3 r:q C3h G2 B2 D3 r:q G2w")),"Exercise 2"), 90, 8000); } } ]},
  { label:"Exercise 3", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise three uses eighth notes and moves across the strings.",
      do:async a=>{ await readFirst(a, M(counts(Bs("A2e A2e C3e E3e A2 G2 F2e F2e A2e C3e F2 E2 A2w")),"Exercise 3"), 84, 8000); } } ]},
  { label:"Exercise 4", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise four is in G major: check the key signature. Every F is sharp.",
      do:async a=>{ const n=Bs("G2 B2 D3 B2 C3 E3 D3 F#2 G2w"); n.forEach(x=>{ if(x.p==="F#2") x.acc=false; }); await readFirst(a, M(counts(n),"Exercise 4: G major",{key:1}), 90, 8000); } } ]},
  { label:"Exercise 5", shot:"fret", pip:true, chord:null, steps:[
    { say:"Exercise five has a dotted rhythm and a tie. Find them before it plays.",
      do:async a=>{ const n=Bs("D3q. D3e D3 A2e A2e A2h A2 B2 C3q. C3e C3h"); n[5].tie=true; await readFirst(a, M(counts(n),"Exercise 5"), 88, 9000); } } ]},
  { label:"Exercise 6", shot:"fret", pip:true, chord:null, steps:[
    { say:"The last one has a repeat and low notes below the staff. Count the ledger lines.",
      do:async a=>{ const n=[{bar:"|:"},...Bs("E2 G2 A2 B2 C3 B2 A2 G2 F2 E2 F2 G2 E2w"),{bar:":|"}]; await readFirst(a, M(counts(n),"Exercise 6: with a repeat"), 96, 9000, {repeats:true}); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read something new", text:"Open the sight-reading drill in bass clef. Scan for 30 seconds, then read three new short lines at a slow tempo, without stopping. Continue when you're ready." } },
    { say:"Five minutes a day. In a few months, you'll be amazed." } ]}
 ]};
