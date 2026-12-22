const C='voydi-v54';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'LoverQuest',body:e.data&&e.data.text()}}
 const call=d.t=='call';e.waitUntil(self.registration.showNotification(d.title||'LoverQuest',{body:d.body||'',icon:d.icon||'icon-192.png',badge:'icon-192.png',tag:call?'call':'msg',renotify:true,requireInteraction:call,vibrate:call?[600,300,600,300,600,300,600]:[200,100,200],data:{url:'./#chat',t:d.t},actions:call?[{action:'open',title:'📞 Ответить'}]:[]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c){c.navigate&&c.url.indexOf('#chat')<0&&c.navigate('./#chat');return c.focus()}}return clients.openWindow('./#chat')}))});
