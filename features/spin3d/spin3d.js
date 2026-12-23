/* Turning 3D guitar in the header (optional feature, see feature.json).
   The guitar in the header's soundhole becomes a 3D model that turns slowly on its vertical axis, one turn every
   10 seconds, with a very slight tilt. Each model is built from the app's own drawing of that guitar: the drawing is
   the front, the back is the guitar's own colour (wood grain and a centre seam on acoustics, a wooden neck back), and
   the body has real depth (deep for acoustics, slim for electrics). The guitar's name stays curved round the top.
   It pauses when the app is in the background or reduced motion is on, and Settings > Header guitar can switch it
   back to the still picture. If 3D is not available, the still picture stays. Uses the 3D engine the lessons load.
   Removing this folder (and its name from features/enabled.json) brings back the still picture. */
(function(){
"use strict";
const {S, h} = App;
const PERIOD=10;   // seconds per turn
const ON=()=>S.get("hdrSpin", true);
const reduce=()=>document.documentElement.dataset.motion==="reduce" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
let THREE=null, R=null, scene=null, cam=null, cv=null, cur=null, curId="", models={}, raf=0, last=0, failed=false, t0=performance.now();

async function boot(){ if(R||failed) return !!R;
  try{ THREE=await import(new URL("features/lesson-player/three.module.min.js", location.href).href);
    cv=document.createElement("canvas"); cv.className="hx-spin";
    R=new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true}); R.setPixelRatio(Math.min(3, devicePixelRatio||1)); R.setSize(70,70,false); R.outputColorSpace=THREE.SRGBColorSpace;
    scene=new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff4e6,0x30343c,1.5));
    const k=new THREE.DirectionalLight(0xffffff,2.2); k.position.set(1.5,2,3); scene.add(k); const rim=new THREE.DirectionalLight(0xffd9a0,1.2); rim.position.set(-2,1,-2); scene.add(rim);
    cam=new THREE.PerspectiveCamera(22,1,.1,20); cam.position.set(0,-0.02,2.55); cam.lookAt(0,-0.02,0);
    return true; }catch(e){ failed=true; THREE=null; return false; } }
