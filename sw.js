// network first, so updates show up; the cached copy is used offline
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open('lifequest').then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req)));
});
