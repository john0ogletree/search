// Keeps the catalog page, its script, the catalog data and the shared files in
// the browser, so the site opens with no network. The network answers first
// when there is one, and a changed file shows on the next visit.

const CACHE = 'search-page-v46';
const CSS = 'https://css.jao.life/kernel.css';
const SITE = 'https://js.jao.life/site.js?v=1';
const TIP = 'https://tip.jao.life/tip.embed.js';
const FILES = ['./', './index.html', './search.js', './data/catalog.json'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet, helper script and tip widget too, so the
    // page keeps its look, theme switch and tip badge offline. An opaque
    // answer is enough; a failure here does not stop the page cache.
    for (const url of [CSS, SITE, TIP]) {
      try {
        const shared = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (shared.ok || shared.type === 'opaque') await cache.put(url, shared);
      } catch (error) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE && key.startsWith('search-page-')).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  // Every own file and the shared files are asked for with 'no-cache', so a
  // changed file shows on the next visit instead of waiting on the host's
  // stored copy.
  const fresh = request.url === CSS || request.url === SITE || request.url === TIP || new URL(request.url).origin === self.location.origin;
  const network = fresh
    ? fetch(request, { cache: 'no-cache' })
    : fetch(request);
  event.respondWith(
    network
      .then((response) => {
        const own = new URL(request.url).origin === self.location.origin;
        if (response && (own || fresh) && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true, ignoreVary: true })
        .then((hit) => hit || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
