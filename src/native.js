/* Plume, partie iPhone : ce que le site seul ne sait pas faire. */
import {SystemBars,SystemBarsStyle} from '@capacitor/core';
import {LocalNotifications as LN} from '@capacitor/local-notifications';
import {Haptics,NotificationType} from '@capacitor/haptics';
import {Preferences} from '@capacitor/preferences';
import {Filesystem,Directory,Encoding} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
import {SplashScreen} from '@capacitor/splash-screen';

const SNAP='plume.snapshot',REM='plume.reminder',OKLT='plume.ltok';
const PRIV='https://zaidiliastarik-max.github.io/projet-1-/confidentialite.html';
const $=s=>document.querySelector(s);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const quiet=p=>Promise.resolve(p).catch(()=>{});

/* --- Progression : iOS peut vider le stockage d'une page web, on garde donc une copie côté appli --- */
let timer=0,last='';
const snap=()=>{const o={};Object.keys(localStorage).filter(k=>k.startsWith('plume.')).forEach(k=>o[k]=localStorage.getItem(k));return JSON.stringify(o)};
/* stockage vidé par iOS : ne jamais écraser la copie, le prochain démarrage en a besoin */
const store=()=>{clearTimeout(timer);if(localStorage.getItem('plume.lang')==null)return Promise.resolve();const v=snap();if(v===last)return Promise.resolve();last=v;return quiet(Preferences.set({key:SNAP,value:v}))};
const restore=async()=>{if(localStorage.getItem('plume.lang')!=null)return;const {value}=await Preferences.get({key:SNAP});if(!value)return;
  Object.entries(JSON.parse(value)).forEach(([k,v])=>{if(localStorage.getItem(k)==null)localStorage.setItem(k,v)})};

/* --- Rappel quotidien : 14 jours programmés d'avance, renouvelés à chaque ouverture --- */
const pad=n=>String(n).padStart(2,'0'),dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const MSG=['Une série de 12 et c\'est plié.','Tes chapitres fragiles t\'attendent.','Cinq minutes pour garder le rythme.','Une petite dictée aujourd\'hui ?','Chaque faute revue est une faute en moins.'];
const ns=()=>{const l=get('plume.lang','fr');return l&&l!=='fr'?'plume.'+l+'.':'plume.'};
const doneToday=()=>{const n=ns();return(get(n+'days',{})[dkey(new Date())]?.tot||0)>=get(n+'goal',20)};
const plan=async()=>{const IDS=Array.from({length:14},(_,i)=>({id:100+i}));await LN.cancel({notifications:IDS});
  const r=get(REM,null);if(!r?.on)return;const[h,m]=r.at.split(':').map(Number),now=new Date(),list=[];
  for(let i=0;i<14;i++){const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,h,m,0);if(at<=now||(i===0&&doneToday()))continue;
    list.push({id:100+i,title:'Plume',body:MSG[(at.getDate()+at.getMonth())%MSG.length],schedule:{at}})}
  if(list.length)await LN.schedule({notifications:list})};
const setRem=r=>{localStorage.setItem(REM,JSON.stringify(r));store()};
let wasDone=false,planT=0;
const replan=()=>{clearTimeout(planT);planT=setTimeout(()=>quiet(plan()),400)};
const card=()=>{const r=get(REM,{on:false,at:'18:30'}),el=document.createElement('div');el.className='card';el.id='remCard';
  el.innerHTML=`<h3 style="margin-top:0">Rappel quotidien</h3><p class="muted small" id="remSt" role="status" style="margin-top:0"></p><div class="bar" style="margin-bottom:0"><button id="remOn"></button><label class="muted small" id="remLab">Heure <input type="time" id="remAt" value="${r.at}"></label></div>`;
  $('#v-aujourdhui').append(el);
  const show=(t)=>{const c=get(REM,{on:false,at:'18:30'});$('#remOn').textContent=c.on?'Couper le rappel':'Activer le rappel';$('#remOn').className=c.on?'':'blue';$('#remLab').hidden=!c.on;
    $('#remSt').textContent=t||(c.on?`Une notification à ${c.at.replace(':',' h ')}, sauf si ton objectif du jour est déjà atteint.`:'Reçois une notification pour ne pas casser ta série de jours.')};
  show();
  $('#remOn').onclick=async()=>{const c=get(REM,{on:false,at:'18:30'});if(!c.on){let p;try{p=await LN.requestPermissions()}catch(e){}if(p?.display!=='granted'){show('Les notifications sont bloquées. Autorise-les dans Réglages, Notifications, Plume.');return}}
    setRem({...c,on:!c.on});show();await quiet(plan())};
  $('#remAt').onchange=e=>{if(!e.target.value)return;setRem({...get(REM,{on:true}),at:e.target.value});show();replan()}};

window.__plumeNative={
  boot:async()=>{await quiet(Promise.race([restore(),new Promise(ok=>setTimeout(ok,3000))]))},
  ready:()=>{quiet(SystemBars.setStyle({style:SystemBarsStyle.Dark}));card();
    $('footer .wrap')?.insertAdjacentHTML('beforeend',` <a href="${PRIV}" target="_blank" rel="noopener">Confidentialité et aide</a>`);
    wasDone=doneToday();replan();quiet(SplashScreen.hide());
    LN.addListener('localNotificationActionPerformed',()=>{location.hash='aujourdhui'});},
  saved:()=>{clearTimeout(timer);timer=setTimeout(store,800);const d=doneToday();if(d!==wasDone){wasDone=d;replan()}},
  answer:ok=>{quiet(Haptics.notification({type:ok?NotificationType.Success:NotificationType.Error}))},
  consent:()=>{if(localStorage.getItem(OKLT))return true;
    const y=window.confirm('Envoyer ton texte à LanguageTool ?\n\nPour le corriger, Plume envoie ton texte à LanguageTool, un service en ligne (LanguageTooler GmbH, Allemagne). N\'y mets pas de données privées. On ne te le redemandera pas.');
    if(y){localStorage.setItem(OKLT,'1');store()}return y},
  share:async(name,data)=>{const f=await Filesystem.writeFile({path:name,data,directory:Directory.Cache,encoding:Encoding.UTF8});await Share.share({title:'Sauvegarde Plume',files:[f.uri]})}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)store();else if($('#remCard'))replan()});
