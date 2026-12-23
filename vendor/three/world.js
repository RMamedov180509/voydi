import * as T from './three.module.min.js';
import {FURN} from './house.js';
import {build as buildPet,accMesh,SPECIES,voice} from './pet.js';
// ================= helpers =================
const grad=(()=>{const d=new Uint8Array([120,190,255]);const t=new T.DataTexture(d,3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const MC={};const M=(c,o)=>{if(o)return new T.MeshToonMaterial({color:c,gradientMap:grad,...o});return MC[c]||(MC[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}))};
const MB=c=>new T.MeshBasicMaterial({color:c});
const box=(w,h,d,c)=>new T.Mesh(new T.BoxGeometry(w,h,d),M(c));
const cyl=(rt,rb,h,c,s=20)=>new T.Mesh(new T.CylinderGeometry(rt,rb,h,s),M(c));
const sph=(r,c,s=20)=>new T.Mesh(new T.SphereGeometry(r,s,s*3/4|0),M(c));
const P=(m,x,y,z,ry=0)=>{m.position.set(x,y,z);if(ry)m.rotation.y=ry;return m};
const texCache={};const emojiTex=(e,sz=128)=>{if(texCache[e+sz])return texCache[e+sz];const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d');g.font=`${sz*.8}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(e,sz/2,sz/2+sz*.05);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return texCache[e+sz]=t};
const spr=(e,s=.4)=>{const m=new T.Sprite(new T.SpriteMaterial({map:emojiTex(e),transparent:true}));m.scale.set(s,s,1);return m};
const label=(txt,sub='',bg='#ffffff',fg='#3a1a28',w=512)=>{const c=document.createElement('canvas');c.width=w;c.height=sub?160:100;const g=c.getContext('2d');g.fillStyle=bg;g.beginPath();g.roundRect(4,4,w-8,c.height-8,24);g.fill();g.fillStyle=fg;g.textAlign='center';g.font='bold 46px Manrope,Arial,sans-serif';g.fillText(txt,w/2,sub?60:66);if(sub){g.font='bold 40px Manrope,Arial,sans-serif';g.fillStyle='#d61f5a';g.fillText(sub,w/2,124)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w/400,c.height/400),new T.MeshBasicMaterial({map:t,transparent:true}));return m};
const bigSign=(txt,bg,fg,w=2048,h=256,font=150)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`900 ${font}px Unbounded,Manrope,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+8);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t})};
// ================= catalogs =================
// food: [id,name,emoji,price,nutrition,fun]
export const FOOD=[['apple','Яблоко','🍎',4,10,1],['banana','Банан','🍌',4,10,1],['grapes','Виноград','🍇',7,12,2],['watermelon','Арбуз','🍉',15,25,4],['bread','Хлеб','🍞',5,18,0],['croissant','Круассан','🥐',8,15,3],['cheese','Сыр','🧀',12,20,1],['milk','Молоко','🥛',6,10,1],['juice','Сок','🧃',6,8,2],['coffee','Кофе','☕',7,4,4],['pizza','Пицца','🍕',18,40,6],['burger','Бургер','🍔',16,38,5],['sushi','Суши','🍣',22,30,6],['pasta','Паста','🍝',14,35,4],['salad','Салат','🥗',10,22,2],['icecream','Мороженое','🍦',7,8,7],['cake','Торт','🎂',30,35,10],['donut','Пончик','🍩',6,12,5],['chocolate','Шоколадка','🍫',5,10,6],['popcorn','Попкорн','🍿',6,12,5],['strawberry','Клубника','🍓',8,8,4],['carrot','Морковь','🥕',3,8,0],['tomato','Помидор','🍅',3,8,0],['pumpkin','Тыква','🎃',12,20,2],['sunflower','Семечки','🌻',4,6,1],['corn','Кукуруза','🌽',5,12,1],['egg','Яйца','🥚',5,10,1]];
// seeds: [id,name,emoji,price,hours,produce,count]
export const SEEDS=[['s_carrot','Семена моркови','🥕',6,1,'carrot',4],['s_tomato','Семена помидоров','🍅',8,2,'tomato',5],['s_strawberry','Семена клубники','🍓',14,3,'strawberry',4],['s_corn','Семена кукурузы','🌽',10,4,'corn',4],['s_sunflower','Семена подсолнуха','🌻',9,5,'sunflower',6],['s_pumpkin','Семена тыквы','🎃',25,8,'pumpkin',3],['s_watermelon','Семена арбуза','🍉',35,12,'watermelon',3]];
// extra furniture builders
const XF=[
 ['dining','Обеденный стол','🍽️',160,.9,()=>{const g=new T.Group();g.add(P(box(1.6,.06,.9,0xc99566),0,.76,0));for(const [x,z] of[[-.7,-.38],[.7,-.38],[-.7,.38],[.7,.38]])g.add(P(box(.06,.76,.06,0x8a5a3a),x,.38,z));for(const [x,z,r] of[[-.45,-.75,0],[.45,-.75,0],[-.45,.75,Math.PI],[.45,.75,Math.PI]]){const c=new T.Group();c.add(P(box(.42,.05,.42,0xe8d4b0),0,.46,0),P(box(.42,.45,.05,0xe8d4b0),0,.7,-.19));for(const [a,b] of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])c.add(P(box(.04,.46,.04,0x8a5a3a),a,.23,b));c.position.set(x,0,z);c.rotation.y=r;g.add(c)}g.add(P(cyl(.12,.1,.12,0xffffff),0,.85,0));const fl=spr('💐',.35);fl.position.set(0,1.05,0);g.add(fl);return g}],
 ['bathtub','Ванна','🛁',200,.9,()=>{const g=new T.Group();g.add(P(box(1.7,.55,.8,0xffffff),0,.28,0));const w=P(box(1.5,.05,.6,0x8fd3ff),0,.5,0);w.material=new T.MeshStandardMaterial({color:0x8fd3ff,transparent:true,opacity:.8,roughness:.1});g.add(w);g.add(P(cyl(.03,.03,.3,0xc0c0c8),.75,.7,0));for(let i=0;i<5;i++){const b=sph(.06+Math.random()*.05,0xffffff);b.position.set(-.5+Math.random(),.55,-.2+Math.random()*.4);g.add(b)}const d=spr('🦆',.2);d.position.set(.2,.62,.1);g.add(d);return g}],
 ['sink','Раковина','🚰',90,.4,()=>{const g=new T.Group();g.add(P(box(.7,.8,.5,0xf3f3f6),0,.4,0),P(box(.6,.08,.42,0xe0e6f0),0,.82,0),P(cyl(.02,.02,.22,0xc0c0c8),0,.95,-.15),P(box(.6,.8,.04,0xbfe8ff),0,1.5,-.24));return g}],
 ['console','Игровая приставка','🎮',180,.4,()=>{const g=new T.Group();g.add(P(box(.6,.12,.35,0x1a1a22),0,.06,0),P(box(.5,.02,.3,0x4aa8ff),0,.13,0));const p=spr('🎮',.3);p.position.set(0,.3,.2);g.add(p);return g}],
 ['painting','Картина','🖼️',70,.15,()=>{const g=new T.Group();g.add(P(box(.9,.7,.05,0xc9a24a),0,1.6,0));const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,128,128);gr.addColorStop(0,'#ff9ad5');gr.addColorStop(1,'#7ac8ff');x.fillStyle=gr;x.fillRect(0,0,128,128);x.font='70px serif';x.textAlign='center';x.fillText('🌅',64,90);const t=new T.CanvasTexture(c);g.add(P(new T.Mesh(new T.PlaneGeometry(.78,.58),new T.MeshBasicMaterial({map:t})),0,1.6,.03));return g}],
 ['mirror','Зеркало','🪞',80,.3,()=>{const g=new T.Group();g.add(P(box(.6,1.6,.06,0xd9b48a),0,.85,0),P(new T.Mesh(new T.PlaneGeometry(.5,1.45),new T.MeshStandardMaterial({color:0xdfefff,metalness:.9,roughness:.05})),0,.85,.035));return g}],
 ['bigplant','Большая пальма','🌴',110,.45,()=>{const g=new T.Group();g.add(P(cyl(.28,.22,.45,0xf2f2f2),0,.22,0),P(cyl(.05,.07,1.4,0x8a6a3a),0,1.1,0));for(let i=0;i<8;i++){const l=sph(.35,0x3aa84a);l.scale.set(1,.12,.35);const a=i/8*6.28;l.position.set(Math.cos(a)*.35,1.75,Math.sin(a)*.35);l.rotation.y=-a;l.rotation.z=-.4;g.add(l)}return g}],
 ['speaker','Колонка','🔊',90,.3,()=>{const g=new T.Group();g.add(P(box(.35,.9,.35,0x2a2a35),0,.45,0));for(const y of[.3,.65])g.add(P(cyl(.11,.11,.02,0x5a5a6a),0,y,.18).rotateX(Math.PI/2)||g.children[g.children.length-1]);return g}],
 ['bunkbed','Двухъярусная кровать','🛌',260,1,()=>{const g=new T.Group();for(const y of[.3,1.3]){g.add(P(box(1,.15,2,0x8a5a3a),0,y,0),P(box(.9,.15,1.9,0xffffff),0,y+.12,0),P(box(.9,.05,1.2,0x7ac8ff),0,y+.21,.3))}for(const [x,z] of[[-.48,-.98],[.48,-.98],[-.48,.98],[.48,.98]])g.add(P(box(.07,1.9,.07,0x8a5a3a),x,.95,z));return g}],
 ['arcade','Игровой автомат','🕹️',300,.5,()=>{const g=new T.Group();g.add(P(box(.7,1.7,.7,0x6a2aff),0,.85,0),P(new T.Mesh(new T.PlaneGeometry(.5,.4),MB(0x33ffcc)),0,1.25,.355),P(box(.6,.08,.3,0x2a1a4a),0,.95,.4));return g}]];
export const ALLF=[...FURN.map(f=>f.slice(0,6)),...XF];
const FB=Object.fromEntries(ALLF.map(f=>[f[0],f[5]]));
// ================= world build =================
function buildWorld(sc,W){const C=W.col,I=W.inter,A=W.anim;
 const solid=(x0,z0,x1,z1)=>C.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
 const wallSeg=(x0,z0,x1,z1,h,col,t=.2,parent=sc)=>{const len=Math.hypot(x1-x0,z1-z0),m=new T.Mesh(new T.BoxGeometry(len+t,h,t),M(col));m.position.set((x0+x1)/2,h/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.receiveShadow=true;m.castShadow=true;parent.add(m);if(x0==x1)solid(x0-t/2,z0,x1+t/2,z1);else if(z0==z1)solid(x0,z0-t/2,x1,z1+t/2);return m};
 // ---- sky & ground ----
 const g0=new T.Mesh(new T.PlaneGeometry(220,220),M(0x8ccf6a));g0.rotation.x=-Math.PI/2;g0.receiveShadow=true;sc.add(g0);
 const road=new T.Mesh(new T.PlaneGeometry(200,6),M(0x55555f));road.rotation.x=-Math.PI/2;road.position.set(0,.01,12);sc.add(road);
 for(let x=-96;x<100;x+=6){const d=new T.Mesh(new T.PlaneGeometry(2.5,.25),MB(0xffffff));d.rotation.x=-Math.PI/2;d.position.set(x,.02,12);sc.add(d)}
 const walk=(x0,z0,x1,z1,c=0xd9d2c8)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),M(c));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.015,(z0+z1)/2);m.receiveShadow=true;sc.add(m)};
 walk(-100,8.5,100,9);walk(-100,15,100,15.6);walk(-3.6,4,-1.9,8.5,0xe8c9a6);walk(-3,15.6,3,16,0xbfbfc8);walk(28.5,15.6,31.5,16,0xbfbfc8);
 // trees & lamps & flowers
 const tree=(x,z,s=1)=>{const g=new T.Group();g.add(P(cyl(.18*s,.25*s,2*s,0x8a5a3a),0,s,0));for(const [y,r] of[[2.2,1.2],[3,1],[3.6,.7]]){const c=sph(r*s,0x3e9e4a,14);c.position.y=y*s;c.castShadow=true;g.add(c)}g.position.set(x,0,z);sc.add(g);solid(x-.3,z-.3,x+.3,z+.3)};
 [[-10,6],[9,6],[-18,2],[18,-2],[-20,-8],[14,-9],[-26,20],[-28,34],[40,22],[42,36],[36,4],[-34,6],[24,-6],[-8,-10],[6,-11]].forEach(([x,z],i)=>tree(x,z,.9+(i%3)*.2));
 const lampPost=(x,z)=>{const g=new T.Group();g.add(P(cyl(.06,.08,3.6,0x2a2a35),0,1.8,0));const h=P(sph(.22,0xfff1c9),0,3.65,0);h.material=new T.MeshBasicMaterial({color:0xfff1c9});h.userData.lamp=1;g.add(h);g.position.set(x,0,z);sc.add(g);A.lamps.push(h)};
 for(let x=-40;x<=40;x+=16){lampPost(x,8.7);lampPost(x+8,15.3)}
 for(let i=0;i<40;i++){const f=spr(['🌷','🌼','🌸','🌺'][i%4],.35);const a=i/40*Math.PI*2;f.position.set(Math.cos(a)*(9+Math.sin(i*3)*.4),.2,-.5+Math.sin(a)*6.6);if(Math.abs(f.position.x+2.75)<1.2&&f.position.z>3)continue;sc.add(f)}
 // fence around yard
 const fence=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.5);for(let i=0;i<=n;i++){const t=i/n;sc.add(P(box(.08,.8,.08,0xffffff),x0+(x1-x0)*t,.4,z0+(z1-z0)*t))}const r=new T.Mesh(new T.BoxGeometry(L,.06,.05),M(0xffffff));r.position.set((x0+x1)/2,.65,(z0+z1)/2);r.rotation.y=-Math.atan2(z1-z0,x1-x0);sc.add(r);const r2=r.clone();r2.position.y=.3;sc.add(r2);if(x0==x1)solid(x0-.05,z0,x0+.05,z1);else solid(x0,z0-.05,x1,z0+.05)};
 fence(-16,-7,16,-7);fence(-16,-7,-16,8);fence(16,-7,16,8);fence(-16,8,-4.2,8);fence(-1.4,8,16,8);
 // ---- HOUSE ----
 const H=new T.Group();sc.add(H);const WH=2.8,wc=W.wall||0xfff3e6;W.wallMeshes=[];
 const hw=(x0,z0,x1,z1,c=wc)=>{const m=wallSeg(x0,z0,x1,z1,WH,c,.2,H);W.wallMeshes.push(m);return m};
 const floorT=(x0,x1,z0,z1,c)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),M(c,{}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.02,(z0+z1)/2);m.receiveShadow=true;H.add(m);return m};
 W.fLiving=floorT(-6,0,-4,4,W.floor||0xc99a6e);floorT(0,6,-4,0,0xd9c2e6);floorT(0,6,0,4,0xf0f0f4);
 // planks lines on living floor
 for(let z=-3.6;z<4;z+=.4){const l=new T.Mesh(new T.PlaneGeometry(6,.01),MB(0xa8794e));l.rotation.x=-Math.PI/2;l.position.set(-3,.025,z);H.add(l)}
 // kitchen tiles
 for(let x=0.5;x<6;x+=.5)for(let z=.5;z<4;z+=.5){if(((x+z)*2)%2)continue;const t=new T.Mesh(new T.PlaneGeometry(.5,.5),M(0xdfe4ee));t.rotation.x=-Math.PI/2;t.position.set(x-.25,.025,z-.25);H.add(t)}
 hw(-6,-4,6,-4);hw(-6,-4,-6,4);hw(6,-4,6,4);hw(-6,4,-3.5,4);hw(-2,4,6,4);
 hw(0,-4,0,-2.2);hw(0,-1,0,1);hw(0,2.2,0,4);hw(0,0,1.8,0);hw(3,0,6,0);
 // lintels above doors
 for(const [x0,z0,x1,z1] of[[-3.5,4,-2,4],[0,-2.2,0,-1],[0,1,0,2.2],[1.8,0,3,0]]){const len=Math.hypot(x1-x0,z1-z0),m=new T.Mesh(new T.BoxGeometry(len,.6,.2),M(wc));m.position.set((x0+x1)/2,2.5,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);H.add(m)}
 // front door (open) and frame
 const door=P(box(1.4,2.2,.06,0x8a5a3a),-3.5,1.1,4.6);door.rotation.y=-1.2;door.position.set(-3.2,1.1,4.55);H.add(door);H.add(P(sph(.05,0xffd23f),-2.8,1.05,4.95));
 // ceiling + lights
 const ceil=new T.Mesh(new T.PlaneGeometry(12,8),M(0xfffaf5));ceil.rotation.x=Math.PI/2;ceil.position.set(0,WH,0);H.add(ceil);
 for(const [x,z] of[[-3,0],[3,-2],[3,2]]){const l=P(cyl(.3,.3,.04,0xffffff),x,WH-.03,z);l.material=MB(0xfff6dc);H.add(l)}
 // roof
 const roof=new T.Mesh(new T.CylinderGeometry(.01,8.2,2.4,4,1),M(0xc9503a));roof.rotation.y=Math.PI/4;roof.scale.set(1.05,1,.72);roof.position.set(0,WH+1.25,0);roof.castShadow=true;H.add(roof);
 const chim=P(box(.6,1.4,.6,0x9a6a5a),3.5,WH+1.6,-1.5);H.add(chim);
 // windows (both sides), baseboards
 const win=(x,z,ry)=>{for(const s of[-1,1]){const g=new T.Group();const fr=box(1.3,1.1,.04,0xffffff);const gl=new T.Mesh(new T.PlaneGeometry(1.15,.95),new T.MeshBasicMaterial({color:0xbfe8ff}));gl.position.z=.025;const cr=box(1.15,.05,.03,0xffffff);cr.position.z=.03;const cr2=box(.05,.95,.03,0xffffff);cr2.position.z=.03;g.add(fr,gl,cr,cr2);g.position.set(x,1.5,z);g.rotation.y=ry+(s>0?0:Math.PI);const off=new T.Vector3(0,0,.12).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y);g.position.add(off);H.add(g)}};
 win(-4.5,-4,0);win(-1.8,-4,0);win(3,-4,0);win(-6,-1.5,Math.PI/2);win(-6,1.8,Math.PI/2);win(6,-2,-Math.PI/2);win(6,2,-Math.PI/2);win(4.5,4,Math.PI);win(-.9,4,Math.PI);
 // porch
 H.add(P(box(2.6,.12,1.4,0xc9b7a0),-2.75,.06,4.8));for(const x of[-3.9,-1.6])H.add(P(cyl(.08,.08,2.6,0xffffff),x,1.3,5.4));H.add(P(box(2.8,.12,1.6,0xc9503a),-2.75,2.62,4.9));
 const mat=P(new T.Mesh(new T.PlaneGeometry(1,.6),M(0xd94f6a)),-2.75,.13,4.7);mat.rotation.x=-Math.PI/2;H.add(mat);
 const mailbox=new T.Group();mailbox.add(P(cyl(.04,.04,1,0x5a3a2a),0,.5,0),P(box(.3,.25,.45,0xe63946),0,1.1,0));mailbox.position.set(-5,0,8.4);sc.add(mailbox);W.inter.push({kind:'mail',pos:new T.Vector3(-5,1.1,8.4),r:1.8,obj:mailbox});
 const sign=label('🏠 Наш домик','',' #fff8f0');sign.position.set(-2.75,2.3,5.62);H.add(sign);
 // ---- GARDEN (west yard) ----
 W.beds=[];for(let i=0;i<6;i++){const x=-13.5+(i%2)*3,z=-4+Math.floor(i/2)*3;const g=new T.Group();g.add(P(box(2.2,.25,1.6,0x8a5a3a),0,.12,0),P(box(2,.05,1.4,0x5a3a22),0,.26,0));g.position.set(x,0,z);sc.add(g);const plants=new T.Group();plants.position.y=.28;g.add(plants);W.beds.push({g,plants,x,z,i});I.push({kind:'bed',i,pos:new T.Vector3(x,.4,z),r:1.9,obj:g})}
 const gs=label('🌱 Огород','посади и собери урожай');gs.position.set(-12,1.6,-6.2);sc.add(gs);
 // well/compost decor
 sc.add(P(cyl(.6,.6,.7,0x9a9aa8),-14.5,.35,5));sc.add(P(cyl(.5,.5,.05,0x4a90d9),-14.5,.68,5));
 // ---- MARKET ----
 const MK=new T.Group();sc.add(MK);const X0=-22,X1=22,Z0=16,Z1=48,MH=6;
 const mf=new T.Mesh(new T.PlaneGeometry(X1-X0,Z1-Z0),M(0xeeeef2));mf.rotation.x=-Math.PI/2;mf.position.set(0,.02,(Z0+Z1)/2);MK.add(mf);
 for(let x=X0+2;x<X1;x+=4)for(let z=Z0+2;z<Z1;z+=4){const t=new T.Mesh(new T.PlaneGeometry(1.96,1.96),M(0xe2e2ea));t.rotation.x=-Math.PI/2;t.position.set(x,.025,z);MK.add(t)}
 const mw=(x0,z0,x1,z1,c=0xf6f2ea)=>wallSeg(x0,z0,x1,z1,MH,c,.3,MK);
 mw(X0,Z1,X1,Z1);mw(X0,Z0,X0,Z1);mw(X1,Z0,X1,Z1);mw(X0,Z0,-3,Z0,0xffffff);mw(3,Z0,X1,Z0,0xffffff);
 const glass=new T.Mesh(new T.PlaneGeometry(14,3),new T.MeshStandardMaterial({color:0x9fd8ff,transparent:true,opacity:.45,roughness:.05}));glass.position.set(-10,1.8,Z0-.17);MK.add(glass);const glass2=glass.clone();glass2.position.x=10;MK.add(glass2);
 const mroof=P(box(X1-X0+.6,.3,Z1-Z0+.6,0xd8d8e0),0,MH+.15,(Z0+Z1)/2);MK.add(mroof);const mceil=new T.Mesh(new T.PlaneGeometry(X1-X0,Z1-Z0),M(0xfafafa));mceil.rotation.x=Math.PI/2;mceil.position.set(0,MH-.01,(Z0+Z1)/2);MK.add(mceil);
 for(let x=X0+4;x<X1;x+=6)for(let z=Z0+4;z<Z1;z+=6){const l=new T.Mesh(new T.BoxGeometry(2.4,.06,.5),MB(0xffffff));l.position.set(x,MH-.05,z);MK.add(l)}
 const front=new T.Mesh(new T.PlaneGeometry(30,1.6),bigSign('ГИПЕРМАРКЕТ «УЮТ»','#e63958','#ffffff',2048,128,96));front.position.set(0,MH-.9,Z0-.2);front.rotation.y=Math.PI;MK.add(front);const front2=front.clone();front2.rotation.y=0;front2.position.z=Z0-.18;MK.remove(front);MK.add(front2);
 // sliding doors
 W.mdoors=[P(box(3,2.8,.08,0x9fd8ff),-1.5,1.4,Z0),P(box(3,2.8,.08,0x9fd8ff),1.5,1.4,Z0)];W.mdoors.forEach(d=>{d.material=new T.MeshStandardMaterial({color:0xb8e4ff,transparent:true,opacity:.5});MK.add(d)});
 const hang=(txt,x,z,c)=>{const m=new T.Mesh(new T.PlaneGeometry(6,.8),bigSign(txt,c,'#ffffff',1024,136,90));m.position.set(x,MH-1.1,z);m.rotation.y=Math.PI;MK.add(m);const m2=m.clone();m2.rotation.y=0;MK.add(m2)};
 hang('🛋️ МЕБЕЛЬ',-12,24,'#7a3ad9');hang('🍎 ПРОДУКТЫ',12,24,'#2a9a5a');hang('🌱 САД',12,42,'#5a9a2a');hang('🛒 КАССЫ',6,19,'#e63958');hang('🍕 КАФЕ',-14,17.5,'#ff8a1f');hang('💰 СКУПКА',18,44,'#c9a21a');
 // checkouts
 W.cashiers=[];for(const x of[1,6,11,16]){const g=new T.Group();g.add(P(box(1,.95,2.4,0xd9d9e0),0,.48,0),P(box(1.05,.05,2.45,0x3a3a44),0,.97,0),P(box(.6,.04,1.6,0x2a2a35),0,1,-.1));const scr=P(box(.04,.3,.4,0x1a1a22),-.45,1.2,.8);g.add(scr);g.position.set(x,0,20.5);MK.add(g);solid(x-.5,19.3,x+.5,21.7);const ca=avatarMesh(0x2a9a5a,0x3a2a1a,'Кассир');ca.position.set(x+.9,0,20.8);ca.rotation.y=-Math.PI/2;MK.add(ca);W.cashiers.push(ca);I.push({kind:'pay',pos:new T.Vector3(x-.8,1,20.5),r:1.8,obj:g})}
 // cafe
 const cafe=new T.Group();cafe.add(P(box(5,1,1,0xff8a1f),0,.5,0),P(box(5.1,.06,1.1,0xffffff),0,1.03,0));cafe.position.set(-14,0,19.2);MK.add(cafe);solid(-16.5,18.7,-11.5,19.7);
 const chef=avatarMesh(0xffffff,0x2a1a12,'Повар');chef.position.set(-14,0,18.3);MK.add(chef);W.cashiers.push(chef);
 const menu=['pizza','burger','sushi','pasta','coffee','icecream'];menu.forEach((id,i)=>{const f=FOOD.find(x=>x[0]==id);const s=spr(f[2],.45);s.position.set(-16.2+i*.88,1.35,19.4);MK.add(s);const lb=label(f[1],f[3]+' 🪙');lb.scale.setScalar(.45);lb.position.set(-16.2+i*.88,1.75,19.75);lb.rotation.y=Math.PI;MK.add(lb);I.push({kind:'cafe',id,pos:new T.Vector3(-16.2+i*.88,1.2,19.6),r:1.6,obj:s})});
 for(const [x,z] of[[-19,21.8],[-15.5,22.2],[-12,21.8],[-19,24.7],[-15.5,24.9]]){const t=new T.Group();t.add(P(cyl(.6,.6,.05,0xffffff),0,.75,0),P(cyl(.06,.06,.75,0x9a9aa8),0,.37,0));for(let k=0;k<2;k++){const c=P(cyl(.22,.22,.45,0xff5c7a),Math.cos(k*Math.PI)*.95,.22,Math.sin(k*Math.PI)*.95);t.add(c)}t.position.set(x,0,z);MK.add(t);solid(x-.6,z-.6,x+.6,z+.6);I.push({kind:'sit',pos:new T.Vector3(x+.95,.8,z),r:1.4,obj:t,seat:[x+.95,z,-Math.PI/2]})}
 // furniture hall
 let k=0;const cols=6;ALLF.forEach((f,i)=>{const cx=-20+(i%cols)*3.3+1.3,cz=27+Math.floor(i/cols)*3.4;const pl=P(cyl(1.2,1.25,.12,0xf3e6ff,24),cx,.06,cz);MK.add(pl);const mdl=f[5]();mdl.position.set(cx,.12,cz);mdl.scale.setScalar(.8);mdl.traverse(o=>{if(o.isLight)o.intensity*=.6});MK.add(mdl);const lb=label(f[1],(f[3]||40)+' 🪙');lb.scale.setScalar(.6);lb.position.set(cx,.55,cz+1.25);lb.rotation.x=-.5;MK.add(lb);solid(cx-.9,cz-.9,cx+.9,cz+.9);I.push({kind:'furn',id:f[0],pos:new T.Vector3(cx,.8,cz),r:2.3,obj:mdl})});
 // food hall: shelves with instanced products
 const shelf=(x,z,len)=>{const g=new T.Group();g.add(P(box(1,2.2,len,0xfafafa),0,1.1,0));for(let y=.35;y<2.2;y+=.55)g.add(P(box(1.1,.05,len,0xd0d0d8),0,y,0));g.position.set(x,0,z);MK.add(g);solid(x-.55,z-len/2,x+.55,z+len/2);
  const n=Math.floor(len/.22)*3*2,geo=new T.BoxGeometry(.18,.28,.14),im=new T.InstancedMesh(geo,new T.MeshToonMaterial({gradientMap:grad}),n*2);const m=new T.Matrix4(),col=new T.Color();let c=0;const pal=[0xe63946,0xffd23f,0x4aa8ff,0x5bd39a,0xff8a3d,0xb56cff,0xffffff,0x8a5a3a];
  for(const side of[-1,1])for(let y=.35;y<2.1;y+=.55)for(let t=-len/2+.15;t<len/2-.1;t+=.21){if(c>=n*2)break;const h=.2+Math.random()*.15;m.compose(new T.Vector3(x+side*.35,y+.03+h/2,z+t),new T.Quaternion(),new T.Vector3(1,h/.28,1));im.setMatrixAt(c,m);im.setColorAt(c,col.setHex(pal[(c*7+Math.floor(t*3))%8]));c++}im.count=c;MK.add(im)};
 for(const x of[4,8,12,16,20])shelf(x,33,10);
 // food stands (featured, interactive)
 FOOD.forEach((f,i)=>{const row=Math.floor(i/9),cx=3+(i%9)*2,cz=26.5+row*0.0;const zz=[25.6,39.6,42.3][row];const tbl=new T.Group();tbl.add(P(box(1.4,.8,1,0xffffff),0,.4,0),P(box(1.5,.06,1.1,0xffe0ea),0,.83,0));tbl.position.set(cx,0,zz);MK.add(tbl);solid(cx-.7,zz-.5,cx+.7,zz+.5);
  const pile=new T.Group();for(let j=0;j<5;j++){const s=spr(f[2],.32);s.position.set(-.35+(j%3)*.35,1.02+(j>2?.2:0),(j>2?0:-.1));pile.add(s)}tbl.add(pile);const lb=label(f[1],f[3]+' 🪙');lb.scale.setScalar(.5);lb.position.set(0,1.55,0);tbl.add(lb);I.push({kind:'food',id:f[0],pos:new T.Vector3(cx,1,zz),r:1.7,obj:tbl})});
 // seeds corner
 SEEDS.forEach((s,i)=>{const cx=4+i*2.2,cz=45.5;const tbl=new T.Group();tbl.add(P(box(1.6,.8,1,0x8a5a3a),0,.4,0),P(box(1.6,.05,1,0x5fbf5a),0,.82,0));for(let j=0;j<3;j++){const p=P(box(.22,.3,.05,0xfff3e0),-.4+j*.4,1,0);tbl.add(p)}const sp=spr(s[2],.4);sp.position.y=1.3;tbl.add(sp);const lb=label(s[1],s[3]+' 🪙 · '+s[4]+' ч');lb.scale.setScalar(.5);lb.position.set(0,1.75,.2);tbl.add(lb);tbl.position.set(cx,0,cz);MK.add(tbl);solid(cx-.8,cz-.5,cx+.8,cz+.5);I.push({kind:'seed',id:s[0],pos:new T.Vector3(cx,1,cz),r:1.7,obj:tbl})});
 const buy=new T.Group();buy.add(P(box(2.5,1,1,0xc9a21a),0,.5,0),P(box(2.6,.06,1.1,0xffffff),0,1.03,0));buy.position.set(19,0,44);MK.add(buy);solid(17.7,43.5,20.3,44.5);const bman=avatarMesh(0xc9a21a,0x5a3a2a,'Скупщик');bman.position.set(19,0,45.2);bman.rotation.y=Math.PI;MK.add(bman);W.cashiers.push(bman);I.push({kind:'sell',pos:new T.Vector3(19,1,43.4),r:1.9,obj:buy});
 // ---- BANK ----
 const BK=new T.Group();sc.add(BK);const bw=(x0,z0,x1,z1)=>wallSeg(x0,z0,x1,z1,4,0xe8e2d0,.3,BK);bw(26,16,28.5,16);bw(31.5,16,34,16);bw(26,26,34,26);bw(26,16,26,26);bw(34,16,34,26);
 const bf=new T.Mesh(new T.PlaneGeometry(8,10),M(0xd9c9a0));bf.rotation.x=-Math.PI/2;bf.position.set(30,.02,21);BK.add(bf);BK.add(P(box(8.6,.4,10.6,0x9a8a6a),30,4.2,21));for(const x of[26.6,33.4])BK.add(P(cyl(.25,.25,4,0xffffff),x,2,15.7));
 const bs=new T.Mesh(new T.PlaneGeometry(6,.9),bigSign('💰 БАНК «ЛЮБОВЬ»','#1f3f8a','#ffd23f',1024,140,80));bs.position.set(30,3.4,15.83);bs.rotation.y=Math.PI;BK.add(bs);const bs2=bs.clone();bs2.rotation.y=0;bs2.position.z=15.82;BK.remove(bs);BK.add(bs2);
 const bc=new T.Group();bc.add(P(box(4,1.1,.8,0x8a5a3a),0,.55,0),P(box(4,.8,.05,0xbfe8ff),0,1.5,.2));bc.position.set(30,0,23);BK.add(bc);solid(28,22.6,32,23.4);const banker=avatarMesh(0x1f3f8a,0x2a1a12,'Банкир');banker.position.set(30,0,24.2);banker.rotation.y=Math.PI;BK.add(banker);W.cashiers.push(banker);I.push({kind:'bank',pos:new T.Vector3(30,1,22.4),r:2,obj:bc});
 const vault=P(cyl(1,1,.3,0x9a9aa8,24),33,1.5,25.8);vault.rotation.x=Math.PI/2;BK.add(vault);
}
// ---------- avatar ----------
function avatarMesh(col,hair,name){const g=new T.Group(),b=new T.Group();g.add(b);const body=new T.Mesh(new T.CapsuleGeometry(.22,.55,6,16),M(col));body.position.y=.75;b.add(body);
 const head=new T.Group();head.position.y=1.42;b.add(head);head.add(sph(.25,0xffdcc2));const hr=new T.Mesh(new T.SphereGeometry(.265,20,14,0,Math.PI*2,0,Math.PI*.55),M(hair));hr.position.y=.03;hr.rotation.x=-.25;head.add(hr);
 for(const s of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(.032,10,8),MB(0x1a1018));e.position.set(s*.09,.0,.225);e.scale.y=1.3;head.add(e)}const sm=new T.Mesh(new T.TorusGeometry(.04,.01,6,12,Math.PI),MB(0x7a2a3a));sm.rotation.z=Math.PI;sm.position.set(0,-.08,.24);head.add(sm);
 const legs=[];for(const s of[-1,1]){const l=new T.Mesh(new T.CapsuleGeometry(.08,.35,4,8),M(0x3a3a55));l.position.set(s*.1,.25,0);b.add(l);legs.push(l)}
 const arms=[];for(const s of[-1,1]){const a=new T.Mesh(new T.CapsuleGeometry(.065,.4,4,8),M(col));a.position.set(s*.3,.85,0);a.rotation.z=s*.12;b.add(a);arms.push(a)}
 if(name){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 30px Manrope,Arial';const w=Math.min(250,x.measureText(name).width+28);x.fillStyle='rgba(20,8,14,.65)';x.beginPath();x.roundRect((256-w)/2,10,w,44,22);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(name,128,33);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(1.1,.28,1);s.position.y=2;s.renderOrder=20;g.add(s)}
 g.userData={b,legs,arms,walk:0};return g}
// ================= extra world: kitchen, pond, playground, xmas, cars, npcs =================
export const FISH=[['carp','Карп','🐟',12,0,0,40],['tropic','Рыбка-клоун','🐠',18,0,0,22],['puffer','Рыба-фугу','🐡',26,0,0,12],['crab','Краб','🦀',22,0,0,10],['shrimp','Креветка','🦐',14,0,0,14],['octopus','Осьминог','🐙',48,0,0,5],['shark','Акулёнок','🦈',130,0,0,1.5],['boot','Старый ботинок','👢',1,0,0,6],['chest','Сундучок','🧰',0,0,0,2.5]];
const XMAS=(()=>{const m=new Date().getMonth();return m==11||m==0})();
function buildExtra(sc,W){const C=W.col,I=W.inter;W.circ=W.circ||[];W.cars=[];W.npcs=[];W.fishJ=[];W.blink=[];
 const solid=(x0,z0,x1,z1)=>C.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
 // ---- built-in kitchen (east wall of kitchen room) ----
 const K=new T.Group();sc.add(K);
 K.add(P(box(.75,.9,2.3,0xf4efe6),5.58,.45,1.55),P(box(.8,.05,2.35,0x6a5a52),5.58,.93,1.55));
 for(const z of[.75,1.35,1.95])K.add(P(box(.02,.5,.5,0xd9cfc0),5.2,.45,z));
 const stove=P(box(.6,.02,.6,0x1a1a20),5.58,.96,1.0);K.add(stove);for(const [dx,dz] of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]]){const b=new T.Mesh(new T.TorusGeometry(.08,.015,6,16),MB(0x8a3020));b.rotation.x=-Math.PI/2;b.position.set(5.58+dx,.975,1+dz);K.add(b);W.blink.push({m:b,kind:'burner'})}
 const pan=new T.Group();pan.add(P(cyl(.15,.13,.07,0x3a3a44),0,0,0),P(box(.28,.03,.05,0x2a2a30),-.26,.02,0));pan.position.set(5.5,1.02,.86);K.add(pan);W.pan=pan;
 K.add(P(box(.5,.3,.4,0xcfd4dc),5.58,1.12,2.2));// microwave
 const sinkB=P(box(.5,.04,.4,0x9aa3ad),5.58,.95,1.75);K.add(sinkB);K.add(P(cyl(.02,.02,.3,0xb0b8c0),5.85,1.1,1.75));
 K.add(P(box(.4,.7,2.2,0xf4efe6),5.78,2.0,1.55));// upper cabinets
 const fr=new T.Group();fr.add(P(box(.8,1.95,.8,0xf7f9fb),0,.98,0),P(box(.03,.5,.04,0xb0b8c0),-.42,1.3,.28),P(box(.03,.35,.04,0xb0b8c0),-.42,.55,.28),P(box(.02,.02,.8,0xcfd4dc),-.41,1.05,0));fr.position.set(5.58,0,3.4);K.add(fr);
 const mag=spr('❤️',.12);mag.position.set(5.17,1.5,3.3);K.add(mag);
 solid(5.15,.35,6,3.85);
 I.push({kind:'cook',pos:new T.Vector3(5.4,1,1.1),r:1.7,obj:K},{kind:'fridge',pos:new T.Vector3(5.4,1,3.4),r:1.6,obj:fr});
 // kitchen table set
 const kt=new T.Group();kt.add(P(cyl(.5,.5,.05,0xffffff,24),0,.75,0),P(cyl(.05,.08,.75,0x8a5a3a),0,.37,0));kt.position.set(3,0,2.3);K.add(kt);for(const a of[0,Math.PI]){const c=new T.Group();c.add(P(box(.4,.05,.4,0xd94f6a),0,.45,0),P(box(.4,.45,.05,0xd94f6a),0,.68,-.18));for(const [x,z] of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])c.add(P(box(.04,.45,.04,0x5a3a2a),x,.22,z));c.position.set(3+Math.sin(a)*.0,0,2.3+(a?.75:-.75));c.rotation.y=a?Math.PI:0;K.add(c);I.push({kind:'sit',pos:new T.Vector3(c.position.x,1,c.position.z),r:1.2,obj:c,seat:[c.position.x,c.position.z,a?Math.PI:0]})}
 C.push([2.5,1.8,3.5,2.8]);
 // ---- bathroom corner in bedroom (toilet+shower) ----
 const BT=new T.Group();sc.add(BT);const sh=new T.Group();sh.add(P(box(1.1,.08,1.1,0xffffff),0,.04,0),P(box(.04,2.1,1.1,0xbfe8ff),-.55,1.05,0),P(cyl(.08,.08,.03,0xb0b8c0),.3,2.1,.3));const gl=sh.children[1];gl.material=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.35});sh.position.set(5.35,0,-3.35);BT.add(sh);
 I.push({kind:'shower',pos:new T.Vector3(5.2,1,-3.2),r:1.5,obj:sh});C.push([4.85,-4,6,-2.85]);
 // wall clock in living room (on wall x=0)
 const cc=document.createElement('canvas');cc.width=cc.height=128;const ct=new T.CanvasTexture(cc);ct.colorSpace=T.SRGBColorSpace;const clock=new T.Mesh(new T.CircleGeometry(.32,32),new T.MeshBasicMaterial({map:ct}));clock.position.set(-.11,2.05,-2.9);clock.rotation.y=-Math.PI/2;sc.add(clock);
 W.drawClock=()=>{const x=cc.getContext('2d'),d=new Date();x.fillStyle='#fffaf2';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#d94f6a';x.stroke();x.fillStyle='#3a1a28';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.fillRect(64+Math.sin(a)*50-2,64-Math.cos(a)*50-2,4,4)}const hand=(a,l,w)=>{x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);x.strokeStyle='#3a1a28';x.stroke()};hand((d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,30,6);hand(d.getMinutes()/60*Math.PI*2,44,4);ct.needsUpdate=true};W.drawClock();
 // photo frames on living wall
 for(const [z,e] of[[-.6,'💑'],[0,'🏖️'],[.6,'🎂']]){const f=new T.Group();f.add(P(box(.04,.5,.4,0xc9a24a),0,0,0));const s=spr(e,.3);s.position.x=-.03;f.add(s);f.position.set(-.13,1.7,z);sc.add(f)}
 // ---- POND + dock ----
 const PX=24.8,PZ=1,PR=4.4;const water=new T.Mesh(new T.CircleGeometry(PR,40),new T.MeshStandardMaterial({color:0x3a9ad9,roughness:.15,metalness:.1,transparent:true,opacity:.88}));water.rotation.x=-Math.PI/2;water.position.set(PX,.04,PZ);sc.add(water);W.water=water;
 const bed=new T.Mesh(new T.CircleGeometry(PR+.5,40),M(0x6a5a3a));bed.rotation.x=-Math.PI/2;bed.position.set(PX,.02,PZ);sc.add(bed);
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;if(Math.abs(((a+Math.PI)%(Math.PI*2))-Math.PI)<.25)continue;const s=sph(.22+Math.random()*.15,[0x9a9aa8,0x8a8a96,0xb0b0ba][i%3],8);s.scale.y=.6;s.position.set(PX+Math.cos(a)*(PR+.35),.08,PZ+Math.sin(a)*(PR+.35));sc.add(s)}
 for(let i=0;i<7;i++){const l=spr(i%3?'🍃':'🪷',.35+Math.random()*.2);const a=Math.random()*6.28,d=1+Math.random()*(PR-1.5);l.position.set(PX+Math.cos(a)*d,.1,PZ+Math.sin(a)*d);sc.add(l)}
 for(const [dx,dz] of[[-1,4.8],[3.5,-3.6],[5,2.5]]){for(let j=0;j<5;j++){const r=cyl(.02,.02,.9+Math.random()*.5,0x5a8a3a,4);r.position.set(PX+dx+(Math.random()-.5)*.6,.5,PZ+dz+(Math.random()-.5)*.6);sc.add(r)}}
 W.circ.push([PX,PZ,PR-.1]);
 const dock=new T.Group();dock.add(P(box(2.8,.12,1.2,0xa8794e),0,.22,0));for(let x=-1.2;x<=1.2;x+=.2)dock.add(P(box(.02,.125,1.2,0x7a5a3a),x,.225,0));for(const [x,z] of[[-1.3,-.55],[-1.3,.55],[1.3,-.55],[1.3,.55]])dock.add(P(cyl(.07,.07,.6,0x6a4a2a),x,.05,z));dock.position.set(20.9,0,PZ);sc.add(dock);
 // dock is walkable: carve it out of the pond circle by letting player stand up to x=21.9 in a strip
 W.dock={x0:19.5,x1:22,z0:PZ-.55,z1:PZ+.55};
 const rod=new T.Group();rod.add(P(cyl(.015,.025,1.6,0x5a3a2a),0,.8,0));rod.rotation.z=-.5;rod.position.set(21.9,.28,PZ+.5);sc.add(rod);
 const sign=label('🎣 Рыбалка','встань на мостик');sign.position.set(19.6,1.7,PZ-1.1);sc.add(sign);
 I.push({kind:'fish',pos:new T.Vector3(22.5,.3,PZ),r:3.2,obj:water});
 for(let i=0;i<4;i++){const f=spr(['🐟','🐠','🐟','🐡'][i],.4);f.visible=false;sc.add(f);W.fishJ.push({s:f,t:Math.random()*8})}W.pond=[PX,PZ,PR];
 // bench by pond
 const bench=(x,z,ry)=>{const g=new T.Group();g.add(P(box(1.6,.08,.45,0xa8794e),0,.45,0),P(box(1.6,.4,.06,0xa8794e),0,.72,-.2));for(const s of[-.7,.7])g.add(P(box(.06,.45,.45,0x2a2a35),s,.22,0));g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);I.push({kind:'sit',pos:new T.Vector3(x,1,z),r:1.3,obj:g,seat:[x+Math.sin(ry)*.05,z+Math.cos(ry)*.05,ry]});const c=Math.cos(ry),s=Math.sin(ry);C.push([x-.85*Math.abs(c)-.25*Math.abs(s),z-.85*Math.abs(s)-.25*Math.abs(c),x+.85*Math.abs(c)+.25*Math.abs(s),z+.85*Math.abs(s)+.25*Math.abs(c)])};
 bench(24.8,-4.6,0);bench(-21,-3.5,Math.PI/2);bench(-6,15.45,Math.PI);bench(8,15.45,Math.PI);
 // ---- PLAYGROUND (west of garden) ----
 const PG=new T.Group();sc.add(PG);const sand=new T.Mesh(new T.PlaneGeometry(8,9),M(0xf0d9a0));sand.rotation.x=-Math.PI/2;sand.position.set(-22,.025,1.5);PG.add(sand);
 const sw=new T.Group();for(const z of[-1,1])for(const x of[-1.3,1.3]){const l=cyl(.06,.06,2.8,0xe63946);l.position.set(x*.9,1.3,z*.5);l.rotation.z=x>0?-.15:.15;l.rotation.x=z*.12;sw.add(l)}sw.add(P(cyl(.06,.06,2.6,0xe63946),0,2.62,0));sw.children[4].rotation.z=Math.PI/2;
 const seat=new T.Group();seat.add(P(box(.6,.06,.35,0x3a6ad9),0,-1.95,0));for(const x of[-.27,.27])seat.add(P(cyl(.01,.01,1.95,0x9a9aa8,4),x,-.97,0));seat.position.y=2.6;sw.add(seat);W.swing=seat;sw.position.set(-22,0,-1);sw.rotation.y=Math.PI/2;PG.add(sw);
 I.push({kind:'swing',pos:new T.Vector3(-22,1,-1),r:1.8,obj:sw});C.push([-22.7,-2.4,-21.3,-2.2],[-22.7,.2,-21.3,.4]);
 const sl=new T.Group();sl.add(P(box(.9,1.6,.9,0xffb02e),0,.8,0));const ramp=P(box(.7,.06,2.6,0x3ab0e6),0,.85,1.6);ramp.rotation.x=.62;sl.add(ramp);sl.add(P(box(.1,1.6,.1,0x2a2a35),-.4,.8,-.6),P(box(.1,1.6,.1,0x2a2a35),.4,.8,-.6));for(let y=.3;y<1.6;y+=.3)sl.add(P(box(.8,.05,.05,0x2a2a35),0,y,-.62));sl.position.set(-23.5,0,4);PG.add(sl);C.push([-24,3.5,-23,4.5]);
 I.push({kind:'slide',pos:new T.Vector3(-23.5,1,3.4),r:1.6,obj:sl});
 const box2=new T.Group();box2.add(P(box(2,.25,.12,0xa8794e),0,.12,-1),P(box(2,.25,.12,0xa8794e),0,.12,1),P(box(.12,.25,2,0xa8794e),-1,.12,0),P(box(.12,.25,2,0xa8794e),1,.12,0));const bk=spr('🪣',.35);bk.position.set(.3,.2,.2);box2.add(bk);const sc2=spr('🏰',.5);sc2.position.set(-.3,.28,-.2);box2.add(sc2);box2.position.set(-19.5,0,4.5);PG.add(box2);
 const pgs=label('🛝 Детская площадка','качели и горка');pgs.position.set(-18.5,1.6,-2.6);PG.add(pgs);
 // ---- XMAS / winter ----
 if(XMAS){const tr=new T.Group();tr.add(P(cyl(.18,.25,.8,0x6a4a2a),0,.4,0));for(const [y,r,h] of[[1.2,1.6,1.6],[2.1,1.25,1.4],[2.9,.85,1.2],[3.6,.5,1]]){const c=new T.Mesh(new T.ConeGeometry(r,h,10),M(0x1f7a3a));c.position.y=y;tr.add(c)}
  const star=spr('⭐',.6);star.position.y=4.3;tr.add(star);const cols=[0xff3b5c,0xffd23f,0x3ab0e6,0xffffff,0xb05cff];for(let i=0;i<34;i++){const y=1+Math.random()*2.9,rr=(1-(y-1)/3.4)*1.5+.05,a=Math.random()*6.28;const b=new T.Mesh(new T.SphereGeometry(.07,8,6),MB(cols[i%5]));b.position.set(Math.cos(a)*rr,y,Math.sin(a)*rr);tr.add(b);W.blink.push({m:b,c:cols[i%5],ph:Math.random()*6})}
  tr.position.set(12,0,3.5);sc.add(tr);C.push([11.4,2.9,12.6,4.1]);
  for(let i=0;i<5;i++){const g=new T.Group();const c=[0xe63946,0x3a6ad9,0x2a9a5a,0xffb02e,0xb05cff][i];const s=.3+Math.random()*.2;g.add(P(box(s,s,s,c),0,s/2,0),P(box(s+.02,s*.2,.06,0xffd23f),0,s/2,0),P(box(.06,s*.2+.01,s+.02,0xffd23f),0,s/2,0));const a=i/5*6.28;g.position.set(12+Math.cos(a)*.95,0,3.5+Math.sin(a)*.95);g.rotation.y=a;sc.add(g)}
  I.push({kind:'gift',pos:new T.Vector3(12,1,3.5),r:2.2,obj:tr});
  const fwb=new T.Group();fwb.add(P(box(.7,.5,.7,0xe63946),0,.25,0));for(let i=0;i<9;i++)fwb.add(P(cyl(.06,.06,.4,[0xffd23f,0x3ab0e6,0xffffff][i%3],8),-.2+(i%3)*.2,.7,-.2+Math.floor(i/3)*.2));fwb.position.set(14.5,0,1);sc.add(fwb);C.push([14.1,.6,14.9,1.4]);const fwl=label('🎆 Салют','20 🪙 — видно обоим');fwl.position.set(14.5,1.6,1);sc.add(fwl);I.push({kind:'fwork',pos:new T.Vector3(14.5,1,1),r:1.6,obj:fwb});
  // snowman
  const sm=new T.Group();sm.add(P(sph(.55,0xffffff),0,.5,0),P(sph(.4,0xffffff),0,1.25,0),P(sph(.28,0xffffff),0,1.8,0));const nose=new T.Mesh(new T.ConeGeometry(.05,.25,8),M(0xff7a1f));nose.rotation.x=Math.PI/2;nose.position.set(0,1.8,.33);sm.add(nose);for(const s of[-1,1]){const e=sph(.035,0x1a1018,6);e.position.set(s*.09,1.88,.24);sm.add(e)}sm.add(P(cyl(.2,.2,.3,0x2a2a35),0,2.1,0),P(cyl(.3,.3,.03,0x2a2a35),0,1.96,0));const scarf=new T.Mesh(new T.TorusGeometry(.27,.06,8,20),M(0xe63946));scarf.rotation.x=Math.PI/2;scarf.position.y=1.58;sm.add(scarf);for(const s of[-1,1]){const a=cyl(.02,.025,.7,0x5a3a2a,5);a.position.set(s*.55,1.35,0);a.rotation.z=s*1.1;sm.add(a)}sm.position.set(-7.5,0,6.4);sm.rotation.y=.3;sc.add(sm);C.push([-8,5.9,-7,6.9]);I.push({kind:'snowman',pos:new T.Vector3(-7.5,1,6.4),r:1.6,obj:sm});
  // garland on house front
  for(let i=0;i<30;i++){const x=-6+i*.41;const b=new T.Mesh(new T.SphereGeometry(.06,8,6),MB(cols[i%5]));b.position.set(x,2.72-Math.abs(Math.sin(i*.8))*.12,4.15);sc.add(b);W.blink.push({m:b,c:cols[i%5],ph:i*.7})}
  // snow patches
  for(let i=0;i<40;i++){const p=new T.Mesh(new T.CircleGeometry(.5+Math.random()*1.4,12),MB(0xf6f9ff));p.rotation.x=-Math.PI/2;const a=Math.random()*6.28,d=7+Math.random()*30;p.position.set(Math.cos(a)*d,.03,-2+Math.sin(a)*d*.6);if(Math.abs(p.position.z-12)<4)continue;sc.add(p)}
 }
 // ---- street: crosswalk, bus stop, bins ----
 for(let i=0;i<6;i++){const s=new T.Mesh(new T.PlaneGeometry(.45,5.6),MB(0xffffff));s.rotation.x=-Math.PI/2;s.position.set(-2.4+i*.8,.035,12);sc.add(s)}
 const bus=new T.Group();bus.add(P(box(3,.08,1.2,0x3a6ad9),0,2.4,0),P(box(.08,2.4,.08,0x2a2a35),-1.4,1.2,-.5),P(box(.08,2.4,.08,0x2a2a35),1.4,1.2,-.5),P(box(3,1.6,.04,0xbfe8ff),0,1.4,-.55));bus.children[3].material=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.4});bus.add(P(box(2.6,.08,.4,0xa8794e),0,.5,-.3));const bsl=label('🚌 Остановка','автобус №14');bsl.position.set(0,2.8,0);bus.add(bsl);bus.position.set(14,0,8.2);bus.rotation.y=Math.PI;sc.add(bus);C.push([12.6,8.5,15.4,8.9]);I.push({kind:'bus',pos:new T.Vector3(14,1,8.4),r:1.8,obj:bus});
 for(const [x,z] of[[-8,8.4],[6,8.4],[-4,15.3],[4.5,15.3]]){const b=new T.Group();b.add(P(cyl(.25,.22,.7,0x2a9a5a,12),0,.35,0),P(cyl(.27,.27,.06,0x1f7a3a,12),0,.72,0));b.position.set(x,0,z);sc.add(b);W.circ.push([x,z,.25])}
 // ---- cars ----
 const car=(col,lane,dir,x)=>{const g=new T.Group();const b=new T.Group();g.add(b);b.add(P(box(3.4,.7,1.6,col),0,.6,0),P(box(1.9,.6,1.4,col),-.2,1.2,0),P(box(1.7,.5,1.42,0x9fd8ff),-.2,1.22,0));for(const [x2,z2] of[[-1.1,-.8],[1.1,-.8],[-1.1,.8],[1.1,.8]]){const w=cyl(.33,.33,.22,0x1a1a20,14);w.rotation.x=Math.PI/2;w.position.set(x2,.33,z2);b.add(w)}for(const z2 of[-.55,.55]){const l=new T.Mesh(new T.CircleGeometry(.12,10),MB(0xfff6c0));l.position.set(1.71,.7,z2);l.rotation.y=Math.PI/2;b.add(l);const t=new T.Mesh(new T.CircleGeometry(.1,10),MB(0xff3030));t.position.set(-1.71,.7,z2);t.rotation.y=-Math.PI/2;b.add(t)}
  g.position.set(x,0,lane);g.rotation.y=dir>0?0:Math.PI;sc.add(g);W.cars.push({g,dir,v:6+Math.random()*3,vt:7,lane})};
 car(0xe63946,10.6,1,-40);car(0x3a6ad9,13.4,-1,20);car(0xffd23f,10.6,1,30);car(0x2a9a5a,13.4,-1,-60);
 // ---- market NPCs + guard + arcade ----
 const aisles=[-17,-10.4,-3.8,1.2,6,10,14,18];W.npcPts=aisles;
 const shirts=[0xe6a23a,0x7a3ad9,0x3ab0e6,0xe63958,0x2a9a5a,0x9a6a4a],hairs=[0x2a1a12,0xd9a050,0x5a3a2a,0x1a1018,0xa83a2a];
 for(let i=0;i<6;i++){const a=avatarMesh(shirts[i],hairs[i%5],'');const x=aisles[i%aisles.length];a.position.set(x,0,24);sc.add(a);const cartE=spr(i%2?'🛒':'🧺',.45);cartE.position.set(0,.6,.45);a.add(cartE);W.npcs.push({g:a,path:[],wait:Math.random()*3})}
 const guard=avatarMesh(0x2a2a35,0x1a1018,'Охранник');guard.position.set(-3.6,0,17.2);sc.add(guard);W.circ.push([-3.6,17.2,.35]);
 for(const [x,c] of[[-7.2,0x7a3ad9],[-8.4,0xe63958]]){const g=new T.Group();g.add(P(box(.9,1.8,.8,c),0,.9,0));const scr=P(box(.7,.5,.02,0x111122),0,1.35,.41);scr.material=new T.MeshBasicMaterial({color:0x3affb0});g.add(scr);W.blink.push({m:scr,kind:'arcade'});g.add(P(box(.8,.1,.35,0x2a2a35),0,1,.55));const s=spr('🕹️',.3);s.position.set(0,1.95,.2);g.add(s);g.position.set(x,0,17.2);sc.add(g);C.push([x-.45,16.8,x+.45,17.6]);I.push({kind:'arcade',pos:new T.Vector3(x,1,17.9),r:1.4,obj:g})}
 const arl=label('🕹️ Аркада','играй — получай монетки');arl.position.set(-7.8,2.5,17.2);sc.add(arl);
 // flowers shop corner at market (bouquets)
}

// ================= mount =================
export function mountWorld(host,o){
 const W={col:[],inter:[],anim:{lamps:[]},wall:o.wall,floor:o.floor};
 const r=new T.WebGLRenderer({antialias:(devicePixelRatio||1)<1.5&&!o.lowQ,powerPreference:'default'});r.setPixelRatio(Math.min(devicePixelRatio||1,o.lowQ?1:1.25));r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();o.onLost&&o.onLost()});r.setSize(host.clientWidth,host.clientHeight);r.shadowMap.enabled=!o.lowQ;r.shadowMap.type=T.PCFShadowMap;r.outputColorSpace=T.SRGBColorSpace;host.appendChild(r.domElement);const el=r.domElement;el.style.touchAction='none';el.style.display='block';
 const sc=new T.Scene();const h=new Date().getHours(),night=h>=21||h<6,eve=h>=18&&h<21;
 const skyC=night?0x141a3a:eve?0xffb38a:0x9fd8ff;sc.background=new T.Color(skyC);sc.fog=new T.Fog(skyC,40,110);
 const cam=new T.PerspectiveCamera(70,host.clientWidth/host.clientHeight,.05,200);
 const hemi=new T.HemisphereLight(night?0x8090c0:0xffffff,0x6a8a4a,night?.55:1.25);sc.add(hemi);
 const sun=new T.DirectionalLight(night?0x9fb0ff:0xfff2e0,night?.35:1.5);sun.position.set(-14,24,10);sun.castShadow=!o.lowQ;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:14,bottom:-12,near:1,far:70});sun.target.position.set(-2,0,1);sc.add(sun,sun.target);
 sc.add(new T.AmbientLight(0xffffff,night?.3:.3));for(const [x,z,i] of[[-3,0,4],[3,-2,3],[3,2,3],[30,21,4],[-3,32,3],[12,32,3]]){const l=new T.PointLight(0xfff0d8,i*(night?1.4:1),x>20||z>20?22:11,1);l.position.set(x,z>20&&x<25?5:2.5,z);sc.add(l)}
 if(night){for(let i=0;i<300;i++){const s=new T.Mesh(new T.SphereGeometry(.15,4,3),MB(0xffffff));const a=Math.random()*6.28,b=Math.random()*1.2+.15;s.position.set(Math.cos(a)*Math.cos(b)*150,Math.sin(b)*150,Math.sin(a)*Math.cos(b)*150);sc.add(s)}}
 const sunM=new T.Mesh(new T.SphereGeometry(5,20,14),MB(night?0xf4f1d0:0xfff3b0));sunM.position.set(-60,55,-80);sc.add(sunM);
 for(let i=0;i<12;i++){const c=new T.Group();for(let j=0;j<4;j++){const p=new T.Mesh(new T.SphereGeometry(2+Math.random()*1.5,12,8),new T.MeshBasicMaterial({color:night?0x3a4270:0xffffff,transparent:true,opacity:.9}));p.position.set(j*2.5,Math.random(),Math.random()*1.5);c.add(p)}c.position.set(-90+Math.random()*180,38+Math.random()*12,-90+Math.random()*80);sc.add(c);W.anim.clouds=(W.anim.clouds||[]).concat(c)}
 buildWorld(sc,W);buildExtra(sc,W);
 if(night)W.anim.lamps.forEach(l=>{const pl=new T.PointLight(0xffd9a0,1.2,9);pl.position.copy(l.getWorldPosition(new T.Vector3()));sc.add(pl)});
 // placed furniture (house)
 const furn=new T.Group();sc.add(furn);let items=[];
 const setItems=list=>{items=list.map(x=>({...x}));while(furn.children.length)furn.remove(furn.children[0]);items.forEach((it,i)=>{const b=FB[it.k];if(!b)return;const g=b();g.position.set(it.x,0,it.z);g.rotation.y=it.r||0;g.userData.idx=i;g.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}});furn.add(g)})};
 const furnCol=()=>items.map(it=>{const f=ALLF.find(f=>f[0]==it.k);return f&&f[4]?[it.x,it.z,f[4]*.8]:null}).filter(Boolean);
 // garden visuals
 const setBeds=beds=>{W.beds.forEach((b,i)=>{b.plants.clear();const d=beds&&beds[i];if(!d)return;const S=SEEDS.find(s=>s[0]==d.s);if(!S)return;const k=Math.min(1,(Date.now()-d.t)/(S[4]*36e5));const F=FOOD.find(f=>f[0]==S[5]);for(let j=0;j<6;j++){const x=-.7+(j%3)*.7,z=-.35+Math.floor(j/3)*.7;if(k<1){const st=cyl(.02,.03,.15+k*.5,0x4a9a3a,6);st.position.set(x,(.15+k*.5)/2,z);b.plants.add(st);const lf=sph(.06+k*.12,0x5fbf5a,8);lf.scale.y=.5;lf.position.set(x,.15+k*.5,z);b.plants.add(lf)}else{const s=spr(F?F[2]:'🌱',.38);s.position.set(x,.3,z);b.plants.add(s);b.plants.userData.ready=1}}})};
 // avatars & partner
 const others={};
 // pet
 let pet=null,petT={x:-1,z:1},petW=0,petJoy=0;if(o.pet){try{const sp=SPECIES.find(s=>s.id==o.pet.sp);if(sp){const B=buildPet(sp);pet=B;B.root.scale.setScalar(.4*(.55+.7*(o.pet.g??1)));B.root.position.set(-1,0,1);for(const k of o.pet.acc||[])B.acc.add(accMesh(k));B.happyE.forEach(e=>e.visible=false);sc.add(B.root);pet.sp=sp;W.inter.push({kind:'pet',pos:B.root.position,r:1.6,obj:B.root,live:1})}}catch(e){pet=null}}
 // ---------- player ----------
 const pl={x:-3,z:1.5,yaw:Math.PI,pitch:-.05,eye:1.62,vx:0,vz:0,sit:false};
 const keys={},joy={x:0,y:0,on:false};let lookDrag=null;
 const lockable=matchMedia('(pointer:fine)').matches;
 el.addEventListener('click',()=>{if(lockable&&document.pointerLockElement!==el&&!W.noLock)el.requestPointerLock&&el.requestPointerLock()});
 const mm=e=>{if(document.pointerLockElement===el){pl.yaw-=e.movementX*.0024;pl.pitch=Math.max(-1.3,Math.min(1.3,pl.pitch-e.movementY*.0024))}};document.addEventListener('mousemove',mm);
 el.addEventListener('pointerdown',e=>{if(document.pointerLockElement===el)return;lookDrag={id:e.pointerId,x:e.clientX,y:e.clientY,m:0};el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!lookDrag||lookDrag.id!==e.pointerId)return;const dx=e.clientX-lookDrag.x,dy=e.clientY-lookDrag.y;lookDrag.m+=Math.abs(dx)+Math.abs(dy);pl.yaw-=dx*.005;pl.pitch=Math.max(-1.3,Math.min(1.3,pl.pitch-dy*.005));lookDrag.x=e.clientX;lookDrag.y=e.clientY});
 el.addEventListener('pointerup',e=>{if(lookDrag&&lookDrag.m<8&&o.onTap)o.onTap(e);lookDrag=null});
 const kd=e=>{if(/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName))return;const k=e.key.toLowerCase();keys[k]=e.type=='keydown';if(e.type=='keydown'){if(k=='e'||k=='у')o.onKey&&o.onKey('use');if(k=='r'||k=='к')o.onKey&&o.onKey('rot');if(k=='q'||k=='й')o.onKey&&o.onKey('bag');if(k==' '){e.preventDefault();if(!pl.jy&&!pl.sit&&!pl.swing&&!pl.anim){pl.vy=4.4;SFX.jump()}}if(k=='m'||k=='ь')o.onKey&&o.onKey('map');if(k=='f'||k=='а')o.onKey&&o.onKey('pick')}};addEventListener('keydown',kd);addEventListener('keyup',kd);
 const hit=(x,z,rad=.3)=>{for(const [a,b,c,d] of W.col)if(x>a-rad&&x<c+rad&&z>b-rad&&z<d+rad)return true;for(const [fx,fz,fr] of furnCol())if(Math.hypot(x-fx,z-fz)<rad+fr)return true;for(const [cx,cz,cr] of W.circ){if(cr>2&&W.dock&&x>W.dock.x0&&x<W.dock.x1&&z>W.dock.z0&&z<W.dock.z1)continue;if(Math.hypot(x-cx,z-cz)<rad+cr)return true}for(const n of W.npcs)if(Math.hypot(x-n.g.position.x,z-n.g.position.z)<rad+.25)return true;return false};
 // ---------- ray / focus ----------
 const ray=new T.Raycaster(),ctr=new T.Vector2(0,0);let focus=null;
 const low=new T.Vector2(0,-.42),low2=new T.Vector2(0,-.8);
 const findFocus=()=>{let best=null,bd=9;const pp=new T.Vector3(pl.x,1,pl.z);const near=W.inter.filter(it=>pp.distanceTo(it.pos)<=it.r+.6);
  for(const v of[ctr,low,low2]){ray.setFromCamera(v,cam);ray.far=4;for(const it of near){const hs=ray.intersectObject(it.obj,true);if(hs.length&&hs[0].distance<bd){bd=hs[0].distance;best=it}}if(best)return best;
   if(!ghost){const hs=ray.intersectObjects(furn.children,true);if(hs.length&&hs[0].distance<3.2){let g=hs[0].object;while(g.parent&&g.parent!==furn)g=g.parent;return{kind:'placed',idx:g.userData.idx,k:(items[g.userData.idx]||{}).k}}}}
  const fw=new T.Vector2(-Math.sin(pl.yaw),-Math.cos(pl.yaw));
  for(const it of W.inter){const d=Math.hypot(pl.x-it.pos.x,pl.z-it.pos.z);if(d<it.r){const to=new T.Vector2(it.pos.x-pl.x,it.pos.z-pl.z).normalize();if(to.dot(fw)>.55&&d<bd){bd=d;best=it}}}
  if(!best&&!ghost){items.forEach((it,i)=>{const f=ALLF.find(f=>f[0]==it.k);const d=Math.hypot(pl.x-it.x,pl.z-it.z);if(d<(f?f[4]:.5)+1.3){const to=new T.Vector2(it.x-pl.x,it.z-pl.z).normalize();if(to.dot(fw)>.6&&d<bd){bd=d;best={kind:'placed',idx:i,k:it.k}}}})}
  return best};
 // ---------- placement ghost ----------
 let ghost=null,ghostK=null,ghostR=0;const gp=new T.Plane(new T.Vector3(0,1,0),0);
 const startGhost=k=>{stopGhost();ghostK=k;ghostR=0;ghost=FB[k]();ghost.traverse(c=>{if(c.isMesh){c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.55}});sc.add(ghost)};
 const stopGhost=()=>{if(ghost){sc.remove(ghost);ghost=null;ghostK=null}};
 const ghostPos=()=>{ray.setFromCamera(ctr,cam);ray.far=7;const p=new T.Vector3();if(!ray.ray.intersectPlane(gp,p))return null;const d=Math.hypot(p.x-pl.x,p.z-pl.z);if(d>5){p.x=pl.x+(p.x-pl.x)/d*5;p.z=pl.z+(p.z-pl.z)/d*5}p.x=Math.round(p.x*4)/4;p.z=Math.round(p.z*4)/4;return p};
 // ---------- eat fx ----------
 let held=null,heldT=0;const showHeld=(e,d=1.4)=>{if(held)cam.remove(held);held=spr(e,.28);held.position.set(.18,-.2,-.5);cam.add(held);heldT=d};sc.add(cam);
 const fx=[];const burst=(e,n=6)=>{for(let i=0;i<n;i++){const s=spr(e,.15);const d=new T.Vector3(-Math.sin(pl.yaw),0,-Math.cos(pl.yaw));s.position.set(pl.x+d.x*.6,pl.eye-.2,pl.z+d.z*.6);s.userData={vx:(Math.random()-.5)*.8,vy:.8+Math.random()*.6,vz:(Math.random()-.5)*.8,t:0};sc.add(s);fx.push(s)}};

 // ================= game systems =================
 const inHouse=()=>Math.abs(pl.x)<6&&Math.abs(pl.z)<4,inMarket=()=>pl.x>-22&&pl.x<22&&pl.z>16&&pl.z<48,inBank=()=>pl.x>26&&pl.x<34&&pl.z>16&&pl.z<26,inside=()=>inHouse()||inMarket()||inBank();
 let AC=null,sndOn=o.sound!==false;const au=()=>{if(!sndOn)return null;if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state=='suspended')AC.resume().catch(()=>{});return AC};
 const tone=(f,d=.15,type='sine',v=.15,when=0,slide=0)=>{const a=au();if(!a)return;const t=a.currentTime+when,os=a.createOscillator(),g=a.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(slide)os.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);os.connect(g).connect(a.destination);os.start(t);os.stop(t+d+.02)};
 let nb=null;const noise=(d=.08,v=.12,fq=800,when=0)=>{const a=au();if(!a)return;if(!nb){nb=a.createBuffer(1,a.sampleRate*.5|0,a.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const t=a.currentTime+when,sr=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();sr.buffer=nb;sr.loop=d>.45;f.type='bandpass';f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);sr.connect(f).connect(g).connect(a.destination);sr.start(t);sr.stop(t+d+.02)};
 const SFX={step:()=>noise(.06,inside()?.04:.06,inside()?1600:500),jump:()=>tone(320,.16,'sine',.08,0,620),land:()=>noise(.09,.08,300),coin:()=>{tone(988,.08,'square',.05);tone(1319,.25,'square',.05,.08)},eat:()=>{noise(.06,.1,2500);noise(.06,.09,2200,.13);noise(.06,.09,2600,.26)},splash:()=>{noise(.4,.13,900);noise(.3,.07,400,.1)},bite:()=>{tone(1200,.08,'triangle',.12);tone(1500,.08,'triangle',.12,.1)},fail:()=>tone(300,.35,'sawtooth',.05,0,150),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.09,i*.09)),click:()=>tone(700,.05,'square',.03),honk:()=>{tone(392,.3,'sawtooth',.05);tone(494,.3,'sawtooth',.04)},piano:()=>{const q=[262,294,330,392,440,523,587,659];for(let i=0;i<6;i++)tone(q[Math.random()*8|0],.7,'triangle',.08,i*.2)},guitar:()=>{[[196,247,294,392],[220,262,330,440],[175,220,262,349]].forEach((ch,j)=>ch.forEach((f,i)=>tone(f,1,'sawtooth',.025,j*.7+i*.03)))},shower:()=>noise(2.2,.05,3000),sleep:()=>[392,330,262].forEach((f,i)=>tone(f,.7,'sine',.07,i*.4)),bell:()=>[1047,1319,1568].forEach((f,i)=>tone(f,.8,'sine',.05,i*.12)),hug:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.5,'sine',.07,i*.1)),pop:()=>tone(600,.1,'sine',.08,0,1200),cook:()=>noise(1.8,.05,4000),tv:()=>[440,554,659].forEach((f,i)=>tone(f,.25,'square',.03,i*.15)),swing:()=>tone(180,.4,'sine',.04,0,140)};
 let ambT=2,musT=0,musI=0;const MUS=[[262,330,392,523],[220,262,330,440],[175,220,262,349],[196,247,294,392]];
 const ambient=dt=>{if(!sndOn||!AC)return;ambT-=dt;const hr=new Date().getHours(),nt=hr>=21||hr<6;if(inMarket()){musT-=dt;if(musT<0){musT=.42;const ch=MUS[(musI>>3)%4];tone(ch[musI%4]*(musI%8>3?2:1),.5,'triangle',.022);if(musI%4==0)tone(ch[0]/2,1.4,'sine',.03);musI++}}else if(ambT<0){ambT=2+Math.random()*5;if(!inside()){if(nt){for(let i=0;i<3;i++)tone(4200,.04,'square',.012,i*.09)}else{const f=1800+Math.random()*1200;tone(f,.12,'sine',.03,0,f*1.4);tone(f*1.2,.1,'sine',.025,.16,f*1.6)}}}};
 // bubbles over heads
 const bubble=(txt,em)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.font=em?'84px system-ui,"Apple Color Emoji","Segoe UI Emoji"':'bold 40px Manrope,Arial';const w=Math.min(500,x.measureText(txt).width+48);x.fillStyle='#ffffffee';x.beginPath();x.roundRect((512-w)/2,8,w,em?112:80,30);x.fill();x.fillStyle='#3a1a28';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,em?66:50,480);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false}));sp.scale.set(2.4,.6,1);sp.renderOrder=9;return sp};
 const bubbles=[];const showOver=(id,txt,em,dur=5)=>{const a=others[id];if(!a)return;if(txt=='💃')a.dance=3;if(a.bub){a.g.remove(a.bub)}const b=bubble(txt,em);b.position.y=2.35;a.g.add(b);a.bub=b;bubbles.push({b,a,t:dur})};
 // fishing
 let fish=null;const stopFish=()=>{if(!fish)return;sc.remove(fish.b);if(held){cam.remove(held);held=null}fish=null};
 const pickFish=()=>{const tot=FISH.reduce((a,f)=>a+f[6],0);let r2=Math.random()*tot;for(const f of FISH){r2-=f[6];if(r2<0)return f[0]}return'carp'};
 const startFish=()=>{if(fish)return false;const [px,pz,pr]=W.pond;const fw=new T.Vector2(-Math.sin(pl.yaw),-Math.cos(pl.yaw));let bx=pl.x+fw.x*3.2,bz=pl.z+fw.y*3.2;if(Math.hypot(bx-px,bz-pz)>pr-.6){bx=px-1.4+Math.random();bz=pz+(Math.random()-.5)*2}const b=spr('🔴',.2);b.position.set(bx,.12,bz);sc.add(b);fish={st:'wait',t:2+Math.random()*5,b};SFX.splash();showHeld('🎣',9999);held.scale.setScalar(.2);held.position.x=.26;return true};
 const tug=()=>{if(!fish)return null;let res;if(fish.st=='bite'){res={ok:true,id:pickFish()};SFX.win();burst('💦',6)}else{res={ok:false,why:'early'};SFX.fail()}stopFish();return res};
 // seats / special anims
 const stand=()=>{if(pl.sit||pl.swing){if(pl.px!=null){pl.x=pl.px;pl.z=pl.pz;pl.px=null}pl.sit=false;pl.swing=false}};
 let swingA=0,swingT=0,lastStep=0;
 // snow
 let snow=null;if(XMAS&&!o.lowQ){const n=1400,g=new T.BufferGeometry(),pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*50;pos[i*3+1]=Math.random()*18;pos[i*3+2]=(Math.random()-.5)*50}g.setAttribute('position',new T.BufferAttribute(pos,3));const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(.5,'#ffffffaa');gr.addColorStop(1,'#fff0');x.fillStyle=gr;x.fillRect(0,0,32,32);snow=new T.Points(g,new T.PointsMaterial({size:.12,map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));snow.frustumCulled=false;sc.add(snow)}
 let speedM=1,clockT=0,steam=[];
 const fw=[];const fwGeo=new T.BufferGeometry();const fireworks=(n=6)=>{for(let k=0;k<n;k++)setTimeout(()=>{if(!live)return;const N=70,pos=new Float32Array(N*3),vel=[];const cx=pl.x+(Math.random()-.5)*30-Math.sin(pl.yaw)*25,cz=pl.z+(Math.random()-.5)*30-Math.cos(pl.yaw)*25,cy=14+Math.random()*8;for(let i=0;i<N;i++){pos[i*3]=cx;pos[i*3+1]=cy;pos[i*3+2]=cz;const a=Math.random()*6.28,b=Math.acos(2*Math.random()-1),sp=5+Math.random()*3;vel.push([Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const col=new T.Color().setHSL(Math.random(),1,.6);const m=new T.Points(g,new T.PointsMaterial({size:.5,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;sc.add(m);fw.push({m,vel,t:0});const fl=new T.PointLight(col,40,60);fl.position.set(cx,cy,cz);sc.add(fl);setTimeout(()=>sc.remove(fl),250);noise(.5,.12,200);noise(.3,.05,3000,.1);tone(900,.6,'sine',.02,0,200)},k*550+Math.random()*300)};
 // ---------- loop ----------
 let live=true,lt=performance.now(),t0=lt,lastSend=0,bob=0;
 const ro=new ResizeObserver(()=>{r.setSize(host.clientWidth,host.clientHeight);cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix()});ro.observe(host);
 const animAv=(a,mv,dt)=>{const u=a.userData;u.walk+=mv?dt*9:0;const s=mv?Math.sin(u.walk):0;u.legs[0].rotation.x=s*.6;u.legs[1].rotation.x=-s*.6;u.arms[0].rotation.x=-s*.5;u.arms[1].rotation.x=s*.5};
 function loop(){if(!live)return;requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-lt)/1000),t=(now-t0)/1000;lt=now;
  let mx=0,mz=0;const f=new T.Vector2(-Math.sin(pl.yaw),-Math.cos(pl.yaw)),rt=new T.Vector2(Math.cos(pl.yaw),-Math.sin(pl.yaw));
  const K=k=>keys[k];if(K('w')||K('ц')||K('arrowup')){mx+=f.x;mz+=f.y}if(K('s')||K('ы')||K('arrowdown')){mx-=f.x;mz-=f.y}if(K('a')||K('ф')||K('arrowleft')){mx-=rt.x;mz-=rt.y}if(K('d')||K('в')||K('arrowright')){mx+=rt.x;mz+=rt.y}
  if(joy.on){mx+=f.x*-joy.y+rt.x*joy.x;mz+=f.y*-joy.y+rt.y*joy.x}
  const run=K('shift')?1.7:1;let moving=false;if((mx||mz)&&(pl.sit||pl.swing))stand();if(pl.anim){mx=mz=0}if((mx||mz)&&!pl.sit){const l=Math.max(1,Math.hypot(mx,mz)),sp=3.4*run*dt*speedM;const nx=pl.x+mx/l*sp,nz=pl.z+mz/l*sp;if(!hit(nx,nz)){pl.x=nx;pl.z=nz;moving=true}else if(!hit(nx,pl.z)){pl.x=nx;moving=true}else if(!hit(pl.x,nz)){pl.z=nz;moving=true}}
  if(moving){pl.dist=(pl.dist||0)+3.4*run*dt*speedM;if(fish&&Math.hypot(pl.x-21,pl.z-W.pond[1])>3){stopFish();o.onFish&&o.onFish({ok:false,why:'away'})}}
  pl.vy=(pl.vy||0)-12*dt;pl.jy=Math.max(0,(pl.jy||0)+pl.vy*dt);if(pl.jy==0){if(pl.vy<-3)SFX.land();pl.vy=0}
  const ob=bob;bob+=moving&&!pl.jy?dt*9*run:0;if(Math.floor(ob/Math.PI)!==Math.floor(bob/Math.PI))SFX.step();const eye=pl.sit?1.05:pl.eye+(moving?Math.sin(bob)*.035:0)+pl.jy;
  cam.position.set(pl.x,eye,pl.z);if(pl.swing){swingT+=dt;swingA=.65*Math.sin(swingT*2.3);W.swing.rotation.x=swingA;cam.position.set(-22-1.25*Math.sin(swingA),2.6-1.25*Math.cos(swingA)+.15,-1);if(Math.abs(Math.sin(swingT*2.3))>.995&&!pl.sw1){pl.sw1=1;SFX.swing()}if(Math.abs(Math.sin(swingT*2.3))<.5)pl.sw1=0}else{W.swing.rotation.x*=1-Math.min(1,dt*2)}
  if(pl.anim){const A=pl.anim;A.t+=dt;const k=Math.min(1,A.t/A.dur),q=A.f(k);cam.position.set(q[0],q[1],q[2]);if(k>=1){pl.x=A.end[0];pl.z=A.end[1];pl.anim=null}}cam.rotation.set(0,0,0,'YXZ');cam.rotation.order='YXZ';cam.rotation.y=pl.yaw;cam.rotation.x=pl.pitch;
  if(moving&&now-lastSend>400&&o.onMove){lastSend=now;o.onMove({x:+pl.x.toFixed(2),z:+pl.z.toFixed(2),r:+pl.yaw.toFixed(2)})}
  // doors
  const nearDoor=Math.hypot(pl.x,pl.z-16)<4.5||Object.values(others).some(a=>Math.hypot(a.g.position.x,a.g.position.z-16)<4.5);W.mdoors.forEach((d,i)=>{const tx=(i?1.5:-1.5)+(nearDoor?(i?2.6:-2.6):0);d.position.x+=(tx-d.position.x)*Math.min(1,dt*6)});
  // others
  for(const id in others){const a=others[id];const dx=a.tx-a.g.position.x,dz=a.tz-a.g.position.z,d=Math.hypot(dx,dz),mv=d>.05;if(mv){const k=Math.min(1,dt*5);a.g.position.x+=dx*k;a.g.position.z+=dz*k;a.g.rotation.y=Math.atan2(dx,dz)}animAv(a.g,mv,dt)}
  W.cashiers.forEach((c,i)=>{c.userData.b.rotation.z=Math.sin(t*1.5+i)*.03});
  // pet
  if(pet){petW-=dt;const pr=pet.root;if(petW<0){petW=2.5+Math.random()*3;if(Math.random()<.6)petT={x:pl.x+(Math.random()-.5)*2,z:pl.z+(Math.random()-.5)*2};else petT={x:-5+Math.random()*10,z:-3+Math.random()*6}}const dx=petT.x-pr.position.x,dz=petT.z-pr.position.z,d=Math.hypot(dx,dz);if(d>.2){const s=2*dt,nx=pr.position.x+dx/d*s,nz=pr.position.z+dz/d*s;if(!hit(nx,nz,.15)){pr.position.x=nx;pr.position.z=nz}else petW=0;pr.rotation.y=Math.atan2(dx,dz);pr.position.y=Math.abs(Math.sin(t*10))*.04}else pr.position.y=0;petJoy=Math.max(0,petJoy-dt*.6);pet.happyE.forEach(e=>e.visible=petJoy>0);pet.eyes.forEach(e=>e.visible=petJoy<=0);pet.tg.rotation.y=Math.sin(t*(petJoy?12:4))*.4}
  // ghost
  if(ghost){const p=ghostPos();if(p){ghost.position.copy(p);ghost.rotation.y=ghostR;const ok=Math.abs(p.x)<5.8&&Math.abs(p.z)<3.8;ghost.traverse(c=>{if(c.isMesh)c.material.color&&c.material.emissive&&c.material.emissive.set(ok?0x000000:0x880000)});ghost.userData.ok=ok}}
  // anim furniture
  furn.traverse(c=>{if(c.userData.fire){if(c.isMesh)c.scale.y=1+Math.sin(t*14+c.id)*.15;if(c.isLight)c.intensity=2.2+Math.sin(t*9)*.6}if(c.userData.blink!==undefined)c.material.color.setHSL(((t*.2+c.userData.blink*.13)%1),.9,.6);if(c.userData.fish!==undefined){c.position.x=Math.sin(t*.8+c.userData.fish*1.7)*.38}if(c.userData.tv)c.material.color.setHSL((t*.05)%1,.5,.55)});
  (W.anim.clouds||[]).forEach((c,i)=>{c.position.x+=dt*(.6+i%3*.2);if(c.position.x>100)c.position.x=-100});
  // held & fx
  if(held){heldT-=dt;held.position.y=-.2+Math.sin(t*20)*.01*(heldT<.8?1:0);if(heldT<.8)held.scale.setScalar(Math.max(.01,.28*heldT/.8));if(heldT<=0){cam.remove(held);held=null}}
  for(let i=fx.length-1;i>=0;i--){const s=fx[i],u=s.userData;u.t+=dt;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;s.position.z+=u.vz*dt;u.vy-=1.2*dt;s.material.opacity=Math.max(0,1-u.t/1.2);if(u.t>1.2){sc.remove(s);fx.splice(i,1)}}
  // cars
  for(const c of W.cars){let v=c.v;const ah=(pl.x-c.g.position.x)*c.dir;if(Math.abs(pl.z-c.lane)<1.7&&ah>0&&ah<8)v=0;for(const d of W.cars){if(d===c||d.lane!==c.lane)continue;const a2=(d.g.position.x-c.g.position.x)*c.dir;if(a2>0&&a2<6)v=0}c.cur=(c.cur??c.v)+(v-(c.cur??c.v))*Math.min(1,dt*(v?1.5:5));c.g.position.x+=c.dir*c.cur*dt;if(c.g.position.x>95)c.g.position.x=-95;if(c.g.position.x<-95)c.g.position.x=95;if(v==0&&ah>0&&ah<8&&Math.abs(pl.z-c.lane)<1.7&&!c.hk){c.hk=1;SFX.honk();o.onEvent&&o.onEvent('car');setTimeout(()=>c.hk=0,5000)}if(Math.abs(pl.x-c.g.position.x)<1.9&&Math.abs(pl.z-c.lane)<.95&&!pl.anim){pl.z=c.lane+(pl.z>c.lane?1:-1)}}
  // npcs
  for(const n of W.npcs){const g=n.g;if(!n.path.length){n.wait-=dt;animAv(g,false,dt);if(n.wait<0){const tx=W.npcPts[Math.random()*W.npcPts.length|0],za=27.5,zb=tx<1.5?46:38.5,tz=za+Math.random()*(zb-za);n.path=[[g.position.x,24],[tx,24],[tx,tz]];n.wait=1.5+Math.random()*4}continue}const [tx,tz]=n.path[0],dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz);if(d<.08){n.path.shift();continue}if(Math.hypot(pl.x-g.position.x-dx/d*.6,pl.z-g.position.z-dz/d*.6)<.6){animAv(g,false,dt);continue}const sp=Math.min(d,1.25*dt);g.position.x+=dx/d*sp;g.position.z+=dz/d*sp;g.rotation.y=Math.atan2(dx,dz);animAv(g,true,dt)}
  // blinking / cooking / arcade
  for(const b of W.blink){if(b.kind=='burner')b.m.material.color.setHex(W.cooking?(Math.sin(t*8)>0?0xff5a1f:0xff8a3a):0x8a3020);else if(b.kind=='arcade')b.m.material.color.setHSL((t*.15+b.m.id*.1)%1,.8,.55);else{const on=Math.sin(t*2.5+b.ph)>-.2;b.m.material.color.setHex(b.c);if(!on)b.m.material.color.multiplyScalar(.35)}}
  if(W.pan){W.pan.position.y=1.02+(W.cooking?Math.abs(Math.sin(t*14))*.02:0);if(W.cooking&&Math.random()<dt*6){const s=spr('💨',.25);s.position.set(5.5+(Math.random()-.5)*.2,1.1,.86);sc.add(s);steam.push({s,t:0})}}
  for(let i=steam.length-1;i>=0;i--){const q=steam[i];q.t+=dt;q.s.position.y+=dt*.5;q.s.material.opacity=1-q.t/1.5;if(q.t>1.5){sc.remove(q.s);steam.splice(i,1)}}
  // pond
  if(W.water)W.water.material.color.setHSL(.57,.62,.53+Math.sin(t*.8)*.02);
  for(const j of W.fishJ){j.t-=dt;if(j.t<0&&!j.s.visible){j.s.visible=true;j.k=0;const [px,pz,pr]=W.pond,a=Math.random()*6.28,d=Math.random()*(pr-1.2);j.x=px+Math.cos(a)*d;j.z=pz+Math.sin(a)*d;j.dx=Math.cos(a+1.57)}if(j.s.visible){j.k+=dt*1.4;j.s.position.set(j.x+j.dx*j.k,.1+Math.sin(j.k*Math.PI)*.9,j.z);j.s.material.rotation=-Math.cos(j.k*Math.PI)*.9*Math.sign(j.dx);if(j.k>=1){j.s.visible=false;j.t=4+Math.random()*10;if(Math.hypot(pl.x-j.x,pl.z-j.z)<14)noise(.25,.04,900)}}}
  if(fish){fish.t-=dt;fish.b.position.y=(fish.st=='bite'?.02:.12)+Math.sin(t*(fish.st=='bite'?30:3))*.025;if(fish.st=='wait'&&fish.t<0){fish.st='bite';fish.t=.95+Math.random()*.4;SFX.bite();o.onFish&&o.onFish({bite:true})}else if(fish.st=='bite'&&fish.t<0){stopFish();SFX.fail();o.onFish&&o.onFish({ok:false,why:'late'})}}
  // bubbles
  for(let i=bubbles.length-1;i>=0;i--){const q=bubbles[i];q.t-=dt;q.b.position.y=2.35+Math.max(0,.3-q.t)*0;if(q.t<.5)q.b.material.opacity=Math.max(0,q.t*2);if(q.t<0){q.a.g.remove(q.b);if(q.a.bub===q.b)q.a.bub=null;bubbles.splice(i,1)}}
  // snow
  if(snow){const P2=snow.geometry.attributes.position,a=P2.array;snow.visible=!inside();if(snow.visible){for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(1+((i*7)%10)/10);a[i]+=Math.sin(t+i)*dt*.2;if(a[i+1]<0)a[i+1]=18}P2.needsUpdate=true;snow.position.set(Math.round(pl.x/10)*10,0,Math.round(pl.z/10)*10)}}
  for(let i=fw.length-1;i>=0;i--){const f=fw[i];f.t+=dt;const a=f.m.geometry.attributes.position.array;for(let j=0;j<f.vel.length;j++){const v=f.vel[j];v[1]-=4*dt;v[0]*=1-dt;v[2]*=1-dt;a[j*3]+=v[0]*dt;a[j*3+1]+=v[1]*dt;a[j*3+2]+=v[2]*dt}f.m.geometry.attributes.position.needsUpdate=true;f.m.material.opacity=Math.max(0,1-f.t/2.2);if(f.t>2.2){sc.remove(f.m);f.m.geometry.dispose();fw.splice(i,1)}}
  for(const id in others){const a=others[id];if(a.dance>0){a.dance-=dt;a.g.userData.b.rotation.y+=dt*6;a.g.userData.b.position.y=Math.abs(Math.sin(t*8))*.15;if(a.dance<=0){a.g.userData.b.rotation.y=0;a.g.userData.b.position.y=0}}}
  clockT-=dt;if(clockT<0){clockT=30;W.drawClock&&W.drawClock()}
  ambient(dt);
  // focus
  focus=findFocus();o.onFocus&&o.onFocus(focus,ghost?{ok:ghost.userData.ok}:null);
  r.render(sc,cam)}
 loop();
 return{
  get pl(){return pl},get focus(){return focus},
  setItems,setBeds,setJoy(x,y,on){joy.x=x;joy.y=y;joy.on=on},
  sit(){pl.sit=true},
  startGhost,stopGhost,rotGhost(){ghostR+=Math.PI/2},ghostState(){if(!ghost)return null;const p=ghost.position;return{k:ghostK,x:p.x,z:p.z,r:ghostR,ok:ghost.userData.ok}},
  fireworks,
  jump(){if(!pl.jy&&!pl.sit&&!pl.swing&&!pl.anim){pl.vy=4.4;SFX.jump()}},
  sfx(n){SFX[n]&&SFX[n]()},setSound(v){sndOn=!!v;if(AC&&!v)AC.suspend();if(v){au()}},
  sit(seat){stand();if(seat){pl.px=pl.x;pl.pz=pl.z;pl.x=seat[0];pl.z=seat[1];if(seat[2]!=null)pl.yaw=seat[2]+Math.PI}pl.sit=true},
  swing(){stand();pl.px=pl.x;pl.pz=pl.z;pl.swing=true;swingT=0;pl.yaw=-Math.PI/2;pl.pitch=0},
  slide(){stand();pl.anim={t:0,dur:1.5,end:[-23.5,7.3],f:k=>k<.25?[-23.5,1.6+1.5*(k/.25),4.3-(k/.25)*.0]:[-23.5,3.1-(k-.25)/.75*2.0,4.3+(k-.25)/.75*2.7]};pl.yaw=Math.PI;setTimeout(()=>SFX.jump(),350);setTimeout(()=>noise(.8,.05,1200),400)},
  startFish,tug,get fishing(){return fish?fish.st:null},stopFish,
  cooking(v){W.cooking=v;if(v)SFX.cook()},
  emote(e){burst(e,6)},showOver,
  snap(){r.render(sc,cam);return r.domElement.toDataURL('image/jpeg',.92)},
  mapInfo(){return{x:pl.x,z:pl.z,yaw:pl.yaw,o:Object.values(others).map(a=>[a.g.position.x,a.g.position.z]),npc:W.npcs.map(n=>[n.g.position.x,n.g.position.z]),cars:W.cars.map(c=>[c.g.position.x,c.lane])}},
  teleport(x,z,yaw){stand();stopFish();pl.x=x;pl.z=z;if(yaw!=null)pl.yaw=yaw;pl.pitch=-.05},
  setSpeed(m){speedM=m},get dist(){return pl.dist||0},near(id,d=2.5){const a=others[id];return a?Math.hypot(a.g.position.x-pl.x,a.g.position.z-pl.z)<d:false},
  get where(){return inHouse()?'house':inMarket()?'market':inBank()?'bank':'out'},
  petJoy(){petJoy=1;if(pet)voice(pet.sp.v,'happy',.8,1.2)},
  eat(e){showHeld(e);SFX.eat();burst('❤️',5);setTimeout(()=>burst('✨',4),600)},
  setPartner(id,p,info){if(!p){if(others[id]){sc.remove(others[id].g);delete others[id]}return}if(others[id]&&(others[id].col!==(info.col||0x4aa8ff)||others[id].hair!==(info.hair||0x2a1a12))){sc.remove(others[id].g);delete others[id]}if(!others[id]){const g=avatarMesh(info.col||0x4aa8ff,info.hair||0x2a1a12,info.name||'💞');g.position.set(p.x,0,p.z);sc.add(g);others[id]={g,tx:p.x,tz:p.z,col:info.col||0x4aa8ff,hair:info.hair||0x2a1a12}}others[id].tx=p.x;others[id].tz=p.z},
  setWall(c){W.wallMeshes.forEach(m=>m.material=M(new T.Color(c).getHex()))},setFloor(c){W.fLiving.material=M(new T.Color(c).getHex())},
  noLock(v){W.noLock=v;if(v&&document.pointerLockElement)document.exitPointerLock()},
  dispose(){live=false;ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',kd);document.removeEventListener('mousemove',mm);if(document.pointerLockElement)document.exitPointerLock();r.dispose(),r.forceContextLoss();el.remove()}}}
