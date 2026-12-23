/* My rig as a recording room. The room itself is loaded only when it is opened; a phone that can't draw 3D keeps the plain page. */
(function(){
"use strict";
const def=App.screens.rig; if(!def||!window.R2) return;
const plain=def.build, BASE="features/rigroom/"; let room=null, tok=0;
const can=()=>{ try{ const c=document.createElement("canvas"); return !!(c.getContext("webgl2")||c.getContext("webgl")); }catch(e){ return false; } };
/* iPhone home-screen app: iOS gives the page a screen that is too short while the page itself is short, and leaves a strip in the page's colour at the
   bottom. The page is kept a full screen tall while the room is open (rigroom.css); --rr-gap is whatever is still missing. */
const home=()=>!!navigator.standalone||matchMedia("(display-mode: standalone)").matches, H=document.documentElement;
const fit=()=>{ const tall=innerHeight>innerWidth; H.style.setProperty("--rr-gap",(home()&&tall? Math.max(0,Math.min(100,Math.max(screen.height,screen.width)-innerHeight)) : 0)+"px"); };
addEventListener("resize",()=>{ if(H.classList.contains("rr-page")) fit(); });
const shut=()=>{ tok++; H.classList.remove("rr-page","rr-home"); document.body.classList.remove("rr-open"); if(room){ const r=room; room=null; try{ r.close(); }catch(e){ console.error(e); } } };
def.build=function(b,p,el){ shut(); if(!can()) return plain.call(this,b,p,el);
  Rig._temp=null; { const st=R2.base(); if(!Guitar.INSTR[st.inst]){ st.inst=R2.appId(); App.S.set("rig",st); } }
  if(p&&String(p).startsWith("preset:")){ const k=String(p).slice(7); if(Rig.PRESETS[k]){ const cur=R2.base(); if(cur.items.length&&!cur.preset) Rig.saveUser("My previous rig"); Rig.preset(k); } }
  const my=++tok; document.body.classList.add("rr-open"); H.classList.add("rr-page"); H.classList.toggle("rr-home",home()); fit(); [60,400,1200].forEach(t=>setTimeout(fit,t));
  const wait=App.h("div",{class:"rr"}, App.h("div",{class:"lp-top"},App.h("button",{type:"button",class:"lp-x","aria-label":"Back",html:App.icon("back",20,2.4),onclick:()=>App.back()}),App.h("div",{class:"lp-t"},App.h("span",{text:"Tools · Gear"}),App.h("b",{text:"My rig"}))),App.h("div",{class:"rr-win"})); document.body.appendChild(wait);
  import(new URL(BASE+"room.mjs", location.href).href).then(m=>m.open(wait,new URL(BASE,location.href).href)).then(r=>{ if(my!==tok) return r.close(); room=r; App._rrT=r._t; })
    .catch(e=>{ console.error("rig room",e); wait.remove(); if(my===tok){ H.classList.remove("rr-page","rr-home"); document.body.classList.remove("rr-open"); plain.call(this,b,null,el); } }); };
document.addEventListener("screen",()=>{ if(App.cur!=="rig"){ shut(); document.querySelectorAll(".rr").forEach(x=>x.remove()); } });
/* Settings: the rig room's own card */
const st=App.screens.settings; if(st&&App.roomCard){ const sb=st.build; st.build=function(b,p,el){ sb.call(this,b,p,el); b.appendChild(App.roomCard("rig","Rig room","The rug in My rig", App.h("div",{class:"rm-part"}, App.tiles("Rug","rigRug","ripples",App.RUGS,"rug_",3), App.h("p",{class:"tiny muted", style:"margin:0", text:"Only for the rig room. The app remembers your choice; it shows the next time you open My rig."})))); }; }
document.addEventListener("rigapp",()=>{ if(room) room.refresh(); });
})();
