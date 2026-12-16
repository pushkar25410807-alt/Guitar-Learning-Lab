/* Lesson 8-7: Indian ornaments and taals written in staff notation, and Bhatkhande sargam beside the staff. */
import { tips } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
const bhat=(rows)=>`<div style="font:600 17px/1.7 ui-monospace,monospace;text-align:center">${rows.map(r=>`<div>${r}</div>`).join("")}</div>`;
export default { title:"Indian ornaments and taals in notation", minutes:12,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Film-song arrangers often write Indian ornaments and taals in staff notation, so that every musician in the studio can read them. In this lesson we'll see how meend, kan, murki and gamak are written on the staff, how taals fit into bars, and how Bhatkhande sargam notation compares.",
      do:async a=>{ const n=Gs("E5 F5 G5h"); n[0].gr="F5"; n[1].sl="("; n[2].sl=")"; n[2].tech="meend"; a.mus(M(n,"Kan (grace note) and meend (slide)")); } } ]},
  { label:"Meend", shot:"fret", chord:null, steps:[
    { say:"A meend, a smooth glide between notes, is written as a straight or curved line joining the two notes, often marked gliss. or meend. On guitar, slide or bend. Here, Ga glides up to Ma.",
      do:async a=>{ const n=Gs("C5 D5 E5 F5"); n[2].sl="("; n[3].sl=")"; n[3].tech="meend"; a.mus(M(n,"Meend: Ga glides to Ma")); await a.sleep(1500); await a.playScore(n.slice(0,2),80); await a.seq([[1,0]],80,0); await a.slide(1,0,1,1); await a.sleep(800); } } ]},
  { label:"Kan", shot:"fret", chord:null, steps:[
    { say:"A kan is a touch of a neighbouring note before the main note. On the staff it's a grace note: a small note with a slash. Play it as a very quick hammer-on or pull-off.",
      do:async a=>{ const n=Gs("D5 C5 D5h E5w"); n[0].gr="E5"; n[3].gr="F5"; await show(a, M(n,"Kan = grace note"), 72); } } ]},
  { label:"Murki", shot:"fret", chord:null, steps:[
    { say:"A murki is a fast, light cluster around a note. It's usually written out as small sixteenth or thirty-second notes, or as a turn sign. Here's a murki on Re, written as a turn, then written out.",
      do:async a=>{ const w=Gs("D5h C5h"); w[0].orn="turn"; a.mus(M(w,"Written as a turn")); await a.sleep(3000); const r=Gs("E5s D5s C5s D5s D5 C5h"); r[0].sl="("; r[3].sl=")"; await show(a, M(r,"Played: Ga Re Sa Re, then Re"), 66); } } ]},
  { label:"Gamak", shot:"fret", chord:null, steps:[
    { say:"A gamak is a heavy shake between notes. It's often written as a trill sign with a wavy line, or with the word gamak above, sometimes with the two notes shown. Play it as a wide, strong oscillation, on guitar with a wide bend vibrato.",
      do:async a=>{ const n=Gs("D5h C5h"); n[0].orn="tr"; n[0].tech="gamak"; a.mus(M(n,"Gamak: a wide shake")); await a.sleep(1500); await a.vibrato(2,3,3,1,2000); } } ]},
  { label:"Taals in bars", shot:"face", chord:null, steps:[
    { say:"Taals map onto Western time signatures. Keherwa, eight beats, is written as two bars of four-four, or one bar of eight-eight. The sam, the first beat, gets an X above it, and the khali, the empty beat, gets a zero.",
      do:async a=>{ const n=Gs("G4 G4 G4 G4 G4 G4 G4 G4").map((x,i)=>Object.assign(x,{lab:["dha","ge","na","ti","na","ka","dhi","na"][i], tech:{0:"X",4:"0"}[i], art: i===0? ">" : undefined})); await show(a, M(n,"Keherwa: X on sam, 0 on khali"), 100); } },
    { say:"Dadra, six beats, fits one bar of six-eight: dha dhi na, dha ti na. X on beat one, zero on beat four.",
      do:async a=>{ const n=Gs("G4e G4e G4e G4e G4e G4e G4e G4e G4e G4e G4e G4e").map((x,i)=>Object.assign(x,{lab:["dha","dhi","na","dha","ti","na"][i%6], tech:{0:"X",3:"0",6:"X",9:"0"}[i]})); await show(a, M(n,"Dadra in 6/8",{time:"6/8"}), 170); } },
    { say:"Teentaal, sixteen beats, fits four bars of four-four. Its markings are X, 2, 0, 3: clap, clap, wave, clap, on beats one, five, nine and thirteen.",
      do:async a=>{ const B="dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha".split(" "); const n=Gs("G4 ".repeat(16)).map((x,i)=>Object.assign(x,{lab:B[i], tech:{0:"X",4:"2",8:"0",12:"3"}[i], art:[0,4,12].includes(i)? ">" : undefined})); await show(a, M(n,"Teentaal: X · 2 · 0 · 3"), 150); } } ]},
  { label:"Bhatkhande notation", shot:"face", chord:null, steps:[
    { say:"Bhatkhande notation writes the sargam letters themselves. A dot below means the lower octave, a dot above means the upper octave, a line under the note means komal, and a line above Ma means tivra. A dash holds the note. Here's a phrase in Bhatkhande, and below it, the same phrase on the staff with Sa on C.",
      do:async a=>{ a.board(bhat(["S R G – | m P – – |","X &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 0"])); await a.sleep(8000);
        const n=Gs("C5 D5 E5h F#5 G5h."); n.forEach((x,i)=>x.lab=["Sa","Re","Ga","Ma′","Pa"][i]); n[3].s=1; n[3].f=2; await show(a, M(n,"Same phrase: tivra Ma = F♯"), 84); } },
    { say:"And a phrase with komal notes: re and dha with a line under them. On the staff, with Sa on C, they become D flat and A flat.",
      do:async a=>{ a.board(bhat(["S <u>r</u> G m | P <u>d</u> N Ṡ |"])); await a.sleep(6000); const n=Gs("C5 Db5 E5 F5 G5 Ab5 B5 C6"); n.forEach((x,i)=>x.lab=["Sa","re","Ga","Ma","Pa","dha","Ni","Sa′"][i]); await show(a, M(n,"Raag Bhairav notes, Sa = C"), 96); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Indian music on the staff",["Meend · line/slur + gliss.","Kan · grace note","Murki · turn or small notes","Gamak · tr/wavy line","Taal: X sam · 0 khali · numbers for tali","Komal = flat · tivra Ma = sharp"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Write it down", text:"Take a sargam phrase you know. Write it in Bhatkhande, then in the notation builder with Sa = C, marking any kan as a grace note and the taal with X and 0. Continue when you're ready." } },
    { say:"Now you can read Indian music in two scripts, and move freely between them." } ]}
 ]};
