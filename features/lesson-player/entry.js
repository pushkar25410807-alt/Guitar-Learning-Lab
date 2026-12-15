/* Lesson videos (prototype) — the only piece loaded with the app. It adds a "Watch the lesson" card to lessons that
   have a video script and a switch in Settings. The 3D player itself (player.mjs + three.js, ~0.7 MB) loads only when
   a video is opened. Nothing else in the app depends on this feature. */
(function(){
"use strict";
if(!window.App || !App.screens || !App.screens.lesson) return;
const {h, icon, S, go, card, h2row, btn} = App;
const BASE="features/lesson-player/";
const HAS=["1-5"];                       // lessons with a video script
const on=()=>S.get("lessonVideos", true);
const vid='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="3"/><path d="M16.5 10l5-3v10l-5-3z"/></svg>';
let player=null;
/* chord check for the "Your turn" pauses: which pitch classes ring after a strum (same idea as the lesson check) */
function onChord(pcs, cb){ return Mic.listen(e=>{ if(e.type!=="onset") return; setTimeout(()=>{ const an=Mic.an; if(!an) return; const N=an.frequencyBinCount, d=new Float32Array(N); an.getFloatFrequencyData(d); const sr=ctx().sampleRate, ch=new Array(12).fill(0);
  for(let i=2;i<N;i++){ const f=i*sr/an.fftSize; if(f<75||f>1600) continue; const db=d[i]; if(db<-75) continue; if(!(d[i]>=d[i-1]&&d[i]>=d[i+1])) continue; const m=Math.round(69+12*Math.log2(f/440)); ch[((m%12)+12)%12]+=Math.pow(10,db/20); }
  const mx=Math.max(...ch)||1, n=ch.map(v=>v/mx); const found=pcs.filter(pc=>n[pc]>0.12), extra=n.map((v,pc)=>[v,pc]).filter(([v,pc])=>!pcs.includes(pc)&&v>0.45);
  cb({ok:found.length===pcs.length && !extra.length, missing:found.length<pcs.length}); }, 260); }); }
async function openVideo(id){
  if(player) return; try{ ctx(); }catch(e){}
  try{
    const mod=await import(new URL(BASE+"player.mjs", location.href).href);
    const host={ icon:(n,s,w)=>icon(n,s,w), play:(m,t,d)=>play(m,t,d), ctx:()=>ctx(), micStart:()=>Mic.start(), micStop:()=>{ try{ Mic.stop(); }catch(e){} }, onChord:onChord, voice:()=>{ try{ return typeof pickVoice==="function"? pickVoice() : null; }catch(e){ return null; } },
      endCard:(el,Sx)=>{ el.innerHTML=""; el.append(h("div",{class:"lp-end"}, btn("Practise the change",{pri:true, icon:"loop", on:()=>{ player&&player.close(); player=null; go("technique","chordchange"); }}), btn("Try the check",{icon:"check", on:()=>{ player&&player.close(); player=null; go("lesson",id); }}))); } };
    player=await mod.open(id, host);
    const ob=new MutationObserver(()=>{ if(!document.querySelector(".lp-root")){ player=null; ob.disconnect(); } }); ob.observe(document.body,{childList:true});
  }catch(e){ console.error(e); App.toast("The lesson video couldn't start on this device"); player=null; }
}
window.LessonVideos={ open:openVideo, has:id=>HAS.includes(id) };
/* lesson screen: a card at the top */
const ls=App.screens.lesson, lb=ls.build;
ls.build=function(b,p,el){ lb.call(this,b,p,el); if(!on() || !HAS.includes(p)) return;
  const c=h("button",{type:"button", class:"card lp-entry", onclick:()=>openVideo(p), "aria-label":"Watch the lesson video"},
    h("span",{class:"lp-thumb", html:vid}), h("span",{class:"lp-et"}, h("b",{text:"Watch the lesson"}), h("span",{text:"Animated teacher · about 8 min · preview"})), h("span",{class:"mi", html:icon("playf",20,2.4)}));
  b.insertBefore(c, b.firstChild); };
/* settings: a switch */
const st=App.screens.settings, sb=st.build;
st.build=function(b,p,el){ sb.call(this,b,p,el);
  const sw=h("input",{type:"checkbox", class:"sw", "aria-label":"Lesson videos"}); sw.checked=on(); sw.onchange=()=>S.set("lessonVideos", sw.checked);
  b.appendChild(card(h2row("Lesson videos","preview"), h("label",{class:"row2", style:"justify-content:space-between; flex-wrap:nowrap"}, h("span",{class:"p", style:"margin:0", text:"Show “Watch the lesson” on lessons that have an animated teacher video. It's a prototype, for now on lesson 1-5."}), sw))); };
})();
