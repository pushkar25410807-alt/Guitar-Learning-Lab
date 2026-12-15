/* Bass b6-5: keherwa and dadra bass with tabla. */
import { tips } from "../lib.mjs";
const keh=async(a,bpm=100,bars=2)=>{ const b=a.beat(bpm); const P=[[4,3],null,[3,2],[4,3],null,[4,3],[3,5],null]; for(let k=0;k<bars;k++) for(let i=0;i<8;i++){ a.click(0,i===0); const n=P[i]; if(n) a.pluckAt(n[0],n[1]*100,0.6); await a.sleep(b/2); } };
const dad=async(a,bpm=90,bars=2)=>{ const b=a.beat(bpm); const P=[[4,3],null,[3,5],[4,3],[3,2],null]; for(let k=0;k<bars;k++) for(let i=0;i<6;i++){ a.click(0,i===0); const n=P[i]; if(n) a.pluckAt(n[0],n[1]*100,0.6); await a.sleep(b/2); } };
export default { title:"Keherwa and Dadra bass with tabla", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Many film songs and bhajans move in keherwa, eight beats, or dadra, six beats. The bass locks with the tabla's dha and dhin, just as it locks with a kick drum in rock.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await keh(a); a.rig(null); } } ]},
  { label:"Keherwa", shot:"both", chord:null, steps:[
    { say:"Keherwa: dha ge na ti, na ka dhi na. Play the root on dha, the first beat, and fill with the fifth on the strong beats. The sam, the first beat, is always the strongest.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await keh(a,90,2); a.rig(null); } } ]},
  { label:"Dadra", shot:"both", chord:null, steps:[
    { say:"Dadra has six beats: dha dhi na, dha ti na. It sways in two groups of three. A root on the first beat of each group, with a passing note, sounds natural.", do:async a=>{ a.rig("bassdi"); await a.sleep(8500); await dad(a,90,3); a.rig(null); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Bass with tabla",["Keherwa 8: dha ge na ti | na ka dhi na","Dadra 6: dha dhi na | dha ti na","Root on sam (beat 1)","Lock with dha and dhin","Leave space on khali"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"With the tabla", text:"Open the Taal player. Play a root–fifth line with keherwa, then with dadra. Continue when you're ready." } },
    { say:"When the bass and tabla agree, the whole song sways.", do:async a=>{ a.rig("bassdi"); await dad(a,100,2); a.rig(null); } } ]}
 ]};
