/* Full-colour illustrations of each instrument (original, generic designs; no brand shapes or logos).
   Guitar.art(id, {w,h,rotate}) returns an <svg> string. viewBox 0 0 120 320, headstock at the top. */
(function(){
"use strict";
let uid=0;
const strings=(n, x0a, x0b, x1a, x1b, y0, y1, col="#e6dfd0")=>{ let s=""; for(let i=0;i<n;i++){ const t=n===1?0.5:i/(n-1); const xa=x0a+(x0b-x0a)*t, xb=x1a+(x1b-x1a)*t; s+=`<line x1="${xa.toFixed(2)}" y1="${y0}" x2="${xb.toFixed(2)}" y2="${y1}" stroke="${col}" stroke-width="${(0.45+(n-1-i)*0.09).toFixed(2)}" opacity=".95"/>`; } return s; };
function neck(x,w,y0,y1,frets=14,fb="#3a2316",inlay="#efe6d2", binding=null){ let s=`<rect x="${x}" y="${y0}" width="${w}" height="${y1-y0}" fill="${fb}"/>`; if(binding) s+=`<rect x="${x}" y="${y0}" width="${w}" height="${y1-y0}" fill="none" stroke="${binding}" stroke-width=".8"/>`;
  let y=y0, L=(y1-y0)*1.9, pos=[]; for(let f=1;f<=frets;f++){ const ny=y0+L*(1-Math.pow(2,-f/12)); if(ny>y1) break; pos.push(ny); s+=`<line x1="${x}" y1="${ny.toFixed(1)}" x2="${x+w}" y2="${ny.toFixed(1)}" stroke="#c9c3b6" stroke-width=".7"/>`; }
  [3,5,7,9,12].forEach(f=>{ if(pos[f-1]&&pos[f-2]){ const cy=(pos[f-1]+pos[f-2])/2; if(f===12){ s+=`<circle cx="${x+w*0.3}" cy="${cy}" r="1.3" fill="${inlay}"/><circle cx="${x+w*0.7}" cy="${cy}" r="1.3" fill="${inlay}"/>`; } else s+=`<circle cx="${x+w/2}" cy="${cy}" r="1.4" fill="${inlay}"/>`; } });
  return s; }
const tuner=(x,y,side)=>`<rect x="${side<0?x-7:x}" y="${y-1.6}" width="7" height="3.2" rx="1" fill="#cfd3d8"/><circle cx="${x+side*8.5}" cy="${y}" r="3" fill="#e7eaee" stroke="#8a9099" stroke-width=".6"/>`;
const knob=(x,y,r=3.6,c="#d8b25a")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.45)" stroke-width=".6"/><circle cx="${x-r*0.3}" cy="${y-r*0.3}" r="${r*0.35}" fill="rgba(255,255,255,.5)"/>`;
const shine=(id)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>`;

const ACOUSTIC_BODY="M60 158 C 30 158 18 170 20 192 C 22 210 32 214 30 228 C 28 242 6 250 8 278 C 10 302 34 314 60 314 C 86 314 110 302 112 278 C 114 250 92 242 90 228 C 88 214 98 210 100 192 C 102 170 90 158 60 158 Z";
const CLASSICAL_BODY="M60 160 C 34 160 24 172 26 192 C 28 208 36 214 34 228 C 32 242 14 252 16 278 C 18 300 38 312 60 312 C 82 312 102 300 104 278 C 106 252 88 242 86 228 C 84 214 92 208 94 192 C 96 172 86 160 60 160 Z";
const DOUBLECUT="M44 176 C 40 160 30 146 22 150 C 14 154 18 176 22 190 C 26 204 20 214 14 232 C 6 256 10 290 30 304 C 46 314 74 314 90 304 C 108 292 114 262 104 238 C 98 222 94 212 98 198 C 102 184 106 166 100 160 C 94 154 84 164 78 176 C 72 186 48 186 44 176 Z";
const SINGLECUT="M50 168 C 40 162 26 166 22 182 C 18 198 26 212 22 228 C 16 248 8 270 18 292 C 28 310 50 316 64 314 C 84 312 104 300 106 276 C 108 254 96 240 98 222 C 100 206 106 194 102 184 C 98 176 90 180 86 188 C 82 194 74 190 72 180 C 70 170 60 166 50 168 Z";
const HOLLOW="M60 156 C 32 156 18 170 20 194 C 22 212 30 218 26 232 C 20 252 6 264 10 286 C 14 306 36 316 60 316 C 84 316 106 306 110 286 C 114 264 100 252 94 232 C 90 218 98 212 100 194 C 102 170 88 156 60 156 Z";
const BASSBODY="M46 188 C 42 172 30 154 20 158 C 12 162 16 182 20 196 C 24 210 18 222 12 240 C 4 264 10 294 30 306 C 46 315 74 315 90 306 C 108 294 114 266 104 242 C 98 228 96 218 100 204 C 104 190 110 168 104 162 C 98 156 86 168 80 184 C 76 194 50 196 46 188 Z";

function art(id, o={}){ const p="ga"+(++uid); let d="", defs=shine(p+"sh");
  if(id==="acoustic"||id==="twelve"){
    defs+=`<radialGradient id="${p}b" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#F2C780"/><stop offset=".55" stop-color="#D08A3C"/><stop offset=".85" stop-color="#6B3415"/><stop offset="1" stop-color="#2E160A"/></radialGradient>`;
    const tw=id==="twelve";
    d+=`<path d="${ACOUSTIC_BODY}" fill="url(#${p}b)" stroke="#F3E6CF" stroke-width="1.6"/>`;
    d+=`<path d="M72 196 C 86 200 92 216 86 234 C 80 244 70 238 70 228 C 70 218 74 214 72 196 Z" fill="#2a160b" opacity=".85"/>`;
    d+=`<circle cx="60" cy="214" r="15" fill="#140c07"/><circle cx="60" cy="214" r="17.5" fill="none" stroke="#f3e6cf" stroke-width="1"/><circle cx="60" cy="214" r="20" fill="none" stroke="#2a1a10" stroke-width="1.4"/><circle cx="60" cy="214" r="21.6" fill="none" stroke="#f3e6cf" stroke-width=".6"/>`;
    d+=`<rect x="40" y="266" width="40" height="7" rx="3.5" fill="#1d120b"/><rect x="45" y="267.5" width="30" height="1.4" rx=".7" fill="#efe6d2"/>`;
    d+=neck(53,14,26,166,14);
    d+= tw? `<path d="M50 27 L46 -2 Q60 -6 74 -2 L70 27 Z" fill="#20140c"/>`+[0,1,2,3,4,5].map(i=>tuner(46,2+i*4.2,-1)+tuner(74,2+i*4.2,1)).join("") : `<path d="M51 27 L47 4 Q60 0 73 4 L69 27 Z" fill="#20140c"/>`+[0,1,2].map(i=>tuner(47,9+i*6,-1)+tuner(73,9+i*6,1)).join("");
    d+=`<rect x="52.5" y="25" width="15" height="2" fill="#f4efe4"/>`;
    d+= tw? strings(12,53.8,66.2,51.5,68.5,26,268).replace(/stroke-width="([\d.]+)"/g,(m,w)=>`stroke-width="${(+w*0.45).toFixed(2)}"`) : strings(6,54.5,65.5,52,68,26,268);
  }
  else if(id==="classical"){
    defs+=`<linearGradient id="${p}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4DDAE"/><stop offset="1" stop-color="#D9AE6E"/></linearGradient>`;
    d+=`<path d="${CLASSICAL_BODY}" fill="url(#${p}b)" stroke="#5a3218" stroke-width="2.4"/>`;
    d+=`<circle cx="60" cy="214" r="13" fill="#140c07"/>`+Array.from({length:28},(_,i)=>{ const a=i/28*Math.PI*2; return `<rect x="${(60+18*Math.cos(a)-1.4).toFixed(1)}" y="${(214+18*Math.sin(a)-1.4).toFixed(1)}" width="2.8" height="2.8" fill="${["#2f6b4f","#b3402e","#e6c27a","#2b2b2b"][i%4]}"/>`; }).join("")+`<circle cx="60" cy="214" r="15.5" fill="none" stroke="#5a3218" stroke-width=".8"/><circle cx="60" cy="214" r="20.5" fill="none" stroke="#5a3218" stroke-width=".8"/>`;
    d+=`<rect x="40" y="264" width="40" height="9" rx="2" fill="#4a2a16"/><rect x="44" y="265.5" width="32" height="1.6" fill="#efe6d2"/>`;
    d+=neck(52,16,28,168,12,"#2b1a10","#2b1a10");
    d+=`<path d="M50 29 L49 2 L71 2 L70 29 Z" fill="#5a3218"/><rect x="53" y="6" width="3.6" height="19" rx="1.8" fill="#1a0f08"/><rect x="63.4" y="6" width="3.6" height="19" rx="1.8" fill="#1a0f08"/>`+[0,1,2].map(i=>`<circle cx="46" cy="${9+i*6}" r="2.6" fill="#f0eadc" stroke="#999" stroke-width=".5"/><circle cx="74" cy="${9+i*6}" r="2.6" fill="#f0eadc" stroke="#999" stroke-width=".5"/>`).join("");
    d+=`<rect x="51.5" y="27" width="17" height="2" fill="#f4efe4"/>`+strings(6,54,66,52.5,67.5,28,266,"#f1ead8");
  }
  else if(id==="electric_sc"){
    defs+=`<linearGradient id="${p}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F06A5F"/><stop offset=".6" stop-color="#C2271E"/><stop offset="1" stop-color="#6E0F0B"/></linearGradient>`;
    d+=`<path d="${DOUBLECUT}" fill="url(#${p}b)"/>`;
    d+=`<path d="M48 182 C 40 190 30 196 30 214 C 30 236 26 254 34 270 C 42 282 70 284 80 274 C 92 262 86 240 82 226 C 78 212 84 196 74 186 C 66 180 54 178 48 182 Z" fill="#f7f4ee" stroke="#cfcac0" stroke-width=".6"/>`;
    [212,234,256].forEach((y,i)=>{ d+=`<rect x="47" y="${y-4}" width="26" height="8" rx="4" fill="#f4f1ea" stroke="#bdb8ae" stroke-width=".7" transform="rotate(${i===2?-8:0} 60 ${y})"/>`+[0,1,2,3,4,5].map(k=>`<circle cx="${50.5+k*3.8}" cy="${y}" r=".9" fill="#7b7f87" transform="rotate(${i===2?-8:0} 60 ${y})"/>`).join(""); });
    d+=`<rect x="46" y="272" width="28" height="6" rx="1.5" fill="#c9ced6" stroke="#8a9099" stroke-width=".5"/>`+knob(78,266,3.4,"#f2efe8")+knob(84,276,3.4,"#f2efe8")+knob(86,288,3.4,"#f2efe8");
    d+=neck(53,14,28,184,21,"#E7B978","#2b2b2b");
    d+=`<path d="M53 30 L50 3 Q55 -2 64 0 Q74 3 72 12 Q68 16 68 22 L67 30 Z" fill="#E7B978"/>`+[0,1,2,3,4,5].map(i=>tuner(51,4+i*4.4,-1)).join("");
    d+=`<rect x="52.5" y="28" width="15" height="2" fill="#f4efe4"/>`+strings(6,54.5,65.5,53,67,29,275);
  }
  else if(id==="electric_hb"){
    defs+=`<linearGradient id="${p}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7D774"/><stop offset=".5" stop-color="#D99A2B"/><stop offset="1" stop-color="#7A4410"/></linearGradient>`;
    d+=`<path d="${SINGLECUT}" fill="#3a1e0e"/><path d="${SINGLECUT}" fill="url(#${p}b)" transform="translate(60 240) scale(.965) translate(-60 -240)" stroke="#f3e6cf" stroke-width="1.2"/>`;
    d+=`<path d="M70 196 C 80 204 84 222 80 238 L 70 236 Z" fill="#1a1a1a" opacity=".85"/>`;
    [214,246].forEach(y=>{ d+=`<rect x="46" y="${y-6}" width="28" height="12" rx="2" fill="#151515" stroke="#e8e0cc" stroke-width=".8"/>`+[0,1,2,3,4,5].map(k=>`<circle cx="${50+k*4}" cy="${y-2.4}" r=".9" fill="#c9ced6"/><circle cx="${50+k*4}" cy="${y+2.4}" r=".9" fill="#c9ced6"/>`).join(""); });
    d+=`<rect x="45" y="262" width="30" height="4" rx="1.5" fill="#c9ced6"/><rect x="44" y="276" width="32" height="5" rx="2" fill="#c9ced6"/>`+knob(84,262)+knob(92,276)+knob(80,282)+knob(90,294)+`<circle cx="34" cy="186" r="2.2" fill="#e8e0cc"/>`;
    d+=neck(53,14,28,182,20,"#2b1a10","#efe6d2","#f3e6cf");
    d+=`<path d="M51 30 L46 4 Q53 0 60 3 Q67 0 74 4 L69 30 Z" fill="#141414" stroke="#f3e6cf" stroke-width=".6"/>`+[0,1,2].map(i=>tuner(47,10+i*6,-1)+tuner(73,10+i*6,1)).join("");
    d+=`<rect x="52.5" y="28" width="15" height="2" fill="#f4efe4"/>`+strings(6,54.5,65.5,53,67,29,278);
  }
  else if(id==="hollow"){
    defs+=`<radialGradient id="${p}b" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#F7B54A"/><stop offset=".6" stop-color="#C4661C"/><stop offset=".9" stop-color="#5A240A"/><stop offset="1" stop-color="#2a1205"/></radialGradient>`;
    d+=`<path d="${HOLLOW}" fill="url(#${p}b)" stroke="#f3e6cf" stroke-width="1.8"/>`;
    d+=`<path d="M30 230 c 6 8 6 20 0 30 c 6 4 10 10 6 16" fill="none" stroke="#1a0c05" stroke-width="3" stroke-linecap="round"/><path d="M90 230 c -6 8 -6 20 0 30 c -6 4 -10 10 -6 16" fill="none" stroke="#1a0c05" stroke-width="3" stroke-linecap="round"/>`;
    [206,240].forEach(y=>{ d+=`<rect x="46" y="${y-6}" width="28" height="12" rx="2" fill="#f0ead8" stroke="#b9b29f" stroke-width=".7"/>`+[0,1,2,3,4,5].map(k=>`<circle cx="${50+k*4}" cy="${y}" r=".9" fill="#888"/>`).join(""); });
    d+=`<path d="M74 186 L 92 214 L 86 222 L 72 200 Z" fill="#2b1a10" opacity=".8"/><rect x="44" y="262" width="32" height="4" rx="1.5" fill="#2b1a10"/><path d="M50 292 L70 292 L66 314 L54 314 Z" fill="#d8b25a"/>`+knob(88,282,3.4)+knob(94,294,3.4);
    d+=neck(53,14,26,170,18,"#2b1a10","#efe6d2","#f3e6cf");
    d+=`<path d="M50 28 L45 2 Q60 -3 75 2 L70 28 Z" fill="#1a0f08" stroke="#f3e6cf" stroke-width=".6"/>`+[0,1,2].map(i=>tuner(46,8+i*6,-1)+tuner(74,8+i*6,1)).join("");
    d+=`<rect x="52.5" y="26" width="15" height="2" fill="#f4efe4"/>`+strings(6,54.5,65.5,53,67,27,300);
  }
  else if(id==="bass4"||id==="bass5"){
    const five=id==="bass5"; const n=five?5:4;
    defs+= five? `<linearGradient id="${p}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D99A5B"/><stop offset=".55" stop-color="#A9622B"/><stop offset="1" stop-color="#5A2E10"/></linearGradient>`
               : `<linearGradient id="${p}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5E9BE0"/><stop offset=".6" stop-color="#2A5FA8"/><stop offset="1" stop-color="#14325E"/></linearGradient>`;
    d+=`<path d="${BASSBODY}" fill="url(#${p}b)"/>`;
    if(!five) d+=`<path d="M50 196 C 40 204 30 212 30 230 C 30 250 28 266 36 280 C 46 292 72 292 82 282 C 92 270 86 248 82 234 C 78 220 84 204 72 196 C 64 190 56 190 50 196 Z" fill="#f4f1ea" opacity=".95"/>`;
    d+=`<rect x="44" y="226" width="14" height="8" rx="3" fill="#151515" transform="rotate(-6 51 230)"/><rect x="60" y="232" width="14" height="8" rx="3" fill="#151515" transform="rotate(-6 67 236)"/><rect x="46" y="260" width="28" height="8" rx="3" fill="#151515"/>`;
    d+=`<rect x="44" y="280" width="32" height="8" rx="1.5" fill="#c9ced6" stroke="#8a9099" stroke-width=".5"/>`+knob(84,272,3.6,"#d9dde3")+knob(88,284,3.6,"#d9dde3")+(five?knob(92,296,3.6,"#d9dde3"):"");
    d+=neck(five?52:53,five?16:14,24,196,20,"#2b1a10");
    d+=`<path d="M53 26 L50 -6 Q56 -10 66 -8 Q76 -4 73 6 Q70 12 69 18 L67 26 Z" fill="${five?"#A9622B":"#E7B978"}"/>`+Array.from({length:n},(_,i)=>`<rect x="40" y="${-5+i*6.2}" width="11" height="3.6" rx="1.2" fill="#cfd3d8"/><path d="M34 ${-6.5+i*6.2} h7 v6 h-7 z" fill="#e7eaee" stroke="#8a9099" stroke-width=".5"/>`).join("");
    d+=`<rect x="${five?51.5:52.5}" y="24" width="${five?17:15}" height="2" fill="#f4efe4"/>`+strings(n, five?54.3:55, five?65.7:65, five?52:53.2, five?68:66.8, 25, 284, "#d7d0c2").replace(/stroke-width="([\d.]+)"/g,(m,w)=>`stroke-width="${(+w*1.7).toFixed(2)}"`);
  }
  const W=o.w||60, H=o.h||160; const rot=o.rotate||0;
  return `<svg viewBox="0 -12 120 334" width="${W}" height="${H}" aria-hidden="true" style="overflow:visible"><defs>${defs}</defs><g transform="rotate(${rot} 60 160)">${d}</g></svg>`;
}
Guitar.art=art;
// use the illustrations everywhere the instrument is shown
Guitar.instSVG=(id,on,w,hh)=>art(id,{w:w||30, h:hh||80});
})();

