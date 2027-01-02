/* Learn tab: course map, lesson flow (explain → watch → try → check → review), checks and spaced review. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, bar, chips, seg} = App;
const LVL = lv=>lv.L.filter(l=>{ if(S.get("allTracks",false)) return true; if(l.gt && !l.gt.includes(window.Guitar? Guitar.type : "acoustic")) return false; if(l.inst && !l.inst.includes(window.Guitar? Guitar.id : "acoustic")) return false; return true; });
const ALL = ()=>COURSE.flatMap(lv=>LVL(lv).map(l=>Object.assign({lv:lv.lv, lvT:lv.t}, l)));
const byId = id=>ALL().find(l=>l.id===id);
const REVIEW_DAYS=[2,5,12,30,60];

const LS = {
  all(){ return S.get("lessons",{}); },
  get(id){ return LS.all()[id]||{status:"new"}; },
  put(id, p){ const a=LS.all(); a[id]=Object.assign({status:"new"}, a[id]||{}, p); S.set("lessons",a); },
  rank:{new:0, visited:1, practised:2, mastered:3},
  raise(id, st){ const cur=LS.get(id).status; if(LS.rank[st]>LS.rank[cur]) LS.put(id,{status:st}); },
  visit(id){ const s=LS.get(id); LS.put(id,{visits:(s.visits||0)+1, last:Date.now()}); LS.raise(id,"visited"); S.set("lastLesson",id); },
  checked(id, score){ const s=LS.get(id); const checks=(s.checks||[]).concat([{t:Date.now(), score}]).slice(-10);
    let st=s.status, rep=s.rep||0, next=s.next||null;
    if(score>=0.8){ st="mastered"; next=Date.now()+REVIEW_DAYS[Math.min(rep,REVIEW_DAYS.length-1)]*864e5; rep++; }
    else { if(LS.rank[st]<2) st="practised"; next=Date.now()+864e5; }
    LS.put(id,{checks, status:st, rep, next}); App.Log.event("check",{id, score}); },
  due(){ const a=LS.all(); return Object.keys(a).filter(k=>a[k].next && a[k].next<=Date.now()).map(byId).filter(Boolean); },
  suggested(){ const all=ALL(); const last=S.get("lastLesson",null); const i=last? all.findIndex(l=>l.id===last) : -1;
    const after=all.slice(i+1).concat(all.slice(0,i+1)); return after.find(l=>LS.get(l.id).status!=="mastered") || all[0]; }
};

/* ---------------- course map ---------------- */
const FILTERS0=[["all","All"],["rh","Right hand"],["scales","Scales"],["chords","Chords"],["reading","Reading"],["songs","Songs"],["band","Band"],["indian","Indian"],["gear","Tone & gear"]];
const FMAP0={rh:[2], scales:[4], chords:[5], reading:[1,3], songs:[6], band:[7], indian:[8], gear:[9]};
function dotFor(st){ return `<span class="dot ${st}" title="${st}"></span>`; }
App.screen("learn", { tab:"learn", root:true, title:"Your course", kicker:"Learn", rebuild:true,
  build(b,p){
    const sug=LS.suggested(); const ALLV=Lessons.ALL(); const mastered=ALLV.filter(l=>LS.get(l.id).status==="mastered").length;
    // compact top: continue + overall progress + quick links
    const rd=(()=>{ const d=App.Log.day(); return S.get("sightLog",[]).filter(x=>x.day===d&&x.first).length+S.get("rhythmLog",[]).filter(x=>x.day===d&&x.first).length; })();
    const ql=(ic,t,sub,fn)=>h("button",{type:"button", class:"qlink", onclick:fn, html:`<span class="mi">${icon(ic,18,2.2)}</span><b>${escH(t)}</b><span>${escH(sub)}</span>`});
    if(p!=="lessons"){
      /* Learn home: Syllabus, Drills and Guide tiles; the Lessons section; Continue; then (added by other modules) your track and level recitals */
      const tl=(ic,t,on)=>h("button",{type:"button", class:"tile", onclick:on}, h("span",{class:"ti", style:"--tc:"+App.tileColor(t), html:icon(ic,19,2)}), h("b",{text:t}));
      const g=h("div",{class:"tiles pgrid"}, tl("grid","Syllabus",()=>go("syllabus")), tl("ear","Drills",()=>go("quizzes")), tl("book","Guide",()=>go("guide")));
      b.appendChild(g);
      const cc=card(
      h("div",{class:"row2", style:"flex-wrap:nowrap"}, h("div",{class:"stack", style:"flex:1; gap:2px; min-width:0"}, h("span",{class:"kick", text:"Continue"}), h("b",{style:"font-size:17px", text:sug.t}), h("span",{class:"tiny muted", text:`Level ${sug.lv} · ${sug.lvT}`})), btn("Start",{pri:true, icon:"playf", on:()=>go("lesson",sug.id)})),
      h("div",{class:"lprog"}, bar(mastered*100/Math.max(1,ALLV.length)), h("span",{class:"tiny muted", text:`${mastered} of ${ALLV.length} lessons mastered · Daily reading ${rd} of 2 today`}))); cc.classList.add("lcont");
      requestAnimationFrame(()=>{ const t=g.firstChild; if(t&&t.offsetHeight) cc.style.minHeight=(t.offsetHeight*2+8)+"px"; });
      b.appendChild(h("section",{class:"card sg-list"}, h("button",{type:"button", class:"sg-row", onclick:()=>go("learn","lessons")},
        h("span",{class:"sg-ic", "aria-hidden":"true", style:"background:"+App.tileColor("Lessons"), html:icon("book",18,2.2)}), h("span",{class:"sg-t"}, h("b",{text:"Lessons"}), h("span",{text:`${COURSE.length} levels · filters, review and every lesson`})), h("span",{class:"sg-chev", "aria-hidden":"true", text:"›"}))));
      b.appendChild(cc);
      return;
    }
    /* Lessons section: back to Learn, review due, filters (pinned) and every level */
    b.appendChild(h("div",{class:"sg-nav"}, h("button",{type:"button", class:"sg-back", onclick:()=>go("learn"), text:"‹ Learn"}), h("span",{class:"sg-title", text:"Lessons"}), h("span",{class:"sg-sp"})));
    const due=LS.due(); if(due.length) b.appendChild(card(h2row("Review due", due.length+" lesson"+(due.length>1?"s":"")), h("div",{class:"chipset"}, ...due.slice(0,8).map(l=>h("button",{class:"cx", type:"button", onclick:()=>go("lesson",l.id)}, l.t)))));
    let filt=S.get("learnFilt","all");
    const list=h("div",{class:"stack"});
    const fc=chips(window.LEARN_FILTERS||FILTERS0, filt, v=>{ filt=v; S.set("learnFilt",v); draw(); }, "scroll"); b.appendChild(h("div",{class:"stickyfilt"}, fc));
    b.appendChild(list);
    b.appendChild(h("div",{class:"legend", html:`${dotFor("new")} Not started ${dotFor("visited")} Visited ${dotFor("practised")} Practiced ${dotFor("mastered")} Mastered`}));
    /* (placement test removed from the Learn tab) */
    const open=App._learnOpen=App._learnOpen||{};   // only the current level opens by default; your taps last until the app closes
    function draw(){
      list.innerHTML="";
      COURSE.forEach(lv=>{
        if(filt!=="all" && !((window.LEARN_FMAP||FMAP0)[filt]||[]).includes(lv.lv)) return;
        const done=LVL(lv).filter(l=>LS.get(l.id).status==="mastered").length;
        const isOpen= open[lv.lv]!==undefined ? open[lv.lv] : (filt!=="all" || LVL(lv).some(l=>l.id===sug.id));
        const c=card(); c.style.gap="8px";
        const hd=h("button",{type:"button", class:"lrow", style:"padding:0", "aria-expanded":String(isOpen)});
        hd.innerHTML=`<span style="width:32px;height:32px;border-radius:10px;background:${isOpen?"var(--accent-soft)":"var(--soft)"};color:${isOpen?"var(--accent-strong)":"var(--ink)"};display:grid;place-items:center;font-weight:800;flex:none">${lv.lv}</span><span class="t"><b>${escH(lv.t)}</b><span>${escH(lv.d)}</span></span><span class="tiny muted">${done}/${LVL(lv).length}</span>${icon(isOpen?"back":"chev",16,2)}`;
        if(isOpen) hd.querySelector("svg:last-child").style.transform="rotate(-90deg)";
        hd.onclick=()=>{ open[lv.lv]=!isOpen; draw(); };
        c.appendChild(hd); c.appendChild(bar(done*100/LVL(lv).length));
        if(isOpen){ const ul=h("div"); LVL(lv).forEach(l=>{ const st=LS.get(l.id).status; const r=h("button",{type:"button", class:"lrow", onclick:()=>go("lesson",l.id)}); r.innerHTML=`${dotFor(st)}<span class="t"><b style="font-size:14px">${escH(l.t)}</b><span>${escH(lessonMeta(l))}</span></span>${icon("chev",16,2)}`; ul.appendChild(r); }); c.appendChild(ul); }
        list.appendChild(c);
      });
    }
    draw();
  }
});
function lessonMeta(l){ const bits=[]; if(l.demo) bits.push("animated demo"); if(l.go) bits.push("practice"); const c=l.chk&&l.chk.type; if(c && c!=="self") bits.push({quiz:"quiz",clap:"clap check",micnotes:"mic check",micscale:"mic check",micchord:"clean-ring check",timing:"timing check",tune:"tuning check",callresp:"ear check"}[c]||"check"); return bits.join(" · ")||"read and reflect"; }

