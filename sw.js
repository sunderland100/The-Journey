const CACHE='the-journey-v1-7-3';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./landscape.jpg','./scene-morning.jpg','./scene-day.jpg','./scene-evening.jpg','./scene-night.jpg','./gold-book.jpg','./gold-coin.jpg','./gold-leaf.jpg','./gold-lotus.jpg','./gold-star.jpg','./forest-texture.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('the-journey-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>hit||fetch(r))));});
