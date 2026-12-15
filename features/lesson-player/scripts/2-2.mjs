/* Lesson 2-2: alternate picking. */
import { tips, tab } from "../lib.mjs";
export default { title:"Alternate picking", minutes:7,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Alternate picking means strictly alternating down strokes and up strokes: down, up, down, up. It's how guitarists play fast, even lines with a steady rhythm. Listen.", do:async a=>{ await a.sleep(5500); await a.seq([[1,0],[1,1],[1,3],[1,1],[1,0],[2,3],[2,1],[2,0]].map(n=>[...n]),200,0); } } ]},
  { label:"Down and up", shot:"pick", chord:null, steps:[
    { say:"The down stroke moves toward the floor, and the up stroke comes back toward the ceiling. In notation, down is a square bracket shape, and up is a V.", do:async a=>{ await a.sleep(1000); } },
    { say:"Start on one open string, the G string. Four down strokes per beat would be too fast, so begin with eighth notes: down on the beat, up on the and.", do:async a=>{ await a.sleep(5000); for(let k=0;k<16;k++){ if(k%2===0) a.click(0,k%8===0); a.pluck(3,k%2?0.42:0.55); await a.sleep(a.beat(160)); } } },
    { say:"Make the up strokes just as loud and clear as the down strokes. Most beginners play the ups too quietly." } ]},
  { label:"With the metronome", shot:"pick", chord:null, steps:[
    { say:"Use the metronome. Start slow enough that every note is even, maybe sixty beats a minute, eighth notes. When it's perfectly steady, raise the tempo by four.", do:async a=>{ await a.sleep(6500); for(let k=0;k<16;k++){ if(k%2===0) a.click(0,k%8===0); a.pluck(2,k%2?0.42:0.55); await a.sleep(a.beat(120)); } } },
    { say:"The motion comes from the wrist, a little like turning a door handle back and forth. Keep it small." } ]},
  { label:"A first exercise", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a first exercise on the top string: open, first fret, third fret, first fret, with alternate picking. Down, up, down, up.", do:async a=>{ a.board(tab(["1:0","1:1","1:3","1:1","1:0","1:1","1:3","1:1"])); await a.sleep(5500); for(let r=0;r<2;r++) await a.seq([[1,0],[1,1,1],[1,3,3],[1,1,1]],120); a.board(""); } },
    { say:"Then the same on the second string: open, one, three, one. Keep the pick going down, up, without breaking the pattern.", do:async a=>{ await a.sleep(3500); for(let r=0;r<2;r++) await a.seq([[2,0],[2,1,1],[2,3,3],[2,1,1]],120); } } ]},
  { label:"Common problems", shot:"pick", chord:null, steps:[
    { say:"Three common problems. Uneven volume: practise accents on up strokes for a while. Tension: if your forearm tightens, slow down and shake it out. And speeding up too soon: speed comes from accuracy, not effort.", do:async a=>{ a.board(tips("Alternate picking",["Strict down-up, even when crossing strings","Ups as clear as downs","Small wrist motion","Slow and even first; +4 bpm when clean"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Alternate picking", text:"Set the metronome to 60, play eighth notes on one string down-up for a minute, then the 0-1-3-1 exercise on strings 1 and 2. Continue when you're ready." } },
    { say:"Excellent. Next we'll cross from string to string while keeping the down up pattern going.", do:async a=>{ await a.sleep(2500); await a.seq([[1,0],[1,1,1],[1,3,3],[1,1,1],[1,0]],140); } } ]}
 ]};
