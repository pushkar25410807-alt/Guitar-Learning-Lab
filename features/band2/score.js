/* Band: drawing. Each pitched part is turned into the notation feature's own bar format and drawn with its engraver; drums, tabla,
   chord names, the shared bar lines and the moving cursor are drawn here. Every part uses the same columns, so beats line up. */
(function(){
"use strict";
const M=window.N2, D=window.N2D, B=window.Band2; if(!M||!D||!B) return;
const LEN={64:"h",32:"q",16:"e",8:"s"}, E=(g,n,a)=>el(n,a,g);
/* one hand of one part, as the notation engraver wants it: written pitch, rests filled in, ties and triplets */
B.toN2=(s,p,hand)=>{ const I=B.INST[p.i], bassy=I.clef==="b"||hand==="l", o={key:mod(s.key+I.tr,12),time:s.time,bars:[],pickup:s.pick?s.pick/48:0,bassNative:bassy}, beat=B.beat(s); let id=1;
  s.bars.forEach((_,b)=>{ const cap=B.cap(s,b), ev=[], ns=(p.b[b]||[]).filter(n=>n.m&&(I.clef!=="grand"||(hand==="l")===(n.h==="l"))).sort((x,y)=>x.t-y.t); let t=0, tg=null;
    const rest=len=>{ if(len%12){ let g=len; while(g>0){ const u=g%32===0?32:g%16===0?16:8; trip({d:LEN[u],r:true,letter:6,oct:4,acc:"",uid:M.uid()},u); g-=u; } return; } M.gap(t,len,beat).forEach(r=>{ delete r.ph; ev.push(r); }); t+=len; };
    const trip=(n,u)=>{ const w=Math.floor(t/(u*3)); if(!tg||tg.w!==w||tg.u!==u||tg.k>=3) tg={w,u,k:0,id:"t"+id++}; tg.k++; n.trip=tg.id; n.dots=0; ev.push(n); t+=u; };
    ns.forEach((n,ni)=>{ if(n.t<t) return; if(n.t>t) rest(n.t-t); const L=Math.min(n.l,(ns[ni+1]?ns[ni+1].t:cap)-n.t,cap-n.t); if(L<=0) return; const sp=[...n.m].sort((x,y)=>y-x).map(m=>{ const q=M.spell(o,m+I.tr); return {letter:q.letter,oct:q.oct,acc:q.acc||""}; });
      const base=Object.assign({uid:M.uid(),r:false,src:n},sp[0]); if(sp[1]) base.hn=sp.slice(1); if(n.w) base.lyric=n.w; if(L%12&&LEN[L]){ base.d=LEN[L]; trip(base,L); return; }
      const v=M.values(Math.floor(L/12)*12); v.forEach((x,i)=>{ const c=i?JSON.parse(JSON.stringify(Object.assign({},base,{src:null}))):base; c.uid=i?M.uid():base.uid; c.src=n; c.d=x.d; c.dots=x.dots; if(i) delete c.lyric; if(i<v.length-1||n.tie) c.tie=true; ev.push(c); }); t+=v.reduce((a,x)=>a+M.len({d:x.d,dots:x.dots}),0); });
    if(t<cap&&ns.length) rest(cap-t); o.bars.push({ev,end:"|",start:"",empty:!ns.length}); });
  M.accidentals(o); if(B.INST[p.i].clef==="g"||p.i==="bass"){ try{ M.tab(o); }catch(e){} } return o; };
const SIGS=[[3,5],[0,5],[4,5],[1,5],[5,4],[2,5],[6,4]], SIGF=[[6,4],[2,5],[5,4],[1,5],[4,4],[0,5],[3,4]];
function head(g,clef,key,time){ let x=2; if(clef==="b"){ bassClef(E(g,"g",{transform:"translate(-2 0)"})); x=38; } else if(clef==="p"){ [6,14].forEach(q=>E(g,"rect",{x:q,y:STOP+10,width:4.5,height:20,fill:"currentColor"})); x=30; } else if(clef==="bol") x=8; else { glyph(g,clef==="g"?"gclef8":"gclef",2,STOP+30); x=33; }
  if(clef!=="p"&&clef!=="bol"){ const f=scaleInfo(key,"major"), n=f.sigCount, st=n>4?7:8.5; for(let i=0;i<n;i++){ const [l,oc]=(f.flats?SIGF:SIGS)[i]; glyph(g,f.flats?"flat":"sharp",x,ny(dia(l,oc)-(clef==="b"?2:0))); x+=st; } if(n) x+=3; }
  if(time&&clef!=="bol"){ const ti=timeInfo(time), dg=(n,y)=>{ let xx=x+(String(n).length>1?0:3); [...String(n)].forEach(c=>{ glyph(g,"ts"+c,xx,y); xx+=c==="1"?10:14; }); }; dg(ti.num,STOP+10); dg(ti.den,STOP+30); x+=ti.num>9?31:23; } return x; }
const headW=(clef,key,time)=>{ const n=clef==="p"||clef==="bol"?0:scaleInfo(key,"major").sigCount; return (clef==="b"?38:clef==="p"?30:clef==="bol"?8:33)+(n?n*(n>4?7:8.5)+3:0)+(time?(timeInfo(time).num>9?31:23):0); };
/* drums: hands above (stems up, joined), the kick below */
const DP={c:10,h:9,o:9,r:8,x:7,s:5,k:1};
function drums(g,s,bar,b,X,off,hits,beat){ const cap=B.cap(s,b), up=bar.map(n=>({n,t:n.t,ks:n.h.filter(k=>k!=="k")})).filter(q=>q.ks.length).sort((a,z)=>a.t-z.t), yb=STOP-24; const G={}; bar.forEach(n=>{ G[n.t]=E(g,"g",{class:"b2-n"}); hits.push({b,t:n.t,l:24,g:G[n.t],n}); });
  up.forEach((q,i)=>{ q.x=X(q.t)+off; const lim=Math.min(up[i+1]?up[i+1].t:cap,(Math.floor(q.t/beat)+1)*beat); q.l=lim-q.t; const lo=Math.min(...q.ks.map(k=>DP[k])); E(G[q.t],"line",{x1:q.x+5.2,x2:q.x+5.2,y1:D.y(lo)-2,y2:yb,stroke:"currentColor","stroke-width":1.2}); });
  bar.forEach(n=>{ const x=X(n.t)+off, h=G[n.t]; n.h.forEach(k=>{ const y=D.y(DP[k]); if("hocr".includes(k)){ E(h,"path",{d:`M${x-4.4} ${y-4.4}l8.8 8.8m0 -8.8l-8.8 8.8`,stroke:"currentColor","stroke-width":1.8,fill:"none"}); if(k==="o") E(h,"circle",{cx:x,cy:y-10,r:2.6,fill:"none",stroke:"currentColor","stroke-width":1.2}); if(k==="c") E(h,"line",{x1:x-9,x2:x+9,y1:y,y2:y,stroke:"currentColor","stroke-width":1}); } else glyph(h,"head",x-6,y); if(k==="k") E(h,"line",{x1:x-5.4,x2:x-5.4,y1:y+1,y2:y+28,stroke:"currentColor","stroke-width":1.2}); }); });
  const wn=q=>Math.floor(q.t/(cap%96===0&&beat===48&&!up.some(z=>z.l<24)?96:beat)), gr=[]; up.forEach(q=>{ const l=gr[gr.length-1]; if(q.l<48&&l&&l.w===wn(q)&&l.q[l.q.length-1].l<48) l.q.push(q); else gr.push({w:wn(q),q:[q]}); });
  gr.forEach(({q})=>{ const a=q[0], z=q[q.length-1]; if(a.l>=48) return; if(q.length<2){ glyph(G[a.t],a.l<24?"flag16Up":"flagUp",a.x+4.6,yb); return; } E(g,"rect",{x:a.x+4.6,y:yb,width:z.x-a.x+1.2,height:4.6,fill:"currentColor"}); q.forEach((e,i)=>{ if(e.l<24){ const n=q[i+1]; E(g,"rect",{x:n?e.x+4.6:e.x-3,y:yb+7,width:n?n.x-e.x+1.2:8.6,height:4.6,fill:"currentColor"}); } }); }); }
function bols(g,s,bar,b,X,off,hits,w){ const fs=Math.min(13,w/Math.max(4,bar.length)*.44); bar.forEach(n=>{ const h=E(g,"g",{class:"b2-n"}); hits.push({b,t:n.t,l:n.l,g:h,n}); const t=D.txt(h,X(n.t)+off,STOP+25,n.b,{"font-size":fs,"font-weight":n.t===0?800:600}); if(n.l<24) E(h,"line",{x1:X(n.t)+off-5,x2:X(n.t)+off+5,y1:STOP+31,y2:STOP+31,stroke:"currentColor"}); }); if(bar.length&&b>=0) D.txt(g,X(0)+off,STOP+8,"×",{"font-size":10,fill:"var(--muted)"}); }
const wholeRest=(g,x)=>glyph(g,"rw",x-7,STOP+10);
/* B.draw(box, s, {parts, W, k, me, tab, from, to, names, ink, minBar}) → {sys, follow(tick), clear(), at(event)} */
B.draw=(box,s,o)=>{ box.innerHTML=""; const k=o.k||.7, W=(o.W||box.clientWidth||320)/k, st=B.starts(s), from=o.from||0, to=o.to==null?s.bars.length-1:o.to, beat=B.beat(s), rows=[];
  o.parts.forEach(i=>{ const p=B.part(s,i); if(!p) return; const I=B.INST[i]; if(I.clef==="p"||I.clef==="bol") rows.push({i,p,clef:I.clef,key:0,first:true}); else if(I.clef==="grand"){ const r=B.toN2(s,p,"r"), l=B.toN2(s,p,"l"); rows.push({i,p,clef:"t",key:r.key,n:r,first:true,brace:true},{i,p,clef:"b",key:l.key,n:l}); } else { const n=B.toN2(s,p); rows.push({i,p,clef:I.clef,key:n.key,n,first:true,tab:o.tab&&(i==="guitar"||i==="bass")}); } });
  const minL=b=>Math.min(48,...rows.flatMap(r=>(r.p.b[b]||[]).flatMap(n=>[n.l&&!n.h?n.l:48,(n.t%48)||48,n.h&&typeof n.h!=="string"?24:48]).map(x=>x%16===0&&x%12?16:x%24===0?24:x%12===0?12:8))); const need=b=>o.minBar||Math.max(70,B.cap(s,b)/minL(b)*(minL(b)<=12?15:19)+10);
  const hw=t=>Math.max(...rows.map(r=>headW(r.clef,r.key,t&&o.time!==false?s.time:null)))+4, sys=[]; for(let b=from;b<=to;){ let x=hw(b===from), z=b; x+=need(b); while(z<to&&z-b<(o.max||4)-1&&x+need(z+1)<=W-2){ z++; x+=need(z); } sys.push({a:b,z}); b=z+1; }
  if(sys.length>1){ const l=sys[sys.length-1], q=sys[sys.length-2]; if(l.a===l.z&&q.z-q.a>=2){ q.z--; l.a--; } }
  const chords=o.chords!==false&&s.bars.some(b=>(b.ch||[]).length), hitsAll=[];
  sys.forEach((y,si)=>{ const lead=hw(si===0), sum=[]; let tot=0; for(let b=y.a;b<=y.z;b++){ const n=need(b); sum.push(n); tot+=n; } const f=(W-1-lead)/tot; let x=lead; y.x=sum.map(n=>{ const q=x; x+=n*f; return {x:q,w:n*f}; });
    const svg=el("svg",{class:"b2-svg",width:W*k,role:"img","aria-label":`Bars ${y.a+1} to ${y.z+1}`},box), root=E(svg,"g",{transform:`scale(${k})`}); let Y=chords?18:6; y.top=Y;
    const offB=[]; for(let b=y.a;b<=y.z;b++) offB[b]=Math.min(minL(b)/B.cap(s,b)*y.x[b-y.a].w/2,20);
    rows.forEach((r,ri)=>{ let hi=STOP-(r.first&&o.names!==false?31:14), lo=STOP+50; const words=r.i==="voice"&&r.n&&r.n.bars.slice(y.a,y.z+1).some(q=>q.ev.some(n=>n.lyric));
      if(r.n) for(let b=y.a;b<=y.z;b++) r.n.bars[b].ev.forEach(n=>{ if(n.r) return; const ps=M.all(n).map(q=>D.p(r.n,q)), a=Math.max(...ps), c=Math.min(...ps), up=(a+c)/2<4; hi=Math.min(hi,D.y(a)-(up&&n.d!=="w"?36:9)); lo=Math.max(lo,D.y(c)+(up||n.d==="w"?9:36)); }); if(r.clef==="p"){ hi=STOP-(o.names===false?28:44); lo=STOP+66; } if(r.clef==="bol"){ hi=STOP-(o.names===false?6:14); lo=STOP+36; } if(r.clef==="t"||r.clef==="g") lo=Math.max(lo,STOP+58); if(r.i==="guitar") lo=Math.max(lo,STOP+70);
      hi=Math.max(hi,STOP-64); lo=Math.min(lo,STOP+104); const lyY=words?lo+12:null; if(words) lo+=18; const tabY=r.tab?lo+14:null; if(r.tab) lo+=14+(M.open(r.n).length-1)*11+8;
      const z0=Y-hi, g=E(root,"g",{transform:`translate(0 ${z0})`}); if(o.me===r.i&&rows.length>1) E(g,"rect",{x:0,y:hi+1,width:W,height:lo-hi-1,rx:10,class:"b2-me"},g);
      if(r.clef!=="bol") for(let i=0;i<5;i++) E(g,"line",{x1:0,x2:W-1,y1:STOP+i*GAP,y2:STOP+i*GAP,stroke:"currentColor","stroke-width":.9,opacity:.75}); else E(g,"line",{x1:0,x2:W-1,y1:STOP+36,y2:STOP+36,stroke:"var(--line)"});
      head(g,r.clef,r.key,si===0&&o.time!==false?s.time:null); if(r.first&&o.names!==false) D.txt(g,2,(r.clef==="bol"?hi+12:Math.min(STOP-19,hi+12)),B.INST[r.i].name+(o.me===r.i&&rows.length>1?" · my part":""),{"text-anchor":"start","font-size":13,"font-weight":800,class:o.me===r.i?"b2-men":""});
      if(tabY!=null) D.tabLines(g,r.n,14,W-15,tabY,true);
      for(let b=y.a;b<=y.z;b++){ const {x,w}=y.x[b-y.a], X=t=>x+t/B.cap(s,b)*w, bar=r.p.b[b]||[]; if(!bar.length||(r.n&&r.n.bars[b].empty)){ if(r.clef!=="bol") wholeRest(g,x+w/2); else D.txt(g,x+w/2,STOP+25,"–",{fill:"var(--muted)"}); }
        else if(r.clef==="p") drums(g,s,bar,b,X,offB[b],hitsAll,beat); else if(r.clef==="bol") bols(g,s,bar,b,X,offB[b],hitsAll,w);
        else { const nb_=r.n.bars[b], ls=nb_.ev.map(n=>M.len(n)), own=Math.min(Math.min(B.beat(s)===24?24:M.beat(r.n),...ls)/B.cap(s,b)*w/2,22), R=D.bar(g,r.n,b,{x0:x+offB[b]-own,w,zone:0,sheet:true,lyY,lines:["lyric"],lyS:12.5,tabY,tabBg:"var(--b2-paper,var(--surface))"}); R.z.lastChild.remove(); if(tabY!=null) g.lastChild.remove(); R.hits.forEach(h=>{ if(h.g){ h.g.classList.add("b2-n"); hitsAll.push({b,t:h.t,l:h.len,g:h.g,n:h.n.src,i:r.i}); } }); }
        if(r.clef!=="bol"){ const e=x+w-.6, end=b===s.bars.length-1; if(end){ E(g,"line",{x1:e-1.5,x2:e-1.5,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":3.4}); E(g,"line",{x1:e-6,x2:e-6,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1}); } else E(g,"line",{x1:e,x2:e,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1.1}); }
        else E(g,"line",{x1:x+w-.6,x2:x+w-.6,y1:STOP+6,y2:STOP+36,stroke:"currentColor","stroke-width":1}); }
      r.y0=z0+STOP; r.y1=z0+STOP+40; Y+=lo-hi+(rows.length>1?4:0); });
    if(rows.length>1) E(root,"rect",{x:0,y:rows[0].y0,width:1.8,height:rows[rows.length-1].y1-rows[0].y0,fill:"currentColor"});
    for(let b=y.a;b<=y.z;b++){ const {x,w}=y.x[b-y.a], B_=s.bars[b]; if(chords) (B_.ch||[]).forEach(c=>D.txt(root,x+c.t/B.cap(s,b)*w+offB[b],12,c.n,{"font-size":13,"font-weight":800,class:"b2-ch"})); if(o.nums!==false&&o.names!==false) D.txt(root,x-3,chords?12:9,String(b+1),{"font-size":9.5,"font-weight":700,fill:"var(--muted)","text-anchor":"end"}); if(B_.lab) D.txt(root,Math.max(12,x-20),12,B_.lab,{"font-size":11,"font-weight":800,class:"b2-lab"}); }
    y.cur=E(root,"rect",{x:-20,y:y.top-2,width:2.6,height:Y-y.top,rx:1.3,class:"b2-cur"}); svg.setAttribute("height",Math.ceil((Y+3)*k)); y.svg=svg; y.off=offB; y.H=(Y+3)*k; });
  const by={}; hitsAll.forEach(h=>{ (by[h.b]=by[h.b]||[]).push(h); }); let on=[], cs=null, k_=k;
  const R={sys,k,W,hits:hitsAll,rows,
    place(b,t){ const y=sys.find(q=>b>=q.a&&b<=q.z); if(!y) return null; const c=y.x[b-y.a]; return {y,x:Math.min(c.x+t/B.cap(s,b)*c.w+y.off[b],c.x+c.w-1)}; },
    follow(p){ if(p==null||p<0){ R.clear(); return null; } let b=0; while(b<s.bars.length-1&&p>=st[b+1]) b++; const t=p-st[b], q=R.place(b,t); on.forEach(h=>{ if(h.b!==b||t<h.t||t>=h.t+h.l) h.g.classList.remove("on"); }); on=(by[b]||[]).filter(h=>t>=h.t&&t<h.t+h.l); on.forEach(h=>h.g.classList.add("on")); if(cs&&(!q||cs!==q.y)) cs.cur.setAttribute("x",-20); if(q){ cs=q.y; cs.cur.setAttribute("x",(q.x-1.3).toFixed(1)); } return q&&{b,y:q.y}; },
    clear(){ on.forEach(h=>h.g.classList.remove("on")); on=[]; if(cs) cs.cur.setAttribute("x",-20); cs=null; },
    find(ev){ const r=box.getBoundingClientRect(), y=sys.find(q=>{ const a=q.svg.getBoundingClientRect(); return ev.clientY>=a.top&&ev.clientY<a.bottom; }); if(!y) return null; const x=(ev.clientX-y.svg.getBoundingClientRect().left)/k; for(let b=y.a;b<=y.z;b++){ const c=y.x[b-y.a]; if(x<c.x+c.w||b===y.z) return {b,t:Math.max(0,Math.min(B.cap(s,b)-1,(x-c.x)/c.w*B.cap(s,b)))}; } } };
  return R; };
})();
