/* The studio room behind the teacher: dusty-blue wall, oak floor, an electric guitar, a snake plant, three canvases
   under a slim wooden picture light, and a tall two-way floor lamp at the left.
   Made in Blender (Cycles) with the walls' lighting baked into one texture, so it looks like the approved renders and
   costs almost nothing to draw. It is drawn first, then the lesson scene on top, so it can never hide the teacher.
   In close-up shots it is softly blurred so the hands stand out.
   Self-contained: delete this folder and the lessons go back to the plain background. */
import { GLTFLoader, MeshoptDecoder } from "../avatar2/gltf.js";

export async function attach({ THREE, scene, floor }){
  /* the rug chosen in Settings → Studio room: a picture that travels with the room file, or the ivory weave drawn here ("weave") */
  let RUG="facets"; try{ RUG=App.S.get("lessonRug","facets"); }catch(e){}
  const rugPic= RUG!=="weave"&&/^[a-z]+$/.test(RUG)? new THREE.TextureLoader().loadAsync(new URL(`rug_${RUG}.webp`, import.meta.url).href).catch(()=>null) : null, late=new Promise(r=>setTimeout(r,8000,null));   // no picture (or a stuck one): the drawn rug
  /* the planter's pattern (hexagons, diamonds, wave; "plain" is the ribbed black one drawn here): its face, and the light that creeps up it from the LED */
  let PAT="hexagons"; try{ PAT=App.S.get("lessonPlanterPattern","hexagons"); }catch(e){}
  const patPics= ["hexagons","diamonds","wave"].includes(PAT)? Promise.all(["planter_","planter_glow_"].map(f=>new THREE.TextureLoader().loadAsync(new URL(`${f}${PAT}.webp`, import.meta.url).href))).catch(()=>null) : null;
  /* the wall and skirting without any baked shadow, and each object's shadow on its own (made by blender/wallfix.py) */
  const fixPic=new THREE.TextureLoader().loadAsync(new URL("wallfix.webp", import.meta.url).href).then(t=>t.image).catch(()=>null);
  let ART="clock"; try{ if(!window.App||!App.S||App.S.get("lessonWall","clock")!=="clock") ART="frames"; }catch(e){}
  const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL("room.glb", import.meta.url).href);
  /* the floor lamp: the LED column drawn here, or the studio lamp from its own file */
  let studio=null; try{ const k=App.S.get("lessonFloorLamp","led"); if(k==="bronze"||k==="black"){ const m=await import(new URL("studio-lamp.mjs", import.meta.url).href); studio=o=>m.studioLamp(THREE, gltf.scene, Object.assign(o,{casing:k})); } }catch(e){ console.warn("room: studio lamp skipped", e); }
  const room=new THREE.Scene(); room.add(gltf.scene);
  gltf.scene.traverse(o=>{ if(!o.isMesh) return; o.frustumCulled=true;
    const m=o.material;
    if(/room_shell/.test(m.name||"") || (m.emissiveMap && !m.map)){ o.material=new THREE.MeshBasicMaterial({map:m.emissiveMap}); o.material.map.anisotropy=4; m.dispose(); }
    else if(m.map) m.map.anisotropy=4; });
  /* the acoustic guitar on its floor stand at the left was mostly hidden by the teacher: it goes, and two warm lamps come in */
  { const drop=[]; gltf.scene.traverse(o=>{ if(!o.isMesh) return; const n=(o.material&&o.material.name)||"";
      if(/^g3_/.test(n)) drop.push(o);
      else if(n==="hanger"){ o.geometry.computeBoundingBox(); const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if(bb.max.x<-0.4 && bb.min.y<0.1) drop.push(o); } });
    drop.forEach(o=>o.parent&&o.parent.remove(o));
    /* the plant stands 9 cm and the wall guitar 3 cm further right than in the room file, and the three canvases hang 3 cm higher */
    const PDX=0.09, GDX=0.03, ADY=0.03;
    eraseStandShadow(THREE, gltf.scene, PDX, await Promise.race([fixPic,late]), GDX, ART==="frames"? ADY : null);
    gltf.scene.traverse(o=>{ if(o.isMesh && /^tB_instrument_trio/.test((o.material&&o.material.name)||"")){ const w=new THREE.Vector3(); o.getWorldPosition(w); w.y+=ADY; o.parent.worldToLocal(w); o.position.copy(w); } });
    gltf.scene.traverse(o=>{ if(o.isMesh && /^(pot|soil|snake2?)$/.test((o.material&&o.material.name)||"")){ const w=new THREE.Vector3(); o.getWorldPosition(w); w.x+=PDX; o.parent.worldToLocal(w); o.position.copy(w); } });
    const wallGuitar=[]; gltf.scene.traverse(o=>{ if(!o.isMesh) return; const n=(o.material&&o.material.name)||""; if(/^g2_/.test(n)||n==="hanger") wallGuitar.push(o); });
    wallGuitar.forEach(o=>{ const w=new THREE.Vector3(); o.getWorldPosition(w); w.x+=GDX; o.parent.worldToLocal(w); o.position.copy(w); }); }
  walnutFloor(THREE, gltf.scene);
  lamps(THREE, gltf.scene, await (rugPic&&Promise.race([rugPic,late])), await (patPics&&Promise.race([patPics,late])), studio);
  /* wall art: the record clock (default) or the three canvases, chosen in Settings → Studio room */
  try{ if(ART==="clock") recordClock(THREE, gltf.scene); }catch(e){ console.warn("room: record clock skipped", e); }
  /* the props (guitars, plant, canvases) are lit like the teacher */
  room.add(new THREE.HemisphereLight(0xffffff, 0xb4bfcf, 1.7));
  const sun=new THREE.DirectionalLight(0xfff4e8, 1.5); sun.position.set(0.6,2.4,3.0); room.add(sun);
  room.background=new THREE.Color(0x9fb1c2);
  /* the lesson scene keeps its own lights; its plain background, fog and floor disc step aside */
  const saved={ bg:scene.background, fog:scene.fog, floor:floor&&floor.visible };
  scene.background=null; scene.fog=null; if(floor) floor.visible=false;

  /* soft blur for close-ups: the room is drawn small into a target, blurred twice, and stretched over the view */
  const mkRT=()=>new THREE.WebGLRenderTarget(4,4,{ type:THREE.HalfFloatType, depthBuffer:true });   // linear light, converted once on screen
  const rtA=mkRT(), rtB=mkRT();
  const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const blurMat=new THREE.ShaderMaterial({ uniforms:{ tex:{value:null}, dir:{value:new THREE.Vector2()} }, depthTest:false, depthWrite:false,
    vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader:"uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv; void main(){ vec4 c=texture2D(tex,vUv)*0.2270270270;"+
      "c+=texture2D(tex,vUv+dir*1.3846153846)*0.3162162162; c+=texture2D(tex,vUv-dir*1.3846153846)*0.3162162162;"+
      "c+=texture2D(tex,vUv+dir*3.2307692308)*0.0702702703; c+=texture2D(tex,vUv-dir*3.2307692308)*0.0702702703; gl_FragColor=c; }" });
  const showMat=new THREE.MeshBasicMaterial({ map:null, transparent:true, depthTest:false, depthWrite:false, toneMapped:false });
  const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2), blurMat), quadScene=new THREE.Scene(); quadScene.add(quad);
  let mix=0;                       // 0 sharp, 1 fully blurred (eased between shots)

  function draw(R, cam, close, dt, vp, instant){
    if(instant) { if(close) mix=1; } else mix+=((close?1:0)-mix)*Math.min(1,(dt||0)*4);
    R.render(room, cam);                                    // sharp room into the current viewport
    if(mix<0.02) return;
    const w=Math.max(8,Math.round(vp[2]/5)), h=Math.max(8,Math.round(vp[3]/5));
    if(rtA.width!==w||rtA.height!==h){ rtA.setSize(w,h); rtB.setSize(w,h); }
    const prevRT=R.getRenderTarget(), vpS=new THREE.Vector4(), scS=new THREE.Vector4(), sct=R.getScissorTest();
    R.getViewport(vpS); R.getScissor(scS);
    R.setRenderTarget(rtA); R.setScissorTest(false); R.setViewport(0,0,w,h); R.clear(); R.render(room, cam);
    quad.material=blurMat;
    for(let pass=0; pass<2; pass++){
      blurMat.uniforms.tex.value=rtA.texture; blurMat.uniforms.dir.value.set(1/w,0); R.setRenderTarget(rtB); R.render(quadScene, quadCam);
      blurMat.uniforms.tex.value=rtB.texture; blurMat.uniforms.dir.value.set(0,1/h); R.setRenderTarget(rtA); R.render(quadScene, quadCam); }
    R.setRenderTarget(prevRT); R.setViewport(vpS); R.setScissor(scS); R.setScissorTest(sct);
    showMat.map=rtA.texture; showMat.opacity=mix; quad.material=showMat;
    const ac=R.autoClear; R.autoClear=false; R.render(quadScene, quadCam); R.autoClear=ac;
  }
  function dispose(){ scene.background=saved.bg; scene.fog=saved.fog; if(floor) floor.visible=saved.floor;
    rtA.dispose(); rtB.dispose(); blurMat.dispose(); showMat.dispose(); quad.geometry.dispose();
    gltf.scene.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); [].concat(o.material).forEach(m=>{ if(m.map) m.map.dispose(); if(m.matcap) m.matcap.dispose(); m.dispose(); }); } }); }
  if(window.__lpAvDebug){ window.__lpAvDebug.lesson=scene; window.__lpAvDebug.room=room; }         // test hook (only when a test sets it)
  return { draw, dispose, scene:room };
}

