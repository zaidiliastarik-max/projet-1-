const PLUME_MAIN=()=>{
const $=s=>document.querySelector(s);
const STANDALONE=!(window.claude&&typeof window.claude.use==='function');
const LANGS=window.PLUME_LANGS||{};
let LANG=(()=>{try{const l=JSON.parse(localStorage.getItem('plume.lang'));return l==='fr'||LANGS[l]?l:null}catch(e){return null}})();
const CUR=LANG||'fr',FR=CUR==='fr';
const K=s=>FR?'plume.'+s:'plume.'+CUR+'.'+s;
const FRC={code:'fr',nom:'Français',natif:'Français',de:'de français',en:'en français',lt:'fr',voice:'fr-FR',tts:'fr',dir:'ltr',titre:'Tout réapprendre, du CP à la terminale',intro:"chapitres de grammaire, d'orthographe et de conjugaison, classés par niveau."};
const LC=FR?FRC:LANGS[CUR];
const nz=s=>LC.norm?LC.norm(String(s)):String(s);
const dirA=s=>{const m=String(s??'').match(/[A-Za-zÀ-ÿ\u0590-\u08FF]/);return m&&/[\u0590-\u08FF]/.test(m[0])?' dir="rtl"':''};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}window.__plumeSync?.(k)};
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dayAgo=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d};
const today=()=>dkey(new Date());
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).trim().replace(/[’`]/g,"'").replace(/\s+/g,' ');
const CATS=['homophone','accord','conjugaison','participe passé','accent','orthographe d\'usage','ponctuation','majuscule','syntaxe','grammaire','vocabulaire'];

let book=load(K('book'),[]),score=load(K('score'),{ok:0,tot:0,dict:0}),days=load(K('days'),{}),th=load(K('th'),{}),miss=load(K('miss'),[]),seen=load(K('seen'),{}),thd=load(K('thd'),{}),gen=load(K('gen'),[]),goal=load(K('goal'),20);
const D=()=>days[today()]||(days[today()]={ok:0,tot:0,c:0,f:0,w:0,d:0,dok:0});
const saveAll=()=>{save(K('days'),days);save(K('th'),th);save(K('miss'),miss);save(K('seen'),seen);save(K('score'),score);save(K('thd'),thd)};

const FICHES=FR?[
{id:'a',t:'a / à',c:'homophone',r:'« a » est le verbe avoir. « à » est une préposition.',a:'Remplace par « avait » : si ça marche, c\'est « a ».',e:['Il a faim. (il avait faim)','Je vais à Paris.']},
{id:'et',t:'et / est',c:'homophone',r:'« et » relie deux éléments. « est » est le verbe être.',a:'Remplace par « était » : si ça marche, c\'est « est ».',e:['Il est grand et fort.']},
{id:'son',t:'son / sont',c:'homophone',r:'« son » est un déterminant possessif. « sont » est le verbe être au pluriel.',a:'Remplace par « étaient » : si ça marche, c\'est « sont ».',e:['Ils sont venus avec son frère.']},
{id:'on',t:'on / ont',c:'homophone',r:'« on » est un pronom sujet. « ont » est le verbe avoir au pluriel.',a:'Remplace par « il » → on ; par « avaient » → ont.',e:['On sait qu\'ils ont raison.']},
{id:'ces',t:'ces / ses / c\'est / s\'est',c:'homophone',r:'« ces » montre (ces livres-là), « ses » possède (les siens), « c\'est » = cela est, « s\'est » se place devant le participe d\'un verbe pronominal.',a:'« c\'est » → « cela est » ; « s\'est » → « se sont » au pluriel.',e:['C\'est l\'enfant qui s\'est perdu avec ses amis.','Regarde ces nuages.']},
{id:'ce',t:'ce / se',c:'homophone',r:'« se » accompagne un verbe pronominal (se lever). « ce » accompagne un nom ou signifie « cela ».',a:'Si tu peux dire « me » à la place (je me lève), c\'est « se ».',e:['Il faut se lever tôt.','Ce matin, ce que je veux…']},
{id:'ou',t:'ou / où',c:'homophone',r:'« ou » = ou bien. « où » indique le lieu ou le temps.',a:'Remplace par « ou bien » : si ça marche, pas d\'accent.',e:['Où vas-tu, à la mer ou à la montagne ?']},
{id:'er',t:'-é / -er / -ez',c:'conjugaison',r:'Après une préposition (à, de, pour) ou un autre verbe : infinitif -er. Après avoir ou être : participe -é. Avec « vous » : -ez.',a:'Remplace par « vendre » / « vendu » : « vendre » → -er ; « vendu » → -é.',e:['On a acheté (vendu) des pommes.','Il faut les trouver (vendre).']},
{id:'ppe',t:'Participe passé avec être',c:'participe passé',r:'Avec « être », le participe s\'accorde avec le sujet (et pour les verbes pronominaux, en général aussi).',a:'Demande « qui est … ? » : c\'est le sujet qui décide.',e:['Elles sont parties.','Elles se sont levées.']},
{id:'ppa',t:'Participe passé avec avoir',c:'participe passé',r:'Avec « avoir », pas d\'accord avec le sujet. On accorde seulement avec le COD placé avant le verbe.',a:'Pose « quoi ? » : si la réponse est placée avant, accorde.',e:['Elle a mangé des pommes.','Les pommes qu\'elle a mangées.']},
{id:'gn',t:'Accord dans le groupe nominal',c:'accord',r:'Déterminant, nom et adjectif prennent le même genre et le même nombre, y compris l\'adjectif attribut.',a:'Repère le déterminant : « mes, des, les » annoncent un -s.',e:['mes parents','des rues désertes']},
{id:'sv',t:'Accord sujet-verbe',c:'accord',r:'Le verbe s\'accorde avec son sujet, même s\'il est loin ou repris par « qui ».',a:'« qui » reprend le mot juste avant : des pommes qui étaient.',e:['Les pommes qui étaient bonnes.','C\'est moi qui ai raison.']},
{id:'leur',t:'leur / leurs',c:'accord',r:'Devant un verbe, « leur » (= à eux) ne prend jamais de -s. Devant un nom pluriel, « leurs » prend un -s.',a:'Remplace par « lui » : si ça marche, pas de -s.',e:['Je leur donne leurs cahiers.']},
{id:'tout',t:'tout / tous / toute(s)',c:'accord',r:'Devant un nom, « tout » s\'accorde. Devant un adjectif, il reste invariable, sauf devant un adjectif féminin qui commence par une consonne.',a:'« tout » adverbe = « complètement ».',e:['Tous les jours.','Ils sont tout contents. Elle est toute petite.']},
{id:'fut',t:'-ai / -ais (futur ou conditionnel)',c:'conjugaison',r:'Futur : je mangerai. Conditionnel : je mangerais.',a:'Passe à « nous » : nous mangerons → -ai ; nous mangerions → -ais.',e:['Demain, je viendrai.','Si je pouvais, je viendrais.']},
{id:'peu',t:'peu / peut / peux',c:'homophone',r:'« peu » = pas beaucoup. « peut / peux » = verbe pouvoir.',a:'Remplace par « pouvait » : si ça marche, c\'est le verbe.',e:['Il peut manger un peu.','Je peux, tu peux.']},
{id:'quel',t:'quel(le) / qu\'elle',c:'homophone',r:'« qu\'elle » = que + elle. « quel » accompagne un nom.',a:'Remplace par « qu\'il » : si ça marche, c\'est « qu\'elle ».',e:['Quelle chance qu\'elle soit là !']},
{id:'la',t:'la / là / l\'a',c:'homophone',r:'« la » est un article ou un pronom, « là » un lieu, « l\'a » = le/la + avoir.',a:'« l\'a » → « l\'avait » ; « là » → « ici ».',e:['Il l\'a posée là, sur la table.']},
{id:'quand',t:'quand / quant / qu\'en',c:'homophone',r:'« quand » = lorsque ou question de temps ; « quant » est toujours suivi de à, au, aux ; « qu\'en » = que + en.',a:'« quant » ne vit jamais sans « à ».',e:['Quand pars-tu ?','Quant à moi, je reste.','Qu\'en penses-tu ?']},
{id:'ni',t:'ni / n\'y',c:'homophone',r:'« ni » relie des négations (ni… ni). « n\'y » = ne + y.',a:'Passe à l\'affirmatif : « il n\'y a pas » → « il y a ».',e:['Il n\'y a plus de pain, ni de lait.']},
{id:'sa',t:'sa / ça',c:'homophone',r:'« sa » est un possessif (la sienne). « ça » = cela.',a:'Remplace par « cela » : si ça marche, c\'est « ça ».',e:['Ça lui plaît, sa nouvelle maison.']},
{id:'mais',t:'mais / mes / met',c:'homophone',r:'« mais » marque l\'opposition, « mes » est un possessif pluriel, « met / mets » vient de mettre.',a:'« mais » → « cependant » ; « met » → « mettait ».',e:['Il met mes gants, mais il a froid.']},
{id:'plur',t:'Pluriel des noms',c:'orthographe d\'usage',r:'En général -s. -au, -eau, -eu → -x (sauf pneus, bleus, landaus). -al → -aux (sauf bals, carnavals, chacals, festivals, récitals, régals). Sept noms en -ou prennent -x : bijou, caillou, chou, genou, hibou, joujou, pou.',a:'« Viens mon chou, mon bijou, mon joujou, sur mes genoux, et jette des cailloux à ce hibou plein de poux. »',e:['des chevaux, des festivals, des genoux']},
{id:'acc',t:'Accents : é, è, ê',c:'accent',r:'é en fin de syllabe ; è devant une syllabe muette ; ê remplace souvent un ancien « s ».',a:'ê : cherche un mot de la même famille avec un s : forêt → forestier.',e:['élève, fête (festival), hôpital (hospitalier)']},
{id:'maj',t:'Majuscules',c:'majuscule',r:'Majuscule en début de phrase, aux noms propres, aux pays et aux habitants (les Français), mais pas aux langues, aux adjectifs, aux jours ni aux mois.',a:'Le peuple prend la majuscule, la langue non.',e:['Les Français parlent français.','lundi 3 mars']}
]:[];
const PROG=FR?(window.PLUME_PROG||{levels:['CP','CE1','CE2','CM1','CM2','6e','5e','4e','3e','Seconde','Première','Terminale'],lv:{},fiches:[],items:[]}):{levels:LC.levels,lv:{},fiches:LC.fiches,items:LC.items};
const LEVELS=PROG.levels.concat(['Mes chapitres']);const LVI=n=>{const i=LEVELS.indexOf(n);return i<0?LEVELS.length:i};
FICHES.forEach(f=>{f.n=PROG.lv[f.id]||'CM1'});FICHES.push(...PROG.fiches);
let chap=load(K('chap'),[]).filter(c=>c&&c.id&&c.t&&Array.isArray(c.e));
FICHES.push(...chap.map(c=>(c.n='Mes chapitres',c)));
FICHES.sort((a,b)=>(LVI(a.n)*2+(a.c==='grammaire'?0:1))-(LVI(b.n)*2+(b.c==='grammaire'?0:1)));
const DOM=f=>f.c==='grammaire'?'Grammaire':f.c==='conjugaison'?'Conjugaison':f.c==='vocabulaire'?'Vocabulaire':'Orthographe';
const FI=Object.fromEntries(FICHES.map(f=>[f.id,f]));

/* banque : c = choix, w = à écrire, f = trouve la faute */
const RAW=[
['c','a',"Il ___ oublié ses clés.","a|à",0],['c','a',"Nous partons ___ midi.","a|à",1],['c','a',"Elle ___ trois frères.","a|à",0],['c','a',"Un verre ___ eau.","a|à",1],['c','a',"Il ___ faim depuis ce matin.","a|à",0],['c','a',"Je vais ___ la piscine.","a|à",1],
['f','a',"Il à fini son travail avant le dîner.","à","a"],['f','a',"Je pense a toi tous les jours.","a","à"],
['c','et',"Le ciel ___ bleu.","et|est",1],['c','et',"Du pain ___ du beurre.","et|est",0],['c','et',"Le chat ___ le chien dorment.","et|est",0],['c','et',"Ma sœur ___ plus âgée que moi.","et|est",1],
['f','et',"Le gâteau et délicieux.","et","est"],['f','et',"Il fait froid est humide.","est","et"],
['c','son',"Ils ___ arrivés en retard.","son|sont",1],['c','son',"Elle a perdu ___ sac.","son|sont",0],['c','son',"Où ___ mes lunettes ?","son|sont",1],['c','son',"Il prend ___ vélo.","son|sont",0],
['f','son',"Les enfants son très sages aujourd'hui.","son","sont"],['f','son',"Elle a oublié sont parapluie.","sont","son"],
['c','on',"___ ne sait jamais.","On|Ont",0],['c','on',"Ils ___ fini leurs devoirs.","on|ont",1],['c','on',"Les voisins ___ déménagé.","on|ont",1],['c','on',"___ ira au cinéma demain.","On|Ont",0],
['f','on',"Mes amis on adoré le film.","on","ont"],['f','on',"Ont se retrouve à huit heures.","Ont","On"],
['c','ces',"___ la première fois que je viens.","C'est|S'est|Ses",0],['c','ces',"Il ___ blessé au genou.","c'est|s'est|ses",1],['c','ces',"___ chaussures-là sont trop petites.","Ces|Ses|C'est",0],['c','ces',"Elle ___ trompée de route.","c'est|s'est|ses",1],['c','ces',"Il téléphone à ___ propres parents.","ces|ses|c'est",1],['c','ces',"___ toi qui as raison.","C'est|S'est|Ses",0],
['f','ces',"Ces vrai que la route est longue.","Ces","C'est"],['f','ces',"Il ses endormi devant la télévision.","ses","s'est"],
['c','ce',"Il faut ___ dépêcher.","ce|se",1],['c','ce',"Ils vont ___ marier en juin.","ce|se",1],['c','ce',"___ livre est passionnant.","Ce|Se",0],['c','ce',"Dis-moi ___ que tu penses.","ce|se",0],
['f','ce',"Il faut ce lever tôt demain.","ce","se"],['f','ce',"Se matin, il pleuvait.","Se","Ce"],
['c','ou',"___ vas-tu ?","Ou|Où",1],['c','ou',"Thé ___ café ?","ou|où",0],['c','ou',"Je ne sais pas ___ il habite.","ou|où",1],['c','ou',"Le jour ___ je suis né, il neigeait.","ou|où",1],
['f','ou',"Dis-moi ou tu as rangé la clé.","ou","où"],
['c','er',"Nous avons ___ des pommes.","acheté|acheter",0],['c','er',"Je dois ___ mes devoirs.","terminé|terminer",1],['c','er',"Elle a ___ la porte.","fermé|fermer|fermez",0],['c','er',"Il vient de ___ son train.","raté|rater",1],['c','er',"Vous ___ trop vite.","parlé|parler|parlez",2],['c','er',"Je vais ___ mes cousins.","visité|visiter",1],
['w','er',"J'ai (manger) ___ trop de chocolat.","mangé"],['w','er',"Il faut (ranger) ___ ta chambre.","ranger"],['w','er',"Avez-vous (terminer) ___ vos devoirs ?","terminé"],['w','er',"Pour (gagner) ___, il faut s'entraîner.","gagner"],
['f','er',"Nous avons commencer le match en retard.","commencer","commencé"],['f','er',"Il aime chanté sous la douche.","chanté","chanter"],
['w','ppe',"Mes sœurs sont (arriver) ___ hier.","arrivées"],['w','ppe',"La porte est (rester) ___ ouverte.","restée"],['w','ppe',"Paul et moi, nous sommes (partir) ___ tôt.","partis"],['w','ppe',"Elles se sont (lever) ___ à l'aube.","levées"],
['c','ppe',"Les filles sont ___ au parc.","allé|allées|allés",1],['c','ppe',"Il est ___ à l'heure.","venu|venue|venus",0],['c','ppe',"Elles sont ___ tôt.","parti|parties|partis",1],
['f','ppe',"Elle est allé se coucher tôt.","allé","allée"],['f','ppe',"Les invités sont arrivé en avance.","arrivé","arrivés"],
['w','ppa',"Elles ont (chanter) ___ toute la soirée.","chanté"],['w','ppa',"Les photos que j'ai (prendre) ___ sont floues.","prises"],['w','ppa',"Ma voiture ? Je l'ai (vendre) ___ hier.","vendue"],['w','ppa',"Nous avons (finir) ___ le repas.","fini"],
['c','ppa',"Les lettres qu'il a ___ sont touchantes.","écrit|écrites|écrits",1],['c','ppa',"Elle a ___ ses devoirs.","fait|faite|faits",0],['c','ppa',"Elle a ___ une lettre.","écrit|écrite",0],
['f','ppa',"Ils ont mangés toute la tarte.","mangés","mangé"],['f','ppa',"La robe que j'ai acheté est bleue.","acheté","achetée"],
['w','gn',"Des chaussures (noir) ___.","noires"],['w','gn',"Les (petit) ___ chats dorment.","petits"],['w','gn',"Une maison (ancien) ___.","ancienne"],
['c','gn',"Ce sont de ___ amies.","bon|bonne|bonnes",2],['c','gn',"Des résultats ___.","excellent|excellents|excellentes",1],['c','gn',"Je suis venu avec mes ___.","parent|parents",1],['c','gn',"Des fleurs très ___.","joli|jolies|jolis",1],
['f','gn',"J'ai lu deux livre cet été.","livre","livres"],['f','gn',"Les rues étaient désert ce soir-là.","désert","désertes"],
['w','sv',"Les élèves (écouter, présent) ___ le professeur.","écoutent"],['w','sv',"C'est moi qui (avoir, présent) ___ raison.","ai"],['w','sv',"Le bruit des voitures (gêner, présent) ___ les voisins.","gêne"],
['c','sv',"Toi et moi ___ d'accord.","sommes|sont|êtes",0],['c','sv',"La plupart des gens ___ venus.","est|sont",1],['c','sv',"Les fleurs du jardin ___ fanées.","est|sont",1],['c','sv',"Les pommes qui ___ bonnes.","était|étaient",1],['c','sv',"Le chat des voisins ___ noir.","est|sont",0],
['f','sv',"Les pommes qui était sur la table ont disparu.","était","étaient"],['f','sv',"Mes parents travaille beaucoup.","travaille","travaillent"],
['c','leur',"Je ___ ai prêté mon stylo.","leur|leurs",0],['c','leur',"Ils ont vendu ___ maison.","leur|leurs",0],['c','leur',"Elles promènent ___ chiens.","leur|leurs",1],['c','leur',"Ils ont pris ___ manteaux.","leur|leurs",1],
['w','leur',"Ils ont oublié (leur) ___ cartables.","leurs"],['f','leur',"Je leurs ai dit la vérité.","leurs","leur"],
['c','tout',"___ la classe a ri.","Tout|Toute|Toutes",1],['c','tout',"Elle est ___ émue.","tout|toute",0],['c','tout',"Je les ai ___ invités.","tout|tous",1],['c','tout',"Elle est ___ rouge.","tout|toute",1],['c','tout',"___ les élèves sont là.","Tout|Tous",1],['c','tout',"Il est ___ surpris.","tout|tous",0],
['f','tout',"Tout les matins, je bois un café.","Tout","Tous"],
['c','fut',"Je te ___ demain sans faute.","téléphonerai|téléphonerais",0],['c','fut',"Je ___ bien un café, s'il vous plaît.","voudrai|voudrais",1],['c','fut',"Demain, je ___ te voir.","viendrai|viendrais",0],['c','fut',"Si j'avais le temps, je ___.","viendrai|viendrais",1],
['w','fut',"Si j'étais riche, je (voyager) ___ partout.","voyagerais"],['w','fut',"L'année prochaine, je (partir) ___ au Canada.","partirai"],
['f','fut',"Quand j'aurai le temps, je lirais ce roman.","lirais","lirai"],
['c','peu',"Tu ___ venir avec nous.","peu|peux|peut",1],['c','peu',"Il a ___ dormi.","peu|peut",0],['c','peu',"Il ___ venir ce soir.","peu|peut",1],['c','peu',"J'en veux un ___.","peu|peut",0],
['f','peu',"On peu le faire ensemble.","peu","peut"],
['c','quel',"___ heure est-il ?","Quel|Quelle|Qu'elle",1],['c','quel',"Il faut ___ parte maintenant.","quelle|qu'elle",1],['c','quel',"Je pense ___ a raison.","quelle|qu'elle",1],['c','quel',"___ belle journée !","Quelle|Qu'elle",0],
['f','quel',"Je crois quelle a oublié.","quelle","qu'elle"],
['c','la',"Il est ___, derrière la porte.","la|là|l'a",1],['c','la',"Elle ___ appelé hier.","la|là|l'a",2],['c','la',"Passe-moi ___ clé.","la|là|l'a",0],['c','la',"Pose-le ___.","la|là|l'a",1],['c','la',"Il ___ déjà vu.","la|là|l'a",2],
['f','la',"Je là vois tous les jours.","là","la"],
['c','quand',"___ viens-tu ?","Quand|Quant|Qu'en",0],['c','quand',"___ à moi, je reste ici.","Quand|Quant|Qu'en",1],['c','quand',"___ penses-tu, de ce film ?","Quand|Quant|Qu'en",2],
['f','quand',"Quand à lui, il préfère attendre.","Quand","Quant"],
['c','ni',"Il ___ a plus de pain.","ni|n'y",1],['c','ni',"Il ne boit ___ vin ni bière.","ni|n'y",0],['f','ni',"Je ni suis jamais allé.","ni","n'y"],
['c','sa',"___ me fait plaisir.","Sa|Ça",1],['c','sa',"Elle range ___ chambre.","sa|ça",0],['f','sa',"Sa va bien, merci.","Sa","Ça"],
['c','mais',"Il est fatigué ___ content.","mais|mes|met",0],['c','mais',"J'ai rangé ___ affaires.","mais|mes|met",1],['c','mais',"Il ___ la table.","mais|mes|met",2],
['f','mais',"Je voudrais venir mes je suis malade.","mes","mais"],
['w','plur',"un cheval, des ___","chevaux"],['w','plur',"un genou, des ___","genoux"],['w','plur',"un bateau, des ___","bateaux"],['w','plur',"un festival, des ___","festivals"],['w','plur',"un journal, des ___","journaux"],
['c','plur',"Des ___ sur la route.","pneus|pneux",0],['c','plur',"Des ___ dans la rivière.","cailloux|caillous",0],['f','plur',"Les journals du matin sont arrivés.","journals","journaux"],
['c','acc',"Ma ___ vient dîner.","mère|mére|mêre",0],['c','acc',"Il a ___ son repas.","préparé|preparé|prèparé",0],['c','acc',"La ___ est pleine de champignons.","forêt|forét|forèt",0],['c','acc',"C'est la ___ fois.","première|premiére|premiêre",0],['c','acc',"Elle va au ___ ce soir.","théâtre|théatre|thèâtre",0],
['f','acc',"Mon frere est plus grand que moi.","frere","frère"],['f','acc',"Elle a reçu une tres bonne note.","tres","très"],
['c','maj',"Les ___ adorent le fromage.","Français|français",0],['c','maj',"Il apprend l'___.","Allemand|allemand",1],['c','maj',"J'habite à ___.","paris|Paris",1],['c','maj',"Nous partons ___ prochain.","Lundi|lundi",1],['c','maj',"Elle parle ___.","Anglais|anglais",1],
['f','maj',"Nous partirons en espagne cet été.","espagne","Espagne"],['f','maj',"Rendez-vous Mardi à dix heures.","Mardi","mardi"]
];
const mk=r=>r[0]==='c'?{k:r[2]+'|'+r[1],t:'c',th:r[1],q:r[2],o:r[3].split('|'),a:r[4]}:r[0]==='w'?{k:r[2]+'|'+r[1],t:'w',th:r[1],q:r[2],r:r[3].split('|')}:r[0]==='p'?{k:r[2]+'|'+r[3]+'|'+r[1],t:'p',th:r[1],s:r[2],tg:r[3],cons:r[4]}:{k:r[2]+'|'+r[1],t:'f',th:r[1],s:r[2],bad:r[3],fix:r[4]};
const BANK=(FR?RAW:[]).concat(PROG.items).map(mk);
const pool=()=>BANK.concat(gen.filter(x=>FI[x.th]));
const byKey=k=>pool().find(x=>x.k===k);

/* maîtrise et faiblesses */
const mastery=id=>{const h=th[id]||[];if(!h.length)return null;const l=h.slice(-8);return l.reduce((a,b)=>a+b,0)/l.length};
const level=id=>{const m=mastery(id),n=(th[id]||[]).length;return m==null?0:m<.5?1:(m<.8||n<5)?2:3};
const LV=['à découvrir','fragile','en progrès','acquis'];
const textErr=id=>{const lim=Date.now()-30*864e5;return book.filter(b=>b.fiche===id&&b.d>lim).length};
let start=load(K('start'),0);const tmpD={},thd0=id=>thd[id];
const hsh=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return(h>>>0)/4294967296};
/* miss : retire les exercices qui n'existent plus ; thd : retrouve la dernière date de travail des chapitres anciens */
miss=miss.filter(byKey);BANK.forEach(x=>{if(th[x.th]?.length&&seen[x.k]&&!thd0(x.th))tmpD[x.th]=Math.max(tmpD[x.th]||0,seen[x.k])});Object.assign(thd,tmpD);
const ageD=id=>thd[id]?(Date.now()-thd[id])/864e5:0;
/* ordre : chapitres commencés mais pas acquis, puis nouveaux chapitres, puis acquis */
const weight=id=>{const m=mastery(id),l=level(id),te=Math.min(textErr(id),8)*.35;if(m==null)return(LVI(FI[id]?.n)>=start?1:.6)+hsh(id+today())*.3+te;return l===3?(1-m)+te:1.35+(1-m)*2+te+hsh(id+today())*.1};
/* chapitres acquis à revoir : après 7 jours, les plus anciens d'abord */
const dueList=()=>FICHES.map(f=>f.id).filter(id=>level(id)===3&&ageD(id)>=7).sort((a,b)=>thd[a]-thd[b]);
const weakest=n=>FICHES.map(f=>f.id).sort((a,b)=>weight(b)-weight(a)).slice(0,n);

/* navigation */
const VIEWS=['aujourdhui','programme','entrainement','corriger','dictee','fiches','progres'];
const route=()=>{let v=location.hash.slice(1);if(v==='exercices')v='entrainement';if(!VIEWS.includes(v))v='aujourdhui';
VIEWS.forEach(n=>{$('#v-'+n).hidden=n!==v});$('#nav').dataset.v=v;document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+v));{const nv=$('#nav'),ca=nv.querySelector('[aria-current]');if(ca&&nv.scrollWidth>nv.clientWidth)nv.scrollTo({left:ca.offsetLeft-nv.clientWidth/2+ca.offsetWidth/2,behavior:'smooth'})}
if(v==='aujourdhui')renderToday();if(v==='progres')renderProg();if(v==='programme')renderProgramme();if(v==='entrainement'&&!S&&!inLesson)renderPick();};
addEventListener('hashchange',route);
const go=v=>{if(location.hash==='#'+v)route();else location.hash=v};

/* --------- Aujourd'hui --------- */
const streak=()=>{let n=0,i=(days[today()]?.tot||0)>=goal?0:1;for(;;i++){const d=days[dkey(dayAgo(i))];if(d&&d.tot>=goal)n++;else break}return n};
const pctRange=(from,to)=>{let ok=0,tot=0;for(let i=from;i<to;i++){const d=days[dkey(dayAgo(i))];if(d){ok+=d.ok;tot+=d.tot}}return tot?ok/tot:null};
const renderToday=()=>{const d=D(),p=Math.min(1,d.tot/goal),C=2*Math.PI*52;
$('#rg').setAttribute('stroke-dasharray',`${p*C} ${C}`);$('#rg').style.opacity=p?1:0;$('#rn').textContent=d.tot;$('#rgoal').textContent=goal;
$('#rmsg').textContent=d.tot>=goal?'Objectif atteint !':d.tot?'Continue !':'';$('#goal').value=String(goal);
const s=streak(),pc=d.tot?Math.round(d.ok/d.tot*100):null;
$('#tstats').innerHTML=`<div class="stat"><b>${s}</b><span>jour${s>1?'s':''} d'affilée</span></div><div class="stat"><b>${pc==null?'–':pc+' %'}</b><span>de réussite aujourd'hui</span></div><div class="stat"><b>${miss.length}</b><span>erreur${miss.length>1?'s':''} à revoir</span></div>`;
$('#startRev').hidden=!miss.length;
const w=weakest(3);const du=dueList().length;$('#why').textContent='La série ciblée mélange tes erreurs à revoir et ces chapitres : '+w.map(i=>FI[i].t).join(', ')+'.'+(du?` Plus une révision de ${du>1?'chapitres acquis':'chapitre acquis'} à ne pas oublier (${du} à revoir).`:'');
$('#weak').innerHTML=w.map(id=>{const m=mastery(id),l=level(id),te=textErr(id);return`<div class="card"><span class="lvl l${l}">${LV[l]}</span><h3 style="margin:8px 0 4px">${esc(FI[id].t)}</h3><p class="muted small" style="margin:0 0 6px">${m==null?'Pas encore travaillée':'Réussite récente : '+Math.round(m*100)+' %'}${thd[id]&&Date.now()-thd[id]>7*864e5?' · pas revue depuis '+Math.floor((Date.now()-thd[id])/864e5)+' jours':''}${te?' · '+te+' faute'+(te>1?'s':'')+' dans tes textes':''}</p><div class="bar" style="margin:6px 0 0"><button class="blue" data-train="${id}">M'entraîner</button><button data-fiche="${id}">La règle</button></div></div>`}).join('');
drawChart($('#c7'),7,true);};
$('#goal').onchange=e=>{goal=+e.target.value;save(K('goal'),goal);renderToday()};
$('#startDay').onclick=()=>startSession(buildTarget(),'Série ciblée du jour');
$('#startRev').onclick=()=>startSession(buildReview(),'Révision de mes erreurs');
document.addEventListener('click',e=>{const t=e.target.closest('[data-train]');if(t){startSession(buildTheme(t.dataset.train),'Règle : '+FI[t.dataset.train].t);return}
const f=e.target.closest('[data-fiche]');if(f)openFiche(f.dataset.fiche)});

/* --------- Constitution des séries --------- */
const N=12;
const fresh=list=>list.map(x=>[x,(seen[x.k]||0)+Math.random()*36e5]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
const buildReview=()=>shuffle(miss.map(byKey).filter(Boolean)).slice(0,N);
const buildTheme=id=>fresh(pool().filter(x=>x.th===id)).slice(0,N);
const buildTarget=()=>{const out=buildReview().slice(0,4),P=pool();dueList().slice(0,3).forEach(id=>{const x=fresh(P.filter(x=>x.th===id&&!out.includes(x)))[0];if(x)out.push(x)});const ws=weakest(4),tw=ws.reduce((a,i)=>a+weight(i),0)||1;
ws.forEach(id=>{const n=Math.max(1,Math.round((N-out.length)*weight(id)/tw));fresh(P.filter(x=>x.th===id&&!out.includes(x))).slice(0,n).forEach(x=>out.push(x))});
if(out.length<N)fresh(P.filter(x=>!out.includes(x))).slice(0,N-out.length).forEach(x=>out.push(x));
return shuffle(out.slice(0,N))};
const buildMix=()=>fresh(pool()).slice(0,N);

/* --------- Lecteur d'exercices --------- */
let S=null,inLesson=false;
const renderPick=()=>{inLesson=false;$('#pick').hidden=false;$('#play').hidden=true;$('#nRev').textContent=miss.length;$('#pRev').disabled=!miss.length;
renderChips();
$('#genTh').innerHTML=FICHES.map(f=>`<option value="${f.id}">${esc(f.t)}</option>`).join('');$('#genTh').value=weakest(1)[0];
$('#bankN').textContent=`Banque : ${pool().length} exercices, dont ${gen.length} créés pour toi. Raccourcis : touches 1, 2, 3 pour répondre, Entrée pour continuer.`;};
$('#pTarget').onclick=()=>startSession(buildTarget(),'Série ciblée');
$('#pMix').onclick=()=>startSession(buildMix(),'Série mélangée');
$('#pRev').onclick=()=>startSession(buildReview(),'Révision de mes erreurs');
$('#pQuit').onclick=()=>{S=null;renderPick()};
const startSession=(items,name,opt)=>{inLesson=false;if(!items.length){go('entrainement');return}
S={items,i:0,ok:0,combo:0,best:0,name,done:false,th:{},test:!!opt?.test,lr:{}};if(location.hash!=='#entrainement')location.hash='entrainement';
$('#pick').hidden=true;$('#play').hidden=false;showItem();};
const blank=q=>esc(q).replace('___','<span class="blank">?</span>');
const showItem=()=>{const n=S.items.length;$('#pBar').style.width=(S.i/n*100)+'%';
if(S.i>=n)return endSession();
const x=S.items[S.i];S.done=false;$('#pInfo').textContent=`${S.name} · ${S.i+1} / ${n}${FI[x.th]&&!S.name.includes(FI[x.th].t)?' · '+FI[x.th].t:''}`;
let h='';
if(x.t==='c')h=`<p class="muted small">Choisis la bonne réponse</p><p class="q"${dirA(x.q)}>${blank(x.q)}</p><div class="opts"${dirA(x.o.join(' '))}>${shuffle(x.o.map((o,i)=>[o,i])).map(([o,i],p)=>`<button data-o="${i}" data-p="${p+1}"><kbd>${p+1}</kbd>${esc(o)}</button>`).join('')}</div>`;
else if(x.t==='w')h=`<p class="muted small">Écris la forme correcte</p><p class="q"${dirA(x.q)}>${blank(x.q)}</p><form id="wf" class="bar"><input type="text" id="wi" dir="auto" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse"><button class="blue">Valider</button></form>`;
else h=`<p class="muted small">${x.t==='p'?esc(x.cons):'Clique sur le mot qui contient une faute'}</p><div class="words q"${dirA(x.s)}>${x.s.split(' ').map((w,i)=>`<button data-w="${i}">${esc(w)}</button>`).join('')}</div>`;
$('#pBox').innerHTML=h+'<div id="fb"></div>';
if(x.t==='w')$('#wi').focus({preventScroll:true});else $('#pBox').querySelector('button')?.focus({preventScroll:true});const pr=$('#play').getBoundingClientRect();if(pr.top<0||pr.top>innerHeight*.5)scrollTo({top:scrollY+pr.top-12,behavior:'smooth'});};
const strip=w=>w.replace(/^[¿¡«"(]+/,'').replace(/[.,;:!?…،؛؟»")]+$/,'');
const answer=(ok,shown)=>{const x=S.items[S.i];S.done=true;const lv0=level(x.th);window.__plumeNative?.answer(ok);if(!ok)(S.wrong=S.wrong||[]).push({x,shown});thd[x.th]=Date.now();
const d=D();d.tot++;if(ok)d.ok++;score.tot++;if(ok)score.ok++;if(S.test){const n=FI[x.th]?.n;const r=S.lr[n]=S.lr[n]||[0,0];r[1]++;if(ok)r[0]++}
(th[x.th]=th[x.th]||[]).push(ok?1:0);th[x.th]=th[x.th].slice(-12);seen[x.k]=Date.now();
if(ok){miss=miss.filter(k=>k!==x.k);S.ok++;S.combo++;S.best=Math.max(S.best,S.combo)}else{if(!miss.includes(x.k))miss.push(x.k);S.combo=0}
saveAll();
const c=$('#combo');c.textContent=S.combo>=3?`${S.combo} d'affilée !`:'';c.classList.remove('pop');void c.offsetWidth;if(S.combo>=3)c.classList.add('pop');
const f=FI[x.th],up=level(x.th)===3&&lv0<3?`<p class="lvup pop">Chapitre acquis : ${esc(f?.t||'')}</p>`:'',gl=d.tot===goal?'<p class="hand" style="color:var(--ok)">Objectif du jour atteint !</p>':'';
$('#fb').innerHTML=`<div class="card" style="margin-top:18px"><p class="hand" style="margin:0;${ok?'color:var(--ok)':''}">${ok?'Juste !':'Pas tout à fait.'}</p>${shown?`<p class="pair" style="margin:4px 0">${shown}</p>`:''}<p style="margin:4px 0">${esc(x.why||f?.r||'')}</p>${f?`<p class="note">${esc(f.a)}</p>`:''}${up}${gl}<div class="bar"><button class="main" id="nx">Suivant</button><button data-fiche="${x.th}">Voir la fiche</button></div></div>`;$('#nx').focus({preventScroll:true});$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'});};
$('#pBox').addEventListener('click',e=>{if(!S)return;const x=S.items[S.i];
if(e.target.id==='nx'){S.i++;showItem();return}
if(S.done)return;
const b=e.target.closest('[data-o]');if(b&&x.t==='c'){const i=+b.dataset.o,ok=i===x.a;b.classList.add(ok?'good':'bad');b.parentNode.querySelector(`[data-o="${x.a}"]`).classList.add('good');answer(ok,ok?'':`La bonne réponse : <b>${esc(x.o[x.a])}</b>`);return}
const w=e.target.closest('[data-w]');
if(w&&x.t==='p'){const ws=[...w.parentNode.children],tk=ws.map(el=>strip(el.textContent)),tw=x.tg.split(' ').map(strip);let st=-1;
for(let i=0;i+tw.length<=tk.length;i++)if(tw.every((t,j)=>tk[i+j]===t)){st=i;break}
const i=+w.dataset.w,ok=st>=0&&i>=st&&i<st+tw.length;if(!ok)w.classList.add('bad');if(st>=0)for(let j=st;j<st+tw.length;j++)ws[j].classList.add('good');
answer(ok,`Réponse : <b>${esc(x.tg)}</b>`);return}
if(w&&x.t==='f'){const ws=[...w.parentNode.children],bi=ws.findIndex(el=>strip(el.textContent)===x.bad),ok=ws[+w.dataset.w]===ws[bi];
if(!ok)w.classList.add('bad');if(bi>=0)ws[bi].classList.add('good');answer(ok,`<s>${esc(x.bad)}</s> → <b>${esc(x.fix)}</b>`)}});
$('#pBox').addEventListener('submit',e=>{e.preventDefault();if(!S||S.done)return;const x=S.items[S.i],v=norm($('#wi').value);if(!v)return;
const ok=x.r.some(r=>nz(norm(r)).toLowerCase()===nz(v).toLowerCase());$('#wi').classList.add(ok?'good':'bad');$('#wi').readOnly=true;
const near=!ok&&x.r.some(r=>fold(nz(norm(r)))===fold(nz(v)));answer(ok,ok?`<b>${esc(x.r[0])}</b>`:`<s>${esc(v)}</s> → <b>${esc(x.r[0])}</b>${near?'<br><span class="near">Presque : seul un accent ou un signe manque.</span>':''}`)});
document.addEventListener('keydown',e=>{if(!S||$('#play').hidden||$('#v-entrainement').hidden)return;const x=S.items[S.i];if(!x)return;
if(S.done&&e.key==='Enter'&&e.target.id!=='nx'&&!e.target.closest('[data-fiche]')){e.preventDefault();S.i++;showItem();return}
if(!S.done&&x.t==='c'&&/^[1-4]$/.test(e.key)&&e.target.tagName!=='INPUT'){$(`[data-p="${e.key}"]`)?.click()}});
const endSession=()=>{if(S.test)return endTest();const n=S.items.length,p=Math.round(S.ok/n*100),d=D();
$('#pInfo').textContent=S.name+' terminée';$('#combo').textContent='';
const ws=[...new Set(S.items.map(x=>x.th))].map(id=>`<span class="lvl l${level(id)}">${esc(FI[id].t)} : ${LV[level(id)]}</span>`).join(' ');
$('#pBox').innerHTML=`<p class="q">Score : <b>${S.ok} / ${n}</b> (${p} %) · meilleure série : ${S.best}</p><p class="hand">${p===100?'Parfait, rien à redire !':p>=75?'Très bien, ça rentre !':p>=50?'Bon travail, on consolide.':'Courage : relis les fiches et recommence, c\'est comme ça qu\'on progresse.'}</p>
<p class="muted">Aujourd'hui : ${d.tot} / ${goal} exercices${d.tot>=goal?' : objectif atteint.':'.'}</p><div class="chips" style="margin:10px 0">${ws}</div>${S.wrong?.length?`<h3 style="margin-top:22px">À retenir de cette série</h3><div class="cards">${S.wrong.map(({x,shown})=>`<div class="card"><p class="small muted" style="margin:0 0 4px">${esc(FI[x.th]?.t||'')}</p><p style="margin:0 0 4px"${dirA(x.q||x.s)}>${esc((x.q||x.s).replace('___','…'))}</p><p class="pair" style="margin:0">${shown}</p></div>`).join('')}</div>`:''}
<div class="bar"><button class="main" id="again">Nouvelle série ciblée</button>${miss.length?`<button id="rev2">Revoir mes erreurs (${miss.length})</button>`:''}<button id="back">Choisir une règle</button></div>`;
$('#again').onclick=()=>startSession(buildTarget(),'Série ciblée');$('#rev2')&&($('#rev2').onclick=()=>startSession(buildReview(),'Révision de mes erreurs'));$('#back').onclick=()=>{S=null;renderPick()};$('#again').focus();};

/* --------- Claude : correction et création --------- */
let sample=null,tts=null,lastFix='';
const st=$('#st');
const THLIST=FICHES.map(f=>`${f.id} = ${f.t}`).join(' ; ');
const PROMPT=t=>`Tu es un professeur ${LC.de} bienveillant${FR?'':', pour un élève francophone'}. Corrige le texte ci-dessous${FR?'':' écrit '+LC.en} (orthographe, grammaire, conjugaison, accords, accents, ponctuation, majuscules). Ne change pas le style ni le sens, ne corrige que les vraies fautes.${FR?'':' Rédige "regle", "astuce" et "bilan" en français.'}
Réponds UNIQUEMENT en JSON valide :
{"corrige":"le texte entier corrigé","fautes":[{"faux":"le passage fautif EXACTEMENT comme écrit dans le texte (un à trois mots)","juste":"la forme correcte","categorie":"une parmi : ${CATS.join(', ')}","fiche":"l'identifiant de la fiche qui correspond le mieux parmi : ${THLIST} ; chaîne vide si aucune","regle":"la règle en une ou deux phrases simples","astuce":"un moyen mnémotechnique ou test pratique"}],"bilan":"une phrase encourageante qui dit quel point travailler en priorité"}
Liste les fautes dans l'ordre du texte. Si aucune faute, "fautes":[].
TEXTE :
"""${t}"""`;
const showCopy=(t,f)=>{let h='',i=0;f.forEach((e,k)=>{const p=t.indexOf(e.faux,i);if(p<0)return;h+=esc(t.slice(i,p))+`<mark class="err" data-k="${k}" tabindex="0">${esc(e.faux)}<ins>${esc(e.juste)}</ins></mark>`;i=p+e.faux.length});
h+=esc(t.slice(i));$('#out').innerHTML=h;$('#out').hidden=false;$('#txt').hidden=true;$('#edit').hidden=false};
const renderErrs=f=>{$('#errs').innerHTML=f.length?f.map((e,k)=>`<div class="card" id="e${k}"><span class="tag">${esc(e.categorie)}</span>
<div class="pair"><s>${esc(e.faux)}</s> → <b>${esc(e.juste)}</b></div><p style="margin:6px 0 0">${esc(e.regle)}</p><p class="note"><span class="hand">Astuce :</span> ${esc(e.astuce)}</p>${FI[e.fiche]?`<div class="bar" style="margin-bottom:0"><button class="blue" data-train="${e.fiche}">M'entraîner sur « ${esc(FI[e.fiche].t)} »</button></div>`:''}</div>`).join('')
:'<div class="empty">Aucune faute trouvée. Bravo !</div>'};
const hl=k=>{document.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));document.querySelectorAll(`[data-k="${k}"],#e${k}`).forEach(x=>x.classList.add('on'));$('#e'+k)?.scrollIntoView({block:'nearest',behavior:'smooth'})};
$('#out').addEventListener('click',e=>{const m=e.target.closest('mark');if(m)hl(m.dataset.k)});
$('#out').addEventListener('keydown',e=>{const m=e.target.closest('mark');if(m&&e.key==='Enter')hl(m.dataset.k)});
$('#go').onclick=async()=>{const raw=$('#txt').value,t=raw.trim();if(!t){st.textContent='Écris ou colle un texte d\'abord.';return}
if(!sample)return ltCorrect(raw,t);
if(t.length>6000){st.textContent='Texte trop long : 6000 caractères maximum.';return}
$('#go').disabled=true;st.textContent='Correction en cours…';
try{const r=await sample.json(PROMPT(raw),{modelTier:'default'});
const f=(Array.isArray(r?.fautes)?r.fautes:[]).filter(e=>e&&typeof e.faux==='string'&&e.faux).map(e=>({faux:e.faux,juste:String(e.juste??''),categorie:String(e.categorie??''),fiche:FI[e.fiche]?e.fiche:'',regle:String(e.regle??''),astuce:String(e.astuce??'')}));
lastFix=String(r?.corrige||'');showCopy(raw,f);renderErrs(f);$('#bilan').textContent=r?.bilan||'';$('#bilan').hidden=!r?.bilan;$('#copyfix').hidden=!lastFix;
const now=Date.now();book=f.map(e=>({faux:e.faux,juste:e.juste,cat:CATS.includes(e.categorie)?e.categorie:'orthographe d\'usage',fiche:e.fiche,regle:e.regle,d:now})).concat(book).slice(0,800);save(K('book'),book);
const d=D();d.c++;d.f+=f.length;d.w+=t.split(/\s+/).length;saveAll();
st.textContent=f.length?`${f.length} faute${f.length>1?'s':''} corrigée${f.length>1?'s':''}. Clique sur un mot rouge pour voir la règle.`:'Aucune faute.'}
catch(e){st.textContent=e?.code==='rate_limited'?'Trop de demandes : réessaie dans une minute.':e?.code==='not_granted'?'Correction refusée dans cette vue.':'La correction a échoué, réessaie.'}
$('#go').disabled=false};
/* --- Correction sans Claude : LanguageTool --- */
const GROUPS=[[['a','à'],'a'],[['et','est'],'et'],[['son','sont'],'son'],[['on','ont'],'on'],[["ces","ses","c'est","s'est"],'ces'],[['ce','se'],'ce'],[['ou','où'],'ou'],[['la','là',"l'a"],'la'],[['leur','leurs'],'leur'],[['peu','peut','peux'],'peu'],[['quel','quelle','quels','quelles',"qu'elle","qu'elles"],'quel'],[['sa','ça'],'sa'],[['mais','mes','met','mets'],'mais'],[['quand','quant',"qu'en"],'quand'],[['ni',"n'y"],'ni'],[['sans',"s'en","c'en",'cent','sang'],'6e-sans'],[['dans',"d'en",'dent'],'6e-dans'],[['plutôt','tôt'],'3e-plutot']];
const wds=x=>x.toLowerCase().replace(/[’]/g,"'").split(/[\s,.;:!?،؛؟¿¡]+/).filter(Boolean);
const guessFiche=(a,b)=>{const A=wds(a),B=wds(b);for(const[g,id]of(FR?GROUPS:LC.groups||[]))if(A.some(w=>g.includes(w))&&B.some(w=>g.includes(w))&&A.join(' ')!==B.join(' ')&&FI[id])return id;
if(!FR){const r=LC.guess?LC.guess(A[A.length-1]||'',B[B.length-1]||''):'';return FI[r]?r:''}
const x=A[A.length-1]||'',y=B[B.length-1]||'';if(/(er|é|ée|és|ées|ez)$/.test(x)&&/(er|é|ée|és|ées|ez)$/.test(y)&&x.replace(/(er|é|ée|és|ées|ez)$/,'')===y.replace(/(er|é|ée|és|ées|ez)$/,''))return /er$/.test(x)!==/er$/.test(y)?'er':'ppe';
if(y.startsWith(x)&&/^(nt|ent)$/.test(y.slice(x.length)))return 'cm1-ent';if(y.startsWith(x)&&/^(e|s|es|x)$/.test(y.slice(x.length)))return 'gn';if(x.startsWith(y)&&/^(e|s|es|x)$/.test(x.slice(y.length)))return 'gn';
if(/ait$/.test(x)&&/aient$/.test(y))return 'sv';if(x&&y&&x!==y&&x.normalize('NFD').replace(/\p{M}/gu,'')===y.normalize('NFD').replace(/\p{M}/gu,''))return 'acc';return ''};
const ltCat=r=>{const id=(r?.category?.id||'')+' '+(r?.id||'');return /HOMONYM|PARONYM/.test(id)?'homophone':/TYPOGRAPHY|PUNCT|ESPACE|VIRG/.test(id)?'ponctuation':/CASING|MAJ/.test(id)?'majuscule':/CONJ|VERB|INFINITIF|PP_|PARTICIP/.test(id)?'conjugaison':/TYPO|SPELL|ORTH/.test(id)?"orthographe d'usage":/GRAMMAR|ACCORD|AGREEMENT/.test(id)?'accord':'syntaxe'};
async function ltCorrect(raw,t){const lim=LC.dir==='rtl'?9000:15000;if(t.length>lim){st.textContent=`Texte trop long : ${lim.toLocaleString('fr-FR')} caractères maximum.`;return}
if(window.__plumeNative&&!window.__plumeNative.consent()){st.textContent='Texte non envoyé. Les exercices, la dictée et les fiches marchent sans envoi.';return}
if(!navigator.onLine){st.textContent='Pas de connexion : la correction a besoin d\'internet. Les exercices, eux, marchent hors ligne.';return}
$('#go').disabled=true;st.textContent='Correction en cours…';
try{const res=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:raw,language:LC.lt})});
if(res.status===429)throw{code:'rate_limited'};if(!res.ok)throw new Error(res.status);const r=await res.json();
const M=(r.matches||[]).filter(m=>m.replacements&&m.replacements.length&&m.length>0).sort((a,b)=>a.offset-b.offset);
const f=[];let last=-1;M.forEach(m=>{if(m.offset<last)return;last=m.offset+m.length;const faux=raw.substr(m.offset,m.length),juste=String(m.replacements[0].value);const fi=guessFiche(faux,juste);
f.push({faux,juste,categorie:ltCat(m.rule),fiche:fi,regle:String(m.message||''),astuce:FI[fi]?.a||'Relis la phrase à voix haute et vérifie l\'accord avec le mot qui commande.',_o:m.offset})});
let fixed=raw;[...f].reverse().forEach(e=>{fixed=fixed.slice(0,e._o)+e.juste+fixed.slice(e._o+e.faux.length)});
lastFix=fixed;showCopy(raw,f);renderErrs(f);const top=[...new Set(f.map(e=>e.fiche).filter(Boolean))].slice(0,2).map(i=>FI[i].t);
$('#bilan').textContent=f.length?(top.length?'Priorité : '+top.join(' et ')+'. Clique sur « M\'entraîner ».':'Relis les règles ci-dessous, puis entraîne-toi.'):'';$('#bilan').hidden=!f.length;$('#copyfix').hidden=!f.length;
const now=Date.now();book=f.map(e=>({faux:e.faux,juste:e.juste,cat:e.categorie,fiche:e.fiche,regle:e.regle,d:now})).concat(book).slice(0,800);save(K('book'),book);
const d=D();d.c++;d.f+=f.length;d.w+=t.split(/\s+/).length;saveAll();
st.textContent=f.length?`${f.length} faute${f.length>1?'s':''} corrigée${f.length>1?'s':''}. Touche un mot rouge pour voir la règle.`:'Aucune faute trouvée.'}
catch(e){st.textContent=e?.code==='rate_limited'?'Trop de demandes : réessaie dans une minute.':'La correction a échoué. Vérifie ta connexion et réessaie.'}
$('#go').disabled=false}
$('#edit').onclick=()=>{$('#out').hidden=true;$('#txt').hidden=false;$('#edit').hidden=true;$('#txt').focus()};
$('#copyfix').onclick=async()=>{try{await navigator.clipboard.writeText(lastFix);st.textContent='Texte corrigé copié.'}catch(e){st.textContent='Copie impossible ici.'}};

