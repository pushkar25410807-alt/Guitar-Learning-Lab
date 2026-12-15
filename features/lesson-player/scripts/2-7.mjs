/* Lesson 2-7: fingerstyle p-i-m-a. */
import { tips } from "../lib.mjs";
const C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], Am=[[-1,0,2,2,1,0],[0,0,2,3,1,0]], G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]];
const arp=async(a,bass,bpm=96,times=1)=>{ for(let r=0;r<times;r++) for(const s of [bass,3,2,1,2,3]){ a.pluck(s,s===bass?0.62:0.45); await a.sleep(a.beat(bpm*2)); } };
export default { title:"Fingerstyle: p-i-m-a", minutes:8,
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"Fingerstyle means plucking with your fingers instead of a pick. It lets you play a bass note and a melody at the same time, and gives a soft, intimate sound. Listen.", do:async a=>{ await a.shape(...C,10); await a.sleep(6000); await arp(a,5,100,2); } } ]},
  { label:"The fingers", shot:"pick", chord:null, steps:[
    { say:"The picking fingers have letters from Spanish. P, pulgar, is the thumb. I, indice, is the index. M, medio, is the middle. A, anular, is the ring finger. The little finger usually rests.", do:async a=>{ a.board(tips("p i m a",["p · thumb → strings 6, 5, 4","i · index → string 3","m · middle → string 2","a · ring → string 1"])); await a.sleep(10000); } },
    { say:"A simple rule to start with: the thumb plays the three bass strings, and i, m and a each own one of the top three strings. Your hand stays still, and each finger has its home.", do:async a=>{ await a.sleep(6000); a.board(""); for(const s of [6,5,4]){ a.pluck(s,0.6); await a.sleep(500); } for(const s of [3,2,1]){ a.pluck(s,0.45); await a.sleep(500); } } } ]},
  { label:"Hand position", shot:"pick", chord:null, steps:[
    { say:"Rest your forearm on the guitar and let the hand hang over the sound hole, with the wrist slightly arched. The thumb sits a little ahead of the fingers, toward the neck, so they don't collide." },
    { say:"Pluck by moving each finger from the big knuckle, toward your palm. The thumb moves forward and down, separately from the fingers." } ]},
  { label:"A first pattern", shot:"both", chord:"C", steps:[
    { say:"Here's the classic pattern: p, i, m, a, m, i. Thumb on the bass note of the chord, then up the top strings and back down. On C, the thumb plays the fifth string.", do:async a=>{ await a.shape(...C,10); await a.sleep(7000); await arp(a,5,80,2); } },
    { say:"Make the bass note a little stronger, and let all the notes ring together, like a harp." } ]},
  { label:"Changing chords", shot:"both", chord:null, steps:[
    { say:"Now through C, A minor, G and E minor. The thumb moves to each chord's root: fifth string for C and A minor, sixth string for G and E minor.", do:async a=>{ await a.sleep(6500); for(const [sh,b] of [[C,5],[Am,5],[G,6],[Em,6]]){ await a.shape(...sh,360); await arp(a,b,90,2); } } },
    { say:"", do:async a=>{ a.board(tips("Fingerstyle tips",["Thumb on the chord's root","i m a on strings 3 2 1","Let notes ring; don't stop the strings","Bass a little louder than the treble"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"p-i-m-a", text:"Hold C and play p-i-m-a-m-i slowly, twice. Then change to A minor, G and E minor, moving the thumb to each root. Continue when you're ready." } },
    { say:"Next: Travis picking, where the thumb keeps a steady alternating bass. It's one of the most beautiful sounds on the guitar.", do:async a=>{ await a.shape(...C,400); await arp(a,5,110,1); } } ]}
 ]};