async function model(id, sharp=1){
    const PW=240, PH=640, svg=Guitar.art(id,{w:PW,h:PH});
    const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')); await img.decode();
    const c=document.createElement('canvas'); c.width=PW; c.height=PH; const g=c.getContext('2d'); g.drawImage(img,0,0,PW,PH);
    const d=g.getImageData(0,0,PW,PH).data; const A=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&d[(y*PW+x)*4+3]>40;
    const M=new Uint8Array(PW*PH); for(let y=0;y<PH;y++) for(let x=0;x<PW;x++){ let on=0; for(let dy=-2;dy<=2&&!on;dy++) for(let dx=-2;dx<=2;dx++) if(A(x+dx,y+dy)){on=1;break;} M[y*PW+x]=on; }
    const trace=mask=>{ const at=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&mask[y*PW+x]; let sx=-1,sy=-1; for(let y=PH-1;y>=0&&sx<0;y--) for(let x=0;x<PW;x++) if(at(x,y)){sx=x;sy=y;break;}
      const D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]; const pts=[]; let x=sx,y=sy,dir=0,n=0;
      do{ pts.push([x,y]); let f=false; for(let k=0;k<8;k++){ const nd=(dir+6+k)%8, nx=x+D[nd][0], ny=y+D[nd][1]; if(at(nx,ny)){x=nx;y=ny;dir=nd;f=true;break;} } if(!f) break; n++; }while((x!==sx||y!==sy)&&n<20000);
      const dp=(p,eps)=>{ if(p.length<3) return p; let i0=0,dm=0; const a=p[0],b=p[p.length-1]; for(let i=1;i<p.length-1;i++){ const q=p[i]; const dd=Math.abs((b[1]-a[1])*q[0]-(b[0]-a[0])*q[1]+b[0]*a[1]-b[1]*a[0])/(Math.hypot(b[1]-a[1],b[0]-a[0])||1); if(dd>dm){dm=dd;i0=i;} } return dm>eps? dp(p.slice(0,i0+1),eps).slice(0,-1).concat(dp(p.slice(i0),eps)) : [a,b]; };
      return dp(pts,0.8); };
    const shape=pts=>{ const s=new THREE.Shape(); pts.forEach(([x,y],i)=>i? s.lineTo(x,PH-y) : s.moveTo(x,PH-y)); return s; };
    const outline=trace(M); let maxW=0; const rw=[]; for(let y=0;y<PH;y++){ let a=-1,b=-1; for(let x=0;x<PW;x++) if(M[y*PW+x]){ if(a<0)a=x; b=x; } rw[y]=a<0?0:b-a; maxW=Math.max(maxW,rw[y]); }
    let yb=PH; for(let y=0;y<PH;y++) if(rw[y]>maxW*0.42){ yb=y; break; } const MB=new Uint8Array(PW*PH); for(let y=yb;y<PH;y++) for(let x=0;x<PW;x++) MB[y*PW+x]=M[y*PW+x];
    const bodyPts=trace(MB);
    let r=0,gg=0,bb=0,k=0; for(let y=yb;y<PH;y+=3) for(let x=0;x<PW;x+=3){ const i=(y*PW+x)*4; if(d[i+3]>200){ r+=d[i]; gg+=d[i+1]; bb+=d[i+2]; k++; } }
    const body=new THREE.Color(r/k/255, gg/k/255, bb/k/255);
    const acoustic=/acoustic|classical|twelve/.test(id), hollow=id==='hollow', bass=/bass/.test(id);
    // the back: the guitar's own colour, darker, with a wood grain on acoustics and a centre seam
    const bc=document.createElement('canvas'); bc.width=PW; bc.height=PH; const b2=bc.getContext('2d');
    const back= body.clone().multiplyScalar(acoustic||hollow? 0.5 : 0.62);
    b2.fillStyle='#'+back.getHexString(); b2.fillRect(0,0,PW,PH);
    if(acoustic||hollow){ for(let x=0;x<PW;x+=2){ b2.fillStyle=`rgba(40,20,5,${0.05+0.08*Math.abs(Math.sin(x*0.21))})`; b2.fillRect(x,0,1,PH);} b2.fillStyle='rgba(240,220,180,.5)'; b2.fillRect(PW/2-1,yb,2,PH-yb); }
    b2.fillStyle='#5a3a20'; b2.fillRect(PW/2-PW*0.06,0,PW*0.12,yb+20);   // back of the neck
    b2.globalCompositeOperation='destination-in'; b2.drawImage(c,0,0);
    let cf=c; if(sharp>1){ cf=document.createElement('canvas'); cf.width=PW*sharp; cf.height=PH*sharp; const i2=new Image(); i2.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Guitar.art(id,{w:PW*sharp,h:PH*sharp}).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')); await i2.decode(); cf.getContext('2d').drawImage(i2,0,0,cf.width,cf.height); }
    const tf=new THREE.CanvasTexture(cf), tb=new THREE.CanvasTexture(bc); [tf,tb].forEach(t=>{ t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; });
    const side=new THREE.MeshStandardMaterial({color:body.clone().multiplyScalar(0.55), roughness:.4});
    const neckD=10, bodyD= acoustic? 46 : hollow? 32 : 20;
    const grp=new THREE.Group();
    const add=(pts,depth,z0)=>{ const geo=new THREE.ExtrudeGeometry(shape(pts),{depth, bevelEnabled:true, bevelThickness:1.6, bevelSize:1.2, bevelSegments:2, curveSegments:6}); geo.translate(0,0,z0); const m=new THREE.Mesh(geo,[new THREE.MeshStandardMaterial({color:0x000000, transparent:true, opacity:0}), side]); grp.add(m); };
    add(outline,neckD,-neckD/2); add(bodyPts,bodyD,-bodyD/2);
    const cap=(tex,z,flip)=>{ const geo=new THREE.ShapeGeometry(shape(flip? bodyPts.length? outline : outline : outline)); const uv=geo.attributes.uv; const pos=geo.attributes.position; for(let i=0;i<uv.count;i++){ uv.setXY(i, pos.getX(i)/PW, pos.getY(i)/PH); }
      const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex, roughness:.3, metalness:.05, transparent:true, alphaTest:.3, side:THREE.FrontSide})); m.position.z=z; if(flip){ m.rotation.y=Math.PI; m.position.x=PW; } grp.add(m); return m; };
    const zf=bodyD/2+1.7, zb=-(bodyD/2+1.7); const cf0=cap(tf,zf,false); cap(tb,zb,true); if(sharp>1){ const geo=new THREE.ShapeGeometry(shape(bodyPts)), uv=geo.attributes.uv, pos=geo.attributes.position; for(let i=0;i<uv.count;i++) uv.setXY(i,pos.getX(i)/PW,pos.getY(i)/PH); cf0.geometry.dispose(); cf0.geometry=geo; }   // seen from the side, the neck must not float in front of itself
    // the face of the body sits higher than the neck, so lift the neck part of the front texture onto the neck top: draw it twice
    const nf=cap(tf,neckD/2+1.7,false); nf.renderOrder=-1;
    grp.children.forEach(m=>m.position.x-= PW/2); grp.position.y=-PH/2;
    const piv=new THREE.Group(); piv.add(grp); piv.scale.setScalar(1/PH); return piv; }

