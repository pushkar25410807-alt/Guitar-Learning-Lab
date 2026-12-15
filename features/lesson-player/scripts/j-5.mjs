/* Lesson j-5: chord-melody basics (Twinkle Twinkle, traditional). */
import { tips, score, TWINKLE } from "../lib.mjs";
export default { title:"Chord-melody basics", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Chord melody is the art of playing the melody and the harmony together, on one guitar. The melody sits on top, and chords sit underneath. Let's arrange a simple tune: Twinkle Twinkle Little Star.", do:async a=>{ a.pickup("neck"); a.score(score({notes:TWINKLE,label:"Twinkle Twinkle (traditional)"})); await a.sleep(9000); await a.playScore(TWINKLE,110); } } ]},
  { label:"Melody on top", shot:"fret", chord:null, steps:[
    { say:"Step one: move the melody up an octave so it sits on the top strings, with room underneath for chords. Here, C on the second string, first fret, and G on the first string, third fret.", do:async a=>{ await a.sleep(8000); await a.seq([[2,1,1],[2,1,1],[1,3,3],[1,3,3],[1,5,4],[1,5,4],[1,3,3]],100,0); } } ]},
  { label:"Add chords under", shot:"fret", pip:true, chord:null, steps:[
    { say:"Step two: on the important melody notes, usually the first beat of each bar, play a chord shape that has the melody note on top. C chord with C on top, then C with G on top, F with A on top, then back to C.", do:async a=>{ await a.sleep(9000);
        await a.shape([-1,3,2,0,1,-1],[0,3,2,0,1,0],300); await a.chordStrum(); await a.sleep(350); a.pluck(2); await a.sleep(400);
        await a.shape([-1,3,2,0,1,3],[0,3,2,0,1,4],300); await a.chordStrum(); await a.sleep(350); a.pluck(1); await a.sleep(400);
        await a.shape([-1,-1,3,2,1,5],[0,0,3,2,1,4],300); await a.chordStrum(); await a.sleep(350); a.pluck(1); await a.sleep(400);
        await a.shape([-1,3,2,0,1,3],[0,3,2,0,1,4],300); await a.chordStrum(); await a.sleep(800); } },
    { say:"Between chords, play the melody notes alone. The ear remembers the harmony, so it still sounds full." } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ await a.clear(); a.board(tips("Chord melody",["Melody on the top string(s)","Chord on the strong beats","Melody note = top note of the chord","Single notes in between","Make the melody a little louder"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Arrange it", text:"Open Twinkle Twinkle in play-along. Play the melody on the top strings, then add a chord under the first note of each bar. Continue when you're ready." } },
    { say:"Chord melody turns your guitar into a complete solo instrument. Enjoy arranging.", do:async a=>{ await a.shape([-1,3,2,0,1,3],[0,3,2,0,1,4],300); await a.chordStrum(); await a.sleep(600); await a.clear(); a.pickup(null); } } ]}
 ]};
