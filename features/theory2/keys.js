/* Keys: the circle of fifths as a working tool. Build a progression, see the chords, see the neck, learn why, and a quiz. */
(function(){
"use strict";
const T=T2, {h,escH,icon,S,go,btn,toast,Log}=App, E=T.E;
const MAJN=["C","G","D","A","E","B","G♭","D♭","A♭","E♭","B♭","F"], MINN=["Am","Em","Bm","F♯m","C♯m","G♯m","E♭m","B♭m","Fm","Cm","Gm","Dm"];
const COL={home:"#f2a33a",away:"#1d9a68",pull:"#2a6bd8"};       // home (I), away (IV), pull (V)
const K={sel:-1,tap:"add"};
const at=()=>CIRC.indexOf(T.mode()==="minor"?mod(ex.root+3,12):ex.root);
const minPc=i=>mod(CIRC[i]+9,12);
/* the seven chords by their place on the wheel: offset from the key, ring */
const PLACE={major:{"0M":["I","home"],"1M":["V","pull"],"11M":["IV","away"],"0m":["vi","home"],"1m":["iii","pull"],"11m":["ii","away"]},minor:{"0m":["i","home"],"1m":["v","pull"],"11m":["iv","away"],"0M":["III","home"],"1M":["VII","pull"],"11M":["VI","away"]}};

K.wheel=(host,o={})=>{ host.innerHTML=""; const s=document.createElementNS("http://www.w3.org/2000/svg","svg"); s.setAttribute("viewBox","0 0 260 260"); s.setAttribute("role","group"); s.setAttribute("aria-label","Circle of fifths"); s.classList.add("t2-wheel"); const c=at(), mode=T.mode(), solid=mode==="major"?"M":"m";
  const pt=(r,a)=>`${130+r*Math.cos(a)} ${130+r*Math.sin(a)}`, arc=(i,r0,r1)=>{ const a=(i*30-105)*Math.PI/180,b=a+Math.PI/6; return `M${pt(r1,a)}A${r1} ${r1} 0 0 1 ${pt(r1,b)}L${pt(r0,b)}A${r0} ${r0} 0 0 0 ${pt(r0,a)}Z`; };
  for(let i=0;i<12;i++) ["M","m"].forEach(R=>{ const big=R==="M", p=o.quiz?null:PLACE[mode][mod(i-c,12)+R], mark=o.marks&&o.marks[i+R]; const now=o.now&&o.now===i+R; const a=(i*30-90)*Math.PI/180, r=big?107:67, x=130+r*Math.cos(a), y=130+r*Math.sin(a); const full=p&&R===solid; const name=big?MAJN[i]:MINN[i];
    const g=E(s,"g",{role:"button",tabindex:0,"aria-label":big?name+" major":name.replace("m"," minor"),"data-w":i+R,style:"cursor:pointer"});
    E(g,"path",{d:big?arc(i,86,128):arc(i,48,85),fill:mark==="ok"?"#1d9a68":mark==="no"?"#d2402f":p?COL[p[1]]:big?"var(--chip)":"var(--surface)","fill-opacity":p&&!full&&!mark?.26:1,stroke:"var(--surface)","stroke-width":2}); if(!big&&!p) E(g,"path",{d:arc(i,48,85),fill:"none",stroke:"var(--line)"});
    if(now) E(g,"path",{d:big?arc(i,88,126):arc(i,50,83),fill:"none",stroke:"var(--ink)","stroke-width":3});
    const col=mark||full?(p&&p[1]==="home"&&!mark?"#1d1300":"#fff"):"var(--ink)"; E(g,"text",{x,y:y+(p?1:big?5:4),"font-size":big?15:11.5,"font-weight":800,"text-anchor":"middle",fill:col},name); if(p) E(g,"text",{x,y:y+(big?14:12),"font-size":big?10:9.5,"font-weight":800,"text-anchor":"middle",fill:col},p[0]);
    const f=()=>o.on&&o.on(i,R); g.addEventListener("click",f); g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); f(); } }); });
  const mid=o.mid||[T.cap(ex.root)&&T.keyName().split(" ")[0],mode,sig(CIRC[c])]; E(s,"text",{x:130,y:126,"font-size":22,"font-weight":800,"text-anchor":"middle",fill:"var(--ink)"},mid[0]); E(s,"text",{x:130,y:141,"font-size":11,"font-weight":700,"text-anchor":"middle",fill:"var(--ink)"},mid[1]); E(s,"text",{x:130,y:155,"font-size":10,"font-weight":700,"text-anchor":"middle",fill:"var(--muted)"},mid[2]); host.appendChild(s); };
