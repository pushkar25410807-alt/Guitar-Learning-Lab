/* Lesson 3-8: two voices on one staff. */
import { tips, score } from "../lib.mjs";
export default { title:"Two voices on one staff", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"In classical and fingerstyle music, the guitar often plays two parts at once: a melody on top and a bass line underneath. On the staff, they're written as two voices, one with stems up and one with stems down." } ]},
  { label:"Stems up and down", shot:"face", chord:null, steps:[
    { say:"The melody, the upper voice, has its stems pointing up, and is usually played by the fingers. The bass, the lower voice, has stems pointing down, and is played by the thumb.", do:async a=>{ a.score(score({notes:[{p:"E5"},{p:"D5"},{p:"C5",d:"h"}],label:"Upper voice"})); await a.sleep(9000); } },
    { say:"Each voice has its own rhythm. A bass note might last a whole bar while the melody moves above it. Read each voice on its own first, then together.", do:async a=>{ await a.sleep(4000); a.pluck(5); await a.sleep(200); await a.seq([[1,0],[2,3,3],[2,1,1]],80); } } ]},
  { label:"Playing both", shot:"both", chord:null, steps:[
    { say:"Here's a short example: a bass note on the open A string, held while the melody moves on the top strings. The thumb plays, then the fingers carry the tune.", do:async a=>{ await a.sleep(6000); for(const [b,m] of [[5,[[2,1,1],[2,3,3],[1,0]]],[6,[[1,3,3],[1,1,1],[1,0]]]]){ a.pluck(b,0.6); await a.seq(m,90); } } },
    { say:"Let the bass ring under the melody. Don't lift the thumb's note until the next bass note arrives.", do:async a=>{ a.board(tips("Two voices",["Stems up: melody, fingers","Stems down: bass, thumb","Each voice keeps its own rhythm","Let the bass ring under the tune"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read two voices", text:"Open the Minuet in G play-along and look at the two voices. Play just the bass first, then the melody, then both slowly. Continue when you're ready." } },
    { say:"Two voices at once is one of the most rewarding sounds a guitar can make. See you next time.", do:async a=>{ a.pluck(5); await a.seq([[2,1,1],[2,3,3],[1,0]],110); } } ]}
 ]};
