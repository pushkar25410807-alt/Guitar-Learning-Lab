/* Lesson s-3: triads and double-stops on the top strings. */
import { tips } from "../lib.mjs";
const tri=async(a,frets,fingers,strum=true)=>{ await a.shape(frets,fingers,350); if(strum) await a.chordStrum(); await a.sleep(250); };
export default { title:"Triads and double-stops on the top strings", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"On electric guitar, small chord shapes on the top strings cut through a band beautifully. Triads and double-stops, two notes at once, are the language of soul, funk and rock rhythm guitar.", do:async a=>{ a.rig("funk"); await a.sleep(7000); await tri(a,[-1,-1,-1,7,8,7],[0,0,0,1,2,1]); await tri(a,[-1,-1,-1,5,5,3],[0,0,0,3,4,1]); await tri(a,[-1,-1,-1,7,8,7],[0,0,0,1,2,1]); a.rig(null); } } ]},
  { label:"Top-string triads", shot:"fret", pip:true, chord:null, steps:[
    { say:"On strings three, two and one, a D major triad sits at the seventh fret. Move it to the fifth fret area for C. Switch between them with a light, choppy strum.", do:async a=>{ a.rig("funk"); await a.sleep(6500); for(let i=0;i<2;i++){ await tri(a,[-1,-1,-1,7,7,5],[0,0,0,3,4,1]); await tri(a,[-1,-1,-1,5,5,3],[0,0,0,3,4,1]); } a.rig(null); } } ]},
  { label:"Double-stops", shot:"fret", chord:null, steps:[
    { say:"A double-stop is two notes together. On the second and third strings, slide sixths or thirds along the scale. This is the classic soul sound.", do:async a=>{ a.rig("natural"); await a.sleep(6000); for(const [f3,f1] of [[4,3],[5,5],[7,7],[9,8]]){ await a.shape([-1,-1,-1,f3,-1,f1].map((x,k)=>k===4?-1:x),[0,0,0,1,0,3],300); a.pluck(3,0.5); a.pluck(1,0.5); await a.sleep(420); } a.rig(null); } },
    { say:"Hammer onto a double-stop, or slide into it from a fret below, and you'll hear that sweet soul style immediately.", do:async a=>{ a.rig("natural"); await a.sleep(4000); await a.slide(3,6,7,1); a.pluck(2,0.5); await a.sleep(700); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ await a.clear(); a.board(tips("Top-string playing",["Triads on strings 3–2–1","Mute the lower strings with the fretting hand","Double-stops: 3rds and 6ths","Slide or hammer into them","Neck or middle pickup for warmth"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Small shapes", text:"Play D and C triads on the top strings with a choppy strum, then slide sixths up the G major scale on strings 3 and 1. Continue when you're ready." } },
    { say:"Small shapes, big groove. Less is often more on the electric.", do:async a=>{ a.rig("funk"); await tri(a,[-1,-1,-1,7,7,5],[0,0,0,3,4,1]); await a.clear(); a.rig(null); } } ]}
 ]};
