/* Lesson 8-8: sound, harmonics and tuning systems. */
import { tips } from "../lib.mjs";
export default { title:"Sound, harmonics and tuning systems", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"A vibrating string doesn't just make one pitch. It vibrates in halves, thirds and quarters too, creating overtones, called harmonics. They shape the colour of every note, and you can play them directly.", do:async a=>{ await a.sleep(7500); for(const f of [12,7,5]) { await a.harmonic(3,f); await a.sleep(700); } } } ]},
  { label:"Natural harmonics", shot:"neck", chord:null, steps:[
    { say:"Touch the string lightly directly above the twelfth fret wire, without pressing, and pluck. You hear a bell-like tone an octave higher. That's the string vibrating in two halves.", do:async a=>{ a.fretMark([12]); await a.sleep(7000); await a.harmonic(6,12); await a.harmonic(1,12); a.fretMark(null); } },
    { say:"Over the seventh fret, the string divides in three: an octave and a fifth higher. Over the fifth fret, in four: two octaves higher.", do:async a=>{ a.fretMark([7,5]); await a.sleep(5000); for(const s of [4,3,2]) await a.harmonic(s,7); for(const s of [4,3,2]) await a.harmonic(s,5); a.fretMark(null); } } ]},
  { label:"Tuning with harmonics", shot:"neck", chord:null, steps:[
    { say:"Harmonics also help you tune. The harmonic at the fifth fret of one string matches the harmonic at the seventh fret of the next. If they beat, wobbling against each other, adjust until the beating stops.", do:async a=>{ await a.sleep(9000); await a.harmonic(6,5); await a.harmonic(5,7); } } ]},
  { label:"Tuning systems", shot:"face", chord:null, steps:[
    { say:"Modern instruments use equal temperament: twelve equal semitones, so every key sounds equally good. Indian music and the tanpura use just intonation, with pure intervals tuned by ear. That's why singing against a drone sounds so sweet, and why some notes in a raga sit slightly differently from the guitar's frets.", do:async a=>{ a.board(tips("Tuning systems",["Equal temperament · 12 equal steps","Just intonation · pure ratios","Tanpura · just Sa and Pa","Frets = equal; voice and sitar can bend"])); await a.sleep(16000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Harmonics", text:"Play natural harmonics at frets 12, 7 and 5 on every string. Then tune string 5 to string 6 using the 5th and 7th fret harmonics. Continue when you're ready." } },
    { say:"Harmonics reveal the physics inside every note. Beautiful, isn't it?", do:async a=>{ for(const s of [3,2,1]) await a.harmonic(s,12); } } ]}
 ]};
