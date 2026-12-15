/* Bass b3-2: eighths, dots and ties. */
import { tips, bscore, NB } from "../lib.mjs";
const E=[NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("A2","e"),NB("C3","e"),NB("C3","e"),NB("D3","e"),NB("D3","e")];
const D=[NB("A2","q."),NB("A2","e"),NB("A2","q."),NB("A2","e"),NB("D3","h."),NB("E3")];
export default { title:"Eighths, dots and ties", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Eighth notes, dotted notes and ties are everywhere in bass lines. They create the long-short patterns that make grooves bounce.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:D,label:"Dotted rhythms"})); await a.sleep(6500); await a.playScore(D,90); a.rig(null); } } ]},
  { label:"Eighths", shot:"face", chord:null, steps:[
    { say:"Two eighth notes fill one beat. Count one and, two and. They're often beamed together.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:E,label:"Eighths"})); await a.sleep(6000); await a.playScore(E,80,{click:true}); a.rig(null); } } ]},
  { label:"Dots", shot:"face", chord:null, steps:[
    { say:"A dot adds half the note's value. A dotted quarter is one and a half beats, usually followed by an eighth. Count: one, two-and. Hold through the two.", do:async a=>{ a.rig("bassdi"); a.score(bscore({notes:D,label:"Dotted quarter + eighth"})); await a.sleep(8000); await a.playScore(D,80,{click:true}); a.rig(null); } } ]},
  { label:"Ties", shot:"face", chord:null, steps:[
    { say:"A tie is a curved line joining two notes of the same pitch. Play the first, and hold it through the second without plucking again. Ties often cross bar lines, carrying a note over.", do:async a=>{ a.board(tips("Rhythm tools",["Eighth · ½ beat (1 &)","Dotted quarter · 1½ beats","Dotted half · 3 beats","Tie · add the values, pluck once","Count out loud"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count and play", text:"Clap, then play, the dotted rhythm on the open A string with the click at 70. Count out loud. Continue when you're ready." } },
    { say:"Long, short, long, short. Now that's a bounce.", do:async a=>{ a.rig("bassdi"); await a.playScore(D,96); a.rig(null); } } ]}
 ]};
