/* Always asks the server for the newest copy; the saved copy is only for offline */
const C="shred-6",F=["./","index.html","foods.json","geist.woff2","manifest.webmanifest","icon-180.png","icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 /* An update just landed: refresh any open copy so it shows straight away */
 if(old.length)for(const w of await self.clients.matchAll({type:"window"}))w.navigate(w.url).catch(()=>{})})()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;e.respondWith(fetch(q.url,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))))});
