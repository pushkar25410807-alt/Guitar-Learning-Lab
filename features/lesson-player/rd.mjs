/* Helpers for the staff-reading videos: notes with first-position guitar or bass fingering, counts, and "read it first" pauses. */
import { durOf } from "./notation.mjs";

/* guitar first position (written pitch → string, fret, finger) */
const GP={E3:[6,0],F3:[6,1,1],"F#3":[6,2,2],G3:[6,3,3],"G#3":[6,4,4],A3:[5,0],Bb3:[5,1,1],B3:[5,2,2],C4:[5,3,3],"C#4":[5,4,4],D4:[4,0],Eb4:[4,1,1],"D#4":[4,1,1],E4:[4,2,2],F4:[4,3,3],"F#4":[4,4,4],
  G4:[3,0],"G#4":[3,1,1],Ab4:[3,1,1],A4:[3,2,2],Bb4:[3,3,3],B4:[2,0],C5:[2,1,1],"C#5":[2,2,2],D5:[2,3,3],Eb5:[2,4,4],"D#5":[2,4,4],E5:[1,0],F5:[1,1,1],"F#5":[1,2,2],G5:[1,3,3],"G#5":[1,4,4],A5:[1,5,4]};
/* bass first position (written pitch, bass clef) */
const BP={B1:[5,0],C2:[5,1,1],D2:[5,3,4],E2:[4,0],F2:[4,1,1],"F#2":[4,2,2],G2:[4,3,4],"G#2":[4,4,4],A2:[3,0],Bb2:[3,1,1],B2:[3,2,2],C3:[3,3,4],"C#3":[3,4,4],D3:[2,0],Eb3:[2,1,1],E3:[2,2,2],F3:[2,3,4],"F#3":[2,4,4],G3:[1,0],"G#3":[1,1,1],A3:[1,2,2],Bb3:[1,3,4],B3:[1,4,4],C4:[1,5,4]};
const clean=p=>p.replace("♯","#").replace("♭","b");
const mk=T=>(p,d="q",x={})=>{ const o=Object.assign({p,d},x); if(typeof p==="string" && p!=="r"){ const P=T[clean(p)]; if(P){ o.s=o.s??P[0]; o.f=o.f??P[1]; if(P[2]) o.fi=o.fi??P[2]; } } return o; };
export const G=mk(GP), B=mk(BP);
/* shorthand: "C5q D5e E5e F5h r:q" → notes */
export const seq=(str, T=G, extra={})=>str.trim().split(/\s+/).map(t=>{ const m=/^(r|[A-G][#b]?\d)(w|h|q|e|s)?(\.{0,2})$/.exec(t.replace(/^r:/,"r")); if(!m) throw new Error("bad note "+t); return T(m[1], (m[2]||"q")+m[3], Object.assign({},extra)); });
export const Gs=(str,x)=>seq(str,G,x), Bs=(str,x)=>seq(str,B,x);

/* write the counts under the notes: 1 e & a … (or 1 2 3 for compound/triplets) */
export function counts(notes, opts={}){ const per=opts.beat||1; let pos=0; const sub=["","e","&","a"];
  return notes.map(n=>{ if(n.p===undefined) return n; const b=Math.floor(pos/per+1e-6)%(opts.beats||4)+1, frac=(pos/per)-Math.floor(pos/per+1e-6); let lab;
    if(n.tri){ const k=Math.round(frac*3)%3; lab= k===0? String(b) : k===1? "trip" : "let"; }
    else { const k=Math.round(frac*4)%4; lab= k===0? String(b) : sub[k]; }
    if(opts.eighths){ lab=String(Math.round(pos*2)% (opts.beats||6) +1); }
    pos+=durOf(n); return Object.assign({},n,{lab}); }); }
export const noLabs=notes=>notes.map(n=>{ const c=Object.assign({},n); delete c.lab; delete c.lab2; return c; });
export const hideLabs=notes=>notes.map(n=>n.p!==undefined && n.lab? Object.assign({},n,{lab:"?"}) : n);

/* ---------- naming a note: where it sits on the staff, and where it is played ---------- */
const LETI={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
export const stepOf=(p,clef="treble")=>{ const m=/^([A-G])([#b♯♭n]{0,2})(-?\d)$/.exec(p); if(!m) return 0; const ref= clef==="bass"? 2*7+4 : 4*7+2; return (+m[3])*7+LETI[m[1]]-ref; };
const ORD=["first","second","third","fourth","fifth","sixth"];
export function placeOf(st){ const L=["bottom line","first space","second line","second space","middle line","third space","fourth line","top space","top line"];
  if(st>=0 && st<=8) return L[st];
  if(st===9) return "the space above the staff"; if(st===-1) return "the space below the staff";
  if(st>9){ const k=st-8; return k%2===0? `the ${ORD[k/2-1]} ledger line above` : `above the ${ORD[(k-1)/2-1]} ledger line`; }
  const k=-st; return k%2===0? `the ${ORD[k/2-1]} ledger line below` : `below the ${ORD[(k-1)/2-1]} ledger line`; }
const shortPlace=st=>{ const S=["bottom line","1st space","2nd line","2nd space","middle line","3rd space","4th line","top space","top line"]; if(st>=0&&st<=8) return S[st]; if(st===9) return "space above"; if(st===-1) return "space below"; return st>9? `${Math.floor((st-8)/2)} ledger line${st>11?"s":""} above` : `${Math.floor(-st/2)} ledger line${st<-3?"s":""} below`; };
export function nameOf(p){ const m=/^([A-G])([#b♯♭n]{0,2})/.exec(p); if(!m) return p; const a=m[2]; return m[1]+(a==="#"||a==="♯"?" sharp": a==="b"||a==="♭"?" flat": a==="n"?" natural":""); }
const GSTR=["first string, high E","second string, B","third string, G","fourth string, D","fifth string, A","sixth string, low E"], BSTR=["G string","D string","A string","E string","low B string"];
export function phraseFor(n, clef="treble"){ const p=[].concat(n.p)[0]; if(!p||p==="r") return null; const st=stepOf(p,clef); const nm=nameOf(p);
  let where=""; if(n.s){ const str= clef==="bass"? BSTR[n.s-1] : GSTR[n.s-1]; where= n.f>0? `${str[0].toUpperCase()+str.slice(1)}, fret ${n.f}${n.fi? ", finger "+n.fi : ""}.` : `${str[0].toUpperCase()+str.slice(1)}, open.`; }
  const pl=placeOf(st); return `${nm}. ${pl[0].toUpperCase()+pl.slice(1)}. ${where}`.trim(); }
export function captionFor(n, clef="treble"){ const p=[].concat(n.p)[0]; if(!p||p==="r") return ""; const st=stepOf(p,clef); const nm=nameOf(p).replace(" sharp","♯").replace(" flat","♭").replace(" natural","♮");
  const where= n.s? (n.f>0? ` · string ${n.s}, fret ${n.f}` : ` · string ${n.s}, open`) : ""; return `${nm} · ${shortPlace(st)}${where}`; }
export const SLOW="Now slowly, the whole example.", TEMPO="And now at tempo.", READ="Let's read it note by note.";

/* which examples get the note-by-note walk-through: melodies with string and fret for each note */
const seen=new WeakMap();
const walkable=(o,opts)=>{ if(opts.walk===false || o.clef==="perc") return false; const ns=(o.notes||[]).filter(n=>n.p!==undefined && n.p!=="r" && !n.drum && !n.head); if(ns.length<2) return false;
  if(!ns.every(n=>n.s)) return false; return new Set(ns.map(n=>[].concat(n.p).join())).size>=2; };
export async function walk(a, o, bpm=80, opts={}){ const clef=o.clef||"treble"; let done=seen.get(a); if(!done){ done=new Set(); seen.set(a,done); }
  a.mus(o); a.readView(true); await a.sleep(500);
  const notes=o.notes; let intro=false;
  for(let i=0;i<notes.length;i++){ const n=notes[i]; if(n.p===undefined || n.p==="r" || [].concat(n.p).length>1) continue; const ph=phraseFor(n,clef); if(!ph) continue;
    a.hl(i); a.cap(captionFor(n,clef));
    if(!done.has(ph)){ if(!intro){ intro=true; await a.say(READ); } done.add(ph); await a.say(ph); await a.playNote(n, 450); }
    else await a.playNote(n, 380); }
  a.cap(""); const slow=Math.round(Math.min(bpm*0.8, 66)), fast= opts.tempo || Math.min(132, Math.max(bpm, 96));
  await a.say(SLOW); await a.playScore(notes, slow, Object.assign({click:true},opts));
  a.shot("both"); await a.say(TEMPO); await a.playScore(notes, fast, Object.assign({},opts,{click:false}));
  a.readView(true, "read"); }
/* show an example, explain it, then play it with the cursor (melodies get the note-by-note walk-through first) */
export async function show(a, o, bpm=80, opts={}){ if(walkable(o,opts)){ if(opts.wait){ a.mus(o); await a.sleep(opts.wait); } return walk(a,o,bpm,opts); }
  a.mus(o); if(opts.wait) await a.sleep(opts.wait); await a.playScore(o.notes, bpm, Object.assign({click:true},opts)); }
/* read-it-first: counts hidden, the learner reads, then the counts appear and it plays */
export async function readFirst(a, o, bpm=72, ms=5000, opts={}){ a.mus(Object.assign({},o,{notes:hideLabs(o.notes)})); await a.sleep(ms); if(walkable(o,opts)) return walk(a,o,bpm,opts); a.mus(o); await a.sleep(600); await a.playScore(o.notes,bpm,Object.assign({click:true},opts)); }
/* name every note of a set: highlight it, say where it sits and where it's played, and play it */
export async function explainNotes(a, o, clef="treble"){ let done=seen.get(a); if(!done){ done=new Set(); seen.set(a,done); }
  a.mus(o); a.readView(true); await a.sleep(500);
  for(let i=0;i<o.notes.length;i++){ const n=o.notes[i]; if(n.p===undefined||n.p==="r") continue; const ph=phraseFor(n,clef); a.hl(i); a.cap(captionFor(n,clef)); if(ph){ done.add(ph); await a.say(ph); } await a.playNote(n, 500); }
  a.cap(""); }
