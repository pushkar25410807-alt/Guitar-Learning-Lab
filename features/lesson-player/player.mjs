/* Lesson player (prototype). Loaded only when a lesson video is opened.
   A stylised 3D teacher with a guitar; the hands are placed from the app's own chord data, the narration uses the
   phone's voice, and the camera cuts between wide, fretting-hand, picking-hand and both-hands shots.
   Everything here is self-contained: delete features/lesson-player and the app is unchanged. */
import * as THREE from "./three.module.min.js";
import { SCRIPTS } from "./scripts.mjs";

const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ease=t=>t<0.5? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------------- guitar geometry (guitar-local metres; x along the neck toward the head, y across the strings, z toward the viewer) ---------------- */
const L=0.65, NUT=0.47, OPEN=[0,64,59,55,50,45,40];          // OPEN[s]: s=1 high e … 6 low E
const fx=n=>NUT - L*(1-Math.pow(2,-n/12));                    // fret wire x
const sy=(s,x)=>{ const t=(NUT-x)/L; const half=0.0215+(0.0275-0.0215)*Math.min(1,Math.max(0,t)); return (s-3.5)/2.5*half; };  // low E (6) at the top
const BOARD_Z=0.025, STR_Z=0.031;
const target=(s,f)=>{ const x= f===0? fx(0)-0.01 : fx(f)+0.32*(fx(f-1)-fx(f)); return V(x, sy(s,x), STR_Z+0.004); };

