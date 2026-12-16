/* Shared helpers for lesson-video scripts: boards (chord boxes, staff, tips) and timing helpers.
   A script is { title, minutes, inst?, scenes:[{ label, shot, chord?, pip?, board?, end?, steps:[{ say?, do?(api), shot?, turn? }] }] }. */

/* chord box: frets[] low E → high e (-1 = muted, 0 = open), fingers[] same order */
export function chordBox(name, frets, fingers, hl=-1){
  const W=150, H=170, x0=30, y0=40, sw=18, fh=26; let s=`<svg viewBox="0 0 ${W} ${H}" width="150" role="img" aria-label="${name} chord diagram"><text x="${W/2}" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${name}</text>`;
  s+=`<rect x="${x0-1}" y="${y0-4}" width="${sw*5+2}" height="5" rx="1.5" fill="currentColor"/>`;
  for(let i=0;i<6;i++) s+=`<line x1="${x0+i*sw}" y1="${y0}" x2="${x0+i*sw}" y2="${y0+fh*4}" stroke="currentColor" stroke-opacity=".55" stroke-width="${1.6-i*0.15}"/>`;
  for(let f=1;f<=4;f++) s+=`<line x1="${x0}" y1="${y0+f*fh}" x2="${x0+sw*5}" y2="${y0+f*fh}" stroke="currentColor" stroke-opacity=".35"/>`;
  frets.forEach((f,i)=>{ const x=x0+i*sw; if(f<0) s+=`<text x="${x}" y="${y0-10}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">×</text>`; else if(f===0) s+=`<circle cx="${x}" cy="${y0-12}" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    else { const on=hl===i; s+=`<circle cx="${x}" cy="${y0+(f-0.5)*fh}" r="8.5" fill="${on?"#2f7be5":"currentColor"}"/><text x="${x}" y="${y0+(f-0.5)*fh+4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--lp-bg,#fff)">${fingers[i]||""}</text>`; } });
  return s+`</svg>`;
}
/* a small treble staff (guitar sounds an octave lower) with note heads at diatonic steps from E4 (bottom line = 0) */
export function staff(notes, label){
  const W=220, top=34, gap=9; let s=`<svg viewBox="0 0 ${W} 130" width="220" role="img" aria-label="${label}">`;
  for(let i=0;i<5;i++) s+=`<line x1="10" x2="${W-10}" y1="${top+i*gap}" y2="${top+i*gap}" stroke="currentColor" stroke-opacity=".6"/>`;
  s+=`<text x="12" y="${top+4*gap+6}" font-size="44" font-family="Noto Music, serif" fill="currentColor">𝄞</text><text x="22" y="${top+4*gap+22}" font-size="10" fill="currentColor">8</text>`;
  const yOf=st=>top+4*gap-st*gap/2;
  s+=`<g>`; notes.forEach((n,i)=>{ const y=yOf(n.st), x=78+i*0.01; if(n.st<=-2) for(let l=-2;l>=n.st;l-=2) s+=`<line x1="${x-11}" x2="${x+11}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`; s+=`<ellipse cx="${x+ (i%2? 13:0)}" cy="${y}" rx="6.4" ry="4.6" transform="rotate(-20 ${x+(i%2?13:0)} ${y})" fill="currentColor"/>`; });
  s+=`<line x1="${78+6}" x2="${78+6}" y1="${yOf(Math.max(...notes.map(n=>n.st)))}" y2="${yOf(Math.max(...notes.map(n=>n.st)))-32}" stroke="currentColor" stroke-width="1.3"/></g>`;
  return s+`</svg>`;
}
export const card=(...parts)=>`<div class="lp-cards">${parts.join("")}</div>`;
export const note=t=>`<p class="lp-note">${t}</p>`;

export const tips=(title, items)=>`<div class="lp-tips"><b>${title}</b><ul>${items.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;
export const four=async(a,bpm,from)=>{ for(let k=0;k<4;k++){ a.click(0,k===0); await a.strum(from,1); await a.sleep(a.beat(bpm)-160); } };
export const countIn=async(a,bpm)=>{ for(let k=0;k<4;k++){ a.click(0,k===0); await a.sleep(a.beat(bpm)); } };
export const EM_BOX=()=>chordBox("Em",[0,2,2,0,0,0],[0,2,3,0,0,0]);
export const AM_BOX=()=>chordBox("Am",[-1,0,2,2,1,0],[0,0,2,3,1,0]);
export const EM_STAFF=()=>staff([{st:-5,n:"E"},{st:-1,n:"B"},{st:2,n:"E"},{st:4,n:"G"},{st:6,n:"B"},{st:9,n:"E"}],"E minor notes on the staff");

/* ---------- notation: score({clef:"treble"|"bass", time:"4/4", key:0 (sharps +, flats -), notes:[{p:"E4", d:"q"|"h"|"w"|"e"|"s" (+"."), ...}], label})
   pitches are WRITTEN pitches (guitar and bass sound an octave lower); p:"r" is a rest. Each note gets data-n for the playing cursor. */
const LET={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
export function score(o){ const clef=o.clef||"treble", notes=o.notes||[], ts=(o.time||"4/4").split("/").map(Number), key=o.key||0;
  const gap=9, top=30, bottom=top+4*gap, ref= clef==="bass"? 2*7+4 : 4*7+2;   // bottom line: G2 (bass) or E4 (treble)
  const stepOf=p=>{ const m=/^([A-G])([#b♯♭n]?)(-?\d)$/.exec(p); return m? (+m[3])*7+LET[m[1]]-ref : 0; };
  const yOf=st=>bottom-st*gap/2; const D={w:4,h:2,q:1,e:0.5,s:0.25}; const beatsPerBar=ts[0]*(4/ts[1]);
  let x=48; let svg=""; const kx=[];
  // clef, key signature, time signature
  svg+= clef==="bass"? `<g fill="currentColor" stroke="currentColor"><circle cx="11" cy="${top+gap}" r="3.4" stroke="none"/><path d="M8.6 ${top+gap-1} C 8 ${top-4} 26 ${top-5} 25.5 ${top+gap*1.4} C 25 ${top+gap*2.8} 17 ${top+gap*3.6} 7 ${top+gap*4.2}" fill="none" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="${top+gap*0.5}" r="1.9" stroke="none"/><circle cx="31" cy="${top+gap*1.5}" r="1.9" stroke="none"/></g>` : `<text x="6" y="${bottom+7}" font-size="44" font-family="Noto Music, serif" fill="currentColor">𝄞</text>`;
  const SH=clef==="bass"? [6,3,7,4,1,5,2] : [8,5,9,6,3,7,4], FL=clef==="bass"? [2,5,1,4,0,3,-1] : [4,7,3,6,2,5,1];
  for(let k=0;k<Math.abs(key);k++){ const st= key>0? SH[k] : FL[k]; svg+=`<text x="${x+k*8}" y="${yOf(st)+5}" font-size="15" fill="currentColor">${key>0?"♯":"♭"}</text>`; }
  x+=Math.abs(key)*8+4; svg+=`<text x="${x}" y="${top+gap*1.6}" font-size="17" font-weight="800" fill="currentColor">${ts[0]}</text><text x="${x}" y="${top+gap*3.6}" font-size="17" font-weight="800" fill="currentColor">${ts[1]}</text>`; x+=20;
  let beat=0; notes.forEach((n,i)=>{ const d=(D[(n.d||"q")[0]]||1)*((n.d||"").includes(".")?1.5:1); const w=Math.max(24, 26*Math.sqrt(d)*1.1);
    if(n.p==="r"){ const g={w:"𝄻",h:"𝄼",q:"𝄽",e:"𝄾",s:"𝄿"}[(n.d||"q")[0]]; svg+=`<g data-n="${i}" class="lp-nt"><text x="${x}" y="${top+gap*2.6}" font-size="24" font-family="Noto Music, serif" fill="currentColor">${g}</text></g>`; }
    else { const st=stepOf(n.p), y=yOf(st), acc=(/^[A-G]([#b♯♭n])/.exec(n.p)||[])[1]; let g="";
      for(let l=-2;l>=st;l-=2) g+=`<line x1="${x-4}" x2="${x+14}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`; for(let l=10;l<=st;l+=2) g+=`<line x1="${x-4}" x2="${x+14}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`;
      if(acc && n.acc!==false) g+=`<text x="${x-13}" y="${y+5}" font-size="15" fill="currentColor">${/[#♯]/.test(acc)?"♯":/n/.test(acc)?"♮":"♭"}</text>`;
      const open=/[wh]/.test((n.d||"q")[0]); g+=`<ellipse cx="${x+5}" cy="${y}" rx="5.6" ry="4.2" transform="rotate(-20 ${x+5} ${y})" fill="${open?"none":"currentColor"}" stroke="currentColor" stroke-width="1.6"/>`;
      if((n.d||"q")[0]!=="w"){ const up=st<4; const sx=up? x+10.2 : x-0.2; g+=`<line x1="${sx}" x2="${sx}" y1="${y}" y2="${up? y-30 : y+30}" stroke="currentColor" stroke-width="1.3"/>`;
        if(/[es]/.test((n.d||"q")[0])){ const fy=up? y-30 : y+30; g+=`<path d="M${sx} ${fy} q 8 ${up?8:-8} 7 ${up?18:-18}" fill="none" stroke="currentColor" stroke-width="1.6"/>`; if(n.d[0]==="s") g+=`<path d="M${sx} ${fy+(up?7:-7)} q 8 ${up?8:-8} 7 ${up?18:-18}" fill="none" stroke="currentColor" stroke-width="1.6"/>`; } }
      if((n.d||"").includes(".")) g+=`<circle cx="${x+15}" cy="${y-(st%2===0?3:0)}" r="1.8" fill="currentColor"/>`;
      if(n.lab) g+=`<text x="${x+5}" y="${bottom+28}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".75">${n.lab}</text>`;
      svg+=`<g data-n="${i}" class="lp-nt">${g}</g>`; }
    x+=w; beat+=d; if(Math.abs(beat-beatsPerBar)<1e-6 || beat>beatsPerBar){ beat=0; if(i<notes.length-1){ svg+=`<line x1="${x-6}" x2="${x-6}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`; x+=4; } } });
  svg+=`<line x1="${x-6}" x2="${x-6}" y1="${top}" y2="${bottom}" stroke="currentColor"/><line x1="${x-3}" x2="${x-3}" y1="${top}" y2="${bottom}" stroke="currentColor" stroke-width="2.4"/>`;
  let lines=""; for(let k=0;k<5;k++) lines+=`<line x1="4" x2="${x-3}" y1="${top+k*gap}" y2="${top+k*gap}" stroke="currentColor" stroke-opacity=".6"/>`;
  return `<svg class="lp-score" viewBox="0 0 ${x+2} ${bottom+Math.max(0,-Math.min(0,...notes.filter(n=>n.p&&n.p!=="r").map(n=>stepOf(n.p)))-3)*gap/2+(notes.some(n=>n.lab)?36:24)}" width="100%" style="max-width:${Math.min(560,(x+2)*1.15)}px" role="img" aria-label="${o.label||"Music"}">${lines}${svg}</svg>`;
}
/* tab: six (or four) lines with fret numbers: tab(["6:0","5:2",...], strings) */
export function tab(cols, ns=6, label="TAB"){ const gap=11, top=14, w=Math.max(160, 30+cols.length*26); let s=`<svg class="lp-score" viewBox="0 0 ${w} ${top+gap*(ns-1)+14}" width="100%" style="max-width:${w*1.2}px" role="img" aria-label="${label}">`;
  for(let k=0;k<ns;k++) s+=`<line x1="4" x2="${w-4}" y1="${top+k*gap}" y2="${top+k*gap}" stroke="currentColor" stroke-opacity=".55"/>`; s+=`<text x="6" y="${top+gap*(ns-1)/2+4}" font-size="11" font-weight="800" fill="currentColor">TAB</text>`;
  cols.forEach((c,i)=>{ String(c).split(" ").forEach(nt=>{ const [st,f]=nt.split(":"); if(!f) return; const y=top+(+st-1)*gap; s+=`<g data-n="${i}" class="lp-nt"><rect x="${36+i*26-6}" y="${y-7}" width="${f.length*7+6}" height="13" fill="#fff"/><text x="${36+i*26}" y="${y+4}" font-size="12" font-weight="800" fill="currentColor">${f}</text></g>`; }); });
  return s+`</svg>`; }
