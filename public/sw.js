const CACHE_PREFIX = '9gate-pwa-';
const OFFLINE_CACHE = CACHE_PREFIX + 'offline-v1';
const PAGE_CACHE = CACHE_PREFIX + 'pages-v1';
const ASSET_CACHE = CACHE_PREFIX + 'assets-v1';
const ACTIVE_CACHES = new Set([OFFLINE_CACHE, PAGE_CACHE, ASSET_CACHE]);
const OFFLINE_PAGE = '/offline.html';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    await cache.add(new Request(OFFLINE_PAGE, { cache: 'reload' }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && !ACTIVE_CACHES.has(key))
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function save(cache, request, response, limit) {
  const policy = response.headers.get('Cache-Control') || '';
  if (response.status !== 200 || response.type !== 'basic' || response.redirected ||
      /\b(?:private|no-store)\b/i.test(policy)) return;
  try {
    await cache.put(request, response.clone());
    const keys = await cache.keys();
    await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map(key => cache.delete(key)));
  } catch {
    // Storage might be unavailable. The network response is still usable.
  }
}

async function getPage(request) {
  const cache = await caches.open(PAGE_CACHE);
  try {
    const response = await fetch(request);
    if (response.headers.get('Content-Type')?.includes('text/html')) {
      await save(cache, request, response, 24);
    }
    return response;
  } catch {
    return await cache.match(request) ||
      await caches.match(OFFLINE_PAGE, { cacheName: OFFLINE_CACHE }) ||
      Response.error();
  }
}

async function getAsset(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  await save(cache, request, response, 64);
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.search) return;
  if (request.mode === 'navigate' && !/^\/(?:tools|api|admin|tim-kiem)(?:\/|$)/.test(url.pathname)) {
    event.respondWith(getPage(request));
  } else if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(getAsset(request));
  }
});
