/* Rig builder canvas: your instrument, pedals, amp, speaker, mic and output drawn as a connected chain with cables.
   Tap or drag gear from the drawer; it snaps into the right place in the signal chain (or anywhere, in free order).
   Tap any piece to adjust it. Every sound in the app plays through the result. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, seg, sheet} = App;
const G=()=>Rig.GEAR;
const TABS=[["pedal","Pedals"],["amp","Amps & DI"],["speaker","Speaker & mic"],["out","Output"]];
const SHORT={tuner:"TUNE", wah:"WAH", comp:"COMP", octave:"OCTAVE", fuzz:"FUZZ", overdrive:"DRIVE", distortion:"DIST", eq:"EQ", chorus:"CHORUS", phaser:"PHASE", flanger:"FLANGE", tremolo:"TREM", volume:"VOL", delay:"DELAY", reverb:"VERB"};

/* ---------------- pictures (100×100) ---------------- */
function knob(x,y,v,r=7,col="#EDEFF2"){ const a=(-135+270*Math.max(0,Math.min(1,v)))*Math.PI/180; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="rgba(0,0,0,.35)"/><line x1="${x}" y1="${y}" x2="${x+Math.sin(a)*(r-1.5)}" y2="${y-Math.cos(a)*(r-1.5)}" stroke="#16181D" stroke-width="2" stroke-linecap="round"/>`; }
function norm(g,it,k){ const q=g.params.find(p=>p.k===k); if(!q) return 0.5; return ((it?it.p[k]:q.def)-q.min)/(q.max-q.min); }
function gearArt(type, it){ const g=G()[type]; const on=!it||it.on; const ink=g&&g.ink||"#fff";
  if(type==="out:phones") return `<path d="M24 58a26 26 0 0 1 52 0" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><rect x="16" y="54" width="16" height="28" rx="7" fill="currentColor"/><rect x="68" y="54" width="16" height="28" rx="7" fill="currentColor"/>`;
  if(type==="out:iface") return `<rect x="10" y="30" width="80" height="42" rx="8" fill="#B8323A"/><circle cx="30" cy="51" r="9" fill="#1d1f24"/><circle cx="30" cy="51" r="4" fill="#666"/>${knob(56,51,0.6,7)}${knob(76,51,0.4,7)}<rect x="44" y="36" width="24" height="4" rx="2" fill="#3fd17a"/>`;
  if(type==="out:pa") return `<path d="M28 12h44l6 76H22z" fill="#23262d" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="62" r="17" fill="#111" stroke="#555" stroke-width="2"/><circle cx="50" cy="62" r="6" fill="#444"/><circle cx="50" cy="27" r="7" fill="#111" stroke="#555" stroke-width="2"/>`;
  if(type==="inst") return ``;
  if(!g) return "";
  if(g.cat==="pedal"){
    if(type==="wah") return `<path d="M18 30 L82 20 L86 84 L14 84 Z" fill="${g.color}" stroke="rgba(0,0,0,.4)"/><path d="M22 34 L78 25 L80 44 L20 50 Z" fill="#555" opacity=".6"/><text x="50" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="${ink}" font-family="Manrope,sans-serif">WAH</text><circle cx="50" cy="58" r="3" fill="${on?"#ff4d4d":"#444"}"/>`;
    const ks=g.params.filter(p=>!["auto","hp"].includes(p.k)).slice(0,3); const xs= ks.length===1? [50] : ks.length===2? [34,66] : [27,50,73];
    let top= type==="eq"? [0,1,2,3,4].map(i=>{ const k=g.params[i].k; const v=norm(g,it,k); return `<line x1="${24+i*13}" y1="18" x2="${24+i*13}" y2="44" stroke="rgba(0,0,0,.35)" stroke-width="2"/><rect x="${20+i*13}" y="${40-v*22}" width="8" height="5" rx="1" fill="#16181D"/>`; }).join("")
      : type==="tuner"? `<rect x="24" y="16" width="52" height="26" rx="4" fill="#0d0f12"/><text x="50" y="35" text-anchor="middle" font-size="15" font-weight="800" fill="#3fd17a" font-family="Manrope,sans-serif">E</text>`
      : ks.map((p,i)=>knob(xs[i],29,norm(g,it,p.k))).join("");
    return `<rect x="16" y="6" width="68" height="88" rx="9" fill="${g.color}" stroke="rgba(0,0,0,.35)"/>${top}<circle cx="50" cy="52" r="3.2" fill="${on?"#ff4d4d":"#444"}"${on?' filter="url(#glow)"':""}/><text x="50" y="68" text-anchor="middle" font-size="10.5" font-weight="800" letter-spacing=".5" fill="${ink}" font-family="Manrope,sans-serif">${SHORT[type]||g.name.toUpperCase()}</text><circle cx="50" cy="83" r="7" fill="#d6d9de" stroke="rgba(0,0,0,.4)"/>`; }
  if(type==="amp"){ const md=Math.round(it?it.p.model:0); const grille=["#C9B48A","#C7A24A","#2b2b2b","#3a3a3a","#8B5A2B"][md]; const lbl=g.models[md].toUpperCase();
    return `<rect x="4" y="16" width="92" height="70" rx="7" fill="#1d1f24"/><rect x="8" y="20" width="84" height="15" rx="3" fill="#2c2f36"/>${[18,32,46,60,74].map((x,i)=>knob(x+4,27.5,norm(g,it,["gain","bass","mid","treble","vol"][i]),4.6)).join("")}<rect x="8" y="39" width="84" height="43" rx="3" fill="${grille}"/>${[0,1,2,3,4,5,6].map(i=>`<line x1="8" y1="${42+i*6}" x2="92" y2="${42+i*6}" stroke="rgba(0,0,0,.18)"/>`).join("")}<rect x="30" y="56" width="40" height="11" rx="2" fill="rgba(0,0,0,.55)"/><text x="50" y="64.5" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">${lbl}</text><circle cx="88" cy="24" r="2" fill="${on?"#ff4d4d":"#444"}"/>`; }
  if(type==="di") return `<rect x="22" y="34" width="56" height="34" rx="5" fill="${g.color}"/><circle cx="36" cy="51" r="7" fill="#1d1f24"/><circle cx="64" cy="51" r="7" fill="#1d1f24"/><circle cx="64" cy="51" r="2.5" fill="#999"/><text x="50" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor" font-family="Manrope,sans-serif">DI</text>`;
  if(type==="cab"){ const md=Math.round(it?it.p.model:1); const sp=[[[50,52,22]],[[30,52,16],[70,52,16]],[[30,34,14],[70,34,14],[30,72,14],[70,72,14]],[[30,34,12],[70,34,12],[30,72,12],[70,72,12]],[[50,52,28]],[[50,40,18],[50,76,7]]][md];
    return `<rect x="8" y="8" width="84" height="88" rx="6" fill="#2a2522" stroke="rgba(0,0,0,.4)"/><rect x="12" y="12" width="76" height="80" rx="3" fill="#3a3330"/>${sp.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#151312" stroke="#555" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r*0.3}" fill="#2b2b2b"/>`).join("")}`; }
  if(type==="mic"){ const md=Math.round(it?it.p.model:0); return md===2? `<rect x="38" y="10" width="24" height="40" rx="6" fill="#9AA3AE" stroke="#555"/>${[0,1,2,3,4].map(i=>`<line x1="40" y1="${16+i*7}" x2="60" y2="${16+i*7}" stroke="#555"/>`).join("")}<line x1="50" y1="50" x2="50" y2="88" stroke="currentColor" stroke-width="3"/><path d="M34 90h32" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`
      : `<rect x="${md===1?36:40}" y="12" width="${md===1?28:20}" height="${md===1?44:34}" rx="${md===1?14:10}" fill="${md===1?"#c8a85a":"#2b2e34"}" stroke="#555"/><line x1="50" y1="${md===1?56:46}" x2="50" y2="88" stroke="currentColor" stroke-width="3"/><path d="M34 90h32" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`; }
  return "";
}
Rig.gearArt=gearArt;
function instArt(){ const s=Guitar.instSVG(Guitar.id,false,62,92).replace(/<svg[^>]*>/,"").replace("</svg>",""); return `<g transform="translate(19 4)">${s}</g>`; }

