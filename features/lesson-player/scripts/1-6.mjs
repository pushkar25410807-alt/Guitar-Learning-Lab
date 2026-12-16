/* Lesson 1-6: sharps, flats and naturals. */import { walk } from "../rd.mjs";
import { tips, score } from "../lib.mjs";
const N=(p,s,f,fi,d="q")=>({p,s,f,fi,d});
export default { title:"Sharps, flats and naturals", minutes:10,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"So far we've used the natural notes: A, B, C, D, E, F and G. But there are notes in between, and on the guitar they're right there, one fret apart. In this lesson: sharps, flats and naturals.", do:async a=>{ await a.sleep(6000); await a.seq([[1,0],[1,1],[1,2],[1,3],[1,4],[1,5]],130,0); } } ]},
  { label:"Half steps", shot:"fret", chord:null, steps:[
    { say:"One fret is the smallest step in Western music: a half step, also called a semitone. Two frets make a whole step, or a tone.", do:async a=>{ await a.sleep(3500); await a.seq([[2,1,1],[2,2,2]],60); await a.sleep(800); await a.seq([[2,1,1],[2,3,3]],60); } },
    { say:"Between most natural notes there's a whole step, so there's room for a note in between. But two pairs are only a half step apart: E to F, and B to C. There's no note between them." , do:async a=>{ a.board(tips("The twelve notes",["C · C♯/D♭ · D · D♯/E♭ · E · F","F♯/G♭ · G · G♯/A♭ · A · A♯/B♭ · B · C","No sharp or flat between E–F and B–C"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Sharps", shot:"fret", chord:null, steps:[
    { say:"A sharp sign raises a note by one half step. On the guitar: one fret higher. F on the first string is fret one, so F sharp is fret two.", do:async a=>{ a.score(score({notes:[N("F5",1,1,1),N("F#5",1,2,2)],label:"F and F sharp"})); await a.sleep(5500); await a.playScore([N("F5",1,1,1),N("F#5",1,2,2)],56); } },
    { say:"C on the second string is fret one, so C sharp is fret two. The sharp sign sits just before the note on the staff, on the same line or space.", do:async a=>{ a.score(score({notes:[N("C5",2,1,1),N("C#5",2,2,2)],label:"C and C sharp"})); await a.sleep(5000); await a.playScore([N("C5",2,1,1),N("C#5",2,2,2)],56); } } ]},
  { label:"Flats", shot:"fret", chord:null, steps:[
    { say:"A flat sign lowers a note by one half step: one fret lower. B on the third string is fret four, so B flat is fret three.", do:async a=>{ a.score(score({notes:[N("B4",3,4,4),N("Bb4",3,3,3)],label:"B and B flat"})); await a.sleep(5500); await a.playScore([N("B4",3,4,4),N("Bb4",3,3,3)],56); } },
    { say:"If a note is open, its flat lives on the string below. E flat is not on the open first string. Instead, play it on the second string, fourth fret.", do:async a=>{ a.score(score({notes:[N("E5",1,0),N("Eb5",2,4,4)],label:"E and E flat"})); await a.sleep(6000); await a.playScore([N("E5",1,0),N("Eb5",2,4,4)],56); } } ]},
  { label:"Same note, two names", shot:"fret", chord:null, steps:[
    { say:"F sharp and G flat are the same fret, the same sound. Notes like this are called enharmonic. Which name you see depends on the key of the music, which we'll learn about later.", do:async a=>{ a.score(score({notes:[N("F#5",1,2,2),N("Gb5",1,2,2)],label:"F sharp = G flat"})); await a.sleep(6500); await a.playScore([N("F#5",1,2,2),N("Gb5",1,2,2)],56); } } ]},
  { label:"Naturals and the bar", shot:"face", chord:null, steps:[
    { say:"An accidental lasts until the end of the bar. If a sharp appears on F, every F after it in that bar is also sharp. The next bar goes back to normal.", do:async a=>{ a.score(score({notes:[N("F#5",1,2,2),N("G5",1,3,3),N("F5",1,2,2,"h"),N("F5",1,1,1),N("E5",1,0),N("E5",1,0,null,"h")].map((n,i)=>i===2?Object.assign(n,{acc:false,p:"F5"}):n),label:"The sharp lasts the bar"})); await a.sleep(7000); await a.playScore([N("F#5",1,2,2),N("G5",1,3,3),N("F#5",1,2,2,"h"),N("F5",1,1,1),N("E5",1,0),N("E5",1,0,null,"h")],70); } },
    { say:"To cancel a sharp or flat inside the bar, you'll see a natural sign. It means: play the plain note again.", do:async a=>{ a.score(score({notes:[N("F#5",1,2,2),N("Fn5",1,1,1),N("E5",1,0,null,"h")],label:"A natural cancels it"})); await a.sleep(4500); await a.playScore([N("F#5",1,2,2),N("F5",1,1,1),N("E5",1,0,null,"h")],62); } } ]},
  { label:"In a melody", shot:"fret", chord:null, steps:[
    { say:"Here's a short melody with sharps and a flat. Let's read it note by note, then play it slowly and at tempo. Remember: each accidental lasts to the end of its bar.", do:async a=>{ const m=[N("E5",1,0),N("F#5",1,2,2),N("G5",1,3,3),N("F#5",1,2,2),N("E5",1,0),N("D5",2,3,3),N("C#5",2,2,2),N("D5",2,3,3),N("Bb4",3,3,3,"h"),N("A4",3,2,2,"h")]; await walk(a,{notes:m,label:"Sharps and a flat"},66,{tempo:100}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find the sharps", text:"On the first string, play E, F, F sharp and G, saying each name. Then on string 2: B, C, C sharp and D. Continue when you're ready." } },
    { say:"Now every note on the staff, with or without a sharp or flat, has a home on your guitar. Well done.", do:async a=>{ await a.sleep(3000); await a.strum(6,1); } } ]}
 ]};