const valItems=(arr,id)=>(Array.isArray(arr)?arr:[]).map(x=>{const why=String(x?.why||'');
if(x?.t==='c'&&typeof x.q==='string'&&x.q.includes('___')&&Array.isArray(x.o)&&x.o.length>1&&x.o.length<5&&Number.isInteger(x.a)&&x.a>=0&&x.a<x.o.length)return{k:'g'+x.q+'|'+id,t:'c',th:id,q:x.q,o:x.o.map(String),a:x.a,why};
if(x?.t==='w'&&typeof x.q==='string'&&x.q.includes('___')&&x.r)return{k:'g'+x.q+'|'+id,t:'w',th:id,q:x.q,r:[String(x.r)],why};
if(x?.t==='f'&&typeof x.s==='string'&&x.bad&&x.fix&&x.s.split(' ').filter(w=>strip(w)===String(x.bad)).length===1)return{k:'g'+x.s+'|'+id,t:'f',th:id,s:x.s,bad:String(x.bad),fix:String(x.fix),why};
return null}).filter(x=>x&&!pool().some(p=>p.k===x.k));
const ITEMS_FMT=`Mélange trois types : "c" (phrase avec ___ et 2 ou 3 choix), "w" (phrase avec ___ et le mot de base entre parenthèses juste avant ___, l'élève écrit la forme correcte), "f" (phrase complète contenant exactement UNE faute sur un seul mot, liée au chapitre).
Phrases naturelles et variées, sans ambiguïté, une seule bonne réponse.`;
const ITEMS_JSON=`"items":[{"t":"c","q":"…___…","o":["…","…"],"a":0,"why":"explication courte"},{"t":"w","q":"… (verbe) ___ …","r":"réponse","why":"…"},{"t":"f","s":"phrase avec la faute","bad":"mot fautif tel qu'écrit","fix":"correction","why":"…"}]`;

