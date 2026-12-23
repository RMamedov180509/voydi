import * as T from './three.module.min.js';
import {build as buildPet,accMesh,SPECIES,voice} from './pet.js';
const grad=(()=>{const d=new Uint8Array([110,180,255]);const t=new T.DataTexture(d,3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const M=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o});
const box=(w,h,d,c)=>new T.Mesh(new T.BoxGeometry(w,h,d),M(c));
const cyl=(rt,rb,h,c,s=24)=>new T.Mesh(new T.CylinderGeometry(rt,rb,h,s),M(c));
const sph=(r,c)=>new T.Mesh(new T.SphereGeometry(r,24,18),M(c));
const P=(m,x,y,z)=>{m.position.set(x,y,z);return m};
const emojiTex=(e,sz=128)=>{const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d');g.font=`${sz*.8}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(e,sz/2,sz/2+sz*.05);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const textSprite=(txt,col='#fff')=>{const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='bold 30px Manrope,sans-serif';const w=Math.min(250,g.measureText(txt).width+28);g.fillStyle='rgba(20,8,14,.7)';g.beginPath();g.roundRect((256-w)/2,10,w,44,22);g.fill();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,128,33);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(1.2,.3,1);s.renderOrder=20;return s};
// ---------- furniture catalog: [id,name,emoji,price,footprint radius,builder] ----------
export const FURN=[
 ['sofa','Диван','🛋️',0,.9,()=>{const g=new T.Group();g.add(P(box(1.8,.4,.8,0xd9607a),0,.3,0),P(box(1.8,.6,.2,0xc94f6a),0,.65,-.32),P(box(.2,.45,.8,0xc94f6a),-.85,.5,0),P(box(.2,.45,.8,0xc94f6a),.85,.5,0));for(const x of[-.45,.45])g.add(P(box(.75,.12,.65,0xf08aa0),x,.56,.04));g.add(P(box(.35,.3,.12,0xffd36b),-.5,.75,-.15));return g}],
 ['bed','Кровать','🛏️',0,1.1,()=>{const g=new T.Group();g.add(P(box(1.6,.35,2.1,0x8a5a3a),0,.18,0),P(box(1.5,.2,2,0xffffff),0,.45,0),P(box(1.6,.9,.12,0x8a5a3a),0,.55,-1.02),P(box(1.52,.08,1.3,0xff9ab5),0,.56,.32));for(const x of[-.38,.38])g.add(P(box(.6,.14,.4,0xfff3f6),x,.6,-.72));return g}],
 ['table','Столик','🪵',0,.6,()=>{const g=new T.Group();g.add(P(cyl(.55,.55,.07,0xc99566,32),0,.72,0),P(cyl(.06,.1,.7,0x8a5a3a),0,.36,0),P(cyl(.3,.3,.04,0x8a5a3a),0,.02,0));g.add(P(cyl(.08,.06,.14,0xffffff),.15,.83,.05));return g}],
 ['plant','Цветок','🪴',0,.35,()=>{const g=new T.Group();g.add(P(cyl(.22,.17,.35,0xe07a5f),0,.18,0));for(let i=0;i<7;i++){const l=sph(.17,0x5fbf5a);l.scale.set(.6,1.4,.4);const a=i/7*6.28;l.position.set(Math.cos(a)*.13,.6+Math.random()*.15,Math.sin(a)*.13);l.rotation.z=Math.cos(a)*.4;l.rotation.x=Math.sin(a)*.4;g.add(l)}return g}],
 ['rug','Ковёр','🟣',0,0,()=>{const g=new T.Group();const r=new T.Mesh(new T.CircleGeometry(1.3,48),M(0xb98cff));r.rotation.x=-Math.PI/2;r.position.y=.012;const r2=new T.Mesh(new T.RingGeometry(1,1.1,48),M(0xffd36b));r2.rotation.x=-Math.PI/2;r2.position.y=.015;g.add(r,r2);g.userData.flat=1;return g}],
 ['lamp','Торшер','💡',0,.3,()=>{const g=new T.Group();g.add(P(cyl(.2,.2,.04,0x3a2a30),0,.02,0),P(cyl(.025,.025,1.5,0x3a2a30),0,.77,0));const sh=P(cyl(.18,.3,.35,0xfff1c9),0,1.55,0);sh.material=new T.MeshBasicMaterial({color:0xfff1c9});g.add(sh);const l=new T.PointLight(0xffd9a0,2.2,5);l.position.y=1.4;g.add(l);return g}],
 ['chair','Стул','🪑',40,.35,()=>{const g=new T.Group();g.add(P(box(.45,.06,.45,0xc99566),0,.45,0),P(box(.45,.5,.06,0xc99566),0,.72,-.2));for(const [x,z] of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])g.add(P(box(.05,.45,.05,0x8a5a3a),x,.22,z));return g}],
 ['armchair','Кресло','💺',80,.55,()=>{const g=new T.Group();g.add(P(box(.9,.4,.8,0x6fb7ff),0,.3,0),P(box(.9,.6,.2,0x4a90d9),0,.65,-.32),P(box(.18,.45,.8,0x4a90d9),-.4,.5,0),P(box(.18,.45,.8,0x4a90d9),.4,.5,0));return g}],
 ['beanbag','Кресло-мешок','🫘',60,.5,()=>{const s=sph(.5,0xffa94d);s.scale.set(1,.6,1);s.position.y=.3;const g=new T.Group();g.add(s);return g}],
 ['shelf','Книжный шкаф','📚',90,.55,()=>{const g=new T.Group();g.add(P(box(1.1,1.8,.35,0x8a5a3a),0,.9,0));const cs=[0xe63946,0x4aa8ff,0xffd23f,0x5bd39a,0xb56cff,0xff8a3d];for(let r=0;r<4;r++){g.add(P(box(1,.03,.3,0x6b4224),0,.3+r*.42,.03));for(let i=0;i<7;i++)g.add(P(box(.1,.3+Math.random()*.06,.24,cs[(i+r)%6]),-.4+i*.13,.47+r*.42,.04))}return g}],
 ['tv','Телевизор','📺',150,.6,()=>{const g=new T.Group();g.add(P(box(1.4,.5,.45,0x6b4224),0,.25,0),P(box(1.3,.75,.06,0x1a1a22),0,.95,0));const sc=P(new T.Mesh(new T.PlaneGeometry(1.2,.66),new T.MeshBasicMaterial({color:0x4a6cff})),0,.95,.035);sc.userData.tv=1;g.add(sc);return g}],
 ['fireplace','Камин','🔥',220,.7,()=>{const g=new T.Group();g.add(P(box(1.5,1.2,.5,0xc9b7a0),0,.6,0),P(box(.9,.6,.3,0x2a1a1a),0,.4,.12),P(box(1.7,.1,.6,0x8a7a6a),0,1.22,0));const f=new T.Mesh(new T.ConeGeometry(.2,.4,12),new T.MeshBasicMaterial({color:0xff8a1f}));f.position.set(0,.35,.15);f.userData.fire=1;g.add(f);const f2=f.clone();f2.material=new T.MeshBasicMaterial({color:0xffd23f});f2.scale.setScalar(.6);f2.position.y=.32;f2.userData.fire=1;g.add(f2);const l=new T.PointLight(0xff9a40,2.5,4);l.position.set(0,.5,.6);l.userData.fire=1;g.add(l);return g}],
 ['xmastree','Ёлка','🎄',120,.6,()=>{const g=new T.Group();g.add(P(cyl(.1,.12,.3,0x6b4224),0,.15,0));for(let i=0;i<4;i++){const c=new T.Mesh(new T.ConeGeometry(.75-i*.15,.7,16),M(0x2e8b57));c.position.y=.55+i*.38;g.add(c)}const st=new T.Mesh(new T.OctahedronGeometry(.12),new T.MeshBasicMaterial({color:0xffd23f}));st.position.y=2.1;g.add(st);const cs=[0xff3b5c,0xffd23f,0x4aa8ff,0xffffff];for(let i=0;i<18;i++){const a=i*2.4,h=.5+(i%9)*.16,r=.62-(h-.5)*.34;const b=new T.Mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:cs[i%4]}));b.position.set(Math.cos(a)*r,h,Math.sin(a)*r);b.userData.blink=i;g.add(b)}return g}],
 ['piano','Пианино','🎹',260,.8,()=>{const g=new T.Group();g.add(P(box(1.5,1.1,.55,0x1a1418),0,.55,0),P(box(1.4,.05,.3,0xffffff),0,.82,.38));for(let i=0;i<10;i++)g.add(P(box(.05,.05,.18,0x1a1418),-.6+i*.14,.86,.33));return g}],
 ['guitar','Гитара','🎸',70,.3,()=>{const g=new T.Group();const b=sph(.25,0xd98b3a);b.scale.set(1,1.2,.35);b.position.y=.4;const b2=sph(.19,0xd98b3a);b2.scale.set(1,1.1,.35);b2.position.y=.72;const n=P(box(.07,.6,.04,0x6b4224),0,1.1,0);g.add(b,b2,n,P(cyl(.07,.07,.02,0x3a2a1a),0,.45,.09));g.rotation.x=-.25;return g}],
 ['fridge','Холодильник','🧊',120,.45,()=>{const g=new T.Group();g.add(P(box(.75,1.8,.7,0xf0f4ff),0,.9,0),P(box(.04,.4,.04,0x9aa6c0),.3,1.3,.36),P(box(.04,.3,.04,0x9aa6c0),.3,.6,.36));g.add(P(box(.12,.12,.01,0xffd23f),-.1,1.4,.355),P(box(.1,.14,.01,0xff6fa5),.05,1.1,.355));return g}],
 ['counter','Кухня','🍳',140,.8,()=>{const g=new T.Group();g.add(P(box(1.6,.9,.65,0xffffff),0,.45,0),P(box(1.66,.06,.7,0x3a3a44),0,.93,0));for(let i=0;i<4;i++)g.add(P(cyl(.1,.1,.02,0x1a1a1a),-.55+(i%2)*.28,.97,-.1+(i>>1)*.25));g.add(P(cyl(.16,.16,.15,0xc0c0c8),.4,1.04,0));return g}],
 ['wardrobe','Шкаф','🚪',110,.6,()=>{const g=new T.Group();g.add(P(box(1.2,2,.6,0xf5e6d3),0,1,0),P(box(.01,1.9,.01,0x8a7a6a),0,1,.305));for(const x of[-.08,.08])g.add(P(box(.03,.15,.03,0x8a7a6a),x,1,.32));return g}],
 ['desk','Письменный стол','🖥️',100,.6,()=>{const g=new T.Group();g.add(P(box(1.3,.06,.65,0xc99566),0,.75,0));for(const [x,z] of[[-.6,-.28],[.6,-.28],[-.6,.28],[.6,.28]])g.add(P(box(.05,.75,.05,0x8a5a3a),x,.37,z));g.add(P(box(.6,.38,.04,0x1a1a22),0,1.0,-.15),P(new T.Mesh(new T.PlaneGeometry(.55,.32),new T.MeshBasicMaterial({color:0x7ee0c3})),0,1.0,-.128));return g}],
 ['aquarium','Аквариум','🐠',180,.55,()=>{const g=new T.Group();g.add(P(box(1.1,.6,.45,0x6b4224),0,.3,0));const w=P(new T.Mesh(new T.BoxGeometry(1,.6,.4),new T.MeshStandardMaterial({color:0x7fd0ff,transparent:true,opacity:.45,roughness:.05})),0,.9,0);g.add(w);for(let i=0;i<4;i++){const f=sph(.05,[0xff8a1f,0xffd23f,0xff5c9a,0x4aa8ff][i]);f.scale.set(1.6,1,.6);f.position.set(-.3+i*.2,.8+(i%2)*.15,0);f.userData.fish=i;g.add(f)}return g}],
 ['cattree','Домик для питомца','🐾',90,.45,()=>{const g=new T.Group();g.add(P(box(.7,.05,.7,0xd9b48a),0,.03,0),P(cyl(.07,.07,1.2,0xe8d4b0),0,.6,0),P(cyl(.35,.35,.08,0xff9ab5),0,.7,0),P(cyl(.3,.3,.08,0xff9ab5),0,1.25,0));const c=sph(.25,0xd9b48a);c.scale.set(1,.7,1);c.position.y=.3;g.add(c);return g}],
 ['heartrug','Ковёр-сердце','💗',50,0,()=>{const sh=new T.Shape();sh.moveTo(0,.4);sh.bezierCurveTo(0,.8,-.9,.9,-.9,.2);sh.bezierCurveTo(-.9,-.3,-.3,-.6,0,-.9);sh.bezierCurveTo(.3,-.6,.9,-.3,.9,.2);sh.bezierCurveTo(.9,.9,0,.8,0,.4);const m=new T.Mesh(new T.ShapeGeometry(sh,24),M(0xff6fa5));m.rotation.x=-Math.PI/2;m.position.y=.013;const g=new T.Group();g.add(m);g.userData.flat=1;return g}],
 ['balloons','Шарики','🎈',30,.25,()=>{const g=new T.Group();const cs=[0xff3b5c,0xffd23f,0x4aa8ff,0xff9ad5];for(let i=0;i<4;i++){const b=sph(.18,cs[i]);b.scale.y=1.2;b.position.set((i-1.5)*.15,1.6+(i%2)*.2,0);b.userData.bob=i;g.add(b)}const s=P(cyl(.005,.005,1.5,0xffffff,4),0,.8,0);g.add(s);return g}]];
