// Garde l'appli sur l'appareil. Changer le numéro à chaque mise à jour du site.
const V = 'moore-2';
const F = ['./', 'son-images.json', 'son-autres.json', 'andika-400.woff2', 'andika-700.woff2', 'manifest.json', 'icone-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('moore-') && n != V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method == 'GET' && new URL(e.request.url).origin == location.origin)
    e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
