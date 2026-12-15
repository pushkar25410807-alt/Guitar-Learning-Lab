/* Lesson 4-7: minor scales and the modes. */
import { tips, SC } from "../lib.mjs";
const ON5=(root,steps)=>{ const o=[[5,root,1]]; let f=root; for(const s of steps){ f+=s; o.push([5,f,1]); } return o; };
const MODES=[["Ionian (major)",[2,2,1,2,2,2,1]],["Dorian",[2,1,2,2,2,1,2]],["Phrygian",[1,2,2,2,1,2,2]],["Lydian",[2,2,2,1,2,2,1]],["Mixolydian",[2,2,1,2,2,1,2]],["Aeolian (natural minor)",[2,1,2,2,1,2,2]],["Locrian",[1,2,2,1,2,2,2]]];
export default { title:"Minor scales and the modes", minutes:8,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The minor scale gives music its sad, serious or mysterious colours. And the modes are the major scale started from different notes, each with its own mood. Let's hear them all.", do:async a=>{ await a.sleep(6500); await a.seq(SC.Amin5,170,4); } } ]},
  { label:"Natural minor", shot:"fret", chord:null, steps:[
    { say:"The natural minor scale follows: whole, half, whole, whole, half, whole, whole. Compared with major, the third, sixth and seventh notes are lowered. Here's A minor in fifth position.", do:async a=>{ await a.sleep(8500); await a.seq(SC.Amin5,110,4); } },
    { say:"A minor uses the same notes as C major, just starting from A. They're relatives: every major key has a relative minor, three frets lower." } ]},
  { label:"The seven modes", shot:"neck", chord:null, steps:[
    { say:"If you play the C major scale but start and end on a different note, the centre of gravity shifts, and the mood changes. Those are the modes. Listen to each one from the same root, A, so you can hear its colour.", do:async a=>{ await a.sleep(9000); } },
    { say:"Ionian is the major scale, bright and settled. Dorian is minor with a raised sixth, cool and soulful. Phrygian has a flat second, dark and Spanish.", do:async a=>{ for(const k of [0,1,2]){ await a.seq(ON5(0,MODES[k][1]).map(([s,f])=>[s,f]),200,0); await a.sleep(500); } } },
    { say:"Lydian has a raised fourth, dreamy and floating. Mixolydian is major with a flat seventh, bluesy and rocking. Aeolian is the natural minor. And Locrian, with its flat fifth, is unstable and rarely used.", do:async a=>{ for(const k of [3,4,5,6]){ await a.seq(ON5(0,MODES[k][1]).map(([s,f])=>[s,f]),200,0); await a.sleep(500); } } } ]},
  { label:"Indian parallels", shot:"face", chord:null, steps:[
    { say:"Many modes have Indian cousins among the thaats: Ionian is Bilawal, Dorian is Kafi, Phrygian is Bhairavi, Lydian is Kalyan, Mixolydian is Khamaj, and Aeolian is Asavari.", do:async a=>{ a.board(tips("Modes and thaats",["Ionian · Bilawal","Dorian · Kafi","Phrygian · Bhairavi","Lydian · Kalyan","Mixolydian · Khamaj","Aeolian · Asavari"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear the modes", text:"Play A natural minor in fifth position. Then play the modes quiz and see if you can name each one's character. Continue when you're ready." } },
    { say:"Next, we'll hear the modes over a drone, which is the best way to feel their moods.", do:async a=>{ await a.seq(ON5(0,MODES[1][1]).map(([s,f])=>[s,f]),220,0); } } ]}
 ]};
