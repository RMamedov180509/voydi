import * as T from './three.module.min.js';
// ---------- species ----------
// ears: cat dog bunny round bear mouse none tuft fox pig cow sheep elephant koala
// extra: tailType, beak, horn, wings, shell, spikes, mask, stripes, spots, wool, trunk, frog, mane, upright, snout, flippers
export const SPECIES=[
 {id:'cat',n:'Котёнок',e:'🐱',c:[0xf6a85b,0xfff1e0,0xe07b39],ears:'cat',tail:'long',stripes:1,v:'meow',food:[['🐟','Рыбка'],['🥛','Молочко'],['🍗','Курочка'],['🧀','Сыр']]},
 {id:'dog',n:'Щенок',e:'🐶',c:[0xd9a066,0xfff4e6,0x8a5a2b],ears:'dog',tail:'short',snout:1,v:'woof',food:[['🦴','Косточка'],['🍖','Мясо'],['🥩','Стейк'],['🥕','Морковка']]},
 {id:'bunny',n:'Зайка',e:'🐰',c:[0xf3eef2,0xffffff,0xffb6c8],ears:'bunny',tail:'puff',v:'squeak',food:[['🥕','Морковка'],['🥬','Капуста'],['🍎','Яблоко'],['🍓','Клубника']]},
 {id:'hamster',n:'Хомяк',e:'🐹',c:[0xf2b46a,0xfff3dd,0xd98b3a],ears:'round',tail:'none',cheeks:1,v:'squeak',food:[['🌻','Семечки'],['🥜','Орешки'],['🌽','Кукуруза'],['🫐','Черника']]},
 {id:'panda',n:'Панда',e:'🐼',c:[0xffffff,0xffffff,0x222222],ears:'bear',tail:'puff',mask:1,limbs:0x222222,v:'bear',food:[['🎋','Бамбук'],['🍎','Яблоко'],['🍠','Батат'],['🍯','Мёд']]},
 {id:'fox',n:'Лисёнок',e:'🦊',c:[0xf07a2e,0xffffff,0x3a2a22],ears:'fox',tail:'fox',snout:1,v:'yip',food:[['🍗','Курочка'],['🫐','Ягоды'],['🐟','Рыбка'],['🥚','Яйцо']]},
 {id:'bear',n:'Мишка',e:'🐻',c:[0xa86b3c,0xe8c39a,0x6b4224],ears:'bear',tail:'puff',snout:1,v:'bear',food:[['🍯','Мёд'],['🐟','Рыба'],['🫐','Малина'],['🍎','Яблоко']]},
 {id:'penguin',n:'Пингвин',e:'🐧',c:[0x2b3244,0xffffff,0xffa62b],ears:'none',tail:'none',beak:1,upright:1,flippers:1,v:'chirp',food:[['🐟','Рыбка'],['🦐','Креветка'],['🦑','Кальмар'],['🧊','Лёд']]},
 {id:'owl',n:'Совёнок',e:'🦉',c:[0x9a6a45,0xf2dfc2,0xffb02e],ears:'tuft',tail:'none',beak:1,upright:1,wings:1,bigeyes:1,v:'hoot',food:[['🐭','Мышка'],['🐛','Червячок'],['🦗','Сверчок'],['🍓','Ягода']]},
 {id:'duck',n:'Утёнок',e:'🐥',c:[0xffd93b,0xfff2a8,0xff8a1f],ears:'none',tail:'none',beak:'duck',upright:1,wings:1,v:'quack',food:[['🍞','Хлебушек'],['🌾','Зёрна'],['🐛','Червячок'],['🥬','Салат']]},
 {id:'frog',n:'Лягушонок',e:'🐸',c:[0x6fcf5a,0xd7f5b8,0x2f8f3a],ears:'none',tail:'none',frog:1,v:'ribbit',food:[['🪰','Мушка'],['🦟','Комарик'],['🐛','Гусеница'],['🦗','Кузнечик']]},
 {id:'turtle',n:'Черепашка',e:'🐢',c:[0x8fd16a,0xe6f5c9,0x4a7a2c],ears:'none',tail:'short',shell:0x8a5a2b,v:'tiny',food:[['🥬','Салат'],['🍓','Клубника'],['🥒','Огурчик'],['🌸','Цветок']]},
 {id:'unicorn',n:'Единорожка',e:'🦄',c:[0xffffff,0xfff4fb,0xff9ad5],ears:'cat',tail:'mane',horn:1,mane:1,snout:1,v:'neigh',food:[['🌈','Радуга'],['🍭','Леденец'],['🍎','Яблоко'],['🌸','Цветы']]},
 {id:'dragon',n:'Дракончик',e:'🐲',c:[0x6fb7ff,0xd8ecff,0x3a6fd8],ears:'horns',tail:'long',wings:'dragon',spikes:'back',v:'roar',food:[['🌶️','Перчик'],['🍖','Мясо'],['🔥','Угольки'],['🍗','Курочка']]},
 {id:'pig',n:'Свинка',e:'🐷',c:[0xffb3c6,0xffd6e2,0xff8fae],ears:'pig',tail:'curl',pigsnout:1,v:'oink',food:[['🍎','Яблоко'],['🌽','Кукуруза'],['🥔','Картошка'],['🍉','Арбуз']]},
 {id:'cow',n:'Бурёнка',e:'🐮',c:[0xffffff,0xffffff,0x2a2a2a],ears:'cow',tail:'short',spots:1,snout:'cow',hornsSmall:1,v:'moo',food:[['🌾','Сено'],['🌿','Травка'],['🍏','Яблоко'],['🧂','Соль']]},
 {id:'sheep',n:'Овечка',e:'🐑',c:[0xfafafa,0xffffff,0x4a3a3a],ears:'dog',tail:'puff',wool:1,v:'baa',food:[['🌿','Травка'],['🌾','Сено'],['🍀','Клевер'],['🥕','Морковка']]},
 {id:'monkey',n:'Обезьянка',e:'🐵',c:[0x9a6a45,0xf2d2b0,0x6b4224],ears:'round',tail:'long',face:1,v:'chitter',food:[['🍌','Банан'],['🥭','Манго'],['🍊','Апельсин'],['🥥','Кокос']]},
 {id:'koala',n:'Коала',e:'🐨',c:[0xa9adb5,0xe9eaee,0x3a3a40],ears:'koala',tail:'none',bignose:1,v:'grunt',food:[['🌿','Эвкалипт'],['🍃','Листики'],['🌱','Росток'],['💧','Роса']]},
 {id:'tiger',n:'Тигрёнок',e:'🐯',c:[0xf59a2e,0xfff3e0,0x2a1a10],ears:'round',tail:'long',stripes:2,snout:1,v:'roar',food:[['🥩','Мясо'],['🍗','Курочка'],['🐟','Рыба'],['🦴','Косточка']]},
 {id:'elephant',n:'Слонёнок',e:'🐘',c:[0xa7b4c6,0xd5dde8,0x8090a8],ears:'elephant',tail:'short',trunk:1,v:'trumpet',food:[['🥜','Арахис'],['🍉','Арбуз'],['🍌','Банан'],['🎃','Тыква']]},
 {id:'hedgehog',n:'Ёжик',e:'🦔',c:[0xc89a6a,0xf5e1c8,0x5a3a22],ears:'round',tail:'none',spikes:'hedgehog',snout:'pointy',v:'squeak',food:[['🍎','Яблочко'],['🍄','Грибок'],['🐛','Червячок'],['🫐','Ягоды']]},
 {id:'raccoon',n:'Енотик',e:'🦝',c:[0x8f8f99,0xe6e6ea,0x2a2a30],ears:'cat',tail:'ringed',mask:'raccoon',snout:1,v:'chitter',food:[['🍪','Печенька'],['🍇','Виноград'],['🐟','Рыбка'],['🥚','Яйцо']]},
 {id:'mouse',n:'Мышонок',e:'🐭',c:[0xbfbfc8,0xf3f3f6,0xffa3b8],ears:'mouse',tail:'thin',v:'squeak',food:[['🧀','Сыр'],['🌾','Зёрнышки'],['🍪','Печенька'],['🥜','Орешек']]},
 {id:'chick',n:'Цыплёнок',e:'🐤',c:[0xffe44d,0xfff6b0,0xff9a1f],ears:'none',tail:'none',beak:1,upright:1,wings:1,v:'chirp',food:[['🌾','Зёрнышки'],['🐛','Червячок'],['🌽','Кукуруза'],['🍞','Крошки']]},
 {id:'capybara',n:'Капибара',e:'🦫',c:[0xb07a4a,0xc99566,0x6b4224],ears:'round',tail:'none',snout:'capy',v:'grunt',food:[['🍊','Мандарин'],['🍉','Арбуз'],['🌿','Травка'],['🍎','Яблоко']]},
];
export const IRIS={cat:0x6fbf3a,dog:0x7a4a22,fox:0xd98a1a,tiger:0xc9a21a,owl:0xffb02e,wolf:0x4aa8ff,dragon:0xff7a2e,unicorn:0xa06aff,raccoon:0x5a3a22,koala:0x3a2a22,frog:0xd9a21a,sheep:0x7a5a3a,cow:0x5a3a22,pig:0x4aa8ff,bunny:0xd94a7a,mouse:0x2a1a1a,hamster:0x2a1a1a,penguin:0x2a1a1a,chick:0x2a1a1a,duck:0x2a1a1a};
export const DRINKS=[['💧','Водичка'],['🥛','Молочко'],['🧃','Сок']];
export const ACCS=[[2,'bow','🎀','Бантик'],[3,'hat','🎩','Шляпа'],[4,'glasses','🕶️','Очки'],[5,'scarf','🧣','Шарф'],[6,'crown','👑','Корона'],[8,'flower','🌸','Цветок']];
// shop: [id,cat,emoji,name,price,minLevel,slot/effect]
export const SHOP=[
 ['bow','wear','🎀','Бантик',50,1,'head'],['flower','wear','🌸','Цветочек',60,1,'head'],['beanie','wear','🧢','Шапочка',90,1,'head'],['santa','wear','🎅','Колпак Санты',150,1,'head'],['hat','wear','🎩','Цилиндр',120,2,'head'],['phones','wear','🎧','Наушники',180,3,'head'],['crown','wear','👑','Корона',400,5,'head'],
 ['glasses','wear','🕶️','Очки',100,2,'face'],['hglasses','wear','😍','Очки-сердечки',130,3,'face'],
 ['bell','wear','🔔','Ошейник с колокольчиком',70,1,'neck'],['bowtie','wear','🎀','Бабочка',90,2,'neck'],['scarf','wear','🧣','Шарф',80,1,'neck'],
 ['candy','treat','🍬','Конфетка',10,1,{f:15}],['cake','treat','🍰','Тортик',30,1,{h:40,f:20}],['energy','treat','🧃','Энергетик',25,1,{e:40}],['foam','treat','🧼','Пенная ванна',20,1,{c:100,f:10}],['elixir','treat','🧪','Эликсир роста',80,2,{xp:40}],['heartcookie','treat','🍪','Печенька любви',15,1,{f:10,h:10}],
 ['yarn','toy','🧶','Клубок',40,1,'🧶'],['duck','toy','🐤','Резиновая уточка',60,1,'🐤'],['frisbee','toy','🥏','Фрисби',50,1,'🥏'],['kite','toy','🪁','Воздушный змей',90,2,'🪁'],['star','toy','⭐','Звёздочка',120,3,'⭐'],
 ['garden','room','🌷','Сад',150,1,'garden'],['beach','room','🏖️','Пляж',200,2,'beach'],['winter','room','🎄','Зимняя сказка',150,1,'winter'],['space','room','🌌','Космос',300,3,'space'],['castle','room','🏰','Замок',400,4,'castle'],
 ['bed','decor','🛏️','Лежанка',100,1,'bed'],['plant','decor','🪴','Цветок в горшке',50,1,'🪴'],['teddy','decor','🧸','Плюшевый мишка',60,1,'🧸'],['balloons','decor','🎈','Шарики',40,1,'🎈'],['lights','decor','✨','Гирлянда',80,1,'lights'],['cake3d','decor','🎂','Торт на праздник',70,2,'🎂']];
