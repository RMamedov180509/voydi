import * as T from './three.module.min.js';
const grad=(()=>{const d=new Uint8Array([120,190,255]);const t=new T.DataTexture(d,3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const M=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o});
// ---------- deterministic 2D physics ----------
const DT=1/240;
function physStep(S){const B=S.balls;
 for(const b of B){if(b.in)continue;b.x+=b.vx*DT;b.z+=b.vz*DT;const sp=Math.hypot(b.vx,b.vz);if(sp>0){const ns=Math.max(0,sp-S.mu*DT)*(1-S.drag*DT);b.vx*=ns/sp;b.vz*=ns/sp;if(ns<.004){b.vx=b.vz=0}}}
 for(let i=0;i<B.length;i++){const a=B[i];if(a.in)continue;for(let j=i+1;j<B.length;j++){const c=B[j];if(c.in)continue;const dx=c.x-a.x,dz=c.z-a.z,d=Math.hypot(dx,dz),m=a.r+c.r;if(d<m&&d>1e-9){const nx=dx/d,nz=dz/d,ov=(m-d)/2;a.x-=nx*ov;a.z-=nz*ov;c.x+=nx*ov;c.z+=nz*ov;const rv=(c.vx-a.vx)*nx+(c.vz-a.vz)*nz;if(rv<0){const j2=-(1+S.e)*rv/2;a.vx-=j2*nx;a.vz-=j2*nz;c.vx+=j2*nx;c.vz+=j2*nz;S.hits=(S.hits||0)+1}}}}
 for(const b of B){if(b.in)continue;for(const [x0,z0,x1,z1] of S.walls){const dx=x1-x0,dz=z1-z0,L=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((b.x-x0)*dx+(b.z-z0)*dz)/L)),px=x0+t*dx,pz=z0+t*dz,ex=b.x-px,ez=b.z-pz,d=Math.hypot(ex,ez);if(d<b.r&&d>1e-9){const nx=ex/d,nz=ez/d;b.x=px+nx*b.r;b.z=pz+nz*b.r;const vn=b.vx*nx+b.vz*nz;if(vn<0){b.vx-=(1+S.we)*vn*nx;b.vz-=(1+S.we)*vn*nz;S.bump=(S.bump||0)+1}}}
  for(const c of S.circ||[]){const ex=b.x-c.x,ez=b.z-c.z,d=Math.hypot(ex,ez),m=b.r+c.r;if(d<m&&d>1e-9){const nx=ex/d,nz=ez/d;b.x=c.x+nx*m;b.z=c.z+nz*m;const vn=b.vx*nx+b.vz*nz;if(vn<0){b.vx-=(1+S.we)*vn*nx;b.vz-=(1+S.we)*vn*nz;S.bump=(S.bump||0)+1}}}
  for(const p of S.pockets||[]){const sp=Math.hypot(b.vx,b.vz);if(Math.hypot(b.x-p.x,b.z-p.z)<p.r&&(!p.slow||sp<p.slow)){b.in=true;b.vx=b.vz=0;b.x=p.x;b.z=p.z;S.sunk=(S.sunk||[]);S.sunk.push(b.id)}}}}
const moving=S=>S.balls.some(b=>!b.in&&(b.vx||b.vz));
const clone=o=>JSON.parse(JSON.stringify(o));
// ---------- audio ----------
let AC=null;const clack=(v=.5,f=2400)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,b=AC.createBuffer(1,AC.sampleRate*.04,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,8);const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;g.gain.value=Math.min(.6,v);s.connect(fl).connect(g).connect(AC.destination);s.start(t)}catch(e){}};
// ---------- shared scene ----------
function base(host){const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(host.clientWidth,host.clientHeight);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputColorSpace=T.SRGBColorSpace;host.appendChild(r.domElement);r.domElement.style.touchAction='none';
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,host.clientWidth/host.clientHeight,.05,100);sc.add(new T.HemisphereLight(0xffffff,0x806070,1.3));const dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(-2,6,3);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);Object.assign(dl.shadow.camera,{left:-4,right:4,top:4,bottom:-4});sc.add(dl);
 const ro=new ResizeObserver(()=>{r.setSize(host.clientWidth,host.clientHeight);cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix()});ro.observe(host);
 return{r,sc,cam,ro,dispose(){ro.disconnect();r.dispose(),r.forceContextLoss();r.domElement.remove()}}}
