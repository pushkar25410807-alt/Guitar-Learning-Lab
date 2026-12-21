/* Settings in sections: the long Settings page becomes a short list; each section opens its own page.
   It only regroups the cards the other parts of the app put on Settings, so every setting stays where it was built. */
(function(){
const {h} = App;
const GROUPS=[
  {id:"profile", ic:"people", tint:"#5b95f5", name:"Profile & backup", sub:"Users, backup and move to a new phone", cards:["Users","Backup and move to another device"]},
  {id:"instrument", ic:"tuner", tint:"#f2b24d", name:"My instrument", sub:"Instrument, tuning and how it sounds", cards:["My instrument"]},
  {id:"sound", ic:"bell", tint:"#4fa391", name:"Sound & practice", sub:"Sound check, microphone timing, daily reminder", cards:["Sound check","Microphone timing","Daily practice reminder"]},
  {id:"look", ic:"drop", tint:"#a78bfa", name:"Look & feel", sub:"Startup, header and menu size", cards:["Startup","Header logo","Header texture","Header guitar","Menu size"]},
  {id:"lessons", ic:"camera", tint:"#ef6a4a", name:"Lesson videos", sub:"Teacher, studio room, lights, offline lessons", cards:["Lesson videos","Lesson teacher","Offline lessons","Studio room"]},
  {id:"claude", ic:"spark", tint:"#d46be0", name:"Claude teacher", sub:"Ask, song lookup, reading sheet music", cards:["Claude"]},
  {id:"about", ic:"book", tint:"#8a8d92", name:"About & install", sub:"Install on iPhone, version", cards:["Install on iPhone","About"]}
];
let open=null;   // the section showing, until you leave Settings
document.addEventListener("screen", e=>{ if(e.detail!=="settings") open=null; });
const title=c=>{ const t=c.querySelector("h2,.h2"); return t? t.textContent.trim() : ""; };
const st=App.screens.settings, sb=st.build;
st.build=function(b,p,el){ sb.call(this,b,p,el);
  try{
    const cards=[...b.children].filter(c=>c.classList && c.classList.contains("card"));
    const groups=GROUPS.map(g=>({...g, els:[]})), more={id:"more", ic:"grid", tint:"#8a8d92", name:"More", sub:"", els:[]};
    cards.forEach(c=>{ const t=title(c), g=groups.find(g=>g.cards.some(n=>t===n || t.startsWith(n))); (g||more).els.push(c); });
    if(more.els.length){ more.sub=more.els.map(title).filter(Boolean).join(", "); groups.push(more); }
    const shown=groups.filter(g=>g.els.length);
    const list=h("section",{class:"card sg-list", role:"list"});
    shown.forEach(g=>{ const row=h("button",{type:"button", class:"sg-row", role:"listitem", onclick:()=>{ open=g.id; paint(); window.scrollTo(0,0); }},
        h("span",{class:"sg-ic", "aria-hidden":"true", style:`background:${g.tint}`, html:App.icon(g.ic,18,2.2)}),
        h("span",{class:"sg-t"}, h("b",{text:g.name}), h("span",{text:g.sub})),
        h("span",{class:"sg-chev", "aria-hidden":"true", text:"›"}));
      row.setAttribute("aria-label", `${g.name}: ${g.sub}`); list.appendChild(row); });
    const nav=h("div",{class:"sg-nav"}, h("button",{type:"button", class:"sg-back", onclick:()=>{ open=null; paint(); window.scrollTo(0,0); }, text:"‹ Settings"}), h("b",{class:"sg-title"}), h("span",{class:"sg-sp"}));
    b.prepend(nav); b.prepend(list);
    function paint(){ const g=shown.find(x=>x.id===open);
      list.hidden=!!g; nav.hidden=!g; if(g) nav.querySelector(".sg-title").textContent=g.name;
      cards.forEach(c=>{ c.hidden= !g || !g.els.includes(c); }); }
    paint();
  }catch(err){ console.warn("settings sections skipped", err); }
};
})();
