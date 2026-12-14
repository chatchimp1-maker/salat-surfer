self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('salat').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
