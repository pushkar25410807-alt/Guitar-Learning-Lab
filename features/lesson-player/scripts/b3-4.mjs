/* Bass b3-4: bass tab, chord charts and number charts. */
import { tips, bline } from "../lib.mjs";
const tabSvg=()=>{ const st=["G","D","A","E"], col=[["E",0],["E",3],["A",0],["A",2],["D",0],["D",2],["A",3],["E",3]]; let s='<div style="font:600 15px/1.6 ui-monospace,monospace;color:#1d2b44;text-align:left;display:inline-block">';
  st.forEach(n=>{ let row=n+"|"; col.forEach(([cs,f])=>{ row+= cs===n? `-${f}-` : "---"; }); s+=row+"|<br>"; }); return s+"</div>"; };
export default { title:"Bass TAB, chord charts and number charts", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Besides standard notation, bassists read tab, chord charts and number charts. Each is useful in different situations, and a working bassist reads all of them.", do:async a=>{ a.board(tabSvg()); await a.sleep(7500); } } ]},
  { label:"Bass tab", shot:"face", chord:null, steps:[
    { say:"Bass tab has four lines, one per string, with G at the top and E at the bottom. The numbers are frets. Tab shows where to play, but usually not the rhythm, so listen to the song as well.", do:async a=>{ a.board(tabSvg()); await a.sleep(8000); await bline(a,[[4,0],[4,3,4],[3,0],[3,2,2],[2,0],[2,2,2],[3,3,4],[4,3,4]],100,1,0); a.board(""); } } ]},
  { label:"Chord charts", shot:"face", chord:null, steps:[
    { say:"A chord chart shows only the chords and bar lines, often with slashes for each beat. You make up the bass line: roots, fifths, and passing notes that fit the style.", do:async a=>{ a.board(tips("Chord chart",["| C / / / | G / / / |","| Am / / / | F / / / |","Slashes = beats","You choose the notes"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Number charts", shot:"face", chord:null, steps:[
    { say:"Number charts, popular in Nashville and gospel, write chords as numbers: one, four, five, six minor. The band can change key instantly without rewriting anything. In C, one is C, four is F, five is G.", do:async a=>{ a.board(tips("Number chart",["| 1 | 5 | 6- | 4 |","In C: C G Am F","In G: G D Em C","Key change = same chart"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read three ways", text:"Play the tab line above, then make up a root line for | 1 | 5 | 6- | 4 | in G. Continue when you're ready." } },
    { say:"With all three, you'll be ready for any rehearsal." } ]}
 ]};
