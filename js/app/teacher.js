/* Claude connection (your own API key kept on this phone, or a private proxy), the "Ask the teacher" chat,
   song lookup / sheet-music reading for the Songs coach, and the Transpose-for-a-singer tool. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, seg, sheet, Log} = App;
const MODELS=[["claude-sonnet-5-5","Sonnet 5.5 · balanced (recommended)"],["claude-opus-5-5","Opus 5.5 · best for reading sheet music"],["claude-haiku-5-5","Haiku 5.5 · fastest, cheapest"]];

const Claude = {
  cfg(){ return Object.assign({mode:"key", key:"", proxy:"", model:"claude-sonnet-5-5", visionModel:"claude-opus-5-5"}, S.get("claude",{})); },
  ready(){ const c=Claude.cfg(); return c.mode==="key"? !!c.key : !!c.proxy; },
  async call({system, messages, max_tokens=4000, model}){
    const c=Claude.cfg(); if(!Claude.ready()) throw {code:"not_granted", message:"Claude is not connected. Add it in Settings."};
    const body={model: model||c.model, max_tokens, messages}; if(system) body.system=system;
    const url= c.mode==="key"? "https://api.anthropic.com/v1/messages" : c.proxy.replace(/\/$/,"")+"/v1/messages";
    const headers={"content-type":"application/json"};
    if(c.mode==="key"){ headers["x-api-key"]=c.key; headers["anthropic-version"]="2023-06-01"; headers["anthropic-dangerous-direct-browser-access"]="true"; }
    else if(c.proxyToken) headers["x-app-token"]=c.proxyToken;
    let r; try{ r=await fetch(url,{method:"POST", headers, body:JSON.stringify(body)}); }catch(e){ throw {code:"network", message:"Couldn't reach Claude. Check your internet connection."}; }
    const j=await r.json().catch(()=>null);
    if(!r.ok){ const m=(j&&j.error&&j.error.message)||("HTTP "+r.status); throw {code: r.status===401||r.status===403? "auth":"api", message: r.status===401? "The API key was refused. Check it in Settings." : m}; }
    const text=(j.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
    S.set("claudeUse", (S.get("claudeUse",0))+((j.usage&&(j.usage.input_tokens+j.usage.output_tokens))||0));
    return text;
  },
  async blobToBlock(blob){ const buf=await blob.arrayBuffer(); let bin=""; const u=new Uint8Array(buf); for(let i=0;i<u.length;i+=0x8000) bin+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000)); const type=(blob.type||"image/jpeg"); const media= /png|gif|webp|jpeg/.test(type)? type : "image/jpeg"; return {type:"image", source:{type:"base64", media_type:media, data:btoa(bin)}}; },
  parseJSON(t){ const s=t.indexOf("{"), e=t.lastIndexOf("}"); if(s<0||e<s) throw {code:"bad"}; return JSON.parse(t.slice(s,e+1)); },
  /* the adapter the carried-over Songs coach expects (same shape as the artifact "sample" capability) */
  sample: {
    async json(prompt, o={}){ const c=Claude.cfg(); const content=[]; if(o.images) for(const b of o.images) content.push(await Claude.blobToBlock(b)); content.push({type:"text", text:prompt});
      const t=await Claude.call({messages:[{role:"user", content}], max_tokens:8000, model: o.images||o.modelTier==="complex"? c.visionModel : c.model}); return Claude.parseJSON(t); },
    async limits(){ return {images:true}; }
  },
  hook(){ try{ if(typeof sc!=="undefined"){ if(Claude.ready()){ sc.sample=Claude.sample; sc.canImg=true; } else { sc.sample=null; sc.canImg=false; } scImpUI(); } }catch(e){} }
};
window.Claude=Claude;

