importScripts('./exercise-sketches.js');

// Bump this version when any cached asset changes.
const prefix = 'layover:' + self.registration.scope + ':';
const cacheName = prefix + 'v30';
const scope = self.registration.scope;
const assets = ['index.html', 'style.css', 'app.js', 'planner.js', 'wall-print.js', 'exercises.js', 'bowls.js', 'planner.css', 'workout.css', 'exercise-sketches.js', ...exerciseSketchAssets, 'art/full-body.webp', 'art/upper-body.webp', 'art/legs-core.webp', 'art/stretches.webp', 'fonts/countdown.ttf', 'app.webmanifest', 'icons/layover.svg', 'icons/apple-touch-icon.png', 'icons/layover-192.png', 'icons/layover-512.png'].map(path => new URL(path, scope).href);
const entry = assets[0];
const reviewAssets = ['index.html','planners.css','planners.js','squat.webp','push-up.webp','lunge.webp','side-reach.webp']
  .map(file => new URL('design/planners/' + file, scope).href);
self.addEventListener('message', event => {
  if (event.data === 'cache-planner-review') {
    event.waitUntil(caches.open(cacheName).then(async cache => {
      const missing = [];
      for (const url of reviewAssets) {
        if (!await cache.match(url)) missing.push(url);
      }
      if (missing.length) await cache.addAll(missing);
    }));
  }
});

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const urls = await caches.match(reviewAssets[0]) ? assets.concat(reviewAssets) : assets;
    await cache.addAll(urls.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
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
  let key = url.href;
  if (request.mode === 'navigate') {
    if (key === scope) key = entry;
    if (key === new URL('design/planners/', scope).href) key = reviewAssets[0];
  }
  if (!assets.includes(key) && !reviewAssets.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(key) || fetch(request);
  })());
});
