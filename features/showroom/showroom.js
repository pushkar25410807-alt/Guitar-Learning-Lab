/* Guitar showroom (optional feature, see feature.json).
   The instrument chooser becomes a small 3D guitar shop: a dark walnut slat wall with the eight guitars on two rails,
   glass name plates, a polished concrete floor with a round rug, amps along the wall, and a floor-standing touch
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
function rugTex(){ if(RUG) return RUG; const c=document.createElement("canvas"); c.width=640; c.height=320; const g=c.getContext("2d");
  g.fillStyle="#e6e0d4"; g.fillRect(0,0,640,320); let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const cols=[[140,143,150],[166,150,128],[245,242,234],[120,124,132],[188,160,104]];
  for(let i=0;i<26;i++){ const c0=cols[Math.floor(rnd()*4)], x=rnd()*640, y=rnd()*320, r=40+rnd()*120, gr=g.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,`rgba(${c0},${.18+rnd()*.2})`); gr.addColorStop(1,`rgba(${c0},0)`); g.fillStyle=gr; g.fillRect(0,0,640,320); }
  for(let i=0;i<9000;i++){ const c0=cols[rnd()<.06?4:Math.floor(rnd()*4)]; g.fillStyle=`rgba(${c0},${.08+rnd()*.3})`; g.fillRect(rnd()*640, rnd()*320, 1+rnd()*5, 1+rnd()*2.5); }
  try{ RUG=c.toDataURL("image/jpeg",.85); }catch(e){ RUG=""; } return RUG; }


Guitar.pickSheet=function(onChange){
  if(innerHeight<600) return original(onChange);
  sheet((sh, close)=>{
    sh.classList.add("showroom-sheet");
    const SH=Math.round(Math.min(innerHeight*0.86, 900)); sh.style.height=SH+"px";
    const room=h("div",{class:"sr-room"}); sh.appendChild(room);
    const W=room.clientWidth||sh.clientWidth||innerWidth, RH=SH;
    /* one-point perspective: the back wall is the panel scaled about the vanishing point */
    const SW=Math.round(W*0.128), CT=56, s=(W-2*SW)/W, VPy=CT/(1-s), FL=Math.round(RH-(RH-VPy)*(1-s)), wx0=SW, wx1=W-SW;
    const rail1=CT+12, gh=Math.max(120, Math.min(Math.min(240, 168*Math.max(1,W/390)), Math.floor((FL-152-rail1)/2), Math.floor(((wx1-wx0)/4-10)*320/120))), gw=gh*120/320, rail2=rail1+gh+36;
    const platesBottom=rail2+gh+32, gx=k=>wx0+(wx1-wx0)/4*(k+.5);
    const poly=(pts,bg,extra="")=>`<div class="sr-p" style="clip-path:polygon(${pts.map(p=>p[0]+"px "+p[1]+"px").join(",")});background:${bg};${extra}"></div>`;
    const WALL=`repeating-linear-gradient(90deg, rgba(0,0,0,.42) 0 2px, transparent 2px 24px), repeating-linear-gradient(90deg, rgba(255,210,160,.05) 0 1px, transparent 1px 5px, rgba(0,0,0,.06) 5px 7px, transparent 7px 12px), linear-gradient(180deg,#5b3920,#3c2413)`;
    let sc="";   // the room itself, in low light
    sc+=`<div class="sr-a" style="left:${wx0}px;top:${CT}px;width:${wx1-wx0}px;height:${FL-CT}px;background:${WALL}"></div>`;
    sc+=`<div class="sr-a" style="left:${wx0}px;top:${CT}px;width:${wx1-wx0}px;height:${FL-CT}px;background:radial-gradient(130% 60% at 50% 0%, transparent, rgba(30,15,5,.38))"></div>`;
    sc+=poly([[0,0],[wx0,CT],[wx0,FL],[0,RH]], `linear-gradient(90deg, rgba(20,10,4,.6), rgba(20,10,4,.3)), ${WALL}`);
    sc+=poly([[W,0],[wx1,CT],[wx1,FL],[W,RH]], `linear-gradient(270deg, rgba(20,10,4,.6), rgba(20,10,4,.3)), ${WALL}`);
    sc+=poly([[0,0],[W,0],[wx1,CT],[wx0,CT]], `linear-gradient(180deg,#121418,#2a2d33)`);
    sc+=poly([[wx0,FL],[wx1,FL],[W,RH],[0,RH]], `radial-gradient(90% 70% at 50% 30%, #8a8d92, #5d6066)`);
    { const ry0=FL+Math.round((RH-FL)*0.2), rw=W*0.8; const rug=rugTex();
      sc+=`<div class="sr-a" style="left:${W/2-rw/2}px;top:${ry0}px;width:${rw}px;height:${(RH-ry0)*1.25}px;border-radius:50%;background:${rug?`url(${rug}) center/cover`:"#ddd5c6"};box-shadow:inset 0 0 0 1.5px rgba(120,105,85,.6), 0 3px 6px rgba(0,0,0,.35)"></div>`; }
    sc+=`<div class="sr-a" style="left:${wx0}px;top:${FL-6}px;width:${wx1-wx0}px;height:6px;background:linear-gradient(180deg,#6b4526,#3b2414)"></div>`;
    [rail1,rail2].forEach(ry=>{ sc+=`<div class="sr-a" style="left:${wx0+8}px;top:${ry}px;width:${wx1-wx0-16}px;height:14px;border-radius:2px;background:linear-gradient(180deg,#2b2f36,#121418);box-shadow:0 5px 8px rgba(0,0,0,.45)"></div>`; });
    sc+=accessories(wx0, FL+5);
    /* the guitars (each one lit or in low light), their holders, cones of light and plates */
    let gs="";
    IDS.forEach((id,i)=>{ const ry=i<4? rail1 : rail2, x=gx(i%4), [n,sub]=PLATE[id];
      gs+=`<div class="sr-g" data-id="${id}">
        ${cone(x, ry+11, gw, gh)}
        <button type="button" class="sr-hit" data-id="${id}" aria-label="${esc(n+", "+sub)}" style="left:${x-gw/2-4}px;top:${ry-6}px;width:${gw+8}px;height:${gh+34}px"></button>
        <div class="sr-art" style="left:${x-gw/2}px;top:${ry-6}px;width:${gw}px;height:${gh}px">${Guitar.art(id,{w:gw,h:gh})}</div>
        <div class="sr-yoke" style="left:${x-9}px;top:${ry+2}px"></div><div class="sr-led" style="left:${x-3}px;top:${ry+10}px"></div>
        <div class="sr-plate" style="left:${x-37}px;top:${ry+gh+2}px"><i></i><i></i><i></i><i></i>
          <b style="${n.length>8?"font-size:7.6px;letter-spacing:.03em":""}">${esc(n)}</b><span>${esc(sub)}</span></div></div>`; });
    /* the kiosk */
    const kw=120, kTop=platesBottom+5, kh=Math.max(170, Math.min(260, RH-14-kTop)), kx=W-kw-30, ky=RH-14-kh, scrH=Math.round(kh*0.85);
    const ks=`<div class="sr-kshadow" style="left:${kx-16}px;top:${ky+kh-14}px;width:${kw+44}px"></div>
      <div class="sr-kiosk" style="left:${kx}px;top:${ky}px;width:${kw}px;height:${kh}px"><div class="sr-kbody">
        <div class="sr-kbase" style="top:${kh-24}px"></div><div class="sr-kbase2" style="top:${kh-3}px"></div><div class="sr-kcase"></div>
        <div class="sr-scr" style="height:${scrH}px"><div class="sr-sheen"></div><div class="sr-kin">
          <div class="sr-k1 sr-in" style="--i:0">YOUR INSTRUMENT</div>
          <div class="sr-kname sr-in" style="--i:1"><b></b><span></span></div>
          <div class="sr-kopt sr-in" style="--i:2"></div>
          <div class="sr-kacts">
            <button type="button" class="sr-kb pri sr-in" style="--i:3" data-act="hear"><span class="sr-ic">${PLAY}</span><span>Hear it</span></button>
            <button type="button" class="sr-kb sr-in" style="--i:4" data-act="learn"><span class="sr-ic">${App.icon("book")}</span><span>Guitar types<br>&amp; pickups</span></button>
            <button type="button" class="sr-kb sr-in" style="--i:5" data-act="rig"><span class="sr-ic">${App.icon("bolt")}</span><span>My rig</span></button></div></div>
          <div class="sr-more" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></div></div>
        <div class="sr-kbtn"></div></div></div>`;
    room.innerHTML=`<div class="sr-scene">${sc}</div><div class="sr-guitars">${gs}</div>${ks}`;
    sh.querySelector(".grab") && sh.insertBefore(sh.querySelector(".grab"), null);

    /* state */
    const kname=room.querySelector(".sr-kname"), kopt=room.querySelector(".sr-kopt"), kin=room.querySelector(".sr-kin"), more=room.querySelector(".sr-more");
    /* the kiosk screen scrolls with a swipe when its content is taller than the screen; a soft fade and a gold chevron say there is more */
    const moreCheck=()=>{ more.classList.toggle("show", kin.scrollTop+kin.clientHeight < kin.scrollHeight-2); };
    kin.addEventListener("scroll", moreCheck, {passive:true});
    function paint(swing){ const id=Guitar.id;
      room.querySelectorAll(".sr-g").forEach(g=>{ const on=g.dataset.id===id; g.classList.toggle("on", on); g.querySelector(".sr-hit").setAttribute("aria-pressed", on? "true":"false");
        if(on && swing && !reduce()){ const a=g.querySelector(".sr-art"); a.classList.remove("swing"); void a.offsetWidth; a.classList.add("swing"); } });
      kname.querySelector("b").textContent=Guitar.def.name; kname.querySelector("b").style.fontSize= Guitar.def.name.length>9? "13.5px" : "";
      kname.querySelector("span").textContent=(PLATE[id]||["",Guitar.def.sub])[1];
      const d=Guitar.def; kopt.innerHTML="";
      const chipRow=(list,cur,on)=>{ list.forEach(([v,l])=>{ const b=h("button",{type:"button", class:"sr-chip"+(v===cur?" on":""), text:l, "aria-pressed":v===cur?"true":"false", onclick:()=>on(v)}); kopt.appendChild(b); }); };
      kopt.classList.toggle("four", !!d.bass);
      if(d.pick) chipRow([["neck","Neck"],["middle","Middle"],["bridge","Bridge"]], Guitar.pickpos, v=>{ Guitar.set({pickpos:v}); paint(); onChange&&onChange(); });
      else if(d.bass) chipRow(Object.keys(Guitar.BSTYLE).map(k=>[k,Guitar.BSTYLE[k][0]]), Guitar.bstyle, v=>{ Guitar.set({bstyle:v}); Guitar.load().then(()=>Guitar.riff()); paint(); onChange&&onChange(); });
      kopt.hidden=!(d.pick||d.bass); requestAnimationFrame(moreCheck); }
    function swap(){ if(reduce()) return paint(true); const scr=room.querySelector(".sr-scr"); scr.classList.remove("swap"); void scr.offsetWidth; scr.classList.add("swap"); setTimeout(()=>paint(false), 180); }
    room.addEventListener("click", e=>{
      const hit=e.target.closest(".sr-hit");
      if(hit){ const k=hit.dataset.id; if(k===Guitar.id){ Guitar.load().then(()=>Guitar.riff()); return; }
        const was=Inst.isBass(); Guitar.set({inst:k});
        if(was===Inst.isBass()){ paint(true); swap(); onChange&&onChange(); Guitar.load().then(()=>Guitar.riff()); } else close(); return; }
      const b=e.target.closest(".sr-kb"); if(!b) return;
      b.classList.remove("tap"); void b.offsetWidth; b.classList.add("tap");
      if(b.dataset.act==="hear"){ Guitar.load().then(()=>Guitar.riff()); }
      else if(b.dataset.act==="rig"){ close(); go("rig"); }
      else if(b.dataset.act==="learn"){ close(); go("guide","g-tg-pickups"); } });
    paint(false);
    if(!reduce()) room.classList.add("boot");
    setTimeout(moreCheck, 900);
  },{label:"Choose your instrument"});
};

