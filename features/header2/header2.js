/* Header v2 (optional feature, see feature.json).
   Every screen header gets the same height and layout:
     left   the app logo (the startup's dot guitar, live with softly shimmering dots or static, chosen in Settings)
            - sub-screens show their back button in its place
     middle a small gold "GUITAR LEARNING LAB" line (or the screen's own kicker), the title and its subtitle
     right  a soundhole: the selected guitar in the middle (tap to change), with six controls round it:
            user, check for updates, progress, appearance, phone sound (red off / green on), settings.
   Removing this folder (and its name from features/enabled.json) brings back the previous headers. */
(function(){
"use strict";
const {h, icon, S, go} = App;
const SC=['#EF6A4A','#F2B24D','#F3D35A','#4FA391','#5B95F5','#A78BFA'];
const LIVE=()=>S.get("logoLive", true);
const FX={a:0.26, r:0.30, white:0.30, pow:4};   // how strongly a dot swells when it shimmers
const reduce=()=>document.documentElement.dataset.motion==="reduce" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

/* ---------------- the logo: the startup guitar in dots ---------------- */
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mix=(a,b,u)=>{ const A=hex(a),B=hex(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
const grad=u=>{ u=((u%1)+1)%1*5; const i=Math.min(4,Math.floor(u)); return mix(SC[i],SC[(i+1)%6===0?5:i+1],u-i); };
const gradC=u=>{ u=Math.max(0,Math.min(1,u))*5; const i=Math.min(4,Math.floor(u)); return mix(SC[i],SC[i+1],u-i); };
const BODY=new Path2D('M172 372 C164 330 132 314 122 342 C116 362 140 388 132 410 C104 442 92 500 110 546 C128 592 176 606 206 601 C248 596 292 574 296 530 C300 490 272 456 263 426 C257 406 273 389 271 368 C269 348 247 350 237 372 C229 388 211 386 206 372 Z');
const NECK=new Path2D('M186 154 L204 154 L207 380 L183 380 Z'), HEAD=new Path2D('M186 156 L183 74 C182 56 197 46 209 52 L216 57 C223 62 221 73 212 76 L207 104 L205 156 Z');
const GUARD=new Path2D('M176 382 C170 400 150 410 146 440 C140 482 160 520 196 528 C228 534 262 520 266 492 C270 466 248 452 246 430 C244 410 256 398 246 386 C236 376 220 392 206 386 C196 382 186 376 176 382 Z');
let DOTS=null;
function dots(){ if(DOTS) return DOTS; DOTS=[]; const c=document.createElement('canvas'); c.width=390; c.height=660; const g=c.getContext('2d',{willReadFrequently:true});
  const PICK=[[195,420],[197,452],[200,488]], BR=[186,512,30,14], KN=[[244,470],[252,494],[256,518]];
  const grab=(draw,step,role,col)=>{ g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.clearRect(0,0,390,660); g.fillStyle='#fff'; draw(); const d=g.getImageData(0,0,390,660).data;
    for(let y=0;y<660;y+=step){ const row=Math.round(y/step); for(let x=(row%2)*step/2;x<390;x+=step){ if(d[(Math.floor(y)*390+Math.floor(x))*4+3]>140) DOTS.push({x,y,role,col:col(x,y),u:(x-110)/190, sp:0.5+Math.random()*0.6, ph:Math.random()*6.28}); } } };
  grab(()=>{ g.fill(BODY); g.globalCompositeOperation='destination-out'; g.fill(GUARD); }, 6.2,'body',(x)=>gradC((x-110)/190));
  grab(()=>{ g.fill(GUARD); g.globalCompositeOperation='destination-out'; PICK.forEach(([a,b])=>g.fillRect(a-17,b-5,34,10)); g.fillRect(...BR); KN.forEach(([a,b])=>{ g.beginPath(); g.arc(a,b,7,0,7); g.fill(); }); }, 7,'guard',()=>'#dfe6f0');
  grab(()=>{ PICK.forEach(([a,b])=>g.fillRect(a-16,b-4.5,32,9)); g.fillRect(...BR); KN.forEach(([a,b])=>{ g.beginPath(); g.arc(a,b,6,0,7); g.fill(); }); }, 4,'hw',()=>'#F2B24D');
  grab(()=>{ g.fill(NECK); g.fill(HEAD); }, 5.2,'neck',(x,y)=>mix('#C98A4B','#F2B24D',Math.max(0,Math.min(1,(y-60)/320))));
  grab(()=>{ for(let k=0;k<6;k++){ g.beginPath(); g.arc(178,66+k*7.4,2.6,0,7); g.fill(); } }, 3,'hw',()=>'#f3f4f6');
  return DOTS; }
function drawLogo(cv,t,live){ const P=dots(), bx=[100,46,300,610], W=cv.width, H=cv.height, k=Math.min(W/(bx[2]-bx[0]), H/(bx[3]-bx[1]));
  const g=cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H);
  g.translate((W-(bx[2]-bx[0])*k)/2,(H-(bx[3]-bx[1])*k)/2); g.scale(k,k); g.translate(-bx[0],-bx[1]); g.globalCompositeOperation='lighter';
  // live: individual dots swell and dim slowly, each on its own timing; a gentle bump, not a flash
  for(const p of P){ const base= p.role==='guard'? 0.55 : 1; let a=base, r= p.role==='hw'? 2.3 : 2.9;
    let w=0; if(live){ const sn=Math.max(0,Math.sin(t*p.sp+p.ph)); w=Math.pow(sn,FX.pow)*(3-2*sn); a=base*(1-FX.a+FX.a*w) + (p.role==='guard'? 0.14*w : 0); r*=1+FX.r*w; }
    g.globalAlpha=Math.min(1,a); g.fillStyle=p.col; g.fillRect(p.x-r,p.y-r,r*2,r*2);
    if(w>0.05 && FX.white>0){ g.globalAlpha=FX.white*w; g.fillStyle='#fff'; const q=r*0.6; g.fillRect(p.x-q,p.y-q,q*2,q*2); } }
  g.globalCompositeOperation='source-over'; g.globalAlpha=1; }
const logos=new Set();
let last=0;
function tick(now){ requestAnimationFrame(tick); if(!LIVE() || reduce() || document.hidden) return; if(now-last<33) return; last=now;   // thirty frames a second keeps the slow swell smooth and still cheap
  logos.forEach(cv=>{ if(!cv.isConnected){ logos.delete(cv); return; } if(cv.offsetParent!==null) drawLogo(cv, now/1000, true); }); }
requestAnimationFrame(tick);
function makeLogo(){ const dpr=Math.min(2, window.devicePixelRatio||1); const cv=h("canvas",{class:"hx-logo-cv", width:String(Math.round(44*dpr)), height:String(Math.round(118*dpr)), "aria-hidden":"true"});
  drawLogo(cv, performance.now()/1000, LIVE() && !reduce()); logos.add(cv);
  return h("button",{type:"button", class:"hx-logo", "aria-label":"Guitar Learning Lab. Go to Today.", onclick:()=>go("today")}, cv); }
function redrawAll(){ logos.forEach(cv=>{ if(cv.isConnected) drawLogo(cv, performance.now()/1000, LIVE() && !reduce()); }); }

/* ---------------- the soundhole controls ---------------- */
const SVG={
  bars:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M5 20V13"/><path d="M12 20V6"/><path d="M19 20v-9"/></svg>',
  look:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/></svg>',
  spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>' };
/* the app wakes its audio on every touch-down, so a tap must use the sound state from just before the finger landed */
let onAtDown=false, downAt=-1e9;
window.addEventListener("pointerdown", e=>{ if(e.target && e.target.closest && e.target.closest('.hx-snd')){ onAtDown=soundOn(); downAt=performance.now(); } }, true);
const soundOn=()=>{ const st=window.soundState? soundState() : {running:false}; return !!st.running; };
function paintSound(){ const on=soundOn(); document.querySelectorAll(".hx-snd").forEach(b=>{ b.classList.toggle("on",on); b.innerHTML=on? SVG.spk : SVG.mute;
  b.setAttribute("aria-pressed",String(on)); b.setAttribute("aria-label", on? "Phone sound is on. Tap to mute." : "Phone sound is off. Tap to turn it on."); }); }
{ const prev=window.onSoundState; window.onSoundState=function(){ try{ prev&&prev(); }catch(e){} paintSound(); }; }
setInterval(()=>{ if(!document.hidden) paintSound(); }, 1500);
const tapSound=()=>{ const was= (performance.now()-downAt<1500)? onAtDown : soundOn(); window.soundMute(was); if(!was){ try{ ctx(); }catch(e){} } setTimeout(paintSound,300); setTimeout(paintSound,900); };
/* the same switch for full-screen views that cover the header (the notation editor) */
window.PhoneSound={ button(cls){ const b=h("button",{type:"button",class:(cls||"")+" hx-snd",onclick:tapSound}); setTimeout(paintSound,0); return b; } };
function initials(){ try{ const u=window.Users&&Users.cur(); const n=((u&&u.name)||"").trim(); return n? n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase() : "?"; }catch(e){ return "?"; } }
/* the guitar circle: the chosen guitar standing upright, its name curved round the top like a soundhole label */
const HX_NAMES={acoustic:"Acoustic", classical:"Classical", twelve:"12-String", electric_sc:"Electric SC", electric_hb:"Electric HB", hollow:"Hollow-body", bass4:"Bass 4", bass5:"Bass 5"};
let hxArcN=0;
function guitarArt(){ try{ const C=70, gh=C*0.76, gw=gh*120/320, top=C*0.19, rr=C/2-5.2, a=1.25, id="hxarc"+(++hxArcN);
    const name=HX_NAMES[Guitar.id]||Guitar.def.name;
    return `<svg class="hx-name" viewBox="0 0 ${C} ${C}" width="${C}" height="${C}" aria-hidden="true"><defs><path id="${id}" d="M ${C/2-rr*Math.sin(a)} ${C/2-rr*Math.cos(a)} A ${rr} ${rr} 0 0 1 ${C/2+rr*Math.sin(a)} ${C/2-rr*Math.cos(a)}"/></defs>
      <text font-size="6.25" font-weight="500" letter-spacing=".25" fill="rgba(195,202,214,.78)"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${name}</textPath></text></svg>
      <div class="hx-gart" style="left:${(C-gw)/2}px;top:${top}px;width:${gw}px;height:${gh}px">${Guitar.art(Guitar.id,{w:gw,h:gh})}</div>`; }catch(e){ return ""; } }
function cluster(){
  const ctr=h("button",{type:"button", class:"hx-ctr", "aria-label":"Your guitar: "+(HX_NAMES[Guitar.id]||"")+". Tap to change.", html:guitarArt(), onclick:()=>{ try{ Guitar.pickSheet(()=>{}); }catch(e){} }});
  const items=[
    ["hx-user", ()=>{ try{ window.UserMenu(); }catch(e){ go("settings"); } }, "Switch user", `<b>${initials()}</b>`],
    ["updbtn hx-upd", ()=>{ try{ AppUpdate.tap(); }catch(e){} }, "Check for app updates", icon("loop",15,2.4)],
    ["hx-prog", ()=>go("progress"), "Progress", SVG.bars],
    ["hx-look", ()=>go("appearance"), "Appearance", SVG.look],
    ["hx-snd", tapSound, "Phone sound", SVG.mute],
    ["hx-set", ()=>go("settings"), "Settings", SVG.gear] ];
  const c=h("div",{class:"hx-sh", role:"group", "aria-label":"Guitar and controls"}, h("span",{class:"hx-glow", "aria-hidden":"true"}), ctr);
  items.forEach(([cls,fn,label,html],k)=>{ const b=h("button",{type:"button", class:"hx-o "+cls, "aria-label":label, title:label, html, onclick:fn}); b.style.setProperty("--a", (-90+k*60)+"deg"); c.appendChild(b); });
  return c; }
document.addEventListener("guitarchange",()=>document.querySelectorAll(".hx-ctr").forEach(b=>{ b.innerHTML=guitarArt(); b.setAttribute("aria-label","Your guitar: "+(HX_NAMES[Guitar.id]||"")+". Tap to change."); }));

/* ---------------- rebuild each screen header into the new layout ---------------- */
function greetingOf(text){ return String(text||"").split(",")[0].trim(); }
function upgrade(sc){ const hd=sc && sc.querySelector(":scope > .shead"); if(!hd || hd.classList.contains("hx")) return;
  const tt=hd.querySelector(".tt"), h1=tt&&tt.querySelector("h1"); if(!h1) return;
  const back=hd.querySelector(".back"); const isToday=sc.id==="s-today";
  hd.classList.add("hx"); if(back) hd.classList.add("hx-sub");
  // left: logo (root screens) or the back button (sub-screens)
  hd.insertBefore(back || makeLogo(), hd.firstChild);
  // title block: a gold brand line (or the screen's own kicker), title, subtitle
  let k=tt.querySelector(".kick"); if(!k){ k=h("span",{class:"kick"}); tt.insertBefore(k, h1); }
  if(!back || !k.textContent.trim()) k.textContent="Guitar Learning Lab";
  k.classList.add("hx-kick");
  if(isToday){ const gr=greetingOf(h1.textContent), sp=gr.indexOf(' '); h1.textContent=''; if(sp>0){ const w2=gr.slice(sp+1); h1.append(gr.slice(0,sp), h('br'), w2.charAt(0).toUpperCase()+w2.slice(1)); } else h1.textContent=gr; h1.classList.add('hx-2l'); let sub=tt.querySelector(".ssub"); if(!sub){ sub=h("span",{class:"ssub"}); tt.appendChild(sub); }
    const now=new Date(); sub.textContent=now.toLocaleDateString(undefined,{weekday:"short", day:"numeric", month:"short"}); }
  // right: the soundhole; the old controls stay in the page (hidden) so everything that updates them keeps working
  const act=hd.querySelector(".act"); if(act) act.classList.add("hx-old"); const td=hd.querySelector(".tdate"); if(td) td.classList.add("hx-old");
  hd.appendChild(cluster()); paintSound();
  try{ const st=AppUpdate.state(); hd.querySelectorAll(".hx-upd").forEach(b=>b.classList.toggle("has", !!st.ready)); }catch(e){}
}
function upgradeAll(){ document.querySelectorAll(".screen").forEach(upgrade); }
document.addEventListener("screen", ()=>{ upgradeAll(); });
setTimeout(upgradeAll, 0);

/* ---------------- grille cloth on the header (on by default; Settings > Header texture) ---------------- */
const GRILLE=()=>S.get("hdrGrille", true);
const paintGrille=()=>document.documentElement.classList.toggle("hx-grille", !!GRILLE());
paintGrille();

/* ---------------- Settings: live or static logo ---------------- */
try{ const st=App.screens.settings, sb=st.build;
  st.build=function(b,p,el){ sb.call(this,b,p,el);
    const mk=(val,label,sub)=>{ const i=h("input",{type:"radio", name:"logoLive", value:val}); i.checked= String(LIVE())===val; i.onchange=()=>{ S.set("logoLive", val==="true"); redrawAll(); };
      return h("label",{class:"hx-opt"}, i, h("span",{}, h("b",{text:label}), h("span",{class:"tiny muted", text:sub}))); };
    b.appendChild(App.card(App.h2row("Header logo"), mk("true","Live","The guitar's dots shimmer softly"), mk("false","Static","The guitar stays still")));
    b.appendChild(App.card(App.h2row("Header texture"), h("p",{class:"tiny muted", text:"A fine amplifier grille cloth behind the header, or the plain colour."}),
      App.seg([["on","Grille cloth"],["off","Plain"]], GRILLE()? "on":"off", v=>{ S.set("hdrGrille", v==="on"); paintGrille(); }))); };
}catch(e){}
window.__header2={ upgradeAll, drawLogo, FX, dots, paintGrille };
})();
