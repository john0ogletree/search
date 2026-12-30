// Keeps the catalog page, its script, the catalog data, the poster images and
// the shared files in the browser, so the site opens with no network. The
// network answers first when there is one, and a changed file shows on the
// next visit.

const CACHE = 'search-page-v57';
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const PAGE_CSS = 'https://john0ogletree.github.io/css/search.css';
const SITE = 'https://john0ogletree.github.io/js/site.js?v=1';
const FILES = ['./', './index.html', './search.js', './data/catalog.json'];

// Download every poster in the catalog into the cache, so an offline reload
// works right after the first visit. A failed image does not stop the install.
async function cachePosters(cache) {
  let entries;
  try {
    const response = await fetch('./data/catalog.json', { cache: 'no-cache' });
    if (!response.ok) return;
    entries = await response.json();
  } catch (error) {
    return;
  }
  const queue = (Array.isArray(entries) ? entries : [])
    .map((entry) => (entry && typeof entry.image === 'string' && entry.image
      ? new URL(entry.image, self.location.href)
      : null))
    .filter((url) => url && url.origin === self.location.origin)
    .map((url) => url.href);
  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (response && response.ok) await cache.put(url, response);
      } catch (error) {}
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet and helper script too, so the page keeps
    // its look and theme switch offline. An opaque answer is enough; a
    // failure here does not stop the page cache.
    for (const url of [CSS, PAGE_CSS, SITE]) {
      try {
        const shared = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (shared.ok || shared.type === 'opaque') await cache.put(url, shared);
      } catch (error) {}
    }
    await cachePosters(cache);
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
  const fresh = request.url === CSS || request.url === PAGE_CSS || request.url === SITE || new URL(request.url).origin === self.location.origin;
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
