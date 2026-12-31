/* FORGE hors ligne. VERSION est remplacée à la construction. Seuls les fichiers du site passent par ici, jamais les données. */
const VERSION = 'forge-823f3a18fd', FILES = ["acts.js","app.js","boot.js","cal.css","ciqual.js","cloud.js","confidentialite-iphone.html","confidentialite.html","config.js","figs.js","fond.webp","foods.js","icone2-192.png","manifest.webmanifest","plats.js","progs.js","site.css","sport.js","voir.js","vue-bilan.webp","vue-jour.webp","vue-seance.webp","zxing.js","./","fonts/inter.css","fonts/inter-latin.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('forge-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || e.request.headers.has('range')) return;
  if (/\/(plats-reseau|monde)-\d+\.js$/.test(u.pathname)){ e.respondWith(caches.open('gros-1').then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; })))); return; } // gros fichiers : gardés après la première utilisation
  const page = e.request.mode === 'navigate' && u.pathname === new URL(self.registration.scope).pathname;
  e.respondWith(caches.open(VERSION).then(c => c.match(page ? './' : e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});
