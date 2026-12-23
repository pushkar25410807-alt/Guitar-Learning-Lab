/* Guitar showroom (optional feature, see feature.json).
   The instrument chooser becomes a small 3D guitar shop: a dark walnut slat wall, as wide as the screen, with the eight guitars on
   two rails, glass name plates, a polished concrete floor with a rectangular rug, amps along the wall, and a floor-standing touch
   screen (the kiosk) at the front right that holds "Hear it", "Guitar types & pickups" and "My rig".
   - the room is in low light; the chosen guitar's holder light casts a soft cone over it and its plate glows gold
   - tap a guitar (or its plate) to choose it: the light moves over and the guitar swings gently on its hanger
   - the kiosk shows the chosen guitar, its pickup position or bass playing style, and the three actions
   - one-point perspective: the back wall is the panel scaled about a single vanishing point
   On short screens (a phone on its side) the original chooser is used. Removing this folder (and its name from
   features/enabled.json) brings the original chooser back everywhere. */
(function(){
"use strict";
if(!window.Guitar || !Guitar.pickSheet) return;
const {h, sheet, go} = App;
const original=Guitar.pickSheet;
const IDS=["acoustic","classical","twelve","electric_sc","electric_hb","hollow","bass4","bass5"];
const PLATE={acoustic:["Acoustic","steel strings"], classical:["Classical","nylon strings"], twelve:["12-string","paired strings"], electric_sc:["Electric","single-coil"],
  electric_hb:["Electric","humbucker"], hollow:["Hollow-body","jazz"], bass4:["Bass","4 strings"], bass5:["Bass","5 strings"]};
const reduce=()=>document.documentElement.dataset.motion==="reduce" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

/* the rug: a soft abstract pattern in cream, warm grey and taupe with a few gold flecks (made once) */
let RUG=null;
/* rug styles: 1 bold waves in cream, taupe, charcoal and terracotta; 2 brushed rust and grey on cream;
   3 distressed terracotta, grey and cream */
function rugStyle(k){ const c=document.createElement("canvas"); c.width=640; c.height=320; const g=c.getContext("2d"); let seed=11+k; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const grain=(n,a)=>{ for(let i=0;i<n;i++){ const v=rnd()<.5? 0:255; g.fillStyle=`rgba(${v},${v},${v},${a*rnd()})`; g.fillRect(rnd()*640,rnd()*320,1+rnd()*2,1+rnd()*1.5); } };
  if(k===1){ // waves: the shapes are drawn on a circle squashed to the floor's perspective
    g.save(); g.scale(1,0.5); const R=320, C=[320,320];
    const fill=(col,path)=>{ g.fillStyle=col; g.beginPath(); path(); g.fill(); };
    fill("#ece4d6",()=>g.rect(0,0,640,640));
    fill("#b08a6a",()=>{ g.moveTo(-40,520); g.bezierCurveTo(140,420,240,330,330,300); g.bezierCurveTo(430,270,470,150,520,-40); g.lineTo(700,-40); g.lineTo(700,120); g.bezierCurveTo(600,240,540,360,420,400); g.bezierCurveTo(300,440,200,560,120,700); g.lineTo(-40,700); g.closePath(); });
    fill("#23211f",()=>{ g.moveTo(-40,560); g.bezierCurveTo(140,500,260,560,320,700); g.lineTo(-40,700); g.closePath(); });
    fill("#23211f",()=>{ g.moveTo(560,-40); g.bezierCurveTo(600,120,560,260,470,330); g.bezierCurveTo(560,300,640,220,700,80); g.lineTo(700,-40); g.closePath(); });
    fill("#c4532b",()=>{ g.moveTo(-40,170); g.bezierCurveTo(80,140,200,160,300,260); g.bezierCurveTo(190,300,80,380,-40,450); g.closePath(); });
    fill("#c4532b",()=>{ g.moveTo(700,140); g.bezierCurveTo(640,260,560,320,450,380); g.bezierCurveTo(560,460,640,520,700,520); g.closePath(); });
    fill("#efe9dc",()=>{ g.moveTo(130,0); g.bezierCurveTo(280,-10,480,60,440,250); g.bezierCurveTo(360,200,260,150,130,0); });
    fill("#efe9dc",()=>{ g.moveTo(420,420); g.bezierCurveTo(540,470,640,520,700,560); g.lineTo(700,700); g.lineTo(330,700); g.bezierCurveTo(320,580,360,470,420,420); });
    g.restore(); grain(5000,.10); }
  else { const base= k===2? "#ece6dc" : "#e6ddd0", cols= k===2? [[197,108,52],[176,90,40],[110,104,100],[78,74,72],[224,170,110]] : [[178,104,72],[196,126,92],[112,106,102],[90,86,84],[214,196,170]];
    g.fillStyle=base; g.fillRect(0,0,640,320);
    for(let i=0;i<(k===2?22:34);i++){ const c0=cols[Math.floor(rnd()*cols.length)], x=rnd()*640, y=(k===2? 80+rnd()*170 : rnd()*320), r=50+rnd()*140, gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,`rgba(${c0},${(k===2?.14:.22)+rnd()*(k===2?.2:.25)})`); gr.addColorStop(1,`rgba(${c0},0)`); g.fillStyle=gr; g.save(); g.translate(x,y); g.scale(k===2?2.4:1.5,1); g.translate(-x,-y); g.fillRect(x-r,y-r,2*r,2*r); g.restore(); }
    for(let i=0;i<(k===2?3500:12000);i++){ const c0=cols[Math.floor(rnd()*cols.length)], y=rnd()*320; g.fillStyle=`rgba(${c0},${.1+rnd()*.35})`; g.fillRect(rnd()*640, y, (k===2? 6+rnd()*40 : 2+rnd()*9), 1+rnd()*(k===2?1.4:2.4)); }
    if(k===2) for(let i=0;i<220;i++){ g.fillStyle=`rgba(${rnd()<.5?"245,240,230":"150,90,50"},${.3+rnd()*.4})`; g.fillRect(rnd()*640, rnd()*320, 30+rnd()*120, 1); }
    grain(4000,.08); }
  try{ return c.toDataURL("image/jpeg",.88); }catch(e){ return ""; } }
/* the rectangular rug: the same waves, seen flat, with a bound edge */
function rugRect(){ const c=document.createElement("canvas"); c.width=960; c.height=600; const g=c.getContext("2d"); let seed=12; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  g.save(); g.scale(1.5,600/640); const f=(col,path)=>{ g.fillStyle=col; g.beginPath(); path(); g.fill(); };
  f("#ece4d6",()=>g.rect(0,0,640,640));
  f("#b08a6a",()=>{ g.moveTo(-40,520); g.bezierCurveTo(140,420,240,330,330,300); g.bezierCurveTo(430,270,470,150,520,-40); g.lineTo(700,-40); g.lineTo(700,120); g.bezierCurveTo(600,240,540,360,420,400); g.bezierCurveTo(300,440,200,560,120,700); g.lineTo(-40,700); g.closePath(); });
  f("#23211f",()=>{ g.moveTo(-40,560); g.bezierCurveTo(140,500,260,560,320,700); g.lineTo(-40,700); g.closePath(); });
  f("#23211f",()=>{ g.moveTo(560,-40); g.bezierCurveTo(600,120,560,260,470,330); g.bezierCurveTo(560,300,640,220,700,80); g.lineTo(700,-40); g.closePath(); });
  f("#c4532b",()=>{ g.moveTo(-40,170); g.bezierCurveTo(80,140,200,160,300,260); g.bezierCurveTo(190,300,80,380,-40,450); g.closePath(); });
  f("#c4532b",()=>{ g.moveTo(700,140); g.bezierCurveTo(640,260,560,320,450,380); g.bezierCurveTo(560,460,640,520,700,520); g.closePath(); });
  f("#efe9dc",()=>{ g.moveTo(130,0); g.bezierCurveTo(280,-10,480,60,440,250); g.bezierCurveTo(360,200,260,150,130,0); });
  f("#efe9dc",()=>{ g.moveTo(420,420); g.bezierCurveTo(540,470,640,520,700,560); g.lineTo(700,700); g.lineTo(330,700); g.bezierCurveTo(320,580,360,470,420,420); });
  g.restore(); for(let i=0;i<14000;i++){ const v=rnd()<.5?0:255; g.fillStyle=`rgba(${v},${v},${v},${.10*rnd()})`; g.fillRect(rnd()*960,rnd()*600,1+rnd()*2.5,1+rnd()*2); }
  g.strokeStyle="#cdbfa9"; g.lineWidth=18; g.strokeRect(9,9,942,582); g.strokeStyle="rgba(58,46,36,.75)"; g.lineWidth=4; g.strokeRect(20,20,920,560);
  try{ return c.toDataURL("image/jpeg",.88); }catch(e){ return ""; } }
/* the concrete's own cloudiness: soft light and dark patches and fine specks, drawn once and laid over the floor's colour */
const FLOOR=["#55565a","#333438"]; let CONC="";
function concrete(){ if(CONC) return CONC; const c=document.createElement("canvas"); c.width=512; c.height=150; const g=c.getContext("2d"); let sd=23; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
  for(let i=0;i<90;i++){ const x=rnd()*512, y=rnd()*150, r=16+rnd()*60, v=rnd()<.5?0:255, a=(v?.10:.15)*rnd(); for(const dx of [-512,0,512]){ g.save(); g.translate(x+dx,y); g.scale(1,.34); const q=g.createRadialGradient(0,0,0,0,0,r); q.addColorStop(0,`rgba(${v},${v},${v},${a})`); q.addColorStop(1,`rgba(${v},${v},${v},0)`); g.fillStyle=q; g.fillRect(-r,-r,2*r,2*r); g.restore(); } }
  for(let i=0;i<2600;i++){ const v=rnd()<.6?0:255; g.fillStyle=`rgba(${v},${v},${v},${.16*rnd()})`; g.fillRect(rnd()*512,rnd()*150,1+rnd()*1.6,1); }
  try{ CONC=c.toDataURL("image/png"); }catch(e){ CONC="data:,"; } return CONC; }
function rugTex(){ if(RUG) return RUG; const c=document.createElement("canvas"); c.width=640; c.height=320; const g=c.getContext("2d");
  g.fillStyle="#e6e0d4"; g.fillRect(0,0,640,320); let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const cols=[[140,143,150],[166,150,128],[245,242,234],[120,124,132],[188,160,104]];
  for(let i=0;i<26;i++){ const c0=cols[Math.floor(rnd()*4)], x=rnd()*640, y=rnd()*320, r=40+rnd()*120, gr=g.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,`rgba(${c0},${.18+rnd()*.2})`); gr.addColorStop(1,`rgba(${c0},0)`); g.fillStyle=gr; g.fillRect(0,0,640,320); }
  for(let i=0;i<9000;i++){ const c0=cols[rnd()<.06?4:Math.floor(rnd()*4)]; g.fillStyle=`rgba(${c0},${.08+rnd()*.3})`; g.fillRect(rnd()*640, rnd()*320, 1+rnd()*5, 1+rnd()*2.5); }
  try{ RUG=c.toDataURL("image/jpeg",.85); }catch(e){ RUG=""; } return RUG; }


