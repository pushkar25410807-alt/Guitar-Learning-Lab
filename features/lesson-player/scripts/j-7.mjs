/* Lesson j-7: scales and arpeggios over changes. */
import { tips, CHD } from "../lib.mjs";
const Dm7=[[5,5,1],[5,8,4],[4,7,3],[3,5,1],[3,7,3],[2,6,2]], G7=[[6,3,1],[6,7,4],[5,5,2],[4,3,1],[4,5,3],[3,4,2]], Cmaj7=[[5,3,1],[5,7,4],[4,5,2],[3,4,1],[3,5,2],[2,5,3]];
export default { title:"Scales and arpeggios over changes", minutes:7, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"In jazz, chords change quickly, and a good soloist makes each change audible. The tool for that is the arpeggio: play the chord's own notes as it goes by.", do:async a=>{ a.pickup("neck"); await a.sleep(7000); await a.seq(Dm7,180,4); await a.seq(G7,180,2); await a.seq(Cmaj7,180,2); } } ]},
  { label:"Arpeggios of ii–V–I", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's D minor seven: D, F, A, C. Then G seven: G, B, D, F. And C major seven: C, E, G, B. All in one area of the neck.", do:async a=>{ await a.sleep(8000); await a.seq(Dm7,120,4); await a.sleep(300); await a.seq(G7,120,2); await a.sleep(300); await a.seq(Cmaj7,120,2); } } ]},
  { label:"Target notes", shot:"fret", chord:null, steps:[
    { say:"The most important notes are the thirds and sevenths. When the chord changes, land on the new chord's third. From D minor seven's C, step down to B, the third of G seven. From G seven's F, step down to E, the third of C major seven.", do:async a=>{ await a.sleep(12000); await a.seq([[3,5,1],[3,4,1]],90,3); await a.sleep(300); await a.seq([[2,6,2],[2,5,1]],90,4); } } ]},
  { label:"Scales between", shot:"fret", chord:null, steps:[
    { say:"Over all three chords, the C major scale fits: D Dorian over D minor seven, G Mixolydian over G seven, C Ionian over C major seven. Use the scale to connect your arpeggio notes, landing on chord tones on the beat.", do:async a=>{ await a.sleep(11000); await a.seq([[5,5,1],[5,7,3],[5,8,4],[4,5,1],[4,7,3],[3,4,1],[3,5,2]],150,4); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Playing the changes",["Arpeggio of each chord","Land on 3rds and 7ths","7th falls a half step to the next 3rd","Scale notes connect chord tones","Chord tones on the beat"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Outline the changes", text:"Open the arpeggios panel. Play Dm7, G7 and Cmaj7 arpeggios in one position, then improvise, landing on each chord's third. Continue when you're ready." } },
    { say:"When you hear the chords in your solo, you're really playing jazz.", do:async a=>{ await a.seq(Dm7,180,4); await a.seq(G7,180,2); await a.seq(Cmaj7,180,2); a.pickup(null); } } ]}
 ]};