/* ---------------- lesson ---------------- */
const STEPS=["Explain","Watch","Try","Check","Review"];
App.screen("lesson", { tab:"learn", parent:"learn", rebuild:true, title:p=>(byId(p)||{}).t||"Lesson", kicker:p=>{ const l=byId(p); return l? `Level ${l.lv} · Lesson ${l.id}` : "Lesson"; },
  build(b, id){
    const l=byId(id); if(!l){ b.appendChild(h("p",{class:"p", text:"Lesson not found."})); return; }
    LS.visit(l.id);
    const steps=STEPS.filter(s=> s!=="Watch" || l.demo || hasExample(l));
    let si=0;
    const stepper=h("div",{class:"steps"}); const area=h("div",{class:"stack", style:"gap:14px"});
    b.append(stepper, area);
    const nav=h("div",{class:"row2"}); b.appendChild(nav);
    function render(){
      stepper.innerHTML=""; steps.forEach((s,i)=>{ const d=h("div",{class: i<si?"done": i===si?"cur":""}, h("i"), h("span",{text: s+(s==="Check"?" (optional)":"")})); d.onclick=()=>{ si=i; render(); }; stepper.appendChild(d); });
      area.innerHTML=""; if(window.Tech) Tech.stopAll();
      const s=steps[si];
      if(s==="Explain") explain(area,l);
      if(s==="Watch") watch(area,l);
      if(s==="Try") tryStep(area,l);
      if(s==="Check") check(area,l);
      if(s==="Review") review(area,l);
      nav.innerHTML="";
      if(si>0) nav.appendChild(btn("Back",{on:()=>{ si--; render(); window.scrollTo(0,0); }}));
      nav.appendChild(h("span",{class:"spacer"}));
      if(si<steps.length-1) nav.appendChild(btn(steps[si+1]==="Check"? "Next: optional check" : "Next: "+steps[si+1],{pri:true, icon:"chev", on:()=>{ si++; render(); window.scrollTo(0,0); }}));
      else { const nx=nextLesson(l); if(nx) nav.appendChild(btn("Next lesson",{pri:true, icon:"chev", on:()=>go("lesson",nx.id,{replace:true})})); }
    }
    render();
  },
  onHide(){ if(window.Tech) Tech.stopAll(); Check.stop(); }
});
function nextLesson(l){ const all=ALL(); const i=all.findIndex(x=>x.id===l.id); return all[i+1]||null; }
function hasExample(l){ const t=l.chk&&l.chk.type; return t==="clap"||t==="micscale"||t==="micchord"||t==="timing"; }