const ballTex=(col,num,stripe)=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle=stripe?'#fbfbf6':col;g.fillRect(0,0,256,128);if(stripe){g.fillStyle=col;g.fillRect(0,36,256,56)}if(num){for(const cx of[64,192]){g.fillStyle='#fff';g.beginPath();g.arc(cx,64,22,0,7);g.fill();g.fillStyle='#111';g.font='bold 26px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(num,cx,65)}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
// aim helper
function aimCtl(ctx,getBall,canShoot,shoot,maxP){const el=ctx.r.domElement,ray=new T.Raycaster(),ndc=new T.Vector2(),pl=new T.Plane(new T.Vector3(0,1,0),-.0);
 const at=(e)=>{const b=el.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(ndc,ctx.cam);const p=new T.Vector3();return ray.ray.intersectPlane(pl,p)?p:null};
 const line=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthTest:false}));line.rotation.x=-Math.PI/2;line.renderOrder=9;line.visible=false;ctx.sc.add(line);
 const cue=new T.Mesh(new T.CylinderGeometry(.012,.02,1.3,12),M(0xc99566));cue.visible=false;ctx.sc.add(cue);
 let st=null;const S={power:0,ang:0,active:false};
 el.addEventListener('pointerdown',e=>{if(!canShoot())return;const p=at(e);if(!p)return;st={p};S.active=true;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!st)return;const p=at(e),b=getBall();if(!p||!b)return;const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz);S.ang=Math.atan2(dz,dx);S.power=Math.min(1,Math.max(0,(d-.03)/.6));
  const L=.3+S.power*1.6;line.visible=true;line.scale.set(L,.012,1);line.position.set(b.x+Math.cos(S.ang)*L/2,.003,b.z+Math.sin(S.ang)*L/2);line.rotation.z=-S.ang;
  cue.visible=true;const back=.06+S.power*.3+.65;cue.position.set(b.x-Math.cos(S.ang)*back,.06,b.z-Math.sin(S.ang)*back);cue.rotation.set(0,0,0);cue.rotation.z=Math.PI/2;cue.rotation.y=-S.ang;cue.rotateZ(-.06)});
 const up=()=>{if(!st)return;st=null;S.active=false;line.visible=false;cue.visible=false;if(S.power>.04)shoot(S.ang,S.power*maxP);S.power=0};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);return S}