/* the portal: the room opens out of the header's guitar circle while the page zooms towards it, and closes back into it */
const ease=t=>t<.5? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
function portalOrigin(){ const c=document.querySelector(".screen:not([hidden]) .hx-ctr"); if(c){ const r=c.getBoundingClientRect(); if(r.width && r.bottom>0 && r.top<innerHeight) return {x:r.left+r.width/2, y:r.top+r.height/2, r:r.width/2}; }
  return {x:innerWidth/2, y:innerHeight*0.3, r:30}; }
function portal(sh, from, to, done){
  const room=sh.querySelector(".sr-room"), screens=[...document.querySelectorAll(".screen")], dock=document.getElementById("dock2");
  const o=sh.__origin||portalOrigin(), sr=sh.getBoundingClientRect(), ox=o.x-sr.left, oy=o.y-sr.top;
  const R1=Math.hypot(Math.max(ox, sr.width-ox), Math.max(oy, sr.height-oy))+24;
  let ring=sh.__ring; if(!ring){ ring=document.createElement("div"); ring.className="sr-ring"; document.body.appendChild(ring); sh.__ring=ring; }
  const set=p=>{ const q=ease(p), rad=o.r+(R1-o.r)*q;
    sh.style.clipPath=`circle(${rad}px at ${ox}px ${oy}px)`; sh.style.webkitClipPath=sh.style.clipPath;
    room.style.transformOrigin=`${ox}px ${oy}px`; room.style.transform=`scale(${0.42+0.58*q})`; room.style.filter=`brightness(${0.6+0.4*q})`;
    screens.forEach(s=>{ s.style.transformOrigin=`${o.x}px ${o.y}px`; s.style.transform=`scale(${1+1.6*q})`; s.style.filter= q>0.01? `blur(${q*3}px)` : ""; });
    if(dock) dock.style.opacity=String(1-q);
    ring.style.left=(o.x-rad)+"px"; ring.style.top=(o.y-rad)+"px"; ring.style.width=ring.style.height=(2*rad)+"px"; ring.style.opacity=String(q<1? 0.15+0.85*(1-q) : 0); };
  const D=900, t0=performance.now();
  set(from);
  const step=now=>{ const k=Math.min(1,(now-t0)/D), p=from+(to-from)*k; set(p); if(k<1) requestAnimationFrame(step); else { done&&done(); } };
  requestAnimationFrame(step); }
function portalClean(sh){ document.querySelectorAll(".screen").forEach(s=>{ s.style.transform=""; s.style.filter=""; s.style.transformOrigin=""; });
  const dock=document.getElementById("dock2"); if(dock) dock.style.opacity="";
  if(sh){ sh.style.clipPath=""; sh.style.webkitClipPath=""; const r=sh.querySelector(".sr-room"); if(r){ r.style.transform=""; r.style.filter=""; } if(sh.__ring){ sh.__ring.remove(); sh.__ring=null; } } }

