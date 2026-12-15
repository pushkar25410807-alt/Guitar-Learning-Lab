/* Lesson 2-ac: acoustic strumming dynamics and the capo. */
import { tips } from "../lib.mjs";
const G=[[3,2,0,0,3,3],[2,1,0,0,3,4]], C9=[[-1,3,2,0,3,3],[0,2,1,0,3,4]], D2=[[-1,-1,0,2,3,3],[0,0,0,1,3,4]], E7=[[0,2,2,0,3,3],[0,1,2,0,3,4]];
export default { title:"Acoustic: strumming dynamics and the capo", minutes:7, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"On an acoustic guitar, you are the whole band. Two tools make your accompaniment sound professional: dynamics, so the song rises and falls, and the capo, so you can play in any key.", do:async a=>{ await a.shape(...G,10); await a.sleep(7000); await a.pattern("D-DU-UDU",88,1); } } ]},
  { label:"Verse and chorus", shot:"pick", chord:null, steps:[
    { say:"In a verse, play lightly: fewer strokes, maybe just down strokes on the beat, brushing the top strings. Listen.", do:async a=>{ await a.shape(...G,10); await a.sleep(5000); for(const sh of [G,C9]){ await a.shape(...sh,300); await a.pattern("D-D-D-D-",84,1); } } },
    { say:"In the chorus, open up: full strums, all six strings, with accents. The song suddenly sounds bigger.", do:async a=>{ await a.sleep(4500); for(const sh of [D2,E7]){ await a.shape(...sh,300); await a.pattern("D-DUxUDU",84,1); } } },
    { say:"A useful trick is to build: start a song softly and add a little more each time it comes round. The audience feels it, even if they don't know why." } ]},
  { label:"The capo", shot:"neck", chord:null, steps:[
    { say:"A capo clamps all six strings at one fret, like a new nut. Your familiar open chord shapes now sound higher. With a capo on the second fret, a G shape sounds as an A.", do:async a=>{ a.fretMark([2]); await a.sleep(8000); a.fretMark(null); } },
    { say:"When a singer says a song is too low, move the capo up. Too high? Move it down, or play different shapes. You'll learn to work out the exact fret in the transposing lesson." },
    { say:"Place the capo just behind the fret, straight across, and as lightly as possible. Then quickly retune, because a capo often pulls strings slightly sharp.", do:async a=>{ a.board(tips("Capo tips",["Just behind the fret, straight","Light pressure, no buzz","Retune after clamping","Shapes stay, the key moves"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Shape the song", text:"Play G, Cadd9, Dsus2 and Em7 softly as a verse, then strongly as a chorus. Then try it with a capo on fret 2. Continue when you're ready." } },
    { say:"Dynamics and the capo are the two things that make a simple acoustic part sound like a record. Enjoy them.", do:async a=>{ await a.shape(...G,400); await a.pattern("D-DUxUDU",92,1); } } ]}
 ]};