export const fig=(a,id,label)=>`<figure>${a.art(id,{w:62,h:170})}<span>${label}</span></figure>`;

/* ---------- scale fingerings used across lessons: [string, fret, finger] ---------- */
export const SC={
  Gmaj2:[[6,3,2],[6,5,4],[5,2,1],[5,3,2],[5,5,4],[4,2,1],[4,4,3],[4,5,4],[3,2,1],[3,4,3],[3,5,4],[2,3,2],[2,5,4],[1,2,1],[1,3,2]],
  Cmaj5:[[5,3,2],[5,5,4],[4,2,1],[4,3,2],[4,5,4],[3,2,1],[3,4,3],[3,5,4],[2,3,2],[2,5,4],[2,6,4]].slice(0,10),
  Amin5:[[6,5,1],[6,7,3],[6,8,4],[5,5,1],[5,7,3],[5,8,4],[4,5,1],[4,7,3],[3,4,1],[3,5,2],[3,7,4],[2,5,1],[2,6,2],[2,8,4],[1,5,1],[1,7,3],[1,8,4]],
  Apent1:[[6,5,1],[6,8,4],[5,5,1],[5,7,3],[4,5,1],[4,7,3],[3,5,1],[3,7,3],[2,5,1],[2,8,4],[1,5,1],[1,8,4]],
  Ablues1:[[6,5,1],[6,8,4],[5,5,1],[5,6,2],[5,7,3],[4,5,1],[4,7,3],[3,5,1],[3,7,3],[3,8,4],[2,5,1],[2,8,4],[1,5,1],[1,8,4]],
  Am3nps:[[6,5,1],[6,7,3],[6,8,4],[5,5,1],[5,7,3],[5,8,4],[4,5,1],[4,7,2],[4,9,4],[3,5,1],[3,7,2],[3,9,4],[2,6,1],[2,8,2],[2,10,4],[1,7,1],[1,8,2],[1,10,4]],
  Cmaj1:[[5,3,3],[4,0],[4,2,2],[4,3,3],[3,0],[3,2,2],[2,0],[2,1,1]]
};
export const down=arr=>arr.slice().reverse();