/* --------- Recherche de chapitre --------- */
const SUGG=LC.sugg||['Subjonctif présent','Passé simple','Imparfait ou passé simple','Accord des adjectifs de couleur','Verbes en -yer','Doubles consonnes','Participe présent ou adjectif verbal','quelque / quel que','Accord de « même »','Pluriel des noms composés','Ponctuation','Verbes du 3e groupe au présent'];
$('#suggL').innerHTML=SUGG.map(s=>`<button data-sg="${esc(s)}">${esc(s)}</button>`).join('');
$('#suggL').onclick=e=>{const b=e.target.closest('[data-sg]');if(b){$('#ts').value=b.dataset.sg;renderChips();$('#ts').focus()}};
const matchF=(f,q)=>{const h=fold(f.t+' '+f.c+' '+f.r+' '+f.a+' '+f.e.join(' '));return fold(q).split(/[\s/]+/).filter(w=>w.length>1||q.trim().length<3).every(w=>h.includes(w))};
const renderChips=()=>{const q=$('#ts').value.trim(),L=q?FICHES.filter(f=>matchF(f,q)):FICHES;
$('#sugg').hidden=!!q;
$('#chips').innerHTML=L.length?L.map(f=>{const l=level(f.id);return`<button data-train="${f.id}"><i class="l${l}"></i>${esc(f.t)}${f.u?' · mon chapitre':''}</button>`}).join(''):`<p class="muted" style="margin:0">Aucun chapitre existant pour « ${esc(q)} ».</p>`;
$('#newChap').hidden=!q||STANDALONE;$('#ncT').textContent=(L.length?'Tu ne trouves pas ? ':'')+`Créer le chapitre « ${q} »`;$('#mkSt').textContent=''};
$('#ts').oninput=renderChips;
$('#ts').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=$('#chips [data-train]');if(b)b.click();else $('#mkChap').click()}};
$('#mkChap').onclick=async()=>{const q=$('#ts').value.trim().slice(0,120),ms=$('#mkSt');if(!q)return;
if(!sample){ms.textContent='La création n\'est pas disponible dans cette vue.';return}
$('#mkChap').disabled=true;ms.textContent='Claude prépare ton chapitre…';
try{const r=await sample.json(`Un adulte francophone veut s'entraîner ${FR?'en orthographe et grammaire française':LC.en+' (grammaire, conjugaison, orthographe, vocabulaire)'} sur ce sujet : « ${q} ».
Si ce sujet n'a rien à voir avec l'apprentissage ${LC.de}, réponds {"hors_sujet":true}.${FR?'':' Les phrases des exercices sont '+LC.en+' ; le titre, la règle, l\'astuce, les exemples expliqués et les "why" sont en français.'}
Sinon, écris un chapitre de révision clair et exact, puis 12 exercices.
${ITEMS_FMT} Fais 5 "c", 4 "w" et 3 "f".
Réponds UNIQUEMENT en JSON : {"titre":"titre court du chapitre","categorie":"une parmi : ${CATS.join(', ')}","regle":"la règle expliquée simplement en 2 à 4 phrases","astuce":"un moyen mnémotechnique ou test pratique","exemples":["3 ou 4 phrases d'exemple"],${ITEMS_JSON}}`,{modelTier:'default'});
if(r?.hors_sujet||!r?.titre||!r?.regle){ms.textContent='Ce sujet ne semble pas porter sur le français. Essaie par exemple « subjonctif » ou « accord des couleurs ».';$('#mkChap').disabled=false;return}
const id='u'+Date.now().toString(36),f={id,t:String(r.titre).slice(0,80),c:CATS.includes(r.categorie)?r.categorie:'orthographe d\'usage',r:String(r.regle),a:String(r.astuce||''),e:(Array.isArray(r.exemples)?r.exemples:[]).map(String).slice(0,5),u:1,n:'Mes chapitres'};
const it=valItems(r.items,id);if(!it.length){ms.textContent='Les exercices n\'étaient pas utilisables, réessaie.';$('#mkChap').disabled=false;return}
chap.push(f);FICHES.push(f);FI[id]=f;save(K('chap'),chap);gen=gen.concat(it).slice(-1500);save(K('gen'),gen);renderF();
$('#ts').value='';startSession(shuffle(it),'Chapitre : '+f.t)}
catch(e){ms.textContent=e?.code==='rate_limited'?'Trop de demandes : réessaie dans une minute.':'La création a échoué, réessaie.'}
$('#mkChap').disabled=false};

