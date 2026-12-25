const V='nafuda-20',SHELL=['./','index.html','app.css','app.js','manifest.webmanifest','antique.woff2','antique-cyr.woff2','kaku.woff2','kaku-bold.woff2','grain.webp','scene-sun.webp','scene-moon.webp','scene-eclipse.webp','scene-film.webp','live-sun.webp','live-moon.webp','live-eclipse.webp','live-film.webp','bebas.woff2','hahmlet.woff2','pixel.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nafuda-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // fresh when online, from the phone when not
  e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
