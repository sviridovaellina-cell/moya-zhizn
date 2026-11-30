// Кэширует только файлы приложения. Записи дневника сюда не попадают и этим файлом не затрагиваются.
const CACHE = 'moya-zhizn-1.0.0-d883b38705';
const FILES = ["app.css","app.js","cormorant-cyrillic.woff2","cormorant-latin.woff2","golos-cyrillic.woff2","golos-latin.woff2","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('moya-zhizn-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(caches.open(CACHE).then((c) => c.match('index.html')).then((r) => r || fetch(e.request))); return; }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
