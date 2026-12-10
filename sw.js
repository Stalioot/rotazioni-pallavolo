// Prima la rete (così si vede sempre l'ultima versione), la copia salvata solo senza connessione.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const c = r.clone();
    caches.open('rot').then(k => k.put(e.request, c));
    return r;
  }).catch(() => caches.match(e.request)));
});