function cone(x, y0, gw, gh){ const len=gh*1.02, wb=gw*1.25, id="src"+Math.random().toString(36).slice(2,8);
  return `<svg class="sr-cone" style="left:${x-wb-10}px;top:${y0-4}px" width="${2*wb+20}" height="${len+20}" aria-hidden="true">
    <defs><radialGradient id="${id}g" cx="${wb+10}" cy="4" r="${len}" gradientUnits="userSpaceOnUse" gradientTransform="translate(${wb+10} 4) scale(.62 1) translate(${-(wb+10)} -4)">
      <stop offset="0" stop-color="#FFF6DE" stop-opacity=".95"/><stop offset=".18" stop-color="#FFE9BE" stop-opacity=".62"/><stop offset=".6" stop-color="#FFD9A0" stop-opacity=".26"/><stop offset="1" stop-color="#FFD39A" stop-opacity="0"/></radialGradient>
      <filter id="${id}b" x="-30%" y="-10%" width="160%" height="130%"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <path d="M${wb+10-3},4 L${wb+10+3},4 L${2*wb+10},${len} Q${wb+10},${len+18} 10,${len} Z" fill="url(#${id}g)" filter="url(#${id}b)"/></svg>`; }

/* amps and cabinets standing on the floor against the wall (decoration only) */
function accessories(x0, base){ const k=0.86; let s=`<div class="sr-acc" style="left:${x0}px;top:${base}px;transform:scale(${k})">`;
  const P=(l,t,w,hh,st,inner="")=>`<div class="sr-a" style="left:${l}px;top:${t}px;width:${w}px;height:${hh}px;${st}">${inner}</div>`;
  const shadow=(l,w)=>`<div class="sr-a" style="left:${l-4}px;top:-5px;width:${w+8}px;height:10px;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,.65), transparent 75%)"></div>`;
  const wicker=`repeating-linear-gradient(0deg, rgba(120,90,50,.35) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(120,90,50,.35) 0 1px, transparent 1px 3px), #d8c49a`;
  const cloth=`repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 3px), repeating-linear-gradient(-45deg, rgba(0,0,0,.3) 0 1px, transparent 1px 3px), #6f737a`;
  const diamond=`repeating-linear-gradient(45deg, rgba(200,200,200,.35) 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, rgba(200,200,200,.35) 0 1px, transparent 1px 5px), #15171b`;
  const knobs=(n,w,c)=>Array.from({length:n},(_,i)=>`<i style="position:absolute;left:${6+i*(w-12)/(n-1)-2}px;top:5px;width:4px;height:4px;border-radius:50%;background:${c}"></i>`).join("");
  const mx=104, rx=196;
  s+=shadow(2,96)+shadow(mx,84)+shadow(rx,80);
  s+=P(2,-64,96,64,"border-radius:5px;background:#1f4a3c;box-shadow:0 7px 9px rgba(0,0,0,.5);border:1px solid #0f2b22",`<div style="position:absolute;left:7px;right:7px;top:12px;bottom:7px;border-radius:3px;background:${wicker}"></div><i style="position:absolute;left:-1px;top:-1px;width:7px;height:7px;border-radius:2px;background:#c58a4a"></i><i style="position:absolute;right:-1px;top:-1px;width:7px;height:7px;border-radius:2px;background:#c58a4a"></i>`);
  s+=P(14,-92,72,28,"border-radius:4px;background:#1f4a3c;border:1px solid #0f2b22;box-shadow:0 3px 4px rgba(0,0,0,.45)",`<div style="position:absolute;left:4px;right:4px;top:3px;height:9px;border-radius:2px;background:#111">${knobs(7,64,"#d9d9d9")}</div><div style="position:absolute;left:5px;right:5px;top:14px;bottom:4px;border-radius:2px;background:${wicker}"></div><div style="position:absolute;left:26px;top:-5px;width:20px;height:4px;border-radius:3px 3px 0 0;background:#8a5a2a"></div>`);
  s+=P(mx,-70,84,70,"border-radius:4px;background:#1a1b1f;border:1px solid #0a0a0c;box-shadow:0 7px 9px rgba(0,0,0,.55)",`<div style="position:absolute;left:6px;right:6px;top:6px;bottom:10px;border-radius:3px;background:${cloth}"></div><div style="position:absolute;left:6px;right:6px;bottom:3px;height:4px;background:#0d0d0f"></div>`);
  s+=P(mx+6,-92,72,22,"border-radius:3px;background:linear-gradient(180deg,#2a2b30,#141518);border:1px solid #0a0a0c",`<div style="position:absolute;left:4px;right:4px;top:3px;height:8px;background:#0c0c0e">${knobs(8,64,"#cfcfcf")}</div><div style="position:absolute;left:8px;bottom:3px;width:24px;height:4px;background:#b9b9b9"></div>`);
  s+=P(mx+16,-104,52,12,"border-radius:2px;background:linear-gradient(180deg,#3a3c42,#1a1b1f);border:1px solid #0a0a0c",knobs(6,52,"#e0e0e0"));
  s+=P(rx,-54,80,54,"border-radius:4px;background:#121316;border:1px solid #050506;box-shadow:0 6px 8px rgba(0,0,0,.5)",`<div style="position:absolute;left:14px;right:5px;top:5px;bottom:5px;border-radius:2px;background:${diamond}"></div><i style="position:absolute;left:4px;top:14px;width:6px;height:10px;border-radius:1px;background:#050506"></i><i style="position:absolute;left:4px;top:30px;width:6px;height:10px;border-radius:1px;background:#050506"></i>`);
  s+=P(rx+36,-70,40,16,"border-radius:3px;background:linear-gradient(180deg,#f0f0ee,#cfcfcb);box-shadow:0 2px 3px rgba(0,0,0,.4)",`<i style="position:absolute;left:6px;top:4px;width:14px;height:7px;background:#2f6b4f"></i>`);
  s+=`<svg class="sr-a" style="left:${rx+8}px;top:-70px" width="24" height="18"><path d="M3,16 C3,2 21,2 21,16" fill="none" stroke="#222" stroke-width="2.5"/><rect x="0" y="10" width="6" height="8" rx="2" fill="#222"/><rect x="18" y="10" width="6" height="8" rx="2" fill="#222"/></svg>`;
  return s+"</div>"; }

window.__showroom={ original };   // test hook
})();
