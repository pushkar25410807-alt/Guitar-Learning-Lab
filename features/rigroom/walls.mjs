/* The rig room's back wall (Settings → Rig room). Two walls stand over floor lamps and are plain pictures. The two raised walls have LED strips
   behind some panel edges: an unlit picture, a picture of the light alone, and a small map of which strip lights what, so the light can take any colour.
   Take this file and walls/ out and the room keeps today's wall. */
export const WALLS={ flat:{}, fold:{pic:"fold"}, raised:{pic:"raised",led:1}, foldraised:{pic:"foldraised",led:1} };
const PAL=["#EF6A4A","#F2B24D","#F3D35A","#A8D65A","#5CC9A0","#4FA391","#4CC3E6","#5B95F5","#6F6BF0","#A78BFA","#D46BE0","#EF6A9A"], HOLD=4, BLEND=3.5;      // the lessons room's twelve colours and its timing
const MIX=["#5CC9A0","#4CA8E6","#8F7BF5"];      // Calm mix: the colour flows across the wall, mint to blue to violet
const get=(k,d)=>{ try{ return App.S.get(k,d); }catch(e){ return d; } };
export const choice=()=>{ const v=get("rigWall","raised"); return WALLS[v]? v : "raised"; };

/* the floor without its lamps: the same rug, less light near the wall, and plain boards where the fittings were */
export function lampsOff(THREE,floor,dim,boards){ const im=floor.image, c=document.createElement("canvas"); c.width=im.width; c.height=im.height; const g=c.getContext("2d"), m=c.width/5;
  g.drawImage(im,0,0); g.globalCompositeOperation="multiply"; g.drawImage(dim.image,0,0,c.width,Math.round(1.1*m)); g.globalCompositeOperation="source-over"; g.drawImage(boards.image,0,0,c.width,boards.image.height*c.width/boards.image.width);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=floor.anisotropy; return t; }

/* one material for every copy of the wall. redraw() is called while a colour is changing */
export function ledWall(THREE,base,light,which,redraw){
  const mode=get("rigLight","warm"), hue=((+get("rigLightHue",0)||0)%12+12)%12, C=h=>new THREE.Color(h), W=C(0xffffff), wash=[0,1,2].map(()=>new THREE.Color()), core=[0,1,2].map(()=>new THREE.Color());
  const u={base:{value:base},light:{value:light},which:{value:which},wash:{value:wash},core:{value:core}};
  const lum=c=>c.r*.2126+c.g*.7152+c.b*.0722, put=(i,c,soft,edge)=>{ const even=(o,s)=>{ o.copy(c).lerp(W,s); return o.multiplyScalar(1+(.70/lum(o)-1)*.65); }; even(wash[i],soft); even(core[i],edge); };        // every colour about as bright as the warm white
  const all=(c,a,b)=>[0,1,2].forEach(i=>put(i,c,a,b)), warm=()=>[0,1,2].forEach(i=>{ wash[i].setRGB(1,.66,.38); core[i].setRGB(1,.74,.46); });
  const mat=new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:`uniform sampler2D base,light,which; uniform vec3 wash[3],core[3]; varying vec2 v;
      vec3 ramp(vec3 a,vec3 b,vec3 c,float t){ return t<.5? mix(a,b,t*2.) : mix(b,c,t*2.-1.); }
      void main(){ float l=texture2D(light,v).r, t=texture2D(which,v).r; vec3 w=ramp(wash[0],wash[1],wash[2],t), k=ramp(core[0],core[1],core[2],t);
        gl_FragColor=vec4(texture2D(base,v).rgb+l*mix(w,k,smoothstep(.10,.38,l)),1.);
        #include <colorspace_fragment>
      }`});
  let T=0, dead=false; const c=new THREE.Color(), pal=PAL.map(C);
  const cycle=()=>{ clearTimeout(T); if(dead) return; const P=HOLD+BLEND, t=window.__cycleT!=null? window.__cycleT : performance.now()/1000, i=Math.floor(t/P)%12, f=t%P, k=f<HOLD?0:(f-HOLD)/BLEND, e=k*k*(3-2*k);
    all(c.copy(pal[i]).lerp(pal[(i+1)%12],e),.20,.38); redraw(); if(!document.hidden) T=setTimeout(cycle, k? 66 : Math.max(66,(HOLD-f)*1000)); };      // still while a colour holds, about 15 pictures a second while it changes
  const vis=()=>{ if(mode==="color") document.hidden? clearTimeout(T) : cycle(); };
  if(mode==="color"){ cycle(); document.addEventListener("visibilitychange",vis); } else if(mode==="mix") MIX.forEach((h,i)=>put(i,C(h),.12,.34)); else if(mode==="solid") all(pal[hue],.12,.34); else warm();
  return { mat, close(){ dead=true; clearTimeout(T); document.removeEventListener("visibilitychange",vis); } }; }
