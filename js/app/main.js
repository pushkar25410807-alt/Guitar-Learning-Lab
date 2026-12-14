/* Start-up: look, background, Claude hook, first screen, offline support, install hint. */
(function(){
"use strict";
const {go, S, toast, Look, parseHash, h, icon} = App;
Look.apply();
try{ Claude.hook(); }catch(e){}
// cockpit links route through the app
document.querySelectorAll("#cockpit a").forEach(a=>a.addEventListener("click", e=>{ e.preventDefault(); go(a.dataset.tab); }));
// links inside content like <a href="#settings">
document.addEventListener("click", e=>{ const a=e.target.closest && e.target.closest("a[href^='#']"); if(!a || a.closest("#cockpit") || a.closest("#view-guide")) return; const raw=a.getAttribute("href").slice(1); const [n,p]=raw.split("/"); if(App.screens[n]){ e.preventDefault(); go(n, p? decodeURIComponent(p):null); } });
const [hn,hp]=parseHash(); const last=S.get("last",null);
if(hn && App.screens[hn]) go(hn,hp,{replace:true});
else if(last && App.screens[last[0]] && !["lesson","playalong"].includes(last[0])) go(last[0],last[1],{replace:true});
else go("today",null,{replace:true});
if(!S.get("onboarded",false)) setTimeout(()=>{ try{ Guitar.onboard(); }catch(e){} }, 700);
// offline
if("serviceWorker" in navigator && location.protocol==="https:"){
  navigator.serviceWorker.register("sw.js").then(reg=>{
    reg.addEventListener("updatefound",()=>{ const nw=reg.installing; nw && nw.addEventListener("statechange",()=>{ if(nw.state==="installed" && navigator.serviceWorker.controller){ const b=h("button",{type:"button", class:"bx pri sm", style:"position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 10px);z-index:120", html:icon("loop",16,2.2)+"New version ready · tap to update", onclick:()=>location.reload()}); document.body.appendChild(b); } }); });
  }).catch(()=>{});
}
// install hint for Safari (not yet installed)
const standalone = window.navigator.standalone || matchMedia("(display-mode: standalone)").matches;
if(!standalone && /iPhone|iPad/.test(navigator.userAgent) && !S.get("installHint",false)){ setTimeout(()=>{ toast("Tip: Share → Add to Home Screen to install the app", 6000); S.set("installHint",true); }, 2500); }
// iOS: audio needs a gesture; the legacy engine wakes audio on first touch. Keep the screen awake while a mic or player runs.
let wake=null; setInterval(async()=>{ const busy=(window.Mic&&Mic.on)||(window.Tanpura&&Tanpura.on)||(window.Taal&&Taal.on); try{ if(busy && !wake && navigator.wakeLock){ wake=await navigator.wakeLock.request("screen"); wake.addEventListener("release",()=>{ wake=null; }); } else if(!busy && wake){ wake.release(); wake=null; } }catch(e){} }, 4000);
})();
