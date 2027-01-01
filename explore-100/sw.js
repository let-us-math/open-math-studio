// Increment the cache version on every release. Limit intercepts to this folder.
const prefix='ms-e100-'+self.registration.scope+'-',cacheName=prefix+'v2.0';
const base=['index.html','catalogue.js','base.css','home.css','engine.js','lab.js','levels.js','films.js','journey.js','solutions.js','field.js','home.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(base))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const url=e.request.url;if(e.request.method!=='GET'||!url.startsWith(self.registration.scope))return;
 const path=url.slice(self.registration.scope.length).split('?')[0]||'index.html';
 if(!base.includes(path)&&path!=='equations.woff'&&!/^lessons\/[a-z0-9-]+\.js$/.test(path))return;
 e.respondWith((async()=>{let c=await caches.open(cacheName),hit=await c.match(path);if(hit)return hit;
 const r=await fetch(e.request);if(r.ok)try{await c.put(path,r.clone())}catch{}return r})())
});
self.addEventListener('message',e=>{if(/^[a-z0-9-]+$/.test(e.data?.lesson||''))e.waitUntil((async()=>{let c=await caches.open(cacheName);for(let path of ['equations.woff','lessons/'+e.data.lesson+'.js'])if(!await c.match(path))await c.add(path)})())});