/* instrument chooser sheet (Today's corner button, the rig, settings) */
(function(){
const {h, icon, btn, sheet, go, h2row} = App;
Guitar.pickSheet=function(onChange){
  sheet((sh, close)=>{
    const draw=()=>{ sh.innerHTML=""; const d=Guitar.def;
      sh.appendChild(h("div",{class:"instpreview"}, h("div",{class:"ip-art", html:Guitar.art(Guitar.id,{w:56,h:146,rotate:18})}), h("div",{class:"stack", style:"gap:4px"}, h("span",{class:"kick", text:"Your instrument"}), h("b",{style:"font-size:22px", text:d.name}), h("span",{class:"small muted", text:d.sub+(d.pick? " · "+Guitar.pickpos+" pickup" : d.bass? " · "+Guitar.BSTYLE[Guitar.bstyle][0].toLowerCase() : "")}), h("div",{class:"row2", style:"margin-top:6px"}, btn("Hear it",{pri:true, sm:true, icon:"playf", on:async()=>{ await Guitar.load(); Guitar.riff(); }}), btn("My rig",{sm:true, icon:"bolt", on:()=>{ close(); go("rig"); }})))));
      sh.appendChild(Guitar.instPicker(k=>{ const was=Inst.isBass(); Guitar.set({inst:k}); if(was===Inst.isBass()){ draw(); onChange&&onChange(); Guitar.load().then(()=>Guitar.riff()); } else close(); }));
      sh.appendChild(Guitar.instOptions(()=>{ draw(); onChange&&onChange(); }));
      sh.appendChild(btn("Learn: guitar types and pickups",{icon:"book", on:()=>{ close(); go("guide","g-tg-pickups"); }})); };
    draw();
  },{label:"Choose your instrument"});
};
/* Today: picture of your instrument in the top-right corner */
const td=App.screens.today; const tb=td.build;
td.build=function(b,p,el){ tb.call(this,b,p,el); const act=el.querySelector(".shead .act"); if(!act) return;
  const bt=h("button",{type:"button", class:"instbadge", "aria-label":`Your instrument: ${Guitar.def.name}, ${Guitar.def.sub}. Tap to change.`, html:Guitar.art(Guitar.id,{w:26,h:70,rotate:32}), onclick:()=>Guitar.pickSheet(()=>{ const i=act.querySelector(".instbadge"); if(i) i.innerHTML=Guitar.art(Guitar.id,{w:26,h:70,rotate:32}); })});
  act.appendChild(bt); };
document.addEventListener("guitarchange",()=>{ document.querySelectorAll(".instbadge").forEach(i=>i.innerHTML=Guitar.art(Guitar.id,{w:26,h:70,rotate:32})); });
})();
