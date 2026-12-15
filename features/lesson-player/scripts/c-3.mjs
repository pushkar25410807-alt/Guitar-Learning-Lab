/* Lesson c-3: arpeggio patterns with p-i-m-a (classical). */
import { tips } from "../lib.mjs";
const Am=[[-1,0,2,2,1,0],[0,0,2,3,1,0]], E=[[0,2,2,1,0,0],[0,2,3,1,0,0]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]];
const P={ "p-i-m-a":[0,3,2,1], "p-a-m-i":[0,1,2,3], "p-i-m-a-m-i":[0,3,2,1,2,3], "p-m-i-m":[0,2,3,2] };
const arp=async(a,bass,seq,bpm=96,times=1)=>{ for(let r=0;r<times;r++) for(const s of seq){ a.pluck(s||bass, s? 0.45 : 0.62); await a.sleep(a.beat(bpm*2)); } };
export default { title:"Arpeggio patterns with p-i-m-a", minutes:7, inst:"classical",
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Arpeggios are chords played one note at a time. On the classical guitar, a handful of right-hand patterns covers a huge amount of music, from studies to film songs.", do:async a=>{ await a.posture("classical",10); await a.shape(...Am,10); await a.sleep(6000); await arp(a,5,P["p-i-m-a-m-i"],100,2); } } ]},
  { label:"p-i-m-a", shot:"pick", chord:"Am", steps:[
    { say:"The first pattern goes up: thumb, index, middle, ring. On A minor, the thumb plays the fifth string.", do:async a=>{ await a.shape(...Am,10); await a.sleep(5000); await arp(a,5,P["p-i-m-a"],80,4); } } ]},
  { label:"p-a-m-i", shot:"pick", chord:"Am", steps:[
    { say:"The second pattern comes down: thumb, ring, middle, index.", do:async a=>{ await a.sleep(3500); await arp(a,5,P["p-a-m-i"],80,4); } } ]},
  { label:"Up and down", shot:"pick", chord:"Am", steps:[
    { say:"Combine them: p, i, m, a, m, i. Six notes that flow up and back, like a wave. This one fits beautifully in three-four and six-eight time.", do:async a=>{ await a.sleep(7000); await arp(a,5,P["p-i-m-a-m-i"],84,3); } },
    { say:"And p, m, i, m: a lovely rocking pattern on the inner strings.", do:async a=>{ await a.sleep(3000); await arp(a,5,P["p-m-i-m"],84,4); } } ]},
  { label:"With chords", shot:"both", chord:null, steps:[
    { say:"Now through A minor, E and C. The thumb follows each chord's root: fifth string for A minor and C, sixth string for E.", do:async a=>{ await a.sleep(6500); for(const [sh,b] of [[Am,5],[E,6],[Am,5],[C,5]]){ await a.shape(...sh,360); await arp(a,b,P["p-i-m-a-m-i"],90,2); } } },
    { say:"", do:async a=>{ a.board(tips("Arpeggio patterns",["p-i-m-a: up","p-a-m-i: down","p-i-m-a-m-i: up and back","p-m-i-m: rocking","Free strokes; let every note ring"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Four patterns", text:"Hold A minor and play each pattern four times, slowly and evenly. Then try p-i-m-a-m-i through Am, E, Am, C. Continue when you're ready." } },
    { say:"These four patterns will carry you through a great deal of the classical repertoire. Well done.", do:async a=>{ await a.shape(...Am,400); await arp(a,5,P["p-i-m-a-m-i"],110,1); await a.posture("normal",1200); } } ]}
 ]};