$('#genGo').onclick=async()=>{const id=$('#genTh').value,f=FI[id],gs=$('#genSt');if(!sample){gs.textContent='La création n\'est pas disponible dans cette vue.';return}
$('#genGo').disabled=true;gs.textContent='Création en cours…';
const ex=book.filter(b=>b.fiche===id).slice(0,6).map(b=>`${b.faux} → ${b.juste}`).join(' ; ');
try{const r=await sample.json(`Crée 10 exercices ${LC.de} originaux sur la règle « ${f.t} » (${f.r}) pour un adulte francophone.${FR?'':' Les phrases sont '+LC.en+', les explications "why" en français.'}${ex?' Il a fait ces fautes : '+ex+'.':''}
Mélange trois types : 4 de type "c" (phrase avec ___ et 2 ou 3 choix), 3 de type "w" (phrase avec ___ et le mot de base entre parenthèses juste avant ___, l'élève écrit la forme correcte), 3 de type "f" (phrase complète contenant exactement UNE faute sur un seul mot sur cette règle).
Phrases naturelles et variées, sans ambiguïté, une seule bonne réponse.
Réponds UNIQUEMENT en JSON : {"items":[{"t":"c","q":"…___…","o":["…","…"],"a":0,"why":"explication courte"},{"t":"w","q":"… (verbe) ___ …","r":"réponse","why":"…"},{"t":"f","s":"phrase avec la faute","bad":"mot fautif tel qu'écrit","fix":"correction","why":"…"}]}`,{modelTier:'default'});
const ok=valItems(r?.items,id);
gen=gen.concat(ok).slice(-1500);save(K('gen'),gen);gs.textContent=ok.length?`${ok.length} exercices ajoutés.`:'Rien d\'utilisable cette fois, réessaie.';
if(ok.length)startSession(shuffle(ok),'Nouveaux exercices : '+f.t)}
catch(e){gs.textContent=e?.code==='rate_limited'?'Trop de demandes : réessaie dans une minute.':'La création a échoué, réessaie.'}
$('#genGo').disabled=false};

