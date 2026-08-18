// Breath Mirror - Offline Cache Service Worker
const CACHE_NAME = 'breath-mirror-v2';
const ASSETS = [
  './',
  './index.html',
  './breath-mirror.html',
  './breathing.html',
  './gallery.html',
  './journal.html',
  './settings.html',
  './css/style.css',
  './js/shared.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request).catch(() => cachedResponse);
    })
  );
});
