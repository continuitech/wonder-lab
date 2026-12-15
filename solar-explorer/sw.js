/* Retired worker. Solar Zoom now runs under the main Wonder Lab service worker
   (../sw.js). Devices that installed the old Solar Zoom worker download this
   version on their next visit; it deletes the old Solar Zoom cache, removes itself
   and reloads the page, so the main worker takes over.
   Keep this file until mid-2027, then delete it (and solar-explorer/manifest.webmanifest). */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('solar-zoom')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach((w) => w.navigate(w.url));
  })());
});