/* --------- Dictée --------- */
let DICT=LC.dict||['Les enfants sont rentrés tard de l\'école, fatigués mais heureux.','Ce matin, il s\'est levé tôt pour aller courir au bord de la mer.','Les fleurs que tu m\'as offertes sont magnifiques.','Où que tu ailles, n\'oublie pas tes affaires.','Je leur ai expliqué pourquoi nous étions partis si vite.','Quelle surprise de les voir arriver tous ensemble !','Si j\'avais su, je serais venu plus tôt.','Les pommes qu\'elle a cueillies étaient encore vertes.','On a beaucoup marché ; mes pieds me font mal.','Il faut se dépêcher : le train part à huit heures.','Ces livres sont à moi, mais tu peux les emprunter.','Elles se sont promenées dans la forêt toute la journée.','Quant à mes cousins, ils n\'y sont jamais allés.','Ça fait longtemps qu\'elle attend ses résultats.','Les chevaux galopaient dans les prés, tout heureux d\'être libres.','Demain, je lui téléphonerai pour lui annoncer la nouvelle.','Les lettres qu\'ils ont reçues les ont beaucoup touchés.','Il est tombé sur les genoux en ramassant des cailloux.','Tous les dimanches, nous allons voir nos grands-parents.','Quand il a vu ses notes, il s\'est mis à sourire.'];
let di=Math.floor(Math.random()*DICT.length),dcur=DICT[di];
const audioOff=()=>{['#dplay','#dslow'].forEach(s=>$(s).hidden=true);$('#dnoaudio').hidden=false};
const WS='speechSynthesis' in window;
const speakWeb=rate=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(dcur);u.lang=LC.voice;const vs=speechSynthesis.getVoices(),v=vs.find(v=>v.lang.replace('_','-').toLowerCase()===LC.voice.toLowerCase())||vs.find(v=>v.lang.toLowerCase().startsWith(LC.tts));if(v)u.voice=v;u.rate=rate;speechSynthesis.speak(u)}catch(e){audioOff()}};
const speak=async rate=>{if(!tts){if(WS)speakWeb(rate);return}try{await tts.speak(dcur,{rate,language:LC.tts})}catch(e){if(e?.code==='not_granted'){tts=null;audioOff()}}};
const newD=s=>{dcur=s;$('#dtxt').value='';$('#dres').innerHTML='';$('#dscore').textContent='';dDone='';try{tts?.stop()}catch(e){}};
$('#dplay').onclick=()=>speak(.9);$('#dslow').onclick=()=>speak(.7);
$('#dnext').onclick=()=>{di=(di+1)%DICT.length;newD(DICT[di])};
$('#dshow').onclick=()=>{$('#dpeek').textContent=dcur;$('#dpeek').hidden=false;setTimeout(()=>{$('#dpeek').hidden=true},5000)};
$('#dgen').onclick=async()=>{if(!sample){$('#dscore').textContent='Indisponible dans cette vue.';return}$('#dgen').disabled=true;$('#dscore').textContent='Je prépare une phrase…';
try{const w=weakest(3).map(i=>FI[i].t).join(', ');const r=await sample.json(`Écris une phrase de dictée ${LC.en} (${FR?'15 à 25':'10 à 18'} mots), naturelle et correcte, qui fait travailler ces règles : ${w}. Réponds UNIQUEMENT en JSON : {"phrase":"…"}`,{modelTier:'quick'});
if(r?.phrase){newD(String(r.phrase));$('#dscore').textContent='Nouvelle phrase prête : écoute-la.';}else $('#dscore').textContent='Réessaie.'}catch(e){$('#dscore').textContent='La création a échoué.'}$('#dgen').disabled=false};
const words=s=>s.trim().replace(/[’]/g,"'").replace(/\s+([;:!?,.])/g,'$1').split(/\s+/).filter(w=>strip(w));const wk=w=>nz(strip(w)); /* la ponctuation ne s'entend pas : elle ne compte pas */
let dDone='';
$('#dcheck').onclick=()=>{const a=words(dcur),b=words($('#dtxt').value);if(!b.length){$('#dscore').textContent='Écris la phrase d\'abord.';return}
const n=a.length,m=b.length,L=Array.from({length:n+1},()=>Array(m+1).fill(0));
for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=wk(a[i])===wk(b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
let i=0,j=0;const h=[],bads=[],goods=[],pairs=[],pair=()=>{if(bads.length===goods.length)bads.forEach((x,q)=>pairs.push([strip(x),strip(goods[q])]));bads.length=goods.length=0};while(i<n||j<m){if(i<n&&j<m&&wk(a[i])===wk(b[j])){pair();h.push(`<span>${esc(a[i])}</span>`);i++;j++}else if(j<m&&(i>=n||L[i][j+1]>=L[i+1][j])){bads.push(b[j]);h.push(`<span class="x">${esc(b[j])}</span>`);j++}else{goods.push(a[i]);h.push(`<span class="y">${esc(a[i])}</span>`);i++}}pair();
const errs=Math.max(n,m)-L[0][0];$('#dres').innerHTML=h.join(' ');
$('#dscore').textContent=errs?`${errs} faute${errs>1?'s':''} sur ${n} mots.`:'Zéro faute, bravo !';
if(dDone===dcur)return;dDone=dcur; /* une phrase ne compte qu'une fois */
const nb=pairs.map(([x,y])=>{const id=guessFiche(x,y);return FI[id]&&{faux:x,juste:y,cat:CATS.includes(FI[id].c)?FI[id].c:'orthographe d\'usage',fiche:id,regle:FI[id].r,d:Date.now()}}).filter(Boolean);
if(nb.length){book=nb.concat(book).slice(0,800);save(K('book'),book);const ids=[...new Set(nb.map(e=>e.fiche))].slice(0,3);$('#dres').insertAdjacentHTML('beforeend',`<div class="bar" style="font-size:16px">${ids.map(id=>`<button class="blue" data-train="${id}">M'entraîner : ${esc(FI[id].t)}</button>`).join('')}</div>`)}
const d=D();d.d++;if(!errs){d.dok++;score.dict++}saveAll()};

/* --------- Fiches --------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
let fLv='Tout';
const renderF=(open)=>{const q=fold($('#fq').value);const L=FICHES.filter(f=>(fLv==='Tout'||f.n===fLv||open===f.id)&&fold(f.t+' '+f.c+' '+f.r+' '+f.a).includes(q));
$('#flv').innerHTML=['Tout'].concat(LEVELS.filter(n=>FICHES.some(f=>f.n===n))).map(n=>`<button data-flv="${esc(n)}" aria-pressed="${n===fLv}"${n===fLv?' class="blue"':''}>${esc(n)}</button>`).join('');
$('#flist').innerHTML=L.length?L.map(f=>{const l=level(f.id);return`<details class="card" id="f-${f.id}"${open===f.id?' open':''}><summary>${esc(f.t)}</summary><span class="tag">${esc(f.n)} · ${esc(f.c)}</span> <span class="lvl l${l}">${LV[l]}</span><p style="margin:6px 0">${esc(f.r)}</p><p class="note"><span class="hand">Astuce :</span> ${esc(f.a)}</p><ul class="ex">${f.e.map(x=>`<li${dirA(x)}>${esc(x)}</li>`).join('')}</ul><div class="bar" style="margin-bottom:0"><button class="blue" data-train="${f.id}">M'entraîner</button>${f.u?`<button data-del="${f.id}">Supprimer ce chapitre</button>`:''}</div></details>`}).join(''):`<div class="empty">Aucune fiche pour « ${esc($('#fq').value)} ».${STANDALONE?'':' <button class="blue" id="fMk">Créer ce chapitre pour m\'entraîner</button>'}</div>`};
$('#fq').oninput=()=>renderF();
$('#flv').onclick=e=>{const b=e.target.closest('[data-flv]');if(b){fLv=b.dataset.flv;renderF()}};
$('#flist').addEventListener('click',e=>{if(e.target.id==='fMk'){$('#ts').value=$('#fq').value;S=null;go('entrainement');renderPick();return}
const d=e.target.closest('[data-del]');if(!d)return;if(!d.dataset.sure){d.dataset.sure=1;d.textContent='Confirmer la suppression';return}
const id=d.dataset.del;chap=chap.filter(c=>c.id!==id);FICHES.splice(FICHES.findIndex(f=>f.id===id),1);delete FI[id];gen=gen.filter(x=>x.th!==id);miss=miss.filter(k=>!k.endsWith('|'+id));delete th[id];
save(K('chap'),chap);save(K('gen'),gen);saveAll();renderF()});
const openFiche=id=>{$('#fq').value='';renderF(id);go('fiches');setTimeout(()=>$('#f-'+id)?.scrollIntoView({block:'start',behavior:'smooth'}),50)};

/* --------- Graphiques --------- */
let range=30;const charts=new Map();
const series=n=>Array.from({length:n},(_,i)=>{const dt=dayAgo(n-1-i),d=days[dkey(dt)];return{dt,tot:d?.tot||0,p:d&&d.tot?d.ok/d.tot*100:null,fr:d&&d.w?d.f/d.w*100:null}});
const fmt=dt=>`${dt.getDate()}/${dt.getMonth()+1}`;
function drawChart(s,n,bars,key='p',cls='ln'){const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
const data=series(n),L=38,R=10,T=12,B=26,bh=bars?Math.min(56,H*.22):0,ch=H-T-B-bh-(bars?10:0),x=i=>L+(n===1?0:i*(W-L-R)/(n-1));
const vals=data.map(d=>d[key]).filter(v=>v!=null),ymax=key==='p'?100:Math.max(5,Math.ceil(Math.max(0,...vals)/5)*5),y=v=>T+ch-(v/ymax)*ch;
let g='';[0,.5,1].forEach(f=>{const v=ymax*f,yy=y(v);g+=`<line class="gl" x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}"/><text x="${L-6}" y="${yy+4}" text-anchor="end">${Math.round(v)}${key==='p'?' %':''}</text>`});
if(bars){const mx=Math.max(goal,...data.map(d=>d.tot)),bw=Math.max(2,Math.min(26,(W-L-R)/n*.6)),by=H-B;
data.forEach((d,i)=>{if(d.tot){const hh=d.tot/mx*bh;g+=`<rect class="vb" x="${x(i)-bw/2}" y="${by-hh}" width="${bw}" height="${hh}" rx="2"><title>${fmt(d.dt)} : ${d.tot} exercices</title></rect>`}});
g+=`<text x="${L-6}" y="${by-bh/2+4}" text-anchor="end">nb</text>`}
const pts=data.map((d,i)=>d[key]==null?null:[x(i),y(d[key]),d]).filter(Boolean);
if(pts.length>1)g+=`<path class="${cls}" d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}"/>`;
const small=W<520;pts.forEach(p=>{g+=`<circle class="${cls==='ln'?'dt':'dt2'}" cx="${p[0]}" cy="${p[1]}" r="${n>45?3:4.5}"><title>${fmt(p[2].dt)} : ${Math.round(p[2][key]*10)/10}${key==='p'?' % de réussite sur '+p[2].tot:' fautes pour 100 mots'}</title></circle>`});
if(pts.length&&n<=14&&!small)pts.forEach(p=>{g+=`<text x="${p[0]}" y="${p[1]-10}" text-anchor="middle" style="fill:var(--ink)">${Math.round(p[2][key])}</text>`});
const ix=small?[0,n-1]:[0,Math.floor((n-1)/2),n-1];
if(n<=7)data.forEach((d,i)=>{g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${i===n-1?'auj.':d.dt.toLocaleDateString('fr-FR',{weekday:'short'})}</text>`});
else ix.forEach(i=>{g+=`<text x="${x(i)}" y="${H-6}" text-anchor="${i===0?'start':i===n-1?'end':'middle'}">${i===n-1?'aujourd\'hui':fmt(data[i].dt)}</text>`});
if(!pts.length)g+=`<text x="${(L+W-R)/2}" y="${T+ch/2}" text-anchor="middle">${key==='p'?'Fais quelques exercices : ta courbe apparaîtra ici.':'Fais corriger un texte : ta courbe apparaîtra ici.'}</text>`;
s.innerHTML=g};
if(!charts.has(s)){const ro=new ResizeObserver(()=>charts.get(s)());ro.observe(s)}charts.set(s,draw);draw()}

const renderProg=()=>{const p7=pctRange(0,7),p14=pctRange(7,14),tot=Object.values(days).reduce((a,d)=>a+d.tot,0),act=Object.values(days).filter(d=>d.tot||d.c||d.d).length;
const ch=p7!=null&&p14!=null?Math.round((p7-p14)*100):null;
$('#pstats').innerHTML=`<div class="stat"><b>${p7==null?'–':Math.round(p7*100)+' %'}</b><span>réussite sur 7 jours ${ch==null?'':`<span class="${ch>=0?'up':'down'}">${ch>=0?'+':''}${ch} pts</span> vs semaine d'avant`}</span></div><div class="stat"><b>${streak()}</b><span>jours d'affilée (objectif ${goal})</span></div><div class="stat"><b>${tot}</b><span>exercices au total</span></div><div class="stat"><b>${act}</b><span>jours actifs</span></div><div class="stat"><b>${book.length}</b><span>fautes corrigées</span></div>`;
document.querySelectorAll('#rng button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r===range)));
drawChart($('#cP'),range,true);drawChart($('#cF'),range,false,'fr','ln2');
const start=dayAgo(34),off=(start.getDay()+6)%7;let cal=['L','M','M','J','V','S','D'].map(x=>`<span class="h">${x}</span>`).join('')+'<span class="h"></span>'.repeat(off);
for(let i=34;i>=0;i--){const dt=dayAgo(i),d=days[dkey(dt)],t=d?.tot||0,c=!t&&!(d?.c||d?.d)?'':t>=goal?'c3':t>=goal/2?'c2':'c1';cal+=`<span class="${c}${i===0?' t':''}" title="${dt.toLocaleDateString('fr-FR')} : ${t} exercices">${dt.getDate()}</span>`}
$('#cal').innerHTML=cal;
$('#mlv').innerHTML=LEVELS.filter(n=>FICHES.some(f=>f.n===n)).map(n=>{const fs=FICHES.filter(f=>f.n===n),ac=fs.filter(f=>level(f.id)===3).length,st=fs.filter(f=>level(f.id)>0).length;return`<div class="row"><span>${esc(n)}</span><div class="meter"><i style="width:${ac/fs.length*100}%"></i></div><span class="small muted">${ac}/${fs.length} acquis${st>ac?' · '+(st-ac)+' en cours':''}</span><button data-plv="${esc(n)}">Voir</button></div>`}).join('');
const wk=FICHES.filter(f=>mastery(f.id)!=null).sort((a,b)=>mastery(a.id)-mastery(b.id)).slice(0,8);
$('#mast').innerHTML=wk.length?wk.map(f=>{const m=mastery(f.id),l=level(f.id);return`<div class="row"><span>${esc(f.t)}</span><div class="meter"><i style="width:${m*100}%"></i></div><span class="lvl l${l}" style="justify-self:start">${LV[l]} · ${Math.round(m*100)} %</span><button data-lesson="${f.id}">Revoir</button></div>`}).join(''):'<div class="empty">Fais quelques exercices : tes chapitres fragiles apparaîtront ici.</div>';
$('#recent').innerHTML=book.slice(0,8).map(b=>`<div class="card"><span class="tag">${esc(b.cat)}</span><div class="pair"><s>${esc(b.faux)}</s> → <b>${esc(b.juste)}</b></div><p class="small muted" style="margin:4px 0 0">${esc(b.regle)}</p></div>`).join('')||'<div class="empty">Rien pour l\'instant.</div>'};
$('#rng').onclick=e=>{const b=e.target.closest('button');if(b){range=+b.dataset.r;renderProg()}};
$('#reset').onclick=()=>{$('#dlg').hidden=false;$('#dno').focus()};
$('#dno').onclick=()=>{$('#dlg').hidden=true};
$('#dyes').onclick=()=>{save(K('wipe'),Date.now());book=[];score={ok:0,tot:0,dict:0};days={};th={};thd={};miss=[];seen={};save(K('book'),book);saveAll();$('#dlg').hidden=true;renderProg()};

/* --------- Programme, parcours, leçons, test --------- */
let pLv='Tout';
const nextCh=()=>FICHES.find(f=>f.n!=='Mes chapitres'&&LVI(f.n)>=start&&level(f.id)<3)||FICHES.find(f=>f.n!=='Mes chapitres'&&level(f.id)<3);
const renderProgramme=()=>{const all=FICHES.filter(f=>f.n!=='Mes chapitres'),ac=all.filter(f=>level(f.id)===3).length,cnt={};pool().forEach(x=>cnt[x.th]=(cnt[x.th]||0)+1);
$('#pIntro').textContent=`${all.length} ${LC.intro} Chaque chapitre : une leçon, puis des exercices.`;
const nx=nextCh();$('#pcTxt').textContent=`${ac} chapitres acquis sur ${all.length}.`+(nx?` Prochain chapitre : ${nx.t} (${nx.n}).`:' Tout est acquis, bravo !');
$('#pcBar').style.width=(ac/all.length*100)+'%';$('#pcGo').hidden=!nx;
$('#pcStart').innerHTML=PROG.levels.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join('');$('#pcStart').value=String(start);
const lvs=LEVELS.filter(n=>FICHES.some(f=>f.n===n));
$('#plv').innerHTML=['Tout'].concat(lvs).map(n=>`<button data-plv="${esc(n)}"${n===pLv?' class="blue"':''} aria-pressed="${n===pLv}">${esc(n)}</button>`).join('');
$('#plist').innerHTML=lvs.filter(n=>pLv==='Tout'||n===pLv).map(n=>{const fs=FICHES.filter(f=>f.n===n),a=fs.filter(f=>level(f.id)===3).length;
return`<div style="margin:26px 0 8px"><div class="bar" style="margin:0 0 8px"><h2 style="margin:0">${esc(n)}</h2><span class="muted small">${a}/${fs.length} acquis</span><button data-lvser="${esc(n)}">Série du niveau</button></div><div class="meter" style="max-width:420px"><i style="width:${a/fs.length*100}%;background:var(--ok)"></i></div></div>`+
['Grammaire','Orthographe','Conjugaison','Vocabulaire'].map(dm=>{const g=fs.filter(f=>DOM(f)===dm);return g.length?`<h3 class="muted" style="margin:16px 0 8px;font-size:15px">${dm}</h3><div class="g3">${g.map(f=>{const l=level(f.id);return`<div class="card"><span class="lvl l${l}">${LV[l]}</span><h3 style="margin:8px 0 2px;font-size:16px">${esc(f.t)}</h3><p class="muted small" style="margin:0">${cnt[f.id]||0} exercices</p><div class="bar" style="margin:8px 0 0"><button class="blue" data-lesson="${f.id}">Leçon</button><button data-train="${f.id}">Exercices</button></div></div>`}).join('')}</div>`:''}).join('')}).join('')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-plv]');if(b){pLv=b.dataset.plv;go('programme');renderProgramme();return}
const ls=e.target.closest('[data-lesson]');if(ls){startLesson(ls.dataset.lesson);return}
const lv=e.target.closest('[data-lvser]');if(lv){const n=lv.dataset.lvser;startSession(fresh(pool().filter(x=>FI[x.th]?.n===n)).slice(0,N),'Niveau '+n)}});
const startLesson=id=>{const f=FI[id];if(!f)return;S=null;inLesson=true;if(location.hash!=='#entrainement')location.hash='entrainement';
$('#pick').hidden=true;$('#play').hidden=false;$('#pBar').style.width='0';$('#combo').textContent='';$('#pInfo').textContent=`Leçon · ${f.n} · ${DOM(f)}`;
$('#pBox').innerHTML=`<h2 style="margin-top:16px">${esc(f.t)}</h2><div class="paper" style="padding:20px 22px;font-size:18px;line-height:1.7"><p style="margin:0">${esc(f.r)}</p></div>
<p class="note" style="margin-top:16px"><span class="hand">Astuce :</span> ${esc(f.a)}</p><h3 style="margin-top:18px">Exemples</h3><ul class="ex">${f.e.map(x=>`<li${dirA(x)}>${esc(x)}</li>`).join('')}</ul>
<div class="bar"><button class="main" id="lsGo">Je m'entraîne</button>${sample?'<button id="lsMore">Créer 10 exercices de plus</button>':''}</div>`;
$('#lsGo').onclick=()=>startSession(buildTheme(id),'Chapitre : '+f.t);$('#lsGo').focus();
const m=$('#lsMore');if(m)m.onclick=()=>{S=null;renderPick();$('#genTh').value=id;$('#genGo').click()}};
$('#pcGo').onclick=$('#startParc').onclick=()=>{const f=nextCh();if(f)startLesson(f.id)};
$('#pcStart').onchange=e=>{start=+e.target.value;save(K('start'),start);renderProgramme()};
$('#pcTest').onclick=()=>{const P=pool().filter(x=>!x.k.startsWith('g'));const items=PROG.levels.flatMap(n=>shuffle(P.filter(x=>FI[x.th]?.n===n)).slice(0,PER));startSession(items,'Test de niveau',{test:true})};
const endTest=()=>{const rows=PROG.levels.map(n=>[n,S.lr[n]||[0,0]]);/* une faute isolée ne suffit pas : on regarde chaque niveau avec le suivant */
let st=rows.findIndex(([n,r],i)=>{const q=rows[i+1]?.[1]||[0,0],t=r[1]+q[1];return r[1]&&r[0]<r[1]&&(r[0]+q[0])/t<.75});if(st<0)st=PROG.levels.length-1;
start=st;save(K('start'),start);$('#combo').textContent='';$('#pInfo').textContent='Test de niveau terminé';$('#pBar').style.width='100%';
$('#pBox').innerHTML=`<p class="q">Score : <b>${S.ok} / ${S.items.length}</b></p><div class="rows" style="max-width:420px">${rows.map(([n,r])=>`<div class="row" style="grid-template-columns:6.5em minmax(0,1fr) 4em"><span>${esc(n)}</span><div class="meter"><i style="width:${r[1]?r[0]/r[1]*100:0}%;background:${r[0]===r[1]?'var(--ok)':'var(--red)'}"></i></div><span>${r[0]}/${r[1]}</span></div>`).join('')}</div>
<p class="hand" style="margin-top:16px">Je te conseille de commencer au niveau ${esc(PROG.levels[st])}.</p><p class="muted small">Ton parcours démarre à ce niveau. Tu peux le changer dans l'onglet Programme.</p>
<div class="bar"><button class="main" id="tGo">Commencer le parcours</button><button id="tBack">Voir le programme</button></div>`;
$('#tGo').onclick=()=>{const f=nextCh();if(f)startLesson(f.id)};$('#tBack').onclick=()=>{S=null;go('programme')}};

/* --------- Langue --------- */
const PER=Math.max(2,Math.round(20/PROG.levels.length));
$('#pcTest').textContent=`Test de niveau (${PER*PROG.levels.length} questions)`;
$('#v-programme h2').textContent=LC.titre;
if(LC.ph){$('#ts').placeholder=LC.ph.ts;$('#fq').placeholder=LC.ph.fq}
if(LC.sample)$('#txt').value=LC.sample;
['#txt','#dtxt'].forEach(q=>$(q).setAttribute('dir',LC.dir==='rtl'?'rtl':'auto'));$('#out').setAttribute('dir',LC.dir==='rtl'?'rtl':'auto');$('#dpeek').setAttribute('dir','auto');$('#dres').setAttribute('dir','auto');
$('#langCode').textContent=CUR.toUpperCase();$('#langName').textContent=LC.nom;
const LLIST=[{...FRC,levels:(window.PLUME_PROG?.levels)||['CP','Terminale'],n:25+((window.PLUME_PROG?.fiches.length)||0)}].concat(Object.values(LANGS).map(l=>({...l,n:l.fiches.length})));
const renderLP=()=>{$('#lgrid').innerHTML=LLIST.map(l=>{const d=load(l.code==='fr'?'plume.days':'plume.'+l.code+'.days',{}),t=Object.values(d).reduce((a,x)=>a+(x?.tot||0),0);
return`<button class="lcard${LANG&&l.code===CUR?' cur':''}" data-lang="${l.code}"><b${l.dir==='rtl'?' dir="rtl"':''}>${esc(l.natif)}</b><span>${esc(l.nom)}</span><small>${l.n} chapitres · ${esc(l.levels[0])} → ${esc(l.levels[l.levels.length-1])}${t?` · ${t} exercices faits`:''}</small></button>`}).join('');
$('#lpClose').hidden=!LANG;$('#lp').hidden=false;setTimeout(()=>$('#lgrid .cur, #lgrid button')?.focus(),30)};
$('#langBtn').onclick=renderLP;$('#lpClose').onclick=()=>{$('#lp').hidden=true;$('#langBtn').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#lp').hidden&&LANG)$('#lp').hidden=true});
$('#lgrid').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;const c=b.dataset.lang;save('plume.lang',c);
if(c===CUR){LANG=c;$('#lp').hidden=true;return}try{tts?.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}location.reload()};
if(!LANG)renderLP();

/* --------- Sauvegarde --------- */
$('#priv').textContent=STANDALONE?'Ta progression reste sur cet appareil. Les textes que tu fais corriger sont envoyés au service LanguageTool.':'Ta progression est enregistrée dans Claude. Les textes que tu fais corriger sont lus par Claude.';
if(window.__plumeCloud)$('#dataNote').textContent='Ta progression est enregistrée sur ton compte Claude : tu la retrouves à chaque visite. Tu peux aussi en garder une copie.';
$('#bkOut').onclick=()=>{const o={app:'plume',v:1,date:new Date().toISOString(),data:{}};Object.keys(localStorage).filter(k=>k.startsWith('plume.')&&!k.startsWith('plume.__')).forEach(k=>o.data[k]=localStorage.getItem(k));
const fn=`plume-sauvegarde-${today()}.json`,ok='Sauvegarde créée. Garde le fichier (Fichiers, iCloud, mail…).';
if(!STANDALONE){claude.use('downloads').then(d=>d?d.save({filename:fn,data:JSON.stringify(o)}).then(()=>{$('#bkSt').textContent=ok}):Promise.reject()).catch(()=>{$('#bkSt').textContent='Le téléchargement n\'a pas été fait ici. Ta progression reste enregistrée sur ton compte.'});return}
if(window.__plumeNative){window.__plumeNative.share(fn,JSON.stringify(o)).then(()=>{$('#bkSt').textContent=ok}).catch(()=>{$('#bkSt').textContent='Sauvegarde annulée.'});return}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=fn;document.body.appendChild(a);a.click();a.remove();$('#bkSt').textContent=ok};
$('#bkIn').onclick=()=>$('#bkFile').click();
$('#bkFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());if(o?.app!=='plume'||typeof o.data!=='object')throw 0;
Object.entries(o.data).forEach(([k,v])=>{if(k.startsWith('plume.')&&typeof v==='string'){localStorage.setItem(k,v);window.__plumeSync?.(k)}});$('#bkSt').textContent='Progression restaurée. Rechargement…';setTimeout(()=>location.reload(),900)}
catch(err){$('#bkSt').textContent='Ce fichier n\'est pas une sauvegarde de Plume.'}e.target.value=''};

renderF();route();window.__plumeNative?.ready();
if(!STANDALONE){claude.use('sample').then(s=>{sample=s}).catch(()=>{});claude.use('tts').then(t=>{tts=t;if(!t&&!WS)audioOff()}).catch(()=>{if(!WS)audioOff()})}
else{['#genBox','#dgen'].forEach(q=>$(q).hidden=true);$('#ltNote').hidden=false;if(!WS)audioOff();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}
};
/* Démarrage : fusionne la progression du compte (dans Claude) et celle de l'appareil avant d'afficher l'appli.
   __t = date de la dernière modification locale, __s = date de la dernière version synchronisée. */
(()=>{const SA=!(window.claude&&typeof window.claude.use==='function'),TS='plume.__t',SS='plume.__s';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let col=null,timer=0,ran=false;const dirty=new Set();
const mine=()=>Object.keys(localStorage).filter(k=>k.startsWith('plume.')&&!k.startsWith('plume.__'));
const flush=async()=>{if(!col)return;const ks=[...dirty];dirty.clear();for(const k of ks){const v=localStorage.getItem(k),t=rd(TS)[k]||Date.now();if(v==null)continue;try{await col.doc(k).set({v,t});const s=rd(SS);s[k]=t;wr(SS,s)}catch(e){dirty.add(k)}}};
window.__plumeSync=k=>{const t=rd(TS);t[k]=Date.now();wr(TS,t);window.__plumeNative?.saved();if(!col)return;dirty.add(k);clearTimeout(timer);timer=setTimeout(flush,1200)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dirty.size){clearTimeout(timer);flush()}});
const uniq=(a,b,f)=>{const s=new Set();return a.concat(b).filter(x=>{const k=f(x);return s.has(k)?false:s.add(k)})};
/* fusion de deux versions modifiées chacune de leur côté ; n = la plus récente, o = l'autre */
const merge=(k,ns,os)=>{let n,o;try{n=JSON.parse(ns);o=JSON.parse(os)}catch(e){return ns}const q=k.split('.').pop(),sum=d=>(d?.tot||0)+(d?.d||0)+(d?.c||0);
if(!n||!o||typeof n!=='object'||typeof o!=='object')return ns;const r=Array.isArray(n)?n:{...n};
if(q==='days')Object.keys(o).forEach(d=>{if(sum(o[d])>sum(r[d]))r[d]=o[d]});
else if(q==='th')Object.keys(o).forEach(d=>{if((o[d]?.length||0)>(r[d]?.length||0))r[d]=o[d]});
else if(q==='seen'||q==='thd'||q==='score')Object.keys(o).forEach(d=>{r[d]=Math.max(r[d]||0,o[d]||0)});
else if(q==='miss')return JSON.stringify(uniq(n,o,x=>x));
else if(q==='gen')return JSON.stringify(uniq(n,o,x=>x.k));
else if(q==='chap')return JSON.stringify(uniq(n,o,x=>x.id));
else if(q==='book')return JSON.stringify(uniq(n,o,x=>x.d+x.faux+x.juste).sort((a,b)=>b.d-a.d).slice(0,800));
return JSON.stringify(r)};
const nsOf=k=>k.slice(0,k.lastIndexOf('.')+1);
/* renvoie true si l'appareil a reçu quelque chose */
const reconcile=R=>{const t=rd(TS),s=rd(SS);let got=false;const wipe=k=>Math.max(+localStorage.getItem(nsOf(k)+'wipe')||0,+R[nsOf(k)+'wipe']?.v||0);
new Set([...Object.keys(R),...mine()]).forEach(k=>{const l=localStorage.getItem(k),r=R[k],w=wipe(k);
if(!r){dirty.add(k);return}
const take=()=>{if(l!==r.v){localStorage.setItem(k,r.v);got=true}t[k]=s[k]=r.t};
if(l==null)return take();if(l===r.v){t[k]=s[k]=r.t;return}
const lt=t[k]||0;if(r.t<w&&lt>=w){dirty.add(k);return}if(lt<w&&r.t>=w)return take();
if(s[k]!=null&&s[k]===lt)return take();if(s[k]!=null&&s[k]===r.t){dirty.add(k);return}
const m=lt>r.t?merge(k,l,r.v):merge(k,r.v,l);if(m!==l){localStorage.setItem(k,m);got=true}
if(m===r.v)t[k]=s[k]=r.t;else{t[k]=Date.now();dirty.add(k)}});
wr(TS,t);wr(SS,s);return got};
const run=()=>{if(ran)return;ran=true;PLUME_MAIN()};
if(SA){if(window.__plumeNative){window.__plumeNative.boot().finally(run);return}try{navigator.storage?.persist?.()}catch(e){}run();return}
const to=setTimeout(run,8000);
(async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;
const id=await user.id();if(!id)return;const c=db.collection('data/users/'+id),read=async()=>{const R={};(await c.get()).docs.forEach(d=>{const x=d.data();if(typeof x?.v==='string')R[d.id]={v:x.v,t:x.t||0}});return R};
const R0=await read();
/* réponse arrivée après l'affichage : on attend la fin de la série, puis on fusionne et on recharge */
if(ran){const busy=()=>!document.querySelector('#play').hidden||!document.querySelector('#lp').hidden&&localStorage.getItem('plume.days')==null&&!Object.keys(R0).length;
const later=async()=>{if(busy()){setTimeout(later,2000);return}const got=reconcile(await read());if(got){location.reload();return}col=c;window.__plumeCloud=true;flush()};later().catch(()=>{});return}
reconcile(R0);col=c;window.__plumeCloud=true}catch(e){}finally{clearTimeout(to);run();if(col&&dirty.size)flush()}})()})();
