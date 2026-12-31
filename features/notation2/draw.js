/* Notation, rebuilt for phones: drawing one bar (big in the editor, small on the full sheet). Notes sit in time-proportional
   columns so that a beat is always the same width and can be tapped. Units: 10 to a staff space, as in the rest of the app. */
(function(){
"use strict";
const M=window.N2, D={}; window.N2D=D;
const NAMES=["Sa","re","Re","ga","Ga","Ma","Ma♯","Pa","dha","Dha","ni","Ni"];
D.ZH=120; D.OY=1;                       // height of the staff zone, and where the staff starts inside it
D.co=s=>s.bassNative?12:0;
D.p=(s,x)=>dia(x.letter,x.oct)+D.co(s)-DIA_E4;
D.y=p=>SBOT-p*GAP/2;
D.sar=(s,x)=>NAMES[mod(M.written(s,x)-s.key,12)];
const txt=(g,x,y,t,o={})=>{ const e=el("text",Object.assign({x,y,"font-size":11,"font-weight":700,fill:"currentColor","text-anchor":"middle","font-family":"var(--font)"},o),g); e.textContent=t; return e; };
const line=(g,x1,y1,x2,y2,w=1,o={})=>el("line",Object.assign({x1,y1,x2,y2,stroke:"currentColor","stroke-width":w},o),g);
D.head=(g,s,o={})=>{ // clef, key, time; returns the width used
  for(let i=0;i<5;i++) line(g,0,STOP+i*GAP,o.w,STOP+i*GAP,0.9);
  let x=2; if(o.clef!==false){ const k=el("g",{transform:`translate(${x-4} 0)`},g); if(s.bassNative) bassClef(k); else glyph(k,"gclef8",4,STOP+30); x=s.bassNative?38:33; }
  const info=scaleInfo(s.key,"major"); if(o.clef!==false&&info.sigCount){ const sh=[[3,5],[0,5],[4,5],[1,5],[5,4],[2,5],[6,4]], fl=[[6,4],[2,5],[5,4],[1,5],[4,4],[0,5],[3,4]]; const st=info.sigCount>4?7:8.5; for(let i=0;i<info.sigCount;i++){ const [l,oc]=(info.flats?fl:sh)[i]; glyph(g,info.flats?"flat":"sharp",x,ny(dia(l,oc)-(s.bassNative?2:0))); x+=st; } x+=3; }
  if(o.time){ const ti=timeInfo(s.time); if(ti.sym) glyph(g,ti.sym==="C"?"tsC":"tsCut",x,STOP+20); else { const dg=(n,y)=>{ const t=String(n); let xx=x+(t.length>1?1:3); [...t].forEach(c=>{ glyph(g,"ts"+c,xx,y); xx+=c==="1"?10:14; }); }; dg(ti.num,STOP+10); dg(ti.den,STOP+30); } x+=ti.num>9?31:24; }
  return x; };
D.headW=(s,o={})=>{ const n=scaleInfo(s.key,"major").sigCount; return (o.clef===false?2:(s.bassNative?38:33)+(n?n*(n>4?7:8.5)+3:0))+(o.time?(timeInfo(s.time).num>9?31:24):0); };

/* o: x0,w = timed area; zone = y of the staff zone; lyY, tabY (first string) or null; onlyV; dim; sel; sheet */
/* note names on the staff, for beginners: beside each note, or just above or below it when the next note is close */
D.nameOf=(s,x)=>LETTERS[x.letter]+(({1:"♯",11:"♭",2:"𝄪",10:"♭♭"})[mod(M.written(s,x)-NATPC[x.letter],12)]||"");   // as it sounds, so F in the key of G reads F♯
D.bar=(g,s,b,o)=>{
  const bar=s.bars[b], cap=M.cap(s,b), beat=M.beat(s); const sums=[bar.ev,bar.v2||[]].map(ev=>ev.reduce((a,n)=>a+M.len(n),0)); const full=Math.max(cap,...sums);
  const tw=o.w-(o.pad||0), X=t=>o.x0+t/full*tw;   // pad: a little air before the bar line
  const lens=[]; [bar.ev,bar.v2||[]].forEach(ev=>ev.forEach(n=>{ if(!n.ph) lens.push(M.len(n)); }));
  const colW=Math.min(beat,...(lens.length?lens:[beat]))/full*tw, off=Math.min(colW/2, 22);
  const z=el("g",{transform:`translate(0 ${o.zone+D.OY})`},g); const hits=[]; const two=bar.v2&&bar.v2.some(n=>!n.ph)||(o.v===1);
  const tabG=11, strings=M.open(s).length;
  [bar.ev,bar.v2||[]].forEach((ev,v)=>{ let t=0; const list=[];
    ev.forEach((n,i)=>{ const L=M.len(n); list.push({n,i,v,b,t,len:L,x:X(t)+off}); t+=L; });
    const tags=[]; const vg=el("g",{style: (o.v!=null&&o.v!==v)? "opacity:.38" : ""},z);
    // stems and beams
    list.forEach(e=>{ if(e.n.r) return; e.all=M.all(e.n); e.ps=e.all.map(x=>D.p(s,x)); e.hi=Math.max(...e.ps); e.lo=Math.min(...e.ps); e.up= two? v===0 : (e.hi+e.lo)/2<4; });
    const beams=[]; let cur=null; const win=e=>e.n.trip? "t"+e.n.trip : "w"+Math.floor(e.t/(M.compound(s)?72: timeInfo(s.time).den===8?beat*2:48));
    list.forEach(e=>{ if(!e.n.r&&(e.n.d==="e"||e.n.d==="s")){ const w=win(e); if(cur&&cur.w===w) cur.l.push(e); else { cur={w,l:[e]}; beams.push(cur); } } else cur=null; });
    const bl=beams.map(q=>q.l).filter(l=>l.length>1); bl.forEach(l=>{ const up= two? v===0 : l.reduce((a,e)=>a+e.hi+e.lo,0)/l.length/2<4; const yb= up? Math.min(...l.map(e=>D.y(e.hi)))-29 : Math.max(...l.map(e=>D.y(e.lo)))+29; l.forEach(e=>{ e.up=up; e.se=yb; e.beam=true; }); });
    list.forEach(e=>{ if(!e.n.r&&e.se===undefined) e.se= e.up? D.y(e.hi)-31 : D.y(e.lo)+31; });
    const sx=e=> e.up? e.x+5.3 : e.x-5.4;
    list.forEach((e,k)=>{ const n=e.n; hits.push(e); e.y0= n.r? STOP+20 : D.y(e.hi);
      if(n.ph){ if(o.sheet) return; return; }
      const G=el("g",{class:"n2-n"+(n.nop?" nop":""),"data-u":n.uid},vg); e.g=G; const gx=e.x-6;
      if(n.r){ const dy=two?(v?14:-10):0; glyph(G,{w:"rw",h:"rh",q:"rq",e:"re",s:"r16"}[n.d],gx,(n.d==="w"?STOP+10:STOP+20)+dy); if(n.dots) el("circle",{cx:e.x+10,cy:STOP+15+dy,r:1.8,fill:"currentColor"},G); if(n.ferm) glyph(G,"fermata",e.x-12,STOP-8); return; }
      const asc=e.all.map((x,i)=>({x,p:e.ps[i]})).sort((a,c)=>a.p-c.p); let pv=null; asc.forEach(q=>{ q.dx= pv&&q.p-pv.p<=1&&!pv.dx? (e.up?10.5:-10.5) : 0; pv=q; });
      const led=q=>line(G,e.x-10,D.y(q),e.x+10,D.y(q),1); for(let q=-2;q>=e.lo;q-=2) led(q); for(let q=10;q<=e.hi;q+=2) led(q);
      let na=0; asc.slice().reverse().forEach(q=>{ const y=D.y(q.p); glyph(G,n.d==="w"?"whole":n.d==="h"?"half":"head",gx+q.dx-(n.d==="w"?2:0),y); if(o.names){ const t=D.nameOf(s,q.x), next=list[k+1]?list[k+1].x-e.x:99, tight=next<17+t.length*6.5+(n.dots?6:0)&&asc.length===1, mk2=n.stacc||n.ten||n.accent?9:0;
        const at=tight? {x:e.x,y:e.up?y+13.5+mk2:y-7.5-mk2} : {x:e.x+(n.d==="w"?10.5:8.5)+(n.dots?5+n.dots*4:0)+(asc.some(z=>z.dx>0)?10.5:0),y:y+3.4}; tags.push([at.x,at.y,t,tight]); } if(q.x._show){ const pc=mod(M.written(s,q.x)-NATPC[q.x.letter],12); glyph(G,pc===1?"sharp":pc===11?"flat":"natural",gx-10-(na%2)*8,y); na++; } if(n.dots) for(let d=0;d<n.dots;d++) el("circle",{cx:e.x+10+d*5+(q.dx>0?10:0),cy:q.p%2?y:y-5,r:1.8,fill:"currentColor"},G); });
      if(n.d!=="w"){ line(G,sx(e),e.up?D.y(e.lo)-2:D.y(e.hi)+2,sx(e),e.se,1.2); if(!e.beam&&(n.d==="e"||n.d==="s")) glyph(G,n.d==="e"?(e.up?"flagUp":"flagDown"):(e.up?"flag16Up":"flag16Down"),sx(e)-0.6,e.se); }
      const sd=e.up?1:-1; let ay= e.up? D.y(e.lo)+10 : D.y(e.hi)-10;
      if(n.stacc){ el("circle",{cx:e.x,cy:ay,r:1.9,fill:"currentColor"},G); ay+=sd*7; } if(n.ten){ line(G,e.x-6,ay,e.x+6,ay,1.6); ay+=sd*7; } if(n.accent){ glyph(G,"accent",e.x-7,ay+(sd>0?6:0)); ay+=sd*10; }
      const topY=Math.min(STOP-7, e.up?e.se-4:D.y(e.hi)-10, (!e.up&&(n.stacc||n.ten||n.accent))?ay-2:99); if(n.ferm) glyph(G,"fermata",e.x-12,topY); if(n.trill) glyph(G,"trill",e.x-9,topY);
      const low=Math.max(STOP+56, e.up?D.y(e.lo)+16:e.se+12, (e.up&&(n.stacc||n.ten||n.accent))?ay+8:0); let ly=Math.min(low,D.ZH-6); if(n.dyn){ txt(G,e.x,ly,n.dyn,{"font-size":n.dyn.length>3?10:13,"font-style":"italic","font-family":"Georgia,serif"}); ly=Math.min(ly+11,D.ZH-2); } if(n.st) txt(G,e.x+(n.dyn?14:0),n.dyn?ly-11:ly,n.st==="D"?"↓":"↑",{"font-size":13,"font-weight":800});
      if(n.grace){ const q=n.grace, gy=D.y(D.p(s,q)); const gg=el("g",{transform:`translate(${gx-9} ${gy}) scale(.6)`},G); glyph(gg,"head",0,0); line(gg,11,-2,11,-34,1.4); line(gg,4,-14,20,-28,1.4); }
    });
    // beams
    bl.forEach(l=>{ const up=l[0].up, yb=l[0].se, th=4.6; el("rect",{x:sx(l[0])-.6,y:up?yb:yb-th,width:sx(l[l.length-1])-sx(l[0])+1.2,height:th,fill:"currentColor"},vg); const y2=up?yb+7:yb-7-th; l.forEach((e,i)=>{ if(e.n.d!=="s") return; const nx=l[i+1], pr=l[i-1]; if(nx&&nx.n.d==="s") el("rect",{x:sx(e)-.6,y:y2,width:sx(nx)-sx(e)+1.2,height:th,fill:"currentColor"},vg); else if(!(pr&&pr.n.d==="s")){ const r=!!nx; el("rect",{x:r?sx(e)-.6:sx(e)-8,y:y2,width:8.6,height:th,fill:"currentColor"},vg); } }); });
    // triplets
    M.units(ev).filter(u=>u.trip).forEach(u=>{ const es=u.evs.map(n=>list.find(e=>e.n===n)); const up=es.some(e=>!e.n.r&&e.up)||es.every(e=>e.n.r); const ys=es.map(e=>e.n.r?STOP+20:e.se), y= up? Math.min(...ys)-4 : Math.max(...ys)+13; txt(vg,(es[0].x+es[es.length-1].x)/2,Math.max(8,Math.min(D.ZH-2,y)),"3",{"font-style":"italic","font-family":"Georgia,serif","font-size":12}); });
    // ties, slurs, hammer-ons
    const arc=(x1,x2,y,below,w=5.5)=>{ const c=below?w:-w, m=(x1+x2)/2; el("path",{d:`M${x1} ${y} Q${m} ${y+c*1.7} ${x2} ${y} Q${m} ${y+c*1.15} ${x1} ${y}`,fill:"currentColor",stroke:"currentColor","stroke-width":.5},vg); };
    const edge=o.x0+o.w-1; list.forEach((e,k)=>{ if(e.n.r) return; const nx=list[k+1]; const tx=nx?nx.x:edge; if(e.n.tie) e.ps.forEach((p,i)=>arc(e.x+7,nx?tx-7:edge,D.y(p)+(e.up?6:-6),e.up,4)); if(e.n.tq&&e.n.tq!=="sl") arc(e.x+2,nx?tx-2:edge,(e.up?D.y(e.lo)+9:D.y(e.hi)-9),e.up); if(e.n.tq==="sl"&&nx&&!nx.n.r) line(vg,e.x+9,D.y(e.hi),nx.x-9,D.y(nx.hi),1.4); });
    let open=o.slur&&o.slur[v]? {x:o.x0} : null; list.forEach(e=>{ if(e.n.r) return; if(e.n.slurS) open=e; if(e.n.slurE&&open){ const grp=list.filter(q=>!q.n.r&&q.x>=open.x&&q.x<=e.x); const below= two? v===1 : grp[0].up; const y= below? Math.max(...grp.map(q=>q.up?D.y(q.lo):q.se))+9 : Math.min(...grp.map(q=>q.up?q.se:D.y(q.hi)))-9; arc(open.x,e.x,Math.max(6,Math.min(D.ZH-8,y)),below,7); open=null; } }); if(open){ const grp=list.filter(q=>!q.n.r&&q.x>=open.x); if(grp.length){ const below=grp[0].up; const y= below? Math.max(...grp.map(q=>q.up?D.y(q.lo):q.se))+9 : Math.min(...grp.map(q=>q.up?q.se:D.y(q.hi)))-9; arc(open.x,edge,Math.max(6,Math.min(D.ZH-8,y)),below,7); } }
    tags.forEach(([x,y,t,mid])=>txt(vg,x,y,t,{"font-size":9.6,"font-weight":800,"text-anchor":mid?"middle":"start",class:"n2-nmt"}));
    // tab
    if(o.tabY!=null) list.forEach((e,k)=>{ if(e.n.r) return; const nx=list[k+1]; e.all.forEach((x,i)=>{ const p=x.tb; if(!p){ txt(g,e.x,o.tabY+(strings-1)*tabG+13,"?",{fill:"var(--bad,#d23b33)","font-size":12}); return; } const y=o.tabY+(p.s-1)*tabG; const lab=e.n.tx==="dead"?"×":e.n.tx==="harm"?`‹${p.f}›`:String(p.f); const w=6+lab.length*6; el("rect",{x:e.x-w/2,y:y-6,width:w,height:12,rx:3,fill:o.tabBg||"var(--surface)"},g); txt(g,e.x,y+4,lab,{"font-size":11.5,"font-weight":800,class:"n2-t",opacity:(o.v!=null&&o.v!==v)?.4:1}); if(i===0){ const mid=(e.x+(nx?nx.x:edge))/2; if(e.n.tq) txt(g,mid,y-3,{h:"H",p:"P",sl:"sl."}[e.n.tq],{"font-size":8.5}); const tx=e.n.tx; if(tx==="b12"||tx==="b1") txt(g,e.x+15,y-2,"↑"+(tx==="b1"?"1":"½"),{"font-size":10}); if(tx==="vib") txt(g,e.x+15,y-1,"∿∿",{"font-size":9}); if(tx==="pm") txt(g,e.x,o.tabY-6,"P.M.",{"font-size":8}); } }); });
  });
  // words, or the sargam names when there are none
  if(o.lyY!=null){ (o.lines||["lyric"]).forEach((k,j)=>{ const row=[]; hits.filter(e=>e.v===0&&!e.n.r).forEach(e=>{ const t= k==="sar"? D.sar(s,e.n) : k==="abc"? D.nameOf(s,e.n) : e.n[k]; if(t) row.push([e.x,t]); }); let fs=o.lyS||12.5; row.forEach((q,i)=>{ const r=row[i+1]; if(r) fs=Math.min(fs,(r[0]-q[0])/((q[1].length+r[1].length)*.29+.25)); }); row.forEach(([x,t])=>txt(g,x,o.lyY+j*(o.lyH||17),t,{"font-size":Math.max(6.5,fs),"font-weight":600,class:"n2-ly"})); }); }
  // barline
  const xr=o.x0+o.w, end=bar.end; const v=(x,w)=>line(z,x,STOP,x,STOP+40,w); if(end===":|"){ v(xr-1.5,3.4); v(xr-6,1); [15,25].forEach(d=>el("circle",{cx:xr-11,cy:STOP+d,r:2,fill:"currentColor"},z)); } else if(end==="|."){ v(xr-1.5,3.4); v(xr-6,1); } else if(end==="||"){ v(xr-1,1); v(xr-5,1); } else v(xr-.6,1.1);
  if(bar.start==="|:"){ const x=o.x0-2; v(x,3.2); v(x+4.5,1); [15,25].forEach(d=>el("circle",{cx:x+9,cy:STOP+d,r:2,fill:"currentColor"},z)); }
  if(o.tabY!=null){ line(g,xr-.6,o.tabY,xr-.6,o.tabY+(strings-1)*tabG,1,{stroke:"var(--muted)"}); }
  return {hits,X,off,full,cap,z,tabG}; };
D.tabLines=(g,s,x,w,y,letters)=>{ const n=M.open(s).length; for(let i=0;i<n;i++) line(g,x,y+i*11,x+w,y+i*11,.8,{stroke:"var(--muted)",opacity:.75}); if(letters) ["T","A","B"].forEach((c,i)=>txt(g,8,y+(n-1)*5.5-7+i*11,c,{"font-size":10,"font-weight":800,fill:"var(--muted)"})); };
/* how much air a bar's last note needs before its bar line */
D.pad=bar=>bar.end==="|."||bar.end===":|"?10:bar.end==="||"?8:5;
/* where the hand goes, written on the staff: a Roman numeral with a dashed line for the position, circled string numbers, finger numbers.
   Only bars with a chosen position (TAB tools) have them; a single note kept on a string shows its circle too. mk: {pos,str,fin} */
const RO={2:"II",3:"III",5:"V",7:"VII",9:"IX"}, INK="var(--accent-strong,var(--accent))";
D.marked=(bar,mk)=>(mk.pos||mk.str||mk.fin)&&bar.pos>0;
D.pins=bar=>[bar.ev,bar.v2||[]].some(ev=>ev.some(n=>!n.r&&!n.ph&&n.pin));
D.room=(s,bars,mk)=>{ const ms=bars.filter(b=>D.marked(b,mk)), m=ms.length>0; let hi=24; ms.forEach(b=>[b.ev,b.v2||[]].forEach(ev=>ev.forEach(n=>{ if(n.r||n.ph) return; hi=Math.min(hi,...M.all(n).map(x=>D.y(D.p(s,x))-6-(n.ferm||n.trill?16:n.slurS||n.slurE||n.tq||n.stacc||n.ten||n.accent?12:0))); })));
  return {top:m&&(mk.pos||mk.fin)?Math.max(0,(mk.pos?mk.fin?31:20:16)-hi):0, low:mk.str&&(m||bars.some(D.pins))?14:0}; };
D.marks=(g,s,row,mk,o)=>{ const z=el("g",{transform:`translate(0 ${o.zone+D.OY})`,class:"n2-pm","pointer-events":"none"},g), T=o.room.top, real=e=>!e.n.r&&!e.n.ph; let run=[]; const runs=[];
  row.forEach(q=>{ const P=s.bars[q.b].pos; if(!(P>0)){ run=[]; return; } if(!run.length||run.P!==P){ run=[]; run.P=P; runs.push(run); } run.push(q); });
  runs.forEach(r=>{ const H=r.flatMap(q=>q.R.hits.filter(real)); if(!H.length) return; const a=r[0].b, b=r[r.length-1].b, P=r.P, sound=i=>!M.blank(s.bars[i]); let from=true; for(let i=a-1;i>=0&&s.bars[i].pos===P;i--) if(sound(i)){ from=false; break; } let to=true; for(let i=b+1;i<s.bars.length&&s.bars[i].pos===P;i++) if(sound(i)){ to=false; break; }
    const high=Math.min(...H.map(e=>Math.min(STOP,e.up?e.se:D.y(e.hi)-6)-(e.n.ferm||e.n.trill?16:e.n.trip&&e.up?11:e.n.slurS||e.n.slurE||e.n.tq&&e.n.tq!=="sl"?(e.up?0:9):0)-(!e.up&&(e.n.stacc||e.n.ten||e.n.accent)?12:0))), yf=Math.max(9-T+(mk.pos?15:0),high-6), y=mk.fin?yf-16:Math.max(8-T,high-11);
    if(mk.pos){ const t=txt(z,H[0].x-6,y+4.5,from?RO[P]||String(P):`(${RO[P]||P})`,{"font-size":13.5,"font-weight":800,"text-anchor":"start","font-family":"Georgia,serif",fill:INK}); let w=0; try{ w=t.getComputedTextLength(); }catch(e){} const x0=H[0].x-2+(w||18), l=r[r.length-1], x1=l.x0+l.w-(to?5:0); if(x1>x0+4) line(z,x0,y,x1,y,1.2,{stroke:INK,"stroke-dasharray":"5 3.5"}); if(to) line(z,x1,y,x1,y+6.5,1.2,{stroke:INK}); }
    if(mk.fin) H.filter(e=>e.v===0&&e.all.length===1&&e.all[0].tb).forEach(e=>{ const f=e.all[0].tb.f, k=f-P+1; if(f===0||(k>=0&&k<=5)) txt(z,e.x,yf,f===0?"0":String(Math.max(1,Math.min(4,k))),{"font-size":10,"font-weight":800}); }); });
  if(mk.str){ let prev=null; row.forEach(q=>{ const P=s.bars[q.b].pos>0, H=q.R.hits.filter(e=>real(e)&&e.v===0&&e.all.length===1&&e.all[0].tb); const cy=Math.min(D.ZH+o.room.low-9,Math.max(...q.R.hits.filter(real).map(e=>Math.max(STOP+55,e.up?D.y(e.lo)+16:e.se+12)+(e.n.dyn||e.n.st?13:0)+(e.n.trip&&!e.up?11:0)))); if(!P) prev=null; H.forEach(e=>{ const tb=e.all[0].tb; if(P?tb.s!==prev:e.n.pin){ el("circle",{cx:e.x,cy,r:6.8,fill:"none",stroke:INK,"stroke-width":1.2},z); txt(z,e.x,cy+3.7,String(tb.s),{"font-size":10.5,"font-weight":800,fill:INK}); } prev=P?tb.s:null; }); }); } };
/* is a slur still open when this bar begins? */
D.slurIn=(s,b)=>[0,1].map(v=>{ let op=false; for(let i=0;i<b;i++) (v?s.bars[i].v2||[]:s.bars[i].ev).forEach(n=>{ if(n.slurS) op=true; if(n.slurE) op=false; }); return op; });
D.txt=txt; D.line=line;
/* small pictures for the keys, drawn with the same music font as the staff */
D.key=(spec)=>{ const svg=el("svg",{viewBox:"0 0 44 34",width:44,height:34,"aria-hidden":"true"}); const g=el("g",{},svg);
  const N=(x,k,dot)=>{ glyph(g,k==="w"?"whole":k==="h"?"half":"head",x,26); if(k!=="w") line(g,x+11.2,24,x+11.2,3,1.3); if(k==="e"||k==="s") glyph(g,k==="e"?"flagUp":"flag16Up",x+10.6,3); if(dot) el("circle",{cx:x+16,cy:22,r:1.9,fill:"currentColor"},g); };
  if(spec.n) N(spec.dot?12:15,spec.n,spec.dot); else if(spec.r) glyph(g,{w:"rw",h:"rh",q:"rq",e:"re",s:"r16"}[spec.r],16,20); else if(spec.gl) glyph(g,spec.gl,spec.x||14,spec.y||24);
  else if(spec.p){ const l=spec.p, k=l.length, st=Math.min(11,34/k), x0=22-(k-1)*st/2-5; const sc=k>3?.72:.85; const hd=l.map((c,i)=>({c,x:x0+i*st})); hd.forEach(q=>{ const G=el("g",{transform:`translate(${q.x} 26) scale(${sc})`},g); glyph(G,"head",0,0); q.s=q.x+11.2*sc; line(g,q.s,25,q.s,8,1.2); if(q.c.length>1) el("circle",{cx:q.x+14*sc,cy:23,r:1.4,fill:"currentColor"},g); }); const bm=hd.filter(q=>q.c[0]!=="q"); if(bm.length>1){ el("rect",{x:bm[0].s-.6,y:7,width:bm[bm.length-1].s-bm[0].s+1.2,height:3,fill:"currentColor"},g); bm.forEach((q,i)=>{ if(q.c[0]!=="s") return; const nx=bm[i+1], pr=bm[i-1]; if(nx&&nx.c[0]==="s") el("rect",{x:q.s-.6,y:11.6,width:nx.s-q.s+1.2,height:2.6,fill:"currentColor"},g); else if(!pr||pr.c[0]!=="s") el("rect",{x:nx?q.s:q.s-4,y:11.6,width:4,height:2.6,fill:"currentColor"},g); }); } else if(bm.length) glyph(g,"flagUp",bm[0].s-.6,8); if(spec.three) txt(g,22,6,"3",{"font-size":8,"font-style":"italic"}); }
  return svg; };
})();
