// Service Worker khusus PT. Elsa Jaya Spunbond - Invoice App
// Terisolasi penuh agar tidak pernah menimpa atau mengganggu cache PWA lain di GitHub Pages.
const CACHE_PREFIX = 'ejs-invoice-shell-';
const CACHE_NAME = CACHE_PREFIX + 'v1';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest-ejs-invoice.json?v=1',
  './icons/ejs-invoice-192.png',
  './icons/ejs-invoice-512.png',
  './icons/ejs-invoice-maskable-192.png',
  './icons/ejs-invoice-maskable-512.png',
  './icons/ejs-invoice-apple-180.png',
  './icons/ejs-invoice-favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // PENTING: Hanya hapus cache lama milik aplikasi ini (prefix ejs-invoice-shell-)
  // agar cache milik PWA lain di domain username.github.io tetap aman 100%.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Jangan pernah cache request ke Google Apps Script / domain eksternal
  // agar setiap pembaruan deployment Google Script langsung auto-update.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Batasi hanya untuk request di dalam scope folder PWA ini saja
  if (!req.url.startsWith(self.registration.scope)) {
    return;
  }

  // Network-First untuk shell PWA, fallback ke cache jika sedang offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
