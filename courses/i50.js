/* ISO track: ISO 50001 Energy management systems. Dec 2026.
   Current edition: ISO 50001:2018 with Amendment 1:2024 (climate action). A new revision project was proposed in September 2026.
   ISO 50100:2026 (energy-related GHG reduction) was published in March 2026. Clause numbers follow the 2018 edition.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const HECTOR={name:_("Héctor Luna","Héctor Luna"),role:_("Maintenance manager","Responsable maintenance"),c:"#3F6FB5"};
const RAUL={name:_("Raúl Medina","Raúl Medina"),role:_("Purchasing manager","Responsable achats"),c:"#5B7A3A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i50m1",t:_("The energy review","La revue énergétique"),
lessons:[
{id:"i50m1l1",min:10,t:_("Where the energy goes","Où part l’énergie"),
 goals:_(["Know what ISO 50001 adds to other systems","Run an energy review","Identify significant energy uses"],["Savoir ce que l’ISO 50001 ajoute aux autres systèmes","Mener une revue énergétique","Identifier les usages énergétiques significatifs"]),
 steps:[
 {k:"vis",v:"deck",h:_("A 38% jump in the electricity bill","Une facture d’électricité en hausse de 38 %"),
  intro:_("Cordova’s electricity and gas costs rose 38% in two years. The European customer now asks for energy and emissions data per part. Diego wants ISO 50001 on top of the existing 9001 and 14001 systems.","Les coûts d’électricité et de gaz de Cordova ont augmenté de 38 % en deux ans. Le client européen demande désormais des données d’énergie et d’émissions par pièce. Diego veut l’ISO 50001 en plus des systèmes 9001 et 14001."),
  slides:[
  {l:"big",kick:_("What makes ISO 50001 different","Ce qui distingue l’ISO 50001"),big:_("It is the only common management system standard that requires you to demonstrate improved performance: energy performance, measured against a baseline.","C’est la seule norme de système de management courante qui exige de démontrer une amélioration de la performance : la performance énergétique, mesurée par rapport à une référence."),sub:_("ISO 50001:2018 with its 2024 climate amendment is in force; a revision project began in September 2026.","L’ISO 50001:2018 avec son amendement climat de 2024 est en vigueur ; un projet de révision a été lancé en septembre 2026.")},
  {l:"bars",h:_("Cordova’s energy use by end use, last 12 months","Consommation par usage chez Cordova, 12 derniers mois"),rows:[{lab:_("Paint curing ovens (gas)","Fours de cuisson peinture (gaz)"),v:41,val:_("41%","41 %")},{lab:_("Compressed air","Air comprimé"),v:22,val:_("22%","22 %")},{lab:_("Presses and motors","Presses et moteurs"),v:18,val:_("18%","18 %")},{lab:_("Lighting and HVAC","Éclairage et CVC"),v:12,val:_("12%","12 %")},{lab:_("Other","Autres"),v:7,val:_("7%","7 %")}],note:_("Shares of total energy, converted to kWh.","Parts de l’énergie totale, converties en kWh.")},
  {l:"flow",h:_("The energy review (clause 6.3)","La revue énergétique (article 6.3)"),steps:[
   {h:_("Analyse use and consumption","Analyser usages et consommations"),p:_("By energy type and end use, from meters and bills.","Par type d’énergie et usage, à partir des compteurs et factures.")},
   {h:_("Identify SEUs","Identifier les USE"),p:_("Significant energy uses: large consumers or large improvement potential.","Usages énergétiques significatifs : gros consommateurs ou fort potentiel.")},
   {h:_("Find relevant variables","Trouver les variables pertinentes"),p:_("What drives each SEU: production, weather, shifts.","Ce qui fait varier chaque USE : production, météo, postes.")},
   {h:_("Prioritize opportunities","Prioriser les opportunités"),p:_("List, estimate and rank improvements.","Lister, chiffrer et classer les améliorations.")}]}]},
 {k:"multi",q:_("Which end uses would you declare significant energy uses (SEUs) at Cordova?","Quels usages déclareriez-vous significatifs (USE) chez Cordova ?"),
  o:_(["Paint curing ovens","Compressed air","Presses and motors","The office coffee machines"],["Les fours de cuisson peinture","L’air comprimé","Les presses et moteurs","Les machines à café du bureau"]),a:[0,1,2],
  w:_("Together they make up 81% of use. Compressed air is also a classic source of waste through leaks.","Ensemble, ils représentent 81 % de la consommation. L’air comprimé est aussi une source classique de pertes par fuites.")},
 {k:"match",q:_("Match each SEU to its main relevant variable.","Associez chaque USE à sa principale variable pertinente."),
  pairs:_([["Paint curing ovens","Parts painted per day"],["Building cooling","Outdoor temperature"],["Compressed air","Production hours, including idle time"],["Lighting","Hours the building is occupied"]],[["Fours de cuisson peinture","Pièces peintes par jour"],["Climatisation du bâtiment","Température extérieure"],["Air comprimé","Heures de production, à vide comprises"],["Éclairage","Heures d’occupation du bâtiment"]]),
  w:_("Relevant variables let you tell real savings from changes in output or weather.","Les variables pertinentes permettent de distinguer les vraies économies des variations de production ou de météo.")}
 ]},
{id:"i50m1l2",min:10,t:_("Baselines and energy performance indicators","Situations de référence et indicateurs de performance"),
 goals:_(["Set an energy baseline","Choose meaningful EnPIs","Normalize for relevant variables"],["Établir une situation énergétique de référence","Choisir des IPÉ pertinents","Normaliser selon les variables pertinentes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Did we really save energy?","Avons-nous vraiment économisé ?"),
  slides:[
  {l:"dialog",scene:_("Monthly energy meeting","Réunion énergie mensuelle"),lines:[
   say(DIEGO,"Oven gas fell 9% this quarter. Great result.","Le gaz des fours a baissé de 9 % ce trimestre. Super résultat."),
   say(HECTOR,"We also painted 15% fewer parts. Demand dropped.","On a aussi peint 15 % de pièces en moins. La demande a baissé."),
   you("So per part we may have got worse. We need a baseline that accounts for production, not just total gas.","Donc par pièce on a peut-être régressé. Il nous faut une référence qui tienne compte de la production, pas seulement du gaz total.")]},
  {l:"icons",h:_("Three kinds of EnPI","Trois types d’IPÉ"),items:[
   {ic:"chart",h:_("Absolute consumption","Consommation absolue"),p:_("Total kWh. Simple, but moves with production.","kWh total. Simple, mais varie avec la production.")},
   {ic:"scale",h:_("Ratio","Ratio"),p:_("kWh per part. Better, but misleading if fixed loads are large.","kWh par pièce. Mieux, mais trompeur si les charges fixes sont importantes.")},
   {ic:"target",h:_("Regression model","Modèle de régression"),p:_("kWh = fixed load + slope × parts. Separates base load from variable use.","kWh = charge fixe + pente × pièces. Sépare charge de base et part variable.")}]},
  {l:"sim",h:_("Oven baseline model","Modèle de référence des fours"),intro:_("Baseline year: gas (kWh) = 90,000 + 1.8 × parts per month.","Année de référence : gaz (kWh) = 90 000 + 1,8 × pièces par mois."),
   inputs:[{k:"p",lab:_("Parts painted this month","Pièces peintes ce mois"),min:40000,max:120000,step:5000,v:85000},{k:"a",lab:_("Actual gas used (kWh)","Gaz réellement consommé (kWh)"),min:150000,max:350000,step:5000,v:230000}],
   outs:[{lab:_("Expected gas from baseline","Gaz attendu selon la référence"),f:"90000+1.8*p",d:0,unit:"kWh"},{lab:_("Normalized saving","Économie normalisée"),f:"90000+1.8*p-a",d:0,unit:"kWh"}],
   note:_("A positive saving means better than the baseline, for the same output.","Une économie positive signifie mieux que la référence, à production égale.")}]},
 {k:"num",q:_("This month Cordova painted 100,000 parts and used 255,000 kWh of gas. Using the baseline 90,000 + 1.8 × parts, what is the normalized saving in kWh?","Ce mois-ci Cordova a peint 100 000 pièces et consommé 255 000 kWh de gaz. Avec la référence 90 000 + 1,8 × pièces, quelle est l’économie normalisée en kWh ?"),a:15000,tol:1,unit:"kWh",
  w:_("Expected 90,000 + 180,000 = 270,000 kWh. Saving 270,000 − 255,000 = 15,000 kWh.","Attendu 90 000 + 180 000 = 270 000 kWh. Économie 270 000 − 255 000 = 15 000 kWh.")},
 {k:"mcq",q:_("When must the energy baseline be revised under clause 6.5?","Quand faut-il réviser la situation de référence selon l’article 6.5 ?"),
  o:_(["When EnPIs no longer reflect performance","Every month, to show steady progress","Whenever savings look disappointing","Only when the auditor asks for it"],["Quand les IPÉ ne reflètent plus la performance","Chaque mois, pour montrer des progrès","Dès que les économies déçoivent","Seulement à la demande de l’auditeur"]),a:0,
  w:_("For example after a major change in process, operating pattern or static factors such as a new building. Not to flatter results.","Par exemple après un changement majeur de procédé, de mode de fonctionnement ou de facteurs statiques comme un nouveau bâtiment. Pas pour embellir les résultats.")}
 ]}
],
quiz:[
 {q:_("What does ISO 50001 uniquely require?","Qu’exige l’ISO 50001 de façon unique ?"),o:_(["Demonstrated energy performance improvement","A renewable electricity contract","A carbon-neutral claim","Energy audits every month"],["Une amélioration démontrée de la performance énergétique","Un contrat d’électricité d’origine renouvelable","Une allégation de neutralité carbone du site","Des audits énergétiques externes chaque mois"]),a:0,w:_("Against a baseline.","Par rapport à une référence.")},
 {q:_("An SEU is…","Un USE est…"),o:_(["A large or improvable energy use","Any electricity meter on site","A particular type of fuel","The site’s energy supplier"],["Un usage important ou améliorable","Tout compteur du site","Un type de combustible","Un fournisseur d’énergie"]),a:0,w:_("Significant energy use.","Usage énergétique significatif.")},
 {q:_("Outdoor temperature is a relevant variable for…","La température extérieure est une variable pertinente pour…"),o:_(["Building cooling","Press motors","Paint per part","Lighting hours"],["La climatisation","Les moteurs de presse","La peinture par pièce","Les heures d’éclairage"]),a:0,w:_("Weather drives cooling.","La météo pilote la climatisation.")},
 {q:_("Total gas fell 9% while output fell 15%. Performance…","Le gaz total a baissé de 9 % et la production de 15 %. La performance…"),o:_(["May have worsened per part","Clearly improved by 9%","Improved by 24%","Cannot be measured"],["A pu se dégrader par pièce","S’est nettement améliorée de 9 %","S’est améliorée de 24 %","Ne peut être mesurée"]),a:0,w:_("Normalize.","Normaliser.")}
]};

M[1]={id:"i50m2",t:_("Acting on energy","Agir sur l’énergie"),
lessons:[
{id:"i50m2l1",min:10,t:_("Operations, maintenance and the data plan","Exploitation, maintenance et plan de collecte"),
 goals:_(["Control SEUs through operating criteria","Find compressed air waste","Build an energy data collection plan"],["Maîtriser les USE par des critères d’exploitation","Trouver les pertes d’air comprimé","Bâtir un plan de collecte des données"]),
 steps:[
 {k:"vis",v:"deck",h:_("The weekend hiss","Le sifflement du week-end"),
  slides:[
  {l:"dialog",scene:_("Saturday walkround","Tournée du samedi"),lines:[
   say(HECTOR,"The plant is closed but the compressors are running at 35% load. That’s all leaks.","L’usine est fermée mais les compresseurs tournent à 35 % de charge. Ce sont toutes des fuites."),
   you("Then we need operating criteria for the SEU, clause 8.1: compressors off or isolated at weekends, a leak survey every quarter, and the pressure set point reviewed.","Alors il faut des critères d’exploitation pour cet USE, article 8.1 : compresseurs coupés ou isolés le week-end, campagne de fuites chaque trimestre, et consigne de pression revue."),
   say(DIEGO,"How will we know it sticks?","Comment saura-t-on que ça tient ?"),
   you("A sub-meter on the compressors in the data collection plan, clause 6.6, with weekend load as an EnPI.","Un sous-compteur sur les compresseurs dans le plan de collecte, article 6.6, avec la charge du week-end comme IPÉ.")]},
  {l:"icons",h:_("What the data collection plan covers (6.6)","Ce que couvre le plan de collecte (6.6)"),items:[
   {ic:"chart",h:_("SEU variables","Variables des USE"),p:_("Consumption of each SEU and its relevant variables.","Consommation de chaque USE et ses variables pertinentes.")},
   {ic:"target",h:_("Operating criteria","Critères d’exploitation"),p:_("The parameters that keep SEUs efficient.","Les paramètres qui gardent les USE efficaces.")},
   {ic:"search",h:_("Action plan results","Résultats des plans d’action"),p:_("Whether each action delivered its savings.","Si chaque action a produit ses économies.")},
   {ic:"check",h:_("Accuracy","Exactitude"),p:_("Meter calibration and how often data is read.","Étalonnage des compteurs et fréquence de relevé.")}]}]},
 {k:"num",q:_("Leaks waste 60 kW for 4,000 hours a year. Electricity costs 0.11 per kWh. What is the annual cost of the leaks?","Les fuites gaspillent 60 kW pendant 4 000 heures par an. L’électricité coûte 0,11 par kWh. Quel est le coût annuel des fuites ?"),a:26400,tol:1,
  w:_("60 × 4,000 = 240,000 kWh × 0.11 = 26,400 a year, often fixed in days with soap spray and fittings.","60 × 4 000 = 240 000 kWh × 0,11 = 26 400 par an, souvent réglés en quelques jours avec du produit moussant et des raccords.")},
 {k:"sort",q:_("Operating criterion or one-off improvement project?","Critère d’exploitation ou projet ponctuel ?"),cats:_(["Operating criterion","Improvement project"],["Critère d’exploitation","Projet d’amélioration"]),
  items:[[_("Ovens on standby when the line stops more than 20 minutes","Fours en veille si la ligne s’arrête plus de 20 minutes"),0],[_("Install heat recovery on the oven exhaust","Installer une récupération de chaleur sur les fumées des fours"),1],[_("Compressed air header pressure at 6.5 bar, not 7.5","Pression du réseau d’air à 6,5 bar, et non 7,5"),0],[_("Replace two old compressors with a variable-speed unit","Remplacer deux vieux compresseurs par un modèle à vitesse variable"),1]],
  w:_("Operating criteria are daily rules; projects need investment and go in the action plans of clause 6.2.","Les critères sont des règles quotidiennes ; les projets demandent un investissement et figurent dans les plans d’action de l’article 6.2.")}
 ]},
{id:"i50m2l2",min:10,t:_("Design, procurement and decarbonization","Conception, achats et décarbonation"),
 goals:_(["Consider energy in design","Buy on life-cycle cost","Link energy to emissions targets"],["Intégrer l’énergie à la conception","Acheter sur le coût global","Relier énergie et objectifs d’émissions"]),
 steps:[
 {k:"vis",v:"deck",h:_("The cheapest compressor","Le compresseur le moins cher"),
  slides:[
  {l:"dialog",scene:_("Purchasing review","Revue achats"),lines:[
   say(RAUL,"I picked the cheapest quote for the new compressor. It saves 9,000 up front.","J’ai pris le devis le moins cher pour le nouveau compresseur. On économise 9 000 à l’achat."),
   you("Over ten years, energy is usually most of a compressor’s cost. Clause 8.3 asks us to evaluate energy performance when we buy equipment that affects SEUs.","Sur dix ans, l’énergie fait en général l’essentiel du coût d’un compresseur. L’article 8.3 nous demande d’évaluer la performance énergétique quand on achète un équipement qui influe sur les USE.")]},
  {l:"compare",neutral:true,h:_("Ten-year cost of two compressors","Coût sur dix ans de deux compresseurs"),
   left:{h:_("Cheap fixed-speed","Vitesse fixe, bon marché"),items:_(["Price 31,000","Energy 210,000 kWh a year","Ten-year energy 231,000 at 0.11"],["Prix 31 000","Énergie 210 000 kWh par an","Énergie sur dix ans 231 000 à 0,11"])},
   right:{h:_("Variable-speed","Vitesse variable"),items:_(["Price 40,000","Energy 160,000 kWh a year","Ten-year energy 176,000 at 0.11"],["Prix 40 000","Énergie 160 000 kWh par an","Énergie sur dix ans 176 000 à 0,11"])}},
  {l:"big",kick:_("A newer companion standard","Une norme complémentaire récente"),big:_("ISO 50100:2026, published in March 2026, sets requirements for reducing energy-related greenhouse gas emissions.","L’ISO 50100:2026, publiée en mars 2026, fixe des exigences pour réduire les émissions de gaz à effet de serre liées à l’énergie."),sub:_("ISO 50001 improves energy performance; emissions also depend on the energy mix, such as switching oven gas to heat pumps or buying renewable power.","L’ISO 50001 améliore la performance énergétique ; les émissions dépendent aussi du mix, par exemple passer du gaz aux pompes à chaleur ou acheter de l’électricité renouvelable.")}]},
 {k:"num",q:_("Using the figures shown, how much cheaper over ten years is the variable-speed compressor, price plus energy?","Avec les chiffres présentés, de combien le compresseur à vitesse variable est-il moins cher sur dix ans, prix plus énergie ?"),a:46000,tol:1,
  w:_("Cheap: 31,000 + 231,000 = 262,000. Variable: 40,000 + 176,000 = 216,000. Difference 46,000.","Bon marché : 31 000 + 231 000 = 262 000. Vitesse variable : 40 000 + 176 000 = 216 000. Écart 46 000.")},
 {k:"mcq",q:_("Cordova cuts gas use 10% but its electricity comes from a coal-heavy grid. What does that show?","Cordova réduit son gaz de 10 % mais son électricité vient d’un réseau très charbonné. Que montre cet exemple ?"),
  o:_(["Energy savings and emission cuts are related but distinct","Energy performance and emissions are identical","Grid electricity has no emissions at all","ISO 50001 forbids the use of grid power"],["Économies d’énergie et baisse d’émissions sont liées mais distinctes","Performance énergétique et émissions sont identiques","L’électricité du réseau n’émet rien","L’ISO 50001 interdit le réseau électrique"]),a:0,
  w:_("Efficiency lowers both, but fuel switching and supply choices change emissions per kWh.","L’efficacité réduit les deux, mais le changement de combustible et les choix d’approvisionnement modifient les émissions par kWh.")}
 ]}
],
quiz:[
 {q:_("Compressors running at a closed plant point to…","Des compresseurs qui tournent usine fermée signalent…"),o:_(["Air leaks","High production","A new baseline","Good operating criteria"],["Des fuites d’air","Une forte production","Une nouvelle référence","De bons critères d’exploitation"]),a:0,w:_("Weekend load.","Charge du week-end.")},
 {q:_("Clause 6.6 requires…","L’article 6.6 exige…"),o:_(["An energy data collection plan","A renewable energy target","Monthly external audits","A carbon offset policy"],["Un plan de collecte des données énergétiques","Un objectif d’énergie renouvelable","Des audits externes mensuels","Une politique de compensation"]),a:0,w:_("SEUs, variables, criteria.","USE, variables, critères.")},
 {q:_("Buying equipment that affects SEUs should consider…","L’achat d’équipements influant sur les USE doit considérer…"),o:_(["Energy performance over its life","The lowest purchase price only","The supplier’s logo","Delivery speed alone"],["La performance énergétique sur la durée","Le prix d’achat le plus bas seulement","Le logo du fournisseur","Le délai de livraison seul"]),a:0,w:_("Clause 8.3.","Article 8.3.")},
 {q:_("ISO 50100:2026 deals with…","L’ISO 50100:2026 traite de…"),o:_(["Energy-related GHG reduction","Product carbon footprints","Quality management","Occupational safety"],["La réduction des GES liés à l’énergie","L’empreinte carbone des produits","Le management de la qualité","La sécurité au travail"]),a:0,w:_("Published March 2026.","Publiée en mars 2026.")}
]};

M[2]={id:"i50m3",t:_("Proving improvement","Prouver l’amélioration"),
lessons:[
{id:"i50m3l1",min:10,t:_("Measurement and verification","Mesure et vérification"),
 goals:_(["Verify savings credibly","Avoid double counting","Report to management review"],["Vérifier les économies de façon crédible","Éviter le double comptage","Rendre compte en revue de direction"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four teams, one saving","Quatre équipes, une économie"),
  slides:[
  {l:"dialog",scene:_("Management review","Revue de direction"),lines:[
   say(DIEGO,"Maintenance claims 40,000 kWh from leaks, production claims 30,000 from standby rules, and purchasing 50,000 from the new compressor. That’s 120,000.","La maintenance revendique 40 000 kWh pour les fuites, la production 30 000 pour la veille, les achats 50 000 pour le compresseur. Ça fait 120 000."),
   say(HECTOR,"But the compressor meter only shows 85,000 less than the baseline predicts.","Mais le compteur des compresseurs ne montre que 85 000 de moins que la référence."),
   you("Then 85,000 is our verified saving. The claims overlap: a smaller compressor saves less on leaks that are already fixed.","Alors 85 000 est notre économie vérifiée. Les revendications se chevauchent : un compresseur plus petit économise moins sur des fuites déjà réparées.")]},
  {l:"flow",h:_("A credible M&V approach","Une démarche de M&V crédible"),steps:[
   {h:_("Baseline model","Modèle de référence"),p:_("Before the actions, with relevant variables.","Avant les actions, avec variables pertinentes.")},
   {h:_("Measurement boundary","Périmètre de mesure"),p:_("The meter that covers the actions.","Le compteur qui couvre les actions.")},
   {h:_("Adjusted baseline","Référence ajustée"),p:_("Predicted use at today’s conditions.","Consommation prévue aux conditions actuelles.")},
   {h:_("Verified saving","Économie vérifiée"),p:_("Adjusted baseline minus actual, for the whole boundary.","Référence ajustée moins réel, sur tout le périmètre.")}]}]},
 {k:"mcq",q:_("Why is the sum of individual claims not the verified saving?","Pourquoi la somme des revendications n’est-elle pas l’économie vérifiée ?"),
  o:_(["Actions interact, so savings overlap","Meters always overstate savings","Only purchasing savings can count","Claims must be divided by four"],["Les actions interagissent, les économies se chevauchent","Les compteurs surestiment toujours","Seules les économies d’achat comptent","Il faut diviser les revendications par quatre"]),a:0,
  w:_("Measure at the boundary that contains all the actions.","Mesurer sur le périmètre qui englobe toutes les actions.")},
 {k:"multi",q:_("What must management review consider under clause 9.3 of ISO 50001?","Que doit examiner la revue de direction selon l’article 9.3 de l’ISO 50001 ?"),
  o:_(["Energy performance and EnPIs","Whether objectives and targets were met","Results of the energy review","The staff canteen menu"],["La performance énergétique et les IPÉ","L’atteinte des objectifs et cibles","Les résultats de la revue énergétique","Le menu de la cantine"]),a:[0,1,2],
  w:_("Energy-specific inputs sit alongside the common ones.","Des éléments propres à l’énergie s’ajoutent aux éléments communs.")}
 ]},
{id:"i50m3l2",min:10,t:_("The certification audit","L’audit de certification"),
 goals:_(["Show improved energy performance","Handle a baseline challenge","Grade findings"],["Démontrer l’amélioration de la performance","Répondre à une contestation de la référence","Classer les constats"]),
 steps:[
 {k:"vis",v:"deck",h:_("Lena checks the numbers","Lena vérifie les chiffres"),
  slides:[
  {l:"dialog",scene:_("Stage 2 audit","Audit d’étape 2"),lines:[
   say(LENA,"Your baseline year is 2023. The paint line was rebuilt in 2025. Is the baseline still valid?","Votre année de référence est 2023. La ligne de peinture a été reconstruite en 2025. La référence est-elle encore valable ?"),
   you("No, so we revised it in January using six months of data after the rebuild. The revision and reasons are recorded.","Non, nous l’avons donc révisée en janvier avec six mois de données après la reconstruction. La révision et ses raisons sont enregistrées."),
   say(LENA,"Good. But the oven EnPI uses parts per day, and your operators say part sizes doubled for the new truck model.","Bien. Mais l’IPÉ des fours utilise les pièces par jour, et vos opérateurs disent que la taille des pièces a doublé avec le nouveau modèle de camion.")]}]},
 {k:"mcq",q:_("Part sizes doubled. What is the best fix for the oven EnPI?","La taille des pièces a doublé. Quelle est la meilleure correction pour l’IPÉ des fours ?"),
  o:_(["Use painted surface area as the variable","Keep parts per day, it is simplest","Drop the oven EnPI from the system","Use the number of shifts instead"],["Prendre la surface peinte comme variable","Garder les pièces par jour, c’est plus simple","Retirer l’IPÉ des fours du système","Utiliser le nombre de postes à la place"]),a:0,
  w:_("The relevant variable must reflect what actually drives oven energy.","La variable pertinente doit refléter ce qui fait vraiment varier l’énergie des fours.")},
 {k:"sort",q:_("Grade the findings.","Classez les constats."),cats:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration"]),
  items:[[_("No evidence of any energy performance improvement in three years","Aucune preuve d’amélioration de la performance en trois ans"),0],[_("One sub-meter’s calibration is two months overdue","L’étalonnage d’un sous-compteur a deux mois de retard"),1],[_("Operators could see live oven energy on a screen","Les opérateurs pourraient voir l’énergie des fours en direct"),2],[_("The oven EnPI variable no longer fits the product mix","La variable de l’IPÉ des fours ne correspond plus aux produits"),1]],
  w:_("Failing to demonstrate improvement goes to the heart of ISO 50001 and is usually major.","Ne pas démontrer d’amélioration touche au cœur de l’ISO 50001 et est en général majeur.")}
 ]}
],
quiz:[
 {q:_("Verified savings are measured…","Les économies vérifiées se mesurent…"),o:_(["At a boundary covering all actions","By adding each team’s claims","From supplier brochures","Only on the main bill"],["Sur un périmètre couvrant toutes les actions","En additionnant les revendications","D’après les brochures fournisseurs","Seulement sur la facture"]),a:0,w:_("Avoid double counting.","Éviter le double comptage.")},
 {q:_("A rebuilt paint line usually means…","Une ligne de peinture reconstruite implique en général…"),o:_(["Revising the baseline","Keeping the old baseline","Dropping the EnPI","Stopping the audit"],["Réviser la référence","Garder l’ancienne référence","Supprimer l’IPÉ","Arrêter l’audit"]),a:0,w:_("Clause 6.5.","Article 6.5.")},
 {q:_("No improvement shown in three years is…","Aucune amélioration en trois ans, c’est…"),o:_(["Usually a major finding","A minor finding","An improvement idea","Not relevant"],["En général un constat majeur","Un constat mineur","Une piste d’amélioration","Sans importance"]),a:0,w:_("Core requirement.","Exigence centrale.")},
 {q:_("When product sizes change, the oven variable should…","Quand la taille des produits change, la variable des fours doit…"),o:_(["Reflect the real energy driver","Stay exactly the same","Be removed entirely","Switch to shifts"],["Refléter le vrai facteur","Rester exactement la même","Être supprimée","Passer aux postes"]),a:0,w:_("E.g. surface area.","Par ex. la surface.")}
]};

const EX=[
{q:_("What sets ISO 50001 apart from most management system standards?","Qu’est-ce qui distingue l’ISO 50001 de la plupart des normes de système de management ?"),o:_(["It requires demonstrated performance improvement","It does not follow the Harmonized Structure","It applies only to power generation plants","It cannot be used for certification"],["Elle exige une amélioration démontrée de la performance","Elle ne suit pas la structure harmonisée","Elle ne vise que les centrales de production","Elle ne peut pas servir à la certification"]),a:0,w:_("Energy performance.","Performance énergétique.")},
{q:_("Which ISO 50001 edition is in force in December 2026?","Quelle édition de l’ISO 50001 est en vigueur en décembre 2026 ?"),o:_(["2018, with the 2024 climate amendment","2026, published in March this year","2011, the original first edition","2027, published ahead of schedule"],["2018, avec l’amendement climat de 2024","2026, publiée en mars de cette année","2011, la toute première édition","2027, publiée en avance"]),a:0,w:_("Revision proposed Sept 2026.","Révision proposée en sept. 2026.")},
{q:_("What does the energy review identify?","Qu’identifie la revue énergétique ?"),o:_(["Significant energy uses","Relevant variables","Improvement opportunities","Staff salaries"],["Les usages énergétiques significatifs","Les variables pertinentes","Les opportunités d’amélioration","Les salaires"]),a:[0,1,2],w:_("Clause 6.3.","Article 6.3.")},
{q:_("At Cordova, which use is the largest SEU?","Chez Cordova, quel est le plus gros USE ?"),o:_(["Paint curing ovens","Office lighting","Coffee machines","Car park lights"],["Les fours de cuisson peinture","L’éclairage des bureaux","Les machines à café","L’éclairage du parking"]),a:0,w:_("41% of energy.","41 % de l’énergie.")},
{q:_("What is a relevant variable?","Qu’est-ce qu’une variable pertinente ?"),o:_(["A factor that drives energy use","A fixed feature of a building","The price of electricity","The name of a meter"],["Un facteur qui fait varier la consommation","Une caractéristique fixe du bâtiment","Le prix de l’électricité","Le nom d’un compteur"]),a:0,w:_("E.g. production, weather.","Par ex. production, météo.")},
{q:_("Gas fell 9% while output fell 15%. What can you conclude?","Le gaz a baissé de 9 % et la production de 15 %. Que conclure ?"),o:_(["Performance per part may have worsened","Performance improved by 9%","Performance improved by 15%","Nothing can be said at all"],["La performance par pièce a pu se dégrader","La performance s’est améliorée de 9 %","La performance s’est améliorée de 15 %","On ne peut rien dire"]),a:0,w:_("Normalize.","Normaliser.")},
{q:_("Baseline 90,000 + 1.8 × parts. 100,000 parts and 255,000 kWh actual. Saving?","Référence 90 000 + 1,8 × pièces. 100 000 pièces et 255 000 kWh réels. Économie ?"),o:_(["15,000 kWh","25,000 kWh","−15,000 kWh","90,000 kWh"],["15 000 kWh","25 000 kWh","−15 000 kWh","90 000 kWh"]),a:0,w:_("270,000 − 255,000.","270 000 − 255 000.")},
{q:_("A regression-based EnPI separates…","Un IPÉ fondé sur une régression sépare…"),o:_(["Fixed base load from variable use","Gas from electricity bills","Day shifts from night shifts","Imports from exports"],["La charge fixe de la part variable","Les factures de gaz et d’électricité","Les postes de jour et de nuit","Importations et exportations"]),a:0,w:_("Intercept and slope.","Ordonnée et pente.")},
{q:_("When should the energy baseline be revised?","Quand réviser la situation de référence ?"),o:_(["When EnPIs no longer reflect performance","Every month as a matter of routine","Whenever results look disappointing","Never, once it has been set"],["Quand les IPÉ ne reflètent plus la performance","Chaque mois, par simple routine","Dès que les résultats paraissent décevants","Jamais, une fois qu’elle est fixée"]),a:0,w:_("Clause 6.5.","Article 6.5.")},
{q:_("Compressors at 35% load in a closed plant indicate…","Des compresseurs à 35 % de charge usine fermée indiquent…"),o:_(["Leaks in the air system","Strong weekend demand","An accurate baseline","Efficient operation"],["Des fuites du réseau d’air","Une forte demande le week-end","Une référence exacte","Un fonctionnement efficace"]),a:0,w:_("Classic waste.","Perte classique.")},
{q:_("Leaks of 60 kW for 4,000 hours at 0.11 per kWh cost…","Des fuites de 60 kW pendant 4 000 heures à 0,11 par kWh coûtent…"),o:_(["26,400 a year","2,640 a year","240,000 a year","6,600 a year"],["26 400 par an","2 640 par an","240 000 par an","6 600 par an"]),a:0,w:_("240,000 kWh × 0.11.","240 000 kWh × 0,11.")},
{q:_("Which item is an operating criterion?","Lequel est un critère d’exploitation ?"),o:_(["Air pressure set at 6.5 bar","Buying a new compressor","Installing heat recovery","Rebuilding the paint line"],["Pression d’air fixée à 6,5 bar","Acheter un compresseur neuf","Installer une récupération de chaleur","Reconstruire la ligne de peinture"]),a:0,w:_("A daily rule.","Une règle quotidienne.")},
{q:_("What does the energy data collection plan include?","Que comprend le plan de collecte des données énergétiques ?"),o:_(["SEU consumption and variables","Operating criteria","Action plan results","Competitors’ energy bills"],["Consommation et variables des USE","Les critères d’exploitation","Les résultats des plans d’action","Les factures des concurrents"]),a:[0,1,2],w:_("Clause 6.6.","Article 6.6.")},
{q:_("Clause 8.3 asks organizations buying equipment that affects SEUs to…","L’article 8.3 demande, à l’achat d’équipements influant sur les USE, de…"),o:_(["Evaluate energy performance","Pick the cheapest quote","Buy only local products","Lease instead of buying"],["Évaluer la performance énergétique","Choisir le devis le moins cher","N’acheter que local","Louer plutôt qu’acheter"]),a:0,w:_("Life-cycle view.","Vision en coût global.")},
{q:_("The two compressors differ over ten years, price plus energy, by…","Les deux compresseurs diffèrent sur dix ans, prix plus énergie, de…"),o:_(["46,000","9,000","55,000","176,000"],["46 000","9 000","55 000","176 000"]),a:0,w:_("262,000 − 216,000.","262 000 − 216 000.")},
{q:_("What does ISO 50100:2026 cover?","Que couvre l’ISO 50100:2026 ?"),o:_(["Reducing energy-related GHG emissions","Energy audits of buildings","Product carbon labels","Renewable energy certificates"],["La réduction des émissions de GES liées à l’énergie","Les audits énergétiques des bâtiments","Les étiquettes carbone des produits","Les certificats d’énergie renouvelable"]),a:0,w:_("Published March 2026.","Publiée en mars 2026.")},
{q:_("Why do individual saving claims often exceed the verified saving?","Pourquoi les revendications individuelles dépassent-elles souvent l’économie vérifiée ?"),o:_(["Actions overlap and interact","Meters are always wrong","Teams are dishonest","Baselines are illegal"],["Les actions se chevauchent","Les compteurs se trompent toujours","Les équipes mentent","Les références sont illégales"]),a:0,w:_("Measure the boundary.","Mesurer le périmètre.")},
{q:_("A verified saving equals…","Une économie vérifiée égale…"),o:_(["Adjusted baseline minus actual use","Last year’s bill minus this year’s","The sum of all claims","The supplier’s estimate"],["Référence ajustée moins consommation réelle","Facture de l’an passé moins celle-ci","La somme des revendications","L’estimation du fournisseur"]),a:0,w:_("Same conditions.","Mêmes conditions.")},
{q:_("Part sizes doubled. Which oven variable fits best?","La taille des pièces a doublé. Quelle variable convient aux fours ?"),o:_(["Painted surface area","Parts per day","Number of shifts","Outdoor temperature"],["La surface peinte","Les pièces par jour","Le nombre de postes","La température extérieure"]),a:0,w:_("Real driver.","Vrai facteur.")},
{q:_("No energy performance improvement in three years is graded…","Aucune amélioration de la performance en trois ans se classe…"),o:_(["Usually major","Always minor","An opportunity","Not a finding"],["En général majeure","Toujours mineure","Une piste","Pas un constat"]),a:0,w:_("Core requirement.","Exigence centrale.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i50={id:"i50",label:_("ISO TRACK · ISO 50001","PARCOURS ISO · ISO 50001"),
 t:_("ISO 50001 Energy Management","Le management de l’énergie ISO 50001"),
 d:_("ISO 50001:2018 in practice: the energy review and significant energy uses, relevant variables, baselines and regression-based EnPIs, operating criteria and the data collection plan, compressed air leaks, life-cycle procurement, the link to ISO 50100:2026 and decarbonization, measurement and verification, and the certification audit.","L’ISO 50001:2018 en pratique : revue énergétique et usages significatifs, variables pertinentes, situations de référence et IPÉ par régression, critères d’exploitation et plan de collecte, fuites d’air comprimé, achats en coût global, lien avec l’ISO 50100:2026 et la décarbonation, mesure et vérification, et audit de certification."),
 case:{icon:"⚡",name:"Cordova Components",h:_("Energy bills up 38% in two years","Des factures d’énergie en hausse de 38 % en deux ans"),p:_("You find where Cordova’s energy goes, normalize a misleading saving, catch weekend air leaks, make the case for a better compressor and defend the baseline in front of the auditor.","Vous trouvez où part l’énergie de Cordova, normalisez une économie trompeuse, repérez des fuites d’air le week-end, défendez un meilleur compresseur et justifiez la référence devant l’auditrice.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 50001 certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO 50001 ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i50=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i50");
})();
