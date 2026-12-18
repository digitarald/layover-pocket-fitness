const scope = self.registration.scope;
const prefix = 'layover:' + scope + ':';
const version = prefix + '__REVISION__';
const assets = new Set(__FILES__.map(path => new URL(path, scope).href));
const entry = new URL('index.html', scope).href;

// Wait for existing tabs to close before activating a new bundle. A workout can finish offline.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll([...assets].map(url => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  const key = url.href === scope ? entry : url.href;
  if (!assets.has(key)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(key)) || fetch(request)));
});
