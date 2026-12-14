/* Accessibility: text size (follows the iPhone setting or your choice), spoken labels for icon buttons and
   fretboards, visual beat flash, high-contrast option, and the controls on the Appearance screen. */
(function(){
"use strict";
const {h, icon, S, card, h2row, chips, Look} = App;
const A11Y = {
  get(){ return Object.assign({ts:"auto", flash:false, contrast:false}, S.get("a11y",{})); },
  set(p){ S.set("a11y", Object.assign(this.get(), p)); this.apply(); },
  sysScale(){ const sp=document.createElement("span"); sp.style.cssText="font:-apple-system-body;position:absolute;visibility:hidden"; sp.textContent="x"; document.body.appendChild(sp); const px=parseFloat(getComputedStyle(sp).fontSize)||17; sp.remove(); return Math.max(0.9, Math.min(1.45, px/17)); },
  apply(){ const v=this.get(); const sc= v.ts==="auto"? this.sysScale() : +v.ts; document.documentElement.style.setProperty("--ts", String(sc));
    document.documentElement.classList.toggle("hc", !!v.contrast); }
};
window.A11Y=A11Y; A11Y.apply();
document.addEventListener("visibilitychange",()=>{ if(!document.hidden) A11Y.apply(); });

/* spoken labels for buttons that only show an icon */
const NAMES={playf:"Play", play:"Play", stop:"Stop", pause:"Pause", loop:"Loop", mic:"Microphone", rec:"Record", close:"Close", x:"Close", back:"Back", chev:"Next", plus:"Add", minus:"Remove", trash:"Delete", gear:"Settings", search:"Search", book:"Read", ear:"Listen", spark:"Ask the teacher", grid:"Full screen", key:"Keys", download:"Download", upload:"Upload", camera:"Camera", check:"Done", tuner:"Tuner", metro:"Metronome", drone:"Tanpura", rotate:"Rotate", pen:"Edit"};
function label(root){ (root||document).querySelectorAll("button:not([aria-label]), a:not([aria-label])").forEach(b=>{ if((b.textContent||"").trim()) return; const ic=b.querySelector("[data-ic]"); const n=ic && NAMES[ic.dataset.ic]; if(n) b.setAttribute("aria-label", n); else if(b.title) b.setAttribute("aria-label", b.title); }); }
new MutationObserver(ms=>{ for(const m of ms) m.addedNodes.forEach(n=>{ if(n.nodeType===1) label(n.parentNode||n); }); }).observe(document.body,{childList:true, subtree:true});
label();

/* fretboards: say which notes are shown */
const dm=window.drawMarks;
window.drawMarks=function(svg, marks){ const r=dm.apply(this, arguments);
  try{ const names=["","e","B","G","D","A","E"]; const ms=(marks||[]).filter(m=>!m.dim).slice(0,24).map(m=>`${m.label||""} ${names[m.s]} string fret ${m.f}`.trim());
    svg.setAttribute("role","img"); svg.setAttribute("aria-label", ms.length? "Fretboard. "+ms.join("; ")+((marks||[]).length>24?"; and more":"") : "Fretboard"); }catch(e){}
  return r; };

/* visual beat: flash the screen edge on every click */
let fl=null; const oc=window.click;
window.click=function(when, accent){ const r=oc.apply(this, arguments); if(A11Y.get().flash){ if(!fl){ fl=h("div",{id:"beatFlash", "aria-hidden":"true"}); document.body.appendChild(fl); } setTimeout(()=>{ fl.className= accent? "on acc" : "on"; setTimeout(()=>{ fl.className=""; }, 90); }, Math.max(0,(when||0)*1000)); } return r; };

/* Appearance screen additions */
const ap=App.screens.appearance; const ab=ap.build;
ap.build=function(b,p,el){ ab.call(this,b,p,el); const v=A11Y.get();
  const c=card(h2row("Reading and accessibility"));
  c.appendChild(h("span",{class:"lbl2", text:"Text size"}));
  c.appendChild(chips([["auto","Follow iPhone"],["0.92","Small"],["1","Default"],["1.15","Large"],["1.3","Extra large"]], v.ts, x=>A11Y.set({ts:x}), ""));
  c.appendChild(h("p",{class:"tiny muted", text:"Follow iPhone uses Settings → Display & Brightness → Text Size."}));
  const tg=(t,sub,k)=>h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:14.5px", text:t}), h("span",{text:sub})), h("input",{type:"checkbox", class:"sw", ...(v[k]?{checked:true}:{}), onchange:e=>A11Y.set({[k]:e.target.checked})}));
  c.appendChild(tg("See the beat","flash the screen edge on every metronome click (helps in noisy rooms or with headphones off)","flash"));
  c.appendChild(tg("Higher contrast","stronger text and borders","contrast"));
  c.appendChild(h("p",{class:"tiny muted", text:"Right, late and wrong notes are also marked ✓, ~ and ✗, not only by colour. Turn on VoiceOver in iPhone Settings to hear button and fretboard descriptions."}));
  b.appendChild(c);
};
})();
