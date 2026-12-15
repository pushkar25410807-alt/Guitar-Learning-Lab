/* Lesson 5-7: arpeggios. */
import { tips, prog } from "../lib.mjs";
const Cmaj=[[5,3,2],[4,2,1],[3,0],[2,1,1],[1,0],[1,3,4]];
const Am=[[5,0],[4,2,2],[3,2,3],[2,1,1],[1,0]];
const CA5=[[5,3,1],[5,7,4],[4,5,2],[3,5,3],[2,5,1],[2,8,4],[1,8,4]];
export default { title:"Arpeggios", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"An arpeggio is a chord played one note at a time. It's how you outline chords in a melody or solo, and it's the secret of beautiful picking patterns.", do:async a=>{ await a.sleep(6000); await a.seq(Cmaj,140,0); await a.seq(Am,140,0); } } ]},
  { label:"Open arpeggios", shot:"fret", chord:null, steps:[
    { say:"Hold a C chord, and pick the notes from low to high: C, E, G, C, E. Then try A minor. Keep each note ringing.", do:async a=>{ await prog(a,["C"],{strums:0}); await a.sleep(4500); for(const s of [5,4,3,2,1]){ a.pluck(s); await a.sleep(400); } await prog(a,["Am"],{strums:0}); await a.sleep(400); for(const s of [5,4,3,2,1]){ a.pluck(s); await a.sleep(400); } await a.clear(); } } ]},
  { label:"Movable shapes", shot:"fret", pip:true, chord:null, steps:[
    { say:"For soloing, arpeggios are played as single notes in a position, without holding the chord. Here's a C major arpeggio from the fifth string, third fret: root, third, fifth, and so on up.", do:async a=>{ await a.sleep(8000); await a.seq(CA5,110,2); } },
    { say:"Because the shape is movable, you can slide it anywhere. At the fifth fret, it's D major.", do:async a=>{ await a.sleep(3500); await a.seq(CA5.map(([s,f,fi])=>[s,f+2,fi]),120,4); } } ]},
  { label:"Sweep and economy", shot:"pick", chord:null, steps:[
    { say:"When each string has one note, let the pick fall through the strings in one motion. That's called sweep picking. Start very slowly, keeping each note separate.", do:async a=>{ await a.sleep(6000); await a.seq(CA5,160,2); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Arpeggios",["A chord, one note at a time","Major: 1 3 5 · Minor: 1 ♭3 5","Play over the chord to hear it","Target chord tones in solos"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Arpeggios", text:"Open the arpeggios panel and play C major and A minor arpeggios slowly. Then try the check where the app listens. Continue when you're ready." } },
    { say:"Arpeggios link chords and melody. They'll make your solos sound intentional.", do:async a=>{ await a.seq(CA5,170,2); } } ]}
 ]};
