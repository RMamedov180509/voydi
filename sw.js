const C='voydi-v104';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='lq-static').map(x=>caches.delete(x)))).then(()=>caches.open('lq-static')).then(c=>c.keys().then(K=>Promise.all(K.filter(q=>{const p=new URL(q.url).pathname;return p.includes('/vendor/')&&!/\/vendor\/(ml|ns|seg)\/|three\.module\.min\.js$/.test(p)}).map(q=>c.delete(q))))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // firebase SDK and big third-party libs: cache-first, kept across versions
 if(u.host=='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')||(u.origin===location.origin&&/\/vendor\/(ml|ns|seg)\/|three\.module\.min\.js$/.test(u.pathname))){e.respondWith(caches.open('lq-static').then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));return}
 if(u.origin!==location.origin)return;
 // app shell: stale-while-revalidate (instant open, works offline)
 const isPage=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
 e.respondWith(caches.open(C).then(c=>c.match(isPage?'index.html':r,{ignoreSearch:isPage}).then(h=>{const net=fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(isPage?'index.html':r,n.clone());return n}).catch(()=>h||c.match('index.html'));return h||net})))});
self.addEventListener('message',e=>{if(e.data=='skip')self.skipWaiting()});
const API='AIzaSyDKqMNFKrjIMry9eWWsIN_ICEJ0Uq4gkVU',PROJ='voydi-akkuratno',WK='https://loverquest-turn.ramalmamedov1805.workers.dev';
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'LoverQuest',body:e.data&&e.data.text()}}
 const call=d.t=='call',msg=d.t=='msg'&&d.pk;const max=(self.Notification&&Notification.maxActions)||2;
 const acts=call?[{action:'open',title:'📞 Ответить'}]:msg?[{action:'heart',title:'❤️'},{action:'soon',title:'🏃 Скоро буду'},{action:'reply',type:'text',title:'✍️ Ответить',placeholder:'Напиши ответ…'}].slice(0,max):[];
 e.waitUntil(self.registration.showNotification(d.title||'LoverQuest',{body:d.body||'',icon:d.icon||'icon-192.png',badge:'icon-192.png',tag:call?'call':'msg',renotify:true,requireInteraction:call,vibrate:call?[600,300,600,300,600,300,600]:[200,100,200],data:{url:'./#chat',t:d.t,pk:d.pk||null},actions:acts}))});
function idb(){return new Promise((ok,no)=>{const r=indexedDB.open('firebaseLocalStorageDb');r.onerror=()=>no(r.error);r.onsuccess=()=>{try{const db=r.result,tx=db.transaction('firebaseLocalStorage','readonly'),q=tx.objectStore('firebaseLocalStorage').getAll();q.onsuccess=()=>{const it=(q.result||[]).find(x=>String(x.fbase_key||'').startsWith('firebase:authUser:'));ok(it&&it.value)};q.onerror=()=>no(q.error)}catch(x){no(x)}}})}
async function token(){const u=await idb();if(!u)throw 'nouser';const s=u.stsTokenManager||{};if(s.accessToken&&s.expirationTime>Date.now()+60000)return{t:s.accessToken,uid:u.uid,nick:u.displayName||''};
 const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+API,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(s.refreshToken)});const j=await r.json();if(!j.id_token)throw 'norefresh';return{t:j.id_token,uid:u.uid,nick:u.displayName||''}}
async function quickReply(pk,text){const {t,uid}=await token();const now=Date.now();
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/chats/${encodeURIComponent(pk)}/m`,{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:{by:{stringValue:uid},at:{integerValue:String(now)},read:{booleanValue:false},t:{stringValue:'text'},text:{stringValue:text.slice(0,4000)}}})});
 if(!r.ok)throw 'write '+r.status;let nick='';try{const u=await fetch(`https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/users/${uid}`,{headers:{Authorization:'Bearer '+t}});const j=await u.json();nick=j.fields&&j.fields.nick&&j.fields.nick.stringValue||''}catch(x){}
 fetch(WK+'/push',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'text/plain'},body:JSON.stringify({t:'msg',pk,from:uid,title:'💌 '+nick,body:text.slice(0,120)})}).catch(()=>{})}
self.addEventListener('notificationclick',e=>{e.notification.close();const D=e.notification.data||{},a=e.action;
 if(D.t=='msg'&&D.pk&&(a=='heart'||a=='soon'||(a=='reply'&&e.reply))){const text=a=='heart'?'❤️':a=='soon'?'Скоро буду 🏃':e.reply;
  e.waitUntil(quickReply(D.pk,text).then(()=>self.registration.showNotification('Отправлено ✓',{body:text,tag:'sent',silent:true,icon:'icon-192.png'}).then(()=>setTimeout(()=>self.registration.getNotifications({tag:'sent'}).then(L=>L.forEach(n=>n.close())),2500))).catch(()=>clients.openWindow('./#chat')));return}
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c){c.navigate&&c.url.indexOf('#chat')<0&&c.navigate('./#chat');return c.focus()}}return clients.openWindow('./#chat')}))});
