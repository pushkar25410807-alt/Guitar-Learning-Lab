/* Lesson 0-6: glossary, reference tables and cheat sheets. */
import { tips, chordBox } from "../lib.mjs";
export default { title:"Glossary, reference tables and cheat sheets", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Music has a lot of words, and nobody remembers them all at once. This short lesson shows you where to find any term, table or chord shape the moment you need it.", do:async a=>{ await a.sleep(6000); await a.strum(6,1); } } ]},
  { label:"The glossary", shot:"face", chord:null, steps:[
    { say:"At the end of the guide there's a glossary: every technical word in this course, explained in plain language. If a lesson uses a word you don't know, look it up there." },
    { say:"Here are a few you'll meet very soon.", do:async a=>{ a.board(tips("A few first words",["<b>Fret</b>: a metal strip on the neck; also the space you press in","<b>Open string</b>: a string played without pressing","<b>Chord</b>: several notes sounding together","<b>Strum</b>: brushing across several strings","<b>Semitone</b>: one fret, the smallest step","<b>Octave</b>: the same note, higher or lower (12 frets)"])); await a.sleep(9500); } },
    { say:"You can also search the whole guide. The search box at the top of the contents finds any word, in any chapter.", do:async a=>{ await a.sleep(3000); a.board(""); } } ]},
  { label:"Reference tables", shot:"face", chord:null, steps:[
    { say:"The reference chapter collects the tables you'll come back to again and again: the notes on every string, the keys and their chords, intervals, scale formulas, and how Western note names line up with sargam." },
    { say:"For example, the twelve notes, which repeat every twelve frets: C, C sharp, D, D sharp, E, F, F sharp, G, G sharp, A, A sharp, B, and back to C.", do:async a=>{ await a.sleep(3500); for(let k=0;k<13;k++){ a.pluckAt(5, k*100-900, 0.5); await a.sleep(420); } } } ]},
  { label:"Cheat sheets", shot:"face", chord:null, steps:[
    { say:"And the cheat sheets put the essentials on one page: the notes on the neck, the keys at a glance, and the open chord shapes. You can print the page, or save it as a PDF from your phone's share menu.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("C",[-1,3,2,0,1,0],[0,3,2,0,1,0])}${chordBox("G",[3,2,0,0,0,3],[2,1,0,0,0,3])}</div><p class="lp-note">The open chords are all on the cheat sheet.</p>`); await a.sleep(11000); a.board(""); } },
    { say:"Many players keep the cheat sheet open beside them while they practise. There's no shame in looking things up. That's how everyone learns." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find it", text:"Open the guide, find the Cheat sheets chapter, and look up one word you don't know in the glossary. Continue when you're ready." } },
    { say:"That's everything for Level zero. You know how the app works, your guitar is in tune, and you're sitting well. In Level one, we start reading music and playing your first notes and chords. See you there!", do:async a=>{ await a.sleep(6000); await a.strum(6,1); } } ]}
 ]};
