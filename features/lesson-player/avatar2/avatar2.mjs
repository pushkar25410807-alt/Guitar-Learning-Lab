/* 3D teachers (male and female, made in Blender from CC0 MakeHuman parts) that replace the simple teacher for lessons
   flagged with  avatar:"v2"  in their script. They read the same hand data the player already computes (fingertip
   targets, strum position) and pose a real skeleton from it, lip-sync to the recorded narration (mouth shapes made
   with Rhubarb Lip Sync), blink, look at the camera or the fretting hand, and breathe.
   Self-contained: delete this folder (or the flag) and the player draws the original teacher as before.
   If anything here fails, attach() throws and the player keeps the original teacher. */
import { GLTFLoader, MeshoptDecoder } from "./gltf.js";

export async function attach(ctx){
  const { THREE, scene, T, G, SH, LH, RH, limbs, fx, STR_Z, BOARD_Z, MK } = ctx;
  const TEACH = ctx.teacher==="f"? "f" : "m";
  const getCam = ctx.getCam || (()=>null);
  const V=(x,y,z)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion();
  const base=new URL("./", import.meta.url);
  const [gltf, info]=await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL(`teacher_${TEACH}.glb`, base).href),
    fetch(new URL(`teacher_${TEACH}.json`, base)).then(r=>{ if(!r.ok) throw new Error("teacher json"); return r.json(); }) ]);
  const AV=gltf.scene; AV.position.y=-info.feet_y;
  const B={}; const meshes=[];
  AV.traverse(o=>{ if(o.isBone) B[o.name.replace(/[.\s]/g,"")]=o; if(o.isMesh){ o.frustumCulled=false; meshes.push(o); [].concat(o.material).forEach(m=>{ if(m.map) m.map.anisotropy=4; }); } });
  /* hair: a solid core that writes depth, plus a blended copy for the soft edges (so the fringe shows, as in Blender) */
  for(const m of meshes.slice()){ const mat=[].concat(m.material)[0], nm=(mat.name||"")+" "+(m.name||"");
    if(/hair/i.test(nm) && m.isSkinnedMesh){ mat.transparent=false; mat.alphaTest=0.5; mat.depthWrite=true;
      const soft=mat.clone(); soft.transparent=true; soft.alphaTest=0.03; soft.depthWrite=false;
      const m2=new THREE.SkinnedMesh(m.geometry, soft); m2.position.copy(m.position); m2.quaternion.copy(m.quaternion); m2.scale.copy(m.scale);
      m.parent.add(m2); m2.bind(m.skeleton, m.bindMatrix); m2.frustumCulled=false; m2.renderOrder=2; }
    else if(/jacket/i.test(nm)){ mat.side=THREE.DoubleSide; }        // the inside of the jacket / shrug shows through its openings
    else if(/eyebrow|eyelash|print/i.test(nm)){ mat.transparent=true; mat.alphaTest=0.03; mat.depthWrite=false; m.renderOrder=2;
      if(/print/i.test(nm)){ mat.polygonOffset=true; mat.polygonOffsetFactor=-2; mat.polygonOffsetUnits=-2; } } }
  /* the sneakers' tall socks run up inside the jeans and poke through the narrow legs: drop the part the jeans cover */
  AV.updateMatrixWorld(true);
  for(const m of meshes){ if(!/shoes/i.test(([].concat(m.material)[0].name||"")+" "+m.name) || !m.geometry.index) continue;
    const p=m.geometry.attributes.position, ix=m.geometry.index, v=V(0,0,0), y=[], keep=[];
    for(let i=0;i<p.count;i++) y.push(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).y-AV.position.y);
    for(let i=0;i<ix.count;i+=3){ const t=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)]; if(Math.min(...t.map(k=>y[k]))<0.115) keep.push(...t); }
    m.geometry.setIndex(keep); }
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
  G.position.copy(G0.p); G.quaternion.copy(G0.q);
  /* the app's guitar body is larger than the one the pose was made with: lift it off the right thigh and away from the
     chest a little so nothing passes through it (measured: no thigh, jacket or tee vertices inside the body) */
  const FIT={ m:{g:[0,0.065,0.05], thigh:18}, f:{g:[0,0.065,0.05], thigh:18} }[TEACH];
  G.position.add(V(...FIT.g).applyQuaternion(G.quaternion)); G.updateMatrixWorld(true);

  /* a stool under the teacher, and the floor at his feet (the floor is already at y=0) */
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
  /* right thigh a little lower, shin kept upright, so the guitar rests on top of it */
  rotWorld(B.upperleg01R, X, FIT.thigh*Math.PI/180); rotWorld(B.lowerleg01R, X, -FIT.thigh*Math.PI/180); AV.updateMatrixWorld(true);
  const legSnap={}; ["upperleg01L","upperleg01R","lowerleg01L","lowerleg01R"].forEach(n=>legSnap[n]=B[n].quaternion.clone());
  /* a drum throne: grey woven-fabric saddle seat on a black tripod (single legs, short braces to a lower collar) */
  { const hip=W(B.upperleg01R), knee=W(B.lowerleg01R);
    /* the seat goes right under the lowest point of the seated hips (measured on the posed clothes), so the teacher sits on it */
    let low=1e9; const vp=V();
    AV.updateMatrixWorld(true); AV.traverse(m=>{ if(!m.isSkinnedMesh) return; m.skeleton.update(); const n=m.geometry.attributes.position.count;
      for(let i=0;i<n;i+=2){ m.getVertexPosition(i,vp); m.localToWorld(vp); if(Math.abs(vp.x)<0.17 && vp.z>hip.z-0.16 && vp.z<hip.z && vp.y<hip.y && vp.y<low) low=vp.y; } });
    const seatY=(low<1e8? low+0.008 : Math.min(hip.y,knee.y)-0.075), cz=hip.z-0.08;
    var stoolParts=[];
    const M=(c,r,m)=>new THREE.MeshStandardMaterial({color:c, roughness:r, metalness:m||0});
    const add=(g,m,x,y,z)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); stoolParts.push(o); return o; };
    const rod=(m,r,p0,p1)=>{ const L=p0.distanceTo(p1), o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,12),m); o.position.copy(p0).lerp(p1,0.5); o.quaternion.setFromUnitVectors(V(0,1,0), p1.clone().sub(p0).normalize()); stoolParts.push(o); return o; };
      const F="heather", cv=document.createElement("canvas"); cv.width=cv.height=256; const g=cv.getContext("2d"); const R=(a,b)=>a+Math.random()*(b-a);
      if(F==="heather"){ g.fillStyle="#55585d"; g.fillRect(0,0,256,256); for(let y=0;y<256;y+=2) for(let x=0;x<256;x+=2){ const v=R(-26,26)|0; g.fillStyle=`rgb(${85+v},${88+v},${93+v})`; g.fillRect(x,y,2,2); }
        g.globalAlpha=.25; for(let y=0;y<256;y+=4){ g.fillStyle="#2c2e31"; g.fillRect(0,y,256,1); } for(let x=0;x<256;x+=4){ g.fillStyle="#7a7d82"; g.fillRect(x,0,1,256); } }
      const tx=new THREE.CanvasTexture(cv); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; tx.repeat.set(3,1); try{ tx.colorSpace=THREE.SRGBColorSpace; }catch(e){}
      const fab=new THREE.MeshStandardMaterial({map:tx, bumpMap:tx, bumpScale:0.01, roughness:1}), band=M(0x2a2c30,0.7), lm=M(0x1d1e21,0.35,0.6), H=0.09;
      const st=add(new THREE.CylinderGeometry(0.17,0.16,H,48), fab, 0, seatY-H/2, cz); st.scale.set(1.1,1,0.92);
      const back=add(new THREE.SphereGeometry(0.1,24,12,0,Math.PI*2,0,Math.PI/2), fab, 0, seatY-0.01, cz-0.07); back.scale.set(1.6,0.45,0.9);
      const bd=add(new THREE.CylinderGeometry(0.163,0.163,0.012,48), band, 0, seatY-H*0.55, cz); bd.scale.set(1.13,1,0.95);
      add(new THREE.CylinderGeometry(0.03,0.03,0.03,16), lm, 0, seatY-H-0.015, cz);                      // seat clamp
      add(new THREE.CylinderGeometry(0.017,0.017,seatY-H-0.02,14), lm, 0, (seatY-H)/2+0.0, cz);          // column
      const hub=seatY*0.42, lowC=seatY*0.16;
      add(new THREE.CylinderGeometry(0.026,0.026,0.03,16), lm, 0, hub, cz); add(new THREE.CylinderGeometry(0.024,0.024,0.025,16), lm, 0, lowC, cz);   // two collars
      for(let i=0;i<3;i++){ const a=i*2*Math.PI/3+Math.PI/2, top=V(Math.cos(a)*0.022,hub,cz+Math.sin(a)*0.022), f=V(Math.cos(a)*0.24,0.012,cz+Math.sin(a)*0.24);
        rod(lm,0.0105,top,f);                                                              // one leg
        const mid=top.clone().lerp(f,0.55); rod(lm,0.0075,V(Math.cos(a)*0.02,lowC,cz+Math.sin(a)*0.02),mid);   // a short brace from the lower collar to the leg
        const ft=add(new THREE.CylinderGeometry(0.018,0.02,0.016,12), M(0x0e0e0f,0.9), f.x, 0.008, f.z); }
    scene.add(...stoolParts); }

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
  /* finger spread: the hand sits a little further off the board so held fingers arch down onto the strings, and each
     fingertip is staggered slightly along its fret space (index toward the nut, little finger toward the body),
     as real hands do, so neighbouring fingers on the same fret do not merge. Tips stay inside their marker rings. */
  const SPREAD={ fan:0.003, arch:0.022, drop:0 };
  /* ---------- morph targets (wrist correctives) ---------- */
  const morph=[]; meshes.forEach(m=>{ if(m.morphTargetDictionary && m.morphTargetInfluences) morph.push(m); });
  function setMorph(name, v){ morph.forEach(m=>{ const i=m.morphTargetDictionary[name]; if(i!=null) m.morphTargetInfluences[i]=v; }); }

  /* ---------- telling the fingers apart: coloured fingertip caps and numbered markers in the same colours ---------- */
  const FCOL=[0xe5484d, 0x2f7be5, 0x1f9d6b, 0xf5a524];         // 1 index, 2 middle, 3 ring, 4 little
  const caps=[];
  FN.forEach((k,i)=>{ const b=B[`finger${k}-3L`]; if(!b) return; const {n}=palmFrame("L"); const back=n.clone().negate().applyQuaternion(WQ(b).invert()).normalize();
    const ax3=(boneAxis[b.name]||V(0,1,0)).clone(); const L3=len(`finger${k}-3.L`);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(0.0042,16,10), new THREE.MeshStandardMaterial({color:FCOL[i], roughness:0.4}));
    cap.scale.set(1,1,1); cap.position.copy(ax3.multiplyScalar(L3*0.62)).add(back.multiplyScalar(0.0052)); b.add(cap); caps.push(cap); });
  const mkSaved=MK.map(m=>({ geo:m.geometry, children:m.children.slice() }));
  const label=(txt,col)=>{ const c=document.createElement("canvas"); c.width=c.height=64; const g=c.getContext("2d"); g.fillStyle="#"+col.toString(16).padStart(6,"0"); g.beginPath(); g.arc(32,32,30,0,7); g.fill();
    g.fillStyle="#fff"; g.font="bold 40px system-ui,sans-serif"; g.textAlign="center"; g.textBaseline="middle"; g.fillText(txt,32,34); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t, depthTest:false, transparent:true})); sp.scale.set(0.0075,0.0075,1); sp.renderOrder=7; return sp; };
  const tags=MK.map((m,i)=>{ const sp=label(String(i+1), FCOL[i]); sp.position.set(0.012,0.0,0.004); m.add(sp); return sp; });

  /* ---------- a pick in the strumming hand ---------- */
  const pickM=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.0014,20), new THREE.MeshStandardMaterial({color:0xb0322a, roughness:0.35}));
  scene.add(pickM);

  /* a soft front fill so the face reads like the renders */
  const fill=new THREE.DirectionalLight(0xfff1e6, 0.55); fill.position.set(-0.6,1.6,2.4); fill.target.position.set(0,1.1,0); scene.add(fill, fill.target);

  /* ---------- cameras: the fixed shots follow the new teacher ---------- */
  const oldSH={ wide:SH.wide.t, face:SH.face.t, fretO:SH.fret.o.clone(), readO:SH.read.o.clone() };
  /* fretting-hand close-up: straight in front of the fretboard (along its normal), a little from above, so the fingers stand apart */
  G.updateMatrixWorld(true); SH.fret.o.copy(new THREE.Vector3(0,0,1).transformDirection(G.matrixWorld).multiplyScalar(0.30)).add(new THREE.Vector3(0,0.04,0));
  SH.read.o.set(0.0,0.3,0.34);
  if(window.__lpCamO) window.__lpCamO(SH.fret.o, G, THREE);   // test hook only
  SH.face.t=()=>W(B.head).add(V(0,0.07,0));
  /* the main view shows the whole guitar; the opening view shows the whole teacher, shoes included */
  SH.wide.t=()=>V(0.04,0.895,0.05); SH.wide.o=V(0.03,0.245,2.67);
  SH.open={ t:()=>V(0.04,0.82,0.05), o:V(0.03,0.23,3.15), lbl:"" };
  if(ctx.bass){ SH.wide.t=SH.open.t=()=>V(0.06,0.82,0.05); SH.wide.o=SH.open.o; }        // a bass is longer: stay on the opening view, so its headstock fits

  /* ---------- per frame ---------- */
  const gl=(x,y,z)=>G.localToWorld(V(x,y,z)), gd=(x,y,z)=>V(x,y,z).applyQuaternion(G.getWorldQuaternion(Q())).normalize();
  const jaw=B.jaw||null, jawRest=jaw? jaw.quaternion.clone() : null; const head=B.head, headRest=head.quaternion.clone();
  const OFF={ L:{dx:0.03, y:-0.12, z:BOARD_Z+0.005, fw:0.6}, R:{x:-0.11, dy:0.07, z:0.09, px:-0.105, sy:1.0, by:-0.004, pz:0.004, poleZ:0.25} };
  /* per-teacher fit (measured: fingertips land inside their rings, the pick crosses all six strings) */
  const TUNE={ m:{ L:{fw:0.4} }, f:{ L:{fw:0.35, dx:0.015}, S:{arch:0.008} } }[TEACH];
  Object.assign(OFF.L, TUNE.L||{}); Object.assign(OFF.R, TUNE.R||{}); Object.assign(SPREAD, TUNE.S||{});
  /* smoothing state */
  const fw=[0,0,0,0];                        // 0 = resting finger, 1 = reaching its target
  const qPrev={};                            // last finger/arm rotations, for easing between frames
  let wlS=null, pickOff=V(0,0,0);
  const ease=(k,dt)=>1-Math.exp(-dt/k);
  function snapFinger(s,k){ return [1,2,3].map(j=>B[`finger${k}-${j}${s}`].quaternion.clone()); }
  function setFinger(s,k,qs){ [1,2,3].forEach((j,i)=>B[`finger${k}-${j}${s}`].quaternion.copy(qs[i])); B[`finger${k}-1${s}`].updateMatrixWorld(true); }
  function pickPos(){ const a=W(B["finger1-3R"]||B["finger1-2R"]), b=W(B["finger2-2R"]); return a.lerp(b,0.5); }
  /* ---------- face: lip sync from the recorded mouth shapes, blinks, gaze, breathing ---------- */
  /* Rhubarb shapes -> jaw opening (radians) and lip morphs. A closed (m b p), B teeth (most consonants), C open (eh),
     D wide open (ah), E rounded (oh), F pucker (oo w), G f/v, H l, X rest. */
  const VIS={ A:{jaw:0.0, vis_compression:0.7}, B:{jaw:0.05, vis_puller:0.15}, C:{jaw:0.12, vis_puller:0.25, vis_retraction:0.2},
    D:{jaw:0.2, vis_retraction:0.1}, E:{jaw:0.11, vis_pursing:0.55}, F:{jaw:0.04, vis_pursing:0.85, vis_protusion:0.45},
    G:{jaw:0.03, vis_eversion:0.0, vis_compression:0.35}, H:{jaw:0.13}, X:{jaw:0.0} };
  const UNITS=["vis_pursing","vis_protusion","vis_compression","vis_puller","vis_retraction","vis_eversion"];
  const mouthW=Object.fromEntries(UNITS.map(u=>[u,0])); let jawW=0;
  let cues=null, cueT0=0, cueNow=null, cueI=0;
  function speak(v, t0, now){ cues=null; if(!v){ return; } cues=v.split(",").map(x=>({t:parseInt(x,10)/100, s:x.replace(/^[0-9]+/,"")})); cueT0=t0; cueNow=now; cueI=0; }
  function hush(){ cues=null; }
  const eyeL=B["eyeL"], eyeR=B["eyeR"], eyeRest={L:eyeL&&eyeL.quaternion.clone(), R:eyeR&&eyeR.quaternion.clone()};
  const spine=[B.spine03, B.spine05].filter(Boolean), spineRest=spine.map(b=>b.quaternion.clone());
  let blinkAt=1.5, blinkPh=-1, gazeYaw=0, gazePitch=0;
  function face(t, dt, level, talking){
    /* mouth: current shape from the cue list while a recorded line plays, else a gentle level-driven fallback */
    let want={jaw:0};
    if(cues && cueNow){ const el=cueNow()-cueT0;
      if(el>=0){ while(cueI+1<cues.length && cues[cueI+1].t<=el) cueI++; want=VIS[cues[cueI].s]||VIS.X; if(el>cues[cues.length-1].t+0.4) cues=null; } }
    else if(talking){ want={jaw:Math.min(1,level)*0.16, vis_puller:0.1}; }
    const k=1-Math.exp(-dt/0.045);
    jawW+=((want.jaw||0)-jawW)*k; UNITS.forEach(u=>{ mouthW[u]+=((want[u]||0)-mouthW[u])*k; setMorph(u, mouthW[u]); });
    if(jaw){ jaw.quaternion.copy(jawRest); if(jawW>0.002) rotWorld(jaw, V(1,0,0), jawW); }
    /* blinks every 2.5-5.5 s (sometimes a double blink); 0.16 s each */
    if(blinkPh<0 && t>blinkAt && !(window.__lpAvDebug&&window.__lpAvDebug.freeze)){ blinkPh=0; }
    let bw=0; if(blinkPh>=0){ blinkPh+=dt/0.16; bw=Math.sin(Math.min(1,blinkPh)*Math.PI); if(blinkPh>=1){ blinkPh=-1; blinkAt=t+(Math.random()<0.15? 0.25 : 2.5+Math.random()*3); } }
    setMorph("blink_L", bw); setMorph("blink_R", bw);
    /* gaze: at the fretting hand while fingers are placed, else at the camera */
    /* while talking the teacher looks at the learner (the camera); between lines, a glance at the fretting hand */
    const cam=getCam(); const fretting=MK.some(m=>m.visible) && !talking;
    const tgt= fretting? G.localToWorld(V(LH.palmX,0,STR_Z)) : (cam? cam.position.clone() : W(head).add(V(0,0,2)));
    const hp=W(head), d=tgt.clone().sub(hp); const yaw=Math.atan2(d.x, d.z), pitch=Math.atan2(d.y, Math.hypot(d.x,d.z));
    const kg=1-Math.exp(-dt/0.35); gazeYaw+=(Math.max(-0.5,Math.min(0.5,yaw))-gazeYaw)*kg; gazePitch+=(Math.max(-0.6,Math.min(0.25,pitch))-gazePitch)*kg;
    head.quaternion.copy(headRest);
    rotWorld(head, V(0,1,0), gazeYaw*0.5+Math.sin(t*0.6)*0.03); rotWorld(head, V(1,0,0), -gazePitch*0.6+Math.sin(t*0.9)*0.015+(talking?Math.sin(t*3.1)*0.012:0)+0.03);
    [[eyeL,"L"],[eyeR,"R"]].forEach(([e,sd])=>{ if(!e) return; e.quaternion.copy(eyeRest[sd]); e.updateMatrixWorld(true);
      const ax=V(0,1,0), p=W(e), cur=ax.clone().applyQuaternion(WQ(e)).normalize(), wantD=tgt.clone().sub(p).normalize();
      /* eyes turn at most ~12 degrees (more and the lids, which do not follow, would make them look closed) */
      const ang=cur.angleTo(wantD), lim=0.2; const q=Q().setFromUnitVectors(cur, wantD);
      if(ang>lim) q.slerp(Q(), 1-lim/ang); setWorldQuat(e, q.multiply(WQ(e))); });
  }
  function breathe(t){ spine.forEach((b,i)=>{ b.quaternion.copy(spineRest[i]); rotWorld(b, V(1,0,0), Math.sin(t*1.6)*0.006*(i?0.6:1)); }); }
  function update(t, dt, level, talking){
    if(window.__lpAvDebug && window.__lpAvDebug.freeze) t=window.__lpAvDebug.freeze;      // tests: hold every idle motion still
    dt=Math.min(Math.max(dt||0.016,0.001),0.1); breathe(t); AV.updateMatrixWorld(true); G.updateMatrixWorld(true);
    /* fretting hand: wrist under the neck, eased to its new place when the hand moves along the neck */
    const px=LH.palmX; const wlT=gl(px+OFF.L.dx, OFF.L.y+SPREAD.drop, OFF.L.z+SPREAD.arch); wlS=wlS? wlS.lerp(wlT, ease(0.11,dt)) : wlT.clone();
    const bendL=solveArm("L", wlS, gl(px+0.1,-0.45,-0.25).add(V(0,-0.2,-0.1)), gd(0,1,OFF.L.fw), gd(1,0,0));
    for(let i=0;i<4;i++){ const k=FN[i];
      fw[i]+=((MK[i].visible?1:0)-fw[i])*ease(0.09,dt);
      resetFinger("L",k); curlFinger("L",k,[14,22,14]); const qi=snapFinger("L",k);
      let qs=qi;
      if(fw[i]>0.01){ reachFinger("L", k, G.localToWorld(LH.tip[i].clone().add(V(-(k-3.5)*SPREAD.fan,0,0)))); const qr=snapFinger("L",k); qs=qi.map((q,j)=>q.clone().slerp(qr[j], fw[i])); }
      const key="L"+k; if(qPrev[key]) qs=qs.map((q,j)=>qPrev[key][j].clone().slerp(q, ease(0.045,dt)));
      qPrev[key]=qs.map(q=>q.clone()); setFinger("L",k,qs); }
    resetFinger("L",1); curlFinger("L",1,[5,15,10]);
    /* strumming hand: steer the wrist so the pick itself follows the strum, from above string 6 to below string 1 */
    const pickT=gl(OFF.R.px, RH.y*OFF.R.sy+OFF.R.by, STR_Z+OFF.R.pz);
    const fdirR=gd(0.15+RH.rot*0.06, -1, -0.25);
    let bendR=0;
    for(let pass=0; pass<2; pass++){ const wr=gl(OFF.R.x, RH.y*OFF.R.sy+OFF.R.by+OFF.R.dy, OFF.R.z).add(pickOff);
      bendR=solveArm("R", wr, gl(-0.38,0.9,OFF.R.poleZ), fdirR, gd(1,0,0));
      resetFinger("R",2); curlFinger("R",2,[45,70,45]); [3,4,5].forEach(k=>{ resetFinger("R",k); curlFinger("R",k,[30,45,30]); }); resetFinger("R",1); curlFinger("R",1,[5,25,15]);
      const err=pickT.clone().sub(pickPos()); pickOff.add(err.multiplyScalar(pass===0?0.9:0.5)); if(pickOff.length()>0.12) pickOff.setLength(0.12); }
    { const a=W(B["finger1-3R"]||B["finger1-2R"]), b=W(B["finger2-2R"]); pickM.position.copy(a).lerp(b,0.5); pickM.quaternion.setFromUnitVectors(V(0,1,0), a.clone().sub(b).normalize()); }
    setMorph("wristfix_L", Math.min(1, bendL/38)); setMorph("wristfix_R", Math.min(1, bendR/22));
    /* finger colours on the markers */
    MK.forEach((m,i)=>{ m.material.color.setHex(FCOL[i]); m.material.opacity=0.95; });
    face(t, dt, level, talking);
    if(window.__lpAvDebug){ const D=window.__lpAvDebug; (D.log=D.log||[]).push({t, pick:G.worldToLocal(pickPos()).toArray(), want:G.worldToLocal(pickT.clone()).toArray(), rhy:RH.y,
      tips:FN.map(k=>G.worldToLocal(tipOf("L",k)).toArray()), tgt:LH.tip.map(v=>v.toArray()), vis:MK.map(m=>m.visible), wr:W(B.wristL).toArray(), q:FN.map(k=>B[`finger${k}-1L`].quaternion.toArray())}); if(D.log.length>4000) D.log.shift(); }
  }
  function dispose(){ scene.remove(fill, fill.target); tags.forEach((sp,i)=>{ MK[i].remove(sp); sp.material.map.dispose(); sp.material.dispose(); }); scene.remove(AV); stoolParts.forEach(o=>scene.remove(o)); scene.remove(pickM); hidden.forEach(o=>o.visible=true); SH.wide.t=oldSH.wide; SH.face.t=oldSH.face; SH.fret.o.copy(oldSH.fretO); SH.read.o.copy(oldSH.readO);
    AV.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); [].concat(o.material).forEach(m=>{ if(m.map) m.map.dispose(); m.dispose(); }); } }); }
  if(window.__lpAvDebug) window.__lpAvDebug.api={ SPREAD, OFF, B, W, tipOf, palmFrame, LH, G, MK, meshes, mouthW, get jawW(){ return jawW; }, get gaze(){ return [gazeYaw, gazePitch]; }, get blink(){ return blinkPh; } };      // test hook (only when a test sets it)
  return { update, dispose, speak, hush, bones:B };
}
