/* Bass b5-6: chords of a key and progressions. */
import { tips, bline } from "../lib.mjs";
const root={G:[4,3,2],Am:[3,0],Bm:[3,2,2],C:[3,3,2],D:[2,0],Em:[4,0]};
const bars=async(a,names,bpm=110)=>{ for(const n of names){ const r=root[n]; await bline(a,[r,r,r,r],bpm,1,1); } };
export default { title:"Chords of a key and progressions", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Every key has seven chords. As a bassist, knowing them means you can predict the roots of a song and play along by ear. In G major: G, A minor, B minor, C, D, E minor, and F sharp diminished.", do:async a=>{ a.rig("bassdi"); await a.sleep(10000); await bline(a,[[4,3,2],[3,0],[3,2,2],[3,3,2],[2,0],[2,2,2],[2,4,4],[2,5,4]],120,1,1); a.rig(null); } } ]},
  { label:"Numbers", shot:"face", chord:null, steps:[
    { say:"We number them one to seven. One, four and five are major. Two, three and six are minor. The bass plays the roots, so the root line of a progression is simply the scale numbers.", do:async a=>{ a.board(tips("G major",["I G · ii Am · iii Bm · IV C","V D · vi Em · vii° F♯dim","Bass plays the roots","Same pattern in every key"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Popular progressions", shot:"both", chord:null, steps:[
    { say:"One, five, six, four: G, D, E minor, C.", do:async a=>{ a.rig("bassdi"); await bars(a,["G","D","Em","C"]); } },
    { say:"And one, six, four, five: G, E minor, C, D.", do:async a=>{ await bars(a,["G","Em","C","D"]); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Progressions", text:"Open the progression builder. Play roots for I–V–vi–IV and I–vi–IV–V in G, then in C. Continue when you're ready." } },
    { say:"Think in numbers, and every key becomes easy.", do:async a=>{ a.rig("bassdi"); await bars(a,["G","D","Em","C"],140); a.rig(null); } } ]}
 ]};
