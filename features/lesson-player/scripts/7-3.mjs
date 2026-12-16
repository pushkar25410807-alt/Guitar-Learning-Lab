/* Lesson 7-3: drum notation and tabla bols — read on the percussion staff and played. */
import { tips } from "../lib.mjs";
const K=(d="q",x={})=>Object.assign({p:"F4",d,drum:"kick"},x), S=(d="q",x={})=>Object.assign({p:"C5",d,drum:"snare"},x), H=(d="e",x={})=>Object.assign({p:"G5",d,head:"x",drum:"hat"},x);
const KH=(d="e")=>({p:["F4","G5"],d,drum:["kick","hat"]}), SH=(d="e")=>({p:["C5","G5"],d,drum:["snare","hat"]});
const M=(notes,label,x={})=>Object.assign({clef:"perc",notes,label},x);
const ROCK=[KH(),H(),SH(),H(),KH(),H(),SH(),H()];
export default { title:"Drum and tabla notation", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Drums are written on a five-line staff too, but the lines and spaces mean different drums, not different pitches. The clef is two thick bars, the percussion clef. Once you can read a drum part, you can lock in with any drummer. And tabla rhythms can be written the same way, alongside their bols.",
      do:async a=>{ a.mus(M(ROCK.concat(ROCK),"A basic rock beat")); } } ]},
  { label:"Where each drum sits", shot:"face", chord:null, steps:[
    { say:"The kick drum, the bass drum, sits in the bottom space. The snare is in the third space up. The hi-hat sits above the staff, written with an x instead of a round note head. Cymbals also use x heads.",
      do:async a=>{ a.mus(M([K("q",{lab:"kick"}),S("q",{lab:"snare"}),H("q",{lab:"hi-hat"}),{p:"A5",d:"q",head:"x",drum:"hat",lab:"crash"}],"Kick · snare · hi-hat · cymbal")); await a.sleep(3000); await a.playScore([K(),S(),H("q"),H("q")],70,{click:false}); } } ]},
  { label:"The rock beat", shot:"face", chord:null, steps:[
    { say:"The basic rock beat: hi-hat on every eighth note, kick on beats one and three, snare on beats two and four. The snare on two and four is called the backbeat. Watch the cursor and listen.",
      do:async a=>{ const n=ROCK.concat(ROCK).map((x,i)=>Object.assign({},x,{lab:["1","&","2","&","3","&","4","&"][i%8]})); a.mus(M(n,"Rock beat: kick 1 & 3, snare 2 & 4")); await a.sleep(1500); await a.playScore(n,96); } },
    { say:"Variations move the kick around. Here the kick also plays on the and of three, a very common pop groove.",
      do:async a=>{ const n=[KH(),H(),SH(),H(),KH(),KH(),SH(),H()].concat([KH(),H(),SH(),H(),KH(),KH(),SH(),H()]); a.mus(M(n,"Pop groove: extra kick on the & of 3")); await a.sleep(1500); await a.playScore(n,96); } } ]},
  { label:"Fills and hits", shot:"face", chord:null, steps:[
    { say:"A fill leads into a new section, often with sixteenth notes on the snare and toms. And accents with a cymbal mark big hits the whole band plays together. As a guitarist, you'll often strum the hit with the drummer.",
      do:async a=>{ const n=[KH(),H(),SH(),H(),S("s"),S("s"),S("s"),S("s"),{p:"E5",d:"s",drum:"snare"},{p:"E5",d:"s",drum:"snare"},{p:"A4",d:"s",drum:"kick"},{p:"A4",d:"s",drum:"kick"},{p:["F4","A5"],d:"h",head:undefined,drum:["kick","hat"],art:">"}]; a.mus(M(n,"Fill into a crash hit")); await a.sleep(1500); await a.playScore(n,90); } } ]},
  { label:"Tabla on the staff", shot:"face", chord:null, steps:[
    { say:"Tabla parts can be written the same way: the bayan, the bass drum, in the lower space, and the dayan, the treble drum, higher up, with the bols written underneath. Here is keherwa: dha ge na ti, na ka dhi na.",
      do:async a=>{ const bol=["dha","ge","na","ti","na","ka","dhi","na"]; const map={dha:["kick","snare"],ge:"kick",na:"hat",ti:"hat",ka:"hat",dhi:["kick","snare"]};
        const n=bol.map((b,i)=>({p: /dha|dhi/.test(b)? ["F4","C5"] : b==="ge"? "F4" : "C5", d:"q", drum:map[b], lab:b, tech:{0:"X",4:"0"}[i], head: /na|ti|ka/.test(b)? "x" : undefined})); a.mus(M(n,"Keherwa: bayan low, dayan high, bols below")); await a.sleep(2000); await a.playScore(n,110); } },
    { say:"And dadra, in six-eight: dha dhi na, dha ti na.",
      do:async a=>{ const bol=["dha","dhi","na","dha","ti","na"]; const n=bol.concat(bol).map((b,i)=>({p: /dha|dhi/.test(b)? ["F4","C5"] : "C5", d:"e", drum: /dha|dhi/.test(b)? ["kick","snare"] : "hat", lab:b, head: /na|ti/.test(b)? "x" : undefined, tech:{0:"X",3:"0",6:"X",9:"0"}[i]})); a.mus(M(n,"Dadra in 6/8",{time:"6/8"})); await a.sleep(2000); await a.playScore(n,170); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Reading drums",["Percussion clef: two thick bars","Kick · bottom space · snare · third space","Hi-hat and cymbals: x heads above","Backbeat: snare on 2 and 4","Tabla: bayan low, dayan high, bols below"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read the drums", text:"Open the band score and find the drum staff. Tap the kick with your foot and the snare with your hand while it plays. Then speak the keherwa bols in time. Continue when you're ready." } },
    { say:"Read the drum part, and you'll always know where the groove is." } ]}
 ]};
