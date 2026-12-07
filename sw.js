/* Hors ligne : l'appli s'ouvre depuis le cache, puis se met à jour en arrière-plan. */
const C="renfo-8a4c5b2e39";
const CORE=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  e.respondWith(caches.open(C).then(async c=>{
    const key=r.mode==="navigate"?"index.html":r;
    const hit=await c.match(key,{ignoreSearch:r.mode==="navigate"});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(key,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
