/* Lesson 4-2: intervals. */
import { tips } from "../lib.mjs";
const I=[[2,"minor second","Jaws"],[3,"major second","Happy Birthday"],[4,"minor third","Greensleeves"],[5,"major third","Kumbaya"],[6,"perfect fourth","Here comes the bride"],[7,"tritone","The Simpsons"],[8,"perfect fifth","Twinkle Twinkle"],[13,"octave","Somewhere over the rainbow"]];
export default { title:"Intervals", minutes:8,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"An interval is the distance between two notes. Every melody and every chord is built from intervals, so learning to see them on the neck and hear them by ear is one of the most useful things you'll ever do.", do:async a=>{ await a.sleep(6500); await a.seq([[5,3],[5,7]],80,2); } } ]},
  { label:"Counting frets", shot:"fret", chord:null, steps:[
    { say:"On one string, intervals are just fret counts. One fret is a minor second. Two frets, a major second. Three frets, a minor third. Four frets, a major third. Listen to each from C.", do:async a=>{ await a.sleep(7000); for(const n of [1,2,3,4]){ await a.seq([[5,3,1],[5,3+n,1+Math.min(3,n)]],70,2); await a.sleep(400); } } },
    { say:"Five frets is a perfect fourth. Six is the tritone, the most unstable interval. Seven is a perfect fifth, and twelve is the octave.", do:async a=>{ await a.sleep(5500); for(const n of [5,6,7]){ await a.seq([[5,3,1],[5,3+n,4]],70,2); await a.sleep(400); } } } ]},
  { label:"Hearing them", shot:"face", chord:null, steps:[
    { say:"Each interval has its own character. A trick for recognising them is to link each one to the start of a famous tune.", do:async a=>{ a.board(tips("Interval songs",I.map(x=>`${x[1]} · ${x[2]}`))); await a.sleep(5000); } },
    { say:"A perfect fifth sounds open and strong, like the first two notes of Twinkle Twinkle. A major third sounds bright and happy. A minor third, a bit sad.", do:async a=>{ await a.sleep(3000); await a.seq([[5,3,1],[4,5,3]],60,2); await a.sleep(400); await a.seq([[5,3,1],[4,2,1]],60,1); await a.sleep(400); await a.seq([[5,3,1],[4,1,1]],60,0); a.board(""); } } ]},
  { label:"Shapes across strings", shot:"fret", chord:null, steps:[
    { say:"Across strings, intervals become shapes. A perfect fifth: from a note on the sixth or fifth string, one string up and two frets higher. That's the power-chord shape.", do:async a=>{ await a.sleep(6500); await a.seq([[6,3,1],[5,5,3]],60,2); } },
    { say:"A perfect fourth: the next string, same fret. A major third: the next string, one fret lower. Learn these shapes, and you can see intervals anywhere on the neck.", do:async a=>{ await a.sleep(4500); await a.seq([[6,3,1],[5,3,1]],60,2); await a.sleep(500); await a.seq([[5,3,2],[4,2,1]],60,1); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear the intervals", text:"Open Ear training, Intervals. Start with just the major third, perfect fifth and octave, then add more. Continue when you're ready." } },
    { say:"Intervals are the atoms of music. The better you know them, the easier everything else becomes.", do:async a=>{ await a.seq([[5,3,1],[4,5,3],[3,5,4]],100,2); } } ]}
 ]};
