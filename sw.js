/* Wonder Lab service worker (root scope).
   BUMP CACHE_NAME ON EVERY RELEASE so families get the new files.
   Our own pages, scripts and styles: network first, so a page never runs with last week's scripts;
   the saved copy is used when offline, or when the network takes more than 3 seconds.
   Everything else (icons, fonts): cache first, refreshed in the background.
   Every path in CORE_ASSETS must exist, or install fails: tools/check.py checks this. */
const CACHE_NAME = 'wonder-lab-v67-2026-12-26';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './shared/wonder.css',
  './shared/wonder.js',
  './shared/journal.js',
  './home-lab/index.html',
  './home-lab/experiments.js',
  './science-heroes/index.html',
  './science-heroes/heroes.js',
  './science-heroes/scenes.js',
  './earth-shaker/index.html',
  './earth-shaker/data.js',
  './dino-explorer/index.html',
  './dino-explorer/data.js',
  './solar-explorer/index.html',
  './solar-explorer/data.js',
  './body-explorer/index.html',
  './body-explorer/data.js',
  './ocean-explorer/index.html',
  './ocean-explorer/data.js',
  './weather-explorer/index.html',
  './weather-explorer/data.js',
  './faiths-explorer/index.html',
  './faiths-explorer/data.js',
  './memory-games/index.html',
  './memory-games/data.js',
  './town-explorer/index.html',
  './town-explorer/data.js',
  './nature-explorer/index.html',
  './nature-explorer/data.js',
  './echo-explorer/index.html',
  './echo-explorer/data.js',
  './machines-explorer/index.html',
  './machines-explorer/data.js',
  './plant-explorer/index.html',
  './plant-explorer/data.js',
  './waves-explorer/index.html',
  './waves-explorer/data.js',
  './builders-explorer/index.html',
  './builders-explorer/data.js',
  './magnet-explorer/index.html',
  './magnet-explorer/data.js',
  './read-explorer/index.html',
  './read-explorer/data.js',
  './melt-explorer/index.html',
  './melt-explorer/data.js',
  './mix-explorer/index.html',
  './mix-explorer/data.js',
  './forces-explorer/index.html',
  './forces-explorer/data.js',
  './float-explorer/index.html',
  './float-explorer/data.js',
  './fractions-explorer/index.html',
  './fractions-explorer/data.js',
  './times-explorer/index.html',
  './times-explorer/data.js',
  './drop-explorer/index.html',
  './drop-explorer/data.js',
  './moon-explorer/index.html',
  './moon-explorer/data.js',
  './parts-explorer/index.html',
  './parts-explorer/data.js',
  './cards-explorer/index.html',
  './cards-explorer/data.js'
];

self.addEventListener('install', (e) => {
  // no-cache: the new version must not be filled with old files from the browser's own cache
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS.map((a) => new Request(a, { cache: 'no-cache' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('wonder-lab') && k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

function stash(req, res) {
  if (res && (res.status === 200 || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE_NAME).then((c) => c.put(req, copy));
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), page = req.mode === 'navigate';
  if (page || (url.origin === self.location.origin && /\.(js|css|html)$/.test(url.pathname))) {
    const saved = () => caches.match(req, { ignoreSearch: page }).then((r) => r || (page ? caches.match('./index.html') : undefined));
    // no-cache: ask the server whether the file has changed, instead of trusting the browser's own copy
    const net = fetch(page ? new Request(req.url, { cache: 'no-cache' }) : new Request(req, { cache: 'no-cache' })).then((res) => stash(req, res));
    const slow = new Promise((resolve) => setTimeout(resolve, 3000)).then(saved);
    e.respondWith(Promise.race([net, slow.then((r) => r || net)]).catch(() => saved().then((r) => r || net)));
    return;
  }
  e.respondWith(caches.match(req).then((cached) => {
    const net = fetch(req).then((res) => stash(req, res)).catch(() => cached);
    return cached || net;
  }));
});