/* ---------------- screen ---------------- */
App.screen("rig", { tab:"tools", parent:"tools", rebuild:true, title:"My rig", kicker:"Tools · Tone and gear",
  build(b, p, el){
    if(p && String(p).startsWith("preset:")){ const k=String(p).slice(7); if(Rig.PRESETS[k]){ const cur=Rig.state; if(cur.items.length && !cur.preset){ Rig.saveUser("My previous rig"); } Rig.preset(k); const want=Rig.PRESETS[k].inst; if(want && Rig.PRESETS[k] && Guitar.INSTR[want] && Guitar.type!==Guitar.INSTR[want].fam && !(Inst.isBass()!==Guitar.INSTR[want].bass)) {} } }
    let tab=S.get("rigTab","pedal");
    // controls
    const hear=btn("Hear it",{pri:true, icon:"playf", on:()=>Guitar.riff()});
    const ab=seg([["rig","With rig"],["clean","Clean"]], Rig.state.bypass?"clean":"rig", v=>{ const st=Rig.state; st.bypass= v==="clean"; Rig.save(st); draw(); });
    const more=h("button",{type:"button", class:"ic", "aria-label":"Rig options", html:icon("gear",19,2), onclick:options});
    b.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"}, hear, h("div",{style:"flex:1;min-width:0"}, ab), more));
    const presetKeys=Object.keys(Rig.PRESETS).filter(k=>{ const pr=Rig.PRESETS[k]; const want=pr.inst&&Guitar.INSTR[pr.inst]; if(!want) return true; return !!want.bass===Inst.isBass(); });
    b.appendChild(chips(presetKeys.map(k=>[k,Rig.PRESETS[k].name]), Rig.state.preset||null, v=>{ Rig.preset(v); draw(); const pr=Rig.PRESETS[v]; if(pr.inst && Guitar.INSTR[pr.inst] && Guitar.id!==pr.inst && !!Guitar.INSTR[pr.inst].bass===Inst.isBass()) toast(`Tip: this sound was made for ${Guitar.INSTR[pr.inst].name.toLowerCase()} (${Guitar.INSTR[pr.inst].sub}). Tap your instrument to change it.`, 4500); setTimeout(()=>Guitar.riff(),120); }, "scroll"));
    // canvas
    const cv=h("div",{class:"card rigcanvas", style:"padding:8px"}); b.appendChild(cv);
    const txt=h("p",{class:"tiny muted", style:"margin:-6px 4px 0"}); b.appendChild(txt);
    // drawer
    const dr=h("div",{class:"card", style:"gap:10px"}); b.appendChild(dr);
    function draw(){ drawCanvas(); drawDrawer(); txt.textContent="Signal: "+Rig.chainText(); }
    function slots(){ const st=Rig.state; return [{kind:"inst"}].concat(Rig.ordered(st).map(it=>({kind:"gear", it}))).concat([{kind:"out", out:st.out}]); }
    function drawCanvas(){ const W=Math.max(300, cv.clientWidth-16||340); const per= W>=640? 5 : W>=470? 4 : 3; const sw=W/per, sh=128; const sl=slots(); const rows=Math.ceil(sl.length/per); const H=rows*sh+6;
      const pos=sl.map((s,i)=>{ const r=Math.floor(i/per), k=i%per; const col= r%2===0? k : per-1-k; return {x:col*sw+sw/2, y:r*sh+56, r, col}; });
      let svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;color:var(--ink)" role="img" aria-label="Rig: ${escH(Rig.chainText())}"><defs><filter id="glow"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`;
      // cables
      for(let i=0;i<pos.length-1;i++){ const a=pos[i], c=pos[i+1]; let d;
        if(a.r===c.r){ const dir=c.x>a.x?1:-1; const x1=a.x+dir*30, x2=c.x-dir*30; d=`M${x1} ${a.y+20} C ${x1+dir*14} ${a.y+34}, ${x2-dir*14} ${a.y+34}, ${x2} ${c.y+20}`; }
        else { const side= a.col===per-1? 1 : -1; const xe=a.x+side*(sw/2-6); d=`M${a.x+side*30} ${a.y+20} C ${xe} ${a.y+20}, ${xe} ${a.y+28}, ${xe} ${(a.y+c.y)/2+20} S ${xe} ${c.y+20}, ${c.x+side*30} ${c.y+20}`; }
        const live= !Rig.state.bypass || i===pos.length-2 || sl[i].kind==="inst";
        svg+=`<path d="${d}" class="cable" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="${d}" class="cable-in${live?" live":""}" fill="none" stroke="${Rig.state.bypass && sl[i].kind!=="inst"?"#9aa1ab":"#F2A93B"}" stroke-width="2" stroke-linecap="round"/>`; }
      sl.forEach((s,i)=>{ const p=pos[i]; let art, label, sub, id, dim=false;
        if(s.kind==="inst"){ art=instArt(); label=Guitar.def.name; sub=Guitar.def.bass? Guitar.BSTYLE[Guitar.bstyle][0] : Guitar.def.pick? Guitar.pickpos+" pickup" : Guitar.def.sub; id="inst"; }
        else if(s.kind==="out"){ art=gearArt("out:"+s.out); label=Rig.OUTS[s.out].name; sub="output"; id="out"; }
        else { const g=G()[s.it.type]; art=gearArt(s.it.type, s.it); label=g.name; sub= g.models? g.models[Math.round(s.it.p.model||0)] : (s.it.on? "on" : "off"); id=s.it.id; dim=!s.it.on || Rig.state.bypass; }
        svg+=`<g class="rigitem${dim?" dim":""}" data-id="${id}" tabindex="0" role="button" aria-label="${escH(label+", "+sub)}" transform="translate(${p.x-40} ${p.y-50})"><rect x="-4" y="-4" width="88" height="112" rx="12" fill="transparent"/><g transform="scale(0.8)">${art}</g><text x="40" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" font-family="Manrope,sans-serif">${escH(label)}</text><text x="40" y="107" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="Manrope,sans-serif">${escH(sub)}</text></g>`; });
      svg+=`</svg>`; cv.innerHTML=svg;
      cv.querySelectorAll(".rigitem").forEach(g=>{ const id=g.dataset.id; g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openItem(id); } }); pressDrag(g, ()=>openItem(id), Rig.state.free && id!=="inst" && id!=="out" ? (x,y)=>{ const i=slotAt(x,y,pos,sw); if(i!=null) { Rig.move(id, Math.max(0,i-1)); draw(); } } : null); });
      cv._pos=pos; cv._sw=sw; }
    function slotAt(cx,cy,pos,sw){ const svg=cv.querySelector("svg"); if(!svg) return null; const r=svg.getBoundingClientRect(); const sc=r.width/svg.viewBox.baseVal.width; const x=(cx-r.left)/sc, y=(cy-r.top)/sc; if(x<0||y<0||x>svg.viewBox.baseVal.width||y>svg.viewBox.baseVal.height+30) return null; let best=0, bd=1e9; pos.forEach((p,i)=>{ const d=Math.hypot(p.x-x,p.y-y); if(d<bd){ bd=d; best=i; } }); return best; }
    function drawDrawer(){ dr.innerHTML=""; dr.appendChild(seg(TABS, tab, v=>{ tab=v; S.set("rigTab",v); drawDrawer(); }));
      const grid=h("div",{class:"riggrid"}); const st=Rig.state;
      if(tab==="out") Object.keys(Rig.OUTS).forEach(k=>{ const on=st.out===k; grid.appendChild(h("button",{type:"button", class:"rigtile"+(on?" on":""), "aria-pressed":String(on), onclick:()=>{ const s=Rig.state; s.out=k; Rig.save(s); draw(); }, html:`<svg viewBox="0 0 100 100" aria-hidden="true">${gearArt("out:"+k)}</svg><b>${Rig.OUTS[k].name}</b>`})); });
      else Object.keys(G()).filter(k=>G()[k].cat===tab).forEach(k=>{ const has=st.items.find(x=>x.type===k); const t=h("button",{type:"button", class:"rigtile"+(has?" on":""), "aria-label":G()[k].name+(has?" (in your rig)":""), html:`<svg viewBox="0 0 100 100" aria-hidden="true">${gearArt(k, has)}</svg><b>${G()[k].name}</b>${has?`<i aria-hidden="true">✓</i>`:""}`});
        pressDrag(t, ()=>{ if(has) openItem(has.id); else { const it=Rig.add(k); draw(); flash(it.id); Guitar.riff(); } }, (x,y)=>{ const r=cv.getBoundingClientRect(); if(y<r.top||y>r.bottom+20) return; const i= Rig.state.free? slotAt(x,y,cv._pos||[],cv._sw) : null; const it=Rig.add(k, i!=null? Math.max(0,i-1):null); draw(); flash(it.id); Guitar.riff(); }, true); grid.appendChild(t); });
      dr.appendChild(grid);
      dr.appendChild(h("p",{class:"tiny muted", text: tab==="out"? "Where the sound goes." : "Tap to add (it snaps into the right place in the chain) or press and drag it onto the rig. Tap anything in the rig to adjust it."})); }
    function flash(id){ const g=cv.querySelector(`.rigitem[data-id="${id}"]`); if(g){ g.classList.add("new"); setTimeout(()=>g.classList.remove("new"),900); } }
    function openItem(id){
      if(id==="inst") return sheet((sh,close)=>{ sh.appendChild(h2row("Your instrument")); sh.appendChild(Guitar.instPicker(k=>{ const was=Inst.isBass(); Guitar.set({inst:k}); if(was===Inst.isBass()){ close(); draw(); Guitar.riff(); } })); sh.appendChild(Guitar.instOptions(()=>{ draw(); Guitar.riff(); })); sh.appendChild(btn("Learn: pickups and guitar types",{icon:"book", on:()=>{ close(); go("guide","g-tg-pickups"); }})); },{label:"Instrument"});
      if(id==="out"){ tab="out"; S.set("rigTab","out"); drawDrawer(); dr.scrollIntoView({behavior:"smooth", block:"center"}); return; }
      const it=Rig.state.items.find(x=>x.id===id); if(!it) return; const g=G()[it.type];
      sheet((sh,close)=>{ const art=h("div",{style:"display:flex;gap:14px;align-items:center"}, h("div",{style:"width:84px;flex:none", html:`<svg viewBox="0 0 100 100" style="color:var(--ink)">${gearArt(it.type, Rig.state.items.find(x=>x.id===id))}</svg>`}), h("div",{class:"stack", style:"gap:4px"}, h("b",{style:"font-size:19px", text:g.name}), h("span",{class:"small muted", text:g.what})));
        sh.appendChild(art);
        const tg=h("input",{type:"checkbox", class:"sw", ...(it.on?{checked:true}:{}), onchange:()=>{ Rig.toggle(id); draw(); Guitar.riff(); }}); sh.appendChild(h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:15px", text:"On"}), h("span",{text:"stomp to switch it on or off"})), tg));
        g.params.forEach(q=>{ const cur=(Rig.state.items.find(x=>x.id===id)||it).p[q.k];
          if(q.k==="model"){ sh.appendChild(h("span",{class:"lbl2", text:"Model"})); sh.appendChild(chips(g.models.map((m,i)=>[i,m]), Math.round(cur), v=>{ Rig.setParam(id,"model",+v); draw(); Guitar.riff(); }, "")); return; }
          if(q.max===1 && q.step===1){ sh.appendChild(h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:q.label})), h("input",{type:"checkbox", class:"sw", ...(cur>=0.5?{checked:true}:{}), onchange:e=>{ Rig.setParam(id,q.k,e.target.checked?1:0); draw(); Guitar.riff(); }}))); return; }
          const val=h("b",{style:"min-width:52px;text-align:right;font-size:14px", text:fmt(cur,q)}); const r=h("input",{type:"range", min:String(q.min), max:String(q.max), step:String(q.step), value:String(cur), "aria-label":q.label, style:"flex:1;accent-color:var(--accent)"});
          r.oninput=()=>{ val.textContent=fmt(+r.value,q); Rig.setParam(id,q.k,+r.value); }; r.onchange=()=>{ draw(); Guitar.riff(); };
          sh.appendChild(h("div",{class:"stack", style:"gap:2px"}, h("span",{class:"lbl2", text:q.label}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, r, val))); });
        sh.appendChild(h("div",{class:"row2"}, btn("Hear it",{pri:true, icon:"playf", on:()=>Guitar.riff()}), btn("Learn",{icon:"book", on:()=>{ close(); go("guide", g.lesson); }}), btn("Remove",{icon:"trash", on:()=>{ Rig.remove(id); close(); draw(); }})));
      },{label:g.name});
    }
    function options(){ sheet((sh,close)=>{ sh.appendChild(h2row("Rig options"));
      sh.appendChild(h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:15px", text:"Free order"}), h("span",{text:"put gear in any order (press and drag in the rig) to hear why the usual order matters"})), h("input",{type:"checkbox", class:"sw", ...(Rig.state.free?{checked:true}:{}), onchange:e=>{ const st=Rig.state; if(e.target.checked) st.items=Rig.ordered(st); st.free=e.target.checked; Rig.save(st); draw(); }})));
      const nm=h("input",{class:"inp", placeholder:"Name this sound, e.g. Sunday ballad", "aria-label":"Preset name"}); sh.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"}, nm, btn("Save",{pri:true, on:()=>{ const n=nm.value.trim(); if(!n) return; Rig.saveUser(n); close(); toast("Saved as "+n); go("rig",null,{replace:true}); }})));
      sh.appendChild(btn("Start from nothing",{icon:"trash", on:()=>{ Rig.preset("natural"); close(); draw(); }}));
      sh.appendChild(btn("Tone and gear lessons",{icon:"book", on:()=>{ close(); go("guide","g-tonegear"); }}));
    },{label:"Rig options"}); }
    function fmt(v,q){ return (q.step<1? (+v).toFixed(1).replace(/\.0$/,"") : String(Math.round(v)))+(q.unit?" "+q.unit:""); }
    draw(); Guitar.load();
    const ro=new ResizeObserver(()=>{ if(Math.abs((cv._w||0)-cv.clientWidth)>20){ cv._w=cv.clientWidth; drawCanvas(); } }); ro.observe(cv);
    document.addEventListener("rigchange", ()=>{ if(App.cur==="rig") { /* sheet edits redraw explicitly */ } });
  }
});

