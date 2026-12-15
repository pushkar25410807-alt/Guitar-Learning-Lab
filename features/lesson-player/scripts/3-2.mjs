/* Lesson 3-2: dots, ties and holds. */
import { tips, score } from "../lib.mjs";
const G=(d,extra={})=>Object.assign({p:"G4", d, s:3, f:0}, extra);
export default { title:"Dots, ties and holds", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Sometimes a note needs to last longer than a basic value allows: three beats, or one and a half. Three signs make that possible: the dot, the tie and the fermata." } ]},
  { label:"Dots", shot:"face", chord:null, steps:[
    { say:"A dot after a note adds half of its value. A half note is two beats, so a dotted half note is three beats: one, two, three.", do:async a=>{ const n=[G("h."),G("q"),G("h."),G("q")]; a.score(score({notes:n,label:"Dotted halves"})); await a.sleep(6500); await a.playScore(n,80,{click:true}); } },
    { say:"A dotted quarter is one and a half beats, usually followed by an eighth note to fill the beat. Count: one, and two, and. Long, short. You heard this in the Ode to Joy.", do:async a=>{ const n=[G("q."),G("e"),G("q."),G("e"),G("h"),G("h")]; a.score(score({notes:n,label:"Dotted quarter and eighth"})); await a.sleep(7000); await a.playScore(n,76,{click:true}); } } ]},
  { label:"Ties", shot:"face", chord:null, steps:[
    { say:"A tie is a curved line joining two notes of the same pitch. You play the first note, and hold it through the second, without playing it again. Ties are how notes are held across a bar line.", do:async a=>{ await a.sleep(1000); } },
    { say:"Here: a half note tied to a quarter note in the next bar. Play it once, and hold for three beats in total.", do:async a=>{ await a.sleep(5000); await a.playScore([G("q"),G("q"),G("h."),G("q")],80,{click:true}); } },
    { say:"Don't confuse a tie with a slur. A slur also curves, but joins different notes, and means play them smoothly." } ]},
  { label:"The fermata", shot:"face", chord:null, steps:[
    { say:"The fermata looks like an eye: a dot under an arch. It means hold this note longer than written, as long as feels right, often at the end of a piece. In a group, watch the leader to know when to stop.", do:async a=>{ await a.sleep(7000); a.pluck(3); await a.sleep(3000); } },
    { say:"", do:async a=>{ a.board(tips("Making notes longer",["Dot: + half the value (dotted half = 3 beats)","Dotted quarter + eighth: long-short","Tie: same pitch, play once, hold both","Fermata 𝄐: hold as long as feels right"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Count the long notes", text:"Clap and count a bar of dotted halves, then two bars of dotted quarter and eighth, with the metronome at 70. Continue when you're ready." } },
    { say:"Next, we'll split the beat even finer, and learn syncopation.", do:async a=>{ await a.sleep(2500); a.pluck(3); } } ]}
 ]};
