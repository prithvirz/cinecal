/* =============================================================================
   CineCal Service Worker — Cache-First Strategy
   Caches the app shell for offline support and fast repeat loads.
   ============================================================================= */

const CACHE_VERSION = 'cinecal-v2.0.0';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/manifest.json',
    '/assets/images/movie_theater_backdrop.png',
    '/assets/images/toxic_poster.png',
    '/assets/images/king_poster.png',
    '/assets/images/ramayana_poster.png',
    '/assets/images/icon-192.png',
];

// External CDN assets to cache on first fetch (cache-then-network)
const CDN_PREFIXES = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
    'https://cdnjs.cloudflare.com',
];

// ── Install: Pre-cache all static assets ────────────────────────────────────
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then(cache => cache.addAll(STATIC_ASSETS))
    );
    self.skipWaiting(); // Activate immediately without waiting for old SW to die
});

// ── Activate: Delete outdated caches ────────────────────────────────────────
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_VERSION)
                    .map(key => caches.delete(key))
            )
        )
    );
    self.clients.claim(); // Take control of all open clients immediately
});

// ── Fetch: Route requests ────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests
    if (request.method !== 'GET') return;

    // Skip TMDB API calls — always go to network (live data)
    if (url.hostname === 'api.themoviedb.org') return;

    // TMDB image CDN — network-first with cache fallback
    if (url.hostname === 'image.tmdb.org') {
        event.respondWith(networkFirstWithCache(request));
        return;
    }

    // CDN assets (fonts, icons) — cache-first
    if (CDN_PREFIXES.some(prefix => request.url.startsWith(prefix))) {
        event.respondWith(cacheFirstWithNetwork(request));
        return;
    }

    // Local app shell — cache-first
    event.respondWith(cacheFirstWithNetwork(request));
});

// ── Strategies ───────────────────────────────────────────────────────────────

/** Cache-first: serve cached if available, fetch + cache otherwise */
async function cacheFirstWithNetwork(request) {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
        const response = await fetch(request);
        if (response && response.status === 200) {
            const cache = await caches.open(CACHE_VERSION);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        // Return offline page for navigation requests
        if (request.mode === 'navigate') {
            return caches.match('/index.html');
        }
        return new Response('Offline', { status: 503 });
    }
}

/** Network-first: try network, fall back to cache (for TMDB images) */
async function networkFirstWithCache(request) {
    try {
        const response = await fetch(request);
        if (response && response.status === 200) {
            const cache = await caches.open(CACHE_VERSION);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        const cached = await caches.match(request);
        return cached || new Response('', { status: 408 });
    }
}
