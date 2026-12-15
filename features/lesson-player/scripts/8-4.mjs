/* Lesson 8-4: ear training and transcription. */
import { tips } from "../lib.mjs";
export default { title:"Ear training and transcription", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Being able to hear a tune and play it back is one of the most rewarding skills. It's how most film songs are learned by guitarists. It starts with call and response: hear it, sing it, play it." } ]},
  { label:"Call and response", shot:"fret", chord:null, steps:[
    { say:"Listen to this short phrase. Then sing it back. Then find it on the guitar.", do:async a=>{ await a.sleep(5000); await a.seq([[2,1,1],[2,3,3],[1,0]],100,0); await a.sleep(2500); await a.seq([[2,1,1],[2,3,3],[1,0]],100,0); } },
    { say:"Find the first note first, by sliding up a string until it matches. Then ask: does the next note go up or down? By a step, or a leap?", do:async a=>{ await a.sleep(9000); } } ]},
  { label:"Transcribing", shot:"face", chord:null, steps:[
    { say:"To transcribe a song, loop a short section, slow it down without changing the pitch, and find the notes one by one. Write them down as you go, in tab, sargam or notation. Start with the melody of the chorus.", do:async a=>{ a.board(tips("Transcribing",["Loop a short section","Slow it down","Sing first, then find it","Up or down? Step or leap?","Write it down straight away"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Call and response", text:"Open call and response in Ear training. Do five rounds: listen, sing, then play each phrase. Continue when you're ready." } },
    { say:"Every melody you work out by ear makes the next one easier.", do:async a=>{ await a.seq([[2,1,1],[2,3,3],[1,0],[1,1,1],[1,3,3]],120,0); } } ]}
 ]};
