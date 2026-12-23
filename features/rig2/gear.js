/* My rig, more gear. To add a piece: put it in Rig.GEAR and give it a line in R2.DEF (steel, classical, electric, hollow-body, bass:
   2 suits it, 1 unusual, 0 not used). The drawer, the messages and the "What goes with what" table pick it up by themselves. */
(function(){
"use strict";
const G=Rig.GEAR, P=(k,label,min,max,def,step=.1,unit="")=>({k,label,min,max,def,step,unit});
const bq=(c,t,f,q=.7,g=0)=>{ const b=c.createBiquadFilter(); b.type=t; b.frequency.value=f; b.Q.value=q; b.gain.value=g; return b; };
const gn=(c,v=1)=>{ const g=c.createGain(); g.gain.value=v; return g; };
const curve=(fn,n=2048)=>{ const a=new Float32Array(n); for(let i=0;i<n;i++) a[i]=fn(i/(n-1)*2-1); return a; };
const ws=(c,cv,os)=>{ const w=c.createWaveShaper(); w.curve=cv; if(os) w.oversample="4x"; return w; };
const line=(...n)=>{ for(let i=0;i<n.length-1;i++) n[i].connect(n[i+1]); return n[n.length-1]; };
const ABS=curve(x=>Math.abs(x)), soft=k=>curve(x=>Math.tanh(k*x)/Math.tanh(k));
/* how loud the string is right now, as a slow signal that can move other controls */
const follow=(c,inp,hz)=>line(inp,ws(c,ABS),bq(c,"lowpass",hz,.5),bq(c,"lowpass",hz,.5));

G.gate={cat:"pedal", rank:47, name:"Noise gate", short:"GATE", color:"#4B6B3A", what:"Closes when the string gets quiet, so hiss and ringing stop dead between notes. Tight metal rhythm needs one.", params:[P("thr","Threshold",0,10,4),P("tight","Tightness",0,10,6)],
  build(c,p){ const inp=gn(c), out=gn(c,0), lift=gn(c); const st=ws(c,curve(x=>{ const y=(x-.5)*9; return 1/(1+Math.exp(-y*1.6)); })); const e=follow(c,inp,18); e.connect(lift); line(lift,st,out.gain); inp.connect(out);
    const lp=[]; const set=q=>{ lift.gain.value=.5/(.004+Math.pow(q.thr/10,2)*.12); lp.forEach(f=>f.frequency.value=6+q.tight*2.6); }; set(p);
    return {input:inp, output:out, update(q){ set(q); return true; }}; }};
G.boost={cat:"pedal", rank:48, name:"Booster", short:"BOOST", color:"#C9A227", what:"Makes the guitar louder without changing its character: lifts a solo, or pushes a valve amp into singing.", params:[P("gain","Boost",0,20,8,.5,"dB"),P("tone","Tone",0,10,5)],
  build(c,p){ const g=gn(c), t=bq(c,"highshelf",2600); const set=q=>{ g.gain.value=Math.pow(10,q.gain/20); t.gain.value=(q.tone-5)*1.4; }; set(p); g.connect(t); return {input:g, output:t, update(q){ set(q); return true; }}; }};
/* octave down: two moving delays, each fading out while its reading point jumps back */
function octaveDown(c){ const T=.1, sr=c.sampleRate, n=Math.floor(T*sr), ramp=c.createBuffer(1,n,sr), fade=c.createBuffer(1,n,sr); { const a=ramp.getChannelData(0), b=fade.getChannelData(0); for(let i=0;i<n;i++){ a[i]=i/n*T*.5; b[i]=Math.sin(Math.PI*i/n)**2; } }
  const inp=gn(c), out=gn(c), src=[]; [0,T/2].forEach(off=>{ const d=c.createDelay(.2), g=gn(c,0); d.delayTime.value=.002; inp.connect(d); d.connect(g); g.connect(out); [[ramp,d.delayTime],[fade,g.gain]].forEach(([b,to])=>{ const s=c.createBufferSource(); s.buffer=b; s.loop=true; s.connect(to); s.start(0,off); src.push(s); }); });
  return {inp, out, stop(){ src.forEach(s=>{ try{ s.stop(); }catch(e){} }); }}; }
G.octaver={cat:"pedal", rank:34, name:"Octaver", short:"OCT", color:"#6A4B9C", what:"Adds a clean note one octave below: a guitar gets a bass line, a bass gets a synth-like floor. Best on single notes.", params:[P("oct","Octave down",0,10,6),P("dry","Your note",0,10,7)],
  build(c,p){ const inp=gn(c), out=gn(c), dry=gn(c), wet=gn(c), o=octaveDown(c), lp=bq(c,"lowpass",900); inp.connect(dry); dry.connect(out); line(inp,lp,o.inp); o.out.connect(wet); wet.connect(out); const set=q=>{ dry.gain.value=q.dry/8; wet.gain.value=q.oct/6; }; set(p); return {input:inp, output:out, stop:o.stop, update(q){ set(q); return true; }}; }};
G.envf={cat:"pedal", rank:22, name:"Envelope filter", short:"ENV", color:"#2F7F95", what:"An automatic wah that opens with every note you play: dig in for more 'quack'. The funk bass sound.", params:[P("sens","Sensitivity",0,10,6),P("res","Quack",0,10,6),P("low","Keep lows",0,10,4)],
  build(c,p){ const inp=gn(c), out=gn(c), f=bq(c,"bandpass",220,3), amt=gn(c), wet=gn(c,4.6), low=bq(c,"lowpass",160), lg=gn(c); inp.connect(f); line(f,wet,out); line(inp,low,lg,out); line(follow(c,inp,14),amt); amt.connect(f.frequency); const set=q=>{ amt.gain.value=q.sens*2600; f.Q.value=1+q.res*.7; lg.gain.value=q.low/3.4; }; set(p); return {input:inp, output:out, update(q){ set(q); return true; }}; }};
G.preac={cat:"pedal", tab:"amp", rank:93, name:"Acoustic preamp", short:"PRE", color:"#8B5A2B", what:"Shapes a plugged-in acoustic and sends it to the mixer (it has a DI inside). The notch cuts the one low note that howls on stage.", params:[P("bass","Bass",0,10,4),P("mid","Middle",0,10,4),P("treble","Treble",0,10,5),P("nf","Notch at",70,350,120,5,"Hz"),P("nd","Notch depth",0,10,4),P("level","Level",0,10,7)], lesson:"g-tg-acoustic",
  build(c,p){ const a=bq(c,"highpass",45), b=bq(c,"lowshelf",140), m=bq(c,"peaking",750,.8), t=bq(c,"highshelf",3800), n=bq(c,"peaking",120,6), o=gn(c); const set=q=>{ b.gain.value=(q.bass-5)*2.2; m.gain.value=(q.mid-5)*2.2; t.gain.value=(q.treble-5)*2.2; n.frequency.value=q.nf; n.gain.value=-q.nd*2.4; o.gain.value=q.level/7; }; set(p); line(a,b,m,n,t,o); return {input:a, output:o, update(q){ set(q); return true; }}; }};
G.prebass={cat:"pedal", tab:"amp", rank:94, name:"Bass preamp and DI", short:"BASS DI", color:"#2B3A67", what:"A bass amp's tone in a box, straight to the mixer: a little valve grit blended with your clean low end.", params:[P("drive","Drive",0,10,4),P("blend","Blend",0,10,5),P("bass","Bass",0,10,6),P("mid","Middle",0,10,5),P("treble","Treble",0,10,5),P("level","Level",0,10,7)], lesson:"g-tg-bass",
  build(c,p){ const inp=gn(c), dry=gn(c), pre=gn(c), hp=bq(c,"highpass",180), sh=ws(c,soft(3),true), cab=bq(c,"lowpass",3400,.7), wet=gn(c), mx=gn(c), b=bq(c,"lowshelf",100), m=bq(c,"peaking",600,.8), t=bq(c,"highshelf",2600), o=gn(c); inp.connect(dry); dry.connect(mx); line(inp,hp,pre,sh,cab,wet,mx,b,m,t,o);
    const set=q=>{ pre.gain.value=1+q.drive*1.8; wet.gain.value=q.blend/10*.7; dry.gain.value=1-q.blend/10*.6; b.gain.value=(q.bass-5)*2.4; m.gain.value=(q.mid-5)*2.4; t.gain.value=(q.treble-5)*2.4; o.gain.value=q.level/7; }; set(p); return {input:inp, output:o, update(q){ set(q); return true; }}; }};
//                       steel nylon electric hollow bass
Object.assign(R2.DEF,{ gate:"00212", boost:"21222", octaver:"11222", envf:"00212", preac:"22000", prebass:"00002" });
})();
