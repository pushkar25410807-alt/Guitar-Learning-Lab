/* Lesson 6-10: writing your own music. */
import { tips, score, N, prog } from "../lib.mjs";
const Q=[N("E5"),N("D5"),N("C5"),N("D5"),N("E5"),N("E5"),N("E5","h")];
const A=[N("D5"),N("D5"),N("E5"),N("D5"),N("C5","w")];
export default { title:"Writing your own music", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Everything you've learned, scales, chords, rhythm, form, comes together when you write your own music. It doesn't have to be grand. A simple eight-bar melody is a wonderful start." } ]},
  { label:"Start with chords", shot:"neck", chord:null, steps:[
    { say:"One easy way: choose a progression you like, say C, A minor, F, G. Loop it, and hum over it until a little tune appears. Record your humming on the phone so you don't lose it.", do:async a=>{ await a.sleep(7000); await prog(a,["C","Am","F","G"],{strums:2,gap:300}); await a.clear(); } } ]},
  { label:"Question and answer", shot:"face", chord:null, steps:[
    { say:"Melodies often work as question and answer. A four-bar phrase that ends away from home, on a note like D, asks a question.", do:async a=>{ a.score(score({notes:Q,label:"Question"})); await a.sleep(5000); await a.playScore(Q,96); } },
    { say:"Then a four-bar phrase that starts similarly and ends on the home note, C, answers it.", do:async a=>{ a.score(score({notes:A,label:"Answer"})); await a.sleep(4000); await a.playScore(A,96); } } ]},
  { label:"Simple rules", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Writing tips",["Mostly steps, a few leaps","Repeat an idea, then vary it","Long notes on chord tones","Question ends away, answer ends home","Write it down straight away"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Write eight bars", text:"Over C–Am–F–G, hum and then play a 4-bar question and a 4-bar answer. Write it in the notation builder. Continue when you're ready." } },
    { say:"Every great songwriter started with a first little tune. This is yours.", do:async a=>{ a.score(score({notes:[...Q,...A],label:"Your melody"})); await a.playScore([...Q,...A],100); } } ]}
 ]};
