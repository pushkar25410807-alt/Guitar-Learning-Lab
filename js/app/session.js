/* Guided daily session (one button runs today's plan in order, with a timer and a reflection at the end),
   the floating mini player (keeps play/tempo in reach when the main player scrolls away),
   and landscape support for score screens. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, sheet, Log} = App;

/* ===================== guided session ===================== */
const Session = {
  get st(){ const s=S.get("session",null); return s && s.day===Log.day()? s : null; },
  items(){ const goal=S.get("dailyGoal",20); const plan=Today.plan(); const tot=plan.reduce((a,x)=>a+x.min,0)||1; const k=goal/tot;
    return plan.map(x=>Object.assign({}, x, {min: Math.max(1, Math.round(x.min*k))})); },
  start(fromKey){ const items=this.items(); let i=0; if(fromKey){ const j=items.findIndex(x=>x.key===fromKey); if(j>=0) i=j; } else { const done=Today.done(); const j=items.findIndex(x=>!done.includes(x.key)); i= j<0? 0 : j; }
    S.set("session",{day:Log.day(), i, keys:items.map(x=>x.key), mins:items.map(x=>x.min), left:items[i].min*60, started:Date.now(), paused:false});
    this.open(); this.bar(); },
  cur(){ const st=this.st; if(!st) return null; const items=this.items(); return items.find(x=>x.key===st.keys[st.i]) || items[st.i] || null; },
  open(){ const it=this.cur(); if(it) it.open(); },
  next(skip){ const st=this.st; if(!st) return; const it=this.cur(); if(it && !skip) Today.toggle(it.key,true);
    st.i++; if(st.i>=st.keys.length){ S.set("session",Object.assign(st,{finished:true})); this.end(true); return; }
    const items=this.items(); st.left=(st.mins[st.i]||items[st.i]?.min||5)*60; S.set("session",st); this.open(); this.bar(); },
  stop(){ const st=this.st; S.set("session",null); this.bar(); if(st && st.i>0) this.reflect(); },
  end(full){ S.set("session",null); this.bar(); this.reflect(full); },
  reflect(full){
    sheet((sh, close)=>{ const r={feel:"ok", well:"", next:""};
      sh.appendChild(h("h2",{style:"margin:0;font-size:21px", text: full? "Session complete 🎸" : "Before you go"}));
      sh.appendChild(h("p",{class:"p", text:"Thirty seconds of reflection makes tomorrow's practice better. Your teacher reads these in the weekly review."}));
      sh.appendChild(h("span",{class:"lbl2", text:"How did it feel?"})); sh.appendChild(chips([["easy","Easy"],["ok","Just right"],["hard","Hard"]], r.feel, v=>{ r.feel=v; }));
      const w=h("textarea",{class:"inp", rows:"2", placeholder:"What improved today?", "aria-label":"What improved today"}); const n=h("textarea",{class:"inp", rows:"2", placeholder:"What will you work on next time?", "aria-label":"What to work on next"});
      sh.append(w, n, h("div",{class:"row2"}, btn("Save",{pri:true, icon:"check", on:()=>{ const all=S.get("reflections",[]); all.push({day:Log.day(), t:Date.now(), feel:r.feel, well:w.value.trim(), next:n.value.trim(), min:Math.round(Log.today())}); S.set("reflections", all.slice(-120)); close(); toast("Saved. See you tomorrow!"); go("today",null,{replace:true}); }}), btn("Skip",{on:()=>{ close(); go("today",null,{replace:true}); }})));
    },{label:"Reflection"});
  },
  tick(){ const st=this.st; if(!st || st.paused || document.hidden) return; st.left=Math.max(0, st.left-1); S.set("session",st); this.paint();
    if(st.left===0 && !st.chimed){ st.chimed=true; S.set("session",st); try{ const c=ctx(); Sound.toneAt(84, c.currentTime+0.02, 0.15, 0.4, "sine"); Sound.toneAt(91, c.currentTime+0.25, 0.12, 0.6, "sine"); }catch(e){} toast("Time for the next step: tap Next when you're ready", 5000); } },
  bar(){ let b=document.getElementById("sessBar"); const st=this.st;
    if(!st){ if(b) b.remove(); document.body.classList.remove("insession"); return; }
    if(!b){ b=h("div",{id:"sessBar", role:"region", "aria-label":"Today's session"}); document.body.appendChild(b); }
    document.body.classList.add("insession"); const it=this.cur();
    b.innerHTML=""; const meta=h("button",{type:"button", class:"sb-meta", "aria-label":"Go back to this step", onclick:()=>this.open()}, h("span",{class:"sb-k", text:`Step ${st.i+1} of ${st.keys.length}`}), h("b",{class:"sb-t", text: it? it.t : ""}));
    const time=h("span",{class:"sb-time", id:"sbTime"});
    const pause=h("button",{type:"button", class:"sb-ic", "aria-label": st.paused?"Resume timer":"Pause timer", html:icon(st.paused?"playf":"pause",16,2.2), onclick:()=>{ st.paused=!st.paused; S.set("session",st); this.bar(); }});
    const nx=h("button",{type:"button", class:"sb-next", html:(st.i+1>=st.keys.length? "Finish" : "Next")+icon("chev",14,2.6), onclick:()=>{ const cur=this.cur(); if(!cur || Today.done().includes(cur.key)) return this.next(true);
      sheet((sh, close)=>{ sh.append(h2row("Finished this step?"), h("p",{class:"p", text:cur.t}), h("div",{class:"row2"}, btn("Yes, tick it",{pri:true, icon:"check", on:()=>{ close(); this.next(); }}), btn("Not yet, move on",{on:()=>{ close(); this.next(true); }}))); },{label:"Finished this step?"}); }});
    const x=h("button",{type:"button", class:"sb-ic", "aria-label":"End session", html:icon("close",16,2.4), onclick:()=>this.stop()});
    b.append(meta, time, pause, nx, x); this.paint(); },
  paint(){ const st=this.st, t=document.getElementById("sbTime"); if(!st||!t) return; const m=Math.floor(st.left/60), s=st.left%60; t.textContent=`${m}:${String(s).padStart(2,"0")}`; t.classList.toggle("over", st.left===0); }
};
window.Session=Session;
setInterval(()=>Session.tick(), 1000);
setTimeout(()=>Session.bar(), 300);

