const C="kibla-v1";
const FILES=["./","index.html","kern.js","orte.txt","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","fonts/alegreya-sans-latin-500-normal.woff2","fonts/alegreya-sans-latin-800-normal.woff2","fonts/alegreya-sans-latin-ext-500-normal.woff2","fonts/alegreya-sans-latin-ext-800-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("kibla-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||c.match("index.html")))))});
