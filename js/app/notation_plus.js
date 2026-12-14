/* Notation builder in the app: full screen, sargam keypad and typing, long-press magnifier, play notes in with the mic. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips} = App;
const SW=[["S",0,"Sa"],["r",1,"re"],["R",2,"Re"],["g",3,"ga"],["G",4,"Ga"],["M",5,"Ma"],["M#",6,"Ma♯"],["P",7,"Pa"],["d",8,"dha"],["D",9,"Dha"],["n",10,"ni"],["N",11,"Ni"]];
let octv=0, micUn=null;
function writtenFor(semi, o){ const key=nb.song.key; let base=60+key; if(base>67) base-=12; return base+semi+12*o; }
function insertSw(semi, o=octv){ if(!nb.song) nbOpen(); if(nb.mode==="view"){ nb.mode="add"; try{ store.set("nbMode","add"); }catch(e){} } const sp=nbSpell(writtenFor(semi,o)); nb.cur.rest=false; nbInsert({letter:sp.letter, oct:sp.oct, acc:sp.acc}); }
function parseSargam(txt){ const out=[]; const re=/(M#|[SrRgGMPdDnN])([',]*)|(-)/g; let m; while((m=re.exec(txt))){ if(m[3]){ out.push({rest:true}); continue; } const sw=SW.find(x=>x[0]===m[1]); let o=0; for(const c of m[2]) o+= c==="'"?1:-1; out.push({semi:sw[1], o}); } return out; }
App.screen("notation", { tab:"tools", parent:"tools", title:"Notation builder", kicker:"Tools", legacy:"notation",
  build(b, p, el){
    const le=document.getElementById("view-notation");
    const act=el.querySelector(".shead .act");
    const fsB=h("button",{type:"button", class:"ic", "aria-label":"Full screen", html:icon("grid",20,2)}); fsB.onclick=()=>toggleFs(); act.appendChild(fsB);
    const bar=h("div",{class:"stack", style:"gap:8px"}); b.insertBefore(bar, le);
    // compact tool row
    const row=h("div",{class:"row2"});
    const fs=btn("Full screen",{sm:true, icon:"grid", on:()=>toggleFs()});
    const kp=btn("Sargam keys",{sm:true, icon:"key", on:()=>{ pad.hidden=!pad.hidden; S.set("nbPad",!pad.hidden); kp.classList.toggle("pri",!pad.hidden); }});
    const mic=btn("Play in (mic)",{sm:true, icon:"mic", on:toggleMic}); mic.id="nbMicIn";
    row.append(fs, kp, mic); bar.appendChild(row);
    // keypad
    const pad=h("div",{class:"card nbpal", style:"gap:8px;padding:10px"}); pad.hidden=!S.get("nbPad",true); kp.classList.toggle("pri",!pad.hidden);
    const keys=h("div",{style:"display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px"});
    SW.forEach(([k,semi,lbl])=>{ const kom=k===k.toLowerCase()||k==="M#"; keys.appendChild(h("button",{type:"button", class:"bx", style:`min-height:42px;padding:0 4px;font-weight:800;${kom?"background:var(--soft)":""}`, onclick:()=>insertSw(semi), html:`${escH(lbl)}`})); });
    pad.appendChild(keys);
    const oc=chips([[-1,"Low (mandra)"],[0,"Middle"],[1,"High (taar)"]], octv, v=>{ octv=+v; }); pad.appendChild(oc);
    const ti=h("input",{class:"inp", placeholder:"Type: S R G M P D N · komal r g d n · M# tivra · ' high , low · - rest", "aria-label":"Type sargam", autocapitalize:"off", autocorrect:"off", spellcheck:"false"});
    const add=btn("Add",{sm:true, pri:true, on:()=>{ const seq=parseSargam(ti.value); if(!seq.length){ toast("Nothing to add"); return; } seq.forEach(x=>{ if(x.rest){ nb.cur.rest=true; try{ nbAddRest(); }catch(e){} nb.cur.rest=false; } else insertSw(x.semi, x.o); }); ti.value=""; toast(`Added ${seq.length} note${seq.length>1?"s":""}`); }});
    ti.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); add.click(); } };
    pad.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"}, ti, add));
    pad.appendChild(h("p",{class:"tiny muted", text:"Notes go in at the selected place with the chosen length, spelled in the song's key (Sa = the key note)."}));
    bar.appendChild(pad);
    // exit button for full screen
    const exitFs=h("button",{type:"button", id:"nbExitFs", class:"bx sm", style:"position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:96;box-shadow:0 6px 18px rgba(0,0,0,.2)", hidden:true, html:icon("close",16,2.4)+"Exit full screen", onclick:()=>toggleFs(false)}); document.body.appendChild(exitFs);
    function toggleFs(on){ const v= on===undefined? !document.body.classList.contains("fullscreen") : on; document.body.classList.toggle("fullscreen",v); exitFs.hidden=!v; try{ nbRender(); }catch(e){} if(v) toast("Full screen: wider staff. Scroll freely; long-press in Add mode for the magnifier."); }
    async function toggleMic(){ if(micUn){ micUn(); micUn=null; mic.classList.remove("pri"); toast("Mic input off"); return; } if(!(await Mic.start())) return; mic.classList.add("pri"); toast("Play notes one at a time: each clear note is added.");
      micUn=Mic.listen(e=>{ if(e.type!=="note") return; if(nb.play && nb.play.on) return; const sp=nbSpell(e.midi+12); nb.cur.rest=false; nbInsert({letter:sp.letter, oct:sp.oct, acc:sp.acc}); }); }
    App.screens.notation._stopMic=()=>{ if(micUn){ micUn(); micUn=null; mic.classList.remove("pri"); } };
    App.screens.notation._fs=toggleFs;
    loupe();
  },
  onHide(){ const s=App.screens.notation; if(s._stopMic) s._stopMic(); if(document.body.classList.contains("fullscreen") && s._fs) s._fs(false); }
});
/* long-press magnifier: hold still in Add mode, slide to the pitch you want, release to place it */
function loupe(){
  const box=document.getElementById("nbScore"); if(!box || box._loupe) return; box._loupe=true;
  let timer=null, on=false, last=null, sysAt=null, start=null;
  const lp=h("div",{id:"nbLoupe", hidden:true}, h("b"), h("span")); document.body.appendChild(lp);
  const sysFor=(x,y)=>nb.sys.find(s=>{ const r=s.res.svg.getBoundingClientRect(); return x>=r.left&&x<=r.right&&y>=r.top-30&&y<=r.bottom+30; });
  const pitchAt=(sys,x,y)=>{ const svg=sys.res.svg; const ctm=svg.getScreenCTM(); if(!ctm) return null; const pt=svg.createSVGPoint(); pt.x=x; pt.y=y; const p=pt.matrixTransform(ctm.inverse()); let step=Math.round((SBOT-(p.y-sys.res.yOff))/(GAP/2)); step=Math.max(-12,Math.min(18,step)); const d=DIA_E4+step-((window.SCORE_CLEF==="bass")?12:0); return {letter:mod(d,7), oct:Math.floor(d/7)}; };
  const show=(x,y)=>{ const s=sysFor(x,y)||sysAt; if(!s) return; sysAt=s; const pc=pitchAt(s,x,y); if(!pc) return; const nm=LETTERS[pc.letter]+pc.oct; let sar=""; try{ const wm=scWith(nb.song,()=>nbWritten({letter:pc.letter, oct:pc.oct})); sar=SAR[mod(wm-nb.song.key,12)]; }catch(e){} lp.firstChild.textContent=nm; lp.lastChild.textContent=sar; lp.style.left=x+"px"; lp.style.top=y+"px"; };
  box.addEventListener("pointerdown", e=>{ if(nb.mode!=="add" || e.button>0) return; start={x:e.clientX, y:e.clientY}; last=start; clearTimeout(timer); timer=setTimeout(()=>{ if(!start) return; on=true; nb.tap=null; lp.hidden=false; show(last.x,last.y); try{ navigator.vibrate && navigator.vibrate(10); }catch(err){} }, 380); }, true);
  box.addEventListener("pointermove", e=>{ if(!start) return; last={x:e.clientX, y:e.clientY}; if(!on && Math.hypot(last.x-start.x,last.y-start.y)>9){ clearTimeout(timer); start=null; return; } if(on) show(last.x,last.y); }, true);
  document.addEventListener("touchmove", e=>{ if(on) e.preventDefault(); }, {passive:false});
  const end=e=>{ clearTimeout(timer); if(on){ on=false; lp.hidden=true; const s=sysFor(last.x,last.y)||sysAt; if(s && e.type==="pointerup") nbClick({clientX:last.x, clientY:last.y}, s); } start=null; sysAt=null; };
  box.addEventListener("pointerup", end, true); box.addEventListener("pointercancel", end, true);
}
})();
