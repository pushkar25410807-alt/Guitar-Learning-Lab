/* Teacher avatar, trial version 2: a rigged 3D teacher (made in Blender from CC0 MakeHuman parts) that replaces the
   simple teacher for lessons flagged with  avatar:"v2"  in their script. It reads the same hand data the player already
   computes (fingertip targets, strum position) and poses a real skeleton from it.
   Self-contained: delete this folder (or the flag) and the player draws the original teacher as before.
   If anything here fails, attach() throws and the player keeps the original teacher. */
import { GLTFLoader, MeshoptDecoder } from "./gltf.js";

export async function attach(ctx){
  const { THREE, scene, T, G, SH, LH, RH, limbs, fx, STR_Z, BOARD_Z, MK } = ctx;
  const V=(x,y,z)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion();
  const base=new URL("./", import.meta.url);
  const [gltf, info]=await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL("teacher.glb", base).href),
    fetch(new URL("teacher.json", base)).then(r=>{ if(!r.ok) throw new Error("teacher.json"); return r.json(); }) ]);
  const AV=gltf.scene; AV.position.y=-info.feet_y;
  const B={}; const meshes=[];
  AV.traverse(o=>{ if(o.isBone) B[o.name.replace(/[.\s]/g,"")]=o; if(o.isMesh){ o.frustumCulled=false; meshes.push(o);
      const ms=[].concat(o.material); ms.forEach(m=>{ if(m.map) m.map.anisotropy=4; if(m.alphaTest===0 && m.transparent){ m.alphaTest=0.4; m.transparent=false; } }); } });
  const need=["upperarm01L","lowerarm01L","lowerarm02L","wristL","upperarm01R","lowerarm01R","lowerarm02R","wristR","upperleg01L","upperleg01R","lowerleg01L","lowerleg01R","head"];
  need.forEach(n=>{ if(!B[n]) throw new Error("avatar bone missing: "+n); });

  /* ---------- hide the simple teacher, keep the guitar and the markers ---------- */
  const hidden=[];
  const hide=o=>{ if(o && o.visible){ o.visible=false; hidden.push(o); } };
  T.children.forEach(c=>{ if(c!==G) hide(c); });
  limbs.forEach(l=>{ hide(l); hide(l.userData.j); hide(l.userData.j0); }); hide(RH.pick);
  scene.add(AV);

  /* ---------- the guitar sits where it sat in the Blender pose ---------- */
  const gu=V(...info.guitar.u), gv=V(...info.guitar.v), gw=V(...info.guitar.w);
  const G0={ p:V(...info.guitar.origin).add(V(0,-info.feet_y,0)), q:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(gu,gv,gw)) };
  G.position.copy(G0.p); G.quaternion.copy(G0.q); G.updateMatrixWorld(true);

  /* a stool under the teacher, and the floor at his feet (the floor is already at y=0) */
  const stoolM=new THREE.MeshStandardMaterial({color:0x5b6578, roughness:0.7});
  AV.updateMatrixWorld(true);
  const W=(b)=>b.getWorldPosition(V(0,0,0)), WQ=(b)=>b.getWorldQuaternion(Q());

  /* ---------- rest data ---------- */
  const rest={}; Object.entries(B).forEach(([n,b])=>{ rest[n]=b.quaternion.clone(); });
  const childAxis=(b,c)=>c.position.clone().normalize();              // a bone points at its child (bone-local)
  const ax={ ua_L:childAxis(B.upperarm01L,B.upperarm02L||B.lowerarm01L), ua_R:childAxis(B.upperarm01R,B.upperarm02R||B.lowerarm01R) };
  const len=(n)=>{ const r=info.bones[n]; return r? Math.hypot(r.tail[0]-r.head[0], r.tail[1]-r.head[1], r.tail[2]-r.head[2]) : 0.02; };

  function setWorldQuat(b, qw){ const pq=b.parent? WQ(b.parent) : Q(); b.quaternion.copy(pq.invert().multiply(qw)); b.updateMatrixWorld(true); }
  function rotWorld(b, axis, ang){ const qw=WQ(b); setWorldQuat(b, new THREE.Quaternion().setFromAxisAngle(axis, ang).multiply(qw)); }
  function aim(b, axisLocal, target){ const p=W(b), qw=WQ(b); const cur=axisLocal.clone().applyQuaternion(qw).normalize(); const want=target.clone().sub(p).normalize();
    setWorldQuat(b, Q().setFromUnitVectors(cur, want).multiply(qw)); }

  /* ---------- seated pose (same rotations as in Blender) ---------- */
  const X=V(1,0,0), Y=V(0,1,0);
  function seat(){ for(const s of ["L","R"]){ const ul=B["upperleg01"+s], ll=B["lowerleg01"+s];
      rotWorld(ul, X, -info.seat.thigh*Math.PI/180); rotWorld(ll, X, info.seat.knee*Math.PI/180); rotWorld(ul, Y, (s==="L"?1:-1)*8*info.seat.spread*Math.PI/180); } }
  seat(); AV.updateMatrixWorld(true);
  const legSnap={}; ["upperleg01L","upperleg01R","lowerleg01L","lowerleg01R"].forEach(n=>legSnap[n]=B[n].quaternion.clone());
  { const hip=W(B.upperleg01R), knee=W(B.lowerleg01R); const seatY=Math.min(hip.y,knee.y)-0.075;
    const top=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.04,32), stoolM); top.position.set(0, seatY-0.02, hip.z-0.03);
    const post=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,Math.max(0.05,seatY-0.04),12), stoolM); post.position.set(0,(seatY-0.04)/2, hip.z-0.03);
    scene.add(top, post); var stoolParts=[top,post]; }

  /* hinge axis of each elbow at rest: the forearm folds toward the front */
  const upDir=s=>W(B["lowerarm01"+s]).sub(W(B["upperarm01"+s])).normalize();
  const hingeLocal={}; for(const s of ["L","R"]){ const u=upDir(s); const h=u.clone().cross(V(0,0,1)).normalize(); hingeLocal[s]=h.applyQuaternion(WQ(B["upperarm01"+s]).invert()); }
  /* hand frame at rest: finger direction (wrist -> middle knuckle) and knuckle line (little -> index), in wrist-local space */
  const handRest={};
  for(const s of ["L","R"]){ const wq=WQ(B["wrist"+s]).invert(), wp=W(B["wrist"+s]);
    const mid=W(B["finger3-1"+s]||B["metacarpal2"+s]).sub(wp).applyQuaternion(wq).normalize();
    const lat=W(B["finger2-1"+s]).sub(W(B["finger5-1"+s])).applyQuaternion(wq).normalize(); handRest[s]={f:mid, l:lat}; }
  const basis=(f,l)=>{ const F=f.clone().normalize(); const L=l.clone().sub(F.clone().multiplyScalar(l.dot(F))).normalize(); const N=F.clone().cross(L); return new THREE.Matrix4().makeBasis(F,L,N); };

  /* ---------- arm: two-bone solve with a natural elbow, wrist set from the hand frame, twist spread along the forearm ---------- */
  const armLen={}; for(const s of ["L","R"]){ armLen[s]=[W(B["lowerarm01"+s]).distanceTo(W(B["upperarm01"+s])), W(B["wrist"+s]).distanceTo(W(B["lowerarm01"+s]))]; }
  function solveArm(s, wristT, pole, fdir, ldir){
    const ua=B["upperarm01"+s], la1=B["lowerarm01"+s], la2=B["lowerarm02"+s], wr=B["wrist"+s];
    [ua, B["upperarm02"+s], la1, la2, wr].forEach(b=>{ if(b){ b.quaternion.copy(rest[b.name.replace(/[.\s]/g,"")]); } }); ua.updateMatrixWorld(true);
    const S=W(ua), [l1,l2]=armLen[s]; const d=wristT.clone().sub(S); let dist=Math.min(d.length(), l1+l2-1e-4); const dir=d.normalize();
    const c=(l1*l1+dist*dist-l2*l2)/(2*l1*dist), sn=Math.sqrt(Math.max(0,1-c*c));
    const pl=pole.clone().sub(S); const pp=pl.sub(dir.clone().multiplyScalar(pl.dot(dir))).normalize();
    const elbow=S.clone().add(dir.clone().multiplyScalar(l1*c)).add(pp.multiplyScalar(l1*sn));
    aim(ua, ax["ua_"+s], elbow);
    /* roll the upper arm so the elbow bends about its natural hinge */
    const uDir=elbow.clone().sub(S).normalize(), fDir=wristT.clone().sub(elbow).normalize();
    const want=uDir.clone().cross(fDir); if(want.lengthSq()>1e-8){ want.normalize(); const cur=hingeLocal[s].clone().applyQuaternion(WQ(ua));
      cur.sub(uDir.clone().multiplyScalar(cur.dot(uDir))).normalize(); let ang=Math.acos(Math.max(-1,Math.min(1,cur.dot(want)))); if(cur.clone().cross(want).dot(uDir)<0) ang=-ang; rotWorld(ua, uDir, ang); }
    aim(la1, la2? la2.position.clone().normalize() : wr.position.clone().normalize(), wristT);
    /* wrist orientation from the wanted finger direction and knuckle line */
    const R=basis(fdir, ldir).multiply(basis(handRest[s].f, handRest[s].l).transpose()); const qw=new THREE.Quaternion().setFromRotationMatrix(R);
    setWorldQuat(wr, qw);
    /* spread the twist: 30% upper forearm, 70% lower forearm, the wrist keeps only the bend */
    const axisL=wr.position.clone().normalize(); const lq=wr.quaternion.clone(); const pr=V(lq.x,lq.y,lq.z); const proj=axisL.clone().multiplyScalar(pr.dot(axisL));
    const tw=new THREE.Quaternion(proj.x,proj.y,proj.z,lq.w).normalize(); let tang=2*Math.atan2(V(tw.x,tw.y,tw.z).length(), tw.w); if(V(tw.x,tw.y,tw.z).dot(axisL)<0) tang=-tang; if(tang>Math.PI) tang-=2*Math.PI; if(tang<-Math.PI) tang+=2*Math.PI;
    const fa=W(wr).sub(W(la1)).normalize();
    rotWorld(la1, fa, 0.3*tang); if(la2) rotWorld(la2, fa, 0.7*tang); setWorldQuat(wr, qw);
    /* bend amount drives the wrist corrective */
    const handDir=fdir.clone().normalize(); return Math.acos(Math.max(-1,Math.min(1,fa.dot(handDir))))*180/Math.PI;
  }
  /* ---------- fingers ---------- */
  const FN=[2,3,4,5];               // index, middle, ring, little
  function palmFrame(s){ const wq=WQ(B["wrist"+s]); const f=handRest[s].f.clone().applyQuaternion(wq), l=handRest[s].l.clone().applyQuaternion(wq);
    const n=(s==="L"? f.clone().cross(l) : l.clone().cross(f)).normalize(); const hinge=f.clone().cross(n).normalize(); return {f,l,n,hinge}; }
  function resetFinger(s, k){ for(let j=1;j<=3;j++){ const b=B[`finger${k}-${j}${s}`]; if(b) b.quaternion.copy(rest[b.name.replace(/[.\s]/g,"")]); } }
  /* bones point along their local axis toward the child; the last phalanx has no child, so use the same axis as the one before it */
  const boneAxis={}; Object.values(B).forEach(b=>{ const c=b.children.find(x=>x.isBone); if(c) boneAxis[b.name]=c.position.clone().normalize(); });
  function tipOf(s,k){ const b3=B[`finger${k}-3${s}`], b2=B[`finger${k}-2${s}`]; const ax3=boneAxis[b3.name]||boneAxis[b2.name]||V(0,1,0);
    return W(b3).add(ax3.clone().applyQuaternion(WQ(b3)).multiplyScalar(len(`finger${k}-3.${s}`)*0.92)); }
  function curlFinger(s, k, angs){ const {hinge}=palmFrame(s); for(let j=1;j<=3;j++){ const b=B[`finger${k}-${j}${s}`]; if(b) rotWorld(b, hinge, angs[j-1]*Math.PI/180); } }
  function spread(s, k, target, n){ const b1=B[`finger${k}-1${s}`]; const p=W(b1); const cur=tipOf(s,k).sub(p), tg=target.clone().sub(p);
    cur.sub(n.clone().multiplyScalar(cur.dot(n))); tg.sub(n.clone().multiplyScalar(tg.dot(n)));
    if(cur.lengthSq()<1e-10 || tg.lengthSq()<1e-10) return; let a=cur.angleTo(tg); if(cur.clone().cross(tg).dot(n)<0) a=-a; rotWorld(b1, n, Math.max(-0.3,Math.min(0.3,a))); }
  function curl(s, k, target, iters){ const b1=B[`finger${k}-1${s}`], b2=B[`finger${k}-2${s}`]; const {n}=palmFrame(s);
    const hinge=W(b2).sub(W(b1)).normalize().cross(n).normalize(); const acc=[0,0,0];
    for(let it=0; it<iters; it++) for(let j=3;j>=1;j--){ const b=B[`finger${k}-${j}${s}`]; if(!b) continue; const p=W(b), e=tipOf(s,k);
      const a=e.sub(p), t=target.clone().sub(p); a.sub(hinge.clone().multiplyScalar(a.dot(hinge))); t.sub(hinge.clone().multiplyScalar(t.dot(hinge)));
      if(a.lengthSq()<1e-10||t.lengthSq()<1e-10) continue; let ang=a.angleTo(t); if(a.clone().cross(t).dot(hinge)<0) ang=-ang;
      const lo=-0.1-acc[j-1], hi=(j===1?1.6:1.9)-acc[j-1]; ang=Math.max(lo,Math.min(hi,ang))*0.9; acc[j-1]+=ang; rotWorld(b, hinge, ang); } }
  function reachFinger(s, k, target){ resetFinger(s,k); B["wrist"+s].updateMatrixWorld(true); const {n}=palmFrame(s);
    spread(s,k,target,n); curl(s,k,target,8);
    for(let r=0;r<4;r++){ spread(s,k,target,n); curl(s,k,target,4); } }
  /* ---------- morph targets (wrist correctives) ---------- */
  const morph=[]; meshes.forEach(m=>{ const d=m.morphTargetDictionary; if(d && ("wristfix_L" in d)) morph.push(m); });
  function setMorph(name, v){ morph.forEach(m=>{ const i=m.morphTargetDictionary[name]; if(i!=null) m.morphTargetInfluences[i]=v; }); }

  /* ---------- a pick in the strumming hand ---------- */
  const pickM=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.0014,20), new THREE.MeshStandardMaterial({color:0xb0322a, roughness:0.35}));
  scene.add(pickM);

  /* ---------- cameras: the fixed shots follow the new teacher ---------- */
  const oldSH={ wide:SH.wide.t, face:SH.face.t, fretO:SH.fret.o.clone(), readO:SH.read.o.clone() };
  SH.fret.o.set(0.03,0.3,0.26); SH.read.o.set(0.0,0.3,0.34);     // look down onto the fretboard so every fingertip shows
  SH.wide.t=()=>W(B.spine01||B.head).add(V(0.02,-0.1,0)); SH.face.t=()=>W(B.head).add(V(0,0.07,0));

  /* ---------- per frame ---------- */
  const gl=(x,y,z)=>G.localToWorld(V(x,y,z)), gd=(x,y,z)=>V(x,y,z).applyQuaternion(G.getWorldQuaternion(Q())).normalize();
  const jaw=B.jaw||null, jawRest=jaw? jaw.quaternion.clone() : null; const head=B.head, headRest=head.quaternion.clone();
  const OFF={ L:{dx:0.03, y:-0.12, z:BOARD_Z+0.005, fw:0.6}, R:{x:-0.11, y:0.065, z:0.09} };
  function update(t, dt, level, talking){
    G.updateMatrixWorld(true);
    /* fretting hand: wrist under the neck, knuckles just in front of its lower edge, fingers arching onto the strings */
    const px=LH.palmX; const wl=gl(px+OFF.L.dx, OFF.L.y, OFF.L.z);
    const bendL=solveArm("L", wl, gl(px+0.1,-0.45,-0.25).add(V(0,-0.2,-0.1)), gd(0,1,OFF.L.fw), gd(1,0,0));
    for(let i=0;i<4;i++){ if(MK[i].visible) reachFinger("L", FN[i], G.localToWorld(LH.tip[i].clone())); else { resetFinger("L",FN[i]); curlFinger("L",FN[i],[14,22,14]); } }
    resetFinger("L",1); curlFinger("L",1,[5,15,10]);
    /* strumming hand: back of the hand out, palm to the strings, rides with the strum */
    const sy_=OFF.R.y+(RH.y-0.035)*1.0; const wr=gl(OFF.R.x, sy_, OFF.R.z);
    const bendR=solveArm("R", wr, gl(-0.38,0.9,0.25), gd(0.15,-1,-0.25), gd(1,0,0));
    resetFinger("R",2); curlFinger("R",2,[45,70,45]); [3,4,5].forEach(k=>{ resetFinger("R",k); curlFinger("R",k,[30,45,30]); }); resetFinger("R",1); curlFinger("R",1,[5,25,15]);
    { const a=W(B["finger1-3R"]||B["finger1-2R"]), b=W(B["finger2-2R"]); pickM.position.copy(a).lerp(b,0.5); pickM.quaternion.setFromUnitVectors(V(0,1,0), a.clone().sub(b).normalize()); }
    setMorph("wristfix_L", Math.min(1, bendL/38)); setMorph("wristfix_R", Math.min(1, bendR/22));
    /* head and jaw */
    head.quaternion.copy(headRest); rotWorld(head, V(0,1,0), Math.sin(t*0.6)*0.05); rotWorld(head, V(1,0,0), Math.sin(t*0.9)*0.025+(talking?Math.sin(t*3.1)*0.015:0)+0.06);
    if(jaw){ jaw.quaternion.copy(jawRest); const open=talking? Math.min(1,level)*0.22 : 0; if(open>0) rotWorld(jaw, V(1,0,0), open); }
  }
  function dispose(){ scene.remove(AV); stoolParts.forEach(o=>scene.remove(o)); scene.remove(pickM); hidden.forEach(o=>o.visible=true); SH.wide.t=oldSH.wide; SH.face.t=oldSH.face; SH.fret.o.copy(oldSH.fretO); SH.read.o.copy(oldSH.readO);
    AV.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); [].concat(o.material).forEach(m=>{ if(m.map) m.map.dispose(); m.dispose(); }); } }); }
  if(window.__lpAvDebug) window.__lpAvDebug.api={ B, W, tipOf, palmFrame, LH, G, MK };      // test hook (only when a test sets it)
  return { update, dispose, bones:B };
}
