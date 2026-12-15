/* Lesson 3-7: lead sheets, number charts and sargam to staff. */
import { tips, score } from "../lib.mjs";
const G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], D=[[-1,-1,0,2,3,2],[0,0,0,1,3,2]], Em=[[0,2,2,0,0,0],[0,2,3,0,0,0]];
export default { title:"Lead sheets, number charts and sargam to staff", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Working musicians often read from short-hand scores: a lead sheet with melody and chords, a number chart, or in Indian music, sargam. In this lesson we'll read all three, and see how they connect." } ]},
  { label:"Lead sheets", shot:"face", chord:null, steps:[
    { say:"A lead sheet has the melody on a staff, with chord names written above. You play the chords in your own style, or the melody, or both. It's how most pop and film songs are shared between musicians.", do:async a=>{ a.score(score({key:1,notes:[{p:"B4",lab:"G"},{p:"D5"},{p:"G5",d:"h"},{p:"E5",lab:"Em"},{p:"D5"},{p:"B4",d:"h"}],label:"A lead sheet fragment"})); await a.sleep(9000); for(const sh of [G,Em]){ await a.shape(...sh,300); await a.pattern("D-DU-UDU",90,1,8,{click:false}); } a.board(""); } } ]},
  { label:"Number charts", shot:"face", chord:null, steps:[
    { say:"A number chart writes chords as numbers in the key: one, four, five. In G, one is G, four is C and five is D. The same chart works in any key, which is perfect for changing key for a singer.", do:async a=>{ a.board(tips("Number chart",["| 1 | 6m | 4 | 5 |","In G: G · Em · C · D","In D: D · Bm · G · A","Change key, keep the chart"])); await a.sleep(10000); a.board(""); for(const sh of [G,Em,C,D]){ await a.shape(...sh,300); await a.pattern("D-DU-UDU",96,1,8,{click:false}); } } } ]},
  { label:"Sargam to staff", shot:"face", chord:null, steps:[
    { say:"In sargam, Sa, Re, Ga, Ma, Pa, Dha, Ni are the seven notes, with Sa as home. Sa can be any pitch. If Sa is C, then Re is D, Ga is E, Ma is F, Pa is G, Dha is A and Ni is B.", do:async a=>{ a.score(score({notes:["C5","D5","E5","F5","G5","A5","B5","C6"].map((p,i)=>({p,lab:["Sa","Re","Ga","Ma","Pa","Dha","Ni","Sa'"][i]})),label:"Sargam with Sa = C"})); await a.sleep(11000); await a.playScore(["C5","D5","E5","F5","G5","A5","B5","C6"].map(p=>({p})),100); } },
    { say:"Komal notes are flattened: komal Re, Ga, Dha and Ni. Tivra Ma is sharpened. On the staff, they become flats and a sharp.", do:async a=>{ a.score(score({notes:[{p:"C5",lab:"Sa"},{p:"Db5",lab:"re"},{p:"Eb5",lab:"ga"},{p:"F#5",lab:"Ma'"},{p:"Ab5",lab:"dha"},{p:"Bb5",lab:"ni"}],label:"Komal and tivra"})); await a.sleep(7000); await a.playScore([{p:"C5"},{p:"Db5"},{p:"Eb5"},{p:"F#5"},{p:"Ab5"},{p:"Bb5"}],90); } },
    { say:"The app lets you switch between Western names and sargam in scale practice, and the notation builder can write in sargam and show it on the staff." , do:async a=>{ await a.sleep(500); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Translate", text:"Write Sa Re Ga Ma Pa in the notation builder with Sa = C, and see it on the staff. Then play 1-6-4-5 in G. Continue when you're ready." } },
    { say:"Now you can read music the way working musicians actually share it. See you next time.", do:async a=>{ await a.shape(...G,400); await a.chordStrum(); } } ]}
 ]};