const sig=pc=>{ const i=scaleInfo(pc,"major"); return i.sigCount?`${i.sigCount} ${i.flats?"flat":"sharp"}${i.sigCount>1?"s":""}`:"no ♯ or ♭"; };
const spot=(c)=>{ const low=["min","m7","m6","dim","m7b5","dim7"].includes(c.t); const i=low?CIRC.indexOf(mod(c.r+3,12)):CIRC.indexOf(c.r); return ["dim","m7b5","dim7","aug"].includes(c.t)?null:i+(low?"m":"M"); };

/* ---------- the shared progression (the same one as in Backing tracks) ---------- */
const put=()=>store.set("pbSeq",pb.seq);
K.sync=()=>{ pb.key=ex.root; pb.mode=T.mode(); store.set("pbKey",pb.key); store.set("pbMode",pb.mode); cKey=CIRC[at()]; renderCircle(); };
K.setKey=(r,m)=>{ const d=mod(r-ex.root,12); const same=m===T.mode(); if(same) pb.seq=pb.seq.map(c=>({r:mod(c.r+d,12),t:c.t})); else { if(m==="minor"&&r===mod(ex.root+9,12)||m==="major"&&r===mod(ex.root+3,12)){} else if(d) pb.seq=pb.seq.map(c=>({r:mod(c.r+d,12),t:c.t})); } put(); T.setKey(r,m); K.sync(); K.draw(); };
const pcs=c=>CT[c.t].ints.map(i=>mod(c.r+i,12));
const hear=c=>{ ctx(); strum(pcs(c),0,.3); };
K.add=c=>{ if(pb.seq.length>=16){ toast("16 chords is the most a loop can hold"); return; } hear(c); if(K.sel>=0&&K.sel<pb.seq.length-1) pb.seq.splice(++K.sel,0,{r:c.r,t:c.t}); else { pb.seq.push({r:c.r,t:c.t}); K.sel=-1; } put(); K.draw(); };
K.play=()=>{ if(pb.on||T.busy()){ stopPlayback(); K.ui(); return; } if(pb.seq.length){ pbStart(); K.watch(); K.ui(); } else { const m=T.mode()==="minor"; const ch0=chordsOf(T.keyInfo()); ctx(); [0,3,4,0].forEach((d,k)=>strum(ch0[d].pcs,k*.85+.05,.3)); if(m) return; } };
K.watch=()=>{ clearInterval(K.tm); let last=null; K.tm=setInterval(()=>{ if(!pb.on){ clearInterval(K.tm); K.now=null; K.ui(); return; } if(pb.cur!==last){ last=pb.cur; const c=pb.seq[pb.cur]; K.now=c?spot(c):null; K.ui(); } },70); };
K.ui=()=>{ if(!K.on) return; const b=pb.on; K.pb.innerHTML=icon(b?"stop":"playf",18); K.pb.setAttribute("aria-label",b?"Stop":pb.seq.length?"Play the progression":"Play I IV V I"); K.tb.textContent=ex.tempo; if(K.tabs.cur!=="quiz") K.wheel(K.host,{on:K.hit,now:b?K.now:null}); K.tabs.body.querySelectorAll("[data-sl]").forEach(x=>x.classList.toggle("now",b&&+x.dataset.sl===pb.cur)); };
K.hit=(i,R)=>{ if(K.tabs.cur==="build"&&K.tap==="add") K.add({r:R==="M"?CIRC[i]:minPc(i),t:R==="M"?"maj":"min"}); else { const r=R==="M"?CIRC[i]:minPc(i); K.setKey(r,R==="M"?"major":"minor"); const c=chordsOf(T.keyInfo())[0]; ctx(); strum(c.pcs,0,.28); } };

