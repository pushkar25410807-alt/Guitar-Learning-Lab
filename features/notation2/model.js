/* Notation, rebuilt for phones: the model. No drawing here.
   A bar is always kept full: written notes and rests, plus placeholder rests (ph) where nothing is written yet; the placeholders
   are the slots you tap. New fields on the song format, all optional, so older screens simply ignore them:
   note: ph, nop (rhythm placed, pitch still to choose), hn [stacked notes], pin (string kept by hand), tb {s,f} (worked-out TAB place),
         tq (h/p/sl to the next note), tx (b12,b1,vib,pm,harm,dead), st (D/U strum), lyric2;   bar: v2 (second voice), ch [{t,n}], pos, label;
   song: tuning, capo, bassNative. Ticks: 48 to a quarter note. */
(function(){
"use strict";
const TK={w:192,h:96,q:48,e:24,s:12};
const TUN={std:["Standard",[64,59,55,50,45,40]], dropd:["Drop D",[64,59,55,50,45,38]], dadgad:["DADGAD",[62,57,55,50,45,38]], half:["Half step down",[63,58,54,49,44,39]], openg:["Open G",[62,59,55,50,43,38]], opend:["Open D",[62,57,54,50,45,38]], bass:["Standard bass",[43,38,33,28]], bdropd:["Drop D bass",[43,38,33,26]]};
const M={};
M.TK=TK; M.TUN=TUN;
M.len=n=>Math.round(TK[n.d]*(n.dots===1?1.5:n.dots===2?1.75:1)*(n.trip?2/3:1));
M.uid=()=>"n"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
M.cap=(s,b)=>{ const ti=timeInfo(s.time); return Math.round((b===0&&s.pickup)? s.pickup*48 : ti.num*192/ti.den); };
M.compound=s=>{ const ti=timeInfo(s.time); return ti.den===8&&ti.num%3===0&&ti.num>=6; };
M.beat=s=>{ const ti=timeInfo(s.time); return M.compound(s)?72: ti.den===8?24:48; };
M.newBar=()=>({ev:[],end:"|",start:"",volta:""});
M.newSong=(o={})=>{ const bass=window.SCORE_CLEF==="bass"; const s={id:"s"+Date.now().toString(36), title:o.title||"Untitled song", key:o.key||0, time:o.time||"4/4", tempo:o.tempo||80, pickup:0, bars:[], updated:Date.now()};
  if(bass) s.bassNative=true; for(let i=0;i<(o.bars||8);i++) s.bars.push(M.newBar()); return M.tidy(s); };
M.voice=(bar,v)=> v? (bar.v2||(bar.v2=[])) : bar.ev;
M.real=n=>!n.r;                         // a sounding note
/* values for a stretch of silence, lined up with the beats */
M.gap=(t,len,beat)=>{ const out=[]; while(len>=12){ let use=12; for(const [L,d,dots] of [[192,"w",0],[96,"h",0],[72,"q",1],[48,"q",0],[24,"e",0],[12,"s",0]]){ if(L>len) continue; if(L===72? (beat!==72||t%72) : (beat===72&&L>=48)||t%L) continue; use=L; out.push({uid:M.uid(), d, dots, r:true, ph:true, letter:6, oct:4, acc:""}); break; }
    if(!out.length||M.len(out[out.length-1])!==use) out.push({uid:M.uid(), d:"s", dots:0, r:true, ph:true, letter:6, oct:4, acc:""}); t+=use; len-=use; } return out; };
/* a length as one or more note values */
M.values=len=>{ const out=[]; for(const [L,d,dots] of [[288,"w",1],[192,"w",0],[144,"h",1],[96,"h",0],[72,"q",1],[48,"q",0],[36,"e",1],[24,"e",0],[12,"s",0]]) while(len>=L){ out.push({d,dots}); len-=L; } return out; };
M.copyOf=(n,val)=>{ const c=JSON.parse(JSON.stringify(n)); c.uid=M.uid(); c.d=val.d; c.dots=val.dots; delete c.trip; return c; };
/* a note stretched over several values: tied pieces, words and marks only on the first */
M.spread=(n,vals)=>vals.map((v,i)=>{ const c=M.copyOf(n,v); if(i===0) c.uid=n.uid; if(!c.r){ if(i<vals.length-1) c.tie=true; else if(vals.length>1) c.tie=!!n.tie; if(i){ ["lyric","lyric2","dyn","accent","stacc","ferm","chord","tq","tx","st","slurS"].forEach(k=>delete c[k]); } if(i<vals.length-1) delete c.slurE; } return c; });
/* written stretches of a voice with their positions; a triplet is one unit */
M.units=ev=>{ const out=[]; let t=0; ev.forEach((n,i)=>{ const L=M.len(n), p=out[out.length-1]; if(n.trip && p && p.trip===n.trip && p.evs.length<3){ p.evs.push(n); p.len+=L; } else out.push({t,len:L,evs:[n],trip:n.trip||null}); t+=L; }); return out; };
M.fromUnits=(us,cap,beat)=>{ const out=[]; let t=0; us.filter(u=>!u.evs.every(n=>n.ph)).sort((a,b)=>a.t-b.t).forEach(u=>{ if(u.t>t) out.push(...M.gap(t,u.t-t,beat)); out.push(...u.evs); t=Math.max(t,u.t)+u.len; }); if(t<cap) out.push(...M.gap(t,cap-t,beat)); return out; };
M.at=(s,b,v,t)=>{ let p=0; const ev=M.voice(s.bars[b],v); if(!ev.length) ev.push(...M.gap(0,M.cap(s,b),M.beat(s))); for(let i=0;i<ev.length;i++){ const L=M.len(ev[i]); if(t<p+L) return {n:ev[i],i,t:p,len:L}; p+=L; } return null; };
M.written=(s,n)=>{ const ks=scaleInfo(s.key,"major").keysig[n.letter]||0; const a=n.acc==="#"?1:n.acc==="b"?-1:n.acc==="n"?0:ks; return NATPC[n.letter]+a+12*(n.oct+1); };
M.sounding=(s,n)=>M.written(s,n)-12;    // guitar and bass are both written an octave up
M.spell=(s,m)=>{ const keep=nb.song; nb.song=s; try{ return nbSpell(m); } finally{ nb.song=keep; } };
M.all=n=>[n].concat(n.hn||[]);          // the note and any notes stacked under it
/* keep the highest note as the main one: that is what the other screens read as the melody */
M.sortStack=(s,n)=>{ if(!n.hn||!n.hn.length){ delete n.hn; return; } const a=M.all(n).map(x=>({letter:x.letter,oct:x.oct,acc:x.acc||"",pin:x.pin})); a.sort((x,y)=>M.written(s,y)-M.written(s,x)); Object.assign(n,{letter:a[0].letter,oct:a[0].oct,acc:a[0].acc}); if(a[0].pin) n.pin=a[0].pin; else delete n.pin; n.hn=a.slice(1).map(x=>{ if(!x.pin) delete x.pin; return x; }); };

/* put written notes at a place in a bar. What was there gives way: covered notes go, a note running in is shortened. */
M.put=(s,b,v,t,evs)=>{
  const beat=M.beat(s); const L=evs.reduce((a,n)=>a+M.len(n),0), cap=M.cap(s,b);
  if(t+L>cap){ if(evs.length>1) return false; const n=evs[0], room=cap-t; if(room<12) return false;
    const here=M.values(room), there=M.values(L-room); const all=M.spread(n,here.concat(there)); if(b+1>=s.bars.length && !n.r) s.bars.push(M.newBar());
    let p=t; for(let i=0;i<here.length;i++){ M.put(s,b,v,p,[all[i]]); p+=M.len(all[i]); }
    if(!n.r){ M.fill(s,b+1); p=0; for(let i=here.length;i<all.length;i++){ if(p+M.len(all[i])<=M.cap(s,b+1)) M.put(s,b+1,v,p,[all[i]]); p+=M.len(all[i]); } }
    return true; }
  const us=[]; M.units(M.voice(s.bars[b],v)).forEach(u=>{ const end=u.t+u.len; if(end<=t||u.t>=t+L){ us.push(u); return; } if(u.t<t && !u.trip && !u.evs[0].ph){ const vals=M.values(t-u.t); let p=u.t; M.spread(u.evs[0],vals).forEach((c,i,a)=>{ if(i===a.length-1) delete c.tie; us.push({t:p,len:M.len(c),evs:[c]}); p+=M.len(c); }); } });
  us.push({t,len:L,evs,trip:evs[0].trip||null});
  const out=M.fromUnits(us,cap,beat); if(v) s.bars[b].v2=out; else s.bars[b].ev=out; return true; };
M.clear=(s,b,v,t)=>{ const us=M.units(M.voice(s.bars[b],v)).filter(u=>!(t>=u.t&&t<u.t+u.len)); const out=M.fromUnits(us,M.cap(s,b),M.beat(s)); if(v) s.bars[b].v2=out; else s.bars[b].ev=out; };
M.fill=(s,b)=>{ const bar=s.bars[b], cap=M.cap(s,b), beat=M.beat(s); const sum=e=>e.reduce((a,n)=>a+M.len(n),0); if(sum(bar.ev)<cap) bar.ev=M.fromUnits(M.units(bar.ev),cap,beat); if(bar.v2){ if(bar.v2.every(n=>n.ph)) delete bar.v2; else if(sum(bar.v2)<cap) bar.v2=M.fromUnits(M.units(bar.v2),cap,beat); } };
M.blank=bar=>bar.ev.every(n=>n.ph)&&!(bar.v2&&bar.v2.some(n=>!n.ph));
/* chords live on the bar by position; the note's own chord name is kept in step for the other screens */
M.chordsIn=s=>s.bars.forEach(bar=>{ const starts={}; let t=0; bar.ev.forEach(n=>{ starts[t]=n; t+=M.len(n); }); const keep=(bar.ch||[]).filter(c=>!(c.t in starts)||(starts[c.t].chord||"")===c.n); Object.keys(starts).forEach(k=>{ const c=starts[k].chord; if(c && !keep.some(x=>x.t===+k)) keep.push({t:+k,n:c}); }); bar.ch=keep.sort((a,b)=>a.t-b.t); });
M.chordsOut=s=>s.bars.forEach(bar=>{ let t=0; bar.ev.forEach(n=>{ const c=(bar.ch||[]).find(x=>x.t===t); if(c) n.chord=c.n; else delete n.chord; t+=M.len(n); }); });
/* spell out accidentals an earlier note in the bar would otherwise change */
M.accidentals=s=>{ const ks=scaleInfo(s.key,"major").keysig; s.bars.forEach(bar=>{ const seq=[]; [bar.ev,bar.v2||[]].forEach(ev=>{ let t=0; ev.forEach(n=>{ if(!n.r) M.all(n).forEach(x=>seq.push([t,x])); t+=M.len(n); }); }); seq.sort((a,b)=>a[0]-b[0]); const mem={};
    seq.forEach(([,x])=>{ const k=x.letter+":"+x.oct, want= x.acc==="#"?1:x.acc==="b"?-1:x.acc==="n"?0:(ks[x.letter]||0); const cur= k in mem? mem[k] : (ks[x.letter]||0); if(!x.acc && want!==cur) x.acc= want===1?"#":want===-1?"b":"n"; mem[k]=want; x._show= want!==cur; }); }); };
M.tidy=s=>{ s.bars.forEach((bar,b)=>{ M.fill(s,b); if(bar.end==="|."&&b<s.bars.length-1) bar.end="|"; }); const l=s.bars[s.bars.length-1]; if(!l.end||l.end==="|") l.end="|."; return s; };
M.strip=s=>{ s.bars.forEach(bar=>[bar.ev,bar.v2||[]].forEach(ev=>ev.forEach(n=>{ delete n._show; (n.hn||[]).forEach(x=>delete x._show); }))); return s; };

/* change the time signature or pickup: the music keeps its order and is cut into the new bars */
M.reflow=(s,ch)=>{ const abs=[0,1].map(v=>{ let base=0; const out=[]; s.bars.forEach((bar,b)=>{ if(!v||bar.v2) M.units(M.voice(bar,v)).forEach(u=>{ if(!u.evs.every(n=>n.ph)) out.push({t:base+u.t,len:u.len,evs:u.evs,trip:u.trip}); }); base+=M.cap(s,b); }); return out; });
  let base=0; const chs=[]; s.bars.forEach((bar,b)=>{ (bar.ch||[]).forEach(c=>chs.push({t:base+c.t,n:c.n})); base+=M.cap(s,b); });
  const old=s.bars, blank=old.every(M.blank); Object.assign(s,ch); const end=Math.max(0,...abs.flat().map(u=>u.t+u.len),...chs.map(c=>c.t+1)); const bars=[]; let t=0, b=0;
  while(blank? b<old.length : t<end || !b){ const o=old[b]||M.newBar(); const nb={ev:[],end:o.end||"|",start:o.start||"",volta:o.volta||""}; if(o.label) nb.label=o.label; bars.push(nb); s.bars=bars; t+=M.cap(s,b); b++; if(b>600) break; }
  M.tidy(s); const find=x=>{ let q=0; for(let i=0;i<bars.length;i++){ const c=M.cap(s,i); if(x<q+c) return [i,x-q]; q+=c; } return null; };
  abs.forEach((us,v)=>{ if(v&&us.length) bars.forEach((x,i)=>{ x.v2=M.gap(0,M.cap(s,i),M.beat(s)); }); us.forEach(u=>{ const p=find(u.t); if(!p) return; if(!M.put(s,p[0],v,p[1],u.evs)) M.values(u.len).slice(0,1).forEach(val=>M.put(s,p[0],v,p[1],[M.copyOf(u.evs[0],val)])); }); });
  chs.forEach(c=>{ const p=find(c.t); if(p){ const x=bars[p[0]]; (x.ch=x.ch||[]).push({t:p[1],n:c.n}); } }); return M.tidy(s); };

/* move everything by semitones; the key moves with it unless told otherwise */
M.moveChord=(n,semi,flats)=>{ const N=flats?FLAT:SHARP; return String(n).replace(/(^|\/)([A-G])([#♯b♭]?)/g,(m,p,l,a)=>{ const pc=mod([0,2,4,5,7,9,11]["CDEFGAB".indexOf(l)]+(a==="#"||a==="♯"?1:a?-1:0)+semi,12); return p+N[pc]; }); };
M.each=(s,f)=>s.bars.forEach((bar,b)=>[bar.ev,bar.v2||[]].forEach((ev,v)=>ev.forEach((n,i)=>f(n,b,v,i))));
M.transpose=(s,semi,keepKey)=>{ const old={key:s.key}, ms=[]; M.each(s,n=>{ if(!n.r) M.all(n).forEach(x=>ms.push([x,M.written(old,x)])); }); if(!keepKey) s.key=mod(s.key+semi,12); ms.forEach(([x,m])=>{ const sp=M.spell(s,m+semi); x.letter=sp.letter; x.oct=sp.oct; x.acc=sp.acc; delete x.pin; }); const fl=scaleInfo(s.key,"major").flats; if(semi%12) s.bars.forEach(bar=>(bar.ch||[]).forEach(c=>c.n=M.moveChord(c.n,semi,fl))); };

/* ---------- TAB: the whole line is fingered at once, keeping the hand still where it can ---------- */
M.open=s=>(TUN[s.tuning]||TUN[s.bassNative?"bass":"std"])[1].map(x=>x+(s.capo||0));
M.places=(s,m)=>M.open(s).map((o,i)=>({s:i+1,f:m-o})).filter(p=>p.f>=0&&p.f<=20-(s.capo||0));
M.tab=s=>{
  const items=[]; let base=0; s.bars.forEach((bar,b)=>{ const at={}; [bar.ev,bar.v2||[]].forEach(ev=>{ let t=0; ev.forEach(n=>{ if(!n.r) M.all(n).forEach(x=>(at[t]=at[t]||[]).push(x)); else if(n.tb) delete n.tb; t+=M.len(n); }); }); Object.keys(at).map(Number).sort((a,z)=>a-z).forEach(t=>items.push({xs:at[t],P:bar.pos!=null?bar.pos:null})); });
  let prev=[{c:0,H:null,s:null,k:null,back:null}]; const trail=[];
  items.forEach(it=>{
    const opts=it.xs.map(x=>{ let p=M.places(s,M.sounding(s,x)); if(x.pin){ const q=p.filter(z=>z.s===x.pin); if(q.length) p=q; } return p; });
    let cands=[]; const rec=(i,used,acc)=>{ if(cands.length>400) return; if(i===opts.length){ const fr=acc.filter(p=>p&&p.f>0).map(p=>p.f); const span=fr.length? Math.max(...fr)-Math.min(...fr) : 0; if(span<=4) cands.push({ps:acc.slice(),lo:fr.length?Math.min(...fr):null,hi:fr.length?Math.max(...fr):null}); return; } if(!opts[i].length){ acc.push(null); rec(i+1,used,acc); acc.pop(); return; } opts[i].forEach(p=>{ if(used.has(p.s)) return; used.add(p.s); acc.push(p); rec(i+1,used,acc); acc.pop(); used.delete(p.s); }); };
    rec(0,new Set(),[]); if(!cands.length) cands=[{ps:opts.map(o=>o[0]||null),lo:null,hi:null,hard:true}];
    const P=it.P; cands.forEach(c=>{ let k=c.hard?30:0; c.ps.forEach(p=>{ if(!p) return; if(P!=null){ const top=P===0?4:P+3; k+= p.f===0? (P>=4?1.6:0) : p.f<P? (P-p.f)*2 : p.f>top? (p.f-top)*2 : 0; } else k+=p.f*0.15+(p.f>12?(p.f-12)*0.3:0); }); c.k=k; }); cands.sort((a,z)=>a.k-z.k); cands=cands.slice(0,24);
    const next=cands.map(c=>{ let best=null; prev.forEach(q=>{ let H=q.H, k=q.c+c.k; if(c.lo!=null){ if(H==null){ H=P!=null&&P>0&&c.lo>=P&&c.hi<=P+3? P : c.lo; } else if(c.lo<H){ k+=0.5+(H-c.lo); H=c.lo; } else if(c.hi>H+3){ const h2=Math.max(H,Math.min(c.lo,c.hi-3)); k+=0.5+(h2-H); H=h2; } } const s0=c.ps.find(Boolean); if(q.s!=null&&s0) k+=0.1*Math.abs(s0.s-q.s); if(!best||k<best.c) best={c:k,H,s:s0?s0.s:q.s,cand:c,back:q}; }); return best; });
    trail.push(it); prev=next; });
  let q=prev.reduce((a,z)=>!a||z.c<a.c?z:a,null); for(let i=trail.length-1;i>=0&&q;i--){ trail[i].xs.forEach((x,j)=>{ const p=q.cand.ps[j]; if(p) x.tb={s:p.s,f:p.f}; else delete x.tb; }); q=q.back; }
  return s; };
M.plainTab=s=>(!s.tuning||s.tuning==="std"||s.tuning==="bass")&&!s.capo;

/* the notes that carry words: melody notes that are struck, in order */
M.sung=s=>{ const out=[]; let tied=false; s.bars.forEach((bar,b)=>{ let t=0; bar.ev.forEach((n,i)=>{ if(!n.r){ if(!tied) out.push({n,b,t,i}); tied=!!n.tie; } else tied=false; t+=M.len(n); }); }); return out; };
M.lyricText=(s,k)=>{ const a=M.sung(s).map(x=>x.n[k]||""); while(a.length&&!a[a.length-1]) a.pop(); let o=""; a.forEach(x=>{ o+= !x? "_ " : /-$/.test(x)? x : x+" "; }); return o.trim(); };
M.syllables=txt=>{ const out=[]; String(txt||"").trim().split(/\s+/).filter(Boolean).forEach(w=>{ if(/^_+$/.test(w)){ [...w].forEach(()=>out.push("")); return; } const p=w.split("-").filter(Boolean); p.forEach((x,i)=>{ const m=/^(.*?)(_*)$/.exec(x); out.push(m[1]+(i<p.length-1?"-":"")); [...m[2]].forEach(()=>out.push("")); }); }); return out; };
M.setLyrics=(s,k,syl)=>{ const a=M.sung(s); a.forEach((x,i)=>{ if(syl[i]) x.n[k]=syl[i]; else delete x.n[k]; }); return {notes:a.length, syl:syl.length}; };
M.hyphenate=txt=>String(txt).split(/(\s+)/).map(w=>{ if(/^\s*$|[-_]/.test(w)) return w; const dv=w.match(/[\u0904-\u0939\u0958-\u0961](?:\u094D[\u0915-\u0939])*[\u0900-\u0903\u093A-\u094D]*/g); if(dv&&dv.length>1&&dv.join("").length>=w.replace(/[^\u0900-\u097F]/g,"").length) return dv.join("-")+(/[^\u0900-\u097F]+$/.exec(w)||[""])[0];
    let p=w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$|[^aeiouy](?=[^aeiouy]))?/gi); if(!p||p.length<2||p.join("")!==w) return w; const l=p[p.length-1]; if(/^[^aeiouy]*e[^a-z]*$/i.test(l)&&!/^[^aeiouy]*le/i.test(l)){ p.pop(); p[p.length-1]+=l; } return p.join("-"); }).join("");

/* bars in the order they are played, following repeats and first/second endings */
M.order=s=>{ const B=s.bars, out=[]; let i=0,start=0,pass=1,g=0; while(i<B.length&&g++<2000){ if(B[i].start==="|:"&&pass===1) start=i; if(+B[i].volta===1&&pass===2){ i++; continue; } out.push(i); if(B[i].end===":|"){ if(pass===1){ pass=2; i=start; continue; } pass=1; start=i+1; } i++; } return out; };

/* storage: the same list the other screens read */
M.open1=id=>{ const x=nbSongs().find(q=>q.id===id); if(!x) return null; const s=JSON.parse(JSON.stringify(x)); M.chordsIn(s); return M.tab(M.tidy(s)); };
M.save=s=>{ M.tidy(s); M.accidentals(s); M.tab(s); M.chordsOut(s); s.updated=Date.now(); const c=M.strip(JSON.parse(JSON.stringify(s))); const l=nbSongs(), i=l.findIndex(q=>q.id===s.id); if(i>=0) l[i]=c; else l.unshift(c); store.set("nbSongs",l); store.set("nbCur",s.id); if(typeof sc!=="undefined"&&sc.song&&sc.song.id===s.id) sc.song=JSON.parse(JSON.stringify(c)); if(nb.song&&nb.song.id===s.id) nb.song=null; };
/* what Play along and the coach should get: no unwritten bars at the end */
M.ready=s=>{ while(s.bars.length>1&&M.blank(s.bars[s.bars.length-1])) s.bars.pop(); M.tidy(s); return s; };
window.N2=M; window.nbReady=s=>{ try{ return s.bars.some(b=>b.ev.some(n=>n.ph))? M.ready(s) : s; }catch(e){ return s; } };
})();
