/* The studio lamp for the teacher's room (Settings → Lessons room → Floor lamp), in bronze or black. Loaded only when chosen; without this file the room keeps the LED lamp.
   A metal drum with a wire guard and clamps, in a yoke, on split mahogany legs with a chain. It stands where the LED lamp stands and is 2 cm shorter.
   Its light is worked out for every point of the wall and floor from where the lens is and where it points; it follows the lamp's light choice. */
export function studioLamp(THREE, root, {LAMP_F, casing}){ const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const X=-0.89, Z=-1.37, TOPY=1.38, UP=V(0,1,0), FLOOR=0.004;
  const D=V(0.62,-0.70,0.34).normalize();                       // right, down to the floor, a little to the front
  /* parts are gathered by material and drawn as one mesh each */
  const bags={}, put=(k,geo,p,q,s)=>{ const g=geo.index?geo.toNonIndexed():geo, m=new THREE.Matrix4().compose(p||V(0,0,0),q||new THREE.Quaternion(),s||V(1,1,1)); g.applyMatrix4(m); (bags[k]=bags[k]||[]).push(g); };
  const Q=(a,b)=>new THREE.Quaternion().setFromUnitVectors(a,b), rod=(k,a,b,r,r2=r,n=12)=>{ const d=b.clone().sub(a); put(k,new THREE.CylinderGeometry(r2,r,d.length(),n),a.clone().add(b).multiplyScalar(.5),Q(UP,d.normalize())); };
  const slat=(k,a,b,w,t,face)=>{ const y=b.clone().sub(a), len=y.length(); y.normalize(); const x=V().crossVectors(y,face).normalize(), z=V().crossVectors(x,y); put(k,new THREE.BoxGeometry(w,len,t),a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))); };
  /* ---- the head: measured along its own axis; a = along the beam, u = up across it, s = sideways ---- */
  const S=V().crossVectors(D,UP).normalize(), U=V().crossVectors(S,D).normalize(), R=0.098, LEN=0.215;
  // the highest point of the drum's back rim is the top of the lamp
  const HY=TOPY-.0007-U.y*(R+.008)-D.y*(-LEN*.52+.005), C=V(X,HY,Z), at=(a,u=0,s=0)=>C.clone().addScaledVector(D,a).addScaledVector(U,u).addScaledVector(S,s), qD=Q(UP,D);
  const basis=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(S.clone().negate(),U,D.clone().negate()));       // box axes: x sideways, y across, z along
  const lathe=(k,pts,n=48)=>put(k,new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),n),C.clone(),qD);
  const B=-LEN*.52, F=LEN*.48;
  lathe("metal",[[0,B-.004],[R*.55,B-.003],[R*.93,B],[R+.005,B+.001],[R+.008,B+.005],[R+.005,B+.010],[R,B+.012],[R,B+.10],[R+.0025,B+.102],[R+.0025,B+.108],[R,B+.110],[R,F-.040],[R+.004,F-.038],[R+.004,F-.030],[R+.001,F-.028],[R+.001,F-.012]]);
  lathe("metal",[[R+.001,F-.014],[R+.017,F-.013],[R+.019,F-.009],[R+.019,F+.002],[R+.016,F+.006],[R-.008,F+.006],[R-.013,F+.001],[R-.013,F-.012]]);   // the lens ring
  lathe("dark",[[R-.012,F-.004],[R-.020,F-.03]]);
  put("lens",new THREE.CircleGeometry(R-.012,48),at(F-.006),Q(V(0,0,1),D));
  // wire guard: gently domed wires, some across, some up
  const wire=(f)=>{ const p=[]; for(let i=0;i<=14;i++) p.push(f(i/14*2-1)); put("wire",new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),22,.0011,5)); }, RR=R-.010;
  for(const o of [-.62,0,.62]){ const h=Math.sqrt(1-o*o); wire(t=>at(F+.004+.011*(1-t*t)*h,o*RR+.10*RR*(1-t*t)*(o||.0),t*RR*h)); }
  for(const o of [-.42,.42]){ const h=Math.sqrt(1-o*o); wire(t=>at(F+.0055+.011*(1-t*t)*h,t*RR*h,o*RR)); }
  // three hinged clamps round the ring, each a bar on a bracket with a wing nut
  [[.25],[2.35],[4.45]].forEach(([w])=>{ const cu=Math.cos(w), cs=Math.sin(w), r=(a,q,off=0)=>at(a,cu*q-cs*off,cs*q+cu*off); rod("metal",r(F-.045,R+.012),r(F+.020,R+.024),.0042); rod("metal",r(F-.045,R-.004),r(F-.045,R+.019),.006); rod("metal",r(F-.045,R+.012,-.012),r(F-.045,R+.012,.012),.0038);
    rod("metal",r(F+.012,R+.022,-.018),r(F+.012,R+.022,.018),.0036); [-.018,.018].forEach(o=>put("metal",new THREE.SphereGeometry(.0062,12,8),r(F+.012,R+.022,o))); put("metal",new THREE.SphereGeometry(.0068,12,8),r(F+.020,R+.024)); });
  // vent box on top, switch box below, and rows of screws
  put("metal",new THREE.BoxGeometry(.044,.016,.135),at(-.012,R+.006),basis); put("metal",new THREE.BoxGeometry(.056,.005,.147),at(-.012,R+.0155),basis);
  put("metal",new THREE.BoxGeometry(.074,.040,.088),at(-.020,-R-.010),basis);
  [[-.075,.55],[-.052,.55],[-.075,2.6],[-.052,2.6],[.035,.95],[.035,2.2]].forEach(([a,w])=>[1,-1].forEach(k=>put("metal",new THREE.SphereGeometry(.0036,8,6),at(a,Math.cos(w)*R,Math.sin(w)*R*k))));
  /* ---- yoke: a flat strap from both sides of the drum, under it, to the post ---- */
  const PV=at(-.012), PW=R+.020, YB=HY-.170, SH=V(S.x,0,S.z).normalize(), base=V(X,YB,Z);
  [1,-1].forEach(k=>{ const p=PV.clone().addScaledVector(S,k*PW); rod("metal",PV.clone().addScaledVector(S,k*(R-.004)),PV.clone().addScaledVector(S,k*(PW+.016)),.0085); rod("metal",PV.clone().addScaledVector(S,k*(PW+.004)),PV.clone().addScaledVector(S,k*(PW+.022)),.0175,.0165,24); });
  { const bend=[V(-PW,0,0),V(-PW,-.075,0),V(-PW*.93,-.110,0),V(-PW*.55,-.158,0),V(-PW*.30,-.170,0),V(PW*.30,-.170,0),V(PW*.55,-.158,0),V(PW*.93,-.110,0),V(PW,-.075,0),V(PW,0,0)].map(p=>PV.clone().multiplyScalar(1).setY(HY+p.y).addScaledVector(SH,p.x));
    const c=new THREE.CatmullRomCurve3(bend,false,"catmullrom",.15), n=56, T=V().crossVectors(SH,UP).normalize(), W=.011, H=.0022, pos=[]; let prev=null; for(let i=0;i<=n;i++){ const p=c.getPoint(i/n), t=c.getTangent(i/n), N=V().crossVectors(t,T).normalize(), q=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>p.clone().addScaledVector(T,a*W).addScaledVector(N,b*H));
      if(prev) for(let j=0;j<4;j++){ const j2=(j+1)%4; [prev[j],prev[j2],q[j],q[j],prev[j2],q[j2]].forEach(v=>pos.push(v.x,v.y,v.z)); } prev=q; }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.computeVertexNormals(); put("metal",g); base.copy(c.getPoint(.5)); }
  /* ---- post, hub ---- */
  const HB=base.y-.090, tube=(k,pts)=>put(k,new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),32),V(base.x,0,base.z)), Y0=base.y;
  tube("metal",[[0,Y0+.010],[.008,Y0+.009],[.009,Y0+.003],[.013,Y0+.002],[.013,Y0-.032],[.016,Y0-.034],[.028,Y0-.060],[.034,Y0-.064],[.034,Y0-.082],[.022,Y0-.084],[.020,Y0-.112],[0,Y0-.114]]);
  { const k=V(-SH.x,0,-SH.z), p=V(base.x,Y0-.022,base.z); rod("metal",p.clone(),p.clone().addScaledVector(k,.030),.0035); rod("metal",p.clone().addScaledVector(k,.027),p.clone().addScaledVector(k,.036),.0105,.0095,14); }
  put("rubber",new THREE.SphereGeometry(.0085,14,10),V(base.x,Y0-.120,base.z));
  /* ---- three split legs: two slats above, one between them below, a clamp where they meet ---- */
  const feet=[[-.62,.80],[.62,.80],[0,-1]].map(([a,b],i)=>i<2? V(X+a*.40,0,Z+.155) : V(X+.015,0,Math.max(Z-.235,-1.605))), KN=.375, mids=[];
  feet.forEach((f,i)=>{ const out=V(f.x-base.x,0,f.z-base.z).normalize(), side=V(-out.z,0,out.x), top=V(base.x,HB+.012,base.z).addScaledVector(out,.036), foot=f.clone().setY(.016), ax=foot.clone().sub(top).normalize(), pt=t=>top.clone().lerp(foot,t), k=.52, k2=.585;
    [1,-1].forEach(s=>{ const a=pt(.0).addScaledVector(side,s*.0125), b=pt(k2).addScaledVector(side,s*.0185); slat("wood",a,b,.0125,.021,out); rod("metal",a.clone().addScaledVector(ax,-.012),a.clone().addScaledVector(ax,.026),.0125,.0125,16); });
    slat("wood",pt(k-.035),pt(1),.0225,.0215,out);
    slat("metal",pt(k-.012),pt(k+.014),.054,.0265,out); { const m=pt(k+.001); rod("metal",m.clone().addScaledVector(side,-.033),m.clone().addScaledVector(side,.033),.0045); if(i===2){ rod("metal",m.clone().addScaledVector(side,.030),m.clone().addScaledVector(side,.042),.003); rod("rubber",m.clone().addScaledVector(side,.040),m.clone().addScaledVector(side,.049),.009,.008,12); } mids.push(m.clone().addScaledVector(out,-.016)); }
    slat("metal",V(base.x,HB+.022,base.z).addScaledVector(out,.012),V(base.x,HB+.022,base.z).addScaledVector(out,.050),.034,.012,UP);
    rod("rubber",foot.clone().addScaledVector(ax,-.004),V(foot.x,FLOOR,foot.z),.0135,.0125,16); });
  /* the chain: real links from each clamp to a ring in the middle */
  { const mid=mids[0].clone().add(mids[1]).add(mids[2]).multiplyScalar(1/3); mid.y-=.020; put("metal",new THREE.TorusGeometry(.0085,.0014,6,18),mid,Q(V(0,0,1),UP));
    mids.forEach(m=>{ const n=Math.round(m.distanceTo(mid)/.0105), p=t=>{ const q=m.clone().lerp(mid,t); q.y-=Math.sin(Math.PI*t)*.010; return q; }; for(let i=0;i<n;i++){ const a=p(i/n), b=p((i+1)/n), d=b.clone().sub(a).normalize(), q=Q(V(1,0,0),d).multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),i%2?Math.PI/2:0)); put("metal",new THREE.TorusGeometry(.0042,.0011,5,10),a.add(b).multiplyScalar(.5),q,V(1.55,1,1)); } }); }
  /* the cable: out of the drum's back, down behind the back leg to the wall */
  { const f=feet[2], c=new THREE.CatmullRomCurve3([at(B+.02,-R*.9),at(B-.01,-R*1.5),V(base.x-.03,Y0-.07,base.z-.05),V(f.x-.035,.72,(base.z+f.z)/2-.02),V(f.x-.03,.25,f.z-.005),V(f.x-.05,.012,f.z+.012),V(f.x-.16,.007,f.z+.02),V(f.x-.42,.007,f.z-.005)]); put("cable",new THREE.TubeGeometry(c,70,.0032,7)); }
  /* ---- materials: metal is shaded from a small picture of a lit ball, so it reads as metal without a reflection of the room ---- */
  const ball=(stops,hi,rim)=>{ const c=document.createElement("canvas"); c.width=c.height=256; const g=c.getContext("2d"), l=g.createLinearGradient(40,0,190,256); stops.forEach(([o,k])=>l.addColorStop(o,k)); g.fillStyle=l; g.fillRect(0,0,256,256);
    const spot=(x,y,r,col,a)=>{ const q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,`rgba(${col},${a})`); q.addColorStop(1,`rgba(${col},0)`); g.fillStyle=q; g.fillRect(0,0,256,256); }; spot(92,66,92,hi,.85); spot(80,54,34,"255,250,238",.55); spot(214,150,70,rim,.40); const e=g.createRadialGradient(128,128,92,128,128,130); e.addColorStop(0,"rgba(0,0,0,0)"); e.addColorStop(1,"rgba(0,0,0,.42)"); g.fillStyle=e; g.fillRect(0,0,256,256);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; };
  const metal= casing==="black"? new THREE.MeshMatcapMaterial({matcap:ball([[0,"#3d3f44"],[.45,"#1d1e21"],[1,"#0c0d0f"]],"128,134,144","92,84,74")}) : new THREE.MeshMatcapMaterial({matcap:ball([[0,"#a88756"],[.45,"#765c39"],[1,"#33261a"]],"226,196,142","214,170,104")});
  const wc=document.createElement("canvas"); wc.width=64; wc.height=256; { const c=wc.getContext("2d"); c.fillStyle="#6f3424"; c.fillRect(0,0,64,256); let s=3; const r=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<120;i++){ c.globalAlpha=.10+.20*r(); c.fillStyle=r()<.55?"#4a1a0e":"#a3543a"; c.fillRect(r()*64,0,.6+r()*2.4,256); } c.globalAlpha=1; }
  const wt=new THREE.CanvasTexture(wc); wt.colorSpace=THREE.SRGBColorSpace; wt.anisotropy=4;
  /* the lens: a bright bulb left of centre, ribbed glass, softer toward the ring */
  const lensM=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(1,.74,.42)},k:{value:new THREE.Color(1,.95,.82)}},toneMapped:false,vertexShader:"varying vec2 p; void main(){ p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:"uniform vec3 c,k; varying vec2 p; void main(){ float r=length(p), b=exp(-dot(p-vec2(.05,.0),p-vec2(.05,.0))*3.2), rib=.93+.07*sin(p.x*46.); vec3 o=mix(c*.80,k,clamp(b*1.25,0.,1.))*rib*(1.-.32*smoothstep(.62,1.,r)); gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}"});
  const mats={ metal, dark:new THREE.MeshBasicMaterial({color:0x6b4a24, side:THREE.DoubleSide}), lens:lensM, wire: casing==="black"? new THREE.MeshBasicMaterial({color:0x17130f}) : new THREE.MeshBasicMaterial({color:0x7a5a2c}), rubber:new THREE.MeshStandardMaterial({color:0x17181a,roughness:.7}), cable:new THREE.MeshStandardMaterial({color:0x141517,roughness:.55}), wood:new THREE.MeshStandardMaterial({map:wt,roughness:.36}) };
  Object.keys(bags).forEach(k=>{ const gs=bags[k], n=gs.reduce((a,g)=>a+g.attributes.position.count,0), P=new Float32Array(n*3), N=new Float32Array(n*3), T=new Float32Array(n*2); let o=0; gs.forEach(g=>{ const c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); if(g.attributes.uv) T.set(g.attributes.uv.array,o*2); o+=c; g.dispose(); });
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(P,3)); g.setAttribute("normal",new THREE.BufferAttribute(N,3)); g.setAttribute("uv",new THREE.BufferAttribute(T,2)); const m=new THREE.Mesh(g,mats[k]); if(k==="metal") metal.side=THREE.DoubleSide; m.name="studio_"+k; root.add(m); });
  /* ---- the light: for each point of a surface, how much of the beam lands there (angle from the axis, distance, slant) ---- */
  const LP=at(F-.02), tint=new THREE.Color(1,.80,.50), pale={value:1};
  const lit=(w,h,pos,rot,nrm,gain,mode)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false, ...(mode==="wall"?{blending:THREE.NormalBlending}:{blending:THREE.CustomBlending,blendSrc:THREE.DstColorFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation}),
      uniforms:{l:{value:LP},d:{value:D},n:{value:nrm},c:{value:tint},g:{value:gain},w:pale},vertexShader:"varying vec3 q; void main(){ q=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",
      fragmentShader:`uniform vec3 l,d,n,c; uniform float g,w; varying vec3 q;
        void main(){ vec3 v=q-l; float r2=dot(v,v); v/=sqrt(r2); float a=acos(clamp(dot(v,d),-1.,1.)), beam=1.-smoothstep(.26,.62,a), wide=1.-smoothstep(.72,1.12,a);
          float e=g*(beam+.34*wide)*max(dot(-v,n),0.)/(r2+.05);
          ${mode==="wall"?"float s=1.-exp(-e); gl_FragColor=vec4(mix(mix(c,vec3(1.),.30*w),mix(c,vec3(1.,.97,.91),.45+.55*w),s*(.30+.25*w)),s*.88);":"gl_FragColor=vec4(mix(c,vec3(1.),.38*w)*(1.-exp(-e))*(1.10+.15*(1.-w)),1.);"} }`})); m.position.copy(pos); if(rot) m.rotation.x=rot; m.renderOrder=2; m.userData.notShell=true; root.add(m); return m; };
  const wallL=lit(6.8,3,V(0,1.5,-1.6575),0,V(0,0,1),4.4,"wall"), skirtL=lit(6.8,.10,V(0,.05,-1.6785),0,V(0,0,1),4.4,"wall"), floorL=lit(6.8,4.3,V(0,.0032,.45),-Math.PI/2,UP,1.8,"floor"), rugL=lit(2.7,2.3,V(0,.0115,.10),-Math.PI/2,UP,1.8,"floor");
  /* a soft bloom at the lens and three small shadows under the feet */
  const bloom=new THREE.Mesh(new THREE.PlaneGeometry(.56,.56),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:tint}},vertexShader:"varying vec2 p; void main(){ p=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; m.z+=.12; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform vec3 c; varying vec2 p; void main(){ float r=length(p), f=max(0.,1.-r); gl_FragColor=vec4(c*(f*f*f*.34),1.); }"})); bloom.position.copy(at(F+.01)); bloom.renderOrder=6; root.add(bloom);
  const sc=document.createElement("canvas"); sc.width=sc.height=64; { const c=sc.getContext("2d"), q=c.createRadialGradient(32,32,2,32,32,32); q.addColorStop(0,"rgba(20,12,6,.62)"); q.addColorStop(1,"rgba(20,12,6,0)"); c.fillStyle=q; c.fillRect(0,0,64,64); } const st=new THREE.CanvasTexture(sc);
  feet.forEach(f=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(.10,.075),new THREE.MeshBasicMaterial({map:st,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(f.x+.008,.0045,f.z+.004); m.renderOrder=3; m.userData.notShell=true; root.add(m); });
  /* it also falls on the planter, plant and wall guitar */
  const spot=new THREE.SpotLight(0xffd49a,3.2,5,.66,.8,2); spot.position.copy(LP); spot.target.position.copy(LP).add(D); root.add(spot,spot.target);
  if(LAMP_F){ pale.value=0; const g=new THREE.Color(), k=new THREE.Color(), h=new THREE.Mesh(new THREE.PlaneGeometry(.001,.001),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})); h.frustumCulled=false; const tick=()=>{ LAMP_F(g,.10); LAMP_F(k,.66); tint.copy(g).convertLinearToSRGB(); lensM.uniforms.c.value.copy(g); lensM.uniforms.k.value.copy(k); spot.color.copy(g); }; h.onBeforeRender=tick; root.add(h); tick(); }
}
