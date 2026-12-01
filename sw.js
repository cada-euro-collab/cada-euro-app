const VERSION = 'cada-euro-v1.3-pin';

const STATIC = [
  './',
  './index.html',
  './styles.css',
  './app.js?v=1.2.4',
  './swipe2.js?v=1',
  './saldo.js?v=1',
  './idiomas.js?v=7',
  './pin.js?v=1',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-192.png?diseno=3',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(STATIC))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key =>
          key.startsWith('cada-euro-') &&
          key !== VERSION
        ).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (
    request.method !== 'GET' ||
    new URL(request.url).origin !== self.location.origin
  ) return;

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);

    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);

        if (response.ok) {
          await cache.put('./index.html', response.clone());
        }

        return response;
      } catch {
        return await cache.match('./index.html')
          || Response.error();
      }
    }

    const cached = await cache.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response.ok) {
        await cache.put(request, response.clone());
      }

      return response;
    } catch {
      return Response.error();
    }
  })());
});