/* Today: the big start button (added on top of the Today screen) */
const todayDef=App.screens.today; const oldBuild=todayDef.build;
todayDef.build=function(b,p,el){ oldBuild.call(this,b,p,el);
  const st=Session.st; const items=Session.items(); const total=items.reduce((a,x)=>a+x.min,0); const done=Today.done().length;
  const c=h("div",{class:"card session-cta"});
  c.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap;justify-content:space-between"},
    h("div",{class:"stack", style:"gap:2px"}, h("span",{class:"kick", style:"color:inherit;opacity:.8", text: st? "Session in progress" : done>=items.length? "Today's plan is done" : "Today's session"}), h("b",{style:"font-size:20px", text: st? `Step ${st.i+1} of ${st.keys.length}` : `${total} min · ${items.length} steps` + (done? ` · ${Math.min(done,items.length)} done`:"")}), h("span",{class:"small", style:"opacity:.85", text: st? (Session.cur()||{}).t||"" : "Tuning → warm-up → scale → lesson → song. One tap, the app leads the way."})),
    h("button",{type:"button", class:"ic", "aria-label": st?"Continue session":"Start session", style:"width:58px;height:58px;border-radius:50%;background:#fff;color:var(--accent-strong);flex:none", html:icon("playf",24), onclick:()=> st? Session.open() : Session.start()})));
  /* the blue card heads the plan: one block, the steps straight under it */ const pc=b.querySelector(".plan-card"); if(pc){ c.classList.add("join"); pc.classList.add("join"); b.insertBefore(c, pc); } else b.insertBefore(c, b.firstChild);
};

