/* Scales: Explore and Practice, both with the neck pinned at the top. */
(function(){
"use strict";
const T=T2, {h,escH,icon,S,seg,go,btn,Look,Log}=App, SP=window.ScalePractice;
const SUB={major:"Bilawal",minor:"Asavari",harm:"raised 7th",mel:"raised 6th, 7th",majpent:"Bhupali",minpent:"5 notes",blues:"6 notes",dorian:"Kafi",phryg:"Bhairavi",lydian:"Yaman",mixo:"Khamaj",locrian:"flat 2nd, 5th",bhairav:"flat 2nd, 6th",malkauns:"5 notes",durga:"5 notes"};
const SHORT={major:"Major",minor:"Minor",harm:"Harmonic minor",mel:"Melodic minor",majpent:"Major pent.",minpent:"Minor pent.",blues:"Blues",dorian:"Dorian",phryg:"Phrygian",lydian:"Lydian",mixo:"Mixolydian",locrian:"Locrian",bhairav:"Bhairav",malkauns:"Malkauns",durga:"Durga"};
const COMMON=["major","minor","majpent","minpent","blues","mixo"], REST=["dorian","lydian","phryg","harm","mel","locrian","bhairav","malkauns","durga"];
const parse=p=>{ if(!p) return {}; const [mode,root,scale,pos,extra]=String(p).split(":"), o={mode}; if(root!==undefined&&root!=="") o.root=+root; if(scale) o.scale=scale; if(pos!==undefined&&pos!=="") o.pos=pos==="all"?"all":+pos; if(extra) o.extra=extra; return o; };
const name=()=>nname(T.info().notes[0])+" "+SCALES.find(s=>s.id===ex.scale).name.split(" (")[0];
const kind=(pc)=>{ const iv=mod(pc-ex.root,12); return iv===0?"r":[3,4,7].includes(iv)?"t":"n"; };
T.kind=kind;

/* ---------- Explore ---------- */
const X={};
X.hues=()=>S.get("t2hues",false);
X.neck=()=>{ if(!X.host) return; const info=T.info(), marks=T.marks.ex||[], lit=(ex.chord!=null)||(ex.btChord!=null)||(ex.arp&&ex.arp.on);
  let now=null; if(ex.hlMidi!=null||ex.step>=0){ if(ex.pos!=="all"){ const path=buildPath(currentSeq(info),info); now=ex.step>=0?path[ex.step]:null; } else { const r=marks.find(m=>m.ring); if(r) now=r; } }
  const out=marks.map(m=>{ const pc=(OPEN[m.s]+m.f)%12; const k=m.cls==="other"?"d": m.cls==="root"?"r": lit&&!m.dim?"t": lit?"n": kind(pc); return {s:m.s,f:m.f,label:m.label,k,badge:m.badge,dim:m.dim,small:m.small,ring:m.changed||(m.stretch&&"st"),play:now&&now.s===m.s&&now.f===m.f,hue:X.hues()&&m.cls!=="other"?pc:null}; });
  let lo=0,hi=FRETS; if(ex.pos!=="all"){ const w=positions(info.parent)[ex.pos]; const fr=marks.filter(m=>m.cls!=="other").map(m=>m.f).concat(w.a,w.b); [lo,hi]=T.span(fr); }
  T.neck(X.host,{from:lo,to:hi,marks:out,aria:`${name()} on the neck, ${ex.pos==="all"?"whole neck":"position "+(ex.pos+1)}`,tap:(s,f)=>{ ctx(); play(OPEN[s]+f); T.ping(X.host,s,f); }}); };
X.sig=()=>[ex.root,ex.scale,ex.pos,ex.labels,ex.overlay,ex.chord,ex.changed&&ex.changed.msg,ex.tempo].join("|");
X.paint=()=>{ if(!X.host||!X.on) return; X.hd.set(name(),`${ex.pos==="all"?"Whole neck":"Position "+(ex.pos+1)} · Sa = ${INDIAN_SCALE[ex.root]}`);
  const b=T.busy(); if(X.pb._b!==b){ X.pb._b=b; X.pb.innerHTML=icon(b?"stop":"playf",18); X.pb.setAttribute("aria-label",b?"Stop":"Play the scale"); } X.tb.textContent=ex.tempo; X.lb.setAttribute("aria-pressed",String(S.get("t2loop",false)));
  X.neck(); const sg=X.sig(); if(sg!==X.last){ X.last=sg; T.map(X.mapEl,T.setPos); if(!X.quiet) X.tabs.draw(); } };
X.play=()=>{ if(T.busy()){ stopPlayback(); return; } S.get("t2loop",false)?startLoop():playRun(); X.paint(); };
X.build=box=>{ X.hd=T.head(); X.tb=T.ib("80","Tempo",()=>T.tempo(()=>ex.tempo,v=>{ T.setTempo(v); X.paint(); })); X.lb=T.ib(icon("loop",17,2.2),"Repeat",()=>{ S.set("t2loop",!S.get("t2loop",false)); if(T.busy()){ stopPlayback(); X.play(); } X.paint(); }); X.pb=T.ib(icon("playf",18),"Play the scale",X.play,"p"); X.hd.acts.append(X.tb,X.lb,X.pb);
  X.host=h("div"); X.mapEl=h("div"); X.tabs=T.tabs("scales",[["key","Key"],["scale","Scale"],["show","Show"],["chords","Chords"],["jam","Jam"]],X.tab);
  box.append(h("div",{class:"t2-pin"},h("section",{class:"t2-panel"},X.hd,X.host,X.mapEl,X.tabs.bar)),X.tabs.body); };

const degOf=(info,n)=>info.sc.id==="lydian"&&n.iv===6?"♯4":DEG[n.iv];
X.diff=(a,b)=>{ const byL={}; a.sc.ints.forEach((iv,i)=>(byL[a.sc.lets[i]]=byL[a.sc.lets[i]]||[]).push(iv)); const has=a.sc.ints, out=[]; const used=new Set();
  b.sc.ints.forEach((iv,i)=>{ if(has.includes(iv)) return; const l=b.sc.lets[i], from=(byL[l]||[]).find(x=>!b.sc.ints.includes(x)); if(from!=null){ used.add(from); out.push({t:`${DEG[from]} → ${degOf(b,{iv})}`,s:`${SAR[from]} → ${SAR[iv]}`,iv}); } else out.push({t:`adds ${degOf(b,{iv})}`,s:SAR[iv],iv}); });
  has.forEach(iv=>{ if(!b.sc.ints.includes(iv)&&!used.has(iv)) out.push({t:`no ${DEG[iv]}`,s:SAR[iv],drop:true}); }); return out; };
X.tab=(t,d)=>{ const info=T.info(); if(t!=="chords"&&ex.arp&&ex.arp.on){ X.quiet=true; showPanel("finger"); X.quiet=false; }
  if(t==="key"){ d.append(T.keyGrid(),T.grid(2,[T.tile("Down a fifth","one flat more",{go:()=>moveFifth(-1)}),T.tile("Up a fifth","one sharp more",{go:()=>moveFifth(1)})]));
    if(ex.changed) d.append(T.note(ex.changed.msg+" The changed notes are ringed on the neck.")); d.append(btn("See it on the Keys wheel",{full:true,icon:"circle",on:()=>go("circle")})); }
  if(t==="scale"){ const mk=id=>T.tile(SHORT[id],SUB[id],{on:ex.scale===id,go:()=>{ if(ex.scale!==id) S.set("t2prev",ex.scale); T.setScale(id); }}); d.append(T.grid(3,COMMON.map(mk)),T.lab("More scales"),T.grid(3,REST.map(mk)));
    let ref=S.get("t2ref",null); const third=info.sc.ints.includes(4)?"major":"minor"; if(!ref||ref===ex.scale) ref=ex.scale===third?(third==="major"?"minor":"major"):third; const prev=S.get("t2prev",null); const opts=[...new Set(["major","minor",prev,"mixo"].filter(x=>x&&x!==ex.scale))].slice(0,3);
    const R=scaleInfo(ex.root,ref), df=X.diff(R,info); d.append(T.lab("What changes from "+SHORT[ref].toLowerCase(),"same root"),T.grid(opts.length,opts.map(o=>T.tile("vs "+SHORT[o].toLowerCase(),null,{on:o===ref,go:()=>{ S.set("t2ref",o); X.tabs.draw(); }}))));
    d.append(h("div",{class:"t2-diff"},...(df.length?df.map(x=>h("span",{class:x.drop?"off":""},h("b",{text:x.t}),h("small",{text:x.s}))):[h("span",{},h("b",{text:"Same notes"}))])));
    d.append(T.grid(2,[T.tile("Ring them on the neck",null,{off:!df.some(x=>!x.drop),go:()=>{ ex.changed={pcs:df.filter(x=>!x.drop).map(x=>mod(ex.root+x.iv,12)),msg:""}; X.quiet=true; renderEx(); X.quiet=false; }}),T.tile("Hear both",SHORT[ref]+", then "+SHORT[ex.scale],{go:()=>X.both(R,info)})]));
    d.append(T.more("Notes, formula and key signature",T.lend("facts"))); }
  if(t==="show"){ d.append(h("div",{class:"t2-legend",html:'<span><i style="background:var(--root,#f2a33a)"></i>Sa, the root</span><span><i style="background:#2a6bd8"></i>3rd and 5th</span><span><i style="background:#fff;box-shadow:inset 0 0 0 1px #9aa3b2"></i>Other notes</span>'}));
    d.append(T.lab("Names on the dots"),T.grid(4,[["name","Notes"],["deg","Degrees"],["sar","Sargam"],["oct","Octave"]].map(([k,l])=>T.tile(l,null,{on:ex.labels===k,go:()=>{ ex.labels=k; store.set("labels",k); renderEx(); }}))));
    d.append(T.lend("pp-finger"));
    const tg=(on,t,s,f)=>h("label",{class:"toggle2"},h("span",{class:"t"},h("b",{text:t}),h("span",{text:s})),h("input",{type:"checkbox",class:"sw",...(on?{checked:true}:{}),onchange:e=>f(e.target.checked)}));
    const via=(id)=>v=>{ const c=document.getElementById(id); c.checked=v; c.onchange&&c.onchange({target:c}); };
    d.append(h("section",{class:"card t2-tg"},tg(ex.others,"Notes outside the scale","shown faintly",via("showOthers")),tg(X.hues(),"A colour for every note","thin rings around the dots",v=>{ S.set("t2hues",v); X.neck(); }),tg(ex.repTurn,"Repeat Sa at each turn","… Ni Sa · Sa Ni …",via("repTurn")),tg(document.getElementById("clickOn").checked,"Click with the scale","and a bar of count-in",v=>{ document.getElementById("clickOn").checked=v; })));
    d.append(X.staff=T.more("On the staff, with rhythm",T.lend("pp-staff"))); }
  if(t==="chords"){ const cs=chordsOf(info); d.append(T.lab("Light up a chord inside the scale","tap again to clear"),T.grid(7,cs.map(c=>T.tile(c.name,c.rn,{on:ex.chord===c.i,go:()=>{ ctx(); strum(c.pcs,0); ex.chord=ex.chord===c.i?null:c.i; renderEx(); }})),"tight"));
    const inf=T.lend("chordInfo"); if(inf) d.append(inf); if(ex.chord!=null){ const c=cs[ex.chord], ty={maj:"maj",min:"min",dim:"dim",aug:"aug"}[c.q]; if(ty) d.append(btn("Open "+c.name+" in Chords",{full:true,icon:"chev",on:()=>go("chords",`explore:${c.notes[0].pc}:${ty}`)})); }
    d.append(X.arpBox=T.more("Arpeggios and intervals",T.lend("pp-arp"),{on:o=>{ const w=o?"arp":"finger"; if(ex.ptab!==w){ X.quiet=true; showPanel(w); X.quiet=false; } }})); if(ex.arp&&ex.arp.on) X.arpBox.open=true; }
  if(t==="jam"){ d.append(T.lend("pp-backing")); d.append(btn("Build your own progression in Keys",{full:true,icon:"circle",on:()=>go("circle","build")})); } };
X.both=(a,b)=>{ stopPlayback(); const c=ctx(); if(!c) return; let t=.1; const base=48+mod(ex.root,12)-(ex.root>7?12:0); [a,b].forEach(i=>{ i.sc.ints.concat(12).forEach(iv=>{ play(base+iv,t,.5); t+=.3; }); t+=.5; }); };

/* links from the Guide and lessons still name the earlier panels */
const PANEL={finger:"show",staff:"show",chords:"chords",backing:"jam",arp:"chords",facts:"scale"};
const sp0=window.showPanel; window.showPanel=function(p){ const r=sp0.apply(this,arguments); ["finger","staff","chords","backing","arp","facts"].forEach(k=>{ const n=document.getElementById("pp-"+k); if(n) n.hidden=false; }); if(ex.arp&&ex.arp.on) try{ renderArpPanel(T.info()); }catch(e){}
  if(X.on&&!X.quiet&&PANEL[p]){ X.tabs.go(PANEL[p]); if(p==="staff"&&X.staff) X.staff.open=true; if(p==="arp"&&X.arpBox) X.arpBox.open=true; } return r; };
document.querySelectorAll("#view-explorer .ptab").forEach(b=>b.onclick=()=>window.showPanel(b.dataset.p));
if(boardEx) boardEx._t2=m=>{ T.marks.ex=m; };

/* ---------- Practice: the earlier trainer (sequences, scoring, speed trainer) under a new face ---------- */
const PR={};
const SEQ=[["straight","Straight","up and down"],["in3","In 3s","Sa Re Ga"],["in4","In 4s","Sa Re Ga Ma"],["thirds","Thirds","Sa Ga, Re Ma"],["sixths","Sixths","Sa Dha"],["two","Two octaves","up and down"],["alankar","Alankar","Sa Re Sa Re Ga"]];
const SYS=[["pos","5 positions","one box"],["3nps","3 per string","long run"],["open","Open","frets 0–4"]];
PR.neck=marks=>{ if(!PR.host) return; const {asc,notes}=SP.seq(); const hl=marks.find(m=>m.cls==="hl"); const out=marks.filter(m=>m.cls!=="hl").map(m=>({s:m.s,f:m.f,label:m.label,k:m.cls==="root"?"r":kind((OPEN[m.s]+m.f)%12),badge:m.badge,play:hl&&hl.s===m.s&&hl.f===m.f})); if(!asc.length) return; const [lo,hi]=T.span(asc.map(x=>x.f)); T.neck(PR.host,{from:lo,to:hi,marks:out,aria:"Fretboard with the practice notes"}); };
PR.head=()=>{ if(!PR.hd) return; const sq=SEQ.find(s=>s[0]===S.get("seqId","straight")), sy=SYS.find(s=>s[0]===SP.sys()); PR.hd.set(name(),`${SP.sys()==="pos"?(ex.pos==="all"?"Position 2":"Position "+(ex.pos+1)):sy[1]} · ${sq[1]}${S.get("scMic",false)?" · mic on":""}`); PR.mb.setAttribute("aria-pressed",String(S.get("scMic",false))); PR.lb.setAttribute("aria-pressed",String(S.get("scLoop",true))); };
const setMic=async v=>{ if(v&&!(await Mic.start())) return; S.set("scMic",v); PR.head(); if(PR.tabs.cur==="mic") PR.tabs.draw(); };
PR.again=()=>{ SP.stop(); SP.marks(); PR.head(); T.map(PR.mapEl,v=>{ T.setPos(v); PR.again(); }); PR.mapEl.hidden=SP.sys()!=="pos"; PR.tabs.draw(); };
SP.mount=function(box){ SP.el=box; box.innerHTML=""; SP.runRes=SP.runRes||[]; const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); buildBoard(svg,()=>{}); svg._t2=PR.neck; SP.svg=svg;
  PR.hd=T.head(); PR.tr=h("input",{type:"range",min:"40",max:"200",step:"1",value:String(S.get("scTempo",76)),"aria-label":"Tempo"}); PR.bpm=T.ib(String(S.get("scTempo",76)),"Tempo",()=>PR.tabs.go("tempo")); PR.tr.oninput=()=>{ PR.bpm.textContent=PR.tr.value; S.set("scTempo",+PR.tr.value); if(SP.h) SP.h.tempo=+PR.tr.value; PR.big&&(PR.big.textContent=PR.tr.value); };
  PR.mb=T.ib(icon("mic",17,2.2),"Check with the microphone",()=>setMic(!S.get("scMic",false))); PR.lb=T.ib(icon("loop",17,2.2),"Repeat",()=>{ S.set("scLoop",!S.get("scLoop",true)); PR.head(); });
  PR.pb=T.ib(icon("playf",18),"Play",()=>{ if(SP.h){ SP.stop(); return; } SP.play(PR.pb,PR.tr,PR.bpm); PR.pb.setAttribute("aria-label","Stop"); },"p"); PR.hd.acts.append(PR.bpm,PR.lb,PR.mb,PR.pb);
  PR.host=h("div"); PR.mapEl=h("div"); PR.tabs=T.tabs("scalesP",[["pos","Fingering"],["seq","Pattern"],["tempo","Tempo"],["mic","Mic"],["day","Routine"]],PR.tab);
  box.append(h("div",{class:"t2-pin"},h("section",{class:"t2-panel"},PR.hd,PR.host,PR.mapEl,PR.tabs.bar)),PR.tabs.body); PR.again(); };
const stop0=SP.stop; SP.stop=function(){ stop0.apply(this,arguments); if(PR.pb){ PR.pb.innerHTML=icon("playf",18); PR.pb.setAttribute("aria-label","Play"); } };
PR.tab=(t,d)=>{ SP.statEl=null; PR.big=null;
  if(t==="pos"){ const rec=(window.PROFILE&&PROFILE().scaleSys)||"pos"; d.append(T.lab("Fingering system","★ suits your guitar"),T.grid(3,SYS.map(([k,l,s])=>T.tile((k===rec?"★ ":"")+l,s,{on:SP.sys()===k,go:()=>{ S.set("scSys",k); PR.again(); }}))),T.lab("Names on the dots"),T.grid(2,[["sar","Sargam","Sa Re Ga"],["west","Western","C D E"]].map(([k,l,s])=>T.tile(l,s,{on:(k==="sar")===!!Look.get().sargam,go:()=>{ Look.set({sargam:k==="sar"}); SP.marks(); PR.tabs.draw(); }}))),T.note("Small numbers are fingers: 1 index to 4 little, 0 open. Orange is Sa."),T.grid(2,[T.tile("Key: "+T.cap(ex.root),"change",{go:()=>T.keySheet(()=>{ PR.again(); })}),T.tile(SHORT[ex.scale],"change the scale",{go:()=>PR.pick()})])); }
  if(t==="seq") d.append(T.grid(3,SEQ.map(([k,l,s])=>T.tile(l,s,{on:S.get("seqId","straight")===k,go:()=>{ S.set("seqId",k); PR.again(); }}))));
  if(t==="tempo"){ PR.big=h("b",{class:"t2-bpm",text:PR.tr.value}); const put=v=>{ PR.tr.value=v; PR.tr.oninput(); }; const best=SP.best[SP.key()]; d.append(h("section",{class:"card"},h("div",{class:"t2-temporow"},T.ib("−","Slower",()=>put(+PR.tr.value-5)),h("div",{},PR.big,h("small",{text:"beats a minute"})),T.ib("+","Faster",()=>put(+PR.tr.value+5))),PR.tr,best?h("p",{class:"t2-note",text:`Your best clean speed here: ${best} bpm.`}):null),
      h("section",{class:"card t2-tg"},h("label",{class:"toggle2"},h("span",{class:"t"},h("b",{text:"Speed trainer"}),h("span",{text:"+5 bpm after 3 clean runs (3 loops without the mic)"})),h("input",{type:"checkbox",class:"sw",...(S.get("scTrainer",true)?{checked:true}:{}),onchange:e=>S.set("scTrainer",e.target.checked)})))); }
  if(t==="mic"){ d.append(btn(S.get("scMic",false)?"Turn the microphone off":"Check my playing with the microphone",{full:true,pri:!S.get("scMic",false),icon:"mic",on:()=>setMic(!S.get("scMic",false))})); SP.statEl=h("div"); d.append(SP.statEl); SP.stat(); }
  if(t==="day"){ const order=[0,7,2,9,4,11,5,10,3,8,1,6], day=Log.day(), kd=order[[...day].reduce((a,c)=>a+c.charCodeAt(0),0)%12]; d.append(h("section",{class:"card"},App.h2row("Key of the day: "+T.cap(kd)+" major"),h("p",{class:"p",text:"Play it in position 2 over the tanpura, then a pattern, then improvise for 2 minutes over a backing track."}),T.grid(3,[T.tile("Use "+T.cap(kd),"position 2",{go:()=>go("scales",`practise:${kd}:major:1`,{replace:true})}),T.tile("Tanpura","Sa = "+T.cap(ex.root),{on:Tanpura.on,go:()=>{ Tanpura.set({sa:ex.root}); Tanpura.on?Tanpura.stop():Tanpura.start(); PR.tabs.draw(); }}),T.tile("Jam","backing track",{go:()=>{ S.set("t2tab-scales","jam"); go("scales","explore",{replace:true}); }})]))); } };
PR.pick=()=>App.sheet((sh,close)=>{ sh.append(App.h2row("Scale"),T.grid(3,COMMON.concat(REST).map(id=>T.tile(SHORT[id],SUB[id],{on:id===ex.scale,go:()=>{ T.setScale(id); close(); PR.again(); }})))); },{label:"Scale"});

/* ---------- the screen ---------- */
App.screen("scales",{ tab:"play", parent:"play", title:"Scales", kicker:"Play", legacy:"explorer", legacyHidden:p=>["practise","swar"].includes(parse(p).mode)||(!p&&["practise","swar"].includes(S.get("scMode2","explore"))),
  build(b,p,el){ document.getElementById("view-explorer").classList.add("t2-away"); el._sw=h("div"); el._ex=h("div",{class:"t2"}); el._pr=h("div",{class:"t2",id:"scalesPractice"}); b.append(el._sw,el._ex,el._pr); X.build(el._ex); },
  show(b,p,el){ const o=parse(p); let ch=false; if(o.root!==undefined){ ex.root=o.root; store.set("root",o.root); ch=true; } if(o.scale){ ex.scale=o.scale; store.set("scale",o.scale); ch=true; } if(o.pos!==undefined){ ex.pos=o.pos; store.set("pos",o.pos); ch=true; } if(ch){ ex.step=-1; ex.chord=null; ex.changed=null; }
    const SC=window.SwarChart; let mode=["practise","explore","swar"].includes(o.mode)?o.mode:S.get("scMode2","explore"); if(mode==="swar"&&!SC) mode="explore"; S.set("scMode2",mode);
    el._sw.innerHTML=""; el._sw.appendChild(seg([["explore","Explore"],["practise","Practice"],...(SC?[["swar","Swar chart"]]:[])],mode,v=>{ S.set("scMode2",v); go("scales",v,{replace:true,keepScroll:true}); }));
    document.getElementById("view-explorer").hidden=mode!=="explore"; el._ex.hidden=mode!=="explore"; if(!el._sc){ el._sc=h("div"); b.append(el._sc); } el._sc.hidden=mode!=="swar"; if(SC) SC.stop(); if(mode==="swar"){ el._pr.hidden=true; SP.stop(); X.on=false; T.on.ex=null; T.stop(); if(o.root!==undefined) SC.X.root=o.root; SC.mount(el._sc); return; } el._pr.hidden=mode!=="practise";
    X.on=mode==="explore"; T.on.ex=X.on?X.paint:null; if(!X.on) T.stop();
    if(X.on){ X.last=null; if(o.extra==="arp"){ showPanel("arp"); } renderEx(); } else { if(o.extra&&o.extra!=="arp") S.set("seqId",o.extra); renderEx(); SP.mount(el._pr); } },
  onHide(){ SP.stop(); window.SwarChart&&SwarChart.stop(); if(X.on) T.stop(); X.on=false; T.on.ex=null; T.park(X.tabs.body); }
});
T.X=X; T.PR=PR;
})();
