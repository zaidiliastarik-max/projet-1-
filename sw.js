/* Plume : fonctionne hors ligne. Changer VERSION à chaque mise à jour. */
const VERSION='plume-v3';
const FILES=['./','index.html','programme.js','grammaire.js','lang-en.js','lang-ar.js','lang-es.js','manifest.webmanifest','brand/icon.svg','brand/icon-180.png','brand/icon-192.png','brand/icon-512.png','brand/icon-full-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.hostname==='api.languagetool.org')return;
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
      const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net}));
  }});