/* Two warm-white lamps (one colour for both glows):
   - a tall two-way floor lamp near the left edge: black base plate, wooden frame, an LED strip open on the front and
     the back; the back strip washes the wall behind it, the front strip glows softly
   - a slim wooden picture light above the three canvases, casting one soft cone of light down over all three
   The glows are drawn additively over the baked wall, so they cost almost nothing. */
const WARM=[255,200,128];
function glowTex(THREE, kind, rgb){ const c=document.createElement("canvas"); c.width=c.height=256; const g=c.getContext("2d"); const [r,gg,b]=rgb||WARM;
  if(kind==="round"){ const gr=g.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,`rgba(${r},${gg},${b},1)`); gr.addColorStop(.35,`rgba(${r},${gg},${b},.45)`); gr.addColorStop(1,`rgba(${r},${gg},${b},0)`); g.fillStyle=gr; g.fillRect(0,0,256,256); }
  else if(kind==="column"){ // a soft wash beside a tall light: strongest in the middle, fading sideways and towards both ends
    for(let y=0;y<256;y++){ const t=y/255, v=Math.min(1, Math.sin(Math.PI*t)*1.6);
      const gr=g.createLinearGradient(0,0,256,0); gr.addColorStop(0,`rgba(${r},${gg},${b},0)`); gr.addColorStop(.3,`rgba(${r},${gg},${b},${.45*v})`); gr.addColorStop(.5,`rgba(${r},${gg},${b},${v})`); gr.addColorStop(.7,`rgba(${r},${gg},${b},${.45*v})`); gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);
      g.fillStyle=gr; g.fillRect(0,y,256,1); } }
  else { // light spilling down and outward from the full length of a bar: as wide as the bar at the top (the middle 60%),
         // spreading to the whole width at the bottom, brightest under the bar and fading downwards
    // the cone's edges run at an angle straight from the bar's ends; the light softens inside that line, never beyond it
    for(let y=0;y<256;y++){ const t=y/255, half=128*(0.6+0.4*t), soft=Math.max(1.5, 34*t), fall=Math.pow(1-t,1.5);
      const gr=g.createLinearGradient(128-half,0,128+half,0), e=Math.min(.49, soft/(2*half));
      gr.addColorStop(0,`rgba(${r},${gg},${b},0)`); gr.addColorStop(e,`rgba(${r},${gg},${b},${fall})`); gr.addColorStop(1-e,`rgba(${r},${gg},${b},${fall})`); gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);
      g.fillStyle=gr; g.fillRect(0,y,256,1); } }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
function lamps(THREE, root, rugTex, pat, studio){
  const warm=new THREE.Color(`rgb(${WARM.join(",")})`);
  const add=(geo,mat,x,y,z)=>{ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); root.add(m); return m; };
  const glow=(tex,w,h,x,y,z,op,tint)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:tex, transparent:true, opacity:op, blending: tint? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite:false, toneMapped:false})); m.position.set(x,y,z); m.renderOrder=2; root.add(m); return m; };
  const wood=new THREE.MeshStandardMaterial({color:0x8a5630, roughness:.55}), black=new THREE.MeshStandardMaterial({color:0x16171a, roughness:.45, metalness:.4});
  const led=new THREE.MeshBasicMaterial({color:new THREE.Color(1,0.95,0.86), toneMapped:false});
  const round=glowTex(THREE,"round"), cone=glowTex(THREE,"cone"), column=glowTex(THREE,"column");
  const WALL=-1.66;
  /* light choices (Settings → Studio room): steady warm white, or a slow cycle through the startup screen's colours */
  const pref=k=>{ try{ return App.S.get(k,"warm"); }catch(e){ return "warm"; } };
  const hue=k=>{ try{ return +App.S.get(k,0)||0; }catch(e){ return 0; } };
  // a light's colour now: null for warm white, else a function filling a colour (cycling, or one steady colour of the twelve)
  const lightFn=(mode,h,shift)=> mode==="color"? (o,soft)=>cycleColor(THREE,o,soft,shift) : mode==="solid"? (o,soft)=>solidColor(THREE,o,soft,h) : null;
  const LAMP_F=lightFn(pref("lessonLamp"),hue("lessonLampHue"),0), PLANT_F=lightFn(pref("lessonPlanter"),hue("lessonPlanterHue"),0.5), LAMP_C=!!LAMP_F;
  ledPlanter(THREE, root, PLANT_F, pat);
  const PLANT=pref("lessonPlant"); if(PLANT==="zz"||PLANT==="areca"){ try{ newPlant(THREE, root, PLANT); }catch(e){ console.warn("room: plant skipped", e); } }
  rug(THREE, root, 1, rugTex);   // the area rug under the teacher
  /* floor lamp */
  const LG=(...a)=>{ const m=glow(...a); lampGlows.push(m); return m; };
  const lampCol= LAMP_C? glowTex(THREE,"column",[255,255,255]) : column, lampLed= LAMP_C? led.clone() : led, lampLedB= LAMP_C? led.clone() : led, lampGlows=[];
  let done=false; if(studio) try{ studio({LAMP_F}); done=true; }catch(e){ console.warn("room: studio lamp skipped", e); }
  if(!done){
  const LX=-0.89, LZ=-1.52, TOP=1.40, Wd=0.045, D=Wd*0.75, F=Math.max(0.008, Wd*0.16), H=TOP-0.012;
  add(new THREE.BoxGeometry(0.2,0.008,0.17), black, LX, 0.004, LZ);   // base plate, resting on the floor
  add(new THREE.BoxGeometry(F,H,D), wood, LX-Wd/2+F/2, 0.008+H/2, LZ);
  add(new THREE.BoxGeometry(F,H,D), wood, LX+Wd/2-F/2, 0.008+H/2, LZ);
  add(new THREE.BoxGeometry(Wd,F,D), wood, LX, TOP-F/2, LZ);
  add(new THREE.BoxGeometry(Wd,F,D), wood, LX, 0.008+F/2, LZ);
  add(new THREE.BoxGeometry(Wd-2*F,H-2*F,0.006), lampLed, LX, 0.008+H/2, LZ+D/2-0.003);   // front strip
  add(new THREE.BoxGeometry(Wd-2*F,H-2*F,0.006), lampLedB, LX, 0.008+H/2, LZ-D/2+0.003);   // back strip
  LG(lampCol, 0.95, 1.75, LX, 0.72, WALL, 0.95, true); LG(lampCol, 0.42, 1.55, LX, 0.72, WALL+0.002, 0.5);   // the back strip washing the wall: a warm tint, brightest close to the lamp
  const frontHalo=LG(lampCol, 0.16, 1.5, LX, 0.72, LZ+D/2+0.02, 0.6);   // the front strip's soft halo
  if(LAMP_C){ const base=new THREE.Color(`rgb(${WARM.join(",")})`), c=new THREE.Color();
    // one colour drives both LED strips and every glow, so front and back change together
    const strip=new THREE.Color();
    // the strips themselves carry the richer colour (a glowing strip washes pale toward white); the front side is ~10% dimmer
    const tick=()=>{ LAMP_F(c,0.35); LAMP_F(strip,0.12); lampLedB.color.copy(strip); lampLed.color.copy(strip).multiplyScalar(0.9);
      lampGlows.forEach(m=>m.material.color.copy(c)); frontHalo.material.color.copy(c).multiplyScalar(0.9); };
    const holder=new THREE.Mesh(new THREE.PlaneGeometry(0.001,0.001), new THREE.MeshBasicMaterial({transparent:true, opacity:0, depthWrite:false})); holder.frustumCulled=false; holder.onBeforeRender=tick; root.add(holder); tick(); }
  }
  /* picture light above the canvases (only with the canvases; the record clock is lit from behind instead) */
  const BACKLIT=(()=>{ try{ return App.S.get("lessonWall","clock")==="clock"; }catch(e){ return false; } })();
  if(!BACKLIT){
  const BY=1.955, BL=1.16, BH=0.02, BD=0.038;
  add(new THREE.BoxGeometry(BL,BH,BD), wood, 0, BY, WALL+0.03);
  add(new THREE.BoxGeometry(BL-0.03,0.004,BD*0.6), led, 0, BY-BH/2-0.002, WALL+0.032);
  add(new THREE.BoxGeometry(0.014,0.014,0.022), black, -0.4, BY+0.004, WALL+0.01); add(new THREE.BoxGeometry(0.014,0.014,0.022), black, 0.4, BY+0.004, WALL+0.01);
  const PI=[0.55,0.25];   // the picture light's strength: the warm tint and the brighter core
  glow(cone, BL/0.6, 0.6, 0, BY-BH/2-0.3, WALL+0.006, PI[0], true); glow(cone, BL/0.6, 0.36, 0, BY-BH/2-0.18, WALL+0.007, PI[1]);    // one soft cone down over all three canvases
     // the strip's own glow
  }
}

