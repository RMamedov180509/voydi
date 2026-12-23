import * as T from './three.module.min.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
const face=(name,heart,col)=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 const gr=g.createRadialGradient(170,140,40,256,256,420);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#f7efe4');gr.addColorStop(1,'#e9dccb');g.fillStyle=gr;g.fillRect(0,0,512,512);
 g.textAlign='center';g.textBaseline='middle';g.font='150px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';g.fillText(heart,256,200);
 let fs=92;g.font=`900 ${fs}px Manrope,system-ui,sans-serif`;while(g.measureText(name).width>430&&fs>34){fs-=4;g.font=`900 ${fs}px Manrope,system-ui,sans-serif`}
 g.fillStyle='#ffffff';g.fillText(name,256,372);g.fillStyle=col;g.fillText(name,256,368);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// BoxGeometry material order: +x,-x,+y,-y,+z,-z ; texture "up" in local coords
const UP=[[0,1,0],[0,1,0],[0,0,-1],[0,0,1],[0,1,0],[0,1,0]],N=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],WHO=[0,1,0,1,0,1];
export async function roll(host,names,pick,onHit){
 const W=320,H=320,r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.outputColorSpace=T.SRGBColorSpace;host.appendChild(r.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,50);cam.position.set(0,5.4,1.7);cam.lookAt(0,-.1,.15);
 sc.add(new T.HemisphereLight(0xfff4ee,0x402030,1.1));const dl=new T.DirectionalLight(0xffffff,2.2);dl.position.set(-2.5,6,3);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);dl.shadow.radius=6;Object.assign(dl.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:15});sc.add(dl);
 const pl=new T.PointLight(0xff7aa0,8,10);pl.position.set(2,1.5,2);sc.add(pl);
 const fl=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShadowMaterial({opacity:.6}));fl.rotation.x=-Math.PI/2;fl.position.y=-.5;fl.receiveShadow=true;sc.add(fl);
 const mats=WHO.map(w=>new T.MeshPhysicalMaterial({map:face(names[w],w?'💙':'❤️',w?'#3a2a8a':'#b3123d'),roughness:.32,clearcoat:.8,clearcoatRoughness:.25,sheen:.2}));
 const die=new T.Mesh(new RoundedBoxGeometry(1,1,1,7,.16),mats);die.castShadow=true;sc.add(die);
 // target orientation: picked face up, its text facing camera
 const opts=WHO.map((w,i)=>w==pick?i:-1).filter(i=>i>=0),f=opts[Math.random()*opts.length|0];
 const q1=new T.Quaternion().setFromUnitVectors(new T.Vector3(...N[f]),new T.Vector3(0,1,0));const up=new T.Vector3(...UP[f]).applyQuaternion(q1);
 const yaw=Math.atan2(up.x,-up.z);const qf=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw).multiply(q1);
 const ax=new T.Vector3(Math.random()-.5,0,Math.random()-.5).normalize(),ax2=new T.Vector3(0,1,0),spin=Math.PI*2*(3+Math.random()*2|0),spin2=Math.PI*(Math.random()*2-1);
 const sx=Math.random()<.5?1:-1,KEY=[[0,3.2,-2.6],[.3,0,-.7],[.42,1.1,-.3],[.55,0,0],[.64,.42,.1],[.73,0,.06],[.8,.12,.03],[.86,0,0],[1,0,0]];
 const at=k=>{for(let i=1;i<KEY.length;i++)if(k<=KEY[i][0]){const a=KEY[i-1],b=KEY[i],u=(k-a[0])/(b[0]-a[0]);const up=b[1]<a[1];const e=up?u*u:1-(1-u)*(1-u);return[a[1]+(b[1]-a[1])*(b[1]>a[1]?1-(1-u)*(1-u):u*u),a[2]+(b[2]-a[2])*u]}return[0,0]};
 const DUR=3400,t0=performance.now(),hits=[.3,.55,.73,.86],hv=[1,.6,.35,.18];let hi=0;
 await new Promise(res=>{const loop=()=>{const k=Math.min(1,(performance.now()-t0)/DUR);const [y,x]=at(k);die.position.set(x*sx,y,0);
   const e=Math.min(1,k/.86),rem=1-(1-Math.pow(1-e,3));const qs=new T.Quaternion().setFromAxisAngle(ax,spin*rem).multiply(new T.Quaternion().setFromAxisAngle(ax2,spin2*rem));die.quaternion.copy(qs.multiply(qf));
   if(hi<hits.length&&k>=hits[hi]){onHit&&onHit(hv[hi]);hi++}
   r.render(sc,cam);if(k<1)requestAnimationFrame(loop);else res()};loop()});
 return {glow(){pl.intensity=22;pl.color.set(0xffd0e0);r.render(sc,cam)},dispose(){r.dispose(),r.forceContextLoss();mats.forEach(m=>{m.map.dispose();m.dispose()});die.geometry.dispose()}}}
