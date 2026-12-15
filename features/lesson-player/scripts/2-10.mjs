/* Lesson 2-10: fretting hand independence, stretches and shifts. */
import { tips, tab } from "../lib.mjs";
export default { title:"Fretting hand: independence, stretches and shifts", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Your fretting fingers need to work independently, stretch comfortably and move around the neck smoothly. A few minutes a day of these exercises makes every chord and melody easier.", do:async a=>{ await a.sleep(6000); await a.seq([[6,5],[6,6],[6,7],[6,8],[5,5],[5,6],[5,7],[5,8]],150,4); } } ]},
  { label:"One finger per fret", shot:"fret", chord:null, steps:[
    { say:"Place your hand so each finger covers one fret: first finger on fret five, second on six, third on seven, little finger on eight. Play them in order on each string: one, two, three, four.", do:async a=>{ a.board(tab(["6:5","6:6","6:7","6:8","5:5","5:6","5:7","5:8"])); await a.sleep(6500); await a.seq([[6,5],[6,6],[6,7],[6,8],[5,5],[5,6],[5,7],[5,8],[4,5],[4,6],[4,7],[4,8]],110,4); a.board(""); } },
    { say:"Keep each finger down until it's needed again, and keep the others hovering close to the strings. Small movements are fast movements." } ]},
  { label:"The spider", shot:"fret", chord:null, steps:[
    { say:"The spider exercise mixes the order: one, three, two, four. It forces each finger to think for itself. Slowly, and listen for even notes.", do:async a=>{ await a.sleep(6500); for(const s of [6,5,4,3]) await a.seq([[s,5],[s,7],[s,6],[s,8]],100,4); } } ]},
  { label:"Stretches", shot:"fret", chord:null, steps:[
    { say:"For stretches, start high on the neck where the frets are close, and work down. Fingers one to four on frets seven to ten, then six to nine, then five to eight. Stop if anything hurts.", do:async a=>{ await a.sleep(7000); for(const p of [6,5,4]) await a.seq([[6,p+1],[6,p+2],[6,p+3],[6,p+4]],110,p); } } ]},
  { label:"Shifts", shot:"fret", chord:null, steps:[
    { say:"Shifting means moving the whole hand to a new position. Play frets one to four on the B string, then slide the whole hand up so the first finger lands on fret five, and play five to eight. The thumb travels with the hand.", do:async a=>{ await a.sleep(8000); await a.seq([[2,1,1],[2,2,2],[2,3,3],[2,4,4]],110,0); await a.seq([[2,5,1],[2,6,2],[2,7,3],[2,8,4]],110,4); await a.seq([[2,8,4],[2,7,3],[2,6,2],[2,5,1]],110,4); await a.seq([[2,4,4],[2,3,3],[2,2,2],[2,1,1]],110,0); } },
    { say:"", do:async a=>{ a.board(tips("Daily fretting-hand routine",["1-2-3-4 on every string, slowly","The spider: 1-3-2-4","Stretches from fret 7 down to fret 4","Shifts: the whole hand moves, thumb too","Stop at any pain"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Fretting-hand workout", text:"Play 1-2-3-4 and the spider across all strings at 60, then one shift up and down the B string. Continue when you're ready." } },
    { say:"Five minutes of this every day will transform your playing within weeks.", do:async a=>{ await a.seq([[1,5],[1,6],[1,7],[1,8]],140,4); } } ]}
 ]};