/* Plant choices (Settings → Studio room): the snake plant from the room file is the default; the ZZ plant and the areca palm are
   built here, in the same planter, and draw as two small meshes each. */
/* many small parts drawn as one mesh, with a colour on every point */
function bag(THREE){ const P=[],C=[],I=[]; return { P,C,I, v(p,c){ P.push(p.x,p.y,p.z); C.push(c.r,c.g,c.b); return P.length/3-1; }, t(a,b,c){ I.push(a,b,c); },
  tube(pts,rad,col,seg=7){ let prev=null; const N=new THREE.Vector3(), B=new THREE.Vector3(), T=new THREE.Vector3(), q=new THREE.Vector3(); pts.forEach((p,i)=>{ T.subVectors(pts[Math.min(pts.length-1,i+1)],pts[Math.max(0,i-1)]).normalize(); N.set(0,0,1).cross(T); if(N.lengthSq()<1e-4) N.set(1,0,0); N.normalize(); B.crossVectors(T,N);
      const ring=[]; for(let k=0;k<seg;k++){ const a=k/seg*Math.PI*2; q.copy(p).addScaledVector(N,Math.cos(a)*rad(i/(pts.length-1))).addScaledVector(B,Math.sin(a)*rad(i/(pts.length-1))); ring.push(this.v(q,col(i/(pts.length-1)))); }
      if(prev) for(let k=0;k<seg;k++){ const k2=(k+1)%seg; this.t(prev[k],prev[k2],ring[k]); this.t(ring[k],prev[k2],ring[k2]); } prev=ring; }); },
  mesh(mat){ const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); g.setAttribute("color",new THREE.Float32BufferAttribute(C,3)); g.setIndex(I); g.computeVertexNormals(); return new THREE.Mesh(g,mat); } }; }

function newPlant(THREE, root, kind){ const V=(x,y,z)=>new THREE.Vector3(x,y,z), CX=0.805, CZ=-1.35, SY=0.288, BACK=-1.63;
  root.traverse(o=>{ if(o.isMesh&&/^snake2?$/.test((o.material&&o.material.name)||"")) o.visible=false; });
  let sd=kind==="zz"?11:5; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }, rr=(a,b)=>a+(b-a)*rnd(), col=h=>new THREE.Color(h), mix=(a,b,t)=>a.clone().lerp(b,Math.max(0,Math.min(1,t)));
  const leaves=bag(THREE), stems=bag(THREE);
  const keep=p=>{ if(p.z<BACK) p.z=BACK+(p.z-BACK)*0.05; return p; };                        // never through the wall
  if(kind==="zz"){
    /* glossy pointed leaves in two rows up thick stalks: deep green below, fresh lime at the young tips */
    const deep=col("#17502a"), mid=col("#38903a"), lime=col("#93cf45");
    const leaf=(o,dir,side,L,W,c)=>{ const n=7, up=V().crossVectors(side,dir).normalize(), mids=[],l=[],r=[]; for(let i=0;i<=n;i++){ const t=i/n, w=W*Math.pow(Math.sin(Math.PI*Math.pow(t,0.8)),0.85)*(t>0.97?0:1), p=o.clone().addScaledVector(dir,L*t).addScaledVector(up,-L*0.14*t*t);
        const shade=mix(c,lime,t*0.16); mids.push(leaves.v(keep(p.clone()),shade.clone().multiplyScalar(1.18))); l.push(leaves.v(keep(p.clone().addScaledVector(side,w).addScaledVector(up,w*0.34)),shade)); r.push(leaves.v(keep(p.clone().addScaledVector(side,-w).addScaledVector(up,w*0.34)),shade.clone().multiplyScalar(0.86)));
        if(i){ leaves.t(mids[i-1],l[i-1],l[i]); leaves.t(mids[i-1],l[i],mids[i]); leaves.t(mids[i-1],r[i],r[i-1]); leaves.t(mids[i-1],mids[i],r[i]); } } };
    //           angle, lean, height, leaf pairs
    const ST=[[2.0,.10,.66,9],[0.35,.22,.52,7],[3.5,.26,.47,7],[5.2,.24,.44,6],[1.1,.30,.38,6],[4.3,.34,.33,5],[2.8,.36,.36,5],[6.0,.36,.30,5],[4.75,.16,.56,8],[0.9,.12,.58,7],[2.4,.44,.26,4],[5.6,.46,.25,4]];
    ST.forEach(([a,lean,H,np],si)=>{ const dx=Math.cos(a), dz=Math.sin(a), bx=CX+dx*rr(.015,.055), bz=CZ+dz*rr(.015,.055); const at=t=>keep(V(bx+dx*H*lean*(0.35*t+0.85*t*t), SY+H*t*(1-lean*0.16*t), bz+dz*H*lean*(0.35*t+0.85*t*t)));
      const pts=[]; for(let i=0;i<=9;i++) pts.push(at(i/9)); const age=1-H/0.66; stems.tube(pts, t=>0.0095*(1-t)*(1-t*0.2)+0.0032, t=>mix(col("#5a4526"),col("#5f7f36"),t*1.5));
      const turn=a+Math.PI/2+rr(-.5,.5);
      for(let k=0;k<np;k++){ const t=0.26+0.70*(k+.5)/np, o=at(t), T=at(Math.min(1,t+.05)).sub(at(t-.05)).normalize(); const tw=turn+(k%2?0.42:-0.1)+rr(-.2,.2); const out=V(Math.cos(tw),0,Math.sin(tw)); out.addScaledVector(T,-out.dot(T)).normalize();
        const size=(0.074+0.052*Math.sin(Math.PI*(0.2+0.72*t)))*rr(1.04,1.24), young=Math.max(0,(t-.55)*1.5)*(si%3===0||si===9?1:.45);
        [1,-1].forEach(sg=>{ const d=out.clone().multiplyScalar(sg*(0.80-0.28*t)).addScaledVector(T,0.52+0.42*t).normalize(); const side=V().crossVectors(d,T).normalize(); const inner=Math.min(1,(o.y-SY)/0.22); const c=mix(mix(deep,mid,rr(.15,.85)),lime,young*.75).multiplyScalar(0.6+0.4*inner); leaf(o,d,side,size,size*0.262,c); }); }
      const T=at(1).sub(at(.93)).normalize(), side=V(Math.cos(turn),0,Math.sin(turn)); side.addScaledVector(T,-side.dot(T)).normalize(); leaf(at(1),T,side,0.095,0.022,mix(mid,lime,.7)); });
  } else {
    /* areca: a clump of slim canes, each opening into a feathered, arching frond */
    const dark=col("#1d4f22"), green=col("#3f8a2f"), light=col("#8dbb3c");
    const frond=(az,H,reach,droop,nL,LL,bx,bz,tone)=>{ const dx=Math.cos(az), dz=Math.sin(az); const at=t=>keep(V(bx+dx*reach*Math.pow(t,2.1), SY+H*(t-droop*Math.pow(t,3.2)), bz+dz*reach*Math.pow(t,2.1)));
      const pts=[]; for(let i=0;i<=16;i++) pts.push(at(i/16)); stems.tube(pts, t=>0.0072*(1-t)+0.0014, t=>t<.12? mix(col("#8a5f2c"),col("#7f9a3c"),t/.12) : mix(col("#7f9a3c"),col("#a9bd57"),t),6);
      const t0=0.44; for(let i=0;i<nL;i++){ const u=i/(nL-1), t=t0+(1-t0)*u, o=at(t), T=at(Math.min(1,t+.02)).sub(at(t-.02)).normalize(); let S=V().crossVectors(T,V(0,1,0)); if(S.lengthSq()<1e-3) S=V(-dz,0,dx); S.normalize(); const N=V().crossVectors(S,T).normalize();
        const len=LL*1.14*Math.pow(Math.sin(Math.PI*(0.13+0.80*u)),0.75)*rr(.93,1.07), fw=0.45+0.75*u, w=0.0062*(0.75+0.45*Math.sin(Math.PI*u));
        [1,-1].forEach(sg=>{ const d=S.clone().multiplyScalar(sg).addScaledVector(T,fw).addScaledVector(N,0.32).normalize(), W=V().crossVectors(d,N).normalize(); const inner=Math.min(1,Math.max(0,(o.y-SY-.12)/.5)); const c=mix(mix(dark,green,tone*rr(.7,1.2)),light,u*.45*tone+rr(-.05,.1)).multiplyScalar(.55+.45*inner);
          let pa=-1,pb=-1; const m=4; for(let k=0;k<=m;k++){ const q=k/m, ww=w*(q<.25? .55+1.8*q : (1-q)/.75), p=o.clone().addScaledVector(d,len*q); p.y-=len*0.46*q*q; const cc=mix(c,light,q*.28), a1=leaves.v(keep(p.clone().addScaledVector(W,ww)),cc), b1=leaves.v(keep(p.clone().addScaledVector(W,-ww).addScaledVector(N,ww*.5)),cc.clone().multiplyScalar(.88)); if(k){ leaves.t(pa,pb,a1); leaves.t(a1,pb,b1); } pa=a1; pb=b1; } }); } };
    //        direction, height, reach, droop, leaflets, leaflet length
    const FR=[[1.7,1.06,.10,.10,30,.20],[2.6,.98,.26,.20,30,.20],[.5,1.0,.30,.18,30,.21],[4.4,1.0,.16,.14,28,.19],[3.4,.86,.30,.30,28,.19],[1.1,.84,.30,.30,28,.19],[5.8,.86,.36,.28,28,.20],[2.1,.72,.34,.40,26,.18],[3.0,.66,.32,.48,24,.17],[.0,.70,.42,.42,26,.19],[1.5,.60,.34,.46,24,.17],[5.2,.68,.24,.36,24,.17],[2.7,.44,.27,.56,18,.12],[.7,.46,.32,.54,18,.13],[4.9,1.08,.12,.12,30,.21],[.2,.90,.36,.26,30,.21],[1.9,.92,.22,.24,30,.20],[5.5,.76,.34,.34,28,.19],[3.8,.76,.24,.36,26,.18],[1.3,.52,.36,.50,22,.16],[.4,.58,.42,.48,24,.17]];
    FR.forEach(([az,H,re,dr,n,L],i)=>{ const q=i*2.4, r=0.012+0.052*((i*0.37)%1); frond(az,H*0.84,re,dr,n,L,CX+Math.cos(q)*r,CZ+Math.sin(q)*r,0.55+0.6*((i*.61)%1)); });
    for(let i=0;i<7;i++){ const q=i*.9+.3, r=.05, h=rr(.22,.36), x=CX+Math.cos(q)*r, z=CZ+Math.sin(q)*r; stems.tube([V(x,SY,z),V(x+Math.cos(q)*.006,SY+h*.5,z+Math.sin(q)*.006),V(x+Math.cos(q)*.02,SY+h,z+Math.sin(q)*.02)], t=>.0095-.0045*t, t=>t<.3? mix(col("#8a5f2c"),col("#8fa045"),t/.3) : mix(col("#8fa045"),col("#6f9438"),t),7); }
  }
  const lm=leaves.mesh(new THREE.MeshStandardMaterial({vertexColors:true, side:THREE.DoubleSide, roughness:kind==="zz"?.34:.55, metalness:0})); lm.name=kind+"_leaves"; root.add(lm);
  const sm=stems.mesh(new THREE.MeshStandardMaterial({vertexColors:true, side:THREE.DoubleSide, roughness:.6})); sm.name=kind+"_stems"; root.add(sm); }

