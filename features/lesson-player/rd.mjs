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

/* show an example, explain it, then play it with the cursor */
export async function show(a, o, bpm=80, opts={}){ a.mus(o); if(opts.wait) await a.sleep(opts.wait); await a.playScore(o.notes, bpm, Object.assign({click:true},opts)); }
/* read-it-first: counts hidden, the learner reads, then the counts appear and it plays */
export async function readFirst(a, o, bpm=72, ms=5000, opts={}){ a.mus(Object.assign({},o,{notes:hideLabs(o.notes)})); await a.sleep(ms); a.mus(o); await a.sleep(600); await a.playScore(o.notes,bpm,Object.assign({click:true},opts)); }
