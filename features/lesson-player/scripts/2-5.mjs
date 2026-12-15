/* Lesson 2-5: accents, palm muting and the chuck. */
import { tips } from "../lib.mjs";
const Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]], A=[[-1,0,2,2,2,0],[0,0,1,2,3,0]], D=[[-1,-1,0,2,3,2],[0,0,0,1,3,2]];
export default { title:"Accents, palm muting and the chuck", minutes:7,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Three techniques turn plain strumming into a groove: accents, palm muting and the chuck. Listen to the same chords, first plain, then with all three.", do:async a=>{ await a.shape(...Em,10); await a.sleep(6500); await a.pattern("DUDUDUDU",88,1); await a.sleep(400); await a.pattern("DUxUDUxU",88,2); } } ]},
  { label:"Accents", shot:"pick", chord:"Em", steps:[
    { say:"An accent is a stroke played a little louder than the others. Accenting beats two and four, the backbeat, makes strumming feel like it's moving forward.", do:async a=>{ await a.shape(...Em,10); await a.sleep(6000); for(let b=0;b<2;b++) for(let k=0;k<8;k++){ if(k%2===0) a.click(0,k===0); if(k===2||k===6){ await a.chordStrum(true); await a.chordStrum(true); } else await a.chordStrum(k%2===0); await a.sleep(a.beat(176)-160); } } },
    { say:"Keep the other strokes light. The contrast is what makes the accent stand out." } ]},
  { label:"Palm muting", shot:"pick", chord:"A", steps:[
    { say:"Palm muting: rest the edge of your picking hand very lightly on the strings, right where they meet the bridge. The notes become short and thumpy. Listen.", do:async a=>{ await a.shape(...A,10); await a.sleep(6000); for(let k=0;k<8;k++){ a.palmNote(5); a.palmNote(4); await a.sleep(a.beat(180)); } } },
    { say:"Too far from the bridge and the notes disappear; too close and they ring normally. Find the sweet spot. Palm-muted eighth notes on the low strings are the heartbeat of rock and pop rhythm.", do:async a=>{ await a.sleep(7000); for(let k=0;k<8;k++){ a.palmNote(5); await a.sleep(a.beat(180)); } await a.chordStrum(); } } ]},
  { label:"The chuck", shot:"pick", chord:"D", steps:[
    { say:"The chuck is a percussive click, like a snare drum. As you strum down, let the palm of your hand land on the strings to stop them instantly. You hear a crisp chk.", do:async a=>{ await a.shape(...D,10); await a.sleep(6500); for(let k=0;k<4;k++){ a.chuck(); await a.sleep(500); } } },
    { say:"Put the chuck on beats two and four, and it sounds like a drummer is playing with you: down, up, chuck, up, down, up, chuck, up.", do:async a=>{ await a.sleep(4500); await a.pattern("DUxUDUxU",84,4); } } ]},
  { label:"Put it together", shot:"both", chord:null, steps:[
    { say:"Here are E minor, A and D with the chuck on two and four. Keep the pendulum going, and let the chuck land in time.", do:async a=>{ await a.sleep(5500); for(const sh of [Em,A,D,Em]){ await a.shape(...sh,360); await a.pattern("DUxUDUxU",84,1); } } },
    { say:"", do:async a=>{ a.board(tips("Groove tools",["Accent: louder on 2 and 4","Palm mute: edge of the hand at the bridge","Chuck: palm lands as you strum, a snare sound","Keep the pendulum moving through all of them"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Add the groove", text:"Play E minor with down, up, chuck, up for four bars at 70. Then try palm-muted eighths on the low strings. Continue when you're ready." } },
    { say:"Brilliant. Next, the two great rhythms of Indian popular music: Keherwa and Dadra.", do:async a=>{ await a.sleep(3000); await a.pattern("DUxUDUxU",90,1); } } ]}
 ]};
