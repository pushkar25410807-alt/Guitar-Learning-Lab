/* Full staff notation for lesson videos: wraps onto several lines and draws every mark the reading chapters teach.

   mus({ clef:"treble"|"bass", key:±n, time:"4/4", pickup:beats, perLine:bars, tab:true, label, notes:[...] })

   A note:  { p:"E4" | ["C4","E4","G4"] | "r", d:"w"|"h"|"q"|"e"|"s" plus "." or ".." for dots,
              tri:true (triplet member), tie:true (tied to the next note), sl:"(" | ")" (slur start and end),
              art:"." staccato | ">" accent | "-" tenuto | "^" marcato | "f" fermata, orn:"tr"|"mord"|"turn",
              gr:"D5" (grace note), dyn:"p"…, hp:"<"|">"|"end" (hairpin), ch:"G7" (chord symbol), lab, lab2 (text rows below),
              fing:"2", str:3, tech:"H", pos:"V", oct:"8va"|"end", low:{p,d,s,f} (second voice, stems down),
              s,f or sf:[[s,f],…] for TAB, acc:false (accidental hidden by the key), up:true|false (stem) }
   A marker: { bar:"|:"|":|"|":|:"|"||"|"|." }, { volta:"1."|"2."|"end" }, { mark:"A" }, { segno:true }, { coda:true },
             { text:"D.S. al Coda" , ds:true } , { tocoda:true }, { dc:true }, { fine:true }, { mrest:4 }.
   Every drawn note gets data-n = its index, which playScore uses to light it as it plays. */