/* ---------- drawing ---------- */
K.draw=()=>{ if(!K.on) return; const q=K.tabs.cur==="quiz"; const m=T.mode(), inf=T.keyInfo(), rel=m==="major"?nname(inf.pmaj[5])+" minor":nname(inf.pmaj[0])+" major"; K.hd.acts.hidden=q; if(!q) K.hd.set(T.keyName(),`${INDIAN_SCALE[ex.root]} · partner ${rel}`); K.mb.innerHTML=m==="major"?"maj":"min"; K.mb.setAttribute("aria-label",m==="major"?"Switch to the partner minor key":"Switch to the partner major key"); K.pin.classList.toggle("free",["neck","learn"].includes(K.tabs.cur)); K.ui(); K.tabs.draw(); };
K.build=b=>{ K.hd=T.head(); K.tb=T.ib("80","Tempo",()=>T.tempo(()=>ex.tempo,v=>{ T.setTempo(v); K.ui(); })); K.mb=T.ib("","",()=>{ const m=T.mode(); K.setKey(mod(ex.root+(m==="major"?9:3),12),m==="major"?"minor":"major"); },"w"); K.pb=T.ib(icon("playf",18),"Play",K.play,"p"); K.hd.acts.append(K.mb,K.tb,K.pb); K.host=h("div");
  K.tabs=T.tabs("keys",[["build","Build"],["chords","Chords"],["neck","Neck"],["learn","Learn"],["quiz","Quiz"]],K.tab); const g0=K.tabs.go; K.tabs.go=v=>{ if(v==="quiz") stopPlayback(); g0(v); K.draw(); }; [...K.tabs.bar.children].forEach(x=>x.onclick=()=>K.tabs.go(x.dataset.v));
  K.pin=h("div",{class:"t2-pin"},h("section",{class:"t2-panel"},K.hd,K.host,K.tabs.bar)); b.append(K.pin,K.tabs.body); };
