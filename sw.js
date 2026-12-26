const C='atondu-8',F=["./", "index.html", "manifest.webmanifest", "imbue.woff2", "figtree.woff2", "ale.png?v=8", "icono-180.png?v=8", "icono-192.png?v=8", "icono-512.png?v=8", "icono-maskable-512.png?v=8"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(cuatri|egunargi|atondu)-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// sarearekin bertsio berria (gehienez 2,5 s itxaronda); sarerik gabe, gordetakoa
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const net=fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r});
 const old=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):undefined));
 e.respondWith(new Promise(ok=>{const t=setTimeout(()=>old().then(r=>r&&ok(r)),2500);net.then(r=>{clearTimeout(t);ok(r)},()=>old().then(r=>ok(r||Response.error())))}))});
