/* Lesson 7-1: kinds of written music and how a full score is laid out — with a small band score that plays. */
import { tips } from "../lib.mjs";
import { mus } from "../notation.mjs";
import { G, Gs, B, Bs } from "../rd.mjs";
const MEL=Gs("E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5q. D5e D5h"); [["C",0],["G",4],["C",8],["G",12]].forEach(([c,i])=>MEL[i].ch=c);
const GTR=[...Array(16)].map((_,i)=>({p:"B4",d:"q",head:"/",sound:false,ch:{0:"C",4:"G",8:"C",12:"G"}[i]}));
const BAS=Bs("C3h G2h G2h D3h C3h G2h G2h D3 B2").map(n=>Object.assign(n,{s:undefined}));
const DRM=[...Array(16)].map((_,i)=>({p: i%2? "C5" : "F4", d:"q", head: i%2? undefined : undefined, drum: i%2? ["snare","hat"] : ["kick","hat"]}));
const staff=(id,name,o)=>`<div id="${id}" style="margin-bottom:4px"><div style="font:800 11px system-ui;color:#5a6b85;margin:0 0 -6px 4px">${name}</div>${mus(Object.assign({width:310,even:true,perLine:2},o))}</div>`;
const M2=MEL.slice(0,8), G2=GTR.slice(0,8), B2=BAS.slice(0,4), D2=DRM.slice(0,8);
const SCORE=()=>staff("s0","Voice / Flute",{notes:M2})+staff("s1","Guitar",{notes:G2})+staff("s2","Bass",{clef:"bass",notes:B2})+staff("s3","Drums",{clef:"perc",notes:D2});
export default { title:"Score types and layout", minutes:15,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Music is written in different forms for different jobs. A full score shows every instrument. A part shows just one. A lead sheet has the melody and chords. A chord chart has only chords, and TAB shows strings and frets. In this lesson you'll see each kind, and read a small band score that plays.",
      do:async a=>{ a.board(tips("Kinds of written music",["Full score · every instrument, stacked","Part · one instrument only","Lead sheet · melody + chord symbols + lyrics","Chord chart · chords and slashes","TAB · strings and frets"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Lead sheet and part", shot:"face", chord:null, steps:[
    { say:"Here's a lead sheet: the melody with chord symbols above. A singer reads the melody, a guitarist reads the chords. This tune is Ode to Joy, a public-domain melody.",
      do:async a=>{ a.mus({notes:MEL,label:"Lead sheet"}); await a.sleep(1500); await a.playScore(MEL,108,{click:true}); } },
    { say:"And here's the bass part on its own. A part has only one instrument, so it's easy to read, but you can't see what the others are doing.",
      do:async a=>{ a.mus({clef:"bass",notes:BAS,label:"Bass part"}); await a.sleep(1500); await a.playScore(BAS,108,{click:true}); } } ]},
  { label:"The full score", shot:"face", chord:null, steps:[
    { say:"A full score stacks every part, one above the other, aligned so that the same beat is in the same place. All the staves played together are called a system. Instruments are listed from high to low: melody instruments on top, then guitars and keys, then bass, and the drums at the bottom.",
      do:async a=>{ a.board(SCORE()); await a.sleep(12000); } },
    { say:"Read down a vertical line, and you see what everyone plays at that moment. Here's the voice line on its own, with the cursor.",
      do:async a=>{ a.board(SCORE()); await a.playScore(M2,100,{root:"#s0"}); } },
    { say:"Now the whole band together. Follow the melody, and listen to how the bass and drums fit under it.",
      do:async a=>{ a.board(SCORE()); for(let r=0;r<2;r++) await Promise.all([a.playScore(M2,100,{root:"#s0"}), a.playScore(B2,100,{nohl:true}), a.playScore(D2,100,{nohl:true})]); } } ]},
  { label:"Finding your way", shot:"face", chord:null, steps:[
    { say:"In a score, bar numbers at the start of each system and rehearsal letters help everyone find their place. When the conductor or band leader says, from bar five, every player finds bar five on their own staff, at the same moment.",
      do:async a=>{ a.mus({notes:[{mark:"A"},...MEL.slice(0,8),{bar:"||"},{mark:"B"},...MEL.slice(8)],label:"Rehearsal letters A and B"}); await a.sleep(9000); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading a score",["Staves stacked high to low","Same beat = same vertical line","A system = all staves together","Find your staff, then read down for context","Bar numbers and letters to find your place"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read the band score", text:"Open the band score. Find your instrument's staff, then follow the melody staff while the whole band plays. Continue when you're ready." } },
    { say:"Once you can read a score, you understand the whole song, not just your part." } ]}
 ]};