// ================= POOL =================
const PCOL=['#f2c200','#1f5fd1','#d61f2a','#6a2a9a','#f07a12','#1a8a3a','#7a1f1f','#111111'];
export function newPool(){const balls=[{id:0,x:-.64,z:0,vx:0,vz:0,r:.045,in:false}];let id=1;const order=[1,9,2,10,8,3,11,4,12,5,13,6,14,7,15];let k=0;for(let row=0;row<5;row++)for(let i=0;i<=row;i++){balls.push({id:order[k++],x:.55+row*.079,z:(i-row/2)*.0915,vx:0,vz:0,r:.045,in:false})}return{balls,score:[0,0],turn:0,n:0,over:false,msg:''}}
const POOLW=(()=>{const X=1.27,Z=.635,g=.1,gm=.07;return[[-X+g,-Z,-gm,-Z],[gm,-Z,X-g,-Z],[-X+g,Z,-gm,Z],[gm,Z,X-g,Z],[-X,-Z+g,-X,Z-g],[X,-Z+g,X,Z-g],[-X+g,-Z,-X+g-.05,-Z-.08],[-gm,-Z,-gm+.02,-Z-.08],[gm,-Z,gm-.02,-Z-.08],[X-g,-Z,X-g+.05,-Z-.08],[-X+g,Z,-X+g-.05,Z+.08],[-gm,Z,-gm+.02,Z+.08],[gm,Z,gm-.02,Z+.08],[X-g,Z,X-g+.05,Z+.08],[-X,-Z+g,-X-.08,-Z+g-.05],[-X,Z-g,-X-.08,Z-g+.05],[X,-Z+g,X+.08,-Z+g-.05],[X,Z-g,X+.08,Z-g+.05]]})();
const POOLP=[{x:-1.3,z:-.665,r:.085},{x:0,z:-.69,r:.075},{x:1.3,z:-.665,r:.085},{x:-1.3,z:.665,r:.085},{x:0,z:.69,r:.075},{x:1.3,z:.665,r:.085}];
export function mountPool(host,api){const C=base(host),{sc,cam,r}=C;const frame=()=>{if(cam.aspect<1){cam.up.set(-1,0,0);cam.position.set(.25,4.3/Math.max(.55,cam.aspect*1.4),0);cam.lookAt(0,0,0)}else{cam.up.set(0,1,0);const k=Math.max(1,1.75/cam.aspect);cam.position.set(0,2.55*k,1.55*k);cam.lookAt(0,0,.05)}};frame();new ResizeObserver(()=>setTimeout(frame,30)).observe(host);
 const felt=new T.Mesh(new T.PlaneGeometry(2.7,1.42),M(0x1f8a5a));felt.rotation.x=-Math.PI/2;felt.receiveShadow=true;sc.add(felt);
 const wood=M(0x6b3a1f);for(const [w,d,x,z] of[[2.9,.12,0,-.77],[2.9,.12,0,.77],[.12,1.66,-1.39,0],[.12,1.66,1.39,0]]){const m=new T.Mesh(new T.BoxGeometry(w,.1,d),wood);m.position.set(x,.05,z);m.castShadow=true;sc.add(m)}
 const cush=M(0x166b45);for(const [x0,z0,x1,z1] of POOLW.slice(0,6)){const len=Math.hypot(x1-x0,z1-z0),m=new T.Mesh(new T.BoxGeometry(len,.05,.05),cush);m.position.set((x0+x1)/2+(z0==z1?0:Math.sign(x0)*.025),.025,(z0+z1)/2+(z0==z1?Math.sign(z0)*.025:0));m.rotation.y=-Math.atan2(z1-z0,x1-x0);sc.add(m)}
 for(const p of POOLP){const h=new T.Mesh(new T.CircleGeometry(p.r,24),new T.MeshBasicMaterial({color:0x050505}));h.rotation.x=-Math.PI/2;h.position.set(p.x,.002,p.z);sc.add(h)}
 const floor=new T.Mesh(new T.PlaneGeometry(8,6),M(0x3a2030));floor.rotation.x=-Math.PI/2;floor.position.y=-.45;sc.add(floor);
 const meshes={};const mk=b=>{let mat;if(b.id==0)mat=new T.MeshStandardMaterial({color:0xfdfdf8,roughness:.25});else{const n=b.id,st=n>8;mat=new T.MeshStandardMaterial({map:ballTex(PCOL[(n-1)%8],String(n),st),roughness:.25})}const m=new T.Mesh(new T.SphereGeometry(b.r,32,24),mat);m.castShadow=true;sc.add(m);meshes[b.id]=m};
 let S=null,sim=null,lastN=-1,live=true;
 const set=st=>{for(const b of st.balls){if(!meshes[b.id])mk(b);const m=meshes[b.id];m.visible=!b.in;m.position.set(b.x,b.r,b.z)}};
 const canShoot=()=>!sim&&S&&!S.over&&api.myTurn(S);
 const aim=aimCtl(C,()=>S&&S.balls.find(b=>b.id==0),canShoot,(ang,pw)=>{const st=clone(S);const cb=st.balls.find(b=>b.id==0);cb.vx=Math.cos(ang)*pw;cb.vz=Math.sin(ang)*pw;st.n++;runSim(st,{a:ang,p:pw,by:st.turn,n:st.n},true);clack(.5,3000)},4.6);
 function runSim(st,shot,mine){sim={S:{...st,walls:POOLW,pockets:POOLP,mu:.42,drag:.25,e:.95,we:.72,sunk:[],hits:0,bump:0},shot,mine,acc:0}}
 function finish(){if(!sim.mine&&sim.target){const tg=sim.target;sim=null;S=clone(tg);set(S);lastN=S.n;api.onState(S,null);return}const s=sim.S,sunk=s.sunk,me=s.turn;let foul=sunk.includes(0),pts=sunk.filter(i=>i).length;const st={balls:s.balls.map(b=>({id:b.id,x:+b.x.toFixed(5),z:+b.z.toFixed(5),vx:0,vz:0,r:b.r,in:b.in})),score:s.score.slice(),turn:s.turn,n:s.n,over:false};
  st.score[me]+=pts-(foul?1:0);if(foul){const cb=st.balls.find(b=>b.id==0);cb.in=false;cb.x=-.64;cb.z=0;for(const b of st.balls)if(b.id&&!b.in&&Math.hypot(b.x-cb.x,b.z-cb.z)<.1)cb.z+=.12}
  const left=st.balls.filter(b=>b.id&&!b.in).length;st.msg=foul?'Фол: биток в лузе (−1)':pts?`Забито: ${pts} 🎉 — бей ещё`:'Мимо — ход переходит';if(!pts||foul)st.turn=1-st.turn;if(!left){st.over=true;st.msg=st.score[0]==st.score[1]?'Ничья!':`Победа: ${api.names[st.score[0]>st.score[1]?0:1]} 🏆`}
  const mine=sim.mine,shot=sim.shot;sim=null;S=st;set(S);lastN=S.n;api.onState(S,mine?shot:null)}
 const loop=()=>{if(!live)return;requestAnimationFrame(loop);if(sim){let n=0;const h0=sim.S.hits,b0=sim.S.bump;while(n<14&&moving(sim.S)){physStep(sim.S);n++}if(sim.S.hits>h0)clack(.35,2600);if(sim.S.bump>b0)clack(.15,900);for(const b of sim.S.balls){const m=meshes[b.id];if(!m)continue;m.visible=!b.in;const ox=m.position.x,oz=m.position.z;m.position.set(b.x,b.r,b.z);const dx=b.x-ox,dz=b.z-oz,d=Math.hypot(dx,dz);if(d>1e-6){m.rotateOnWorldAxis(new T.Vector3(dz/d,0,-dx/d),d/b.r)}}if(!moving(sim.S))finish()}r.render(sc,cam)};loop();
 return{setState(st,shot){if(shot&&shot.n>lastN&&S&&!sim){const pre=clone(S);const cb=pre.balls.find(b=>b.id==0);cb.vx=Math.cos(shot.a)*shot.p;cb.vz=Math.sin(shot.a)*shot.p;pre.n=shot.n;pre.turn=shot.by;runSim(pre,shot,false);sim.target=st;clack(.5,3000);return}if(!sim){S=clone(st);lastN=S.n;set(S)}},get state(){return S},dispose(){live=false;C.dispose()}}}
