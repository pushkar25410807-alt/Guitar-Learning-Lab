/* Lesson 4-6: sequences, alankars and paltas. */
import { tips, SC } from "../lib.mjs";
const G=SC.Gmaj2;
const seq3=arr=>{ const o=[]; for(let i=0;i+2<arr.length;i++) o.push(arr[i],arr[i+1],arr[i+2]); return o; };
const seq4=arr=>{ const o=[]; for(let i=0;i+3<arr.length;i++) o.push(arr[i],arr[i+1],arr[i+2],arr[i+3]); return o; };
export default { title:"Sequences, alankars and paltas", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Playing a scale straight up and down is just the start. Sequences, called alankars or paltas in Indian music, play the scale in patterns. They train your fingers, your ear and your memory all at once.", do:async a=>{ await a.sleep(7500); await a.seq(seq3(G.slice(0,8)),170,1); } } ]},
  { label:"Groups of three", shot:"fret", chord:null, steps:[
    { say:"The first pattern goes up in groups of three: one two three, two three four, three four five. In sargam: Sa Re Ga, Re Ga Ma, Ga Ma Pa.", do:async a=>{ await a.sleep(7500); await a.seq(seq3(G.slice(0,8)),120,1); } } ]},
  { label:"Groups of four", shot:"fret", chord:null, steps:[
    { say:"Then groups of four: Sa Re Ga Ma, Re Ga Ma Pa, Ga Ma Pa Dha. This one fits neatly into sixteenth notes.", do:async a=>{ await a.sleep(6500); await a.seq(seq4(G.slice(0,8)),130,1); } } ]},
  { label:"Thirds", shot:"fret", chord:null, steps:[
    { say:"Thirds skip a note: Sa Ga, Re Ma, Ga Pa, Ma Dha. It sounds instantly more musical, and you'll hear it in countless melodies.", do:async a=>{ await a.sleep(6000); const o=[]; for(let i=0;i+2<9;i++) o.push(G[i],G[i+2]); await a.seq(o,130,1); } } ]},
  { label:"How to practise", shot:"wide", chord:null, steps:[
    { say:"Play each pattern up the scale and back down. Sing it in sargam as you play, with the tanpura drone. Start slow, and raise the tempo only when it's even.", do:async a=>{ a.board(tips("Alankars",["Groups of 3: Sa Re Ga · Re Ga Ma …","Groups of 4: Sa Re Ga Ma · Re Ga Ma Pa …","Thirds: Sa Ga · Re Ma · Ga Pa …","Up and back down; sing along","Slow and even, then faster"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the alankars", text:"In scale practice, choose the alankar option and play groups of three in G major, singing along. Then try thirds. Continue when you're ready." } },
    { say:"A few minutes of alankars every day builds clean, confident fingers and a strong ear.", do:async a=>{ const o=[]; for(let i=0;i+2<9;i++) o.push(G[i],G[i+2]); await a.seq(o,160,1); } } ]}
 ]};
