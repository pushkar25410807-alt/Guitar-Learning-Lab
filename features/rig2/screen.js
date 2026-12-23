/* My rig, page: the rig's guitar is picked here and stays here. Gear that doesn't suit it is greyed out and says why. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, h2row, btn, chips, seg, card} = App, G=Rig.GEAR, art=Rig.gearArt;
/* lifting the finger that opened a message also counts as a tap right where it was: a new message ignores taps for a moment */
const hush=()=>{ const t=document.getElementById('toast'); if(t) t.hidden=true; };
const sheet=(build,o)=>{ hush(); App.sheet(build,o); (App._sheet||[]).forEach(n=>{ n.style.pointerEvents="none"; setTimeout(()=>n.style.pointerEvents="",320); }); };
const TABS=[["pedal","Pedals"],["amp","Amps & DI"],["speaker","Speaker & mic"],["out","Output"]];
const YOU={steel:"an acoustic", nylon:"a classical guitar", elec:"an electric", hollow:"a hollow-body", bass:"a bass"};
const famOf=()=>R2.fam(R2.inst()), an=(f=famOf())=>YOU[f]||("a "+((R2.cols().find(c=>c[0]===f)||[0,"guitar"])[1]).toLowerCase());
const short=id=>{ const d=Guitar.INSTR[id]; return d.name+(d.pick&&id!=="hollow"? ` (${d.pick==="sc"?"single-coil":"humbucker"})` : d.bass? ` (${(d.open||[]).length||4}-string)` : ""); };

/* a short answer inside an open panel, right under what was tapped */
const say=(el,t)=>{ const q=el.parentNode.querySelector(".r2-say"); if(q) q.remove(); el.after(h("p",{class:"r2-warn r2-say", role:"status", text:t})); };

/* ---------------- why ---------------- */
const AC=f=>f==="steel"||f==="nylon", DRIVE=["overdrive","distortion","fuzz","octave"], GAMP=["amp:0","amp:1","amp:2"], GCAB=["cab:0","cab:1","cab:2"];
function why(key,f){ const t=key.split(":")[0];
  if(DRIVE.includes(t)) return AC(f)? ["Heavy drive hides the sound of wood and strings, and a hollow wooden body howls with feedback when the gain is this high.", f==="steel"? "boost" : "comp"] : f==="hollow"? ["A hollow body feeds back quickly once the gain goes up. Jazz players who do use drive keep it low."] : ["The low notes can turn to mush. Keep the pedal low and let the clean sound through."];
  if(t==="wah") return AC(f)? ["A wah sweeps the bright, driven sound of an electric. On this guitar there is little for it to grab, so players rarely use one.","chorus"] : null;
  if(t==="envf") return AC(f)? ["It listens for a strong, steady electric or bass signal. On this guitar it mostly sounds like a fault.","chorus"] : ["It suits short funk lines more than full, ringing chords."];
  if(t==="gate") return AC(f)? ["A gate hides the hiss of high-gain sounds. An acoustic has no such hiss, and the gate would chop off its natural ring.","comp"] : ["A gate can cut the natural ring short. It helps only with driven sounds."];
  if(t==="phaser"||t==="flanger") return ["It works, but it is a special effect here. Keep the mix low so the natural sound stays in front."];
  if(t==="reverb"||t==="tremolo") return ["Bass is usually kept dry and steady so the low end stays clear. Use just a little."];
  if(t==="octaver") return ["It follows single notes better than chords, and it can sound artificial here."];
  if(t==="boost") return ["Classical players rarely need one. A preamp's level control usually does this job."];
  if(t==="di") return ["An electric straight into a mixer sounds thin and harsh, because the guitar speaker is a big part of its sound."];
  if(t==="preac") return ["It is voiced for the pickups and body of an acoustic guitar.", f==="bass"? "prebass" : "eq"];
  if(t==="prebass") return ["It is voiced for the low notes of a bass.", AC(f)? "preac" : "eq"];
  if(GAMP.includes(key)) return f==="bass"? ["A guitar amp's speaker isn't built for bass. Loud low notes can tear it.","amp:3"] : AC(f)? [key==="amp:0"? "It works, but a guitar speaker cuts the sparkle of an acoustic. An acoustic amp sounds closer to the real guitar." : "This amp adds drive and cuts the high notes, so the natural sound is lost and feedback comes quickly.","amp:4"] : ["A hollow body howls with feedback at this much gain.","amp:0"];
  if(key==="amp:3") return AC(f)? ["A bass amp swallows the bright strings of an acoustic.","amp:4"] : ["It is safe, and some jazz players like the warmth, but it has little bite."];
  if(key==="amp:4") return ["It is safe and very clean, but it doesn't give the character of an amp made for this guitar."];
  if(GCAB.includes(key)) return f==="bass"? ["Guitar speakers aren't built for bass. Loud low notes can tear them.","cab:3"] : AC(f)? ["Guitar speakers cut the high notes that make an acoustic sparkle.","cab:5"] : ["Four closed-in speakers push a lot of low end, which makes a hollow body feed back sooner."];
  if(key==="cab:3"||key==="cab:4") return AC(f)? ["Bass speakers cut the high notes that make an acoustic sparkle.","cab:5"] : ["It is safe, but dark. Guitar speakers give more bite."];
  if(key==="cab:5") return ["It plays everything evenly, so you miss the colour of a normal speaker for this instrument."];
  return null; }