const Teacher = {
  ready: ()=>Claude.ready(),
  settingsCard(){
    const c=Claude.cfg(); const el=card(h2row("Claude (teacher, song lookup, reading sheet music)", Claude.ready()?"connected":"not connected"));
    el.appendChild(h("p",{class:"p", html:`The app talks to Claude using <b>your own Anthropic API key</b>, stored only on this phone (never in the app's code or on GitHub). Get one at <b>console.anthropic.com</b> → API keys. Usage is billed to your Anthropic account; a typical question costs well under a rupee.`}));
    const mode=seg([["key","My API key"],["proxy","Private proxy"]], c.mode, v=>{ S.set("claude",Object.assign(Claude.cfg(),{mode:v})); go("settings",null,{replace:true, keepScroll:true}); }); el.appendChild(mode);
    if(c.mode==="key"){ const inp=h("input",{class:"inp", type:"password", autocomplete:"off", placeholder:"sk-ant-…", value:c.key, "aria-label":"Anthropic API key"}); el.appendChild(inp);
      el.appendChild(h("div",{class:"row2"}, btn("Save key",{pri:true, icon:"check", on:()=>{ S.set("claude",Object.assign(Claude.cfg(),{key:inp.value.trim()})); Claude.hook(); toast("Saved on this phone"); go("settings",null,{replace:true, keepScroll:true}); }}), btn("Test",{icon:"spark", on:test}), c.key? btn("Remove",{icon:"trash", on:()=>{ S.set("claude",Object.assign(Claude.cfg(),{key:""})); Claude.hook(); go("settings",null,{replace:true}); }}) : null)); }
    else { const u=h("input",{class:"inp", placeholder:"https://your-worker.workers.dev", value:c.proxy, "aria-label":"Proxy address"}); const t=h("input",{class:"inp", type:"password", placeholder:"App token (optional)", value:c.proxyToken||"", "aria-label":"Proxy token"}); el.append(u,t, h("p",{class:"tiny muted", text:"A small Cloudflare Worker keeps the key off the phone. The repo's worker/README.md shows how to set it up."}), h("div",{class:"row2"}, btn("Save",{pri:true, on:()=>{ S.set("claude",Object.assign(Claude.cfg(),{proxy:u.value.trim(), proxyToken:t.value.trim()})); Claude.hook(); toast("Saved"); }}), btn("Test",{icon:"spark", on:test}))); }
    el.appendChild(h("span",{class:"lbl2", text:"Model for the teacher and song lookup"})); el.appendChild(chips(MODELS, c.model, v=>S.set("claude",Object.assign(Claude.cfg(),{model:v}))));
    el.appendChild(h("span",{class:"lbl2", text:"Model for reading photos and PDFs of sheet music"})); el.appendChild(chips(MODELS, c.visionModel, v=>S.set("claude",Object.assign(Claude.cfg(),{visionModel:v}))));
    async function test(){ try{ toast("Asking Claude…"); const t=await Claude.call({messages:[{role:"user", content:"Reply with just: Ready to teach!"}], max_tokens:20}); toast("Claude says: "+t.slice(0,60)); }catch(e){ toast(e.message||"Didn't work"); } }
    return el;
  }
};
window.Teacher=Teacher;

/* ---------------- Ask the teacher ---------------- */
const SYS=`You are a warm, expert guitar teacher inside the "Guitar Learning Lab" app, teaching Pushkar, an adult learner who wants to become a complete musician: reading staff notation, technique, theory, Indian music (sargam, Safed/Kali scales, taals, ragas) and Bollywood songs.
Style: short, concrete, encouraging. Use sargam alongside letter names when it helps. Give exact frets, fingers and tempos. Use plain text with short lists; no tables.
Copyright: never write out the melody, tab, notation or lyrics of copyrighted songs (Bollywood/film songs, modern pop). You may discuss their key, chords in general terms, rhythm (taal), scale/raga and techniques, and explain how to transcribe by ear. Public-domain music is fine.
The app has these screens you can point to with routes: scales (Explore/Practice any key, position and sequence, mic feedback), chords (explore; practice one-minute changes), routine (right-hand routines rh-alt, rh-cross, rh-strum, rh-accent, rh-keherwa, rh-dadra, rh-pima, rh-travis, rh-dyn), technique (animated demos: posture, pick, altpick, strum, palm, pima, travis, chordchange, barre, hammer, pull, slide, bend, vibrato, meend, gamak, kan, harmonics, tapping), ear (cr, intervals, chords, sing), drills, metronome, drone (tanpura and taal), notation, songs, playalong, band, transpose, guide, learn.
When you recommend practice, end your answer with one fenced block exactly like:
\`\`\`exercises
[{"t":"short title","why":"one line","min":5,"route":"routine","param":"rh-alt"}]
\`\`\`
with 1–3 items, only using the routes above (param may be omitted).`;
function ctxLine(p){ const parts=[]; try{ parts.push(`Instrument: ${Guitar.def.name} (${Guitar.def.sub})${Guitar.def.pick? ", "+Guitar.pickpos+" pickup":""}. Rig: ${Rig.chainText()}.`); }catch(e){} try{ parts.push(`Current key in the app: ${KEYNAMES[ex.root]} ${scaleInfo(ex.root,ex.scale).sc.name}, Sa = ${INDIAN_SCALE[ex.root]}.`); }catch(e){}
  if(p && p.startsWith("song:")){ const s=window.getSong && getSong(p.slice(5)); if(s){ const m=SongMastery.get(s.id)||{}; parts.push(`Student is working on the song "${s.title}" (${s.bars.length} bars, key ${KEYNAMES[s.key]}, ${s.time}). Best run ${m.best||0} %. Weak bars: ${(m.bars||[]).map((l,i)=>l>=2?i+1:null).filter(Boolean).join(", ")||"none yet"}.`); } }
  const ls=Lessons.LS.all(); parts.push(`Lessons mastered: ${Object.values(ls).filter(x=>x.status==="mastered").length}. Streak ${Log.streak()} days.`);
  const w=Drills.weak().slice(0,3).map(x=>x.t+" "+x.pct+"%"); if(w.length) parts.push("Weak spots: "+w.join("; ")+".");
  return parts.join(" "); }
