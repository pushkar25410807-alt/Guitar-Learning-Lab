/* Lesson 3-1: key signatures. */
import { tips, score } from "../lib.mjs";
const G=(p,s,f,fi,d="q")=>({p,s,f,fi,d});
export default { title:"Key signatures", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Imagine a song where every F is sharp. Writing a sharp sign in front of every single F would be messy. So instead, musicians put the sharp once, at the start of every line. That's a key signature." } ]},
  { label:"One sharp", shot:"face", chord:null, steps:[
    { say:"Here's a key signature with one sharp, on the top line, F. It means: every F, in every octave, is F sharp, unless a natural sign says otherwise. This is the key of G major.", do:async a=>{ a.score(score({key:1, notes:[G("G4",3,0),G("A4",3,2,2),G("B4",2,0),G("C5",2,1,1),G("D5",2,3,3),G("E5",1,0),G("F#5",1,2,2),G("G5",1,3,3)].map(n=>Object.assign(n,{acc:false})),label:"G major, one sharp"})); await a.sleep(9000); await a.playScore([G("G4",3,0),G("A4",3,2,2),G("B4",2,0),G("C5",2,1,1),G("D5",2,3,3),G("E5",1,0),G("F#5",1,2,2),G("G5",1,3,3)],96); } },
    { say:"Listen: the F sharp near the top makes the scale sound complete, leading up to G. Without it, it would sound wrong." } ]},
  { label:"Sharps and flats", shot:"face", chord:null, steps:[
    { say:"Two sharps, F and C, is D major. Three sharps is A major. The sharps always appear in the same order: F, C, G, D, A, E, B. Some people remember: Father Charles Goes Down And Ends Battle.", do:async a=>{ a.score(score({key:3, notes:[{p:"r",d:"w"}],label:"Three sharps: A major"})); await a.sleep(10000); } },
    { say:"Flat keys work the same way. One flat, B flat, is F major. The flats come in the reverse order: B, E, A, D, G, C, F. Battle Ends And Down Goes Charles' Father.", do:async a=>{ a.score(score({key:-1, notes:[{p:"F4"},{p:"G4"},{p:"A4"},{p:"Bb4",acc:false},{p:"C5"},{p:"D5"},{p:"E5"},{p:"F5"}],label:"F major, one flat"})); await a.sleep(8000); await a.playScore([{p:"F4"},{p:"G4"},{p:"A4"},{p:"Bb4"},{p:"C5"},{p:"D5"},{p:"E5"},{p:"F5"}],96); } } ]},
  { label:"Naming the key", shot:"face", chord:null, steps:[
    { say:"Two quick tricks to name a key from its signature. For sharps: the last sharp is the seventh note of the scale, so go up one half step. Last sharp F sharp, the key is G. Last sharp C sharp, the key is D." },
    { say:"For flats: the second-to-last flat is the key's name. B flat, E flat: the key is B flat. Just one flat? That's F major, which you simply remember.", do:async a=>{ a.board(tips("Name the key",["Sharps: last sharp + a half step (F♯ → G)","Flats: the second-last flat (B♭ E♭ → B♭)","One flat = F major · none = C major","Every key signature also fits a minor key"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Reading with it", shot:"fret", pip:true, chord:null, steps:[
    { say:"When you read in G major, glance at the signature, and remind yourself: every F is sharp. Here's a melody. Notice the F sharp on the first string, second fret.", do:async a=>{ const t=[G("G5",1,3,3),G("F#5",1,2,2),G("E5",1,0),G("D5",2,3,3),G("E5",1,0),G("F#5",1,2,2),G("G5",1,3,3,"h")]; a.score(score({key:1,notes:t.map(n=>Object.assign({},n,{acc:false})),label:"A melody in G"})); await a.sleep(5000); await a.playScore(t,80,{click:true}); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read key signatures", text:"Open the circle of fifths and look at the keys with 1, 2 and 3 sharps and 1 and 2 flats. Name each one with the tricks. Continue when you're ready." } },
    { say:"Key signatures are a small thing that saves a lot of ink, and once you know them, a lot of thinking too. See you next time.", do:async a=>{ await a.sleep(3000); await a.strum(6,1); } } ]}
 ]};
