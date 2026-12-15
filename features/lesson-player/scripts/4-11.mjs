/* Lesson 4-11: raga scales for film music. */
import { tips } from "../lib.mjs";
const R={ Yaman:[0,2,4,6,7,9,11,12], Bhupali:[0,2,4,7,9,12], Bhairavi:[0,1,3,5,7,8,10,12], Kafi:[0,2,3,5,7,9,10,12], Bhairav:[0,1,4,5,7,8,11,12] };
const play=async(a,ints,bpm=100)=>{ a.pluck(5,0.4); a.pluck(4,0.3); for(const i of ints){ a.pluckAt(3, i*100+200, 0.55); await a.sleep(a.beat(bpm)); } };
export default { title:"Raga scales for film music", minutes:8,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"So many beloved film songs are built on ragas. Knowing a few raga scales on the guitar helps you find melodies by ear, and improvise in the right mood. Listen to Yaman.", do:async a=>{ await a.sleep(7000); await play(a,R.Yaman); } } ]},
  { label:"Ragas and thaats", shot:"face", chord:null, steps:[
    { say:"A thaat is a parent scale of seven notes. A raga is much more: a set of notes, plus rules for how to move, which notes to stress, and its own mood and time of day. On the guitar, we start with the notes." } ]},
  { label:"Five ragas", shot:"both", chord:null, steps:[
    { say:"Yaman uses tivra Ma, a raised fourth. It's romantic and evening-like, and it's the Lydian mode.", do:async a=>{ await a.sleep(5500); await play(a,R.Yaman); } },
    { say:"Bhupali has only five notes: Sa Re Ga Pa Dha. It's the major pentatonic, peaceful and devotional.", do:async a=>{ await a.sleep(5500); await play(a,R.Bhupali); } },
    { say:"Bhairavi uses all four komal notes: Re, Ga, Dha and Ni flat. It's tender and full of longing.", do:async a=>{ await a.sleep(5500); await play(a,R.Bhairavi); } },
    { say:"Kafi, with komal Ga and Ni, has a folk and Holi feel. It's the Dorian mode.", do:async a=>{ await a.sleep(5000); await play(a,R.Kafi); } },
    { say:"And Bhairav, with komal Re and komal Dha, is a dawn raga, serious and majestic.", do:async a=>{ await a.sleep(5000); await play(a,R.Bhairav); } } ]},
  { label:"Using them", shot:"wide", chord:null, steps:[
    { say:"When you hear a song, find its Sa first, then try which raga scale fits. In the app's raga studio you can play each raga with the tanpura, with its typical phrases, its pakad.", do:async a=>{ a.board(tips("Five film ragas",["Yaman: tivra Ma · romantic, evening","Bhupali: S R G P D · peaceful","Bhairavi: all komal · longing","Kafi: komal Ga, Ni · folk, Holi","Bhairav: komal Re, Dha · dawn"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Explore ragas", text:"Open the raga studio, choose Yaman and play along with the tanpura. Then try Bhupali. Continue when you're ready." } },
    { say:"Ragas are a lifetime's journey. Even a little knowledge brings film songs to life on the guitar.", do:async a=>{ await play(a,R.Bhupali,140); } } ]}
 ]};