export const RARE=[['flowercrown','🌺','Венок из цветов','rare','head'],['pumpkin','🎃','Шапка-тыква','rare','head'],['bwings','🦋','Крылья бабочки','rare','back'],['stars','✨','Звёздная аура','rare','aura'],['hearts','💖','Облако сердечек','rare','aura'],['halo','😇','Нимб','epic','top'],['awings','🪽','Крылья ангела','epic','back'],['diamond','💎','Бриллиантовый ошейник','epic','neck'],['mooncrown','🌙','Лунная корона','legend','head'],['rainbow','🌈','Радужная аура','legend','aura']];
export const RAR={rare:['Редкий','#4aa8ff',30],epic:['Эпический','#b56cff',80],legend:['Легендарный','#ffb020',200]};
export const ROOMS={home:{f:0xf3d6e0,p:[]},garden:{f:0x9ad67a,p:['🌷','🌳','🌼','🦋']},beach:{f:0xf6dfa4,p:['🌴','🐚','☀️','🌊']},winter:{f:0xf4f8ff,p:['🎄','⛄','❄️','🎁']},space:{f:0x3a2f6a,p:['🪐','🌙','⭐','🚀']},castle:{f:0xc9b7a0,p:['🏰','🗝️','🕯️','🛡️']}};
// ---------- voice ----------
let AC=null;const ac=()=>{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume();return AC};
const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)};
function tone(type,f0,f1,dur,v=.15,flt=null,vib=0,t0=0){const a=ac(),t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);let n=o;if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=vib;lg.gain.value=f0*.04;l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+dur+.05)}
 if(flt){const b=a.createBiquadFilter();b.type=flt[0];b.frequency.value=flt[1];b.Q.value=flt[2]||1;o.connect(b);n=b}env(g,t,Math.min(.03,dur/4),dur,v);n.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.05)}
function noise(dur,v=.15,f=1200,q=1,t0=0,type='bandpass'){const a=ac(),t=a.currentTime+t0,b=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type=type;fl.frequency.value=f;fl.Q.value=q;env(g,t,.01,dur,v);s.connect(fl).connect(g).connect(a.destination);s.start(t)}
// formant voice synth: f = [[t,hz],...] pitch curve, fm = [[t,[F1,F2,F3]],...] formant curve
function voc({f,fm,dur,vol=.16,vib=0,vibD=0,rough=0,breath=.15,src='sawtooth',att=.03,rel=.12,delay=0,q=[6,8,10],am=0,amD=0}){const a=ac(),t0=a.currentTime+delay,o=a.createOscillator();o.type=src;f.forEach(([t,hz],k)=>k?o.frequency.linearRampToValueAtTime(hz,t0+t*dur):o.frequency.setValueAtTime(hz,t0));
 if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=vib;lg.gain.value=vibD;l.connect(lg).connect(o.frequency);l.start(t0);l.stop(t0+dur+.1)}
 const mix=a.createGain();mix.gain.value=1;o.connect(mix);
 if(breath||rough){const n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*(dur+.2)|0,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;n.buffer=b;const ng=a.createGain();ng.gain.value=breath+rough;n.connect(ng).connect(mix);n.start(t0);n.stop(t0+dur+.1)}
 const env=a.createGain();env.gain.setValueAtTime(0,t0);env.gain.linearRampToValueAtTime(vol,t0+att);env.gain.setValueAtTime(vol,t0+Math.max(att,dur-rel));env.gain.linearRampToValueAtTime(0,t0+dur);
 if(am){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=am;lg.gain.value=amD*vol;l.connect(lg).connect(env.gain);l.start(t0);l.stop(t0+dur+.1)}
 const out=a.createGain();out.gain.value=1;env.connect(out).connect(a.destination);
 for(let k=0;k<3;k++){const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=q[k];fm.forEach(([t,F],i)=>i?bp.frequency.linearRampToValueAtTime(F[k],t0+t*dur):bp.frequency.setValueAtTime(F[k],t0));const g=a.createGain();g.gain.value=[1,.7,.35][k]*2.2;mix.connect(bp).connect(g).connect(env)}
 o.start(t0);o.stop(t0+dur+.05)}
