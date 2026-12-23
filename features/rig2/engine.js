/* My rig, engine: the rig has its own guitar and its own path to the speakers. The rest of the app plays its own guitar plainly,
   unless "Use this sound in the whole app" is on and both guitars are the same. */
(function(){
"use strict";
const {S, toast} = App, G=Rig.GEAR;
const clone=o=>JSON.parse(JSON.stringify(o));
const R2=window.R2={ L:null, V:null };
USER_KEYS.add("ap-rigFit");

/* ---------------- the rig's own guitar ---------------- */
const base=()=>Object.assign({items:[], free:false, bypass:false, out:"phones"}, S.get("rig",{}));
R2.base=base;
R2.appId=()=>{ const i=S.get("inst","acoustic"); return Guitar.INSTR[i]? i : "acoustic"; };
R2.inst=(st=base())=>Guitar.INSTR[st.inst]? st.inst : R2.appId();
R2.def=()=>Guitar.INSTR[R2.inst()];
const ACP={mic:"Microphone", piezo:"Piezo", mag:"Soundhole"};
R2.ACP=ACP;
/* the guitar's own Volume and Tone, like the knobs on a real one: 0 to 10, and 10 changes nothing */
const knob=v=>v==null||isNaN(v)? 10 : Math.max(0,Math.min(10,+v));
const kVol=v=>Math.pow(v/10,1.6), kTone=v=>v>=9.95? 20000 : 420*Math.pow(2,v*.48);
R2.isAc=(id=R2.inst())=>/^(acoustic|classical)$/.test(Guitar.INSTR[id].fam);
R2.opts=(st=base())=>({gvol:knob(st.gvol), gtone:knob(st.gtone), pickpos:st.pickpos||S.get("pickpos","bridge"), bstyle:Guitar.BSTYLE[st.bstyle]? st.bstyle : (Guitar.BSTYLE[S.get("bstyle","finger")]? S.get("bstyle","finger") : "finger"), apick:ACP[st.apick]&&!(st.apick==="mag"&&Guitar.INSTR[R2.inst(st)].fam==="classical")? st.apick : "mic"});
/* everything inside fn sees the rig's guitar as "the" guitar; it must not wait for anything */
R2.as=fn=>{ const p0=Guitar._peek, l0=R2.L; R2.L=R2.opts(); Guitar._peek=R2.inst(); try{ return fn(); } finally { Guitar._peek=p0; R2.L=l0; } };
const wrap=(k)=>{ const d=Object.getOwnPropertyDescriptor(Guitar,k).get; Object.defineProperty(Guitar,k,{configurable:true, enumerable:true, get(){ return R2.L? (k==="engine"? "real" : R2.L[k]) : d.call(Guitar); }}); };
["pickpos","bstyle","engine"].forEach(wrap);
let hn=0;
/* six short melodies to hear the rig with (all written for the app). A note is [midi, start in beats, length in beats, loudness] */
const ch=(ns,t,d,v)=>ns.map((m,i)=>[m,t+i*.012,d,v]), sq=(ns,t0,st,d,v)=>ns.map((m,i)=>m==null?null:[m,t0+i*st,d,v]).filter(Boolean);
const sw=(b,ns,v)=>ns.flatMap(([m,k],i)=>[...ch([b,m],i,.52,v),...ch([b,m],i+.66,.28,v*.8)]);
R2.MEL=[
 {name:"Open chord and lick", bpm:96, beats:16,
  g:[...sq([40,47,52,55,59,64],0,.05,3,.42),[64,2,.5,.5],[67,2.5,.5,.5],[69,3,.9,.5],[71,4,.9,.52],[69,4.75,.5,.48],[67,5.25,.9,.5],[64,6,1.6,.5],...sq([43,47,50,55,59,67],8,.05,3,.42),[62,10,.5,.5],[64,10.5,.5,.5],[67,11,.9,.52],[69,12,.5,.5],[67,12.5,.5,.48],[64,13,.5,.5],[62,13.5,.5,.46],...sq([40,47,52,56,59,64],14,.05,2,.44)],
  b:[[28,0,.9,.6],[28,1,.5,.55],[35,2,.9,.6],[33,3,.5,.55],[31,3.5,.5,.55],[28,4,1.4,.6],[40,6,.5,.6],[38,6.5,.5,.55],[35,7,.9,.55],[31,8,.9,.6],[31,9,.5,.55],[38,10,.9,.6],[35,11,.9,.55],[33,12,.5,.55],[35,12.5,.5,.55],[33,13,.5,.55],[31,13.5,.5,.55],[28,14,1.8,.62]]},
 {name:"Gentle picking", bpm:92, beats:16,
  g:[[45,52,57,60,64,60,57,52],[41,48,53,57,60,57,53,48],[48,52,55,60,64,60,55,52],[43,50,55,59,62,59,55,50],[45,52,57,60,64,60,57,52],[41,48,53,57,60,57,53,48],[43,50,55,59,62,59,55,50]].flatMap((a,i)=>sq(a,i*2,.25,1.8,.44)).concat(sq([45,52,57,60,64,69],14,.08,2,.42)),
  b:[[33,0],[29,2],[36,4],[31,6],[33,8],[29,10],[31,12]].flatMap(([n,t],i)=>[[n,t,1.3,.6],[n+7,t+1.5,.45,.5],...(i%2?[[n+4,t+1.75,.22,.45]]:[])]).concat([[33,14,1.9,.62],[45,15,.9,.45]])},
 {name:"Blues shuffle", bpm:120, beats:24,
  g:[...sw(45,[[52],[54],[55],[54]],.4),...sw(45,[[52],[54],[55],[54]],.4).map(([m,t,d,v])=>[m,t+4,d,v]),...sw(50,[[57],[59],[60],[59]],.4).map(([m,t,d,v])=>[m,t+8,d,v]),...sw(45,[[52],[54],[55],[54]],.4).map(([m,t,d,v])=>[m,t+12,d,v]),[60,16,.3,.5],[61,16.33,.3,.5],[64,16.66,.6,.55],[69,17.33,.6,.55],[67,18,.6,.5],[64,18.66,.3,.5],[60,19,.3,.48],[57,19.33,.6,.52],[63,20,.3,.5],[62,20.33,.3,.5],[60,20.66,.6,.5],[57,21.33,.6,.5],...ch([45,52,57,61],22,1.7,.44)],
  b:[33,33,38,33].flatMap((r,b)=>[[r,0,.6,.6],[r,.66,.3,.5],[r+4,1,.6,.6],[r+4,1.66,.3,.45],[r+7,2,.6,.6],[r+9,2.66,.3,.5],[r+10,3,.6,.6],[r+9,3.66,.3,.45]].map(([m,t,d,v])=>[m,t+b*4,d,v])).concat([[40,16,.6,.6],[40,16.66,.3,.5],[38,17,.6,.55],[37,17.66,.3,.5],[38,18,.6,.6],[36,18.66,.3,.5],[35,19,.6,.55],[34,19.66,.3,.5],[33,20,.6,.6],[36,20.66,.3,.5],[37,21,.6,.55],[40,21.66,.3,.5],[33,22,1.7,.62]])},
 {name:"Rock riff", bpm:126, beats:24,
  g:[0,8,16].flatMap((o,r)=>[...ch([40,47,52],o,.9,.46),[40,o+1,.22,.46],[40,o+1.5,.22,.46],...ch([45,52,57],o+2,.45,.46),...ch([47,54,59],o+2.75,.7,.46),[40,o+3.5,.22,.46],...ch([40,47,52],o+4,.45,.46),[40,o+4.75,.22,.46],[40,o+5.25,.22,.46],...(r===2? ch([40,47,52],o+6,1.9,.48) : [...ch(r?[48,55,60]:[50,57,62],o+6,.9,.46),...ch(r?[47,54,59]:[45,52,57],o+7,.9,.46)])]),
  b:[0,8,16].flatMap((o,r)=>[...sq([28,28,28,28,33,33,35,28],o,.5,.4,.6),...sq([28,28,28,28],o+4,.5,.4,.6),...(r===2? [[28,o+6,1.8,.62]] : sq(r?[36,36,35,35]:[38,38,33,33],o+6,.5,.4,.6))])},
 {name:"Funk stabs", bpm:104, beats:20,
  g:[0,4,8,12].flatMap((o,r)=>[[45,o,.3,.5],...ch([60,64,67],o+.75,.14,.5),...ch([60,64,67],o+1.25,.14,.46),...ch([59,62,67],o+1.5,.3,.5),[45,o+2,.2,.46],...ch([60,64,67],o+2.5,.14,.5),...(r%2? [[64,o+2.75,.2,.46],[67,o+3,.22,.5],[69,o+3.25,.5,.52]] : [...ch([62,66,69],o+3,.14,.5),...ch([60,64,67],o+3.5,.32,.5)])]).concat([[69,16,.2,.5],[67,16.25,.2,.46],[64,16.5,.3,.5],[62,17,.2,.48],[64,17.25,.2,.46],[60,17.5,.3,.5],...ch([57,60,64,67],18,1.6,.46)]),
  b:[0,4,8,12].flatMap((o,r)=>[[33,o,.35,.65],[33,o+.75,.16,.5],[45,o+1,.18,.6],[43,o+1.5,.18,.5],[45,o+1.75,.2,.55],[33,o+2.25,.2,.55],[36,o+2.5,.3,.6],...(r%2? [[38,o+3,.2,.55],[39,o+3.25,.2,.55],[40,o+3.5,.4,.6]] : [[31,o+3.25,.2,.55],[31,o+3.5,.4,.6]])]).concat([[45,16,.2,.6],[43,16.25,.2,.55],[40,16.5,.3,.6],[38,17,.2,.55],[40,17.25,.2,.5],[36,17.5,.3,.6],[33,18,1.7,.65]])},
 {name:"Slow lead", bpm:76, beats:16,
  g:[[64,0,.9,.5],[67,.75,.5,.48],[71,1,1.9,.56],[69,2.75,.4,.46],[67,3,.5,.48],[69,3.5,1.4,.52],[74,4.75,.4,.5],[76,5,1.4,.58],[74,6.25,.4,.48],[71,6.5,.45,.5],[69,6.9,.25,.44],[67,7.1,.8,.46],[62,8,.5,.48],[64,8.5,.5,.5],[67,9,1.4,.54],[71,10.25,.5,.5],[74,10.75,1.1,.55],[72,11.75,.4,.48],[71,12,.9,.52],[69,12.75,.4,.46],[67,13,.5,.48],[66,13.5,.45,.46],[64,14,1.9,.54]],
  b:[[28,0,1.4,.6],[40,1.5,.9,.52],[43,2.25,.8,.52],[42,3,.8,.52],[38,3.75,.4,.48],[36,4,1.4,.6],[43,5.5,.5,.52],[45,6,.9,.55],[43,6.75,.4,.5],[40,7.1,.8,.52],[31,8,1.4,.6],[38,9.5,.5,.52],[43,10,.9,.55],[42,10.75,.4,.5],[40,11.1,.8,.52],[36,12,.9,.58],[35,13,.9,.56],[28,14,1.9,.62]]}];
R2.mel=()=>{ const i=S.get("rigMel",0); return R2.MEL[i]? i : 0; };
R2.setMel=i=>{ if(R2.MEL[i]) S.set("rigMel",i); };
R2.melLen=()=>{ const m=R2.MEL[R2.mel()]; return m.beats*60000/m.bpm; };
/* runs with the rig's guitar in place (see R2.as) */
function playMel(){ const m=R2.MEL[R2.mel()]; ctx(); const q=60/m.bpm; try{ (Guitar.def.bass?m.b:m.g).forEach(([n,t,d,v])=>{ Guitar._dur=Math.max(.09,d*q); play(n,.06+t*q,v); }); } finally { Guitar._dur=null; } }
R2.hear=()=>{ const n=++hn; Guitar.wake(); const p=R2.as(()=>Guitar.load()); return p.then(()=>{ if(n===hn&&App.cur==="rig") R2.as(playMel); }); };

/* ---------------- what suits which guitar: 2 suits it, 1 unusual but allowed, 0 not used ---------------- */
const FAMS={steel:"Steel", nylon:"Classical", elec:"Electric", hollow:"Hollow", bass:"Bass"};
R2.fam=id=>{ const d=Guitar.INSTR[id]; if(d.rigFam) return d.rigFam; if(id==="hollow") return "hollow"; return {acoustic:"steel", classical:"nylon", electric:"elec", bass:"bass"}[d.fam]||id; };
/* columns come from the app's guitars and rows from its gear, so anything added later appears by itself */
R2.cols=()=>{ const o=[]; Object.keys(Guitar.INSTR).forEach(id=>{ const f=R2.fam(id); if(!o.some(c=>c[0]===f)) o.push([f, FAMS[f]||Guitar.INSTR[id].name]); }); return o; };
R2.tab=k=>G[k].tab||G[k].cat;
R2.rows=()=>Object.keys(G).flatMap(k=>k==="mic"||!G[k].models? [{key:k, type:k, name:G[k].name, tab:R2.tab(k)}] : G[k].models.map((m,i)=>({key:k+":"+i, type:k, model:i, name:k==="amp"? m+" amp" : m, tab:R2.tab(k)})));
//               steel nylon electric hollow bass
const DEF={ tuner:"22222", comp:"22222", eq:"22222", volume:"22222", chorus:"22222", delay:"22222", reverb:"22221", tremolo:"22221", phaser:"11221", flanger:"11222",
  wah:"10222", overdrive:"10222", distortion:"00212", fuzz:"00212", octave:"00211", di:"22112", mic:"22222",
  "amp:0":"11220", "amp:1":"00210", "amp:2":"00200", "amp:3":"00112", "amp:4":"22111",
  "cab:0":"00220", "cab:1":"00220", "cab:2":"00210", "cab:3":"00112", "cab:4":"00112", "cab:5":"22111" };
R2.DEF=DEF;
const ORDER=["steel","nylon","elec","hollow","bass"];
R2.orig=(key,f)=>{ const d=DEF[key], i=ORDER.indexOf(f); return d&&i>=0? +d[i] : (d? 1 : 2); };
R2.fit=(key,f=R2.fam(R2.inst()))=>{ const v=S.get("rigFit",{})[key+"|"+f]; return v===0||v===1||v===2? v : R2.orig(key,f); };
R2.setFit=(key,f,v)=>{ const o=S.get("rigFit",{}); if(v===R2.orig(key,f)) delete o[key+"|"+f]; else o[key+"|"+f]=v; S.set("rigFit",o); Rig.rebuild(); };
R2.changed=()=>Object.keys(S.get("rigFit",{})).length;
R2.resetFit=()=>{ S.set("rigFit",{}); Rig.rebuild(); };
R2.keyOf=(type,p)=>DEFkeyed(type)? type+":"+Math.round((p&&p.model)||0) : type;
const DEFkeyed=t=>!!(G[t]&&G[t].models)&&t!=="mic";
/* a whole piece (an amp has five models): its best model decides */
R2.fitType=(type,f)=>DEFkeyed(type)? Math.max(...G[type].models.map((_,i)=>R2.fit(type+":"+i,f))) : R2.fit(type,f);
const PREF={amp:{steel:4,nylon:4,bass:3}, cab:{steel:5,nylon:5,bass:3}};
R2.bestModel=(type,f=R2.fam(R2.inst()))=>{ const w=(PREF[type]||{})[f], n=G[type].models.map((_,i)=>R2.fit(type+":"+i,f)), top=Math.max(...n); if(w!=null&&n[w]===top) return w; const d=type==="cab"? 1 : 0; return n[d]===top? d : n.indexOf(top); };

/* why a piece in the rig is resting: "fit" (not used with this guitar), "amp" (needs an amp), "src" (a mic with nothing to point at) */
R2.rest=(it,st=base())=>{ const f=R2.fam(R2.inst(st)); if(!G[it.type]) return "fit"; if(R2.fit(R2.keyOf(it.type,it.p),f)===0) return "fit";
  const has=t=>st.items.some(x=>x.type===t&&x.on&&R2.fit(R2.keyOf(t,x.p),f)>0);
  if(it.type==="cab"&&!has("amp")) return "amp"; if(it.type==="mic"&&!has("amp")&&!R2.isAc(R2.inst(st))) return "src"; return null; };
R2.active=st=>Object.assign(clone(st),{items:st.items.filter(x=>!R2.rest(x,st))});

/* ---------------- whole app ---------------- */
R2.same=()=>R2.inst()===R2.appId();
R2.applied=()=>{ const st=base(); return !!st.app && R2.inst(st)===R2.appId(); };
R2.setApp=on=>{ const st=base(); st.inst=R2.inst(st); st.app=!!on; S.set("rig",st); if(on) syncOpts(st); Rig.rebuild(); };
/* the pickup or playing style is part of the sound, so it goes along */
function syncOpts(st){ const o=R2.opts(st), d=Guitar.INSTR[R2.inst(st)]; const w={}; if(d.pick&&S.get("pickpos","bridge")!==o.pickpos) w.pickpos=o.pickpos; if(d.bass&&S.get("bstyle","finger")!==o.bstyle) w.bstyle=o.bstyle; if(Object.keys(w).length) Guitar.set(w); }
R2.setOpt=(k,v)=>{ const st=base(); st[k]=v; S.set("rig",st); if(R2.applied()) syncOpts(st); Rig.rebuild(); };
R2.setInst=id=>{ if(!Guitar.INSTR[id]) return; const st=base(), was=R2.applied(); st.inst=id; if(st.app&&id!==R2.appId()) st.app=false; S.set("rig",st); Rig.rebuild();
  if(was&&!st.app) toast(`The rig's guitar changed, so the app is back to its plain ${Guitar.INSTR[R2.appId()].name.toLowerCase()} sound`, 4200); };
R2.want=false;   // set while you choose the app's guitar to match the rig
document.addEventListener("guitarchange",()=>{ if(R2.L||Guitar._peek) return; const st=base(); if(!st.inst) return; const same=st.inst===R2.appId();
  if(st.app&&!same){ st.app=false; S.set("rig",st); Rig.rebuild(); }
  else if(R2.want&&same){ R2.want=false; st.app=true; S.set("rig",st); Rig.rebuild(); toast("This rig now plays in the whole app", 3200); }
  document.dispatchEvent(new CustomEvent("rigapp")); });

/* ---------------- sound: one path for the app, one for the rig page ---------------- */
Object.defineProperty(Rig,"state",{configurable:true, enumerable:true, get(){ if(R2.V) return clone(R2.V); if(this._temp) return clone(this._temp); return base(); }});
const PLAIN={items:[], free:false, bypass:false, out:"phones"};
const appView=()=>Rig._temp? clone(Rig._temp) : R2.applied()? R2.active(base()) : clone(PLAIN);
const o0=Rig.ordered, w0=Rig.wire, live=()=>(typeof actx!=="undefined"&&actx)? actx : null;
/* a microphone on an acoustic with no amp stands in front of the guitar, so it comes first */
Rig.ordered=function(st=this.state){ const a=o0.call(this,st); if(st.free||!R2.isAc()||st===undefined) return a; const m=a.find(x=>x.type==="mic"); if(!m||a.some(x=>x.type==="amp"&&!R2.rest(x,st))) return a; return [m].concat(a.filter(x=>x!==m)); };
function pickupFilters(c,ap){ const f=(t,fr,q,g)=>{ const b=c.createBiquadFilter(); b.type=t; b.frequency.value=fr; b.Q.value=q; b.gain.value=g||0; return b; };
  return ap==="piezo"? [f("highpass",110,.7), f("peaking",420,.9,-5), f("peaking",1700,1.1,5), f("highshelf",4200,.7,5)] : ap==="mag"? [f("peaking",240,.8,3.5), f("peaking",900,.9,1.5), f("lowpass",4300,.7)] : []; }
function wireG(c, g, view, own){ const keep=c._rig; c._rig=g; R2.V=view; try{ own? R2.as(()=>w0.call(Rig,c)) : w0.call(Rig,c); } finally { R2.V=null; c._rig=keep; }
  try{ g.pre.disconnect(); }catch(e){} let n=g.pre; if((own||R2.applied()&&!Rig._temp)&&R2.isAc()) pickupFilters(c,R2.opts().apick).forEach(x=>{ n.connect(x); n=x; g.live.push({output:x}); }); const o=R2.opts(), mine=own||R2.applied()&&!Rig._temp; g.gv=null; if(mine){ const t=c.createBiquadFilter(), v=c.createGain(); t.type="lowpass"; t.Q.value=.6; t.frequency.value=Math.min(kTone(o.gtone),c.sampleRate/2.2); v.gain.value=kVol(o.gvol); n.connect(t); t.connect(v); n=v; g.live.push({output:t},{output:v}); g.gv=[v,t]; } n.connect(g.inp); }
function make(c){ const inp=c.createGain(), lim=c.createDynamicsCompressor(), master=c.createGain(); lim.threshold.value=-6; lim.knee.value=4; lim.ratio.value=16; lim.attack.value=.002; lim.release.value=.15; master.gain.value=.95; lim.connect(master); master.connect(c.destination); return {inp, lim, master, pre:c.createGain(), live:[], inst:{}}; }
Rig.wire=function(c){ if(!c._rig) return; if(!c._rig.pre) c._rig.pre=c.createGain(); wireG(c,c._rig,appView(),false); if(c._rigL) wireG(c,c._rigL,R2.active(base()),true); };
Rig.input=function(c){ if(!c._rig) this.setup(c);
  if(R2.L){ if(!c._rigL){ c._rigL=make(c); wireG(c,c._rigL,R2.active(base()),true); } return c._rigL.pre; }
  if(Guitar._peek&&Guitar._peek!==R2.appId()&&!this._temp&&R2.applied()) return c._rig.lim;   // hearing another guitar in the instrument room: plain
  return c._rig.pre; };
/* leaving the page puts the rig's own path away */
R2.drop=()=>{ hn++; const c=live(), g=c&&c._rigL; if(!g) return; c._rigL=null; const t=c.currentTime; g.master.gain.setTargetAtTime(0,t,.04); setTimeout(()=>{ g.live.forEach(n=>{ try{ n.stop&&n.stop(); }catch(e){} try{ n.output&&n.output.disconnect(); }catch(e){} }); try{ g.pre.disconnect(); g.inp.disconnect(); g.master.disconnect(); }catch(e){} },260); };
document.addEventListener("screen",()=>{ if(App.cur!=="rig"){ R2.want=false; R2.drop(); } });

/* ---------------- the rig's own actions ---------------- */
Rig.setParam=function(id,k,v){ const st=base(), it=st.items.find(x=>x.id===id); if(!it) return; const old=Object.assign({},it.p); it.p[k]=v; S.set("rig",st); if(st.bypass||!it.on) return;
  const c=live(); if(!c||!c._rig) return; if(k==="model") return Rig.rebuild();
  const gs=[c._rigL, R2.applied()&&!this._temp? c._rig : null].filter(Boolean); if(!gs.every(g=>{ const n=g.inst[id]; return !n||!n.update||n.update(it.p,old); })) this.rebuild(); };
/* Volume or Tone on the rig's guitar, heard at once */
R2.setKnob=function(k,v){ const st=base(); st[k]=knob(v); S.set("rig",st); const c=live(); if(!c) return; [c._rigL,c._rig].forEach(g=>{ if(!g||!g.gv) return; const t=c.currentTime; g.gv[0].gain.setTargetAtTime(kVol(knob(st.gvol)),t,.02); g.gv[1].frequency.setTargetAtTime(Math.min(kTone(knob(st.gtone)),c.sampleRate/2.2),t,.02); }); };
const a0=Rig.add; Rig.add=function(type,at){ const it=a0.call(this,type,at); const st=base(), x=st.items.find(y=>y.id===it.id);
  if(x&&!x.p._m&&G[type].models){ const m=type==="mic"? (R2.isAc()&&!st.items.some(y=>y.type==="amp")? 1 : 0) : R2.bestModel(type); if(Math.round(x.p.model||0)!==m){ x.p.model=m; this.save(st); } } return x||it; };
/* a ready-made sound brings the guitar it was made for */
const p0=Rig.preset; Rig.preset=function(key){ const pr=this.PRESETS[key]; if(!pr) return; const st=base(); if(key==="natural"){ st.items=[]; st.preset=key; st.out="phones"; st.bypass=false; st.gvol=st.gtone=10; S.set("rig",st); this.rebuild(); return; }
  if(pr.inst&&Guitar.INSTR[pr.inst]&&pr.inst!==R2.inst()) R2.setInst(pr.inst); { const s2=base(); Object.assign(s2,{gvol:10,gtone:10},pr.opt||{}); S.set("rig",s2); } p0.call(this,key); };
Rig.saveUser=function(name){ const u=this.userPresets(), st=base(); u[name]={name, items:st.items.map(x=>[x.type,Object.assign({},x.p)]), out:st.out, inst:R2.inst(st), opt:R2.opts(st)}; S.set("rigUser",u); this.PRESETS["u:"+name]=u[name]; };
Rig.chainText=function(){ const st=R2.active(base()), id=R2.inst(st), d=Guitar.INSTR[id], o=R2.opts(st);
  const how=d.pick? ` (${o.pickpos} pickup)` : R2.isAc(id)&&o.apick!=="mic"? ` (${ACP[o.apick].toLowerCase()} pickup)` : "";
  return [d.name+how].concat(this.ordered(st).filter(x=>x.on).map(x=>G[x.type].name+(G[x.type].models? " ("+G[x.type].models[Math.round(x.p.model||0)]+")" : ""))).concat([this.OUTS[st.out].name]).join(" → "); };
setTimeout(()=>{ const st=base(); if(st.app&&st.inst&&st.inst!==R2.appId()){ st.app=false; S.set("rig",st); } Rig.rebuild(); },0);
})();