// ================= MINI GOLF =================
const box=(pts)=>{const w=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];w.push([a[0],a[1],b[0],b[1]])}return w};
export const HOLES=[
 {n:'Прямая дорожка',poly:[[-.4,-2],[.4,-2],[.4,2],[-.4,2]],tee:[0,1.6],hole:[0,-1.6],circ:[],par:2},
 {n:'Поворот',poly:[[-.4,-2],[1.6,-2],[1.6,-1.2],[.4,-1.2],[.4,2],[-.4,2]],tee:[0,1.6],hole:[1.25,-1.6],circ:[],par:3},
 {n:'Грибочки',poly:[[-.8,-2],[.8,-2],[.8,2],[-.8,2]],tee:[0,1.6],hole:[0,-1.6],circ:[{x:-.3,z:.3,r:.16},{x:.3,z:-.2,r:.16},{x:0,z:-.9,r:.14},{x:-.45,z:-.6,r:.1},{x:.45,z:.8,r:.1}],par:3},
 {n:'Змейка',poly:[[-1.2,-2],[1.2,-2],[1.2,2],[-1.2,2]],walls:[[-1.2,.9,.6,.9],[-.6,-.2,1.2,-.2],[-1.2,-1.2,.6,-1.2]],tee:[-.8,1.6],hole:[-.8,-1.6],circ:[],par:4},
 {n:'Сердечко',poly:[[0,-2],[1.3,-.8],[1.3,.8],[.7,1.6],[0,1.1],[-.7,1.6],[-1.3,.8],[-1.3,-.8]],tee:[-.7,1.1],hole:[0,-1.45],circ:[{x:0,z:.2,r:.22}],par:3}];