/* The wall and the oak floor share one picture; whatever lies flat on the ground is toned down to walnut as it is drawn. Take the call out for the lighter oak. */
function walnutFloor(THREE, root){ root.updateMatrixWorld(true); let shell=null, size=0; root.traverse(o=>{ if(!o.isMesh||!o.material||!o.material.map) return; const b=new THREE.Box3().setFromObject(o), w=b.max.x-b.min.x; if(w>size){ size=w; shell=o; } }); if(!shell||size<4) return;
  const m=shell.material; m.onBeforeCompile=s=>{ s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying float vGy;").replace("#include <project_vertex>","#include <project_vertex>\nvGy=(modelMatrix*vec4(transformed,1.)).y;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vGy;").replace("#include <map_fragment>","#include <map_fragment>\nif(vGy<.004) diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.05))*vec3(.50,.41,.34);"); };
  m.customProgramCacheKey=()=>"walnut"; m.needsUpdate=true; }

/* Area rug under the teacher: an abstract, distressed weave — cream ground with brushed horizontal streaks of grey,
   taupe, sand and a little rust, and a fine woven grain. Drawn once into a texture. */
function rug(THREE, root, style, pic){ const X0=-1.35, X1=1.35, Z0=-1.05, Z1=1.25; const tex=pic||weave(THREE, style); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0, Z1-Z0), new THREE.MeshBasicMaterial({map:tex, toneMapped:false, color:new THREE.Color(1,0.985,0.96)}));
  m.userData.notShell=true; m.rotation.x=-Math.PI/2; m.position.set((X0+X1)/2, 0.01, (Z0+Z1)/2); root.add(m);
  // a thin edge so it reads as a rug lying on the floor
  const e=new THREE.Mesh(new THREE.BoxGeometry(X1-X0,0.006,Z1-Z0), new THREE.MeshBasicMaterial({color:0x9c907f})); e.position.set((X0+X1)/2,0.005,(Z0+Z1)/2); e.scale.y=1.5; root.add(e);
}
function weave(THREE, style){ const TERRA=style===2;
  const W=2048, H=1600, c=document.createElement("canvas"); c.width=W; c.height=H; const g=c.getContext("2d");
  let seed= style===2? 31 : 7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  // a soft value-noise field, so the streaks gather in drifting patches like the reference
  const N=24, grid=[...Array((N+1)*(N+1))].map(()=>rnd()); const nz=(x,y)=>{ const gx=x*N, gy=y*N, i=Math.floor(gx), j=Math.floor(gy), fx=gx-i, fy=gy-j, s=t=>t*t*(3-2*t);
    const a=grid[j*(N+1)+i], b=grid[j*(N+1)+i+1], cc=grid[(j+1)*(N+1)+i], d=grid[(j+1)*(N+1)+i+1]; return a+(b-a)*s(fx)+(cc-a)*s(fy)+(a-b-cc+d)*s(fx)*s(fy); };
  g.fillStyle= TERRA? "#e8dfd2" : "#eee8dd"; g.fillRect(0,0,W,H);
  const fbm=(x,y)=>0.6*nz(x,y)+0.3*nz((x*2.7)%1,(y*2.3)%1)+0.1*nz((x*6.1)%1,(y*5.3)%1);
  // soft clouds of sand and grey where the pattern gathers
  for(let k=0;k<340;k++){ const x=rnd(), y=rnd(), n=fbm(x,y); if(n<0.48) continue; const r=(60+rnd()*200)*(TERRA?1.3:1), X=x*W, Y=y*H, col= TERRA? (rnd()<0.6? "178,104,72" : "112,106,102") : (rnd()<0.55? "176,152,118" : "138,134,138");
    const gr=g.createRadialGradient(X,Y,0,X,Y,r); gr.addColorStop(0,`rgba(${col},${(TERRA?0.16:0.10)+(TERRA?0.34:0.22)*(n-0.48)/0.52})`); gr.addColorStop(1,`rgba(${col},0)`); g.fillStyle=gr; g.fillRect(X-r,Y-r,2*r,2*r); }
  // dry-brushed horizontal strokes, dense in the patches, sparse elsewhere; light strokes everywhere break them up
  const dark= TERRA? [["#b2694a",0.55],["#c47e5c",0.5],["#9b573c",0.5],["#6c6764",0.48],["#857f7b",0.42],["#5a5552",0.38]] : [["#77737a",0.45],["#8d888c",0.4],["#a88e69",0.45],["#bfa47c",0.42],["#8d5e40",0.28],["#5f5c63",0.32]];
  for(let k=0;k<110000;k++){ const x=rnd(), y=rnd(), n=fbm(x,y), light=rnd()<0.33;
    if(!light && rnd()>Math.max(0,(n-(TERRA?0.38:0.42))*(TERRA?2.8:2.4))) continue;
    const [col,a]= light? ["#fbf8f1",0.55] : dark[Math.floor(rnd()*dark.length)], len=12+rnd()*80, th=1.5+rnd()*5;
    g.globalAlpha=a*(0.3+0.7*rnd()); g.fillStyle=col; g.fillRect(x*W, y*H, len, th); }
  g.globalAlpha=1;
  // woven grain
  const id=g.getImageData(0,0,W,H), d=id.data; for(let i=0;i<d.length;i+=4){ const v=(rnd()-0.5)*18; d[i]+=v; d[i+1]+=v; d[i+2]+=v; } g.putImageData(id,0,0);
  g.globalAlpha=0.35; g.strokeStyle="#8c8274"; g.lineWidth=10; g.strokeRect(5,5,W-10,H-10); g.globalAlpha=1;
  return new THREE.CanvasTexture(c); }