function md(t){ let s=escH(t); s=s.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|\n)[-•] (.+)/g,"$1• $2").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\n/g,"<br>"); return s; }
App.screen("teacher", { tab:"tools", parent:"tools", rebuild:true, title:"Ask the teacher", kicker:"Tools",
  build(b, p){
    if(!Claude.ready()){ b.appendChild(card(h2row("Connect Claude first"), h("p",{class:"p", text:"The teacher uses Claude. Add your Anthropic API key in Settings (it stays on this phone)."}), btn("Open Settings",{pri:true, icon:"gear", on:()=>go("settings")}))); return; }
    let hist=S.get("chat",[]);
    const log=h("div",{class:"stack", style:"gap:10px"}); b.appendChild(log);
    const starters=["How should I practice today with 30 minutes?","Why does my barre chord buzz?","Explain Yaman in terms of the guitar fretboard","My singer wants this song in Kali 2: what changes?","How do I read dotted rhythms quickly?"];
    if(p && p.startsWith("song:")){ const s=getSong(p.slice(5)); if(s) starters.unshift(`Help me with the weakest bars of "${s.title}"`); }
    const draw=()=>{ log.innerHTML=""; if(!hist.length){ log.appendChild(h("p",{class:"p", text:"Ask anything: technique, theory, reading, a bar you're stuck on, or what to practice. The teacher can see your progress and current key."})); log.appendChild(h("div",{class:"chipset"}, ...starters.map(q=>h("button",{type:"button", class:"cx", onclick:()=>send(q)}, q)))); }
      hist.forEach(m=>{ if(m.role==="user") log.appendChild(h("div",{class:"msg me", text:m.text})); else { let txt=m.text, ex=null; const mm=/```exercises\s*([\s\S]*?)```/.exec(txt); if(mm){ txt=txt.replace(mm[0],"").trim(); try{ ex=JSON.parse(mm[1]); }catch(e){} }
        const d=h("div",{class:"msg ai", html:md(txt)}); log.appendChild(d);
        if(Array.isArray(ex)&&ex.length){ const c=card(h2row("Suggested practice")); ex.slice(0,3).forEach(x=>{ c.appendChild(h("div",{class:"lrow"}, h("span",{class:"t"}, h("b",{text:String(x.t||"")}), h("span",{text:`${x.why||""} · ${x.min||5} min`})), btn("Open",{sm:true, on:()=>go(String(x.route||"today"), x.param)}), btn("Add to today",{sm:true, icon:"plus", on:()=>{ const a=S.get("planAdds",[]); a.push({day:Log.day(), kind:"exercise", t:String(x.t||"Exercise"), why:x.why, min:x.min||5, route:x.route, param:x.param}); S.set("planAdds",a); toast("Added to today's plan"); }}))); }); log.appendChild(c); } } });
      if(hist.length) log.appendChild(btn("Clear conversation",{sm:true, icon:"trash", on:()=>{ hist=[]; S.set("chat",hist); draw(); }}));
    };
    const ta=h("textarea",{class:"inp", rows:"2", placeholder:"Ask your teacher…", "aria-label":"Your question"});
    const sb=btn("Send",{pri:true, icon:"chev", on:()=>{ const q=ta.value.trim(); if(q){ ta.value=""; send(q); } }});
    b.appendChild(h("div",{class:"stack", style:"position:sticky;bottom:calc(var(--cockpit-h) + var(--safe-b) + 8px);background:var(--bg);padding:8px 0;z-index:2"}, ta, sb));
    async function send(q){ hist.push({role:"user", text:q}); draw(); const wait=h("div",{class:"msg ai", html:'<span class="muted">Thinking…</span>'}); log.appendChild(wait); wait.scrollIntoView({block:"end", behavior:"smooth"});
      try{ const msgs=hist.slice(-12).map(m=>({role:m.role==="user"?"user":"assistant", content:m.text})); msgs[msgs.length-1].content=`[Context: ${ctxLine(p)}]\n\n${q}`;
        const t=await Claude.call({system:SYS, messages:msgs, max_tokens:1500}); hist.push({role:"ai", text:t}); hist=hist.slice(-30); S.set("chat",hist); Log.event("teacher",{}); }
      catch(e){ hist.push({role:"ai", text:"⚠️ "+(e.message||"Something went wrong.")}); }
      draw(); log.lastElementChild && log.lastElementChild.scrollIntoView({block:"end", behavior:"smooth"}); }
    draw();
  }
});

