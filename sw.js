const C='cali-3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png','manifest.json','https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/13.5.1/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-compat.js'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const h=new URL(e.request.url);if(e.request.method!=='GET'||(h.origin!==location.origin&&h.host!=='www.gstatic.com'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
