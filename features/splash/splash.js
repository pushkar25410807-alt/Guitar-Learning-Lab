/* Startup animation (optional feature, see feature.json).
   A soundhole of fine particles draws itself and is strummed, then melts and re-forms as an electric guitar,
   which is strummed again; the view flies into the guitar while the app fades in underneath. 6 seconds, every cold start.
   Soundtrack: startup.mp3 (original, made for this app). It plays by default and follows the phone's silent mode (iPhone:
   "ambient" audio session). Where the phone only allows sound after a touch (iPhone), the soundhole waits after drawing itself
   with "Strum to begin": the user's swipe or tap is the first strum, and the music starts with it. Once playing, a tap skips.
   Settings has switches for the animation and its music.
   Removing this folder (and its name from features/enabled.json) removes the feature completely. */
(function(){
"use strict";
if(!window.App || !App.S) { document.documentElement.classList.add("splash-off"); return; }
const {h, S, card, h2row} = App;
const ON=()=>S.get("splashOn", true), SND=()=>S.get("splashSound", true);
const root=document.documentElement;
const reduce=root.dataset.motion==="reduce" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const off=()=>root.classList.add("splash-off");          // drops the dark boot cover (splash.css)

/* settings: two switches */
try{ const st=App.screens.settings, sb=st.build;
  st.build=function(b,p,el){ sb.call(this,b,p,el);
    const sw=(key,label)=>{ const i=h("input",{type:"checkbox", class:"sw", "aria-label":label}); i.checked=S.get(key,true); i.onchange=()=>S.set(key,i.checked); return i; };
    const row=(text,inp)=>h("label",{class:"row2", style:"justify-content:space-between; flex-wrap:nowrap"}, h("span",{class:"p", style:"margin:0", text}), inp);
    b.appendChild(card(h2row("Startup"), row("Play the startup animation when the app opens.", sw("splashOn","Startup animation")), row("Play its music (silent while the phone is on silent).", sw("splashSound","Startup music")))); };
}catch(e){}

// automated test browsers skip it (unless a test asks for it), so other tests are not covered for 6 s
const underTest=navigator.webdriver && !localStorage.getItem("splash-test");
if(!ON() || reduce || underTest){ off(); return; }

/* ---------------- drawing ---------------- */
const W=390, H=844, DUR=6.0, FADE0=4.3, GS=0.6, GD=1.5, GOFF=1.85, STRUMS=[3.7], TITLE=3.6;
const SC=['#EF6A4A','#F2B24D','#F3D35A','#4FA391','#5B95F5','#A78BFA'], INK='#E8ECF2', MUT='#8D96A6', AMB='#F2B24D';
const HX=200, HY=470, RINGS=[[96,'#F2B24D',5],[108,'#4FA391',3],[118,'#F2B24D',2]];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=t=>1-Math.pow(1-cl(t),3), eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}, seg=(t,a,b)=>cl((t-a)/(b-a)), lerp=(a,b,u)=>a+(b-a)*u;
const rnd=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const hex=c=>c.startsWith('rgb')? c.slice(4,-1).split(',').map(Number) : [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mix=(a,b,u)=>{ const A=hex(a),B=hex(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
const gradCol=u=>{ u=cl(u)*5; const i=Math.min(4,Math.floor(u)); return mix(SC[i],SC[i+1],u-i); };

const BODY=new Path2D('M172 372 C164 330 132 314 122 342 C116 362 140 388 132 410 C104 442 92 500 110 546 C128 592 176 606 206 601 C248 596 292 574 296 530 C300 490 272 456 263 426 C257 406 273 389 271 368 C269 348 247 350 237 372 C229 388 211 386 206 372 Z');
const NECK=new Path2D('M186 154 L204 154 L207 380 L183 380 Z');
const HEAD=new Path2D('M186 156 L183 74 C182 56 197 46 209 52 L216 57 C223 62 221 73 212 76 L207 104 L205 156 Z');
const GUARD=new Path2D('M176 382 C170 400 150 410 146 440 C140 482 160 520 196 528 C228 534 262 520 266 492 C270 466 248 452 246 430 C244 410 256 398 246 386 C236 376 220 392 206 386 C196 382 186 376 176 382 Z');
const PICKUPS=[[195,420],[197,452],[200,488]], BRIDGE=[186,512,30,14], KNOBS=[[244,470],[252,494],[256,518]];
function sample(draw, step){ const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d', {willReadFrequently:true}); g.fillStyle='#fff'; draw(g);
  const d=g.getImageData(0,0,W,H).data, out=[]; for(let yy=0;yy<H;yy+=step){ const row=Math.round(yy/step); for(let xx=(row%2)*step/2;xx<W;xx+=step){ if(d[(Math.floor(yy)*W+Math.floor(xx))*4+3]>140) out.push([xx,yy]); } } return out; }
const P=[];
(function build(){ const add=(arr,role,col)=>arr.forEach(([px,py])=>P.push({tx:px,ty:py,role,col:col(px,py),z:0.55+rnd(P.length*1.7)*0.9}));
  add(sample(g=>{ g.fill(BODY); g.globalCompositeOperation='destination-out'; g.fill(GUARD); }, 3.1),'body',(px)=>gradCol((px-110)/190));
  add(sample(g=>{ g.fill(GUARD); g.globalCompositeOperation='destination-out'; PICKUPS.forEach(([a,b])=>{ g.beginPath(); g.roundRect? g.roundRect(a-17,b-5,34,10,5) : g.rect(a-17,b-5,34,10); g.fill(); }); g.fillRect(...BRIDGE); KNOBS.forEach(([a,b])=>{g.beginPath(); g.arc(a,b,7,0,7); g.fill();}); }, 3.6),'guard',()=>'#dfe6f0');
  add(sample(g=>{ PICKUPS.forEach(([a,b])=>{ g.beginPath(); g.roundRect? g.roundRect(a-16,b-4.5,32,9,4.5) : g.rect(a-16,b-4.5,32,9); g.fill(); }); g.fillRect(...BRIDGE); KNOBS.forEach(([a,b])=>{g.beginPath(); g.arc(a,b,6,0,7); g.fill();}); }, 2.2),'hw',()=>AMB);
  add(sample(g=>{ g.fill(NECK); g.fill(HEAD); }, 3.0),'neck',(px,py)=>mix('#C98A4B','#F2B24D',cl((py-60)/320)));
  add(sample(g=>{ for(let k=0;k<6;k++){ g.beginPath(); g.arc(178,66+k*7.4,2.6,0,7); g.fill(); } }, 1.6),'hw',()=>'#f3f4f6');
  for(let s=0;s<6;s++) for(let yy=154;yy<=516;yy+=2.4){ const u=(yy-154)/362; P.push({tx:lerp(188.5+s*2.6,189+s*4.2,u),ty:yy,role:'str',s,col:SC[s],z:1}); }
})();
/* the soundhole is drawn by a share of the particles: three thin rings and six fine strings; the rest wait inside the hole */
const role2=i=>{ const r=rnd(i*2.31+0.7); return r<0.05?0 : r<0.10?1 : r<0.15?2 : r<0.27?3 : 4; };
const R2=P.map((_,i)=>role2(i));
function start(i,t){ const k=R2[i]; if(k<3){ const a=-Math.PI/2+rnd(i)*Math.PI*2, r=RINGS[k][0]+(rnd(i+2)-.5)*RINGS[k][2]*0.45; return [HX+Math.cos(a)*r, HY+Math.sin(a)*r]; }
  if(k===3){ const sidx=i%6, u=rnd(i+5), yy=HY-240+u*480; const dt=t-1.3-sidx*0.04, amp=dt>0?7*Math.exp(-dt*2.4)*Math.sin(Math.PI*u)*Math.sin(2*Math.PI*(8+sidx)*dt):0; return [HX-62+sidx*24.8+amp, yy]; }
  const a=rnd(i+7)*Math.PI*2, r=Math.sqrt(rnd(i+8))*80; return [HX+Math.cos(a)*r, HY+Math.sin(a)*r]; }
function vis(i,t,g){ const k=R2[i]; if(k===4) return cl(g*1.6); if(g>0.02) return 1; if(k<3){ return rnd(i)<ease(seg(t,0.05+k*0.15,0.85+k*0.15))? 1:0; } const u=rnd(i+5), sidx=i%6; return Math.abs(u-0.5)*2<ease(seg(t,0.55+sidx*0.05,1.05+sidx*0.05))? 1:0; }
function colr(i,t,p,g){ const k=R2[i]; if(k===4) return p.col; const c0= k<3? RINGS[k][1] : (t>1.3? SC[5-(i%6)] : '#cfd3da'); return g<=0? c0 : (g>=0.999? p.col : mix(c0,p.col,g)); }
function pos(i,t){ const p=P[i]; let [px,py]=start(i,t);
  const st=(p.role==='str'? 0.9+(p.ty-154)/362*0.35 : (p.role==='hw'?0.75:0.3+rnd(i+4)*0.25))*GS+GOFF+rnd(i+21)*0.5;
  const g=eio(seg(t,st,st+GD)); px=lerp(px,p.tx,g); py=lerp(py,p.ty,g);
  if(g<1){ px+=Math.sin(t*4+i)*0.35*(1-g); py+=Math.cos(t*3.3+i)*0.35*(1-g); }
  for(const s0 of STRUMS){ const d=t-s0; if(d>0&&d<1.2){ if(p.role==='str'){ px+=2.6*Math.exp(-d*2.5)*Math.sin(Math.PI*(p.ty-154)/362)*Math.sin(2*Math.PI*(9+p.s)*d); }
    else { const dist=Math.hypot(p.tx-200,p.ty-470)||1, w=d*380-dist; if(w>0&&w<40){ const k=Math.sin(w/40*Math.PI)*2.2; px+=(p.tx-200)/dist*k; py+=(p.ty-470)/dist*k; } } } }
  const h=eio(seg(t,FADE0,DUR)); if(h>0){ const s=1+h*h*7; px=200+(px-200)*s; py=470+(py-470)*s; }
  return [px,py,g,h]; }
function note(x,px,py,s,col,a,kind){ if(a<=0) return; x.save(); x.globalAlpha=a; x.fillStyle=col; x.strokeStyle=col; x.lineWidth=2*s;
  x.beginPath(); x.ellipse(px,py,6*s,4.4*s,-0.45,0,7); x.fill(); x.beginPath(); x.moveTo(px+5.4*s,py-1.5*s); x.lineTo(px+5.4*s,py-22*s); x.stroke();
  if(kind){ x.beginPath(); x.moveTo(px+5.4*s,py-22*s); x.quadraticCurveTo(px+14*s,py-16*s,px+12*s,py-8*s); x.stroke(); } x.restore(); }
function notes(x,t,t0,cx,cy){ for(let k=0;k<14;k++){ const nt=t-t0-k*0.06; if(nt>0&&nt<1.5){ const ang=-Math.PI/2+(rnd(k*5.3)-.5)*2.4, r=50+nt*200; note(x,cx+Math.cos(ang)*r*1.1, cy+Math.sin(ang)*r, 0.8+rnd(k)*0.6, SC[k%6], Math.min(1,nt*5)*(1-nt/1.5), k%2); } } }
const FONT=(getComputedStyle(document.body).fontFamily||'sans-serif');
function title(x,t){ const a=ease(seg(t,0,0.5)); if(a<=0) return; x.save(); x.globalAlpha=a; x.fillStyle=INK; x.textAlign='center';
  x.font=`800 30px ${FONT}`; x.fillText('Guitar Learning Lab', W/2, 680+(1-a)*12);
  x.font=`600 13px ${FONT}`; x.fillStyle=MUT; try{ x.letterSpacing='3px'; }catch(e){} x.fillText('TUNE · PLAY · LEARN', W/2, 708+(1-a)*12); x.restore(); }
function zoomT(x,t){ const h=eio(seg(t,FADE0,DUR)); if(h>0){ const s=1+h*h*7; x.translate(200,470); x.scale(s,s); x.translate(-200,-470); } }

/* ---------------- the overlay ---------------- */
const el=document.createElement("div"); el.id="splash"; el.setAttribute("aria-hidden","true");
const cv=document.createElement("canvas"); el.appendChild(cv);
document.body.appendChild(el);
const glowCv=document.createElement("canvas");
const x=cv.getContext("2d"), gx=glowCv.getContext("2d");
let dpr=1, k=1, ox=0, oy=0, VW=0, VH=0;
function size(){ dpr=Math.min(2, window.devicePixelRatio||1); VW=innerWidth; VH=innerHeight; cv.width=glowCv.width=Math.round(VW*dpr); cv.height=glowCv.height=Math.round(VH*dpr);
  k=Math.min(VW/W, VH/H); ox=(VW-W*k)/2; oy=(VH-H*k)/2; }
size(); addEventListener("resize", size);
let glow=('filter' in x), sparse=1, slow=0, frames=0;
const design=c=>c.setTransform(dpr*k,0,0,dpr*k,dpr*ox,dpr*oy);
function frame(t){
  x.setTransform(1,0,0,1,0,0); const g0=x.createRadialGradient(cv.width/2,cv.height*0.45,20,cv.width/2,cv.height*0.47,Math.max(cv.width,cv.height)*0.8);
  g0.addColorStop(0,'#151b26'); g0.addColorStop(1,'#05070a'); x.fillStyle=g0; x.fillRect(0,0,cv.width,cv.height);
  design(x);
  // the dark of the soundhole and its ripples
  x.save(); zoomT(x,t); const ha=ease(seg(t,0.3,0.9))*(1-ease(seg(t,1.8,2.6))); if(ha>0){ x.globalAlpha=ha; x.fillStyle='#020305'; x.beginPath(); x.arc(HX,HY,88,0,7); x.fill(); x.globalAlpha=1; }
  [1.3,1.55,1.8].forEach((p0,kk)=>{ const d=t-p0; if(d>0&&d<1.5){ x.strokeStyle=SC[(kk*2+1)%6]; x.globalAlpha=0.55*(1-d/1.5); x.lineWidth=2; x.beginPath(); x.arc(HX,HY,120+d*260,0,7); x.stroke(); } }); x.restore();
  // particles: into the glow canvas, then blurred underneath and drawn sharp on top
  gx.setTransform(1,0,0,1,0,0); gx.clearRect(0,0,glowCv.width,glowCv.height); design(gx); gx.globalCompositeOperation='lighter';
  const fin=ease(seg(t,0,0.35));
  for(let i=0;i<P.length;i+=sparse){ const p=P[i]; const [px,py,g,h]=pos(i,t); const tw=0.75+0.25*Math.sin(t*7+i*1.3);
    let a=(g<0.05? 1.0 : 0.25+0.75*g)*fin*tw*(p.role==='guard'?0.55:1)*vis(i,t,g)*(1-h*0.7); if(a<=0.01) continue;
    let flash=1; for(const s0 of STRUMS){ if(p.role==='hw' && t>s0 && t<s0+0.65) flash=Math.max(flash,1+1.5*Math.exp(-(t-s0)*4)); }
    const r=(p.role==='str'? 0.65 : 0.55+0.45*p.z)*(1-(1-g)*0.15)*(1+h*3);
    gx.globalAlpha=cl(a*flash); gx.fillStyle=colr(i,t,p,g); gx.fillRect(px-r,py-r,r*2,r*2); }
  x.setTransform(1,0,0,1,0,0);
  if(glow){ x.save(); x.globalCompositeOperation='lighter'; x.filter=`blur(${Math.round(6*dpr*k)}px)`; x.globalAlpha=0.55; x.drawImage(glowCv,0,0); x.restore(); }
  x.drawImage(glowCv,0,0);
  design(x); x.save(); zoomT(x,t); notes(x,t,1.35,HX,HY-40); x.restore(); STRUMS.forEach(s0=>notes(x,t,s0+0.05,200,450)); title(x,t-TITLE);
}

/* ---------------- "Strum to begin" (only where sound needs a touch first) ---------------- */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const WAIT_T=1.24, PER=2.4, GL=0.5;                     // the soundhole is complete at 1.24 s; the fingertip glides 1.2 s, then rests
const STRX=i=>HX-62+i*24.8, X0=STRX(0)-34, X1=STRX(5)+34;
const colAt=fx=>{ const f=cl((fx-STRX(0))/(STRX(5)-STRX(0)))*5; const i=Math.min(4,Math.floor(f)); return mix(SC[5-i],SC[4-i],f-i); };
const prog=r=>{ const ph=(r%PER)/PER; return ph<GL? eio(ph/GL) : 1; };
const restFade=r=>{ const ph=(r%PER)/PER; return ph<GL? 1 : 1-cl((ph-GL)/(1-GL)/0.6); };
function finger(x,r){ const ph=(r%PER)/PER; if(ph>=GL+0.06) return; const u=prog(r), fx=lerp(X0,X1,u), al=ph<GL? Math.min(1,Math.sin(Math.min(1,ph/GL)*Math.PI)*1.4) : 1-(ph-GL)/0.06;
  for(let i=0;i<6;i++){ const sx=STRX(i), su=(sx-X0)/(X1-X0); if(u<su) continue; let pp=ph; for(let q=0;q<40;q++){ if(eio(pp/GL)<=su) break; pp-=0.005; } const d=(ph-pp)*PER, k=Math.exp(-d*5); if(k<0.03) continue;
    x.save(); x.strokeStyle=SC[5-i]; x.globalAlpha=0.9*k; x.lineWidth=1.6; x.shadowColor=SC[5-i]; x.shadowBlur=12; x.beginPath();
    for(let q=0;q<=40;q++){ const uu=q/40, yy=HY-240+uu*480, xx=sx+3*k*Math.sin(Math.PI*uu)*Math.sin(2*Math.PI*(9+i)*d); q?x.lineTo(xx,yy):x.moveTo(xx,yy); } x.stroke(); x.restore(); }
  for(let k=14;k>=0;k--){ const pp=ph-k*0.008; if(pp<0||pp>GL) continue; const tx=lerp(X0,X1,eio(pp/GL)); x.save(); x.globalAlpha=al*(1-k/15)*0.7; x.fillStyle=colAt(tx); x.beginPath(); x.arc(tx,HY,9*(1-k/18),0,7); x.fill(); x.restore(); }
  const c=colAt(fx); x.save(); x.globalAlpha=Math.max(0,al); x.shadowColor=c; x.shadowBlur=22; x.fillStyle=c; x.beginPath(); x.arc(fx,HY,10,0,7); x.fill(); x.shadowBlur=0; x.fillStyle='rgba(255,255,255,0.85)'; x.beginPath(); x.arc(fx,HY,4.5,0,7); x.fill(); x.restore(); }
function sweepFill(x,r,x0,x1){ const u=prog(r), rf=restFade(r), g=x.createLinearGradient(x0,0,x1,0);   // letters take each string's colour as the fingertip passes
  for(let k=0;k<=20;k++){ const q=k/20, w= q<=u? rf : Math.max(0,1-(q-u)/0.06)*rf; g.addColorStop(q, mix('#F6F7F9', colAt(lerp(X0,X1,q)), cl(w))); } return g; }
function prompt(x,r,a){ x.save(); x.globalAlpha=a; finger(x,r);
  // heading in a pill above the soundhole
  x.font=`800 20px ${FONT}`; const tw=x.measureText('Strum to begin').width, w=tw+36, y=HY-160;
  x.fillStyle='rgba(8,11,16,0.78)'; x.strokeStyle=`rgba(242,178,77,${0.35+0.25*Math.sin(r*2.6)})`; x.lineWidth=1.5; x.beginPath(); x.roundRect? x.roundRect(200-w/2,y-20,w,40,20) : x.rect(200-w/2,y-20,w,40); x.fill(); x.stroke();
  x.fillStyle=sweepFill(x,r,200-tw/2,200+tw/2); x.textAlign='center'; x.fillText('Strum to begin',200,y+7);
  // the gesture hint below it, with one arrow pointing the way
  const txt= (nudgeAt>0 || IOS)? 'Tap the strings to strum' : 'Swipe across the strings', hy=HY+153; x.font=`600 14px ${FONT}`; const sw=x.measureText(txt).width, aw= txt==='Swipe across the strings'? 26 : -8, pw=sw+aw+34, left=200-pw/2;
  x.fillStyle='rgba(8,11,16,0.7)'; x.beginPath(); x.roundRect? x.roundRect(left,hy-15,pw,30,15) : x.rect(left,hy-15,pw,30); x.fill();
  const tx0=left+16, f=sweepFill(x,r,tx0,tx0+sw+8+aw); x.fillStyle=f; x.strokeStyle=f; x.textAlign='left'; x.fillText(txt,tx0,hy+5);
  if(txt!=='Swipe across the strings'){ x.restore(); return; }
  const nud=(r%PER)/PER<GL? prog(r)*6 : 6*(1-restFade(r)), ax0=tx0+sw+8, ax1=ax0+aw-6+nud*0.6;
  x.lineWidth=2; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); x.moveTo(ax0,hy); x.lineTo(ax1,hy); x.moveTo(ax1-6,hy-5.5); x.lineTo(ax1,hy); x.lineTo(ax1-6,hy+5.5); x.stroke(); x.restore(); }

/* ---------------- sound ---------------- */
// The music plays through the app's own audio (legacy ctx()), so unlocking it here also turns "Phone sound" on.
// While the startup plays, the phone's silent mode is respected (iPhone "ambient"); the app's usual setting comes back after.
let ac=null, shared=false, src=null, gain=null, buf=null, wantSound=false, prevSession=null;
const SRC=(document.currentScript&&document.currentScript.src? document.currentScript.src.replace(/splash\.js.*$/,"") : "features/splash/")+"startup.mp3";
function playAt(off){ if(!ac||!buf||src||off>DUR-0.3) return; src=ac.createBufferSource(); src.buffer=buf; gain=ac.createGain(); src.connect(gain).connect(ac.destination);
  try{ gain.gain.setValueAtTime(0, ac.currentTime); gain.gain.linearRampToValueAtTime(1, ac.currentTime+0.06); }catch(e){} src.start(0, Math.min(off, buf.duration-0.05)); }
function initSound(){ if(!SND()) return; const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  try{ if(!window.APP_MUTED && typeof window.ctx==="function"){ ac=window.ctx(); shared=!!ac; } }catch(e){ ac=null; }
  if(!ac){ try{ ac=new AC(); }catch(e){ return; } }
  try{ if(navigator.audioSession){ prevSession=navigator.audioSession.type; navigator.audioSession.type="ambient"; } }catch(e){}
  wantSound=true;
  fetch(SRC).then(r=>r.arrayBuffer()).then(a=>new Promise((res,rej)=>ac.decodeAudioData(a,res,rej))).then(b=>{ buf=b; if(ac.state==="running" && !waiting && begunAt<0) playAt(animT()); }).catch(()=>{ wantSound=false; });
  try{ const p=ac.resume(); if(p&&p.then) p.catch(()=>{}); }catch(e){} }
const canHear=()=> wantSound && ac && ac.state==="running";
function endSound(){ try{ if(src) src.stop(); }catch(e){} try{ if(navigator.audioSession && prevSession!=null) navigator.audioSession.type=prevSession||"auto"; }catch(e){}
  if(!shared) setTimeout(()=>{ try{ ac&&ac.close(); }catch(e){} }, 200); try{ window.onSoundState&&window.onSoundState(); }catch(e){} }

/* ---------------- run ---------------- */
let done=false, skipAt=null, t0=0, waiting=false, waitStart=0, begunAt=-1, shift=0;
const now=()=>performance.now()/1000;
function animT(){ return waiting? WAIT_T : now()-t0-shift; }
function finish(){ if(done) return; done=true; el.remove(); off(); endSound(); removeEventListener("resize", size); }
function skip(){ if(skipAt!=null||done) return; skipAt=now(); el.style.transition="opacity .35s ease"; el.style.opacity="0";
  if(gain&&ac){ try{ gain.gain.setTargetAtTime(0, ac.currentTime, 0.08); }catch(e){} } setTimeout(finish, 380); }
function begin(){ if(!waiting) return; waiting=false; shift+=now()-waitStart; begunAt=now(); playAt(WAIT_T); }   // the touch is the strum: time and music run on from the soundhole
/* Phones allow sound only from a finished touch or a click; iPhones refuse it when the finger slid (a swipe).
   So the strum is taken when the finger lifts: if sound really starts, the animation and music go on together;
   if the phone refused (a swipe on iPhone), the strings shimmer and the hint asks for a tap instead. */
let tried=0, nudgeAt=-1;
function attempt(){ if(done) return;
  if(!waiting){ return; }
  if(!ac || !wantSound){ begin(); return; }
  try{ const b=ac.createBuffer(1,1,22050), s0=ac.createBufferSource(); s0.buffer=b; s0.connect(ac.destination); s0.start(0); }catch(e){}   // older iPhones need a sound started inside the touch
  if(ac.state==="running"){ begin(); return; }
  tried++; let ok=false;
  try{ const p=ac.resume(); if(p&&p.then) p.then(()=>{ if(ac.state==="running"){ ok=true; begin(); } }).catch(()=>{}); }catch(e){}
  setTimeout(()=>{ if(!ok && waiting){ if(ac.state==="running") begin(); else nudgeAt=now(); } }, 350); }
let downAt=0;
el.addEventListener("pointerdown", ()=>{ downAt=now(); if(!waiting && begunAt>0 && now()-begunAt>1.2) skip(); else if(!waiting && begunAt<0) skip(); });
el.addEventListener("touchend", attempt, {passive:true});
el.addEventListener("click", attempt);
el.addEventListener("pointerup", e=>{ if(e.pointerType==="mouse") attempt(); });
function loop(){ if(done) return; let t=animT();
  if(!waiting && begunAt<0 && t>=WAIT_T && wantSound && !canHear()){ waiting=true; waitStart=now(); t=WAIT_T; }
  if(t>=DUR){ finish(); return; }
  const r=waiting? now()-waitStart : 0, tt=waiting? WAIT_T+0.02*Math.sin(r*1.7) : t;
  const fs=performance.now(); frame(tt);
  if(waiting){ design(x); prompt(x, r, ease(cl(r/0.35))); }
  else if(begunAt>0 && now()-begunAt<0.3){ const d=now()-begunAt, fx=lerp(X0,X1,eio(d/0.3)); design(x); x.save(); x.globalAlpha=1-d/0.3; x.fillStyle=colAt(fx); x.shadowColor=x.fillStyle; x.shadowBlur=22; x.beginPath(); x.arc(fx,HY,10,0,7); x.fill(); x.restore(); }
  const cost=performance.now()-fs;
  // keep it smooth on slower phones: drop the glow, then every other particle
  if(++frames>8){ if(cost>30) slow++; else slow=Math.max(0,slow-1); if(slow>6){ if(glow) glow=false; else if(sparse===1) sparse=2; slow=0; } }
  // the app fades in underneath during the fly-through
  const h=eio(seg(t,FADE0+0.3,DUR)); if(skipAt==null) el.style.opacity=String(1-h);
  requestAnimationFrame(loop); }
root.classList.add("splash-on"); off();      // the overlay now covers the screen, so the plain cover can go
t0=now(); initSound(); requestAnimationFrame(loop);
window.__splash={ skip, frame, P, state:()=>({ac:ac&&ac.state, shared, playing:!!src, buf:!!buf, waiting, nudged:nudgeAt>0, t:animT(), glow, sparse}) };          // test hook
})();
