/* Lesson a-1: open chords that ring: G, Cadd9, Dsus2, Em7. */
import { tips, chordBox } from "../lib.mjs";
const G=[[3,2,0,0,3,3],[2,1,0,0,3,4]], C9=[[-1,3,2,0,3,3],[0,2,1,0,3,4]], D2=[[-1,-1,0,2,3,3],[0,0,0,1,3,4]], E7=[[0,2,2,0,3,3],[0,1,2,0,3,4]];
const strumBar=async(a,bpm=80)=>{ await a.pattern("D-DU-UDU",bpm,1); };
export default { title:"Open chords that ring: Cadd9, Em7, Dsus2", minutes:8, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Here's a set of chords that makes any acoustic guitar sound bigger and more professional. They all share one secret: two fingers that never move. Listen.", do:async a=>{ await a.sleep(5500); for(const [f,fi] of [G,C9,D2,E7]){ await a.shape(f,fi,400); await strumBar(a,92); } } } ]},
  { label:"The anchor", shot:"fret", chord:null, steps:[
    { say:"Put your third finger on the second string, third fret, and your little finger on the first string, third fret. These are your anchor fingers. They stay in place for every chord in this lesson.", do:async a=>{ await a.sleep(4000); await a.moveFinger(2,2,3,800); await a.moveFinger(3,1,3,800); a.pluck(2); await a.sleep(500); a.pluck(1); } },
    { say:"Because the top two strings play the same notes, D and G, in every chord, the chords seem to flow into each other, with a ringing shimmer on top." } ]},
  { label:"G", shot:"fret", chord:null, steps:[
    { say:"First, G with the anchor. Second finger on the sixth string, third fret. First finger on the fifth string, second fret. Strum all six.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("G",...G)}</div>`); await a.sleep(4500); await a.shape(...G,900); await a.chordStrum(); await a.sleep(1200); a.board(""); await a.chordStrum(); } } ]},
  { label:"Cadd9", shot:"fret", chord:null, steps:[
    { say:"To get to C add nine, move the second and first fingers down one string each: second finger to the fifth string, third fret; first finger to the fourth string, second fret. Skip the low E.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("Cadd9",...C9)}</div>`); await a.sleep(6500); await a.shape(...C9,900); await a.chordStrum(); await a.sleep(1300); a.board(""); await a.chordStrum(); } },
    { say:"That's the same shape, just moved across. The anchor fingers didn't move at all." } ]},
  { label:"Dsus2 and Em7", shot:"fret", chord:null, steps:[
    { say:"For D sus two, lift the second finger off, and put your first finger on the third string, second fret. Strum from the open D string.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("Dsus2",...D2)}</div>`); await a.sleep(5500); await a.shape(...D2,900); await a.chordStrum(); await a.sleep(1300); a.board(""); await a.chordStrum(); } },
    { say:"And E minor seven: first and second fingers on the second fret of strings five and four, just like E minor, with the anchor still on top. All six strings.", do:async a=>{ a.board(`<div class="lp-cards">${chordBox("Em7",...E7)}</div>`); await a.sleep(6000); await a.shape(...E7,900); await a.chordStrum(); await a.sleep(1300); a.board(""); await a.chordStrum(); } } ]},
  { label:"Play the progression", shot:"both", pip:false, chord:null, steps:[
    { say:"Now let's play them in a row: G, C add nine, D sus two, E minor seven. Use a relaxed strum: down, down up, up down up. One bar each.", do:async a=>{ await a.sleep(6500); for(let r=0;r<2;r++) for(const [f,fi] of [G,C9,D2,E7]){ await a.shape(f,fi,380); await strumBar(a,84); } } },
    { say:"Hear how the top notes ring right through every change? That's the sound of countless unplugged pop and film songs.", do:async a=>{ a.board(tips("Ringing chords",["Fingers 3 and 4 stay on fret 3 of strings 2 and 1","G: 2 on string 6, 1 on string 5","Cadd9: move both down a string","Dsus2: 1 on string 3, fret 2","Em7: like Em, plus the anchor"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the ringing set", text:"Place the anchor fingers, then play G, Cadd9, Dsus2 and Em7, one bar each, slowly. Keep the anchor down. Continue when you're ready." } },
    { say:"Once these feel easy, try them with a capo on different frets. The same shapes will fit almost any singer. See you next time.", do:async a=>{ await a.sleep(4000); await a.shape(...G,500); await a.chordStrum(); } } ]}
 ]};