export function voice(kind,mood='happy',vol=1,pm=1){try{const p=(mood=='sad'?.85:mood=='excited'?1.15:1)*pm,V=.14*vol,sad=mood=='sad';
 const M={meow:()=>voc({f:[[0,420*p],[.35,(sad?560:720)*p],[1,(sad?360:470)*p]],fm:[[0,[350,2000,2900]],[.3,[800,1700,2700]],[.7,[700,1100,2500]],[1,[400,800,2300]]],dur:sad?.75:.55,vol:V,vib:6,vibD:12,breath:.05}),
  woof:()=>{const b=d=>voc({f:[[0,260*p],[.2,300*p],[1,170*p]],fm:[[0,[600,1300,2400]],[1,[450,1000,2200]]],dur:.17,vol:V*1.4,rough:.5,breath:.2,att:.008,rel:.08,delay:d,q:[3,4,5]});b(0);if(!sad)b(.26)},
  squeak:()=>{for(let i=0;i<(sad?1:2);i++)voc({f:[[0,2400*p],[.5,3300*p],[1,2700*p]],fm:[[0,[2600,4200,6000]]],dur:.08,vol:V*.7,src:'triangle',breath:.02,att:.005,rel:.03,delay:i*.12,q:[3,3,3]})},
  bear:()=>voc({f:[[0,105*p],[.5,95*p],[1,80*p]],fm:[[0,[350,750,2200]],[1,[300,650,2000]]],dur:.9,vol:V*1.4,rough:.6,breath:.3,am:28,amD:.5,q:[4,5,6]}),
  yip:()=>{for(let i=0;i<2;i++)voc({f:[[0,750*p],[.3,1150*p],[1,820*p]],fm:[[0,[950,2300,3400]]],dur:.12,vol:V*.9,breath:.08,att:.01,rel:.05,delay:i*.16})},
  chirp:()=>{for(let i=0;i<4;i++)voc({f:[[0,3200*p],[.4,4300*p],[1,3600*p]],fm:[[0,[3500,5000,7000]]],dur:.07,vol:V*.6,src:'sine',vib:40,vibD:300,breath:0,att:.005,rel:.03,delay:i*.09,q:[1,1,1]})},
  hoot:()=>{const h=(d,l)=>voc({f:[[0,390*p],[1,360*p]],fm:[[0,[380,700,1200]]],dur:l,vol:V*1.2,src:'sine',breath:.08,att:.06,rel:.15,delay:d,q:[2,2,2]});h(0,.28);h(.4,.5)},
  quack:()=>{for(let i=0;i<2;i++)voc({f:[[0,330*p],[1,250*p]],fm:[[0,[1100,2400,3400]],[1,[800,1800,3000]]],dur:.18,vol:V*1.1,src:'square',rough:.2,att:.01,rel:.06,delay:i*.22,q:[9,10,10]})},
  ribbit:()=>{for(let i=0;i<2;i++)voc({f:[[0,140*p],[1,115*p]],fm:[[0,[450,1300,2400]]],dur:.16,vol:V*1.2,am:32,amD:.9,rough:.2,delay:i*.2})},
  tiny:()=>voc({f:[[0,1100*p],[1,900*p]],fm:[[0,[1200,2600,3500]]],dur:.12,vol:V*.5,src:'sine',breath:0,q:[2,2,2]}),
  neigh:()=>voc({f:[[0,650*p],[.25,1150*p],[.7,700*p],[1,420*p]],fm:[[0,[800,1700,2700]],[1,[600,1300,2400]]],dur:1.1,vol:V*1.1,vib:13,vibD:90,breath:.15,rough:.15}),
  roar:()=>voc({f:[[0,110*p],[.3,150*p],[1,85*p]],fm:[[0,[400,900,2200]],[.4,[600,1100,2400]],[1,[350,800,2000]]],dur:1.2,vol:V*1.6,rough:.8,breath:.4,am:22,amD:.35,att:.15,rel:.4,q:[3,4,5]}),
  oink:()=>{for(let i=0;i<2;i++)voc({f:[[0,240*p],[1,200*p]],fm:[[0,[650,1800,2800]]],dur:.15,vol:V*1.1,rough:.5,breath:.3,am:45,amD:.6,att:.01,rel:.05,delay:i*.2,q:[5,7,8]})},
  moo:()=>voc({f:[[0,150*p],[.6,135*p],[1,105*p]],fm:[[0,[250,650,2200]],[.35,[300,700,2300]],[1,[480,850,2300]]],dur:sad?1.6:1.25,vol:V*1.3,att:.25,rel:.35,breath:.12}),
  baa:()=>voc({f:[[0,430*p],[1,390*p]],fm:[[0,[650,1700,2600]],[1,[750,1300,2500]]],dur:.75,vol:V,am:17,amD:.6,vib:17,vibD:22,breath:.1}),
  chitter:()=>{for(let i=0;i<6;i++)voc({f:[[0,1600*p+Math.random()*400],[1,2100*p]],fm:[[0,[1800,3200,4500]]],dur:.045,vol:V*.6,src:'square',att:.004,rel:.02,delay:i*.06,breath:.1})},
  grunt:()=>{for(let i=0;i<2;i++)voc({f:[[0,120*p],[1,100*p]],fm:[[0,[420,950,2300]]],dur:.2,vol:V*1.1,rough:.35,am:30,amD:.4,delay:i*.26})},
  trumpet:()=>voc({f:[[0,500*p],[.3,950*p],[1,780*p]],fm:[[0,[1100,2400,3500]],[1,[1300,2700,3800]]],dur:1.0,vol:V*1.2,rough:.3,breath:.2,vib:8,vibD:30,att:.06}),
  purr:()=>{const a=ac(),t=a.currentTime,o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();o.type='sawtooth';o.frequency.value=55;l.frequency.value=24;lg.gain.value=.05*vol;l.connect(lg).connect(g.gain);g.gain.value=.05*vol;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=300;o.connect(f).connect(g).connect(a.destination);o.start(t);l.start(t);g.gain.setValueAtTime(.05*vol,t+1.1);g.gain.linearRampToValueAtTime(0,t+1.4);o.stop(t+1.45);l.stop(t+1.45)},
  chomp:()=>{for(let i=0;i<3;i++)noise(.05,V*.6,2500,1,i*.16)},
  slurp:()=>{tone('sine',300,900,.25,V*.4,['bandpass',800,2]);noise(.2,V*.2,1500,2,.05)},
  pop:()=>{tone('sine',600,1200,.06,V*.5)}};(M[kind]||M.squeak)()}catch(e){}}
