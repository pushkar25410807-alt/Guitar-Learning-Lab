/* Band: the ten instruments, the band score format, the arranger and the sound. No screens here.
   A band score: {id,title,by,key,minor,time,tempo,pick, bars:[{ch:[{t,n}],lab}], parts:[{i:instrument, b:[bar,…]}]}
   A bar is a list of what sounds: {t,l,m:[midi…],tie,w,h} (t start, l length, 48 to a quarter; m = the pitch you HEAR; w a word;
   h:"l" the left hand of the keys), for drums {t,h:[k s h o c r x]}, for tabla {t,l,b:bol}. Silence is not stored. */
(function(){
"use strict";
const {h,icon,S}=App, M=window.N2, B=window.Band2={}; try{ ["ap-bandScores","ap-bandMe","ap-bandHear","ap-bandVol","ap-bandPins"].forEach(k=>window.USER_KEYS&&USER_KEYS.add(k)); }catch(e){}
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
/* tr: how much higher it is written than it sounds; lo–hi: the comfortable range, as heard; vol: its place in the mix */
B.INST={
  voice:{name:"Voice",clef:"t",tr:0,lo:53,hi:81,mid:67,vol:.62,ic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.500V21"/>'},
  guitar:{name:"Guitar",clef:"g",tr:12,lo:40,hi:79,mid:57,vol:.5,ic:'<path d="M14.5 9.500L21 3M9.5 9c-1.8 0-2 1.8-3.8 2.500C3 12.5 2.8 16 5 18.500s6 2.3 7-.5c.7-1.8 2.5-2 2.5-3.8 0-2.7-2.3-5.2-5-5.200z"/><circle cx="9.5" cy="14" r="1.3"/>'},
  bass:{name:"Bass",clef:"b",tr:12,lo:28,hi:60,mid:40,vol:.72,ic:'<path d="M13 11l8-8M18 3l3 3M8.5 9.500c-1.5 0-2 2-3.5 2.5-2.5 1-2.5 4.5-.3 6.500s5.5 2 6.5-.5c.5-1.5 2.8-1.5 2.8-3.5"/>'},
  drums:{name:"Drums",clef:"p",tr:0,vol:.62,ic:'<ellipse cx="12" cy="9" rx="8" ry="3.5"/><path d="M4 9v7c0 2 3.6 3.5 8 3.500s8-1.5 8-3.500V9M3 3l6 5M21 3l-6 5"/>'},
  keys:{name:"Keys",clef:"grand",tr:0,lo:33,hi:93,mid:64,vol:.42,ic:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 12v7M15 12v7M7.5 5v7h3V5M13.5 5v7h3V5"/>'},
  tabla:{name:"Tabla",clef:"bol",tr:0,vol:.55,ic:'<ellipse cx="7.5" cy="9" rx="4.5" ry="2"/><path d="M3 9l1 8c0 1.2 7 1.2 7 0l1-8"/><ellipse cx="17" cy="11" rx="4" ry="1.8"/><path d="M13 11c-1 6 1 8 4 8s5-2 4-8"/>'},
  flute:{name:"Flute",clef:"t",tr:0,lo:60,hi:96,mid:76,vol:.36,ic:'<path d="M3 17.500L18.5 4l2.5 2.800L5.5 20.300z"/><path d="M9.5 14.300l.01 0M12.5 11.700l.01 0M15.5 9l.01 0" stroke-width="2.6"/>'},
  violin:{name:"Violin",clef:"t",tr:0,lo:55,hi:93,mid:71,vol:.34,ic:'<path d="M14 10l6-6M10.5 8.500c-1.5-.5-3 0-3.5 1.5-.3 1-.5 1.5-1.5 2-2.3 1-2.8 3.8-1 5.600s4.8 1.7 5.8-.6c.4-1 1-1.2 2-1.5 1.5-.5 2-2 1.5-3.500zM3.5 6.500L17.5 20.5"/>'},
  trumpet:{name:"Trumpet",clef:"t",tr:2,lo:54,hi:82,mid:67,vol:.34,ic:'<path d="M3 9v4M3 11h12c2 0 3.5-1.5 6-4v8c-2.5-2.5-4-4-6-4M7 11v4.500c0 1 .5 1.5 1.5 1.500h4c1 0 1.5-.5 1.5-1.500V11M8.7 6v3M11 6v3M13.3 6v3"/>'},
  sax:{name:"Alto sax",clef:"t",tr:9,lo:49,hi:80,mid:62,vol:.36,ic:'<path d="M6 3h3l3.5 11.500c.6 2 3 1.8 3.2-.2L16.5 9H21l-1.5 7c-.8 3.6-3 5-5.5 5-3 0-4.7-1.6-5.5-4.500z"/><path d="M10.2 7.500l1.6-.5M11.4 11.500l1.6-.5"/>'}
};
B.ORDER=["voice","guitar","bass","drums","keys","tabla","flute","violin","trumpet","sax"]; B.pic=i=>ic(B.INST[i].ic);
B.DRUM={c:["Crash",49],r:["Ride",51],h:["Hi-hat",42],o:["Open hat",46],x:["Tom",45],s:["Snare",38],k:["Kick",36]};
/* ---------- time ---------- */
B.cap=(s,b)=>{ const ti=timeInfo(s.time); return Math.round(b===0&&s.pick? s.pick : ti.num*192/ti.den); };
B.beat=s=>{ const ti=timeInfo(s.time); return ti.den===8&&ti.num%3===0? 72 : ti.den===8?24:48; };
B.starts=s=>{ let t=0; const a=s.bars.map((_,b)=>{ const x=t; t+=B.cap(s,b); return x; }); a.push(t); return a; };
B.part=(s,i)=>s.parts.find(p=>p.i===i);
/* ---------- chords ---------- */
const CH={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],sus4:[0,5,7],sus2:[0,2,7],dim:[0,3,6],dim7:[0,3,6,9],"°":[0,3,6],aug:[0,4,8],"+":[0,4,8],"6":[0,4,7,9],m6:[0,3,7,9],"9":[0,4,7,10],add9:[0,4,7],"5":[0,7,7],m7b5:[0,3,6,10]};
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, acc=a=>a==="#"||a==="♯"?1:a?-1:0;
B.chord=n=>{ const m=/^([A-G])([#♯b♭]?)([^/]*)(?:\/([A-G])([#♯b♭]?))?$/.exec(String(n||"").trim()); if(!m) return null; const r=mod(PC[m[1]]+acc(m[2]),12), k=CH[m[3]]||CH[m[3].replace("min","m").replace("♭","b")]||(/^m(?!aj)/.test(m[3])?CH.m:CH[""]); return {root:r,pcs:k.slice(0,4).map(x=>mod(r+x,12)),bass:m[4]?mod(PC[m[4]]+acc(m[5]),12):r}; };
B.home=s=>s.minor? (scaleInfo(s.key,"major").flats?FLAT:SHARP)[mod(s.key+9,12)]+"m" : (scaleInfo(s.key,"major").flats?FLAT:SHARP)[s.key];
B.chordAt=(s,b,t)=>{ for(let i=b;i>=0;i--){ const c=(s.bars[i].ch||[]).filter(x=>i<b||x.t<=t); if(c.length) return c[c.length-1].n; } return B.home(s); };
/* the stretches of a bar that keep one chord */
B.spans=(s,b)=>{ const cap=B.cap(s,b), ts=[0,...(s.bars[b].ch||[]).map(x=>x.t).filter(t=>t>0&&t<cap)]; return ts.map((t,i)=>({t,l:(ts[i+1]||cap)-t,c:B.chord(B.chordAt(s,b,t))||B.chord(B.home(s))})); };
const near=(pc,at)=>{ const d=mod(pc-at+6,12)-6; return at+d; };                 // the pitch of this name nearest to a place
const inWin=(c,lo)=>c.pcs.slice(0,3).map(p=>lo+mod(p-lo,12)).sort((a,b)=>a-b);
/* ---------- the arranger: one bar of one instrument, written from the chords (and the tune for harmony) ---------- */
const TB={"4/4":["dha","ge","na","ti","na","ka","dhi","na"],"3":["dha","dhi","na","dha","ti","na"]};
B.STYLES={ voice:[["held","Chord notes"]], guitar:[["arp","Broken chords"],["strum","Strummed chords"]], bass:[["fifth","Root and fifth"],["root","Long roots"],["walk","Walking"]], keys:[["held","Held chords"],["pulse","On every beat"]], drums:[["beat","Full beat"],["light","Light"]], tabla:[["theka","Taal pattern"]],
  flute:[["high","High held notes"],["harm","Harmony with the tune"]], violin:[["pad","Long bows"],["harm","Harmony with the tune"]], trumpet:[["stab","Short answers"],["harm","Harmony with the tune"]], sax:[["line","Counter line"],["harm","Harmony with the tune"]] };
B.write=(s,i,b,style)=>{ style=style||B.STYLES[i][0][0]; const cap=B.cap(s,b), q=B.beat(s), sp=B.spans(s,b), I=B.INST[i], out=[], add=(t,l,m,o)=>{ if(t<cap&&l>0) out.push(Object.assign({t,l:Math.min(l,cap-t),m:[].concat(m)},o)); }, at=t=>sp.filter(x=>x.t<=t).pop().c, n8=Math.round(cap/24), last=b===s.bars.length-1;
  if(i==="drums"){ const c4=q===48, H={}, hit=(t,k)=>{ if(t<cap) (H[t]=H[t]||new Set()).add(k); }; const pick=b===0&&s.pick; if(pick) return []; for(let t=0;t<cap;t+=style==="light"&&c4?48:24) hit(t,"h");
    if(c4){ const n=cap/48; hit(0,"k"); if(n===3){ hit(48,"s"); hit(96,"s"); } else for(let k=1;k<n;k+=2) hit(k*48,"s"); if(n>=4){ hit(96,"k"); if(style!=="light") hit(120,"k"); } } else for(let t=0,k=0;t<cap;t+=q,k++) hit(t,k%2?"s":"k");
    if(s.bars[b].lab&&H[0]){ H[0].delete("h"); H[0].add("c"); } return Object.keys(H).map(Number).sort((a,z)=>a-z).map(t=>({t,h:[...H[t]]})); }
  if(i==="tabla"){ if(b===0&&s.pick) return []; const T=cap%72===0||n8%3===0? TB["3"] : TB["4/4"]; for(let k=0;k<n8;k++) out.push({t:k*24,l:24,b:T[k%T.length]}); return out; }
  if(style==="harm"){ const v=B.part(s,"voice"), tune=(v&&v.b[b])||[]; tune.forEach(n=>{ const c=at(n.t), top=n.m[0]; let m=null; for(let k=3;k<=9;k++) if(c.pcs.includes(mod(top+k,12))){ m=top+k; break; } if(m==null) m=top+4; while(m<I.lo) m+=12; while(m>I.hi) m-=12; if(i==="sax"&&m-12>=I.lo) m-=12; add(n.t,n.l,m,n.tie?{tie:true}:null); }); return out; }
  if(i==="guitar"){ if(style==="strum"){ for(let t=0;t<cap;t+=q) add(t,q,inWin(at(t),52)); return out; } if(last&&cap>=96){ add(0,cap,inWin(at(0),52)); return out; } const pat=q===72||cap%96? [0,1,2] : [0,1,2,1]; for(let k=0;k<n8;k++){ const v=inWin(at(k*24),52); add(k*24,24,v[pat[k%pat.length]]); } return out; }
  if(i==="bass"){ sp.forEach(x=>{ const r=(m=>m<28?m+12:m)(near(x.c.bass,38)), f=(m=>m<28?m+12:m)(near(x.c.pcs[2],r+(r>38?-5:7))); if(style==="root"||last||x.l<=q||(q===48&&x.l<96)){ add(x.t,x.l,r); return; }
      if(style==="walk"&&q===48){ const W=[r,near(x.c.pcs[1],r+4),near(x.c.pcs[2],r+7),near(x.c.root,r+12)]; for(let t=0,k=0;t<x.l;t+=48,k++) add(x.t+t,48,W[k%4]); return; }
      const half=x.l%96===0?x.l/2:x.l===144?96:q; add(x.t,half,r); for(let t=half,k=1;t<x.l;t+=half,k++) add(x.t+t,Math.min(half,x.l-t),k%2?f:r); }); return out; }
  if(i==="keys"){ sp.forEach(x=>{ const v=inWin(x.c,60), lo=near(x.c.bass,45); if(style==="pulse") for(let t=0;t<x.l;t+=q) add(x.t+t,Math.min(q,x.l-t),v); else { const u=last?x.l:x.l>96&&x.l%96===0?96:x.l; for(let t=0;t<x.l;t+=u) add(x.t+t,u,v); } add(x.t,x.l,lo,{h:"l"}); }); return out; }
  if(i==="voice"){ sp.forEach(x=>add(x.t,x.l,near(x.c.root,67))); return out; }
  if(i==="flute"){ sp.forEach((x,k)=>{ const v=inWin(x.c,74); if(!last&&b%2&&k===sp.length-1&&x.l>=144&&q===48){ add(x.t,x.l-96,v[0]); add(x.t+x.l-96,48,v[1]); add(x.t+x.l-48,48,v[2]); } else add(x.t,x.l,v[b%2?1:2]); }); return out; }
  if(i==="violin"){ sp.forEach(x=>add(x.t,x.l,inWin(x.c,66)[1])); return out; }
  if(i==="trumpet"){ const v=t=>inWin(at(t),62); if(last){ add(0,cap,v(0)[2]); return out; } if(b%4===3&&n8>=4&&!(b===0&&s.pick)){ const o=[0,1,2,1,2,1,0,1]; const st=Math.max(0,n8-4)*24; add(0,q,v(0)[2]); for(let k=0;k<4;k++) if(st+k*24>=q) add(st+k*24,24,v(st+k*24)[o[k]]); return out; } add(0,q,v(0)[2]); if(cap>=q*3) add(q*2,q,v(q*2)[1]); return out; }
  if(i==="sax"){ sp.forEach(x=>{ const v=inWin(x.c,55), u=x.l>=192&&!last?x.l/2:x.l; add(x.t,u,v[b%2?2:1]); if(u<x.l) add(x.t+u,x.l-u,v[b%2?1:2]); }); return out; }
  return out; };
B.fillAll=(s,i,style)=>s.bars.map((_,b)=>B.write(s,i,b,style));
/* ---------- scores: built in, from the notation builder, my own ---------- */
B.fromSong=(song,o={})=>{ const src=JSON.parse(JSON.stringify(song)); let ord=src.bars.map((_,i)=>i); try{ ord=M.order(src); } catch(e){} ord=ord.slice(0,o.max||64);
  const s={id:o.id||"b"+Date.now().toString(36),title:src.title,by:src.by||"",key:src.key||0,minor:!!src.minor,time:src.time==="C"?"4/4":src.time||"4/4",tempo:+src.tempo||84,bars:[],parts:[]}; if(src.pickup) s.pick=Math.round(src.pickup*48);
  const v=[]; ord.forEach((j,k)=>{ const bar=src.bars[j], out=[], ch=(bar.ch||[]).map(c=>({t:c.t,n:c.n})); let t=0; bar.ev.forEach(n=>{ const L=M.len(n); if(n.chord&&!ch.some(c=>c.t===t)) ch.push({t,n:n.chord}); if(!n.r&&!n.ph) out.push(Object.assign({t,l:L,m:[M.written(src,n)]},n.tie?{tie:true}:null,n.lyric?{w:n.lyric}:null)); t+=L; }); if(k>0&&s.pick&&j===0) { /* a repeat that takes the pickup again */ } ch.sort((a,z)=>a.t-z.t); s.bars.push(Object.assign({ch},bar.label?{lab:bar.label}:null)); v.push(out); });
  const all=v.flat().map(n=>n.m[0]); const av=all.reduce((a,m)=>a+m,0)/(all.length||1), sh=av>77?-12:av<58?12:0; if(sh) v.forEach(b=>b.forEach(n=>n.m[0]+=sh)); s.parts.push({i:"voice",b:v}); return s; };
const T=(...a)=>{ const out=[[]]; let t=0; a.forEach(([m,q])=>{ if(t>=192){ out.push([]); t=0; } const l=q*48; if(m!=null) out[out.length-1].push({t,l,m:[m]}); t+=l; }); return out; };
const monsoon=()=>{ const s={id:"monsoon",title:"Monsoon Evening",by:"Original · film style",key:7,time:"4/4",tempo:84,bars:["G","Em","C","D","Em","C","G","D","G","Em","C","D","Em","C","D","G"].map((n,i)=>Object.assign({ch:[{t:0,n}]},{0:{lab:"A"},4:{lab:"B"},8:{lab:"C"},12:{lab:"D"}}[i])),parts:[]};
  s.parts.push({i:"voice",b:T([71,1],[74,1],[71,2],[69,1],[67,1],[64,2],[64,1],[67,1],[72,1],[71,1],[69,3],[null,1],[76,1],[74,1],[71,2],[72,1],[71,1],[69,2],[67,1],[71,1],[74,1],[71,1],[69,2],[66,1],[62,1], [71,1],[74,1],[71,1],[69,1],[67,2],[64,1],[67,1],[72,1.5],[71,.5],[69,1],[67,1],[69,3],[null,1],[76,1],[79,1],[76,2],[74,1],[72,1],[71,1],[69,1],[66,1],[69,1],[72,1],[69,1],[67,4])}); return s; };
B.finish=(s,list)=>{ (list||B.ORDER).forEach(i=>{ if(!B.part(s,i)) s.parts.push({i,b:B.fillAll(s,i)}); }); s.parts.sort((a,z)=>B.ORDER.indexOf(a.i)-B.ORDER.indexOf(z.i)); return s; };
const cache={}; B.library=()=>[{id:"monsoon",title:"Monsoon Evening",by:"Original · film style"}].concat(SC_LIB.map(d=>({id:"lib-"+d.id,title:d.title,by:d.by||""})));
B.mine=()=>S.get("bandScores",[])||[]; B.save=s=>{ const l=B.mine(), i=l.findIndex(x=>x.id===s.id); s.updated=Date.now(); const c=JSON.parse(JSON.stringify(s)); if(i>=0) l[i]=c; else l.unshift(c); S.set("bandScores",l); };
B.get=id=>{ const my=B.mine().find(x=>x.id===id); if(my) return JSON.parse(JSON.stringify(my)); if(cache[id]) return cache[id]; let s=null; if(id==="monsoon") s=monsoon(); else if(String(id).startsWith("lib-")){ const g=getSong(id); if(g) s=B.fromSong(g,{id}); } return s? cache[id]=B.finish(s) : null; };
B.me=()=>S.get("bandMe",null)||(Inst.isBass()?"bass":"guitar");

/* ---------- sound ---------- */
const DIR="features/band2/sounds/", SETS={voice:["voice",52,81,4],flute:["flute",60,96,4],violin:["violin",55,95,4],trumpet:["trumpet",54,86,4],sax:["sax",49,81,4],keys:["piano",33,93,5]}, bufs={}, loading={};
const list=([,a,z,k])=>{ const o=[]; for(let m=a;m<=z;m+=k) o.push(m); return o; };
/* the guitar and bass parts sound like the instrument chosen in the app: choosing a guitar changes the guitar part, choosing a bass the bass part.
   lv keeps each one as loud as the steel strings and fingered bass the band was balanced with */
const LV={steel:1,nylon:.75,electric:.85,jazz:.72,bfinger:1,bpick:.95,bslap:1.3,bfretless:1};
B.voice=i=>{ const d=Guitar.def, mine=(i==="bass")===!!d.bass, f=mine?Guitar.folder():i==="bass"?"bfinger":"steel"; return {f,lv:LV[f]||1,twelve:mine&&!!d.twelve,pick:mine&&d.pick?d.pick+"-"+Guitar.pickpos:""}; };
B.load=i=>{ if(i==="guitar"||i==="bass"){ const f=B.voice(i).f; return Guitar.load(f).then(ok=>ok||Guitar.load(i==="bass"?"bfinger":"steel")); } if(i==="tabla") return Promise.resolve(true); if(bufs[i]) return Promise.resolve(true); if(loading[i]) return loading[i];
  const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext, dec=new OAC(1,1,44100), set=SETS[i], f=set?set[0]:"drums", ms=set?list(set):Object.values(B.DRUM).map(x=>x[1]).concat(50), out={};
  return loading[i]=Promise.all(ms.map(async m=>{ const r=await fetch(`${DIR}${f}/m${m}.mp3`); if(!r.ok) throw 0; const ab=await r.arrayBuffer(); out[m]=await new Promise((ok,no)=>{ const p=dec.decodeAudioData(ab,ok,no); if(p&&p.then) p.then(ok,no); }); })).then(()=>{ bufs[i]=out; return true; }).catch(()=>{ loading[i]=null; return false; }); };
/* every instrument has its own volume, so turning one on or off works at once */
let bus=null; B.bus=()=>{ const c=ctx(); if(bus&&bus.c===c) return bus; const out=c.createDynamicsCompressor(); out.threshold.value=-14; out.ratio.value=3; const g=c.createGain(); g.gain.value=.85; g.connect(out); out.connect(c.destination); bus={c,out:g,ch:{},live:[]}; B.ORDER.forEach(i=>{ const x=c.createGain(); x.connect(g); bus.ch[i]=x; }); return bus; };
const keep=(b,n)=>{ b.live.push(n); if(b.live.length>90) b.live.splice(0,30); };
/* an electric's pickup, shaped as in the rest of the app (js/app/rig.js) but without your pedals and amp */
const pickup=(b,k)=>{ b.pu=b.pu||{}; if(b.pu[k]) return b.pu[k]; const bq=(type,f,q,g)=>{ const n=b.c.createBiquadFilter(); n.type=type; n.frequency.value=f; n.Q.value=q; if(g!=null) n.gain.value=g; return n; }, l=k.startsWith("sc")?[bq("highshelf",2500,.7,3),bq("lowshelf",200,.7,-2)]:[bq("peaking",900,.9,3),bq("highshelf",3000,.7,-3)]; if(k.endsWith("neck")) l.push(bq("lowpass",3200,.7),bq("lowshelf",180,.7,2)); if(k.endsWith("bridge")) l.push(bq("highpass",140,.7),bq("peaking",2000,1,3)); l.forEach((n,i)=>n.connect(l[i+1]||b.ch.guitar)); return b.pu[k]=l[0]; };
B.hit=(i,when,n,len,vol=1)=>{ const b=B.bus(), c=b.c, I=B.INST[i], w=Math.max(c.currentTime,when);
  if(i==="tabla"){ if(b.ch.tabla.gain.value>.01) Tabla.hit(n.b,w,I.vol*vol); return; }
  const one=(buf,rate,v,dur,ring,out,at)=>{ const s=c.createBufferSource(), g=c.createGain(); s.buffer=buf; s.playbackRate.value=rate; const end=Math.min(buf.duration/rate,dur); g.gain.setValueAtTime(v,w); if(ring!=null) g.gain.setTargetAtTime(.0001,w+Math.max(.03,end-ring*.4),ring); s.connect(g); g.connect(out||b.ch[i]); s.start(at||w); s.stop((at||w)+end+(ring||0)*4+.05); keep(b,s); };
  if(i==="drums"){ const D=bufs.drums; (n.h||[]).forEach(k=>{ if(D) one(D[B.DRUM[k][1]],1,I.vol*vol*({h:.5,o:.5,c:.6,r:.55,s:.9,k:1.1,x:.9}[k]),1.8); else Sound.Kit.hit({k:"kick",s:"snare"}[k]||"hat",w,.6); }); return; }
  const V=i==="guitar"||i==="bass"?B.voice(i):null, got=f=>Guitar.sets[f]&&Guitar.sets[f].done?f:null, G=V?got(V.f)||got(i==="bass"?"bfinger":"steel")||V.f:null, gs=G&&got(G)?Guitar.sets[G]:null, to=V&&V.pick&&G===V.f?pickup(b,V.pick):b.ch[i], D=G?gs&&gs.b:bufs[i], ms=G?gs&&gs.sm:D&&Object.keys(D).map(Number);
  const k=n.m.length>1?1/Math.sqrt(n.m.length):1; if(!D&&loading[i]) return; n.m.forEach(m=>{ if(!D){ Sound.toneAt(m,w,.12,Math.min(1.5,len)); return; } const near=ms.reduce((a,x)=>Math.abs(x-m)<Math.abs(a-m)&&D[x]?x:a,ms[0]); if(!D[near]) return; const v=I.vol*vol*k*(G?1.35*(LV[G]||1)*(V.twelve?.86:1):1); one(D[near],Math.pow(2,(m-near)/12),v,G||i==="keys"?len+.25:len,G||i==="keys"?.09:.045,to);
    if(V&&V.twelve){ const up=m<55?m+12:m, q=ms.reduce((a,x)=>Math.abs(x-up)<Math.abs(a-up)&&D[x]?x:a,ms[0]); if(D[q]) one(D[q],Math.pow(2,(up-q)/12)*(m>=55?1.004:1),v*(m<55?.55:.5),len+.25,.09,to,w+.012); } }); };
B.hush=()=>{ if(bus){ bus.live.forEach(n=>{ try{ n.stop(); }catch(e){} }); bus.live=[]; } };

/* ---------- the player: follows changes while it plays ----------
   o: {s, hear(i)→bool, tempo, loop:[a,b]|null, count, ramp, click, onBar, onEnd, onLoop} */
B.Player=function(o){ const P={o,on:false,tempo:o.tempo||o.s.tempo}; let tm=0, ev=[], k=0, segs=[], st=[], end=0, a0=0;
  const spt=()=>60/P.tempo/48;                                           // seconds in a tick
  const build=()=>{ st=B.starts(o.s); ev=[]; o.s.parts.forEach(p=>{ let hold=null; p.b.forEach((bar,b)=>(bar||[]).forEach(n=>{ const t=st[b]+n.t; if(n.m&&hold&&hold.t+hold.l===t&&hold.n.m.join()===n.m.join()){ hold.l+=n.l; hold=n.tie?hold:null; return; } const e={i:p.i,t,l:n.l||24,n}; ev.push(e); hold=n.tie?e:null; })); }); if(o.click){ for(let b=0;b<o.s.bars.length;b++) for(let t=0;t<B.cap(o.s,b);t+=B.beat(o.s)) ev.push({i:"click",t:st[b]+t,l:1,n:{a:t===0}}); } ev.sort((x,y)=>x.t-y.t); };
  const range=()=>{ const L=o.loop; return L? [st[L[0]],st[L[1]+1]] : [0,st[st.length-1]]; };
  const vols=()=>{ const b=B.bus(); B.ORDER.forEach(i=>{ const g=b.ch[i].gain, v=+o.hear(i)||0; if(g._v!==v){ g._v=v; g.setTargetAtTime(v,b.c.currentTime,.012); } }); };
  const tick=()=>{ if(!P.on) return; const c=ctx(), seg=()=>segs[segs.length-1]; vols(); const lim=c.currentTime+.14; for(let n=0;n<400;n++){ const S0=seg(), T=x=>S0.at+(x-S0.t)*spt();
      if(k<ev.length&&ev[k].t<end){ const e=ev[k]; if(T(e.t)>lim) break; k++; if(e.i==="click") Sound.clickAt(T(e.t),e.n.a); else B.hit(e.i,T(e.t),e.n,Math.min(e.l,end-e.t)*spt()); continue; }
      const te=T(end); if(te>lim) break; if(!o.loop&&!P.again){ if(!P.fin){ P.fin=true; o.onLast&&o.onLast(te); setTimeout(()=>{ if(P.on&&P.fin){ P.stop(); o.onEnd&&o.onEnd(); } },Math.max(0,(te-c.currentTime)*1000+350)); } break; }
      if(o.ramp){ const t2=Math.min(P.max||o.s.tempo,Math.round(P.tempo*1.05)); if(t2!==P.tempo){ segs.push({at:te,t:range()[0]}); P.tempo=t2; o.onTempo&&o.onTempo(t2); } else segs.push({at:te,t:range()[0]}); } else segs.push({at:te,t:range()[0]});
      [a0,end]=range(); k=ev.findIndex(e=>e.t>=a0); if(k<0) k=ev.length; o.onLoop&&setTimeout(o.onLoop,Math.max(0,(te-c.currentTime)*1000)); } };
  P.start=from=>{ build(); const c=ctx(); B.bus().c; [a0,end]=range(); const f=from!=null? Math.max(a0,Math.min(end-1,st[from]||0)) : a0; let at=c.currentTime+.12; if(o.count){ const q=B.beat(o.s), n=Math.max(1,Math.round((192*timeInfo(o.s.time).num/timeInfo(o.s.time).den)/q))*(o.count===2?2:1); for(let j=0;j<n;j++) Sound.clickAt(at+j*q*spt(),j%(n/(o.count===2?2:1))===0); at+=n*q*spt(); } P.t0=at; P.from=f; segs=[{at,t:f}]; k=ev.findIndex(e=>e.t>=f); if(k<0) k=ev.length; P.fin=false; P.on=true; const b=B.bus(); B.ORDER.forEach(i=>{ b.ch[i].gain._v=null; }); vols(); tick(); tm=setInterval(tick,25); };
  P.stop=()=>{ P.on=false; clearInterval(tm); B.hush(); };
  /* where the music is now, in ticks (below the start while counting in) */
  P.pos=()=>{ if(!P.on) return null; const now=ctx().currentTime-(ctx().outputLatency||0); while(segs.length>1&&segs[1].at<=now) segs.shift(); const s0=segs[0]; return s0.t+(now-s0.at)/spt(); };
  P.setTempo=t=>{ if(P.on){ const p=P.pos(), now=ctx().currentTime-(ctx().outputLatency||0); if(p>=segs[0].t){ segs=[{at:now,t:p}]; B.hush(); k=ev.findIndex(e=>e.t>=p+1); if(k<0) k=ev.length; } } P.tempo=t; };
  P.reload=()=>{ if(!P.on) return build(); const p=P.pos(); build(); [a0,end]=range(); k=ev.findIndex(e=>e.t>p+.14/spt()); if(k<0) k=ev.length; };
  P.events=()=>{ build(); return ev; }; P.sec=t=>t*spt(); return P; };
})();