const BUILDERS=Object.fromEntries(FURN.map(f=>[f[0],f[5]]));
export const STARTER=[{k:'sofa',x:-3,z:-2.6,r:0},{k:'rug',x:-3,z:-.6,r:0},{k:'table',x:-3,z:-.6,r:0},{k:'lamp',x:-5.2,z:-3,r:0},{k:'plant',x:-.7,z:-3.2,r:0},{k:'bed',x:3.3,z:-2.6,r:0}];
// ---------- avatar ----------
function avatar(col,hair,name){const g=new T.Group(),b=new T.Group();g.add(b);const body=new T.Mesh(new T.CapsuleGeometry(.22,.35,6,16),M(col));body.position.y=.48;b.add(body);
 const head=new T.Group();head.position.y=1.02;b.add(head);head.add(sph(.26,0xffdcc2));const hr=new T.Mesh(new T.SphereGeometry(.275,24,16,0,Math.PI*2,0,Math.PI*.55),M(hair));hr.position.y=.03;hr.rotation.x=-.25;head.add(hr);
 for(const s of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(.035,12,10),new T.MeshBasicMaterial({color:0x1a1018}));e.position.set(s*.09,.0,.235);e.scale.y=1.3;head.add(e);const c=new T.Mesh(new T.CircleGeometry(.04,12),new T.MeshBasicMaterial({color:0xff8aa6,transparent:true,opacity:.6}));c.position.set(s*.15,-.07,.22);head.add(c)}
 const sm=new T.Mesh(new T.TorusGeometry(.04,.01,6,12,Math.PI),new T.MeshBasicMaterial({color:0x7a2a3a}));sm.rotation.z=Math.PI;sm.position.set(0,-.08,.25);head.add(sm);
 const legs=[];for(const s of[-1,1]){const l=new T.Mesh(new T.CapsuleGeometry(.07,.16,4,8),M(0x3a3a55));l.position.set(s*.1,.14,0);b.add(l);legs.push(l)}
 const arms=[];for(const s of[-1,1]){const a=new T.Mesh(new T.CapsuleGeometry(.06,.24,4,8),M(col));a.position.set(s*.29,.55,0);a.rotation.z=s*.15;b.add(a);arms.push(a)}
 const lbl=textSprite(name);lbl.position.y=1.55;g.add(lbl);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={b,legs,arms,walk:0};return g}
