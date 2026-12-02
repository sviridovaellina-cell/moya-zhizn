// Кэширует только файлы приложения. Записи дневника сюда не попадают и этим файлом не затрагиваются.
const CACHE = 'moya-zhizn-1.6.0-1d39ee6ded';
const FILES = ["app.css","app.js","cormorant-cyrillic.woff2","cormorant-latin.woff2","deco-cashmere-corner.webp","deco-cashmere-div.webp","deco-cashmere-tile.webp","deco-cashmere-top.webp","deco-chocolate-corner.webp","deco-chocolate-div.webp","deco-chocolate-tile.webp","deco-chocolate-top.webp","deco-evening-corner.webp","deco-evening-div.webp","deco-evening-tile.webp","deco-evening-top.webp","deco-ginger-corner.webp","deco-ginger-div.webp","deco-ginger-tile.webp","deco-ginger-top.webp","deco-lilac-corner.webp","deco-lilac-div.webp","deco-lilac-tile.webp","deco-lilac-top.webp","deco-meadow-corner.webp","deco-meadow-div.webp","deco-meadow-tile.webp","deco-meadow-top.webp","deco-peony-corner.webp","deco-peony-div.webp","deco-peony-tile.webp","deco-peony-top.webp","deco-roses-corner.webp","deco-roses-div.webp","deco-roses-tile.webp","deco-roses-top.webp","deco-silk-bg.webp","deco-silk-corner.webp","deco-silk-div.webp","deco-silk-tile.webp","deco-silk-top.webp","golos-cyrillic.woff2","golos-latin.woff2","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('moya-zhizn-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(caches.open(CACHE).then((c) => c.match('index.html')).then((r) => r || fetch(e.request))); return; }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
