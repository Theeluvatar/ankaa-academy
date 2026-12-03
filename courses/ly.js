/* Lean Six Sigma Yellow Belt (Nov 2026). Case: Harbourline Distribution, project on picking errors. */
(function(){
const _=(en,fr)=>({en,fr});
const M=[];

M[0]={id:"lym1",t:_("Define: frame the problem","Définir : cadrer le problème"),
lessons:[
{id:"lym1l1",min:9,t:_("A problem statement that works","Un énoncé de problème qui fonctionne"),
 goals:_(["Write a measurable problem statement","Keep causes and solutions out of it","Size the problem in money"],["Rédiger un énoncé de problème mesurable","En exclure causes et solutions","Chiffrer le problème en argent"]),
 steps:[
 {k:"vis",v:"deck",h:_("What, where, when, how much","Quoi, où, quand, combien"),
  intro:_("Harbourline’s first Yellow Belt project targets picking errors. 0.9% of order lines are picked wrong; customers return them and two people work full time on corrections.","Le premier projet Yellow Belt de Harbourline vise les erreurs de picking. 0,9 % des lignes sont mal préparées ; les clients les renvoient et deux personnes corrigent à plein temps."),
  slides:[
  {l:"compare",neutral:true,h:_("Weak versus strong","Faible ou solide"),
   left:{h:_("Weak","Faible"),items:_(["“Pickers make too many mistakes.”","Blames people","No number, no date","Hints at a solution (“more training”)"],["« Les préparateurs font trop d’erreurs. »","Accuse des personnes","Ni chiffre ni date","Suggère une solution (« plus de formation »)"])},
   right:{h:_("Strong","Solide"),items:_(["“From July to September 2026, 0.9% of picked lines in the Rotterdam centre were wrong, against a 0.3% contract target, costing about €171,000 a year in returns.”","Measurable, located, dated, costed","No cause, no solution"],["« De juillet à septembre 2026, 0,9 % des lignes préparées au centre de Rotterdam étaient erronées, contre une cible contractuelle de 0,3 %, pour un coût d’environ 171 000 € par an en retours. »","Mesurable, situé, daté, chiffré","Ni cause ni solution"])}},
  {l:"big",kick:_("Why leave the cause out","Pourquoi exclure la cause"),big:_("If you already name the cause, you will skip the analysis.","Si l’on nomme déjà la cause, on sautera l’analyse."),sub:_("The problem statement describes the gap between today and the requirement. Causes are found in Analyse, with data.","L’énoncé décrit l’écart entre aujourd’hui et l’exigence. Les causes se trouvent en phase Analyser, avec des données.")}]},
 {k:"spot",q:_("Which sentence in this draft problem statement should be removed?","Quelle phrase de ce projet d’énoncé faut-il retirer ?"),
  sents:_(["In Q3 2026, 0.9% of picked lines were wrong.","The contract target is 0.3%.","Returns cost about €171,000 a year.","This is because new pickers are not trained properly."],["Au T3 2026, 0,9 % des lignes préparées étaient erronées.","La cible contractuelle est de 0,3 %.","Les retours coûtent environ 171 000 € par an.","C’est parce que les nouveaux préparateurs sont mal formés."]),a:[3],
  w:_("The last sentence assumes a cause before any data is analysed.","La dernière phrase suppose une cause avant toute analyse de données.")},
 {k:"num",q:_("Harbourline picks about 21,000 lines a day. How many wrong lines per day does a 0.9% error rate represent?","Harbourline prépare environ 21 000 lignes par jour. Combien de lignes erronées par jour représente un taux de 0,9 % ?"),
  a:189,tol:0,unit:_("lines","lignes"),h:_("21,000 × 0.009.","21 000 × 0,009."),
  w:_("189 wrong lines a day. Not every wrong line reaches a customer; some are caught by the rework team.","189 lignes erronées par jour. Toutes n’atteignent pas le client ; l’équipe de reprise en rattrape une partie.")}
 ]},
{id:"lym1l2",min:9,t:_("The project charter","La charte de projet"),
 goals:_(["List the sections of a charter","Write a SMART goal","Draw the scope boundary"],["Lister les rubriques d’une charte","Rédiger un objectif SMART","Tracer la limite du périmètre"]),
 steps:[
 {k:"vis",v:"deck",h:_("One page, signed by the sponsor","Une page, signée par le sponsor"),
  slides:[
  {l:"icons",h:_("What a charter holds","Ce que contient une charte"),items:[
   {ic:"coin",h:_("Business case","Enjeu économique"),p:_("Why now, in money or customer terms.","Pourquoi maintenant, en argent ou en impact client.")},
   {ic:"alert",h:_("Problem and goal","Problème et objectif"),p:_("Today’s gap, and the SMART target.","L’écart actuel et la cible SMART.")},
   {ic:"target",h:_("Scope","Périmètre"),p:_("What is in and out: sites, products, steps.","Ce qui est inclus ou exclu : sites, produits, étapes.")},
   {ic:"clock",h:_("Team and timeline","Équipe et calendrier"),p:_("Sponsor, leader, members, phase dates.","Sponsor, chef de projet, membres, dates des phases.")}]},
  {l:"flow",h:_("A SMART goal","Un objectif SMART"),steps:[
   {h:_("Specific","Spécifique"),p:_("Wrong-pick rate on order lines.","Le taux de lignes mal préparées.")},
   {h:_("Measurable","Mesurable"),p:_("From 0.9% to 0.3%.","De 0,9 % à 0,3 %.")},
   {h:_("Achievable","Atteignable"),p:_("Other sites run at 0.3%.","D’autres sites tournent à 0,3 %.")},
   {h:_("Relevant","Pertinent"),p:_("It is the contract target.","C’est la cible du contrat.")},
   {h:_("Time-bound","Temporel"),p:_("By 30 June 2027.","D’ici le 30 juin 2027.")}]}]},
 {k:"sort",q:_("Is each item in or out of scope for the picking-error project?","Chaque élément est-il dans ou hors du périmètre du projet erreurs de picking ?"),cats:_(["In scope","Out of scope"],["Dans le périmètre","Hors périmètre"]),
  items:[[_("Picking in the ambient zone","Le picking en zone ambiante"),0],[_("Bin labelling and slotting rules","L’étiquetage et l’affectation des emplacements"),0],[_("The scan check at the pick face","Le contrôle par scan au poste de prélèvement"),0],[_("Carrier delays after the truck leaves","Les retards transporteur après le départ du camion"),1],[_("Supplier packaging design","La conception des emballages fournisseurs"),1],[_("Pricing on the retailer’s website","Les prix sur le site du distributeur"),1]],
  w:_("A tight scope keeps a Yellow Belt project to a few months. Carrier and supplier issues can become separate projects.","Un périmètre serré limite un projet Yellow Belt à quelques mois. Transporteurs et fournisseurs peuvent faire l’objet d’autres projets.")},
 {k:"mcq",q:_("Who should sign the charter?","Qui doit signer la charte ?"),
  o:_(["The sponsor who owns the business result","Any team member who is available","The end customer of the warehouse","The warehouse software vendor"],["Le sponsor qui porte le résultat","N’importe quel membre disponible","Le client final de l’entrepôt","L’éditeur du logiciel d’entrepôt"]),a:0,
  w:_("The signature commits the sponsor to the goal, scope and resources.","La signature engage le sponsor sur l’objectif, le périmètre et les moyens.")}
 ]},
{id:"lym1l3",min:8,t:_("SIPOC: the process on one line","SIPOC : le processus sur une ligne"),
 goals:_(["Build a SIPOC","Set the start and end points","Use it to agree scope"],["Construire un SIPOC","Fixer le début et la fin","S’en servir pour s’accorder sur le périmètre"]),
 steps:[
 {k:"vis",v:"deck",h:_("Suppliers, Inputs, Process, Outputs, Customers","Fournisseurs, Entrées, Processus, Sorties, Clients"),
  slides:[
  {l:"flow",h:_("Harbourline picking SIPOC","SIPOC du picking chez Harbourline"),steps:[
   {h:_("Suppliers","Fournisseurs"),p:_("Warehouse system, replenishment team, label printer.","Système de gestion d’entrepôt, équipe réassort, imprimante d’étiquettes.")},
   {h:_("Inputs","Entrées"),p:_("Pick list, stocked bins, scanners, totes.","Liste de prélèvement, emplacements garnis, scanners, bacs.")},
   {h:_("Process","Processus"),p:_("Release wave → walk to bin → scan → pick → place in tote → confirm.","Lancer la vague → aller à l’emplacement → scanner → prélever → déposer dans le bac → confirmer.")},
   {h:_("Outputs","Sorties"),p:_("Totes with the right items and quantities.","Des bacs avec les bons articles et quantités.")},
   {h:_("Customers","Clients"),p:_("Packing team (internal), retailer’s shopper (end).","L’équipe emballage (interne), l’acheteur du distributeur (final).")}]},
  {l:"big",kick:_("How to build it","Comment le construire"),big:_("Start with the process in 4 to 7 steps, then outputs and customers, then inputs and suppliers.","Commencer par le processus en 4 à 7 étapes, puis sorties et clients, puis entrées et fournisseurs."),sub:_("It fits on one flipchart and stops endless debates about where the project starts and ends.","Il tient sur un tableau de papier et évite les débats sans fin sur le début et la fin du projet.")}]},
 {k:"match",q:_("Place each item in the right SIPOC column.","Placez chaque élément dans la bonne colonne du SIPOC."),
  pairs:_([["Replenishment team","Supplier"],["Pick list","Input"],["Scan the bin barcode","Process"],["Tote with correct items","Output"],["Packing team","Customer"]],[["Équipe réassort","Fournisseur"],["Liste de prélèvement","Entrée"],["Scanner le code-barres de l’emplacement","Processus"],["Bac avec les bons articles","Sortie"],["Équipe emballage","Client"]]),
  w:_("Internal customers count: the next step in the process is a customer too.","Les clients internes comptent : l’étape suivante est aussi un client.")}
 ]}
],
quiz:[
 {q:_("A problem statement should not contain…","Un énoncé de problème ne doit pas contenir…"),o:_(["A suspected cause","A measured number","A deadline date","A site location"],["Une cause supposée","Un chiffre mesuré","Une date limite","Un lieu précis"]),a:0,w:_("Causes come in Analyse.","Les causes viennent en Analyser.")},
 {q:_("The T in SMART stands for…","Le T de SMART signifie…"),o:_(["Time-bound","Technical","Total","Team"],["Temporel","Technique","Total","Équipe"]),a:0,w:_("A deadline.","Une échéance.")},
 {q:_("In a SIPOC, the packing team for picking is a…","Dans un SIPOC du picking, l’équipe emballage est…"),o:_(["Customer","Supplier","Input","Process step"],["Un client","Un fournisseur","Une entrée","Une étape"]),a:0,w:_("An internal customer.","Un client interne.")},
 {q:_("The charter is signed by…","La charte est signée par…"),o:_(["The sponsor","The newest team member","The customer","The auditor"],["Le sponsor","Le dernier arrivé de l’équipe","Le client","L’auditeur"]),a:0,w:_("Commitment to resources and goal.","Engagement sur moyens et objectif.")}
]};

M[1]={id:"lym2",t:_("Measure: get reliable data","Mesurer : obtenir des données fiables"),
lessons:[
{id:"lym2l1",min:9,t:_("A detailed map: swimlanes","Une carte détaillée : les couloirs"),
 goals:_(["Draw a swimlane map","Spot handoffs and loops","Find where errors can enter"],["Dessiner une carte en couloirs","Repérer transferts et boucles","Trouver où les erreurs peuvent entrer"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who does what, in which order","Qui fait quoi, dans quel ordre"),
  slides:[
  {l:"big",kick:_("Swimlane map","Carte en couloirs"),big:_("One lane per role. Every arrow that crosses a lane is a handoff, and handoffs are where errors and delays hide.","Un couloir par rôle. Chaque flèche qui change de couloir est un transfert, et c’est là que se cachent erreurs et retards.")},
  {l:"case",stamp:_("Walking the pick path","Sur le parcours de picking"),name:_("What the map revealed","Ce que la carte a révélé"),meta:_("Harbourline, ambient zone","Harbourline, zone ambiante"),
   facts:_(["Replenishment refills bins at night, sometimes into the neighbouring bin when it is full","Pickers scan the bin, not the item, so a wrong item in the right bin passes the check","Look-alike items (same box, different size) sit side by side","Errors are found only at packing, 2 to 6 hours later"],["Le réassort remplit les emplacements la nuit, parfois dans l’emplacement voisin s’il est plein","Les préparateurs scannent l’emplacement, pas l’article : un mauvais article dans le bon emplacement passe le contrôle","Des articles semblables (même boîte, taille différente) sont côte à côte","Les erreurs ne sont découvertes qu’à l’emballage, 2 à 6 heures plus tard"])}]},
 {k:"mcq",q:_("Which finding from the swimlane map most likely lets wrong items pass undetected?","Quel constat de la carte en couloirs laisse le plus probablement passer de mauvais articles sans détection ?"),
  o:_(["Pickers scan the bin, not the item","Pickers work in two shifts","Totes are blue","The warehouse system prints pick lists"],["Les préparateurs scannent l’emplacement, pas l’article","Les préparateurs travaillent en deux équipes","Les bacs sont bleus","Le système imprime les listes de prélèvement"]),a:0,
  w:_("The check confirms location, not product. It is a candidate cause to verify with data in Analyse.","Le contrôle confirme l’emplacement, pas le produit. C’est une cause candidate à vérifier par les données en Analyser.")}
 ]},
{id:"lym2l2",min:9,t:_("Defining and collecting the data","Définir et collecter les données"),
 goals:_(["Write an operational definition","Build a data collection plan","Use a check sheet"],["Rédiger une définition opérationnelle","Construire un plan de collecte","Utiliser une feuille de relevé"]),
 steps:[
 {k:"vis",v:"deck",h:_("Everyone must count the same way","Tout le monde doit compter de la même façon"),
  slides:[
  {l:"big",kick:_("Operational definition","Définition opérationnelle"),big:_("A wrong-pick line is any order line where the item code or the quantity in the tote differs from the pick list, found at packing or reported by the customer.","Une ligne mal préparée est toute ligne dont le code article ou la quantité dans le bac diffère de la liste, détectée à l’emballage ou signalée par le client."),sub:_("Without it, one packer counts a damaged box as an error and another does not, and the data is useless.","Sans elle, un emballeur compte une boîte abîmée comme erreur et un autre non, et les données ne valent rien.")},
  {l:"icons",h:_("A data collection plan answers","Un plan de collecte répond à"),items:[
   {ic:"doc",h:_("What","Quoi"),p:_("The measure and its definition.","La mesure et sa définition.")},
   {ic:"search",h:_("How","Comment"),p:_("Check sheet at packing, system extract for returns.","Feuille de relevé à l’emballage, extraction système pour les retours.")},
   {ic:"clock",h:_("When and how much","Quand et combien"),p:_("Every shift for four weeks; all lines, not a sample.","Chaque équipe pendant quatre semaines ; toutes les lignes, pas un échantillon.")},
   {ic:"target",h:_("Who and stratification","Qui et stratification"),p:_("Packers record; note zone, shift, item, cause type.","Les emballeurs relèvent ; noter zone, équipe, article, type de cause.")}]}]},
 {k:"mcq",q:_("Why record the zone, shift and item for each error, not just the total?","Pourquoi noter la zone, l’équipe et l’article pour chaque erreur, et pas seulement le total ?"),
  o:_(["To split the data later and see where errors cluster","To make the collection form look complete","Because external auditors always require it","To identify which picker should be blamed"],["Pour ventiler ensuite les données et voir où se concentrent les erreurs","Pour que le formulaire de collecte paraisse complet","Parce que les auditeurs externes l’exigent toujours","Pour savoir quel préparateur blâmer"]),a:0,
  w:_("Stratification turns a single total into clues. Collecting it later is usually impossible.","La stratification transforme un total unique en indices. La collecter après coup est en général impossible.")},
 {k:"order",q:_("Put the steps of data collection in order.","Remettez dans l’ordre les étapes de la collecte."),
  items:_(["Agree the operational definition","Design the check sheet with stratification fields","Train the people who record","Run a short trial and fix the form","Collect for the planned period"],["Convenir de la définition opérationnelle","Concevoir la feuille avec les champs de stratification","Former les personnes qui relèvent","Faire un court essai et corriger le formulaire","Collecter sur la période prévue"]),
  w:_("A one-day trial catches unclear fields before four weeks of data are lost.","Un essai d’une journée repère les champs flous avant de perdre quatre semaines de données.")}
 ]},
{id:"lym2l3",min:10,t:_("Basic statistics by hand","Les statistiques de base à la main"),
 goals:_(["Calculate mean, median and range","Calculate a sample standard deviation","Choose the right measure of centre"],["Calculer moyenne, médiane et étendue","Calculer un écart-type d’échantillon","Choisir la bonne mesure de tendance centrale"]),
 steps:[
 {k:"vis",v:"deck",h:_("Centre and spread","Tendance et dispersion"),
  slides:[
  {l:"flow",h:_("Five daily error counts: 34, 41, 38, 45, 42","Cinq relevés quotidiens d’erreurs : 34, 41, 38, 45, 42"),steps:[
   {h:_("Mean","Moyenne"),p:_("Sum ÷ count = 200 ÷ 5 = 40.","Somme ÷ nombre = 200 ÷ 5 = 40.")},
   {h:_("Median","Médiane"),p:_("Middle value once sorted (34, 38, 41, 42, 45): 41.","Valeur du milieu une fois triées (34, 38, 41, 42, 45) : 41.")},
   {h:_("Range","Étendue"),p:_("Max − min = 45 − 34 = 11.","Max − min = 45 − 34 = 11.")},
   {h:_("Standard deviation","Écart-type"),p:_("Squared deviations 36, 1, 4, 25, 4 sum to 70; ÷ (n − 1) = 17.5; √17.5 ≈ 4.18.","Les écarts au carré 36, 1, 4, 25, 4 font 70 ; ÷ (n − 1) = 17,5 ; √17,5 ≈ 4,18.")}]},
  {l:"big",kick:_("Mean or median?","Moyenne ou médiane ?"),big:_("One extreme value pulls the mean; the median resists.","Une valeur extrême tire la moyenne ; la médiane résiste."),sub:_("For skewed data such as lead times, report the median, or both.","Pour des données asymétriques comme les délais, donnez la médiane, ou les deux.")}]},
 {k:"num",q:_("Errors on six days: 30, 36, 33, 39, 33, 39. What is the mean?","Erreurs sur six jours : 30, 36, 33, 39, 33, 39. Quelle est la moyenne ?"),
  a:35,tol:0,h:_("Sum is 210.","La somme fait 210.")
  ,w:_("210 ÷ 6 = 35.","210 ÷ 6 = 35.")},
 {k:"num",q:_("Sample values 4, 6, 8. What is the sample standard deviation?","Valeurs d’échantillon 4, 6, 8. Quel est l’écart-type d’échantillon ?"),
  a:2,tol:0.01,h:_("Mean 6; squared deviations 4, 0, 4; divide by n − 1.","Moyenne 6 ; écarts au carré 4, 0, 4 ; diviser par n − 1.")
  ,w:_("8 ÷ 2 = 4; √4 = 2.","8 ÷ 2 = 4 ; √4 = 2.")},
 {k:"mcq",q:_("Order lead times in hours: 3, 4, 4, 5, 5, 6, 48. Which measure best describes a typical order?","Délais de commande en heures : 3, 4, 4, 5, 5, 6, 48. Quelle mesure décrit le mieux une commande type ?"),
  o:_(["The median, 5 hours","The mean, 10.7 hours","The range, 45 hours","The maximum, 48 hours"],["La médiane, 5 heures","La moyenne, 10,7 heures","L’étendue, 45 heures","Le maximum, 48 heures"]),a:0,
  w:_("The single 48-hour order pulls the mean up. Investigate it separately: it may be a special cause.","La seule commande à 48 heures tire la moyenne vers le haut. Elle mérite une analyse à part : c’est peut-être une cause spéciale.")}
 ]}
],
quiz:[
 {q:_("An operational definition ensures…","Une définition opérationnelle garantit…"),o:_(["Everyone measures the same way","Data is collected much faster","Fewer errors occur on the floor","The sponsor is kept happy"],["Que tout le monde mesure de la même façon","Une collecte de données bien plus rapide","Moins d’erreurs dans l’entrepôt","Un sponsor satisfait"]),a:0,w:_("Consistent counting.","Un comptage cohérent.")},
 {q:_("Values 2, 4, 9. Median?","Valeurs 2, 4, 9. Médiane ?"),o:_(["4","5","9","7"],["4","5","9","7"]),a:0,w:_("The middle value.","La valeur du milieu.")},
 {q:_("Values 10, 12, 14. Sample standard deviation?","Valeurs 10, 12, 14. Écart-type d’échantillon ?"),o:_(["2","4","1.63","8"],["2","4","1,63","8"]),a:0,w:_("(4+0+4)÷2 = 4; √4.","(4+0+4)÷2 = 4 ; √4.")},
 {q:_("Arrows that cross lanes on a swimlane map show…","Les flèches qui changent de couloir montrent…"),o:_(["Handoffs","Decisions","Defects","Customers"],["Des transferts","Des décisions","Des défauts","Des clients"]),a:0,w:_("Handoffs hide errors and delays.","Les transferts cachent erreurs et retards.")}
]};

M[2]={id:"lym3",t:_("Analyse: find the root causes","Analyser : trouver les causes racines"),
lessons:[
{id:"lym3l1",min:10,t:_("Pareto: the vital few","Pareto : les quelques causes essentielles"),
 goals:_(["Build a Pareto chart","Read cumulative percentages","Choose where to focus"],["Construire un diagramme de Pareto","Lire les pourcentages cumulés","Choisir où concentrer l’effort"]),
 steps:[
 {k:"vis",v:"deck",h:_("760 wrong picks in four weeks","760 erreurs de picking en quatre semaines"),
  slides:[
  {l:"bars",h:_("Wrong picks by type","Erreurs de picking par type"),rows:[
   {lab:_("Look-alike item in adjacent bin","Article semblable dans l’emplacement voisin"),v:100,val:_("342 · 45%","342 · 45 %")},
   {lab:_("Wrong quantity","Mauvaise quantité"),v:56,val:_("190 · 70% cum.","190 · 70 % cumulé")},
   {lab:_("Item in wrong bin after replenishment","Article mal rangé après réassort"),v:33,val:_("114 · 85% cum.","114 · 85 % cumulé")},
   {lab:_("Damaged item label","Étiquette article abîmée"),v:22,val:_("76 · 95% cum.","76 · 95 % cumulé")},
   {lab:_("Other","Autres"),v:11,val:_("38 · 100%","38 · 100 %")}],
   note:_("Two categories make 70% of errors. That is where the project should start.","Deux catégories font 70 % des erreurs. C’est là que le projet doit commencer.")},
  {l:"big",kick:_("The 80/20 idea","L’idée 80/20"),big:_("A few causes usually explain most of the effect.","Quelques causes expliquent en général l’essentiel de l’effet."),sub:_("The split is rarely exactly 80/20. The point is to rank categories, largest first, and focus effort where it counts.","La répartition est rarement exactement 80/20. L’essentiel est de classer les catégories, la plus grande d’abord, et de concentrer l’effort là où il compte.")}]},
 {k:"num",q:_("Out of 760 wrong picks, 342 are look-alike items and 190 are wrong quantities. What cumulative percentage do these two categories represent?","Sur 760 erreurs, 342 concernent des articles semblables et 190 des quantités erronées. Quel pourcentage cumulé représentent ces deux catégories ?"),
  a:70,tol:0.1,unit:_("%","%"),h:_("(342 + 190) ÷ 760.","(342 + 190) ÷ 760.")
  ,w:_("532 ÷ 760 = 70%.","532 ÷ 760 = 70 %.")},
 {k:"mcq",q:_("Errors could also be counted by cost: a wrong pick of a €400 headset costs far more than one of a €3 cable. What should the team consider?","Les erreurs pourraient aussi être comptées en coût : une erreur sur un casque à 400 € coûte bien plus que sur un câble à 3 €. Que doit envisager l’équipe ?"),
  o:_(["A second Pareto by cost, which may rank causes differently","Ignore cost, since frequency is all that matters","Count only the most expensive items from now on","Stop the analysis because the data conflict"],["Un second Pareto par coût, qui peut classer les causes autrement","Ignorer le coût, puisque seule la fréquence compte","Ne compter désormais que les articles les plus chers","Arrêter l’analyse car les données se contredisent"]),a:0,
  w:_("Frequency and impact can tell different stories. Looking at both avoids fixing many cheap errors while expensive ones continue.","Fréquence et impact peuvent raconter des histoires différentes. Regarder les deux évite de corriger beaucoup d’erreurs bon marché pendant que les coûteuses continuent.")}
 ]},
{id:"lym3l2",min:9,t:_("Fishbone: all possible causes","Ishikawa : toutes les causes possibles"),
 goals:_(["Build an Ishikawa diagram","Use the 6M categories","Turn ideas into causes to verify"],["Construire un diagramme d’Ishikawa","Utiliser les catégories 6M","Transformer les idées en causes à vérifier"]),
 steps:[
 {k:"vis",v:"deck",h:_("Why are look-alike items picked wrong?","Pourquoi les articles semblables sont-ils mal prélevés ?"),
  slides:[
  {l:"icons",h:_("The 6M, part 1","Les 6M, partie 1"),items:[
   {ic:"eye",h:_("Manpower (people)","Main-d’œuvre"),p:_("New pickers not shown the look-alike pairs.","Nouveaux préparateurs non sensibilisés aux paires semblables.")},
   {ic:"factory",h:_("Machine","Machine"),p:_("Scanners read the bin, not the item.","Les scanners lisent l’emplacement, pas l’article.")},
   {ic:"doc",h:_("Method","Méthode"),p:_("Slotting puts sizes of one product side by side.","L’affectation range côte à côte les tailles d’un même produit.")}]},
  {l:"icons",h:_("The 6M, part 2","Les 6M, partie 2"),items:[
   {ic:"tag",h:_("Material","Matière"),p:_("Supplier boxes identical except a small size print.","Boîtes fournisseur identiques sauf une petite mention de taille.")},
   {ic:"scale",h:_("Measurement","Mesure"),p:_("Errors only found at packing, hours later.","Erreurs découvertes seulement à l’emballage, des heures plus tard.")},
   {ic:"leaf",h:_("Mother nature (environment)","Milieu"),p:_("Poor lighting in the back aisles.","Mauvais éclairage dans les allées du fond.")}]},
  {l:"big",kick:_("Ideas are not proof","Des idées, pas des preuves"),big:_("A fishbone lists possible causes. Data decides which ones are real.","Un Ishikawa liste les causes possibles. Les données décident lesquelles sont réelles."),sub:_("Vote for the likeliest few, then test them: do errors drop in well-lit aisles? Do they cluster on adjacent sizes?","Votez pour les plus probables, puis testez-les : les erreurs baissent-elles dans les allées bien éclairées ? Se concentrent-elles sur les tailles voisines ?")}]},
 {k:"match",q:_("Place each possible cause in its 6M category.","Placez chaque cause possible dans sa catégorie 6M."),
  pairs:_([["Scanner firmware only reads bin labels","Machine"],["No standard for separating look-alike items","Method"],["Temporary staff in peak weeks","Manpower"],["Glare on bin labels from new LED panels","Environment"],["Supplier changed box colour without notice","Material"],["No check until packing","Measurement"]],[["Le logiciel des scanners ne lit que les étiquettes d’emplacement","Machine"],["Aucun standard pour séparer les articles semblables","Méthode"],["Intérimaires en semaines de pointe","Main-d’œuvre"],["Reflets des nouveaux panneaux LED sur les étiquettes","Milieu"],["Le fournisseur a changé la couleur des boîtes sans prévenir","Matière"],["Aucun contrôle avant l’emballage","Mesure"]]),
  w:_("The categories are prompts to think widely, not boxes to fill for their own sake.","Les catégories servent à élargir la réflexion, pas à remplir des cases pour le plaisir.")}
 ]},
{id:"lym3l3",min:9,t:_("Histograms and scatter plots","Histogrammes et nuages de points"),
 goals:_(["Read the shape of a histogram","Read a scatter plot","Tell correlation from causation"],["Lire la forme d’un histogramme","Lire un nuage de points","Distinguer corrélation et causalité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Seeing the data","Voir les données"),
  slides:[
  {l:"compare",neutral:true,h:_("Two pictures of data","Deux images des données"),
   left:{h:_("Histogram","Histogramme"),items:_(["One variable: how values are spread","Shows centre, spread and shape","Two peaks often mean two processes mixed, such as two shifts"],["Une variable : comment les valeurs se répartissent","Montre tendance, dispersion et forme","Deux pics signalent souvent deux processus mélangés, comme deux équipes"])},
   right:{h:_("Scatter plot","Nuage de points"),items:_(["Two variables: does one move with the other?","Errors versus hours into the shift","A pattern suggests a relationship to investigate"],["Deux variables : l’une bouge-t-elle avec l’autre ?","Erreurs selon les heures écoulées dans l’équipe","Une tendance suggère une relation à creuser"])}},
  {l:"big",kick:_("A classic trap","Un piège classique"),big:_("Correlation is not causation.","Corrélation n’est pas causalité."),sub:_("Errors rise in the last hours of the evening shift. Fatigue? Or the late waves that contain more look-alike items? Test before concluding.","Les erreurs augmentent en fin d’équipe du soir. La fatigue ? Ou les dernières vagues, qui contiennent plus d’articles semblables ? Testez avant de conclure.")}]},
 {k:"mcq",q:_("A histogram of pick times has two clear peaks, at 40 and 75 seconds. What is the most useful next step?","Un histogramme des temps de picking présente deux pics nets, à 40 et 75 secondes. Quelle est la prochaine étape la plus utile ?"),
  o:_(["Split the data by zone, shift or item type","Average the two peaks to 57.5 seconds","Delete the slower values as outliers","Collect fewer data points next time"],["Ventiler les données par zone, équipe ou type d’article","Moyenner les deux pics à 57,5 secondes","Supprimer les valeurs lentes comme aberrantes","Collecter moins de données la prochaine fois"]),a:0,
  w:_("Two peaks usually mean two different processes mixed together, for example ambient and mezzanine zones.","Deux pics signifient souvent deux processus mélangés, par exemple zone ambiante et mezzanine.")},
 {k:"multi",q:_("Errors rise with hours into the shift. Which explanations must be checked before blaming fatigue?","Les erreurs augmentent avec les heures écoulées dans l’équipe. Quelles explications faut-il vérifier avant d’accuser la fatigue ?"),
  o:_(["Late waves contain more look-alike items","Lighting is switched to night mode","More temporary staff work late hours","The moon phase"],["Les vagues tardives contiennent plus d’articles semblables","L’éclairage passe en mode nuit","Plus d’intérimaires travaillent en fin d’équipe","La phase de la lune"]),a:[0,1,2],
  w:_("Any factor that changes with time of day can create the same pattern. Stratify the data to separate them.","Tout facteur qui varie avec l’heure peut créer le même schéma. Il faut stratifier les données pour les séparer.")}
 ]}
],
quiz:[
 {q:_("A Pareto chart ranks categories…","Un Pareto classe les catégories…"),o:_(["From largest to smallest","In alphabetical order","By date of occurrence","In random order"],["De la plus grande à la plus petite","Par ordre alphabétique","Par date d’apparition","Dans un ordre purement aléatoire"]),a:0,w:_("With a cumulative line.","Avec une courbe cumulée.")},
 {q:_("120 of 400 defects are type A, 100 type B. Cumulative % for A and B?","120 défauts sur 400 de type A, 100 de type B. % cumulé A et B ?"),o:_(["55%","30%","25%","45%"],["55 %","30 %","25 %","45 %"]),a:0,w:_("220 ÷ 400.","220 ÷ 400.")},
 {q:_("Lighting belongs to which M?","L’éclairage relève de quel M ?"),o:_(["Environment","Method","Machine","Material"],["Milieu","Méthode","Machine","Matière"]),a:0,w:_("Mother nature / environment.","Le milieu.")},
 {q:_("A strong correlation proves…","Une forte corrélation prouve…"),o:_(["Nothing about cause on its own","A proven cause","A defect in the data","The process capability"],["Rien sur la cause à elle seule","Une cause prouvée","Un défaut dans les données","La capabilité du processus"]),a:0,w:_("It suggests what to test.","Elle indique quoi tester.")}
]};

M[3]={id:"lym4",t:_("Improve: test solutions","Innover : tester des solutions"),
lessons:[
{id:"lym4l1",min:9,t:_("Generating and choosing solutions","Générer et choisir des solutions"),
 goals:_(["Generate solutions linked to verified causes","Use an impact-effort matrix","Avoid solutions that only add inspection"],["Générer des solutions liées aux causes vérifiées","Utiliser une matrice impact-effort","Éviter les solutions qui ajoutent seulement du contrôle"]),
 steps:[
 {k:"vis",v:"deck",h:_("From verified causes to solutions","Des causes vérifiées aux solutions"),
  slides:[
  {l:"case",stamp:_("Verified in Analyse","Vérifié en Analyser"),name:_("Two root causes","Deux causes racines"),meta:_("Look-alike errors","Erreurs sur articles semblables"),
   facts:_(["Sizes of the same product are slotted side by side: 81% of look-alike errors involve adjacent bins","The scan confirms the bin, not the item"],["Les tailles d’un même produit sont rangées côte à côte : 81 % des erreurs semblables concernent des emplacements voisins","Le scan confirme l’emplacement, pas l’article"])},
  {l:"compare",neutral:true,h:_("Impact-effort matrix","Matrice impact-effort"),
   left:{h:_("High impact","Fort impact"),items:_(["Low effort: re-slot look-alike sizes apart (quick win)","High effort: switch to item-level scanning (major project)"],["Faible effort : éloigner les tailles semblables (gain rapide)","Fort effort : passer au scan de l’article (grand projet)"])},
   right:{h:_("Low impact","Faible impact"),items:_(["Low effort: posters reminding pickers to be careful","High effort: a second full inspection team (avoid)"],["Faible effort : affiches rappelant d’être attentif","Fort effort : une seconde équipe de contrôle complet (à éviter)"])}}]},
 {k:"sort",q:_("Place each idea in the impact-effort matrix.","Placez chaque idée dans la matrice impact-effort."),cats:_(["Quick win","Major project","Low value"],["Gain rapide","Grand projet","Faible valeur"]),
  items:[[_("Move look-alike sizes to non-adjacent bins","Éloigner les tailles semblables"),0],[_("Add a colour band to the bin label of look-alike items","Ajouter un bandeau de couleur aux étiquettes des articles semblables"),0],[_("Reprogram scanners to require an item scan","Reprogrammer les scanners pour exiger le scan de l’article"),1],[_("Remind pickers in the morning briefing to be careful","Rappeler au briefing du matin d’être attentif"),2],[_("Hire a team to re-check every tote","Embaucher une équipe pour revérifier chaque bac"),2]],
  w:_("Exhortation and extra inspection treat symptoms. Changing the layout and the check removes the cause.","Les exhortations et contrôles supplémentaires traitent les symptômes. Changer l’agencement et le contrôle supprime la cause.")}
 ]},
{id:"lym4l2",min:9,t:_("Poka-yoke and 5S","Détrompeurs et 5S"),
 goals:_(["Tell prevention from detection","Design a simple poka-yoke","Apply 5S to a pick face"],["Distinguer prévention et détection","Concevoir un détrompeur simple","Appliquer le 5S à un poste de prélèvement"]),
 steps:[
 {k:"vis",v:"deck",h:_("Make the error impossible, or impossible to miss","Rendre l’erreur impossible, ou impossible à rater"),
  slides:[
  {l:"compare",neutral:true,h:_("Two levels of poka-yoke","Deux niveaux de détrompeur"),
   left:{h:_("Prevention","Prévention"),items:_(["The error cannot happen","USB plugs only fit one way","Scanner refuses to confirm until the item barcode matches"],["L’erreur ne peut pas se produire","Une prise USB ne s’insère que dans un sens","Le scanner refuse de valider tant que le code article ne correspond pas"])},
   right:{h:_("Detection","Détection"),items:_(["The error is caught immediately","A car beeps if a seatbelt is unbuckled","Tote weight checked against expected weight at the end of picking"],["L’erreur est repérée immédiatement","Une voiture sonne si la ceinture n’est pas bouclée","Poids du bac comparé au poids attendu en fin de picking"])}},
  {l:"big",kick:_("Shigeo Shingo’s idea","L’idée de Shigeo Shingo"),big:_("Inspection finds defects. Poka-yoke stops them being made.","Le contrôle trouve les défauts. Le détrompeur empêche de les produire."),sub:_("Shingo developed poka-yoke at Toyota in the 1960s. The best ones are cheap, simple and need no attention from the operator.","Shingo a développé le poka-yoke chez Toyota dans les années 1960. Les meilleurs sont bon marché, simples et ne demandent aucune attention à l’opérateur.")}]},
 {k:"sort",q:_("Is each idea a prevention or a detection poka-yoke?","Chaque idée est-elle un détrompeur de prévention ou de détection ?"),cats:_(["Prevention","Detection"],["Prévention","Détection"]),
  items:[[_("Scanner blocks confirmation until the item barcode matches","Le scanner bloque la validation tant que le code article ne correspond pas"),0],[_("Bins shaped so only the right box fits","Emplacements calibrés pour que seule la bonne boîte entre"),0],[_("Tote weighed against expected weight before packing","Bac pesé et comparé au poids attendu avant l’emballage"),1],[_("Packing screen shows a photo of each item to compare","L’écran d’emballage affiche la photo de chaque article à comparer"),1]],
  w:_("Prevention is stronger, but a fast detection close to the error is far better than discovery by the customer.","La prévention est plus forte, mais une détection rapide près de l’erreur vaut bien mieux qu’une découverte par le client.")},
 {k:"mcq",q:_("During 5S at the pick face, the team finds old bin labels taped over new ones. Which S deals with this first?","Pendant le 5S au poste de prélèvement, l’équipe trouve d’anciennes étiquettes collées sous les nouvelles. Quel S traite cela en premier ?"),
  o:_(["Sort: remove what does not belong","Sustain the existing layout","Standardise the labels first","Shine the area and nothing else"],["Trier : retirer ce qui n’a rien à faire là","Maintenir l’agencement actuel","Standardiser d’abord les étiquettes","Seulement nettoyer la zone"]),a:0,
  w:_("Obsolete labels are a direct error source. Sorting removes them; standardising then defines one label format.","Les étiquettes obsolètes sont une source directe d’erreurs. Trier les retire ; standardiser définit ensuite un format unique.")}
 ]},
{id:"lym4l3",min:8,t:_("Piloting with PDCA","Piloter avec le PDCA"),
 goals:_(["Plan a pilot","Compare results with the baseline","Decide whether to scale"],["Planifier un pilote","Comparer les résultats à la situation de départ","Décider du déploiement"]),
 steps:[
 {k:"vis",v:"deck",h:_("Plan, Do, Check, Act","Planifier, Faire, Vérifier, Agir"),
  slides:[
  {l:"flow",h:_("A pilot in aisle 9","Un pilote dans l’allée 9"),steps:[
   {h:_("Plan","Planifier"),p:_("Re-slot look-alike sizes apart and add colour bands, aisle 9 only, two weeks. Prediction: look-alike errors down by half.","Éloigner les tailles semblables et ajouter des bandeaux, allée 9 seulement, deux semaines. Prévision : erreurs semblables divisées par deux.")},
   {h:_("Do","Faire"),p:_("Run it, recording errors with the same definition as the baseline.","Le mettre en œuvre en relevant les erreurs avec la même définition qu’au départ.")},
   {h:_("Check","Vérifier"),p:_("Aisle 9 look-alike errors fall from 0.42% to 0.12% of lines; other aisles unchanged.","Les erreurs semblables de l’allée 9 passent de 0,42 % à 0,12 % des lignes ; les autres allées ne bougent pas.")},
   {h:_("Act","Agir"),p:_("Standardise and roll out aisle by aisle, or adjust and run another cycle.","Standardiser et déployer allée par allée, ou ajuster et refaire un cycle.")}]}]},
 {k:"num",q:_("In the pilot aisle, look-alike errors fell from 0.42% to 0.12% of lines. By what percentage did they fall?","Dans l’allée pilote, les erreurs semblables sont passées de 0,42 % à 0,12 % des lignes. De quel pourcentage ont-elles baissé ?"),
  a:71.4,tol:0.3,unit:_("%","%"),h:_("(0.42 − 0.12) ÷ 0.42.","(0,42 − 0,12) ÷ 0,42.")
  ,w:_("0.30 ÷ 0.42 ≈ 71%, better than the 50% predicted.","0,30 ÷ 0,42 ≈ 71 %, mieux que les 50 % prévus.")},
 {k:"mcq",q:_("Why keep the other aisles unchanged during the pilot?","Pourquoi laisser les autres allées inchangées pendant le pilote ?"),
  o:_(["They show the change comes from the solution","Only to save money on the pilot budget","Because nobody else wanted to help out","They are not really part of the warehouse"],["Elles montrent que le changement vient de la solution","Seulement pour économiser sur le budget du pilote","Parce que personne d’autre ne voulait aider","Elles ne font pas vraiment partie de l’entrepôt"]),a:0,
  w:_("If all aisles improved together, something else (a quieter season, new staff) might explain it.","Si toutes les allées s’étaient améliorées ensemble, autre chose (une saison plus calme, du nouveau personnel) pourrait l’expliquer.")}
 ]}
],
quiz:[
 {q:_("A scanner that refuses the wrong item is a…","Un scanner qui refuse le mauvais article est…"),o:_(["Prevention poka-yoke","Detection poka-yoke","5S tool","Pareto"],["Un détrompeur de prévention","Un détrompeur de détection","Un outil 5S","Un Pareto"]),a:0,w:_("The error cannot complete.","L’erreur ne peut aboutir.")},
 {q:_("High impact, low effort ideas are…","Les idées à fort impact et faible effort sont…"),o:_(["Quick wins","Major projects","Low value","To avoid"],["Des gains rapides","Des grands projets","De faible valeur","À éviter"]),a:0,w:_("Do these first.","À faire en premier.")},
 {q:_("Errors fall from 0.5% to 0.2%. Reduction?","Les erreurs passent de 0,5 % à 0,2 %. Baisse ?"),o:_(["60%","30%","40%","0.3%"],["60 %","30 %","40 %","0,3 %"]),a:0,w:_("0.3 ÷ 0.5.","0,3 ÷ 0,5.")},
 {q:_("The C in PDCA is…","Le C de PDCA est…"),o:_(["Check","Control","Correct","Cost"],["Vérifier","Contrôler","Corriger","Coût"]),a:0,w:_("Check results against the prediction.","Comparer les résultats à la prévision.")}
]};

M[4]={id:"lym5",t:_("Control: hold the gains","Contrôler : tenir les gains"),
lessons:[
{id:"lym5l1",min:8,t:_("Standard work and visual management","Travail standard et management visuel"),
 goals:_(["Write a one-page standard","Use visual controls","Explain why standards enable improvement"],["Rédiger un standard d’une page","Utiliser des contrôles visuels","Expliquer pourquoi les standards permettent d’améliorer"]),
 steps:[
 {k:"vis",v:"deck",h:_("The new way, written down","La nouvelle méthode, écrite"),
  slides:[
  {l:"icons",h:_("A good standard","Un bon standard"),items:[
   {ic:"doc",h:_("One page","Une page"),p:_("Photos and short steps at the workplace, not in a binder.","Photos et étapes courtes au poste, pas dans un classeur.")},
   {ic:"check",h:_("Key points","Points clés"),p:_("What makes it right: scan item barcode, check colour band.","Ce qui garantit la qualité : scanner le code article, vérifier le bandeau.")},
   {ic:"eye",h:_("Visual","Visuel"),p:_("Colour bands, floor markings, a board with today’s error rate.","Bandeaux de couleur, marquage au sol, un tableau avec le taux du jour.")},
   {ic:"factory",h:_("Owned","Porté"),p:_("The shift leader trains and checks it.","Le chef d’équipe forme et vérifie.")}]},
  {l:"big",kick:_("A Toyota saying","Un principe Toyota"),big:_("Where there is no standard, there can be no improvement.","Sans standard, pas d’amélioration possible."),sub:_("A standard is today’s best known way. When someone finds a better one, the standard changes.","Un standard est la meilleure méthode connue aujourd’hui. Quand quelqu’un en trouve une meilleure, le standard change.")}]},
 {k:"mcq",q:_("Where should the new picking standard be kept?","Où conserver le nouveau standard de picking ?"),
  o:_(["Posted at the pick face, with photos","In the quality manager’s office","In an email sent once","Only in the project report"],["Affiché au poste de prélèvement, avec photos","Dans le bureau du responsable qualité","Dans un courriel envoyé une fois","Seulement dans le rapport de projet"]),a:0,
  w:_("Standards work when they are visible where the work happens.","Un standard fonctionne quand il est visible là où se fait le travail.")}
 ]},
{id:"lym5l2",min:10,t:_("A first control chart","Une première carte de contrôle"),
 goals:_(["Explain common and special causes","Calculate limits for an individuals chart","React correctly to a point outside the limits"],["Expliquer causes communes et spéciales","Calculer les limites d’une carte des valeurs individuelles","Réagir correctement à un point hors limites"]),
 steps:[
 {k:"vis",v:"deck",h:_("The voice of the process","La voix du processus"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of variation","Deux types de variation"),
   left:{h:_("Common cause","Cause commune"),items:_(["Built into the process, always present","Points wander inside the limits","Fix by changing the process, not by reacting to each point"],["Inhérente au processus, toujours présente","Les points varient dans les limites","On la réduit en changeant le processus, pas en réagissant à chaque point"])},
   right:{h:_("Special cause","Cause spéciale"),items:_(["Something unusual happened","A point outside the limits, or a clear pattern","Find it and act on it now"],["Un événement inhabituel s’est produit","Un point hors limites, ou une tendance nette","La trouver et agir tout de suite"])}},
  {l:"flow",h:_("Limits for an individuals chart","Limites d’une carte des valeurs individuelles"),steps:[
   {h:_("Centre line","Ligne centrale"),p:_("Mean of the values: X̄.","Moyenne des valeurs : X̄.")},
   {h:_("Moving ranges","Étendues mobiles"),p:_("Difference between each value and the previous one; average them: MR̄.","Écart entre chaque valeur et la précédente ; leur moyenne : MR̄.")},
   {h:_("Limits","Limites"),p:_("UCL = X̄ + 2.66 × MR̄; LCL = X̄ − 2.66 × MR̄.","LSC = X̄ + 2,66 × MR̄ ; LIC = X̄ − 2,66 × MR̄.")}]},
  {l:"big",kick:_("Limits are not targets","Les limites ne sont pas des cibles"),big:_("Control limits come from the process data. Specification limits come from the customer.","Les limites de contrôle viennent des données du processus. Les limites de spécification viennent du client.")}]},
 {k:"num",q:_("After the project, the daily wrong-pick rate has a mean of 0.30% and an average moving range of 0.05%. What is the upper control limit, in %?","Après le projet, le taux quotidien d’erreurs a une moyenne de 0,30 % et une étendue mobile moyenne de 0,05 %. Quelle est la limite supérieure de contrôle, en % ?"),
  a:0.433,tol:0.002,unit:_("%","%"),h:_("0.30 + 2.66 × 0.05.","0,30 + 2,66 × 0,05.")
  ,w:_("0.30 + 0.133 = 0.433%.","0,30 + 0,133 = 0,433 %.")},
 {k:"mcq",q:_("One Monday the rate jumps to 0.61%, well above the upper limit. What should the shift leader do?","Un lundi, le taux bondit à 0,61 %, bien au-dessus de la limite supérieure. Que doit faire le chef d’équipe ?"),
  o:_(["Look for a special cause on that day","Ignore it, since one point means nothing","Change the whole process immediately","Recalculate the limits to include the point"],["Chercher une cause spéciale survenue ce jour-là","L’ignorer, puisqu’un point ne signifie rien","Changer tout le processus immédiatement","Recalculer les limites en incluant ce point"]),a:0,
  w:_("A point outside the limits signals something unusual. Investigate and fix that cause; do not rebuild the process for it.","Un point hors limites signale un événement inhabituel. On enquête et on corrige cette cause, sans refondre le processus pour autant.")}
 ]},
{id:"lym5l3",min:8,t:_("Control plan and handover","Plan de contrôle et passation"),
 goals:_(["Build a simple control plan","Define a reaction plan","Hand over to the process owner"],["Construire un plan de contrôle simple","Définir un plan de réaction","Passer le relais au propriétaire du processus"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who watches what, and what they do","Qui surveille quoi, et ce qu’il fait"),
  slides:[
  {l:"flow",h:_("One line of the control plan","Une ligne du plan de contrôle"),steps:[
   {h:_("What","Quoi"),p:_("Daily wrong-pick rate, ambient zone.","Taux quotidien d’erreurs, zone ambiante.")},
   {h:_("How and how often","Comment et à quelle fréquence"),p:_("Packing records, individuals chart updated every morning.","Relevés d’emballage, carte mise à jour chaque matin.")},
   {h:_("Owner","Responsable"),p:_("Outbound shift manager.","Chef d’équipe expédition.")},
   {h:_("Reaction","Réaction"),p:_("Point above limit: check replenishment log and temp staffing that day, correct, record.","Point au-dessus de la limite : vérifier le journal de réassort et les intérimaires du jour, corriger, consigner.")}]},
  {l:"case",stamp:_("Project result","Résultat du projet"),name:_("Picking errors at Harbourline","Erreurs de picking chez Harbourline"),meta:_("Six months later","Six mois plus tard"),
   facts:_(["Wrong-pick rate from 0.9% to 0.3% of lines","Returns cost down by about €110,000 a year","The rework team moved to value-added work","Control chart stable for 12 weeks; project closed"],["Taux d’erreurs passé de 0,9 % à 0,3 % des lignes","Coût des retours réduit d’environ 110 000 € par an","L’équipe de reprise affectée à du travail à valeur ajoutée","Carte de contrôle stable pendant 12 semaines ; projet clos"])}]},
 {k:"order",q:_("Put the close-out steps in order.","Remettez les étapes de clôture dans l’ordre."),
  items:_(["Confirm the gain is stable on the control chart","Update standards and train all shifts","Hand the control plan to the process owner","Calculate and validate the savings with finance","Share lessons learned and close the project"],["Confirmer la stabilité du gain sur la carte","Mettre à jour les standards et former toutes les équipes","Remettre le plan de contrôle au propriétaire du processus","Calculer et valider les gains avec la finance","Partager les enseignements et clore le projet"]),
  w:_("Savings validated by finance make the next project easier to approve.","Des gains validés par la finance facilitent l’approbation du projet suivant.")}
 ]}
],
quiz:[
 {q:_("A point outside control limits suggests…","Un point hors limites de contrôle suggère…"),o:_(["A special cause","Normal variation","A better customer","A new standard"],["Une cause spéciale","Une variation normale","Un meilleur client","Un nouveau standard"]),a:0,w:_("Investigate it.","Il faut enquêter.")},
 {q:_("X̄ = 20, MR̄ = 3. UCL for an individuals chart?","X̄ = 20, MR̄ = 3. LSC d’une carte des valeurs individuelles ?"),o:_(["27.98","23","29","26"],["27,98","23","29","26"]),a:0,w:_("20 + 2.66 × 3.","20 + 2,66 × 3.")},
 {q:_("Control limits come from…","Les limites de contrôle viennent…"),o:_(["Process data","The customer’s view","The contract terms","The sponsor’s view"],["Des données du processus","De l’avis du client","Des termes du contrat","De l’avis du sponsor"]),a:0,w:_("Specifications come from the customer.","Les spécifications viennent du client.")},
 {q:_("Who owns the control plan after handover?","Qui porte le plan de contrôle après la passation ?"),o:_(["The process owner","The Yellow Belt lead","The main supplier","Nobody in particular"],["Le propriétaire du processus","La ceinture jaune du projet","Le fournisseur principal","Personne en particulier"]),a:0,w:_("They run the process daily.","Il gère le processus au quotidien.")}
]};

