// Ironclad service worker: network first so a refresh always gets the newest version, cache as offline fallback.
// GitHub Pages lets the browser reuse files for 10 minutes, so our own files are always re-checked (cache: 'no-cache').
// This only stores the app's files. The training log is in localStorage and is never touched here.
const C = 'ironclad-v14b';
const FILES = ['./', 'index.html', 'app.js', 'app.css', 'bodymap.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(
    caches
      .open(C)
      .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
      .catch(() => {})
  );
  self.skipWaiting();
});
self.addEventListener('activate', e =>
  e.waitUntil(
    caches
      .keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('ironclad-') && k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url),
    own = u.origin === location.origin,
    keep = own || r.url.includes('fonts.') || r.url.includes('cdnjs.cloudflare.com'),
    key = own ? u.origin + u.pathname : r; /* app.js?v=1.4 is stored as app.js, so only the newest copy is kept */
  e.respondWith(
    (own ? fetch(r.url, { cache: 'no-cache' }) : fetch(r))
      .then(res => {
        if (res.ok && keep) {
          const cp = res.clone();
          e.waitUntil(caches.open(C).then(c => c.put(key, cp)));
        }
        return res;
      })
      .catch(() => caches.match(key).then(m => m || caches.match('index.html')))
  );
});