/* press: tap → onTap; press-and-hold then move → drag ghost → onDrop(x,y) */
function pressDrag(el, onTap, onDrop, fromDrawer){
  let t0=0, timer=null, dragging=false, sx=0, sy=0, ghost=null, moved=false, active=false;
  const block=e=>{ if(dragging) e.preventDefault(); };
  const cleanup=()=>{ clearTimeout(timer); if(ghost){ ghost.remove(); ghost=null; } document.removeEventListener("touchmove", block, {passive:false}); document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", cancel); active=false; };
  const mv=e=>{ if(Math.hypot(e.clientX-sx,e.clientY-sy)>8 && !dragging){ moved=true; clearTimeout(timer); } if(dragging && ghost){ ghost.style.left=(e.clientX-36)+"px"; ghost.style.top=(e.clientY-40)+"px"; } };
  const up=e=>{ const was=dragging; dragging=false; cleanup(); if(was){ onDrop && onDrop(e.clientX, e.clientY); return; } if(!moved && Date.now()-t0<600 && (e.target===el || el.contains(e.target))) onTap(); };
  const cancel=()=>{ dragging=false; cleanup(); };
  el.addEventListener("pointerdown", e=>{ if(e.button>0 || active) return; active=true; sx=e.clientX; sy=e.clientY; moved=false; dragging=false; t0=Date.now();
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", cancel);
    if(onDrop){ timer=setTimeout(()=>{ if(moved) return; dragging=true; try{ navigator.vibrate&&navigator.vibrate(8); }catch(err){} let gh=el.cloneNode(true); gh.classList.add("rigghost"); const css=`position:fixed;left:${sx-36}px;top:${sy-40}px;width:72px;height:80px;pointer-events:none;z-index:300;opacity:.9`;
      if(gh.tagName.toLowerCase()==="g"){ const sv=document.createElementNS("http://www.w3.org/2000/svg","svg"); sv.setAttribute("viewBox","-4 -4 88 112"); gh.removeAttribute("transform"); sv.appendChild(gh); gh=sv; } gh.style.cssText=css; ghost=gh; document.body.appendChild(ghost); document.addEventListener("touchmove", block, {passive:false}); }, 230); } });
  el.style.touchAction= fromDrawer? "pan-y" : "manipulation";
}
})();

