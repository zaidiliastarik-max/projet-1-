(function(){const RAW=`
poulet,blanc de poulet,filet de poulet,escalope de poulet,aiguillettes de poulet|Poulet, filet sans peau grillé/poêlé|140|m
cuisse de poulet,pilon|Poulet, cuisse, viande et peau rôtie|160|m
dinde,escalope de dinde,filet de dinde|Dinde, escalope grillée|130|m
blanc de dinde,jambon de dinde,jambon de poulet|Jambon de dinde ou blanc de dinde|40|m|20
steak,steak hache,viande hachee,boeuf hache,boeuf|Boeuf, steak haché 10% MG cuit|100|m|100
steak hache 5%,steak 5%,steak hache 5,boeuf 5%|Boeuf, steak haché 5% MG cuit|100|m|100
steak hache 15%,steak 15%|Boeuf, steak haché 15% MG cuit|100|m|100
steak hache 20%,steak 20%|Boeuf, steak haché 20% MG cuit|100|m|100
entrecote,cote de boeuf|Boeuf, entrecôte, partie maigre grillée|200|m
bavette|Boeuf, bavette d'aloyau grillée|150|m
faux filet,rumsteck,piece de boeuf|Boeuf, faux-filet grillé|150|m
veau,escalope de veau|Veau, escalope cuite|130|m
porc,filet mignon|Porc, filet mignon cuit|130|m
cote de porc|Porc, côte grillée|150|m
roti de porc|Porc, filet maigre, en rôti, cuit|120|m
agneau,gigot|Agneau, gigot rôti|130|m
cotelette d'agneau|Agneau, côtelette grillée|80|m|80
lapin|Lapin, viande braisée|130|m
confit de canard|Confit de canard, viande (cuisse), sans peau|150|m
jambon,jambon blanc|Jambon cuit, supérieur, découenné dégraissé|40|m|40
lardons,lardon|Lardon nature, cuit|50|m
bacon|Filet de bacon|30|m|10
saucisson|Saucisson sec|30|m|8
merguez|Merguez, boeuf et mouton, cuite|60|m|60
chipolata,saucisse|Chipolata cuite|60|m|60
knack,saucisse de volaille|Saucisse de volaille type knack|70|m|35
cordon bleu|Cordon bleu de volaille|100|m|100
nuggets,nugget,tenders|Nuggets ou croquette panée de poulet, préemballé|120|m|20
escalope panee,escalope milanaise|Escalope panée, viennoise ou milanaise, dinde|130|m
oeuf,oeuf dur,oeuf a la coque|Oeuf dur|60|u|60
oeuf au plat,oeuf brouille,oeufs brouilles|Oeuf au plat, sans matière grasse|60|u|60
blanc d'oeuf,blancs d'oeuf|Oeuf, blanc|33|u|33
omelette|Omelette nature|150|m|150
omelette au fromage|Omelette au fromage|170|m|170
saumon|Saumon, cuit, sans précision|140|m
saumon fume|Saumon fumé|60|m|30
thon,thon en boite,thon au naturel|Thon, au naturel, appertisé|100|m
cabillaud,colin,poisson,poisson blanc,merlu,dos de cabillaud|Cabillaud, cuit, sans précision|140|m
sardines,sardine|Sardine, à l'huile d'olive, appertisée|90|m|25
maquereau|Maquereau, filet sauce moutarde|100|m
crevettes,crevette,gambas|Crevette, cuite|100|m|10
surimi|Surimi, bâtonnets|60|m|16
poisson pane|Poisson pané, frit|100|m|50
moules|Moule, bouillie|150|m
tofu|Tofu nature|120|m
falafel,falafels|Falafel ou boulette de pois-chiche et/ou fève, vente|120|m|25
riz,riz blanc,riz basmati,riz thai|Riz blanc, cuit, sans sel|180|f
riz complet|Riz complet, cuit, sans sel|180|f
riz cantonais|Riz cantonais|250|f
pates,spaghetti,spaghettis,tagliatelles,penne,coquillettes,macaroni,nouilles,torti,farfalle|Pâtes sèches, standard, cuites, sans sel|200|f
pates completes|Pâtes sèches, au blé complet, cuites|200|f
quinoa|Quinoa, bouilli|180|f
semoule,couscous nature|Semoule ou graine de couscous, cuite, sans sel|180|f
boulgour|Boulgour de blé, cuit|180|f
pommes de terre,pomme de terre,patates,patate|Pomme de terre, bouillie/cuite à l'eau|200|f|120
pommes de terre sautees,potatoes|Pomme de terre poêlée, avec matière grasse|200|f
patate douce,patates douces|Patate douce, cuite|180|f|180
puree,puree de pommes de terre|Purée de pomme de terre, avec lait et beurre, sans sel|200|f
frites,frite|Frites de pommes de terre, surgelées, cuites en friteuse|150|f
gnocchi,gnocchis|Gnocchi à la pomme de terre, cuit|200|f
lentilles|Lentille, bouillie/cuite à l'eau (aliment moyen)|180|f
pois chiches,pois chiche|Pois chiche, bouilli|150|f
haricots rouges|Haricot rouge, bouilli|150|f
haricots blancs|Haricot blanc, bouilli|150|f
pain,baguette,pain blanc|Pain blanc (par ex. : baguette|50|f|30
baguette entiere|Pain blanc (par ex. : baguette|250|f|250
baguette tradition,tradition|Pain de tradition française (par ex|60|f|30
pain complet|Pain complet ou intégral|50|f|35
pain de mie|Pain de mie blanc, préemballé|50|f|25
pain de mie complet|Pain de mie complet, préemballé|50|f|25
pain burger,bun|Pain pour burger ou hot dog (bun), préemballé|60|f|60
tortilla,galette de ble,wrap nature|Tortilla souple|62|f|62
biscottes,biscotte|Biscotte classique|30|d|10
galette de riz,galettes de riz|Galette de riz complet soufflé|20|d|8
croissant|Croissant, sans précision|60|s|60
pain au chocolat,chocolatine|Pain au chocolat, artisanal|70|s|70
pain aux raisins|Pain aux raisins (viennoiserie)|100|s|100
brioche|Brioche, sans précision|50|s|35
pain au lait|Pain au lait, préemballé|40|s|40
flocons d'avoine,avoine,porridge sec|Flocons d'avoine|50|d
porridge|Flocons d'avoine bouillis|250|f
muesli,granola|Muesli (aliment moyen)|50|d
cereales,corn flakes|Céréales pour petit déjeuner (aliment moyen)|45|d
lait,lait demi ecreme|Lait demi-écrémé (aliment moyen)|200|l
lait entier|Lait entier (aliment moyen)|200|l
lait ecreme|Lait écrémé|200|l
lait d'avoine,boisson avoine|=45,0.8,7,1.5|200|l
lait d'amande|Boisson à l'amande, préemballée (aliment moyen)|200|l
lait de soja|Boisson au soja, préemballée (aliment moyen)|200|l
yaourt,yaourt nature,yaourt a boire|Yaourt ou lait fermenté, nature|125|u|125
yaourt 0%,yaourt 0|Yaourt ou lait fermenté, nature, 0% MG|125|u|125
yaourt grec,yaourt a la grecque|Yaourt à la grecque nature|150|u|150
yaourt aux fruits,yaourt sucre|Yaourt ou lait fermenté, aux fruits, sucré|125|u|125
skyr|=60,10.5,4,0.2|150|u|150
fromage blanc|Fromage blanc, nature ou aux fruits (aliment moyen)|150|u|100
fromage blanc 0%,fromage blanc 0|Fromage blanc, nature, 0% MG|150|u|100
petit suisse,petits suisses|Fromage frais type petit suisse, nature, 4% MG|60|u|60
yaourt proteine,yaourt hyperproteine,danone proteine|Spécialité laitière riche en protéines, nature|160|u|160
fromage|Emmental ou emmenthal|30|c|25
emmental,gruyere,fromage rape|Emmental ou emmenthal|30|c|25
comte|Comté|30|c|30
mozzarella|Mozzarella au lait de vache|60|c|125
camembert|Camembert, sans précision|30|c|30
brie|Brie, sans précision|30|c|30
feta|Feta, au lait de brebis|50|c
chevre,fromage de chevre|Fromage de chèvre bûche|30|c|25
raclette fromage,fromage a raclette|Raclette (fromage)|120|c|25
parmesan|Parmesan|15|c
roquefort,bleu|Roquefort|30|c
reblochon|Reblochon|30|c
ricotta|=150,9,3.5,11.5|60|c
cottage cheese,cottage|=98,11.5,3.2,4.3|150|c
fromage frais,philadelphia,st moret,saint moret|Fromage frais ou spécialité fromagère non affinée, nature, à tartiner, en barquette, non allégée|30|c
beurre|Beurre à 80% MG minimum, doux|10|g|10
huile,huile d'olive|Huile d'olive vierge extra|10|g
creme,creme fraiche|Crème 30% MG, épaisse|30|g
creme legere|Crème 12 à 25% MG, légère|30|g
mayonnaise,mayo|Mayonnaise (70% MG min.)|15|g
ketchup|Ketchup, préemballé|15|g
moutarde|Moutarde|10|g
sauce kebab,sauce blanche,sauce samourai,sauce algerienne|Sauce kebab|30|g
vinaigrette|Sauce vinaigrette (50 à 75% d'huile)|15|g
pesto|Sauce pesto, préemballée|40|g
sauce tomate|Sauce tomate aux oignons|100|g
sauce bolognaise|Sauce tomate à la viande|120|g
sauce soja|Sauce soja, préemballée|10|g
houmous|Houmous|50|g
guacamole|Guacamole|50|g
beurre de cacahuete,beurre de cacahuetes,peanut butter|Beurre de cacahuète|20|g
pate a tartiner,nutella|Pâte à tartiner chocolat et noisette|15|g
confiture|Confiture de fraise|20|g
miel|Miel|15|g
sucre|Sucre blanc|5|g|5
sirop d'erable|Sirop d'érable|15|g
salade,salade verte,laitue,mache,roquette|Salade verte, crue|60|v
crudites|Crudité, sans assaisonnement|120|v
tomate,tomates|Tomate sans précision, crue|120|v|120
tomates cerises,tomate cerise|Tomate cerise|100|v|12
concombre|Concombre, chair et peau, cru|120|v
carotte,carottes,carottes rapees|Carotte, crue|100|v|80
brocoli,brocolis|Brocoli, cuit (aliment moyen)|180|v
haricots verts,haricot vert|Haricot vert, cuit|180|v
courgette,courgettes|Courgette, chair et peau, cuite|180|v|200
aubergine,aubergines|Aubergine, cuite|180|v|200
epinards,epinard|Épinard, cuit|180|v
champignons,champignon|Champignon, tout type, cru|100|v|15
poivron,poivrons|Poivron, vert, jaune ou rouge, cuit|100|v|150
oignon,oignons|Oignon, cuit|50|v|80
chou fleur|Chou-fleur, cuit à la vapeur|180|v
petits pois|Petits pois, cuits|150|v
mais|Maïs doux, appertisé|80|v
asperges,asperge|Asperge, appertisée|120|v
betterave|Betterave rouge, cuite|100|v
radis|Radis rouge|60|v|8
endive,endives|Endive, crue|100|v|100
legumes,legume,legumes verts|Haricot vert, cuit|180|v
ratatouille|Ratatouille cuisinée|200|v
olives,olive|Olive verte, en saumure|30|v|4
cornichon,cornichons|Cornichon, au vinaigre|15|v|7
avocat|Avocat, chair sans peau|100|v|140
soupe,soupe de legumes,veloute|Soupe aux légumes variés, préemballée|300|l
banane|Banane, chair sans peau, crue|120|u|120
pomme|Pomme, chair et peau, crue|150|u|150
poire|Poire, chair et peau, crue|150|u|150
orange|Orange, chair sans peau|150|u|150
clementine,mandarine|Clémentine ou mandarine|60|u|60
kiwi|Kiwi, chair sans peau|75|u|75
fraises,fraise|Fraise, crue|150|v|12
framboises,framboise|Framboise, crue|125|v|4
myrtilles,myrtille|Myrtille, crue|100|v|1
raisin,raisins|Raisin blanc, à gros grain|120|v|6
peche,nectarine|Pêche, chair et peau, sans noyau, crue|130|u|130
abricot|Abricot, dénoyauté, cru|45|u|45
prune|Prune, sans noyau, crue|50|u|50
cerises,cerise|Ceriser, chair et peau|125|v|7
mangue|Mangue, chair sans peau|180|u|250
ananas|Ananas, chair sans peau, cru|150|v
melon|Melon cantaloup|200|v|400
pasteque|Pastèque, chair sans peau|250|v
pamplemousse|Pomelo (dit Pamplemousse)|200|u|200
dattes,datte|Datte, chair et peau|25|d|8
raisins secs|Raisin sec|25|d
compote|Compote ou assimilé, tout type de fruits|100|u|100
compote sans sucres|Purée de fruits, tout type de fruits|100|u|100
fruits secs,noix melangees|Fruits à coques et cacahuète, salé|30|d
amandes,amande|Amande, avec peau|30|d|1.2
noix|Noix, cerneau|30|d|5
noisettes,noisette|Noisette, sans sel|30|d|1.2
noix de cajou,cajou|Noix de cajou|30|d|1.6
cacahuetes,cacahuete|Cacahuète, grillée, salée|30|d
pistaches|Pistache, grillée, salée|30|d
chips|Chips de pommes de terre nature ou aromatisées|30|d
chocolat,chocolat noir,carre de chocolat|Chocolat noir 70 % de cacao|20|s|8
chocolat au lait|Chocolat au lait, tablette|20|s|8
barre chocolatee,snickers,mars,twix|Barre chocolatée|50|s|50
bonbons,bonbon|Bonbon|30|s|5
cookie,cookies|Cookie au chocolat, préemballé|30|s|30
biscuit,biscuits,gateau sec|Biscuit sec, sans précision|25|s|8
madeleine|Madeleine ordinaire|25|s|25
gateau au chocolat,fondant au chocolat,brownie|Gâteau au chocolat, préemballé|80|s|80
gateau,part de gateau|Gâteau (aliment moyen)|80|s|80
crepe,crepes|Crêpe, nature, préemballée, rayon frais|50|s|50
crepe au nutella,crepe nutella|Crêpe fourrée au chocolat ou à la pâte|90|s|90
pancake,pancakes|Pancake (petite crêpe épaisse), sucrée|40|s|40
gaufre|Gaufre bruxelloise|90|s|90
donut,beignet|Beignet ou donut rond moelleux|60|s|60
muffin|Muffin, aux fruits|80|s|80
glace,boule de glace|Glace ou crème glacée|60|s|60
sorbet|Sorbet|60|s|60
tarte aux pommes|Tarte ou tartelette aux pommes|120|s|120
flan|Flan pâtissier|120|s|120
eclair|Éclair|90|s|90
tiramisu|Tiramisu au café|100|s|100
mousse au chocolat|Mousse au chocolat (base laitière)|100|s|60
riz au lait|Riz au lait vanille|115|s|115
creme dessert,danette|Crème dessert au chocolat|125|s|125
macaron|Macaron moelleux|20|s|20
pizza,pizza margherita,pizza fromage|Pizza au fromage ou pizza margherita|350|m|350
pizza jambon,pizza reine,pizza regina|Pizza jambon fromage|380|m|380
pizza chorizo,pizza pepperoni|Pizza au chorizo ou salami|380|m|380
pizza viande,pizza bolognaise,pizza orientale|Pizza à la viande, type bolognaise|400|m|400
pizza 4 fromages,pizza quatre fromages|Pizza type raclette|380|m|380
burger,hamburger|Hamburger, de restauration rapide|220|m|220
cheeseburger|Cheeseburger, de restauration rapide|120|m|120
double cheeseburger,double cheese|Double cheeseburger, de restauration rapide|170|m|170
burger au poulet,burger poulet,chicken burger|Burger au poulet, de restauration rapide|200|m|200
hot dog|Hot-dog|150|m|150
kebab,grec,sandwich grec,doner|Sandwich grec ou kebab, pita|380|m|380
tacos,tacos francais,o tacos|=225,11,22,10.5|450|m|450
panini|Sandwich panini, jambon cru mozzarella|230|m|230
croque monsieur|Croque-monsieur|150|m|150
jambon beurre,sandwich jambon beurre|Sandwich baguette, jambon beurre|220|m|220
sandwich poulet,sandwich poulet crudites|Sandwich baguette, poulet crudités mayonnaise|230|m|230
sandwich thon,sandwich thon crudites|Sandwich baguette, thon crudités mayonnaise|230|m|230
sandwich,sandwich jambon fromage|Sandwich baguette, jambon emmental beurre|220|m|220
wrap,wrap poulet|Wrap poulet crudités|200|m|200
sushi,sushis,maki,makis,california|Sushi ou maki aux produits de la mer|200|m|28
nems,nem|Nem ou pâté impérial, préemballé, cuit (aliment moyen)|120|m|60
bo bun,bobun|=115,6.5,14,3.5|500|m|500
poke bowl,poke|=150,8.5,18,5|450|m|450
ramen|=85,5,9,3|600|m|600
poulet curry,poulet au curry|Poulet au curry et au lait de coco|250|m
chili con carne,chili|Chili con carne|300|m
lasagnes,lasagne|Lasagnes ou canellonis à la viande|300|m
pates bolognaise,spaghetti bolognaise,pates bolo|Pâtes à la bolognaise|350|m
pates carbonara,carbonara,spaghetti carbonara|Pâtes à la carbonara|320|m
ravioli,raviolis|Ravioli au boeuf, sauce tomate|300|m
hachis parmentier|Hachis parmentier à la viande|300|m
gratin dauphinois|Gratin dauphinois|250|m
quiche,quiche lorraine|Quiche lorraine|150|m|150
couscous,couscous poulet,couscous royal|Couscous au poulet|450|m
paella|Paëlla, préemballée|350|m
tartiflette|Tartiflette (pommes de terre|350|m
cassoulet|Cassoulet, appertisé|300|m
choucroute|Choucroute garnie|400|m
blanquette de veau,blanquette|Blanquette de veau|250|m
boeuf bourguignon|Boeuf bourguignon|250|m
moussaka|Moussaka|300|m
salade cesar|Salade César au poulet|300|m
taboule|Taboulé ou salade de semoule aux légumes|200|m
salade de fruits|Macédoine ou cocktail ou salade de fruits, au sirop léger, appertisé, égoutté|150|v
tarte au citron|Tarte au citron|120|s|120
jus d'ananas|Jus d'ananas, pur jus|200|l
eau,eau gazeuse|Eau de source gazeuse ou plate|250|l
cafe,expresso,cafe noir|Café, non instantané, sans sucres|60|l|60
the,infusion,tisane|Thé infusé, sans sucres|250|l
cappuccino,cafe au lait,latte|=45,2.7,4.2,1.9|200|l
chocolat chaud|Chocolat chaud, boisson instantanée, sucrée, prête à boire|250|l
coca,cola,soda,pepsi,orangina,fanta|Cola, sucré|330|l|330
coca zero,coca light,cola zero,soda light,pepsi max|Cola, sans sucres ajoutés, avec édulcorants|330|l|330
ice tea,the glace|Boisson au thé|330|l|330
jus d'orange|Jus d'orange, pur jus|200|l
jus de pomme|Jus de pomme, pur jus|200|l
jus,jus de fruits,jus multifruit|Jus multifruit, base orange, standard|200|l
smoothie|Smoothie, sans précision|250|l
limonade|Limonade, sucrée|330|l
boisson energisante,red bull,monster|Boisson énergisante, sucrée|250|l|250
monster zero,red bull sans sucre|Boisson énergisante, sans sucres|250|l|250
biere|Bière "coeur de marché"|250|l|250
vin,vin rouge|Vin rouge|125|l|125
vin blanc|Vin blanc sec|125|l|125
rose,vin rose|Vin rosé|125|l|125
champagne,prosecco|Champagne|125|l|125
vodka,whisky,rhum,gin,alcool fort|Vodka|40|l|40
pastis,ricard|Pastis|20|l|20
whey,proteine,proteines,shaker,shaker de proteines,scoop de whey|=385,76,8,6|30|d|30
creatine|=0,0,0,0|5|d|5
barre proteinee,barre proteine,barre de proteines|=365,33,36,11|50|s|50
barre de cereales,barre cereales|Barre céréalière|25|s|25
`;const DRY={"riz":"Riz blanc, cru","pates":"Pâtes sèches, standard, crues","poulet":"Poulet, filet sans peau cru","steak":"Boeuf, steak haché 10% MG cru","steak hache 5%":"Boeuf, steak haché 5% MG cru","quinoa":"Quinoa, cru","semoule":"Graine de couscous (semoule","lentilles":"Lentille, sèche","pois chiches":"Pois chiche, sec","pommes de terre":"Pomme de terre, sans peau, crue","dinde":"Dinde, escalope crue","saumon":"Saumon, élevage, cru","patate douce":"Patate douce, crue","boulgour":"Boulgour de blé, cru"};const ACC={pates:"pâtes",pate:"pâte",oeuf:"œuf",oeufs:"œufs",cereales:"céréales",hache:"haché",cafe:"café",the:"thé",creme:"crème",legere:"légère",boeuf:"bœuf",entrecote:"entrecôte",cote:"côte",roti:"rôti",puree:"purée",completes:"complètes",ble:"blé",epinards:"épinards",concombre:"concombre",mais:"maïs",radis:"radis",betterave:"betterave",peche:"pêche",pasteque:"pastèque",pane:"pané",panee:"panée",fume:"fumé",sautees:"sautées",crepe:"crêpe",eclair:"éclair",biere:"bière",rose:"rosé",legumes:"légumes",crudites:"crudités",cacahuete:"cacahuète",cacahuetes:"cacahuètes",gateau:"gâteau",proteine:"protéine",proteinee:"protéinée",creatine:"créatine",energisante:"énergisante",moules:"moules",taboule:"taboulé",cesar:"césar",paella:"paëlla",ecreme:"écrémé",comte:"comté",chevre:"chèvre",chocolatee:"chocolatée",demi:"demi",tartiner:"tartiner",a:"à",erable:"érable",cereale:"céréale"};const accent=x=>x.split(" ").map(w=>w.startsWith("d'")?"d'"+(ACC[w.slice(2)]||w.slice(2)):ACC[w]||w).join(" ");const norm=x=>String(x||"").toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’\-]/g," ").replace(/[^a-z0-9%.,\/ ]/g," ").replace(/\s+/g," ").trim();const stem=w=>w.length>3?w.replace(/(x|s)$/,""):w;const STOP=new Set("de du des d la le les l a au aux en avec et un une ma mon mes ses son sur petit petite grand grande gros grosse bon bien peu environ maison grille grillee cuit cuite cuits cuites cru crue seche sec vapeur poele frais fraiche nature roti rotie braise marine epice".split(" "));const toks=x=>norm(x).replace(/[.,\/]/g," ").split(" ").filter(Boolean).map(stem);let F=null,IDX=null;const MISS=[];function build(){if(F)return F;const C=(window.CIQUAL||[]).map(r=>[norm(r[0]),r]);const find=ref=>{const n=norm(ref);let b=null;for(const[cn,r]of C)if(cn.startsWith(n)&&(!b||r[0].length<b[0].length))b=r;return b};F=RAW.trim().split("\n").map(line=>{const[al,ref,por,cl,un]=line.split("|"),names=al.split(",");let v,src="Ciqual",label=names[0];if(ref[0]==="="){v=ref.slice(1).split(",").map(Number);src="moy"}else{const r=find(ref);if(!r){MISS.push(ref);return null}v=r.slice(1,5);label=names[0]}const f={id:names[0],n:(l=>l[0].toUpperCase()+l.slice(1))(names[0]==="rose"?"vin rosé":accent(label)),names,v,src,por:+por,cl,un:+un||+por,ref};if(DRY[names[0]]){const d=find(DRY[names[0]]);if(d)f.dry=d.slice(1,5);else MISS.push("dry "+names[0])}return f}).filter(Boolean);IDX=[];F.forEach(f=>f.names.forEach(a=>IDX.push({f,t:toks(a).filter(w=>!["de","d","du","la","le","l","a","au","aux","en"].includes(w))})));IDX.sort((a,b)=>b.t.length-a.t.length||b.t.join("").length-a.t.join("").length);return F}const near=(a,b)=>{if(a===b)return true;if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1||a[0]!==b[0])return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++}else{if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}}return e+(a.length-i)+(b.length-j)<=1};function matchAlias(words,fuzzy){build();let best=null;for(const x of IDX){const n=x.t.length;if(!n||n>words.length||best&&n<best.n)continue;for(let i=0;i+n<=words.length;i++)if(x.t.every((w,j)=>fuzzy?near(w,words[i+j]):w===words[i+j])){if(!best||i<best.i)best={f:x.f,i,n};break}}return best}const NUM={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,douze:12,quart:.25,tiers:1/3,demi:.5,demie:.5,moitie:.5,quelques:3};const UNIT=[[/^(kg|kilos?)\b/,()=>1e3,"kg"],[/^(g|gr|grammes?)\b/,()=>1,"g"],[/^(ml)\b/,()=>1,"ml"],[/^(cl)\b/,()=>10,"cl"],[/^(l|litres?)\b/,()=>1e3,"L"],[/^(cuilleres? a soupe|cuilleres? a s|c a s|cas|cs|cuilleres?)\b/,f=>({g:/huile|beurre$/.test(f.id)?10:15,d:8,f:25,c:15,l:15})[f.cl]||15,"c. à soupe"],[/^(cuilleres? a cafe|c a c|cac|cc)\b/,()=>5,"c. à café"],[/^(petits? verres?)\b/,()=>120,"petit verre"],[/^verres?\b/,f=>/vin|champagne|rose/.test(f.id)?125:200,"verre"],[/^(mugs?|tasses?)\b/,f=>f.cl==="d"?60:/cafe/.test(f.id)?120:250,"tasse"],[/^bols?\b/,f=>({d:50,l:300,v:150})[f.cl]||250,"bol"],[/^(petites? assiettes?)\b/,f=>f.cl==="v"?120:180,"petite assiette"],[/^(grosses? assiettes?|grandes? assiettes?)\b/,f=>f.cl==="v"?280:350,"grande assiette"],[/^(assiettes?|portions?)\b/,f=>f.cl==="f"?Math.max(f.por,220):f.por,"portion"],[/^parts?\b/,f=>/pizza/.test(f.id)?90:f.por,"part"],[/^(tranches?|tartines?)\b/,f=>f.un,"tranche"],[/^poignees?\b/,f=>f.cl==="v"?40:30,"poignée"],[/^pots?\b/,f=>f.cl==="u"?f.un:125,"pot"],[/^(canettes?|cannettes?)\b/,()=>330,"canette"],[/^bouteilles?\b/,f=>/vin|champagne|rose/.test(f.id)?750:500,"bouteille"],[/^pintes?\b/,()=>500,"pinte"],[/^(boites?|conserves?)\b/,f=>f.cl==="m"?100:250,"boîte"],[/^(scoops?|doses?)\b/,()=>30,"dose"],[/^(carres?|morceaux?|pieces?|filets?|escalopes?|boules?|rondelles?)\b/,f=>f.un,"pièce"],[/^noisettes? de\b/,()=>5,"noisette"],[/^(filets? d huile|filet)\b/,()=>8,"filet"]];const learned=()=>S.foods&&S.foods.list||{};function mk(f,g,qty,dry){const v=dry&&f.dry?f.dry:f.v,k=g/100;return{nom:f.n+(dry&&f.dry?" (cru)":""),quantite:qty||`${Math.round(g)} g`,gr:Math.round(g),per:{k:v[0],p:v[1],g:v[2],l:v[3]},kcal:v[0]*k,p:v[1]*k,g:v[2]*k,l:v[3]*k,src:f.src,fid:f.id}}function rowFood(r){return{id:r[0],n:r[0].replace(/, préemballée?s?/g,""),names:[r[0]],v:r.slice(1,5),src:"Ciqual",por:100,cl:"m",un:100}}function parsePart(raw){let s=norm(raw).replace(/(\d),(\d)/g,"$1.$2").replace(/(\d)(kg|gr|g|ml|cl|l)\b/g,"$1 $2").replace(/[,\/]/g,x=>x==="/"?"/":" ").trim();if(!s)return[];const full=s.replace(/\s+/g," ");{const L=learned()[full];if(L)return[fromLearned(L)]}let q=null,unit=null,half=1,m;if(m=s.match(/^(\d+)\s*\/\s*(\d+)\s*/)){q=m[1]/m[2];s=s.slice(m[0].length)}else if(m=s.match(/^(\d+(?:\.\d+)?)\s*(?!%)/)){q=+m[1];s=s.slice(m[0].length)}else if((m=s.match(/^([a-z]+)\s+/))&&NUM[m[1]]!=null){q=NUM[m[1]];s=s.slice(m[0].length);const fr=s.match(/^(demie?s?|quart|tiers)\b\s*/);if(fr){q=fr[1]==="quart"?.25:fr[1]==="tiers"?1/3:.5;s=s.slice(fr[0].length)}}else if(m=s.match(/\b(\d+(?:\.\d+)?)\s*(kg|g|gr|ml|cl|l)\b/)){q=+m[1];s=(m[2]+" "+s.replace(m[0]," ")).replace(/\s+/g," ").trim()}else if(m=s.match(/^(.*[a-z]) x ?(\d+)$/)){q=+m[2];s=m[1]}s=s.replace(/^x /,"").replace(/^(de|d|du|des|la|le|les|l) (?!litre)/,"");const mult=/^(petite?s?) /.test(s)&&!/^petits? (suisses?|pois|verres?|beurres?)|^petites? assiettes?/.test(s)?.75:/^(grande?s?|gros|grosses?) /.test(s)&&!/^(grandes?|grosses?) assiettes?/.test(s)?1.3:1;if(mult!==1)s=s.replace(/^\S+ /,"");for(const u of UNIT){if(u[2]==="pièce"||u[2]==="filet"){const a0=matchAlias(toks(s));if(a0&&a0.i===0)continue}const x=s.match(u[0]);if(x){const rest2=s.slice(x[0].length).trim();if(!rest2)break;unit=u;s=rest2.replace(/^(de|d|du|des|la) /,"");break}}const dry=/\b(cru|crue|crus|crues|sec|seche|seches|secs|non cuit)\b/.test(s);const words=toks(s).filter(w=>!STOP.has(w)||w==="petit");const all=toks(s).filter(w=>!["de","d","du","la","le","l","a","au","aux","en","des","les"].includes(w));{const L=learned()[norm(s)];if(L&&!unit)return[fromLearned(L,q)]}let hit=matchAlias(all)||matchAlias(words)||matchAlias(words,true),f=hit&&hit.f,extra=[];const rest=hit?all.filter((w,i)=>!(i>=hit.i&&i<hit.i+hit.n)).filter(w=>!STOP.has(w)):[];if((!f||rest.length)&&typeof searchFoods==="function"&&words.length){const r=bestRow(words);if(r&&(!f||r.cov>=.99)){const h=hit&&hit.i===0&&f;f=rowFood(r.r);if(h){f.por=h.por;f.cl=h.cl;f.un=h.un}hit=null}}if((!f||rest.length)&&window.VOIR){const d=VOIR.byName(s);if(d){f=d;hit=null}}if(!f)return[{unknown:raw.trim()}];if(hit&&hit.i>0&&rest.some(w=>w.length>3&&!matchAlias([w])&&all.indexOf(w)<hit.i))return[{unknown:raw.trim()}];if(unit&&unit[2]==="tranche"&&/tartine/.test(norm(raw))&&!/pain|biscotte/.test(f.id)&&["g","c","s","m","v","d"].includes(f.cl)){const n=q||1,br=F.find(x=>x.id==="pain");return[mk(br,30*n,`${fmtN(n)} tranche · ${30*n} g`),mk(f,Math.min(f.por,40)*n)]}if(hit&&rest.length){for(let w=rest.slice(),k=0;k<3&&w.length;k++){const h2=matchAlias(w);if(!h2)break;w=w.filter((x,i)=>!(i>=h2.i&&i<h2.i+h2.n));if(h2.f!==f&&!extra.some(e=>e.fid===h2.f.id)&&!(f.cl==="l"&&h2.f.cl!=="l")&&!f.names.some(n=>toks(n).some(w2=>rest.includes(w2))))extra.push(mk(h2.f,/^(couscous|pates|riz)/.test(f.id)&&h2.f.cl==="m"?Math.min(90,h2.f.por):h2.f.por))}}let g,qty;if(unit){const n=q==null?1:q;g=n*unit[1](f)*mult;qty=["g","ml"].includes(unit[2])?`${Math.round(n)} ${unit[2]}`:`${fmtN(n)} ${n>1&&/^[a-zé]{4,}$/.test(unit[2])?unit[2]+"s":unit[2]} · ${Math.round(g)} g`}else if(q!=null&&q>20&&f.cl!=="u"&&!(f.un<12)){g=q;qty=`${Math.round(q)} g`}else if(q!=null&&f.id==="pain"&&/baguette/.test(s)){g=250*q;qty=`${fmtN(q)} baguette · ${Math.round(g)} g`}else if(q!=null){const pl=(q>=1||f.un>f.por)&&f.un&&!(q===1&&f.un<f.por*.5&&!["s","c","d"].includes(f.cl));g=q*(pl?f.un:f.por)*mult;qty=`${fmtN(q)} × · ${Math.round(g)} g`}else{g=f.por*mult;qty=`portion · ${Math.round(g)} g`}g=Math.max(1,Math.min(3e3,g));const it=mk(f,g,qty,dry);it.guess=q==null;return[it,...extra.map(e=>({...e,guess:true}))]}const fmtN=n=>n===.5?"½":String(Math.round(n*100)/100).replace(".",",");function bestRow(words){let b=null;const W=words.filter(w=>w.length>2);if(!W.length)return null;for(const x of cqIndex()){const T=x.t.map(w=>stem(w));const cov=W.filter(w=>T.some(t=>near(t,w))).length/W.length;if(cov<.6||!T.slice(0,3).some(t=>near(t,W[0])))continue;const sc=cov*10-x.t.length*.15-(/\bcru/.test(x.n)?.5:0)+(/moyen/.test(x.n)?.6:0);if(!b||sc>b.sc)b={r:x.r,sc,cov}}return b}function fromLearned(L,q){const g=(L.gr||100)*(q&&q<20?q:1);const it={nom:L.n,quantite:L.u?`${fmtN(q||1)} portion`:`${Math.round(g)} g`,gr:Math.round(g),per:L.per,src:"perso",unitless:!!L.u};const k=g/100;it.kcal=L.per.k*k;it.p=L.per.p*k;it.g=L.per.g*k;it.l=L.per.l*k;return it}const KEEP=["fromage frais ail et fines herbes","pain et beurre"];function parseMeal(txt){const L=learned()[norm(txt)];if(L)return{items:[fromLearned(L)],unknown:[]};const nq=(String(txt).match(/\d+\s*(g|gr|kg|ml|cl)\b/gi)||[]).length;if(nq>1)txt=String(txt).replace(/([a-zà-ÿ]\s*\d+\s*(?:g|gr|kg|ml|cl))\s+(?=[a-zà-ÿ]{3,}[^,;\n]*\d)/gi,(m,x,o,all)=>/^\s*(de|d'|d’|du)\b/i.test(all.slice(o+m.length))?m:x+", ");const parts=String(txt).replace(/(\d),(\d)/g,"$1.$2").split(/[\n;,+•]|\s-\s|\bpuis\b|\bainsi que\b|(?<!mac)\s+et\s+(?!demie?\b)|\s+avec\s+/i).map(x=>x.trim()).filter(Boolean);const items=[],unknown=[];const NEG=/(^|\s)(pas|ni|aucune?|jamais)\s+(de\s|d['’]|du\s|des\s|la\s|le\s|les\s)?.*$/i;const eaten=parts.map(p=>/^sans\s/i.test(p)?"":p.replace(NEG,"").trim()).filter(Boolean);eaten.slice(0,25).forEach(p=>parsePart(p.replace(/^(j'ai mangé|j’ai mangé|ce matin|ce midi|ce soir|environ|puis|et|avec)\s+/i,"")).forEach(i=>i.unknown?/[a-z]{2}/i.test(i.unknown)&&unknown.push(i.unknown):items.push(i)));return{items,unknown}}function setGrams(it,g){g=Math.max(1,Math.min(3e3,Math.round(g)));const k=g/100,P=it.per;return{...it,gr:g,quantite:it.unitless?`${fmtN(g/100)} portion`:`${g} g`,kcal:P.k*k,p:P.p*k,g:P.g*k,l:P.l*k,guess:false}}function search(q,n){build();const w=toks(q).filter(x=>!["de","du","d"].includes(x));if(!w.length||norm(q).length<2)return[];const out=[],seen=new Set;Object.values(learned()).forEach(L=>{if(w.every(x=>toks(L.n).some(t=>t.startsWith(x))))out.push({it:fromLearned(L),s:30})});F.forEach(f=>{let s=0;f.names.forEach(a=>{const t=toks(a);if(w.every(x=>t.some(y=>y.startsWith(x))))s=Math.max(s,20-t.length+(t[0].startsWith(w[0])?3:0))});if(s){out.push({it:mk(f,f.por),s})}});cqIndex().forEach(x=>{if(w.every(k=>x.t.some(t=>t.startsWith(k))))out.push({it:mk(rowFood(x.r),100),s:8-x.t.length*.3+(x.t[0].startsWith(w[0])?3:0)})});return out.sort((a,b)=>b.s-a.s).filter(o=>!seen.has(o.it.nom)&&seen.add(o.it.nom)).slice(0,n||12).map(o=>o.it)}function learn(items,text){S.foods=S.foods||{list:{}};const L=S.foods.list;let n=0;const add=(key,e)=>{if(key.length<3||key.length>80)return;L[key]={...e,at:Date.now()};n++};items.filter(i=>!i.fid&&i.src!=="perso"&&i.src!=="étiquette").forEach(i=>{const m=String(i.quantite||"").match(/(\d+(?:[.,]\d+)?)\s*(g|ml)\b/i),gr=i.gr||(m?+m[1].replace(",","."):0),k=gr?100/gr:1;add(norm(i.nom),{n:i.nom,gr:gr||100,u:!gr,per:{k:i.kcal*k,p:i.p*k,g:i.g*k,l:i.l*k}})});if(text&&items.some(i=>!i.fid&&i.src!=="perso")&&(items.length>1||norm(items[0].nom)!==norm(text))){const t=items.reduce((s,i)=>({k:s.k+i.kcal,p:s.p+i.p,g:s.g+i.g,l:s.l+i.l}),{k:0,p:0,g:0,l:0});add(norm(text),{n:text.slice(0,80),gr:100,u:true,per:t})}const ks=Object.keys(L);if(ks.length>500)ks.sort((a,b)=>(L[a].at||0)-(L[b].at||0)).slice(0,ks.length-500).forEach(k=>delete L[k]);if(n)persist("foods")}const MEALS={"Petit-déj":[["Porridge banane","60 g de flocons d'avoine, 200 ml de lait, 1 banane, 10 g de beurre de cacahuète"],["Skyr, avoine et fruits rouges","250 g de skyr, 50 g de flocons d'avoine, 100 g de fraises, 10 g de miel"],["Œufs et pain complet","3 œufs brouillés, 70 g de pain complet, 1 kiwi"],["Tartines avocat et œufs","70 g de pain complet, 70 g d'avocat, 2 œufs durs"],["Fromage blanc muesli","250 g de fromage blanc, 45 g de muesli, 1 pomme"],["Pancakes protéinés","60 g de flocons d'avoine, 2 œufs, 25 g de whey, 1 banane"],["Tartines jambon fromage","70 g de pain complet, 80 g de jambon, 25 g d'emmental, 1 orange"],["Bol tofu, avoine et fruits","55 g de flocons d'avoine, 200 ml de lait de soja, 100 g de tofu, 1 poire"],["Galettes de riz, dinde et avocat","40 g de galettes de riz, 100 g de blanc de dinde, 70 g d'avocat, 1 banane"]],"Déjeuner":[["Poulet, riz et brocolis","160 g de poulet, 200 g de riz, 200 g de brocolis, 10 g d'huile d'olive"],["Pâtes au thon","220 g de pâtes, 120 g de thon, 100 g de sauce tomate, 15 g de parmesan"],["Bowl saumon quinoa","130 g de saumon, 180 g de quinoa, 100 g de concombre, 50 g d'avocat"],["Steak, patate douce, haricots verts","150 g de steak haché 5%, 220 g de patate douce, 200 g de haricots verts, 10 g d'huile"],["Wrap poulet crudités","2 tortillas, 140 g de poulet, 100 g de tomates, 50 g de salade, 40 g de houmous"],["Chili express","130 g de steak haché 5%, 150 g de haricots rouges, 100 g de sauce tomate, 150 g de riz"],["Salade lentilles œufs","220 g de lentilles, 3 œufs durs, 120 g de tomates, 10 g d'huile d'olive"],["Dinde, semoule, ratatouille","160 g de dinde, 200 g de semoule, 220 g de ratatouille, 8 g d'huile d'olive"],["Tofu sauté, riz, légumes","200 g de tofu, 180 g de riz, 180 g de courgettes, 10 g d'huile"],["Bowl pois chiches quinoa","160 g de pois chiches, 180 g de quinoa, 100 g de carottes, 40 g de houmous"]],"Dîner":[["Cabillaud, pommes de terre, épinards","200 g de cabillaud, 250 g de pommes de terre, 200 g d'épinards, 12 g d'huile d'olive"],["Omelette champignons et pain","3 œufs au plat, 120 g de champignons, 60 g de pain complet, 80 g de salade, 10 g d'huile"],["Poulet, courgettes, boulgour","170 g de poulet, 170 g de boulgour, 200 g de courgettes, 10 g d'huile d'olive"],["Soupe, jambon et tartines","350 g de soupe, 100 g de jambon, 70 g de pain complet, 30 g de comté"],["Crevettes, riz, poivrons","200 g de crevettes, 190 g de riz, 150 g de poivrons, 10 g d'huile"],["Steak, purée, haricots verts","130 g de steak haché 5%, 220 g de purée, 200 g de haricots verts"],["Saumon, lentilles","140 g de saumon, 200 g de lentilles, 80 g de salade"],["Dhal minute et riz","220 g de lentilles, 150 g de riz, 100 g de sauce tomate, 10 g d'huile"],["Poêlée tofu brocolis","220 g de tofu, 220 g de brocolis, 150 g de quinoa, 10 g d'huile"],["Salade thon, haricots, maïs","140 g de thon, 180 g de haricots rouges, 80 g de maïs, 100 g de tomates, 10 g d'huile"]],"Collation":[["Skyr et fruit","200 g de skyr, 1 banane"],["Fromage blanc et amandes","200 g de fromage blanc 0%, 20 g d'amandes, 10 g de miel"],["Shaker et banane","30 g de whey, 250 ml de lait, 1 banane"],["Pain complet, blanc de dinde","50 g de pain complet, 80 g de blanc de dinde, 1 tomate"],["Œufs durs et pomme","2 œufs durs, 1 pomme"],["Galettes de riz beurre de cacahuète","25 g de galettes de riz, 20 g de beurre de cacahuète, 1 pomme"],["Houmous et carottes","50 g de houmous, 150 g de carottes, 40 g de pain complet"],["Compote et noix","1 compote sans sucres, 25 g de noix"],["Thon et galettes de riz","100 g de thon, 30 g de galettes de riz"]]};const GRP={lactose:/lait(?! de soja| d'amande| d'avoine)|skyr|fromage|comté|emmental|parmesan|feta|yaourt|whey|purée|beurre$/i,gluten:/pain|pâtes|semoule|boulgour|tortilla|avoine|muesli|galette de blé/i,porc:/jambon(?! de dinde)|lardon|bacon|porc|saucisse/i,arachide:/cacahu/i,"fruit a coque":/amande|noix|noisette|cajou|pistache|muesli/i,oeuf:/œuf|oeuf|omelette/i,poisson:/thon|saumon|cabillaud|sardine|poisson/i,crustace:/crevette|crabe|moule/i,viande:/poulet|dinde|steak|jambon|bœuf|boeuf|porc|lardon|bacon/i,soja:/soja|tofu/i,sesame:/houmous|sésame/i};const SYN=[[/lactose|laitier|lait\b|fromage/,["lactose"]],[/gluten|ble\b|coeliaque/,["gluten"]],[/porc|halal|casher|kasher/,["porc"]],[/arachide|cacahuete/,["arachide"]],[/noix|coque|amande|noisette/,["fruit a coque"]],[/oeuf/,["oeuf"]],[/poisson/,["poisson"]],[/crustace|crevette|fruits? de mer/,["crustace"]],[/vegetarien|viande/,["viande","poisson","crustace"]],[/vegan|vegetalien/,["viande","poisson","crustace","lactose","oeuf"]],[/soja/,["soja"]],[/sesame/,["sesame"]]];function ideas(type,kcal,prot,have,avoid,seen){const av=norm(avoid),gs=SYN.filter(([r])=>r.test(av)).flatMap(x=>x[1]),aw=toks(avoid).filter(w=>w.length>3&&!["sans","allergie","pas"].includes(w)),hw=toks(have).filter(w=>w.length>2&&!STOP.has(w));return(MEALS[type]||MEALS.Collation).filter(([n,t])=>!gs.some(g=>GRP[g].test(t)||GRP[g].test(n))&&!aw.some(w=>toks(t+" "+n).some(x=>near(x,w)))).map(([n,t])=>{const base=parseMeal(t).items;const sum=a=>a.reduce((s,i)=>({kcal:s.kcal+i.kcal,p:s.p+i.p,g:s.g+i.g,l:s.l+i.l}),{kcal:0,p:0,g:0,l:0});const f=Math.max(.6,Math.min(1.6,kcal/sum(base).kcal)),its=base.map(i=>{const fd=F.find(x=>x.id===i.fid),veg=fd&&fd.cl==="v",cnt=fd&&fd.un>=50&&["u","f"].includes(fd.cl)&&/×/.test(i.quantite),g=cnt?Math.max(1,Math.round(i.gr*f/fd.un))*fd.un:veg?i.gr:Math.max(5,Math.round(i.gr*f/5)*5);const o=setGrams(i,g);if(cnt)o.quantite=`${Math.round(g/fd.un)} (${g} g)`;return o});const T=sum(its),hv=hw.filter(w=>toks(t).some(x=>near(x,w))).length;return{nom:n,items:its,portions:its.map(i=>`${i.nom.toLowerCase()} ${i.quantite}`).join(", "),...T,_s:hv*3-Math.abs(T.kcal-kcal)/kcal*4+Math.min(1,T.p/Math.max(15,prot))*2-(seen.includes(n)?20:0)+Math.random()*.8}}).sort((a,b)=>b._s-a._s).slice(0,3)}window.FOODS={make:(f,g)=>mk(f,g||f.por,`portion · ${f.por} g`),parse:parseMeal,search,setGrams,learn,ideas,norm,build,MISS,count:()=>build().length}})();
