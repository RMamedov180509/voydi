const C='voydi-v100';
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
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'LoverQuest',body:e.data&&e.data.text()}}
 const call=d.t=='call';e.waitUntil(self.registration.showNotification(d.title||'LoverQuest',{body:d.body||'',icon:d.icon||'icon-192.png',badge:'icon-192.png',tag:call?'call':'msg',renotify:true,requireInteraction:call,vibrate:call?[600,300,600,300,600,300,600]:[200,100,200],data:{url:'./#chat',t:d.t},actions:call?[{action:'open',title:'📞 Ответить'}]:[]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c){c.navigate&&c.url.indexOf('#chat')<0&&c.navigate('./#chat');return c.focus()}}return clients.openWindow('./#chat')}))});
