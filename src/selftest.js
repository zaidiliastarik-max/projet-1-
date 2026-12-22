/* Autotest, inclus seulement si SELFTEST=1 (jamais dans la version envoyée à Apple). Résultats écrits dans Documents/selftest.txt */
import {Capacitor,SystemBars} from '@capacitor/core';
import {LocalNotifications as LN} from '@capacitor/local-notifications';
import {Preferences} from '@capacitor/preferences';
import {Haptics} from '@capacitor/haptics';
import {Filesystem,Directory,Encoding} from '@capacitor/filesystem';
const R=[],errs=[];addEventListener('error',e=>errs.push(e.message));addEventListener('unhandledrejection',e=>errs.push('promesse : '+(e.reason?.message||e.reason)));
const t=async(n,f)=>{let r;try{r=await Promise.race([f(),new Promise((_,k)=>setTimeout(()=>k(new Error('délai dépassé')),30000))])}catch(e){r='ERREUR '+(e.message||e)}R.push((r===true?'OK ':'KO ')+n+(r===true?'':' : '+r))};
const wait=ms=>new Promise(k=>setTimeout(k,ms)),$=s=>document.querySelector(s);
addEventListener('load',async()=>{await wait(2500);
  const second=(await Preferences.get({key:'selftest'})).value==='1';
  if(!second){
    await t('appli native iOS',async()=>Capacitor.getPlatform()==='ios'||Capacitor.getPlatform());
    await t('choix de langue affiché',async()=>!$('#lp').hidden);
    $('[data-lang="fr"]').click();await wait(500);
    await t('polices incluses chargées',async()=>{await document.fonts.ready;await document.fonts.load('700 20px Unbounded');return [...document.fonts].some(f=>f.family.includes('Unbounded')&&f.status==='loaded')});
    await t('couleurs',async()=>getComputedStyle($('header')).backgroundColor!=='rgba(0, 0, 0, 0)');
    await t('barre d\'état',async()=>{await SystemBars.setStyle({style:'DARK'});return true});
    await t('vibrations',async()=>{await Haptics.notification({type:'SUCCESS'});return true});
    await t('notifications disponibles',async()=>Array.isArray((await LN.getPending()).notifications));
    await t('carte du rappel',async()=>!!$('#remCard'));
    if(!speechSynthesis.getVoices().length)await wait(1500);R.push(speechSynthesis.getVoices().length?'OK voix de dictée':'À VÉRIFIER sur un vrai iPhone : voix de dictée (aucune dans ce simulateur)');
    $('#startDay').click();await wait(400);let n=0;for(;n<12&&!$('#again');n++){const b=$('#pBox [data-o]')||$('#pBox [data-w]');if(b)b.click();else{$('#wi').value='x';$('#wf').requestSubmit()}await wait(60);$('#nx').click();await wait(60)}
    await t('série de 12 exercices',async()=>!!$('#again')||'bloquée à '+n);
    await t('correction en ligne',async()=>{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:'Il a manger.',language:'fr'})});return (await r.json()).matches.length>0});
    await wait(1200);await t('copie durable',async()=>JSON.parse((await Preferences.get({key:'plume.snapshot'})).value)['plume.days'].includes('"tot":12'));
    await Preferences.set({key:'selftest',value:'1'});
    localStorage.clear(); /* simule un nettoyage par iOS : le prochain lancement doit tout retrouver */
  }else await t('progression retrouvée après effacement du stockage web',async()=>/"tot":12/.test(localStorage.getItem('plume.days')||'')&&$('#rn').textContent==='12');
  await t('aucune erreur JavaScript',async()=>!errs.length||errs.join(' | '));
  await Filesystem.writeFile({path:second?'selftest2.txt':'selftest1.txt',data:R.join('\n')+'\nFIN\n',directory:Directory.Documents,encoding:Encoding.UTF8});
});
