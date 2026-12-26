/* Songs, reorganised: a home page (add / my songs / library, continue, review, search and filters), a song page,
   chord sheets (lyrics with chords: transpose, capo, sargam, chord diagrams, auto-scroll), My songs with tags and setlists.
   The older step-by-step coach and the photo/PDF import still live in the legacy view: they open as "Songs › coach"
   and "Songs › import". Remove this folder (or take it out of features/enabled.json) to get the previous Songs tab back. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn} = App;
const MS = window.SongMastery;
/* chord sheets and setlists belong to each person (kept per user and included in their backup) */
try{ ["ap-chordSongs","ap-setlists","ap-songFilt","ap-mySongsKind","ap-mySongsSort","ap-demoGone"].forEach(k=>window.USER_KEYS && USER_KEYS.add(k)); }catch(e){}
const LV = {1:"Easy", 2:"Medium", 3:"Hard"};
const KEYS = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const SARG = ["Sa","re","Re","ga","Ga","Ma","Ma'","Pa","dha","Dha","ni","Ni"];
const STG = {read:"Read it", listen:"Listen", clap:"Clap", wait:"Wait", tempo:"Tempo", perform:"Perform"};
const STG_I = Object.keys(STG);
const BAR_C = {"-1":"var(--line)", 0:"#3b6cff", 1:"#9fc3ff", 2:"#f2b72e", 3:"#ff5e57"};

/* ---------- data ---------- */
const CS = { all(){ return S.get("chordSongs",{})||{}; }, get(id){ return CS.all()[id]||null; },
  put(c){ const a=CS.all(); c.updated=Date.now(); a[c.id]=c; S.set("chordSongs",a); }, del(id){ const a=CS.all(); delete a[id]; S.set("chordSongs",a); } };
const SL = { all(){ return S.get("setlists",[])||[]; }, save(l){ S.set("setlists",l); } };
const barCache = {};
function nBars(id){ if(barCache[id]!=null && String(id).startsWith("lib-")) return barCache[id]; let n=0; try{ const s=getSong(id); n=s? s.bars.length : 0; }catch(e){} return barCache[id]=n; }
function libList(){ return SC_LIB.map(d=>({id:"lib-"+d.id, title:d.title, by:d.by, level:LV[d.level]||"", kind:"melody", lib:true})); }
function mineList(){
  const mel = (typeof nbSongs==="function"? nbSongs() : []).filter(s=>!demoGone(s.id)).map(s=>({id:s.id, title:s.title||"Untitled", by:s.by||"", kind:"melody", updated:s.updated||0, tags:(MS.get(s.id)||{}).tags||[]}));
  const ch = Object.values(CS.all()).map(c=>({id:c.id, title:c.title||"Untitled", by:"", kind:"chords", key:c.key, updated:c.updated||0, tags:c.tags||[]}));
  return mel.concat(ch);
}
/* ---------- deleting (only songs you added; the library stays) ----------
   A song goes with everything that points to it: its place in setlists, practice progress, notes and "Continue". Undo puts all of it back.
   The notation engine must always have one song, so it brings its demo back when the list is empty: that demo then stays out of sight. */
const demoGone=id=>S.get("demoGone",null)===id;
function delSongs(ids){
  const was={mel:[],ch:{},ms:{},sl:[],last:S.get("lastPlay",null),cur:store.get("nbCur",null),chords:S.get("lastChords",null)}, has=id=>ids.includes(id);
  const l=nbSongs(); l.forEach((x,i)=>{ if(has(x.id)) was.mel.push([i,x]); });
  const cs=CS.all(); ids.forEach(id=>{ if(cs[id]){ was.ch[id]=cs[id]; delete cs[id]; } }); S.set("chordSongs",cs);
  const all=S.get("songMastery",{})||{}; ids.forEach(id=>{ if(all[id]){ was.ms[id]=all[id]; delete all[id]; } }); S.set("songMastery",all);
  SL.save(SL.all().map(z=>{ z.songs.forEach((id,i)=>{ if(has(id)) was.sl.push([z.id,i,id]); }); return {...z, songs:z.songs.filter(id=>!has(id))}; }));
  if(was.last&&has(was.last.id)) S.set("lastPlay",null); if(has(was.chords)) S.set("lastChords",null);
  if(was.mel.length){ const left=l.filter(x=>!has(x.id)); store.set("nbSongs",left); if(has(was.cur)) store.set("nbCur",null); if(typeof nb!=="undefined"&&nb.song&&has(nb.song.id)) nb.song=null; if(!left.length) S.set("demoGone",nbSongs()[0].id); }
  return ()=>{ if(was.mel.length){ const a=nbSongs().filter(x=>!demoGone(x.id)); was.mel.forEach(([i,x])=>{ if(!a.some(y=>y.id===x.id)) a.splice(Math.min(i,a.length),0,x); }); S.set("demoGone",null); store.set("nbSongs",a); if(has(was.cur)) store.set("nbCur",was.cur); }
    S.set("chordSongs",Object.assign(CS.all(),was.ch)); S.set("songMastery",Object.assign(S.get("songMastery",{})||{},was.ms)); const L=SL.all(); was.sl.forEach(([k,i,id])=>{ const z=L.find(q=>q.id===k); if(z&&!z.songs.includes(id)) z.songs.splice(Math.min(i,z.songs.length),0,id); }); SL.save(L);
    if(was.last&&has(was.last.id)&&!S.get("lastPlay",null)) S.set("lastPlay",was.last); if(has(was.chords)&&!S.get("lastChords",null)) S.set("lastChords",was.chords); };
}
let undoBar=null, undoT=0; const noUndo=()=>{ clearTimeout(undoT); if(undoBar){ undoBar.remove(); undoBar=null; } };
function askDelete(xs, done){ if(!xs.length) return; const one=xs.length===1, t=one? `“${xs[0].title}”` : xs.length+" songs";
  App.sheet((sh,close)=>{ sh.append(h("h2",{class:"s2-dh", text:`Delete ${t}?`}), h("p",{class:"p", text:`${one?"It":"They"} will also leave your setlists, and the practice progress and notes will go.`}),
      h("div",{class:"row2 s2-dbtn"}, h("button",{type:"button",class:"bx",onclick:close,text:"Keep"}), h("button",{type:"button",class:"bx s2-del",html:icon("trash",18,2)+(one?"Delete":"Delete "+xs.length),onclick:()=>{ close(); const back=delSongs(xs.map(x=>x.id)); done&&done(); noUndo();
        undoBar=h("div",{class:"s2-undo",role:"status"}, h("span",{text:one?"Song deleted":xs.length+" songs deleted"}), h("button",{type:"button",text:"Undo",onclick:()=>{ back(); noUndo(); toast("Put back"); if(["mysongs","songs","song","notation"].includes(App.cur)) go(App.cur==="song"?"mysongs":App.cur, App.cur==="notation"?"mine":null, {replace:true,keepScroll:true}); }})); document.body.appendChild(undoBar); undoT=setTimeout(noUndo,8000); }}))); },{label:"Delete "+t}); }
