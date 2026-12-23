/* Header names: one row when it fits with room to spare, otherwise two rows of the same size. Every row is its own block with
   the same type, so rows can never differ, and nothing is cut with dots. The header itself never changes height. */
(function(){
"use strict";
const short=t=>t.replace(/: [↓↑ ·]+$/,"").replace("Changing chords: ","Changing chords ");
const SPARE=8, STEPS=[[24,1],[24,2],[22,2],[20,2],[20,3],[18,3],[16,3],[14,3],[12,3]];
/* the most even split of the words into n rows */
function split(w,n){ if(n===1) return [w.join(" ")]; let best=null, bl=1e9;
  const go=(i,k,rows)=>{ if(k===1){ const r=rows.concat(w.slice(i).join(" ")), m=Math.max(...r.map(wide)); if(m<bl-.01){ bl=m; best=r; } return; } for(let j=i+1;j<=w.length-k+1;j++) go(j,k-1,rows.concat(w.slice(i,j).join(" "))); };
  go(0,n,[]); return best; }
const cv=document.createElement("canvas").getContext("2d"); const wide=t=>cv.measureText(t).width-t.length*24*.02;
/* the small line above a name: shorter wording for the long ones, then a slightly tighter fit, so it never ends in dots */
const KICK=[[/Strumming library/i,"Strumming"],[/Technique studio/i,"Technique"],[/Tone and gear/i,"Gear"],[/The complete score/i,"Full score"],[/Sight-reading and rhythm/i,"Sight-reading"]];
function small(e,steps){ if(!e.clientWidth) return; const key=[e.textContent,e.clientWidth,getComputedStyle(e).fontFamily].join("|"); if(e._key===key) return; for(const [fs,ls] of steps){ e.style.setProperty("font-size",fs,"important"); e.style.letterSpacing=ls; if(e.scrollWidth<=e.clientWidth) break; } e._key=key; }
function fit(sc){ const hd=sc&&sc.querySelector(":scope > .shead.hx"); if(!hd) return; const h1=hd.querySelector("h1"), k=hd.querySelector(".hx-kick"); if(!h1||h1.classList.contains("hx-2l")||!h1.clientWidth) return;
  if(k){ let t=k.textContent; KICK.forEach(([a,b])=>t=t.replace(a,b)); if(t!==k.textContent) k.textContent=t; small(k,[["10px",".16em"],["10px",".1em"],["9.5px",".06em"],["9px",".03em"],["8.5px","0"]]); }
  const sb=hd.querySelector(".ssub"); if(sb) small(sb,[["13.5px","normal"],["12.5px","normal"],["11.5px","normal"],["10.5px","normal"]]);
  if(!h1._mo){ h1._mo=new MutationObserver(()=>fit(sc)); h1._mo.observe(h1,{childList:true,characterData:true,subtree:true}); }
  const cs=getComputedStyle(h1), txt=short(h1.textContent.trim()), key=[txt,h1.clientWidth,cs.fontFamily,cs.fontWeight].join("|"); if(h1._key===key&&h1.querySelector(".hx-row")) return;
  cv.font=`${cs.fontWeight} 24px ${cs.fontFamily}`; const words=txt.split(/\s+/);
  for(const [px,m] of STEPS){ const n=Math.min(m,words.length), rows=split(words,n); h1.style.setProperty("--hpx",px+"px");
    h1.replaceChildren(...rows.map((r,i)=>{ const e=document.createElement("span"); e.className="hx-row"; e.textContent=r+(i<n-1?" ":""); return e; }));
    if(Math.max(...[...h1.children].map(e=>e.getBoundingClientRect().width))<=h1.clientWidth-SPARE) break; }
  h1._key=key; h1._mo.takeRecords(); }
const now=()=>fit(document.querySelector(".screen:not([hidden])")), again=()=>{ document.querySelectorAll(".shead h1, .shead .hx-kick, .shead .ssub").forEach(x=>x._key=null); now(); };
document.addEventListener("screen",now); window.addEventListener("resize",now); setTimeout(now,0);
/* the app's font can arrive after the first measurement, and a theme can change it */
if(document.fonts){ document.fonts.ready.then(again); document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",again); }
new MutationObserver(()=>requestAnimationFrame(now)).observe(document.documentElement,{attributes:true,attributeFilter:["data-th"]});
window.HeadFit=now;

/* Progress: the note about Claude belongs with its button, on the card, not on the header's shade */
const pr=App.screens.progress, b0=pr.build; pr.build=function(b){ const r=b0.apply(this,arguments); const p=[...b.querySelectorAll("p")].find(x=>/^Without Claude/.test(x.textContent)); const bt=p&&p.previousElementSibling; if(bt&&bt.tagName==="BUTTON"){ const c=App.h("section",{class:"card"}); bt.parentNode.insertBefore(c,bt); c.append(bt,p); } return r; };
})();