Guitar.pickSheet=function(onChange){
  if(innerHeight<600) return original(onChange);
  const origin=portalOrigin();
  let shRef=null;
  sheet((sh, closeNow)=>{
    shRef=sh; sh.__origin=origin;
    let closing=false;
    const close=(after)=>{ if(closing) return; closing=true;
      const fin=()=>{ closeNow(); portalClean(null); after&&after(); };
      if(reduce()) return fin(); room.classList.remove("boot"); portal(sh, 1, 0, fin); };
    sh.classList.add("showroom-sheet");
    const SAFE_T=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-t"))||0;
    const SH=innerHeight; sh.style.height=SH+"px";
    const room=h("div",{class:"sr-room"}); sh.appendChild(room);
    const W=room.clientWidth||sh.clientWidth||innerWidth, RH=SH;
    /* one-point perspective: the back wall is the panel scaled about the vanishing point */
    const SMALL=RH-SAFE_T<700, SW=Math.round(W*0.128), CT=Math.round(SAFE_T+(SMALL?36:64)), s=(W-2*SW)/W, VPy=CT/(1-s), FL=Math.round(RH-(RH-VPy)*(1-s)), wx0=0, wx1=W, PAD=Math.round(W*.015);
    const PS=W>600?1.5:1.12, KM=SMALL?170:228;      // name plates' size, and the least height the kiosk needs
    let rail1=CT+12; const gh=Math.max(120, Math.min(Math.min(300, 168*1.3*Math.max(1,W/390)), Math.floor((RH-14-KM-5-(CT+54)-2*Math.round(8+28*PS))/2), Math.floor(((wx1-wx0)/4-22)*320/120))), gw=gh*120/320;
    { const spare=(RH-14-KM-5)-(rail1+2*gh+2*Math.round(8+28*PS)); rail1=Math.max(CT+54, rail1+Math.round(Math.max(0,spare)*0.62)); }
    const rail2=rail1+gh+Math.round(8+28*PS);
    /* a low wooden step along the wall; the amps stand on it. at(h,k): the height on screen of a point h above the floor at depth k (s = the wall, 1 = the front) */
    const STEP=Math.round((RH-FL)*.31), SK=s+(1-s)*.24, at=(h_,k)=>VPy+(RH-VPy-h_)*k, stepBack=at(STEP,s), stepFront=at(STEP,SK), stepFoot=at(0,SK), stand=stepBack+(stepFront-stepBack)*.60;
    const platesBottom=rail2+gh+Math.round(4+28*PS), gx=k=>PAD+(W-2*PAD)/4*(k+.5);
    const poly=(pts,bg,extra="")=>`<div class="sr-p" style="clip-path:polygon(${pts.map(p=>p[0]+"px "+p[1]+"px").join(",")});background:${bg};${extra}"></div>`;
    const WALL=`repeating-linear-gradient(90deg, rgba(0,0,0,.42) 0 2px, transparent 2px 24px), repeating-linear-gradient(90deg, rgba(255,210,160,.05) 0 1px, transparent 1px 5px, rgba(0,0,0,.06) 5px 7px, transparent 7px 12px), linear-gradient(180deg,#9a6c42,#6e492b)`;
    let sc="";   // the room itself, in low light
    sc+=`<div class="sr-a" style="left:${wx0}px;top:${CT}px;width:${wx1-wx0}px;height:${FL-CT}px;background:${WALL}"></div>`;
    sc+=`<div class="sr-a" style="left:${wx0}px;top:${CT}px;width:${wx1-wx0}px;height:${FL-CT}px;background:radial-gradient(130% 60% at 50% 0%, transparent, rgba(30,15,5,.38))"></div>`;
    sc+=`<div class="sr-a" style="left:0;top:${CT}px;width:${W}px;height:${FL-CT}px;background:linear-gradient(90deg,rgba(10,5,2,.62),transparent 17%,transparent 83%,rgba(10,5,2,.62))"></div>`;      // the wall carries on past both edges into the dark
    sc+=poly([[0,0],[W,0],[wx1,CT],[wx0,CT]], `linear-gradient(180deg,#121418,#2a2d33)`);
    /* false ceiling: a recessed tray with a warm LED cove round its edge (no downlights); soft and dim */
    { const G={a:0.55, b:0.35}; {
      const P=(u,k)=>[W/2+(u*W-W/2)*k, VPy+(0-VPy)*k];                 // ceiling point: across u (0..1), depth scale k (1 front .. s back)
      const kf=1.0, kb=s+(1-s)*0.32, u0=-0.055, u1=1.055;
      const A=P(u0,kf), B=P(u1,kf), C=P(u1,kb), D=P(u0,kb), lip=Math.max(3, CT*0.06);
      const pts=q=>q.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
      sc+=`<svg class="sr-a" style="left:0;top:0;overflow:visible" width="${W}" height="${CT+2}" aria-hidden="true"><defs>
        <filter id="srCv" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${(CT*0.05).toFixed(1)}"/></filter>
        <filter id="srCv2" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${(CT*0.012+0.6).toFixed(1)}"/></filter></defs>
        <polygon points="${pts([A,B,C,D])}" fill="#0b0c0f"/>
        <polyline points="${pts([A,D,C,B])}" fill="none" stroke="rgba(255,200,128,${G.a})" stroke-width="${(lip*2.2).toFixed(1)}" stroke-linejoin="round" filter="url(#srCv)"/>
        <polyline points="${pts([A,D,C,B])}" fill="none" stroke="rgba(255,214,150,${G.b})" stroke-width="${(lip*0.45).toFixed(1)}" stroke-linejoin="round" filter="url(#srCv2)"/>
        <polyline points="${pts([A,D,C,B])}" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="1" stroke-linejoin="round"/></svg>`; } }
    sc+=poly([[wx0,FL],[wx1,FL],[W,RH],[0,RH]], `url(${concrete()}) 50% ${FL}px/${Math.round(Math.max(W,460))}px ${RH-FL}px, radial-gradient(90% 70% at 50% 30%, ${FLOOR[0]}, ${FLOOR[1]})`);
    { /* a rectangular rug lying on the floor in the room's own perspective: the kiosk stands on it, and it runs out of the picture towards you */
      const y0=Math.round(stepFoot+(RH-FL)*.21), y1=RH+Math.round((RH-FL)*.55), kk=y=>(y-VPy)/(RH-VPy), hw=W*.605, A=[W/2-hw*kk(y0),y0], B=[W/2+hw*kk(y0),y0], C=[W/2+hw*kk(y1),y1], D=[W/2-hw*kk(y1),y1], w=640, hh=400, rug=rugRect();
      const quad=(x0,y0_,x1,y1_,x2,y2,x3,y3)=>{ const dx1=x1-x2,dx2=x3-x2,dy1=y1_-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0_-y1_+y2-y3,dt=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/dt,k=(dx1*sy-sx*dy1)/dt; return `matrix3d(${[(x1-x0+g*x1)/w,(y1_-y0_+g*y1_)/w,0,g/w,(x3-x0+k*x3)/hh,(y3-y0_+k*y3)/hh,0,k/hh,0,0,1,0,x0,y0_,0,1].join(",")})`; };
      sc+=poly([[A[0]+2,A[1]+2],[B[0]+3,B[1]+2],[C[0]+4,C[1]+4],[D[0]+2,D[1]+4]],"rgba(0,0,0,.5)","filter:blur(2.5px)");
      sc+=`<div class="sr-a" style="left:0;top:0;width:${w}px;height:${hh}px;transform-origin:0 0;transform:${quad(...A,...B,...C,...D)};background:url(${rug}) center/100% 100%"></div>`; }
    sc+=stepUp({W,VPy,s,SK,STEP,at,RH,FL});
    [rail1,rail2].forEach(ry=>{ sc+=`<div class="sr-a" style="left:${wx0+8}px;top:${ry}px;width:${wx1-wx0-16}px;height:14px;border-radius:2px;background:linear-gradient(180deg,#2b2f36,#121418);box-shadow:0 5px 8px rgba(0,0,0,.45)"></div>`; });
    let ampX=Math.round(W*.03);
    { /* the wall unit hangs below the first guitar of the lower row, midway between its name plate and the skirting */
      const room_=stepBack-3-platesBottom, uw=Math.min((W-2*PAD)/4-9, 150, (room_-14)*UNIT_R), uh=uw/UNIT_R; if(W>600) ampX=Math.round(gx(0)+uw/2+14-100*.86);      // on a tablet the amps step aside, clear of the unit
      if(uh>34) sc+=wallUnit(gx(0)-uw/2, platesBottom+Math.max(8,(room_-uh)*.46), uw, uh); }
    const ak=Math.min(.86, (stand-platesBottom-1)/97); sc+=accessories(ampX+100*(.86-ak), stand, ak);      // smaller where a small phone has less wall above the step
    /* the guitars (each one lit or in low light), their holders, cones of light and plates */
    let gs=""; const GEO={}; const hitW=Math.min((W-2*PAD)/4-2, Math.max(gw+8, 74*PS+8));
    IDS.forEach((id,i)=>{ const ry=i<4? rail1 : rail2, x=gx(i%4), [n,sub]=PLATE[id]; GEO[id]={x, top:ry-6, gw, gh};
      gs+=`<div class="sr-g" data-id="${id}">
        ${cone(x, ry+11, gw, gh)}
        <button type="button" class="sr-hit" data-id="${id}" aria-label="${esc(n+", "+sub)}" style="left:${x-hitW/2}px;top:${ry-6}px;width:${hitW}px;height:${gh+Math.round(12+28*PS)}px"></button>
        <div class="sr-art" style="left:${x-gw/2}px;top:${ry-6}px;width:${gw}px;height:${gh}px">${Guitar.art(id,{w:gw,h:gh})}</div>
        <div class="sr-yoke" style="left:${x-9}px;top:${ry+2}px"></div><div class="sr-led" style="left:${x-3}px;top:${ry+10}px"></div>
        <div class="sr-plate" style="left:${x-37}px;top:${ry+gh+2}px;transform:scale(${PS});transform-origin:50% 0"><i></i><i></i><i></i><i></i>
          <b style="${n.length>8?"font-size:7.6px;letter-spacing:.03em":""}">${esc(n)}</b><span>${esc(sub)}</span></div></div>`; });
    /* the kiosk */
    const kw=130, kTop=platesBottom+5, kh=Math.max(170, Math.min(260, RH-14-kTop)), kx=W-kw-16, ky=RH-14-kh, scrH=Math.round(kh*0.85);
    const ks=`<div class="sr-kshadow" style="left:${kx-16}px;top:${ky+kh-14}px;width:${kw+44}px"></div>
      <div class="sr-kiosk" style="left:${kx}px;top:${ky}px;width:${kw}px;height:${kh}px"><div class="sr-kbody">
        <div class="sr-kbase" style="top:${kh-24}px"></div><div class="sr-kbase2" style="top:${kh-3}px"></div><div class="sr-kcase"></div>
        <div class="sr-scr" style="height:${scrH}px"><div class="sr-sheen"></div><div class="sr-kin">
          <div class="sr-k1 sr-in" style="--i:0"></div>
          <div class="sr-kname sr-in" style="--i:1"><b></b><span></span></div>
          <div class="sr-kopt sr-in" style="--i:2"></div>
          <div class="sr-kacts">
            <button type="button" class="sr-kb pri sr-in" style="--i:3" data-act="hear"><span class="sr-ic">${PLAY}</span><span>Hear it</span></button>
            <button type="button" class="sr-kb sr-in" style="--i:4" data-act="learn"><span class="sr-ic">${App.icon("book")}</span><span>Guitar types<br>&amp; pickups</span></button>
            <button type="button" class="sr-kb sr-in" style="--i:5" data-act="rig"><span class="sr-ic">${App.icon("bolt")}</span><span>My rig</span></button></div></div>
          <div class="sr-more" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></div></div>
        ${chinSign(kh-scrH-7)}</div></div>`;
    const GAPB=10;   // the back button sits in the back wall's top-left corner, tight into the corner, the same distance from both edges
    room.innerHTML=`<div class="sr-scene">${sc}</div>${stepLight({W,SK,STEP,at,RH,FL})}<div class="sr-guitars">${gs}</div>${ks}<button type="button" class="sr-close" style="left:${wx0+5}px;top:${CT+5}px" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div class="sr-brand" aria-hidden="true" style="top:${CT+10}px"><b>Guitar Learning Lab</b><span>Explore our curated collection</span></div>`;
    room.querySelector(".sr-close").addEventListener("click",()=>close());
    sh.querySelector(".grab") && sh.insertBefore(sh.querySelector(".grab"), null);

    /* state */
    const kname=room.querySelector(".sr-kname"), kopt=room.querySelector(".sr-kopt"), kin=room.querySelector(".sr-kin"), more=room.querySelector(".sr-more");
    /* the kiosk screen scrolls with a swipe when its content is taller than the screen; a soft fade and a gold chevron say there is more */
    const moreCheck=()=>{ more.classList.toggle("show", kin.scrollTop+kin.clientHeight < kin.scrollHeight-2); };
    kin.addEventListener("scroll", moreCheck, {passive:true});
    let hi=Guitar.id;   // the guitar under the light (highlighted); it becomes your instrument only when you grab it
    function paint(swing){ const id=hi, d=Guitar.INSTR[id];
      room.querySelector(".sr-k1").textContent= id===Guitar.id? "YOUR INSTRUMENT" : "ON DISPLAY";
      room.querySelectorAll(".sr-g").forEach(g=>{ const on=g.dataset.id===id; g.classList.toggle("on", on); g.querySelector(".sr-hit").setAttribute("aria-pressed", on? "true":"false");
        if(on && swing && !reduce()){ const a=g.querySelector(".sr-art"); a.classList.remove("swing"); void a.offsetWidth; a.classList.add("swing"); } });
      kname.querySelector("b").textContent=d.name; kname.querySelector("b").style.fontSize= d.name.length>9? "13.5px" : "";
      kname.querySelector("span").textContent=(PLATE[id]||["",d.sub])[1];
      kopt.innerHTML="";
      const chipRow=(list,cur,on)=>{ list.forEach(([v,l])=>{ const b=h("button",{type:"button", class:"sr-chip"+(v===cur?" on":""), text:l, "aria-pressed":v===cur?"true":"false", onclick:()=>on(v)}); kopt.appendChild(b); }); };
      kopt.classList.toggle("four", !!d.bass); kin.classList.toggle("tight", !!d.bass);
      if(d.pick) chipRow([["neck","Neck"],["middle","Middle"],["bridge","Bridge"]], Guitar.pickpos, v=>{ Guitar.set({pickpos:v}); paint(); onChange&&onChange(); Guitar.preview(hi); });
      else if(d.bass) chipRow(Object.keys(Guitar.BSTYLE).map(k=>[k,Guitar.BSTYLE[k][0]]), Guitar.bstyle, v=>{ Guitar.set({bstyle:v}); paint(); onChange&&onChange(); Guitar.preview(hi); });
      kopt.hidden=!(d.pick||d.bass); requestAnimationFrame(moreCheck); }
    function swap(){ if(reduce()) return paint(true); const scr=room.querySelector(".sr-scr"); scr.classList.remove("swap"); void scr.offsetWidth; scr.classList.add("swap"); setTimeout(()=>paint(false), 180); }
    room.addEventListener("click", e=>{
      const hit=e.target.closest(".sr-hit");
      if(hit){ const k=hit.dataset.id; const changed=k!==hi; hi=k; paint(true); if(changed) swap(); showHand(k); Guitar.preview(k); return; }
      const hand=e.target.closest(".sr-hand");
      if(hand){ grab(hand.dataset.id); return; }
      const b=e.target.closest(".sr-kb"); if(!b) return;
      b.classList.remove("tap"); void b.offsetWidth; b.classList.add("tap");
      if(b.dataset.act==="hear"){ Guitar.preview(hi); }
      else if(b.dataset.act==="rig"){ close(()=>go("rig")); }
      else if(b.dataset.act==="learn"){ close(()=>go("guide","g-tg-pickups")); } });
    /* the grab hand: slides in once from the right onto the highlighted guitar's neck; tap it to make that guitar yours */
    function showHand(id){ room.querySelectorAll(".sr-hand").forEach(x=>x.remove()); const G=GEO[id]; if(!G) return;
      const L=IDS.indexOf(id)%4===3, S=G.gw*1.25/120, Wd=120*S, Hd=60*S, ny=G.top+G.gh*0.40, x=L? G.x-70*S : G.x-40*S, y=ny-30*S, [n,sub]=PLATE[id];
      const b=h("button",{type:"button", class:"sr-hand"+(L?" left":""), "data-id":id, "aria-label":`Grab the ${n} (${sub}): make it your instrument`, style:`left:${x}px;top:${y}px;width:${Wd*0.92}px;height:${Hd}px;--slide:${(L?-1:1)*G.gw*0.38}px`});
      b.innerHTML= L? HAND.replace('<g class="sr-htx">','<g transform="translate(176 0) scale(-1 1)"><g class="sr-htx">').replace('</g></svg>','</g></g></svg>') : HAND; room.querySelector(".sr-guitars").appendChild(b);
      if(!reduce()) requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add("in"))); else b.classList.add("in"); }
    function grab(id){ const wasBass=Inst.isBass(), toBass=/^bass/.test(id);
      if(wasBass!==toBass){ close(()=>Guitar.set({inst:id})); return; }
      if(id!==Guitar.id){ Guitar.wake&&Guitar.wake(); Guitar.set({inst:id}); onChange&&onChange(); Guitar.load().then(()=>Guitar.riff()); }
      close(); }
    paint(false);
    if(!reduce()){ portal(sh, 0, 1, ()=>{ sh.style.clipPath=""; sh.style.webkitClipPath=""; room.style.transform=""; room.style.filter=""; if(sh.__ring){ sh.__ring.remove(); sh.__ring=null; } });
      setTimeout(()=>room.classList.add("boot"), 650); }
    setTimeout(moreCheck, 900);
  },{label:"Choose your instrument", onClose:()=>portalClean(shRef)});
};