/* ---------- chord shapes [frets 6→1, fingers] and a progression helper ---------- */
export const CHD={
  C:[[-1,3,2,0,1,0],[0,3,2,0,1,0]], G:[[3,2,0,0,0,3],[2,1,0,0,0,3]], D:[[-1,-1,0,2,3,2],[0,0,0,1,3,2]],
  A:[[-1,0,2,2,2,0],[0,0,1,2,3,0]], E:[[0,2,2,1,0,0],[0,2,3,1,0,0]], Em:[[0,2,2,0,0,0],[0,2,3,0,0,0]],
  Am:[[-1,0,2,2,1,0],[0,0,2,3,1,0]], Dm:[[-1,-1,0,2,3,1],[0,0,0,2,3,1]], F:[[1,3,3,2,1,1],[1,3,4,2,1,1]],
  Bm:[[-1,2,4,4,3,2],[0,1,3,4,2,1]], Bb:[[-1,1,3,3,3,1],[0,1,2,3,4,1]], Fm:[[1,3,3,1,1,1],[1,3,4,1,1,1]],
  G7:[[3,2,0,0,0,1],[3,2,0,0,0,1]], C7:[[-1,3,2,3,1,0],[0,3,2,4,1,0]], D7:[[-1,-1,0,2,1,2],[0,0,0,2,1,3]],
  A7:[[-1,0,2,0,2,0],[0,0,2,0,3,0]], E7:[[0,2,0,1,0,0],[0,2,0,1,0,0]], B7:[[-1,2,1,2,0,2],[0,2,1,3,0,4]],
  Cmaj7:[[-1,3,2,0,0,0],[0,3,2,0,0,0]], Fmaj7:[[-1,-1,3,2,1,0],[0,0,3,2,1,0]], Am7:[[-1,0,2,0,1,0],[0,0,2,0,1,0]],
  Em7:[[0,2,0,0,0,0],[0,2,0,0,0,0]], Dm7:[[-1,-1,0,2,1,1],[0,0,0,2,1,1]], Dsus2:[[-1,-1,0,2,3,0],[0,0,0,1,3,0]],
  Dsus4:[[-1,-1,0,2,3,3],[0,0,0,1,3,4]], Asus2:[[-1,0,2,2,0,0],[0,0,1,2,0,0]], Asus4:[[-1,0,2,2,3,0],[0,0,1,2,3,0]],
  Cadd9:[[-1,3,2,0,3,0],[0,2,1,0,3,0]], Gsus4:[[3,3,0,0,1,3],[2,3,0,0,1,4]],
  "G/B":[[-1,2,0,0,0,3],[0,1,0,0,0,3]], "C/E":[[0,3,2,0,1,0],[0,3,2,0,1,0]],
  Gm:[[3,5,5,3,3,3],[1,3,4,1,1,1]], Cm:[[-1,3,5,5,4,3],[0,1,3,4,2,1]], Ab:[[4,6,6,5,4,4],[1,3,4,2,1,1]],
  Gmaj7j:[[3,-1,4,4,3,-1],[2,0,3,4,1,0]], Dm7j:[[-1,5,7,5,6,-1],[0,1,3,1,2,0]], G7j:[[3,-1,3,4,3,-1],[2,0,3,4,1,0]], Cmaj7j:[[-1,3,5,4,5,-1],[0,1,3,2,4,0]]
};
export async function prog(a, names, opts={}){
  const reps=opts.strums||2, gap=opts.gap||500;
  for(const n of names){ const c=CHD[n]; if(!c) continue; await a.shape(c[0],c[1],opts.ms||450); for(let r=0;r<reps;r++){ await a.chordStrum(); await a.sleep(gap); } }
}