export async function open(lessonId, host){
  const S=SCRIPTS[lessonId]; if(!S) return;
  /* ---------- DOM ---------- */
  const root=document.createElement("div"); root.className="lp-root"; root.setAttribute("role","dialog"); root.setAttribute("aria-label","Lesson video: "+S.title);
  root.innerHTML=`<div class="lp-top"><button class="lp-x" aria-label="Close">${host.icon("x",20,2.4)}</button><div class="lp-t"><span>Lesson video · preview</span><b>${S.title}</b></div></div>
    <div class="lp-stage"><canvas class="lp-cv"></canvas><div class="lp-board" hidden></div><div class="lp-shot"></div></div>
    <div class="lp-sub" aria-live="polite"></div>
    <div class="lp-scenes" role="tablist"></div>
    <div class="lp-ctl"><button class="lp-prev" aria-label="Previous scene">${host.icon("back",20,2.4)}</button><button class="lp-play" aria-label="Play">${host.icon("playf",26,2.4)}</button><button class="lp-next" aria-label="Next scene">${host.icon("chev",20,2.4)}</button><button class="lp-rate" aria-label="Speed">1×</button><button class="lp-cc on" aria-label="Subtitles">CC</button></div>`;
  document.body.appendChild(root); document.body.classList.add("lp-open");
  const $=s=>root.querySelector(s);
  const cv=$(".lp-cv"), board=$(".lp-board"), sub=$(".lp-sub"), shotLbl=$(".lp-shot");

  /* ---------- three.js scene ---------- */
  const R=new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:false});
  R.setPixelRatio(Math.min(2, devicePixelRatio)); R.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene(); scene.background=new THREE.Color(0xeef2f8); scene.fog=new THREE.Fog(0xeef2f8, 3.5, 7);
  const cam=new THREE.PerspectiveCamera(38, 1, 0.02, 20);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa7bd, 1.6));
  const sun=new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(1.2,2.4,2.2); scene.add(sun);
  const rim=new THREE.DirectionalLight(0xbfd4ff, 0.6); rim.position.set(-2,1.5,-1.5); scene.add(rim);
  const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c, roughness:0.7, metalness:0}, o));
  const mat={ skin:M(0xe0ac85,{roughness:0.85}), shirt:M(0x2f6fd6,{roughness:0.9}), pants:M(0x2b3140), hair:M(0x2b211c), dark:M(0x1d1d22), white:M(0xffffff),
    top:M(0xd8a868,{roughness:0.45}), side:M(0x8a5228,{roughness:0.5}), board:M(0x3a2618,{roughness:0.8}), metal:M(0xd9dde3,{metalness:0.8, roughness:0.3}), floor:M(0xdfe5ef,{roughness:1}), chair:M(0x5b6578) };
  const floor=new THREE.Mesh(new THREE.CircleGeometry(2.2,48), mat.floor); floor.rotation.x=-Math.PI/2; scene.add(floor);

  /* teacher */
  const T=new THREE.Group(); scene.add(T);
  const add=(geo,m,p,par=T)=>{ const o=new THREE.Mesh(geo,m); if(p) o.position.copy(p); par.add(o); return o; };
  add(new THREE.CylinderGeometry(0.22,0.24,0.06,32), mat.chair, V(0,0.5,-0.02)); add(new THREE.CylinderGeometry(0.025,0.025,0.5,12), mat.chair, V(0,0.25,-0.02));
  const torso=add(new THREE.CapsuleGeometry(0.165,0.33,8,24), mat.shirt, V(0,1.1,0)); torso.scale.set(1,1,0.72);
  add(new THREE.CapsuleGeometry(0.15,0.12,8,20), mat.pants, V(0,0.66,0.02)).scale.set(1.15,0.7,0.9);
  const legs=[]; [-0.1,0.1].forEach(x=>{ const th=add(new THREE.CapsuleGeometry(0.075,0.32,6,16), mat.pants, V(x,0.62,0.2)); th.rotation.x=Math.PI/2; const sh=add(new THREE.CapsuleGeometry(0.06,0.4,6,16), mat.pants, V(x*1.1,0.32,0.4)); legs.push(th,sh); add(new THREE.BoxGeometry(0.1,0.06,0.24), mat.dark, V(x*1.1,0.04,0.46)); });
  add(new THREE.CylinderGeometry(0.05,0.055,0.1,16), mat.skin, V(0,1.48,0));
  const head=new THREE.Group(); head.position.set(0,1.62,0.01); T.add(head);
  const skull=add(new THREE.SphereGeometry(0.115,32,24), mat.skin, V(0,0,0), head); skull.scale.set(0.95,1.08,1);
  const hair=add(new THREE.SphereGeometry(0.121,32,16,0,Math.PI*2,0,Math.PI*0.52), mat.hair, V(0,0.012,-0.006), head); hair.rotation.x=-0.25;
  [-0.04,0.04].forEach(x=>{ add(new THREE.SphereGeometry(0.014,16,12), mat.white, V(x,0.018,0.1), head); add(new THREE.SphereGeometry(0.008,12,10), mat.dark, V(x,0.018,0.112), head); });
  [-0.04,0.04].forEach(x=>{ const b=add(new THREE.BoxGeometry(0.03,0.006,0.006), mat.hair, V(x,0.045,0.104), head); b.rotation.z= x<0? 0.12 : -0.12; });
  add(new THREE.SphereGeometry(0.014,12,10), mat.skin, V(0,-0.005,0.115), head);
  const mouth=add(new THREE.SphereGeometry(0.022,20,12), mat.dark, V(0,-0.05,0.098), head); mouth.scale.set(1,0.18,0.4);
  [-1,1].forEach(sx=>add(new THREE.SphereGeometry(0.022,12,10), mat.skin, V(sx*0.112,0.0,0), head));

  /* guitar */
  const G=new THREE.Group(); G.position.set(0.0,0.93,0.2); G.rotation.set(-0.08,0.12,0.2); T.add(G);
  const outline=new THREE.Shape();      // a figure-eight body: upper bout, waist, lower bout
  outline.moveTo(-0.015+0.15*Math.cos(2.3), 0.15*Math.sin(2.3));
  outline.absarc(-0.015,0,0.15,2.3,-2.3,true);
  outline.quadraticCurveTo(-0.135,-0.098, -0.30+0.205*Math.cos(-0.75), 0.205*Math.sin(-0.75));
  outline.absarc(-0.30,0,0.205,-0.75,0.75,true);
  outline.quadraticCurveTo(-0.135,0.098, -0.015+0.15*Math.cos(2.3), 0.15*Math.sin(2.3));
  const bodyGeo=new THREE.ExtrudeGeometry(outline,{depth:0.095, bevelEnabled:true, bevelThickness:0.006, bevelSize:0.006, bevelSegments:2, curveSegments:48}); bodyGeo.translate(0,0,-0.095);
  add(bodyGeo,[mat.top,mat.side],null,G);
  add(new THREE.CircleGeometry(0.043,40), mat.dark, V(-0.06,0,0.007), G);
  const ring=add(new THREE.RingGeometry(0.046,0.054,40), M(0x6b3f1f), V(-0.06,0,0.0075), G);
  add(new THREE.BoxGeometry(0.03,0.09,0.008), mat.board, V(-0.2,0,0.008), G);           // bridge
  add(new THREE.BoxGeometry(0.004,0.07,0.004), mat.white, V(-0.192,0,0.014), G);        // saddle
  const neckLen=NUT-0.11; add(new THREE.BoxGeometry(neckLen,0.05,0.03), M(0x8a5a32), V(0.11+neckLen/2,0,0.005), G);
  const fbLen=NUT-0.02; const fb=add(new THREE.BoxGeometry(fbLen,0.056,0.006), mat.board, V(0.02+fbLen/2,0,BOARD_Z-0.003), G);
  for(let n=1;n<=19;n++){ const x=fx(n); if(x<0.03) break; add(new THREE.BoxGeometry(0.0022,0.056,0.0024), mat.metal, V(x,0,BOARD_Z+0.001), G); }
  [3,5,7,9].forEach(n=>add(new THREE.CylinderGeometry(0.0035,0.0035,0.002,16), mat.white, V((fx(n)+fx(n-1))/2,0,BOARD_Z+0.0005), G).rotation.x=Math.PI/2);
  add(new THREE.BoxGeometry(0.006,0.056,0.008), M(0xf3eee2), V(NUT+0.003,0,BOARD_Z+0.002), G);   // nut
  const headG=add(new THREE.BoxGeometry(0.19,0.085,0.018), M(0x6e4423), V(NUT+0.1,0,0.004), G); headG.rotation.y=0.18;
  [-1,1].forEach(side=>[0,1,2].forEach(i=>{ add(new THREE.CylinderGeometry(0.009,0.009,0.03,12), mat.metal, V(NUT+0.05+i*0.045, side*0.055, 0.0), G).rotation.x=0; }));
  const strings=[]; for(let s=1;s<=6;s++){ const x0=-0.192, x1=NUT; const a=V(x0, sy(s,x0), 0.016), b=V(x1, sy(s,x1), STR_Z); const len=a.distanceTo(b);
    const g=new THREE.CylinderGeometry(0.0004+s*0.00011,0.0004+s*0.00011,len,6); const m=new THREE.Mesh(g, s>3? M(0xc9a45c,{metalness:0.7,roughness:0.35}) : mat.metal); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0,1,0), b.clone().sub(a).normalize()); G.add(m); strings.push({m, a, b, vib:0}); }

  /* limbs: capsules between points, updated every frame (all in guitar space) */
  const limbs=[]; const SPH=new THREE.SphereGeometry(1,16,12), CYL=new THREE.CylinderGeometry(1,1,1,14);
  const limb=(r,m,r2)=>{ const o=new THREE.Mesh(CYL,m); const j=new THREE.Mesh(SPH,m); const j0=new THREE.Mesh(SPH,m); G.add(o,j,j0); o.userData={r, r2:r2||r, j, j0}; limbs.push(o); return o; };
  const setLimb=(o,a,b)=>{ const d=b.clone().sub(a); const len=d.length(), r=o.userData.r; o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(0,1,0), d.normalize()); o.scale.set(r, Math.max(1e-4,len), r);
    o.userData.j.position.copy(b); o.userData.j.scale.setScalar(o.userData.r2); o.userData.j0.position.copy(a); o.userData.j0.scale.setScalar(r); };
  const ik=(a,t,l1,l2,pole)=>{ const d=t.clone().sub(a); let dist=d.length(); const dir=d.normalize(); dist=Math.min(dist, l1+l2-1e-4); const c=(l1*l1+dist*dist-l2*l2)/(2*l1*dist); const s=Math.sqrt(Math.max(0,1-c*c)); const p=pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize(); return a.clone().add(dir.multiplyScalar(l1*c)).add(p.multiplyScalar(l1*s)); };
  const toG=w=>G.worldToLocal(w.clone());

  /* fretting hand (left hand of the player, on the viewer's right) */
  const FL={ index:[0.027,0.019,0.016], middle:[0.03,0.02,0.017], ring:[0.028,0.019,0.016], pinky:[0.023,0.016,0.013] };
  const NAMES=["index","middle","ring","pinky"];
  const fingerR=[0.0058,0.006,0.0056,0.005];
  const LH={ palm:limb(0.017,mat.skin), arm1:limb(0.04,mat.shirt), arm2:limb(0.032,mat.skin), thumb:[limb(0.0062,mat.skin),limb(0.0058,mat.skin)],
    f:NAMES.map((n,i)=>[limb(fingerR[i],mat.skin),limb(fingerR[i]*0.95,mat.skin),limb(fingerR[i]*0.9,mat.skin)]),
    tip:NAMES.map(()=>V(0,0,0)), want:NAMES.map(()=>null), palmX:fx(2), palmXw:fx(2) };
  const RH={ palm:limb(0.02,mat.skin), arm1:limb(0.04,mat.shirt), arm2:limb(0.034,mat.skin), f:[0,1,2,3].map(i=>[limb(fingerR[i],mat.skin),limb(fingerR[i]*0.95,mat.skin)]), thumb:limb(0.007,mat.skin), pick:null, y:0.035, yWant:0.035, rot:0 };
  { const sh=new THREE.Shape(); sh.moveTo(0,0.011); sh.lineTo(0.009,-0.006); sh.quadraticCurveTo(0,-0.012,-0.009,-0.006); sh.lineTo(0,0.011); RH.pick=add(new THREE.ShapeGeometry(sh), M(0xe8572a,{side:THREE.DoubleSide}), null, G); }
  const restTip=(i)=>{ const kx=LH.palmX+(1.5-i)*0.019; return V(kx-0.004, -0.004-i*0.002, STR_Z+0.03); };
  NAMES.forEach((n,i)=>LH.tip[i].copy(restTip(i)));
  const shoulderL=V(0.19,1.39,0.02), shoulderR=V(-0.19,1.39,0.02);

  function poseLeft(){
    const px=LH.palmX; const kn=i=>V(px+(1.5-i)*0.019, -0.027, 0.02);
    const wrist=V(px-0.012, -0.088, -0.004); const palmTop=V(px+0.0, -0.034, 0.012);
    setLimb(LH.palm, wrist.clone().lerp(palmTop,0.15), palmTop); LH.palm.scale.x*=1.6; LH.palm.scale.z*=1.0;
    const sh=toG(T.localToWorld(shoulderL.clone())); const elbow=ik(sh, wrist, 0.29, 0.27, V(0.2,-1,-0.6)); setLimb(LH.arm1, sh, elbow); setLimb(LH.arm2, elbow, wrist);
    NAMES.forEach((n,i)=>{ const K=kn(i), Tp=LH.tip[i], l=FL[n]; const pole=V(0,0.2,1); const pip=ik(K,Tp,l[0],l[1]+l[2]*0.92,pole); const dip=ik(pip,Tp,l[1],l[2],pole); setLimb(LH.f[i][0],K,pip); setLimb(LH.f[i][1],pip,dip); setLimb(LH.f[i][2],dip,Tp); });
    const tb=V(px+0.01,-0.03,-0.012), tt=V(px+0.022,0.012,-0.03); setLimb(LH.thumb[0], wrist.clone().lerp(palmTop,0.3), tb); setLimb(LH.thumb[1], tb, tt);
  }
  function poseRight(t){
    const y=RH.y, x=-0.085+Math.sin(t*0.8)*0.002; const wrist=V(x-0.06, y+0.07, 0.07+RH.rot*0.01), hand=V(x, y, 0.05);
    setLimb(RH.palm, wrist, hand); RH.palm.scale.x*=1.4;
    const sh=toG(T.localToWorld(shoulderR.clone())); const el=ik(sh, wrist, 0.29, 0.28, V(-0.4,-0.3,-1)); setLimb(RH.arm1, sh, el); setLimb(RH.arm2, el, wrist);
    for(let i=0;i<4;i++){ const k=V(x+0.012-i*0.004, y-0.004-i*0.008, 0.05+i*0.002), m=V(x+0.022-i*0.002, y-0.014-i*0.006, 0.036), tp=V(x+0.012, y-0.012-i*0.005, 0.03); setLimb(RH.f[i][0],k,m); setLimb(RH.f[i][1],m,tp); }
    setLimb(RH.thumb, V(x-0.008,y+0.006,0.055), V(x+0.016,y-0.002,0.046));
    RH.pick.position.set(x+0.018, y-0.008, 0.04); RH.pick.rotation.set(0.3,-0.3,-0.4+RH.rot*0.3);
  }

  /* contact markers: a ring where each pressing fingertip meets the string */
  const MK=NAMES.map(()=>{ const m=new THREE.Mesh(new THREE.RingGeometry(0.0055,0.0085,24), new THREE.MeshBasicMaterial({color:0x2f7be5, transparent:true, opacity:0.95, depthTest:false})); m.renderOrder=5; m.visible=false; G.add(m); return m; });
  /* ---------- sound + actions ---------- */
  const A={ held:{}, playing:true, speed:1 };
  const ctx=()=>host.ctx();
  const fretted=()=>{ const f={}; Object.values(A.held).forEach(h=>{ f[h.s]=h.f; }); return f; };
  async function moveFinger(i, s, f, ms=650){ if(s){ const p=target(s,f); MK[i].position.set(p.x,p.y,BOARD_Z+0.008); MK[i].material.color.set(0x2f7be5); MK[i].visible=true; } const from=LH.tip[i].clone(); const to= s? target(s,f) : restTip(i); const t0=performance.now(); const dur=ms/A.speed;
    await new Promise(res=>{ const step=()=>{ const k=Math.min(1,(performance.now()-t0)/dur), e=ease(k); LH.tip[i].copy(from).lerp(to,e); LH.tip[i].z+=Math.sin(Math.PI*k)*0.02; if(k<1) requestAnimationFrame(step); else res(); }; step(); });
    if(s){ A.held[i]={s,f}; const p=target(s,f); MK[i].position.set(p.x, p.y, BOARD_Z+0.008); MK[i].visible=true; MK[i].material.color.set(0x1f9d6b); } else { delete A.held[i]; MK[i].visible=false; } }
  async function handTo(fret, ms=600){ const from=LH.palmX, to=fx(Math.max(1,fret))+0.32*(fx(Math.max(0,fret-1))-fx(Math.max(1,fret)))-0.012, t0=performance.now(), dur=ms/A.speed;
    await new Promise(res=>{ const step=()=>{ const k=Math.min(1,(performance.now()-t0)/dur); LH.palmX=from+(to-from)*ease(k); if(k<1) requestAnimationFrame(step); else res(); }; step(); }); }
  function pluck(s){ const f=fretted()[s]||0; try{ host.play(OPEN[s]+f, 0, 1.2); }catch(e){} strings[s-1].vib=1; }
  async function strum(from=6, to=1, down=true){ const list=[]; for(let s=from; down? s>=to : s<=to; s+= down?-1:1) list.push(s);
    RH.yWant= down? -0.04 : 0.045; const f=fretted(); const now=0; list.forEach((s,k)=>{ try{ host.play(OPEN[s]+(f[s]||0), now+k*0.018, 1.6); }catch(e){} setTimeout(()=>{ strings[s-1].vib=1; }, k*18); });
    await sleep(160); }
  async function setChord(shape, ms=650){ // shape: [{finger, s, f}]
    const used=new Set(shape.map(x=>x.finger)); const jobs=[]; Object.keys(A.held).forEach(i=>{ if(!used.has(+i)) jobs.push(moveFinger(+i,null,null,ms*0.7)); });
    shape.forEach(x=>jobs.push(moveFinger(x.finger, x.s, x.f, ms))); await Promise.all(jobs); }
  const api={ moveFinger, handTo, pluck, strum, setChord, sleep:ms=>sleep(ms/A.speed), board:(html)=>{ board.innerHTML=html; board.hidden=!html; }, chord:(name)=>CH[name], beat:(bpm)=>60000/bpm/A.speed };
  const CH={ Em:[{finger:1,s:5,f:2},{finger:2,s:4,f:2}], Am:[{finger:1,s:4,f:2},{finger:2,s:3,f:2},{finger:0,s:2,f:1}] };

  /* ---------- camera shots ---------- */
  const SH={ wide:{t:()=>V(0.04,1.12,0.05), o:V(0.05,0.12,2.25), lbl:""}, fret:{t:()=>G.localToWorld(V(fx(1.6),0,STR_Z)), o:V(-0.04,0.2,0.32), lbl:"Fretting hand"},
    pick:{t:()=>G.localToWorld(V(-0.09,0,STR_Z)), o:V(0.06,0.16,0.48), lbl:"Picking hand"}, both:{t:()=>G.localToWorld(V(0.1,0.02,0)), o:V(0.02,0.16,1.32), lbl:"Both hands"}, face:{t:()=>V(0,1.5,0), o:V(0.02,0.05,1.0), lbl:""} };
  let camFrom=null, camTo=null, camT=1; const camPos=V(0.05,1.24,2.3), camLook=V(0.04,1.12,0.05);
  function shot(name, ms=1100){ const s=SH[name]; const tg=s.t(); camFrom={p:camPos.clone(), l:camLook.clone()}; camTo={p:tg.clone().add(s.o), l:tg}; camT=0; camDur=ms/A.speed; shotLbl.textContent=s.lbl; shotLbl.classList.toggle("on",!!s.lbl); }
  let camDur=1100;

  /* ---------- render loop ---------- */
  let raf=0, last=performance.now(), speaking=false, alive=true;
  function resize(){ const r=cv.parentElement.getBoundingClientRect(); R.setSize(r.width, r.height, false); cam.aspect=r.width/Math.max(1,r.height); cam.updateProjectionMatrix(); }
  addEventListener("resize", resize); resize();
  function frame(now){ if(!alive) return; const dt=Math.min(0.05,(now-last)/1000); last=now; const t=now/1000;
    if(camT<1){ camT=Math.min(1,camT+dt*1000/camDur); const e=ease(camT); camPos.copy(camFrom.p).lerp(camTo.p,e); camLook.copy(camFrom.l).lerp(camTo.l,e); }
    cam.position.copy(camPos); cam.lookAt(camLook);
    head.rotation.y=Math.sin(t*0.6)*0.05; head.rotation.x=Math.sin(t*0.9)*0.025+(speaking?Math.sin(t*3.1)*0.015:0); torso.scale.x=1+Math.sin(t*1.4)*0.006;
    mouth.scale.y= speaking? 0.25+Math.abs(Math.sin(t*11)*Math.sin(t*4.3))*0.9 : 0.18;
    RH.y+= (RH.yWant-RH.y)*Math.min(1,dt*22); if(Math.abs(RH.yWant-RH.y)<0.004) RH.yWant=0.035; RH.rot=(RH.y-0.035)*8;
    strings.forEach(s=>{ if(s.vib>0.001){ s.vib*=Math.pow(0.02,dt); s.m.scale.x=s.m.scale.z=1+s.vib*2.2; s.m.position.z=(s.a.z+s.b.z)/2+Math.sin(t*90)*0.0007*s.vib; } });
    poseLeft(); poseRight(t); R.render(scene,cam); raf=requestAnimationFrame(frame); }
  raf=requestAnimationFrame(frame);

  /* ---------- narration ---------- */
  let gen=0;
  function say(text){ sub.textContent=text; if(!("speechSynthesis" in window)) return sleep(text.split(/\s+/).length*400/A.speed);
    return new Promise(res=>{ const my=gen; const u=new SpeechSynthesisUtterance(text); try{ const v=host.voice(); if(v){ u.voice=v; u.lang=v.lang; } }catch(e){}
      u.rate=0.98*A.speed; let done=false; const fin=()=>{ if(done) return; done=true; speaking=false; res(); };
      u.onstart=()=>{ if(my===gen) speaking=true; }; u.onend=fin; u.onerror=fin; speechSynthesis.speak(u); speaking=true;
      setTimeout(fin, (text.split(/\s+/).length*520+2500)/A.speed); }); }

  /* ---------- scene engine ---------- */
  const scenesEl=$(".lp-scenes"); S.scenes.forEach((sc,i)=>{ const b=document.createElement("button"); b.type="button"; b.role="tab"; b.textContent=sc.label; b.onclick=()=>run(i); scenesEl.appendChild(b); });
  let cur=-1, running=false;
  async function run(i){ gen++; const my=gen; try{ speechSynthesis.cancel(); }catch(e){} speaking=false; if(i<0||i>=S.scenes.length){ return; }
    cur=i; [...scenesEl.children].forEach((b,k)=>{ b.classList.toggle("on",k===i); b.classList.toggle("seen",k<i); b.setAttribute("aria-selected",String(k===i)); }); scenesEl.children[i].scrollIntoView({inline:"center", block:"nearest", behavior:"smooth"});
    const sc=S.scenes[i]; running=true; setPlayIcon(); board.hidden=!sc.board; if(sc.board) board.innerHTML=sc.board; shot(sc.shot);
    if(sc.chord!==undefined) setChord(sc.chord? CH[sc.chord] : []);
    for(const st of sc.steps){ if(my!==gen) return; await Promise.all([ st.say? say(st.say) : Promise.resolve(), st.do? st.do(api) : Promise.resolve() ]); if(my!==gen) return; if(st.shot) shot(st.shot); await sleep(250/A.speed); }
    if(my!==gen) return; running=false; setPlayIcon();
    if(sc.end){ sub.innerHTML=""; host.endCard(sub, S); return; }
    if(A.auto && i+1<S.scenes.length) run(i+1); }
  function setPlayIcon(){ $(".lp-play").innerHTML=host.icon(running?"pause":"playf",26,2.4); $(".lp-play").setAttribute("aria-label",running?"Pause":"Play"); }
  A.auto=true;
  $(".lp-play").onclick=()=>{ host.ctx(); if(running){ gen++; try{ speechSynthesis.cancel(); }catch(e){} speaking=false; running=false; setPlayIcon(); sub.textContent="Paused. Press play to repeat this scene."; } else run(Math.max(0,cur)); };
  $(".lp-prev").onclick=()=>run(Math.max(0,cur-1)); $(".lp-next").onclick=()=>run(Math.min(S.scenes.length-1,cur+1));
  $(".lp-rate").onclick=e=>{ A.speed= A.speed===1? 0.8 : A.speed===0.8? 1.2 : 1; e.currentTarget.textContent=A.speed+"×"; };
  $(".lp-cc").onclick=e=>{ e.currentTarget.classList.toggle("on"); sub.classList.toggle("off"); };
  function close(){ alive=false; gen++; try{ speechSynthesis.cancel(); }catch(e){} cancelAnimationFrame(raf); removeEventListener("resize",resize); R.dispose(); root.remove(); document.body.classList.remove("lp-open"); }
  $(".lp-x").onclick=close; root.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  shot("wide",1); setChord([],1);
  sub.textContent="Press play to start. Turn your sound on."; $(".lp-play").focus();
  return { close };
}
