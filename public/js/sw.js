// Service Worker for offline support
const CACHE_NAME = 'wholesale-app-v1';
const urlsToCache = [
  '/',
  '/css/style.css',
  '/css/rtl.css',
  '/js/app.js',
  '/js/offline.js',
  '/js/reports.js',
  '/js/translations.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).catch(() => {
          // Return a custom offline page if needed
          return new Response('Offline - please check your connection', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain'
            })
          });
        });
      })
  );
});
