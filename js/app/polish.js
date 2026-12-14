/* Usability polish: tab-matching titles, icons instead of emoji on older screens, a Display options sheet in Scales,
   a mode-aware Notation toolbar, a tappable streak with a weekly ring, small motion (tick pop, growing line, confetti). */
(function(){
"use strict";
const {h, icon, escH, S, go, sheet, Log} = App;
const reduced=()=>document.documentElement.dataset.motion==="reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- titles match the tabs; the longer name becomes a subtitle ---------- */
[["learn","Learn","Your course"],["play","Play","Practice room"],["songs","Songs","Learn from sheet music"],["tools","Tools","Toolbox"]].forEach(([k,t,sub])=>{ const d=App.screens[k]; if(d){ d.title=t; d.kicker=""; d.subtitle=sub; } });

/* ---------- emoji and symbol prefixes on older buttons become app icons ---------- */
const LEAD=[[/^\s*(▶️?|►)\s*/,"playf"],[/^\s*(■|⏹️?)\s*/,"stop"],[/^\s*🔁\s*/,"loop"],[/^\s*◀\s*/,"back"],[/^\s*👀\s*/,"eye"],[/^\s*✏️?\s*/,"pencil"],[/^\s*👆\s*/,"hand"],[/^\s*🎤\s*/,"mic"],[/^\s*⚙️?\s*/,"gear"],[/^\s*＋\s*/,"plus"],[/^\s*✕\s*/,"x"],[/^\s*🔊\s*/,"playf"]];
function fix(b){ if(!b || b.closest(".tkey")) return; const tn=[...b.childNodes].find(n=>n.nodeType===3 && n.textContent.trim()); if(!tn) return;
  if(tn===b.firstChild || (b.firstChild && b.firstChild.nodeType===3 && !b.firstChild.textContent.trim() && b.firstChild.nextSibling===tn)){
    for(const [re,ic] of LEAD){ if(re.test(tn.textContent)){ tn.textContent=tn.textContent.replace(re,""); const sp=document.createElement("span"); sp.className="mi licon"; sp.setAttribute("aria-hidden","true"); sp.innerHTML=icon(ic,15,2.4); b.insertBefore(sp, tn); break; } } }
  const last=[...b.childNodes].filter(n=>n.nodeType===3 && n.textContent.trim()).pop();
  if(last && /\s*▶\s*$/.test(last.textContent) && !/^\s*▶/.test(last.textContent)){ last.textContent=last.textContent.replace(/\s*▶\s*$/,""); const sp=document.createElement("span"); sp.className="mi licon"; sp.setAttribute("aria-hidden","true"); sp.innerHTML=icon("chev",15,2.4); b.appendChild(sp); } }
const RX=/^\s*(▶|►|■|⏹|🔁|◀|👀|✏|👆|🎤|⚙|＋|✕|🔊)|▶\s*$/;
function scan(root){ (root||document).querySelectorAll("#app button, #app .btn, .sheet button").forEach(b=>{ if(RX.test(b.textContent)) fix(b); }); }
let pend=false; const mo=new MutationObserver(()=>{ if(pend) return; pend=true; requestAnimationFrame(()=>{ pend=false; scan(); }); });
mo.observe(document.body,{subtree:true, childList:true, characterData:true}); setTimeout(()=>scan(),400);

/* ---------- Scales: the less-used display settings move into a sheet ---------- */
const sc=App.screens.scales, scShow=sc.show;
sc.show=function(b,p,el){ scShow.call(this,b,p,el);
  if(el._dispBtn) return; const stop=document.getElementById("stopPlay"); if(!stop) return;
  const ids=[["labelChips",".ctl"],["repTurn","label"],["clickOn","label"],["showOthers","label"],["pcRings","label"],["pcSwatches",null]];
  const nodes=()=>ids.map(([id,up])=>{ const n=document.getElementById(id); return n? (up? n.closest(up) : n) : null; }).filter(Boolean);
  const bt=h("button",{type:"button", class:"btn ghost dispbtn", html:icon("eye",15,2.4)+"Display options"});
  bt.onclick=()=>{ const ns=nodes(); const marks=ns.map(n=>{ const c=document.createComment("disp"); n.parentNode.insertBefore(c,n); return c; });
    sheet((sh,close)=>{ sh.appendChild(App.h2row("Display options","Scales")); const box=h("div",{class:"dispbox"}); ns.forEach(n=>box.appendChild(n)); sh.appendChild(box); sh.appendChild(App.btn("Done",{pri:true, full:true, on:()=>close()})); },
      {label:"Display options", onClose:()=>{ ns.forEach((n,i)=>{ if(marks[i].parentNode) marks[i].replaceWith(n); }); }}); };
  stop.parentNode.insertBefore(bt, stop.nextSibling); el._dispBtn=bt;
  // keep them out of the main view
  const hideRow=()=>nodes().forEach(n=>n.classList.add("indisp")); hideRow(); };

/* ---------- Notation: the staff comes first and the tools follow the mode ---------- */
if(typeof window.nbRender==="function"){ const nr=window.nbRender; window.nbRender=function(){ const r=nr.apply(this,arguments); try{ const m=(typeof nb!=="undefined"&&nb.mode)||"view"; const s=document.getElementById("s-notation"); if(s) s.dataset.nbmode=m; }catch(e){} return r; }; }
const nt=App.screens.notation, ntb=nt.build;
nt.build=function(b,p,el){ ntb.call(this,b,p,el); try{ const bar=b.firstElementChild; const sw=document.querySelector("#view-notation .nbscorewrap"); if(bar && sw && bar!==sw){ bar.classList.add("nbtoolsrow"); sw.parentNode.insertBefore(bar, sw.nextSibling); }
  const fs=[...b.querySelectorAll(".nbtoolsrow button")].find(x=>/Full screen/.test(x.textContent)); if(fs) fs.hidden=true; const m=(typeof nb!=="undefined"&&nb.mode)||"view"; el.dataset.nbmode=m; }catch(e){} };

document.addEventListener("click", e=>{ if(e.target.closest && e.target.closest(".nbmode")) setTimeout(()=>{ try{ const s=document.getElementById("s-notation"); if(s && typeof nb!=="undefined") s.dataset.nbmode=nb.mode; }catch(_){} },0); });

/* ---------- Today: the streak opens Progress and shows this week's minutes ---------- */
function weekMin(){ const m=Log.minutes(); let t=0; for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()-i); const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; t+=m[k]||0; } return t; }
const td=App.screens.today, tdb=td.build;
td.build=function(b,p,el){ tdb.call(this,b,p,el);
  const old=el.querySelector(".shead .tdate .pill"); if(old){ const goal=S.get("weekGoal",S.get("dailyGoal",20)*7), wm=Math.round(weekMin()), f=Math.min(1,wm/Math.max(1,goal)), r=7, C=2*Math.PI*r, n=Log.streak();
    const nb=h("button",{type:"button", class:"pill streakbtn", "aria-label":`${n} day streak, ${wm} of ${goal} minutes this week. Open Progress.`, onclick:()=>go("progress"),
      html:`${icon("flame",14,2.2)}<span>${n} day${n===1?"":"s"}</span><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="2.6"/><circle cx="9" cy="9" r="${r}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 9 9)"/></svg>`});
    old.replaceWith(nb); }
  // motion for the step just ticked
  const a=Today._anim; Today._anim=null; if(a && !reduced()){ const st=el.querySelector(`.rstep[data-key="${CSS.escape(a.key)}"]`); if(st){ st.classList.add(a.on?"justdone":"justundone"); } } };

