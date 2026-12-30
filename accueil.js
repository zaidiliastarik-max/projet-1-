/* Page d'accueil du site : démonstration de correction et entrée dans l'appli. */
{const R=document.documentElement,$=s=>document.querySelector(s),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
if(R.classList.contains('out')){
const v=$('#home video'),out=$('#a-o'),inp=$('#a-i'),still=matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData;
let io;
const enter=lang=>{io?.disconnect();v.pause();R.classList.remove('out');if(/accueil/.test(location.search))history.replaceState(null,'','./');scrollTo(0,0);
  if(lang)document.querySelector(`#lgrid [data-lang="${lang}"]`)?.click();else(document.querySelector('#lp:not([hidden]) #lgrid button')||$('#startDay'))?.focus({preventScroll:true})};
$('#home').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)enter(b.dataset.go==='app'?'':b.dataset.go)});
if(localStorage.getItem('plume.lang'))document.querySelectorAll('.a-b').forEach(b=>b.textContent='Reprendre');
if(!still){v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('on'),{once:true});io=new IntersectionObserver(([x])=>x.isIntersecting&&!document.hidden?v.play().catch(()=>{}):v.pause());io.observe(v)}
/* l'exemple est corrigé sur place ; toute autre phrase passe par LanguageTool */
const EX=inp.value,DEMO=[[4,2,'ont','C\'est le verbe avoir : on peut dire « avaient ».'],[7,6,'mangé','Après « ont », il faut le participe passé : on dirait « mordu », pas « mordre ».'],[14,5,'toutes','Il s\'accorde avec « les pommes » : féminin pluriel.'],[43,6,'achetées','« que » remplace les pommes et se trouve avant « avais » : le participe s\'accorde.']];
const show=(t,L)=>{out.replaceChildren();if(!L.length){out.append(el('p','Aucune faute trouvée.','a-fix'));return}
  const p=el('p',null,'a-fix');let at=0;L.forEach(([o,n,j])=>{p.append(t.slice(at,o),el('mark',j||'(à supprimer)'));at=o+n});p.append(t.slice(at));
  const ul=el('ul');L.slice(0,5).forEach(([o,n,j,why])=>{const li=el('li'),d=el('div');d.append(el('s',t.slice(o,o+n)),' ',el('b',j));li.append(d,el('span',why));ul.append(li)});
  out.append(p,ul);if(L.length>5)out.append(el('p',`Et ${L.length-5} de plus : ouvre l'appli pour tout voir.`,'a-n'))};
const quiz=()=>{const d=el('div',null,'a-quiz'),q=el('p','À toi : les photos que tu as ___ sont belles.'),b=el('div'),r=el('p',null,'a-n');r.setAttribute('role','status');
  ['pris','prises'].forEach((w,i)=>{const x=el('button',w);x.type='button';x.onclick=()=>{b.querySelectorAll('button').forEach((y,k)=>{y.disabled=true;y.className=k===1?'ok':k===i?'ko':''});r.textContent=(i?'Exact. ':'Pas tout à fait. ')+'« que » remplace les photos, avant « as » : prises.'};b.append(x)});
  d.append(q,b,r);out.append(d)};
const demo=()=>{show(EX,DEMO);quiz()};demo();
$('#a-f').onsubmit=async e=>{e.preventDefault();const raw=inp.value;if(!raw.trim()){inp.focus();return}if(raw===EX){demo();return}
  const go=e.target.querySelector('button');if(go.disabled)return;go.disabled=true;out.replaceChildren(el('p','Correction en cours…','a-n'));
  try{const x=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:raw,language:'fr'})});if(!x.ok)throw x.status;let last=0;
    show(raw,((await x.json()).matches||[]).filter(m=>m.length&&m.replacements?.length).sort((a,b)=>a.offset-b.offset).filter(m=>m.offset>=last&&(last=m.offset+m.length)).map(m=>[m.offset,m.length,m.replacements[0].value,m.message]))
  }catch(c){out.replaceChildren(el('p',c===429?'Trop de demandes : réessaie dans une minute.':'La correction n\'a pas pu se faire. Vérifie ta connexion et réessaie.','a-n'))}go.disabled=false};
}else if(/(^|\.)(netlify\.app|github\.io|localhost)$/.test(location.hostname)&&/^https?:$/.test(location.protocol)){
const a=el('a','Présentation de Plume');a.href='./?accueil';const c=el('a','Confidentialité et aide');c.href='confidentialite.html';const p=el('p',null,'a-liens');p.append(a,c);$('footer .wrap')?.append(p)}}
