// Ironclad service worker: network first so a refresh always gets the newest version, cache as offline fallback.
const C='ironclad-v20';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.js','app.css','bodymap.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 /* sync calls (and anything else on another site) go straight to the network, never to the offline copy */
 if(new URL(r.url).origin!==location.origin&&!r.url.includes('fonts.')&&!r.url.includes('cdnjs.cloudflare.com'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&(new URL(r.url).origin===location.origin||(r.url.includes('fonts.')||r.url.includes('cdnjs.cloudflare.com')))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
