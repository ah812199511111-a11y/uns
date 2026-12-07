/* service worker — own caches only.
   Every cache name carries this app's prefix, and activation removes
   only caches with that prefix, so other apps on the account keep theirs. */
const P = 'uns-';
const V = 'uns-app-v5';
const MEDIA = 'uns-media-v1';
const FONTS = 'uns-fonts-v1';
const CORE = ['./', 'index.html', 'app.js', 'quran.json', 'app.css', 'brand.css', 'brand.config.js', 'brand.js', 'voice.js', 'fonts/aref-400.woff2', 'fonts/aref-700.woff2', 'fonts/amiri-400.woff2', 'fonts/amiri-700.woff2', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-maskable-192.png', 'icon-maskable-512.png', 'art/quran.webp', 'art/beads.webp', 'art/prayer.webp', 'art/sun.webp', 'art/moon.webp', 'art/sleep.webp', 'art/dawn.webp', 'art/bath.webp', 'art/wudu.webp', 'art/mosque.webp', 'art/home.webp', 'art/meal.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k.indexOf(P) === 0 && k !== V && k !== MEDIA && k !== FONTS).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin && (/\/fonts\/p\d+\.woff2$/.test(u.pathname) || /mushaf\.json$/.test(u.pathname))) {
    e.respondWith(caches.open(FONTS).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
    return;
  }
  if (u.origin === location.origin) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((n) => { const cp = n.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return n; }).catch(() => caches.match('index.html'))));
    return;
  }
  // audio and tafsir: cache after first use so heard ayahs work offline
  if (u.hostname === 'everyayah.com' || u.hostname === 'api.alquran.cloud') {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  }
});
