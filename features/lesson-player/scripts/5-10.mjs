/* Lesson 5-10: voice leading and substitutions. */
import { tips, prog } from "../lib.mjs";
export default { title:"Voice leading and substitutions", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Good arrangers move between chords with the smallest possible movement in each voice. That's voice leading. And they swap chords for related ones to add colour. That's substitution.", do:async a=>{ await a.sleep(7000); await prog(a,["C","G/B","Am","G"],{strums:1,gap:350}); } } ]},
  { label:"Smallest movement", shot:"fret", chord:null, steps:[
    { say:"Look at C to A minor. Two fingers stay exactly where they are. Only one finger moves. The notes C and E are shared, so the change sounds smooth and connected.", do:async a=>{ await a.sleep(5000); await prog(a,["C","Am","C","Am"],{strums:1,gap:300}); } },
    { say:"A bass line that steps down, C, B, A, G, links chords beautifully. That's why C, G over B, A minor, G sounds so natural.", do:async a=>{ await a.sleep(5500); await prog(a,["C","G/B","Am","G"],{strums:1,gap:300}); } } ]},
  { label:"Substitutions", shot:"neck", chord:null, steps:[
    { say:"Chords that share notes can stand in for each other. A minor shares two notes with C, so it can replace C. E minor can replace G. Listen to a plain progression, then with substitutes.", do:async a=>{ await a.sleep(8000); await prog(a,["C","F","G","C"],{strums:1,gap:250}); await a.sleep(500); await prog(a,["C","Dm","Em","Am"],{strums:1,gap:250}); } },
    { say:"You can also add a seventh before a chord to lead into it. A7 leads into D minor. E7 leads into A minor. These are called secondary dominants.", do:async a=>{ await a.sleep(6000); await prog(a,["A7","Dm","E7","Am"],{strums:1,gap:250}); await a.clear(); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Smooth changes",["Keep shared notes still","Step the bass line","Relative chords can swap: C ↔ Am, G ↔ Em","Secondary dominants lead in: A7 → Dm"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Smooth it out", text:"Play C, G/B, Am, G slowly, keeping shared notes still. Then reharmonise a song you know with one substitution. Continue when you're ready." } },
    { say:"Small movements, big effect. That's the art of voice leading.", do:async a=>{ await prog(a,["C","E7","Am","G"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
