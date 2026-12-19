/* App updates: a refresh button beside the date on Today. It reads version.json from the site (published from
   the GitHub repository), compares it with the running version, and if newer, installs the update and restarts.
   A quiet check at launch puts a blue dot on the button instead of showing a banner. */
(function(){
const {h, icon, toast} = App;
const U={ ready:false, busy:false, reg:null };
const LABEL={ idle:"Check for app updates", busy:"Checking for updates", ok:"App is up to date", ready:"An update is ready. Tap to update." };
function paint(state){ U.state=state; document.querySelectorAll(".updbtn").forEach(b=>{ b.dataset.state=state; b.classList.toggle("has", U.ready && state!=="busy");
  b.innerHTML=icon(state==="ok"?"check":"loop",16,2.4)+(U.ready && state!=="busy" && state!=="ok"? '<i class="udot" aria-hidden="true"></i>' : "");
  b.setAttribute("aria-label", U.ready && state!=="busy"? LABEL.ready : LABEL[state]); }); }
async function latest(){ const r=await fetch("version.json?t="+Date.now(), {cache:"no-store"}); if(!r.ok) throw new Error("no version"); const j=await r.json(); return j.version; }
async function apply(){ paint("busy"); toast("Updating…", 4000);
  try{ if(U.reg) await U.reg.update(); }catch(e){}
  await new Promise(res=>{ let done=false; const fin=()=>{ if(!done){ done=true; res(); } };
    if(navigator.serviceWorker) navigator.serviceWorker.addEventListener("controllerchange", fin);
    setTimeout(fin, 6000); });
  location.reload(); }
async function check(silent){ if(U.busy) return;
  if(!navigator.onLine){ if(!silent) toast("You're offline. Connect to check for updates."); return; }
  U.busy=true; if(!silent) paint("busy");
  try{ const v=await latest(); const newer= !!v && v!==window.APP_VERSION; U.ready= U.ready || newer;
    if(newer && !silent){ U.busy=false; return apply(); }
    if(silent){ paint(U.ready? "ready" : "idle"); }
    else { paint("ok"); setTimeout(()=>{ if(U.state==="ok") paint("idle"); }, 2000); }
  }catch(e){ if(!silent) toast("Couldn't check for updates. Try again."); paint(U.ready? "ready" : "idle"); }
  U.busy=false; }
function tap(){ if(U.ready && !U.busy) return apply(); check(false); }

/* Today header: short date with the button at the end of its line */
const td=App.screens.today, tb=td.build;
td.build=function(b,p,el){ tb.call(this,b,p,el); const d=el.querySelector(".shead .tdate"), kick=d&&d.querySelector(".kick"); if(!kick) return;
  const now=new Date(); kick.textContent=now.toLocaleDateString(undefined,{weekday:"short", month:"short", day:"numeric"});
  kick.setAttribute("aria-label", now.toLocaleDateString(undefined,{weekday:"long", month:"long", day:"numeric"}));
  const btn=h("button",{type:"button", class:"updbtn", onclick:tap});
  const row=h("div",{class:"tdrow"}); d.insertBefore(row, kick); row.append(kick, btn); paint(U.state||(U.ready?"ready":"idle")); };

/* service worker: a new version found in the background shows the dot (no banner) */
if("serviceWorker" in navigator && location.protocol==="https:"){
  navigator.serviceWorker.getRegistration().then(r=>{ if(!r) return; U.reg=r;
    r.addEventListener("updatefound",()=>{ const nw=r.installing; nw && nw.addEventListener("statechange",()=>{ if(nw.state==="installed" && navigator.serviceWorker.controller){ U.ready=true; paint("ready"); } }); }); }).catch(()=>{});
}
setTimeout(()=>check(true), 4000);
window.AppUpdate={ check:()=>check(false), state:()=>U, tap };
})();
