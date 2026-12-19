// Caches the app so the clock and timer still work without Wi-Fi.
const CACHE = 'dockly-v6';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Weather always goes to the network; app files come from the cache first.
  if (e.request.url.includes('open-meteo.com')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