const reason=(key,f=famOf())=>{ const o=R2.fit(key,f), std=R2.orig(key,f); if(o!==std) return [o===0? `You marked this as not used with ${an(f)}.` : `You marked this as unusual with ${an(f)}.`]; return why(key,f)||[o===0? `Players don't normally use this with ${an(f)}.` : `Not common with ${an(f)}, but some players use it.`]; };
R2.words={an, short, reason:(k,f)=>reason(k,f), kname:k=>kname(k), keyFor:t=>keyFor(t), fam:famOf};
const kname=key=>{ const [t,m]=key.split(":"); return m==null? G[t].name : t==="amp"? G[t].models[m]+" amp" : G[t].models[m]+" cabinet"; };
const pic=(t,it,no)=>h("div",{class:"r2-pic"+(no?" no":""), html:`<svg viewBox="0 0 100 100" aria-hidden="true">${art(t,it)}</svg>`});
const keyFor=type=>G[type].models&&type!=="mic"? type+":"+R2.bestModel(type) : type;

App.screen("rig",{ tab:"tools", parent:"tools", rebuild:true, title:"My rig", kicker:"Tools · Gear",
  build(b,p){
    Rig._temp=null;
    { const st=R2.base(); if(!Guitar.INSTR[st.inst]){ st.inst=R2.appId(); S.set("rig",st); } }     // from now on the rig keeps its own guitar
    if(p&&String(p).startsWith("preset:")){ const k=String(p).slice(7); if(Rig.PRESETS[k]){ const cur=R2.base(); if(cur.items.length&&!cur.preset) Rig.saveUser("My previous rig"); Rig.preset(k); } }
    let tab=S.get("rigTab","pedal"), open=false;
    const hear=btn("Hear it",{pri:true, icon:"playf", on:()=>R2.hear()});
    const ab=seg([["rig","With rig"],["clean","Clean"]], R2.base().bypass?"clean":"rig", v=>{ const st=R2.base(); st.bypass=v==="clean"; Rig.save(st); draw(); R2.hear(); });
    b.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"}, hear, h("div",{style:"flex:1;min-width:0"},ab), h("button",{type:"button", class:"ic", "aria-label":"Rig options", html:icon("gear",19,2), onclick:options})));
    const pre=h("div"); b.appendChild(pre);
    const gt=h("button",{type:"button", class:"r2-gt", onclick:()=>pickGuitar()}); b.appendChild(gt);
    const cv=h("div",{class:"card rigcanvas", style:"padding:8px"}); b.appendChild(cv);
    const txt=h("p",{class:"tiny muted", style:"margin:-6px 4px 0"}), note=h("div",{class:"r2-note", hidden:true}); b.append(txt,note);
    const dr=h("div",{class:"card", style:"gap:10px"}); b.appendChild(dr);
    const wa=h("div",{class:"card r2-app"}); b.appendChild(wa);
    const mt=h("div",{class:"card r2-mt"}); b.appendChild(mt);

    function presets(){ const cur=R2.fam(R2.inst()), key=k=>{ const i=Rig.PRESETS[k].inst; return !i||!Guitar.INSTR[i]? 0 : R2.fam(i)===cur? 1 : 2; }; const ks=Object.keys(Rig.PRESETS); ks.sort((x,y)=>(x==="natural"?-1:y==="natural"?1:0)||key(x)-key(y)||0);
      const sc=pre.firstChild? pre.firstChild.scrollLeft : 0; pre.replaceChildren(chips(ks.map(k=>[k,Rig.PRESETS[k].name]), R2.base().preset||null, v=>{ const was=R2.inst(); Rig.preset(v); presets(); draw(); if(R2.inst()!==was) toast(`${Rig.PRESETS[v].name} comes with ${/^[aeiou]/i.test(short(R2.inst()))?"an":"a"} ${short(R2.inst()).replace(/^./,x=>x.toLowerCase())}`,3200); R2.hear(); },"scroll")); pre.firstChild.scrollLeft=sc; }
    function draw(){ drawGt(); drawCanvas(); drawDrawer(); drawApp(); if(open) drawTable(); txt.textContent="Signal: "+Rig.chainText(); drawNote(); }
    function drawGt(){ const id=R2.inst(), a=R2.appId(); gt.innerHTML=`<span class="r2-gi">${Guitar.art(id,{w:20,h:44})}</span><span class="r2-gx"><b>${escH(short(id))} in this rig</b><small>${id===a? "Same as the app's guitar" : "App stays on "+escH(short(a))}</small></span><span class="r2-ch">Change</span>`; gt.setAttribute("aria-label",`${short(id)} in this rig. Tap to change it for the rig only.`); }
    function drawNote(){ const st=R2.base(), f=famOf(), on=t=>st.items.some(x=>x.type===t&&x.on&&!R2.rest(x,st)); const rests=st.items.filter(x=>R2.rest(x,st)==="fit"), m=[];
      if(rests.length) m.push(`${rests.map(x=>nameOf(x)).join(", ").replace(/, ([^,]*)$/," and $1")} ${rests.length>1?"are":"is"} resting: not used with ${an(f)}. ${rests.length>1?"They come":"It comes"} back with the right guitar.`);
      if((f==="elec"||f==="hollow")&&!on("amp")&&(on("di")||st.items.some(x=>x.on&&!R2.rest(x,st)&&["overdrive","distortion","fuzz","octave"].includes(x.type)))) m.push("No amp in this rig: an electric sounds thin and harsh without one. Add an amp to hear the difference.");
      note.hidden=!m.length; note.replaceChildren(...m.map(t=>h("p",{text:t}))); }
    const nameOf=it=>G[it.type].models&&it.type!=="mic"? kname(R2.keyOf(it.type,it.p)) : G[it.type].name;

    /* ---------- the rig ---------- */
    function slots(){ const st=R2.base(); return [{kind:"inst"}].concat(Rig.ordered(st).map(it=>({kind:"gear",it}))).concat([{kind:"out",out:st.out}]); }
    function drawCanvas(){ const W=Math.max(300,cv.clientWidth-16||340), per=W>=640?5:W>=470?4:3, sw=W/per, sh=128, sl=slots(), rows=Math.ceil(sl.length/per), H=rows*sh+6, st=R2.base(), id0=R2.inst(st), d=Guitar.INSTR[id0], o=R2.opts(st);
      const pos=sl.map((s,i)=>{ const r=Math.floor(i/per), k=i%per, col=r%2===0?k:per-1-k; return {x:col*sw+sw/2, y:r*sh+56, r, col}; });
      let svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;color:var(--ink)" role="img" aria-label="Rig: ${escH(Rig.chainText())}"><defs><filter id="glow"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`;
      for(let i=0;i<pos.length-1;i++){ const a=pos[i], c=pos[i+1]; let q;
        if(a.r===c.r){ const dir=c.x>a.x?1:-1, x1=a.x+dir*30, x2=c.x-dir*30; q=`M${x1} ${a.y+20} C ${x1+dir*14} ${a.y+34}, ${x2-dir*14} ${a.y+34}, ${x2} ${c.y+20}`; }
        else { const side=a.col===per-1?1:-1, xe=a.x+side*(sw/2-6); q=`M${a.x+side*30} ${a.y+20} C ${xe} ${a.y+20}, ${xe} ${a.y+28}, ${xe} ${(a.y+c.y)/2+20} S ${xe} ${c.y+20}, ${c.x+side*30} ${c.y+20}`; }
        const lv=!st.bypass||i===pos.length-2||sl[i].kind==="inst";
        svg+=`<path d="${q}" class="cable" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="${q}" class="cable-in${lv?" live":""}" fill="none" stroke="${st.bypass&&sl[i].kind!=="inst"?"#9aa1ab":"#F2A93B"}" stroke-width="2" stroke-linecap="round"/>`; }
      sl.forEach((s,i)=>{ const p=pos[i]; let a,label,sub,id,dim=false,rest=null;
        if(s.kind==="inst"){ a=Guitar.art(id0,{w:58,h:128}).replace("<svg ",'<svg x="21" y="-22" '); label=d.name; sub=d.bass? Guitar.BSTYLE[o.bstyle][0] : d.pick? o.pickpos+" pickup" : R2.isAc(id0)&&o.apick!=="mic"? R2.ACP[o.apick].toLowerCase()+" pickup" : d.sub; id="inst"; }
        else if(s.kind==="out"){ a=art("out:"+s.out); label=Rig.OUTS[s.out].name; sub="output"; id="out"; }
        else { const g=G[s.it.type]; rest=R2.rest(s.it,st); a=art(s.it.type,rest? Object.assign({},s.it,{on:false}) : s.it); label=g.short&&g.name.length>13? g.name.replace("Envelope filter","Env. filter").replace("Acoustic preamp","Ac. preamp").replace("Bass preamp and DI","Bass preamp") : g.name; sub=rest==="fit"? "resting" : rest==="amp"? "needs an amp" : rest==="src"? "needs an amp" : g.models? g.models[Math.round(s.it.p.model||0)] : (s.it.on?"on":"off"); id=s.it.id; dim=!s.it.on||st.bypass||!!rest; }
        svg+=`<g class="rigitem${dim?" dim":""}${rest?" rest":""}" data-id="${id}" tabindex="0" role="button" aria-label="${escH(label+", "+sub)}" transform="translate(${p.x-40} ${p.y-50})"><rect x="-4" y="-4" width="88" height="112" rx="12" fill="transparent"/><g transform="scale(0.8)">${a}</g><text x="40" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" font-family="Manrope,sans-serif">${escH(label)}</text><text x="40" y="107" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="Manrope,sans-serif">${escH(sub)}</text></g>`; });
      cv.innerHTML=svg+`</svg>`;
      cv.querySelectorAll(".rigitem").forEach(g=>{ const id=g.dataset.id; g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openItem(id); } }); Rig.pressDrag(g,()=>openItem(id), st.free&&id!=="inst"&&id!=="out"? (x,y)=>{ const i=slotAt(x,y); if(i!=null){ Rig.move(id,Math.max(0,i-1)); draw(); } } : null); });
      cv._pos=pos; cv._w=cv.clientWidth; }
    function slotAt(cx,cy){ const s=cv.querySelector("svg"); if(!s) return null; const r=s.getBoundingClientRect(), v=s.viewBox.baseVal, k=r.width/v.width, x=(cx-r.left)/k, y=(cy-r.top)/k; if(x<0||y<0||x>v.width||y>v.height+30) return null; let best=0,bd=1e9; (cv._pos||[]).forEach((p,i)=>{ const q=Math.hypot(p.x-x,p.y-y); if(q<bd){ bd=q; best=i; } }); return best; }

    /* ---------- the drawer ---------- */
    function put(k,at){ const f=famOf(), key=keyFor(k);
      if(R2.fitType(k,f)===0) return refuse(key);
      const st=R2.base(); if((k==="cab"&&!st.items.some(x=>x.type==="amp"))||(k==="mic"&&!R2.isAc()&&!st.items.some(x=>x.type==="amp"))) return needsAmp(k,at);
      const it=Rig.add(k,at); draw(); flash(it.id); if(R2.fitType(k,f)===1) toast("Unusual here: "+reason(key,f)[0], 5200); R2.hear(); }
    function drawDrawer(){ dr.replaceChildren(seg(TABS,tab,v=>{ tab=v; S.set("rigTab",v); drawDrawer(); })); const grid=h("div",{class:"riggrid"}), st=R2.base(), f=famOf();
      if(tab==="out") Object.keys(Rig.OUTS).forEach(k=>{ const on=st.out===k; grid.appendChild(h("button",{type:"button", class:"rigtile"+(on?" on":""), "aria-pressed":String(on), onclick:()=>{ const s=R2.base(); s.out=k; Rig.save(s); draw(); }, html:`<svg viewBox="0 0 100 100" aria-hidden="true">${art("out:"+k)}</svg><b>${Rig.OUTS[k].name}</b>`})); });
      else Object.keys(G).filter(k=>R2.tab(k)===tab).forEach(k=>{ const has=st.items.find(x=>x.type===k), v=R2.fitType(k,f), no=v===0; const sh=has||(G[k].models? {on:true, p:Object.assign(Rig.defaults(k),{model:k==="mic"? (R2.isAc()?1:0) : R2.bestModel(k)})} : null);
        const t=h("button",{type:"button", class:"rigtile"+(has&&!no?" on":"")+(no?" no":""), "aria-disabled":String(no), "aria-label":G[k].name+(no? `, not used with ${an(f)}` : v===1? ", unusual with this guitar" : "")+(has?" (in your rig)":""), html:`<svg viewBox="0 0 100 100" aria-hidden="true">${art(k,sh)}</svg><b>${G[k].name}</b>${has&&!no?`<i aria-hidden="true">✓</i>`:""}${v===1?`<em aria-hidden="true">!</em>`:""}`});
        t.style.animation="none"; Rig.pressDrag(t,()=>{ if(no) return refuse(keyFor(k)); if(has) openItem(has.id); else put(k); }, no? null : (x,y)=>{ const r=cv.getBoundingClientRect(); if(y<r.top||y>r.bottom+20) return; if(has) return openItem(has.id); const i=R2.base().free? slotAt(x,y) : null; put(k, i!=null? Math.max(0,i-1) : null); }, true);
        t.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); if(no) refuse(keyFor(k)); else if(has) openItem(has.id); else put(k); } }); grid.appendChild(t); });
      dr.append(grid, h("p",{class:"tiny muted r2-key", html: tab==="out"? "Where the sound goes. Every output suits every guitar." : `Tap to add, or press and drag it onto the rig. <em>!</em> means unusual with ${escH(an(f))}. Grey means not used with it.`})); }
    function flash(id){ const g=cv.querySelector(`.rigitem[data-id="${id}"]`); if(g){ g.classList.add("new"); setTimeout(()=>g.classList.remove("new"),900); } }

    /* ---------- messages ---------- */
    function refuse(key){ const [t]=key.split(":"), f=famOf(), [w,alt]=reason(key,f); const ak=alt&&R2.fit(alt,f)>0? alt : null, at=ak&&ak.split(":")[0], inRig=ak&&R2.base().items.some(x=>x.type===at);
      const other=Object.keys(Guitar.INSTR).filter(i=>R2.fit(key,R2.fam(i))===2), to=["electric_hb","bass4","acoustic"].find(i=>other.includes(i))||other[0];
      sheet((sh,close)=>{ sh.append(h("div",{class:"r2-msg"},pic(t,G[t].models? {on:false,p:Object.assign(Rig.defaults(t),{model:+key.split(":")[1]||0})} : null,true),h("div",{},h("b",{text:`${t==="amp"&&key.includes(":")? kname(key) : G[t].name} isn't used with ${an(f)}`}))), h("p",{class:"p", text:w}));
        const r=h("div",{class:"r2-acts"}); if(ak&&!inRig) r.appendChild(btn(`Add ${kname(ak).replace(/^./,x=>x.toLowerCase()).replace(/^di /,"DI ")} instead`,{pri:true, icon:"plus", on:()=>{ close(); const it=Rig.add(at); if(ak.includes(":")) Rig.setParam(it.id,"model",+ak.split(":")[1]); draw(); flash(it.id); R2.hear(); }}));
        if(to) r.appendChild(btn(`Try it on ${an(R2.fam(to))}`,{icon:"playf", on:()=>{ close(); R2.setInst(to); presets(); put(t); }}));
        r.append(btn("Change what's allowed",{icon:"pencil", on:()=>{ close(); showTable(key); }}), btn("Go back",{on:close})); sh.appendChild(r); },{label:"Not used with this guitar"}); }
    function needsAmp(k,at){ sheet((sh,close)=>{ sh.append(h("div",{class:"r2-msg"},pic(k,{on:true,p:Object.assign(Rig.defaults(k),{model:k==="mic"?0:R2.bestModel(k)})}),h("div",{},h("b",{text:k==="cab"? "A cabinet needs an amp" : "The microphone needs an amp in front of it"}))), h("p",{class:"p", text:k==="cab"? "A cabinet is only the speaker box. An amp has to drive it, otherwise it makes no sound." : "It records a speaker, so there has to be an amp to listen to. On an acoustic it can stand in front of the guitar itself."}),
        h("div",{class:"r2-acts"},btn(k==="cab"?"Add an amp and the cabinet":"Add an amp and the microphone",{pri:true, icon:"plus", on:()=>{ close(); Rig.add("amp"); put(k,at); }}),btn("Go back",{on:close}))); },{label:"Needs an amp"}); }

    /* ---------- the rig's guitar ---------- */
    function pickGuitar(){ sheet((sh,close)=>{ const body=h("div",{class:"stack", style:"gap:12px"}); sh.appendChild(body); const paint=()=>{ const id=R2.inst(), d=Guitar.INSTR[id], o=R2.opts(); 
        body.replaceChildren(h("div",{class:"r2-pt"},h("b",{text:"Guitar for this rig"}),h("span",{text:`Only My rig changes. The app stays on ${short(R2.appId())}.`})),
          h("div",{class:"r2-gg"}, ...Object.keys(Guitar.INSTR).map(k=>h("button",{type:"button", class:k===id?"on":"", "aria-pressed":String(k===id), "aria-label":short(k), html:`${Guitar.art(k,{w:40,h:98})}<b>${Guitar.INSTR[k].name}</b><small>${escH(Guitar.INSTR[k].sub.split(" · ")[0].split(",")[0])}</small>`, onclick:()=>{ if(k===R2.inst()) return R2.hear(); R2.setInst(k); paint(); presets(); draw(); R2.hear(); }}))));
        const ch=(t,list,cur,k)=>body.append(h("span",{class:"lbl2", text:t}), chips(list,cur,v=>{ R2.setOpt(k,v); paint(); draw(); R2.hear(); }));
        if(d.pick) ch("Pickup",[["neck","Neck · warm"],["middle","Middle"],["bridge","Bridge · bright"]],o.pickpos,"pickpos");
        if(d.bass) ch("Playing style",Object.keys(Guitar.BSTYLE).map(k=>[k,Guitar.BSTYLE[k][0]]),o.bstyle,"bstyle");
        if(R2.isAc(id)){ body.append(h("span",{class:"lbl2", text:"How it is picked up"}), h("div",{class:"r2-pk"}, ...[["mic","Microphone","natural"],["piezo","Piezo","bright, crisp"],["mag","Soundhole","warm, electric"]].map(([k,n,s])=>{ const no=k==="mag"&&d.fam==="classical"; return h("button",{type:"button", class:(o.apick===k?"on":"")+(no?" no":""), "aria-pressed":String(o.apick===k), "aria-disabled":String(no), html:`<b>${n}</b><small>${no?"steel strings only":s}</small>`, onclick:e=>{ if(no) return say(e.currentTarget.parentNode,"A soundhole pickup is a magnet. It can't sense nylon strings, so classical guitars use a piezo or a microphone."); R2.setOpt("apick",k); paint(); draw(); R2.hear(); }}); }))); }
        body.appendChild(h("div",{class:"r2-acts two"},btn("Hear it",{icon:"playf", on:()=>R2.hear()}),btn("Done",{pri:true, icon:"check", on:close}))); }; paint(); },{label:"Guitar for this rig"}); const on=App._sheet&&App._sheet[1].querySelector(".r2-gg .on"); if(on) on.focus({preventScroll:true}); }

    /* ---------- one piece ---------- */
    function openItem(id){ if(id==="inst") return pickGuitar(); if(id==="out"){ tab="out"; S.set("rigTab","out"); drawDrawer(); dr.scrollIntoView({behavior:"smooth", block:"center"}); return; }
      const get=()=>R2.base().items.find(x=>x.id===id); if(!get()) return; const g=G[get().type];
      sheet((sh,close)=>{ const body=h("div",{class:"stack", style:"gap:12px"}); sh.appendChild(body);
        const paint=()=>{ const it=get(); if(!it) return close(); const st=R2.base(), rest=R2.rest(it,st), f=famOf(), key=R2.keyOf(it.type,it.p);
          body.replaceChildren(h("div",{class:"r2-msg"},pic(it.type,it,!!rest),h("div",{},h("b",{text:g.name}),h("span",{class:"small muted", text:g.what}))));
          if(rest) body.appendChild(h("p",{class:"r2-warn", text:rest==="fit"? `Resting: ${reason(key,f)[0]}` : "Resting: add an amp and it starts working."}));
          else if(R2.fit(key,f)===1) body.appendChild(h("p",{class:"r2-warn", text:"Unusual here: "+reason(key,f)[0]}));
          if(rest!=="fit") body.appendChild(h("label",{class:"toggle2"},h("span",{class:"t"},h("b",{style:"font-size:15px", text:"On"}),h("span",{text:"stomp to switch it on or off"})),h("input",{type:"checkbox", class:"sw", ...(it.on?{checked:true}:{}), onchange:()=>{ Rig.toggle(id); paint(); draw(); R2.hear(); }})));
          g.params.forEach(q=>{ const cur=it.p[q.k];
            if(q.k==="model"){ body.append(h("span",{class:"lbl2", text:"Model"}),h("div",{class:"r2-md"}, ...g.models.map((m,i)=>{ const k=it.type==="mic"? "mic" : it.type+":"+i, v=R2.fit(k,f); return h("button",{type:"button", class:(Math.round(cur)===i?"on":"")+(v===0?" no":""), "aria-pressed":String(Math.round(cur)===i), "aria-disabled":String(v===0), html:escH(m)+(v===1&&it.type!=="mic"?"<em>!</em>":""), onclick:e=>{ if(v===0) return say(e.currentTarget.parentNode,`${kname(k)} isn't used with ${an(f)}. ${reason(k,f)[0]}`); Rig.setParam(id,"model",i); paint(); draw(); R2.hear(); }}); }))); return; }
            if(q.max===1&&q.step===1){ body.appendChild(h("label",{class:"toggle2"},h("span",{class:"t"},h("b",{style:"font-size:14px", text:q.label})),h("input",{type:"checkbox", class:"sw", ...(cur>=.5?{checked:true}:{}), onchange:e=>{ Rig.setParam(id,q.k,e.target.checked?1:0); draw(); R2.hear(); }}))); return; }
            const val=h("b",{style:"min-width:52px;text-align:right;font-size:14px", text:fmt(cur,q)}), r=h("input",{type:"range", min:String(q.min), max:String(q.max), step:String(q.step), value:String(cur), "aria-label":q.label, style:"flex:1;accent-color:var(--accent)"});
            r.oninput=()=>{ val.textContent=fmt(+r.value,q); Rig.setParam(id,q.k,+r.value); }; r.onchange=()=>{ draw(); R2.hear(); };
            body.appendChild(h("div",{class:"stack", style:"gap:2px"},h("span",{class:"lbl2", text:q.label}),h("div",{class:"row2", style:"flex-wrap:nowrap"},r,val))); });
          const row=h("div",{class:"row2"}); row.appendChild(btn("Hear it",{pri:true, icon:"playf", on:()=>R2.hear()})); if(g.lesson) row.appendChild(btn("Learn",{icon:"book", on:()=>{ close(); go("guide",g.lesson); }})); row.appendChild(btn("Remove",{icon:"trash", on:()=>{ Rig.remove(id); close(); draw(); }})); body.appendChild(row); };
        paint(); },{label:g.name}); }

    /* ---------- whole app ---------- */
    function drawApp(){ const on=R2.applied(), id=R2.inst(), a=R2.appId();
      wa.replaceChildren(h("div",{class:"r2-pt"},h("b",{text:on? "Playing in the whole app" : "Only in My rig"}),h("span",{text:on? "Lessons, scales and songs use this rig." : `Everywhere else the app plays its plain ${short(a).replace(/^./,x=>x.toLowerCase())}, with no gear.`})),
        btn(on? "Stop using it in the whole app" : "Use this sound in the whole app",{icon:on?"x":"check", pri:!on, on:()=>{ if(on){ R2.setApp(false); draw(); toast("The app is back to its plain sound"); return; } if(id===a){ R2.setApp(true); draw(); toast("This rig now plays in the whole app"); return; } differ(id,a); }})); }
    function differ(id,a){ sheet((sh,close)=>{ sh.append(h("div",{class:"r2-two"},h("div",{},h("span",{text:"App"}),h("div",{html:Guitar.art(a,{w:44,h:104})}),h("b",{text:short(a)})),h("i",{text:"≠"}),h("div",{},h("span",{text:"This rig"}),h("div",{html:Guitar.art(id,{w:44,h:104})}),h("b",{text:short(id)}))),
        h("b",{class:"r2-h", text:"The app has a different guitar"}), h("p",{class:"p", text:`This rig is built for ${short(id).replace(/^./,x=>x.toLowerCase())}. To hear it in the whole app, choose the same guitar for the app. Until then the app keeps its plain ${short(a).replace(/^./,x=>x.toLowerCase())} sound.`}));
        if(!!Guitar.INSTR[id].bass!==!!Guitar.INSTR[a].bass) sh.appendChild(h("p",{class:"r2-warn", text:Guitar.INSTR[id].bass? "Choosing a bass turns the whole app into a bass app: bass clef, bass neck and the bass course." : "Choosing a guitar turns the bass app back into the guitar app: treble clef, chords and the guitar course."}));
        sh.appendChild(h("div",{class:"r2-acts"},btn("Choose the app's guitar",{pri:true, icon:"tuner", on:()=>{ close(); R2.want=true; setTimeout(()=>Guitar.pickSheet(()=>draw()),60); }}),btn("Go back",{on:close}))); },{label:"Different guitars"}); }

    /* ---------- what goes with what ---------- */
    const MARK=["✕","!","✓"], WORD=["Not used","Unusual, but allowed","Suits it"];
    function drawMt(){ mt.replaceChildren(h("button",{type:"button", class:"r2-mh", "aria-expanded":String(open), onclick:()=>{ open=!open; drawMt(); }},h("span",{class:"r2-pt"},h("b",{text:"What goes with what"}),h("span",{text:"See and change which gear suits which guitar"})),h("span",{class:"r2-cv", html:icon("chev",20,2.4)}))); if(open){ mt.appendChild(h("div",{class:"r2-tb"})); drawTable(); } }
    function drawTable(){ const box=mt.querySelector(".r2-tb"); if(!box) return; const cols=R2.cols(), rows=R2.rows(), n=R2.changed(), cur=famOf(), gc=`grid-template-columns:minmax(92px,1.5fr) repeat(${cols.length},minmax(${cols.length>5?46:0}px,1fr))`;
      box.replaceChildren(h("p",{class:"tiny muted", style:"margin:0", html:`Tap a box to change it. <b class="v2">✓</b> suits it, <b class="v1">!</b> unusual but allowed, <b class="v0">✕</b> greyed out with a message.`}));
      const sc=h("div",{class:"r2-sc"}); box.appendChild(sc);
      TABS.slice(0,3).forEach(([t,l])=>{ const rs=rows.filter(r=>r.tab===t); if(!rs.length) return; sc.appendChild(h("div",{class:"r2-tr hd", style:gc},h("b",{text:l}),...cols.map(c=>h("span",{class:c[0]===cur?"cur":"", text:c[1]}))));
        rs.forEach(r=>{ sc.appendChild(h("div",{class:"r2-tr", style:gc, "data-key":r.key},h("b",{text:r.name}),...cols.map(([f,fl])=>{ const v=R2.fit(r.key,f), ch=v!==R2.orig(r.key,f); const s=h("select",{"aria-label":`${r.name} with ${fl}`}); [2,1,0].forEach(x=>{ const o=h("option",{value:String(x), text:`${MARK[x]}  ${WORD[x]}`}); if(x===v) o.selected=true; s.appendChild(o); });
            const cell=h("label",{class:`r2-c v${v}${ch?" ch":""}`},h("i",{"aria-hidden":"true", text:MARK[v]}),s); s.onchange=()=>{ R2.setFit(r.key,f,+s.value); const c2=mt.querySelector(".r2-sc").scrollLeft; draw(); mt.querySelector(".r2-sc").scrollLeft=c2; }; return cell; }))); }); });
      box.append(h("p",{class:"tiny muted", style:"margin:0", text:n? `${n} ${n===1?"box":"boxes"} changed by you (blue dot).` : "These are the original settings."}));
      const rb=btn("Go back to the original settings",{icon:"loop", on:()=>{ sheet((sh,close)=>{ sh.append(h("b",{class:"r2-h", text:"Go back to the original settings?"}),h("p",{class:"p", text:`Your ${n} ${n===1?"change":"changes"} to this table will be undone. Your rig and saved sounds stay.`}),h("div",{class:"r2-acts"},btn("Yes, go back to the original",{pri:true, on:()=>{ R2.resetFit(); close(); draw(); toast("Original settings are back"); }}),btn("Keep my changes",{on:close}))); },{label:"Original settings"}); }}); rb.disabled=!n; box.appendChild(rb); }
    function showTable(key){ if(!open){ open=true; drawMt(); } requestAnimationFrame(()=>{ const r=mt.querySelector(`[data-key="${key}"]`); if(r){ r.scrollIntoView({behavior:"smooth", block:"center"}); r.classList.add("fl"); setTimeout(()=>r.classList.remove("fl"),2200); } }); }

    function options(){ sheet((sh,close)=>{ sh.appendChild(h2row("Rig options"));
      sh.appendChild(h("label",{class:"toggle2"},h("span",{class:"t"},h("b",{style:"font-size:15px", text:"Free order"}),h("span",{text:"put gear in any order (press and drag in the rig) to hear why the usual order matters"})),h("input",{type:"checkbox", class:"sw", ...(R2.base().free?{checked:true}:{}), onchange:e=>{ const st=R2.base(); if(e.target.checked) st.items=Rig.ordered(st); st.free=e.target.checked; Rig.save(st); draw(); }})));
      const nm=h("input",{class:"inp", placeholder:"Name this sound, e.g. Sunday ballad", "aria-label":"Preset name"}); sh.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap"},nm,btn("Save",{pri:true, on:()=>{ const n=nm.value.trim(); if(!n) return; Rig.saveUser(n); close(); toast("Saved as "+n+", with its guitar"); presets(); }})));
      sh.append(btn("Start from nothing",{icon:"trash", on:()=>{ Rig.preset("natural"); close(); presets(); draw(); }}), btn("Tone and gear lessons",{icon:"book", on:()=>{ close(); go("guide","g-tonegear"); }})); },{label:"Rig options"}); }
    const fmt=(v,q)=>(q.step<1? (+v).toFixed(1).replace(/\.0$/,"") : String(Math.round(v)))+(q.unit?" "+q.unit:"");
    presets(); draw(); drawMt(); R2.as(()=>Guitar.load());
    const ro=new ResizeObserver(()=>{ if(Math.abs((cv._w||0)-cv.clientWidth)>20) drawCanvas(); }); ro.observe(cv);
    const upd=()=>{ if(!b.isConnected) return document.removeEventListener("rigapp",upd); draw(); }; document.addEventListener("rigapp",upd);
  }});
})();