function chapterInfo(gid){
  const sec=document.getElementById(gid); if(!sec) return null;
  const h2=sec.querySelector("h2"); const title=h2? [...h2.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join("").trim()||h2.textContent : gid;
  const lead=(sec.querySelector(".lead")||{}).textContent||"";
  const heads=[...sec.querySelectorAll("h3[id]")].map(x=>({id:x.id, t:x.textContent}));
  return {title, lead, heads};
}
function explain(area, l){
  (l.g||[]).forEach((gid,k)=>{
    const ci=chapterInfo(gid); if(!ci) return;
    const c=card(h("span",{class:"kick", text: k===0? "From the Guide" : "Also in the Guide"}), h("h2",{text:ci.title}), h("p",{class:"p", style:"color:var(--ink); font-size:15px", text:ci.lead}));
    let heads=ci.heads; if(l.sec && k===0){ const i=heads.findIndex(x=>x.id===l.sec); if(i>=0) heads=[heads[i]].concat(heads.filter((_,j)=>j!==i)); }
    if(heads.length){ const ul=h("div",{class:"stack", style:"gap:4px"}); heads.slice(0,7).forEach(x=>{ ul.appendChild(h("button",{type:"button", class:"lrow", style:"padding:8px 0", onclick:()=>go("guide",x.id), html:`<span class="t"><b style="font-size:14px">${escH(x.t)}</b></span>${icon("chev",16,2)}`})); }); c.appendChild(h("span",{class:"lbl2", text:"Key sections"})); c.appendChild(ul); }
    c.appendChild(h("div",{class:"row2"}, btn("Read the chapter",{pri:k===0, icon:"book", on:()=>go("guide", l.sec&&k===0? l.sec : gid)}), btn("Listen",{icon:"ear", on:()=>{ go("guide", gid); setTimeout(()=>{ const b=document.querySelector(`#${CSS.escape(gid)} .ttsch, #${CSS.escape(gid)} button[data-tts]`); if(b) b.click(); else { const s=document.getElementById("ttsStart"); if(s) s.click(); } }, 400); }})));
    area.appendChild(c);
  });
  if(window.SwarChart) SwarChart.lesson(area,l.id);
  if(!area.children.length) area.appendChild(card(h("p",{class:"p", text:"Read the linked Guide section, then move on to Try."})));
}
function watch(area, l){
  if(l.demo && window.Tech){ const c=card(h2row("Watch","animated demo, in time with the sound")); const d=h("div"); c.appendChild(d); area.appendChild(c); Tech.mount(d, l.demo, {compact:true}); return; }
  const t=l.chk.type, c=card(h2row("Watch and listen"));
  if(t==="clap"||t==="timing"){ c.appendChild(h("p",{class:"p", text: t==="clap"? "Listen to the rhythm while following the notes. Then clap along with it twice before the check." : "Listen to the click and the even notes. Your picking should land exactly on each click."})); const sb=h("div",{class:"scorebox2"}); if(t==="clap") sb.innerHTML=rhythmSVG(l.chk.pattern); c.appendChild(sb); c.appendChild(btn("Play it",{icon:"playf", on:()=> t==="clap"? Check.playPattern(l.chk.pattern, l.chk.tempo) : Check.playGrid(l.chk)})); }
  else if(t==="micscale"){ c.appendChild(h("p",{class:"p", text:"Hear the scale in the current key and position, then open Try to see it on the neck."})); c.appendChild(btn("Play the scale",{icon:"playf", on:()=>{ const b=document.getElementById("playScale"); if(b) b.click(); }})); }
  else if(t==="micchord"){ c.appendChild(h("p",{class:"p", text:"Hear each chord strummed, then play it yourself in the check."})); l.chk.chords.forEach(([r,q])=>c.appendChild(btn(chordName(r,q),{sm:true, icon:"playf", on:()=>strumChord(r,q)}))); }
  area.appendChild(c);
}
function tryStep(area, l){
  const c=card(h2row("Try it", "opens the right tool, already set up"));
  if(l.go){ c.appendChild(h("p",{class:"p", text:"Practice until it feels comfortable, then come back with the Back button and take the optional check."})); c.appendChild(btn(l.go[2]||"Open",{pri:true, icon:"playf", full:true, on:()=>{ LS.raise(l.id,"practised"); go(l.go[0], l.go[1]); }})); }
  else c.appendChild(h("p",{class:"p", text:"Read the chapter with your guitar in hand and play every example as you go. When it feels clear, take the optional check."}));
  area.appendChild(c);
}
function check(area, l){ const c=card(); area.appendChild(c); Check.run(c, l, score=>{ LS.checked(l.id, score); }); }
function review(area, l){
  const s=LS.get(l.id); const last=(s.checks||[]).slice(-1)[0];
  const c=card(h2row("Review"), h("p",{class:"p", html:`Status: <b>${escH(s.status)}</b>${last?` · last check ${Math.round(last.score*100)} %`:""}. ${s.next?`This lesson comes back for review on <b>${new Date(s.next).toLocaleDateString()}</b>.`:"Take the check any time; it schedules your next review."}`}));
  c.appendChild(h("div",{class:"row2"}, btn("Mark as practiced",{on:()=>{ LS.raise(l.id,"practised"); toast("Marked as practiced"); }}), btn("Add to today's plan",{on:()=>{ const p=S.get("planAdds",[]); p.push({kind:"lesson", id:l.id, day:App.Log.day()}); S.set("planAdds",p); toast("Added to today's plan"); }})));
  area.appendChild(c);
}

/* ---------------- music helpers for checks ---------------- */
const NAMES=["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"];
function chordName(r,q){ const ct=CHORD_TYPES.find(t=>t.id===q); return NAMES[r]+(ct? (ct.sym||ct.suffix||(q==="maj"?"":q==="min"?"m":q)) : ""); }
function chordPcs(r,q){ const ct=CHORD_TYPES.find(t=>t.id===q); const iv=ct? (ct.ints||ct.iv||[0,4,7]) : (q==="min"?[0,3,7]:[0,4,7]); return iv.map(x=>(r+x)%12); }
function strumChord(r,q){ const vs=voicings(r,q); const v=vs&&vs[0]; if(!v) return; const ms=(v.frets||v.f||[]).map((f,i)=>f==null||f<0?null:OPEN[6-i]+f).filter(x=>x!=null); ms.forEach((m,k)=>play(m, k*0.025, 0.45)); }
function rhythmSVG(pattern){ try{ const toks=pattern.split(/\s+/).filter(Boolean).map(t=> t==="|"? "|" : t.replace(/^(\w)(\.?)$/,"$1$2:B4")).join(" "); const r=scoreSVG({notes:toks, time:"4/4"},{}); return r.svg.outerHTML; }catch(e){ return `<p class="p">${escH(pattern)}</p>`; } }

/* ---------------- checks ---------------- */
const Check = {
  unsub:null, h:null,
  stop(){ if(Check.unsub){ Check.unsub(); Check.unsub=null; } if(Check.h){ Check.h.stop(); Check.h=null; } },
  run(el, l, done){
    Check.stop(); const t=l.chk? l.chk.type : "self";
    const fn=Check[t]||Check.self; el.appendChild(h2row(({quiz:"Quick quiz",clap:"Clap it back",micnotes:"Play the notes",micscale:"Play the scale",micchord:"Play the chords",timing:"Timing check",tune:"Tune every string",callresp:"Call and response",self:"Self-check"})[t]||"Check", "optional"));
    fn(el, l.chk||{}, done);
  },
  finish(el, score, done, msg){ done(score); const p=Math.round(score*100); el.appendChild(h("div",{class:"listen", html:`<span class="mi">${icon(score>=0.8?"check":"loop",18,2.4)}</span><span><b>${p} %</b> · ${escH(msg || (score>=0.8? "Mastered. It comes back for review later." : "Practiced. Try again after another round of practice."))}</span>`})); },
  self(el, c, done){
    const items=c.items||["I understand this lesson"]; const boxes=items.map(t=>{ const i=h("input",{type:"checkbox", class:"sw"}); return [i, h("label",{class:"toggle2"}, h("span",{class:"t"}, h("b",{style:"font-size:14px", text:t})), i)]; });
    boxes.forEach(([_,lab])=>el.appendChild(lab));
    el.appendChild(btn("Done",{pri:true, on:()=>{ const n=boxes.filter(([i])=>i.checked).length; Check.finish(el, n/items.length, done, n===items.length? "All ticked: mastered." : "Ticked "+n+" of "+items.length+"."); }}));
  },
  quiz(el, c, done){
    const qs=[]; for(let i=0;i<(c.n||6);i++){ const q=GEN[c.gen] && GEN[c.gen](); if(q) qs.push(q); }
    let i=0, right=0; const box=h("div",{class:"stack"}); el.appendChild(box);
    function ask(){
      box.innerHTML=""; if(i>=qs.length){ Check.finish(el, right/qs.length, done); return; }
      const q=qs[i]; box.appendChild(h("span",{class:"kick", text:`Question ${i+1} of ${qs.length}`}));
      if(q.svg) box.appendChild(h("div",{class:"scorebox2", html:q.svg}));
      box.appendChild(h("p",{style:"font-size:16px; font-weight:700", text:q.q}));
      const opts=h("div",{class:"grid2"+(q.o.some(o=>String(o).length>22)?" longopts":"")}); q.o.forEach((o,k)=>{ const b=h("button",{type:"button", class:"bx", text:o}); b.onclick=()=>{ [...opts.children].forEach(x=>x.disabled=true); const ok=k===q.a; if(ok) right++; b.classList.add(ok?"pri":""); if(!ok){ b.style.borderColor="var(--bad)"; opts.children[q.a].classList.add("pri"); } if(q.why) box.appendChild(h("p",{class:"p", text:(ok?"Right. ":"Not quite. ")+q.why})); if(q.play) q.play(); setTimeout(()=>{ i++; ask(); }, ok?900:2200); }; opts.appendChild(b); }); box.appendChild(opts);
      if(q.listen) box.appendChild(btn("Hear it",{sm:true, icon:"playf", on:q.listen}));
    }
    ask();
  },
  playPattern(pattern, tempo){ const ev=patternBeats(pattern).map(b=>({beat:b, midi:71, vol:0.5})); Check.stop(); Check.h=Sound.sched(ev,{tempo, countIn:4}); },
  playGrid(c){ const ev=[]; for(let k=0;k<c.notes;k++) ev.push({beat:k/(c.sub||1), midi:50+((k%2)?7:0), vol:0.4}); Check.stop(); Check.h=Sound.sched(ev,{tempo:c.tempo, countIn:4}); },
  async clap(el, c, done){
    const beats=patternBeats(c.pattern); el.appendChild(h("div",{class:"scorebox2", html:rhythmSVG(c.pattern)}));
    el.appendChild(h("p",{class:"p", text:"After the 4-click count-in, clap or tap the guitar body on every note. The app listens and scores your timing."}));
    const graph=h("div",{class:"timing"}); el.appendChild(graph);
    el.appendChild(btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{
      if(!(await Mic.start())) return; Check.stop();
      const on=[]; const q=60/c.tempo; let t0=null;
      Check.h=Sound.sched([], {tempo:c.tempo, countIn:4, length:Math.ceil(Math.max(...beats)+1), onCountIn:(s,qq)=>{ t0=s+4*qq; }, onEnd:()=>{ fin(); }});
      Check.unsub=Mic.listen(e=>{ if(e.type==="onset" && t0!=null) on.push(e.t); });
      function fin(){ Check.stop(); const res=beats.map(b=>{ const exp=t0+b*q; let best=null; on.forEach(x=>{ if(best==null||Math.abs(x-exp)<Math.abs(best-exp)) best=x; }); return best==null? null : best-exp; });
        drawTiming(graph,res); const ok=res.filter(d=>d!=null && Math.abs(d)<0.12).length; Check.finish(el, ok/beats.length, done, `${ok} of ${beats.length} claps on time.`); }
    }}));
  },
  async timing(el, c, done){
    el.appendChild(h("p",{class:"p", text:`Play ${c.notes} even notes (any string) at ${c.tempo} bpm, ${c.sub===2?"two per click (down-up)":"one per click"}, after a 4-click count-in.`}));
    const graph=h("div",{class:"timing"}); el.appendChild(graph);
    el.appendChild(btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{
      if(!(await Mic.start())) return; Check.stop(); const on=[]; const q=60/c.tempo/(c.sub||1); let t0=null;
      Check.h=Sound.sched([], {tempo:c.tempo, countIn:4, length:Math.ceil(c.notes/(c.sub||1))+1, onCountIn:(s,qq)=>{ t0=s+4*qq; }, onEnd:()=>fin()});
      Check.unsub=Mic.listen(e=>{ if(e.type==="onset" && t0!=null && e.t>t0-0.2) on.push(e.t); });
      function fin(){ Check.stop(); const res=[]; for(let k=0;k<c.notes;k++){ const exp=t0+k*q; let best=null; on.forEach(x=>{ if(best==null||Math.abs(x-exp)<Math.abs(best-exp)) best=x; }); res.push(best==null||Math.abs(best-exp)>q*0.5? null : best-exp); }
        drawTiming(graph,res); const ok=res.filter(d=>d!=null && Math.abs(d)<0.06).length; const late=res.filter(d=>d!=null).reduce((a,b)=>a+b,0)/Math.max(1,res.filter(d=>d!=null).length);
        Check.finish(el, ok/c.notes, done, `${ok} of ${c.notes} notes within 60 ms · average ${Math.round(Math.abs(late)*1000)} ms ${late>0?"late":"early"}.`); }
    }}));
  },
  async micnotes(el, c, done){
    const n=c.n||6; const seq=[]; for(let i=0;i<n;i++) seq.push(c.pool[Math.floor(Math.random()*c.pool.length)]);
    let i=0, right=0, startT=0; const box=h("div",{class:"stack"}); el.appendChild(box);
    const begin=btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{ if(!(await Mic.start())) return; begin.remove(); ask(); }}); el.appendChild(begin);
    function ask(){
      if(Check.unsub){ Check.unsub(); Check.unsub=null; }
      if(i>=n){ box.innerHTML=""; Check.finish(el, right/n, done); return; }
      const m=seq[i]; const w=m+12; const nm=spellMidi(w);
      box.innerHTML=""; box.appendChild(h("span",{class:"kick", text:`Note ${i+1} of ${n} · play it anywhere`}));
      box.appendChild(h("div",{class:"scorebox2", html:noteSVG(w)}));
      const st=h("div",{class:"listen", html:`<span class="mi">${icon("mic",18,2.2)}</span><span>Listening…</span>`}); box.appendChild(st);
      startT=Date.now();
      const skip=btn("Skip",{sm:true, on:()=>{ i++; ask(); }}); box.appendChild(skip);
      Check.unsub=Mic.listen(e=>{ if(e.type!=="note") return; if(e.midi===m || (e.midi%12===m%12 && Math.abs(e.midi-m)===12)){ const exact=e.midi===m; right+= exact?1:0.6; st.innerHTML=`<span class="mi">${icon("check",18,2.6)}</span><span><b>${nm}</b> ${exact?"right":"right note, other octave"}</span>`; Check.unsub(); Check.unsub=null; setTimeout(()=>{ i++; ask(); }, 700); } else if(Date.now()-startT>400){ st.innerHTML=`<span class="mi">${icon("mic",18,2.2)}</span><span>Heard ${Sound.NOTE[e.midi%12]}${Math.floor(e.midi/12)-1}: try again</span>`; } });
    }
  },
  async micscale(el, c, done){
    const info=scaleInfo(ex.root, ex.scale); const ps=positions(info.parent); const win= ex.pos==="all"? ps[0] : ps[ex.pos];
    let seq=fingerSeq(info, win).map(x=>x.midi);
    if(c.arp){ const pcs=[info.notes[0].pc, info.notes[2]&&info.notes[2].pc, info.notes[4]&&info.notes[4].pc].filter(x=>x!=null); seq=seq.filter(m=>pcs.includes(m%12)); }
    const up=seq.concat(seq.slice(0,-1).reverse());
    el.appendChild(h("p",{class:"p", html:`Play <b>${escH(KEYNAMES[ex.root])} ${escH(info.sc.name.split(" (")[0])}</b> ${c.arp?"arpeggio ":""}up and down in position ${ex.pos==="all"?1:ex.pos+1} (${up.length} notes). Change the key or position in Play → Scales.`}));
    const prog=h("div",{class:"heat"}); prog.innerHTML=up.map(()=>`<i style="background:var(--chip)"></i>`).join(""); el.appendChild(prog);
    const st=h("div",{class:"listen", html:`<span class="mi">${icon("mic",18,2.2)}</span><span>Press Start, then play.</span>`}); el.appendChild(st);
    let k=0, miss=0;
    el.appendChild(btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{ if(!(await Mic.start())) return; Check.stop(); k=0; miss=0; st.lastChild.textContent="Listening… start on the lowest root.";
      Check.unsub=Mic.listen(e=>{ if(e.type!=="note") return; const want=up[k]; const cells=prog.children;
        if(e.midi===want){ cells[k].style.background="var(--m0)"; k++; } else if(k>0 && e.midi===up[k-1]){ return; } else { miss++; cells[k].style.background="var(--m2)"; }
        if(k>=up.length){ Check.stop(); Check.finish(el, Math.max(0,(up.length-miss)/up.length), done, `${miss} wrong note${miss===1?"":"s"}.`); } else st.lastChild.textContent=`Next: ${Sound.NOTE[up[k]%12]} (${k}/${up.length})`; }); }}));
  },
  async micchord(el, c, done){
    let i=0, score=0; const box=h("div",{class:"stack"}); el.appendChild(box);
    const begin=btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{ if(!(await Mic.start())) return; begin.remove(); ask(); }}); el.appendChild(begin);
    function ask(){
      if(i>=c.chords.length){ box.innerHTML=""; Check.finish(el, score/c.chords.length, done); return; }
      const [r,q]=c.chords[i]; const name=chordName(r,q); const pcs=chordPcs(r,q);
      box.innerHTML=""; box.appendChild(h("span",{class:"kick", text:`Chord ${i+1} of ${c.chords.length}`})); box.appendChild(h("b",{style:"font-size:26px", text:name}));
      try{ const v=voicings(r,q)[0]; const d=h("div",{style:"max-width:160px"}); d.appendChild(chordBox(v,{})); box.appendChild(d); }catch(e){}
      const st=h("div",{class:"listen", html:`<span class="mi">${icon("mic",18,2.2)}</span><span>Strum it once and let it ring.</span>`}); box.appendChild(st);
      const res=h("div",{class:"chipset"}); box.appendChild(res);
      box.appendChild(btn("Skip",{sm:true, on:()=>{ i++; ask(); }}));
      if(Check.unsub) Check.unsub();
      Check.unsub=Mic.listen(e=>{ if(e.type!=="onset") return; setTimeout(()=>{ const chroma=Chroma.read(); if(!chroma) return; const r2=Chroma.match(chroma,pcs); res.innerHTML=pcs.map(pc=>`<span class="pill" style="${r2.found.includes(pc)?"":"background:var(--chip);color:var(--muted)"}">${Sound.NOTE[pc]} ${r2.found.includes(pc)?"✓":"missing"}</span>`).join("")+(r2.extra.length?`<span class="pill" style="background:var(--m2);color:#111">extra: ${r2.extra.map(x=>Sound.NOTE[x]).join(" ")}</span>`:"");
        if(r2.found.length===pcs.length && !r2.extra.length){ score+=1; st.lastChild.textContent="Clean! Every chord tone rings."; if(Check.unsub){ Check.unsub(); Check.unsub=null; } setTimeout(()=>{ i++; ask(); }, 1200); }
        else st.lastChild.textContent= r2.found.length<pcs.length? "Some chord tones are missing: check which finger mutes a string." : "An extra note rings: check for an open string that shouldn't sound."; }, 260); });
    }
  },
  async tune(el, c, done){
    const strings= window.Inst&&Inst.isBass()? Inst.open().map((m,i)=>[i+1,m]).reverse() : [[6,40],[5,45],[4,50],[3,55],[2,59],[1,64]]; const ok={};
    const row=h("div",{class:"grid3"}); strings.forEach(([s,m])=>{ row.appendChild(h("div",{class:"stat", id:"tn"+s, html:`<b>${Sound.NOTE[m%12]}</b><span>string ${s}</span>`})); }); el.appendChild(row);
    const st=h("div",{class:"listen", html:`<span class="mi">${icon("tuner",18,2.2)}</span><span>Play each open string; it turns blue when in tune (±8 cents).</span>`}); el.appendChild(st);
    el.appendChild(btn("Start (mic)",{pri:true, icon:"mic", on:async()=>{ if(!(await Mic.start())) return; Check.stop();
      Check.unsub=Mic.listen(e=>{ if(e.type!=="pitch" || e.clarity<0.85) return; const hit=strings.find(([s,m])=>Math.abs(e.exact-m)<0.6); if(!hit) return; const cents=Math.round((e.exact-hit[1])*100); const cell=document.getElementById("tn"+hit[0]); if(!cell) return; cell.querySelector("span").textContent=`string ${hit[0]} · ${cents>0?"+":""}${cents}¢`; if(Math.abs(cents)<=8){ ok[hit[0]]=true; cell.style.background="var(--accent-soft)"; }
        if(Object.keys(ok).length===strings.length){ Check.stop(); Check.finish(el,1,done,`All ${strings.length} strings in tune.`); } }); }}));
  },
  callresp(el, c, done){ if(window.Ear) Ear.mountCR(el, {rounds:c.rounds||5, onDone:score=>Check.finish(el,score,done)}); else Check.self(el,{},done); }
};
function patternBeats(p){ const out=[]; let b=0; p.split(/\s+/).filter(Boolean).forEach(t=>{ if(t==="|") return; const base={w:4,h:2,q:1,e:0.5,s:0.25}[t[0]]||1; const len=t.includes(".")? base*1.5 : base; out.push(b); b+=len; }); return out; }
function drawTiming(el, res){ el.innerHTML=res.map(d=>{ if(d==null) return `<div><i style="top:22px;height:16px;background:var(--line)"></i></div>`; const v=Math.max(-0.15,Math.min(0.15,d)); const px=Math.round(Math.abs(v)/0.15*28)+2; const col=Math.abs(d)<0.04?"var(--m0)":Math.abs(d)<0.08?"var(--m2)":"var(--m3)"; return `<div><i style="${v>0?`top:30px`:`top:${30-px}px`};height:${px}px;background:${col}"></i></div>`; }).join(""); }
function spellMidi(m){ return Sound.NOTE[m%12]+(Math.floor(m/12)-1); }
function noteSVG(writtenMidi){
  const pc=writtenMidi%12, oct=Math.floor(writtenMidi/12)-1; const nat=[0,2,4,5,7,9,11]; let letter, acc="";
  if(nat.includes(pc)){ letter=["C","D","E","F","G","A","B"][nat.indexOf(pc)]; } else { letter=["C","D","E","F","G","A","B"][nat.indexOf(pc-1)]; acc="#"; }
  try{ const r=scoreSVG({notes:`w:${letter}${acc}${oct} |`, time:"4/4"},{hideTime:true}); return r.svg.outerHTML; }catch(e){ return `<b>${letter}${acc}${oct}</b>`; }
}
/* chroma from the microphone spectrum: which pitch classes are sounding */
const Chroma = {
  read(){ if(!Mic.an) return null; const an=Mic.an; const N=an.frequencyBinCount; const d=new Float32Array(N); an.getFloatFrequencyData(d); const sr=ctx().sampleRate; const ch=new Array(12).fill(0);
    for(let i=2;i<N;i++){ const f=i*sr/an.fftSize; if(f<75||f>1600) continue; const db=d[i]; if(db<-75) continue; if(!(d[i]>=d[i-1]&&d[i]>=d[i+1])) continue; const m=Math.round(69+12*Math.log2(f/440)); ch[((m%12)+12)%12]+=Math.pow(10,db/20); }
    return ch; },
  match(ch, pcs){ const mx=Math.max(...ch)||1; const n=ch.map(v=>v/mx); const found=pcs.filter(pc=>n[pc]>0.12); const extra=n.map((v,pc)=>[v,pc]).filter(([v,pc])=>!pcs.includes(pc) && v>0.45).map(x=>x[1]); return {found, extra}; }
};

