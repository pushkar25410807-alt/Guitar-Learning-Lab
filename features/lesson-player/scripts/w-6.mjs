/* Lesson w-6: where the 12-string shines. */
import { tips, CHD } from "../lib.mjs";
const bar=async(a,n,pat,bpm=96)=>{ const c=CHD[n]; await a.shape(c[0],c[1],250); await a.pattern(pat,bpm,1,8,{click:false}); };
const arp=async(a,n,order,gap=230)=>{ const c=CHD[n]; await a.shape(c[0],c[1],300); for(const s of order){ a.pluck(s,0.5); await a.sleep(gap); } };
export default { title:"Where the 12-string shines", minutes:6, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The twelve-string has a sound like no other: big, bright and chiming, almost like a harpsichord and a guitar together. Knowing where it shines helps you use it best.", do:async a=>{ await a.sleep(7000); for(const n of ["D","Dsus4","D","Dsus2"]) await bar(a,n,"D-DU-UDU"); } } ]},
  { label:"Strummed rhythm", shot:"pick", chord:null, steps:[
    { say:"Open chord strumming is where it really fills a room. Folk-rock and many classic film songs use a twelve-string to make the rhythm part sparkle. Keep strums light; the guitar does the work.", do:async a=>{ await a.sleep(8000); for(const n of ["G","C","G","D"]) await bar(a,n,"D-DU-UDU"); } } ]},
  { label:"Chiming arpeggios", shot:"fret", chord:null, steps:[
    { say:"Arpeggios, especially with sus chords and ringing open strings, create a glittering wash of sound. It's perfect for intros.", do:async a=>{ await a.sleep(6000); await arp(a,"Cadd9",[5,4,3,2,1,2,3,4]); await arp(a,"Dsus2",[4,3,2,1,2,3]); } } ]},
  { label:"Where to be careful", shot:"wide", chord:null, steps:[
    { say:"Big string bends and fast single-note solos don't suit the twelve-string as well, because each pair has to move together. Barre chords high up can also sound thick. Keep it open, ringing and rhythmic.", do:async a=>{ a.board(tips("12-string strengths",["Open-chord strumming","Chiming arpeggios and intros","Sus and add9 chords","Less suited: big bends, fast solos","In the rig: chorus off, a little reverb"])); await a.sleep(13000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear it shine", text:"Open My rig with the 12-string and try a strummed G–C–D, then a chiming Cadd9 arpeggio. Continue when you're ready." } },
    { say:"Use the twelve-string where it shines, and it'll be the star of any song.", do:async a=>{ await arp(a,"G",[6,4,3,2,1,2,3,4]); await a.clear(); } } ]}
 ]};
