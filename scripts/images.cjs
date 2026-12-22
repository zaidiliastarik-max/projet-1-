/* Icône 1024 px et écran de démarrage, dessinés à partir du logo SVG. */
const {chromium}=require('playwright'),fs=require('fs');const W=process.env.WEB_DIR||'../plume',A='ios/App/App/Assets.xcassets/';
(async()=>{const b=await chromium.launch();const shot=async(w,html,out)=>{const p=await b.newPage({viewport:{width:w,height:w}});await p.setContent('<style>*{margin:0}body{background:#2a3cff;display:grid;place-items:center;height:100vh}svg{display:block}</style>'+html);await p.screenshot({path:out});await p.close()};
const svg=(f,s)=>fs.readFileSync(W+'/brand/'+f,'utf8').replace(/<\?xml.*?\?>/,'').replace(/<svg([^>]*)>/,(m,a)=>`<svg${a.replace(/\s(width|height)="[^"]*"/g,'')} width="${s}" height="${s}">`);
await shot(1024,svg('icon-full.svg',1024),A+'AppIcon.appiconset/AppIcon-512@2x.png');
await shot(2732,svg('icon.svg',420),A+'Splash.imageset/splash-2732x2732.png');for(const n of [1,2])fs.copyFileSync(A+'Splash.imageset/splash-2732x2732.png',A+`Splash.imageset/splash-2732x2732-${n}.png`);await b.close()})();