/* ---------- confetti when the plan or the tuner finishes ---------- */
App.confetti=function(){ if(reduced()) return; const cv=h("canvas",{class:"confetti", "aria-hidden":"true"}); document.body.appendChild(cv); const W=cv.width=innerWidth*devicePixelRatio, H=cv.height=innerHeight*devicePixelRatio; const g=cv.getContext("2d");
  const cols=["#1f9d6b","#2f7be5","#f2a93b","#e5484d","#8b5cf6","#14b8a6"]; const P=[...Array(110)].map(()=>({x:W/2+(Math.random()-0.5)*W*0.3, y:H*0.32, vx:(Math.random()-0.5)*W*0.018, vy:-(Math.random()*H*0.018+H*0.006), r:(Math.random()*5+4)*devicePixelRatio, a:Math.random()*6, va:(Math.random()-0.5)*0.3, c:cols[Math.floor(Math.random()*cols.length)]}));
  const t0=performance.now(); (function f(t){ const k=(t-t0)/1600; g.clearRect(0,0,W,H); P.forEach(p=>{ p.vy+=H*0.0009; p.x+=p.vx; p.y+=p.vy; p.a+=p.va; g.save(); g.globalAlpha=Math.max(0,1-k); g.translate(p.x,p.y); g.rotate(p.a); g.fillStyle=p.c; g.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); g.restore(); }); if(k<1) requestAnimationFrame(f); else cv.remove(); })(t0); };
const tg=Today.toggle.bind(Today);
Today.toggle=function(key, only){ const before=Today.setInfo? Today.setInfo().all : false; const was=Today.done().includes(key); tg(key, only); const now=Today.done().includes(key);
  if(now!==was) Today._anim={key, on:now}; if(!before && Today.setInfo && Today.setInfo().all) setTimeout(()=>App.confetti(),250); };
})();
