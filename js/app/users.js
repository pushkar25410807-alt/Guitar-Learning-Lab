/* Users and the Phone sound switch.
   - Several people can learn on one phone. Each user has their own progress, plan, scores, instrument and rig
     (see USER_KEYS in legacy.js); explorers, songs, notation and display settings are shared.
   - Switching user reloads the app into that profile.
   - Phone sound: a pill switch on Today. Red/left = sound is off (paused by the phone, or muted here); tap for on.
     Green/right = on; tap to mute the app. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, sheet} = App;
const COLORS=["#2563eb","#db2777","#16a34a","#ea580c","#7c3aed","#0891b2","#ca8a04","#dc2626"];
const raw={ get:(k,d)=>{ try{ const v=localStorage.getItem("fl-"+k); return v===null? d : JSON.parse(v); }catch(e){ return d; } }, set:(k,v)=>{ try{ localStorage.setItem("fl-"+k, JSON.stringify(v)); }catch(e){} } };

const Users={
  list(){ return raw.get("users",[{id:"u1",name:"",color:0}]); },
  cur(){ return this.list().find(u=>u.id===window.USER_ID) || this.list()[0]; },
  name(u=this.cur()){ return (u.name||"").trim() || "Me"; },
  color(u=this.cur()){ return COLORS[(u.color||0)%COLORS.length]; },
  initial(u=this.cur()){ return this.name(u).slice(0,1).toUpperCase(); },
  save(list){ raw.set("users", list); },
  add(name, color){ const list=this.list(); let n=list.length+1; while(list.some(u=>u.id==="u"+n)) n++; const u={id:"u"+n, name:name.trim(), color}; list.push(u); this.save(list); return u; },
  update(id, p){ const list=this.list(); const u=list.find(x=>x.id===id); if(u) Object.assign(u,p); this.save(list); },
  remove(id){ const list=this.list().filter(u=>u.id!==id); if(!list.length) return; this.save(list);
    const pre="fl-u/"+id+"/"; const ks=[]; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith(pre)) ks.push(k); } ks.forEach(k=>localStorage.removeItem(k));
    if(id===window.USER_ID) this.switchTo(list[0].id); },
  switchTo(id){ if(id===window.USER_ID) return; raw.set("user", id); try{ window.Session && Session.st && Session.stop && Session.stop(true); }catch(e){} toast("Switching to "+this.name(this.list().find(u=>u.id===id))+"…"); setTimeout(()=>location.reload(), 350); },
  exportCur(){ const pre="fl-u/"+window.USER_ID+"/", data={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith(pre)) data[k.slice(pre.length)]=localStorage.getItem(k); } return JSON.stringify({app:"guitar-learning-lab", kind:"user", name:this.name(), data}); },
  importCur(text){ const o=JSON.parse(text); if(o.kind!=="user"||!o.data) throw new Error("not a user backup"); const pre="fl-u/"+window.USER_ID+"/"; Object.keys(o.data).forEach(k=>{ if(window.USER_KEYS.has(k)) localStorage.setItem(pre+k, o.data[k]); }); }
};
window.Users=Users;

function avatar(u, size=26){ return h("span",{class:"uav", style:`width:${size}px;height:${size}px;background:${Users.color(u)};font-size:${Math.round(size*0.48)}px`, text:Users.initial(u), "aria-hidden":"true"}); }

/* add or edit a user */
function editSheet(u){ const isNew=!u; let color=u? (u.color||0) : (Users.list().length % COLORS.length);
  sheet((sh, close)=>{
    sh.appendChild(h2row(isNew? "Add a user" : "Edit "+Users.name(u)));
    if(isNew) sh.appendChild(h("p",{class:"p", text:"Each user has their own lessons, progress, Today's plan, instrument and rig. Songs, notation and the explorers are shared."}));
    const inp=h("input",{type:"text", class:"inp", maxlength:"24", placeholder:"Name", value:u? (u.name||"") : "", "aria-label":"Name", autocomplete:"off"});
    const sw=h("div",{class:"ucolors", role:"radiogroup", "aria-label":"Colour"});
    const paint=()=>{ sw.innerHTML=""; COLORS.forEach((c,i)=>sw.appendChild(h("button",{type:"button", role:"radio", "aria-checked":String(i===color), "aria-label":"Colour "+(i+1), class:"ucol"+(i===color?" on":""), style:`background:${c}`, onclick:()=>{ color=i; paint(); }}))); };
    paint(); sh.append(inp, sw);
    sh.appendChild(h("div",{class:"row2"}, btn(isNew? "Add and switch" : "Save",{pri:true, icon:"check", on:()=>{ const name=inp.value.trim(); if(!name){ inp.focus(); toast("Add a name"); return; }
      if(isNew){ const nu=Users.add(name,color); close(); Users.switchTo(nu.id); } else { Users.update(u.id,{name, color}); close(); go(App.cur,null,{replace:true, keepScroll:true}); } }}), btn("Cancel",{on:()=>close()})));
    setTimeout(()=>inp.focus(),250);
  },{label:isNew? "Add a user" : "Edit user"});
}

