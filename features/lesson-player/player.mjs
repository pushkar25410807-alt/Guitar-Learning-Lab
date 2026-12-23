/* Lesson player (prototype). Loaded only when a lesson video is opened.
   A stylised 3D teacher with a guitar; the hands are placed from the app's own chord data, the narration is recorded (or the
   phone voice as a fallback), and the camera cuts between wide, fretting-hand, picking-hand and both-hands shots.
   Everything here is self-contained: delete features/lesson-player and the app is unchanged. */
import * as THREE from "./three.module.min.js";
import { mus, playOrder, durOf } from "./notation.mjs";

const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ease=t=>t<0.5? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------------- guitar geometry (guitar-local metres; x along the neck toward the head, y across the strings, z toward the viewer) ---------------- */
let L=0.65, NUT=0.47, OPEN=[0,64,59,55,50,45,40], NS=6, HW=[0.0215,0.0275];   // OPEN[s]: s=1 = highest string; bass sets these in setGeom
function setGeom(kind){ if(kind==="bass4"||kind==="bass5"){ L=0.86; NUT=0.67; NS= kind==="bass5"? 5 : 4; OPEN= NS===5? [0,43,38,33,28,23] : [0,43,38,33,28]; HW= NS===5? [0.024,0.036] : [0.019,0.029]; }
  else { L=0.65; NUT=0.47; NS=6; OPEN=[0,64,59,55,50,45,40]; HW=[0.0215,0.0275]; } }
const fx=n=>NUT - L*(1-Math.pow(2,-n/12));                    // fret wire x
const sy=(s,x)=>{ const t=(NUT-x)/L; const half=HW[0]+(HW[1]-HW[0])*Math.min(1,Math.max(0,t)); return (s-(NS+1)/2)/((NS-1)/2)*half; };  // lowest string at the top
const BOARD_Z=0.025, STR_Z=0.031;
const target=(s,f)=>{ const x= f===0? fx(0)-0.01 : fx(f)+0.32*(fx(f-1)-fx(f)); return V(x, sy(s,x), STR_Z+0.004); };

