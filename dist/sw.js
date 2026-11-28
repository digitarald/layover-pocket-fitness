// Bump this version when any cached asset changes.
const prefix = 'layover:' + self.registration.scope + ':';
const cacheName = prefix + 'v8';
const scope = self.registration.scope;
const assets = ['index.html', 'style.css', 'app.js', 'station.jpg', 'fonts/countdown.ttf'].map(path => new URL(path, scope).href);
const entry = assets[0];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  const key = request.mode === 'navigate' && url.href === scope ? entry : url.href;
  if (!assets.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(key) || fetch(request);
  })());
});
