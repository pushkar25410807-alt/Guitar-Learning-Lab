/* Lesson 8-10: hearing chord progressions. */
import { tips, prog } from "../lib.mjs";
export default { title:"Hearing chord progressions", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Imagine hearing a song and knowing its chords straight away. That's possible, because most songs use the same few chord functions. Training your ear to recognise them is a huge step.", do:async a=>{ await a.sleep(7000); await prog(a,["C","F","G","C"],{strums:1,gap:300}); } } ]},
  { label:"Follow the bass", shot:"fret", chord:null, steps:[
    { say:"The secret is to listen to the bass, the lowest note. Sing it. Does it go up four steps from home? That's the four chord. Up five? That's five. Down to the sixth note, a minor sound? That's six minor.", do:async a=>{ await a.sleep(9000); for(const [s,f] of [[5,3],[4,3],[6,3],[5,0]]){ await a.seq([[s,f,3]],60,f-2>0?f-3:0); await a.sleep(200); } } } ]},
  { label:"The four functions", shot:"neck", chord:null, steps:[
    { say:"Home, one: stable and settled.", do:async a=>{ await prog(a,["C"],{strums:2}); } },
    { say:"Four: a step away, warm and open.", do:async a=>{ await prog(a,["C","F"],{strums:2}); } },
    { say:"Five: tension, leaning back home.", do:async a=>{ await prog(a,["C","G"],{strums:2}); } },
    { say:"Six minor: the sad cousin of home.", do:async a=>{ await prog(a,["C","Am"],{strums:2}); await a.clear(); } } ]},
  { label:"Practise", shot:"wide", chord:null, steps:[
    { say:"Start with just one and five. When you can tell them apart every time, add four, then six minor. In real songs, listen for when the chord changes first, then work out which one it is.", do:async a=>{ a.board(tips("Hearing chords",["Sing the bass note","I · home","IV · warm, away","V · tension","vi · sad home","Add one at a time"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Progression ears", text:"Open Progression ear training. Start with I and V only, then add IV and vi. Try the quiz. Continue when you're ready." } },
    { say:"Soon you'll hear the chords in every song you love.", do:async a=>{ await prog(a,["C","Am","F","G"],{strums:1,gap:300}); await a.clear(); } } ]}
 ]};