const HAND=`<svg viewBox="0 0 110 60" aria-hidden="true"><defs>
  <linearGradient id="srHk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D2B0"/><stop offset=".6" stop-color="#E2AE86"/><stop offset="1" stop-color="#C58E68"/></linearGradient>
  <linearGradient id="srHs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6492"/><stop offset=".55" stop-color="#2c4b72"/><stop offset="1" stop-color="#1d3756"/></linearGradient></defs>
  <path d="M62,14 L110,11 L110,51 L62,48 Z" fill="url(#srHs)"/>
  <path d="M70,14 L110,12" stroke="rgba(255,255,255,.12)" stroke-width="1"/><path d="M66,16 L66,46" stroke="rgba(0,0,0,.18)" stroke-width="1" stroke-dasharray="1.6 1.6"/>
  <path d="M62,14 L68,13.6 L68,48.4 L62,48 Z" fill="#ece6da"/>
  <path d="M64,16 C56,13 46,13.5 44,17 C42,24 42,38 45,45 C50,48 58,47.5 64,46 Z" fill="url(#srHk)"/>
  ${[0,1,2,3].map(k=>{ const y0=19+k*6.4, len=26-Math.abs(k-1.3)*2.2;
    return `<path d="M50,${y0} C42,${y0-1.5} ${50-len},${y0-1} ${48-len},${y0+2.4} C${47-len},${y0+4.6} ${49-len},${y0+6} ${51-len},${y0+5.6} C${56-len*0.4},${y0+5} 46,${y0+5.4} 50,${y0+5.2} Z" fill="url(#srHk)" stroke="rgba(120,70,40,.45)" stroke-width=".7"/>
      <path d="M${44-len*0.2},${y0+1.2} q1.4,1.4 0,2.8" stroke="rgba(120,70,40,.35)" stroke-width=".6" fill="none"/>`; }).join("")}
  <path d="M52,18 C55,24 55,38 52,44" stroke="rgba(120,70,40,.25)" stroke-width="1" fill="none"/>
  <g class="sr-htx"><text text-anchor="middle" font-family="Inter,-apple-system,sans-serif" font-size="8" font-weight="800" letter-spacing=".05em" fill="#fff"><tspan x="88" y="29">TAP TO</tspan><tspan x="88" y="39">GRAB</tspan></text></g></svg>`;