/* ---------------- question generators ---------------- */
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function mc(q, right, wrongs, extra={}){ const o=shuffle([right].concat(shuffle([...new Set(wrongs)].filter(w=>w!==right)).slice(0,3))); return Object.assign({q, o, a:o.indexOf(right)}, extra); }
const MAJ_KEYS=[[0,"C",0],[7,"G",1],[2,"D",2],[9,"A",3],[4,"E",4],[11,"B",5],[5,"F",-1],[10,"B♭",-2],[3,"E♭",-3],[8,"A♭",-4],[1,"D♭",-5]];
const ROMAN=["I","ii","iii","IV","V","vi","vii°"];
const INT_NAMES=["unison","minor 2nd","major 2nd","minor 3rd","major 3rd","perfect 4th","tritone","perfect 5th","minor 6th","major 6th","minor 7th","major 7th","octave"];
function majScale(r){ const info=scaleInfo(r,"major"); return info.notes.map(n=>LETTERS[n.letter]+(n.acc>0?"♯":n.acc<0?"♭":"")); }
const GEN = {
  staffnames(){ const pool=[["E",4],["F",4],["G",4],["A",4],["B",4],["C",5],["D",5],["E",5],["F",5],["G",5],["C",4],["D",4],["A",5]]; const [L,o]=rnd(pool); let svg=""; try{ svg=scoreSVG({notes:`w:${L}${o} |`,time:"4/4"},{hideTime:true}).svg.outerHTML; }catch(e){} return mc("What is this note?", L, ["C","D","E","F","G","A","B"], {svg, listen:()=>play(Sound_midi(L,o)-12,0,0.6)}); },
  accidentals(){ const L=rnd(["C","D","F","G","A"]), a=rnd(["#","b"]); let svg=""; try{ svg=scoreSVG({notes:`w:${L}${a}4 |`,time:"4/4"},{hideTime:true}).svg.outerHTML; }catch(e){} const nm=L+(a==="#"?"♯":"♭"); return mc("Name this note:", nm, [L, L+(a==="#"?"♭":"♯"), nm.replace(L, LETTERS[(LETTERS.indexOf(L)+1)%7])], {svg}); },
  keysig(){ const [pc,nm,n]=rnd(MAJ_KEYS); const r=n===0?"no sharps or flats": Math.abs(n)+" "+(n>0?"sharp":"flat")+(Math.abs(n)>1?"s":""); if(Math.random()<0.5) return mc(`How many sharps or flats does ${nm} major have?`, r, MAJ_KEYS.map(k=>k[2]===0?"no sharps or flats":Math.abs(k[2])+" "+(k[2]>0?"sharp":"flat")+(Math.abs(k[2])>1?"s":"")));
    return mc(`Which major key has ${r}?`, nm+" major", MAJ_KEYS.map(k=>k[1]+" major")); },
  sargam(){ const [pc,nm]=rnd(MAJ_KEYS.slice(0,7)); const sc=majScale(pc); const deg=Math.floor(Math.random()*7); const sw=["Sa","Re","Ga","Ma","Pa","Dha","Ni"][deg]; return mc(`With Sa = ${nm} (${INDIAN_SCALE[pc]}), which note is ${sw}?`, sc[deg], sc); },
  fretnotes(){ const s=rnd([6,5,4,3,2,1]), f=Math.floor(Math.random()*12)+1; const m=OPEN[s]+f; const nm=Sound.NOTE[m%12]; return mc(`What note is string ${s}, fret ${f}?`, nm, Sound.NOTE.slice(), {listen:()=>play(m,0,0.6)}); },
  intervals(){ const r=rnd([0,2,4,5,7,9]); const iv=rnd([2,3,4,5,7,8,9,10,11,12]); const a=48+r, b=a+iv; return mc(`${Sound.NOTE[r]} up to ${Sound.NOTE[(r+iv)%12]} (${iv} half steps) is a…`, INT_NAMES[iv], INT_NAMES.slice(1), {listen:()=>{ play(a+12,0,0.5); play(b+12,0.6,0.5); }}); },
  modes(){ const m=rnd([["Dorian",2,"Kafi"],["Phrygian",3,"Bhairavi"],["Lydian",4,"Kalyan"],["Mixolydian",5,"Khamaj"],["Aeolian (natural minor)",6,"Asavari"]]); if(Math.random()<0.5) return mc(`Which mode starts on degree ${m[1]} of the major scale?`, m[0], ["Dorian","Phrygian","Lydian","Mixolydian","Aeolian (natural minor)","Locrian"]); return mc(`${m[0]} has the same notes as which thaat?`, m[2], ["Kafi","Bhairavi","Kalyan","Khamaj","Asavari","Bilawal"]); },
  circle(){ const order=["C","G","D","A","E","B","F♯","D♭","A♭","E♭","B♭","F"]; const i=Math.floor(Math.random()*12); const rel=["Am","Em","Bm","F♯m","C♯m","G♯m","D♯m","B♭m","Fm","Cm","Gm","Dm"]; const t=Math.random();
    if(t<0.34) return mc(`One step clockwise from ${order[i]} is…`, order[(i+1)%12], order); if(t<0.67) return mc(`One step anticlockwise from ${order[i]} is…`, order[(i+11)%12], order); return mc(`The relative minor of ${order[i]} major is…`, rel[i], rel); },
  chordsInKey(){ const [pc,nm]=rnd(MAJ_KEYS.slice(0,7)); const sc=majScale(pc); const qual=["","m","m","","","m","°"]; const d=Math.floor(Math.random()*7); const ch=sc.map((n,k)=>n+qual[k]); return mc(`In ${nm} major, what is the ${ROMAN[d]} chord?`, ch[d], ch); },
  chordTones(){ const [pc,nm]=rnd(MAJ_KEYS.slice(0,7)); const minor=Math.random()<0.4; const t=[0,minor?3:4,7].map(x=>Sound.NOTE[(pc+x)%12]); const r=t.join(" – "); const w1=[0,minor?4:3,7].map(x=>Sound.NOTE[(pc+x)%12]).join(" – "), w2=[0,4,8].map(x=>Sound.NOTE[(pc+x)%12]).join(" – "), w3=[0,5,9].map(x=>Sound.NOTE[(pc+x)%12]).join(" – "); return mc(`Which notes make ${nm}${minor?" minor":" major"}?`, r, [w1,w2,w3]); },
  chordTones7(){ const [pc,nm]=rnd(MAJ_KEYS.slice(0,7)); const t=rnd([["7",10,"dominant 7th: the 7th is a minor 7th (10 half steps)"],["maj7",11,"major 7th: the 7th is a major 7th (11 half steps)"]]); return mc(`What is the 7th in ${nm}${t[0]}?`, Sound.NOTE[(pc+t[1])%12], Sound.NOTE.slice(), {why:t[2]}); },
  chordsInMinor(){ const [pc,nm]=rnd([[9,"A"],[4,"E"],[2,"D"],[7,"G"],[0,"C"]]); const nat=[0,2,3,5,7,8,10]; const sp=n=>Sound.NOTE[(pc+n)%12]; const ch=[sp(0)+"m",sp(2)+"°",sp(3),sp(5)+"m",sp(7)+"m",sp(8),sp(10)]; const k=rnd([0,3,4,5,6]); const r=["i","ii°","III","iv","v","VI","VII"][k]; return mc(`In ${nm} minor, what is the ${r} chord?`, ch[k], ch.concat([sp(7)])); },
  transpose(){ const from=rnd([[0,"C"],[7,"G"],[2,"D"]]), to=rnd([[2,"D"],[4,"E"],[9,"A"],[5,"F"],[3,"E♭"]].filter(x=>x[0]!==from[0])); const d=to[0]-from[0]; const prog=[0,5,7]; const name=x=>Sound.NOTEF[((x%12)+12)%12]; const r=prog.map(x=>name(to[0]+x)).join(" – "); return mc(`A song in ${from[1]} goes ${prog.map(x=>name(from[0]+x)).join(" – ")}. The singer wants ${to[1]}. The chords become…`, r, [prog.map(x=>name(to[0]+x+2)).join(" – "), prog.map(x=>name(to[0]+x-1)).join(" – "), prog.map(x=>name(from[0]+x)).join(" – ")]); },
  thaats(){ const t=rnd([["Bilawal","major (Ionian)"],["Kalyan","Lydian"],["Khamaj","Mixolydian"],["Kafi","Dorian"],["Asavari","natural minor (Aeolian)"],["Bhairavi","Phrygian"]]); return mc(`Thaat ${t[0]} has the same notes as…`, t[1], ["major (Ionian)","Lydian","Mixolydian","Dorian","natural minor (Aeolian)","Phrygian"]); },
  scoreTypes(){ return rnd([mc("Which shows every instrument's part stacked and bar-aligned?","Full score",["Part","Lead sheet","Chord chart"]), mc("A singer's songbook page with melody, chord symbols and lyrics is a…","Lead sheet",["Full score","Drum chart","Part"]), mc("Boxed letters A, B, C in a score are…","Rehearsal letters",["Chord symbols","Dynamics","Key changes"]), mc("Small notes showing another player's line before your entry are…","Cue notes",["Grace notes","Ghost notes","Harmonics"])]); },
  transposing(){ return rnd([mc("Guitar music is written…","An octave higher than it sounds",["As it sounds","An octave lower than it sounds","A 5th higher"]), mc("Bass guitar reads which clef?","Bass clef",["Treble clef","Alto clef","Percussion clef"]), mc("A trumpet in B♭ playing a written C sounds…","B♭",["C","E♭","F"]), mc("An alto sax in E♭ playing a written C sounds…","E♭",["C","B♭","A"]), mc("'Concert pitch' means…","The note as it actually sounds",["The written note","Any note a 5th up","The tuning A = 432 Hz"])]); }
};
function Sound_midi(L,o){ return 12*(o+1)+[0,2,4,5,7,9,11][LETTERS.indexOf(L)]; }