/* The colour-cycle light: the startup screen's colours, softened toward white like a diffused LED. Twelve colours round the
   wheel; each holds for 4 s, then blends into the next over 3.5 s; everything reads the same clock, so the lamp and planter stay in step. */
const CYCLE_PAL=['#EF6A4A','#F2B24D','#F3D35A','#A8D65A','#5CC9A0','#4FA391','#4CC3E6','#5B95F5','#6F6BF0','#A78BFA','#D46BE0','#EF6A9A'], HOLD_S=4, BLEND_S=3.5; const _pals={};
function cycleColor(THREE, out, soft=0.35, shift=0){ const _pal=_pals[soft]||(_pals[soft]=CYCLE_PAL.map(h=>new THREE.Color(h).lerp(new THREE.Color(1,1,1),soft)));
  const P=HOLD_S+BLEND_S, t=(window.__cycleT!=null? window.__cycleT : performance.now()/1000)+shift*P*CYCLE_PAL.length, n=_pal.length, i=Math.floor(t/P)%n, f=t%P, k=f<HOLD_S? 0 : (f-HOLD_S)/BLEND_S, e=k*k*(3-2*k);
  return out.copy(_pal[i]).lerp(_pal[(i+1)%n], e); }

/* LED planter: a square planter where the pot stood — ribbed black for the top 80%, a glowing LED band for the
   bottom 20% that lights the floor and the wall behind. steady warm white, or the colour cycle (Settings). */
function solidColor(THREE, out, soft, i){ return out.set(CYCLE_PAL[((i|0)%12+12)%12]).lerp(new THREE.Color(1,1,1),soft); }
function ledPlanter(THREE, root, colour, pat){
  let pot=null, soil=null; root.traverse(o=>{ if(!o.isMesh) return; const n=o.material&&o.material.name; if(n==="pot") pot=o; if(n==="soil") soil=o; });
  if(!pot) return; root.updateMatrixWorld(true);   // the plant was just shifted: use where it is now, not where it was
  pot.geometry.computeBoundingBox(); const bb=pot.geometry.boundingBox.clone().applyMatrix4(pot.matrixWorld);
  // centre on the plant's own base (its leaves where they meet the soil)
  let sx=0,sz=0,n=0; const V=new THREE.Vector3(); root.traverse(o=>{ if(o.isMesh && /^snake2?$/.test((o.material&&o.material.name)||"")){ const P=o.geometry.attributes.position; for(let i=0;i<P.count;i+=3){ V.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld); if(V.y<bb.max.y+0.06){ sx+=V.x; sz+=V.z; n++; } } } });
  const cx= n? sx/n : (bb.min.x+bb.max.x)/2, cz= n? sz/n : (bb.min.z+bb.max.z)/2, S=Math.max(bb.max.x-bb.min.x, bb.max.z-bb.min.z), HT=bb.max.y-bb.min.y, LB=HT*0.2;
  pot.visible=false; if(soil) soil.visible=false;
  // ribbed black body (same black as the floor lamp's base)
  const rc=document.createElement("canvas"); rc.width=256; rc.height=64; const rg=rc.getContext("2d"); rg.fillStyle="#16171a"; rg.fillRect(0,0,256,64);
  for(let x=0;x<256;x+=8){ const gr=rg.createLinearGradient(x,0,x+8,0); gr.addColorStop(0,"#0e0f11"); gr.addColorStop(.45,"#2a2c31"); gr.addColorStop(1,"#0e0f11"); rg.fillStyle=gr; rg.fillRect(x,0,8,64); }
  const rib=new THREE.CanvasTexture(rc); rib.wrapS=rib.wrapT=THREE.RepeatWrapping; rib.repeat.set(4,1); try{ rib.colorSpace=THREE.SRGBColorSpace; }catch(e){}
  // a patterned planter: the relief is already lit in its picture; the sides are a little darker than the front
  const patFaces=()=>{ pat[0].colorSpace=THREE.SRGBColorSpace; pat[0].anisotropy=8; const f=a=>new THREE.MeshBasicMaterial({map:pat[0], color:new THREE.Color(a,a,a), toneMapped:false}), side=f(.75), dark=new THREE.MeshBasicMaterial({color:0x101114}); return [side,side,dark,dark,f(1.12),dark]; };
  const body=new THREE.Mesh(new THREE.BoxGeometry(S,HT-LB,S), pat? patFaces() : new THREE.MeshStandardMaterial({map:rib, bumpMap:rib, bumpScale:0.002, roughness:.6, metalness:.25}));
  body.position.set(cx, LB+(HT-LB)/2, cz); root.add(body);
  const top=new THREE.Mesh(new THREE.BoxGeometry(S-0.012,0.004,S-0.012), new THREE.MeshStandardMaterial({color:0x2e2117, roughness:1})); top.position.set(cx,HT-0.012,cz); root.add(top);   // soil
  // LED band
  const ledM=new THREE.MeshBasicMaterial({color:new THREE.Color(1,0.93,0.8), toneMapped:false});
  const band=new THREE.Mesh(new THREE.BoxGeometry(S,LB,S), ledM); band.position.set(cx, LB/2, cz); root.add(band);
  // white glow textures, tinted by the band's colour
  const wc=document.createElement("canvas"); wc.width=wc.height=256; const wg=wc.getContext("2d"); const gr=wg.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,"rgba(255,255,255,1)"); gr.addColorStop(.3,"rgba(255,255,255,.5)"); gr.addColorStop(.65,"rgba(255,255,255,.14)"); gr.addColorStop(1,"rgba(255,255,255,0)"); wg.fillStyle=gr; wg.fillRect(0,0,256,256);
  const wt=new THREE.CanvasTexture(wc);
  const G=(w,h,op,blend)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:wt, transparent:true, opacity:op, depthWrite:false, toneMapped:false, blending:blend, color:new THREE.Color(1,0.78,0.5)}));
  const floorTint=G(S*3.6,S*3.6,0.85,THREE.NormalBlending), floorCore=G(S*2.2,S*2.2,0.8,THREE.AdditiveBlending);
  [floorTint,floorCore].forEach((m,i)=>{ m.rotation.x=-Math.PI/2; m.position.set(cx,0.002+i*0.0005,cz); m.renderOrder=2; root.add(m); });
  const wallTint=G(S*3.4,S*2.4,0.7,THREE.NormalBlending), wallCore=G(S*2,S*1.3,0.45,THREE.AdditiveBlending);
  [wallTint,wallCore].forEach((m,i)=>{ m.position.set(cx,LB*0.6+0.06,-1.656+i*0.001); m.renderOrder=2; root.add(m); });
  const halo=G(S*1.9,LB*3.2,0.5,THREE.AdditiveBlending); halo.position.set(cx,LB/2,cz+S/2+0.01); halo.renderOrder=2; root.add(halo);
  const glows=[floorTint,floorCore,wallTint,wallCore,halo];
  if(pat){ const up=G(S,HT-LB,0.55,THREE.AdditiveBlending); pat[1].colorSpace=THREE.SRGBColorSpace; up.material.map=pat[1]; up.position.set(cx,LB+(HT-LB)/2,cz+S/2+0.001); up.renderOrder=3; root.add(up); glows.push(up); }
  if(colour){ const c=new THREE.Color(); band.frustumCulled=false; const cs=new THREE.Color(); band.onBeforeRender=()=>{ colour(c,0.35); ledM.color.copy(colour(cs,0.12));   /* half a cycle from the lamp: the opposite colour */ glows.forEach(m=>m.material.color.copy(c).multiplyScalar(0.9)); }; }
}

