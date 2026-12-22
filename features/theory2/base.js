/* Scales, Chords and Keys: what the three pages share. The pinned panel, the zoomed neck, tabs, and the one key they all use.
   The neck here is a second view of the marks the earlier engine already works out, so every option it has shows up on it. */
(function(){
"use strict";
const {h,escH,icon,S,seg,sheet,btn}=App;
const T={};
const still=()=>document.documentElement.dataset.motion==="reduce"||matchMedia("(prefers-reduced-motion: reduce)").matches;
const cap=pc=>KEYNAMES[pc].split("/")[0];

/* ---------- the shared key ---------- */
T.info=()=>scaleInfo(ex.root,ex.scale);
T.mode=()=>chordsOf(T.info())[0].q==="min"?"minor":"major";
T.keyInfo=()=>scaleInfo(ex.root,T.mode());
T.keyName=(r=ex.root,m=T.mode())=>nname(scaleInfo(r,m).notes[0])+" "+m;
T.setKey=(root,mode)=>{ if(mode&&mode!==T.mode()){ ex.scale=mode; store.set("scale",mode); } ex.root=root; ex.step=-1; ex.chord=null; ex.changed=null; store.set("root",root); renderEx(); };
T.setScale=id=>{ ex.scale=id; ex.step=-1; ex.chord=null; ex.changed=null; store.set("scale",id); renderEx(); };
T.setPos=p=>{ ex.pos=p; ex.step=-1; store.set("pos",p); renderEx(); };
T.keySheet=(done)=>sheet((box,close)=>{ const sh=h("div",{class:"t2-sheet"}); box.appendChild(sh); const draw=()=>{ sh.innerHTML=""; const m=T.mode(); sh.appendChild(App.h2row("Key")); sh.appendChild(seg([["major","Major"],["minor","Minor"]],m,v=>{ T.setKey(ex.root,v); done&&done(); draw(); }));
    sh.appendChild(T.keyGrid(()=>{ done&&done(); close(); })); }; draw(); },{label:"Key"});
T.keyGrid=(on)=>T.grid(4,KEYNAMES.map((k,pc)=>T.tile(k.replace("/"," / "),INDIAN_SCALE[pc],{on:pc===ex.root,go:()=>{ T.setKey(pc); on&&on(pc); }})));

/* ---------- small parts ---------- */
T.tile=(label,sub,o={})=>{ const b=h("button",{type:"button",class:"t2-t"+(o.cls?" "+o.cls:"")+(String(label).length>5?" lg":""),"aria-pressed":o.on==null?null:String(!!o.on),"aria-label":o.aria||null,html:`<b>${o.html?label:escH(label)}</b>${sub?`<small>${escH(sub)}</small>`:""}`}); if(o.on==null) b.removeAttribute("aria-pressed"); if(!o.aria) b.removeAttribute("aria-label"); b.onclick=o.go||null; if(o.off) b.disabled=true; return b; };
T.grid=(n,kids,cls="")=>{ const d=h("div",{class:"t2-g "+cls,style:`grid-template-columns:repeat(${n},minmax(0,1fr))`}); kids.forEach(k=>k&&d.appendChild(k)); return d; };
T.lab=(t,aside)=>h("div",{class:"t2-lab"},h("span",{text:t}),aside?h("em",{text:aside}):null);
T.note=t=>h("p",{class:"t2-note",html:t});
T.more=(title,node,o={})=>{ const d=h("details",{class:"t2-more"},h("summary",{text:title}),h("div",{class:"t2-morein"})); [].concat(node).forEach(n=>n&&d.lastChild.appendChild(n)); if(o.id) d.id=o.id; if(o.on) d.addEventListener("toggle",()=>o.on(d.open)); return d; };
T.ib=(html,aria,on,cls="")=>{ const b=h("button",{type:"button",class:"t2-ib "+cls,"aria-label":aria,html}); b.onclick=on; return b; };
T.head=()=>{ const t=h("b"),s=h("small"),acts=h("div",{class:"t2-acts"}); const d=h("div",{class:"t2-hd"},h("div",{class:"t2-ti"},t,s),acts); d.set=(a,b)=>{ if(t.textContent!==a) t.textContent=a; if(s.textContent!==b) s.textContent=b; }; d.acts=acts; return d; };
T.tabs=(page,items,draw)=>{ const bar=h("div",{class:"t2-tabs",role:"tablist"}), body=h("div",{class:"t2-body",role:"tabpanel"}); let cur=S.get("t2tab-"+page,items[0][0]); if(!items.some(i=>i[0]===cur)) cur=items[0][0];
  const o={bar,body,get cur(){return cur;},go(v,quiet){ if(!items.some(i=>i[0]===v)) return; cur=v; if(!quiet) S.set("t2tab-"+page,v); o.draw(); },draw(){ [...bar.children].forEach(b=>b.setAttribute("aria-selected",String(b.dataset.v===cur))); const open=o._t===cur?[...body.querySelectorAll("details[open] > summary")].map(x=>x.textContent):[]; o._t=cur; T.park(body); body.innerHTML=""; draw(cur,body); open.forEach(t=>body.querySelectorAll("details > summary").forEach(x=>{ if(x.textContent===t) x.parentNode.open=true; })); }};
  items.forEach(([v,l])=>bar.appendChild(h("button",{type:"button",role:"tab","data-v":v,onclick:()=>o.go(v)},l))); return o; };
/* parts borrowed from the earlier page go back to it before a tab is cleared, so nothing is ever lost */
T.lend=(id,up)=>{ let n=document.getElementById(id); if(n&&up) n=n.closest(up); if(!n) return null; if(!n._home) n._home=n.parentNode; n.hidden=false; n.classList.add("t2-lent"); return n; };
T.park=box=>box.querySelectorAll(".t2-lent").forEach(n=>n._home&&n._home.appendChild(n));
T.tempo=(get,set)=>sheet((sh,close)=>{ sh.appendChild(App.h2row("Tempo")); const v=h("b",{class:"t2-bpm",text:get()}); const r=h("input",{type:"range",min:"40",max:"200",step:"1",value:String(get()),"aria-label":"Tempo"}); const put=x=>{ x=Math.max(40,Math.min(200,Math.round(x))); r.value=x; v.textContent=x; set(x); }; r.oninput=()=>put(+r.value); let taps=[];
  sh.append(h("div",{class:"t2-temporow"},T.ib("−","Slower",()=>put(+r.value-5)),h("div",{},v,h("small",{text:"beats a minute"})),T.ib("+","Faster",()=>put(+r.value+5))),r,h("div",{class:"row2"},btn("Tap the beat",{on:()=>{ const n=performance.now(); taps=taps.filter(t=>n-t<2500); taps.push(n); if(taps.length>2) put(60000*(taps.length-1)/(n-taps[0])); }}),btn("Done",{pri:true,on:close}))); },{label:"Tempo"});
T.setTempo=v=>{ ex.tempo=v; store.set("tempo",v); const r=document.getElementById("tempo"); if(r) r.value=v; const l=document.getElementById("tempoVal"); if(l) l.textContent=v; };

/* ---------- the neck ----------
   marks: {s,f,label,k,badge,dim,small,ring,play,hue}; k: r root, t 3rd/5th or chord tone, n scale note, d faint.  Opens at the nut when from is 0. */
const NS="http://www.w3.org/2000/svg", E=(p,t,a,txt)=>{ const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); if(txt!=null) e.textContent=txt; p.appendChild(e); return e; };
T.neck=(host,o)=>{
  const H=o.h||146, from=Math.max(0,o.from), to=Math.min(FRETS,o.to), f1=Math.max(from,1), n=to-f1+1, strings=o.strings||6;
  const wide=n>8, L=from===0?30:14, fw=wide?42:(332-L-4)/n, W=L+fw*n+4, rh=(H-22)/(strings-.4), bh=rh*(strings-1)+20, y=s=>14+(s-1)*rh, x=f=>f===0?14:L+(f-f1+.5)*fw;
  const sig=[W,H,from,to,strings].join(); let svg=host._svg;
  if(!svg||host._sig!==sig){ host.innerHTML=""; svg=host._svg=document.createElementNS(NS,"svg"); host._sig=sig; svg.setAttribute("viewBox",`0 0 ${W} ${H}`); svg.setAttribute("role","img"); svg.style.cssText=wide?`width:${W}px;height:${H}px`:"width:100%;height:auto"; host.classList.toggle("wide",wide); host.classList.add("t2-neck");
    E(svg,"rect",{x:L,y:4,width:W-L-2,height:bh,rx:5,fill:"var(--board,#3a2922)"});
    for(let i=0;i<=n;i++) E(svg,"line",{x1:L+i*fw,x2:L+i*fw,y1:4,y2:4+bh,stroke:"var(--fret,#d9cfc0)","stroke-width":from===0&&i===0?6:1.4});
    for(let f=f1;f<=to;f++){ if([3,5,7,9,15,17].includes(f)) E(svg,"circle",{cx:x(f),cy:14+rh*(strings-1)/2,r:4,fill:"var(--inlay,#8f7d70)",opacity:.6}); if(f===12) [1.5,strings-.5].forEach(s=>E(svg,"circle",{cx:x(f),cy:y(s),r:4,fill:"var(--inlay,#8f7d70)",opacity:.6})); E(svg,"text",{x:x(f),y:H-1,"font-size":10,"font-weight":700,"text-anchor":"middle",fill:"var(--muted)"},f); }
    for(let s=1;s<=strings;s++) E(svg,"line",{x1:from===0?22:L,x2:W-2,y1:y(s),y2:y(s),stroke:"var(--string,#e6ddd0)","stroke-width":.8+s*.28});
    svg._g=E(svg,"g",{});
    svg.addEventListener("click",ev=>{ const r=svg.getBoundingClientRect(), px=(ev.clientX-r.left)*W/r.width, py=(ev.clientY-r.top)*H/r.height; const s=Math.max(1,Math.min(strings,Math.round((py-14)/rh)+1)); const f=from===0&&px<L?0:Math.max(f1,Math.min(to,f1+Math.floor((px-L)/fw))); host._tap&&host._tap(s,f); });
    host.appendChild(svg); }
  host._tap=o.tap||((s,f)=>{ ctx(); play(OPEN[s]+f); T.ping(host,s,f); });
  host._xy=(s,f)=>[x(f),y(s)]; svg.setAttribute("aria-label",o.aria||"Guitar neck");
  const g=svg._g; g.innerHTML=""; const C={r:["var(--root,#f2a33a)","var(--root-ink,#1d1300)"],t:["#2a6bd8","#fff"],n:["#fff","#1c2430"],d:["#6d5f57","#e4dbd3"],g:["#1d9a68","#fff"],s:["#8b5cf6","#fff"],b:["#d2402f","#fff"]};
  (o.mute||[]).forEach(s=>E(g,"text",{x:14,y:y(s)+4.5,"font-size":13,"font-weight":800,"text-anchor":"middle",fill:"var(--muted)"},"×"));
  if(from===0) for(let s=1;s<=strings;s++) if(!(o.mute||[]).includes(s)&&!o.marks.some(m=>m.s===s&&m.f===0)) E(g,"text",{x:12,y:y(s)+4,"font-size":11,"font-weight":700,"text-anchor":"middle",fill:"var(--muted)",opacity:.8},(strings===4?["G","D","A","E"]:["e","B","G","D","A","E"])[s-1]);
  const order=o.marks.slice().sort((a,b)=>(a.dim||a.k==="d"?0:1)-(b.dim||b.k==="d"?0:1));
  order.forEach(m=>{ if(m.f<from||m.f>to||(m.f===0&&from>0)||m.s>strings) return; const c=C[m.k]||C.n, r=m.small||m.k==="d"?8:11; const q=m.dim?E(g,"g",{opacity:.25}):g, cx=x(m.f), cy=y(m.s);
    if(m.hue!=null) E(q,"circle",{cx,cy,r:r+1.6,fill:"none",stroke:`var(--pc${m.hue})`,"stroke-width":2.6});
    if(m.play) E(q,"circle",{cx,cy,r:r+4,fill:"none",stroke:"#ffd54a","stroke-width":3.4});
    else if(m.ring) E(q,"circle",{cx,cy,r:r+2.6,fill:"none",stroke:m.ring==="st"?"#e6ddd0":"#c39bff","stroke-width":m.ring==="st"?1.6:2.6,"stroke-dasharray":m.ring==="st"?"3 2.5":"none"});
    E(q,"circle",{cx,cy,r:m.play?r+1.5:r,fill:c[0],stroke:m.k==="n"&&m.f===0?"#8b95a5":"none","stroke-width":1.2});
    if(m.label!=null&&m.label!=="") E(q,"text",{x:cx,y:cy+3.7,"font-size":String(m.label).length>3?8:r===8?9:10.4,"font-weight":800,"text-anchor":"middle",fill:c[1],style:"pointer-events:none"},m.label);
    if(m.badge!=null){ E(q,"circle",{cx:cx+10,cy:cy-8,r:6.2,fill:"var(--surface)",stroke:"var(--ink)","stroke-width":1}); E(q,"text",{x:cx+10,y:cy-4.9,"font-size":String(m.badge).length>1?7:8.6,"font-weight":800,"text-anchor":"middle",fill:"var(--ink)"},m.badge); } });
  if(wide){ const p=order.find(m=>m.play); const c=p?x(p.f):null; if(c!=null&&(c<host.scrollLeft+40||c>host.scrollLeft+host.clientWidth-40)) host.scrollTo({left:c-host.clientWidth/2,behavior:still()?"auto":"smooth"}); }
  return svg; };
T.ping=(host,s,f)=>{ const [cx,cy]=host._xy(s,f); const c=E(host._svg,"circle",{cx,cy,r:15,fill:"none",stroke:"#ffd54a","stroke-width":3}); setTimeout(()=>c.remove(),380); };
/* frets to show around a set of marks: never fewer than five, open strings only when they are used */
T.span=(fr,least=5)=>{ const u=fr.filter(f=>f>0); let lo=u.length?Math.min(...u):1, hi=u.length?Math.max(...u):4; const open=fr.includes(0); if(open||lo<=2&&hi<=5) lo=0; const first=Math.max(lo,1); if(hi-first+1<least) hi=first+least-1; if(hi>FRETS){ lo-=hi-FRETS; hi=FRETS; } return [lo,hi]; };

/* where the five positions lie on the whole neck; tap one to go there */
T.map=(host,on)=>{ const ps=positions(T.info().parent), u=332/(FRETS+1); host.classList.add("t2-map"); host.innerHTML=""; const all=h("button",{type:"button",class:"t2-all","aria-pressed":String(ex.pos==="all"),onclick:()=>on("all")},"All"); const s=document.createElementNS(NS,"svg"); s.setAttribute("viewBox","0 0 332 36"); s.setAttribute("role","group"); s.setAttribute("aria-label","Positions on the neck");
  E(s,"rect",{x:0,y:1,width:332,height:34,rx:6,fill:"var(--chip)"}); for(let f=1;f<=FRETS;f++) E(s,"line",{x1:f*u,x2:f*u,y1:1,y2:35,stroke:"var(--line)"});
  ps.forEach((p,i)=>{ const sel=ex.pos===i, y=i%2?19:3, w=(p.b-p.a+1)*u-2, g=E(s,"g",{role:"button",tabindex:0,"aria-label":`Position ${i+1}, frets ${p.a} to ${p.b}`,"aria-pressed":String(sel),"data-i":i,style:"cursor:pointer"}); E(g,"rect",{x:p.a*u,y:i%2?18:0,width:w+2,height:18,fill:"transparent"}); E(g,"rect",{x:p.a*u+1,y,width:w,height:14,rx:5,fill:sel?"var(--accent)":"var(--surface)",stroke:"var(--accent)","stroke-opacity":sel?1:.5}); E(g,"text",{x:p.a*u+1+w/2,y:y+11,"font-size":11,"font-weight":800,"text-anchor":"middle",fill:sel?"var(--accent-ink)":"var(--accent-strong)"},i+1); });
  s.addEventListener("click",ev=>{ const r=s.getBoundingClientRect(), f=(ev.clientX-r.left)/r.width*(FRETS+1), row=(ev.clientY-r.top)/r.height>.5?1:0; let best=null; ps.forEach((p,i)=>{ const d=(f<p.a?p.a-f:f>p.b+1?f-p.b-1:0)+(i%2===row?0:.8); if(!best||d<best.d) best={d,i}; }); on(best.i); });
  host.append(all,s); };

/* ---------- listen to the earlier engine ---------- */
T.on={}; T.marks={}; T.run=false;
const dm=window.drawMarks; window.drawMarks=function(svg,marks){ const r=dm.apply(this,arguments); if(svg&&svg._t2) svg._t2(marks); return r; };
const re=window.renderEx; window.renderEx=function(){ const r=re.apply(this,arguments); if(T.run&&ex.hlMidi==null) T.run=false; T.on.ex&&T.on.ex(); return r; };
const pr=window.playRun; window.playRun=function(){ const r=pr.apply(this,arguments); T.run=playTimers.length>0; T.on.ex&&T.on.ex(); return r; };
const sp=window.stopPlayback; window.stopPlayback=function(){ const r=sp.apply(this,arguments); T.run=false; T.on.ex&&T.on.ex(); return r; };
T.busy=()=>T.run||ex.hlMidi!=null||!!ex.looping||bt.on;
T.stop=()=>{ if(T.busy()) stopPlayback(); };
T.cap=cap; T.E=E; window.T2=T;

/* the circle is now called Keys on the Play and Tools pages */
["play","tools"].forEach(n=>{ const sc=App.screens[n], b0=sc.build; sc.build=function(b){ const r=b0.apply(this,arguments); b.querySelectorAll(".tile > b").forEach(t=>{ if(t.textContent==="Circle of fifths"){ t.textContent="Keys"; const s=t.nextElementSibling; if(s) s.textContent="Circle of fifths, chords, quiz"; } }); return r; }; });
})();
