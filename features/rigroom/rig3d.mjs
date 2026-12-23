/* The rig on the floor: where every piece stands, the cables between them, and how they arrive and leave.
   Reading order is left to right: guitar, pedals on a board at the front, boxes, amp and cabinet at the back, microphone, output at the right. */
import {makeModels} from "./models.mjs";
const BOX=t=>t==="di"||t==="preac"||t==="prebass", SPK=t=>t==="amp"||t==="cab";
/* the guitar and its stand are drawn GS times their modelled size; GD is how far everything beside it moves over to make room */
export const GS=1.15, GX=-1.215, GD=GX+.33*GS+.97, GZ=-3.92, OX=1.30, OZ=-3.90;
/* ---- where things stand. items: [{id,type,size:{w,d}}] in signal order; answers {id:{x,z,s,y,ry}} and the pedal board */
export function layout(items,{micAtGuitar}){ const P={}, ped=items.filter(i=>!BOX(i.type)&&!SPK(i.type)&&i.type!=="mic"), bx=items.filter(i=>BOX(i.type)), sp=items.filter(i=>SPK(i.type)), mc=items.find(i=>i.type==="mic"); let board=null, back=-3.4;
  const TR=t=>t==="wah"||t==="volume";
  if(ped.length){ const n=ped.length, tight=n>10, s=tight?.76:1, rows=n<=7?1:n<=14?2:3, per=Math.ceil(n/rows), cw=.315*s, tre=ped.some(i=>TR(i.type)), rd=rows===1?(tre?.56:.45):(tre?.47:.45)*s, W=per*cw+.05, fr=-2.985; back=fr-.06-rd*rows;
    /* deep boards reach back between the guitar and the output, so they keep inside that gap */
    const l=rows>1?-.94+GD:-1.45, r=rows>1?.96:1.45, cx=Math.max(l+W/2,Math.min(r-W/2, Math.min(0,-.60+W/2))), x0=cx-per*cw/2+cw/2;
    ped.forEach((i,k)=>{ const q=Math.floor(k/per), c=k%per; P[i.id]={x:x0+c*cw,z:fr-.03-rd*(q+.5),y:.034,s:s*(TR(i.type)&&rows>1?.86:1),row:q}; }); board={x:cx,z:(fr+back)/2,w:W,d:fr-back,rows,rd,back,x0:cx-W/2,x1:cx+W/2,fr}; }
  const gap=.13, deep=!!board&&board.rows>1, sum=(a,g)=>a.reduce((t,i)=>t+i.size.w,0)+g*Math.max(0,a.length-1);
  /* amp and cabinet: along the back, right against the wall when the board is deep */
  if(sp.length){ const L=-.84+GD, Rm=.76, tot0=sum(sp,gap), s=Math.min(1,(Rm-L)/tot0), tot=tot0*s; let x=Math.max(L+tot/2,Math.min(Rm-tot/2,.08))-tot/2; sp.forEach(i=>{ const z=deep? -4.93+i.size.d*s/2 : -4.44; P[i.id]={x:x+i.size.w*s/2,z,s}; x+=(i.size.w+gap)*s; }); }
  if(mc){ if(micAtGuitar) P[mc.id]={x:-.66+GD,z:Math.min(-3.86,back-.32),s:1,ry:.12}; else { const k=sp[sp.length-1], q=k&&P[k.id]; P[mc.id]= q? {x:q.x+Math.min(.30,k.size.w*q.s/2),z:q.z+k.size.d*q.s/2+(deep?.23:.27),s:1} : {x:.55,z:-4.0,s:1}; } }
  /* boxes: their own short row between the board and the amp */
  if(bx.length){ const x0=mc&&micAtGuitar?-.40+GD:-.84+GD, x1=mc&&!micAtGuitar? P[mc.id].x-.25 : .92, g=.12, tot=sum(bx,g), s=Math.min(1,(x1-x0)/tot,deep?.84:1), fb=sp.length?Math.max(...sp.map(i=>P[i.id].z+i.size.d*P[i.id].s/2)):-4.9, bz=deep? (sp.length? (back-.02+fb)/2 : back-.30) : -4.0; let x=x0+(x1-x0>tot*s+.2?.10:0); bx.forEach(i=>{ P[i.id]={x:x+i.size.w*s/2,z:bz,s}; x+=(i.size.w+g)*s; }); }
  return {P,board}; }