// ---------- 3D builder ----------
const grad=(()=>{const d=new Uint8Array([90,170,255]);const t=new T.DataTexture(d,3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const M=c=>new T.MeshToonMaterial({color:c,gradientMap:grad});
const S=(r,c,ws=32)=>new T.Mesh(new T.SphereGeometry(r,ws,ws*3/4|0),M(c));
const at=(m,x,y,z,sx=1,sy=1,sz=1)=>{m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
const emojiTex=(e,sz=128)=>{const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d');g.font=`${sz*.8}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(e,sz/2,sz/2+sz*.05);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const sprite=(e,s=.5)=>{const m=new T.Sprite(new T.SpriteMaterial({map:emojiTex(e),transparent:true,depthTest:false}));m.scale.set(s,s,1);m.renderOrder=10;return m};
export function build(sp){const [cb,cl,ca]=sp.c,root=new T.Group(),body=new T.Group(),head=new T.Group();root.add(body);body.add(head);
 const up=!!sp.upright;
 // body
 const tor=at(S(.62,cb),0,.62,0,1,up?1.15:.92,up?.95:1.05);body.add(tor);
 const belly=at(S(.5,cl),0,up?.6:.55,up?.27:.2,up?.95:.85,up?1.08:.8,up?.8:.75);body.add(belly);
 head.position.set(0,up?1.25:1.42,up?.05:.12);
 const hd=at(S(.6,cb),0,0,0,1.05,.95,.98);head.add(hd);
 // limbs
 const lc=sp.limbs||cb,legs=[];
 if(up){for(const s of[-1,1]){const f=at(S(.17,sp.beak?sp.c[2]:lc),s*.25,.08,.18,1.2,.5,1.5);body.add(f);legs.push(f)}
  if(sp.flippers||sp.wings){for(const s of[-1,1]){const w=at(S(.3,sp.flippers?cb:cb),s*.58,.7,0,.35,1,.7);w.rotation.z=s*.35;body.add(w);legs.push(w);w.userData.wing=s}}}
 else for(const [x,z] of[[-.3,.28],[.3,.28],[-.3,-.28],[.3,-.28]]){const l=at(S(.18,lc),x,.15,z,1,1.1,1);body.add(l);legs.push(l);if(z>0&&!sp.shell){l.add(at(S(.055,0xff9ab5),0,-.06,.15,1,.7,.5));for(let k=-1;k<=1;k++)l.add(at(S(.026,0xff9ab5),k*.06,.02,.165,1,.9,.5))}}
 // ears
 const ears=[];const ear=(m,s)=>{head.add(m);ears.push(m);m.userData.s=s;return m};
 for(const s of[-1,1]){
  if(sp.ears=='cat'||sp.ears=='fox'){const k=sp.ears=='fox'?1.25:1;const e=new T.Mesh(new T.ConeGeometry(.2*k,.42*k,24),M(cb));at(e,s*.36,.5,0);e.rotation.z=-s*.35;ear(e,s);const ie=new T.Mesh(new T.ConeGeometry(.12*k,.26*k,20),M(sp.id=='unicorn'?0xffc7e8:0xffb6c8));at(ie,0,-.03,.07);e.add(ie)}
  if(sp.ears=='dog'){const e=at(S(.2,ca),s*.55,.12,0,.5,1.1,.8);e.rotation.z=s*.5;ear(e,s)}
  if(sp.ears=='bunny'){const e=at(S(.15,cb),s*.2,.78,0,.75,2.6,.6);e.rotation.z=-s*.12;ear(e,s);const ie=at(S(.1,ca),0,0,.06,.7,.85,.4);e.add(ie)}
  if(sp.ears=='round'||sp.ears=='bear'||sp.ears=='mouse'){const r=sp.ears=='mouse'?.3:sp.ears=='bear'?.2:.17;const e=at(S(r,sp.ears=='bear'&&sp.mask?ca:cb),s*.42,.48,-.02,1,1,.55);ear(e,s);if(sp.ears!='bear'||!sp.mask){const ie=at(S(r*.62,sp.ears=='mouse'?ca:cl),0,0,.15,1,1,.5);e.add(ie)}}
  if(sp.ears=='koala'){const e=at(S(.3,cb),s*.55,.35,-.05,1,1,.45);ear(e,s);e.add(at(S(.2,0xf3f3f6),0,0,.12,1,1,.5))}
  if(sp.ears=='tuft'){const e=new T.Mesh(new T.ConeGeometry(.12,.35,16),M(ca==0xffb02e?0x6b4a30:ca));at(e,s*.38,.52,0);e.rotation.z=-s*.5;ear(e,s)}
  if(sp.ears=='pig'){const e=new T.Mesh(new T.ConeGeometry(.17,.3,4),M(ca));at(e,s*.38,.5,.05);e.rotation.z=-s*.6;e.rotation.x=.4;ear(e,s)}
  if(sp.ears=='cow'){const e=at(S(.15,cb),s*.62,.2,0,1.6,.6,.7);e.rotation.z=s*.2;ear(e,s);e.add(at(S(.09,0xffb6c8),0,0,.06,1,1,.5))}
  if(sp.ears=='elephant'){const e=at(S(.42,cb),s*.62,.05,-.05,.3,1,1);e.rotation.y=s*.3;ear(e,s);e.add(at(S(.3,0xffc7d6),s*.05,0,0,.5,1,1))}
  if(sp.ears=='horns'){const e=new T.Mesh(new T.ConeGeometry(.08,.32,16),M(0xfff3c4));at(e,s*.28,.6,-.05);e.rotation.z=-s*.25;ear(e,s)}
 }
 if(sp.hornsSmall)for(const s of[-1,1]){const h=new T.Mesh(new T.ConeGeometry(.06,.2,12),M(0xf5e6c8));at(h,s*.25,.58,0);h.rotation.z=-s*.4;head.add(h)}
 if(sp.horn){const h=new T.Mesh(new T.ConeGeometry(.09,.5,24),M(0xffd36b));at(h,0,.72,.18);h.rotation.x=.25;head.add(h)}
 if(sp.mane){const cs=[0xff9ad5,0x9ad7ff,0xc7a6ff,0xfff08a];for(let i=0;i<6;i++){head.add(at(S(.16,cs[i%4]),0,.45-i*.13,-.35-i*.04,1,1,1))}}
 // face
 const face=new T.Group();face.position.set(0,-.02,.5);head.add(face);
 if(sp.face)face.add(at(S(.42,cl),0,-.06,-.06,1.1,.9,.45));
 if(sp.mask=='raccoon'){for(const s of[-1,1])face.add(at(S(.16,0x2a2a30),s*.2,.07,.02,1.3,.85,.4))}
 else if(sp.mask){for(const s of[-1,1]){const m=at(S(.14,0x222222),s*.2,.06,.02,1,1.25,.4);m.rotation.z=s*.5;face.add(m)}}
 // eyes
 const eyes=[],happyE=[],closedE=[];const er=sp.bigeyes?.13:.085;
 for(const s of[-1,1]){const g=new T.Group();g.position.set(s*.2,.06,sp.frog?-.05:.08);face.add(g);
  if(sp.bigeyes)g.add(at(S(.17,0xfff6d8),0,0,-.03,1,1,.4));
  if(sp.frog){g.position.set(s*.24,.38,-.1);g.add(at(S(.17,cb),0,0,-.05))}
  const ball=at(new T.Mesh(new T.SphereGeometry(er,28,20),new T.MeshStandardMaterial({color:IRIS[sp.id]||0x3a2418,roughness:.2})),0,0,sp.frog?.06:0,1,1.15,.6);g.add(ball);
  const pup=at(new T.Mesh(new T.SphereGeometry(er*.62,20,16),new T.MeshStandardMaterial({color:0x0d0608,roughness:.1})),0,-er*.05,er*.42,1,1.05,.6);ball.add(pup);
  const hl=at(new T.Mesh(new T.SphereGeometry(er*.3,12,10),new T.MeshBasicMaterial({color:0xffffff})),er*.32,er*.38,er*.8);ball.add(hl);const hl2=at(new T.Mesh(new T.SphereGeometry(er*.14,10,8),new T.MeshBasicMaterial({color:0xffffff})),-er*.28,-er*.3,er*.82);ball.add(hl2);
  if(!sp.beak&&!sp.frog){const lash=new T.Mesh(new T.TorusGeometry(er*1.02,er*.09,6,16,Math.PI*.55),new T.MeshBasicMaterial({color:0x1a1018}));lash.rotation.z=Math.PI*.22+(s>0?0:Math.PI*.01);lash.position.z=er*.2;g.add(lash)}
  const hp=new T.Mesh(new T.TorusGeometry(er*.9,er*.25,8,20,Math.PI),new T.MeshBasicMaterial({color:0x1a1018}));hp.position.copy(g.position);hp.position.z+=.03;hp.visible=false;face.add(hp);happyE.push(hp);
  const cl2=new T.Mesh(new T.TorusGeometry(er*.9,er*.22,8,20,Math.PI),new T.MeshBasicMaterial({color:0x1a1018}));cl2.rotation.z=Math.PI;cl2.position.copy(g.position);cl2.position.z+=.03;cl2.position.y+=er*.3;cl2.visible=false;face.add(cl2);closedE.push(cl2);
  eyes.push(g)}
 // brows (sad)
 const brows=[];for(const s of[-1,1]){const b=new T.Mesh(new T.CapsuleGeometry(.018,.1,4,8),new T.MeshBasicMaterial({color:0x3a2030}));b.position.set(s*.2,.22,.12);b.rotation.z=Math.PI/2+s*.45;b.visible=false;face.add(b);brows.push(b)}
 // muzzle / nose / beak
 let mouthY=-.16,mouthZ=.1;
 if(sp.beak){const bc=sp.c[2];if(sp.beak=='duck'){face.add(at(S(.16,bc),0,-.12,.12,1.3,.45,1))}else{const b=new T.Mesh(new T.ConeGeometry(.09,.2,16),M(bc));b.rotation.x=Math.PI/2;at(b,0,-.08,.16);face.add(b)}mouthY=-.2}
 else if(sp.pigsnout){const n=at(S(.15,0xff8fae),0,-.12,.1,1.2,.85,.6);face.add(n);for(const s of[-1,1])n.add(at(S(.035,0x8a3050),s*.06,0,.13));mouthY=-.28}
 else if(sp.snout=='cow'){face.add(at(S(.24,0xffc7d6),0,-.2,.06,1.25,.8,.6));for(const s of[-1,1])face.add(at(S(.035,0x6a3040),s*.09,-.17,.2));mouthY=-.32;mouthZ=.15}
 else if(sp.trunk){const tr=new T.Group();tr.position.set(0,-.12,.08);face.add(tr);for(let i=0;i<6;i++){tr.add(at(S(.1-i*.008,cb),0,-i*.08,i*.04+Math.pow(i,2)*.012))}head.userData.trunk=tr;mouthY=-.2;mouthZ=0}
 else if(sp.snout||sp.bignose){const big=sp.snout=='capy'?1.15:sp.snout=='pointy'?.8:1;if(sp.snout&&!sp.bignose)face.add(at(S(.17*big,sp.snout=='capy'?cb:cl),0,-.12,.03,1.2,.85,sp.snout=='pointy'?1.3:.8));const ns=sp.bignose?.11:.05;face.add(at(S(ns,0x2a1a1a),0,-.04,sp.snout=='pointy'?.24:.16,1.3,sp.bignose?1.3:.85,.8));mouthY=-.2;mouthZ=.15}
 else{face.add(at(S(.035,sp.id=='bunny'||sp.id=='mouse'||sp.id=='hamster'?0xff8fae:0x2a1a1a),0,-.06,.1,1.3,1,1))}
 if(sp.cheeks)for(const s of[-1,1])face.add(at(S(.18,cl),s*.33,-.16,-.06,1,.8,.7));
 const mouth=new T.Group();mouth.position.set(0,mouthY,mouthZ);face.add(mouth);
 const smile=new T.Mesh(new T.TorusGeometry(.06,.014,8,16,Math.PI),new T.MeshBasicMaterial({color:0x3a1a22}));smile.rotation.z=Math.PI;mouth.add(smile);
 const open=at(new T.Mesh(new T.SphereGeometry(.07,16,12),new T.MeshBasicMaterial({color:0x5a1a2a})),0,-.02,0,1,.8,.4);open.visible=false;mouth.add(open);
 const sad=new T.Mesh(new T.TorusGeometry(.05,.013,8,16,Math.PI),new T.MeshBasicMaterial({color:0x3a1a22}));sad.position.y=-.04;sad.visible=false;mouth.add(sad);
 const blush=[];for(const s of[-1,1]){const b=new T.Mesh(new T.CircleGeometry(.08,20),new T.MeshBasicMaterial({color:0xff6f91,transparent:true,opacity:.45}));b.position.set(s*.34,-.1,-.02);b.rotation.y=s*.5;face.add(b);blush.push(b)}
 // details: whiskers, teeth, tongue, cheek fluff, nose shine
 if(['cat','tiger','fox','raccoon','mouse','hamster','bunny','unicorn'].includes(sp.id)){const wc=['tiger','cat'].includes(sp.id)&&cb!=0xffffff?0xfff6ea:0x3a2a2a;for(const s2 of[-1,1])for(let k=0;k<3;k++){const w=new T.Mesh(new T.CylinderGeometry(.006,.006,.34,4),new T.MeshBasicMaterial({color:wc}));w.rotation.z=Math.PI/2+s2*(k-1)*.18;w.position.set(s2*.3,mouthY+.06+(k-1)*.03,mouthZ-.02);face.add(w)}}
 if(['bunny','hamster','capybara','mouse'].includes(sp.id)){for(const s2 of[-1,1])face.add(at(new T.Mesh(new T.BoxGeometry(.035,.05,.02),M(0xffffff)),s2*.02,mouthY-.06,mouthZ+.02))}
 const tongue=at(S(.04,0xff7a9a),0,-.035,.02,1,.5,.6);open.add(tongue);
 if(['cat','fox','tiger','raccoon','dog','koala','monkey'].includes(sp.id))for(const s2 of[-1,1])for(let k=0;k<2;k++)head.add(at(S(.12,cb),s2*(.55+k*.05),-.2-k*.1,.18-k*.05,.7,.7,.7));
 if(['cat','fox','dog','tiger','raccoon','sheep','bear'].includes(sp.id))for(let k=0;k<3;k++)body.add(at(S(.13,cl),(k-1)*.1,(up?.95:1.0)-Math.abs(k-1)*.04,up?.45:.42,1,.8,.7));
 // patterns
 if(sp.stripes){const n=sp.stripes==2?4:3;for(let i=0;i<n;i++){const st=new T.Mesh(new T.TorusGeometry(.6,.025,6,32,Math.PI*.6),M(ca));st.rotation.set(Math.PI/2,0,Math.PI*.2+i*.1);st.position.set(0,.85-i*.13,-.1);st.scale.set(1.02,1.05,1);body.add(st)}for(let i=0;i<3;i++){const st=new T.Mesh(new T.CapsuleGeometry(.022,.12,4,8),M(ca));st.position.set((i-1)*.12,.5,.16);st.rotation.x=-.5;head.add(st)}}
 if(sp.spots){for(const [x,y,z,r] of[[.35,.75,.25,.18],[-.4,.55,.1,.22],[.1,.5,-.5,.25],[-.2,.95,-.3,.16]])body.add(at(S(r,ca),x*1.02,y,z*1.02,1,.8,.6));head.add(at(S(.15,ca),.3,.3,.3,1,1,.5))}
 if(sp.wool){hd.material=M(ca);for(let i=0;i<34;i++){const a=i*2.4,y=.22+(i%7)/6*.85,rr=Math.sqrt(Math.max(.05,1-Math.pow((y-.62)/.75,2)))*.62;body.add(at(S(.2,0xfafafa),Math.cos(a)*rr,y,Math.sin(a)*rr*1.05))}for(let i=0;i<8;i++){const a=i/8*Math.PI*2;head.add(at(S(.17,0xfafafa),Math.cos(a)*.32,.48+Math.sin(a)*.06,-.12+Math.sin(a)*.18))}}
 if(sp.shell){const sh=at(new T.Mesh(new T.SphereGeometry(.7,32,16,0,Math.PI*2,0,Math.PI/2),M(sp.shell)),0,.62,-.05,1,.85,1.05);body.add(sh);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;body.add(at(S(.14,0x6b4224),Math.cos(a)*.35,.98+(i==0?0:0),Math.sin(a)*.38-.05,1,.35,1))}body.add(at(S(.17,0x6b4224),0,1.17,-.05,1,.4,1))}
 if(sp.spikes){const n=sp.spikes=='hedgehog'?46:7;for(let i=0;i<n;i++){const sk=new T.Mesh(new T.ConeGeometry(sp.spikes=='hedgehog'?.07:.08,sp.spikes=='hedgehog'?.32:.22,8),M(sp.spikes=='hedgehog'?0x5a3a22:ca));if(sp.spikes=='hedgehog'){const u=Math.random()*Math.PI*.9,v=Math.PI*.2+Math.random()*Math.PI*.6;const d=new T.Vector3(Math.cos(u)*Math.sin(v)*.9,Math.cos(v)*.7+.35,-Math.sin(u)*Math.sin(v)*.9-.1).normalize();sk.position.copy(d.clone().multiplyScalar(.62)).add(new T.Vector3(0,.62,-.05));sk.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);body.add(sk)}else{sk.position.set(0,1.1-i*.06,-.25-i*.12);sk.rotation.x=-.4-i*.1;body.add(sk)}}if(sp.spikes=='hedgehog')for(let i=0;i<14;i++){const sk=new T.Mesh(new T.ConeGeometry(.06,.25,8),M(0x5a3a22));const a=(i/14)*Math.PI*2;const d=new T.Vector3(Math.cos(a)*.7,.75+Math.abs(Math.sin(a))*.3,-.5).normalize();sk.position.copy(d.clone().multiplyScalar(.56));sk.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);head.add(sk)}}
 if(sp.wings=='dragon'){for(const s of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.35,.6,3),M(ca));w.position.set(s*.5,1.05,-.35);w.rotation.set(-.4,0,s*1.1);w.scale.set(1,1,.15);body.add(w);w.userData.dwing=s;legs.push(w)}}
 // tail
 let tail=null;const tg=new T.Group();tg.position.set(0,up?.4:.6,up?-.55:-.62);body.add(tg);
 if(sp.tail=='long'||sp.tail=='thin'||sp.tail=='ringed'){const pts=[];for(let i=0;i<=8;i++){const k=i/8;pts.push(new T.Vector3(0,k*.75,-Math.sin(k*2.2)*.3-k*.1))}const cv=new T.CatmullRomCurve3(pts);tail=new T.Mesh(new T.TubeGeometry(cv,24,sp.tail=='thin'?.04:.09,12),M(sp.tail=='thin'?ca:cb));tg.add(tail);if(sp.tail=='ringed')for(let i=1;i<5;i++){const p=cv.getPoint(i/5);tg.add(at(S(.1,ca),p.x,p.y,p.z,1,.5,1))}if(sp.id=='cat'||sp.id=='tiger'||sp.id=='monkey'){const p=cv.getPoint(1);tg.add(at(S(.1,sp.id=='tiger'?ca:cb),p.x,p.y,p.z))}if(sp.id=='dragon'){const p=cv.getPoint(1);const tip=new T.Mesh(new T.ConeGeometry(.12,.2,3),M(ca));tip.position.copy(p);tg.add(tip)}}
 else if(sp.tail=='short')tg.add(tail=at(S(.12,sp.id=='cow'?ca:cb),0,.05,0,.8,1.6,.8));
 else if(sp.tail=='puff')tg.add(tail=at(S(.17,sp.id=='sheep'?0xfafafa:sp.id=='panda'?0x222222:0xffffff),0,0,0));
 else if(sp.tail=='fox'){tail=at(S(.3,cb),0,.25,-.2,.7,1.4,.7);tail.rotation.x=-.7;tg.add(tail);tg.add(at(S(.17,0xffffff),0,.62,-.42,.7,.9,.7))}
 else if(sp.tail=='curl')tg.add(tail=new T.Mesh(new T.TorusGeometry(.1,.035,8,20,Math.PI*1.6),M(cb)));
 else if(sp.tail=='mane'){const cs=[0xff9ad5,0x9ad7ff,0xc7a6ff];for(let i=0;i<4;i++)tg.add(at(S(.14,cs[i%3]),0,-i*.1,-i*.1))}
 // accessories group
 const acc=new T.Group();head.add(acc);
 const OL=new T.MeshBasicMaterial({color:0x3a1a28,side:T.BackSide});for(const m0 of[tor,hd]){const o=new T.Mesh(m0.geometry,OL);o.scale.setScalar(1.035);m0.add(o)}
 root.traverse(o=>{if(o.isMesh&&o.material!==OL)o.castShadow=true});
 return{root,body,head,hd,eyes,happyE,closedE,brows,smile,open,sad,blush,ears,legs,tg,acc,up}}
