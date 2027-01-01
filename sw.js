const CACHE='brantech-portal-novo-v27';
const CORE=['./','index.html','manifest.webmanifest','icone-portal-192.png','icone-portal-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).catch(()=>{}))); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ const ks=await caches.keys(); await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))); await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  e.respondWith((async()=>{
    try{ const net=await fetch(req); if(net&&net.status===200&&net.type==='basic'){ const c=await caches.open(CACHE); c.put(req,net.clone()); } return net; }
    catch(err){ const cached=await caches.match(req); return cached||caches.match('index.html'); }
  })());
});
