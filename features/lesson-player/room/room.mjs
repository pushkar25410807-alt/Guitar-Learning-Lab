/* The studio room behind the teacher: dusty-blue wall, oak floor, an electric guitar, a snake plant, three canvases
   under a slim wooden picture light, and a tall two-way floor lamp at the left.
   Made in Blender (Cycles) with the walls' lighting baked into one texture, so it looks like the approved renders and
   costs almost nothing to draw. It is drawn first, then the lesson scene on top, so it can never hide the teacher.
   In close-up shots it is softly blurred so the hands stand out.
   Self-contained: delete this folder and the lessons go back to the plain background. */
import { GLTFLoader, MeshoptDecoder } from "../avatar2/gltf.js";

export async function attach({ THREE, scene, floor }){
  const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL("room.glb", import.meta.url).href);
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
    /* the snake plant stands 3 cm further right, so more of the wall guitar shows */
    const PDX=0.03;
    eraseStandShadow(THREE, gltf.scene, PDX);
    gltf.scene.traverse(o=>{ if(o.isMesh && /^(pot|soil|snake2?)$/.test((o.material&&o.material.name)||"")){ const w=new THREE.Vector3(); o.getWorldPosition(w); w.x+=PDX; o.parent.worldToLocal(w); o.position.copy(w); } }); }
  lamps(THREE, gltf.scene);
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
    gltf.scene.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); [].concat(o.material).forEach(m=>{ if(m.map) m.map.dispose(); m.dispose(); }); } }); }
  if(window.__lpAvDebug) window.__lpAvDebug.room=room;          // test hook (only when a test sets it)
  return { draw, dispose, scene:room };
}

/* Two warm-white lamps (one colour for both glows):
   - a tall two-way floor lamp near the left edge: black base plate, wooden frame, an LED strip open on the front and
     the back; the back strip washes the wall behind it, the front strip glows softly
   - a slim wooden picture light above the three canvases, casting one soft cone of light down over all three
   The glows are drawn additively over the baked wall, so they cost almost nothing. */
const WARM=[255,200,128];
function glowTex(THREE, kind){ const c=document.createElement("canvas"); c.width=c.height=256; const g=c.getContext("2d"); const [r,gg,b]=WARM;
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
function lamps(THREE, root){
  const warm=new THREE.Color(`rgb(${WARM.join(",")})`);
  const add=(geo,mat,x,y,z)=>{ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); root.add(m); return m; };
  const glow=(tex,w,h,x,y,z,op,tint)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:tex, transparent:true, opacity:op, blending: tint? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite:false, toneMapped:false})); m.position.set(x,y,z); m.renderOrder=2; root.add(m); return m; };
  const wood=new THREE.MeshStandardMaterial({color:0x8a5630, roughness:.55}), black=new THREE.MeshStandardMaterial({color:0x16171a, roughness:.45, metalness:.4});
  const led=new THREE.MeshBasicMaterial({color:new THREE.Color(1,0.95,0.86), toneMapped:false});
  const round=glowTex(THREE,"round"), cone=glowTex(THREE,"cone"), column=glowTex(THREE,"column");
  const WALL=-1.66;
  /* floor lamp */
  const LX=-0.81, LZ=-1.52, TOP=1.40, Wd=0.045, D=Wd*0.75, F=Math.max(0.008, Wd*0.16), H=TOP-0.012;
  add(new THREE.BoxGeometry(0.2,0.008,0.17), black, LX, 0.004, LZ);   // base plate, resting on the floor
  add(new THREE.BoxGeometry(F,H,D), wood, LX-Wd/2+F/2, 0.008+H/2, LZ);
  add(new THREE.BoxGeometry(F,H,D), wood, LX+Wd/2-F/2, 0.008+H/2, LZ);
  add(new THREE.BoxGeometry(Wd,F,D), wood, LX, TOP-F/2, LZ);
  add(new THREE.BoxGeometry(Wd,F,D), wood, LX, 0.008+F/2, LZ);
  add(new THREE.BoxGeometry(Wd-2*F,H-2*F,0.006), led, LX, 0.008+H/2, LZ+D/2-0.003);   // front strip
  add(new THREE.BoxGeometry(Wd-2*F,H-2*F,0.006), led, LX, 0.008+H/2, LZ-D/2+0.003);   // back strip
  glow(column, 0.95, 1.75, LX, 0.72, WALL, 0.95, true); glow(column, 0.42, 1.55, LX, 0.72, WALL+0.002, 0.5);   // the back strip washing the wall: a warm tint, brightest close to the lamp
  glow(column, 0.16, 1.5, LX, 0.72, LZ+D/2+0.02, 0.6);   // the front strip's soft halo
  /* picture light above the canvases */
  const BY=1.925, BL=1.16, BH=0.02, BD=0.038;
  add(new THREE.BoxGeometry(BL,BH,BD), wood, 0, BY, WALL+0.03);
  add(new THREE.BoxGeometry(BL-0.03,0.004,BD*0.6), led, 0, BY-BH/2-0.002, WALL+0.032);
  add(new THREE.BoxGeometry(0.014,0.014,0.022), black, -0.4, BY+0.004, WALL+0.01); add(new THREE.BoxGeometry(0.014,0.014,0.022), black, 0.4, BY+0.004, WALL+0.01);
  const PI=[0.55,0.25];   // the picture light's strength: the warm tint and the brighter core
  glow(cone, BL/0.6, 0.6, 0, BY-BH/2-0.3, WALL+0.006, PI[0], true); glow(cone, BL/0.6, 0.36, 0, BY-BH/2-0.18, WALL+0.007, PI[1]);    // one soft cone down over all three canvases
     // the strip's own glow
}

/* The guitar stand's shadow is baked into the floor texture. Paint it out by copying a clean patch of the same floor
   from three planks further left (the planks run front to back, 16 cm wide, so the seams line up). */
function eraseStandShadow(THREE, root, plantDX){ try{
  let shell=null; root.traverse(o=>{ if(o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width>=1024) shell=o; });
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
    const [cx,cy]=uv(0.72+plantDX,-1.35), [ex]=uv(0.72+plantDX+0.15,-1.35), [,ey]=uv(0.72+plantDX,-1.35+0.15);
    const rx=Math.abs(ex-cx)||1, ry=Math.abs(ey-cy)||1; g.save(); g.translate(cx,cy); g.scale(1, ry/rx);
    const gr=g.createRadialGradient(0,0,0,0,0,rx); gr.addColorStop(0,"rgba(30,18,8,.55)"); gr.addColorStop(.6,"rgba(30,18,8,.25)"); gr.addColorStop(1,"rgba(30,18,8,0)"); g.fillStyle=gr; g.beginPath(); g.arc(0,0,rx,0,7); g.fill(); g.restore(); }
  const t=new THREE.CanvasTexture(cv); t.flipY=map.flipY; t.colorSpace=map.colorSpace; t.wrapS=map.wrapS; t.wrapT=map.wrapT; t.repeat.copy(map.repeat); t.offset.copy(map.offset); t.anisotropy=4;
  shell.material.map=t; shell.material.needsUpdate=true; map.dispose();
}catch(err){ console.warn("room: shadow patch skipped", err); } }
