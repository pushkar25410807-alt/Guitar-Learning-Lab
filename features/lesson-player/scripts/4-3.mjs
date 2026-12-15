/* Lesson 4-3: the major scale. */
import { tips, score, SC, down } from "../lib.mjs";
export default { title:"The major scale", minutes:8,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The major scale is the backbone of Western music, and of most film songs too. In sargam, it's Sa Re Ga Ma Pa Dha Ni Sa, Bilawal thaat. Listen to G major.", do:async a=>{ await a.sleep(6500); await a.seq(SC.Gmaj2,150,1); } } ]},
  { label:"The formula", shot:"face", chord:null, steps:[
    { say:"Every major scale follows the same pattern of steps: whole, whole, half, whole, whole, whole, half. A whole step is two frets, a half step is one.", do:async a=>{ a.board(tips("Major scale formula",["W W H W W W H","Whole = 2 frets · Half = 1 fret","Sa Re Ga Ma Pa Dha Ni Sa","C major: C D E F G A B C"])); await a.sleep(9000); } },
    { say:"See it on one string: start on any note, and follow the pattern. Here's C major along the fifth string.", shot:"neck", do:async a=>{ a.board(""); await a.sleep(3500); let f=3; const steps=[2,2,1,2,2,2,1]; await a.seq([[5,f,1]],110,f-1); for(const st of steps){ f+=st; await a.seq([[5,f,1]],110,f-1); } } } ]},
  { label:"A position", shot:"fret", pip:true, chord:null, steps:[
    { say:"Playing along one string is great for understanding, but for playing, we use positions. Here's G major in second position, two octaves, starting on the sixth string, third fret, with the second finger.", do:async a=>{ await a.sleep(7500); await a.seq(SC.Gmaj2,96,1); } },
    { say:"And back down. Use alternate picking, and keep the fingers close to the strings.", do:async a=>{ await a.sleep(2500); await a.seq(down(SC.Gmaj2),96,1); } } ]},
  { label:"Scale degrees", shot:"face", chord:null, steps:[
    { say:"Each note of the scale has a number, called a degree: one is the root, home. Three and five, with one, make the major chord. Seven wants to rise to eight, and four wants to fall to three. These pulls are what make melodies feel the way they do.", do:async a=>{ a.score(score({key:1,notes:["G4","A4","B4","C5","D5","E5","F#5","G5"].map((p,i)=>({p,lab:String(i+1),acc:false})),label:"G major, degrees 1 to 8"})); await a.sleep(13000); a.board(""); } } ]},
  { label:"Practise it", shot:"fret", chord:null, steps:[
    { say:"Practise the scale with the metronome, first in quarter notes, then eighths. Say the degree numbers, or the sargam, as you play. In the app's scale practice, you can see every note light up.", do:async a=>{ await a.sleep(9000); await a.seq(SC.Gmaj2.slice(0,8),120,1); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play G major", text:"Play G major in second position, two octaves up and down, at 60, then try the check where the app listens. Continue when you're ready." } },
    { say:"The major scale is your musical home base. Everything else is measured from it.", do:async a=>{ await a.seq(down(SC.Gmaj2).slice(-8),140,1); } } ]}
 ]};
