/* Bass b7-3: your part in the band score — find the bass staff and read it against the others. */
import { tips } from "../lib.mjs";
import { mus } from "../notation.mjs";
import { Gs, Bs } from "../rd.mjs";
const MEL=Gs("E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5q. D5e D5h").map(n=>Object.assign(n,{s:undefined})); [["C",0],["G",4],["C",8],["G",12]].forEach(([c,i])=>MEL[i].ch=c);
const BAS=Bs("C3 G2 C3 G2 G2 D3 G2 D3 C3 G2 C3 E3 D3 A2 G2h");
const DRM=[...Array(16)].map((_,i)=>({p: i%2? "C5" : "F4", d:"q", drum: i%2? "snare" : "kick"}));
const staff=(id,name,o)=>`<div id="${id}" style="margin-bottom:4px"><div style="font:800 11px system-ui;color:#5a6b85;margin:0 0 -6px 4px">${name}</div>${mus(Object.assign({width:310,even:true,perLine:2},o))}</div>`;
const M2=MEL.slice(0,8), B2=BAS.slice(0,8), D2=DRM.slice(0,8);
const SCORE=()=>staff("s0","Melody",{notes:M2})+staff("s1","Bass (your part)",{clef:"bass",notes:B2})+staff("s2","Drums",{clef:"perc",notes:D2});
export default { title:"Your part in the band score", minutes:13,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"A band score shows every instrument together. Your part is the bass clef staff, usually just above the drums. Reading it in context, with the melody above and the drums below, shows you how your line fits.",
      do:async a=>{ a.rig("bassdi"); a.board(SCORE()); await a.sleep(8000); } } ]},
  { label:"Your line", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's your bass line on its own, with the cursor. Root and fifth, following the chords written above the melody.",
      do:async a=>{ a.rig("bassdi"); a.board(SCORE()); await a.playScore(B2,96,{root:"#s1",click:true}); } } ]},
  { label:"With the band", shot:"both", chord:null, steps:[
    { say:"Now the whole band. Watch your staff, but notice the kick drum on beats one and three, landing with your roots, and the melody above.",
      do:async a=>{ a.board(SCORE()); for(let r=0;r<2;r++) await Promise.all([a.playScore(B2,96,{root:"#s1"}), a.playScore(M2,96,{nohl:true}), a.playScore(D2,96,{nohl:true})]); } } ]},
  { label:"Reading in context", shot:"face", chord:null, steps:[
    { say:"Look up at the melody and chord symbols, and down at the drums. If the melody holds a long note, your line can move. If the drums play a fill, you might hold. And watch for hits: notes with accents that the whole band plays together.",
      do:async a=>{ a.board(tips("Band score",["Bass staff: bass clef, above the drums","Chords above help you understand","Kick drum = your partner","Watch for band hits and accents","Rehearsal letters, dynamics, repeats"])); await a.sleep(12000); a.board(""); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Your part", text:"Open the band score, find the bass line, and play it with the full band playback. Continue when you're ready." } },
    { say:"Reading in context makes you a true ensemble player." } ]}
 ]};
