/* Swar chart: every major and minor key with its swaras, the ten thaats, ragas and swarawali. One chart, used in Scales, the Guide and lessons. */
(function(){
"use strict";
const {h,escH,S,go,btn,seg,icon}=App, T=T2;
const SW=["Sa","re","Re","ga","Ga","Ma","Ma♯","Pa","dha","Dha","ni","Ni"], SH=["S","r","R","g","G","M","M♯","P","d","D","n","N"], KOMAL=[1,3,8,10];
const DV=["सा","रे","रे","ग","ग","म","म","प","ध","ध","नि","नि"], ALL12=[0,1,2,3,4,5,6,7,8,9,10,11,12];   // 12 swaras, then the upper Sa
const cls=iv=>{ const v=mod(iv,12); return KOMAL.includes(v)?"k":v===6?"t":v===0?"s":""; };
const say=iv=>{ const v=mod(iv,12); return (KOMAL.includes(v)?"komal ":v===6?"tivra ":"")+(v===6?"Ma":SW[v][0].toUpperCase()+SW[v].slice(1)); };
const swn=(iv,short)=>`<span class="sw ${cls(iv)}" aria-label="${say(iv)}">${(short?SH:SW)[mod(iv,12)]}${iv>=12?"<sup>•</sup>":""}</span>`;
const dv=iv=>`<span class="sw dv ${cls(iv)}" lang="hi" aria-label="${say(iv)}">${DV[mod(iv,12)]}${iv>=12?"<sup>•</sup>":""}</span>`;
const THAATS=[
 ["Bilawal",[0,2,4,5,7,9,11],"Major","Alhaiya Bilawal, Durga"],["Kalyan",[0,2,4,6,7,9,11],"Lydian","Yaman, Bhupali"],["Khamaj",[0,2,4,5,7,9,10],"Mixolydian","Khamaj, Desh"],["Kafi",[0,2,3,5,7,9,10],"Dorian","Kafi, Bageshri"],["Asavari",[0,2,3,5,7,8,10],"Minor","Jaunpuri, Darbari"],
 ["Bhairavi",[0,1,3,5,7,8,10],"Phrygian","Bhairavi, Malkauns"],["Bhairav",[0,1,4,5,7,8,11],"","Bhairav, Ramkali"],["Purvi",[0,1,4,6,7,8,11],"","Puriya Dhanashree"],["Marwa",[0,1,4,6,7,9,11],"","Marwa, Puriya"],["Todi",[0,1,3,6,7,8,11],"","Miyan ki Todi"]];
const KIND={
 major:{t:"Major",thaat:"Bilawal thaat",line:"All seven swaras are <b>shuddha</b> (natural) in every major key. Only Sa moves.",ragas:[["Alhaiya Bilawal","also touches komal ni coming down"],["Durga","leaves out Ga and Ni"],["Bhupali","leaves out Ma and Ni","bhupali"]]},
 minor:{t:"Natural",thaat:"Asavari thaat",line:"<b>Ga, Dha and Ni are komal</b> in every natural minor key.",ragas:[["Jaunpuri","uses all seven"],["Darbari Kanada","slow, swaying ga and dha"],["Malkauns","leaves out Re and Pa","malkauns"]]},
 harm:{t:"Harmonic",thaat:"No thaat; same notes as raga Kirwani",line:"<b>Ga and Dha are komal</b>, and Ni is shuddha.",ragas:[["Kirwani","the same seven swaras"]]},
 mel:{t:"Melodic",thaat:"No thaat; same notes as raga Patdeep",line:"<b>Only Ga is komal.</b> Western music often comes down as natural minor.",ragas:[["Patdeep","the same seven swaras"]]}};
const PAT=[["Straight",i=>[i],7],["In 2s",i=>[i,i+1],6],["In 3s",i=>[i,i+1,i+2],5],["In 4s",i=>[i,i+1,i+2,i+3],4],["Skipping one",i=>[i,i+2],5],["Turning back",i=>[i,i+1,i,i+1,i+2],5]];
const X={pg:S.get("swPg","major"),min:S.get("swMin","minor"),root:null,deg:0,th:S.get("swTh",0),names:S.get("swNm","d"),tm:[]};
const stop=()=>{ X.tm.forEach(clearTimeout); X.tm=[]; document.querySelectorAll(".swc .lit").forEach(n=>n.classList.remove("lit")); document.querySelectorAll(".swc .pl.on").forEach(b=>{ b.classList.remove("on"); b.innerHTML=icon("playf",15); }); };
const run=(b,els,ivs,root)=>{ const was=b.classList.contains("on"); stop(); if(was) return; try{ window.stopPlayback&&stopPlayback(); }catch(e){} ctx(); b.classList.add("on"); b.innerHTML=icon("stop",15); const base=48+root-(root>7?12:0), dt=60000/(ex.tempo||80)/(ivs.length>16?2:1.25);
  ivs.forEach((iv,i)=>X.tm.push(setTimeout(()=>{ play(base+iv,0,.55); document.querySelectorAll(".swc .lit").forEach(n=>n.classList.remove("lit")); els(i).forEach(n=>n&&n.classList.add("lit")); },60+i*dt))); X.tm.push(setTimeout(stop,120+ivs.length*dt+300)); };
const pb=(label,fn)=>{ const b=h("button",{type:"button",class:"pl","aria-label":label,html:icon("playf",15)}); b.onclick=()=>fn(b); return b; };
const legend=()=>h("div",{class:"sw-leg",html:`<span>${dv(2)} shuddha</span><span>${dv(3)} komal</span><span>${dv(6)} tivra</span><span><i class="p1"></i>1st</span><span><i class="p3"></i>3rd and 5th</span>`});
/* the 12 swaras as fixed columns; on = {iv: text}, tri = the chord's swaras in order (1st, 3rd, 5th) */
/* ints = the scale whose numbers 1 to 8 stand over its swaras */
const head12=ints=>h("div",{class:"r hd",html:`<span class="k"><b>Key</b></span>`+ALL12.map(iv=>`<span class="c ${cls(iv)}"><em>${iv===12?8:ints.indexOf(iv)+1||""}</em>${dv(iv)}</span>`).join("")+`<span class="ch">Chord</span>`});
const row12=(label,sub,on,tri,chord,sel,go_)=>h("button",{type:"button",class:"r"+(sel?" on":""),"aria-pressed":String(sel),onclick:go_,html:`<span class="k"><b>${label}</b><small>${sub}</small></span>`+ALL12.map(iv=>{ const up=iv===12, j=tri.indexOf(iv%12), c=j<0?"":up?(j?"r3":"r1"):j?"p3":"p1", tx=on[iv%12]; return `<span class="c ${cls(iv)}">${tx?`<i class="${c}">${tx}</i>`:""}</span>`; }).join("")+`<span class="ch">${chord}</span>`});
const triad=(ints,d)=>[0,2,4].map(j=>ints[(d+j)%7]);
const ROM=["I","II","III","IV","V","VI","VII"], Q={maj:"",min:"m",dim:"°",aug:"+"};
const qual=t=>{ const a=mod(t[1]-t[0],12),b=mod(t[2]-t[0],12); return a===4&&b===7?"maj":a===3&&b===7?"min":a===3&&b===6?"dim":a===4&&b===8?"aug":null; };
const QN={maj:"major",min:"minor",dim:"diminished",aug:"augmented"};

/* one key in full: note over swara, up and down, ragas, swarawali */
function card(ints,notes,root,title,sub,ragas){ const wrap=h("div",{class:"sw-one"}); const all=ints.concat(12), nm=i=>nname(notes[i%7]);
  const tiles=h("div",{class:"sw-tiles"},...all.map((iv,i)=>h("button",{type:"button",class:"sw-tile "+cls(iv),"aria-label":nm(i)+", "+say(iv),onclick:()=>{ ctx(); play(48+root-(root>7?12:0)+iv); },html:`<b>${nm(i)}</b>${dv(iv)}<small>${SW[mod(iv,12)]}</small>`})));
  wrap.append(h("section",{class:"card"},h("div",{class:"sw-hd"},h("div",{},h("b",{text:title}),h("small",{text:sub})),h("button",{type:"button",class:"t2-t sw-neck",onclick:()=>{ ex.labels="sar"; store.set("labels","sar"); const id=(SCALES.find(s=>s.ints.join()===ints.join())||{}).id; go("scales",`explore:${root}:${id||"major"}:all`); },html:"<b>On the neck</b>"})),tiles,
    ...[["Aroh","going up",all],["Avroh","coming down",all.slice().reverse()]].map(([a,t,l])=>{ const ln=h("div",{class:"sw-l",html:l.map(iv=>dv(iv)).join("")}); return h("div",{class:"sw-row"},h("span",{class:"n"},h("b",{text:a}),h("small",{text:t})),ln,pb("Play "+a,b=>run(b,i=>[ln.children[i],tiles.children[all.indexOf(l[i])]],l,root))); })));
  if(!SCALES.some(s=>s.ints.join()===ints.join())) wrap.querySelector(".sw-neck").remove();
  wrap.append(T.lab("Chords in "+title,"take 1, skip, 3, skip, 5"),h("section",{class:"card sw-chs"},...ints.map((iv,d)=>{ const t=triad(ints,d), q=qual(t), n=[0,2,4].map(j=>nname(notes[(d+j)%7])); return h("button",{type:"button",class:"sw-ch",onclick:()=>{ ctx(); const b=48+root-(root>7?12:0); let last=-1; t.forEach((x,i)=>{ let m=x; while(m<last) m+=12; last=m; play(b+m,i*.03,.5); }); },html:`<b>${n[0]}${q?Q[q]:"*"}</b><span class="q">${q?QN[q]:"no common name"}</span><span class="d">${t.map(x=>dv(x)).join("")}</span><span class="nn">${n.map((x,i)=>`<i class="${i?"p3":"p1"}">${x}</i>`).join("")}</span>`}); })));
  wrap.append(T.lab("Ragas that use these swaras"),h("div",{class:"sw-rg"},...ragas.map(([n,d,id])=>h(id?"button":"div",{class:"sw-r",...(id?{type:"button",onclick:()=>go("raga",id)}:{}),html:`<b>${escH(n)}</b><small>${escH(d||"")}</small>${id?"<em>Open ›</em>":""}`}))));
  const sl=h("section",{class:"card sw-pat"}); const draw=()=>{ sl.innerHTML=""; PAT.forEach(([n,f,last])=>{ const up=[], dn=[]; for(let i=0;i<=last;i++) up.push(f(i)); up.forEach(g=>dn.push(g.map(x=>7-x))); const mk=g=>h("div",{class:"sw-gs"},...g.map(q=>h("span",{class:"g",html:q.map(d=>X.names==="n"?`<span class="sw">${nm(d)}</span>`:X.names==="s"?swn(all[d],true):dv(all[d])).join("")}))); const a=mk(up), b2=mk(dn);
      sl.append(h("div",{class:"sw-p"},h("div",{class:"sw-pt"},h("b",{text:n}),pb("Play "+n,b=>{ const els=[...a.querySelectorAll(".sw"),...b2.querySelectorAll(".sw")]; run(b,i=>[els[i]],up.flat().concat(dn.flat()).map(d=>all[d]),root); })),a,b2)); }); };
  const sg=h("div"); const sgd=()=>{ sg.innerHTML=""; sg.append(seg([["d","सा रे ग"],["s","S R G"],["n","C D E"]],X.names,v=>{ X.names=v; S.set("swNm",v); sgd(); draw(); })); }; sgd(); draw(); wrap.append(T.lab("Swarawali in "+title,"up, then down"),sg,sl); return wrap; }

function mount(box,o={}){ X.root=X.root==null?ex.root:X.root; const pg=o.page||X.pg; box.classList.add("swc","t2");
  const draw=()=>{ stop(); const y=scrollY; box.innerHTML=""; const P=o.page||X.pg; if(!o.page) box.append(seg([["major","Major"],["minor","Minor"],["thaat","Thaats"]],P,v=>{ X.pg=v; S.set("swPg",v); draw(); }));
    if(P==="thaat"){ const t=h("div",{class:"sw-tb th"},head12(THAATS[X.th][1])); t.querySelector(".hd .k b").textContent="Thaat"; THAATS.forEach(([n,ints,w],i)=>{ const on={}; ints.forEach(iv=>on[iv]=DV[iv]); const tr=triad(ints,0), q=qual(tr); t.append(row12(n,w,on,tr,cap(X.root)+(q?Q[q]:""),i===X.th,()=>{ X.th=i; S.set("swTh",i); draw(); })); });
      box.append(legend(),t); const c=THAATS[X.th], r=X.root; if(o.brief) box.append(full(P)); else box.append(one=card(c[1],spell(r,c[1]),r,c[0]+" thaat",`Sa = ${cap(r)} · ${INDIAN_SCALE[r]}`,c[3].split(", ").map(n=>{ const id=Object.keys(RAGAS).find(k=>RAGAS[k].name===n); return [n,id?RAGAS[id].time:"",id]; }))); return; }
    const id=P==="major"?"major":X.min, K=KIND[id]; if(P==="minor") box.append(h("div",{class:"sw-sub"},T.grid(3,["minor","harm","mel"].map(k=>T.tile(KIND[k].t,null,{on:k===id,go:()=>{ X.min=k; S.set("swMin",k); draw(); }})))));
    const ints=SCALES.find(s=>s.id===id).ints; box.append(h("div",{class:"sw-say",html:K.line}),legend());
    const tri=triad(ints,X.deg), q=qual(tri), t=h("div",{class:"sw-tb"},head12(ints));
    KEYNAMES.forEach((_,r)=>{ const I=scaleInfo(r,id), on={}; I.notes.forEach((n,i)=>on[ints[i]]=nname(n)); t.append(row12(nname(I.notes[0])+(P==="minor"?"m":""),INDIAN_SCALE[r],on,tri,nname(I.notes[X.deg])+(q?Q[q]:""),r===X.root,()=>{ X.root=r; draw(); })); });
    box.append(h("div",{class:"sw-cp"},h("span",{text:"Chord built on"}),h("div",{class:"sw-dg"},...ints.map((iv,i)=>h("button",{type:"button","aria-pressed":String(i===X.deg),"aria-label":"Chord on "+say(iv),onclick:()=>{ X.deg=i; draw(); },html:dv(iv)})))));
    box.append(t);
    if(o.brief){ box.append(full(P)); return; }
    const I=scaleInfo(X.root,id); box.append(one=card(ints,I.notes,X.root,nname(I.notes[0])+" "+(P==="major"?"major":K.t.toLowerCase()+" minor"),`${K.thaat} · ${INDIAN_SCALE[X.root]}`,K.ragas)); };
  let one=null; const show=()=>{}; draw(); }
const full=P=>btn("Aroh, avroh, ragas and swarawali",{full:true,icon:"chev",on:()=>{ X.pg=P; S.set("swPg",P); go("scales","swar"); }});
/* the same chart inside the Guide (after the matching section starts) and in the lessons about scales and sargam */
const TITLE={major:"Every major key with its swaras",minor:"Every minor key with its swaras",thaat:"The ten thaats, swara by swara"};
function guide(){ [["g-sc-major","major"],["g-sc-minor","minor"],["g-ind-thaat","thaat"]].forEach(([id,page])=>{ const at=document.getElementById(id); if(!at||at._sw) return; at._sw=true; let p=at.nextElementSibling; const bx=h("div"); const w=h("div",{class:"sw-in"},h("b",{class:"sw-int",text:TITLE[page]}),bx); (p&&p.tagName==="P"?p:at).after(w); mount(bx,{page,brief:true}); }); }
const LES={"4-3":"major","4-6":"major","4-7":"minor","4-11":"thaat","8-6":"thaat","bx-8":"thaat"};
function lesson(area,id){ const page=LES[id]; if(!page) return; const bx=h("div"); area.appendChild(h("section",{class:"card sw-in"},h("b",{class:"sw-int",text:TITLE[page]}),bx)); mount(bx,{page,brief:true}); }
const cap=r=>KEYNAMES[r].split("/")[0];
const spell=(r,ints)=>{ const b=scaleInfo(r,"major").notes; return ints.map((iv,i)=>({letter:b[i].letter,acc:mod(mod(r+iv,12)-NATPC[b[i].letter]+6,12)-6,pc:mod(r+iv,12),iv})); };
window.SwarChart={mount,guide,lesson,stop,X};
})();
