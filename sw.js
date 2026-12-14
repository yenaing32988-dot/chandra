const CACHE='chandrasurya-final-v63.0';
const FILES=['./index.html','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('chandrasurya-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const scope=new URL(self.registration.scope);if(!u.pathname.startsWith(scope.pathname))return;const nav=e.request.mode==='navigate';const key=nav?new URL('index.html',scope).href:e.request; e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(key);if(hit)return hit;try{return await fetch(e.request)}catch{return Response.error()}})());});
