/* Builds a song explainer video from the app's song library: the signs, every note on staff and fretboard,
   phrase by phrase (note by note, slowly, then at tempo), and the whole song at tempo. Guitar or bass. */
import { SONGS } from "./songdata.mjs";
import { tips } from "./lib.mjs";
import { walk, explainNotes } from "./rd.mjs";

const KS={0:0,7:1,2:2,9:3,4:4,11:5,6:6,5:-1,10:-2,3:-3,8:-4,1:-5};
const SH_ORD="FCGDAEB", FL_ORD="BEADGCF";
const LET={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midiOf=(L,acc,oct)=>12*(oct+1)+LET[L]+acc;
const accName=a=> a===1?"#": a===-1?"b": a===2?"##": a===-2?"bb":"";
/* written open strings: guitar (written an octave up) and bass */
const OPEN_G=[0,64,59,55,50,45,40].map((m,i)=>i? m+12 : 0), OPEN_B=[0,55,50,45,40,35];
function place(m, bass){ const OP= bass? OPEN_B : OPEN_G, ns= bass? 4 : 6; let best=null;
  for(let s=1;s<=ns;s++){ const f=m-OP[s]; if(f<0||f>14) continue; const score= f===0? 0.5 : f<=4? f : 10+f; if(!best||score<best.score) best={s,f,score}; }
  if(!best) return {}; const fi= best.f===0? 0 : best.f<=4? best.f : ((best.f-1)%4)+1; return {s:best.s, f:best.f, fi: bass && best.f===3 && best.f<=4? 4 : fi}; }

export function parseSong(def, bass=false){
  const ks=KS[((def.key%12)+12)%12]||0; const keyAcc={}; for(let i=0;i<Math.abs(ks);i++) keyAcc[(ks>0?SH_ORD:FL_ORD)[i]]= ks>0? 1 : -1;
  const bars=String(def.bars).split("|").map(b=>b.trim()).filter(Boolean); const out=[]; let tri=0;
  bars.forEach((bs,bi)=>{ const mem={}; let chord=null; const bar=[];
    bs.split(/\s+/).forEach(tok0=>{ let tok=tok0; const ch=/^\[([^\]]{1,12})\](.*)$/.exec(tok); if(ch){ chord=ch[1].replace("♭","b"); tok=ch[2]; if(!tok) return; }
      const m=/^(t?)([whqes])(\.{0,2}):(r|([A-G])([#bn]?)(\d))(~?)$/.exec(tok); if(!m) return;
      const n={d:m[2]+m[3], bar:bi}; if(m[1]) n.tri=true; if(m[8]) n.tie=true; if(chord){ n.ch=chord.replace(/^([A-G])b/,"$1♭").replace(/^([A-G])#/,"$1♯"); chord=null; }
      if(m[4]==="r"){ n.p="r"; bar.push(n); return; }
      const L=m[5], oct=+m[7]-(bass?1:0); let acc, shown=true;
      if(m[6]){ acc= m[6]==="#"?1: m[6]==="b"?-1:0; const keyHas=(keyAcc[L]||0); if(acc===keyHas && mem[L+oct]===undefined) shown=false; mem[L+oct]=acc; }
      else { acc= mem[L+oct]!==undefined? mem[L+oct] : (keyAcc[L]||0); shown=false; }
      const midi=midiOf(L,acc,oct); n.p= L+(acc===0? (m[6]==="n"? "n" : "") : accName(acc))+oct; if(!shown) n.acc=false; n.m=midi-12;
      Object.assign(n, place(midi, bass)); bar.push(n); });
    out.push(bar); });
  return { def, ks, bars:out, clef: bass? "bass" : "treble" };
}

const NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","twenty-one","twenty-two","twenty-three","twenty-four"];
const KEYNAME={0:"C",7:"G",2:"D",9:"A",4:"E",5:"F",10:"B flat",3:"E flat",8:"A flat"}, MINOR={0:"A",7:"E",2:"B",5:"D",10:"G",3:"C"};
const spokenNote=p=>{ const m=/^([A-G])(#|b|n)?/.exec(p); return m[1]+(m[2]==="#"?" sharp":m[2]==="b"?" flat":""); };
function timeWords(t){ const [a,b]=t.split("/"); const w={"4/4":"four-four: four beats in every bar, counted one, two, three, four","3/4":"three-four: three beats in every bar, counted one, two, three","2/4":"two-four: two beats in every bar","6/8":"six-eight: six eighth notes in every bar, felt as two beats of three","3/8":"three-eight: three eighth notes in every bar, felt as one beat of three"}[t]; return w || `${a}-${b}`; }
function keyWords(S){ const k=S.ks, d=S.def; const name= d.minor? (MINOR[((d.key%12)+12)%12]||"")+" minor" : (KEYNAME[((d.key%12)+12)%12]||"")+" major";
  if(k===0) return `There are no sharps or flats in the key signature, so the song is in ${name}.`;
  const list=[...(k>0?SH_ORD:FL_ORD)].slice(0,Math.abs(k)).map(L=>L+(k>0?" sharp":" flat"));
  return `The key signature has ${NUM[Math.abs(k)]} ${k>0?"sharp":"flat"}${Math.abs(k)>1?"s":""}: ${list.join(", ")}. So every ${[...(k>0?SH_ORD:FL_ORD)].slice(0,Math.abs(k)).join(" and every ")} is played ${k>0?"sharp":"flat"}. The song is in ${name}.`; }
function phraseTips(notes, first){ const t=[]; const ns=notes.filter(n=>n.p!==undefined);
  if(first && first.pickup) t.push("It starts with a pickup: a short first bar. Count the missing beats silently, then come in.");
  if(ns.some(n=>/\.$/.test(n.d)&&n.p!=="r")) t.push("Watch the dotted note: hold it for one and a half times its value.");
  if(ns.some(n=>n.tie)) t.push("There's a tie: play the note once, and hold it through both values.");
  if(ns.some(n=>n.p==="r")) t.push("There's a rest: stop the string and count the silence.");
  if(ns.some(n=>n.tri)) t.push("There's a triplet: three even notes in the time of two.");
  if(ns.some(n=>n.acc!==false && /[#bn]\d$/.test(n.p) && /[#b]|n/.test(n.p.slice(1,-1)))) { const x=ns.find(n=>n.acc!==false && /[#bn]/.test(n.p.slice(1,-1))); t.push(`Notice the ${spokenNote(x.p)}: an accidental, written in front of the note, lasting to the end of the bar.`); }
  if(ns.some(n=>n.d[0]==="s")) t.push("There are sixteenth notes here: four to a beat, so keep them even.");
  return t.slice(0,2).join(" "); }

export function songScript(id, bass=false){
  const def=SONGS.find(s=>s.id===id); const S=parseSong(def, bass); const time=def.time, tempo=def.tempo, clef=S.clef;
  const base={clef, key:S.ks, time, pickup:def.pickup||0}; const all=S.bars.flat();
  const M=(notes,label,x={})=>Object.assign({},base,{notes,label},x);
  // phrases: two bars each (a pickup bar joins the first phrase; very short bars join in fours)
  const short= ["3/8"].includes(time);
  const groups=[]; let i=0; const per= short? 4 : 2; if(def.pickup){ groups.push(S.bars.slice(0,1+per)); i=1+per; } while(i<S.bars.length){ groups.push(S.bars.slice(i,i+per)); i+=per; }
  let barNo= def.pickup? 0 : 1;
  const inst= bass? "bass4" : "acoustic";
  const distinct=[]; const seenP=new Set(); all.forEach(n=>{ if(n.p==="r"||seenP.has(n.p+"/"+n.s+"/"+n.f)) return; seenP.add(n.p+"/"+n.s+"/"+n.f); distinct.push(n); }); distinct.sort((a,b)=>a.m-b.m);
  const by= def.by.replace(/\(([^)]*)\)/,"$1").replace(/, public domain/,"");
  const scenes=[
    { label:"Welcome", shot:"wide", chord:null, steps:[
      { say:`${def.title}. ${by}. In this video we'll read the song on the ${bass?"bass clef ":""}staff, find every note on the ${bass?"bass":"guitar"}, and learn it phrase by phrase: note by note, then slowly, then at tempo. First, just listen.`,
        do:async a=>{ a.mus(M(all,def.title)); await a.sleep(1500); a.shot("both"); await a.playScore(all, tempo, {}); } } ]},
    { label:"Reading the signs", shot:"face", chord:null, steps:[
      { say:`Before you play, read the signs at the start of the staff. ${keyWords(S)}`, do:async a=>{ a.mus(M(S.bars.slice(0, def.pickup?3:2).flat(),"Key and time signature")); } },
      { say:`The time signature is ${timeWords(time)}.${def.pickup? " The first bar is a pickup, so the song starts before beat one." : ""} The tempo is about ${tempo} beats per minute.`,
        do:async a=>{ const n=S.bars.slice(0, def.pickup?3:2).flat(); a.mus(M(n,"Count it")); await a.sleep(800); await a.playScore(n.map(x=>Object.assign({},x,{sound:false})), Math.min(tempo,90), {click:"all"}); } } ]},
    { label:"The notes", shot:"fret", chord:null, steps:[
      { say:`This song uses ${NUM[distinct.length]||distinct.length} different notes. Here they are from low to high. For each one, see where it sits on the staff, and where your finger goes.`,
        do:async a=>{ await explainNotes(a, M(distinct.map(n=>Object.assign({},n,{d:"q",ch:undefined,tie:false,tri:false,acc:n.acc})), "Every note in the song", {time:"4/4", pickup:0}), clef); } } ]}
  ];
  groups.forEach((g,gi)=>{ const notes=g.flat(); const from=barNo, to=barNo+g.length-1; barNo=to+1;
    const label= from===to? `Bar ${from}` : from===0? `Pickup to bar ${to}` : `Bars ${from}–${to}`;
    const words= from===0? `The pickup and bars one to ${NUM[to]}.` : from===to? `Bar ${NUM[from]}.` : `Bars ${NUM[from]} to ${NUM[to]}.`;
    const tip=phraseTips(notes, gi===0? {pickup:def.pickup} : null);
    scenes.push({ label, shot:"fret", chord:null, steps:[
      { say:`${words}${tip? " "+tip : ""}`, do:async a=>{ await walk(a, M(notes, label, {pickup: gi===0? def.pickup||0 : 0}), Math.min(tempo,80), {tempo}); } } ]}); });
  scenes.push({ label:"The whole song", shot:"both", chord:null, steps:[
    { say:`Now the whole song at tempo. Follow the cursor on the staff, and watch the ${bass?"left hand":"fretting hand"}.`, do:async a=>{ a.mus(M(all,def.title)); a.readView(true,"both"); await a.sleep(600); await a.playScore(all, tempo, {click:true}); } } ]});
  scenes.push({ label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the song", text:`Open ${def.title} in play-along. Start with stage 1, listening, and work up to playing it at tempo. Continue when you're ready.` } },
    { say:`Well done. Practise one phrase at a time, and soon you'll play ${def.title} all the way through.` } ]});
  return { title: def.title+(bass?" (bass)":""), minutes: Math.max(5, Math.round(groups.length*1.3+4)), inst, scenes };
}
