/* Lesson t-8: delay and reverb. */
import { tips, TONE } from "../lib.mjs";
const A=[["amp",{model:0,gain:2}],["cab",{model:1}]];
export default { title:"Delay and reverb", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Delay and reverb put your guitar in a space. Without them, a guitar can sound dry and close. With them, it can sound like a hall, a cave, or an endless ambient wash.", do:async a=>{ a.rig("ambient"); await a.sleep(7000); await TONE.lead(a); await a.sleep(1500); a.rig(null); } } ]},
  { label:"Delay", shot:"both", chord:null, steps:[
    { say:"Delay repeats what you play. A short single repeat, called slapback, sounds vintage. A longer delay, timed to the song, adds rhythmic echoes. More feedback means more repeats.", do:async a=>{ await a.sleep(7500); a.rig([...A,["delay",{time:110,fb:1,mix:4}]]); await TONE.note(a); a.rig([...A,["delay",{time:420,fb:5,mix:5}]]); await TONE.lead(a); await a.sleep(1800); a.rig(null); } } ]},
  { label:"Reverb", shot:"both", chord:null, steps:[
    { say:"Reverb is the sound of a room: thousands of tiny reflections blending together. Small rooms are subtle; halls and plates are big and lush; spring reverb is the drippy vintage sound.", do:async a=>{ await a.sleep(7500); a.rig([...A,["reverb",{size:1,mix:3}]]); await TONE.chord(a); a.rig([...A,["reverb",{size:5,mix:7}]]); await TONE.chord(a); await a.sleep(1500); a.rig(null); } } ]},
  { label:"Tips", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Space",["Slapback · one short repeat","Rhythmic delay · timed to the song","Reverb · room, hall, plate, spring","Less in a busy mix, more when sparse","Put them after drive"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear the space", text:"Open the ambient preset. Change delay time and feedback, then reverb size, while you play. Try the time-effects quiz. Continue when you're ready." } },
    { say:"Space is part of the music. Use it with care." } ]}
 ]};
