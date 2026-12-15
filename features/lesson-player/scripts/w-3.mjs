/* Lesson w-3: strumming and picking pairs on the 12-string. */
import { tips } from "../lib.mjs";
const G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], D=[[-1,-1,0,2,3,2],[0,0,0,1,3,2]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]];
export default { title:"Strumming and picking pairs", minutes:6, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"The twelve-string loves space. Slow, open strumming and gentle picking let the doubled strings shimmer. Too many busy strokes, and the sound turns into a wash.", do:async a=>{ await a.shape(...G,10); await a.sleep(6500); await a.pattern("D-D-D-DU",76,2); } } ]},
  { label:"Slow strums", shot:"pick", chord:"G", steps:[
    { say:"Strum with a lighter touch than on a six-string, and let each strum ring. Long, sweeping down strokes sound wonderful. Listen to one strum ringing out.", do:async a=>{ await a.shape(...G,10); await a.sleep(6000); await a.chordStrum(); await a.sleep(2500); } },
    { say:"A slow pattern with lots of space: down, down, down, down up. Let it breathe.", do:async a=>{ await a.sleep(3500); for(const sh of [G,D,C,G]){ await a.shape(...sh,360); await a.pattern("D-D-D-DU",72,1); } } } ]},
  { label:"Picking pairs", shot:"pick", chord:"G", steps:[
    { say:"When you pick single notes, the pick must catch both strings of the pair in one smooth motion. Aim for the middle of the pair, and let the pick glide through both.", do:async a=>{ await a.shape(...G,10); await a.sleep(6000); for(const s of [6,4,3,2,1,2,3,4]){ a.pluck(s,0.55); await a.sleep(a.beat(150)); } } },
    { say:"Arpeggios are where the twelve-string truly sings. The octave strings create a sparkling counter-melody all by themselves.", do:async a=>{ await a.sleep(5000); for(const sh of [G,C]){ await a.shape(...sh,300); for(const s of [5,4,3,2,3,4]){ a.pluck(s,0.5); await a.sleep(a.beat(180)); } } } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("12-string touch",["Lighter strums, let them ring","Leave space; avoid busy patterns","Pick through both strings of a pair","Arpeggios shimmer the most"])); await a.sleep(6000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Let it shimmer", text:"Play G, D, C, G with slow open strums, then pick each chord as an arpeggio. Listen to the octaves. Continue when you're ready." } },
    { say:"That shimmer is why players fall in love with the twelve-string. Enjoy it.", do:async a=>{ await a.shape(...G,400); await a.chordStrum(); } } ]}
 ]};
