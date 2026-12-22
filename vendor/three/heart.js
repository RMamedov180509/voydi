import * as T from './three.module.min.js';
const HF=(x,y,z)=>{const a=x*x+2.25*y*y+z*z-1;return a*a*a-x*x*z*z*z-.1125*y*y*z*z*z};
function geo(){const NT=160,NP=120,pos=[],nor=[],idx=[];
 for(let j=0;j<=NP;j++){const ph=j/NP*Math.PI,sp=Math.sin(ph),cp=Math.cos(ph);for(let i=0;i<NT;i++){const th=i/NT*Math.PI*2,dx=sp*Math.cos(th),dy=sp*Math.sin(th),dz=cp;
  let lo=0,hi=0;for(let r=.02;r<1.8;r+=.02){if(HF(dx*r,dy*r,dz*r)>0){lo=r-.02;hi=r;break}}for(let k=0;k<24;k++){const m=(lo+hi)/2;HF(dx*m,dy*m,dz*m)>0?hi=m:lo=m}
  const x=dx*hi,y=dy*hi,z=dz*hi,e=1e-4;let gx=HF(x+e,y,z)-HF(x-e,y,z),gy=HF(x,y+e,z)-HF(x,y-e,z),gz=HF(x,y,z+e)-HF(x,y,z-e);const gl=Math.hypot(gx,gy,gz)||1;
  pos.push(x,z-.08,y);nor.push(gx/gl,gz/gl,gy/gl)}}
 for(let j=0;j<NP;j++)for(let i=0;i<NT;i++){const a=j*NT+i,b=j*NT+(i+1)%NT,c=a+NT,d=b+NT;idx.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);
 // smooth out pole/crease normals
 g.computeVertexNormals();const n2=g.getAttribute('normal');for(let i=0;i<n2.count;i++){const ax=nor[i*3],ay=nor[i*3+1],az=nor[i*3+2];if(!isFinite(ax+ay+az))continue;const bx=n2.getX(i),by=n2.getY(i),bz=n2.getZ(i);const mx=ax*.5+bx*.5,my=ay*.5+by*.5,mz=az*.5+bz*.5,l=Math.hypot(mx,my,mz)||1;n2.setXYZ(i,mx/l,my/l,mz/l)}return g}
export function mount(host,W,H,state,color){
 const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H);r.toneMapping=T.ACESFilmicToneMapping;r.outputColorSpace=T.SRGBColorSpace;
 const el=r.domElement;el.style.cssText='position:absolute;left:0;top:0;pointer-events:none';host.appendChild(el);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,50);cam.position.set(0,0,5.6);
 sc.add(new T.HemisphereLight(0xffeef2,0x301018,1.2));const k=new T.DirectionalLight(0xffffff,2.6);k.position.set(-2.5,3,4);sc.add(k);const rim=new T.DirectionalLight(0xff9ab5,2.2);rim.position.set(3,-1,-3);sc.add(rim);
 const mat=new T.MeshPhysicalMaterial({color:new T.Color(color()),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.12,sheen:.6,sheenColor:new T.Color(0xffb0c8)});
 const m=new T.Mesh(geo(),mat);sc.add(m);let col='';
 return {render(){const s=state();if(!s)return;const c=color();if(c!==col){col=c;mat.color.set(c)}m.rotation.set(-s.rx,s.ry,0);m.scale.setScalar(s.beat*.98);r.render(sc,cam)},dispose(){r.dispose();mat.dispose();m.geometry.dispose();el.remove()}}}
