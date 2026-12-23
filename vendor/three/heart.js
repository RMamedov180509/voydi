import * as T from './three.module.min.js';
const HG=(x,y,z)=>x*x+2.25*y*y+z*z-1-z*Math.cbrt(x*x+.1125*y*y);
const HF=(x,y,z)=>{const a=x*x+2.25*y*y+z*z-1;return a*a*a-x*x*z*z*z-.1125*y*y*z*z*z};
function geo(){const NT=160,NP=120,pos=[],nor=[],idx=[];
 for(let j=0;j<=NP;j++){const ph=j/NP*Math.PI,sp=Math.sin(ph),cp=Math.cos(ph);for(let i=0;i<NT;i++){const th=i/NT*Math.PI*2,dx=sp*Math.cos(th),dy=sp*Math.sin(th),dz=cp;
  let lo=0,hi=0;for(let r=.02;r<1.8;r+=.02){if(HF(dx*r,dy*r,dz*r)>0){lo=r-.02;hi=r;break}}for(let k=0;k<24;k++){const m=(lo+hi)/2;HF(dx*m,dy*m,dz*m)>0?hi=m:lo=m}
  const x=dx*hi,y=dy*hi,z=dz*hi,e=1e-4;let gx=HG(x+e,y,z)-HG(x-e,y,z),gy=HG(x,y+e,z)-HG(x,y-e,z),gz=HG(x,y,z+e)-HG(x,y,z-e);let gl=Math.hypot(gx,gy,gz);if(gl<1e-9){gx=dx;gy=dy;gz=dz;gl=1}
  pos.push(x,z-.08,y);nor.push(gx/gl,gz/gl,gy/gl)}}
 for(let j=0;j<NP;j++)for(let i=0;i<NT;i++){const a=j*NT+i,b=j*NT+(i+1)%NT,c=a+NT,d=b+NT;idx.push(a,c,b,b,c,d)}
 {const t0=(Math.floor(NP/2)*NT+5)*6,ia=idx[t0],ib=idx[t0+1],ic=idx[t0+2],P=k=>[pos[k*3],pos[k*3+1],pos[k*3+2]],A=P(ia),B=P(ib),C=P(ic),u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],fn=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(fn[0]*nor[ia*3]+fn[1]*nor[ia*3+1]+fn[2]*nor[ia*3+2]<0)for(let q=0;q<idx.length;q+=3){const tt=idx[q+1];idx[q+1]=idx[q+2];idx[q+2]=tt}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);
return g}
export function mount(host,W,H,state,color){
 const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H);r.toneMapping=T.ACESFilmicToneMapping;r.outputColorSpace=T.SRGBColorSpace;
 const el=r.domElement;el.style.cssText=`position:absolute;left:0;top:0;pointer-events:none;width:${W}px;height:${H}px`;host.appendChild(el);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,50);cam.position.set(0,0,5.0);
 sc.add(new T.HemisphereLight(0xffeef2,0x301018,1.2));const k=new T.DirectionalLight(0xffffff,2.6);k.position.set(-2.5,3,4);sc.add(k);const rim=new T.DirectionalLight(0xff9ab5,2.2);rim.position.set(3,-1,-3);sc.add(rim);
 const mat=new T.MeshPhysicalMaterial({color:new T.Color(color()),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.12,sheen:.6,sheenColor:new T.Color(0xffb0c8)});
 const m=new T.Mesh(geo(),mat);sc.add(m);let col='';
 return {render(){const s=state();if(!s)return;const c=color();if(c!==col){col=c;mat.color.set(c)}m.rotation.set(-s.rx,s.ry,0);m.scale.setScalar(s.beat*.98);r.render(sc,cam)},dispose(){r.dispose(),r.forceContextLoss();mat.dispose();m.geometry.dispose();el.remove()}}}