/* ---------------- placement test ---------------- */
function placement(){
  const plan=[["staffnames",1],["staffnames",1],["fretnotes",1],["keysig",3],["intervals",4],["sargam",3],["modes",4],["circle",5],["chordsInKey",5],["chordTones",5],["chordsInMinor",5],["thaats",8]];
  App.sheet((sh, close)=>{
    sh.appendChild(App.h2row("Placement test","optional")); const box=h("div",{class:"stack"}); sh.appendChild(box);
    let i=0; const right={};
    function ask(){ box.innerHTML=""; if(i>=plan.length){ let lv=1; for(const L of [1,3,4,5,8]){ const r=right[L]||0, n=plan.filter(p=>p[1]===L).length; if(r/n>=0.6) lv=L+1; else break; } lv=Math.min(lv,8); const first=COURSE.find(c=>c.lv===lv)||COURSE[1];
        box.appendChild(h("p",{style:"font-size:16px", html:`Suggested start: <b>Level ${first.lv} · ${escH(first.t)}</b>. Everything stays open, so skim earlier levels whenever you like.`})); box.appendChild(btn("Go to Level "+first.lv,{pri:true, full:true, on:()=>{ S.set("lastLesson", COURSE[Math.max(0,COURSE.indexOf(first)-1)].L.slice(-1)[0].id); close(); go("learn"); }})); return; }
      const q=GEN[plan[i][0]](); box.appendChild(h("span",{class:"kick", text:`Question ${i+1} of ${plan.length}`})); if(q.svg) box.appendChild(h("div",{class:"scorebox2", html:q.svg})); box.appendChild(h("p",{style:"font-size:16px;font-weight:700", text:q.q}));
      const g=h("div",{class:"grid2"}); q.o.forEach((o,k)=>g.appendChild(h("button",{type:"button", class:"bx", text:o, onclick:()=>{ if(k===q.a) right[plan[i][1]]=(right[plan[i][1]]||0)+1; i++; ask(); }}))); box.appendChild(g); box.appendChild(btn("I don't know",{sm:true, on:()=>{ i++; ask(); }}));
    }
    ask();
  },{label:"Placement test"});
}

window.Lessons={LS, ALL, byId, Check, GEN, Chroma, chordName, chordPcs, strumChord, noteSVG, rhythmSVG, patternBeats, drawTiming, spellMidi};
})();
