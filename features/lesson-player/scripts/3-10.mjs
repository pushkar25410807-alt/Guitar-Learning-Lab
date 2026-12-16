/* Lesson 3-10: reading in every position — the same melody in three places, position maps, and a reading plan. */
import { tips } from "../lib.mjs";
import { G, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label,tab:true},x);
const at=(p,d,s,f,fi,x={})=>G(p,d,Object.assign({s,f,fi},x));
const TUNE=[["E5","q"],["D5","q"],["C5","q"],["D5","q"],["E5","q"],["E5","q"],["E5","h"],["D5","q"],["D5","q"],["D5","h"],["E5","q"],["G5","q"],["G5","h"]];
const POS={ I:{E5:[1,0,0],D5:[2,3,3],C5:[2,1,1],G5:[1,3,3]}, V:{E5:[2,5,1],D5:[3,7,3],C5:[3,5,1],G5:[2,8,4]}, VII:{E5:[3,9,3],D5:[3,7,1],C5:[4,10,4],G5:[2,8,2]} };
const tune=(pos)=>TUNE.map(([p,d],i)=>{ const [s,f,fi]=POS[pos][p]; return at(p,d,s,f,fi, i===0? {pos:pos==="I"?undefined:"pos. "+pos} : {}); });
export default { title:"Reading in every position", minutes:15,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"On the guitar, most notes can be played in several places. The E at the top of the treble staff can be the open first string, the second string at the fifth fret, or the third string at the ninth fret. Same note, same sound, different place. Reading in every position means you can read the staff anywhere on the neck.",
      do:async a=>{ a.mus(M([at("E5","h",1,0,0),at("E5","h",2,5,4,{str:2}),at("E5","w",3,9,3,{str:3})],"One written E, three places")); await a.sleep(5000); await a.playScore([at("E5","h",1,0,0),at("E5","h",2,5,4),at("E5","w",3,9,3)],60); } } ]},
  { label:"What a position is", shot:"neck", chord:null, steps:[
    { say:"A position is named after the fret where your first finger sits. In fifth position, finger one covers fret five, finger two fret six, three fret seven, and four fret eight. Your hand stays still, and you reach about four frets on every string.",
      do:async a=>{ a.fretMark([5,6,7,8]); await a.sleep(9000); a.fretMark(null); } } ]},
  { label:"One melody, three positions", shot:"fret", pip:true, chord:null, steps:[
    { say:"Here's a simple melody in first position, near the nut, using open strings. Read the staff, and check the TAB below.",
      do:async a=>{ await show(a, M(tune("I"),"First position"), 96); } },
    { say:"The same melody in fifth position. The notes on the staff are identical, but the TAB changes: no open strings, and a warmer sound.",
      do:async a=>{ await show(a, M(tune("V"),"Fifth position: same staff, new TAB"), 96); } },
    { say:"And in seventh position, higher up the neck. Again, the same written notes.",
      do:async a=>{ await show(a, M(tune("VII"),"Seventh position"), 96); } } ]},
  { label:"Position map: fifth position", shot:"neck", chord:null, steps:[
    { say:"To read in a position, learn its map: which notes fall under your fingers on each string. Here's the C major scale in fifth position, across all six strings. Watch the staff and the TAB together.",
      do:async a=>{ const n=[at("A3","e",6,5,1),at("B3","e",6,7,3),at("C4","e",6,8,4),at("D4","e",5,5,1),at("E4","e",5,7,3),at("F4","e",5,8,4),at("G4","e",4,5,1),at("A4","e",4,7,3),at("B4","e",3,4,1),at("C5","e",3,5,1),at("D5","e",3,7,3),at("E5","e",2,5,1),at("F5","e",2,6,2),at("G5","e",2,8,4),at("A5","e",1,5,1),at("B5","e",1,7,3)];
        n[8].fi=1; n[9].fi=2; n[12].fi=2; await show(a, M(n,"C major in position V"), 120); } },
    { say:"Notice the pattern: on each string, finger one plays fret five. The scale climbs across the strings without moving the hand." } ]},
  { label:"Choosing a position", shot:"neck", chord:null, steps:[
    { say:"How do you choose? Pick the position where most of the piece fits under your hand, with the fewest shifts. High melodies suit fifth position or above. Pieces with open bass notes suit first position. Your teacher, or the fingering in the score, often tells you with a Roman numeral." } ]},
  { label:"Read it in position V", shot:"fret", pip:true, chord:null, steps:[
    { say:"Now read this new melody in fifth position, with TAB hidden. Use the map: finger one on fret five. Read it first, then listen and check.",
      do:async a=>{ const n=[at("C5","q",3,5,1,{pos:"pos. V"}),at("E5","q",2,5,1),at("G5","q",2,8,4),at("E5","q",2,5,1),at("F5","q",2,6,2),at("D5","q",3,7,3),at("B4","h",3,4,1),at("C5","w",3,5,1)];
        a.mus(Object.assign(M(n,"Position V: read without TAB"),{tab:false})); await a.sleep(8000); a.mus(M(n,"Check with the TAB")); await a.playScore(n,84,{click:true}); } } ]},
  { label:"A reading plan", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading in positions",["Week 1–2: first position","Week 3–4: fifth position map","Week 5–6: second and seventh","Read the same easy piece in each","Finger 1 = position number"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Change positions", text:"Play the melody from this lesson in first, fifth and seventh positions. Then read a simple song in position V, keeping finger 1 on fret 5. Continue when you're ready." } },
    { say:"When you can read in several positions, the whole neck becomes your page." } ]}
 ]};