export async function open(lessonId, host){
  let S; try{ S=(await import("./scripts/"+lessonId+".mjs")).default; }catch(e){ return null; } if(!S) return null;
  /* ---------- DOM ---------- */
  const root=document.createElement("div"); root.className="lp-root"; root.setAttribute("role","dialog"); root.setAttribute("aria-label","Lesson video: "+S.title);
  root.innerHTML=`<div class="lp-top"><button class="lp-x" aria-label="Close">${host.icon("x",20,2.4)}</button><div class="lp-t"><span>Lesson video · preview</span><b>${S.title}</b></div></div>
    <div class="lp-stage"><canvas class="lp-cv"></canvas><div class="lp-pip" hidden><span>Picking hand</span></div><div class="lp-shot"></div><div class="lp-ncap" hidden></div><div class="lp-slow" hidden>Slow motion · ½ speed</div><div class="lp-board" hidden></div><div class="lp-turn" hidden></div><div class="lp-notice" hidden></div></div>
    <div class="lp-sub" aria-live="polite"></div>
    <div class="lp-scenes" role="tablist"></div>
    <div class="lp-ctl"><button class="lp-prev" aria-label="Previous scene">${host.icon("back",20,2.4)}</button><button class="lp-play" aria-label="Play">${host.icon("playf",26,2.4)}</button><button class="lp-next" aria-label="Next scene">${host.icon("chev",20,2.4)}</button><button class="lp-rate" aria-label="Demo speed">1×</button><button class="lp-cc on" aria-label="Subtitles">CC</button></div>`;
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
  let AVT=null;                                   // the trial teacher (avatar2/), when a lesson asks for it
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

  /* guitar: the lesson's instrument, or the learner's own guitar for shared lessons */
  const KIND=S.inst || host.kind();            // acoustic | classical | twelve | electric | bass4 | bass5
  setGeom(KIND); const BASS=/^bass/.test(KIND);
  const G=new THREE.Group(); G.position.set(0.0,0.93,0.2); G.rotation.set(-0.08,0.12,0.2); T.add(G);
  const outline=new THREE.Shape();      // a figure-eight body: upper bout, waist, lower bout
  if(KIND==="electric"||BASS){ outline.moveTo(0.06,0.11); outline.quadraticCurveTo(0.12,0.12,0.11,0.06); outline.quadraticCurveTo(0.02,0.03,0.0,0.06); outline.quadraticCurveTo(-0.08,0.16,-0.25,0.17); outline.quadraticCurveTo(-0.44,0.17,-0.45,0.0);
    outline.quadraticCurveTo(-0.44,-0.17,-0.25,-0.17); outline.quadraticCurveTo(-0.1,-0.17,-0.04,-0.1); outline.quadraticCurveTo(0.0,-0.05,0.08,-0.09); outline.quadraticCurveTo(0.13,-0.1,0.1,-0.04); outline.quadraticCurveTo(0.03,0.02,0.06,0.11); }
  else { outline.moveTo(-0.015+0.15*Math.cos(2.3), 0.15*Math.sin(2.3)); outline.absarc(-0.015,0,0.15,2.3,-2.3,true);
    outline.quadraticCurveTo(-0.135,-0.098, -0.30+0.205*Math.cos(-0.75), 0.205*Math.sin(-0.75)); outline.absarc(-0.30,0,0.205,-0.75,0.75,true); outline.quadraticCurveTo(-0.135,0.098, -0.015+0.15*Math.cos(2.3), 0.15*Math.sin(2.3)); }
  const depth= (KIND==="electric"||BASS)? 0.045 : 0.095;
  const topMat= BASS? M(0x1f3a5f,{roughness:0.25, metalness:0.1}) : KIND==="electric"? M(0xb3261e,{roughness:0.25, metalness:0.1}) : KIND==="classical"? M(0xe3bb7f,{roughness:0.45}) : mat.top;
  const sideMat= BASS? M(0x14263f,{roughness:0.3}) : KIND==="electric"? M(0x7a1712,{roughness:0.3}) : KIND==="classical"? M(0x6b3a1c,{roughness:0.5}) : mat.side;
  const bodyGeo=new THREE.ExtrudeGeometry(outline,{depth, bevelEnabled:true, bevelThickness:0.006, bevelSize:0.006, bevelSegments:2, curveSegments:48}); bodyGeo.translate(0,0,-depth); if(BASS){ bodyGeo.scale(1.12,1.12,1); bodyGeo.translate(-0.06,0,0); }
  add(bodyGeo,[topMat,sideMat],null,G);
  if(BASS){ [-0.1,-0.2].forEach(x=>add(new THREE.BoxGeometry(0.024,0.075,0.012), mat.dark, V(x,0,0.008), G)); add(new THREE.BoxGeometry(0.035,0.085,0.01), mat.metal, V(-0.215,0,0.008), G); [[-0.36,-0.1],[-0.41,-0.06]].forEach(([x,y])=>add(new THREE.CylinderGeometry(0.012,0.012,0.012,20), mat.dark, V(x,y,0.008), G).rotation.x=Math.PI/2); }
  else if(KIND==="electric"){ [-0.07,-0.15].forEach(x=>{ add(new THREE.BoxGeometry(0.026,0.072,0.012), mat.dark, V(x,0,0.008), G); }); add(new THREE.BoxGeometry(0.035,0.08,0.01), mat.metal, V(-0.22,0,0.008), G);
    [[-0.3,-0.09],[-0.34,-0.05],[-0.36,-0.12]].forEach(([x,y])=>add(new THREE.CylinderGeometry(0.011,0.011,0.012,20), mat.dark, V(x,y,0.008), G).rotation.x=Math.PI/2); }
  else { add(new THREE.CircleGeometry(0.043,40), mat.dark, V(-0.06,0,0.007), G); add(new THREE.RingGeometry(0.046,0.054,40), M(KIND==="classical"?0x2f6b4f:0x6b3f1f), V(-0.06,0,0.0075), G);
    add(new THREE.BoxGeometry(0.03,0.09,0.008), mat.board, V(-0.2,0,0.008), G); add(new THREE.BoxGeometry(0.004,0.07,0.004), mat.white, V(-0.192,0,0.014), G); }
  const neckW= BASS? (NS===5? 0.07 : 0.055) : KIND==="classical"? 0.058 : KIND==="twelve"? 0.056 : 0.05;
  const neckLen=NUT-0.11; add(new THREE.BoxGeometry(neckLen,neckW,0.03), M(0x8a5a32), V(0.11+neckLen/2,0,0.005), G);
  const fbLen=NUT-0.02; add(new THREE.BoxGeometry(fbLen,neckW+0.006,0.006), mat.board, V(0.02+fbLen/2,0,BOARD_Z-0.003), G);
  for(let n=1;n<=21;n++){ const x=fx(n); if(x<0.03) break; add(new THREE.BoxGeometry(0.0022,neckW+0.006,0.0024), mat.metal, V(x,0,BOARD_Z+0.001), G); }
  // position dots at 3, 5, 7, 9, 12 (double), 15, 17, 19 - as far up as this fretboard has frets
  if(KIND!=="classical") [3,5,7,9,12,15,17,19].forEach(n=>{ if(fx(n)<0.03) return; const x=(fx(n)+fx(n-1))/2;
    (n===12? [-neckW*0.26, neckW*0.26] : [0]).forEach(y=>add(new THREE.CylinderGeometry(0.0035,0.0035,0.002,16), mat.white, V(x,y,BOARD_Z+0.0005), G).rotation.x=Math.PI/2); });
  add(new THREE.BoxGeometry(0.006,neckW+0.006,0.008), M(0xf3eee2), V(NUT+0.003,0,BOARD_Z+0.002), G);   // nut
  const headMat=M((KIND==="electric"||BASS)?0xd9a066:0x6e4423);
  const EL=KIND==="electric"||BASS; const headG=add(new THREE.BoxGeometry(KIND==="twelve"?0.25:BASS?0.2:0.19,EL?0.062:0.085,0.018), headMat, V(NUT+(KIND==="twelve"?0.13:0.1),EL?0.012:0,0.004), G); headG.rotation.y=EL?0:0.18;
  if(KIND==="classical"){ [-0.022,0.022].forEach(y=>add(new THREE.BoxGeometry(0.15,0.014,0.02), mat.dark, V(NUT+0.1,y,0.006), G)); }
  /* tuning pegs, indexed by string (course) so lessons can turn them */
  const PEGS={}; const pegAt=(id,x,y,side)=>{ const p=new THREE.Group(); p.position.set(x,y,0.004); const post=new THREE.Mesh(new THREE.CylinderGeometry(0.0032,0.0032,0.016,10), mat.metal); post.rotation.x=Math.PI/2; post.position.z=0.012; p.add(post);
    const key=new THREE.Group(); key.position.set(0, side*(Math.abs(y)<0.03? 0.035 : 0.016), -0.002); const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.0025,0.0025,0.02,8), mat.metal); key.add(shaft);
    const btn=new THREE.Mesh(new THREE.BoxGeometry(0.016,0.006,0.012), KIND==="classical"? M(0xf1e7d2):mat.metal); btn.position.y=side*0.012; key.add(btn); p.add(key); p.userData.key=key; G.add(p); PEGS[id]=p; };
  if(BASS){ for(let i=0;i<NS;i++) pegAt(NS-i, NUT+0.035+i*0.04, 0.028, 1); }
  else if(KIND==="electric"){ [6,5,4,3,2,1].forEach((st,i)=>pegAt(st, NUT+0.03+i*0.027, 0.028, 1)); }
  else if(KIND==="twelve"){ [[6,"6o",5,"5o",4,"4o"],[3,"3o",2,"2o",1,"1o"]].forEach((ids,side)=>ids.forEach((id,i)=>pegAt(id, NUT+0.035+i*0.034, (side? -1:1)*0.03, side? -1:1))); }
  else { [[6,5,4],[1,2,3]].forEach((ids,side)=>ids.forEach((id,i)=>pegAt(id, NUT+0.05+i*0.045, (side? -1:1)*0.03, side? -1:1))); }
  const toPeg=(sid, s, yOff=0)=>{ const p=PEGS[sid]; if(!p) return; const a=V(NUT+0.004, sy(s,NUT)+yOff, STR_Z-0.002), b=V(p.position.x, p.position.y, 0.02); const len=a.distanceTo(b); const m=new THREE.Mesh(new THREE.CylinderGeometry(0.0004,0.0004,len,5), mat.metal); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0,1,0), b.clone().sub(a).normalize()); G.add(m); };
  for(let s=1;s<=NS;s++){ toPeg(s,s); if(KIND==="twelve") toPeg(s+"o",s,0.0018); }
  const strings=[]; const nylon=KIND==="classical";
  /* the strings stay above the frets along the whole fretboard (they used to sink into it past the 7th fret, so close-ups
     lost them): they leave the nut at STR_Z and are still 2 mm higher than the fret tops where the fretboard ends,
     so the bridge is raised to meet them */
  const SX0=BASS? NUT-L+0.002 : KIND==="electric"? -0.215 : -0.192, FB_END=0.02, Z_END=BOARD_Z+0.0042;
  const BRIDGE_Z=STR_Z-(STR_Z-Z_END)*(NUT-SX0)/(NUT-FB_END);
  { const span=Math.abs(sy(NS,SX0)-sy(1,SX0))+0.016, hgt=BRIDGE_Z-0.0035, metal=KIND==="electric"||BASS;
    add(new THREE.BoxGeometry(0.014, span, hgt), metal? mat.metal : mat.board, V(SX0-0.002, 0, 0.0025+hgt/2), G);
    if(!metal) add(new THREE.BoxGeometry(0.0035, span-0.01, 0.0025), mat.white, V(SX0, 0, BRIDGE_Z-0.0008), G); }
  for(let s=1;s<=NS;s++){ const x0=SX0, x1=NUT; const a=V(x0, sy(s,x0), BRIDGE_Z), b=V(x1, sy(s,x1), STR_Z); const len=a.distanceTo(b);
    const r=BASS? 0.0009+s*0.00022 : nylon? 0.0006+s*0.00012 : 0.0004+s*0.00011;
    const sm= nylon? (s>3? M(0xd8d8d8,{metalness:0.7,roughness:0.35}) : M(0xf6f1e4,{roughness:0.3})) : (s>3||BASS? M(BASS?0xb9bec6:0xc9a45c,{metalness:0.7,roughness:0.35}) : mat.metal);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,6), sm); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0,1,0), b.clone().sub(a).normalize()); G.add(m); strings.push({m, a, b, vib:0, base:sm});
    if(KIND==="twelve"){ const off=0.0018*(s>4?1:1); const a2=a.clone(), b2=b.clone(); a2.y+=off; b2.y+=off; const r2= s>=3? 0.00035 : r; const m2=new THREE.Mesh(new THREE.CylinderGeometry(r2,r2,len,6), mat.metal); m2.position.copy(a2).add(b2).multiplyScalar(0.5); m2.quaternion.copy(m.quaternion); G.add(m2); } }
  const TWELVE_OCT={6:12,5:12,4:12,3:12,2:0,1:0};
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
  const pegStr=[];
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
  /* string markers for mistakes (red ring on a string that's muted) */
  const XM=new THREE.Mesh(new THREE.RingGeometry(0.006,0.009,24), new THREE.MeshBasicMaterial({color:0xe5484d, transparent:true, depthTest:false})); XM.renderOrder=6; XM.visible=false; G.add(XM);

  /* ---------- sound + actions ---------- */
  const A={ held:{}, speed:1, slow:1 };
  const sp=()=>A.speed*A.slow;                                   // demo tempo (narration always plays at natural speed)
  const fretted=()=>{ const f={}; if(A.barre) for(let x=A.barre.lo; x<=A.barre.hi; x++) f[x]=A.barre.f; Object.values(A.held).forEach(h=>{ if(!(f[h.s]>h.f)) f[h.s]=h.f; }); return f; };
  async function moveFinger(i, s, f, ms=650, pos){ if(s){ const p=target(s,f); MK[i].position.set(p.x,p.y,BOARD_Z+0.008); MK[i].material.color.set(0x2f7be5); MK[i].visible=true; }
    const from=LH.tip[i].clone(); const to= s? target(s,f) : restTip(i); if(s && pos!=null){ to.x = fx(f) + pos*(fx(f-1)-fx(f)); to.y=sy(s,to.x); MK[i].position.x=to.x; MK[i].position.y=to.y; }
    const t0=performance.now(); const dur=ms/sp(); A.moving=A.moving||{}; A.moving[i]=true;
    await new Promise(res=>{ const step=()=>{ const k=Math.min(1,(performance.now()-t0)/dur), e=ease(k); if(!s){ to.copy(restTip(i)); } LH.tip[i].copy(from).lerp(to,e); LH.tip[i].z+=Math.sin(Math.PI*k)*0.02; if(k<1 && alive) requestAnimationFrame(step); else res(); }; step(); });
    A.moving[i]=false; if(s){ A.held[i]={s,f}; MK[i].material.color.set(0x1f9d6b); } else { delete A.held[i]; MK[i].visible=false; } }
  function note(m,t,v){ try{ host.play(m,t,v); }catch(e){} }
  function pluck(s, v=0.6, when=0){ const f=fretted()[s]||0; note(OPEN[s]+f, when, v); if(KIND==="twelve") note(OPEN[s]+f+TWELVE_OCT[s], when+0.012, v*0.6); setTimeout(()=>{ strings[s-1].vib=1; }, when*1000); }
  async function strum(from=6, to=1, down=true){ const list=[]; for(let s=from; down? s>=to : s<=to; s+= down?-1:1) if(!(A.mute||[]).includes(s)) list.push(s);
    RH.yWant= down? -0.04 : 0.045; const f=fretted(); list.forEach((s,k)=>{ const t=k*0.018/A.slow, m=OPEN[s]+(f[s]||0); note(m, t, 0.5); if(KIND==="twelve") note(m+TWELVE_OCT[s], t+0.006, 0.3); setTimeout(()=>{ strings[s-1].vib=1; }, t*1000); }); await sleep(160/sp()); }
  async function setChord(shape, ms=650){ const used=new Set(shape.map(x=>x.finger)); const jobs=[]; Object.keys(A.held).forEach(i=>{ if(!used.has(+i)) jobs.push(moveFinger(+i,null,null,ms*0.7)); });
    shape.forEach(x=>jobs.push(moveFinger(x.finger, x.s, x.f, ms))); await Promise.all(jobs); }
  function click(t=0, accent=false){ try{ const c=host.ctx(), o=c.createOscillator(), g=c.createGain(); o.type="square"; o.frequency.value=accent?1760:1320; g.gain.setValueAtTime(0.0001,c.currentTime+t); g.gain.exponentialRampToValueAtTime(accent?0.16:0.1,c.currentTime+t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+t+0.05); o.connect(g); g.connect(c.destination); o.start(c.currentTime+t); o.stop(c.currentTime+t+0.06); }catch(e){} }
  function buzz(s){ const f=fretted()[s]||0, m=OPEN[s]+f; note(m,0,0.5); for(let k=0;k<7;k++) note(m+24+(k%2), 0.01+k*0.022, 0.05); strings[s-1].vib=1.4; }
  function deadNote(s){ try{ const c=host.ctx(), t=c.currentTime, n=c.createBufferSource(), b=c.createBuffer(1, c.sampleRate*0.08, c.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3); n.buffer=b; const f=c.createBiquadFilter(); f.type="lowpass"; f.frequency.value=700; const g=c.createGain(); g.gain.value=0.5; n.connect(f); f.connect(g); g.connect(c.destination); n.start(t); const o=c.createOscillator(); o.frequency.value=110*Math.pow(2,(OPEN[s]-45)/12); const g2=c.createGain(); g2.gain.setValueAtTime(0.25,t); g2.gain.exponentialRampToValueAtTime(0.0001,t+0.09); o.connect(g2); g2.connect(c.destination); o.start(t); o.stop(t+0.1); }catch(e){} }
  const api={ moveFinger, pluck, strum, setChord, click, buzz, deadNote,
    sleep:ms=>sleep(ms/sp()), beat:bpm=>60000/bpm/sp(), chord:n=>CH[n],
    board:html=>{ board.innerHTML=html||""; board.hidden=!html; }, shot:n=>shot(n), pip:on=>{ A.pip=!!on; $(".lp-pip").hidden=!on; },
    slow:on=>{ A.slow= on? 0.5 : 1; $(".lp-slow").hidden=!on; },
    mark:(s,f)=>{ if(!s){ XM.visible=false; return; } const p= f? target(s,f) : V(fx(0)-0.03, sy(s,fx(0)-0.03), STR_Z); XM.position.set(p.x,p.y,BOARD_Z+0.009); XM.visible=true; },
    turn:(o)=>yourTurn(o) };
  /* --- more actions for lessons beyond chords --- */
  const HLM=M(0x2f7be5,{emissive:0x2f7be5, emissiveIntensity:0.6});
  api.hl=(list)=>{ strings.forEach((st,i)=>{ st.m.material= list && list.includes(i+1)? HLM : st.base; }); };
  api.peg=(id, turns=1, ms=900)=>{ const p=PEGS[id]&&PEGS[id].userData.key; if(!p) return sleep(ms); const from=p.rotation.y, to=from+turns*Math.PI*2, t0=performance.now(); return new Promise(res=>{ const st=()=>{ const k=Math.min(1,(performance.now()-t0)/(ms/sp())); p.rotation.y=from+(to-from)*ease(k); if(k<1&&alive) requestAnimationFrame(st); else res(); }; st(); }); };
  api.pluckAt=(s, cents=0, v=0.6)=>{ note(OPEN[s]+cents/100, 0, v); strings[s-1].vib=1; };
  api.tune=async(s, steps=[-40,-22,-9,-2,0], noteName)=>{ for(const c of steps){ board.innerHTML=gauge(c, noteName||NN[OPEN[s]%12]); board.hidden=false; api.pluckAt(s,c); await api.peg(s, c<0? 0.35 : 0, 700); await sleep(500/sp()); } };
  const NN=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
  function gauge(c, nm){ const ok=Math.abs(c)<=3, x=150+Math.max(-50,Math.min(50,c))*2.6; let t=""; for(let i=-50;i<=50;i+=10){ const xx=150+i*2.6; t+=`<line x1="${xx}" x2="${xx}" y1="${i%50===0?40:46}" y2="58" stroke="currentColor" stroke-opacity=".5"/>`; }
    return `<div class="lp-gauge"><b style="color:${ok?"#1f9d6b":"#2f7be5"}">${nm}</b><span>${ok? "In tune" : c<0? `${-c} cents flat · tighten` : `${c} cents sharp · loosen`}</span><svg viewBox="0 0 300 70" width="100%"><rect x="140" y="38" width="20" height="22" rx="4" fill="#1f9d6b" opacity=".18"/>${t}<line x1="20" x2="280" y1="58" y2="58" stroke="currentColor" stroke-opacity=".5"/><line x1="${x}" x2="${x}" y1="30" y2="62" stroke="${ok?"#1f9d6b":"#2f7be5"}" stroke-width="4" stroke-linecap="round"/></svg></div>`; }
  const FM=[]; api.fretMark=(list)=>{ FM.forEach(m=>G.remove(m)); FM.length=0; (list||[]).forEach(n=>{ const x= n===0? NUT+0.003 : fx(n); const m=new THREE.Mesh(new THREE.PlaneGeometry(0.004,0.07), new THREE.MeshBasicMaterial({color:0x8b5cf6, transparent:true, opacity:0.9, depthTest:false})); m.renderOrder=7; m.position.set(x,0,BOARD_Z+0.006); G.add(m); FM.push(m); }); };
  api.harmonic=async(s, fret=12)=>{ const add={12:12,7:19,5:24}[fret]||12; note(OPEN[s]+add, 0, 0.45); strings[s-1].vib=0.5; await sleep(650/sp()); };
  api.art=(id,o)=>host.art(id,o);
  let stool=null; api.posture=async(kind, ms=1400)=>{ if(AVT) return sleep(ms/sp());   // the trial teacher keeps his playing position
    const to= kind==="classical"? {p:V(0.1,1.0,0.2), r:V(-0.05,0.1,0.62)} : {p:V(0.0,0.93,0.2), r:V(-0.08,0.12,0.2)};
    if(kind==="classical" && !stool){ stool=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.12,0.22), mat.chair); stool.position.set(0.11,0.06,0.42); T.add(stool); } if(kind!=="classical" && stool){ T.remove(stool); stool=null; }
    const fp=G.position.clone(), fr=V(G.rotation.x,G.rotation.y,G.rotation.z), t0=performance.now(); await new Promise(res=>{ const st=()=>{ const k=Math.min(1,(performance.now()-t0)/(ms/sp())), e=ease(k); G.position.copy(fp).lerp(to.p,e); G.rotation.set(fr.x+(to.r.x-fr.x)*e, fr.y+(to.r.y-fr.y)*e, fr.z+(to.r.z-fr.z)*e); if(k<1&&alive) requestAnimationFrame(st); else res(); }; st(); }); };
  api.kind=KIND;
  /* --- shapes, barre, lines, slurs and bends --- */
  const BAR=new THREE.Mesh(new THREE.CylinderGeometry(0.0062,0.0062,1,14), mat.skin); BAR.visible=false; G.add(BAR);
  function showBarre(b){ A.barre=b; if(!b){ BAR.visible=false; return; } const x=fx(b.f)+0.3*(fx(b.f-1)-fx(b.f)); const y1=sy(b.lo,x)-0.004, y2=sy(b.hi,x)+0.004; BAR.position.set(x,(y1+y2)/2,STR_Z+0.006); BAR.scale.set(1,Math.abs(y2-y1)+0.01,1); BAR.rotation.set(0,0,0); BAR.visible=true; }
  /* frets: low string → high (e.g. C = [-1,3,2,0,1,0]); fingers the same order (1–4, 0 none). A finger on several strings at one fret = barre. */
  api.shape=async(frets, fingers, ms=700)=>{ const n=frets.length, sOf=k=>n-k; const byF={}; fingers.forEach((fi,k)=>{ if(fi>0 && frets[k]>0) (byF[fi]=byF[fi]||[]).push(k); });
    let barre=null; const shape=[]; Object.entries(byF).forEach(([fi,ks])=>{ fi=+fi; if(ks.length>1){ const ss=ks.map(sOf); barre={f:frets[ks[0]], lo:Math.min(...ss), hi:Math.max(...ss)}; shape.push({finger:fi-1, s:barre.hi, f:barre.f}); } else shape.push({finger:fi-1, s:sOf(ks[0]), f:frets[ks[0]]}); });
    showBarre(null); await setChord(shape, ms); if(barre) showBarre(barre); A.mute=frets.map((f,k)=>f<0? sOf(k):0).filter(Boolean); };
  api.clear=async(ms=500)=>{ showBarre(null); A.mute=[]; await setChord([], ms); };
  api.chordStrum=async(down=true)=>{ const hi=NS, list=[]; for(let s=NS;s>=1;s--) if(!(A.mute||[]).includes(s)) list.push(s); if(!list.length) return; await strum(list[0], list[list.length-1], down); };
  const fingerFor=(f,pos)=> f<=0? -1 : Math.max(0,Math.min(3, f-pos-1));
  /* play a line: [[string, fret, finger?], ...] or "r" for a rest; pos = the fret under finger 1 minus 1 */
  api.seq=async(notes, bpm=80, pos=0, opts={})=>{ const beat=60000/bpm; for(let k=0;k<notes.length;k++){ const nt=notes[k]; if(nt==="r"){ await sleep(beat/sp()); continue; }
      const [st,f,fiIn,len=1]=nt; const fi= fiIn!=null? fiIn-1 : fingerFor(f,pos); if(opts.onNote) opts.onNote(k);
      if(f>0){ await moveFinger(fi, st, f, Math.min(260, beat*0.45)); } else if(opts.lift!==false){ Object.keys(A.held).forEach(i=>{ if(A.held[i].s===st) moveFinger(+i,null,null,200); }); }
      pluck(st, 0.6); RH.yWant=sy(st,-0.09)-0.008; await sleep(Math.max(60, beat*len - Math.min(260,beat*0.45))/sp()); } };
  api.hammer=async(st, f1, f2, fi1, fi2)=>{ if(f1>0) await moveFinger(fi1-1, st, f1, 400); pluck(st,0.6); await sleep(380/sp()); await moveFinger(fi2-1, st, f2, 120); note(OPEN[st]+f2,0,0.42); strings[st-1].vib=0.7; };
  api.pull=async(st, f1, f2, fi1, fi2)=>{ if(f2>0) await moveFinger(fi2-1, st, f2, 300); await moveFinger(fi1-1, st, f1, 300); pluck(st,0.6); await sleep(380/sp()); await moveFinger(fi1-1,null,null,140); note(OPEN[st]+f2,0,0.42); strings[st-1].vib=0.7; };
  api.slide=async(st, f1, f2, fi=1)=>{ await moveFinger(fi-1, st, f1, 400); pluck(st,0.6); await sleep(300/sp()); const dir=f2>f1?1:-1; for(let f=f1+dir; dir>0? f<=f2 : f>=f2; f+=dir){ await moveFinger(fi-1, st, f, 70); note(OPEN[st]+f,0, f===f2? 0.4 : 0.12); } };
  api.bend=async(st, f, semis=1, fi=3, release=false)=>{ await moveFinger(fi-1, st, f, 400); pluck(st,0.6); const steps=6; for(let k=1;k<=steps;k++){ await sleep(60/sp()); LH.tip[fi-1].y += (st>3? -1:1)*0.0016; note(OPEN[st]+f+semis*k/steps, 0, 0.16); strings[st-1].vib=0.6; }
    if(release){ await sleep(500/sp()); for(let k=steps-1;k>=0;k--){ await sleep(60/sp()); LH.tip[fi-1].y -= (st>3? -1:1)*0.0016; note(OPEN[st]+f+semis*k/steps, 0, 0.14); } } };
  api.vibrato=async(st, f, fi=3, width=0.3, ms=1600)=>{ await moveFinger(fi-1, st, f, 400); pluck(st,0.6); const base=LH.tip[fi-1].y, t0=performance.now(); let k=0; while(performance.now()-t0<ms/sp() && alive){ const ph=Math.sin(k*1.2); LH.tip[fi-1].y=base+ph*0.0012*(width/0.3); if(k%2===0) note(OPEN[st]+f+Math.max(0,ph)*width, 0, 0.1); k++; await sleep(90); } LH.tip[fi-1].y=base; };
  api.muteHand=(on)=>{ RH.palmMute=!!on; };
  api.palmNote=(st)=>{ try{ host.play(OPEN[st]+(fretted()[st]||0),0,0.35); }catch(e){} deadNote(st); strings[st-1].vib=0.3; };
  api.chuck=()=>{ for(let s=NS;s>=1;s--) deadNote(s); RH.yWant=-0.04; };
  /* strum a pattern string over beats: "D", "U", "-" (miss), "x" (chuck); 8 slots per bar by default */
  api.pattern=async(pat, bpm=80, bars=1, slots=8, opt={})=>{ const step=60000/bpm*4/slots; for(let b=0;b<bars;b++) for(let k=0;k<pat.length;k++){ const c=pat[k]; if(k%(slots/4)===0 && opt.click!==false) click(0,k===0); if(c==="D") await api.chordStrum(true); else if(c==="U") await api.chordStrum(false); else if(c==="x"){ api.chuck(); await sleep(60/sp()); } else if(c==="p"){ api.palmNote(NS); await sleep(60/sp()); } else { RH.yWant= k%2? -0.04:0.045; await sleep(60/sp()); } await sleep(Math.max(20,step-160)/sp()); } };
  /* notation on the board: a score spec (see lib.score) with a note cursor while it plays */
  api.score=(html)=>{ board.innerHTML=html; board.hidden=!html; };
  api.playScore=async(notes, bpm=80, opts={})=>{ const q=60000/bpm; const DY={ppp:0.18,pp:0.25,p:0.34,mp:0.45,mf:0.55,f:0.7,ff:0.85,fff:0.95};
    const order= opts.repeats? playOrder(notes) : notes.map((n,i)=>n&&n.p!==undefined? i : -1).filter(i=>i>=0);
    let vol=opts.vol||0.6, prevTie=null, k=0;
    for(const i of order){ const n=notes[i]; const el= opts.nohl? null : (opts.root? (board.querySelector(opts.root)||board) : board).querySelector(`[data-n="${i}"]`); if(!opts.nohl) board.querySelectorAll(opts.root? opts.root+" .on" : ".on").forEach(x=>x.classList.remove("on")); if(el){ el.classList.add("on"); try{ el.scrollIntoView({block:"nearest"}); }catch(e){} }
      if(n.dyn && DY[n.dyn]) vol=DY[n.dyn]; let d= n.pdur!==undefined? n.pdur : durOf(n); if(n.art==="f") d*=1.8;
      if(opts.click && (k===0 || opts.click==="all")) click(0,true); k++;
      const ps=[].concat(n.p).filter(p=>p && p!=="r"); const v= Math.min(1, vol+(n.art===">"||n.art==="^"?0.15:0));
      if(n.drum){ [].concat(n.drum).forEach(dr=>{ if(dr==="kick"){ deadNote(6); note(28,0,0.5); } else if(dr==="snare"){ deadNote(1); deadNote(2); click(0,true); } else click(0,false); }); }
      else if(ps.length && n.sound!==false){ const tied= prevTie && ps.join()===prevTie;
        if(!tied){ if(n.gr){ note(host.midi(n.gr)-12,0,v*0.8); await sleep(70/sp()); }
          ps.forEach((p,j)=>{ const m=(typeof n.m==="number")? n.m+j : host.midi(p)-12; note(m,0,v); }); }
        if(n.low && n.low.p && n.low.p!=="r" && !(n.low.held)) note(host.midi(n.low.p)-12,0,v*0.9);
        if(n.s && !tied){ if(n.f>0) moveFinger(n.fi? n.fi-1 : fingerFor(n.f, opts.pos||0), n.s, n.f, Math.min(220,q*d*0.4)); strings[n.s-1].vib=1; RH.yWant=sy(n.s,-0.09)-0.008; } }
      if(!ps.length && !n.drum && n.low && n.low.p && n.low.p!=="r") note(host.midi(n.low.p)-12,0,vol*0.9);
      prevTie= n.tie? ps.join() : null;
      await sleep(Math.max(0, q*d - (n.gr?70:0))/sp()); }
    if(!opts.nohl) board.querySelectorAll(".on").forEach(x=>x.classList.remove("on")); };
  /* a scene's code gets a guarded api: once the learner moves to another scene, its late calls do nothing (waits resolve at once) */
  const guard=(my)=>new Proxy(api,{ get:(t,k)=>{ const v=t[k]; if(typeof v!=="function") return v; return (...args)=>{ if(my!==gen) return (k==="beat")? v(...args) : Promise.resolve(); return v(...args); }; } });
  api.mus=(o)=>{ board.innerHTML=mus(o); board.hidden=false; };
  /* read-and-play view: staff in a window at the top, camera on the fretting hand, a caption for the current note */
  api.readView=(on, sh)=>{ board.classList.toggle("lp-top", !!on); if(on){ api.pip(false); shot(sh||"read"); } else { $(".lp-ncap").hidden=true; } };
  api.cap=(t)=>{ const c=$(".lp-ncap"); c.hidden=!t; c.textContent=t||""; };
  api.hl=(i)=>{ board.querySelectorAll(".on").forEach(x=>x.classList.remove("on")); const el=board.querySelector(`[data-n="${i}"]`); if(el){ el.classList.add("on"); try{ el.scrollIntoView({block:"nearest"}); }catch(e){} } };
  api.say=(t)=>say(t, gen);
  api.playNote=async(n, ms=700, opts={})=>{ const ps=[].concat(n.p).filter(p=>p&&p!=="r"); if(n.s && n.f>0){ moveFinger(n.fi? n.fi-1 : fingerFor(n.f, opts.pos||0), n.s, n.f, 260); await sleep(280/sp()); }
    ps.forEach((p,j)=>{ const m=(typeof n.m==="number")? n.m+j : host.midi(p)-12; note(m,0,0.62); }); if(n.low&&n.low.p&&n.low.p!=="r") note(host.midi(n.low.p)-12,0,0.55); if(n.s){ strings[n.s-1].vib=1; RH.yWant=sy(n.s,-0.09)-0.008; } await sleep(ms/sp()); };
  /* tone: try a rig preset for the length of a demo */
  api.rig=(name)=>{ try{ host.rig(name); }catch(e){} };
  api.pickup=(p)=>{ try{ host.pickup(p); }catch(e){} };
  api.ns=NS; api.bass=BASS;
  const CH={ Em:[{finger:1,s:5,f:2},{finger:2,s:4,f:2}], Am:[{finger:1,s:4,f:2},{finger:2,s:3,f:2},{finger:0,s:2,f:1}] };
  const PCS=new Proxy({},{get:(_,n)=>chordPcs(String(n))});
  function chordPcs(n){ const m=/^([A-G])([#b♯♭]?)(.*)$/.exec(n); if(!m) return [4,7,11]; let r={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(/[#♯]/.test(m[2])?1:/[b♭]/.test(m[2])?-1:0); const q=m[3];
    const iv= q==="m"?[0,3,7]: q==="7"?[0,4,7,10]: q==="maj7"?[0,4,7,11]: q==="m7"?[0,3,7,10]: q==="sus2"?[0,2,7]: q==="sus4"?[0,5,7]: q==="dim"?[0,3,6]: q==="add9"?[0,4,7,2]: [0,4,7];
    return iv.map(i=>(r+i+12)%12); }
  const chordName=n=>{ const m=/^([A-G][#b♯♭]?)(.*)$/.exec(n)||[0,n,""]; const q={m:" minor","":" major","7":"7",maj7:" major 7",m7:" minor 7",sus2:"sus2",sus4:"sus4"}[m[2]]; return m[1]+(q===undefined?m[2]:q); };

  /* ---------- camera shots ---------- */
  const SH={ wide:{t:()=>V(0.04,1.12,0.05), o:V(0.05,0.12,2.25), lbl:""}, fret:{t:()=>G.localToWorld(V(Math.min(fx(1.6), LH.palmX+0.012),0,STR_Z)), o:V(-0.04,0.2,0.32), lbl:"Fretting hand", follow:true},
    pick:{t:()=>G.localToWorld(V(-0.09,0,STR_Z)), o:V(0.06,0.16,0.48), lbl:"Picking hand"}, both:{t:()=>G.localToWorld(V(BASS?0.26:0.1,0.02,0)), o:V(0.02,0.16,BASS?1.95:1.32), lbl:"Both hands"}, face:{t:()=>V(0,1.5,0), o:V(0.02,0.05,1.0), lbl:""},
    read:{t:()=>G.localToWorld(V(Math.min(fx(BASS?2.2:1.8), LH.palmX+0.02),0,STR_Z)).add(V(0,0.07,0)), o:V(-0.05,0.2,BASS?0.36:0.4), lbl:"", follow:true},
    head:{t:()=>G.localToWorld(V(NUT+0.1,0,0)), o:V(-0.02,0.14,0.42), lbl:"Headstock"}, neck:{t:()=>G.localToWorld(V(fx(6),0,STR_Z)), o:V(-0.02,0.2,0.62), lbl:"The neck"}, body:{t:()=>G.localToWorld(V(-0.17,0,0)), o:V(0.04,0.18,0.62), lbl:"The body"} };
  let camFrom=null, camTo=null, camT=1, camDur=1100; const camPos=V(0.05,1.24,2.3), camLook=V(0.04,1.12,0.05);
  const CLOSE=new Set(["fret","pick","read","head","neck","body"]);    // close-ups: the room behind is softly blurred
  let curShot="wide"; function shot(name, ms=1100){ if(curShot==="open") ms=Math.max(ms,2200); curShot=name; const s=SH[name]; const tg=s.t(); camFrom={p:camPos.clone(), l:camLook.clone()}; camTo={p:tg.clone().add(s.o), l:tg}; camT=0; camDur=ms; shotLbl.textContent=s.lbl; shotLbl.classList.toggle("on",!!s.lbl); }
  const cam2=new THREE.PerspectiveCamera(38, 1.2, 0.02, 20);

  /* trial: lessons flagged avatar:"v2" use the rigged teacher in avatar2/ (falls back to this one if it can't load) */
  const TG=(host.teacher&&host.teacher())==="f"? "f" : "m";      // the learner's teacher choice: male or female (voice and 3D teacher)
  /* every lesson video uses the 3D teacher, except scripts that say  avatar:"off"  (posture lessons that need the standing/
     classical positions the simple teacher can show). Set AVATAR_ALL to false to go back to the old per-lesson flag. */
  const AVATAR_ALL=true;
  if(AVATAR_ALL? S.avatar!=="off" : S.avatar==="v2"){ try{ AVT=await (await import("./avatar2/avatar2.mjs")).attach({THREE, scene, T, G, SH, LH, RH, limbs, fx, STR_Z, BOARD_Z, MK, teacher:TG, bass:BASS, getCam:()=>cam}); }catch(e){ console.warn("avatar v2 unavailable, using the standard teacher", e); AVT=null; } }
  /* the studio room behind the teacher (room/); the plain background stays if it can't load */
  let ROOM=null; if(host.roomOn? host.roomOn() : true){ try{ ROOM=await (await import("./room/room.mjs")).attach({THREE, scene, floor}); }catch(e){ console.warn("room unavailable, plain background", e); ROOM=null; } }

  /* ---------- narration: recorded audio first, phone voice as fallback ---------- */
  let NARR=null, vbusy=null, speaking=false, level=0, analyser=null;
  /* recordings in the chosen teacher's voice (audio/<lesson>/m or /f); older single-voice recordings are a fallback */
  async function manifest(dir){ const has=host.voices? host.voices(dir) : TG; for(const d of (has.includes(TG)? [dir+"/"+TG, dir] : [dir])){ try{ const r=await fetch(new URL("audio/"+d+"/narration.json", import.meta.url)); if(r.ok){ const j=await r.json(); j.dir=d; return j; } }catch(e){} } return null; }
  let BANK=null; if(host.hasAudio("_notes")) BANK=await manifest("_notes");
  const AUD=S.audio||host.audioOf(lessonId); if(host.hasAudio(lessonId)) NARR=await manifest(AUD);
  const bufs={};
  function entry(text){ return (NARR&&NARR.lines[text]&&{e:NARR.lines[text], dir:NARR.dir}) || (BANK&&BANK.lines[text]&&{e:BANK.lines[text], dir:BANK.dir}) || null; }
  function getBuf(text){ const x=entry(text); if(!x) return null; if(!bufs[text]) bufs[text]=fetch(new URL("audio/"+x.dir+"/"+x.e.f, import.meta.url)).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>host.ctx().decodeAudioData(b,ok,no))).catch(()=>null); return bufs[text]; }
  function prefetch(i){ const sc=S.scenes[i]; if(!sc) return; sc.steps.forEach(st=>{ if(st.say) getBuf(st.say); }); }
  let curSrc=null, voiceQ=Promise.resolve();
  function stopVoice(){ voiceQ=Promise.resolve(); subT.forEach(clearTimeout); subT=[]; try{ curSrc&&curSrc.stop(); }catch(e){} curSrc=null; try{ if(speechSynthesis.speaking) speechSynthesis.cancel(); }catch(e){} speaking=false; if(AVT&&AVT.hush) AVT.hush(); }
  /* subtitles one sentence at a time, timed by length */
  let subT=[]; function subtitles(text, secs){ subT.forEach(clearTimeout); subT=[]; const parts=text.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g)||[text]; const total=text.length; let acc=0;
    parts.forEach(pt=>{ const at=acc/total*secs*1000; subT.push(setTimeout(()=>{ sub.textContent=pt.trim(); }, at)); acc+=pt.length; }); }
  /* one voice at a time: every line waits for the line before it to finish (skipped if the learner has moved on) */
  function say(text, my){ const p=voiceQ.then(async()=>{ if(my!==gen) return; const D=window.__lpDebug; if(D){ D.n++; D.max=Math.max(D.max,D.n); } try{ await sayNow(text, my); } finally { if(D) D.n--; } }); voiceQ=p.catch(()=>{}); return p; }
  async function sayNow(text, my){ sub.textContent=""; const p=getBuf(text);
    if(p){ const buf=await p; if(my!==gen) return; if(buf){ const c=host.ctx(); const src=c.createBufferSource(); src.buffer=buf; const g=c.createGain(); g.gain.value=1.15; if(!analyser){ analyser=c.createAnalyser(); analyser.fftSize=512; analyser.connect(c.destination); } src.connect(g); g.connect(analyser); curSrc=src; speaking=true; subtitles(text, buf.duration);
        return new Promise(res=>{ src.onended=()=>{ if(curSrc===src){ curSrc=null; speaking=false; } if(AVT&&AVT.hush) AVT.hush(); res(); }; const t0=c.currentTime+0.02; src.start(t0);
          if(AVT&&AVT.speak){ const x=entry(text); AVT.speak(x&&x.e.v, t0, ()=>c.currentTime); } }); } }
    subtitles(text, text.split(/\s+/).length*0.4); return speak(text, my); }
  /* phone voice: primed from the Play tap, a short gap after any cancel, default-voice retry, and a clear notice if it stays silent */
  let voiceOK=null, triedDefault=false;
  function speak(text, my){ if(!("speechSynthesis" in window)){ notice(); return sleep(text.split(/\s+/).length*380); }
    return new Promise(res=>{ let started=false, done=false; const fin=()=>{ if(done) return; done=true; speaking=false; res(); };
      const go=(useDefault)=>{ const u=new SpeechSynthesisUtterance(text); if(!useDefault){ try{ const v=host.voice(TG); if(v){ u.voice=v; u.lang=v.lang; } }catch(e){} } u.rate=0.98;
        u.onstart=()=>{ started=true; voiceOK=true; if(my===gen) speaking=true; }; u.onend=fin; u.onerror=fin; speechSynthesis.speak(u);
        setTimeout(()=>{ if(started||done||my!==gen) return; if(!useDefault && !triedDefault){ triedDefault=true; try{ speechSynthesis.cancel(); }catch(e){} setTimeout(()=>go(true),150); } else { voiceOK=false; notice(); } }, 1600); };
      go(triedDefault && voiceOK===null);
      setTimeout(fin, text.split(/\s+/).length*520+4000); }); }
  function notice(){ const n=$(".lp-notice"); n.hidden=false; n.textContent="Voice unavailable on this device (on iPhone, check the silent switch). Subtitles are on."; sub.classList.remove("off"); $(".lp-cc").classList.add("on"); setTimeout(()=>{ n.hidden=true; },6000); }
  function prime(){ if(NARR) return; try{ const u=new SpeechSynthesisUtterance(" "); u.volume=0; speechSynthesis.speak(u); }catch(e){} }

  /* ---------- "Your turn": pause; mic only if the learner switches it on ---------- */
  let turnDone=null, turnUnsub=null;
  function endTurn(){ if(turnUnsub){ turnUnsub(); turnUnsub=null; } try{ host.micStop(); }catch(e){} const t=$(".lp-turn"); t.hidden=true; t.innerHTML=""; }
  function yourTurn(o){ return new Promise(res=>{ const my=gen; const t=$(".lp-turn"); t.hidden=false;
    const fin=v=>{ endTurn(); turnDone=null; res(v); }; turnDone=fin;
    t.innerHTML=`<div class="lp-tk">Your turn</div><b>${o.title}</b><p>${o.text}</p><div class="lp-fb" aria-live="polite"></div>
      ${o.chord? `<button class="lp-mic"><span class="dot"></span>Turn on mic to check</button>`:""}
      <div class="lp-tb"><button class="lp-done">${o.chord? "Done, continue" : "Continue"}</button><button class="lp-skip">Skip to next section</button></div>`;
    const fb=t.querySelector(".lp-fb");
    t.querySelector(".lp-done").onclick=()=>fin("done"); t.querySelector(".lp-skip").onclick=()=>{ fin("skip"); run(cur+1); };
    const mic=t.querySelector(".lp-mic");
    if(mic) mic.onclick=async()=>{ if(turnUnsub){ endTurn(); t.hidden=false; mic.classList.remove("on"); mic.lastChild.textContent="Turn on mic to check"; return; }
      if(!(await host.micStart())) { fb.textContent="The microphone isn't available. You can still continue."; return; }
      mic.classList.add("on"); mic.lastChild.textContent="Listening… tap to turn off"; fb.textContent=`Strum ${chordName(o.chord)} once and let it ring.`;
      let good=0; turnUnsub=host.onChord(PCS[o.chord], r=>{ if(my!==gen) return;
        if(r.ok){ good++; fb.innerHTML=`<span class="ok">Nice, that's a clean ${chordName(o.chord)}! Every note rings.</span>`; if(good>=1){ setTimeout(()=>{ if(turnDone===fin) fin("heard"); }, 1800); } }
        else fb.textContent= r.missing? "Some notes are missing: arch your fingers so they don't touch the next string." : "An extra note is ringing: check which strings you strum."; }); };
  }); }

  /* ---------- render loop ---------- */
  let raf=0, last=performance.now(), alive=true; const lvl=new Uint8Array(256);
  function resize(){ const r=cv.parentElement.getBoundingClientRect(); R.setSize(r.width, r.height, false); cam.aspect=r.width/Math.max(1,r.height); cam.updateProjectionMatrix(); }
  addEventListener("resize", resize); resize(); const ro=new ResizeObserver(resize); ro.observe(cv.parentElement);
  let openT=0;       // a lesson opens on the whole teacher for two seconds, then glides in to the main view
  function frame(now){ if(!alive) return; const dt=Math.min(0.05,(now-last)/1000); last=now; const t=now/1000;
    if(curShot==="open" && (openT+=dt)>2) shot("wide");
    if(camT<1){ camT=Math.min(1,camT+dt*1000/camDur); const e=ease(camT); camPos.copy(camFrom.p).lerp(camTo.p,e); camLook.copy(camFrom.l).lerp(camTo.l,e); }
    else if(SH[curShot] && SH[curShot].follow){ const tg=SH[curShot].t(); camLook.lerp(tg, Math.min(1,dt*3)); camPos.lerp(tg.clone().add(SH[curShot].o), Math.min(1,dt*3)); }
    cam.position.copy(camPos); cam.lookAt(camLook);
    if(window.__lpCamOverride){ const o=window.__lpCamOverride; cam.position.set(...o.p); cam.lookAt(...o.l); }      // test hook only
    if(analyser && curSrc){ analyser.getByteTimeDomainData(lvl); let m=0; for(let i=0;i<lvl.length;i+=4) m=Math.max(m,Math.abs(lvl[i]-128)); level+= (m/60-level)*0.5; } else level*=0.8;
    head.rotation.y=Math.sin(t*0.6)*0.05; head.rotation.x=Math.sin(t*0.9)*0.025+(speaking?Math.sin(t*3.1)*0.015:0); torso.scale.x=1+Math.sin(t*1.4)*0.006;
    mouth.scale.y= curSrc? 0.18+Math.min(1,level)*1.1 : speaking? 0.25+Math.abs(Math.sin(t*11)*Math.sin(t*4.3))*0.9 : 0.18;
    RH.y+= (RH.yWant-RH.y)*Math.min(1,dt*22*A.slow+dt*4); if(Math.abs(RH.yWant-RH.y)<0.004) RH.yWant=0.035; RH.rot=(RH.y-0.035)*8;
    strings.forEach(s=>{ if(s.vib>0.001){ s.vib*=Math.pow(0.02,dt); s.m.scale.x=s.m.scale.z=1+s.vib*2.2; s.m.position.z=(s.a.z+s.b.z)/2+Math.sin(t*90)*0.0007*s.vib; } });
    { const ks=Object.keys(A.held).map(Number); const want= ks.length? ks.reduce((acc,i)=>acc+LH.tip[i].x-(1.5-i)*0.019+0.004,0)/ks.length : LH.palmX; LH.palmX+=(want-LH.palmX)*Math.min(1,dt*6); }
    for(let i=0;i<4;i++){ if(!A.held[i] && !(A.moving&&A.moving[i])) LH.tip[i].lerp(restTip(i), Math.min(1,dt*6)); }
    poseLeft(); poseRight(t); if(AVT) AVT.update(t, dt, level, !!curSrc||speaking);
    const SZ=R.getSize(new THREE.Vector2()); R.setScissorTest(false); R.setViewport(0,0,SZ.x,SZ.y);
    if(ROOM){ ROOM.draw(R, cam, CLOSE.has(curShot), dt, [0,0,SZ.x,SZ.y]); R.autoClear=false; R.clearDepth(); R.render(scene,cam); R.autoClear=true; } else R.render(scene,cam);
    if(A.pip){ const pw=Math.round(SZ.x*0.42), ph=Math.round(pw*0.8), x=SZ.x-pw-10, y=SZ.y-ph-10; const tg=SH.pick.t(); cam2.position.copy(tg).add(V(0.06,0.16,0.44)); cam2.lookAt(tg); cam2.aspect=pw/ph; cam2.updateProjectionMatrix();
      R.setScissorTest(true); R.setScissor(x,y,pw,ph); R.setViewport(x,y,pw,ph);
      if(ROOM){ ROOM.draw(R, cam2, true, 0, [x,y,pw,ph], true); R.autoClear=false; R.clearDepth(); R.render(scene,cam2); R.autoClear=true; } else R.render(scene,cam2);
      R.setScissorTest(false); const pe=$(".lp-pip"); pe.style.width=pw+"px"; pe.style.height=ph+"px"; }
    raf=requestAnimationFrame(frame); }
  raf=requestAnimationFrame(frame);

  /* ---------- scene engine ---------- */
  let gen=0, cur=-1, running=false;
  const scenesEl=$(".lp-scenes"); S.scenes.forEach((sc,i)=>{ const b=document.createElement("button"); b.type="button"; b.setAttribute("role","tab"); b.textContent=sc.label; b.onclick=()=>{ host.ctx(); prime(); run(i); }; scenesEl.appendChild(b); });
  function reset(){ try{ host.rig(null); host.pickup(null); }catch(e){} stopVoice(); if(turnDone){ const f=turnDone; turnDone=null; f("leave"); } endTurn(); api.pip(false); api.slow(false); api.mark(null); api.readView(false); }
  async function run(i){ gen++; const my=gen; reset(); if(i<0||i>=S.scenes.length) return;
    cur=i; [...scenesEl.children].forEach((b,k)=>{ b.classList.toggle("on",k===i); b.classList.toggle("seen",k<i); b.setAttribute("aria-selected",String(k===i)); }); scenesEl.children[i].scrollIntoView({inline:"center", block:"nearest", behavior:"smooth"});
    const sc=S.scenes[i]; running=true; setPlayIcon(); board.hidden=!sc.board; if(sc.board) board.innerHTML=sc.board; shot(sc.shot); if(sc.pip) api.pip(true); prefetch(i); prefetch(i+1);
    if(sc.chord!==undefined) setChord(sc.chord? CH[sc.chord] : []);
    for(const st of sc.steps){ if(my!==gen) return;
      if(st.turn){ await yourTurn(st.turn); if(my!==gen) return; continue; }
      await Promise.all([ st.say? say(st.say,my) : Promise.resolve(), st.do? st.do(guard(my)) : Promise.resolve() ]); if(my!==gen) return; if(st.shot) shot(st.shot); await sleep(300); }
    if(my!==gen) return; running=false; setPlayIcon();
    if(sc.end){ sub.innerHTML=""; host.endCard(sub, S); return; }
    if(i+1<S.scenes.length) run(i+1); }
  function setPlayIcon(){ $(".lp-play").innerHTML=host.icon(running?"pause":"playf",26,2.4); $(".lp-play").setAttribute("aria-label",running?"Pause":"Play"); }
  $(".lp-play").onclick=()=>{ host.ctx(); prime(); if(running){ gen++; reset(); running=false; setPlayIcon(); sub.textContent="Paused. Press play to replay this section."; } else run(Math.max(0,cur)); };
  $(".lp-prev").onclick=()=>{ host.ctx(); prime(); run(Math.max(0,cur-1)); }; $(".lp-next").onclick=()=>{ host.ctx(); prime(); run(Math.min(S.scenes.length-1,cur+1)); };
  $(".lp-rate").onclick=e=>{ A.speed= A.speed===1? 0.75 : A.speed===0.75? 1.25 : 1; e.currentTarget.textContent=A.speed+"×"; };
  $(".lp-cc").onclick=e=>{ e.currentTarget.classList.toggle("on"); sub.classList.toggle("off"); };
  function close(){ alive=false; gen++; reset(); if(AVT){ try{ AVT.dispose(); }catch(e){} AVT=null; } if(ROOM){ try{ ROOM.dispose(); }catch(e){} ROOM=null; } cancelAnimationFrame(raf); removeEventListener("resize",resize); ro.disconnect(); R.dispose(); root.remove(); document.body.classList.remove("lp-open"); }
  $(".lp-x").onclick=close; root.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  shot(SH.open && cam.aspect<1.4 && !matchMedia("(prefers-reduced-motion: reduce)").matches? "open" : "wide", 1); setChord([],1); prefetch(0); setTimeout(()=>S.scenes.forEach((_,i)=>prefetch(i)), 400);   // the whole lesson's narration, so a slow connection doesn't stall it later
  sub.textContent= NARR? "Press play to start." : "Press play to start. Turn your sound on (and the silent switch off for the voice).";
  $(".lp-play").focus();
  return { close };
}