/* lesson check: "Which one is on?" ear quiz for gear */
(function(){
"use strict";
const {h, icon, btn} = App;
const STRONG={overdrive:{drive:6}, distortion:{dist:7}, fuzz:{fuzz:8}, comp:{sustain:9,attack:1}, wah:{auto:1,rate:2.5}, eq:{b100:-8,b300:-4,b800:8,b2k:6,b5k:-8}, chorus:{depth:9,mix:7,rate:1.2}, phaser:{depth:9,mix:7,rate:0.8}, flanger:{depth:9,fb:7,rate:0.4}, tremolo:{depth:9,rate:6}, delay:{time:330,fb:5,mix:6}, reverb:{size:4.5,mix:8}};
const NAME=k=> k.startsWith("amp-")? ({"amp-clean":"Clean amp","amp-crunch":"Crunch amp","amp-high":"High-gain amp"})[k] : Rig.GEAR[k].name;
const ITEMS=k=> k.startsWith("amp-")? [["amp",{model:{"amp-clean":0,"amp-crunch":1,"amp-high":2}[k], gain:{"amp-clean":3,"amp-crunch":6,"amp-high":7}[k]}]] : [[k,STRONG[k]||{}],["amp",{model:0,gain:2}]];
const Ck=Lessons.Check; const ost=Ck.stop;
Ck.stop=function(){ try{ Rig.temp(null); }catch(e){} return ost.apply(this, arguments); };
Ck.tonequiz=function(el, c, done){
  const pool=c.pool||["overdrive","chorus","delay"], n=c.n||5; let i=0, right=0, cur=null;
  el.appendChild(h("p",{class:"p", text:"Listen to the riff and name the effect or amp. Use 'Hear it clean' to compare."}));
  const box=h("div",{class:"stack"}); el.appendChild(box);
  const ask=()=>{ box.innerHTML=""; if(i>=n){ Rig.temp(null); Ck.finish(el, right/n, done); return; }
    cur=pool[Math.floor(Math.random()*pool.length)]; Rig.temp(ITEMS(cur)); setTimeout(()=>Guitar.riff(), 80);
    box.appendChild(h("span",{class:"kick", text:`Sound ${i+1} of ${n}`}));
    box.appendChild(h("div",{class:"row2"}, btn("Play again",{icon:"playf", on:()=>{ Rig.temp(ITEMS(cur)); Guitar.riff(); }}), btn("Hear it clean",{icon:"ear", on:()=>{ Rig.temp([]); Guitar.riff(); setTimeout(()=>Rig.temp(ITEMS(cur)), 3200); }})));
    const opts=h("div",{class:"tiles"}); pool.forEach(k=>opts.appendChild(h("button",{type:"button", class:"tile", onclick:()=>{ const ok=k===cur; if(ok) right++; box.appendChild(h("div",{class:"listen", html:`<span class="mi">${icon(ok?"check":"x",18,2.4)}</span><span><b>${ok?"Right":"It was"}: ${NAME(cur)}</b></span>`})); opts.querySelectorAll("button").forEach(b=>b.disabled=true); i++; setTimeout(ask, 1300); }}, h("b",{text:NAME(k)})))); box.appendChild(opts); };
  el.appendChild(btn("Start",{pri:true, icon:"playf", on:function(){ this.remove? this.remove() : null; ask(); }}));
};
})();
