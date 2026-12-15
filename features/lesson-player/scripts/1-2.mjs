/* Lesson 1-2: note values and counting. */
import { tips, score } from "../lib.mjs";
const G=(d,extra={})=>Object.assign({p:"G4", d, s:3, f:0}, extra);
export default { title:"Note values and counting", minutes:8,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Where a note sits on the staff tells you which note to play. Its shape tells you how long to hold it. In this lesson you'll learn the four basic note values, the rests, and how to count them out loud." } ]},
  { label:"The beat", shot:"both", chord:null, steps:[
    { say:"Everything starts with the beat: the steady pulse you tap your foot to. Listen to the click, and count with me: one, two, three, four.", do:async a=>{ await a.sleep(5200); for(let k=0;k<8;k++){ a.click(0,k%4===0); await a.sleep(a.beat(80)); } } },
    { say:"Most music groups beats in fours. Each group of four is a bar, also called a measure. The time signature at the start, four over four, tells you: four beats in each bar, and each beat is a quarter note.", do:async a=>{ a.score(score({notes:[G("q"),G("q"),G("q"),G("q"),G("q"),G("q"),G("q"),G("q")],label:"Two bars of quarter notes"})); await a.sleep(9000); } } ]},
  { label:"Quarter notes", shot:"face", chord:null, steps:[
    { say:"The quarter note is a filled-in note head with a stem. It lasts one beat. Here's the open G string, four quarter notes per bar.", do:async a=>{ await a.sleep(5500); await a.playScore([G("q"),G("q"),G("q"),G("q"),G("q"),G("q"),G("q"),G("q")],80,{click:true}); } } ]},
  { label:"Half and whole", shot:"face", chord:null, steps:[
    { say:"A half note is an open note head with a stem. It lasts two beats. Count: one, two, three, four.", do:async a=>{ a.score(score({notes:[G("h"),G("h"),G("h"),G("h")],label:"Half notes"})); await a.sleep(5500); await a.playScore([G("h"),G("h"),G("h"),G("h")],80); } },
    { say:"A whole note is an open note head with no stem. It lasts the whole bar: four beats.", do:async a=>{ a.score(score({notes:[G("w"),G("w")],label:"Whole notes"})); await a.sleep(4500); await a.playScore([G("w"),G("w")],80); } } ]},
  { label:"Eighth notes", shot:"face", chord:null, steps:[
    { say:"An eighth note has a flag on its stem, and lasts half a beat. Two eighth notes fit in one beat. We count them by adding and: one and, two and, three and, four and.", do:async a=>{ const n=[...Array(8)].map(()=>G("e")); a.score(score({notes:n,label:"Eighth notes"})); await a.sleep(8500); await a.playScore(n,70); } },
    { say:"Say it out loud while you play: one and two and three and four and. The numbers fall on the beat, and the ands fall exactly halfway between." } ]},
  { label:"Rests", shot:"face", chord:null, steps:[
    { say:"Silence is part of music too. A rest tells you to be quiet for a certain length. There's a rest for each note value: a whole rest hangs below a line, a half rest sits on top of a line, and a quarter rest looks like a little squiggle.", do:async a=>{ a.score(score({notes:[G("q"),{p:"r",d:"q"},G("q"),{p:"r",d:"q"},G("h"),{p:"r",d:"h"}],label:"Notes and rests"})); await a.sleep(10000); } },
    { say:"Rests still get counted. Here: play, rest, play, rest, then a half note, then a half rest. Keep counting through the silences.", do:async a=>{ await a.sleep(3500); await a.playScore([G("q"),{p:"r",d:"q"},G("q"),{p:"r",d:"q"},G("h"),{p:"r",d:"h"}],80,{click:true}); } } ]},
  { label:"Put it together", shot:"both", chord:null, steps:[
    { say:"Now a mix. Read the rhythm, count out loud, and listen.", do:async a=>{ const n=[G("q"),G("q"),G("h"),G("e"),G("e"),G("e"),G("e"),G("h"),G("q"),{p:"r",d:"q"},G("h"),G("w")]; a.score(score({notes:n,label:"A rhythm to read"})); await a.sleep(3500); await a.playScore(n,76,{click:true}); } },
    { say:"Clapping rhythms is a brilliant way to practise without the guitar. Clap the notes, and say the beats." },
    { say:"", do:async a=>{ a.board(tips("Note values in 4/4",["Whole note: 4 beats","Half note: 2 beats","Quarter note: 1 beat","Eighth note: ½ beat (count 1 &)","Each note has a matching rest"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Clap and count", text:"Open the metronome at 70, clap quarter notes for one bar, then eighth notes for one bar, counting out loud. Continue when you're ready." } },
    { say:"Steady counting is the secret skill behind every good musician. Next, we'll play our first notes on the top three strings.", do:async a=>{ await a.sleep(4000); await a.strum(6,1); } } ]}
 ]};
