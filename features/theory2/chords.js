/* Chords: Explore (the shape on the neck) and Practice (changing between two shapes). */
(function(){
"use strict";
const T=T2, {h,escH,icon,S,seg,go,btn,toast,Log}=App;
const Q={maj:"maj",min:"min",dim:"dim",aug:"aug",other:"sus4"};
const TYPES=CHORD_TYPES.slice().sort((a,b)=>b.sym.length-a.sym.length);
const pcOf=(l,a)=>mod([0,2,4,5,7,9,11]["CDEFGAB".indexOf(l)]+(a==="♯"||a==="#"?1:a?-1:0),12);
const parse=nm=>{ const m=/^([A-G])([♯♭#b]?)(.*)$/.exec(nm); if(!m) return null; const t=TYPES.find(t=>t.sym===m[3]); return t?{r:pcOf(m[1],m[2]),t:t.id,n:nm}:null; };
T.parseChord=parse;
const shape=(r,t)=>voicings(r,t)[0]||null;
const short=v=>{ const m=/root fret (\d+)/.exec(v.n); return v.open?"Open":(/-shape/.test(v.n)?v.n.split("-shape")[0]+" shape":/6th/.test(v.n)?"Root on 6th":/5th/.test(v.n)?"Root on 5th":/4th/.test(v.n)?"Root on 4th":v.n.split(" (")[0])+(m?" · "+m[1]:""); };
/* the seven chords of the shared key, as chord-page roots and types */
const inKey=(sev)=>{ const info=T.keyInfo(), base=info.notes; return chordsOf(info).map((c,i)=>{ let t=Q[c.q]; if(sev){ const sv=mod(base[(i+6)%7].pc-c.notes[0].pc,12); t=c.q==="maj"?(sv===11?"maj7":"7"):c.q==="min"?"m7":c.q==="dim"?(sv===9?"dim7":"m7b5"):t; } return {r:c.notes[0].pc,t,rn:c.rn+(sev?"7":""),name:nname(c.notes[0])+CT[t].sym}; }); };
T.inKey=inKey;

/* ---------- Explore ---------- */
const C={ns:null};
/* write a black-key chord the way the shared key writes it */
C.spell=r=>{ if(isNat(r)) return; const n=T.keyInfo().notes.find(x=>x.pc===r); if(n&&n.acc) ch.flat[r]=n.acc<0; };
C.pick=(r,t,vi=0,quiet)=>{ ch.root=r; ch.type=t; ch.vi=vi; store.set("chRoot",r); store.set("chType",t); C.ns=null; const v=voicings(r,t)[vi]; if(v&&!quiet) strumV(v); renderChordTab(); };
C.favs=()=>S.get("chFavs",[]);
C.nm=()=>chName(ch.root,ch.type);
const LAB=[["fing","1·2·3","fingers"],["int","R 3 5","intervals"],["name","A B C","notes"]];
C.paint=()=>{ if(!C.on||!C.host) return; if(C.ns){ C.nsPaint(); return; }
  const tones=chordSpell(ch.root,ch.type), v=voicings(ch.root,ch.type)[ch.vi], nm=C.nm(), lab=S.get("t2chlab","fing");
  C.hd.set(nm+(CT[ch.type].id==="maj"?" major":CT[ch.type].id==="min"?" · minor":""),`${tones.map(nname).join(" ")} · ${CT[ch.type].ints.map(i=>SAR[i%12]).join(" ")} · ${CT[ch.type].lab.join(" ")}`);
  C.lb.textContent=LAB.find(l=>l[0]===lab)[1]; const fv=C.favs().includes(nm); C.fb.innerHTML=heart(fv); C.fb.setAttribute("aria-pressed",String(fv)); C.fb.setAttribute("aria-label",fv?"Remove from favourites":"Add to favourites"); C.hd.acts.hidden=false; C.pb.hidden=!v;
  const marks=[]; const L=pc=>{ const t=tones.find(t=>t.pc===pc); return lab==="name"?nname(t):t.lab; }; const [lo,hi]=v?T.span(v.frets.filter(f=>f!=null)):[0,5];
  if(ch.all) for(let s=1;s<=6;s++) for(let f=lo;f<=hi;f++){ const pc=(OPEN[s]+f)%12; if(tones.some(t=>t.pc===pc)&&!(v&&v.frets[6-s]===f)) marks.push({s,f,label:L(pc),k:"d",small:true}); }
  if(v) v.frets.forEach((f,i)=>{ if(f==null) return; const s=6-i, pc=(OPEN[s]+f)%12; marks.push({s,f,label:lab==="fing"?(f===0?"0":v.fg[i]||""):L(pc),k:pc===ch.root?"r":"t"}); });
  const mute=v&&lo===0?v.frets.map((f,i)=>f==null&&!(ch.all&&marks.some(m=>m.s===6-i&&m.f===0))?6-i:0).filter(Boolean):[];
  T.neck(C.host,{from:lo,to:hi,marks,mute,aria:`${nm} on the neck${v?", "+v.n:""}`}); C.shapes(); const sg=[ch.root,ch.type,ex.root,T.mode(),C.favs().join(),ch.all,ch.vi].join("|"); if(sg!==C.last){ C.last=sg; C.tabs.draw(); } };
const heart=on=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="${on?"#e5484d":"none"}" stroke="${on?"#e5484d":"currentColor"}" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5 4 12.6a5 5 0 0 1 7.1-7.1l.9.9.9-.9A5 5 0 0 1 20 12.6z"/></svg>`;
const thumb=(v,r)=>{ const s=chordBox(v,{rootPc:r}); s.removeAttribute("width"); s.removeAttribute("height"); s.setAttribute("aria-hidden","true"); return s; };
C.shapes=()=>{ const vs=voicings(ch.root,ch.type), sg=[ch.root,ch.type,ch.vi].join(); if(C.row._s===sg) return; C.row._s=sg; C.row.innerHTML=""; vs.forEach((v,i)=>{ const b=h("button",{type:"button",class:"t2-sh","aria-pressed":String(i===ch.vi),"aria-label":`${C.nm()}, ${v.n}`,onclick:()=>{ ch.vi=i; strumV(v); renderChordTab(); }}); b.append(thumb(v,ch.root),h("small",{text:short(v)})); C.row.appendChild(b); });
  C.row.appendChild(h("button",{type:"button",class:"t2-sh ns",onclick:C.nsOpen,html:`${icon("search",20,2.2)||""}<b>Name a shape</b>`})); };
C.build=box=>{ C.hd=T.head(); C.lb=T.ib("","What the dots show: fingers, intervals or notes",()=>{ const i=LAB.findIndex(l=>l[0]===S.get("t2chlab","fing")); S.set("t2chlab",LAB[(i+1)%3][0]); C.paint(); },"w"); C.fb=T.ib("","Favourite",()=>{ const n=C.nm(), f=C.favs(); S.set("chFavs",f.includes(n)?f.filter(x=>x!==n):f.concat(n).slice(-24)); C.paint(); }); C.pb=T.ib(icon("playf",18),"Strum",()=>{ const v=voicings(ch.root,ch.type)[ch.vi]; if(v) strumV(v); },"p"); C.hd.acts.append(C.lb,C.fb,C.pb);
  C.host=h("div"); C.row=h("div",{class:"t2-shapes"}); C.nsBox=h("div",{class:"t2-body",hidden:true}); C.tabs=T.tabs("chords",[["key","In a key"],["any","Any chord"],["info","Details"]],C.tab); C.main=h("div",{class:"t2"},C.row,C.tabs.bar,C.tabs.body);
  box.append(h("div",{class:"t2-pin"},h("section",{class:"t2-panel"},C.hd,C.host)),C.main,C.nsBox); };
C.tab=(t,d)=>{ const nm=C.nm();
  if(t==="key"){ const cs=inKey(false), sv=inKey(true), at=cs.findIndex(c=>c.r===ch.root), cur=at>=0&&[cs[at].t,sv[at].t].includes(ch.type)?at:-1;
    d.append(T.grid(7,cs.map((c,i)=>T.tile(c.name,c.rn,{on:i===cur,go:()=>{ C.spell(c.r); C.pick(c.r,ch.type===sv[cur>=0?cur:0].t&&cur>=0?sv[i].t:c.t); }})),"tight"));
    const on7=cur>=0&&ch.type===sv[cur].t; const mate=cs[cur===0?4:0], mn=mate.name; const base=cur>=0?cs[cur]:null;
    d.append(T.grid(3,[T.tile("Key: "+T.keyName(),"change",{go:()=>T.keySheet(C.paint)}),T.tile(on7?"Plain chord":"+ 7th",base?(on7?`${nm} → ${base.name}`:`${nm} → ${sv[cur].name}`):"pick a chord above",{off:cur<0,go:()=>C.pick(ch.root,on7?cs[cur].t:sv[cur].t)}),T.tile("Practice",`${nm} ↔ ${mn===nm?cs[3].name:mn}`,{cls:"pri",go:()=>{ S.set("chPair",[nm,mn===nm?cs[3].name:mn]); go("chords","practise",{replace:true}); }})]));
    d.append(T.more(((window.PROFILE&&PROFILE().voicings)||"open").startsWith("open")?"Common open chords":"More shapes for your guitar",C.common())); }
  if(t==="any"){ const fv=C.favs().map(parse).filter(Boolean); if(fv.length) d.append(T.lab("Favourites"),T.grid(5,fv.map(c=>T.tile(c.n,null,{on:c.r===ch.root&&c.t===ch.type,go:()=>C.pick(c.r,c.t)})),"tight"));
    d.append(T.lab("Root"),T.grid(6,KEYNAMES.map((k,i)=>T.tile(isNat(i)?k:chName(i,"maj"),null,{on:i===ch.root,go:()=>C.pick(i,ch.type)})),"tight"));
    if(!isNat(ch.root)) d.append(T.grid(2,[[1,SHARP],[-1,FLAT]].map(([a,N])=>T.tile("Write as "+N[ch.root],null,{on:chRootSpell(ch.root).acc===a,go:()=>{ ch.flat[ch.root]=a===-1; store.set("chFlat",ch.flat); C.last=null; renderChordTab(); }}))));
    CH_GROUPS.forEach(([g,ids])=>d.append(T.lab(g),T.grid(4,ids.map(id=>T.tile(chName(ch.root,id),CT[id].name,{on:ch.type===id,go:()=>C.pick(ch.root,id)})),"tight"))); }
  if(t==="info"){ d.append(T.note(escH(CT[ch.type].feel)),T.grid(2,[T.tile("Note by note","hear each string",{go:()=>{ const v=voicings(ch.root,ch.type)[ch.vi]; if(v) arpV(v); }}),T.tile("Same notes nearby",ch.all?"shown faintly":"hidden",{on:ch.all,go:()=>{ ch.all=!ch.all; store.set("chAll",ch.all); document.getElementById("chAllTones").checked=ch.all; C.paint(); }})]));
    d.append(T.lend("chFacts"),T.lab("Keys it belongs to","tap to open in Scales"),T.lend("chKeys"),T.more("This shape on the staff",[T.lend("chStaff"),T.lend("chStaffNote")]));
    const learn=document.querySelector("#view-chords details.learn")||C.learn; if(learn){ C.learn=learn; learn._home=learn._home||learn.parentNode; learn.classList.add("t2-lent"); d.append(learn); } } };
/* the profile's own list: for open-string guitars a set of common chords, for others shapes of this root */
C.common=()=>{ const pr=(window.PROFILE&&PROFILE())||{}; const mv=!(pr.voicings||"open").startsWith("open"); let list=[]; try{ list=window.voicingSet?voicingSet(pr.voicings||"open-ac",ch.root,ch.type):[]; }catch(e){} const g=h("div",{class:"t2-g",style:"grid-template-columns:repeat(4,minmax(0,1fr))"}); list.forEach(v=>{ const c=parse(v.n.replace(/ \(.*/,"")); const b=h("button",{type:"button",class:"t2-sh","aria-label":v.n,onclick:()=>{ strumV(v); if(c&&!mv){ const vs=voicings(c.r,c.t), i=vs.findIndex(x=>x.frets.join()===v.frets.join()); if(vs.length) C.pick(c.r,c.t,Math.max(0,i),true); } }}); b.append(thumb(v,c?c.r:ch.root),h("small",{text:v.n})); g.appendChild(b); }); return [g,btn("Capo helper",{full:true,icon:"transpose",on:()=>go("transpose")})]; };

/* ---------- Name a shape: put your fingers on the neck, get the chord ---------- */
C.nsOpen=()=>{ const v=voicings(ch.root,ch.type)[ch.vi]; const [lo]=v?T.span(v.frets.filter(f=>f!=null)):[0]; C.ns={fr:v?v.frets.slice():[null,3,2,0,1,0],lo:Math.max(0,lo)}; C.paint(); };
C.find=fr=>{ const ms=fr.map((f,i)=>f==null?null:OPEN[6-i]+f).filter(x=>x!=null); if(ms.length<2) return []; const pcs=[...new Set(ms.map(m=>m%12))], bass=Math.min(...ms)%12, out=[];
  pcs.forEach(r=>CHORD_TYPES.forEach(t=>{ const want=[...new Set(t.ints.map(i=>mod(r+i,12)))]; if(!pcs.every(p=>want.includes(p))) return; const miss=want.filter(p=>!pcs.includes(p)); const fifth=mod(r+7,12); if(miss.length&&!(miss.length===1&&miss[0]===fifth&&t.ints.length>=4)) return; out.push({r,t:t.id,bass,k:(r===bass?0:3)+miss.length*2+t.ints.length*.1}); }));
  return out.sort((a,b)=>a.k-b.k).slice(0,4); };
C.nsPaint=()=>{ const N=C.ns, hit=C.find(N.fr), b=hit[0]; const full=c=>chName(c.r,c.t)+(c.bass!==c.r?"/"+LETTERS[chRootSpell(c.bass).letter]+accStr(chRootSpell(c.bass).acc):""); C.hd.set(b?full(b):"Name a shape",N.fr.map(f=>f==null?"×":f).join(" ")+" · low to high"); C.hd.acts.hidden=true;
  C.main.hidden=true; C.nsBox.hidden=false; const hi=Math.max(N.lo,1)+4; const marks=[]; N.fr.forEach((f,i)=>{ if(f==null) return; const pc=(OPEN[6-i]+f)%12; marks.push({s:6-i,f,label:b?(CT[b.t].lab[CT[b.t].ints.findIndex(x=>mod(b.r+x,12)===pc)]||""):"",k:b&&pc===b.r?"r":"t"}); });
  T.neck(C.host,{from:N.lo,to:hi,marks,mute:N.lo===0?N.fr.map((f,i)=>f==null?6-i:0).filter(Boolean):[],aria:"Tap frets to build a shape",tap:(s,f)=>{ const i=6-s; if(f===0) N.fr[i]=N.fr[i]===0?null:0; else N.fr[i]=N.fr[i]===f?null:f; ctx(); if(N.fr[i]!=null) play(OPEN[s]+N.fr[i]); C.nsPaint(); }});
  const d=C.nsBox; d.innerHTML=""; const move=k=>{ N.lo=Math.max(0,Math.min(12,N.lo+k)); C.nsPaint(); };
  d.append(T.note("Tap a fret to put a finger there, tap it again to mute the string. Tap left of the nut for an open string."),T.lab(hit.length?"This is":N.fr.filter(f=>f!=null).length<2?"Tap at least two notes":"No common chord has exactly these notes"));
  if(hit.length) d.append(T.grid(Math.min(4,Math.max(2,hit.length)),hit.map((c,i)=>T.tile(full(c),CT[c.t].name,{on:i===0,go:()=>{ const vs=voicings(c.r,c.t), k=vs.findIndex(v=>v.frets.join()===N.fr.join()); C.pick(c.r,c.t,Math.max(0,k)); }}))));
  d.append(T.grid(4,[T.tile("◀ Lower",N.lo?"frets":"at the nut",{off:!N.lo,go:()=>move(-1)}),T.tile("Higher ▶","frets",{go:()=>move(1)}),T.tile("Hear it",null,{off:!N.fr.some(f=>f!=null),go:()=>strumV({frets:N.fr})}),T.tile("Clear",null,{go:()=>{ N.fr=[null,null,null,null,null,null]; C.nsPaint(); }})]),btn("Back to "+C.nm(),{full:true,on:()=>{ C.ns=null; C.paint(); }})); };
const paint0=C.paint; C.paint=()=>{ if(C.main&&!C.ns){ C.main.hidden=false; C.nsBox.hidden=true; } paint0(); };
const rc=window.renderChordTab; window.renderChordTab=function(){ const r=rc.apply(this,arguments); C.on&&C.paint(); return r; };

/* ---------- Practice: one-minute changes ---------- */
const P={on:false,n:0,left:60};
const PAIRS=[["G","C"],["D","A"],["Em","Am"],["A","E"],["C","Am"],["G","D"],["Am","F"],["F","C"],["E","Am"]];
P.pair=()=>{ let p=S.get("chPair",["G","C"]); if(!p||!parse(p[0])||!parse(p[1])||p[0]===p[1]) p=["G","C"]; return p; };
P.best=(p=P.pair())=>S.get("changesBest",{})[p.join("-")]||0;
P.set=(a,z)=>{ if(a===z) return; P.stop(); S.set("chPair",[a,z]); P.res=null; P.draw(); };
/* finger by finger: same place stays, same string slides, anything else lifts */
P.move=(a,b)=>{ const at=v=>{ const o={}; v.frets.forEach((f,i)=>{ const g=v.fg[i]; if(f>0&&g>0) (o[g]=o[g]||[]).push(i+":"+f); }); return o; }; const A=at(a),B=at(b), out={}; for(const g in A){ if(!B[g]){ out[g]="off"; continue; } const same=A[g].some(x=>B[g].includes(x)); const sa=A[g].map(x=>x.split(":")[0]), sb=B[g].map(x=>x.split(":")[0]); out[g]=same?"stay":sa.some(x=>sb.includes(x))?"slide":"lift"; } return out; };
P.box=(v,mv)=>{ const W=150,H=112,x0=24,gx=21,y0=17,gy=22.5, E=T.E, s=document.createElementNS("http://www.w3.org/2000/svg","svg"); s.setAttribute("viewBox",`0 0 ${W} ${H}`); s.setAttribute("aria-hidden","true"); const fr=v.frets.filter(f=>f>0), mx=Math.max(1,...fr), base=mx<=4?1:Math.min(...fr); const col={stay:"#1d9a68",slide:"#8b5cf6"};
  for(let i=0;i<6;i++) E(s,"line",{x1:x0+i*gx,x2:x0+i*gx,y1:y0,y2:y0+4*gy,stroke:"var(--muted)"}); for(let k=0;k<=4;k++) E(s,"line",{x1:x0,x2:x0+5*gx,y1:y0+k*gy,y2:y0+k*gy,stroke:"var(--muted)","stroke-width":k===0&&base===1?4:1}); if(base>1) E(s,"text",{x:x0-8,y:y0+gy/2+4,"text-anchor":"end","font-size":11,"font-weight":800,fill:"var(--ink)"},base+"fr");
  const by={}; v.frets.forEach((f,i)=>{ if(f>0&&v.fg[i]) (by[v.fg[i]+":"+f]=by[v.fg[i]+":"+f]||[]).push(i); }); Object.entries(by).forEach(([k,ix])=>{ if(ix.length<2) return; const [g,f]=k.split(":"); E(s,"rect",{x:x0+ix[0]*gx-8,y:y0+(f-base+.5)*gy-8,width:(ix[ix.length-1]-ix[0])*gx+16,height:16,rx:8,fill:col[mv[g]]||"var(--ink)"}); });
  v.frets.forEach((f,i)=>{ const x=x0+i*gx; if(f==null) E(s,"text",{x,y:y0-5,"font-size":12,"font-weight":800,"text-anchor":"middle",fill:"var(--muted)"},"×"); else if(f===0) E(s,"circle",{cx:x,cy:y0-9,r:4.4,fill:"none",stroke:"var(--ink)","stroke-width":1.6}); else { const y=y0+(f-base+.5)*gy, c=col[mv[v.fg[i]]]; E(s,"circle",{cx:x,cy:y,r:9,fill:c||"var(--ink)"}); E(s,"text",{x,y:y+4,"font-size":11.5,"font-weight":800,"text-anchor":"middle",fill:c?"#fff":"var(--surface)"},v.fg[i]||""); } }); return s; };
P.build=box=>{ P.hd=T.head(); P.time=h("b",{class:"t2-time"}); P.cnt=h("b",{class:"t2-time c"}); P.hd.acts.append(h("div",{class:"t2-num"},P.time,h("small",{text:"time left"})),h("div",{class:"t2-num"},P.cnt,h("small",{text:"changes"}))); P.boxes=h("div",{class:"t2-pair"}); P.tip=h("p",{class:"t2-tip"}); P.start=btn("Start 60 seconds",{pri:true,full:true,icon:"playf",on:()=>P.on?P.fin():P.go()});
  P.tapB=h("button",{type:"button",class:"t2-tap",hidden:true}); P.tapB.addEventListener("pointerdown",e=>{ e.preventDefault(); if(P.on){ P.add(); } }); P.tapB.addEventListener("keydown",e=>{ if((e.key===" "||e.key==="Enter")&&!e.repeat&&P.on){ e.preventDefault(); P.add(); } });
  P.tabs=T.tabs("chordsP",[["pairs","Pairs"],["two","Any two"],["count","Count"],["ring","Clean ring"]],P.tab); P.rest=h("div",{class:"t2"},P.tabs.bar,P.tabs.body);
  box.append(h("div",{class:"t2-pin"},h("section",{class:"t2-panel"},P.hd,P.boxes,P.tip,P.start)),P.tapB,P.rest); };
P.add=()=>{ P.n++; P.cnt.textContent=P.n; P.tapB.classList.remove("hit"); void P.tapB.offsetWidth; P.tapB.classList.add("hit"); };
P.draw=()=>{ const p=P.pair(), [a,z]=p.map(parse), va=shape(a.r,a.t), vz=shape(z.r,z.t); P.hd.set(p.join(" ↔ "),P.res!=null?`last ${P.res} · best ${P.best(p)}`:`best ${P.best(p)||"–"} · ${S.get("chMic",false)?"counting with the mic":"tap on each change"}`); P.time.textContent=P.on?`0:${String(Math.max(0,P.left)).padStart(2,"0")}`:"1:00"; P.cnt.textContent=P.n;
  P.boxes.innerHTML=""; const mv=va&&vz?P.move(va,vz):{}; [[p[0],va],[p[1],vz]].forEach(([n,v],i)=>{ const b=h("button",{type:"button",class:"t2-bx","aria-label":"Hear "+n,onclick:()=>{ if(v&&!P.on) strumV(v); }},h("b",{text:n})); if(v) b.appendChild(P.box(v,mv)); else b.appendChild(h("small",{text:"no common shape"})); P.boxes.appendChild(b); if(!i) P.boxes.appendChild(h("span",{class:"sw","aria-hidden":"true",text:"⇄"})); });
  const by=k=>Object.keys(mv).filter(g=>mv[g]===k); const st=by("stay"), sl=by("slide"); const f=l=>(l.length>1?"fingers ":"finger ")+l.join(" and "); P.tip.innerHTML=[st.length?`<i class="g"></i>${f(st)} stay${st.length>1?"":"s"} down`:"",sl.length?`<i class="v"></i>${f(sl)} slide${sl.length>1?"":"s"}`:""].filter(Boolean).join(" ")||"All fingers lift: move them together as one shape"; P.tip.hidden=P.on;
  P.start.innerHTML=icon(P.on?"stop":"playf",18)+(P.on?"Stop":P.res!=null?"Go again":"Start 60 seconds"); P.tapB.hidden=!P.on; P.tapB.innerHTML=S.get("chMic",false)?"<b>Listening</b><small>every strum counts · tap if one is missed</small>":"<b>Tap on each change</b><small>anywhere in this box</small>"; P.rest.hidden=P.on; if(!P.on) P.tabs.draw(); };
P.go=async()=>{ if(S.get("chMic",false)&&!(await Mic.start())) S.set("chMic",false); if(!P.shown||P.on) return; P.on=true; P.n=0; P.left=60; P.res=null; P.draw(); window.scrollTo(0,0); ctx(); click(0,true); let last=0; if(S.get("chMic",false)) P.un=Mic.listen(e=>{ if(e.type==="onset"&&P.on&&e.t-last>.45){ last=e.t; P.add(); } });
  const end=performance.now()+60000; P.timer=setInterval(()=>{ P.left=Math.ceil((end-performance.now())/1000); P.time.textContent=`0:${String(Math.max(0,P.left)).padStart(2,"0")}`; if(P.left<=0) P.fin(); },200); };
P.fin=()=>{ if(!P.on) return; const full=P.left<=0; P.quit(); ctx(); click(0,true); const k=P.pair().join("-"), all=S.get("changesBest",{}); P.res=P.n; if(P.n>(all[k]||0)){ all[k]=P.n; S.set("changesBest",all); toast("New best: "+P.n+" changes"); } if(P.n||full){ Log.event("changes",{pair:k,n:P.n}); const c=store.get("changes",{}); c[k]=Math.max(c[k]||0,P.n); store.set("changes",c); } P.draw(); };
P.quit=()=>{ P.on=false; clearInterval(P.timer); if(P.un){ P.un(); P.un=null; } };
P.stop=()=>{ if(P.on||P.un){ P.quit(); P.n=0; } };
P.tab=(t,d)=>{ const p=P.pair(), cur=p.join("-"); const pt=q=>T.tile(q.join(" ↔ "),P.best(q)?"best "+P.best(q):"not tried",{on:q.join("-")===cur,go:()=>P.set(q[0],q[1])});
  if(t==="pairs"){ const cs=inKey(false).map(c=>c.name); const m=T.mode()==="major"; const kp=(m?[[0,3],[0,4],[3,4],[5,3],[1,4],[0,5]]:[[0,3],[0,4],[0,5],[5,6],[3,0],[2,6]]).map(([a,b])=>[cs[a],cs[b]]); d.append(T.lab("Popular"),T.grid(3,PAIRS.map(pt)),T.lab("In "+T.keyName(),""),T.grid(3,kp.map(pt)),T.grid(2,[T.tile("Key: "+T.keyName(),"change",{go:()=>T.keySheet(P.draw)}),T.tile("Swap","start on "+p[1],{go:()=>P.set(p[1],p[0])})]));
    const known=p.every(x=>Tech.CC_LIST.includes(x)); if(known) d.append(btn(`Watch ${p[0]} → ${p[1]} animated`,{full:true,icon:"camera",on:()=>go("technique",`chordchange:${p[0]}-${p[1]}`)}));
    d.append(T.lab("Use it in music"),T.grid(3,[T.tile("Progressions","build one",{go:()=>go("circle","build")}),T.tile("Film songs","chord loops",{go:()=>go("backing","songs")}),T.tile("Strumming","routine",{go:()=>go("routine","rh-strum")})])); }
  if(t==="two"){ const list=[...new Set(inKey(false).filter(c=>c.t!=="dim").map(c=>c.name).concat(C.favs(),Tech.CC_LIST,p))].filter(x=>{ const c=parse(x); return c&&shape(c.r,c.t); }); d.append(T.lab("From"),T.grid(6,list.map(x=>T.tile(x,null,{on:x===p[0],off:x===p[1],go:()=>P.set(x,p[1])})),"tight"),T.lab("To"),T.grid(6,list.map(x=>T.tile(x,null,{on:x===p[1],off:x===p[0],go:()=>P.set(p[0],x)})),"tight")); }
  if(t==="count"){ const mic=S.get("chMic",false); d.append(T.grid(2,[T.tile("Tap","one big button",{on:!mic,go:()=>{ S.set("chMic",false); P.draw(); }}),T.tile("Microphone","counts your strums",{on:mic,go:async()=>{ if(await Mic.start()){ S.set("chMic",true); P.draw(); } }})]),T.note("Strum once on each change. Aim for clean chords first; speed follows. 30 changes a minute is enough for most songs, 60 is fluent."));
    const ev=Log.events("changes").filter(e=>e.pair===cur).slice(-8); if(ev.length){ const top=Math.max(1,...ev.map(e=>e.n)); d.append(T.lab("Your last tries",p.join(" ↔ ")),h("div",{class:"t2-bars"},...ev.map(e=>h("span",{},h("b",{text:e.n}),h("i",{style:`height:${Math.max(4,e.n/top*56)}px`}))))); } }
  if(t==="ring"){ let forN=p[0]; const out=h("div",{class:"chipset"}); const pick=h("div"); const dp=()=>{ pick.innerHTML=""; pick.appendChild(T.grid(2,p.map(n=>T.tile(n,null,{on:n===forN,go:()=>{ forN=n; out.innerHTML=""; dp(); }})))); }; dp(); d.append(T.note("Strum the chord once and let it ring. A missing note points to a muted string."),pick,btn("Listen for one strum",{full:true,pri:true,icon:"mic",on:async()=>{ if(!(await Mic.start())) return; if(P.un) P.un(); out.innerHTML='<span class="pill">Listening…</span>'; P.un=Mic.listen(e=>{ if(e.type!=="onset") return; setTimeout(()=>{ const c=parse(forN), pcs=Lessons.chordPcs(c.r,c.t), r=Lessons.Chroma.match(Lessons.Chroma.read()||new Array(12).fill(0),pcs); const nm=pc=>nname(chordSpell(c.r,c.t).find(x=>x.pc===pc)); out.innerHTML=pcs.map(x=>`<span class="pill" style="${r.found.includes(x)?"":"background:var(--chip);color:var(--muted)"}">${nm(x)} ${r.found.includes(x)?"✓":"missing"}</span>`).join("")+(r.extra.length?`<span class="pill" style="background:var(--m2);color:#111">extra ${r.extra.map(x=>Sound.NOTE[x]).join(" ")}</span>`:""); if(P.un){ P.un(); P.un=null; } },260); }); }}),out); } };

/* ---------- the screen ---------- */
App.screen("chords",{ tab:"play", parent:"play", title:"Chords", kicker:"Play", legacy:"chords", legacyHidden:p=>String(p||S.get("chMode2","explore")).startsWith("practise"),
  build(b,p,el){ document.getElementById("view-chords").classList.add("t2-away"); el._sw=h("div"); el._ex=h("div",{class:"t2"}); el._pr=h("div",{class:"t2",id:"chordsPractice"}); b.append(el._sw,el._ex,el._pr); C.build(el._ex); P.build(el._pr); },
  show(b,p,el){ const a=String(p||"").split(":"); let mode=a[0]||S.get("chMode2","explore"); if(mode!=="practise") mode="explore"; S.set("chMode2",mode); if(a[1]!==undefined&&a[1]!==""){ ch.root=+a[1]; ch.vi=0; C.spell(ch.root); store.set("chRoot",ch.root); if(a[2]&&CT[a[2]]){ ch.type=a[2]; store.set("chType",ch.type); } }
    el._sw.innerHTML=""; el._sw.appendChild(seg([["explore","Explore"],["practise","Practice"]],mode,v=>{ if(v==="practise"&&C.on){ const nm=C.nm(), pr=P.pair(); if(!pr.includes(nm)&&C.touched&&shape(ch.root,ch.type)){ const cs=inKey(false).map(c=>c.name); S.set("chPair",[nm,cs[0]===nm?cs[4]:cs[0]]); } } go("chords",v,{replace:true,keepScroll:true}); }));
    el._ex.hidden=mode!=="explore"; el._pr.hidden=mode!=="practise"; C.on=mode==="explore"; P.shown=!C.on; C.ns=null; C.touched=false; if(C.on){ C.last=null; renderChordTab(); } else { P.res=null; P.n=0; P.draw(); } },
  onHide(){ P.stop(); P.shown=false; C.on=false; T.park(C.tabs.body); }
});
const pk=C.pick; C.pick=function(){ C.touched=true; return pk.apply(this,arguments); };
T.C=C; T.P=P;
})();
