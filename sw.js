// Offline-Cache: App-Dateien sofort, Scanner-Bibliothek und Schriften beim ersten Abruf.
// Open-Food-Facts-Anfragen gehen immer ins Netz.
const CACHE = 'kuehltruhe-v14';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
// Scanner-Bibliothek fuer Handys ohne eingebauten Barcode-Leser (iPhone, Firefox) gleich mitladen
const ZXING = 'https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))).then(() => c.add(ZXING).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname.endsWith('openfoodfacts.org')) return;
  const own = u.origin === location.origin;
  // eigene Dateien: erst Netz (damit Updates ankommen), sonst Cache; fremde (CDN/Fonts): erst Cache
  e.respondWith(own
    ? fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
        .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
    : caches.match(e.request).then(r => r || fetch(e.request).then(n => {
        const c = n.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return n; })));
});