/* the user menu */
function userMenu(){ sheet((sh, close)=>{
  sh.appendChild(h2row("Who's practising?"));
  const list=h("div",{class:"ulist"});
  Users.list().forEach(u=>{ const on=u.id===window.USER_ID;
    list.appendChild(h("button",{type:"button", class:"urow"+(on?" on":""), "aria-current":on?"true":"false", onclick:()=>{ close(); Users.switchTo(u.id); }},
      avatar(u,34), h("span",{class:"un", text:Users.name(u)}), on? h("span",{class:"mi", html:icon("check",18,2.6)}) : h("span"))); });
  list.appendChild(h("button",{type:"button", class:"urow add", onclick:()=>{ close(); setTimeout(()=>editSheet(null),200); }}, h("span",{class:"uav plus", html:icon("plus",18,2.4)}), h("span",{class:"un", text:"Add user"})));
  sh.append(list, h("p",{class:"tiny muted", style:"margin-top:10px", text:"Manage users in Tools → Settings."}));
},{label:"Choose user"}); }

/* ---------- Phone sound switch ---------- */
function soundOn(){ const st=window.soundState? soundState() : {running:false}; return st.running; }
function phoneSwitch(){ const on=soundOn();
  const b=h("button",{type:"button", class:"phonesw"+(on?" on":""), role:"switch", "aria-checked":String(on), "aria-label":"Phone sound", title:on? "Sound is on. Tap to mute the app." : "Sound is off. Tap to turn it on.",
    onclick:()=>{ const was=soundOn(); window.soundMute(was); if(!was){ try{ ctx(); }catch(e){} } setTimeout(paintSw,300); setTimeout(paintSw,900); }},
    h("span",{class:"lab", text:"Phone sound"}), h("span",{class:"trk"}, h("span",{class:"knob"})));
  return b; }
function paintSw(){ const on=soundOn(); document.querySelectorAll(".phonesw").forEach(b=>{ b.classList.toggle("on",on); b.setAttribute("aria-checked",String(on)); b.title= on? "Sound is on. Tap to mute the app." : "Sound is off. Tap to turn it on."; });
  const ban=document.getElementById("audioBanner"); if(ban) ban.textContent= window.APP_MUTED? "Sound muted · tap to turn on" : "Phone sound is off · tap to turn on"; }
window.onSoundState=paintSw;
window.UserMenu=userMenu;   // used by the header controls (features/header2)
setInterval(()=>{ if(document.visibilityState==="visible"){ paintSw(); if(typeof audioBanner==="function") audioBanner(); } }, 1500);

/* ---------- Today header: [streak / phone sound] [user / instrument] ---------- */
const td=App.screens.today, tb=td.build, tt=td.title;
td.title=function(){ const g=(typeof tt==="function"? tt() : tt); const n=(Users.cur().name||"").trim(); return n? `${g}, ${n}` : g; };
td.build=function(b,p,el){ tb.call(this,b,p,el); const act=el.querySelector(".shead .act"); if(!act) return;
  const streak=act.querySelector(".pill"), inst=act.querySelector(".instbadge");
  const u=Users.cur();
  const chip=h("button",{type:"button", class:"uchip", "aria-label":`User: ${Users.name(u)}. Tap to switch user.`, onclick:userMenu}, avatar(u,22), h("span",{class:"un", text:Users.name(u)}), h("span",{class:"mi", html:icon("chev",12,2.6)}));
  // left: date, then the streak (level with Phone sound); right: [user / Phone sound] and the instrument beside them
  const c1=h("div",{class:"hcol h1"}, chip, phoneSwitch());
  act.innerHTML=""; act.classList.add("todayact"); act.append(c1); if(inst) act.appendChild(inst);
  const sh=el.querySelector(".shead"), kick=sh.querySelector(".kick"); sh.classList.add("todayhead");
  const d=h("div",{class:"tdate"}); if(kick) d.appendChild(kick); if(streak) d.appendChild(streak); sh.insertBefore(d, act);
  // first profile has no name yet: ask once, inline
  if(!(u.name||"").trim() && !S.get("askedName",false)){ const inp=h("input",{type:"text", class:"inp", maxlength:"24", placeholder:"Your name", "aria-label":"Your name"});
    const c=card(h2row("Who's practising?","profiles"), h("p",{class:"p", text:"Add your name. You can add more users (family, students) later, each with their own progress and guitar."}), inp,
      h("div",{class:"row2"}, btn("Save",{pri:true, icon:"check", on:()=>{ const n=inp.value.trim(); if(!n){ inp.focus(); return; } Users.update(u.id,{name:n}); S.set("askedName",true); go("today",null,{replace:true}); }}), btn("Not now",{on:()=>{ S.set("askedName",true); c.remove(); }})));
    b.insertBefore(c, b.firstChild); }
  setTimeout(paintSw,50); if(typeof audioBanner==="function") audioBanner(); };

