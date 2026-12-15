/* Lesson 2-3: crossing strings. */
import { tips, tab } from "../lib.mjs";
export default { title:"Crossing strings", minutes:6,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Real melodies jump between strings. In this lesson you'll keep alternate picking going while you move across strings, smoothly and without missing a beat.", do:async a=>{ await a.sleep(5000); await a.seq([[3,0],[2,0],[3,2],[2,1],[3,0],[2,0],[1,0],[2,0]],180); } } ]},
  { label:"Two strings", shot:"pick", chord:null, steps:[
    { say:"Start with two open strings, G and B. Play down on the G, up on the B, and repeat. Your hand moves a tiny bit toward the floor as it crosses.", do:async a=>{ await a.sleep(5000); for(let k=0;k<16;k++){ if(k%2===0) a.click(0,k%8===0); a.pluck(k%2?2:3,0.5); await a.sleep(a.beat(150)); } } },
    { say:"Then reverse it: down on the B, up on the G. This is called outside and inside picking, and both need practice.", do:async a=>{ await a.sleep(4500); for(let k=0;k<16;k++){ if(k%2===0) a.click(0,k%8===0); a.pluck(k%2?3:2,0.5); await a.sleep(a.beat(150)); } } } ]},
  { label:"Across all six", shot:"pick", chord:null, steps:[
    { say:"Now walk across all six strings, two notes on each: down up on the low E, down up on A, and so on, up to the high E and back.", do:async a=>{ a.board(tab(["6:0","6:0","5:0","5:0","4:0","4:0","3:0","3:0","2:0","2:0","1:0","1:0"])); await a.sleep(6000); for(const s of [6,5,4,3,2,1,2,3,4,5,6]){ a.pluck(s,0.55); await a.sleep(a.beat(180)); a.pluck(s,0.42); await a.sleep(a.beat(180)); } a.board(""); } },
    { say:"Keep your eyes off the picking hand if you can. Let the anchor and your sense of touch find the strings." } ]},
  { label:"A melody", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a short melody that crosses between the second and first strings. Alternate picking all the way.", do:async a=>{ const n=[[2,1,1],[2,3,3],[1,0],[1,1,1],[1,0],[2,3,3],[2,1,1],[2,0]]; a.board(tab(n.map(x=>x[0]+":"+x[1]))); await a.sleep(4000); for(let r=0;r<2;r++) await a.seq(n,132); a.board(""); } } ]},
  { label:"Tips", shot:"pick", chord:null, steps:[
    { say:"If a string crossing trips you up, loop just those two notes, slowly, until it's smooth. Then put it back into the line.", do:async a=>{ a.board(tips("Crossing strings",["Keep the down-up pattern unbroken","Small moves toward the next string","Loop the tricky crossing on its own","Eyes on the music, not the hand"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Cross the strings", text:"Play two notes on each open string from 6 to 1 and back with alternate picking, then the melody. Continue when you're ready." } },
    { say:"Next: strumming, with the pendulum motion that keeps your rhythm rock steady.", do:async a=>{ await a.sleep(2500); await a.strum(6,1); } } ]}
 ]};
