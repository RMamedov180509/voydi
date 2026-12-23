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
export const FOOD=[['apple','Яблоко','🍎',4,10,1],['banana','Банан','🍌',4,10,1],['grapes','Виноград','🍇',7,12,2],['watermelon','Арбуз','🍉',15,25,4],['bread','Хлеб','🍞',5,18,0],['croissant','Круассан','🥐',8,15,3],['cheese','Сыр','🧀',12,20,1],['milk','Молоко','🥛',6,10,1],['juice','Сок','🧃',6,8,2],['coffee','Кофе','☕',7,4,4],['pizza','Пицца','🍕',18,40,6],['burger','Бургер','🍔',16,38,5],['sushi','Суши','🍣',22,30,6],['pasta','Паста','🍝',14,35,4],['salad','Салат','🥗',10,22,2],['icecream','Мороженое','🍦',7,8,7],['cake','Торт','🎂',30,35,10],['donut','Пончик','🍩',6,12,5],['chocolate','Шоколадка','🍫',5,10,6],['popcorn','Попкорн','🍿',6,12,5],['strawberry','Клубника','🍓',8,8,4],['carrot','Морковь','🥕',3,8,0],['tomato','Помидор','🍅',3,8,0],['pumpkin','Тыква','🎃',12,20,2],['sunflower','Семечки','🌻',4,6,1],['corn','Кукуруза','🌽',5,12,1]];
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
 W.beds=[];for(let i=0;i<6;i++){const x=-13.5+(i%2)*3,z=-4+Math.floor(i/2)*3;const g=new T.Group();g.add(P(box(2.2,.25,1.6,0x8a5a3a),0,.12,0),P(box(2,.05,1.4,0x5a3a22),0,.26,0));g.position.set(x,0,z);sc.add(g);const plants=new T.Group();plants.position.y=.28;g.add(plants);W.beds.push({g,plants,x,z,i});I.push({kind:'bed',i,pos:new T.Vector3(x,.4,z),r:1.4,obj:g})}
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
 for(const [x,z] of[[-19,22],[-15.5,22.5],[-12,22],[-19,26],[-15.5,26.5]]){const t=new T.Group();t.add(P(cyl(.6,.6,.05,0xffffff),0,.75,0),P(cyl(.06,.06,.75,0x9a9aa8),0,.37,0));for(let k=0;k<2;k++){const c=P(cyl(.22,.22,.45,0xff5c7a),Math.cos(k*Math.PI)*.95,.22,Math.sin(k*Math.PI)*.95);t.add(c)}t.position.set(x,0,z);MK.add(t);solid(x-.6,z-.6,x+.6,z+.6);I.push({kind:'sit',pos:new T.Vector3(x+.95,.8,z),r:1.4,obj:t})}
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
 buildWorld(sc,W);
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
 const kd=e=>{if(/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName))return;const k=e.key.toLowerCase();keys[k]=e.type=='keydown';if(e.type=='keydown'){if(k=='e'||k=='у')o.onKey&&o.onKey('use');if(k=='r'||k=='к')o.onKey&&o.onKey('rot');if(k=='q'||k=='й')o.onKey&&o.onKey('bag')}};addEventListener('keydown',kd);addEventListener('keyup',kd);
 const hit=(x,z,rad=.3)=>{for(const [a,b,c,d] of W.col)if(x>a-rad&&x<c+rad&&z>b-rad&&z<d+rad)return true;for(const [fx,fz,fr] of furnCol())if(Math.hypot(x-fx,z-fz)<rad+fr)return true;return false};
 // ---------- ray / focus ----------
 const ray=new T.Raycaster(),ctr=new T.Vector2(0,0);let focus=null;
 const findFocus=()=>{ray.setFromCamera(ctr,cam);ray.far=4;let best=null,bd=9;const pp=new T.Vector3(pl.x,1,pl.z);for(const it of W.inter){const d=pp.distanceTo(it.pos);if(d>it.r+.6)continue;const hs=ray.intersectObject(it.obj,true);if(hs.length&&hs[0].distance<bd){bd=hs[0].distance;best=it}}
  if(!best){for(const it of W.inter){const d=Math.hypot(pl.x-it.pos.x,pl.z-it.pos.z);if(d<it.r*.75){const to=new T.Vector2(it.pos.x-pl.x,it.pos.z-pl.z).normalize(),fw=new T.Vector2(-Math.sin(pl.yaw),-Math.cos(pl.yaw));if(to.dot(fw)>.6&&d<bd){bd=d;best=it}}}}
  if(!best&&!ghost){const hs=ray.intersectObjects(furn.children,true);if(hs.length&&hs[0].distance<3.2){let g=hs[0].object;while(g.parent&&g.parent!==furn)g=g.parent;best={kind:'placed',idx:g.userData.idx}}}
  return best};
 // ---------- placement ghost ----------
 let ghost=null,ghostK=null,ghostR=0;const gp=new T.Plane(new T.Vector3(0,1,0),0);
 const startGhost=k=>{stopGhost();ghostK=k;ghostR=0;ghost=FB[k]();ghost.traverse(c=>{if(c.isMesh){c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.55}});sc.add(ghost)};
 const stopGhost=()=>{if(ghost){sc.remove(ghost);ghost=null;ghostK=null}};
 const ghostPos=()=>{ray.setFromCamera(ctr,cam);ray.far=7;const p=new T.Vector3();if(!ray.ray.intersectPlane(gp,p))return null;const d=Math.hypot(p.x-pl.x,p.z-pl.z);if(d>5){p.x=pl.x+(p.x-pl.x)/d*5;p.z=pl.z+(p.z-pl.z)/d*5}p.x=Math.round(p.x*4)/4;p.z=Math.round(p.z*4)/4;return p};
 // ---------- eat fx ----------
 let held=null,heldT=0;const showHeld=(e,d=1.4)=>{if(held)cam.remove(held);held=spr(e,.28);held.position.set(.18,-.2,-.5);cam.add(held);heldT=d};sc.add(cam);
 const fx=[];const burst=(e,n=6)=>{for(let i=0;i<n;i++){const s=spr(e,.15);const d=new T.Vector3(-Math.sin(pl.yaw),0,-Math.cos(pl.yaw));s.position.set(pl.x+d.x*.6,pl.eye-.2,pl.z+d.z*.6);s.userData={vx:(Math.random()-.5)*.8,vy:.8+Math.random()*.6,vz:(Math.random()-.5)*.8,t:0};sc.add(s);fx.push(s)}};
 // ---------- loop ----------
 let live=true,lt=performance.now(),t0=lt,lastSend=0,bob=0;
 const ro=new ResizeObserver(()=>{r.setSize(host.clientWidth,host.clientHeight);cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix()});ro.observe(host);
 const animAv=(a,mv,dt)=>{const u=a.userData;u.walk+=mv?dt*9:0;const s=mv?Math.sin(u.walk):0;u.legs[0].rotation.x=s*.6;u.legs[1].rotation.x=-s*.6;u.arms[0].rotation.x=-s*.5;u.arms[1].rotation.x=s*.5};
 function loop(){if(!live)return;requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-lt)/1000),t=(now-t0)/1000;lt=now;
  let mx=0,mz=0;const f=new T.Vector2(-Math.sin(pl.yaw),-Math.cos(pl.yaw)),rt=new T.Vector2(Math.cos(pl.yaw),-Math.sin(pl.yaw));
  const K=k=>keys[k];if(K('w')||K('ц')||K('arrowup')){mx+=f.x;mz+=f.y}if(K('s')||K('ы')||K('arrowdown')){mx-=f.x;mz-=f.y}if(K('a')||K('ф')||K('arrowleft')){mx-=rt.x;mz-=rt.y}if(K('d')||K('в')||K('arrowright')){mx+=rt.x;mz+=rt.y}
  if(joy.on){mx+=f.x*-joy.y+rt.x*joy.x;mz+=f.y*-joy.y+rt.y*joy.x}
  const run=K('shift')?1.7:1;let moving=false;if((mx||mz)&&!pl.sit){const l=Math.max(1,Math.hypot(mx,mz)),sp=3.4*run*dt;const nx=pl.x+mx/l*sp,nz=pl.z+mz/l*sp;if(!hit(nx,nz)){pl.x=nx;pl.z=nz;moving=true}else if(!hit(nx,pl.z)){pl.x=nx;moving=true}else if(!hit(pl.x,nz)){pl.z=nz;moving=true}}
  if((mx||mz)&&pl.sit){pl.sit=false}
  bob+=moving?dt*9*run:0;const eye=pl.sit?1.05:pl.eye+(moving?Math.sin(bob)*.035:0);
  cam.position.set(pl.x,eye,pl.z);cam.rotation.set(0,0,0,'YXZ');cam.rotation.order='YXZ';cam.rotation.y=pl.yaw;cam.rotation.x=pl.pitch;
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
  // focus
  focus=findFocus();o.onFocus&&o.onFocus(focus,ghost?{ok:ghost.userData.ok}:null);
  r.render(sc,cam)}
 loop();
 return{
  get pl(){return pl},get focus(){return focus},
  setItems,setBeds,setJoy(x,y,on){joy.x=x;joy.y=y;joy.on=on},
  sit(){pl.sit=true},
  startGhost,stopGhost,rotGhost(){ghostR+=Math.PI/2},ghostState(){if(!ghost)return null;const p=ghost.position;return{k:ghostK,x:p.x,z:p.z,r:ghostR,ok:ghost.userData.ok}},
  petJoy(){petJoy=1;if(pet)voice(pet.sp.v,'happy',.8,1.2)},
  eat(e){showHeld(e);burst('❤️',5);setTimeout(()=>burst('✨',4),600)},
  setPartner(id,p,info){if(!p){if(others[id]){sc.remove(others[id].g);delete others[id]}return}if(!others[id]){const g=avatarMesh(info.col||0x4aa8ff,info.hair||0x2a1a12,info.name||'💞');g.position.set(p.x,0,p.z);sc.add(g);others[id]={g,tx:p.x,tz:p.z}}others[id].tx=p.x;others[id].tz=p.z},
  setWall(c){W.wallMeshes.forEach(m=>m.material=M(new T.Color(c).getHex()))},setFloor(c){W.fLiving.material=M(new T.Color(c).getHex())},
  noLock(v){W.noLock=v;if(v&&document.pointerLockElement)document.exitPointerLock()},
  dispose(){live=false;ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',kd);document.removeEventListener('mousemove',mm);if(document.pointerLockElement)document.exitPointerLock();r.dispose(),r.forceContextLoss();el.remove()}}}