/* hide the floating "sound off" pill on Today (the switch is there) and show it elsewhere */
document.addEventListener("screen",()=>{ try{ audioBanner(); }catch(e){} });

/* ---------- Settings: users ---------- */
const st=App.screens.settings, sb=st.build;
st.build=function(b,p,el){ sb.call(this,b,p,el);
  const c=card(h2row("Users", `${Users.list().length}`)); c.appendChild(h("p",{class:"p", text:"Each user has their own progress, Today's plan, scores, instrument and rig. Songs, notation, the explorers and display settings are shared."}));
  const list=h("div",{class:"ulist"});
  Users.list().forEach(u=>{ const on=u.id===window.USER_ID;
    list.appendChild(h("div",{class:"urow"+(on?" on":"")}, avatar(u,34), h("span",{class:"un", html:`${escH(Users.name(u))}${on?' <span class="aside">· current</span>':""}`}),
      h("span",{class:"uact"},
        on? null : h("button",{type:"button", class:"cx", text:"Switch", onclick:()=>Users.switchTo(u.id)}),
        h("button",{type:"button", class:"cx", "aria-label":"Edit "+Users.name(u), html:icon("pencil",15,2.2), onclick:()=>editSheet(u)}),
        Users.list().length>1? h("button",{type:"button", class:"cx", "aria-label":"Delete "+Users.name(u), html:icon("trash",15,2.2), onclick:()=>sheet((sh,close)=>{ sh.append(h2row("Delete "+Users.name(u)+"?"), h("p",{class:"p", text:"This removes their progress, plan, scores, instrument and rig from this phone. Shared songs and notation stay. This can't be undone, so copy a backup first if you might want it back."}), h("div",{class:"row2"}, btn("Delete",{icon:"trash", on:()=>{ close(); Users.remove(u.id); go("settings",null,{replace:true}); toast("Deleted"); }}), btn("Cancel",{pri:true, on:()=>close()}))); },{label:"Delete user"})}) : null))); });
  c.appendChild(list);
  const ta=h("textarea",{class:"inp", rows:"3", placeholder:"Paste a user backup here to restore it into the current user", "aria-label":"User backup"});
  c.append(h("div",{class:"row2"}, btn("Add user",{pri:true, icon:"plus", on:()=>editSheet(null)}),
    btn("Copy "+Users.name()+"'s progress",{icon:"download", on:async()=>{ const t=Users.exportCur(); try{ await navigator.clipboard.writeText(t); toast("Copied. Paste it into Notes to keep it."); }catch(e){ ta.value=t; ta.select(); toast("Select and copy the text below"); } }})),
    ta, btn("Restore into "+Users.name(),{full:true, on:()=>{ try{ Users.importCur(ta.value); toast("Restored. Reloading…"); setTimeout(()=>location.reload(),600); }catch(e){ toast("That doesn't look like a user backup"); } }}));
  const g=b.querySelector(".card"); b.insertBefore(c, g||null); };
})();

/* ---------- fixed headers: each screen's header stays on top, content scrolls behind it ---------- */
(function(){
  let ro=null;
  App.hdr=function(){ const el=document.querySelector(".screen:not([hidden]) > .shead"); if(!el) return;
    const set=()=>document.documentElement.style.setProperty("--hdr-h", el.getBoundingClientRect().height+"px");
    set(); if(window.ResizeObserver){ if(ro) ro.disconnect(); ro=new ResizeObserver(set); ro.observe(el); } };
  const onScroll=()=>document.body.classList.toggle("scrolled", window.scrollY>2);
  window.addEventListener("scroll", onScroll, {passive:true}); document.addEventListener("screen", ()=>setTimeout(onScroll,0));
  setTimeout(()=>{ App.hdr(); onScroll(); }, 300);
})();
