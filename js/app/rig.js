/* Rig engine: everything your instrument plays goes through this chain, built live with Web Audio.
   instrument (pickup tone) → pedals → amp (with built-in speaker) → cabinet → microphone → output → safety limiter.
   Pedals: tuner, wah, compressor, octave fuzz, fuzz, overdrive, distortion, EQ, chorus, phaser, flanger,
   tremolo, volume, delay, reverb. Amps: clean, crunch, high-gain, bass, acoustic. It's a simulation for learning. */
(function(){
"use strict";
const {S} = App;
const P=(k,label,min,max,def,step=0.1,unit="")=>({k,label,min,max,def,step,unit});
const curve=(fn,n=2048)=>{ const c=new Float32Array(n); for(let i=0;i<n;i++){ const x=i/(n-1)*2-1; c[i]=fn(x); } return c; };
const soft=k=>curve(x=>Math.tanh(k*x)/Math.tanh(k));
const hard=k=>curve(x=>Math.atan(k*x)/Math.atan(k));
const fuzzC=k=>curve(x=>{ const y= x>0? 1-Math.exp(-k*x) : -0.82*(1-Math.exp(k*0.7*x)); return Math.max(-1,Math.min(1,y)); });
const rect=()=>curve(x=>Math.abs(x)*1.6-0.4);
function bq(c,type,f,q=0.7,g=0){ const b=c.createBiquadFilter(); b.type=type; b.frequency.value=f; b.Q.value=q; b.gain.value=g; return b; }
function series(...n){ for(let i=0;i<n.length-1;i++) n[i].connect(n[i+1]); return {input:n[0], output:n[n.length-1]}; }
function lfo(c, rate, depth, target){ const o=c.createOscillator(), g=c.createGain(); o.frequency.value=rate; g.gain.value=depth; o.connect(g); g.connect(target); o.start(); return {o,g}; }
function mixer(c, mix){ const inp=c.createGain(), out=c.createGain(), dry=c.createGain(), wet=c.createGain(); dry.gain.value=1-mix*0.5; wet.gain.value=mix; inp.connect(dry); dry.connect(out); return {inp,out,dry,wet}; }
function irBuf(c, secs, decay=3){ const len=Math.max(1,Math.floor(c.sampleRate*secs)), b=c.createBuffer(2,len,c.sampleRate); for(let ch=0;ch<2;ch++){ const d=b.getChannelData(ch); for(let i=0;i<len;i++){ const t=i/c.sampleRate; d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay)*(t<0.01?t/0.01:1); } } return b; }

/* ---------------- the gear ---------------- */
const GEAR = {
 tuner:{cat:"pedal", rank:10, name:"Tuner", color:"#3A3F4B", what:"Shows if each string is in tune. First in the chain so it hears the clean guitar.", params:[], lesson:"g-tg-dyn",
   build(c){ const g=c.createGain(); return {input:g, output:g}; }},
 wah:{cat:"pedal", rank:20, name:"Wah", color:"#2B2B2B", what:"A sweeping filter: rock the pedal and the tone says 'wah'. Auto mode sweeps by itself.", params:[P("pos","Pedal",0,1,0.5,0.01),P("auto","Auto-sweep",0,1,1,1),P("rate","Sweep speed",0.2,4,1.2,0.1,"Hz")], lesson:"g-tg-dyn",
   build(c,p){ const f=bq(c,"peaking",450+p.pos*1800,5,14); const lp=bq(c,"lowpass",3800,0.6); f.connect(lp); let L=null; if(p.auto>=0.5) L=lfo(c,p.rate,700,f.frequency);
     return {input:f, output:lp, stop(){ if(L) L.o.stop(); }, update(q){ if(q.auto<0.5) f.frequency.setTargetAtTime(450+q.pos*1800,c.currentTime,0.03); if(L) L.o.frequency.value=q.rate; return q.auto>=0.5 === !!L; }}; }},
 comp:{cat:"pedal", rank:30, name:"Compressor", color:"#2D6CDF", what:"Evens out loud and soft notes and adds sustain. Funk, country and bass players love it.", params:[P("sustain","Sustain",0,10,5),P("attack","Attack",0,10,4),P("level","Level",0,10,6)], lesson:"g-tg-dyn",
   build(c,p){ const k=c.createDynamicsCompressor(); const g=c.createGain(); const set=q=>{ k.threshold.value=-8-q.sustain*3.4; k.ratio.value=3+q.sustain*0.9; k.knee.value=8; k.attack.value=0.001+q.attack*0.004; k.release.value=0.18; g.gain.value=(0.6+q.level*0.12)*(1+q.sustain*0.08); }; set(p); k.connect(g); return {input:k, output:g, update(q){ set(q); return true; }}; }},
 octave:{cat:"pedal", rank:35, name:"Octave fuzz", color:"#7A3FC0", what:"Adds a note an octave higher, with a buzzy fuzz edge. Great for psychedelic leads.", params:[P("mix","Octave",0,10,6),P("level","Level",0,10,6)], lesson:"g-tg-drive",
   build(c,p){ const m=mixer(c,p.mix/10); const pre=c.createGain(); pre.gain.value=3; const ws=c.createWaveShaper(); ws.curve=rect(); ws.oversample="4x"; const hp=bq(c,"highpass",120); const out=c.createGain(); out.gain.value=p.level/7;
     m.inp.connect(pre); pre.connect(ws); ws.connect(hp); hp.connect(m.wet); m.wet.connect(m.out); m.out.connect(out); return {input:m.inp, output:out, update(q){ m.wet.gain.value=q.mix/10; m.dry.gain.value=1-q.mix/20; out.gain.value=q.level/7; return true; }}; }},
 fuzz:{cat:"pedal", rank:40, name:"Fuzz", color:"#C23A2B", what:"The oldest, wildest drive: notes break into a thick, woolly buzz.", params:[P("fuzz","Fuzz",0,10,7),P("tone","Tone",0,10,5),P("level","Level",0,10,5)], lesson:"g-tg-drive",
   build(c,p){ const pre=c.createGain(), ws=c.createWaveShaper(), t=bq(c,"lowpass",900+p.tone*500,0.7), o=c.createGain(); ws.oversample="4x"; const set=q=>{ pre.gain.value=2+q.fuzz*6; ws.curve=fuzzC(3+q.fuzz*3); t.frequency.value=900+q.tone*500; o.gain.value=q.level/12; }; set(p); series(pre,ws,t,o); return {input:pre, output:o, update(q){ set(q); return true; }}; }},
 overdrive:{cat:"pedal", rank:42, name:"Overdrive", color:"#2F9E57", what:"Pushes the amp into a warm, singing break-up with a mid-range hump. Blues and classic rock.", params:[P("drive","Drive",0,10,5),P("tone","Tone",0,10,5),P("level","Level",0,10,6)], lesson:"g-tg-drive",
   build(c,p){ const hp=bq(c,"highpass",500,0.7), pre=c.createGain(), ws=c.createWaveShaper(), t=bq(c,"lowpass",1800+p.tone*500,0.7), o=c.createGain(); const dry=c.createGain(); ws.oversample="4x"; const mix=c.createGain();
     const set=q=>{ pre.gain.value=1+q.drive*1.6; ws.curve=soft(1+q.drive*2.2); t.frequency.value=1800+q.tone*500; o.gain.value=q.level/9; dry.gain.value=0.25; }; set(p);
     const inp=c.createGain(); inp.connect(hp); series(hp,pre,ws,t,mix); inp.connect(dry); dry.connect(mix); mix.connect(o); return {input:inp, output:o, update(q){ set(q); return true; }}; }},
 distortion:{cat:"pedal", rank:44, name:"Distortion", color:"#E07B1F", what:"Hard clipping for thick, saturated rock and metal tones with long sustain.", params:[P("dist","Distortion",0,10,6),P("tone","Tone",0,10,5),P("level","Level",0,10,5)], lesson:"g-tg-drive",
   build(c,p){ const hp=bq(c,"highpass",90), pre=c.createGain(), ws=c.createWaveShaper(), t=bq(c,"lowpass",2200+p.tone*600,0.7), mid=bq(c,"peaking",800,0.8,-3), o=c.createGain(); ws.oversample="4x";
     const set=q=>{ pre.gain.value=4+q.dist*10; ws.curve=hard(8+q.dist*25); t.frequency.value=2200+q.tone*600; o.gain.value=q.level/14; }; set(p); series(hp,pre,ws,mid,t,o); return {input:hp, output:o, update(q){ set(q); return true; }}; }},
 eq:{cat:"pedal", rank:50, name:"EQ", color:"#C9CED6", ink:"#16181D", what:"Five tone sliders: cut mud, add punch or scoop the mids.", params:[P("b100","100 Hz",-12,12,0,1,"dB"),P("b300","300 Hz",-12,12,0,1,"dB"),P("b800","800 Hz",-12,12,0,1,"dB"),P("b2k","2 kHz",-12,12,0,1,"dB"),P("b5k","5 kHz",-12,12,0,1,"dB")], lesson:"g-tg-dyn",
   build(c,p){ const f=[["b100",100,"lowshelf"],["b300",300,"peaking"],["b800",800,"peaking"],["b2k",2000,"peaking"],["b5k",5000,"highshelf"]].map(([k,fr,t])=>{ const b=bq(c,t,fr,1); b.gain.value=p[k]; b._k=k; return b; }); const s=series(...f); return {input:s.input, output:s.output, update(q){ f.forEach(b=>b.gain.value=q[b._k]); return true; }}; }},
 chorus:{cat:"pedal", rank:60, name:"Chorus", color:"#3FA7D6", what:"A slightly detuned, wobbling copy makes one guitar sound like two: shimmering 80s and ballad tones.", params:[P("rate","Rate",0.1,5,0.8,0.1,"Hz"),P("depth","Depth",0,10,5),P("mix","Mix",0,10,5)], lesson:"g-tg-mod",
   build(c,p){ const m=mixer(c,p.mix/10); const d=c.createDelay(0.05); d.delayTime.value=0.018; m.inp.connect(d); d.connect(m.wet); m.wet.connect(m.out); const L=lfo(c,p.rate,0.0006*p.depth,d.delayTime);
     return {input:m.inp, output:m.out, stop(){ L.o.stop(); }, update(q){ L.o.frequency.value=q.rate; L.g.gain.value=0.0006*q.depth; m.wet.gain.value=q.mix/10; m.dry.gain.value=1-q.mix/20; return true; }}; }},
 phaser:{cat:"pedal", rank:62, name:"Phaser", color:"#E5534B", what:"A swirling, whooshing sweep: funk rhythm and spacey leads.", params:[P("rate","Rate",0.1,4,0.6,0.1,"Hz"),P("depth","Depth",0,10,6),P("mix","Mix",0,10,5)], lesson:"g-tg-mod",
   build(c,p){ const m=mixer(c,p.mix/10); const ap=[0,1,2,3].map(()=>bq(c,"allpass",700,0.6)); const s=series(...ap); m.inp.connect(s.input); s.output.connect(m.wet); m.wet.connect(m.out); const Ls=ap.map(a=>lfo(c,p.rate,60*p.depth,a.frequency));
     return {input:m.inp, output:m.out, stop(){ Ls.forEach(L=>L.o.stop()); }, update(q){ Ls.forEach(L=>{ L.o.frequency.value=q.rate; L.g.gain.value=60*q.depth; }); m.wet.gain.value=q.mix/10; return true; }}; }},
 flanger:{cat:"pedal", rank:64, name:"Flanger", color:"#8E9BAA", what:"A jet-plane sweep made by a very short, moving echo fed back into itself.", params:[P("rate","Rate",0.05,2,0.25,0.05,"Hz"),P("depth","Depth",0,10,6),P("fb","Feedback",0,9,5)], lesson:"g-tg-mod",
   build(c,p){ const m=mixer(c,0.7); const d=c.createDelay(0.02); d.delayTime.value=0.003; const fb=c.createGain(); fb.gain.value=p.fb/12; m.inp.connect(d); d.connect(fb); fb.connect(d); d.connect(m.wet); m.wet.connect(m.out); const L=lfo(c,p.rate,0.00025*p.depth,d.delayTime);
     return {input:m.inp, output:m.out, stop(){ L.o.stop(); }, update(q){ L.o.frequency.value=q.rate; L.g.gain.value=0.00025*q.depth; fb.gain.value=q.fb/12; return true; }}; }},
 tremolo:{cat:"pedal", rank:66, name:"Tremolo", color:"#D9A21B", what:"Volume pulsing up and down: surf, vintage film and Hawaiian tones.", params:[P("rate","Speed",0.5,12,5,0.1,"Hz"),P("depth","Depth",0,10,6)], lesson:"g-tg-mod",
   build(c,p){ const g=c.createGain(); g.gain.value=1-p.depth/20; const L=lfo(c,p.rate,p.depth/20,g.gain); return {input:g, output:g, stop(){ L.o.stop(); }, update(q){ L.o.frequency.value=q.rate; L.g.gain.value=q.depth/20; g.gain.value=1-q.depth/20; return true; }}; }},
 volume:{cat:"pedal", rank:70, name:"Volume", color:"#4B5160", what:"Fade notes in like a violin ('swells') or turn down for quiet parts.", params:[P("vol","Volume",0,10,8)], lesson:"g-tg-dyn",
   build(c,p){ const g=c.createGain(); g.gain.value=p.vol/8; return {input:g, output:g, update(q){ g.gain.setTargetAtTime(q.vol/8,c.currentTime,0.05); return true; }}; }},
 delay:{cat:"pedal", rank:80, name:"Delay", color:"#1F8F8A", what:"Echoes of every note. Short for a 'slapback', long for dreamy space.", params:[P("time","Time",50,900,380,10,"ms"),P("fb","Repeats",0,9,4),P("mix","Mix",0,10,4)], lesson:"g-tg-time",
   build(c,p){ const m=mixer(c,p.mix/10); const d=c.createDelay(1.5); d.delayTime.value=p.time/1000; const fb=c.createGain(); fb.gain.value=p.fb/11; const lp=bq(c,"lowpass",3800); m.inp.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(m.wet); m.wet.connect(m.out);
     return {input:m.inp, output:m.out, update(q){ d.delayTime.setTargetAtTime(q.time/1000,c.currentTime,0.05); fb.gain.value=q.fb/11; m.wet.gain.value=q.mix/10; return true; }}; }},
 reverb:{cat:"pedal", rank:90, name:"Reverb", color:"#5B6CF0", what:"The sound of a room, hall or plate around your notes.", params:[P("size","Size",0.3,6,2,0.1,"s"),P("mix","Mix",0,10,3)], lesson:"g-tg-time",
   build(c,p){ const m=mixer(c,p.mix/10); const cv=c.createConvolver(); cv.buffer=irBuf(c,p.size,3); m.inp.connect(cv); cv.connect(m.wet); m.wet.connect(m.out); return {input:m.inp, output:m.out, update(q,old){ if(old && q.size!==old.size) return false; m.wet.gain.value=q.mix/10; m.dry.gain.value=1-q.mix/20; return true; }}; }},
 di:{cat:"amp", rank:95, name:"DI box", color:"#6B7280", what:"Turns the instrument signal into a clean, balanced line for a mixer or PA. Acoustic and bass players use one on every stage.", params:[P("hp","Ground-lift / low cut",0,1,0,1)], lesson:"g-tg-acoustic",
   build(c,p){ const f=bq(c,"highpass",p.hp>=0.5?90:25,0.7); return {input:f, output:f, update(q){ f.frequency.value=q.hp>=0.5?90:25; return true; }}; }},
 amp:{cat:"amp", rank:100, name:"Amp", color:"#1D1F24", what:"Makes the guitar loud and shapes its character: from sparkling clean to roaring high-gain.", params:[P("model","Model",0,4,0,1),P("gain","Gain",0,10,3),P("bass","Bass",0,10,5),P("mid","Middle",0,10,5),P("treble","Treble",0,10,6),P("vol","Volume",0,10,6)], lesson:"g-tg-amps",
   models:["Clean","Crunch","High-gain","Bass","Acoustic"],
   build(c,p,ctxi){ const pre=c.createGain(), ws=c.createWaveShaper(); ws.oversample="4x"; const b=bq(c,"lowshelf",110), m=bq(c,"peaking",750,0.8), t=bq(c,"highshelf",3200), post=c.createGain();
     const hp=bq(c,"highpass",70), lp=bq(c,"lowpass",5200,0.7), pk=bq(c,"peaking",2300,1,3);
     const set=q=>{ const md=Math.round(q.model); const k=[1+q.gain*0.5, 2+q.gain*3, 6+q.gain*14, 1+q.gain*1.2, 1+q.gain*0.25][md];
       pre.gain.value=[1, 1+q.gain*0.5, 2+q.gain*1.5, 1+q.gain*0.3, 1][md]; ws.curve= md===2? hard(k) : soft(k);
       b.gain.value=(q.bass-5)*2.4 + (md===3?4:0); m.gain.value=(q.mid-5)*2.4 + (md===2?-2:0); t.gain.value=(q.treble-5)*2.4 + (md===4?2:0);
       post.gain.value=q.vol/7 * [0.9,0.7,0.35,0.9,0.95][md];
       lp.frequency.value= md===3? 3600 : md===4? 12000 : 5200; hp.frequency.value= md===3? 35 : md===4? 60 : 75; pk.gain.value= md===4? 0 : 3; };
     set(p); const own=!ctxi.hasCab; series(pre,ws,b,m,t,post); let out=post; if(own){ series(post,hp,pk,lp); out=lp; }
     return {input:pre, output:out, update(q){ set(q); return true; }}; }},
 cab:{cat:"speaker", rank:110, name:"Cabinet", color:"#2A2522", what:"The speaker box. Its size and the number of speakers change the body and bite of the sound.", params:[P("model","Model",0,5,1,1)], lesson:"g-tg-cabs",
   models:["1×12 open-back","2×12","4×12 closed","Bass 4×10","Bass 1×15","Full-range (acoustic)"],
   build(c,p){ const hp=bq(c,"highpass",80), lp=bq(c,"lowpass",5000,0.8), pk=bq(c,"peaking",2500,1.2,3), lo=bq(c,"peaking",120,1,0);
     const set=q=>{ const md=Math.round(q.model); hp.frequency.value=[85,75,65,40,30,60][md]; lp.frequency.value=[5600,5000,4200,4500,2800,14000][md]; pk.frequency.value=[2600,2400,2000,2200,1500,3000][md]; pk.gain.value=[3,3.5,4,2,0,0][md]; lo.gain.value=[0,1,3,2,5,0][md]; };
     set(p); series(hp,lo,pk,lp); return {input:hp, output:lp, update(q){ set(q); return true; }}; }},
 mic:{cat:"speaker", rank:120, name:"Microphone", color:"#9AA3AE", what:"How the speaker is recorded. Dynamic mics are punchy, condensers detailed, ribbons smooth and dark.", params:[P("model","Model",0,2,0,1),P("dist","Distance",0,10,2)], lesson:"g-tg-cabs",
   models:["Dynamic","Condenser","Ribbon"],
   build(c,p){ const m=mixer(c,0); const f=bq(c,"peaking",4500,1,4), lp=bq(c,"lowpass",9000), cv=c.createConvolver(); cv.buffer=irBuf(c,0.6,4); m.inp.connect(f); f.connect(lp); lp.connect(m.out); m.dry.disconnect(); m.inp.connect(cv); cv.connect(m.wet); m.wet.connect(m.out);
     const set=q=>{ const md=Math.round(q.model); f.gain.value=[4,1.5,-2][md]; lp.frequency.value=[9000,14000,5500][md]; m.wet.gain.value=q.dist*0.035; }; set(p); return {input:m.inp, output:m.out, update(q){ set(q); return true; }}; }}
};
const OUTS={phones:{name:"Headphones", what:"The phone's normal sound: the built-in speaker, or headphones when they are connected."}, iface:{name:"Audio interface", what:"Records into a computer or phone. Also lets you plug a real guitar into this app."}, pa:{name:"PA speakers", what:"The stage sound system: big, full-range, with the room around it."}};
const PRESETS = {
 natural:{name:"Natural (no gear)", items:[]},
 ballad:{name:"Clean ballad", inst:"electric_sc", items:[["comp",{sustain:3}],["chorus",{rate:0.6,depth:4,mix:4}],["amp",{model:0,gain:2,treble:6}],["reverb",{size:2.2,mix:3}]]},
 hawaiian:{name:"Hawaiian / vintage film", inst:"electric_sc", items:[["comp",{sustain:5}],["tremolo",{rate:4.5,depth:3}],["amp",{model:0,gain:2,bass:6,treble:7}],["delay",{time:120,fb:1,mix:3}],["reverb",{size:2.6,mix:4}]]},
 crunch:{name:"Blues crunch", inst:"electric_hb", items:[["overdrive",{drive:5,tone:5,level:6}],["amp",{model:1,gain:5,mid:6}],["reverb",{size:1.2,mix:2}]]},
 rock:{name:"Classic rock", inst:"electric_hb", items:[["distortion",{dist:4,tone:6,level:5}],["amp",{model:1,gain:6,mid:6,treble:6}],["cab",{model:2}],["delay",{time:320,fb:2,mix:2}]]},
 metal:{name:"Metal", inst:"electric_hb", items:[["comp",{sustain:3}],["distortion",{dist:8,tone:5,level:5}],["eq",{b100:3,b300:-2,b800:-6,b2k:2,b5k:3}],["amp",{model:2,gain:7,bass:6,mid:4,treble:6}],["cab",{model:2}],["mic",{model:0,dist:1}]]},
 funk:{name:"Funk", inst:"electric_sc", items:[["wah",{auto:1,rate:2.2}],["comp",{sustain:7,attack:2}],["amp",{model:0,gain:2,mid:4,treble:7}]]},
 ambient:{name:"Ambient wash", items:[["volume",{vol:8}],["chorus",{rate:0.3,depth:6,mix:5}],["delay",{time:620,fb:6,mix:5}],["reverb",{size:5.5,mix:7}]]},
 fuzz:{name:"Vintage fuzz", inst:"electric_sc", items:[["fuzz",{fuzz:7,tone:4}],["amp",{model:0,gain:4}],["cab",{model:0}]]},
 acoustic:{name:"Acoustic on stage", inst:"acoustic", items:[["comp",{sustain:3}],["eq",{b100:-3,b300:-2,b800:0,b2k:1,b5k:2}],["di",{}],["reverb",{size:1.8,mix:3}]], out:"pa"},
 bassdi:{name:"Bass: clean DI", inst:"bass4", items:[["comp",{sustain:4}],["di",{}]]},
 bassrock:{name:"Bass: rock", inst:"bass4", items:[["comp",{sustain:5}],["overdrive",{drive:3,tone:4,level:6}],["amp",{model:3,gain:4,mid:6}],["cab",{model:3}]]},
 bassfunk:{name:"Bass: funk slap", inst:"bass4", items:[["comp",{sustain:7,attack:1}],["eq",{b100:4,b300:-2,b800:-4,b2k:2,b5k:4}],["amp",{model:3,gain:2,treble:7}],["cab",{model:3}]]},
 bassdub:{name:"Bass: deep dub", inst:"bass4", items:[["eq",{b100:6,b300:2,b800:-3,b2k:-6,b5k:-8}],["amp",{model:3,gain:3,bass:7,treble:3}],["cab",{model:4}]]}
};

const Rig = {
  GEAR, OUTS, PRESETS,
  get state(){ if(this._temp) return JSON.parse(JSON.stringify(this._temp)); return Object.assign({items:[], free:false, bypass:false, out:"phones"}, S.get("rig",{})); },
  temp(items){ this._temp= items? {items:items.map(([t,p])=>({id:t, type:t, on:true, p:Object.assign(this.defaults(t),p||{})})), free:false, bypass:false, out:"phones"} : null; this.rebuild(); },
  defaults(type){ const o={}; GEAR[type].params.forEach(q=>o[q.k]=q.def); return o; },
  ordered(st=this.state){ const its=st.items.filter(x=>GEAR[x.type]); return st.free? its : its.sort((a,b)=>GEAR[a.type].rank-GEAR[b.type].rank); },
  save(st, rebuild=true){ if(this._temp){ this._temp=null; } S.set("rig",st); if(rebuild) this.rebuild(); document.dispatchEvent(new CustomEvent("rigchange")); },
  add(type, at){ const st=this.state; if(st.items.some(x=>x.type===type)) return st.items.find(x=>x.type===type); const it={id:type+Date.now().toString(36).slice(-4), type, on:true, p:this.defaults(type)};
    if(st.free && at!=null){ const ord=this.ordered(st); ord.splice(at,0,it); st.items=ord; } else st.items.push(it); this.save(st); return it; },
  remove(id){ const st=this.state; st.items=st.items.filter(x=>x.id!==id); this.save(st); },
  move(id, to){ const st=this.state; const ord=this.ordered(st); const i=ord.findIndex(x=>x.id===id); if(i<0) return; const [it]=ord.splice(i,1); ord.splice(Math.max(0,Math.min(ord.length,to)),0,it); st.items=ord; this.save(st); },
  toggle(id){ const st=this.state; const it=st.items.find(x=>x.id===id); if(it){ it.on=!it.on; this.save(st); } },
  setParam(id,k,v){ const st=this.state; const it=st.items.find(x=>x.id===id); if(!it) return; const old=Object.assign({},it.p); it.p[k]=v; S.set("rig",st);
    const c=liveCtx(); const inst=c && c._rig && c._rig.inst[id]; if(inst && inst.update && it.on && !st.bypass){ if(inst.update(it.p, old)) return; } this.rebuild(); },
  preset(key){ const pr=PRESETS[key]; if(!pr) return; const st=this.state; st.items=pr.items.map(([t,p])=>({id:t+Math.random().toString(36).slice(2,6), type:t, on:true, p:Object.assign(this.defaults(t),p)})); st.out=pr.out||"phones"; st.preset=key; st.bypass=false; this.save(st); },
  userPresets(){ return S.get("rigUser",{}); },
  saveUser(name){ const u=this.userPresets(); const st=this.state; u[name]={name, items:st.items.map(x=>[x.type, Object.assign({},x.p)]), out:st.out, inst:Guitar.id}; S.set("rigUser",u); PRESETS["u:"+name]=u[name]; },
  input(c){ if(!c._rig) this.setup(c); return c._rig.inp; },
  setup(c){ const inp=c.createGain(), lim=c.createDynamicsCompressor(), master=c.createGain(); lim.threshold.value=-6; lim.knee.value=4; lim.ratio.value=16; lim.attack.value=0.002; lim.release.value=0.15; master.gain.value=0.95; lim.connect(master); master.connect(c.destination);
    c._rig={inp, lim, live:[], inst:{}}; this.wire(c); },
  rebuild(){ const c=liveCtx(); if(c && c._rig) this.wire(c); },
  wire(c){ const R=c._rig; try{ R.inp.disconnect(); }catch(e){} R.live.forEach(n=>{ try{ n.stop&&n.stop(); }catch(e){} try{ n.output&&n.output.disconnect(); }catch(e){} }); R.live=[]; R.inst={};
    const st=this.state; const d=Guitar.def; let node=R.inp;
    // instrument stage: pickups and position
    const pick=[]; if(d.pick){ const pos=Guitar.pickpos; if(d.pick==="sc"){ pick.push(bq(c,"highshelf",2500,0.7,3), bq(c,"lowshelf",200,0.7,-2)); } else { pick.push(bq(c,"peaking",900,0.9,3), bq(c,"highshelf",3000,0.7,-3)); }
      if(pos==="neck") pick.push(bq(c,"lowpass",3200,0.7), bq(c,"lowshelf",180,0.7,2)); if(pos==="bridge") pick.push(bq(c,"highpass",140,0.7), bq(c,"peaking",2000,1,3)); }
    pick.forEach(f=>{ node.connect(f); node=f; R.live.push({output:f}); });
    const ord=this.ordered(st).filter(x=>x.on && GEAR[x.type]); const hasCab=ord.some(x=>x.type==="cab"); let hasVerb=false;
    if(!st.bypass) ord.forEach(it=>{ const g=GEAR[it.type]; try{ const n=g.build(c, it.p, {hasCab}); node.connect(n.input); node=n.output; R.live.push(n); R.inst[it.id]=n; if(it.type==="reverb") hasVerb=true; }catch(e){ console.warn("gear",it.type,e); } });
    // room / PA
    const out=c.createGain(); node.connect(out); R.live.push({output:out});
    const roomOn= Guitar.room && !hasVerb; const pa= st.out==="pa";
    if(roomOn || pa){ const cv=c.createConvolver(); cv.buffer=irBuf(c, pa?1.6:1.1, 3.2); const wet=c.createGain(); wet.gain.value= pa? 0.22 : (d.fam==="electric"||d.bass? 0.1 : 0.18); out.connect(cv); cv.connect(wet); wet.connect(R.lim); R.live.push({output:wet},{output:cv}); }
    out.connect(R.lim); },
  chainText(){ const st=this.state; const parts=[Guitar.def.name+(Guitar.def.pick? ` (${Guitar.pickpos} pickup)`:"")].concat(this.ordered(st).filter(x=>x.on).map(x=>GEAR[x.type].name+(GEAR[x.type].models? " ("+GEAR[x.type].models[Math.round(x.p.model||0)]+")":""))).concat([OUTS[st.out].name]); return parts.join(" → "); }
};
function liveCtx(){ return (typeof actx!=="undefined" && actx)? actx : null; }
Object.entries(S.get("rigUser",{})).forEach(([k,v])=>{ PRESETS["u:"+k]=v; });
window.Rig=Rig;
const pend=S.get("rigPresetPending",null); if(pend){ S.set("rigPresetPending",null); Rig.preset(pend); }
document.addEventListener("guitarchange",()=>Rig.rebuild());
})();
