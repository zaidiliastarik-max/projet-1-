/* Construit www/ à partir du site (dossier donné par WEB_DIR, ../plume par défaut). */
import fs from 'node:fs';import path from 'node:path';import {build} from 'esbuild';
const W=process.env.WEB_DIR||'../plume',O='www';
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/brand',{recursive:true});
for(const f of fs.readdirSync(W))if(f.endsWith('.js')&&!['sw.js','boot.js','accueil.js'].includes(f))fs.copyFileSync(path.join(W,f),path.join(O,f));
for(const f of ['icon.svg','icon-180.png'])fs.copyFileSync(path.join(W,'brand',f),path.join(O,'brand',f));
fs.cpSync(path.join(W,'fonts'),O+'/fonts',{recursive:true});
fs.writeFileSync(O+'/native.css',fs.readFileSync('src/native.css','utf8'));
await build({entryPoints:['src/native.js'],bundle:true,minify:true,format:'iife',target:'safari16.4',outfile:O+'/native.js'});
const ST=process.env.SELFTEST==='1';if(ST)await build({entryPoints:['src/selftest.js'],bundle:true,format:'iife',target:'safari17',outfile:O+'/selftest.js'});
let h=fs.readFileSync(path.join(W,'index.html'),'utf8');
const cut=(re,to='')=>{if(!re.test(h))throw new Error('introuvable : '+re);h=h.replace(re,to)};
/* la page d'accueil et le partage ne servent qu'au site */
cut(/<div id="home">[\s\S]*?(?=<header class="band">)/);cut(/<script src="boot\.js"><\/script>\n/);cut(/\n<script src="accueil\.js"><\/script>/);
cut(/<link rel="stylesheet" href="accueil\.css">/,'<link rel="stylesheet" href="native.css">');cut(/(<meta property="og:[^>]*>\n)+/);
cut(/<link rel="manifest"[^>]*>\n/);cut(/<link rel="artifact-thumbnail"[^>]*>\n/);cut(/<meta name="claude:search"[^>]*>\n/);
cut(/<script src="programme\.js">/,'<script src="native.js"></script>\n<script src="programme.js">');
if(/fonts\.g(oogleapis|static)/.test(h))throw new Error('police en ligne restante');
if(ST)h=h.replace('<script src="native.js"></script>','<script src="native.js"></script>\n<script src="selftest.js"></script>');
fs.writeFileSync(O+'/index.html',h);console.log('www prêt');
