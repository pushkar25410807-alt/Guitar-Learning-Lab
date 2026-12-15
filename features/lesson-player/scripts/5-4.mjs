/* Lesson 5-4: open chords and one-minute changes. */
import { tips, prog, CHD } from "../lib.mjs";
export default { title:"Open chords and one-minute changes", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"With G, C, D, E minor and A minor, you can play thousands of songs. The secret to fluent changes is a simple game: one-minute changes.", do:async a=>{ await a.sleep(5500); await prog(a,["G","C","D","Em"],{strums:1,gap:300}); } } ]},
  { label:"The shapes", shot:"fret", chord:null, steps:[
    { say:"Here's G: second finger on the sixth string, third fret; first finger on the fifth string, second fret; third finger on the first string, third fret.", do:async a=>{ await prog(a,["G"],{strums:1,ms:900}); await a.sleep(1500); } },
    { say:"C: third finger on the fifth string, third fret; second finger on the fourth string, second fret; first finger on the second string, first fret. Don't strum the sixth string.", do:async a=>{ await prog(a,["C"],{strums:1,ms:900}); await a.sleep(1500); } },
    { say:"And D: first finger on the third string, second fret; third finger on the second string, third fret; second finger on the first string, second fret. Strum from the fourth string.", do:async a=>{ await prog(a,["D"],{strums:1,ms:900}); await a.sleep(1500); } } ]},
  { label:"One-minute changes", shot:"fret", pip:true, chord:null, steps:[
    { say:"Choose two chords, like G and C. Set a timer for one minute, and change back and forth as many times as you can, strumming once each time. Count the changes, and write the number down.", do:async a=>{ await a.sleep(4000); for(let i=0;i<4;i++){ await prog(a,[i%2?"C":"G"],{strums:1,gap:150,ms:420}); } } },
    { say:"Look for anchor fingers and shared shapes. From G to C, the fingers move in the same direction, like a block. From C to A minor, two fingers don't move at all.", do:async a=>{ await a.sleep(5000); await prog(a,["C","Am","C","Am"],{strums:1,gap:200,ms:400}); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"Do this every day with a different pair. In a week or two, your scores will double. When you reach thirty changes a minute, the pair is ready for songs.", do:async a=>{ await a.clear(); a.board(tips("One-minute changes",["Two chords, one minute, count them","Daily, with a new pair each day","Move fingers as one shape","Keep anchor fingers down","30 a minute = song-ready"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ chord:"G", title:"Play G", text:"Play the G chord. Tap the mic pill if you want me to check it, or continue." } },
    { say:"Now open one-minute changes in the app, and set your first score.", do:async a=>{ await prog(a,["G","C","D","G"],{strums:1,gap:250}); await a.clear(); } } ]}
 ]};
