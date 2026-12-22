/* Header names: one row when they fit, otherwise two, a little smaller; the header itself never changes height. */
(function(){
"use strict";
const short=t=>t.replace(/: [↓↑ ·]+$/,"").replace("Changing chords: ","Changing chords ");
const STEPS=[[24,1],[21,2],[19,2],[17,2],[16,3],[15,3],[14,3]];
function fit(sc){ const hd=sc&&sc.querySelector(":scope > .shead.hx"); if(!hd) return; const h1=hd.querySelector("h1"), k=hd.querySelector(".hx-kick"); if(!h1||h1.classList.contains("hx-2l")||!h1.clientWidth) return;
  if(h1._fit!==h1.textContent) h1.textContent=short(h1.textContent);
  if(k){ const t=k.textContent.replace(/Strumming library/i,"Strumming").replace(/Technique studio/i,"Technique"); if(t!==k.textContent) k.textContent=t; }
  const key=h1.textContent+"|"+h1.clientWidth; if(h1._key===key) return;
  for(const [px,l] of STEPS){ h1.style.cssText=`font-size:${px}px!important;`+(l>1?"white-space:normal;text-wrap:balance;overflow:visible":""); const rows=Math.max(1,Math.round((h1.getBoundingClientRect().height-px*.16)/(px*1.12))); if(h1.scrollWidth<=h1.clientWidth+(l>1?1:0)&&rows<=l) break; }
  h1._fit=h1.textContent; h1._key=key; }
const now=()=>fit(document.querySelector(".screen:not([hidden])"));
document.addEventListener("screen",now); window.addEventListener("resize",now); setTimeout(now,0);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ document.querySelectorAll(".shead h1").forEach(x=>x._key=null); now(); });
window.HeadFit=now;

/* Progress: the note about Claude belongs with its button, on the card, not on the header's shade */
const pr=App.screens.progress, b0=pr.build; pr.build=function(b){ const r=b0.apply(this,arguments); const p=[...b.querySelectorAll("p")].find(x=>/^Without Claude/.test(x.textContent)); const bt=p&&p.previousElementSibling; if(bt&&bt.tagName==="BUTTON"){ const c=App.h("section",{class:"card"}); bt.parentNode.insertBefore(c,bt); c.append(bt,p); } return r; };
})();
