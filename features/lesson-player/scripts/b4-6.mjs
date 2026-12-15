/* Bass b4-6: modes and ragas on bass. */
import { tips } from "../lib.mjs";
const play=async(a,ints,bpm=150)=>{ for(const i of ints){ const f=5+i; const s= f<=9? 4 : f<=14? 3 : 2; const ff= s===4? f : s===3? f-5 : f-10; a.pluckAt(s, (ff)*100, 0.55); await a.sleep(a.beat(bpm)); } };
const M={Ionian:[0,2,4,5,7,9,11,12],Dorian:[0,2,3,5,7,9,10,12],Mixolydian:[0,2,4,5,7,9,10,12],Aeolian:[0,2,3,5,7,8,10,12],Phrygian:[0,1,3,5,7,8,10,12],Yaman:[0,2,4,6,7,9,11,12],Bhupali:[0,2,4,7,9,12]};
export default { title:"Modes and ragas on bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Modes and ragas give each song its mood. As the bassist, choosing notes from the right mode or raga keeps your lines in the same world as the melody.", do:async a=>{ await a.sleep(6500); await play(a,M.Dorian); } } ]},
  { label:"Modes", shot:"both", chord:null, steps:[
    { say:"Ionian is the major scale. Dorian is minor with a raised sixth, for funk and soul. Mixolydian is major with a flat seventh, for rock and folk. Aeolian is the natural minor. Phrygian has a dark flat second.", do:async a=>{ for(const k of ["Ionian","Dorian","Mixolydian","Aeolian","Phrygian"]){ await play(a,M[k],220); await a.sleep(300); } } } ]},
  { label:"Ragas", shot:"both", chord:null, steps:[
    { say:"For film songs based on ragas, use the raga's notes in your line. Yaman has tivra Ma, the raised fourth. Bhupali has only five notes, Sa Re Ga Pa Dha. Avoiding the missing notes keeps the raga's flavour.", do:async a=>{ await a.sleep(9000); await play(a,M.Yaman,200); await a.sleep(300); await play(a,M.Bhupali,200); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Moods", text:"Play A Dorian and A Mixolydian from the 5th fret, then the notes of Bhupali. Hear how each changes the mood. Continue when you're ready." } },
    { say:"Match the mood, and your bass line becomes part of the story.", do:async a=>{ await play(a,M.Mixolydian,180); } } ]}
 ]};