const EX=[
{q:_("Which is the best problem statement?","Quel est le meilleur énoncé de problème ?"),o:_(["In Q3 2026, 0.9% of picked lines were wrong against a 0.3% target","Pickers are careless and need to be retrained","We need item-level scanning on every scanner","Quality is generally poor across the warehouse"],["Au T3 2026, 0,9 % des lignes préparées étaient erronées contre une cible de 0,3 %","Les préparateurs sont négligents et doivent être reformés","Il nous faut le scan des articles","La qualité est mauvaise à l’entrepôt"]),a:0,w:_("Measurable, dated, no cause or solution.","Mesurable, daté, sans cause ni solution.")},
{q:_("Which belong in a project charter?","Qu’est-ce qui figure dans une charte de projet ?"),o:_(["Business case","Scope in and out","Team and timeline","The final solution"],["L’enjeu économique","Le périmètre inclus et exclu","L’équipe et le calendrier","La solution finale"]),a:[0,1,2],w:_("The solution is found later, in Improve.","La solution se trouve plus tard, en Innover.")},
{q:_("Which goal is SMART?","Quel objectif est SMART ?"),o:_(["Cut wrong picks from 0.9% to 0.3% of lines by June 2027","Improve picking quality across all zones","Make retail customers happier very soon","Become the best warehouse in the region"],["Réduire les erreurs de 0,9 % à 0,3 % des lignes d’ici le 30 juin 2027","Améliorer la qualité du picking dans toutes les zones","Rendre les clients distributeurs plus heureux très bientôt","Devenir le meilleur entrepôt de toute la région"]),a:0,w:_("Specific, measurable, dated.","Spécifique, mesurable, daté.")},
{q:_("In a SIPOC for picking, the pick list is…","Dans un SIPOC du picking, la liste de prélèvement est…"),o:_(["An input","A supplier","An output","A customer"],["Une entrée","Un fournisseur","Une sortie","Un client"]),a:0,w:_("The system that produces it is the supplier.","Le système qui la produit est le fournisseur.")},
{q:_("On a swimlane map, where do errors and delays often hide?","Sur une carte en couloirs, où se cachent souvent erreurs et retards ?"),o:_(["In handoffs between lanes","In the title of the map","In the start oval","In the map legend"],["Dans les transferts entre couloirs","Dans le titre de la carte","Dans l’ovale de départ","Dans la légende de la carte"]),a:0,w:_("Each handoff is a chance for loss or delay.","Chaque transfert est une occasion de perte ou de retard.")},
{q:_("Why is an operational definition needed before collecting data?","Pourquoi faut-il une définition opérationnelle avant de collecter ?"),o:_(["So everyone counts the same thing the same way","To make the form longer and more complete","To satisfy the external auditor","To speed up packing at the end"],["Pour que chacun compte la même chose de la même façon","Pour allonger et compléter le formulaire","Pour satisfaire l’auditeur externe","Pour accélérer l’emballage en fin de chaîne"]),a:0,w:_("Inconsistent counting makes data useless.","Un comptage incohérent rend les données inutiles.")},
{q:_("Values 12, 15, 18, 15, 20. What is the median?","Valeurs 12, 15, 18, 15, 20. Quelle est la médiane ?"),o:_(["15","16","18","8"],["15","16","18","8"]),a:0,w:_("Sorted: 12, 15, 15, 18, 20.","Triées : 12, 15, 15, 18, 20.")},
{q:_("Values 3, 5, 7. What is the sample standard deviation?","Valeurs 3, 5, 7. Quel est l’écart-type d’échantillon ?"),o:_(["2","4","1.63","8"],["2","4","1,63","8"]),a:0,w:_("(4 + 0 + 4) ÷ 2 = 4; √4 = 2.","(4 + 0 + 4) ÷ 2 = 4 ; √4 = 2.")},
{q:_("Lead times 2, 3, 3, 4, 40 hours. Which measure best describes a typical order?","Délais 2, 3, 3, 4, 40 heures. Quelle mesure décrit le mieux une commande type ?"),o:_(["The median, 3 hours","The mean, 10.4 hours","The range, 38 hours","The maximum, 40 hours"],["La médiane, 3 heures","La moyenne, 10,4 heures","L’étendue, 38 heures","Le maximum, 40 heures"]),a:0,w:_("The outlier pulls the mean.","La valeur extrême tire la moyenne.")},
{q:_("500 defects: A 200, B 150, C 100, D 50. What cumulative % do A and B represent?","500 défauts : A 200, B 150, C 100, D 50. Quel % cumulé représentent A et B ?"),o:_(["70%","40%","35%","80%"],["70 %","40 %","35 %","80 %"]),a:0,w:_("350 ÷ 500.","350 ÷ 500.")},
{q:_("The purpose of a Pareto chart is to…","Un diagramme de Pareto sert à…"),o:_(["Focus effort on the few biggest categories","Show how a measure trends over time","Prove a root cause statistically","Calculate the control limits of a process"],["Concentrer l’effort sur les plus grosses catégories","Montrer l’évolution d’une mesure dans le temps","Prouver une cause racine statistiquement","Calculer les limites de contrôle d’un processus"]),a:0,w:_("Ranking, largest first.","Un classement, la plus grande d’abord.")},
{q:_("“Glare on bin labels from new lights” fits which 6M category?","« Reflets des nouveaux éclairages sur les étiquettes » relève de quelle catégorie 6M ?"),o:_(["Environment","Machine","Method","Manpower"],["Milieu","Machine","Méthode","Main-d’œuvre"]),a:0,w:_("Mother nature / environment.","Le milieu.")},
{q:_("What does an Ishikawa diagram give you?","Que fournit un diagramme d’Ishikawa ?"),o:_(["A structured list of causes to verify","Statistical proof of the root cause","The full cost of the problem","A ready-made control plan"],["Une liste structurée de causes à vérifier","La preuve statistique de la cause","Le coût complet du problème","Un plan de contrôle prêt à l’emploi"]),a:0,w:_("Data then confirms which are real.","Les données confirment ensuite lesquelles sont réelles.")},
{q:_("A histogram of cycle times shows two separate peaks. What is the likeliest explanation?","Un histogramme des temps de cycle montre deux pics séparés. Quelle est l’explication la plus probable ?"),o:_(["Two groups or processes mixed in the data","A perfectly stable, centred process","Simply too much data collected","Only a units error in the file"],["Deux groupes ou processus mélangés","Un processus parfaitement stable et centré","Simplement trop de données collectées","Seulement une erreur d’unité dans le fichier"]),a:0,w:_("Stratify to separate them.","Stratifiez pour les séparer.")},
{q:_("Errors and hours into the shift are strongly correlated. What can you conclude?","Les erreurs et les heures écoulées dans l’équipe sont fortement corrélées. Que peut-on conclure ?"),o:_(["A link worth testing; the cause is unproven","Fatigue is proven to cause the errors","Shifts must be shortened straight away","The data must be wrong somewhere"],["Un lien à tester ; la cause n’est pas prouvée","La fatigue est prouvée comme cause","Il faut raccourcir les équipes tout de suite","Les données sont forcément fausses"]),a:0,w:_("Other factors may change with time of day.","D’autres facteurs peuvent varier avec l’heure.")},
{q:_("Which solution is a prevention poka-yoke?","Quelle solution est un détrompeur de prévention ?"),o:_(["Scanner blocks until the item barcode matches","A poster reminding pickers to check items","A second full inspection of every tote","A weekly report of all errors made"],["Le scanner bloque si le code article diffère","Une affiche rappelant de vérifier les articles","Un second contrôle complet de chaque bac","Un rapport hebdomadaire de toutes les erreurs"]),a:0,w:_("The error cannot be completed.","L’erreur ne peut pas aboutir.")},
{q:_("Errors fell from 0.6% to 0.15% in the pilot. What is the percentage reduction?","Les erreurs sont passées de 0,6 % à 0,15 % dans le pilote. Quelle est la baisse en pourcentage ?"),o:_(["75%","45%","25%","0.45%"],["75 %","45 %","25 %","0,45 %"]),a:0,w:_("0.45 ÷ 0.6 = 75%.","0,45 ÷ 0,6 = 75 %.")},
{q:_("Individuals chart: mean 50, average moving range 4. What is the upper control limit?","Carte des valeurs individuelles : moyenne 50, étendue mobile moyenne 4. Quelle est la limite supérieure ?"),o:_(["60.64","54","62","58"],["60,64","54","62","58"]),a:0,w:_("50 + 2.66 × 4 = 60.64.","50 + 2,66 × 4 = 60,64.")},
{q:_("Points vary inside the control limits with no pattern. What does this mean?","Les points varient dans les limites de contrôle sans tendance. Qu’est-ce que cela signifie ?"),o:_(["Common-cause variation: do not react to each point","A special cause is present in the data","The process meets the customer specification","The control limits must be wrong"],["Cause commune : ne pas réagir à chaque point","Une cause spéciale est présente","Le processus respecte la spécification client","Les limites de contrôle sont fausses"]),a:0,w:_("Stable is not the same as meeting specification.","Stable ne veut pas dire conforme à la spécification.")},
{q:_("Which elements belong in a control plan line?","Quels éléments figurent dans une ligne de plan de contrôle ?"),o:_(["What is measured and how often","Who owns it","What to do when a signal appears","The project sponsor’s salary"],["Ce qui est mesuré et à quelle fréquence","Qui en est responsable","Quoi faire en cas de signal","Le salaire du sponsor"]),a:[0,1,2],w:_("The reaction plan is what keeps the gain.","Le plan de réaction est ce qui tient le gain.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.ly={id:"ly",label:_("OPERATIONAL EXCELLENCE · YELLOW BELT","EXCELLENCE OPÉRATIONNELLE · CEINTURE JAUNE"),
 t:_("Lean Six Sigma Yellow Belt","Lean Six Sigma ceinture jaune"),
 d:_("Take part in a full DMAIC project: write the charter and SIPOC, collect reliable data and compute basic statistics by hand, find root causes with Pareto and Ishikawa, pilot poka-yoke solutions and hold the gains with a control chart.","Participer à un projet DMAIC complet : rédiger la charte et le SIPOC, collecter des données fiables et calculer à la main les statistiques de base, trouver les causes avec Pareto et Ishikawa, piloter des détrompeurs et tenir les gains avec une carte de contrôle."),
 case:{icon:"📦",name:"Harbourline Distribution",h:_("A project to cut picking errors from 0.9% to 0.3%","Un projet pour faire passer les erreurs de picking de 0,9 % à 0,3 %"),p:_("Wrong picks cost about €171,000 a year in returns and keep two people busy on corrections. You join the project team from Define to Control.","Les erreurs coûtent environ 171 000 € par an en retours et occupent deux personnes en corrections. Vous rejoignez l’équipe projet de Définir à Contrôler.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ly=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("ly");
})();
