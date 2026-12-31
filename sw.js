/* programı telefona saklar, internetsiz açar. Dosyalar değişince sürüm de değişmeli. */
const V='yazboz-6714c8fb6d',F=['./','manifest.json','simge-180.png','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yazboz-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))});