/* ---------- public-domain melodies with first-position fingering ---------- */
const POS={G4:[3,0],A4:[3,2,2],B4:[2,0],C5:[2,1,1],D5:[2,3,3],E5:[1,0],"F#5":[1,2,2],F5:[1,1,1],G5:[1,3,3],D4:[4,0],E4:[4,2,2],F4:[4,3,3],"F#4":[4,4,4],C4:[5,3,3],B3:[5,2,2],A3:[5,0]};
export const N=(p,d="q",x={})=>{ const P=POS[p]||[null]; return Object.assign({p,d,s:P[0],f:P[1],fi:P[2]},x); };
export const ODE1=[N("E5"),N("E5"),N("F5"),N("G5"),N("G5"),N("F5"),N("E5"),N("D5"),N("C5"),N("C5"),N("D5"),N("E5"),N("E5","q."),N("D5","e"),N("D5","h")];
export const MIN1=[N("D5"),N("G4","e"),N("A4","e"),N("B4","e"),N("C5","e"),N("D5"),N("G4"),N("G4"),N("E5"),N("C5","e"),N("D5","e"),N("E5","e"),N("F#5","e",{acc:false}),N("G5"),N("G4"),N("G4")];
export const MIN2=[N("C5"),N("D5","e"),N("C5","e"),N("B4","e"),N("A4","e"),N("B4"),N("C5","e"),N("B4","e"),N("A4","e"),N("G4","e"),N("F#4","q",{acc:false}),N("G4","e"),N("A4","e"),N("B4","e"),N("G4","e"),N("A4","h.")];
export const TWINKLE=[N("C4"),N("C4"),N("G4"),N("G4"),N("A4"),N("A4"),N("G4","h"),N("F4"),N("F4"),N("E4"),N("E4"),N("D4"),N("D4"),N("C4","h")];

