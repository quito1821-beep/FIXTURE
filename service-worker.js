const CACHE_NAME = 'mundial-2026-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  'https://flagcdn.com/w20/mx.png',
  'https://flagcdn.com/w20/kr.png',
  'https://flagcdn.com/w20/za.png',
  'https://flagcdn.com/w20/cz.png',
  'https://flagcdn.com/w20/uy.png',
  'https://flagcdn.com/w20/es.png',
  'https://flagcdn.com/w20/sa.png',
  'https://flagcdn.com/w20/cv.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(['./', './index.html', './manifest.json']);
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).then(response => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });
          return response;
        });
      })
      .catch(() => {
        return caches.match('./index.html');
      })
  );
});