/* the same model for other rooms (My rig): sharper face, one unit tall */
Guitar.model3d=async(T,id)=>{ const keep=THREE; THREE=T; try{ return await model(id,3); } finally { THREE=keep||T; } };
async function show(){ if(!ON() || failed) return detach();
  if(!await boot()) return;
  const id=Guitar.id;
  if(id!==curId){ curId=id; if(!models[id]){ try{ models[id]=await model(id); models[id].scale.multiplyScalar(0.86); models[id].position.y=-0.05; }catch(e){ failed=true; return detach(); } }
    if(cur) scene.remove(cur); cur=models[id]; scene.add(cur); }
  const ctr=document.querySelector(".screen:not([hidden]) .hx-ctr") || document.querySelector(".hx-ctr"); if(!ctr) return;
  if(cv.parentNode!==ctr) ctr.appendChild(cv);
  document.querySelectorAll(".hx-ctr").forEach(c=>c.classList.toggle("spin3d", c===ctr));
  frame(performance.now()); loop(); }
function detach(){ cancelAnimationFrame(raf); raf=0; document.querySelectorAll(".hx-ctr.spin3d").forEach(c=>c.classList.remove("spin3d")); if(cv && cv.parentNode) cv.remove(); }
function frame(now){ if(!cur) return; const t=(now-t0)/1000; cur.rotation.y= reduce()? 0 : t/PERIOD*Math.PI*2; cur.rotation.x= reduce()? 0 : 0.06*Math.sin(t*0.9); R.render(scene,cam); }
function loop(){ if(raf) return; const tick=now=>{ raf=0; if(document.hidden || reduce() || !ON() || !cv || !cv.parentNode) return; if(now-last>=33 && !document.body.classList.contains('rr-open')){ last=now; frame(now); } raf=requestAnimationFrame(tick); }; raf=requestAnimationFrame(tick); }

document.addEventListener("guitarchange", ()=>setTimeout(show, 0));
document.addEventListener("screen", ()=>setTimeout(show, 0));
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) loop(); });
// start once the app has settled, so it never slows the first screen
window.addEventListener("load", ()=>setTimeout(show, 1200));

/* Settings > Header guitar */
try{ const st=App.screens.settings, sb=st.build;
  st.build=function(b,p,el){ sb.call(this,b,p,el);
    b.appendChild(App.card(App.h2row("Header guitar"), h("p",{class:"tiny muted", text:"The guitar in the header's soundhole."}),
      App.seg([["on","Turning 3D"],["off","Still picture"]], ON()? "on":"off", v=>{ S.set("hdrSpin", v==="on"); show(); }))); };
}catch(e){}
window.__spin3d={ show, state:()=>({on:ON(), failed, id:curId, attached:!!(cv&&cv.parentNode)}) };   // test hook
})();
