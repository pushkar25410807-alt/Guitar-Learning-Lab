/* Startup animation (optional feature, see feature.json).
   A soundhole of fine particles draws itself and is strummed, then melts and re-forms as an electric guitar,
   which is strummed again; the view flies into the guitar while the app fades in underneath. 6 seconds, every cold start.
   Soundtrack: startup.mp3 (original, made for this app). It plays by default and follows the phone's silent mode (iPhone:
   "ambient" audio session). Where the phone only allows sound after a touch (iPhone), the soundhole waits after drawing itself
   with a glowing pick in the middle of the strings ("Tap the pick to / Enter the world of guitar") while its dots twinkle; the tap is the first
   strum (the pick sweeps across the strings) and the music starts with it. Once playing, a tap skips.
   Settings has switches for the animation and its music.
   Removing this folder (and its name from features/enabled.json) removes the feature completely. */
(function(){
"use strict";
if(!window.App || !App.S) { document.documentElement.classList.add("splash-off"); return; }
const {h, S, card, h2row} = App;
const ON=()=>S.get("splashOn", true), SND=()=>S.get("splashSound", true), WEAVE=()=>S.get("splashWeave", true);
const root=document.documentElement;
const reduce=root.dataset.motion==="reduce" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const off=()=>root.classList.add("splash-off");          // drops the dark boot cover (splash.css)

/* settings: two switches */
try{ const st=App.screens.settings, sb=st.build;
  st.build=function(b,p,el){ sb.call(this,b,p,el);
    const sw=(key,label)=>{ const i=h("input",{type:"checkbox", class:"sw", "aria-label":label}); i.checked=S.get(key,true); i.onchange=()=>S.set(key,i.checked); return i; };
    const row=(text,inp)=>h("label",{class:"row2", style:"justify-content:space-between; flex-wrap:nowrap"}, h("span",{class:"p", style:"margin:0", text}), inp);
    b.appendChild(card(h2row("Startup"), row("Play the startup animation when the app opens.", sw("splashOn","Startup animation")), row("Play its music (silent while the phone is on silent).", sw("splashSound","Startup music")), row("Weave the amplifier grille cloth behind it (off: the plain dark background).", sw("splashWeave","Grille cloth background")))); };
}catch(e){}

// automated test browsers skip it (unless a test asks for it), so other tests are not covered for 6 s
const underTest=navigator.webdriver && !localStorage.getItem("splash-test");
if(!ON() || reduce || underTest || window.__famSwitched){ off(); return; }   // no startup animation right after switching between guitar and bass

/* ---------------- drawing ---------------- */
const W=390, H=844, DUR=6.5, FADE0=4.8,   /* the title holds 0.5 s longer before the fly-through */ GS=0.6, GD=1.5, GOFF=1.85, STRUMS=[3.7], TITLE=3.6;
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
/* the finished guitar on the screen: a little smaller than it is drawn above, and lower, so the headstock stays clear of the phone's status bar */
const GK=0.95, GY=y=>614+(y-601)*GK, GX=x=>200+(x-200)*GK, GC=GY(470);      // the body ends at 614, 44 above the title's capitals
P.forEach(p=>{ p.gx=GX(p.tx); p.gy=GY(p.ty); });
/* the soundhole is drawn by a share of the particles: three thin rings and six fine strings; the rest wait inside the hole */
const role2=i=>{ const r=rnd(i*2.31+0.7); return r<0.05?0 : r<0.10?1 : r<0.15?2 : r<0.27?3 : 4; };
const R2=P.map((_,i)=>role2(i));
const TW_SP=P.map((_,i)=>0.6+rnd(i+31)*1.4), TW_PH=P.map((_,i)=>rnd(i+37)*6.28);   // twinkle speed and phase per dot
function start(i,t){ const k=R2[i]; if(k<3){ const a=-Math.PI/2+rnd(i)*Math.PI*2, r=RINGS[k][0]+(rnd(i+2)-.5)*RINGS[k][2]*0.45; return [HX+Math.cos(a)*r, HY+Math.sin(a)*r]; }
  if(k===3){ const sidx=i%6, u=rnd(i+5), yy=HY-240+u*480; const dt=t-1.3-sidx*0.04, amp=dt>0?7*Math.exp(-dt*2.4)*Math.sin(Math.PI*u)*Math.sin(2*Math.PI*(8+sidx)*dt):0; return [HX-62+sidx*24.8+amp, yy]; }
  const a=rnd(i+7)*Math.PI*2, r=Math.sqrt(rnd(i+8))*80; return [HX+Math.cos(a)*r, HY+Math.sin(a)*r]; }
function vis(i,t,g){ const k=R2[i]; if(k===4) return cl(g*1.6); if(g>0.02) return 1; if(k<3){ return rnd(i)<ease(seg(t,0.05+k*0.15,0.85+k*0.15))? 1:0; } const u=rnd(i+5), sidx=i%6; return Math.abs(u-0.5)*2<ease(seg(t,0.55+sidx*0.05,1.05+sidx*0.05))? 1:0; }
function colr(i,t,p,g){ const k=R2[i]; if(k===4) return p.col; const c0= k<3? RINGS[k][1] : (t>1.3? SC[5-(i%6)] : '#cfd3da'); return g<=0? c0 : (g>=0.999? p.col : mix(c0,p.col,g)); }
function pos(i,t){ const p=P[i]; let [px,py]=start(i,t);
  const st=(p.role==='str'? 0.9+(p.ty-154)/362*0.35 : (p.role==='hw'?0.75:0.3+rnd(i+4)*0.25))*GS+GOFF+rnd(i+21)*0.5;
  const g=eio(seg(t,st,st+GD)); px=lerp(px,p.gx,g); py=lerp(py,p.gy,g);
  if(g<1){ px+=Math.sin(t*4+i)*0.35*(1-g); py+=Math.cos(t*3.3+i)*0.35*(1-g); }
  for(const s0 of STRUMS){ const d=t-s0; if(d>0&&d<1.2){ if(p.role==='str'){ px+=2.6*Math.exp(-d*2.5)*Math.sin(Math.PI*(p.ty-154)/362)*Math.sin(2*Math.PI*(9+p.s)*d); }
    else { const dist=Math.hypot(p.tx-200,p.ty-470)||1, w=d*380-dist; if(w>0&&w<40){ const k=Math.sin(w/40*Math.PI)*2.2; px+=(p.tx-200)/dist*k; py+=(p.ty-470)/dist*k; } } } }
  const h=eio(seg(t,FADE0,DUR)); if(h>0){ const s=1+h*h*7; px=200+(px-200)*s; py=GC+(py-GC)*s; }
  return [px,py,g,h]; }
function note(x,px,py,s,col,a,kind){ if(a<=0) return; x.save(); x.globalAlpha=a; x.fillStyle=col; x.strokeStyle=col; x.lineWidth=2*s;
  x.beginPath(); x.ellipse(px,py,6*s,4.4*s,-0.45,0,7); x.fill(); x.beginPath(); x.moveTo(px+5.4*s,py-1.5*s); x.lineTo(px+5.4*s,py-22*s); x.stroke();
  if(kind){ x.beginPath(); x.moveTo(px+5.4*s,py-22*s); x.quadraticCurveTo(px+14*s,py-16*s,px+12*s,py-8*s); x.stroke(); } x.restore(); }
function notes(x,t,t0,cx,cy){ for(let k=0;k<14;k++){ const nt=t-t0-k*0.06; if(nt>0&&nt<1.5){ const ang=-Math.PI/2+(rnd(k*5.3)-.5)*2.4, r=50+nt*200; note(x,cx+Math.cos(ang)*r*1.1, cy+Math.sin(ang)*r, 0.8+rnd(k)*0.6, SC[k%6], Math.min(1,nt*5)*(1-nt/1.5), k%2); } } }
const FONT=(getComputedStyle(document.body).fontFamily||'sans-serif');
function title(x,t){ const a=ease(seg(t,0,0.5)); if(a<=0) return; x.save(); x.globalAlpha=a; x.fillStyle=AMB; x.textAlign='center';   // gold, like the app headers
  x.font=`800 30px ${FONT}`; x.fillText('Guitar Learning Lab', W/2, 680+(1-a)*12);
  x.font=`600 13px ${FONT}`; x.fillStyle=MUT; try{ x.letterSpacing='3px'; }catch(e){} x.fillText('TUNE · PLAY · LEARN', W/2, 708+(1-a)*12); x.restore(); }
function zoomT(x,t){ const h=eio(seg(t,FADE0,DUR)); if(h>0){ const s=1+h*h*7; x.translate(200,GC); x.scale(s,s); x.translate(-200,-GC); } }

/* ---------------- the overlay ---------------- */
const el=document.createElement("div"); el.id="splash"; el.setAttribute("aria-hidden","true");
const cv=document.createElement("canvas"); el.appendChild(cv);
const credit=document.createElement("div"); credit.className="splash-credit";
credit.innerHTML='<div class="sc-l1"><span>Crafted by</span><canvas class="sc-sig"></canvas></div><div class="sc-l2">\u00A9 2026 Pushkar P Gijare</div>'; el.appendChild(credit);
document.body.appendChild(el);
const glowCv=document.createElement("canvas");
const x=cv.getContext("2d"), gx=glowCv.getContext("2d");
let dpr=1, k=1, ox=0, oy=0, VW=0, VH=0;
function size(){ dpr=Math.min(2, window.devicePixelRatio||1); VW=innerWidth; VH=innerHeight; cv.width=glowCv.width=Math.round(VW*dpr); cv.height=glowCv.height=Math.round(VH*dpr);
  k=Math.min(VW/W, VH/H); ox=(VW-W*k)/2; oy=(VH-H*k)/2; }
size(); addEventListener("resize", size);
let glow=('filter' in x), sparse=1, slow=0, frames=0;
const design=c=>c.setTransform(dpr*k,0,0,dpr*k,dpr*ox,dpr*oy);
// the amplifier grille cloth of the header, woven across the whole screen behind everything (a 6px basketweave)
let weavePat=null, weaveDpr=0;
function weave(){ if(weavePat && weaveDpr===dpr) return weavePat; weaveDpr=dpr;
  const n=Math.round(6*dpr), u=n/6, c=document.createElement("canvas"); c.width=c.height=n; const g=c.getContext("2d");
  [[0,0,1],[3,0,0],[0,3,0],[3,3,1]].forEach(([bx,by,hor])=>{ for(let k=0;k<3;k++){
    g.fillStyle="rgba(255,255,255,.096)"; if(hor) g.fillRect(bx*u,(by+k)*u,3*u,.55*u); else g.fillRect((bx+k)*u,by*u,.55*u,3*u);
    g.fillStyle="rgba(0,0,0,.30)"; if(hor) g.fillRect(bx*u,(by+k+.55)*u,3*u,.45*u); else g.fillRect((bx+k+.55)*u,by*u,.45*u,3*u); } });
  weavePat=x.createPattern(c,"repeat"); return weavePat; }
function frame(t){
  x.setTransform(1,0,0,1,0,0); const g0=x.createRadialGradient(cv.width/2,cv.height*0.45,20,cv.width/2,cv.height*0.47,Math.max(cv.width,cv.height)*0.8);
  g0.addColorStop(0,'#151b26'); g0.addColorStop(1,'#05070a'); x.fillStyle=g0; x.fillRect(0,0,cv.width,cv.height);
  if(WEAVE()){ const pt=weave(); if(pt){ x.fillStyle=pt; x.fillRect(0,0,cv.width,cv.height); } }
  design(x);
  // the dark of the soundhole and its ripples
  x.save(); zoomT(x,t); const ha=ease(seg(t,0.3,0.9))*(1-ease(seg(t,1.8,2.6))); if(ha>0){ x.globalAlpha=ha; x.fillStyle='#020305'; x.beginPath(); x.arc(HX,HY,88,0,7); x.fill(); x.globalAlpha=1; }
  [1.3,1.55,1.8].forEach((p0,kk)=>{ const d=t-p0; if(d>0&&d<1.5){ x.strokeStyle=SC[(kk*2+1)%6]; x.globalAlpha=0.55*(1-d/1.5); x.lineWidth=2; x.beginPath(); x.arc(HX,HY,120+d*260,0,7); x.stroke(); } }); x.restore();
  // particles: into the glow canvas, then blurred underneath and drawn sharp on top
  gx.setTransform(1,0,0,1,0,0); gx.clearRect(0,0,glowCv.width,glowCv.height); design(gx); gx.globalCompositeOperation='lighter';
  const fin=ease(seg(t,0,0.35));
  for(let i=0;i<P.length;i+=sparse){ const p=P[i]; const [px,py,g,h]=pos(i,t); const tw=0.75+0.25*Math.sin(t*7+i*1.3);
    // while the pick waits, the soundhole and string dots rest a little dimmer and now and then flare softly, each on its own
    const wv=(waiting && g<0.05 && R2[i]<4)? Math.pow(Math.max(0,Math.sin((now()-waitStart)*TW_SP[i]+TW_PH[i])),14) : 0;
    let a=(g<0.05? (waiting? 0.5+0.5*wv : 1.0) : 0.25+0.75*g)*fin*(waiting&&g<0.05? 1 : tw)*(p.role==='guard'?0.55:1)*vis(i,t,g)*(1-h*0.7); if(a<=0.01) continue;
    let flash=1; for(const s0 of STRUMS){ if(p.role==='hw' && t>s0 && t<s0+0.65) flash=Math.max(flash,1+1.5*Math.exp(-(t-s0)*4)); }
    const r=(1+wv*0.9)*(p.role==='str'? 0.65 : 0.55+0.45*p.z)*(1-(1-g)*0.15)*(1+h*3);
    gx.globalAlpha=cl(a*flash); gx.fillStyle=colr(i,t,p,g); gx.fillRect(px-r,py-r,r*2,r*2); }
  x.setTransform(1,0,0,1,0,0);
  if(glow){ x.save(); x.globalCompositeOperation='lighter'; x.filter=`blur(${Math.round(6*dpr*k)}px)`; x.globalAlpha=0.55; x.drawImage(glowCv,0,0); x.restore(); }
  x.drawImage(glowCv,0,0);
  design(x); x.save(); zoomT(x,t); notes(x,t,1.35,HX,HY-40); x.restore(); STRUMS.forEach(s0=>notes(x,t,s0+0.05,200,GC-20)); title(x,t-TITLE);
}

/* ---------------- "Strum to begin" (only where sound needs a touch first) ---------------- */
const WAIT_T=1.24;                                       // the soundhole is complete at 1.24 s of animation time
const SLOW=1.3;                                          // the opening runs this much slower on the clock: the soundhole at 1.6 s, the pick in place at 2.5 s
const STRX=i=>HX-62+i*24.8, X0=STRX(0)-34, X1=STRX(5)+34;
const colAt=fx=>{ const f=cl((fx-STRX(0))/(STRX(5)-STRX(0)))*5; const i=Math.min(4,Math.floor(f)); return mix(SC[5-i],SC[4-i],f-i); };
const PICK=new Path2D('M0 -60 C60 -60 62 20 0 70 C-62 20 -60 -60 0 -60 Z');
let nudgeAt=-1;
function pickAt(x,px,py,rot,glowAmt,alpha){ x.save(); x.globalAlpha=alpha; x.translate(px,py); x.rotate(rot); x.scale(0.5,0.5);
  const gr=x.createLinearGradient(-60,-60,60,70); gr.addColorStop(0,'#F6C56A'); gr.addColorStop(0.5,'#F2B24D'); gr.addColorStop(1,'#C2702A');
  x.fillStyle=gr; x.shadowColor='#F2B24D'; x.shadowBlur=30*glowAmt; x.fill(PICK); x.shadowBlur=0; x.globalAlpha=alpha*0.35; x.fillStyle='#fff'; x.beginPath(); x.ellipse(-18,-24,10,22,-0.5,0,7); x.fill(); x.restore(); }
function prompt(x,r,a){ x.save(); x.globalAlpha=a; const pk=cl(r/0.9), pa=ease(pk), ps=lerp(0.6,1,1-Math.pow(1-pk,4)), ha=ease(cl((r-0.35)/0.8));
  // a pick rests on the strings in the middle of the soundhole, rocking gently, with a soft halo; a refused touch makes it hop
  const hop=nudgeAt>0? Math.max(0,1-(now()-nudgeAt)/0.5) : 0, bounce=Math.sin(hop*Math.PI*3)*hop*8;
  x.save(); x.translate(HX,HY-bounce); x.scale(ps,ps); x.translate(-HX,-(HY-bounce)); pickAt(x,HX,HY-bounce,-0.4+Math.sin(r*2.2)*0.18*pa-(1-pa)*0.45,(0.7+0.3*Math.sin(r*3))*pa,pa); x.restore();
  x.strokeStyle='#F2B24D'; x.globalAlpha=ha*(0.3+0.25*Math.sin(r*3)); x.lineWidth=1.5; x.beginPath(); x.arc(HX,HY,lerp(22,46,ha)+5*Math.sin(r*3)*ha+hop*10,0,7); x.stroke();
  // two lines above the soundhole: the instruction, then the promise, which shimmers slowly through the string colours
  x.globalAlpha=a; x.textAlign='center'; x.shadowBlur=0;     // no shadow: it darkened the string dots behind the words into a band
  const yb=promptBase(x); x.font=`700 19px ${FONT}`; x.fillStyle='#C3CAD6'; x.fillText('Tap the pick to',200,yb-32);
  x.font=`800 25px ${FONT}`; const L2='Enter the world of guitar', tw=x.measureText(L2).width, g=x.createLinearGradient(200-tw/2,0,200+tw/2,0), off=(r*0.2)%1;
  for(let k=0;k<=10;k++){ const q=k/10; g.addColorStop(q, mix('#F6F7F9', colAt(lerp(X0,X1,((q-off)%1+1)%1)), 0.6)); }
  x.fillStyle=g; x.fillText(L2,200,yb); x.restore(); }
// the two lines sit above the strings with the same gap as the credit has below them
const STR_TOP=HY-240, STR_BOT=HY+240; let pbKey="", pbVal=HY-168;
// (on tall phones the credit's place is worked out with the usual 34 px home bar: right after launch an iPhone may still report 0 for it, which put the lines 34 px too high)
function promptBase(c){ const top=VH/VW>2? VH-34-18-credit.offsetHeight : credit.getBoundingClientRect().top, key=VW+"x"+VH+"x"+Math.round(top); if(key===pbKey) return pbVal; pbKey=key;
  const ct=(top-oy)/k, gap=Math.max(14, ct-STR_BOT);
  c.save(); c.font=`800 25px ${FONT}`; const d=c.measureText('Enter the world of guitar').actualBoundingBoxDescent||6; c.restore();
  pbVal=STR_TOP-gap-d; return pbVal; }
function strumFx(x,d){ if(d<0||d>0.5) return;      // after the tap: the pick sweeps across the strings with a colour trail
  const fade=1-cl((d-0.32)/0.18), u=eio(cl(d/0.32)), fx=lerp(X0,X1,u);
  for(let k=10;k>=0;k--){ const tx=lerp(X0,X1,eio(cl((d-k*0.012)/0.32))); x.save(); x.globalAlpha=(1-k/11)*0.7*fade; x.fillStyle=colAt(tx); x.beginPath(); x.arc(tx,HY,9*(1-k/14),0,7); x.fill(); x.restore(); }
  if(d<0.35) pickAt(x,fx,HY+Math.sin(u*Math.PI)*-8,-0.4+u*0.8,0.8,1-cl((d-0.25)/0.1)); }


/* ---------------- the signature: a brush writes it in, then its colours drift like "Enter the world of guitar" ----------------
   Times are seconds since the screen opened, on the real clock, so it also finishes while the screen waits for the tap. */
const SIG={"box":[-215,-922,6052,1626],"w1":"M709 -610Q709 -575 697 -538Q684 -502 663 -467Q641 -431 612 -398Q583 -366 551 -338Q519 -310 484 -288Q450 -267 417 -254Q412 -262 404 -273Q396 -284 386 -296Q377 -308 367 -320Q358 -332 349 -342Q419 -369 474 -407Q530 -444 569 -486Q607 -527 628 -569Q649 -611 649 -648Q649 -653 647 -658Q646 -664 643 -667Q639 -671 634 -673Q628 -675 620 -673Q597 -668 570 -655Q542 -642 511 -622Q481 -602 448 -576Q415 -550 381 -521Q363 -464 340 -401Q316 -337 289 -275Q262 -212 232 -153Q202 -94 171 -45Q140 4 109 40Q78 76 49 92Q42 96 31 99Q21 103 5 104Q-1 104 -9 99Q-17 94 -25 85Q-34 77 -42 67Q-50 57 -57 47Q-64 38 -69 31Q-74 23 -75 21Q-79 14 -79 4Q-80 -6 -77 -16Q-67 -49 -50 -88Q-32 -127 -9 -170Q15 -212 44 -258Q73 -303 107 -347Q140 -392 177 -436Q214 -479 253 -519Q278 -596 294 -666Q310 -735 313 -786Q333 -778 350 -766Q368 -754 382 -741Q396 -728 407 -714Q417 -701 424 -691Q423 -683 421 -674Q420 -666 417 -656Q467 -688 514 -705Q562 -723 607 -723Q616 -723 627 -717Q638 -711 649 -702Q661 -692 671 -681Q682 -669 690 -657Q698 -645 703 -635Q708 -624 709 -617ZM2 4Q13 4 32 -21Q51 -46 75 -89Q99 -132 125 -189Q151 -246 177 -310Q139 -264 106 -219Q73 -174 49 -134Q24 -94 11 -60Q-3 -26 -3 -2Q-3 4 2 4ZM866 -43Q866 -40 869 -40Q874 -40 885 -46Q896 -53 911 -62Q925 -72 940 -84Q956 -97 970 -108Q984 -120 996 -129Q1007 -139 1013 -144Q1017 -140 1024 -133Q1030 -126 1035 -120Q1024 -109 1008 -94Q992 -79 972 -63Q953 -46 932 -31Q911 -15 892 -2Q872 10 855 18Q838 26 827 26Q819 26 808 21Q798 16 789 8Q780 0 774 -10Q768 -20 768 -29Q768 -37 774 -59Q780 -81 788 -110Q766 -80 745 -57Q724 -35 706 -19Q689 -2 676 8Q662 18 656 22Q652 24 647 26Q641 27 637 27Q628 27 617 21Q605 16 596 7Q586 -1 580 -11Q573 -21 573 -31Q573 -42 580 -66Q587 -91 599 -126Q611 -161 627 -204Q643 -247 662 -294Q663 -296 664 -296Q664 -296 666 -296Q676 -294 692 -288Q708 -282 723 -275Q739 -268 750 -261Q761 -254 761 -252Q760 -249 754 -236Q747 -223 739 -205Q731 -188 722 -167Q713 -146 706 -127Q698 -108 693 -93Q688 -77 688 -70Q688 -68 690 -68Q694 -68 707 -78Q721 -89 740 -111Q759 -134 784 -169Q808 -205 834 -254L848 -293Q849 -297 854 -297Q858 -297 869 -290Q881 -284 894 -275Q907 -267 917 -258Q927 -250 928 -246Q928 -245 928 -241Q927 -237 926 -235Q921 -222 915 -204Q909 -186 902 -167Q895 -147 889 -128Q883 -108 878 -92Q872 -75 869 -62Q866 -49 866 -43ZM1018 -135Q1029 -146 1043 -159Q1058 -173 1072 -189Q1087 -205 1099 -224Q1112 -242 1119 -264Q1121 -275 1125 -287Q1129 -300 1134 -310Q1139 -320 1144 -327Q1149 -334 1153 -334Q1159 -331 1171 -321Q1182 -312 1194 -301Q1206 -290 1215 -281Q1224 -272 1224 -270Q1218 -248 1218 -229Q1218 -211 1221 -194Q1224 -176 1227 -156Q1230 -137 1230 -111Q1230 -95 1225 -75Q1220 -55 1207 -39Q1232 -53 1257 -72Q1281 -90 1300 -106Q1322 -125 1343 -144L1365 -120Q1349 -105 1330 -88Q1311 -71 1291 -54Q1271 -38 1250 -22Q1229 -7 1208 4Q1188 16 1169 23Q1150 30 1133 30Q1119 30 1102 23Q1085 16 1070 6Q1054 -3 1043 -14Q1032 -25 1030 -32Q1030 -33 1032 -36Q1034 -40 1037 -43Q1039 -46 1042 -49Q1045 -52 1046 -52Q1049 -52 1058 -47Q1067 -43 1087 -43Q1098 -43 1106 -49Q1114 -55 1120 -64Q1125 -74 1128 -87Q1130 -100 1130 -114Q1130 -134 1128 -154Q1126 -173 1124 -191Q1115 -181 1105 -170Q1094 -160 1083 -149Q1072 -139 1061 -129Q1050 -119 1041 -111L1018 -135ZM1630 -41Q1637 -41 1649 -47Q1662 -54 1677 -63Q1691 -73 1707 -85Q1723 -97 1737 -109Q1752 -120 1763 -130Q1774 -139 1780 -144Q1784 -140 1790 -133Q1796 -126 1802 -120Q1791 -109 1775 -94Q1759 -80 1740 -64Q1722 -48 1702 -33Q1682 -18 1663 -6Q1644 6 1627 14Q1610 21 1599 21Q1590 21 1577 16Q1565 12 1554 5Q1542 -2 1534 -11Q1526 -20 1526 -28Q1526 -49 1534 -77Q1541 -104 1551 -134Q1561 -163 1573 -192Q1584 -220 1594 -243Q1590 -242 1579 -232Q1567 -222 1552 -205Q1536 -188 1517 -165Q1498 -141 1480 -112Q1462 -83 1445 -49Q1428 -15 1417 23Q1416 28 1413 31Q1410 33 1404 33Q1399 33 1390 29Q1381 24 1371 18Q1360 12 1351 5Q1341 -1 1335 -7Q1332 -10 1330 -13Q1328 -16 1328 -22Q1328 -54 1339 -101Q1350 -148 1368 -203Q1387 -258 1412 -318Q1438 -377 1466 -435Q1495 -493 1526 -545Q1557 -597 1587 -636Q1617 -676 1644 -700Q1672 -725 1695 -726Q1706 -723 1718 -715Q1729 -708 1739 -699Q1750 -690 1758 -682Q1766 -674 1770 -668Q1773 -664 1774 -659Q1775 -653 1775 -651Q1775 -633 1765 -607Q1755 -582 1738 -549Q1720 -517 1695 -480Q1670 -443 1639 -405Q1609 -366 1574 -326Q1538 -287 1500 -250Q1490 -223 1482 -198Q1508 -226 1530 -244Q1552 -263 1569 -274Q1587 -285 1598 -289Q1610 -294 1617 -294Q1621 -294 1632 -288Q1644 -283 1656 -275Q1668 -267 1678 -259Q1689 -250 1691 -245Q1692 -243 1691 -239Q1690 -234 1689 -232Q1685 -219 1679 -201Q1672 -184 1665 -165Q1658 -146 1651 -126Q1645 -106 1639 -90Q1634 -74 1630 -61Q1627 -49 1627 -44Q1627 -41 1630 -41ZM1587 -461Q1575 -436 1564 -411Q1553 -387 1543 -362Q1576 -404 1607 -447Q1637 -490 1661 -530Q1686 -570 1700 -604Q1715 -637 1715 -660Q1715 -671 1711 -671Q1705 -671 1693 -655Q1681 -639 1665 -611Q1648 -583 1628 -545Q1608 -506 1587 -461ZM2061 -49Q2069 -49 2081 -55Q2093 -61 2107 -70Q2121 -79 2136 -90Q2151 -101 2164 -112Q2178 -123 2188 -132Q2199 -141 2205 -146Q2209 -142 2216 -135Q2222 -128 2227 -122Q2216 -111 2200 -96Q2184 -81 2165 -64Q2146 -48 2126 -32Q2106 -16 2087 -3Q2067 9 2051 17Q2034 25 2023 25Q2004 25 1988 17Q1973 10 1961 -2Q1948 -14 1937 -30Q1927 -45 1917 -61Q1909 -50 1901 -37Q1892 -24 1885 -13Q1877 -1 1872 8Q1868 17 1866 19Q1865 22 1863 24Q1861 26 1857 26Q1850 26 1840 20Q1830 15 1819 5Q1809 -4 1799 -15Q1789 -26 1782 -37Q1778 -42 1777 -49Q1776 -56 1776 -66Q1776 -98 1784 -139Q1791 -179 1806 -224Q1820 -269 1840 -316Q1859 -364 1883 -410Q1907 -457 1935 -501Q1963 -546 1993 -584Q2022 -623 2054 -654Q2085 -685 2117 -704Q2122 -707 2126 -708Q2130 -709 2133 -709Q2139 -709 2149 -702Q2160 -696 2172 -687Q2184 -677 2195 -668Q2205 -659 2210 -653Q2213 -648 2213 -640Q2213 -608 2191 -560Q2170 -512 2131 -454Q2092 -396 2036 -331Q1981 -266 1913 -201Q1906 -176 1899 -151Q1892 -126 1886 -102Q1932 -167 1967 -206Q2003 -244 2028 -264Q2054 -284 2070 -289Q2085 -295 2092 -295Q2098 -295 2106 -289Q2114 -283 2121 -275Q2128 -267 2134 -259Q2140 -251 2142 -248Q2143 -243 2132 -228Q2121 -213 2102 -194Q2083 -174 2057 -153Q2031 -131 2000 -112Q2016 -90 2027 -77Q2038 -64 2046 -58Q2055 -51 2061 -49ZM2009 -443Q1994 -414 1979 -378Q1963 -342 1948 -302Q2002 -364 2041 -417Q2079 -469 2104 -512Q2128 -555 2140 -587Q2151 -620 2151 -642Q2151 -644 2151 -645Q2150 -647 2148 -647Q2142 -647 2129 -633Q2116 -620 2097 -593Q2079 -567 2056 -529Q2033 -491 2009 -443ZM2491 -43Q2491 -40 2494 -40Q2498 -40 2509 -46Q2519 -53 2532 -62Q2545 -72 2560 -84Q2575 -97 2589 -108Q2602 -120 2613 -130Q2624 -140 2630 -145Q2635 -141 2641 -133Q2648 -126 2653 -120Q2641 -109 2625 -94Q2609 -79 2590 -62Q2571 -45 2551 -29Q2531 -13 2512 0Q2493 13 2476 21Q2459 29 2446 29Q2437 29 2427 25Q2416 22 2408 16Q2399 10 2393 1Q2387 -7 2387 -17Q2387 -21 2387 -27Q2387 -32 2388 -41Q2388 -50 2391 -63Q2394 -76 2400 -95Q2384 -78 2362 -60Q2341 -41 2317 -24Q2293 -8 2269 6Q2244 19 2224 26Q2221 27 2220 27Q2219 27 2217 27Q2212 27 2204 22Q2196 17 2188 9Q2180 1 2175 -9Q2169 -20 2169 -30Q2169 -33 2172 -49Q2175 -66 2186 -92Q2197 -117 2219 -149Q2240 -181 2277 -215Q2296 -232 2318 -247Q2337 -260 2361 -273Q2385 -286 2411 -294Q2412 -294 2413 -294Q2413 -295 2415 -294Q2421 -292 2429 -288Q2437 -284 2445 -279Q2453 -274 2459 -270Q2465 -265 2467 -262Q2468 -261 2467 -261L2466 -260Q2444 -248 2425 -234Q2405 -219 2390 -207Q2372 -191 2357 -177Q2322 -142 2308 -116Q2294 -90 2294 -79Q2294 -71 2301 -71Q2308 -71 2318 -76Q2329 -82 2342 -92Q2355 -101 2371 -114Q2387 -127 2404 -141Q2419 -153 2433 -167Q2446 -179 2459 -194Q2472 -209 2481 -225Q2481 -226 2482 -226Q2482 -227 2483 -226Q2489 -222 2495 -213Q2502 -204 2508 -193Q2514 -183 2518 -173Q2522 -163 2522 -157Q2511 -134 2505 -115Q2499 -97 2496 -83Q2492 -68 2492 -58Q2491 -48 2491 -43ZM2865 -202Q2859 -183 2850 -159Q2840 -134 2831 -111Q2822 -87 2816 -68Q2810 -49 2810 -41Q2810 -38 2813 -38Q2819 -38 2829 -44Q2840 -51 2854 -61Q2868 -71 2883 -83Q2898 -96 2912 -108Q2926 -120 2937 -129Q2948 -139 2954 -144Q2959 -140 2965 -133Q2971 -126 2976 -120Q2965 -109 2949 -94Q2933 -79 2914 -62Q2896 -46 2875 -30Q2855 -14 2836 -1Q2817 11 2800 19Q2783 27 2772 27Q2765 27 2754 22Q2742 17 2732 9Q2722 1 2715 -8Q2707 -17 2707 -26Q2715 -59 2722 -83Q2729 -107 2736 -125Q2742 -142 2747 -153Q2752 -164 2754 -169Q2748 -171 2743 -174Q2737 -177 2732 -180Q2724 -172 2715 -163Q2705 -153 2695 -144Q2686 -135 2676 -126Q2666 -117 2658 -110L2635 -134Q2648 -146 2665 -163Q2683 -181 2700 -198Q2688 -206 2678 -212Q2669 -219 2662 -224Q2653 -230 2647 -235Q2644 -236 2644 -241Q2644 -247 2648 -257Q2652 -267 2659 -278Q2665 -290 2673 -302Q2680 -313 2687 -323Q2694 -333 2699 -339Q2704 -345 2705 -345Q2706 -345 2712 -343Q2717 -340 2724 -337Q2730 -334 2736 -330Q2741 -326 2742 -323Q2743 -321 2743 -313Q2744 -305 2744 -294Q2763 -284 2783 -272Q2803 -259 2820 -248Q2840 -235 2857 -222Q2863 -218 2865 -212Q2867 -207 2865 -202Z","w2":"M3878 -262Q3875 -259 3864 -237Q3854 -215 3840 -180Q3825 -146 3809 -100Q3792 -55 3776 -4Q3760 46 3746 100Q3733 153 3724 203Q3711 207 3694 211Q3677 215 3661 218Q3644 222 3631 224Q3617 226 3611 226Q3619 188 3628 154Q3636 120 3647 88Q3657 55 3669 23Q3682 -8 3698 -42Q3680 -18 3659 4Q3638 27 3617 44Q3595 62 3573 73Q3550 83 3528 83Q3513 83 3495 75Q3476 66 3457 52Q3438 38 3420 18Q3402 -2 3388 -25Q3374 -48 3365 -73Q3357 -99 3357 -124Q3357 -166 3368 -216Q3380 -266 3401 -318Q3422 -371 3452 -425Q3482 -478 3517 -527Q3553 -577 3594 -619Q3634 -662 3678 -694Q3722 -726 3768 -744Q3813 -762 3859 -762Q3876 -762 3892 -755Q3908 -747 3923 -736Q3937 -724 3949 -710Q3961 -697 3969 -685Q3979 -671 3987 -652Q3995 -634 3995 -615Q3995 -584 3986 -549Q3976 -515 3960 -480Q3943 -446 3921 -414Q3898 -382 3872 -357L3786 -437Q3801 -452 3821 -476Q3842 -500 3861 -530Q3879 -560 3892 -594Q3905 -628 3905 -663Q3905 -669 3905 -676Q3904 -684 3902 -690Q3899 -696 3893 -701Q3888 -705 3878 -705Q3850 -705 3818 -685Q3785 -664 3751 -629Q3716 -594 3682 -548Q3647 -501 3614 -449Q3582 -396 3554 -342Q3526 -287 3505 -235Q3485 -183 3473 -138Q3461 -92 3461 -59Q3461 -28 3468 -15Q3476 -2 3489 -2Q3506 -2 3527 -13Q3548 -24 3571 -42Q3593 -60 3616 -82Q3639 -104 3659 -127Q3678 -149 3694 -170Q3710 -191 3719 -206Q3728 -220 3735 -235Q3741 -250 3749 -266Q3768 -266 3784 -266Q3799 -265 3815 -264Q3830 -264 3845 -263Q3861 -263 3878 -262ZM3979 27Q3972 27 3960 22Q3949 17 3939 9Q3929 1 3921 -8Q3914 -17 3914 -26Q3919 -47 3927 -75Q3936 -103 3945 -132Q3955 -161 3965 -188Q3976 -216 3984 -237Q3993 -259 3999 -272Q4005 -285 4007 -285Q4010 -285 4022 -279Q4034 -272 4047 -263Q4060 -254 4070 -244Q4080 -234 4080 -227Q4080 -226 4080 -223Q4079 -221 4078 -218Q4074 -206 4068 -189Q4062 -172 4055 -155Q4048 -137 4042 -119Q4035 -101 4029 -85Q4024 -70 4021 -58Q4017 -46 4017 -41Q4017 -38 4020 -38Q4025 -38 4036 -44Q4047 -51 4061 -61Q4075 -71 4090 -83Q4105 -96 4119 -108Q4133 -120 4144 -129Q4155 -139 4161 -144Q4166 -140 4172 -133Q4178 -126 4183 -120Q4172 -109 4156 -94Q4140 -79 4121 -62Q4103 -46 4082 -30Q4062 -14 4043 -1Q4024 11 4007 19Q3991 27 3979 27ZM4172 -434Q4172 -432 4169 -425Q4166 -417 4161 -407Q4157 -397 4151 -386Q4146 -375 4140 -366Q4135 -356 4130 -350Q4125 -344 4122 -344Q4113 -345 4101 -350Q4088 -354 4077 -361Q4065 -367 4057 -373Q4049 -378 4049 -381Q4049 -391 4055 -407Q4061 -424 4069 -439Q4077 -455 4085 -466Q4093 -477 4097 -477Q4106 -477 4119 -471Q4131 -466 4143 -458Q4155 -451 4164 -444Q4172 -437 4172 -434ZM4454 -120Q4410 -90 4363 -61Q4317 -31 4271 -2Q4263 23 4253 52Q4243 80 4226 117Q4205 166 4176 207Q4147 249 4116 279Q4085 309 4055 326Q4024 343 4000 343Q3993 343 3982 335Q3972 327 3962 316Q3952 305 3946 293Q3939 281 3939 274Q3939 245 3956 215Q3973 185 4002 154Q4031 124 4071 92Q4111 61 4158 28Q4171 -8 4183 -46Q4195 -83 4206 -119Q4217 -155 4227 -187Q4236 -219 4244 -243Q4251 -267 4256 -281Q4261 -295 4262 -295Q4265 -295 4277 -288Q4290 -280 4303 -270Q4317 -260 4328 -250Q4338 -240 4338 -235Q4338 -232 4338 -230Q4337 -229 4336 -226Q4327 -197 4319 -172Q4312 -148 4306 -127Q4300 -106 4295 -89Q4290 -71 4286 -55Q4323 -78 4359 -100Q4396 -123 4432 -146ZM4415 -434Q4415 -432 4412 -425Q4409 -417 4404 -407Q4400 -397 4394 -386Q4389 -375 4383 -366Q4378 -356 4373 -350Q4368 -344 4365 -344Q4356 -345 4344 -350Q4331 -354 4320 -361Q4308 -367 4300 -373Q4292 -378 4292 -381Q4292 -392 4298 -408Q4304 -425 4312 -440Q4320 -455 4328 -466Q4336 -477 4340 -477Q4349 -477 4362 -471Q4374 -466 4386 -458Q4398 -451 4407 -444Q4415 -437 4415 -434ZM4116 134Q4121 124 4125 113Q4130 103 4135 91Q4103 114 4078 138Q4052 162 4033 186Q4014 210 4004 234Q3993 258 3993 283Q3993 290 3998 290Q4007 290 4022 276Q4037 262 4054 240Q4070 217 4087 189Q4103 162 4116 134ZM4717 -43Q4717 -40 4720 -40Q4724 -40 4735 -46Q4745 -53 4758 -62Q4771 -72 4786 -84Q4801 -97 4815 -108Q4828 -120 4839 -130Q4850 -140 4856 -145Q4861 -141 4867 -133Q4874 -126 4879 -120Q4867 -109 4851 -94Q4835 -79 4816 -62Q4797 -45 4777 -29Q4757 -13 4738 0Q4719 13 4702 21Q4685 29 4672 29Q4663 29 4653 25Q4642 22 4634 16Q4625 10 4619 1Q4613 -7 4613 -17Q4613 -21 4613 -27Q4613 -32 4613 -41Q4614 -50 4617 -63Q4620 -76 4626 -95Q4610 -78 4588 -60Q4567 -41 4543 -24Q4519 -8 4495 6Q4470 19 4450 26Q4447 27 4446 27Q4445 27 4443 27Q4438 27 4430 22Q4422 17 4414 9Q4406 1 4401 -9Q4395 -20 4395 -30Q4395 -33 4398 -49Q4401 -66 4412 -92Q4423 -117 4445 -149Q4466 -181 4503 -215Q4522 -232 4544 -247Q4563 -260 4587 -273Q4611 -286 4637 -294Q4638 -294 4639 -294Q4639 -295 4641 -294Q4647 -292 4655 -288Q4663 -284 4671 -279Q4679 -274 4685 -270Q4691 -265 4693 -262Q4694 -261 4693 -261L4692 -260Q4670 -248 4651 -234Q4631 -219 4616 -207Q4598 -191 4583 -177Q4548 -142 4534 -116Q4520 -90 4520 -79Q4520 -71 4527 -71Q4534 -71 4544 -76Q4555 -82 4568 -92Q4581 -101 4597 -114Q4613 -127 4630 -141Q4645 -153 4659 -167Q4672 -179 4685 -194Q4698 -209 4707 -225Q4707 -226 4708 -226Q4708 -227 4709 -226Q4715 -222 4721 -213Q4728 -204 4734 -193Q4740 -183 4744 -173Q4748 -163 4748 -157Q4737 -134 4731 -115Q4725 -97 4722 -83Q4718 -68 4718 -58Q4717 -48 4717 -43ZM5091 -202Q5085 -183 5076 -159Q5066 -134 5057 -111Q5048 -87 5042 -68Q5036 -49 5036 -41Q5036 -38 5039 -38Q5045 -38 5055 -44Q5066 -51 5080 -61Q5094 -71 5109 -83Q5124 -96 5138 -108Q5152 -120 5163 -129Q5174 -139 5180 -144Q5185 -140 5191 -133Q5197 -126 5202 -120Q5191 -109 5175 -94Q5159 -79 5140 -62Q5122 -46 5101 -30Q5081 -14 5062 -1Q5043 11 5026 19Q5009 27 4998 27Q4991 27 4980 22Q4968 17 4958 9Q4948 1 4941 -8Q4933 -17 4933 -26Q4941 -59 4948 -83Q4955 -107 4962 -125Q4968 -142 4973 -153Q4978 -164 4980 -169Q4974 -171 4969 -174Q4963 -177 4958 -180Q4950 -172 4941 -163Q4931 -153 4921 -144Q4912 -135 4902 -126Q4892 -117 4884 -110L4861 -134Q4874 -146 4891 -163Q4909 -181 4926 -198Q4914 -206 4904 -212Q4895 -219 4888 -224Q4879 -230 4873 -235Q4870 -236 4870 -241Q4870 -247 4874 -257Q4878 -267 4885 -278Q4891 -290 4899 -302Q4906 -313 4913 -323Q4920 -333 4925 -339Q4930 -345 4931 -345Q4932 -345 4938 -343Q4943 -340 4950 -337Q4956 -334 4962 -330Q4967 -326 4968 -323Q4969 -321 4969 -313Q4970 -305 4970 -294Q4989 -284 5009 -272Q5029 -259 5046 -248Q5066 -235 5083 -222Q5089 -218 5091 -212Q5093 -207 5091 -202ZM5533 -120Q5488 -76 5448 -46Q5409 -17 5372 1Q5336 20 5303 27Q5270 35 5239 35Q5226 35 5210 25Q5194 16 5180 2Q5166 -12 5157 -27Q5147 -42 5147 -53Q5147 -93 5158 -127Q5169 -160 5187 -187Q5206 -214 5229 -234Q5252 -255 5277 -269Q5302 -282 5327 -289Q5352 -296 5373 -296Q5388 -296 5403 -287Q5418 -278 5430 -266Q5442 -253 5450 -239Q5457 -225 5457 -215Q5457 -198 5444 -181Q5430 -164 5404 -146Q5379 -127 5343 -109Q5308 -90 5265 -71Q5263 -59 5263 -48Q5263 -33 5270 -27Q5276 -22 5294 -22Q5327 -22 5355 -33Q5384 -43 5410 -61Q5436 -78 5461 -100Q5485 -122 5509 -144ZM5361 -242Q5352 -242 5340 -232Q5328 -221 5316 -204Q5305 -187 5294 -165Q5283 -143 5275 -119Q5293 -130 5311 -144Q5328 -157 5342 -171Q5355 -186 5364 -201Q5372 -216 5372 -231Q5372 -235 5369 -239Q5367 -242 5361 -242Z","sw":"M145,365 C1885,467 3849,252 5702,117 C3849,309 1885,535 145,365 Z","x":[-79,2976,3357,5533]};
const SIG_IN=0.3, SIG_W1=[0.3,0.95], SIG_W2=[1.03,1.75], SIG_SW=[1.75,2.1], SIG_DONE=2.1;
const COPY_AFTER=true;   // the (c) line fades in once the signature is finished (false: together with "Crafted by")
const sigCv=credit.querySelector(".sc-sig"), sx=sigCv.getContext("2d"), l1=credit.querySelector(".sc-l1 span"), l2=credit.querySelector(".sc-l2");
const SP={w1:new Path2D(SIG.w1), w2:new Path2D(SIG.w2), sw:new Path2D(SIG.sw)};
const sigTmp=document.createElement("canvas"), tx=sigTmp.getContext("2d");
let sigS=1, sigMid=null;
function sigSize(){ const hC=34, wC=Math.round(hC*SIG.box[2]/SIG.box[3]), r=Math.min(3, window.devicePixelRatio||1);
  sigCv.style.width=wC+"px"; sigCv.style.height=hC+"px"; sigCv.width=sigTmp.width=Math.round(wC*r); sigCv.height=sigTmp.height=Math.round(hC*r); sigS=sigCv.width/SIG.box[2];
  // the middle of the ink in each column, so the pen tip rides on the letters
  tx.setTransform(sigS,0,0,sigS,-SIG.box[0]*sigS,-SIG.box[1]*sigS); tx.clearRect(SIG.box[0],SIG.box[1],SIG.box[2],SIG.box[3]); tx.fillStyle="#fff"; tx.fill(SP.w1); tx.fill(SP.w2);
  const d=tx.getImageData(0,0,sigTmp.width,sigTmp.height).data, W2=sigTmp.width, H2=sigTmp.height; sigMid=new Float32Array(W2).fill(-1);
  for(let c=0;c<W2;c++){ let a=-1,b=-1; for(let r2=0;r2<H2;r2++){ if(d[(r2*W2+c)*4+3]>90){ if(a<0) a=r2; b=r2; } } if(a>=0) sigMid[c]=(a+b)/2; } }
function sigPiece(path, xr, soft, g){      // one part of the signature, shown up to xr (box units) with a soft brush edge
  tx.setTransform(1,0,0,1,0,0); tx.clearRect(0,0,sigTmp.width,sigTmp.height);
  tx.setTransform(sigS,0,0,sigS,-SIG.box[0]*sigS,-SIG.box[1]*sigS); tx.globalCompositeOperation="source-over"; tx.fillStyle=g; tx.fill(path);
  if(xr!=null){ tx.globalCompositeOperation="destination-in"; const m=tx.createLinearGradient(xr-soft,0,xr,0); m.addColorStop(0,"rgba(0,0,0,1)"); m.addColorStop(1,"rgba(0,0,0,0)");
    tx.fillStyle=m; tx.fillRect(SIG.box[0],SIG.box[1],xr-SIG.box[0],SIG.box[3]); }
  tx.globalCompositeOperation="source-over"; sx.drawImage(sigTmp,0,0); }
function signature(T){
  if(!sigMid) sigSize();
  const fadeIn=v=>String(ease(cl(v/0.5)));
  l1.style.opacity=fadeIn(T-SIG_IN); l2.style.opacity=fadeIn(T-(COPY_AFTER? SIG_DONE : SIG_IN));
  sx.setTransform(1,0,0,1,0,0); sx.clearRect(0,0,sigCv.width,sigCv.height);
  if(T<SIG_IN) return;
  // the ink: string colours softened towards white, drifting slowly (the same recipe as the "Enter the world of guitar" line)
  sx.setTransform(sigS,0,0,sigS,-SIG.box[0]*sigS,-SIG.box[1]*sigS);
  const g=sx.createLinearGradient(SIG.box[0],0,SIG.box[0]+SIG.box[2],0), off=(T*0.2)%1;
  for(let k=0;k<=10;k++){ const q=k/10; g.addColorStop(q, mix('#F6F7F9', colAt(lerp(X0,X1,((q-off)%1+1)%1)), 0.6)); }
  sx.setTransform(1,0,0,1,0,0);
  const soft=260, u1=eio(seg(T,...SIG_W1)), u2=eio(seg(T,...SIG_W2)), u3=eio(seg(T,...SIG_SW));
  const x1=lerp(SIG.x[0],SIG.x[1]+soft,u1), x2=lerp(SIG.x[2],SIG.x[3]+soft,u2), x3=lerp(SIG.box[0],SIG.box[0]+SIG.box[2]+soft,u3);
  sigPiece(SP.w1, u1<1? x1 : null, soft, g);
  if(T>=SIG_W2[0]) sigPiece(SP.w2, u2<1? x2 : null, soft, g);
  if(T>=SIG_SW[0]) sigPiece(SP.sw, u3<1? x3 : null, soft, g);
  // the pen tip: a small warm glint where the ink is being laid down
  let tipX=null, tipY=null;
  if(T<SIG_W1[1]){ tipX=x1-soft*0.55; } else if(T>=SIG_W2[0] && T<SIG_W2[1]){ tipX=x2-soft*0.55; }
  if(tipX!=null){ const c=Math.round((tipX-SIG.box[0])*sigS); let m=-1; for(let dc=0;dc<6&&m<0;dc++){ m=sigMid[cl(c-dc,0,sigMid.length-1)]; } if(m>=0) tipY=m; }
  else if(T>=SIG_SW[0] && T<SIG_DONE){ tipX=x3-soft*0.55; const q=(tipX-SIG.box[0])/SIG.box[2]; tipY=(SIG.box[3]*(0.86-0.12*q))*sigS; }
  if(tipX!=null && tipY!=null){ const px=(tipX-SIG.box[0])*sigS, r=sigCv.height*0.16, gl=sx.createRadialGradient(px,tipY,0,px,tipY,r);
    gl.addColorStop(0,"rgba(255,248,230,.95)"); gl.addColorStop(0.4,"rgba(242,178,77,.55)"); gl.addColorStop(1,"rgba(242,178,77,0)"); sx.fillStyle=gl; sx.beginPath(); sx.arc(px,tipY,r,0,7); sx.fill(); } }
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
let done=false, skipAt=null, t0=0, waiting=false, waitStart=0, begunAt=-1;
const now=()=>performance.now()/1000;
function animT(){ return waiting? WAIT_T : (begunAt<0? (now()-t0)/SLOW : WAIT_T+(now()-begunAt)); }
function finish(){ if(done) return; done=true; el.remove(); off(); endSound(); removeEventListener("resize", size); }
function skip(){ if(skipAt!=null||done) return; skipAt=now(); el.style.transition="opacity .35s ease"; el.style.opacity="0";
  if(gain&&ac){ try{ gain.gain.setTargetAtTime(0, ac.currentTime, 0.08); }catch(e){} } setTimeout(finish, 380); }
function begin(){ if(!waiting) return; waiting=false; begunAt=now(); playAt(WAIT_T); }   // the touch is the strum: time and music run on from the soundhole
/* Phones allow sound only from a finished touch or a click; iPhones refuse it when the finger slid (a swipe).
   So the strum is taken when the finger lifts: if sound really starts, the animation and music go on together;
   if the phone refused (a swipe on iPhone), the strings shimmer and the hint asks for a tap instead. */
let tried=0;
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
  if(!waiting && begunAt<0 && t>=WAIT_T){ waiting=true; waitStart=now(); t=WAIT_T; }   // always wait for the tap on the pick
  if(t>=DUR){ finish(); return; }
  const r=waiting? now()-waitStart : 0, tt=waiting? WAIT_T+0.02*Math.sin(r*1.7) : t;
  const fs=performance.now(); frame(tt);
  if(waiting){ design(x); prompt(x, r, ease(cl(r/0.6))); }
  else if(begunAt>0 && now()-begunAt<0.5){ design(x); strumFx(x, now()-begunAt); }
  signature(begunAt<0? (now()-t0)/SLOW : (begunAt-t0)/SLOW+(now()-begunAt));
  const cost=performance.now()-fs;
  // keep it smooth on slower phones: drop the glow, then every other particle
  if(++frames>8){ if(cost>30) slow++; else slow=Math.max(0,slow-1); if(slow>6){ if(glow) glow=false; else if(sparse===1) sparse=2; slow=0; } }
  // the app fades in underneath during the fly-through
  const h=eio(seg(t,FADE0+0.3,DUR)); if(skipAt==null) el.style.opacity=String(1-h);
  requestAnimationFrame(loop); }
root.classList.add("splash-on"); off();      // the overlay now covers the screen, so the plain cover can go
t0=now(); initSound(); requestAnimationFrame(loop);
window.__splash={ skip, frame, P, signature, state:()=>({ac:ac&&ac.state, shared, playing:!!src, buf:!!buf, waiting, nudged:nudgeAt>0, t:animT(), glow, sparse}) };          // test hook
})();
