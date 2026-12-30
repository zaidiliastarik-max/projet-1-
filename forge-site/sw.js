/* FORGE hors ligne. VERSION est remplacée à la construction. Seuls les fichiers du site passent par ici, jamais les données. */
const VERSION = 'forge-dbb6594080', FILES = ["acts.js","app.js","boot.js","cal.css","ciqual.js","cloud.js","confidentialite-iphone.html","confidentialite.html","config.js","figs.js","fond.webp","foods.js","icone-192.png","manifest.webmanifest","progs.js","site.css","sport.js","vue-bilan.webp","vue-jour.webp","vue-seance.webp","zxing.js","./","fonts/inter.css","fonts/inter-latin.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('forge-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || e.request.headers.has('range')) return;
  const page = e.request.mode === 'navigate' && u.pathname === new URL(self.registration.scope).pathname;
  e.respondWith(caches.open(VERSION).then(c => c.match(page ? './' : e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});
