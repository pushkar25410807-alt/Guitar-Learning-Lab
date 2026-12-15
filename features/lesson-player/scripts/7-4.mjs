/* Lesson 7-4: how a band stays together. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat,bpm=100)=>{ const c=CHD[n]; await a.shape(c[0],c[1],200); await a.pattern(pat,bpm,1,8); };
export default { title:"How a band stays together", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"A band is a team. Everyone listens, everyone keeps time, and everyone knows where they are in the song. Here's how musicians stay together, even when things go wrong." } ]},
  { label:"Count-ins and cues", shot:"face", chord:null, steps:[
    { say:"Songs start with a count-in: one, two, three, four. Whoever counts sets the tempo, so count clearly and at the right speed. During the song, musicians use cues: a nod for the next section, a raised hand to stop, a look to the drummer for the ending.", do:async a=>{ await a.sleep(5000); for(let i=0;i<4;i++){ a.click(0,i===0); await a.sleep(a.beat(100)); } await bar(a,"G","D-DU-UDU"); await bar(a,"C","D-DU-UDU"); await a.clear(); } } ]},
  { label:"Listening", shot:"face", chord:null, steps:[
    { say:"Lock in with the drummer's kick and snare, and the bass. Don't follow the singer's rhythm too closely; they float, and the rhythm section stays steady. If you get lost, listen for the next chorus or the drum fill that marks a new section, and jump back in on beat one.", do:async a=>{ a.board(tips("Staying together",["Clear count-in","Watch for nods and cues","Lock with kick, snare and bass","Lost? Jump back in on a new section","Never stop the song"])); await a.sleep(15000); a.board(""); } } ]},
  { label:"Leaving space", shot:"wide", chord:null, steps:[
    { say:"In a band, less is more. If the keyboard is playing full chords, play a smaller part: a triad on the top strings, or a rhythmic chop. Each instrument should have its own space in the sound.", do:async a=>{ await a.sleep(8000); await a.shape([-1,-1,-1,7,8,7],[0,0,0,1,2,1],200); await a.pattern("--x---x-",100,2,8); await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play with the band", text:"Open the progression builder. Count it in yourself, play along, and deliberately stop and rejoin at the next section. Continue when you're ready." } },
    { say:"The best band musicians are great listeners first." } ]}
 ]};
