/* Plume : fonctionne hors ligne. Changer VERSION à chaque mise à jour. */
const VERSION='plume-v10';
const FILES=['./','index.html','programme.js','grammaire.js','lang-en.js','lang-ar.js','lang-es.js','exos.js','app.js','boot.js','accueil.js','accueil.css','confidentialite.html','fond.webp','fonts/fonts.css','fonts/unbounded-latin-wght-normal.woff2','fonts/plus-jakarta-sans-latin-wght-normal.woff2','fonts/noto-naskh-arabic-arabic-wght-normal.woff2','manifest.webmanifest','brand/icon.svg','brand/icon-180.png','brand/icon-192.png','brand/icon-512.png','brand/icon-full-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
/* Fichiers de l'appli : réseau d'abord (3 s maximum), sinon la copie hors ligne.  */
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const base=new URL(self.registration.scope).pathname,p=u.pathname;
  /* uniquement les fichiers de Plume : ni vidéo, ni autres pages de la même adresse */
  if(u.origin!==location.origin||!p.startsWith(base)||/^forge/i.test(p.slice(base.length))||r.headers.has('range')||p.endsWith('.mp4'))return;
  const own=true,home=p===base||p===base+'index.html';
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:own})||(home?await c.match('index.html'):undefined);
    if(hit&&!own)return hit;
    const net=fetch(own&&r.mode!=='navigate'?new Request(r,{cache:'no-cache'}):r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res});
    if(!hit)return net;
    return Promise.race([net.then(x=>x.ok?x:hit).catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),3000))]);
  }));
});
