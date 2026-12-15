/* Lesson 8-7: Indian ornaments and taals in notation. */
import { tips } from "../lib.mjs";
const teen=async(a,bpm=140)=>{ const b=a.beat(bpm); for(let i=0;i<16;i++){ const tali=[0,4,12].includes(i), khali=i===8; a.click(0,tali); if(tali) a.deadNote(5); await a.sleep(b); } };
export default { title:"Indian ornaments and taals in notation", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Indian music has its own written system, the Bhatkhande notation, using sargam letters with marks for octaves, komal and tivra notes, ornaments and the taal. Reading it opens up a huge world of film-song and classical notations." } ]},
  { label:"Note marks", shot:"face", chord:null, steps:[
    { say:"A dot below a note means the lower octave; a dot above means the higher octave. A line under Re, Ga, Dha or Ni makes it komal. A vertical line above Ma makes it tivra. A dash extends a note, and an arc over notes shows a meend.", do:async a=>{ a.board(tips("Bhatkhande marks",["Dot below · lower octave","Dot above · upper octave","Underline · komal","Line above Ma · tivra","Dash · hold the note","Arc · meend"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Taal marks", shot:"face", chord:null, steps:[
    { say:"Taals are marked below the notes. An X marks the sam, the first beat. Numbers mark the other talis, the clapped beats. A zero marks the khali, the wave. Teentaal has sixteen beats in four groups: clap, clap, wave, clap.", do:async a=>{ a.board(tips("Teentaal (16)",["X · sam (beat 1)","2 · tali (beat 5)","0 · khali (beat 9)","3 · tali (beat 13)","Clap – clap – wave – clap"])); await a.sleep(12000); } },
    { say:"Listen and clap along: the clapped beats are louder.", do:async a=>{ await a.sleep(2500); await teen(a); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Teentaal", text:"Open the Taal player, choose Teentaal and clap along with tali and khali. Then read a short sargam line with the marks. Continue when you're ready." } },
    { say:"Now you can read the notations in song books and teaching materials." } ]}
 ]};
