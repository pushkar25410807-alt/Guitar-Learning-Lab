/* Lesson 5-1: keys and the circle of fifths. */
import { tips, prog } from "../lib.mjs";
const circle=()=>{ const K=["C","G","D","A","E","B","F♯","D♭","A♭","E♭","B♭","F"], R=["Am","Em","Bm","F♯m","C♯m","G♯m","D♯m","B♭m","Fm","Cm","Gm","Dm"];
  let s='<svg viewBox="0 0 220 220" width="210" height="210" style="display:block;margin:auto">'; s+='<circle cx="110" cy="110" r="100" fill="none" stroke="#c9d3e3" stroke-width="2"/><circle cx="110" cy="110" r="64" fill="none" stroke="#e1e7f0"/>';
  K.forEach((k,i)=>{ const an=(i*30-90)*Math.PI/180; s+=`<text x="${110+86*Math.cos(an)}" y="${115+86*Math.sin(an)}" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2b44">${k}</text><text x="${110+50*Math.cos(an)}" y="${114+50*Math.sin(an)}" text-anchor="middle" font-size="10" fill="#5a6b85">${R[i]}</text>`; });
  return s+'</svg>'; };
export default { title:"Keys and the circle of fifths", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"A key is a family of notes and chords that belong together, with one note as home. The circle of fifths is the map of all twelve keys. Once you understand it, transposing, finding chords and reading key signatures all become easy.", do:async a=>{ a.board(circle()); await a.sleep(9000); } } ]},
  { label:"Going round", shot:"face", chord:null, steps:[
    { say:"Start at C at the top: no sharps or flats. Move clockwise, up a fifth each time: G has one sharp, D two, A three, E four. Each step adds one sharp.", do:async a=>{ await a.sleep(9000); } },
    { say:"Go anticlockwise from C, down a fifth each time: F has one flat, B flat two, E flat three. Each step adds one flat. At the bottom, the sharp and flat sides meet.", do:async a=>{ await a.sleep(9000); } } ]},
  { label:"Relative minors", shot:"face", chord:null, steps:[
    { say:"Inside the circle are the relative minors. Each major key shares its notes with a minor key three frets lower: C with A minor, G with E minor, D with B minor.", do:async a=>{ await a.sleep(4000); await prog(a,["C","Am"],{strums:1}); await a.sleep(300); await prog(a,["G","Em"],{strums:1}); await a.clear(); a.board(""); } } ]},
  { label:"Neighbours", shot:"neck", chord:null, steps:[
    { say:"Keys next to each other on the circle share six of their seven notes, so they sound closely related. That's why the chords on either side of a key, its fourth and fifth, appear so often in songs. In C major, they're F and G.", do:async a=>{ await a.sleep(7000); await prog(a,["C","F","G","C"],{strums:1,gap:350}); await a.clear(); } } ]},
  { label:"Memory tip", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Remember the circle",["Sharps order: F C G D A E B","Flats order: B E A D G C F","Clockwise: +1 sharp · up a fifth","Anticlockwise: +1 flat · up a fourth","Relative minor: 3 frets below"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Explore the circle", text:"Open the circle of fifths. Tap G, D and F and see their chords and key signatures. Continue when you're ready." } },
    { say:"Keep the circle handy. You'll come back to it again and again.", do:async a=>{ await prog(a,["G","D","A"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