export function accMesh(k){const g=new T.Group();
 if(k=='bow'){for(const s of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.12,.2,16),M(0xff4f86));w.rotation.z=s*Math.PI/2;w.position.set(s*.1,0,0);g.add(w)}g.add(new T.Mesh(new T.SphereGeometry(.05,12,10),M(0xff4f86)));g.position.set(.3,.5,.25)}
 if(k=='hat'){const b=new T.Mesh(new T.CylinderGeometry(.38,.38,.03,32),M(0x2a2030));const t=new T.Mesh(new T.CylinderGeometry(.24,.26,.4,32),M(0x2a2030));t.position.y=.2;const r=new T.Mesh(new T.CylinderGeometry(.262,.262,.07,32),M(0xff4f86));r.position.y=.05;g.add(b,t,r);g.position.set(0,.58,0);g.rotation.z=.12}
 if(k=='glasses'){for(const s of[-1,1]){const l=new T.Mesh(new T.TorusGeometry(.1,.022,8,24),M(0x1a1a1a));l.position.x=s*.2;g.add(l);const gl=new T.Mesh(new T.CircleGeometry(.09,20),new T.MeshBasicMaterial({color:0x223344,transparent:true,opacity:.75}));gl.position.set(s*.2,0,-.005);g.add(gl)}const br=new T.Mesh(new T.CylinderGeometry(.015,.015,.12,6),M(0x1a1a1a));br.rotation.z=Math.PI/2;g.add(br);g.position.set(0,.04,.62)}
 if(k=='scarf'){const r=new T.Mesh(new T.TorusGeometry(.42,.09,10,32),M(0xe63946));r.rotation.x=Math.PI/2;g.add(r);const e=new T.Mesh(new T.BoxGeometry(.14,.35,.06),M(0xe63946));e.position.set(.25,-.2,.35);e.rotation.z=.2;g.add(e);g.position.set(0,-.5,0)}
 if(k=='crown'){const b=new T.Mesh(new T.CylinderGeometry(.22,.24,.12,6,1,true),new T.MeshStandardMaterial({color:0xffcc33,metalness:.8,roughness:.25,side:T.DoubleSide}));g.add(b);for(let i=0;i<6;i++){const c=new T.Mesh(new T.ConeGeometry(.05,.14,4),new T.MeshStandardMaterial({color:0xffcc33,metalness:.8,roughness:.25}));const a=i/6*Math.PI*2;c.position.set(Math.cos(a)*.22,.12,Math.sin(a)*.22);g.add(c)}g.position.set(0,.6,0)}
 if(k=='flower'){for(let i=0;i<5;i++){const p=new T.Mesh(new T.SphereGeometry(.07,12,10),M(0xffb3d1));const a=i/5*Math.PI*2;p.position.set(Math.cos(a)*.08,Math.sin(a)*.08,0);g.add(p)}g.add(new T.Mesh(new T.SphereGeometry(.05,12,10),M(0xffd23f)));g.position.set(-.32,.45,.3)}
 if(k=='beanie'){const b=new T.Mesh(new T.SphereGeometry(.42,32,16,0,Math.PI*2,0,Math.PI/2),M(0x4aa8ff));b.scale.set(1,.75,1);const r=new T.Mesh(new T.TorusGeometry(.4,.06,10,32),M(0xffffff));r.rotation.x=Math.PI/2;const pom=new T.Mesh(new T.SphereGeometry(.1,16,12),M(0xffffff));pom.position.y=.33;g.add(b,r,pom);g.position.set(0,.4,0)}
 if(k=='santa'){const c=new T.Mesh(new T.ConeGeometry(.36,.6,32),M(0xe63946));c.position.y=.3;c.rotation.z=-.35;const r=new T.Mesh(new T.TorusGeometry(.36,.08,10,32),M(0xffffff));r.rotation.x=Math.PI/2;const pom=new T.Mesh(new T.SphereGeometry(.09,16,12),M(0xffffff));pom.position.set(.25,.55,0);g.add(c,r,pom);g.position.set(0,.45,0)}
 if(k=='phones'){const band=new T.Mesh(new T.TorusGeometry(.6,.045,8,32,Math.PI),M(0x2a2a3a));g.add(band);for(const s of[-1,1]){const cup=new T.Mesh(new T.CylinderGeometry(.16,.16,.12,24),M(0xff5c9a));cup.rotation.z=Math.PI/2;cup.position.set(s*.6,0,0);g.add(cup)}g.position.set(0,.05,0)}
 if(k=='hglasses'){for(const s of[-1,1]){const h=new T.Group();for(const s2 of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.06,12,10),new T.MeshBasicMaterial({color:0xff3d7f}));b.position.set(s2*.045,.03,0);h.add(b)}const tip=new T.Mesh(new T.ConeGeometry(.085,.1,4),new T.MeshBasicMaterial({color:0xff3d7f}));tip.rotation.z=Math.PI;tip.position.y=-.04;h.add(tip);h.position.x=s*.2;g.add(h)}g.position.set(0,.06,.62)}
 if(k=='bell'){const r=new T.Mesh(new T.TorusGeometry(.4,.04,8,32),M(0xe63946));r.rotation.x=Math.PI/2;const b=new T.Mesh(new T.SphereGeometry(.08,16,12),new T.MeshStandardMaterial({color:0xffcc33,metalness:.8,roughness:.25}));b.position.set(0,-.06,.4);g.add(r,b);g.position.set(0,-.5,0)}
 if(k=='bowtie'){for(const s of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.1,.18,4),M(0x2a2a3a));w.rotation.z=s*Math.PI/2;w.position.x=s*.09;g.add(w)}g.add(new T.Mesh(new T.SphereGeometry(.045,10,8),M(0x2a2a3a)));g.position.set(0,-.52,.42)}
 if(k=='flowercrown'){const cs=[0xff6fa5,0xffd23f,0xffffff,0xb56cff,0xff8a3d];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const f=new T.Mesh(new T.SphereGeometry(.075,12,10),M(cs[i%5]));f.position.set(Math.cos(a)*.42,0,Math.sin(a)*.42);g.add(f);const l=new T.Mesh(new T.SphereGeometry(.05,8,6),M(0x5fbf5a));l.position.set(Math.cos(a+.3)*.44,-.03,Math.sin(a+.3)*.44);l.scale.set(1.4,.5,1);g.add(l)}g.position.set(0,.42,0);g.rotation.x=-.15}
 if(k=='pumpkin'){const p2=new T.Mesh(new T.SphereGeometry(.4,24,16),M(0xff8a1f));p2.scale.set(1.1,.7,1.1);const st=new T.Mesh(new T.CylinderGeometry(.04,.05,.15,8),M(0x5a7a2a));st.position.y=.3;g.add(p2,st);for(let i=0;i<6;i++){const r=new T.Mesh(new T.TorusGeometry(.4,.015,6,24),M(0xd96a10));r.rotation.y=i/6*Math.PI;r.scale.set(1.1,.7,1.1);g.add(r)}g.position.set(0,.55,0)}
 if(k=='bwings'||k=='awings'){for(const s2 of[-1,1]){const w=new T.Group();const c1=k=='bwings'?0xff7ac8:0xffffff,c2=k=='bwings'?0x7ac8ff:0xf3f6ff;const a=new T.Mesh(new T.SphereGeometry(.42,20,14),k=='bwings'?new T.MeshToonMaterial({color:c1,gradientMap:grad,transparent:true,opacity:.9}):M(c1));a.scale.set(1,.75,.12);a.position.set(s2*.36,.18,0);const b=new T.Mesh(new T.SphereGeometry(.3,20,14),k=='bwings'?new T.MeshToonMaterial({color:c2,gradientMap:grad,transparent:true,opacity:.9}):M(c2));b.scale.set(1,.8,.12);b.position.set(s2*.3,-.28,0);w.add(a,b);if(k=='awings')for(let i=0;i<4;i++){const f=new T.Mesh(new T.SphereGeometry(.16,12,10),M(0xffffff));f.scale.set(1.6,.5,.3);f.position.set(s2*(.2+i*.13),.05-i*.08,.02);w.add(f)}w.userData.flap=s2;g.add(w)}g.position.set(0,-.62,-.5);g.scale.setScalar(1.55)}
 if(k=='stars'||k=='hearts'||k=='rainbow'){const n=k=='rainbow'?14:8;const cs=[0xff4d4d,0xff9f43,0xffd23f,0x5bd39a,0x4aa8ff,0x6a5aff,0xc56cff];for(let i=0;i<n;i++){let m2;if(k=='rainbow'){m2=new T.Mesh(new T.SphereGeometry(.07,12,10),new T.MeshBasicMaterial({color:cs[i%7]}))}else{m2=sprite(k=='stars'?'✨':'💖',.28)}const a=i/n*Math.PI*2;m2.position.set(Math.cos(a)*1.05,Math.sin(i*1.7)*.15,Math.sin(a)*1.05);g.add(m2)}g.userData.spin=k=='rainbow'?.9:.5;g.position.set(0,-.65,0)}
 if(k=='halo'){const h=new T.Mesh(new T.TorusGeometry(.3,.045,12,40),new T.MeshBasicMaterial({color:0xffe27a}));h.rotation.x=Math.PI/2;g.add(h);g.position.set(0,.85,0);g.userData.bob=1}
 if(k=='diamond'){const r=new T.Mesh(new T.TorusGeometry(.4,.035,8,32),new T.MeshStandardMaterial({color:0xdde6ff,metalness:.9,roughness:.15}));r.rotation.x=Math.PI/2;const d=new T.Mesh(new T.OctahedronGeometry(.11),new T.MeshStandardMaterial({color:0x9fe8ff,metalness:.3,roughness:.05,emissive:0x2a6a8a}));d.position.set(0,-.1,.4);d.scale.y=1.3;g.add(r,d);g.position.set(0,-.5,0)}
 if(k=='mooncrown'){const b=new T.Mesh(new T.CylinderGeometry(.24,.26,.1,24,1,true),new T.MeshStandardMaterial({color:0xcfd8ff,metalness:.85,roughness:.2,side:T.DoubleSide}));g.add(b);const moon=new T.Mesh(new T.TorusGeometry(.13,.04,10,24,Math.PI*1.3),new T.MeshStandardMaterial({color:0xfff2a8,metalness:.6,roughness:.2,emissive:0x6a5a10}));moon.position.y=.2;moon.rotation.z=-.6;g.add(moon);for(let i=0;i<5;i++){const s3=new T.Mesh(new T.OctahedronGeometry(.04),new T.MeshBasicMaterial({color:[0x9fe8ff,0xc56cff,0xff9ad5][i%3]}));const a=i/5*Math.PI*2;s3.position.set(Math.cos(a)*.25,.05,Math.sin(a)*.25);g.add(s3)}g.position.set(0,.6,0)}
 return g}