function cone(x, y0, gw, gh){ const len=gh*1.02, wb=gw*1.25, id="src"+Math.random().toString(36).slice(2,8);
  return `<svg class="sr-cone" style="left:${x-wb-10}px;top:${y0-4}px" width="${2*wb+20}" height="${len+20}" aria-hidden="true">
    <defs><radialGradient id="${id}g" cx="${wb+10}" cy="4" r="${len}" gradientUnits="userSpaceOnUse" gradientTransform="translate(${wb+10} 4) scale(.62 1) translate(${-(wb+10)} -4)">
      <stop offset="0" stop-color="#FFF6DE" stop-opacity=".95"/><stop offset=".18" stop-color="#FFE9BE" stop-opacity=".62"/><stop offset=".6" stop-color="#FFD9A0" stop-opacity=".26"/><stop offset="1" stop-color="#FFD39A" stop-opacity="0"/></radialGradient>
      <filter id="${id}b" x="-30%" y="-10%" width="160%" height="130%"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <path d="M${wb+10-3},4 L${wb+10+3},4 L${2*wb+10},${len} Q${wb+10},${len+18} 10,${len} Z" fill="url(#${id}g)" filter="url(#${id}b)"/></svg>`; }

/* amps and cabinets standing on the floor against the wall (decoration only) */
/* the step: planks on top, a lip that stands out over the front, and a warm strip hidden under the lip (as in the ceiling) that lights the step's face, the floor and the edge of the rug */
function stepUp({W,VPy,s,SK,STEP,at,RH,FL}){ const y0=at(STEP,s), y1=at(STEP,SK), foot=at(0,SK), lip=Math.max(4,(foot-y1)*.24), u=(RH-FL)/117, yl=y1+lip, X=(x,k)=>W/2+(x-W/2)*k/SK;
  const T={a:"#4d4a49",b:"#6b6764",e:"#837d78",e2:"#46423f",f:"#3a3634",g:"#1c1a19",l:"rgba(0,0,0,.5)"};      // dark grey oak
  let p="", sd=5; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }, rows=4, K=i=>s+(SK-s)*i/rows;
  for(let i=0;i<rows;i++){ const a=at(STEP,K(i)), b=at(STEP,K(i+1)); for(let x=-60-rnd()*120;x<W+60;){ const w=(110+rnd()*110)*Math.max(1,W/402), v=rnd(); p+=`<polygon points="${X(x,K(i))},${a} ${X(x+w,K(i))},${a} ${X(x+w,K(i+1))},${b} ${X(x,K(i+1))},${b}" fill="${v<.5?"#000":"#fff"}" fill-opacity="${(v<.5?.16*v+.02:.09*(v-.4)).toFixed(3)}"/><path d="M${X(x,K(i))},${a}L${X(x,K(i+1))},${b}" stroke="${T.l}" stroke-width=".7"/>`; x+=w; } p+=`<path d="M0,${b}H${W}" stroke="${T.l}" stroke-width=".7"/>`; }
  const grain=(a,b,n,o)=>Array.from({length:n},()=>{ const y=a+rnd()*(b-a), x=rnd()*W, w=30+rnd()*90; return `<path d="M${x},${y}q${w/2},${rnd()-.5} ${w},0" stroke="${rnd()<.6?"#000":"#fff"}" stroke-opacity="${(o*rnd()).toFixed(2)}" stroke-width=".6" fill="none"/>`; }).join("");
  return `<svg class="sr-a" aria-hidden="true" style="left:0;top:0;overflow:visible" width="${W}" height="${RH}"><defs>
    <linearGradient id="stT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.a}"/><stop offset="1" stop-color="${T.b}"/></linearGradient><linearGradient id="stE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.e}"/><stop offset="1" stop-color="${T.e2}"/></linearGradient>
    <linearGradient id="stF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.f}"/><stop offset="1" stop-color="${T.g}"/></linearGradient>
    <linearGradient id="stS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
        <rect x="0" y="${y0}" width="${W}" height="${y1-y0+.5}" fill="url(#stT)"/>${p}${grain(y0+1,y1-1,46,.22)}<rect x="0" y="${y0}" width="${W}" height="${6*u}" fill="url(#stS)"/>
    <rect x="0" y="${yl-1}" width="${W}" height="${foot-yl+1}" fill="url(#stF)"/>${grain(yl+2,foot-1,30,.3)}
    <path d="M0,${foot}H${W}" stroke="rgba(0,0,0,.55)" stroke-width="1"/>
    <rect x="0" y="${y1}" width="${W}" height="${lip}" fill="url(#stE)"/><path d="M0,${y1+.4}H${W}" stroke="rgba(255,236,208,.34)" stroke-width=".8"/></svg>`; }