App.askDeleteSongs=askDelete; App.demoGone=demoGone;
function findAny(id){ return libList().concat(mineList()).find(x=>x.id===id) || null; }
function pctOf(id){ const m=MS.get(id); if(!m) return 0; if((m.reps||0)>0) return 100; const lv=m.bars||[]; const n=nBars(id)||lv.length||1; return Math.round(lv.filter(v=>v===0).length/n*100); }
function status(id){ const m=MS.get(id); if(!m || (!m.runs && !m.bars)) return "new"; return pctOf(id)>=100? "mastered" : "learning"; }
function openSong(x){ if(!x) return; if(x.kind==="chords") go("chordsheet", x.id); else go("song", x.id); }

/* ---------- small pieces ---------- */
const lvlTag = l => l? h("span",{class:"s2-lvl s2-"+l.toLowerCase(), text:l}) : null;
function ring(p){ const d=document.createElement("span"); d.className="s2-ring"; d.setAttribute("aria-label", p+"% learnt");
  d.innerHTML=`<svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--line)" stroke-width="4"/>${p>0?`<circle cx="18" cy="18" r="15" fill="none" stroke="${p>=100?"#32c766":"var(--accent)"}" stroke-width="4" stroke-dasharray="${p*0.9425} 100" transform="rotate(-90 18 18)" stroke-linecap="round"/>`:""}<text x="18" y="22" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">${p}</text></svg>`; return d; }
function songRow(x){
  const sub = x.kind==="chords" ? ["Chord sheet", x.key!=null? "key "+KEYS[x.key] : "", ...(x.tags||[]).map(t=>"#"+t)].filter(Boolean).join(" · ")
            : [x.by, x.lib? (nBars(x.id)+" bars") : "Melody", ...(x.tags||[]).map(t=>"#"+t)].filter(Boolean).join(" · ");
  const r=h("button",{type:"button", class:"lrow s2-row", onclick:()=>openSong(x)}, h("div",{class:"t"}, h("b",{text:x.title}), h("span",{text:sub})));
  if(x.level) r.appendChild(lvlTag(x.level));
  r.appendChild(x.kind==="chords"? h("span",{class:"s2-kind", text:"Chords"}) : ring(pctOf(x.id)));
  return r;
}
const navRow = (back, title, to) => h("div",{class:"sg-nav"}, h("button",{type:"button", class:"sg-back", onclick:()=>to(), text:"‹ "+back}), h("span",{class:"sg-title", text:title}), h("span",{class:"sg-sp"}));
const tileB = (ic,t,col,on) => h("button",{type:"button", class:"tile", onclick:on}, h("span",{class:"ti", style:"--tc:"+col, html:icon(ic,19,2)}), h("b",{text:t}));
const sgRow = (ic,col,t,sub,on) => h("button",{type:"button", class:"sg-row", onclick:on}, h("span",{class:"sg-ic", style:"background:"+col, html:icon(ic,18,2.2)}), h("span",{class:"sg-t"}, h("b",{text:t}), h("span",{text:sub})), h("span",{class:"sg-chev", text:"›"}));
function chipRow(opts, cur, on){ const d=h("div",{class:"chipset s2-chips"}); opts.forEach(([k,l])=>d.appendChild(h("button",{type:"button", class:"cx", "aria-pressed":String(k===cur), text:l, onclick:()=>on(k)}))); return d; }

/* ---------- Songs home (replaces the old landing; coach and import keep the legacy view) ---------- */
const SG = App.screens.songs; const oBuild=SG.build, oShow=SG.show;
SG.build = function(b,p,el){ oBuild.call(this,b,p,el);
  el._home=h("div",{class:"stack s2-home"}); b.insertBefore(el._home, b.firstChild);
  el._nav=navRow("Songs","Song coach",()=>go("songs")); b.insertBefore(el._nav, el._top); };
SG.show = function(b,p,el){
  const le=document.getElementById("view-songs"), legacy = p==="coach" || p==="import";
  el._home.style.display = legacy? "none" : ""; el._top.style.display = legacy? "" : "none"; el._nav.style.display = legacy? "" : "none"; if(le) le.style.display = legacy? "" : "none";
  if(legacy){ el._nav.querySelector(".sg-title").textContent = p==="import"? "Photo or PDF" : "Step by step";
    const res=document.getElementById("scResults"), find=le && le.querySelector(".scfind"), song=document.getElementById("scSong");
    if(res) res.style.display="none"; if(find) find.style.display= p==="import"? "" : "none"; if(song) song.style.display= p==="import"? "none" : "";
    const r=oShow.call(this,b,p,el); if(p==="coach") el._top.style.display="none"; return r; }
  home(el._home);
};
function home(box){
  box.innerHTML="";
  box.appendChild(h("div",{class:"tiles pgrid"}, tileB("plus","Add a song","#ff5e57",()=>go("addsong")), tileB("notes","My songs","#7a5cff",()=>go("mysongs")),
    tileB("book","Library","#3b6cff",()=>{ const l=box.querySelector(".s2-lib"); if(l) l.scrollIntoView({behavior:"smooth", block:"start"}); })));
  const last=S.get("lastPlay",null), lx= last && findAny(last.id);
  if(lx){ const m=MS.get(lx.id)||{}; const sg=m.stageId||"read";
    box.appendChild(card(h("span",{class:"kick", text:"Continue"}), h("div",{class:"row2", style:"flex-wrap:nowrap;align-items:center"},
      h("div",{style:"flex:1;min-width:0"}, h("b",{class:"s2-big", text:lx.title}), h("div",{class:"tiny muted", text:`Stage ${STG_I.indexOf(sg)+1} of 6 · ${STG[sg]||""}${m.tempo? " · "+m.tempo+"% tempo":""}`})),
      btn("Continue",{pri:true, icon:"playf", on:()=>go("playalong", lx.id)})))); }
  const due=Object.keys(MS.all()).map(id=>[id,MS.get(id)]).filter(([id,m])=>m.next && m.next<Date.now()).slice(0,4);
  if(due.length) box.appendChild(card(h2row("Review due","keeps songs fresh"), h("div",{class:"chipset"}, ...due.map(([id,m])=>h("button",{type:"button", class:"cx", onclick:()=>go("playalong",id), text:m.title||id})))));
  const q=h("input",{type:"search", class:"inp s2-search", placeholder:"Search your songs", "aria-label":"Search songs", value:S.get("songQ","")});
  box.appendChild(h("div",{class:"s2-sbox"}, h("span",{class:"s2-sic", html:icon("search",18,2)}), q));
  let filt=S.get("songFilt","all");
  const chipsBox=h("div"); box.appendChild(chipsBox);
  const head=h("h3",{class:"s2-sec s2-lib", text:"Library"}); box.appendChild(head);
  const list=h("section",{class:"card s2-list"}); box.appendChild(list);
  const draw=()=>{ chipsBox.innerHTML=""; chipsBox.appendChild(chipRow([["all","All"],["Easy","Easy"],["Medium","Medium"],["Hard","Hard"],["learning","Learning"],["mastered","Mastered"]], filt, k=>{ filt=k; S.set("songFilt",k); draw(); }));
    const qq=q.value.trim().toLowerCase(); S.set("songQ", q.value);
    let xs = qq? mineList().concat(libList()) : libList();
    if(qq) xs=xs.filter(x=>(x.title+" "+x.by+" "+(x.tags||[]).join(" ")).toLowerCase().includes(qq));
    if(["Easy","Medium","Hard"].includes(filt)) xs=xs.filter(x=>x.level===filt);
    if(filt==="learning"||filt==="mastered") xs=xs.filter(x=>x.kind!=="chords" && status(x.id)===filt);
    head.textContent = qq? "Results" : "Library";
    list.innerHTML=""; if(!xs.length){ list.appendChild(h("p",{class:"p", style:"padding:10px 0", text: qq? "No song matches. Try another word, or add it from Add a song." : "Nothing here yet."})); return; }
    xs.forEach(x=>list.appendChild(songRow(x))); };
  q.oninput=draw; draw();
}

/* ---------- song page ---------- */
App.screen("song", { tab:"songs", parent:"songs", rebuild:true, title:p=>{ const x=findAny(p); return x? x.title : "Song"; }, kicker:"Songs",
  build(b, id){
    const song=getSong(id), x=findAny(id); if(!song||!x){ b.appendChild(h("p",{class:"p", text:"This song isn't available."})); b.appendChild(btn("Open Songs",{on:()=>go("songs")})); return; }
    b.appendChild(navRow("Songs","Song",()=>go("songs")));
    const m=MS.get(id)||{}; const nb=song.bars.length; const lv=m.bars||new Array(nb).fill(-1); const mastered=lv.filter(v=>v===0).length;
    const keyName = (song.minor? KEYS[(song.key+9)%12]+" minor" : KEYS[song.key]+" major");
    const sg=m.stageId||"read", started=!!(m.runs||m.stageId), pc=pctOf(id);
    const last=(m.runs||[]).slice(-1)[0];
    const c=card(h("div",{class:"row2", style:"flex-wrap:nowrap;align-items:flex-start"}, h("div",{style:"flex:1;min-width:0"}, h("h2",{class:"s2-title", text:song.title}), h("div",{class:"tiny muted", style:"margin-top:3px", text:song.by||x.by||"My song"})), lvlTag(x.level)),
      h("div",{class:"chipset s2-facts"}, ...[keyName, song.time, (song.tempo||"")+" bpm", nb+" bars"].map(t=>h("span",{class:"s2-fact", text:t}))),
      h("div",{class:"tiny muted", style:"margin:12px 0 5px", text:`Mastery · ${mastered} of ${nb} bars`}),
      h("div",{class:"s2-mbar", style:`grid-template-columns:repeat(${nb},1fr)`}, ...lv.map((v,i)=>h("span",{title:"Bar "+(i+1), style:"background:"+BAR_C[v==null?-1:v]}))),
      btn(pc>=100? "Perform again" : started? `Continue · Stage ${STG_I.indexOf(sg)+1} · ${STG[sg]}` : "Start learning · Read it",{pri:true, full:true, icon:"playf", on:()=>go("playalong", id+(pc>=100?"@perform":""))}),
      last? h("div",{class:"tiny muted", style:"text-align:center;margin-top:6px", text:`Last time: ${last.overall}% at ${last.tempo}% tempo`}) : null);
    c.querySelector(".bx.pri").classList.add("s2-main"); b.appendChild(c);
    b.appendChild(h("div",{class:"tiles pgrid"}, tileB("ear","Listen","#2fa8ff",()=>go("playalong", id+"@listen")), tileB("loop","Practise a section","#18b6a5",()=>go("playalong", id+"@practice")), tileB("transpose","Transpose / capo","#7a5cff",()=>go("transpose", id))));
    const mine=!x.lib;
    const rows=h("section",{class:"card sg-list"},
      sgRow("pencil","#ff9f1a", mine? "Edit" : "Edit a copy", mine? "Open it in the notation editor" : "Saves a copy to My songs and opens the notation editor", ()=>editMelody(id, mine)),
      sgRow("book","#8a8d92","Show me step by step","The guided read-and-play walk-through",()=>App.songCoach(song)));
    if(mine){ const d=sgRow("trash","var(--bad)","Delete song","Takes it out of My songs and your setlists",()=>askDelete([x],()=>go("mysongs",null,{replace:true}))); d.classList.add("s2-delrow"); rows.appendChild(d); }
    b.appendChild(rows);
    b.appendChild(notesCard(id, false));
  }
});
function editMelody(id, mine){
  try{ if(!mine){ const s=getSong(id); const copy=JSON.parse(JSON.stringify(s)); copy.id="s"+Date.now().toString(36); delete copy.src; copy.title=s.title+" (my copy)"; copy.updated=Date.now();
      const l=nbSongs(); l.unshift(copy); store.set("nbSongs",l); id=copy.id; toast("Copy saved to My songs"); }
    store.set("nbCur", id); if(typeof nb!=="undefined") nb.song=null; App.screens.score? go("score", id) : go("notation"); }catch(e){ toast("Couldn't open the editor"); }
}
/* private note, tags and setlists for a song */
function notesCard(id, chords){
  const getT=()=> chords? ((CS.get(id)||{}).tags||[]) : ((MS.get(id)||{}).tags||[]);
  const getN=()=> chords? ((CS.get(id)||{}).note||"") : ((MS.get(id)||{}).note||"");
  const put=(o)=>{ if(chords){ const c=CS.get(id); if(c){ Object.assign(c,o); CS.put(c); } } else MS.put(id,o); };
  const note=h("textarea",{class:"inp s2-note", rows:"2", placeholder:"My note: best tempo, the tricky bar…", "aria-label":"My note"}); note.value=getN(); note.onchange=()=>put({note:note.value.trim()});
  const tags=h("input",{class:"inp", placeholder:"Tags, e.g. recital, campfire", "aria-label":"Tags", value:getT().join(", ")}); tags.onchange=()=>put({tags:tags.value.split(",").map(t=>t.trim().replace(/^#/,"")).filter(Boolean).slice(0,6)});
  const sl=h("div",{class:"chipset"}); const drawSL=()=>{ sl.innerHTML=""; const L=SL.all(); if(!L.length){ sl.appendChild(h("span",{class:"tiny muted", text:"No setlists yet: make one in My songs."})); return; }
    L.forEach(s=>{ const on=s.songs.includes(id); sl.appendChild(h("button",{type:"button", class:"cx", "aria-pressed":String(on), text:(on?"✓ ":"+ ")+s.name, onclick:()=>{ const L2=SL.all(); const t=L2.find(z=>z.id===s.id); if(!t) return; t.songs= on? t.songs.filter(z=>z!==id) : t.songs.concat([id]); SL.save(L2); drawSL(); }})); }); };
  drawSL();
  return card(h2row("My note","only you see this"), note, h("div",{class:"s2-lab", text:"Tags"}), tags, h("div",{class:"s2-lab", text:"Setlists"}), sl);
}

/* ---------- add a song ---------- */
App.screen("addsong", { tab:"songs", parent:"songs", rebuild:true, title:"Add a song", kicker:"Songs",
  build(b){
    b.appendChild(navRow("Songs","Add a song",()=>go("songs")));
    const claude = window.Teacher && Teacher.ready();
    b.appendChild(h("section",{class:"card sg-list"},
      sgRow("text","#ff5e57","Chord sheet","Lyrics with chords · transpose, capo, auto-scroll",()=>go("chordedit")),
      sgRow("notes","#3b6cff","Melody","Write notes on the staff, with sargam and TAB",()=>{ if(App.screens.score){ go("notation","new"); return; } try{ store.set("nbCur",null); if(typeof nb!=="undefined") nb.song=null; }catch(e){} go("notation"); }),
      sgRow("camera","#18b6a5","Photo or PDF", claude? "Claude reads printed sheet music into a song" : "Needs Claude: connect it in Settings first", ()=> claude? go("songs","import") : go("settings")),
      sgRow("pencil","#7a5cff","Copy a library song","Start from one and change it",()=>{ pick.hidden=!pick.hidden; })));
    const pick=h("section",{class:"card s2-list", hidden:true}, h("h2",{text:"Pick a song to copy"}));
    libList().forEach(x=>pick.appendChild(h("button",{type:"button", class:"lrow s2-row", onclick:()=>editMelody(x.id,false)}, h("div",{class:"t"}, h("b",{text:x.title}), h("span",{text:x.by})), lvlTag(x.level))));
    b.appendChild(pick);
    b.appendChild(h("p",{class:"tiny muted", text:"Songs you add are stored on this phone and included in your backup. Add only music you have the right to use."}));
  }
});

/* ---------- chord sheets ---------- */
function parseCS(body){ const out=[]; String(body||"").split(/\r?\n/).forEach(line=>{
    const d=/^\s*\{\s*(\w+)\s*:?\s*(.*?)\s*\}\s*$/.exec(line);
    if(d){ const k=d[1].toLowerCase(); if(k==="c"||k==="comment"||k==="section") out.push({head:d[2]}); else if(k==="soc"||k==="start_of_chorus") out.push({head:"Chorus"}); return; }
    if(!line.trim()){ out.push({gap:true}); return; }
    const segs=[]; let re=/\[([^\]]+)\]/g, last=0, m, pend=""; while((m=re.exec(line))){ if(m.index>last) segs.push([pend, line.slice(last,m.index)]), pend=""; else if(pend) segs.push([pend,""]); pend=m[1]; last=re.lastIndex; }
    segs.push([pend, line.slice(last)]); out.push({segs: segs.filter(s=>s[0]||s[1])}); });
  return out; }
function moveChord(ch, semis, sargKey){ const m=/^([A-G])([#♯b♭]?)(.*?)(?:\/([A-G])([#♯b♭]?))?$/.exec(String(ch).trim()); if(!m) return ch;
  const pcOf=(l,a)=>{ let p=[0,2,4,5,7,9,11]["CDEFGAB".indexOf(l)]; if(a==="#"||a==="♯") p++; if(a==="b"||a==="♭") p--; return (p+12)%12; };
  const r=(pcOf(m[1],m[2])+semis+120)%12; const name=pc=> sargKey!=null? SARG[(pc-sargKey+12)%12] : KEYS[pc];
  return name(r)+m[3]+(m[4]? "/"+name((pcOf(m[4],m[5])+semis+120)%12) : ""); }
App.screen("chordsheet", { tab:"songs", parent:"songs", rebuild:true, title:p=>{ const c=CS.get(p); return c? c.title : "Chord sheet"; }, kicker:"Songs · Chord sheet",
  build(b, id){
    const c=CS.get(id); if(!c){ b.appendChild(h("p",{class:"p", text:"This chord sheet isn't here any more."})); b.appendChild(btn("My songs",{on:()=>go("mysongs")})); return; }
    S.set("lastChords", id);
    b.appendChild(navRow("My songs","Chord sheet",()=>go("mysongs")));
    let tr=c.tr||0, capo=c.capo||0, sarg=!!c.sarg, size=S.get("csSize",18);
    const top=h("div"), sheet=h("div",{class:"s2-sheet"}), dia=h("div",{class:"s2-dia"});
    const cc=card(top, dia, sheet); b.appendChild(cc);
    const save=()=>{ const c2=CS.get(id); if(c2){ c2.tr=tr; c2.capo=capo; c2.sarg=sarg; CS.put(c2); } };
    const draw=()=>{
      const k=((c.key||0)+tr+120)%12, shape=(k-capo+120)%12, shift=tr-capo;
      top.innerHTML=""; top.append(h("div",{class:"row2", style:"flex-wrap:nowrap;align-items:flex-start"}, h("div",{style:"flex:1;min-width:0"}, h("h2",{class:"s2-title", text:c.title}),
        h("div",{class:"tiny muted", style:"margin-top:3px", text:[`Key ${KEYS[k]}`, capo? `capo ${capo} · play ${KEYS[shape]} shapes` : "", c.strum? "strum "+c.strum : ""].filter(Boolean).join(" · ")})),
        btn("Edit",{sm:true, icon:"pencil", on:()=>go("chordedit", id)})));
      top.appendChild(h("div",{class:"chipset s2-ctl"},
        h("button",{type:"button", class:"cx", text:"− Key", onclick:()=>{ tr--; save(); draw(); }}), h("span",{class:"cx s2-on", text:KEYS[k]}), h("button",{type:"button", class:"cx", text:"Key +", onclick:()=>{ tr++; save(); draw(); }}),
        h("button",{type:"button", class:"cx", text:"Capo "+capo, onclick:()=>{ capo=(capo+1)%8; save(); draw(); }}),
        h("button",{type:"button", class:"cx", "aria-pressed":String(sarg), text:"Sargam", onclick:()=>{ sarg=!sarg; save(); draw(); }}),
        h("button",{type:"button", class:"cx", text:"A−", "aria-label":"Smaller text", onclick:()=>{ size=Math.max(14,size-2); S.set("csSize",size); draw(); }}),
        h("button",{type:"button", class:"cx", text:"A+", "aria-label":"Larger text", onclick:()=>{ size=Math.min(28,size+2); S.set("csSize",size); draw(); }})));
      const lines=parseCS(c.body); const used=[];
      sheet.innerHTML=""; sheet.style.fontSize=size+"px";
      lines.forEach(l=>{ if(l.head){ sheet.appendChild(h("div",{class:"s2-head", text:l.head})); return; } if(l.gap){ sheet.appendChild(h("div",{class:"s2-gap"})); return; }
        const row=h("div",{class:"s2-line"}); l.segs.forEach(([ch,w])=>{ const shown= ch? moveChord(ch, shift, sarg? shape : null) : ""; if(ch){ const sh=moveChord(ch, shift, null); if(!used.includes(sh)) used.push(sh); }
          row.appendChild(h("span",{class:"s2-seg"}, h("span",{class:"s2-ch", text:shown||"\u00a0"}), h("span",{class:"s2-w", text:w||"\u00a0"}))); }); sheet.appendChild(row); });
      dia.innerHTML=""; used.slice(0,8).forEach(n=>{ try{ const pc=parseChordSym(n); const v=pc && voicings(pc[0],pc[1])[0]; if(!v) return; const bx=chordBox(v,{aria:n+" chord"}); bx.removeAttribute("width"); bx.removeAttribute("height"); dia.appendChild(h("div",{class:"s2-dbox"}, h("b",{text:n}), bx)); }catch(e){} });
      if(!dia.children.length) dia.style.display="none"; else dia.style.display="";
    };
    draw();
    if(!c.body || !c.body.trim()) sheet.appendChild(h("p",{class:"p", text:"This sheet is empty. Tap Edit to add lyrics and chords."}));
    b.appendChild(notesCard(id, true));
    /* auto-scroll bar */
    let on=false, sp=S.get("csSpeed",3), raf=0, acc=0;
    const lab=h("b",{class:"s2-asl", text:"Auto-scroll · speed "+sp});
    const pb=h("button",{type:"button", class:"bx pri sm s2-asb", html:icon("playf",18), "aria-label":"Start auto-scroll"});
    const tick=()=>{ if(!on) return; acc+=sp*0.12; if(acc>=1){ const n=Math.floor(acc); acc-=n; window.scrollBy(0,n); } if(innerHeight+scrollY>=document.documentElement.scrollHeight-2){ stop(); return; } raf=requestAnimationFrame(tick); };
    const stop=()=>{ on=false; cancelAnimationFrame(raf); pb.innerHTML=icon("playf",18); pb.setAttribute("aria-label","Start auto-scroll"); };
    pb.onclick=()=>{ if(on){ stop(); return; } on=true; pb.innerHTML=icon("pause",18); pb.setAttribute("aria-label","Pause auto-scroll"); raf=requestAnimationFrame(tick); };
    const setSp=d=>{ sp=Math.max(1,Math.min(10,sp+d)); S.set("csSpeed",sp); lab.textContent="Auto-scroll · speed "+sp; };
    const barEl=h("div",{class:"s2-autobar"}, pb, lab, h("button",{type:"button", class:"cx", text:"−", "aria-label":"Slower", onclick:()=>setSp(-1)}), h("button",{type:"button", class:"cx", text:"+", "aria-label":"Faster", onclick:()=>setSp(1)}));
    b.appendChild(barEl);
    App.screens.chordsheet._stop=stop;
  },
  onHide(){ const s=App.screens.chordsheet; if(s._stop) s._stop(); }
});
App.screen("chordedit", { tab:"songs", parent:"songs", rebuild:true, title:p=>p? "Edit chord sheet" : "New chord sheet", kicker:"Songs",
  build(b, id){
    const c= (id && CS.get(id)) || {id:"cs"+Date.now().toString(36), title:"", key:0, capo:0, strum:"", body:"", tags:[]};
    b.appendChild(navRow(id? "Chord sheet" : "Add a song", id? "Edit" : "New chord sheet", ()=> id? go("chordsheet", id) : go("addsong")));
    const title=h("input",{class:"inp", placeholder:"Song title", "aria-label":"Title", value:c.title});
    const key=h("select",{class:"inp", "aria-label":"Key"}, ...KEYS.map((k,i)=>h("option",{value:String(i), text:k, ...(i===c.key?{selected:true}:{})})));
    const strum=h("input",{class:"inp", placeholder:"Strum, e.g. D DU UDU", "aria-label":"Strumming pattern", value:c.strum||""});
    const body=h("textarea",{class:"inp s2-body", rows:"12", "aria-label":"Lyrics with chords", placeholder:"Put chords in square brackets before the syllable:\n[C]Twinkle, twinkle, [F]little [C]star\n\nSections: {c: Chorus}"}); body.value=c.body||"";
    const ins=t=>{ const a=body.selectionStart||0, z=body.selectionEnd||0; body.value=body.value.slice(0,a)+t+body.value.slice(z); body.focus(); body.selectionStart=body.selectionEnd=a+t.length; };
    const pal=h("div",{class:"chipset"}, ...["C","D","Em","F","G","Am","A","E","Dm","Bm","B7","E7","{c: Chorus}"].map(t=>h("button",{type:"button", class:"cx", text:t, onclick:()=>ins(t.startsWith("{")? "\n"+t+"\n" : "["+t+"]")})));
    b.appendChild(card(h("div",{class:"s2-lab", text:"Title"}), title, h("div",{class:"row2 s2-two"}, h("div",{}, h("div",{class:"s2-lab", text:"Key"}), key), h("div",{style:"flex:1"}, h("div",{class:"s2-lab", text:"Strum"}), strum)),
      h("div",{class:"s2-lab", text:"Lyrics and chords"}), body, h("div",{class:"tiny muted", style:"margin:8px 0 6px", text:"Tap a chord to insert it where the cursor is:"}), pal,
      h("div",{class:"row2", style:"margin-top:14px"}, btn("Save",{pri:true, on:()=>{ c.title=title.value.trim()||"Untitled song"; c.key=+key.value; c.strum=strum.value.trim(); c.body=body.value; CS.put(c); toast("Saved to My songs"); go("chordsheet", c.id); }}),
        id? btn("Delete",{icon:"trash", on:()=>askDelete([{id:c.id,title:c.title||"Untitled"}],()=>go("mysongs",null,{replace:true}))}) : null)));
  }
});

/* ---------- My songs and setlists ---------- */
App.screen("mysongs", { tab:"songs", parent:"songs", rebuild:true, title:"My songs", kicker:"Songs",
  build(b){
    b.appendChild(navRow("Songs","My songs",()=>go("songs")));
    let kind=S.get("mySongsKind","all"), sort=S.get("mySongsSort","recent"), tag=null;
    const ctl=h("div"), slc=h("section",{class:"card"}), list=h("section",{class:"card s2-list"}); b.append(ctl, slc, list);
    const drawSL=()=>{ slc.innerHTML=""; const L=SL.all(); const nameI=h("input",{class:"inp", placeholder:"New setlist name", "aria-label":"New setlist name", style:"flex:1;min-width:0"});
      slc.append(h2row("Setlists", L.length? L.length+"" : "practice lists"));
      L.forEach(s=>slc.appendChild(h("button",{type:"button", class:"lrow", onclick:()=>go("setlist", s.id)}, h("span",{class:"sg-ic", style:"background:"+App.tileColor(s.name)+";color:#fff", html:icon("flame",18,2.2)}), h("div",{class:"t"}, h("b",{text:s.name}), h("span",{text:s.songs.length+" song"+(s.songs.length===1?"":"s")})), h("span",{class:"sg-chev", text:"›"}))));
      slc.appendChild(h("div",{class:"row2", style:"flex-wrap:nowrap;margin-top:8px"}, nameI, btn("+ New",{sm:true, on:()=>{ const n=nameI.value.trim(); if(!n){ nameI.focus(); return; } const L2=SL.all(); L2.push({id:"sl"+Date.now().toString(36), name:n, songs:[]}); SL.save(L2); drawSL(); }}))); };
    const mineRow=x=>h("div",{class:"s2-mrow"}, songRow(x), h("button",{type:"button",class:"s2-bin","aria-label":"Delete "+x.title,html:icon("trash",19,2),onclick:()=>askDelete([x],()=>{ draw(); drawSL(); })}));
    const draw=()=>{ const all=mineList(); const tags=[...new Set(all.flatMap(x=>x.tags||[]))].slice(0,8);
      ctl.innerHTML=""; ctl.appendChild(chipRow([["all","All"],["melody","Melodies"],["chords","Chord sheets"]], kind, k=>{ kind=k; S.set("mySongsKind",k); draw(); }));
      const srt=h("select",{class:"inp s2-sort", "aria-label":"Sort"}, ...[["recent","Recent"],["title","Title"],["mastery","Mastery"]].map(([k,l])=>h("option",{value:k, text:"Sort: "+l, ...(k===sort?{selected:true}:{})}))); srt.onchange=()=>{ sort=srt.value; S.set("mySongsSort",sort); draw(); };
      const tr=h("div",{class:"chipset s2-chips", style:"margin-top:8px"}, srt, ...tags.map(t=>h("button",{type:"button", class:"cx", "aria-pressed":String(t===tag), text:"#"+t, onclick:()=>{ tag= tag===t? null : t; draw(); }}))); ctl.appendChild(tr);
      let xs=all.filter(x=>kind==="all"||x.kind===kind); if(tag) xs=xs.filter(x=>(x.tags||[]).includes(tag));
      xs.sort(sort==="title"? (a,z)=>a.title.localeCompare(z.title) : sort==="mastery"? (a,z)=>pctOf(z.id)-pctOf(a.id) : (a,z)=>(z.updated||0)-(a.updated||0));
      list.innerHTML=""; if(!xs.length){ list.appendChild(h("p",{class:"p", style:"padding:10px 0", text:"No songs here yet. Use Add a song to make one."})); list.appendChild(btn("Add a song",{icon:"plus", on:()=>go("addsong")})); return; }
      xs.forEach(x=>list.appendChild(mineRow(x))); };
    drawSL(); draw();
  }
});
App.screen("setlist", { tab:"songs", parent:"songs", rebuild:true, title:p=>{ const s=SL.all().find(z=>z.id===p); return s? s.name : "Setlist"; }, kicker:"Songs · Setlist",
  build(b, id){
    const get=()=>SL.all().find(z=>z.id===id);
    if(!get()){ b.appendChild(h("p",{class:"p", text:"This setlist isn't here any more."})); b.appendChild(btn("My songs",{on:()=>go("mysongs")})); return; }
    b.appendChild(navRow("My songs","Setlist",()=>go("mysongs")));
    const box=h("div",{class:"stack", style:"gap:12px"}); b.appendChild(box);
    const upd=f=>{ const L=SL.all(); const s=L.find(z=>z.id===id); if(s){ f(s); SL.save(L); } draw(); };
    let adding=false;
    const draw=()=>{ const s=get(); box.innerHTML=""; if(!s) return;
      const name=h("input",{class:"inp", value:s.name, "aria-label":"Setlist name"}); name.onchange=()=>upd(z=>{ z.name=name.value.trim()||z.name; });
      const list=h("section",{class:"card s2-list"});
      if(!s.songs.length) list.appendChild(h("p",{class:"p", style:"padding:10px 0", text:"No songs yet. Tap Add songs."}));
      s.songs.forEach((sid,i)=>{ const x=findAny(sid); if(!x) return; const r=h("div",{class:"lrow s2-row"}, h("span",{class:"s2-num", text:String(i+1)}),
          h("button",{type:"button", class:"t s2-open", onclick:()=>openSong(x)}, h("b",{text:x.title}), h("span",{text: x.kind==="chords"? "Chord sheet" : (x.by||"Melody")})),
          h("button",{type:"button", class:"cx s2-mini", "aria-label":"Move up", text:"↑", onclick:()=>upd(z=>{ if(i>0){ const t=z.songs[i-1]; z.songs[i-1]=z.songs[i]; z.songs[i]=t; } })}),
          h("button",{type:"button", class:"cx s2-mini", "aria-label":"Remove", text:"✕", onclick:()=>upd(z=>{ z.songs.splice(i,1); })})); list.appendChild(r); });
      box.append(card(h("div",{class:"s2-lab", text:"Name"}), name), list,
        h("div",{class:"row2"}, btn(adding? "Done adding" : "Add songs",{icon:adding?"check":"plus", on:()=>{ adding=!adding; draw(); }}), btn("Delete setlist",{on:ev=>{ const t=ev.currentTarget; if(t.dataset.armed){ SL.save(SL.all().filter(z=>z.id!==id)); go("mysongs"); } else { t.dataset.armed="1"; t.lastChild.textContent="Tap again to delete"; } }})));
      if(adding){ const pk=h("section",{class:"card s2-list"}, h("h2",{text:"Add songs"})); mineList().concat(libList()).forEach(x=>{ const on=s.songs.includes(x.id);
          pk.appendChild(h("button",{type:"button", class:"lrow s2-row", "aria-pressed":String(on), onclick:()=>upd(z=>{ z.songs= on? z.songs.filter(q=>q!==x.id) : z.songs.concat([x.id]); })}, h("span",{class:"s2-chk"+(on?" on":""), text:on?"✓":""}), h("div",{class:"t"}, h("b",{text:x.title}), h("span",{text:x.kind==="chords"?"Chord sheet":(x.lib?"Library":"My melody")})))); });
        box.appendChild(pk); } };
    draw();
  }
});
})();