/* ===================== mini player ===================== */
let mini=null, watched=null, io=null, mo=null;
function miniFor(pl){
  if(watched===pl) return; watched=pl; if(io) io.disconnect(); if(mo) mo.disconnect(); if(mini) mini.hidden=true; if(!pl) return;
  if(!mini){ mini=h("div",{id:"miniPlayer", role:"group", "aria-label":"Player", hidden:true}); document.body.appendChild(mini); }
  const realPb=pl.querySelector(".pb"), range=pl.querySelector("input[type=range]"), bpm=pl.querySelector(".bpm");
  const pb=h("button",{type:"button", class:"pb", "aria-label":"Play or stop", onclick:()=>realPb && realPb.click()});
  const step=d=>{ if(!range) return; range.value=String(Math.max(+range.min, Math.min(+range.max, +range.value + d*(+range.step||1)*(+range.step>=5?1:5)))); range.dispatchEvent(new Event("input",{bubbles:true})); range.dispatchEvent(new Event("change",{bubbles:true})); sync(); };
  const minus=h("button",{type:"button", class:"pb g", "aria-label":"Slower", text:"−", onclick:()=>step(-1)}); const plus=h("button",{type:"button", class:"pb g", "aria-label":"Faster", text:"+", onclick:()=>step(1)});
  const val=h("b",{class:"bpm"}); const up=h("button",{type:"button", class:"pb g", "aria-label":"Show the full player", html:icon("chev",16,2.4), style:"transform:rotate(-90deg)", onclick:()=>pl.scrollIntoView({block:"center", behavior:"smooth"})});
  const sync=()=>{ pb.innerHTML= realPb? realPb.innerHTML : ""; val.textContent= bpm? bpm.textContent : ""; };
  mini.innerHTML=""; mini.append(pb, minus, val, plus, up); sync();
  mo=new MutationObserver(sync); if(realPb) mo.observe(realPb,{childList:true, subtree:true}); if(bpm) mo.observe(bpm,{childList:true, characterData:true, subtree:true});
  io=new IntersectionObserver(es=>{ es.forEach(e=>{ mini.hidden= e.isIntersecting || e.boundingClientRect.top>0 || !document.body.contains(pl) || !!pl.closest("[hidden]"); }); },{rootMargin:"0px 0px -70px 0px"}); io.observe(pl);
}
function scan(){ const scr=document.querySelector(".screen:not([hidden])"); if(!scr){ miniFor(null); return; } const pls=[...scr.querySelectorAll(".player")].filter(p=>!p.closest("[hidden]")); miniFor(pls[0]||null); }
setInterval(scan, 700);

/* ===================== landscape ===================== */
const SCORE_SCREENS=["playalong","band","notation","scales","sight"];
let lastO=matchMedia("(orientation: landscape)").matches;
matchMedia("(orientation: landscape)").addEventListener("change", e=>{ if(e.matches===lastO) return; lastO=e.matches; const cur=App.cur; if(["playalong","band","sight"].includes(cur)){ const [n,p]=App.parseHash(); setTimeout(()=>go(cur, p||null, {replace:true, keepScroll:true}), 250); } });
App.rotateHint=function(b){ if(matchMedia("(orientation: landscape)").matches || S.get("rotHintSeen",0)>=3) return null; S.set("rotHintSeen",S.get("rotHintSeen",0)+1); return h("div",{class:"listen", style:"padding:8px 12px", html:`<span class="mi">${icon("rotate",16,2.2)}</span><span class="small">Turn your phone sideways to see more bars at once.</span>`}); };
["playalong","band"].forEach(n=>{ const d=App.screens[n]; if(!d) return; const ob=d.build; d.build=function(b,p,el){ ob.call(this,b,p,el); const hnt=App.rotateHint(b); if(hnt) b.insertBefore(hnt, b.firstChild); }; });
})();