/* the step's light, above the room's low light: a soft strip under the lip, strongest there, fading down the face and out over the floor and rug */
function stepLight({W,SK,STEP,at,RH,FL}){ const y1=at(STEP,SK), foot=at(0,SK), yl=y1+Math.max(4,(foot-y1)*.24), u=(RH-FL)/117, G=(id,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</linearGradient>`;
  return `<svg class="sr-a sr-stepl" aria-hidden="true" style="left:0;top:0;overflow:visible;pointer-events:none" width="${W}" height="${RH}"><defs>${G("slF",[[0,"#ffcb8a",.74],[.22,"#ffb769",.46],[.6,"#ffa24e",.17],[1,"#ff9a45",.06]])}${G("slG",[[0,"#ffb566",.40],[.25,"#ffac5a",.20],[.6,"#ffa24e",.06],[1,"#ffa24e",0]])}
    <linearGradient id="slE" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".16" stop-color="#fff"/><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient><mask id="slM"><rect x="0" y="0" width="${W}" height="${RH}" fill="url(#slE)"/></mask>
    <filter id="slB" x="-2%" y="-400%" width="104%" height="900%"><feGaussianBlur stdDeviation="0 ${(1.7*u).toFixed(2)}"/></filter></defs>
    <g mask="url(#slM)"><rect x="0" y="${foot}" width="${W}" height="${54*u}" fill="url(#slG)"/><rect x="0" y="${yl}" width="${W}" height="${foot-yl}" fill="url(#slF)"/><rect x="0" y="${yl}" width="${W}" height="${2.4*u}" fill="#ffdca6" fill-opacity=".8" filter="url(#slB)"/><path d="M0,${yl+.5}H${W}" stroke="#ffe6bd" stroke-opacity=".78" stroke-width="1"/></g></svg>`; }
/* the maker's sign on the kiosk's chin, in two lines like the one on the headstock; inside the kiosk's body, so it turns with it */
function chinSign(room){ const g=App.SIG; if(!g) return ""; const sh=Math.max(10, Math.min(16, room-10));
  return `<div class="sr-ksign" role="img" aria-label="Crafted by Pushkar Gijare" style="height:${room}px"><span>Crafted by</span><svg viewBox="${g.box.join(" ")}" width="${(sh*g.box[2]/g.box[3]).toFixed(1)}" height="${sh}" aria-hidden="true"><defs><linearGradient id="srsig" x1="0" x2="1"><stop offset="0" stop-color="#F3C88A"/><stop offset=".35" stop-color="#F7EFA8"/><stop offset=".65" stop-color="#9FD3C4"/><stop offset="1" stop-color="#B9C8F8"/></linearGradient></defs><g fill="url(#srsig)"><path d="${g.w1}"/><path d="${g.w2}"/><path d="${g.sw}"/></g></svg></div>`; }
/* a small walnut wall unit: strings, a jar of picks and a tuner on the shelf, a rack of picks and two capos on the board, straps and a cable on the pegs */
const UNIT_R=184/206;
function wallUnit(x,y,w,hh){ let s=""; const pick=(cx,cy,c,a=0,k=1)=>`<path transform="translate(${cx} ${cy}) rotate(${a}) scale(${k})" d="M-6,-5.4 Q0,-7.6 6,-5.4 Q7.4,-4.6 6.6,-2.6 L1.5,6.4 Q0,8.4 -1.5,6.4 L-6.6,-2.6 Q-7.4,-4.6 -6,-5.4Z" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width=".6"/><path transform="translate(${cx} ${cy}) rotate(${a}) scale(${k})" d="M-4.6,-4.4 Q0,-6 4.4,-4.5" fill="none" stroke="rgba(255,255,255,.5)" stroke-width=".9"/>`;
  const C=["#d9482f","#f0b43c","#2f8f83","#efe6d2","#3b6fc4","#23211f","#c77a34"];
  // board, with grain, a lit upper edge and a shaded lower edge
  s+=`<rect x="6" y="46" width="172" height="86" rx="4" fill="rgba(0,0,0,.5)" filter="url(#wuS)"/><rect x="6" y="40" width="172" height="86" rx="4" fill="url(#wuW)"/>`;
  for(let i=0;i<9;i++) s+=`<path d="M7,${47+i*9} C50,${44+i*9+(i%3)*2} 110,${51+i*9-(i%2)*3} 177,${46+i*9}" stroke="rgba(52,26,10,${.16+.07*(i%3)})" stroke-width="${.8+.5*(i%2)}" fill="none"/>`;
  s+=`<path d="M8,125.4H176" stroke="rgba(30,14,5,.7)" stroke-width="1.4"/>`;
  // the shelf's light on the board
  s+=`<rect x="8" y="45" width="168" height="40" fill="url(#wuL)"/>`;
  // on the shelf: two sets of strings, a glass of picks, a clip-on tuner
  [["#a5342a","#f3e4c4"],["#22586b","#f0c25a"],["#d8b25c","#4a2712"]].forEach(([a,b],i)=>{ const X=13+i*13; s+=`<g transform="rotate(${-5+i*2.5} ${X+9} 34)"><rect x="${X}" y="8" width="24" height="27" rx="1.4" fill="${a}" stroke="rgba(0,0,0,.4)" stroke-width=".7"/><rect x="${X+2}" y="11" width="20" height="7" rx="1" fill="${b}"/><circle cx="${X+12}" cy="26" r="5.4" fill="none" stroke="${b}" stroke-width="1.3"/><circle cx="${X+12}" cy="26" r="3" fill="none" stroke="${b}" stroke-width=".7"/></g>`; });
  [[92,29,5,20],[101,30,1,-30],[97,24,0,65],[104,24,3,10],[90,23,4,-50],[98,18.5,1,170],[105,18,2,120],[91,17,6,30]].forEach(([a,b,c,d])=>s+=pick(a,b,C[c],d,.72));
  s+=`<path d="M84,9 L85.4,33 Q85.6,35 88,35 H107 Q109.4,35 109.6,33 L111,9" fill="rgba(214,232,240,.13)" stroke="rgba(226,240,246,.62)" stroke-width="1.1"/><ellipse cx="97.5" cy="9" rx="13.5" ry="2.2" fill="none" stroke="rgba(236,246,250,.75)" stroke-width="1"/><path d="M88,13 L89,30" stroke="rgba(255,255,255,.5)" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<rect x="127" y="9" width="30" height="19" rx="4" fill="#1b1d21" stroke="#454a52" stroke-width=".8"/><rect x="130" y="12" width="24" height="12" rx="1.6" fill="#0c1f22"/><path d="M134,22 A8.5,8.5 0 0 1 150,22" fill="none" stroke="#3fd08a" stroke-width="1.4"/><path d="M142,22 V14.5" stroke="#eafff2" stroke-width="1.1"/><path d="M139,28 h6 v3 h7 v4 h-20 v-4 h7z" fill="#2b2e34"/>`;
  s+=`<rect x="0" y="35" width="184" height="9" rx="1.6" fill="url(#wuE)"/><path d="M1,35.6H183" stroke="rgba(255,226,184,.55)" stroke-width="1"/><path d="M8,45H176" stroke="#ffd79a" stroke-width="1.5" opacity=".9"/>`;
  // the pick rack: a slotted strip with a row of picks standing in it
  C.slice(0,6).forEach((c,i)=>s+=pick(22+i*14,66,c,0,1.02)); s+=`<rect x="12" y="68" width="94" height="8.5" rx="1.6" fill="url(#wuE)"/><path d="M12.6,68.6H105.4" stroke="rgba(255,226,184,.45)" stroke-width=".8"/>`;
  // two capos clipped on a short rail
  s+=`<rect x="116" y="63" width="56" height="5" rx="2.5" fill="url(#wuB)"/>`;
  [["#c9ccd2","#7d828b"],["#2a2c31","#0f1013"]].forEach(([a,b],i)=>{ const X=122+i*26; s+=`<path d="M${X},58 h15 q3.4,0 3.4,3.4 v3 q0,2.6 -3,2.6 h-13" fill="none" stroke="${b}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M${X},57.6 h15 q3,0 3,3.2" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/><path d="M${X+14},68 q3,10 -5,19" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><path d="M${X+13.4},68 q2.8,10 -4.8,18.4" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/><path d="M${X+3},69 q-1,9 3,15" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/><circle cx="${X+13}" cy="68" r="2.4" fill="${a}" stroke="${b}" stroke-width=".8"/>`; });
  // straps: folded over the peg, two tails each
  const strap=(X,c,edge,len,pat)=>{ s+=`<g filter="url(#wuT)"><path d="M${X-1},106 C${X+1},126 ${X+7},140 ${X+6},${len-9} l11,1 C${X+18},140 ${X+12},122 ${X+9},106Z" fill="${edge}"/><path d="M${X-6},106 q6,-9 13,0 C${X+8},128 ${X+2},150 ${X+1},${len} l-11,-1 C${X-10},150 ${X-7},126 ${X-6},106Z" fill="${c}"/></g>${pat(X)}<path d="M${X-9.4},${len-1} l9.8,.8 l-1.6,8 q-3.4,2.6 -6.6,-.4z" fill="#3a2214"/><circle cx="${X-5}" cy="${len+4}" r="1.1" fill="#120a05"/>`; };
  strap(30,"#8c4a24","#5e2f15",184,X=>`<path d="M${X-4},110 C${X-5},130 ${X-8},152 ${X-7.6},180 M${X+5},110 C${X+5.4},130 ${X-1},152 ${X-1.4},181" fill="none" stroke="rgba(240,200,150,.6)" stroke-width=".8" stroke-dasharray="2.4 1.8"/>`);
  strap(70,"#24343f","#16222a",176,X=>Array.from({length:7},(_,i)=>{ const t=i/6, y=114+t*54, cx=X+.6-4.9*Math.pow(t,1.3); return `<path d="M${cx-4.4},${y} L${cx},${y-4.4} L${cx+4.4},${y} L${cx},${y+4.4}Z" fill="${i%2?"#e2a23c":"#c4532b"}"/>`; }).join(""));
  // the cable: a coiled bundle tied at the top, plugs hanging
  s+=`<g filter="url(#wuT)" fill="none" stroke-linecap="round">`; [[0,0,"#101114"],[2.6,1.4,"#25272c"],[-2.4,2.4,"#17181b"],[1,4.4,"#2d3036"],[-1,-1.6,"#1c1e22"]].forEach(([a,b,c])=>s+=`<ellipse cx="${135+a}" cy="${137+b}" rx="${22-Math.abs(a)*.7}" ry="${27-Math.abs(b)*.5}" stroke="${c}" stroke-width="3"/>`); s+=`<path d="M118,128 q2,-14 14,-16" stroke="rgba(255,255,255,.28)" stroke-width="1"/><path d="M147,160 q8,8 6,18 M126,163 q-3,8 1,15" stroke="#17181b" stroke-width="2.8"/></g><rect x="150" y="176" width="6" height="11" rx="1.6" fill="#c9a24c"/><rect x="151.6" y="187" width="2.8" height="8" rx="1.2" fill="#d9dbe0"/><rect x="124.4" y="177" width="6" height="11" rx="1.6" fill="#c9a24c"/><rect x="126" y="188" width="2.8" height="8" rx="1.2" fill="#d9dbe0"/><rect x="129" y="106" width="12" height="10" rx="2" fill="#c4532b"/>`;
  // pegs
  [30,70,135].forEach(X=>s+=`<circle cx="${X+.6}" cy="104.6" r="5.4" fill="rgba(0,0,0,.45)"/><circle cx="${X}" cy="103" r="5.2" fill="url(#wuP)"/><circle cx="${X-1.4}" cy="101.4" r="1.5" fill="rgba(255,240,210,.7)"/>`);
  return `<svg class="sr-a sr-unit" aria-hidden="true" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${hh}" viewBox="0 0 184 206"><defs>
    <linearGradient id="wuW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a3a"/><stop offset="1" stop-color="#744723"/></linearGradient><linearGradient id="wuE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a52"/><stop offset="1" stop-color="#7c4d27"/></linearGradient>
    <linearGradient id="wuB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d38a"/><stop offset="1" stop-color="#8a6426"/></linearGradient><linearGradient id="wuL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd79a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd79a" stop-opacity="0"/></linearGradient>
    <radialGradient id="wuP" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f3d690"/><stop offset="1" stop-color="#7a561f"/></radialGradient><filter id="wuS" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="5"/></filter><filter id="wuT" x="-30%" y="-10%" width="180%" height="125%"><feDropShadow dx="2.4" dy="3" stdDeviation="2" flood-color="#000" flood-opacity=".5"/></filter></defs>${s}</svg>`; }
function accessories(x0, base, k){ let s=`<div class="sr-acc" style="left:${x0}px;top:${base}px;transform:scale(${k})">`;
  const P=(l,t,w,hh,st,inner="")=>`<div class="sr-a" style="left:${l}px;top:${t}px;width:${w}px;height:${hh}px;${st}">${inner}</div>`;
  const shadow=(l,w)=>`<div class="sr-a" style="left:${l-4}px;top:-5px;width:${w+8}px;height:10px;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,.65), transparent 75%)"></div>`;
  const wicker=`repeating-linear-gradient(0deg, rgba(120,90,50,.35) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(120,90,50,.35) 0 1px, transparent 1px 3px), #d8c49a`;
  const diamond=`repeating-linear-gradient(45deg, rgba(200,200,200,.35) 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, rgba(200,200,200,.35) 0 1px, transparent 1px 5px), #15171b`;
  const knobs=(n,w,c)=>Array.from({length:n},(_,i)=>`<i style="position:absolute;left:${6+i*(w-12)/(n-1)-2}px;top:5px;width:4px;height:4px;border-radius:50%;background:${c}"></i>`).join("");
  const gx=100, rx=201;      // the green stack in the middle, the combo beside it; the wall unit hangs on the left
  s+=shadow(gx,96)+shadow(rx,80);
  s+=P(gx,-64,96,64,"border-radius:5px;background:#1f4a3c;box-shadow:0 7px 9px rgba(0,0,0,.5);border:1px solid #0f2b22",`<div style="position:absolute;left:7px;right:7px;top:12px;bottom:7px;border-radius:3px;background:${wicker}"></div><i style="position:absolute;left:-1px;top:-1px;width:7px;height:7px;border-radius:2px;background:#c58a4a"></i><i style="position:absolute;right:-1px;top:-1px;width:7px;height:7px;border-radius:2px;background:#c58a4a"></i>`);
  s+=P(gx+12,-92,72,28,"border-radius:4px;background:#1f4a3c;border:1px solid #0f2b22;box-shadow:0 3px 4px rgba(0,0,0,.45)",`<div style="position:absolute;left:4px;right:4px;top:3px;height:9px;border-radius:2px;background:#111">${knobs(7,64,"#d9d9d9")}</div><div style="position:absolute;left:5px;right:5px;top:14px;bottom:4px;border-radius:2px;background:${wicker}"></div><div style="position:absolute;left:26px;top:-5px;width:20px;height:4px;border-radius:3px 3px 0 0;background:#8a5a2a"></div>`);
  s+=P(rx,-54,80,54,"border-radius:4px;background:#121316;border:1px solid #050506;box-shadow:0 6px 8px rgba(0,0,0,.5)",`<div style="position:absolute;left:14px;right:5px;top:5px;bottom:5px;border-radius:2px;background:${diamond}"></div><i style="position:absolute;left:4px;top:14px;width:6px;height:10px;border-radius:1px;background:#050506"></i><i style="position:absolute;left:4px;top:30px;width:6px;height:10px;border-radius:1px;background:#050506"></i>`);
  s+=P(rx+36,-70,40,16,"border-radius:3px;background:linear-gradient(180deg,#f0f0ee,#cfcfcb);box-shadow:0 2px 3px rgba(0,0,0,.4)",`<i style="position:absolute;left:6px;top:4px;width:14px;height:7px;background:#2f6b4f"></i>`);
  s+=`<svg class="sr-a" style="left:${rx+8}px;top:-70px" width="24" height="18"><path d="M3,16 C3,2 21,2 21,16" fill="none" stroke="#222" stroke-width="2.5"/><rect x="0" y="10" width="6" height="8" rx="2" fill="#222"/><rect x="18" y="10" width="6" height="8" rx="2" fill="#222"/></svg>`;
  return s+"</div>"; }

window.__showroom={ original };   // test hook
})();
