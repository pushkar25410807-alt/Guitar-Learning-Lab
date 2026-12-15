/* Lesson c-5: two-octave scales with classical fingering. */
import { tips, SC, down } from "../lib.mjs";
export default { title:"Two-octave scales with classical fingering", minutes:6, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Classical guitarists practise scales with careful fingering in both hands: rest strokes alternating i and m, and a left hand that stays relaxed and economical. Two-octave scales are the daily bread.", do:async a=>{ await a.posture("classical",10); await a.sleep(7000); await a.seq(SC.Gmaj2,150,1); } } ]},
  { label:"Right hand", shot:"pick", chord:null, steps:[
    { say:"Use rest strokes, alternating index and middle. Never use the same finger twice in a row, even when crossing strings. Listen to the evenness.", do:async a=>{ await a.sleep(6500); await a.seq(SC.Gmaj2.slice(0,8),120,1); } },
    { say:"Also practise with m and a, and with i and a. Each pair has its own challenges." } ]},
  { label:"Left hand", shot:"fret", chord:null, steps:[
    { say:"In the left hand, keep fingers down when you can, and move only what you must. When shifting position, slide the guiding finger lightly along the string.", do:async a=>{ await a.sleep(7000); await a.seq(down(SC.Gmaj2),120,1); } } ]},
  { label:"Rhythms", shot:"wide", chord:null, steps:[
    { say:"Practise scales in different rhythms: quarter notes, eighths, triplets, and dotted rhythms, long short, long short. Each variation strengthens a different part of the technique.", do:async a=>{ a.board(tips("Daily scales",["Rest strokes, alternate i-m (and m-a, i-a)","Never repeat a finger","Fingers close; move only what's needed","Vary the rhythm: 8ths, triplets, dotted"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Two octaves", text:"Play G major two octaves with rest strokes, alternating i and m, at 60. Then try it with m and a. Continue when you're ready." } },
    { say:"Beautiful scales make beautiful music. Ten minutes a day is plenty.", do:async a=>{ await a.seq(SC.Gmaj2.slice(0,8),150,1); await a.posture("normal",1200); } } ]}
 ]};
