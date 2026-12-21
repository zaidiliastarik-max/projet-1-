/* Plume : exercices supplémentaires (hors ligne). Conjugaisons construites à partir de tables, et phrases écrites à la main. */
(function(){
const pick=(L,n)=>{if(L.length<=n)return L;const h=s=>{let x=7;for(const c of s)x=(x*33+c.charCodeAt(0))|0;return x>>>0};return L.map(x=>[h(x[2]),x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])};
/* ================= Français ================= */
if(window.PLUME_PROG){
const T={fut:["ai","as","a","ons","ez","ont"],imp:["ais","ais","ait","ions","iez","aient"],er:["e","es","e","ons","ez","ent"],erps:["ai","as","a","âmes","âtes","èrent"],sub:["e","es","e","ions","iez","ent"]};
const add=(st,e)=>e.map(x=>st+x);
const ER=(inf,c)=>{const s=inf.slice(0,-2),k=/[gc]er$/.test(inf)?(e=>e.map(x=>{const l=s.slice(-1);return /^[aoâ]/.test(x)?s.slice(0,-1)+(l==='g'?'ge':'ç')+x:s+x})):(e=>add(s,e));
return{inf,c,pr:k(T.er),imp:k(T.imp),fut:add(inf,T.fut),cond:add(inf,T.imp),ps:k(T.erps),sub:k(T.sub)}};
const V=(inf,c,pr,is,fs,ps,sub)=>({inf,c,pr:pr.split(' '),imp:add(is,T.imp),fut:add(fs,T.fut),cond:add(fs,T.imp),ps:ps.split(' '),sub:sub.split(' ')});
const reg=[ER('jouer','dehors'),ER('chanter','une chanson'),ER('travailler','beaucoup'),ER('regarder','un film'),ER('écouter','la radio'),ER('préparer','le repas'),ER('marcher','lentement'),ER('fermer','la porte'),ER('aider','les voisins'),ER('oublier','les clés')];
const gc=[ER('nager','longtemps'),ER('manger','du pain'),ER('ranger','la cuisine'),ER('voyager','en train'),ER('changer','de place'),ER('commencer','le travail'),ER('lancer','le ballon'),ER('avancer','doucement'),ER('placer','les chaises'),ER('effacer','le tableau')];
const etre=V('être','en vacances','suis es est sommes êtes sont','ét','ser','fus fus fut fûmes fûtes furent','sois sois soit soyons soyez soient'),
avoir=V('avoir','plus de temps','ai as a avons avez ont','av','aur','eus eus eut eûmes eûtes eurent','aie aies ait ayons ayez aient');
const irr=[etre,avoir,
V('finir','le travail','finis finis finit finissons finissez finissent','finiss','finir','finis finis finit finîmes finîtes finirent','finisse finisses finisse finissions finissiez finissent'),
V('prendre','le bus','prends prends prend prenons prenez prennent','pren','prendr','pris pris prit prîmes prîtes prirent','prenne prennes prenne prenions preniez prennent'),
V('venir','en train','viens viens vient venons venez viennent','ven','viendr','vins vins vint vînmes vîntes vinrent','vienne viennes vienne venions veniez viennent'),
V('faire','du sport','fais fais fait faisons faites font','fais','fer','fis fis fit fîmes fîtes firent','fasse fasses fasse fassions fassiez fassent'),
V('aller','à la plage','vais vas va allons allez vont','all','ir','allai allas alla allâmes allâtes allèrent','aille ailles aille allions alliez aillent'),
V('voir','la mer','vois vois voit voyons voyez voient','voy','verr','vis vis vit vîmes vîtes virent','voie voies voie voyions voyiez voient'),
V('dire','la vérité','dis dis dit disons dites disent','dis','dir','dis dis dit dîmes dîtes dirent','dise dises dise disions disiez disent'),
V('mettre','la table','mets mets met mettons mettez mettent','mett','mettr','mis mis mit mîmes mîtes mirent','mette mettes mette mettions mettiez mettent'),
V('écrire','une lettre','écris écris écrit écrivons écrivez écrivent','écriv','écrir','écrivis écrivis écrivit écrivîmes écrivîtes écrivirent','écrive écrives écrive écrivions écriviez écrivent'),
V('pouvoir','partir','peux peux peut pouvons pouvez peuvent','pouv','pourr','pus pus put pûmes pûtes purent','puisse puisses puisse puissions puissiez puissent'),
V('partir','tôt','pars pars part partons partez partent','part','partir','partis partis partit partîmes partîtes partirent','parte partes parte partions partiez partent')];
const PR=[['je'],['tu'],['il','elle','on'],['nous'],['vous'],['ils','elles']],VO=/^[aeiouhéêèà]/i,cap=s=>s[0].toUpperCase()+s.slice(1);
const out=[];
/* pre : début de phrase ; que : « Il faut que » ; tps : nom du temps rappelé dans la consigne */
const gen=(id,vs,t,pre,tps,n,ps)=>{const L=[];vs.forEach((v,a)=>(ps||[0,1,2,3,4,5]).forEach(p=>{let s=PR[p][(a+p)%PR[p].length];const f=v[t][p];let j=s+' ';if(s==='je'&&VO.test(f))j="j'";
let q=pre?(/que$/.test(pre)?(VO.test(s)?pre.slice(0,-1)+"'":pre+' ')+j:pre+' '+j):cap(j);
L.push(['w',id,`${q}(${v.inf}, ${tps}) ___ ${v.c}.`,f])}));out.push(...pick(L,n))};
gen('ce1-pres',reg,'pr','','présent',16);
gen('ce1-ea',[etre,{...etre,c:'en retard'},avoir,{...avoir,c:'de la chance'}],'pr','','présent',16);
gen('ce2-fut',reg.slice(0,4).concat(irr),'fut','Demain,','futur',18);
gen('ce2-imp',reg.slice(2,6).concat(irr),'imp','Autrefois,','imparfait',18);
gen('cm1-ps',reg.concat(irr.filter(v=>v!==avoir&&v!==etre)),'ps','Ce jour-là,','passé simple',16,[2,5]);
gen('6e-ps',reg.slice(0,5).concat(irr.filter(v=>v!==avoir&&v!==etre)),'ps','Ce jour-là,','passé simple',18,[0,1,3,4]);
gen('cm1-gc',gc,'pr','','présent',8,[3]);gen('cm1-gc',gc,'imp','Autrefois,','imparfait',10,[0,2,3,5]);
gen('cm2-cond',reg.slice(0,4).concat(irr),'cond',"Si c'était possible,",'conditionnel',18);
gen('6e-subj',irr,'sub','Il faut que','subjonctif',22);
const YE=(inf,c,s,two)=>[[0,s+'ie'],[1,s+'ies'],[2,s+'ie'],[3,s+'yons'],[5,s+'ient']].map(([p,f])=>{const q=PR[p][0],j=q==='je'?(VO.test(inf)?"J'":'Je '):cap(q)+' ';return['w','cm2-yer',`${j}(${inf}, présent) ___ ${c}.`,f+(two&&p!==3?'|'+f.replace(/i(e|es|ent)$/,'y$1'):'')]});
out.push(...pick([...YE('essuyer','la vaisselle','essu'),...YE('employer','le bon mot','emplo'),...YE('payer',"l'addition",'pa',1),...YE('balayer','la cour','bala',1),...YE('appuyer','sur le bouton','appu'),...YE('nettoyer','la voiture','netto')],14));
const EL=(inf,c,m,n)=>[[0,m+'e'],[1,m+'es'],[2,m+'e'],[3,n+'ons'],[4,n+'ez'],[5,m+'ent']].map(([p,f])=>{const q=PR[p][0],j=q==='je'?(VO.test(inf)?"J'":'Je '):cap(q)+' ';return['w','cm2-eler',`${j}(${inf}, présent) ___ ${c}.`,f]});
out.push(...pick([...EL('appeler','un taxi','appell','appel'),...EL('jeter','les vieux journaux','jett','jet'),...EL('acheter','des fruits','achèt','achet'),...EL('peler','une orange','pèl','pel'),...EL('rappeler','le médecin','rappell','rappel'),...EL('modeler',"de l'argile",'modèl','model')],14));
/* phrases écrites à la main : [chapitre, type, …] */
const H=[
['ni','c',"Il ___ a personne à la maison.","n'y|ni",0],['ni','c',"Elle n'aime ___ le café ni le thé.","ni|n'y",0],['ni','c',"Je ___ comprends rien.","n'y|ni",0],['ni','c',"Ce n'est ___ vrai ni faux.","ni|n'y",0],['ni','f',"Nous ni pensons jamais.","ni","n'y"],
['sa','c',"Il a perdu ___ montre.","sa|ça",0],['sa','c',"Tu trouves ___ drôle ?","ça|sa",0],['sa','c',"___ sœur habite à Nantes.","Sa|Ça",0],['sa','c',"Comment ___ marche ?","ça|sa",0],['sa','f',"Je n'aime pas sa du tout.","sa","ça"],
['mais','c',"Il pleut, ___ il fait doux.","mais|mes|met",0],['mais','c',"Elle ___ son manteau avant de sortir.","met|mais|mes",0],['mais','c',"Où sont ___ clés ?","mes|mais|met",0],['mais','f',"Il mais trop de sel dans la soupe.","mais","met"],
['quand','c',"Préviens-moi ___ tu seras prêt.","quand|quant|qu'en",0],['quand','c',"___ aux enfants, ils dorment déjà.","Quant|Quand|Qu'en",0],['quand','c',"Je ne sais pas ___ dire, de cette histoire.","qu'en|quand|quant",0],['quand','f',"Je serai là quant tu arriveras.","quant","quand"],
['peu','c',"On ___ entrer ?","peut|peu|peux",0],['peu','c',"Elle mange très ___ le soir.","peu|peut|peux",0],['peu','c',"Je ne ___ pas venir demain.","peux|peut|peu",0],['peu','f',"Il ne peux pas porter ce sac.","peux","peut"],
['quel','c',"Dis-lui ___ peut entrer.","qu'elle|quelle",0],['quel','c',"___ est ta couleur préférée ?","Quelle|Qu'elle",0],['quel','c',"Il est plus grand ___.","qu'elle|quelle",0],['quel','f',"Qu'elle chance tu as !","Qu'elle","Quelle"],
['la','c',"Cette chanson, je ___ connais par cœur.","la|là|l'a",0],['la','c',"Ma voiture ? Le garagiste ___ réparée.","l'a|la|là",0],['la','c',"Reste ___, j'arrive.","là|la|l'a",0],['la','f',"Il la rencontrée à Lille.","la","l'a"],
['ou','c',"Tu préfères la mer ___ la montagne ?","ou|où",0],['ou','c',"La maison ___ j'ai grandi est à vendre.","où|ou",0],['ou','c',"D'___ viens-tu ?","où|ou",0],['ou','f',"Tu viens en bus où en voiture ?","où","ou"],
['ce','c',"Mes voisins ___ disputent souvent.","se|ce",0],['ce','c',"Je n'ai pas compris ___ qu'il a dit.","ce|se",0],['ce','c',"Il ___ souvient de tout.","se|ce",0],['ce','f',"Elle ce promène chaque soir.","ce","se"],
['on','c',"Ces enfants ___ de la chance.","ont|on",0],['on','c',"Quand ___ veut, ___ peut !".replace('___ peut','on peut'),"on|ont",0],['on','c',"Mes parents l'___ vendue.","ont|on",0],
['son','c',"Mes amis ___ en Bretagne.","sont|son",0],['son','c',"Elle a rangé ___ bureau.","son|sont",0],['son','c',"Ces fruits ___ mûrs.","sont|son",0],
['et','c',"Il est parti ___ il n'est pas revenu.","et|est",0],['et','c',"Ce film ___ trop long.","est|et",0],['et','c',"Qui ___ là ?","est|et",0],
['a','c',"C'est facile ___ dire.","à|a",0],['a','c',"Le facteur ___ sonné deux fois.","a|à",0],['a','c',"Elle ___ réussi ___ partir.".replace('___ partir','à partir'),"a|à",0],['a','c',"On se voit ___ la gare.","à|a",0],['a','f',"Ma tante habite a Bordeaux.","a","à"],
['ces','c',"Il a oublié ___ lunettes chez lui.","ses|ces|c'est",0],['ces','c',"Le vase ___ cassé en tombant.","s'est|c'est|ses",0],['ces','c',"___ dommage de partir si tôt.","C'est|S'est|Ces",0],['ces','c',"Tu vois ___ montagnes, là-bas ?","ces|c'est|s'est",0],
['er','c',"Merci de ___ la lumière.","fermer|fermé|fermez",0],['er','c',"Elle s'est bien ___.","amusée|amuser|amusez",0],['er','c',"Laisse-moi ___ un peu.","parler|parlé|parlez",0],['er','w',"Il est parti sans (payer) ___.","payer"],['er','w',"Vous (chercher) ___ quelqu'un ?","cherchez"],['er','f',"Je voudrais réservé une table.","réservé","réserver"],
['ppe','c',"Ma grand-mère est ___ en 1940.","née|né|nés",0],['ppe','c',"Les clés sont ___ derrière le meuble.","tombées|tombés|tombé",0],['ppe','w',"Les trains sont (partir) ___ à l'heure.","partis"],['ppe','w',"Ma tante est (revenir) ___ de voyage.","revenue"],
['ppa','c',"Quelle chanson as-tu ___ ?","choisie|choisi|choisit",0],['ppa','c',"Ils ont ___ leurs valises.","fermé|fermés|fermées",0],['ppa','w',"Ces fleurs, je les ai (cueillir) ___ ce matin.","cueillies"],['ppa','f',"Elle a rangée sa chambre.","rangée","rangé"],
['gn','c',"Des histoires ___.","vraies|vrais|vraie",0],['gn','c',"Mes ___ années d'école.","premières|premiers|première",0],['gn','w',"Des amies (fidèle) ___.","fidèles"],['gn','f',"Il porte des gants noir.","noir","noirs"],
['sv','c',"Le chien des voisins ___ toute la nuit.","aboie|aboient",0],['sv','c',"Dans ce tiroir se ___ les couverts.","trouvent|trouve",0],['sv','w',"Je les (regarder, présent) ___ jouer.","regarde"],['sv','w',"C'est toi qui (être, présent) ___ le plus rapide.","es"],['sv','f',"Il les regardent partir.","regardent","regarde"],
['leur','c',"Dis-___ de venir.","leur|leurs",0],['leur','c',"Les élèves rangent ___ affaires.","leurs|leur",0],['leur','c',"Ils aiment ___ métier.","leur|leurs",0],['leur','f',"Les oiseaux nourrissent leur petits.","leur","leurs"],
['tout','c',"___ les filles sont arrivées.","Toutes|Tous|Tout",0],['tout','c',"Il a plu ___ la nuit.","toute|tout|toutes",0],['tout','c',"Il a ___ mangé.","tout|tous",0],['tout','f',"Je cours tout les jours.","tout","tous"],
['fut','c',"Si je pouvais, j'___ avec toi.","irais|irai",0],['fut','c',"C'est promis, je t'___ ce soir.","appellerai|appellerais",0],['fut','c',"À ta place, je ___ la vérité.","dirais|dirai",0],
['plur','w',"un hibou, des ___","hiboux"],['plur','w',"un feu, des ___","feux"],['plur','w',"un carnaval, des ___","carnavals"],['plur','w',"un clou, des ___","clous"],['plur','w',"un animal, des ___","animaux"],
['acc','c',"Il est parti en ___.","forêt|foret|forèt",0],['acc','c',"Mon ___ est professeur.","père|pére|pêre",0],['acc','c',"Elle a mal à la ___.","tête|tète|téte",0],['acc','f',"Il travaille dans un hopital.","hopital","hôpital"],
['maj','c',"Mon voisin est ___. C'est un adjectif ici.","italien|Italien",0],['maj','c',"Les ___ aiment les pâtes.","Italiens|italiens",0],['maj','c',"Noël est en ___.","décembre|Décembre",0],
['cp-pl','c',"J'ai deux ___.","frères|frère",0],['cp-pl','c',"Un ___ dort.","chien|chiens",0],['cp-pl','w',"une fleur, des ___","fleurs"],
['cp-mbp','c',"Un ___ à la menthe.","bonbon|bombon",0],['cp-mbp','c',"Il fait ___ dans la cave.","sombre|sonbre",0],['cp-mbp','c',"Le vent ___ les feuilles.","emporte|enporte",0],
['cm1-ent','c',"Mes voisins ___ du jardinage.","aiment|aime|aimes",0],['cm1-ent','w',"Les abeilles (fabriquer, présent) ___ du miel.","fabriquent"],['cm1-ent','f',"Ils parle trop fort.","parle","parlent"],
['cm2-pqp','c',"Tu ___ déjà lu ce livre.","avais|avait|avaient",0],['cm2-pqp','w',"Quand elle est rentrée, les enfants (finir, plus-que-parfait) ___.","avaient fini"],['cm2-pqp','w',"Ce matin-là, il (oublier, plus-que-parfait) ___ ses clés.","avait oublié"],
['ly-1990','c',"« Un ___ mûr ».","fruit|fruît",0],['ly-1990','c',"L'accent reste obligatoire dans « le ___ » (ne pas manger).","jeûne|jeune",0],
['ly-ponct','c',"Quelle phrase est bien ponctuée ?","Le chat de Paul dort.|Le chat de Paul, dort.",0],['ly-ponct','c',"Quelle phrase est bien écrite ?","Tu viens ? Oui, j'arrive.|Tu viens ? Oui , j'arrive.",0],
['ly-cequi','c',"Prends ___ te faut.","ce qu'il|ce qui",0],['ly-cequi','c',"C'est exactement ___ me manquait.","ce qui|ce qu'il",0],
['4e-en','c',"Des erreurs, j'en ai ___ plusieurs.","fait|faites",0],['4e-en','c',"Ces lettres, je les ai ___ hier. (attention, pas de « en »)","écrites|écrit",0]
];
H.forEach(h=>out.push([h[1],h[0],...h.slice(2)]));
window.PLUME_PROG.items.push(...out);
}
const LG=window.PLUME_LANGS||{};
/* ================= Anglais ================= */
if(LG.en){const o=[];
const IV=`go|went|gone|home early;see|saw|seen|this film;take|took|taken|the train;buy|bought|bought|some bread;write|wrote|written|a long email;eat|ate|eaten|the cake;begin|began|begun|the lesson;teach|taught|taught|this class;give|gave|given|a good answer;find|found|found|the keys;make|made|made|a mistake;do|did|done|the washing-up;drink|drank|drunk|all the milk;drive|drove|driven|to Oxford;forget|forgot|forgotten|the password;break|broke|broken|a glass;choose|chose|chosen|a present;speak|spoke|spoken|to the teacher;sell|sold|sold|the car;send|sent|sent|a message;pay|paid|paid|the bill;leave|left|left|the office;lose|lost|lost|the match;win|won|won|a prize;wear|wore|worn|that hat;steal|stole|stolen|a bike;catch|caught|caught|a cold;bring|brought|brought|some flowers;meet|met|met|the new boss;tell|told|told|the truth;sing|sang|sung|that song;swim|swam|swum|in the sea;fly|flew|flown|to Rome;draw|drew|drawn|a map;feed|fed|fed|the cat;hide|hid|hidden|the money`.split(';').map(x=>x.split('|'));
const S=['she','they','he','we','I'];
IV.forEach((v,i)=>{o.push(['w','en-irr',`Last week, ${S[i%5]} (${v[0]}) ___ ${v[3]}.`,v[1]]);o.push(['w','en-pp',`${['She has','They have','He has','We have','I have'][i%5]} already (${v[0]}) ___ ${v[3]}.`,v[2]])});
const pp=o.filter(x=>x[1]==='en-pp').filter((x,i)=>i%2===0),ir=o.filter(x=>x[1]==='en-irr');
LG.en.items.push(...ir,...pp,
['c','en-mixed',"If I hadn't missed the flight, I ___ in New York now.","would be|would have been",0],['c','en-mixed',"If he were more careful, he ___ his phone yesterday.","wouldn't have lost|wouldn't lose",0],['c','en-mixed',"If we had bought that house, we ___ a garden today.","would have|would have had",0],
['c','en-subj',"The teacher recommends that every student ___ this book.","read|reads|reading",0],['c','en-subj',"It is essential that he ___ on time.","be|is|being",0],['f','en-subj',"I suggest that she takes a break.","takes","take"],
['c','en-its',"The city is famous for ___ museums.","its|it's",0],['c','en-its',"___ time to go.","It's|Its",0],['c','en-their',"I think ___ already here.","they're|their|there",0],['c','en-their',"They love ___ dog.","their|there|they're",0],['c','en-your',"Call me when ___ ready.","you're|your",0],['c','en-your',"What's ___ name?","your|you're",0],
['c','en-to',"It's ___ late now.","too|to|two",0],['c','en-to',"She walks ___ school.","to|too|two",0],['c','en-than',"It's colder ___ yesterday.","than|then",0],['c','en-than',"Finish your work, ___ you can play.","then|than",0],
['c','en-whom',"___ wrote this book?","Who|Whom",0],['c','en-whom',"The person to ___ I spoke was very helpful.","whom|who",0],['c','en-fewer',"This recipe needs ___ sugar.","less|fewer",0],['c','en-fewer',"There are ___ buses on Sundays.","fewer|less",0],
['c','en-this',"___ apples over there look good.","Those|That|This",0],['c','en-this',"___ is my sister, Anna.","This|These|Those",0],['c','en-if1',"If you ___ now, you'll catch the bus.","leave|will leave|would leave",0],['c','en-if1',"We'll go out as soon as it ___ raining.","stops|will stop",0],
['c','en-if2',"If I ___ his number, I'd call him.","knew|know|would know",0],['w','en-if2',"If we (live) ___ by the sea, we would swim every day.","lived"],['c','en-wish',"I wish I ___ taller.","were|am|will be",0],['c','en-wish',"I wish you ___ me yesterday.","had called|called|have called",0])}
/* ================= Espagnol ================= */
if(LG.es){const a=(s,e)=>e.split(' ').map(x=>s+x),PRO=[['yo'],['tú'],['él','ella'],['nosotros'],['vosotros'],['ellos','ellas']];
const E={ar:{pr:'o as a amos áis an',in:'é aste ó amos asteis aron',im:'aba abas aba ábamos abais aban',su:'e es e emos éis en'},er:{pr:'o es e emos éis en',in:'í iste ió imos isteis ieron',im:'ía ías ía íamos íais ían',su:'a as a amos áis an'},ir:{pr:'o es e imos ís en',in:'í iste ió imos isteis ieron',im:'ía ías ía íamos íais ían',su:'a as a amos áis an'}},FU='é ás á emos éis án';
const RG=(inf,c)=>{const s=inf.slice(0,-2),e=E[inf.slice(-2)];return{inf,c,pr:a(s,e.pr),in:a(s,e.in),im:a(s,e.im),su:a(s,e.su),fu:a(inf,FU)}};
const r=[RG('hablar','con Ana'),RG('trabajar','mucho'),RG('comer','en casa'),RG('vivir','en Madrid'),RG('escribir','una carta'),RG('beber','agua'),RG('estudiar','español'),RG('abrir','la ventana'),RG('cantar','muy bien')];
const w=x=>x.split(' '),IR=[
{inf:'tener',c:'tiempo',pr:w('tengo tienes tiene tenemos tenéis tienen'),in:w('tuve tuviste tuvo tuvimos tuvisteis tuvieron'),im:a('ten',E.er.im),fu:a('tendr',FU),su:a('teng',E.er.su)},
{inf:'hacer',c:'los deberes',pr:w('hago haces hace hacemos hacéis hacen'),in:w('hice hiciste hizo hicimos hicisteis hicieron'),im:a('hac',E.er.im),fu:a('har',FU),su:a('hag',E.er.su)},
{inf:'ir',c:'a la playa',pr:w('voy vas va vamos vais van'),in:w('fui fuiste fue fuimos fuisteis fueron'),im:w('iba ibas iba íbamos ibais iban'),fu:a('ir',FU),su:a('vay',E.er.su)},
{inf:'decir',c:'la verdad',pr:w('digo dices dice decimos decís dicen'),in:w('dije dijiste dijo dijimos dijisteis dijeron'),im:a('dec',E.er.im),fu:a('dir',FU),su:a('dig',E.er.su)},
{inf:'poder',c:'salir',pr:w('puedo puedes puede podemos podéis pueden'),in:w('pude pudiste pudo pudimos pudisteis pudieron'),im:a('pod',E.er.im),fu:a('podr',FU),su:w('pueda puedas pueda podamos podáis puedan')},
{inf:'querer',c:'salir',pr:w('quiero quieres quiere queremos queréis quieren'),in:w('quise quisiste quiso quisimos quisisteis quisieron'),im:a('quer',E.er.im),fu:a('querr',FU),su:w('quiera quieras quiera queramos queráis quieran')},
{inf:'venir',c:'a casa',pr:w('vengo vienes viene venimos venís vienen'),in:w('vine viniste vino vinimos vinisteis vinieron'),im:a('ven',E.ir.im),fu:a('vendr',FU),su:a('veng',E.er.su)}];
const o=[],g=(id,vs,t,pre,tps,n)=>{const L=[];vs.forEach((v,i)=>v[t].forEach((f,p)=>{const s=PRO[p][(i+p)%PRO[p].length],q=pre?pre+' '+s:s[0].toUpperCase()+s.slice(1);L.push(['w',id,`${q} (${v.inf}, ${tps}) ___ ${v.c}.`,f])}));o.push(...pick(L,n))};
const by=(...n)=>IR.filter(v=>n.includes(v.inf));
g('es-pres',r,'pr','','presente',18);g('es-irr',by('tener','hacer','ir','decir','venir'),'pr','','presente',18);g('es-diph',by('poder','querer'),'pr','','presente',12);
g('es-indef',r,'in','Ayer','indefinido',18);g('es-indefirr',IR,'in','Ayer','indefinido',18);g('es-imperf',r.slice(0,5).concat(IR),'im','Antes','imperfecto',18);g('es-futur',r.slice(0,4).concat(IR),'fu','Mañana','futuro',18);g('es-subj',r.slice(0,5).concat(IR),'su','Es importante que','subjuntivo',20);
LG.es.items.push(...o)}
/* ================= Arabe : QCM, pour ne pas dépendre du clavier ================= */
if(LG.ar){const VB=[['كتب','رسالة'],['درس','العربية'],['شرب','القهوة'],['لعب','في الحديقة'],['ذهب','إلى السوق'],['فتح','الباب'],['دخل','البيت'],['سمع','الخبر']];
const PA=[['أنا','ت'],['نحن','نا'],['هو',''],['هي','ت'],['هم','وا']],PE=[['أنا','أ',''],['نحن','ن',''],['هو','ي',''],['هي','ت',''],['هم','ي','ون']];
VB.forEach(([v,c],i)=>PA.forEach((p,j)=>{if((i+j)%2)return;const f=v+p[1],ds=[...new Set(PA.map(q=>v+q[1]))].filter(x=>x!==f);LG.ar.items.push(['c','ar-madi',`أمس ${p[0]} ___ ${c}.`,[f,ds[(i+j)%ds.length],ds[(i+j+1)%ds.length]].join('|'),0])}));
VB.forEach(([v,c],i)=>PE.forEach((p,j)=>{if((i+j)%2)return;const f=p[1]+v+p[2],ds=PE.map(q=>q[1]+v+q[2]).filter(x=>x!==f);LG.ar.items.push(['c','ar-mudari',`${p[0]} ___ ${c} كل يوم.`,[f,ds[(i+j)%ds.length],ds[(i+j+1)%ds.length]].join('|'),0])}));}
})();
