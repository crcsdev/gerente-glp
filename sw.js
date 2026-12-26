// Network-first with cache fallback, so the app works offline and updates when online.
// The PDF library is pre-cached (best effort) so exporting also works offline.
const CACHE = 'gerente-glp-v12';
const ASSETS = ['./', './index.html', './manifest.json', './stoic-nacl.js', './icon-192.png', './icon-512.png', './apple-icon.png'];
const PDF_LIB = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(async cache => {
      await cache.addAll(ASSETS);
      try { await cache.add(PDF_LIB); } catch (_) { /* offline on first install: cached on first use instead */ }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