/* ---------- short demo phrases that adapt to guitar or bass (tone lessons) ---------- */
export const TONE={
  chord: async a=>{ if(a.bass){ await a.seq([[3,0],[2,2,1],[1,2,1],[2,2,1]],120,0); return; } await a.shape([0,2,2,1,0,0],[0,2,3,1,0,0],250); await a.chordStrum(); await a.sleep(900); await a.chordStrum(); await a.sleep(900); await a.clear(200); },
  riff: async a=>{ if(a.bass){ await a.seq([[4,0],[4,0],[4,3,4],[4,5,1],[3,0],[4,3,4]],150,0); return; }
    for(const f of [0,0,3,5,0,3]){ if(f) await a.shape([f,f+2,f+2,-1,-1,-1],[1,3,4,0,0,0],100); else await a.shape([0,2,2,-1,-1,-1],[0,1,2,0,0,0],100); await a.strum(6,4,true); await a.sleep(220); } await a.clear(200); },
  lead: async a=>{ if(a.bass){ await a.seq([[2,5,1],[2,7,3],[1,5,1],[1,7,3],[1,9,4]],150,4); return; } await a.seq([[3,5,1],[3,7,3],[2,5,1],[2,8,4],[1,5,1]],150,4); await a.bend(1,8,2,3,true); },
  note: async a=>{ if(a.bass){ await a.seq([[2,7,3]],60,6); return; } await a.seq([[2,8,3]],60,6); await a.vibrato(2,8,3,0.3,1200); }
};