/* Record clock (the default; Settings can show the three canvases instead): a vinyl record is the clock, with a gold label as the
   dial and a gold tonearm; a sound wave of rounded bars grows out of its edge and warms from black into gold to the right.
   It hangs where the canvases hang, behind the picture light's glow planes, so that warm light falls over it like the wall.
   The artwork is drawn once; the hour and minute hands sit on their own small layer redrawn once a second, and the second
   hand is a separate plane turned smoothly every frame (a sweep, no redraw). */
function recordClock(THREE, room){
  const BIG=1.15, MID=1.705, root=new THREE.Group(); root.scale.set(BIG,BIG,1); root.position.y=MID*(1-BIG); room.add(root);      // everything, the glow too, grows about the middle of the piece, so it hangs at the same height
  const BACK=true, DY=0.06;   // lit from behind by an LED strip, and hung 6 cm higher now the picture light is gone
  room.traverse(o=>{ if(o.isMesh && /^tB_instrument_trio/.test((o.material&&o.material.name)||"")) o.visible=false; });
  const X0=-0.60, X1=0.60, Y0=1.37+DY, Y1=1.92+DY, PX=1500, W=Math.round((X1-X0)*PX), H=Math.round((Y1-Y0)*PX);
  const px=x=>(x-X0)*PX, py=y=>(Y1-y)*PX;
  const K="#121214", GOLD="#d4a752", IVORY="#fbf1dc", CX=px(-0.385), CY=py(1.645+DY), R=0.175*PX, B1=px(0.585);
  const lay=document.createElement("canvas"); lay.width=W; lay.height=H; const g=lay.getContext("2d");
  const rr=(x,y,w,h)=>{ g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,Math.min(w,h)/2); else g.rect(x,y,w,h); g.fill(); };
  const env=(i,t)=>(1-t*0.72)*(0.55+0.45*Math.abs(Math.sin(i*0.55)))*(0.6+0.4*Math.abs(Math.sin(i*0.21+1)));
  // the wave: bars from the record's edge to the right, black warming into gold
  const bw=0.015*PX, gap=0.010*PX, xs=[]; for(let x=CX+R*0.86;x<=B1-bw;x+=bw+gap) xs.push(x);
  xs.forEach((x,i)=>{ const t=(x-xs[0])/(B1-xs[0]), h=Math.max(bw, env(i,t)*0.38*PX*(t<0.06? t/0.06 : 1)), k=Math.max(0,(t-0.35)/0.65);
    g.fillStyle=`rgb(${Math.round(18+194*k)},${Math.round(18+149*k)},${Math.round(20+62*k)})`; rr(x,CY-h/2,bw,h); });
  // the record: black disc, fine grooves and a soft sheen, gold label with 12 3 6 9, gold ticks round the edge
  g.fillStyle=K; g.beginPath(); g.arc(CX,CY,R,0,7); g.fill();
  for(let r=R*0.42;r<R*0.97;r+=R*0.028){ g.strokeStyle=`rgba(150,160,175,${0.10+0.08*Math.sin(r*0.7)})`; g.lineWidth=1.4; g.beginPath(); g.arc(CX,CY,r,0,7); g.stroke(); }
  const sh=g.createLinearGradient(CX-R,CY-R,CX+R,CY+R); sh.addColorStop(0,"rgba(255,255,255,0)"); sh.addColorStop(.45,"rgba(255,255,255,.10)"); sh.addColorStop(.55,"rgba(255,255,255,0)"); g.fillStyle=sh; g.beginPath(); g.arc(CX,CY,R*0.97,0,7); g.fill();
  const lab=g.createRadialGradient(CX-R*0.1,CY-R*0.1,2,CX,CY,R*0.38); lab.addColorStop(0,"#e9c779"); lab.addColorStop(1,"#a77d34"); g.fillStyle=lab; g.beginPath(); g.arc(CX,CY,R*0.38,0,7); g.fill();
  /* the twelve hour marks: bold gold bars on the outer edge, the quarters heavier */ g.save(); g.strokeStyle="#f2c66a"; g.lineCap="round"; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g.lineWidth=i%3===0?11:8; g.beginPath(); g.moveTo(CX+Math.sin(a)*R*0.965,CY-Math.cos(a)*R*0.965); g.lineTo(CX+Math.sin(a)*R*0.78,CY-Math.cos(a)*R*0.78); g.stroke(); } g.restore();
  g.fillStyle="#1a1006"; g.font=`900 ${Math.round(R*0.15)}px "Arial Black", Inter, sans-serif`; g.textAlign="center"; g.textBaseline="middle";
  [["12",0],["3",3],["6",6],["9",9]].forEach(([t,i])=>{ const a=i/12*Math.PI*2; g.fillText(t,CX+Math.sin(a)*R*0.29,CY-Math.cos(a)*R*0.29+2); });
  // gold tonearm from a pivot at the upper right, resting on the outer grooves
  const PXv=CX+R*0.98, PYv=CY-R*0.98; g.fillStyle=K; g.beginPath(); g.arc(PXv,PYv,R*0.12,0,7); g.fill(); g.strokeStyle=GOLD; g.lineWidth=3.5; g.beginPath(); g.arc(PXv,PYv,R*0.07,0,7); g.stroke();
  g.save(); g.strokeStyle=GOLD; g.fillStyle=GOLD; g.shadowColor="rgba(0,0,0,.45)"; g.shadowBlur=5; g.shadowOffsetY=3; g.lineWidth=8.5; g.lineCap="round";
  g.beginPath(); g.moveTo(PXv,PYv); g.quadraticCurveTo(CX+R*1.08,CY-R*0.2,CX+R*0.74,CY+R*0.36); g.stroke(); g.translate(CX+R*0.74,CY+R*0.36); g.rotate(0.9); g.fillRect(-13,-8,26,17); g.restore();
  // the whole piece stands a little off the wall: one soft shadow, cast downward by the light above
  const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const c=cv.getContext("2d");
  // the picture light from the bar above: a warm sheen on the piece, strongest near the bar and fading down
  if(!BACK){ const lg=g; lg.save(); lg.globalCompositeOperation="source-atop"; const gr=lg.createLinearGradient(0,0,0,H); gr.addColorStop(0,"rgba(255,206,140,.30)"); gr.addColorStop(.45,"rgba(255,206,140,.12)"); gr.addColorStop(1,"rgba(255,206,140,0)"); lg.fillStyle=gr; lg.fillRect(0,0,W,H);
    const ed=lg.createLinearGradient(0,0,W,0); ed.addColorStop(0,"rgba(0,0,0,.18)"); ed.addColorStop(.06,"rgba(0,0,0,0)"); ed.addColorStop(.94,"rgba(0,0,0,0)"); ed.addColorStop(1,"rgba(0,0,0,.18)"); lg.fillStyle=ed; lg.fillRect(0,0,W,H); lg.restore(); }
  if(BACK){ const lg=g; lg.save(); lg.globalCompositeOperation="source-atop"; lg.fillStyle="rgba(255,206,140,.06)"; lg.fillRect(0,0,W,H); lg.restore(); backGlow(THREE, root, lay, X0, X1, Y0, Y1); }
  else { c.shadowColor="rgba(25,35,48,.40)"; c.shadowBlur=16; c.shadowOffsetX=2; c.shadowOffsetY=13; c.drawImage(lay,0,0); } c.shadowColor="transparent"; c.drawImage(lay,0,0);
  const tex=new THREE.CanvasTexture(cv); try{ tex.colorSpace=THREE.SRGBColorSpace; }catch(e){} tex.anisotropy=4;
  // drawn after the picture light's wall glow (renderOrder 2), which would turn the black brown; its light is in the artwork itself
  const art=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,Y1-Y0), new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false, toneMapped:false, color:new THREE.Color(0.9,0.88,0.85)}));
  art.position.set((X0+X1)/2,(Y0+Y1)/2,-1.6525); art.renderOrder=3; root.add(art);
  // hands: their own small layer over the label, moved once a second
  const HS=512, hc=document.createElement("canvas"); hc.width=hc.height=HS; const hg=hc.getContext("2d"), HR=HS/2;
  const htex=new THREE.CanvasTexture(hc); try{ htex.colorSpace=THREE.SRGBColorSpace; }catch(e){}
  const hand=(ang,len,w)=>{ hg.save(); hg.translate(HR,HR); hg.rotate(ang); /* ivory with a thin dark edge, so they read on the gold label and the black record alike */ hg.fillStyle=IVORY; hg.strokeStyle="#140c04"; hg.lineWidth=5; hg.shadowColor="rgba(0,0,0,.6)"; hg.shadowBlur=7; hg.shadowOffsetX=1; hg.shadowOffsetY=5;
    hg.beginPath(); hg.moveTo(-w/2,HR*0.1); hg.lineTo(-w*0.3,-len*0.8); hg.lineTo(0,-len); hg.lineTo(w*0.3,-len*0.8); hg.lineTo(w/2,HR*0.1); hg.closePath(); hg.stroke(); hg.shadowColor="transparent"; hg.fill(); hg.restore(); };
  function tick(){ const d=new Date(), s=d.getSeconds(), m=d.getMinutes()+s/60, h=(d.getHours()%12)+m/60; hg.clearRect(0,0,HS,HS);
    hand(h/12*Math.PI*2, HR*0.55, HR*0.11); hand(m/60*Math.PI*2, HR*0.8, HR*0.08);
    htex.needsUpdate=true; }
  const hands=new THREE.Mesh(new THREE.PlaneGeometry(2*R/PX,2*R/PX), new THREE.MeshBasicMaterial({map:htex, transparent:true, depthWrite:false, toneMapped:false, color:new THREE.Color(0.95,0.93,0.9)}));
  hands.position.set(-0.385,1.645+DY,-1.6520); hands.renderOrder=4; root.add(hands);
  // the second hand: drawn once pointing up, then turned every frame to the exact time, so it sweeps
  const sc=document.createElement("canvas"); sc.width=sc.height=HS; const sg=sc.getContext("2d");
  sg.translate(HR,HR); sg.strokeStyle="#e8603c"; sg.lineWidth=5; sg.lineCap="round"; sg.shadowColor="rgba(0,0,0,.45)"; sg.shadowBlur=5; sg.beginPath(); sg.moveTo(0,HR*0.16); sg.lineTo(0,-HR*0.8); sg.stroke();
  sg.shadowBlur=3; sg.fillStyle=GOLD; sg.beginPath(); sg.arc(0,HR*0.13,HR*0.035,0,7); sg.fill(); sg.beginPath(); sg.arc(0,0,HR*0.05,0,7); sg.fill(); sg.fillStyle="#7a5a22"; sg.beginPath(); sg.arc(0,0,HR*0.018,0,7); sg.fill();
  const stex=new THREE.CanvasTexture(sc); try{ stex.colorSpace=THREE.SRGBColorSpace; }catch(e){}
  const sec=new THREE.Mesh(new THREE.PlaneGeometry(2*R/PX,2*R/PX), new THREE.MeshBasicMaterial({map:stex, transparent:true, depthWrite:false, toneMapped:false, color:new THREE.Color(0.95,0.93,0.9)}));
  sec.position.set(-0.385,1.645+DY,-1.6518); sec.renderOrder=5; root.add(sec);
  sec.onBeforeRender=()=>{ const d=new Date(), t=d.getSeconds()+d.getMilliseconds()/1000; sec.rotation.z=-t/60*Math.PI*2; sec.updateMatrixWorld(true); };
  tick(); const loop=()=>{ if(!hands.parent) return; tick(); setTimeout(loop, 1005-(Date.now()%1000)); }; setTimeout(loop, 1005-(Date.now()%1000));
}
/* LED strip behind the clock art: a soft warm halo on the wall that follows the piece's outline, all round it */
function backGlow(THREE, root, lay, X0, X1, Y0, Y1){
  const M=0.26, W=lay.width, H=lay.height, PX=W/(X1-X0), mx=Math.round(M*PX), cw=W+2*mx, ch=H+2*mx;
  // a soft warm silhouette: the piece blurred, then its strength lifted (gain) so the glow also builds round the thin bars
  // a soft warm silhouette: the piece blurred, then lifted (gain) so the glow builds round the thin bars too. The blur is done
  // here (three box passes on a quarter-size copy), not with a canvas filter, which Safari ignores.
  const Q=4, sw=Math.ceil(cw/Q), sh=Math.ceil(ch/Q), small=document.createElement("canvas"); small.width=sw; small.height=sh;
  const sg=small.getContext("2d"); sg.drawImage(lay,mx/Q,mx/Q,W/Q,H/Q); const base=sg.getImageData(0,0,sw,sh).data, A0=new Float32Array(sw*sh); for(let i=0;i<sw*sh;i++) A0[i]=base[i*4+3]/255;
  const boxH=(src,dst,r)=>{ for(let y=0;y<sh;y++){ let acc=0; const o=y*sw; for(let x=-r;x<=r;x++) acc+=src[o+Math.min(sw-1,Math.max(0,x))]; for(let x=0;x<sw;x++){ dst[o+x]=acc/(2*r+1); acc+=src[o+Math.min(sw-1,x+r+1)]-src[o+Math.max(0,x-r)]; } } };
  const boxV=(src,dst,r)=>{ for(let x=0;x<sw;x++){ let acc=0; for(let y=-r;y<=r;y++) acc+=src[Math.min(sh-1,Math.max(0,y))*sw+x]; for(let y=0;y<sh;y++){ dst[y*sw+x]=acc/(2*r+1); acc+=src[Math.min(sh-1,y+r+1)*sw+x]-src[Math.max(0,y-r)*sw+x]; } } };
  const mk=(blur,gain)=>{ const r=Math.max(1,Math.round(blur/Q/1.73)); let a=A0.slice(), t=new Float32Array(sw*sh); for(let k=0;k<3;k++){ boxH(a,t,r); boxV(t,a,r); }
    const c=document.createElement("canvas"); c.width=sw; c.height=sh; const g=c.getContext("2d"), id=g.createImageData(sw,sh), d=id.data, n=1-Math.exp(-gain);
    for(let i=0;i<sw*sh;i++){ d[i*4]=255; d[i*4+1]=200; d[i*4+2]=128; d[i*4+3]=Math.round(255*(1-Math.exp(-a[i]*gain))/n); }   /* a soft shoulder: no hard edge where it saturates */
    g.putImageData(id,0,0); const tx=new THREE.CanvasTexture(c); try{ tx.colorSpace=THREE.SRGBColorSpace; }catch(e){} return tx; };
  const plane=(tex,op,blend,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0+2*M,Y1-Y0+2*M), new THREE.MeshBasicMaterial({map:tex, transparent:true, opacity:op, depthWrite:false, toneMapped:false, blending:blend}));
    m.position.set((X0+X1)/2,(Y0+Y1)/2,z); m.renderOrder=2; root.add(m); };
  plane(mk(Math.round(0.12*PX),4), 0.62, THREE.NormalBlending, -1.6586);    // wide wash, reaching well out onto the wall
  plane(mk(Math.round(0.05*PX),2.5), 0.45, THREE.NormalBlending, -1.6584);
  plane(mk(Math.round(0.022*PX),1.5), 0.38, THREE.AdditiveBlending, -1.6580);   // bright rim close to the piece
}

