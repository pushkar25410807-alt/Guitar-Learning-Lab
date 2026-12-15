/* Lesson a-7: caring for an acoustic. */
import { tips } from "../lib.mjs";
export default { title:"Caring for an acoustic: humidity and setup", minutes:6, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"An acoustic guitar is made of thin wood that breathes with the air around it. A little care keeps it sounding great and playing easily for decades.", do:async a=>{ await a.sleep(5500); await a.strum(6,1); } } ]},
  { label:"Humidity", shot:"body", chord:null, steps:[
    { say:"Solid-wood guitars like the air at around forty-five to fifty-five percent humidity. A small hygrometer in the case tells you the number." },
    { say:"In a dry season, or a room with air conditioning or a heater, the wood shrinks. Use a case humidifier, a small pouch or sponge that releases moisture slowly." },
    { say:"In the monsoon, the wood swells. Keep the guitar in its case with a dehumidifier pack, and don't leave it on a stand in a damp room.", do:async a=>{ a.board(tips("Humidity",["Aim for 45–55 %","Dry air or AC: case humidifier","Monsoon: keep it cased, use a dehumidifier pack","Never near heaters, windows or in a hot car"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Warning signs", shot:"neck", chord:null, steps:[
    { say:"Too dry? Run your hand along the edge of the fretboard. If the fret ends feel sharp, the wood has shrunk. The strings may also sit lower and start to buzz." },
    { say:"Too humid? The top can rise behind the bridge, the strings get higher, and chords feel harder to press. The tone also turns dull.", do:async a=>{ await a.sleep(4500); a.buzz(6); } },
    { say:"Both are fixable if you catch them early, so check your guitar every few weeks." } ]},
  { label:"Setup and strings", shot:"head", chord:null, steps:[
    { say:"Once a year, take the guitar to a technician for a setup. They'll adjust the neck, the string height and the intonation, so it plays as easily as possible." },
    { say:"Change the strings every two to three months, one at a time, and wipe them after every session. Fresh strings make an acoustic sound bright and alive again.", do:async a=>{ await a.sleep(4500); await a.peg(1,1,1500); a.pluck(1); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check your acoustic", text:"Feel the fret ends, look at the bridge, and think about where the guitar lives. Is it away from heaters, windows and damp? Continue when you're ready." } },
    { say:"A happy guitar is easier to play, and sounds better too. See you in the next lesson.", do:async a=>{ await a.sleep(3500); await a.strum(6,1); } } ]}
 ]};
