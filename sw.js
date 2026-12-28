const V='nafuda-27',SHELL=['./','index.html','app.css?v=27','app.js?v=27','time.js?v=27','manifest.webmanifest','antique.woff2','antique-cyr.woff2','kaku.woff2','kaku-bold.woff2','grain.webp','menu-tall.webp?v=27','menu-wide.webp?v=27','w-sun.webp','w-moon.webp','w-eclipse.webp','w-film.webp','w-sun-tall.webp','w-moon-tall.webp','w-eclipse-tall.webp','w-film-tall.webp','shadow.webp','rain.webp','bebas.woff2','hahmlet.woff2','neon.woff2','kaku-cyr.woff2','kaku-bold-cyr.woff2','hahmlet-cyr.woff2','bebas-cyr.woff2','neon-cyr.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nafuda-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(r,x)=>{if(x.ok){const c=x.clone();return caches.open(V).then(k=>k.put(r,c))}};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const any=()=>caches.open(V).then(async c=>await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('index.html'))||await caches.match(r,{ignoreSearch:true})||undefined);
  /* the page itself: fresh, but never wait more than 2.5 seconds for a slow network */
  if(r.mode==='navigate'){const net=fetch(r).then(x=>{e.waitUntil(Promise.resolve(keep(r,x)));return x});
    e.respondWith(Promise.race([net,new Promise(k=>setTimeout(k,2500)).then(any).then(x=>x||net)]).catch(()=>any().then(x=>x||Response.error())));return}
  /* everything else: from the phone. The address must match exactly, so a new ?v= is never answered with an old file */
  e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r).then(y=>{e.waitUntil(Promise.resolve(keep(r,y)));return y})).catch(()=>any().then(x=>x||Response.error())))});