export function makeRig(T,room,R){
  const K=makeModels(T), V=K.V, G=Rig.GEAR, all=new T.Group(); room.add(all);
  { const pm=new T.PMREMGenerator(R), e=new T.Scene(); e.background=new T.Color(0x1b1d22); [[0,3,1.5,3,.1,2,7],[-3,1,1,.1,2,2,4],[3,1.4,0,.1,2,2,2.6],[0,.4,-3,4,.8,.1,1.6]].forEach(([x,y,z,a,b,c,i])=>{ const q=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:new T.Color(i,i*.86,i*.68)})); q.position.set(x,y,z); e.add(q); }); room.environment=pm.fromScene(e,.04).texture; room.environmentIntensity=.55; pm.dispose(); }
  room.add(new T.HemisphereLight(0xdfe6f5,0x50371f,.85)); const key=new T.DirectionalLight(0xffe4c4,2.1); key.position.set(-1.5,4.6,-1.1); key.target.position.set(.1,0,-3.9); key.castShadow=true; key.shadow.mapSize.set(1024,1024); key.shadow.radius=5; key.shadow.bias=-.0006; key.shadow.normalBias=.012; Object.assign(key.shadow.camera,{left:-2.6,right:2.6,top:2.2,bottom:-2.2,near:.5,far:9}); room.add(key,key.target); const warm=new T.DirectionalLight(0xffa35c,.55); warm.position.set(0,.5,-6); warm.target.position.set(0,.6,-3); room.add(warm,warm.target);
  const sh=new T.Mesh(new T.PlaneGeometry(5,3.2),new T.ShadowMaterial({opacity:.42})); sh.rotation.x=-Math.PI/2; sh.position.set(0,.003,-3.4); sh.receiveShadow=true; room.add(sh);
  const blobT=K.tex(128,128,k=>{ const r=k.createRadialGradient(64,64,8,64,64,64); r.addColorStop(0,"rgba(0,0,0,.75)"); r.addColorStop(.55,"rgba(0,0,0,.38)"); r.addColorStop(1,"rgba(0,0,0,0)"); k.fillStyle=r; k.fillRect(0,0,128,128); }); const blob=(w,d)=>{ const m=new T.Mesh(new T.PlaneGeometry(w*1.45,d*1.45),new T.MeshBasicMaterial({map:blobT,transparent:true,opacity:.8,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.004; return m; };
  const nodes=new Map(), leaving=[], guitars={}; let wires=[], board=null, sel=null, order=[], busy=0, tok=0, waves=[];
  const free=o=>o.traverse(q=>{ if(q.geometry) q.geometry.dispose(); });
  const ease=t=>1-Math.pow(1-t,3);
  async function guitarOf(id){ if(!guitars[id]) guitars[id]=await Guitar.model3d(T,id); return guitars[id].clone(); }
  function put(id,sig,type,build){ let n=nodes.get(id); if(n&&n.sig===sig) return n; const g=build(), had=n; const w=new T.Group(); w.add(g); if(type!=="ped") w.add(blob(g.userData.w,g.userData.d)); all.add(w); const m={id,sig,w,g,u:g.userData,p:had?{...had.p}:null,to:null,age:had?1:0}; if(had){ all.remove(had.w); free(had.w); } nodes.set(id,m); return m; }
  const port=(n,k)=>{ const v=n.u[k]; if(!v) return null; const q=V(...v).multiplyScalar(n.to.s); q.applyAxisAngle(V(0,1,0),(n.g.rotation.y||0)+(n.to.ry||0)); return q.add(V(n.to.x,n.to.y||0,n.to.z)); };

  /* what is on the floor now. st: {inst, bass, items:[active, in signal order], out, off, micAtGuitar} */
  async function update(st,quick){ const my=++tok; const gm=await guitarOf(st.inst); if(my!==tok) return false; const seen=new Set(["inst","out"]);
    put("inst","g:"+st.inst,"inst",()=>K.guitar(gm,st.bass)); put("out","o:"+st.out,"out",()=>K.make("out",null,null,{out:st.out}));
    st.items.forEach(x=>{ seen.add(x.id); const d=G[x.type], md=d.models?Math.round(x.p.model||0):0, on=x.on&&!st.off; const n=put(x.id,[x.type,md,on,x.type==="mic"&&st.micAtGuitar].join(),d.cat==="pedal"&&!BOX(x.type)?"ped":x.type,()=>K.make(x.type,d,x,{short:d.short,off:st.off,low:x.type==="mic"&&st.micAtGuitar})); knobs(n,x); });
    [...nodes.keys()].forEach(k=>{ if(!seen.has(k)){ const n=nodes.get(k); nodes.delete(k); n.age=0; leaving.push(n); } });
    const L=layout(st.items.map(x=>({id:x.id,type:x.type,size:{w:nodes.get(x.id).u.w,d:nodes.get(x.id).u.d}})),st), Q={...L.P, inst:{x:GX,z:GZ,s:GS}, out:{x:OX,z:OZ,s:1}}; let fresh=0;
    nodes.forEach((n,id)=>{ n.to={y:0,ry:0,...Q[id]}; if(!n.p){ n.p={...n.to}; n.age=quick?1:-fresh*.35; fresh++; n.w.visible=!(n.age<0); } }); order=["inst",...st.items.map(x=>x.id),"out"];
    if(st.micAtGuitar){ const i=order.findIndex(id=>st.items.some(x=>x.id===id&&x.type==="mic")); if(i>1){ const [m]=order.splice(i,1); order.splice(1,0,m); } }
    setBoard(L.board,quick); cable(st,L.board,quick); busy=quick?0:1; place(); if(quick) wires.forEach(w=>grow(w,1)); return true; }
  function knobs(n,x){ const d=G[x.type]; if(!n.u.knobs) return; d.params.forEach(p=>{ const k=n.u.knobs[p.k]; if(k) k.userData.set(Math.max(0,Math.min(1,((x.p[p.k]??p.def)-p.min)/(p.max-p.min)))); }); }
  function setBoard(b){ const sig=b? [b.w,b.d,b.rows].map(v=>v.toFixed(2)).join() : ""; if(board&&board.sig===sig){ if(b) board.to={x:b.x,z:b.z}; return; } if(board){ all.remove(board.g); free(board.g); board=null; } if(!b) return; const g=new T.Group(); K.mesh(g,K.box(b.w,.022,b.d,.008),K.M(0x1a1b1f,.6,.3),0,.019,0); for(let r=0;r<=b.rows;r++) K.mesh(g,K.box(b.w,.010,.020,.004),K.M(0x4a4e56,.4,.6),0,.031,Math.max(-b.d/2+.012,Math.min(b.d/2-.012,b.d/2-.02-r*b.rd))); g.add(blob(b.w,b.d)); g.position.set(b.x,0,b.z); all.add(g); board={sig,g,to:{x:b.x,z:b.z}}; }

  /* ---- cables: straight runs with round corners, laid in the free lanes between the rows */
  const SK={inst:[0x141416,.0105],spk:[0x8a2c1f,.0135],mic:[0x27405f,.0100]};
  function path(pts,rad){ const c=new T.CurvePath(), P=pts.filter((p,i)=>!i||p.distanceTo(pts[i-1])>.004); let a=P[0]; for(let i=1;i<P.length-1;i++){ const b=P[i], n=P[i+1], r=Math.min(rad,a.distanceTo(b)*.5,b.distanceTo(n)*.5), u=b.clone().add(P[i-1].clone().sub(b).normalize().multiplyScalar(r)), v=b.clone().add(n.clone().sub(b).normalize().multiplyScalar(r)); if(a.distanceTo(u)>.001) c.add(new T.LineCurve3(a,u)); c.add(new T.QuadraticBezierCurve3(u,b,v)); a=v; } c.add(new T.LineCurve3(a,P[P.length-1])); return c; }
  function cable(st,b,quick){ const old=wires; wires=[]; waves.forEach(w=>{ all.remove(w); free(w); }); waves=[]; const typ=id=>id==="inst"||id==="out"?id:(st.items.find(x=>x.id===id)||{}).type, F=.013;
    for(let i=0;i<order.length-1;i++){ const A=order[i], B2=order[i+1], a=nodes.get(A), c=nodes.get(B2), ta=typ(A), tb=typ(B2); if(tb==="mic"&&(SPK(ta)||ta==="inst")){ wave(a,c,ta); continue; }
      const p=port(a,"out"), q=port(c,"in"); if(!p||!q) continue; const kind=ta==="mic"?"mic":ta==="amp"&&tb==="cab"?"spk":"inst", ra=a.to.row, rb=c.to.row, f=(x,z)=>V(x,F,z); let pts;
      if(ra!=null&&ra===rb) pts=[p,V((p.x+q.x)/2,p.y-.012,(p.z+q.z)/2+.012),q];                                                      // neighbours on the board: a short patch lead
      else if(ra!=null&&rb!=null){ const z=b.fr-.03-b.rd*(rb)+.0, y=.045; pts=[p,V(b.x1+.05,F,p.z),V(b.x1+.05,F,z),V(b.x0-.05,F,z),V(b.x0-.05,F,q.z),q]; pts[2].y=pts[3].y=y; pts[1].y=pts[4].y=y; }
      else if(kind==="spk"){ const z=Math.max(a.to.z+a.u.d*a.to.s/2,c.to.z+c.u.d*c.to.s/2)+.09, x1=p.x-.05*a.to.s-.03, x2=q.x+.08*c.to.s; pts=[V(x1,.05,a.to.z+a.u.d*a.to.s/2),f(x1,z),f(x2,z),V(x2,.05,c.to.z+c.u.d*c.to.s/2)]; }
      else if(ra!=null&&(SPK(tb)||BOX(tb))){ const lz=b.back-.085, hw=c.u.w*c.to.s/2, X=Math.min(c.to.x+hw-.07,Math.max(c.to.x-hw+(BOX(tb)?.05:.09),b.x0+.10)), xx=b.x1+.06, zf=c.to.z+c.u.d*c.to.s/2; pts=[p,f(xx,p.z),f(xx,lz),f(X,lz),V(X,.05,zf)]; }   // from the board into the front of the amp: it never crosses the guitar's cable
      else { const pz=SPK(ta)||BOX(ta)? p.z+a.u.d*a.to.s*.30 : p.z, qz=SPK(tb)||BOX(tb)? q.z+c.u.d*c.to.s*.30 : q.z; const s=V(p.x,p.y,pz), e=V(q.x,q.y,qz), x1=p.x+.07, x2=q.x-.09; if(x2>=x1-.001){ const mx=ra!=null? Math.min(x2,b.x1+.07) : x2; pts=[s,f(x1,pz),f(mx,pz),f(mx,qz),f(x2,qz),e]; if(Math.abs(pz-qz)<.03) pts=[s,f(x1,pz),f(x2,qz),e]; }
        else { const lz=ra!=null? b.back-.085 : rb!=null? b.back-.085 : Math.max(pz,qz)+(b&&b.rows>1?.10:.22), xx=ra!=null? Math.max(x1,b.x1+.06) : x1; pts=[s,f(xx,pz),f(xx,lz),f(x2,lz),f(x2,qz),e]; } }
      const sig=kind+pts.map(v=>v.toArray().map(n=>n.toFixed(2)).join()).join("|"), keep=old.find(w=>w.sig===sig); if(keep){ old.splice(old.indexOf(keep),1); wires.push(keep); continue; }
      const cv=path(pts,.085), len=cv.getLength(), [col,r]=SK[kind], n=Math.max(8,Math.min(160,Math.round(len/.028))); const w=new T.Group(), m=new T.Mesh(new T.TubeGeometry(cv,n,r,7),K.M(col,.42,.05)); m.castShadow=true; w.add(m); const pl=(t0,t1)=>{ const u=cv.getPointAt(t0), v=cv.getPointAt(t1), k=new T.Mesh(new T.CylinderGeometry(r*1.5,r*1.35,.045,12),kind==="mic"?K.CHR:K.GOLD); k.position.copy(u).lerp(v,.5); k.quaternion.setFromUnitVectors(V(0,1,0),v.clone().sub(u).normalize()); k.castShadow=true; w.add(k); return k; }; const pe=Math.min(.45,.05/len), k0=pl(0,pe), k1=pl(1-pe,1); k1.visible=false; const dot=K.glow(w,.13,0xffb347,0,0,0,0); all.add(w); const o={sig,g:w,m,cv,len,k0,k1,dot,t:quick?1:-(.38+i*.09),idx:m.geometry.index.count}; grow(o,quick?1:0); wires.push(o); }
    old.forEach(w=>{ all.remove(w.g); free(w.g); }); }
  function grow(w,t){ w.m.geometry.setDrawRange(0,Math.floor(w.idx/3*Math.max(0,t))*3); w.k0.visible=t>0; w.k1.visible=t>=1; }
  /* a microphone listens through the air: small arcs instead of a cable */
  function wave(a,c,ta){ const g=new T.Group(), hd=c.u.head.clone().applyAxisAngle(V(0,1,0),c.to.ry||0).multiplyScalar(c.to.s).add(V(c.to.x,0,c.to.z)), gt=ta==="inst"; if(gt) g.position.set(GX+.20*GS,.52*GS,GZ+.24*GS); else { g.position.set(hd.x-.09,hd.y-.02,a.to.z+a.u.d*a.to.s/2+.03); g.rotation.y=-.35; } for(let i=0;i<3;i++){ const m=new T.Mesh(new T.TorusGeometry(.05+i*.045,.0055,6,28,Math.PI*.62),new T.MeshBasicMaterial({color:0xffc879,transparent:true,opacity:.75-.17*i,depthWrite:false})); m.geometry.rotateZ(-Math.PI*.31); m.renderOrder=3; g.add(m); } waves.push(g); all.add(g); }

  /* ---- movement ---- */
  function place(){ nodes.forEach(n=>{ const a=n.age, t=ease(Math.max(0,Math.min(1,a))); n.w.visible=a>0||n.age>=1; n.w.position.set(n.p.x,(n.p.y||0)+(1-t)*.34,n.p.z); n.w.scale.setScalar(n.p.s*(.72+.28*t)); n.w.rotation.y=n.p.ry||0; }); if(board){ board.g.position.x+=(board.to.x-board.g.position.x)*.35; board.g.position.z=board.to.z; } }
  /* one step of time; true while something is still moving */
  function step(dt,playing,now){ let mv=false; nodes.forEach(n=>{ if(n.age<1){ n.age=Math.min(1,n.age+dt/.42); mv=true; } ["x","z","y","s","ry"].forEach(k=>{ const d=(n.to[k]||0)-(n.p[k]||0); if(Math.abs(d)>.0015){ n.p[k]=(n.p[k]||0)+d*Math.min(1,dt*9); mv=true; } else n.p[k]=n.to[k]||0; }); n.p.row=n.to.row; });
    for(let i=leaving.length;i--;){ const n=leaving[i]; n.age+=dt/.3; const t=Math.min(1,n.age); n.w.position.y=(n.p.y||0)+t*.3; n.w.scale.setScalar(n.p.s*(1-t*.85)); if(t>=1){ all.remove(n.w); free(n.w); leaving.splice(i,1); } mv=true; }
    if(board&&Math.abs(board.to.x-board.g.position.x)>.002) mv=true;
    wires.forEach(w=>{ if(w.t<1){ w.t=Math.min(1,w.t+dt/(w.t<0?1:Math.max(.18,w.len*.22))); grow(w,Math.max(0,w.t)); mv=true; } }); place();
    let L=0; wires.forEach(w=>L+=w.len); let at=(now*1.5)%Math.max(.1,L+.6); wires.forEach(w=>{ const on=playing&&w.t>=1&&at>=0&&at<=w.len; w.dot.material.opacity=on?.95:0; if(on) w.dot.position.copy(w.cv.getPointAt(at/w.len)).y+=.02; at-=w.len; }); waves.forEach(g=>g.children.forEach((m,i)=>m.material.opacity=playing? .25+.65*Math.max(0,Math.sin(now*7-i*1.1)) : .55-.13*i));
    api.moved=mv; return mv||playing; }
  /* where each piece appears on the screen, for the finger */
  function boxes(cam,W,H){ return order.map(id=>{ const n=nodes.get(id), {w,d,h}=n.u, s=n.to.s, z0=n.to.y||0; let a=1e9,b=1e9,c=-1e9,e=-1e9; [-.5,.5].forEach(x=>[0,1].forEach(y=>[-.5,.5].forEach(z=>{ const p=V(n.to.x+x*w*s,z0+y*h*s,n.to.z+z*d*s).project(cam), X=(p.x+1)/2*W, Y=(1-p.y)/2*H; a=Math.min(a,X); c=Math.max(c,X); b=Math.min(b,Y); e=Math.max(e,Y); }))); return {id,x:a,y:b,w:c-a,h:e-b,z:n.to.z}; }); }
  const api={ update, step, boxes, place, select(id){ sel=id; }, live(x){ const n=nodes.get(x.id); if(n) knobs(n,x); }, nodes, get wires(){return wires}, layoutOf:()=>nodes, close(){ tok++; } }; return api; }