/* The canvases always covered that part of the wall, so the baked texture there is black (with a soft shadow round each
   canvas). Repaint it: down each line of the wall, blend between the clean wall just above (y 1.965) and just below
   (y 1.325) the canvases, which follows the wall's own lighting exactly; ease into the original wall at the two ends. */
function patchWallBehindCanvases(THREE, root){ try{
  let shell=null; root.traverse(o=>{ if(o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width>=1024 && !o.userData.notShell) shell=o; });
  const map=shell.material.map, img=map.image, IW=img.width, IH=img.height, rx=map.repeat.x, ry=map.repeat.y, ox=map.offset.x, oy=map.offset.y;
  // wall (x,y) in metres ↔ texel: the image's columns run up the wall, its rows across it
  const col=y=>(0.0625+(0.036-0.0625)*((y+0.2)/3.2))*rx*IW+ox*IW, row=x=>(0.0624+(0.013-0.0624)*((x+3.4)/6.8))*ry*IH+oy*IH;
  const XL=-0.70, XR=0.70, YB=1.325, YT=1.965, EASE=0.07;
  const c0=Math.floor(Math.min(col(YB),col(YT)))-2, c1=Math.ceil(Math.max(col(YB),col(YT)))+2, r0=Math.floor(Math.min(row(XL),row(XR)))-2, r1=Math.ceil(Math.max(row(XL),row(XR)))+2;
  const cv=document.createElement("canvas"); cv.width=IW; cv.height=IH; const c2=cv.getContext("2d"); c2.drawImage(img,0,0);
  const w=c1-c0+1, hh=r1-r0+1, id=c2.getImageData(c0,r0,w,hh), d=id.data;
  const px=(c,r)=>((r-r0)*w+(c-c0))*4;
  const cB=Math.round(col(YB)), cT=Math.round(col(YT)), cMin=Math.min(cB,cT), cMax=Math.max(cB,cT);
  for(let r=r0;r<=r1;r++){ const x=-3.4+6.8*((0.0624-((r/IH)-oy)/ry)/(0.0624-0.013)); if(x<XL||x>XR) continue;
    const ease=Math.min(1,(x-XL)/EASE,(XR-x)/EASE), e=ease*ease*(3-2*ease);
    // a few texels' average at each end, so grain doesn't streak
    const avg=cc=>{ const o=[0,0,0]; let n=0; for(let k=-2;k<=2;k++){ const c=cc+k; if(c<c0||c>c1) continue; const i=px(c,r); o[0]+=d[i]; o[1]+=d[i+1]; o[2]+=d[i+2]; n++; } return o.map(v=>v/n); };
    const A=avg(cB), Bt=avg(cT);
    for(let c=cMin;c<=cMax;c++){ const t=(c-cB)/(cT-cB), i=px(c,r); for(let k=0;k<3;k++){ const f=A[k]+(Bt[k]-A[k])*t; d[i+k]=Math.round(d[i+k]+(f-d[i+k])*e); } } }
  c2.putImageData(id,c0,r0);
  const t=new THREE.CanvasTexture(cv); t.flipY=map.flipY; t.colorSpace=map.colorSpace; t.wrapS=map.wrapS; t.wrapT=map.wrapT; t.repeat.copy(map.repeat); t.offset.copy(map.offset); t.anisotropy=4;
  shell.material.map=t; shell.material.needsUpdate=true; map.dispose();
}catch(err){ console.warn("room: wall patch skipped", err); } }

