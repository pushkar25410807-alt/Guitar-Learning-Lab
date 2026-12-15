/* Lesson 7-3: drum and tabla notation. */
import { tips } from "../lib.mjs";
const kit=async(a,bpm=100,bars=2)=>{ const e=a.beat(bpm)/2; for(let b=0;b<bars;b++) for(let i=0;i<8;i++){ a.click(0,i===0||i===4); if(i===2||i===6) a.deadNote(5); await a.sleep(e); } };
export default { title:"Drum and tabla notation", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Rhythm sections have their own notation. Reading drum charts and understanding tabla bols helps you lock in with the rhythm, whether in a rock band or a film-music ensemble.", do:async a=>{ await a.sleep(5000); await kit(a); } } ]},
  { label:"Drum notation", shot:"face", chord:null, steps:[
    { say:"Drum music uses a five-line staff, but the lines mean drums, not pitches. The kick drum sits in the bottom space, the snare on the third space, and the hi-hat above the staff, written with x-shaped note heads.", do:async a=>{ a.board(tips("Drum staff",["Kick · bottom space","Snare · third space","Hi-hat · ✕ above the staff","Ride · ✕ on the top line","Toms · spaces between"])); await a.sleep(11000); } },
    { say:"The basic rock beat: hi-hat eighth notes, kick on one and three, snare on two and four. Listen for the backbeat.", do:async a=>{ a.board(""); await a.sleep(4000); await kit(a,100,2); } } ]},
  { label:"Tabla bols", shot:"face", chord:null, steps:[
    { say:"Tabla rhythm is spoken in syllables called bols. Keherwa, eight beats: dha ge na ti, na ka dhi na. Dadra, six beats: dha dhi na, dha ti na. The first beat, the sam, is the strongest, and the khali, the empty beat, sounds lighter.", do:async a=>{ a.board(tips("Taals",["Keherwa (8): dha ge na ti | na ka dhi na","Dadra (6): dha dhi na | dha ti na","Teentaal (16): 4 × 4","Sam = beat 1 · Khali = the empty part"])); await a.sleep(16000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read rhythm", text:"Open the band score and look at the drum and tabla lines. Tap the kick and snare, then speak keherwa bols while strumming. Continue when you're ready." } },
    { say:"When you read the drummer's part, you'll groove with the band, not just beside it.", do:async a=>{ await kit(a,110,2); } } ]}
 ]};
