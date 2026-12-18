/* The studio room behind the teacher: dusty-blue wall, oak floor, two guitars, a snake plant and three canvases.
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
