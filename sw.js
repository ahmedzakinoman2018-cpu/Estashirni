self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><h1 dir=rtl>لا يوجد اتصال بالإنترنت</h1>',{headers:{'Content-Type':'text/html'}})))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(registration.showNotification(d.title||'استشيرني',{body:d.body,tag:d.tag,renotify:!!d.tag,icon:'icon-192.png',badge:'icon-192.png',dir:'rtl'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./#orders')))});