const LET={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
const DUR={w:4,h:2,q:1,e:0.5,s:0.25};
export const durOf=n=>{ const d=n.d||"q"; let v=DUR[d[0]]||1; const dots=(d.match(/\./g)||[]).length; if(dots===1) v*=1.5; if(dots===2) v*=1.75; if(n.tri) v*=2/3; return v; };
const FONT="Noto Music, Apple Symbols, Bravura, serif";
const isNote=n=>n && n.p!==undefined;

export function mus(o){
  const clef=o.clef||"treble", key=o.key||0, ts=(o.time||"4/4").split("/").map(Number), items=o.notes||[];
  const barBeats=ts[0]*(4/ts[1]), compound=ts[1]===8 && ts[0]%3===0, grp=compound? 1.5 : 1;
  const gap=9, ref= clef==="bass"? 2*7+4 : 4*7+2, NSTR= o.strings || (clef==="bass"? 4 : 6);
  const stepOf=p=>{ const m=/^([A-G])([#b♯♭n]{0,2})(-?\d)$/.exec(p); return m? (+m[3])*7+LET[m[1]]-ref : 4; };
  const accOf=p=>{ const m=/^[A-G]([#b♯♭n]{0,2})/.exec(p); const a=m&&m[1]; if(!a) return ""; return a==="##"?"𝄪":a==="bb"?"♭♭":/[#♯]/.test(a)?"♯":/n/.test(a)?"♮":"♭"; };
  const W=o.width||310;
  const posOf={}, lowHead={}, dynYOf={}, topOf={}, beamInfo={};

  /* 1. split into bars */
  const bars=[]; let cur={items:[], beats:0, left:"", right:"", top:[], pick:false}; let first=true;
  const close=()=>{ bars.push(cur); cur={items:[], beats:0, left:"", right:"", top:[], pick:false}; };
  const lastBar=()=> cur.items.length? cur : (bars[bars.length-1]||cur);
  items.forEach((n,i)=>{
    if(isNote(n)){ cur.items.push(i); cur.beats+=durOf(n); const full= first && o.pickup ? o.pickup : barBeats;
      if(cur.beats>=full-1e-6){ if(first&&o.pickup) cur.pick=true; first=false; close(); } return; }
    if(n.bar){ if(n.bar==="|:"){ cur.left="|:"; } else if(n.bar===":|:"){ lastBar().right=":|"; cur.left="|:"; } else { lastBar().right=n.bar; } return; }
    if(n.volta){ if(n.volta==="end") lastBar().voltaEnd=true; else cur.volta=n.volta; return; }
    if(n.mrest){ if(cur.items.length) close(); cur.mrest=n.mrest; close(); first=false; return; }
    if(n.mark||n.segno||n.coda) { cur.top.push(n); return; }
    if(n.text||n.tocoda||n.fine||n.dc||n.ds){ lastBar().endText=(lastBar().endText||[]).concat([n.text|| (n.tocoda?"To Coda ⊕": n.fine?"Fine": n.dc?"D.C.": "D.S.")]); return; }
  });
  if(cur.items.length||cur.left||cur.mrest) close();

  /* 2. widths, then pack bars into lines */
  const nw=n=>{ const d=durOf(n); let w=11+13*Math.sqrt(Math.min(d,2.5)); if(n.tri) w=Math.max(w,20); if(n.lab&&n.lab.length>2) w=Math.max(w,n.lab.length*6+6); if(n.tech&&n.tech.length>2) w=Math.max(w,n.tech.length*6+8); if(n.ch&&n.ch.length>2) w=Math.max(w,n.ch.length*7+6); const ps=[].concat(n.p);
    if(ps.some(p=>p!=="r"&&accOf(p)&&n.acc!==false)) w+=9; if(n.gr) w+=12; if(n.low&&accOf(n.low.p||"")) w+=6; return w; };
  bars.forEach(b=>{ b.w= b.mrest? 70 : b.items.reduce((s,i)=>s+nw(items[i]),0)+ (b.left?16:0) + 12; });
  const head=k=> 30+Math.abs(key)*8+ (k===0? 22:4);
  const lines=[]; let ln=[], lw=0;
  bars.forEach(b=>{ const hw=head(lines.length); if(ln.length && (lw+b.w+hw>W || (o.perLine && ln.length>=o.perLine))){ lines.push(ln); ln=[]; lw=0; } ln.push(b); lw+=b.w; });
  if(ln.length) lines.push(ln);

  /* 3. draw */
  const hasTab=!!o.tab, staffH=4*gap;
  const allSteps=[]; items.forEach(n=>{ if(!isNote(n)) return; [].concat(n.p).forEach(p=>{ if(p!=="r") allSteps.push(stepOf(p)); }); if(n.low&&n.low.p&&n.low.p!=="r") allSteps.push(stepOf(n.low.p)-6); if(n.gr) allSteps.push(stepOf(n.gr)); });
  const maxStep=Math.max(8,...allSteps), minStep=Math.min(0,...allSteps); const hiX=Math.max(0,maxStep-9)*gap/2;
  const marksAbove= items.some(n=>n.ch||n.tech||n.fing!==undefined||n.str||n.pos||n.orn||n.art==="f"||n.mark||n.segno||n.coda||n.volta||n.oct||n.tocoda);
  const hasCh=items.some(n=>n.ch), hasMk=items.some(n=>n.mark);
  const above=26+hiX+(marksAbove?14:0)+(hasCh&&hasMk?14:0), belowStaff= 8+Math.max(0,-minStep)*gap/2 + 14, tabH= hasTab? (NSTR-1)*10+24 : 0, labH= items.some(n=>n.lab2)? 30 : items.some(n=>n.lab)? 18 : 0;
  const LH= above+staffH+belowStaff+tabH+labH+ (items.some(n=>n.dyn||n.hp)?14:0);
  let svg=""; const heads={}, stemDir={}, sysOf={}, xs={};
  let y0=0; let lineEnd={};
  lines.forEach((line,li)=>{
    const top=y0+above, bottom=top+staffH, yOf=st=>bottom-st*gap/2;
    const dynY=bottom+ (items.some(n=>n.dyn||n.hp)? 30 : 0) + 4, tabTop=bottom+belowStaff+ (items.some(n=>n.dyn||n.hp)?14:0), labY=tabTop+tabH+12;
    // clef, key, time
    svg+= clef==="perc"? `<rect x="14" y="${top+gap}" width="3.5" height="${gap*2}" fill="currentColor"/><rect x="21" y="${top+gap}" width="3.5" height="${gap*2}" fill="currentColor"/>` : clef==="bass"? `<g fill="currentColor" stroke="currentColor"><circle cx="11" cy="${top+gap}" r="3.4" stroke="none"/><path d="M8.6 ${top+gap-1} C 8 ${top-4} 26 ${top-5} 25.5 ${top+gap*1.4} C 25 ${top+gap*2.8} 17 ${top+gap*3.6} 7 ${top+gap*4.2}" fill="none" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="${top+gap*0.5}" r="1.9" stroke="none"/><circle cx="31" cy="${top+gap*1.5}" r="1.9" stroke="none"/></g>` : `<text x="6" y="${bottom+7}" font-size="44" font-family="${FONT}" fill="currentColor">𝄞</text>`;
    const SH=clef==="bass"? [6,3,7,4,1,5,2] : [8,5,9,6,3,7,4], FL=clef==="bass"? [2,5,1,4,0,3,-1] : [4,7,3,6,2,5,1];
    let x= (clef==="bass"||o.even)? 40 : 32; for(let k=0;k<Math.abs(key);k++){ const st= key>0? SH[k] : FL[k]; svg+=`<text x="${x+k*8}" y="${yOf(st)+5}" font-size="15" fill="currentColor">${key>0?"♯":"♭"}</text>`; }
    x+=Math.abs(key)*8+4;
    if(li===0){ svg+=`<text x="${x}" y="${top+gap*1.6}" font-size="17" font-weight="800" fill="currentColor">${ts[0]}</text><text x="${x}" y="${top+gap*3.6}" font-size="17" font-weight="800" fill="currentColor">${ts[1]}</text>`; x+=22; }
    if(hasTab){ for(let k=0;k<NSTR;k++) svg+=`<line x1="4" y1="${tabTop+k*10}" y2="${tabTop+k*10}" x2="__END${li}__" stroke="currentColor" stroke-opacity=".5"/>`;
      ["T","A","B"].forEach((c,k)=>svg+=`<text x="10" y="${tabTop+ (NSTR-1)*10/2 -8 +k*9}" font-size="9" font-weight="800" fill="currentColor">${c}</text>`); }
    // stretch bars to fill the line (except the last, short line)
    const natural=line.reduce((s,b)=>s+b.w,0), room=W-x-4, last=li===lines.length-1, k= (!last || natural>room*0.7)? Math.max(1, room/natural) : 1;
    line.forEach((b,bi)=>{
      const kk= o.even? (room/line.length)/b.w : k;
      const bx=x;
      if(b.left==="|:"){ svg+=bl(x,top,bottom,"|:"); x+=16; }
      b.top.forEach((m,mi)=>{ const my=top-31-hiX-(hasCh?14:0); if(m.mark) svg+=`<rect x="${bx-2}" y="${my}" width="16" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="${bx+6}" y="${my+12}" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">${m.mark}</text>`;
        if(m.segno) svg+=`<text x="${bx+ (b.top.some(t=>t.mark)?20:0)}" y="${top-22-hiX}" font-size="18" font-family="${FONT}" fill="currentColor">𝄋</text>`;
        if(m.coda){ const cx=bx+6+(b.top.some(t=>t.mark)?20:0), cy=top-26-hiX; svg+=`<ellipse cx="${cx}" cy="${cy}" rx="6" ry="7.5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${cx-10}" x2="${cx+10}" y1="${cy}" y2="${cy}" stroke="currentColor" stroke-width="1.5"/><line x1="${cx}" x2="${cx}" y1="${cy-11}" y2="${cy+11}" stroke="currentColor" stroke-width="1.5"/>`; } });
      if(b.mrest){ const mx=x+8, w2=b.w*kk-22; svg+=`<rect x="${mx}" y="${top+gap*1.6}" width="${w2}" height="${gap*0.8}" fill="currentColor"/><line x1="${mx}" x2="${mx}" y1="${top+gap}" y2="${top+gap*3}" stroke="currentColor" stroke-width="1.5"/><line x1="${mx+w2}" x2="${mx+w2}" y1="${top+gap}" y2="${top+gap*3}" stroke="currentColor" stroke-width="1.5"/><text x="${mx+w2/2}" y="${top-6}" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${b.mrest}</text>`; x+=b.w*kk; }
      b.items.forEach(i=>{ const n=items[i]; const w=nw(n)*kk; let nx=x+ (n.gr?12:0) + ([].concat(n.p).some(p=>p!=="r"&&accOf(p)&&n.acc!==false)? 9:0);
        xs[i]=nx; sysOf[i]=li; drawNote(i,n,nx,top,bottom,yOf,dynY,tabTop,labY); x+=w; });
      if(!b.mrest) x+=6;
      const style= b.right || (li===lines.length-1 && bi===line.length-1 ? "|." : "|");
      svg+=bl(x-4,top,bottom,style); if(hasTab) svg+=`<line x1="${x-4}" x2="${x-4}" y1="${tabTop}" y2="${tabTop+(NSTR-1)*10}" stroke="currentColor" stroke-opacity=".6"/>`;
      if(b.volta){ b._vx=bx; } if(b.volta||b._open){ }
      if(b.endText){ const up=b.endText.filter(t=>/Coda|Fine/.test(t)&&!/D\.[SC]\./.test(t)), dn=b.endText.filter(t=>!up.includes(t));
        if(up.length) svg+=`<text x="${x-6}" y="${top-8-hiX}" text-anchor="end" font-size="10.5" font-style="italic" font-weight="800" fill="currentColor">${up.join(" · ")}</text>`;
        if(dn.length) svg+=`<text x="${x-6}" y="${bottom+18+Math.max(0,-minStep)*gap/2+(items.some(n=>n.dyn||n.hp)?16:0)}" text-anchor="end" font-size="10.5" font-style="italic" font-weight="800" fill="currentColor">${dn.join(" · ")}</text>`; }
      b._x0=bx; b._x1=x-4; b._line=li; b._top=top;
      x+=4;
    });
    svg=svg.replaceAll(`__END${li}__`, String(x-8));
    for(let k2=0;k2<5;k2++) svg+=`<line x1="4" x2="${x-8}" y1="${top+k2*gap}" y2="${top+k2*gap}" stroke="currentColor" stroke-opacity=".6"/>`;
    lineEnd[li]=x-8;
    y0+=LH;
  });

  // voltas: from a bar with volta to the bar flagged voltaEnd (or the same bar)
  bars.forEach((b,bi)=>{ if(!b.volta) return; let e=bi; while(e<bars.length-1 && !bars[e].voltaEnd && !bars[e+1].volta && bars[e+1]._line===b._line) e++;
    const y=b._top-14, x0=b._x0+2, x1=bars[e]._x1-3; svg+=`<path d="M${x0} ${y+10} V${y} H${x1}${bars[e].voltaEnd? ` V${y+10}`:""}" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="${x0+4}" y="${y+10}" font-size="10" font-weight="700" fill="currentColor">${b.volta}</text>`; });

  // ties, slurs, hairpins, 8va lines (need positions of two notes)
  const noteIdx=items.map((n,i)=>isNote(n)?i:-1).filter(i=>i>=0);
  const nextNote=i=>noteIdx.find(j=>j>i);
  noteIdx.forEach(i=>{ const n=items[i];
    if(n.tie){ const j=nextNote(i); if(j!==undefined && heads[i]){ const up=stemDir[i]; heads[i].forEach((h,k)=>{ const x1=h.x+6, yy=h.y+(up?6:-6); const x2= sysOf[j]===sysOf[i]? xs[j]-1 : lineEnd[sysOf[i]]+2; svg+=curve(x1,yy,x2,yy,up?1:-1); }); } }
    if(n.low&&n.low.tie){ const j=nextNote(i); if(j!==undefined && items[j].low && lowHead[i]){ const h=lowHead[i]; const x2= sysOf[j]===sysOf[i]? xs[j]+2 : lineEnd[sysOf[i]]+2; svg+=curve(h.x+6,h.y+6,x2,h.y+6,1); } }
    if(n.sl==="("){ const j=noteIdx.find(q=>q>i && items[q].sl===")"); if(j!==undefined && heads[i] && heads[j]){ const up=stemDir[i]; const ya= up? Math.max(heads[i][0].y,heads[j][0].y)+9 : Math.min(heads[i][heads[i].length-1].y,heads[j][heads[j].length-1].y)-9;
        const x2= sysOf[j]===sysOf[i]? xs[j]+5 : lineEnd[sysOf[i]]; svg+=curve(xs[i]+5, ya, x2, ya, up?1:-1, 9); } }
    if(n.hp==="<"||n.hp===">"){ const j=noteIdx.find(q=>q>i && items[q].hp==="end"); if(j!==undefined){ const y=dynYOf[i]-4, x1=xs[i]+ (n.dyn?18:0), x2= sysOf[j]===sysOf[i]? xs[j] : lineEnd[sysOf[i]];
        svg+= n.hp==="<"? `<path d="M${x2} ${y-5} L${x1} ${y} L${x2} ${y+5}" fill="none" stroke="currentColor" stroke-width="1.2"/>` : `<path d="M${x1} ${y-5} L${x2} ${y} L${x1} ${y+5}" fill="none" stroke="currentColor" stroke-width="1.2"/>`; } }
    if(n.oct==="8va"||n.oct==="8vb"){ const j=noteIdx.find(q=>q>i && items[q].oct==="end"); const span=noteIdx.filter(q=>q>=i && (j===undefined || q<=j) && sysOf[q]===sysOf[i]);
        const hy=Math.min(...span.flatMap(q=>(heads[q]||[]).map(h=>h.y))), ly=Math.max(...span.flatMap(q=>(heads[q]||[]).map(h=>h.y)));
        const yy= n.oct==="8va"? Math.min(topOf[i]-14, hy-18) : Math.max(topOf[i]+4*gap+20, ly+18); const x2= j!==undefined && sysOf[j]===sysOf[i]? xs[j]+10 : lineEnd[sysOf[i]];
        svg+=`<text x="${xs[i]-4}" y="${yy+4}" font-size="11" font-style="italic" font-weight="800" fill="currentColor">${n.oct}</text><path d="M${xs[i]+18} ${yy} H${x2} V${yy+(n.oct==="8va"?6:-6)}" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>`; }
  });

  // beams (groups of eighths/sixteenths inside one beat, or a triplet)
  drawBeams();

  const H=y0+4;
  return `<svg class="lp-score lp-mus" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${Math.round(W*1.25)}px" role="img" aria-label="${(o.label||"Music").replace(/"/g,"'")}">${svg}</svg>${o.label?`<div class="lp-muslab">${o.label}</div>`:""}`;

  /* ---------- helpers that need the layout state ---------- */
  function bl(x,top,bottom,style){ const th=`<line x1="${x}" x2="${x}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`; const thick=xx=>`<line x1="${xx}" x2="${xx}" y1="${top}" y2="${bottom}" stroke="currentColor" stroke-width="3"/>`;
    const dots=xx=>`<circle cx="${xx}" cy="${top+gap*1.5}" r="1.9" fill="currentColor"/><circle cx="${xx}" cy="${top+gap*2.5}" r="1.9" fill="currentColor"/>`;
    if(style==="|") return th; if(style==="||") return th+`<line x1="${x-4}" x2="${x-4}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`;
    if(style==="|.") return `<line x1="${x-5}" x2="${x-5}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`+thick(x-1);
    if(style===":|") return dots(x-11)+`<line x1="${x-6}" x2="${x-6}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`+thick(x-1);
    if(style==="|:") return thick(x+1)+`<line x1="${x+5}" x2="${x+5}" y1="${top}" y2="${bottom}" stroke="currentColor"/>`+dots(x+10);
    return th; }
  function curve(x1,y1,x2,y2,dir,h=6){ const mx=(x1+x2)/2; return `<path d="M${x1} ${y1} Q ${mx} ${y1+dir*h*2} ${x2} ${y2} Q ${mx} ${y1+dir*(h*2-2.6)} ${x1} ${y1}" fill="currentColor" stroke="currentColor" stroke-width=".6"/>`; }
  function drawNote(i,n,x,top,bottom,yOf,dynY,tabTop,labY){
    dynYOf[i]=dynY; topOf[i]=top;
    let g=""; const d=(n.d||"q")[0], ps=[].concat(n.p);
    if(ps[0]==="r"){ const glyph={w:"𝄻",h:"𝄼",q:"𝄽",e:"𝄾",s:"𝄿"}[d]; const vo=(n.low||o.voices)? -gap : 0; const ry= (d==="w"? top+gap*1.0 : d==="h"? top+gap*2.0 : top+gap*2.6)+vo;
      if(d==="w"||d==="h") g+=`<rect x="${x}" y="${(d==="w"? top+gap : top+gap*1.5)+vo}" width="11" height="${gap*0.5}" fill="currentColor"/>`; else g+=`<text x="${x}" y="${ry}" font-size="24" font-family="${FONT}" fill="currentColor">${glyph}</text>`;
      if((n.d||"").includes(".")) g+=`<circle cx="${x+15}" cy="${top+gap*1.5}" r="1.8" fill="currentColor"/>`;
      if(n.lab) g+=`<text x="${x+5}" y="${labY}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".75">${n.lab}</text>`;
      if(n.lab2) g+=`<text x="${x+5}" y="${labY+13}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${n.lab2}</text>`;
      if(n.dyn) g+=dynText(n.dyn,x,dynY);
      if(n.low) g+=lowVoice(i,n,x,yOf,tabTop);
      svg+=`<g data-n="${i}" class="lp-nt">${g}</g>`; return; }
    const sts=ps.map(stepOf).sort((a,b)=>a-b); const ys=sts.map(yOf);
    // ledger lines
    const lo=sts[0], hi=sts[sts.length-1];
    for(let l=-2;l>=lo;l-=2) g+=`<line x1="${x-4}" x2="${x+14}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`;
    for(let l=10;l<=hi;l+=2) g+=`<line x1="${x-4}" x2="${x+14}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`;
    // accidentals
    if(n.acc!==false) ps.forEach(p=>{ const a=accOf(p); if(a) g+=`<text x="${x-12}" y="${yOf(stepOf(p))+5}" font-size="15" fill="currentColor">${a}</text>`; });
    // grace note
    if(n.gr){ const gy=yOf(stepOf(n.gr)); g+=`<ellipse cx="${x-12}" cy="${gy}" rx="3.6" ry="2.8" transform="rotate(-20 ${x-12} ${gy})" fill="currentColor"/><line x1="${x-8.8}" x2="${x-8.8}" y1="${gy}" y2="${gy-18}" stroke="currentColor"/><path d="M${x-8.8} ${gy-18} q5 5 4.5 11" fill="none" stroke="currentColor"/>${n.app?"":`<line x1="${x-13}" x2="${x-4}" y1="${gy-6}" y2="${gy-14}" stroke="currentColor"/>`}`;
      g+=curve(x-11,gy+5,x+3,ys[0]+6,1,3); }
    if(n.roll){ const y1=ys[ys.length-1]-6, y2=ys[0]+6; let d=`M${x-7} ${y1}`; for(let yy=y1; yy<y2; yy+=6) d+=` q -3 1.5 0 3 q 3 1.5 0 3`; g+=`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4"/>`; }
    // heads
    const open= d==="w"||d==="h"; heads[i]=[];
    sts.forEach((st,k)=>{ const y=yOf(st); const shift= k>0 && st-sts[k-1]===1 ? 10.5 : 0; heads[i].push({x:x+shift,y});
      const xh= n.head==="x" || (clef==="perc" && st>=9 && n.head!=="o");
      if(n.head==="/") g+=`<path d="M${x-1} ${y+7} L${x+11} ${y-7}" stroke="currentColor" stroke-width="4.2" stroke-linecap="butt"/>`;
      else if(xh) g+=`<path d="M${x+0.5} ${y-4.5} L${x+9.5} ${y+4.5} M${x+0.5} ${y+4.5} L${x+9.5} ${y-4.5}" stroke="currentColor" stroke-width="1.8"/>`;
      else g+=`<ellipse cx="${x+5+shift}" cy="${y}" rx="5.6" ry="4.2" transform="rotate(-20 ${x+5+shift} ${y})" fill="${open?"none":"currentColor"}" stroke="currentColor" stroke-width="1.6"/>`; });
    // stem (beamed notes get their stems in drawBeams)
    const mid=(lo+hi)/2; const up= n.up!==undefined? n.up : (n.low||o.voices)? true : mid<4; stemDir[i]=up;
    const sx= up? x+10.2 : x-0.2; const beamed= /[es]/.test(d);
    if(d!=="w"){ beamInfo[i]={sx,up,yTop:ys[ys.length-1],yBot:ys[0],d,top}; if(!beamed){ g+=`<line x1="${sx}" x2="${sx}" y1="${up? ys[0] : ys[ys.length-1]}" y2="${up? ys[ys.length-1]-30 : ys[0]+30}" stroke="currentColor" stroke-width="1.3"/>`; } }
    // dots
    const nd=(n.d||"").split(".").length-1; for(let k=0;k<nd;k++) sts.forEach(st=>{ g+=`<circle cx="${x+15+k*5}" cy="${yOf(st)-(st%2===0?3:0)}" r="1.8" fill="currentColor"/>`; });
    // articulation and ornaments
    const aY= up? ys[0]+11 : ys[ys.length-1]-11;
    if(n.art==="."){ g+=`<circle cx="${x+5}" cy="${aY}" r="1.9" fill="currentColor"/>`; }
    if(n.art==="-"){ g+=`<line x1="${x}" x2="${x+11}" y1="${aY}" y2="${aY}" stroke="currentColor" stroke-width="1.8"/>`; }
    if(n.art===">"){ const yy=Math.min(top-6, ys[ys.length-1]-14); g+=`<path d="M${x} ${yy-4} L${x+11} ${yy} L${x} ${yy+4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`; }
    if(n.art==="^"){ const yy=Math.min(top-6, ys[ys.length-1]-14); g+=`<path d="M${x} ${yy+4} L${x+5.5} ${yy-6} L${x+11} ${yy+4}" fill="none" stroke="currentColor" stroke-width="1.8"/>`; }
    const orY=Math.min(top-8, (up? ys[ys.length-1]-36 : ys[ys.length-1]-10));
    if(n.art==="f") g+=`<path d="M${x-3} ${orY} A8.5 8.5 0 0 1 ${x+14} ${orY}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${x+5.5}" cy="${orY-2}" r="1.9" fill="currentColor"/>`;
    if(n.orn==="tr") g+=`<text x="${x-1}" y="${orY}" font-size="13" font-style="italic" font-weight="800" font-family="Georgia, serif" fill="currentColor">tr</text>`;
    if(n.orn==="mord") g+=`<path d="M${x-3} ${orY-2} l3 -4 l3 6 l3 -6 l3 6 l3 -4" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="${x+5.5}" x2="${x+5.5}" y1="${orY-9}" y2="${orY+5}" stroke="currentColor" stroke-width="1.2"/>`;
    if(n.orn==="turn") g+=`<path d="M${x-3} ${orY-2} c 0 -6 6 -6 8 -1 c 2 5 8 5 8 -1" fill="none" stroke="currentColor" stroke-width="2"/>`;
    // text above: chord symbol, fingering, technique, position, string
    let ay=Math.min(top-10, ys[ys.length-1]-(up?46:22)); if(n.art==="f"||n.orn) ay=Math.min(ay, orY-14);
    if(n.ch) g+=`<text x="${x}" y="${top-12-hiX}" font-size="12" font-weight="800" fill="currentColor">${n.ch}</text>`;
    if(n.tech) g+=`<text x="${x+5}" y="${ay}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">${n.tech}</text>`;
    if(n.pos) g+=`<text x="${x}" y="${ay-12}" font-size="10" font-weight="800" fill="currentColor">${n.pos}</text>`;
    if(n.fing!==undefined) g+=`<text x="${x-4}" y="${ys[ys.length-1]+3.5}" text-anchor="end" font-size="9.5" font-weight="800" fill="#2f7be5">${n.fing}</text>`;
    if(n.str) g+=`<circle cx="${x+5}" cy="${ay-4-(n.tech?12:0)}" r="6" fill="none" stroke="currentColor"/><text x="${x+5}" y="${ay-0.5-(n.tech?12:0)}" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">${n.str}</text>`;
    if(n.low) g+=lowVoice(i,n,x,yOf,null);
    // TAB numbers
    if(hasTab){ const sf= n.sf || (n.s? [[n.s,n.f]] : []); const all= sf.concat(n.low&&n.low.s? [[n.low.s,n.low.f]] : []);
      all.forEach(([s,f])=>{ const ty=tabTop+(s-1)*10; g+=`<rect x="${x+1}" y="${ty-5}" width="${String(f).length*6+3}" height="10" fill="#fff"/><text x="${x+2.5}" y="${ty+3.6}" font-size="10" font-weight="800" fill="currentColor">${f}</text>`; }); }
    if(n.lab) g+=`<text x="${x+5}" y="${labY}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".75">${n.lab}</text>`;
    if(n.lab2) g+=`<text x="${x+5}" y="${labY+13}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${n.lab2}</text>`;
    if(n.dyn) g+=dynText(n.dyn,x,dynY);
    svg+=`<g data-n="${i}" class="lp-nt">${g}</g>`;
  }
  function lowVoice(i,n,x,yOf,tabTopRest){ let g="";
    if(!(n.low && n.low.p && n.low.p!=="r")) return g; const lst=stepOf(n.low.p), ly=yOf(lst), ld=(n.low.d||"q")[0], lopen= ld==="w"||ld==="h"; lowHead[i]={x,y:ly};
      for(let l=-2;l>=lst;l-=2) g+=`<line x1="${x-4}" x2="${x+14}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`;
      const la=accOf(n.low.p); if(la && n.low.acc!==false) g+=`<text x="${x-12}" y="${ly+5}" font-size="15" fill="currentColor">${la}</text>`;
      g+=`<ellipse cx="${x+5}" cy="${ly}" rx="5.6" ry="4.2" transform="rotate(-20 ${x+5} ${ly})" fill="${lopen?"none":"currentColor"}" stroke="currentColor" stroke-width="1.6"/>`;
      if(ld!=="w") g+=`<line x1="${x-0.2}" x2="${x-0.2}" y1="${ly}" y2="${ly+30}" stroke="currentColor" stroke-width="1.3"/>`;
      if((n.low.d||"").includes(".")) g+=`<circle cx="${x+15}" cy="${ly-(lst%2===0?3:0)}" r="1.8" fill="currentColor"/>`;
    if(tabTopRest!==null && hasTab && n.low.s){ const ty=tabTopRest+(n.low.s-1)*10; g+=`<rect x="${x+1}" y="${ty-5}" width="${String(n.low.f).length*6+3}" height="10" fill="#fff"/><text x="${x+2.5}" y="${ty+3.6}" font-size="10" font-weight="800" fill="currentColor">${n.low.f}</text>`; }
    return g; }
  function dynText(t,x,y){ return `<text x="${x-2}" y="${y}" font-size="13" font-style="italic" font-weight="800" font-family="Georgia, serif" fill="currentColor">${t}</text>`; }
  function drawBeams(){
    bars.forEach(b=>{ let groupStart=0, pos=0; let run=[]; const flush=()=>{ if(run.length>=2) beam(run); else if(run.length===1) flag(run[0]); run=[]; };
      b.items.forEach(i=>{ const n=items[i]; const d=(n.d||"q")[0]; const dur=durOf(n); const isB=/[es]/.test(d) && [].concat(n.p)[0]!=="r" && beamInfo&&beamInfo[i];
        const gIdx=p=>{ if(!o.groups) return Math.floor((p+1e-6)/grp); let acc=0,k=0; while(k<50){ acc+=o.groups[k%o.groups.length]; if(p+1e-6<acc) return k; k++; } return k; };
        const gStart=gIdx(pos);
        if(run.length){ const prev=run[run.length-1]; const sameGroup= n.tri? !!items[prev].tri && run.length<3 : (!items[prev].tri && gIdx(posOf[prev])===gStart);
          if(!isB || !sameGroup) flush(); }
        posOf[i]=pos; if(isB) run.push(i); pos+=dur; });
      flush(); });
    // triplet brackets: each run of 3 consecutive tri notes
    let t=[]; items.forEach((n,i)=>{ if(isNote(n)&&n.tri){ t.push(i); if(t.length===3){ const up=true; const x0=xs[t[0]], x1=xs[t[2]]+11; const sd=stemDir[t[0]]!==false;
        const hy=Math.min(...t.map(j=>heads[j]? Math.min(...heads[j].map(h=>h.y)) : topOf[j]+gap*2)); const yy=Math.min(hy-(sd?40:14), topOf[t[0]]-6); svg+=`<path d="M${x0} ${yy+(up?4:-4)} V${yy} H${(x0+x1)/2-6} M${(x0+x1)/2+6} ${yy} H${x1} V${yy+(up?4:-4)}" fill="none" stroke="currentColor" stroke-width="1"/><text x="${(x0+x1)/2}" y="${yy+4}" text-anchor="middle" font-size="11" font-style="italic" font-weight="800" fill="currentColor">3</text>`; t=[]; } } else if(isNote(n)) t=[]; });
  }
  function flag(i){ const B=beamInfo[i]; const n=items[i]; const y0= B.up? B.yBot : B.yTop, y1= B.up? B.yTop-30 : B.yBot+30;
    let g=`<line x1="${B.sx}" x2="${B.sx}" y1="${y0}" y2="${y1}" stroke="currentColor" stroke-width="1.3"/><path d="M${B.sx} ${y1} q 8 ${B.up?8:-8} 7 ${B.up?18:-18}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    if(B.d==="s") g+=`<path d="M${B.sx} ${y1+(B.up?7:-7)} q 8 ${B.up?8:-8} 7 ${B.up?18:-18}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    svg=svg.replace(`<g data-n="${i}" class="lp-nt">`, `<g data-n="${i}" class="lp-nt">${g}`); }
  function beam(run){ const Bs=run.map(i=>beamInfo[i]); const ups=Bs.filter(B=>B.up).length; const up= ups*2>=Bs.length;
    run.forEach(i=>{ const B=beamInfo[i]; if(B.up!==up){ B.up=up; B.sx= up? xs[i]+10.2 : xs[i]-0.2; stemDir[i]=up; } });
    const yb= up? Math.min(...Bs.map(B=>B.yTop))-30 : Math.max(...Bs.map(B=>B.yBot))+30; const th=4.2;
    run.forEach(i=>{ const B=beamInfo[i]; const y0= up? B.yBot : B.yTop; svg=svg.replace(`<g data-n="${i}" class="lp-nt">`, `<g data-n="${i}" class="lp-nt"><line x1="${B.sx}" x2="${B.sx}" y1="${y0}" y2="${yb}" stroke="currentColor" stroke-width="1.3"/>`); });
    const x0=beamInfo[run[0]].sx, x1=beamInfo[run[run.length-1]].sx; svg+=`<rect x="${Math.min(x0,x1)}" y="${up? yb : yb-th}" width="${Math.abs(x1-x0)+1.3}" height="${th}" fill="currentColor"/>`;
    // second beam for sixteenths
    const y2= up? yb+7 : yb-7-th;
    run.forEach((i,k)=>{ if(beamInfo[i].d!=="s") return; const a=beamInfo[i].sx; const nb=run[k+1], pb=run[k-1];
      if(nb!==undefined && beamInfo[nb].d==="s") svg+=`<rect x="${a}" y="${y2}" width="${beamInfo[nb].sx-a+1.3}" height="${th}" fill="currentColor"/>`;
      else if(!(pb!==undefined && beamInfo[pb].d==="s")){ const w= nb!==undefined? 8 : -8; svg+=`<rect x="${w>0? a : a+w}" y="${y2}" width="${Math.abs(w)}" height="${th}" fill="currentColor"/>`; } });
  }
}

/* the order notes are played in, following repeats, endings, D.S., D.C., To Coda and Fine */
export function playOrder(items){
  const order=[]; let i=0, guard=0; let repStart=0; const taken=new Set(); let ds=false, dc=false, pass=1;
  const find=(pred,from=0)=>{ for(let k=from;k<items.length;k++) if(pred(items[k])) return k; return -1; };
  while(i<items.length && guard++<4000){ const n=items[i];
    if(n.bar==="|:"||n.bar===":|:"){ if(n.bar===":|:" && !taken.has(i) && !ds && !dc){ taken.add(i); pass=2; i=repStart; continue; } repStart= i; if(n.bar===":|:") pass=1; }
    if(n.bar===":|" && !taken.has(i) && !ds && !dc){ taken.add(i); pass=2; i=repStart; continue; }
    if(n.bar===":|" && taken.has(i)) pass=1;
    if(n.volta && n.volta!=="end" && !n.volta.startsWith("1") && pass===1 && !ds && !dc){ }
    if(n.volta && n.volta.startsWith("1") && (pass===2 || ds || dc)){ const j=find(x=>x.volta&&x.volta!=="end"&&!x.volta.startsWith("1"), i+1); if(j>0){ i=j; pass=1; continue; } }
    if(n.ds && !ds){ ds=true; const j=find(x=>x.segno); i= j<0? 0 : j; continue; }
    if(n.dc && !dc){ dc=true; i=0; continue; }
    if(n.tocoda && (ds||dc)){ const j=find(x=>x.coda, i+1); if(j>0){ i=j; continue; } }
    if(n.fine && (ds||dc)) break;
    if(isNote(n)) order.push(i);
    i++; }
  return order;
}