// ---------- scene ----------
export function mount(host,spId){
 const sp=SPECIES.find(s=>s.id==spId)||SPECIES[0];const W=()=>host.clientWidth,H=()=>host.clientHeight;
 const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W(),H());r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputColorSpace=T.SRGBColorSpace;host.appendChild(r.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,W()/H(),.1,50);cam.position.set(0,1.75,5.9);cam.lookAt(0,1.08,0);
 sc.add(new T.HemisphereLight(0xffffff,0x9a7a8a,1.6));const dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(-2,5,3);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);dl.shadow.radius=4;Object.assign(dl.shadow.camera,{left:-3,right:3,top:3,bottom:-3});sc.add(dl);
 const fl=new T.Mesh(new T.CircleGeometry(2.2,48),new T.MeshStandardMaterial({color:0xf3d6e0,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
 const B=build(sp);sc.add(B.root);const room=new T.Group();sc.add(room);let roomId='',decorKey='';
 const setRoom=(id,decor)=>{const key=id+'|'+(decor||[]).join(',');if(key==roomId+'|'+decorKey)return;roomId=id;decorKey=(decor||[]).join(',');room.clear();const R=ROOMS[id]||ROOMS.home;fl.material.color.set(R.f);R.p.forEach((e,i)=>{const s2=sprite(e,.7);s2.material.depthTest=true;s2.renderOrder=0;s2.position.set([-1.9,1.9,-1.3,1.4][i],[.5,.55,1.9,1.6][i],[-1.2,-1.1,-1.6,-1.5][i]);room.add(s2)});
  for(const d of decor||[]){if(d=='bed'){const b=new T.Mesh(new T.TorusGeometry(.42,.16,12,32),M(0xc77dff));b.rotation.x=Math.PI/2;b.position.set(-1.35,.16,.2);const c=new T.Mesh(new T.CylinderGeometry(.4,.4,.08,32),M(0xffd1f0));c.position.set(-1.35,.1,.2);room.add(b,c)}else if(d=='lights'){for(let i=0;i<9;i++){const l=new T.Mesh(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:[0xff5c7a,0xffd23f,0x4aa8ff,0x7ee0c3][i%4]}));l.position.set(-2+i*.5,2.6-Math.sin(i/8*Math.PI)*.35,-1.4);l.userData.tw=i;room.add(l)}}else{const s2=sprite(d,.55);s2.material.depthTest=true;s2.renderOrder=0;const pos={'🪴':[1.5,.3,.2],'🧸':[1.25,.28,.7],'🎈':[-1.6,1.7,-.4],'🎂':[1.1,.25,1.0]}[d]||[1.5,.3,0];s2.position.set(...pos);room.add(s2)}}};
 const bowl=new T.Group();const bw=new T.Mesh(new T.CylinderGeometry(.28,.2,.14,32,1,true),M(0x6fb7ff));bw.material.side=T.DoubleSide;const bwb=new T.Mesh(new T.CircleGeometry(.2,24),M(0x6fb7ff));bwb.rotation.x=-Math.PI/2;bwb.position.y=-.06;const wat=new T.Mesh(new T.CircleGeometry(.25,24),new T.MeshStandardMaterial({color:0x7fd0ff,transparent:true,opacity:.85,roughness:.1}));wat.rotation.x=-Math.PI/2;wat.position.y=.03;bowl.add(bw,bwb,wat);bowl.position.set(0,.07,1.15);bowl.visible=false;sc.add(bowl);
 let state={mood:'happy',sleep:false,dirty:false,size:1,acc:[],g:1},act=null,fx=[],live=true,blinkT=2,rotY=0,vrot=0,drag=null,tapCb=null,t0=performance.now(),lastT=t0,look={x:0,y:0};
 const setAcc=list=>{B.acc.clear();for(const k of list)B.acc.add(accMesh(k))};
 const addFx=(e,x,y,z,o={})=>{const s=sprite(e,o.s||.35);s.position.set(x,y,z);sc.add(s);fx.push({s,t:0,life:o.life||1.6,vy:o.vy??.6,vx:o.vx||0,fade:o.fade??1,grav:o.grav||0,spin:o.spin||0})};
 const el=r.domElement;el.style.touchAction='pan-y';el.style.cursor='pointer';
 el.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,m:0}};
 el.onpointermove=e=>{const b=el.getBoundingClientRect();look.x=(e.clientX-b.left)/b.width*2-1;look.y=(e.clientY-b.top)/b.height*2-1;if(!drag)return;const dx=e.clientX-drag.x;drag.m+=Math.abs(dx);if(Math.abs(dx)>2){vrot=dx*.01;rotY+=vrot}drag.x=e.clientX};
 el.onpointerup=e=>{if(drag&&drag.m<8)tapCb&&tapCb();drag=null};el.onpointerleave=()=>{drag=null;look.x=look.y=0};
 const rs=()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()};const ro=new ResizeObserver(rs);ro.observe(host);
 const face=(m)=>{const happy=m=='happy'||m=='love',closed=m=='sleep',sad=m=='sad'||m=='hungry';B.eyes.forEach(e=>e.visible=!happy&&!closed);B.happyE.forEach(e=>e.visible=happy);B.closedE.forEach(e=>e.visible=closed);B.brows.forEach(b=>b.visible=sad);B.smile.visible=!sad&&m!='eat'&&m!='hungry';B.sad.visible=sad&&m!='hungry';B.open.visible=m=='eat'||m=='hungry'||m=='talk';B.blush.forEach(b=>b.material.opacity=m=='love'?.85:happy?.5:.25)};
 function loop(){if(!live)return;requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000);lastT=now;const t=(now-t0)/1000;
  let mood=state.sleep?'sleep':state.mood,bodyY=0,sq=1,headTilt=0,headDown=0,spin=0;
  if(act){act.t+=dt;const k=act.t/act.d;
   if(act.type=='eat'){mood=Math.floor(act.t*6)%2?'eat':'happy';headDown=.15*Math.sin(act.t*12);if(act.food&&k<.35){act.food.position.lerpVectors(act.from,act.to,k/.35)}else if(act.food){sc.remove(act.food);act.food=null;voice('chomp')}}
   if(act.type=='drink'){bowl.visible=true;headDown=.35;mood=Math.floor(act.t*5)%2?'eat':'happy';wat.scale.setScalar(Math.max(.2,1-k));if(k>.15&&!act.s){act.s=1;voice('slurp')}}
   if(act.type=='play'){mood='happy';bodyY=Math.abs(Math.sin(act.t*Math.PI*1.6))*.6;spin=k*Math.PI*2*(act.dir||1);if(act.ball){act.ball.position.set(Math.sin(act.t*3)*1.2,.25+Math.abs(Math.sin(act.t*Math.PI*1.6+1))*1.4,.6)}}
   if(act.type=='wash'){mood='happy';sq=1+.05*Math.sin(act.t*20);if(Math.random()<.35)addFx('🫧',(Math.random()-.5)*1.4,.3+Math.random()*1.4,.5+Math.random()*.3,{s:.25,vy:.4,life:1.2})}
   if(act.type=='pet'){mood='love';sq=1+.07*Math.sin(act.t*14)*(1-k);headTilt=.25*Math.sin(act.t*4)}
   if(act.type=='jump'){mood='happy';bodyY=Math.sin(Math.min(1,k)*Math.PI)*.55}
   if(act.type=='talk'){mood=Math.floor(act.t*8)%2?'talk':state.mood}
   if(k>=1){if(act.food)sc.remove(act.food);if(act.ball)sc.remove(act.ball);bowl.visible=false;wat.scale.setScalar(1);act=null}}
  // blink
  blinkT-=dt;if(blinkT<0){blinkT=2.5+Math.random()*3}const blink=blinkT<.12&&mood!='sleep'&&mood!='happy'&&mood!='love';B.eyes.forEach(e=>e.scale.y=blink?.1:1);
  face(mood);
  const breath=state.sleep?1+.04*Math.sin(t*1.5):1+.025*Math.sin(t*2.6);
  if(!drag){vrot*=.92;rotY+=vrot;rotY*=.985}
  B.acc.children.forEach(a=>{if(a.userData.spin)a.rotation.y+=a.userData.spin*dt;if(a.userData.bob)a.position.y=.85+Math.sin(t*2)*.04;a.children.forEach(w=>{if(w.userData.flap)w.rotation.y=w.userData.flap*(.35+Math.sin(t*6)*.3)})});B.root.rotation.y=rotY+spin;B.root.position.y=bodyY+(state.sleep?0:Math.abs(Math.sin(t*2))*.03);const s=state.size;B.root.scale.set(s*sq,s*breath/sq,s*sq);const hs=1+.28*(1-state.g);B.head.scale.setScalar(hs);room.children.forEach(o=>{if(o.userData.tw!==undefined)o.material.color.offsetHSL(.004,0,0)});
  B.head.rotation.set(headDown+(state.sleep?.25:look.y*.15),state.sleep?0:look.x*.35,headTilt+(state.sleep?.2:Math.sin(t*.9)*.05));
  B.ears.forEach((e,i)=>{e.rotation.x=Math.sin(t*3+i)*.05+(mood=='sad'?.35:0)});
  B.tg.rotation.y=Math.sin(t*(mood=='happy'||mood=='love'?9:3))*(mood=='sad'||state.sleep?.08:.45);
  B.legs.forEach(l=>{if(l.userData.wing)l.rotation.z=l.userData.wing*(.35+(mood=='happy'?Math.abs(Math.sin(t*12))*.5:Math.sin(t*2)*.05));if(l.userData.dwing)l.rotation.y=Math.sin(t*6)*.3*l.userData.dwing});
  if(B.head.userData.trunk)B.head.userData.trunk.rotation.x=Math.sin(t*1.5)*.2+(act&&act.type=='drink'?.4:0);
  // ambient fx
  if(state.sleep&&Math.random()<.02)addFx('💤',.4,2.2,.3,{s:.3,vy:.35,vx:.15,life:2.5});
  if(state.dirty&&!state.sleep&&Math.random()<.015)addFx('💨',(Math.random()-.5)*1.2,1.2,.4,{s:.22,vy:.3,life:1.5});
  if(state.mood=='sad'&&!state.sleep&&!act&&Math.random()<.004)addFx('💧',.25,1.55,.6,{s:.15,vy:-.5,life:.8});
  fx=fx.filter(f=>{f.t+=dt;f.s.position.y+=f.vy*dt;f.vy-=f.grav*dt;f.s.position.x+=f.vx*dt;f.s.material.rotation+=f.spin*dt;f.s.material.opacity=f.fade?Math.max(0,1-f.t/f.life):1;if(f.t>f.life){sc.remove(f.s);f.s.material.map.dispose();f.s.material.dispose();return false}return true});
  r.render(sc,cam)}
 loop();
 return{
  set(s){Object.assign(state,s);if(s.acc)setAcc(s.acc);if(s.room!==undefined||s.decor)setRoom(s.room||'home',s.decor||[])},
  onTap(cb){tapCb=cb},
  play(type,o={}){if(act){if(act.food)sc.remove(act.food);if(act.ball)sc.remove(act.ball)}bowl.visible=false;
   if(type=='eat'){const f=sprite(o.e||'🍖',.5);sc.add(f);act={type,t:0,d:2.2,food:f,from:new T.Vector3(1.6,2.2,1),to:new T.Vector3(0,1.25,.9)};setTimeout(()=>{for(let i=0;i<5;i++)addFx('❤️',(Math.random()-.5)*.8,1.9,.4,{s:.22,vy:.6+Math.random()*.3,life:1.4})},1300)}
   else if(type=='drink'){act={type,t:0,d:2.4}}
   else if(type=='play'){const b=sprite(o.e||'🎾',.38);sc.add(b);act={type,t:0,d:3,ball:b,dir:Math.random()<.5?1:-1};voice(sp.v,'excited',1,1+.5*(1-state.g))}
   else if(type=='wash'){act={type,t:0,d:2.5};setTimeout(()=>addFx('✨',0,2,.4,{s:.5,vy:.3,life:1.2}),2200)}
   else if(type=='pet'){act={type,t:0,d:1.4};for(let i=0;i<4;i++)setTimeout(()=>addFx('💕',(Math.random()-.5)*1,1.9,.5,{s:.25,vy:.7,life:1.3}),i*150);sp.id=='cat'||sp.id=='tiger'?voice('purr'):voice(sp.v,'happy',1,1+.5*(1-state.g))}
   else if(type=='jump'){act={type,t:0,d:.7}}
   else if(type=='talk'){act={type,t:0,d:.6};voice(sp.v,o.mood||state.mood,1,1+.5*(1-state.g))}
   else if(type=='coin'){for(let i=0;i<(o.n||6);i++)setTimeout(()=>addFx('🪙',(Math.random()-.5)*1.2,1.6,.6,{s:.25,vy:1,grav:1.2,life:1.2,spin:3}),i*70);voice('pop')}
   else if(type=='level'){act={type:'jump',t:0,d:.8};for(let i=0;i<14;i++)addFx(['🎉','⭐','✨'][i%3],(Math.random()-.5)*2,1+Math.random(),.5,{s:.3,vy:1.2+Math.random(),grav:1.5,life:1.8,spin:2})}},
  voice:(m)=>voice(sp.v,m,1,1+.5*(1-state.g)),
  dispose(){live=false;ro.disconnect();r.dispose(),r.forceContextLoss();r.domElement.remove()}}}
