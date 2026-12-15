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