const pal=()=>pbPalette();
const nm=c=>keyName(c.r,c.t,ex.root,T.mode()), rn=c=>{ const x=romanFor(c.r,c.t,ex.root); return T.mode()==="minor"&&T.keyInfo().notes.some(n=>n.pc===c.r)?x.replace("♭",""):x; };
const PRE={major:[["Pop","I V vi IV",[0,4,5,3]],["Doo-wop","I vi IV V",[0,5,3,4]],["Ballad","vi IV I V",[5,3,0,4]],["Jazz","ii V I",[1,4,0]],["Folk","I IV V I",[0,3,4,0]],["12-bar blues","I IV V, all 7ths","blues"]],minor:[["Film","i VI VII i",[0,5,6,0]],["Classic","i iv v i",[0,3,4,0]],["Rock","i VII VI VII",[0,6,5,6]],["Epic","i VI III VII",[0,5,2,6]]]};
K.tab=(t,d)=>{ const m=T.mode();
  if(t==="build"){ const p=pal(), sq=pb.seq;
    d.append(h("div",{class:"t2-slots"},...sq.map((c,i)=>{ const b=T.tile(nm(c),rn(c),{on:i===K.sel,go:()=>{ K.sel=K.sel===i?-1:i; hear(c); K.tabs.draw(); }}); b.dataset.sl=i; return b; }),sq.length<16?h("span",{class:"t2-t add"},h("b",{text:sq.length?"+":"Tap the wheel, or a chord below, to start"})):null));
    if(K.sel>=0&&sq[K.sel]){ const i=K.sel, mv=k=>{ const j=i+k; if(j<0||j>=sq.length) return; [sq[i],sq[j]]=[sq[j],sq[i]]; K.sel=j; put(); K.tabs.draw(); }; d.append(T.grid(4,[T.tile("◀ Move",null,{off:!i,go:()=>mv(-1)}),T.tile("Move ▶",null,{off:i===sq.length-1,go:()=>mv(1)}),T.tile("Remove",null,{go:()=>{ sq.splice(i,1); K.sel=-1; if(!sq.length&&pb.on) stopPlayback(); put(); K.draw(); }}),T.tile("Open",nm(sq[i]),{go:()=>go("chords",`explore:${sq[i].r}:${sq[i].t}`)})])); }
    const sv=S.get("t2sev",false); d.append(T.grid(7,(sv?p.sev:p.tri).map(c=>T.tile(nm(c),rn(c),{go:()=>K.add(c)})),"tight"));
    d.append(T.grid(3,[T.tile(sv?"Plain chords":"7th chords",null,{on:sv,go:()=>{ S.set("t2sev",!sv); K.tabs.draw(); }}),T.tile(K.tap==="add"?"Wheel adds":"Wheel sets key",K.tap==="add"?"or: sets the key":"or: adds chords",{on:K.tap==="add",go:()=>{ K.tap=K.tap==="add"?"key":"add"; K.tabs.draw(); }}),T.tile("Clear",sq.length?sq.length+" chords":null,{off:!sq.length,go:()=>{ if(pb.on) stopPlayback(); pb.seq=[]; K.sel=-1; put(); K.draw(); }})]));
    d.append(T.lab("Start from a known one"),T.grid(3,PRE[m].map(([a,s,ix])=>T.tile(a,s,{go:()=>{ const was=pb.on; pb.seq=ix==="blues"?[0,0,0,0,5,5,0,0,7,5,0,7].map(x=>({r:mod(ex.root+x,12),t:"7"})):ix.map(i=>({r:p.tri[i].r,t:p.tri[i].t})); K.sel=-1; put(); if(was) pb.bar=0; K.draw(); }}))));
    d.append(T.lab("Colour chords","from outside the key"),T.grid(4,p.extra.map(c=>T.tile(nm(c),(c.lab||rn(c)).replace(/ \(.*/,""),{go:()=>K.add(c)}))));
    d.append(T.lab("Take it further"),T.grid(3,[T.tile("Backing tracks","scales, capo, save",{off:!sq.length,go:()=>{ prShow("prog"); go("backing","prog"); }}),T.tile("Notation","write a tune on it",{off:!sq.length,go:K.toScore}),T.tile("Scales","jam over the key",{go:()=>go("scales","explore")})])); }
  if(t==="chords"){ const cs=T.inKey(false), sv=T.inKey(true); const ROLE=m==="major"?["home","away","home","away","pull","home","pull"]:["home","pull","home","away","pull","away","pull"]; d.append(h("div",{class:"t2-legend",html:`<span><i style="background:${COL.home}"></i>Home, at rest</span><span><i style="background:${COL.away}"></i>Away, moving</span><span><i style="background:${COL.pull}"></i>Pulls back home</span>`}));
    d.append(h("section",{class:"card t2-rows"},...cs.map((c,i)=>h("div",{class:"t2-row"},h("i",{style:`background:${COL[ROLE[i]]}`}),h("button",{type:"button",class:"nm",onclick:()=>hear(c),html:`<b>${escH(c.name)}</b><small>${escH(c.rn)} · ${escH(chordsOf(T.keyInfo())[i].notes.map(nname).join(" "))}</small>`}),h("button",{type:"button",class:"sv",onclick:()=>hear(sv[i])},sv[i].name),h("button",{type:"button",class:"op","aria-label":"Shapes for "+c.name,onclick:()=>go("chords",`explore:${c.r}:${c.t}`),html:icon("chev",16,2.4)})))));
    d.append(T.note(`Capo: ${escH(capoIdea(CIRC[at()])||"no easy capo shapes for this key")}.`)); }
  if(t==="neck"){ const inf=T.keyInfo(), host=h("div"), strings=window.Inst&&Inst.isBass()?4:6; const lit=K.lit!=null?T.inKey(false)[K.lit]:null, lp=lit?pcs(lit):null; const marks=[]; const from=strings===4?3:1; for(let s=from;s<=6;s++) for(let f=0;f<=FRETS;f++){ const pc=(OPEN[s]+f)%12, n=inf.notes.find(x=>x.pc===pc); if(!n) continue; marks.push({s:s-from+1,f,label:nname(n),k:pc===ex.root?"r":lp?(lp.includes(pc)?"t":"n"):T.kind(pc),dim:lp&&!lp.includes(pc)}); }
    d.append(h("section",{class:"t2-panel"},host),T.lab("Light up a chord","swipe the neck sideways"),T.grid(7,T.inKey(false).map((c,i)=>T.tile(c.name,c.rn,{on:K.lit===i,go:()=>{ hear(c); const x=host.scrollLeft; K.lit=K.lit===i?null:i; K.tabs.draw(); const n=K.tabs.body.querySelector(".t2-neck"); if(n) n.scrollLeft=x; }})),"tight"),T.grid(2,[T.tile("Open in Scales",T.keyName(),{cls:"pri",go:()=>go("scales","explore")}),T.tile("Partner key",(()=>{ const i=T.keyInfo(); return m==="major"?nname(i.pmaj[5])+" minor, same notes":nname(i.pmaj[0])+" major, same notes"; })(),{go:()=>K.setKey(mod(ex.root+(m==="major"?9:3),12),m==="major"?"minor":"major")})]));
    T.neck(host,{from:0,to:FRETS,strings,marks,aria:T.keyName()+" on the whole neck",tap:(s,f)=>{ ctx(); play(OPEN[s+from-1]+f-(strings===4?12:0)); T.ping(host,s,f); }}); }
  if(t==="learn"){ const c=at(), nb2=k=>CIRC[mod(c+k,12)]; const kn=pc=>nname(scaleInfo(pc,"major").pmaj[0]); d.append(T.lab("Closest keys","one note different"),T.grid(3,[T.tile("◀ "+kn(nb2(-1)),"one flat more",{go:()=>K.setKey(nb2(-1),"major")}),T.tile(m==="major"?nname(T.keyInfo().pmaj[5])+" minor":nname(T.keyInfo().pmaj[0])+" major","same notes",{go:()=>K.setKey(mod(ex.root+(m==="major"?9:3),12),m==="major"?"minor":"major")}),T.tile(kn(nb2(1))+" ▶","one sharp more",{go:()=>K.setKey(nb2(1),"major")})]));
    d.append(T.lab("Key signature",sig(CIRC[c])),T.lend("cStaff"),T.lend("cFacts"));
    d.append(h("section",{class:"card"},App.h2row("How the wheel works"),h("p",{class:"p",text:"Each step clockwise is a fifth up and adds one sharp; each step the other way adds one flat. That is why neighbours share all but one note."}),h("p",{class:"p",text:"The coloured block is the key. Its middle, the slice on each side and the three minors beneath make six of its seven chords. The same block fits any key: just turn it."}),h("p",{class:"p",text:"Order of sharps: F C G D A E B. Flats are the same list backwards."}),btn("Read the chapter in the Guide",{icon:"book",on:()=>go("guide","g-keys")}))); }
  if(t==="quiz") Z.draw(d); };
K.toScore=()=>{ const s=N2.newSong({title:T.keyName()+" progression",key:CIRC[at()],bars:Math.max(4,pb.seq.length),tempo:ex.tempo}); pb.seq.forEach((c,i)=>{ s.bars[i].ch=[{t:0,n:nm(c)}]; }); window.N2draft=s; go("score",s.id); };

/* ---------- quiz: answer by tapping the wheel ---------- */
const Z={lvl:S.get("t2qz","easy")}; const ANY=["M","m"];
const maj=i=>MAJN[mod(i,12)], min=i=>MINN[mod(i,12)], KINDS=[
  i=>({q:`Which chord is the V of ${maj(i)} major?`,a:[mod(i+1,12)+"M"],w:`V is one step clockwise: ${maj(i+1)}.`}),
  i=>({q:`Which chord is the IV of ${maj(i)} major?`,a:[mod(i-1,12)+"M"],w:`IV is one step anticlockwise: ${maj(i-1)}.`}),
  i=>({q:`Which minor key shares its notes with ${maj(i)} major?`,a:[i+"m"],w:`It sits right under ${maj(i)}: ${min(i)}.`}),
  i=>({q:`Which major key shares its notes with ${min(i).replace("m","")} minor?`,a:[i+"M"],w:`It sits right above: ${maj(i)}.`}),
  i=>({q:`Which chord is the ii of ${maj(i)} major?`,a:[mod(i-1,12)+"m"],w:`The minor under the IV: ${min(i-1)}.`}),
  i=>({q:`Which chord is the iii of ${maj(i)} major?`,a:[mod(i+1,12)+"m"],w:`The minor under the V: ${min(i+1)}.`,hard:1}),
  i=>({q:i===0?"Which major key has no sharps or flats?":`Which major key has ${i<6?i+" sharp"+(i>1?"s":""):i===6?"6 flats":(12-i)+" flat"+(12-i>1?"s":"")}?`,a:[i+"M"],w:`${maj(i)}: ${i===0?"at the top":i<6?"count "+i+" clockwise from C":i===6?"straight opposite C":"count "+(12-i)+" anticlockwise from C"}.`}),
  i=>({q:`Home is ${maj(i)}. Which chord is I in the key where ${maj(i)} is the IV?`,a:[mod(i+1,12)+"M"],w:`If ${maj(i)} is IV, home is one step clockwise: ${maj(i+1)}.`,hard:1})];
Z.next=()=>{ clearTimeout(Z.tm); let q; const pool=Z.lvl==="easy"?[0,1,2,3,4,11]:[...Array(12).keys()], ks=Z.lvl==="easy"?KINDS.filter((_,k)=>![5,7].includes(k)):KINDS; do{ q=ks[rnd(ks.length)](pool[rnd(pool.length)]); }while(Z.cur&&q.q===Z.cur.q); Z.cur=q; Z.pick=null; Z.i++; Z.show(); };
Z.start=()=>{ Z.i=0; Z.ok=0; Z.on=true; Z.cur=null; Z.next(); };
Z.stop=()=>{ clearTimeout(Z.tm); Z.on=false; Z.cur=null; Z.pick=null; };
Z.show=()=>{ if(K.on&&K.tabs.cur==="quiz") K.tabs.draw(); };
Z.tap=(i,R)=>{ if(!Z.on||Z.pick) return; const k=i+R; Z.pick=k; const ok=Z.cur.a.includes(k); if(ok) Z.ok++; const pc=R==="M"?CIRC[i]:minPc(i); ctx(); strum([0,R==="M"?4:3,7].map(x=>mod(pc+x,12)),0,.28); Z.show(); if(ok) Z.tm=setTimeout(Z.step,950); };
Z.step=()=>{ if(!Z.on) return; if(Z.i>=10){ Z.on=false; Z.done=Z.ok; const b=S.get("t2qzBest",{}); if(Z.ok>(b[Z.lvl]||0)){ b[Z.lvl]=Z.ok; S.set("t2qzBest",b); } Log.event("keysQuiz",{lvl:Z.lvl,n:Z.ok}); Z.cur=null; Z.pick=null; Z.show(); } else Z.next(); };
Z.draw=d=>{ const best=S.get("t2qzBest",{})[Z.lvl]; const marks={}; if(Z.on&&Z.pick){ if(!Z.cur.a.includes(Z.pick)) marks[Z.pick]="no"; Z.cur.a.forEach(a=>marks[a]="ok"); }
  K.wheel(K.host,{quiz:true,marks,on:Z.tap,mid:Z.on?[`${Z.i}/10`,`${Z.ok} right`,""]:["Quiz",best!=null?"best "+best+"/10":"10 questions",""]}); K.hd.set(Z.on?Z.cur.q:Z.done!=null?`${Z.done} out of 10`:"Test yourself on the wheel",Z.on?(Z.pick?Z.cur.w:"Tap your answer on the wheel"):Z.done!=null?(Z.done>=9?"Excellent":Z.done>=6?"Good, one more round will fix it":"Look at Learn, then try again"):"Outer ring major, inner ring minor");
  if(Z.on){ const right=Z.pick&&Z.cur.a.includes(Z.pick); d.append(h("p",{class:"t2-fb "+(Z.pick?right?"ok":"no":""),"aria-live":"polite",text:Z.pick?(right?"Right. ":"Not this time. ")+Z.cur.w:"Say the answer in your head first, then tap."})); d.append(T.grid(2,[T.tile("End the quiz",null,{go:()=>{ Z.stop(); Z.done=null; Z.show(); }}),T.tile(Z.i>=10?"See your score":"Next question",null,{off:!Z.pick,cls:"pri",go:Z.step})])); }
  else d.append(T.grid(2,[["easy","Common keys","C G D A E F"],["all","All 12 keys","with iii chords"]].map(([k,l,s])=>T.tile(l,s,{on:Z.lvl===k,go:()=>{ Z.lvl=k; S.set("t2qz",k); Z.done=null; Z.show(); }}))),btn(Z.done!=null?"Play again":"Start",{pri:true,full:true,icon:"playf",on:Z.start})); };

/* ---------- the screen ---------- */
App.screen("circle",{ tab:"play", parent:"play", title:"Keys", kicker:"Circle of fifths", legacy:"circle",
  build(b,p,el){ document.getElementById("view-circle").classList.add("t2-away"); const w=h("div",{class:"t2 keys"}); b.appendChild(w); K.build(w); },
  show(b,p){ K.on=true; K.sel=-1; K.lit=null; K.sync(); if(p&&["build","chords","neck","learn","quiz"].includes(p)) K.tabs.go(p); else K.draw(); if(pb.on) K.watch(); },
  onHide(){ clearInterval(K.tm); if(pb.on) pbStop(); Z.stop(); K.on=false; T.park(K.tabs.body); } });
T.K=K; T.Z=Z;
})();