/* ---------------- Transpose for a singer ---------------- */
const OPENKEYS={0:"C",7:"G",2:"D",9:"A",4:"E"}; const OPENMIN={9:"Am",4:"Em",2:"Dm"};
function trChord(sym, k){ const m=/^([A-G])([♯#♭b]?)(.*)$/.exec(sym.trim()); if(!m) return sym; let pc=[0,2,4,5,7,9,11]["CDEFGAB".indexOf(m[1])]+({"♯":1,"#":1,"♭":-1,"b":-1}[m[2]]||0); pc=mod(pc+k,12); const useFlat=[1,3,6,8,10].includes(pc)? true:false; const nm= isNat(pc)? LETTERS[[0,2,4,5,7,9,11].indexOf(pc)] : (useFlat? ["","D♭","","E♭","","","G♭","","A♭","","B♭"][pc] : ""); return nm+m[3]; }
function capoFor(target, minor){ const out=[]; for(let capo=0;capo<=7;capo++){ const shape=mod(target-capo,12); const nm= minor? OPENMIN[shape] : OPENKEYS[shape]; if(nm) out.push({capo, shape:nm}); } return out; }
App.screen("transpose", { tab:"tools", parent:"tools", rebuild:true, title:"Transpose for a singer", kicker:"Tools",
  build(b, songId){
    const song= songId && window.getSong? getSong(songId) : null;
    let from= song? song.key : S.get("trFrom",0), to=S.get("trTo",7), minor=S.get("trMinor",false);
    let chordsTxt= S.get("trChords","C Am F G");
    if(song){ const set=[]; song.bars.forEach(bb=>bb.ev.forEach(n=>{ if(n.chord && !set.includes(n.chord)) set.push(n.chord); })); if(set.length) chordsTxt=set.join(" "); b.appendChild(h("p",{class:"p", html:`Song: <b>${escH(song.title)}</b>, written in ${escH(KEYNAMES[song.key])} major.`})); }
    const grid=(sel,on)=>{ const g=h("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"}); for(let k=0;k<12;k++){ const kali=INDIAN_SCALE[k].startsWith("Kali"); g.appendChild(h("button",{type:"button", class:"bx", style:`flex-direction:column;gap:0;line-height:1.2;min-height:48px;${k===sel?"background:var(--accent);color:var(--accent-ink);border-color:var(--accent)":kali?"background:#22252C;color:#fff":""}`, html:`<b>${escH(KEYNAMES[k].split("/")[0])}</b><span style="font-size:11px">${escH(INDIAN_SCALE[k])}</span>`, onclick:()=>on(k)})); } return g; };
    const fromC=card(h2row("Song's key now (written)")); const toC=card(h2row("Singer's scale")); b.append(fromC,toC);
    const opts=card(); b.appendChild(opts); const res=card(h2row("Result")); b.appendChild(res);
    const drawAll=()=>{ fromC.lastChild!==fromC.firstChild && fromC.removeChild(fromC.lastChild); fromC.appendChild(grid(from,k=>{ from=k; S.set("trFrom",k); drawAll(); }));
      toC.lastChild!==toC.firstChild && toC.removeChild(toC.lastChild); toC.appendChild(grid(to,k=>{ to=k; S.set("trTo",k); drawAll(); }));
      opts.innerHTML=""; opts.appendChild(chips([["maj","Major key"],["min","Minor key"]], minor?"min":"maj", v=>{ minor=v==="min"; S.set("trMinor",minor); drawAll(); }));
      const ta=h("input",{class:"inp", value:chordsTxt, "aria-label":"Chords, separated by spaces", placeholder:"Chords, e.g. C Am F G"}); ta.oninput=()=>{ chordsTxt=ta.value; S.set("trChords",chordsTxt); drawRes(); }; opts.append(h("span",{class:"lbl2", text:"Chords in the song"}), ta);
      drawRes(); };
    function drawRes(){ const k=mod(to-from,12); const kk= k>6? k-12 : k; const ch=chordsTxt.split(/\s+/).filter(Boolean);
      res.innerHTML=""; res.appendChild(h2row("Result", kk===0?"same key": `${kk>0?"up":"down"} ${Math.abs(kk)} semitone${Math.abs(kk)>1?"s":""}`));
      res.appendChild(h("p",{class:"p", html:`From <b>${escH(INDIAN_SCALE[from])}</b> (${escH(KEYNAMES[from])}) to <b>${escH(INDIAN_SCALE[to])}</b> (${escH(KEYNAMES[to])}). Every note and chord moves by the same distance; the sargam stays exactly the same.`}));
      res.appendChild(h("div",{class:"chipset", html: ch.map(c=>`<span class="pill" style="background:var(--chip);color:var(--ink)">${escH(c)} → <b>${escH(trChord(c,k))}</b></span>`).join("")}));
      const tgt=mod(to+(minor?9:0),12); const cp=capoFor(tgt, minor);
      res.appendChild(h("span",{class:"lbl2", text:"Easier with a capo"}));
      if(cp.length) res.appendChild(h("div",{class:"stack", style:"gap:6px", html: cp.slice(0,4).map(x=>`<div class="h2row"><b style="font-size:14px">${x.capo? "Capo "+x.capo : "No capo"}</b><span class="aside">play ${escH(x.shape)} shapes: ${ch.slice(0,6).map(c=>escH(trChord(c, mod(k - x.capo,12)))).join(" ")}</span></div>`).join("")}));
      if(song){ res.appendChild(btn(`Save a copy of "${song.title}" in ${KEYNAMES[to]}`,{pri:true, icon:"check", on:()=>{ const s2=transposeSong(song, k, to); const l=nbSongs(); l.unshift(s2); store.set("nbSongs",l); toast("Saved: "+s2.title); go("playalong", s2.id, {replace:true}); }})); }
    }
    drawAll();
    b.appendChild(btn("Read: singers and scales",{icon:"book", on:()=>go("guide","g-ind-safed")}));
  }
});
function transposeSong(song, k, newKey){
  const s=JSON.parse(JSON.stringify(song)); const old=JSON.parse(JSON.stringify(song)); s.id="s"+Date.now().toString(36); delete s.src; s.key=newKey; s.title=`${song.title} (${INDIAN_SCALE[newKey]})`; s.updated=Date.now();
  const kk= k>6? k-12 : k;
  s.bars.forEach((bb,bi)=>bb.ev.forEach((n,i)=>{ if(n.chord) n.chord=trChord(n.chord,k); if(n.r) return; const wm=scWritten(old, old.bars[bi].ev[i])+kk; const sp=scWith(s,()=>nbSpell(wm)); n.letter=sp.letter; n.oct=sp.oct; if(sp.acc) n.acc=sp.acc; else delete n.acc; delete n.tb; delete n.pin; }));
  /* what the notation editor adds: stacked notes, a second voice, chords between notes */
  { const mv=x=>{ const sp=scWith(s,()=>nbSpell(scWritten(old,x)+kk)); x.letter=sp.letter; x.oct=sp.oct; x.acc=sp.acc||""; delete x.tb; delete x.pin; }; s.bars.forEach(bb=>{ bb.ev.forEach(n=>(n.hn||[]).forEach(mv)); (bb.v2||[]).forEach(n=>{ if(!n.r){ mv(n); (n.hn||[]).forEach(mv); } }); (bb.ch||[]).forEach(c=>{ c.n=trChord(c.n,k); }); }); }
  return s;
}
window.transposeSong=transposeSong;
})();