/* The guitar stand's shadow is baked into the floor texture. Paint it out by copying a clean patch of the same floor
   from three planks further left (the planks run front to back, 16 cm wide, so the seams line up). */
function eraseStandShadow(THREE, root, plantDX, fix, guitarDX, artDY){ try{
  if(!fix) patchWallBehindCanvases(THREE, root);      // the wall picture didn't load: at least cover the marks behind the canvases
  let shell=null; root.traverse(o=>{ if(o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width>=1024 && !o.userData.notShell) shell=o; });
  if(!shell) return; const map=shell.material.map, img=map.image, P=shell.geometry.attributes.position, U=shell.geometry.attributes.uv;
  // the floor quad: four corners at y=0 spanning the room
  shell.updateWorldMatrix(true,false); const v=new THREE.Vector3(), pts=[];
  for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(shell.matrixWorld); if(Math.abs(v.y)<2e-3 && Math.abs(Math.abs(v.x)-3.4)<0.02 && (Math.abs(v.z+1.7)<0.02 || Math.abs(v.z-2.6)<0.02)) pts.push([v.x,v.z,U.getX(i)*map.repeat.x+map.offset.x,U.getY(i)*map.repeat.y+map.offset.y]); }
  if(pts.length<4) return;
  const c=(x,z)=>pts.find(p=>Math.abs(p[0]-x)<0.03 && Math.abs(p[1]-z)<0.03);
  const a=c(-3.4,-1.7), b=c(3.4,-1.7), d=c(-3.4,2.6), e=c(3.4,2.6); if(!a||!b||!d||!e) return;
  const uv=(x,z)=>{ const s=(x+3.4)/6.8, t=(z+1.7)/4.3; const L=(i)=>(a[i]*(1-s)+b[i]*s)*(1-t)+(d[i]*(1-s)+e[i]*s)*t; return [L(2)*img.width, L(3)*img.height]; };
  const cv=document.createElement("canvas"); cv.width=img.width; cv.height=img.height; const g=cv.getContext("2d"); g.drawImage(img,0,0);
  const box=(x0,x1,z0,z1)=>{ const q=[uv(x0,z0),uv(x1,z0),uv(x0,z1),uv(x1,z1)]; const xs=q.map(p=>p[0]), ys=q.map(p=>p[1]); return [Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]; };
  const patch=(X0,X1,Z0,Z1,SH)=>{ const T=box(X0,X1,Z0,Z1), S=box(X0+SH,X1+SH,Z0,Z1);
    // feathered copy: the patch fades in over its outer edges so no seam shows
    const pc=document.createElement("canvas"); pc.width=Math.ceil(T[2]); pc.height=Math.ceil(T[3]); const pg=pc.getContext("2d");
    pg.drawImage(cv, S[0],S[1],S[2],S[3], 0,0,pc.width,pc.height);
    pg.globalCompositeOperation="destination-in"; const f=Math.max(3, Math.min(pc.width,pc.height)*0.18);
    const m=document.createElement("canvas"); m.width=pc.width; m.height=pc.height; const mg=m.getContext("2d");
    const ramp=(x0,y0,x1,y1,len)=>{ const gr=mg.createLinearGradient(x0,y0,x1,y1), k=f/len; gr.addColorStop(0,"rgba(0,0,0,0)"); gr.addColorStop(k,"#000"); gr.addColorStop(1-k,"#000"); gr.addColorStop(1,"rgba(0,0,0,0)"); return gr; };
    mg.fillStyle=ramp(0,0,pc.width,0,pc.width); mg.fillRect(0,0,pc.width,pc.height);
    mg.globalCompositeOperation="destination-in"; mg.fillStyle=ramp(0,0,0,pc.height,pc.height); mg.fillRect(0,0,pc.width,pc.height);
    pg.drawImage(m,0,0); g.drawImage(pc, T[0], T[1]); };
  patch(-0.92,-0.36,-1.665,-1.0,-0.48);          // the guitar stand's shadow
  if(plantDX){ patch(0.48,0.98,-1.665,-1.1,0.64);   // the plant pot's old contact shadow
    // and a soft contact shadow where the pot now stands
    const [cx,cy]=uv(0.727+plantDX,-1.349), [ex]=uv(0.727+plantDX+0.15,-1.349), [,ey]=uv(0.727+plantDX,-1.349+0.15);
    const rx=Math.abs(ex-cx)||1, ry=Math.abs(ey-cy)||1; g.save(); g.translate(cx,cy); g.scale(1, ry/rx);
    const gr=g.createRadialGradient(0,0,0,0,0,rx); gr.addColorStop(0,"rgba(30,18,8,.55)"); gr.addColorStop(.6,"rgba(30,18,8,.25)"); gr.addColorStop(1,"rgba(30,18,8,0)"); g.fillStyle=gr; g.beginPath(); g.arc(0,0,rx,0,7); g.fill(); g.restore(); }
  if(fix){ /* the clean wall, then every shadow cast where its object stands now. In this picture 1 m is 237.6 px; along the wall runs up the rows, height runs left */
    const M=237.6, k=cv.width/2048, put=([sx,sy,w,h,x,y],dx=0,dy=0)=>g.drawImage(fix,sx,sy,w,h,(x+dx)*k,(y+dy)*k,w*k,h*k);
    put([0,0,1625,52,0,372]); put([0,60,690,1622,1030,425]); g.globalCompositeOperation="multiply";
    put([702,70,271,123,1408,1026],0,-guitarDX*M); put([702,207,269,195,1451,964],0,-plantDX*M); put([702,762,105,31,975,393],plantDX*M,0); put([702,807,127,17,545,375],-plantDX*M,0);
    if(artDY!=null) put([702,416,170,332,1276,1069],-artDY*M,0);
    g.globalCompositeOperation="source-over"; }
  const t=new THREE.CanvasTexture(cv); t.flipY=map.flipY; t.colorSpace=map.colorSpace; t.wrapS=map.wrapS; t.wrapT=map.wrapT; t.repeat.copy(map.repeat); t.offset.copy(map.offset); t.anisotropy=4;
  shell.material.map=t; shell.material.needsUpdate=true; map.dispose();
}catch(err){ console.warn("room: shadow patch skipped", err); } }