// ---------- house ----------
export function mountHouse(host,o){
 const W=()=>host.clientWidth,H=()=>host.clientHeight,r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W(),H());r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputColorSpace=T.SRGBColorSpace;host.appendChild(r.domElement);
 const sc=new T.Scene();sc.background=new T.Color(o.night?0x1a1430:0xffe6ee);sc.fog=new T.Fog(sc.background,18,34);
 const cam=new T.PerspectiveCamera(45,W()/H(),.1,80);
 sc.add(new T.HemisphereLight(0xffffff,0xb08a9a,o.night?.7:1.4));const sun=new T.DirectionalLight(0xfff2e0,o.night?.4:1.5);sun.position.set(-6,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sc.add(sun);
 // floor plan: x -6..6, z -4..4 ; living -6..0 ; bedroom 0..6 z -4..0 ; kitchen 0..6 z 0..4
 const fl=new T.Group();sc.add(fl);
 const tile=(x0,x1,z0,z1,c)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),M(c));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,0,(z0+z1)/2);m.receiveShadow=true;fl.add(m);return m};
 const fLiving=tile(-6,0,-4,4,o.floor||0xe8c9a6),fBed=tile(0,6,-4,0,0xd9c2e6),fKit=tile(0,6,0,4,0xf3f3f6);
 const ground=new T.Mesh(new T.CircleGeometry(30,48),M(o.night?0x2a3a2a:0x9ad67a));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;sc.add(ground);
 const WH=1.25,WT=.18,walls=[],wallMeshes=[],wallMat=M(o.wall||0xfff3e6);const wall=(x0,z0,x1,z1)=>{const len=Math.hypot(x1-x0,z1-z0),m=new T.Mesh(new T.BoxGeometry(len+WT,WH,WT),wallMat.clone());m.material.transparent=true;wallMeshes.push(m);m.position.set((x0+x1)/2,WH/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.castShadow=m.receiveShadow=true;sc.add(m);walls.push([x0,z0,x1,z1]);const cap=new T.Mesh(new T.BoxGeometry(len+WT+.02,.05,WT+.04),M(0xd9a0b0));cap.position.set(m.position.x,WH+.02,m.position.z);cap.rotation.y=m.rotation.y;sc.add(cap)};
 wall(-6,-4,6,-4);wall(-6,4,-1,4);wall(1,4,6,4);wall(-6,-4,-6,4);wall(6,-4,6,4);
 wall(0,-4,0,-2.2);wall(0,-1,0,1);wall(0,2.2,0,4);wall(0,0,1.8,0);wall(3,0,6,0);
 // windows (light panels) & photo frames on back wall
 for(const x of[-4.5,3.5]){const w=new T.Mesh(new T.PlaneGeometry(1.4,.6),new T.MeshBasicMaterial({color:o.night?0x2a3a7a:0xbfe8ff}));w.position.set(x,.75,-3.9);sc.add(w);const fr=new T.Mesh(new T.BoxGeometry(1.5,.7,.05),M(0xffffff));fr.position.set(x,.75,-3.93);sc.add(fr)}
 const FR=[[-2.6,-3.9,0],[-1.4,-3.9,0],[-5.9,-1.5,Math.PI/2],[-5.9,1.5,Math.PI/2],[1.8,-3.9,0],[5.9,-2,-Math.PI/2]];const frames=[];const tl=new T.TextureLoader();
 FR.forEach(([x,z,ry],i)=>{const g=new T.Group();g.position.set(x,.72,z);g.rotation.y=ry;const f=new T.Mesh(new T.BoxGeometry(.8,.62,.05),M(0x8a5a3a));const pic=new T.Mesh(new T.PlaneGeometry(.68,.5),new T.MeshBasicMaterial({color:0xffffff}));pic.position.z=.03;g.add(f,pic);g.userData={pic,i};sc.add(g);frames.push(g)});
 const setFrames=list=>{frames.forEach((g,i)=>{const u=list[i];const m=g.userData.pic.material;if(!u){m.map=emojiTex('🖼️');m.color.set(0xffffff);m.needsUpdate=true;g.visible=i<2;return}g.visible=true;tl.load(u,t=>{t.colorSpace=T.SRGBColorSpace;m.map=t;m.color.set(0xffffff);m.needsUpdate=true},undefined,()=>{})})};
 // furniture
 const furn=new T.Group();sc.add(furn);let items=[],sel=null,edit=false,ghost=null,ghostK=null;
 const placeOne=(it,i)=>{const b=BUILDERS[it.k];if(!b)return;const g=b();g.position.set(it.x,0,it.z);g.rotation.y=it.r||0;g.userData.k=it.k;g.userData.idx=i;g.traverse(c=>{if(c.isMesh&&!g.userData.flat){c.castShadow=true;c.receiveShadow=true}});furn.add(g)};
 const setItems=list=>{items=list.map(x=>({...x}));while(furn.children.length){const c=furn.children.pop();c.traverse(x=>{x.geometry&&x.geometry.dispose()})}items.forEach(placeOne);selMark()};
 const ring=new T.Mesh(new T.RingGeometry(.6,.7,40),new T.MeshBasicMaterial({color:0xff5c9a,transparent:true,opacity:.9,depthTest:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.03;ring.visible=false;ring.renderOrder=15;sc.add(ring);
 const selMark=()=>{if(sel==null||!items[sel]){ring.visible=false;return}ring.visible=edit;const it=items[sel],f=FURN.find(f=>f[0]==it.k);ring.position.set(it.x,.03,it.z);const s=Math.max(.5,f?f[4]+.2:.7)/.65;ring.scale.set(s,s,1)};
 // avatars
 const me=avatar(o.me.col||0xff5c9a,o.me.hair||0x5a3a2a,o.me.name||'Я');me.position.set(-2,0,1.5);sc.add(me);
 let partner=null;const others={};
 // pet
 let pet=null,petT={x:-1,z:2},petWait=0;if(o.pet){try{const sp=SPECIES.find(s=>s.id==o.pet.sp);if(sp){const B=buildPet(sp);pet=B;const s=.35*(.55+.7*(o.pet.g??1));B.root.scale.setScalar(s);B.root.position.set(-1,0,2);for(const k of o.pet.acc||[])B.acc.add(accMesh(k));B.happyE.forEach(e=>e.visible=false);sc.add(B.root);pet.sp=sp}}catch(e){pet=null}}
 // camera control
 let camYaw=.6,camPitch=.85,camDist=9,tgt=new T.Vector3(),walkTo=null,keys={},drag=null,pinch=0,ptrs=new Map();
 const el=r.domElement;el.style.touchAction='none';
 const ray=new T.Raycaster(),ndc=new T.Vector2(),plane=new T.Plane(new T.Vector3(0,1,0),0);
 const floorAt=(cx,cy)=>{const b=el.getBoundingClientRect();ndc.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(ndc,cam);const p=new T.Vector3();return ray.ray.intersectPlane(plane,p)?p:null};
 const hitFurn=(cx,cy)=>{const b=el.getBoundingClientRect();ndc.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(ndc,cam);const h=ray.intersectObjects(furn.children,true)[0];if(!h)return null;let g=h.object;while(g.parent&&g.parent!==furn)g=g.parent;return g.userData.idx};
 const hitPet=(cx,cy)=>{if(!pet)return false;const b=el.getBoundingClientRect();ndc.set((cx-b.left)/b.width*2-1,-(cy-b.top)/b.height*2+1);ray.setFromCamera(ndc,cam);return ray.intersectObject(pet.root,true).length>0};
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(ptrs.size==2){const [a,b]=[...ptrs.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);drag=null}else drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,m:0}};
 el.onpointermove=e=>{if(ghost){const p=floorAt(e.clientX,e.clientY);if(p){ghost.position.set(Math.round(p.x*4)/4,0,Math.round(p.z*4)/4)}}if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(ptrs.size==2){const [a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)camDist=Math.max(4,Math.min(18,camDist*pinch/d));pinch=d;return}if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);
  if(edit&&sel!=null&&drag.onSel){const p=floorAt(e.clientX,e.clientY);if(p){items[sel].x=Math.max(-5.6,Math.min(5.6,Math.round(p.x*4)/4));items[sel].z=Math.max(-3.6,Math.min(3.6,Math.round(p.z*4)/4));furn.children.find(c=>c.userData.idx==sel).position.set(items[sel].x,0,items[sel].z);selMark()}}
  else if(drag.m>8){camYaw-=dx*.006;camPitch=Math.max(.35,Math.min(1.35,camPitch+dy*.004))}drag.x=e.clientX;drag.y=e.clientY};
 el.addEventListener('pointerdown',e=>{if(edit&&!ghost){const i=hitFurn(e.clientX,e.clientY);if(i!=null&&i===sel&&drag)drag.onSel=true}});
 el.onpointerup=el.onpointercancel=e=>{const d=drag;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0;if(!ptrs.size)drag=null;if(!d||d.m>8){if(d&&d.onSel)o.onChange&&o.onChange(items);return}
  if(ghost){const p=ghost.position;o.onPlace&&o.onPlace({k:ghostK,x:p.x,z:p.z,r:ghost.rotation.y});return}
  if(edit){const i=hitFurn(e.clientX,e.clientY);sel=i;selMark();o.onSelect&&o.onSelect(i==null?null:items[i]);return}
  if(hitPet(e.clientX,e.clientY)){petJoy=1;voice(pet.sp.v,'happy',.8,1.2);return}
  const p=floorAt(e.clientX,e.clientY);if(p)walkTo=new T.Vector2(Math.max(-5.7,Math.min(5.7,p.x)),Math.max(-3.7,Math.min(3.7,p.z)))};
 el.onwheel=e=>{e.preventDefault();camDist=Math.max(4,Math.min(18,camDist*(e.deltaY>0?1.08:.93)))};
 const kd=e=>{if(/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName))return;keys[e.key.toLowerCase()]=e.type=='keydown'};addEventListener('keydown',kd);addEventListener('keyup',kd);
 const collide=(x,z,rad)=>{for(const [x0,z0,x1,z1] of walls){const dx=x1-x0,dz=z1-z0,L=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/L)),px=x0+t*dx,pz=z0+t*dz;if(Math.hypot(x-px,z-pz)<rad+WT/2)return true}for(const it of items){const f=FURN.find(f=>f[0]==it.k);if(f&&f[4]&&Math.hypot(x-it.x,z-it.z)<rad+f[4]*.85)return true}return false};
 let petJoy=0,lastSend=0,live=true,t0=performance.now(),lt=t0;
 const rs=()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()};const ro=new ResizeObserver(rs);ro.observe(host);
 const animWalk=(a,moving,dt)=>{const u=a.userData;u.walk+=moving?dt*10:0;const s=moving?Math.sin(u.walk):0;u.legs[0].rotation.x=s*.6;u.legs[1].rotation.x=-s*.6;u.arms[0].rotation.x=-s*.5;u.arms[1].rotation.x=s*.5;u.b.position.y=moving?Math.abs(Math.cos(u.walk))*.05:0};
 function loop(){if(!live)return;requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-lt)/1000),t=(now-t0)/1000;lt=now;
  // movement
  let mx=0,mz=0;const fwd=new T.Vector2(-Math.sin(camYaw),-Math.cos(camYaw)),rt=new T.Vector2(Math.cos(camYaw),-Math.sin(camYaw));
  if(keys.w||keys.arrowup||keys['ц']){mx+=fwd.x;mz+=fwd.y}if(keys.s||keys.arrowdown||keys['ы']){mx-=fwd.x;mz-=fwd.y}if(keys.a||keys.arrowleft||keys['ф']){mx-=rt.x;mz-=rt.y}if(keys.d||keys.arrowright||keys['в']){mx+=rt.x;mz+=rt.y}
  if(mx||mz)walkTo=null;else if(walkTo){const dx=walkTo.x-me.position.x,dz=walkTo.y-me.position.z,d=Math.hypot(dx,dz);if(d<.08)walkTo=null;else{mx=dx/d;mz=dz/d}}
  const moving=!!(mx||mz)&&!edit;if(moving){const l=Math.hypot(mx,mz),sp=2.6*dt;mx/=l;mz/=l;const nx=me.position.x+mx*sp,nz=me.position.z+mz*sp;let ok=false;if(!collide(nx,nz,.28)){me.position.x=nx;me.position.z=nz;ok=true}else if(!collide(nx,me.position.z,.28)){me.position.x=nx;ok=true}else if(!collide(me.position.x,nz,.28)){me.position.z=nz;ok=true}if(!ok)walkTo=null;const ty=Math.atan2(mx,mz);let da=ty-me.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));me.rotation.y+=da*Math.min(1,dt*12)}
  animWalk(me,moving,dt);
  if(moving&&now-lastSend>450&&o.onMove){lastSend=now;o.onMove({x:+me.position.x.toFixed(2),z:+me.position.z.toFixed(2),r:+me.rotation.y.toFixed(2)})}
  // partner
  for(const id in others){const a=others[id];const dx=a.tx-a.g.position.x,dz=a.tz-a.g.position.z,d=Math.hypot(dx,dz);const mv=d>.05;if(mv){const k=Math.min(1,dt*5);a.g.position.x+=dx*k;a.g.position.z+=dz*k;a.g.rotation.y=Math.atan2(dx,dz)}animWalk(a.g,mv,dt)}
  // pet wanders, follows owner sometimes
  if(pet){petWait-=dt;const pr=pet.root;if(petWait<0){petWait=3+Math.random()*4;if(Math.random()<.5)petT={x:me.position.x+(Math.random()-.5)*1.5,z:me.position.z+(Math.random()-.5)*1.5};else petT={x:(Math.random()-.5)*10,z:(Math.random()-.5)*6}}
   const dx=petT.x-pr.position.x,dz=petT.z-pr.position.z,d=Math.hypot(dx,dz);if(d>.15){const s=1.3*dt,nx=pr.position.x+dx/d*s,nz=pr.position.z+dz/d*s;if(!collide(nx,nz,.2)){pr.position.x=nx;pr.position.z=nz}else petWait=0;pr.rotation.y=Math.atan2(dx,dz);pr.position.y=Math.abs(Math.sin(t*10))*.04}else pr.position.y=0;
   petJoy=Math.max(0,petJoy-dt*.7);pet.happyE.forEach(e=>e.visible=petJoy>0);pet.eyes.forEach(e=>e.visible=petJoy<=0);pet.tg.rotation.y=Math.sin(t*(petJoy?12:4))*.4}
  // animations
  furn.traverse(c=>{if(c.userData.fire){c.scale&&c.isMesh&&(c.scale.y=1+Math.sin(t*14+c.id)*.15);if(c.isLight)c.intensity=2.2+Math.sin(t*9)*.6}if(c.userData.blink!==undefined)c.material.color.setHSL(((t*.2+c.userData.blink*.13)%1),.9,.6);if(c.userData.fish!==undefined){c.position.x=Math.sin(t*.8+c.userData.fish*1.7)*.38;c.rotation.y=Math.cos(t*.8+c.userData.fish*1.7)>0?0:Math.PI}if(c.userData.bob!==undefined)c.position.y=1.6+(c.userData.bob%2)*.2+Math.sin(t*1.5+c.userData.bob)*.05;if(c.userData.tv)c.material.color.setHSL((t*.05)%1,.5,.55)});
  // camera
  tgt.lerp(new T.Vector3(me.position.x,.8,me.position.z),Math.min(1,dt*6));cam.position.set(tgt.x+Math.sin(camYaw)*Math.cos(camPitch)*camDist,tgt.y+Math.sin(camPitch)*camDist,tgt.z+Math.cos(camYaw)*Math.cos(camPitch)*camDist);cam.lookAt(tgt);
  // fade walls between camera and me
  {const hp=new T.Vector3(me.position.x,.7,me.position.z),dir=hp.clone().sub(cam.position),dl=dir.length();ray.set(cam.position,dir.normalize());ray.far=dl;const hit=new Set(ray.intersectObjects(wallMeshes,false).map(h=>h.object));for(const m of wallMeshes){const tg=hit.has(m)?.28:1;m.material.opacity+=(tg-m.material.opacity)*Math.min(1,dt*10);m.material.depthWrite=m.material.opacity>.9}ray.far=Infinity}
  r.render(sc,cam)}
 loop();
 return{
  setItems,setFrames,
  setEdit(on){edit=on;sel=null;selMark();if(!on)this.cancelGhost()},
  startGhost(k){this.cancelGhost();ghostK=k;ghost=BUILDERS[k]();ghost.traverse(c=>{if(c.isMesh){c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.55}});ghost.position.set(me.position.x,0,me.position.z-1);sc.add(ghost)},
  cancelGhost(){if(ghost){sc.remove(ghost);ghost=null;ghostK=null}},
  rotateGhost(){if(ghost)ghost.rotation.y+=Math.PI/2;else if(sel!=null){items[sel].r=((items[sel].r||0)+Math.PI/2)%(Math.PI*2);furn.children.find(c=>c.userData.idx==sel).rotation.y=items[sel].r;o.onChange&&o.onChange(items)}},
  removeSel(){if(sel==null)return null;const it=items.splice(sel,1)[0];sel=null;setItems(items);o.onChange&&o.onChange(items);return it},
  setPartner(id,p,info){if(!p){if(others[id]){sc.remove(others[id].g);delete others[id]}return}if(!others[id]){const g=avatar(info.col||0x4aa8ff,info.hair||0x2a1a12,info.name||'💞');g.position.set(p.x,0,p.z);sc.add(g);others[id]={g,tx:p.x,tz:p.z}}others[id].tx=p.x;others[id].tz=p.z},
  setFloorColor(c){fLiving.material.color.set(c)},setWallColor(c){wallMat.color.set(c);wallMeshes.forEach(m=>m.material.color.set(c))},
  meTo(x,z){me.position.set(x,0,z)},
  dispose(){live=false;ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',kd);r.dispose(),r.forceContextLoss();el.remove()}}}