/* ---------- bass: written pitches (bass clef) with first-position fingering ---------- */
const BPOS={B1:[5,0],C2:[5,1,1],"C#2":[5,2,2],D2:[5,3,4],E2:[4,0],F2:[4,1,1],"F#2":[4,2,2],G2:[4,3,4],"G#2":[4,4,4],A2:[3,0],"Bb2":[3,1,1],B2:[3,2,2],C3:[3,3,4],"C#3":[3,4,4],D3:[2,0],"Eb3":[2,1,1],E3:[2,2,2],F3:[2,3,4],"F#3":[2,4,4],G3:[1,0],"G#3":[1,1,1],A3:[1,2,2],"Bb3":[1,3,4],B3:[1,4,4],C4:[1,5,4]};
export const NB=(p,d="q",x={})=>{ const P=BPOS[p]||[null]; return Object.assign({p,d,s:P[0],f:P[1],fi:P[2]},x); };
export const bscore=o=>score(Object.assign({clef:"bass"},o));
/* a bar of bass notes on [string,fret,finger] at bpm, n per beat */
export async function bline(a, notes, bpm=90, perBeat=1, pos=0){ await a.seq(notes, bpm*perBeat, pos); }
/* bass scale boxes [string, fret, finger] (4-string numbering: 4=E 3=A 2=D 1=G) */
export const BSC={
  Cmaj:[[3,3,2],[3,5,4],[2,2,1],[2,3,2],[2,5,4],[1,2,1],[1,4,3],[1,5,4]],
  Amin:[[4,5,1],[4,7,3],[4,8,4],[3,5,1],[3,7,3],[3,8,4],[2,5,1],[2,7,3]],
  Ador:[[4,5,1],[4,7,3],[4,8,4],[3,5,1],[3,7,3],[2,4,1],[2,5,1],[2,7,3]],
  Apent:[[4,5,1],[4,8,4],[3,5,1],[3,7,3],[2,5,1],[2,7,3],[1,5,1],[1,7,3]],
  Ablues:[[4,5,1],[4,8,4],[3,5,1],[3,6,2],[3,7,3],[2,5,1],[2,7,3],[1,5,1]]
};
