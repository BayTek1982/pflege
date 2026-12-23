/* Offline-Speicher für den Pflege-Kompass. Die Version setzt das Bau-Skript bei jeder Änderung neu. */
const VERSION="pflege-202612231906-a";
const FILES=["./","index.html","stil.css","daten.js","app.js","manifest.json","icon.svg","icon-192.png","icon-512.png","kompass-start.js","kompass-farben.js","fonts/inter.woff2","fonts/jetbrains-mono.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  /* erst Netz (neuester Stand der Beträge), ohne Internet aus dem Speicher */
  e.respondWith(fetch(r).then(a=>{if(a.ok){const c=a.clone();e.waitUntil(caches.open(VERSION).then(x=>x.put(r,c)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(t=>t||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
