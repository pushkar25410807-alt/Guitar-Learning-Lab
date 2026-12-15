/* Lesson 6-2: song form and arrangement. */
import { tips, prog, CHD } from "../lib.mjs";
const bar=async(a,n,pat)=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); await a.pattern(pat,92,1,8,{click:false}); };
export default { title:"Song form and arrangement", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Songs are built from sections, like rooms in a house. Knowing the form helps you learn songs faster, remember them, and arrange them so they build and breathe." } ]},
  { label:"The sections", shot:"face", chord:null, steps:[
    { say:"An intro sets the mood. The verse tells the story. The chorus is the main hook that repeats. A bridge brings contrast near the end. And an outro closes. In film songs, the mukhda is the opening refrain, and the antara is the verse that climbs higher, with an instrumental interlude between them.", do:async a=>{ a.board(tips("Song sections",["Intro · sets the mood","Verse · tells the story","Chorus · the hook","Bridge · contrast","Mukhda · the opening refrain","Antara · the higher verse","Interlude · instrumental"])); await a.sleep(15000); a.board(""); } } ]},
  { label:"Arranging the guitar", shot:"neck", chord:null, steps:[
    { say:"A good arrangement changes the guitar part between sections. In the verse, play softly: maybe fingerpicking, or just one strum per bar.", do:async a=>{ await a.sleep(6000); for(const n of ["G","Em"]) await bar(a,n,"D-------"); } },
    { say:"In the chorus, open up with fuller strumming. The contrast lifts the song.", do:async a=>{ await a.sleep(3500); for(const n of ["C","D"]) await bar(a,n,"D-DU-UDU"); } },
    { say:"In the bridge, try something different: palm mutes, a different rhythm, or stopping on the first beat. Then return to the chorus with full energy.", do:async a=>{ await a.sleep(6500); for(const n of ["Am","C"]) await bar(a,n,"D-D-D-D-"); await a.clear(); } } ]},
  { label:"Map it", shot:"wide", chord:null, steps:[
    { say:"When you learn a song, write a map: Intro, Verse, Chorus, Verse, Chorus, Bridge, Chorus, Outro, with the chords of each. Often a song has only two or three different sections, so it's far less to learn than it seems." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Map a song", text:"Choose a song you like. Name its verse, chorus and bridge, or mukhda and antara, and plan a different guitar part for each. Continue when you're ready." } },
    { say:"An arrangement that builds and breathes keeps the listener with you to the end.", do:async a=>{ for(const n of ["G","D"]) await bar(a,n,"D-DU-UDU"); await a.clear(); } } ]}
 ]};