export function newGolf(){return{h:0,turn:0,pos:null,strokes:[[],[]],cur:0,n:0,over:false,msg:''}}
export function mountGolf(host,api){const C=base(host),{sc,cam,r}=C;let S=null,sim=null,lastN=-1,live=true,holeG=null,hi=-1;
 const ball=new T.Mesh(new T.SphereGeometry(.05,32,24),new T.MeshStandardMaterial({color:0xffffff,roughness:.3}));ball.castShadow=true;sc.add(ball);
 const bg=new T.Mesh(new T.PlaneGeometry(14,14),M(0x5aa84a));bg.rotation.x=-Math.PI/2;bg.position.y=-.06;sc.add(bg);
 const flag=new T.Group();flag.add(new T.Mesh(new T.CylinderGeometry(.008,.008,.6,8),M(0xffffff)));const fl=new T.Mesh(new T.PlaneGeometry(.22,.14),new T.MeshBasicMaterial({color:0xff3b5c,side:T.DoubleSide}));fl.position.set(.11,.23,0);flag.add(fl);flag.children[0].position.y=.3;sc.add(flag);
 const buildHole=h=>{if(holeG){sc.remove(holeG)}holeG=new T.Group();const H=HOLES[h];const sh=new T.Shape();H.poly.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new T.Mesh(new T.ShapeGeometry(sh),M(0x7fd36a));g.rotation.x=-Math.PI/2;g.receiveShadow=true;holeG.add(g);
  const wm=M(0xc99566);for(const [x0,z0,x1,z1] of [...box(H.poly),...(H.walls||[])]){const len=Math.hypot(x1-x0,z1-z0),m=new T.Mesh(new T.BoxGeometry(len+.06,.1,.06),wm);m.position.set((x0+x1)/2,.05,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.castShadow=true;holeG.add(m)}
  for(const c of H.circ){const m=new T.Mesh(new T.CylinderGeometry(c.r,c.r,.14,32),M(0xff6fa5));m.position.set(c.x,.07,c.z);m.castShadow=true;holeG.add(m);const top=new T.Mesh(new T.SphereGeometry(c.r*1.15,24,12,0,Math.PI*2,0,Math.PI/2),M(0xffffff));top.position.set(c.x,.14,c.z);top.scale.y=.6;holeG.add(top)}
  const hc=new T.Mesh(new T.CircleGeometry(.075,32),new T.MeshBasicMaterial({color:0x111111}));hc.rotation.x=-Math.PI/2;hc.position.set(H.hole[0],.003,H.hole[1]);holeG.add(hc);const tee=new T.Mesh(new T.CircleGeometry(.09,24),new T.MeshBasicMaterial({color:0x4aa8ff}));tee.rotation.x=-Math.PI/2;tee.position.set(H.tee[0],.002,H.tee[1]);holeG.add(tee);sc.add(holeG);flag.position.set(H.hole[0],0,H.hole[1]);
  const xs=H.poly.map(p=>p[0]),zs=H.poly.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),d=Math.max(...zs)-Math.min(...zs),cx=(Math.max(...xs)+Math.min(...xs))/2,cz=(Math.max(...zs)+Math.min(...zs))/2;const sz=Math.max(d,w*cam.aspect**-1)*1.15;cam.position.set(cx,sz*1.05+1.2,cz+sz*.55+.6);cam.lookAt(cx,0,cz-.1)};
 const setBall=st=>{const H=HOLES[st.h];const p=st.pos||{x:H.tee[0],z:H.tee[1]};ball.position.set(p.x,.05,p.z);ball.visible=!st.over};
 const set=st=>{if(st.h!==hi&&!st.over){hi=st.h;buildHole(st.h)}setBall(st)};
 const canShoot=()=>!sim&&S&&!S.over&&api.myTurn(S);
 aimCtl(C,()=>({x:ball.position.x,z:ball.position.z}),canShoot,(ang,pw)=>{const st=clone(S);st.n++;run(st,{a:ang,p:pw,by:st.turn,n:st.n},true);clack(.4,1800)},3.2);
 function run(st,shot,mine){const H=HOLES[st.h],p=st.pos||{x:H.tee[0],z:H.tee[1]};sim={S:{...st,balls:[{id:0,x:p.x,z:p.z,vx:Math.cos(shot.a)*shot.p,vz:Math.sin(shot.a)*shot.p,r:.05,in:false}],walls:[...box(H.poly),...(H.walls||[])],circ:H.circ,pockets:[{x:H.hole[0],z:H.hole[1],r:.065,slow:1.05}],mu:.9,drag:.35,e:.9,we:.75,sunk:[]},shot,mine}}
 function finish(){if(!sim.mine&&sim.target){const tg=sim.target;sim=null;S=clone(tg);set(S);lastN=S.n;api.onState(S,null);return}const s=sim.S,b=s.balls[0],st={h:s.h,turn:s.turn,pos:{x:+b.x.toFixed(5),z:+b.z.toFixed(5)},strokes:s.strokes.map(a=>a.slice()),cur:s.cur+1,n:s.n,over:false,msg:''};const H=HOLES[st.h];
  const done=b.in||st.cur>=8;if(done){st.strokes[st.turn][st.h]=st.cur;st.msg=b.in?(st.cur==1?'⛳ Ace! С одного удара!':`В лунке за ${st.cur} ${st.cur<5?'удара':'ударов'}${st.cur<=H.par?' 👏':''}`):'Лимит 8 ударов';clack(.6,800);
   st.cur=0;st.pos=null;if(st.turn==0)st.turn=1;else{st.turn=0;st.h++}if(st.h>=HOLES.length){st.over=true;const t=st.strokes.map(a=>a.reduce((x,y)=>x+y,0));st.msg=t[0]==t[1]?`Ничья! ${t[0]}:${t[1]}`:`Победа: ${api.names[t[0]<t[1]?0:1]} 🏆 (${t[0]}:${t[1]} ударов)`}}
  const mine=sim.mine,shot=sim.shot;sim=null;S=st;set(S);lastN=S.n;api.onState(S,mine?shot:null)}
 const loop=()=>{if(!live)return;requestAnimationFrame(loop);const t=performance.now()/1000;fl.rotation.y=Math.sin(t*3)*.3;if(sim){let n=0;const b0=sim.S.bump;while(n<14&&moving(sim.S)){physStep(sim.S);n++}if(sim.S.bump>b0)clack(.2,1200);const b=sim.S.balls[0];const ox=ball.position.x,oz=ball.position.z;ball.position.set(b.x,b.in?-.02:.05,b.z);const dx=b.x-ox,dz=b.z-oz,d=Math.hypot(dx,dz);if(d>1e-6)ball.rotateOnWorldAxis(new T.Vector3(dz/d,0,-dx/d),d/.05);if(!moving(sim.S))finish()}r.render(sc,cam)};loop();
 return{setState(st,shot){if(shot&&shot.n>lastN&&S&&!sim){const pre=clone(S);pre.n=shot.n;run(pre,shot,false);sim.target=st;return}if(!sim){S=clone(st);lastN=S.n;set(S)}},get state(){return S},dispose(){live=false;C.dispose()}}}
