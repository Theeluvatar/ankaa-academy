/* ISO track: carbon standards ISO 14064-1, 14064-3, 14067 and 14068-1. Dec 2026.
   Case: Cordova Components (Monterrey, Mexico) is asked for a verified GHG inventory, a product carbon footprint and wants a carbon neutrality claim.
   Independent training; not affiliated with ISO or any certification or verification body. */
(function(){
const _=(en,fr)=>({en,fr});
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const KAI={name:_("Kai Lindqvist","Kai Lindqvist"),role:_("GHG verifier","Vérificateur GES"),c:"#4A5BA8"};
const MARTA={name:_("Marta Klein","Marta Klein"),role:_("Customer sustainability buyer","Acheteuse durabilité chez le client"),c:"#A8576A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"icm1",t:_("The organization’s inventory: ISO 14064-1","L’inventaire de l’organisation : ISO 14064-1"),
lessons:[
{id:"icm1l1",min:11,t:_("Boundaries and categories","Périmètres et catégories"),
 goals:_(["Set organizational and reporting boundaries","Sort emissions into the six ISO 14064-1 categories","Map them to GHG Protocol scopes"],["Fixer les périmètres organisationnel et de déclaration","Classer les émissions dans les six catégories de l’ISO 14064-1","Les relier aux scopes du GHG Protocol"]),
 steps:[
 {k:"vis",v:"deck",h:_("The family of carbon standards","La famille des normes carbone"),
  intro:_("Cordova’s European customer now asks every supplier for a verified greenhouse gas inventory and, for key parts, a product carbon footprint. Diego also wants to call the plant “carbon neutral”.","Le client européen de Cordova demande désormais à chaque fournisseur un inventaire de gaz à effet de serre vérifié et, pour les pièces clés, une empreinte carbone produit. Diego veut aussi déclarer l’usine « neutre en carbone »."),
  slides:[
  {l:"flow",h:_("Four standards, four questions","Quatre normes, quatre questions"),steps:[
   {h:_("ISO 14064-1:2018","ISO 14064-1:2018"),p:_("How much does the organization emit and remove?","Combien l’organisation émet-elle et absorbe-t-elle ?")},
   {h:_("ISO 14064-3:2019","ISO 14064-3:2019"),p:_("Is the GHG statement verified by an independent body?","La déclaration GES est-elle vérifiée par un organisme indépendant ?")},
   {h:_("ISO 14067:2018","ISO 14067:2018"),p:_("What is the carbon footprint of one product?","Quelle est l’empreinte carbone d’un produit ?")},
   {h:_("ISO 14068-1:2023","ISO 14068-1:2023"),p:_("When can an organization or product claim carbon neutrality?","Quand une organisation ou un produit peut-il revendiquer la neutralité carbone ?")}]},
  {l:"bars",h:_("Cordova’s first inventory (tCO₂e)","Le premier inventaire de Cordova (tCO₂e)"),rows:[
   {lab:_("Category 1: direct (gas furnaces, forklifts, refrigerants)","Catégorie 1 : directes (fours à gaz, chariots, fluides frigorigènes)"),v:8,val:_("2,400","2 400")},
   {lab:_("Category 2: imported electricity","Catégorie 2 : électricité importée"),v:22,val:_("6,800","6 800")},
   {lab:_("Category 3: transport","Catégorie 3 : transport"),v:10,val:_("3,100","3 100")},
   {lab:_("Category 4: purchased steel and other goods","Catégorie 4 : acier et autres biens achetés"),v:100,val:_("31,000","31 000")}],
   note:_("Categories 5 (use of sold products) and 6 (other sources) were assessed and judged not significant for this first year.","Les catégories 5 (utilisation des produits vendus) et 6 (autres sources) ont été évaluées et jugées non significatives pour cette première année.")}]},
 {k:"match",q:_("Match each ISO 14064-1 category to the usual GHG Protocol scope.","Associez chaque catégorie de l’ISO 14064-1 au scope habituel du GHG Protocol."),
  pairs:_([["Category 1: direct emissions","Scope 1"],["Category 2: indirect emissions from imported energy","Scope 2"],["Category 3: transport","Scope 3"],["Category 4: products used by the organization","Scope 3"]],[["Catégorie 1 : émissions directes","Scope 1"],["Catégorie 2 : émissions indirectes de l’énergie importée","Scope 2"],["Catégorie 3 : transport","Scope 3"],["Catégorie 4 : produits utilisés par l’organisation","Scope 3"]]),
  w:_("ISO 14064-1 splits indirect emissions into categories 2 to 6. Both frameworks can be reported side by side.","L’ISO 14064-1 répartit les émissions indirectes en catégories 2 à 6. Les deux cadres peuvent être publiés côte à côte.")},
 {k:"num",q:_("Using the bars above, what is Cordova’s total for categories 1 to 4, in tCO₂e?","D’après les barres ci-dessus, quel est le total de Cordova pour les catégories 1 à 4, en tCO₂e ?"),
  a:43300,tol:0,unit:_("tCO₂e","tCO₂e"),h:_("2,400 + 6,800 + 3,100 + 31,000.","2 400 + 6 800 + 3 100 + 31 000."),
  w:_("43,300 tCO₂e, of which purchased steel is about 72%. The biggest lever is upstream, with suppliers.","43 300 tCO₂e, dont environ 72 % pour l’acier acheté. Le plus gros levier est en amont, chez les fournisseurs.")},
 {k:"mcq",q:_("Cordova owns 60% of a heat-treatment joint venture. Under the control approach, when are its emissions included?","Cordova détient 60 % d’une coentreprise de traitement thermique. Selon l’approche par le contrôle, quand ses émissions sont-elles incluses ?"),
  o:_(["In full, if Cordova has control","At 60% in every case","Never, it is a separate company","Only if the partner agrees"],["En totalité, si Cordova a le contrôle","À 60 % dans tous les cas","Jamais, c’est une autre société","Seulement si l’associé est d’accord"]),a:0,
  w:_("ISO 14064-1 allows a control approach (100% of what you control) or an equity share approach (60% here). The choice must be stated and applied consistently.","L’ISO 14064-1 admet l’approche par le contrôle (100 % de ce que l’on contrôle) ou par la part de capital (60 % ici). Le choix doit être indiqué et appliqué de façon cohérente.")}
 ]},
{id:"icm1l2",min:9,t:_("Verification with ISO 14064-3","La vérification avec l’ISO 14064-3"),
 goals:_(["Explain what a verifier does","Tell limited from reasonable assurance","Understand materiality in verification"],["Expliquer ce que fait un vérificateur","Distinguer assurance limitée et raisonnable","Comprendre la matérialité en vérification"]),
 steps:[
 {k:"vis",v:"deck",h:_("An independent check of the numbers","Un contrôle indépendant des chiffres"),
  slides:[
  {l:"dialog",scene:_("Verification visit, finance office","Visite de vérification, bureau financier"),lines:[
   say(KAI,"Your electricity figure uses an emission factor from 2019. Why not the latest national grid factor?","Votre chiffre d’électricité utilise un facteur d’émission de 2019. Pourquoi pas le dernier facteur du réseau national ?"),
   say(SOFIA,"We copied last year’s spreadsheet.","Nous avons recopié le tableur de l’an dernier."),
   say(KAI,"Then I need you to recalculate. The difference may be material.","Alors il faut recalculer. L’écart peut être significatif.")]},
  {l:"compare",neutral:true,h:_("Levels of assurance","Niveaux d’assurance"),
   left:{h:_("Limited","Limitée"),items:_(["Fewer procedures","“Nothing has come to our attention…”","Common for first verifications"],["Moins de procédures","« Rien n’a été porté à notre attention… »","Courante pour une première vérification"])},
   right:{h:_("Reasonable","Raisonnable"),items:_(["More testing of data","“In our opinion, the statement is…”","Expected by some regulators and buyers"],["Plus de tests sur les données","« À notre avis, la déclaration est… »","Attendue par certains régulateurs et acheteurs"])}}]},
 {k:"num",q:_("Electricity use is 16,190 MWh. The old factor was 0.42 tCO₂e/MWh; the new one is 0.44. By how many tCO₂e does category 2 rise?","La consommation d’électricité est de 16 190 MWh. L’ancien facteur était de 0,42 tCO₂e/MWh ; le nouveau, 0,44. De combien de tCO₂e la catégorie 2 augmente-t-elle ?"),
  a:323.8,tol:0.5,unit:_("tCO₂e","tCO₂e"),h:_("16,190 × 0.02.","16 190 × 0,02."),
  w:_("About 324 tCO₂e, under 1% of the total. Verifiers often use a materiality threshold such as 5%, but they still expect current factors.","Environ 324 tCO₂e, moins de 1 % du total. Les vérificateurs retiennent souvent un seuil de matérialité comme 5 %, mais attendent tout de même des facteurs à jour.")},
 {k:"mcq",q:_("Who should verify Cordova’s GHG statement?","Qui doit vérifier la déclaration GES de Cordova ?"),
  o:_(["An independent, competent verifier","Sofía, who prepared it","The plant manager","The customer’s sales team"],["Un vérificateur indépendant et compétent","Sofía, qui l’a préparée","Le directeur d’usine","L’équipe commerciale du client"]),a:0,
  w:_("Verification bodies are typically accredited to ISO 14065 and work to ISO 14064-3.","Les organismes de vérification sont en général accrédités selon l’ISO 14065 et travaillent selon l’ISO 14064-3.")}
 ]}
],
quiz:[
 {q:_("Organizational GHG inventories follow…","Les inventaires GES des organisations suivent…"),o:_(["ISO 14064-1","ISO 14067","ISO 14068-1","ISO 9001"],["L’ISO 14064-1","L’ISO 14067","L’ISO 14068-1","L’ISO 9001"]),a:0,w:_("2018 edition.","Édition 2018.")},
 {q:_("Imported electricity is category…","L’électricité importée relève de la catégorie…"),o:_(["2","1","4","6"],["2","1","4","6"]),a:0,w:_("Scope 2 in the GHG Protocol.","Scope 2 du GHG Protocol.")},
 {q:_("Verification of GHG statements follows…","La vérification des déclarations GES suit…"),o:_(["ISO 14064-3","ISO 14064-2","ISO 19011 only","ISO 26000"],["L’ISO 14064-3","L’ISO 14064-2","La seule ISO 19011","L’ISO 26000"]),a:0,w:_("2019 edition.","Édition 2019.")},
 {q:_("“In our opinion, the statement is fairly stated” is…","« À notre avis, la déclaration est sincère » relève de…"),o:_(["Reasonable assurance","Limited assurance","No assurance","A policy"],["L’assurance raisonnable","L’assurance limitée","L’absence d’assurance","Une politique"]),a:0,w:_("Positive wording.","Formulation positive.")}
]};

M[1]={id:"icm2",t:_("Product carbon footprint: ISO 14067","Empreinte carbone produit : ISO 14067"),
lessons:[
{id:"icm2l1",min:11,t:_("The footprint of one valve","L’empreinte d’une vanne"),
 goals:_(["Define the functional or declared unit","Choose system boundaries","Calculate a simple cradle-to-gate footprint"],["Définir l’unité fonctionnelle ou déclarée","Choisir les frontières du système","Calculer une empreinte simple du berceau à la porte"]),
 steps:[
 {k:"vis",v:"deck",h:_("From tonnes of a plant to kilograms of a part","Des tonnes d’une usine aux kilos d’une pièce"),
  slides:[
  {l:"dialog",scene:_("Video call with the customer","Visio avec le client"),lines:[
   say(MARTA,"We need the carbon footprint of your 4-inch gate valve, cradle to gate, to ISO 14067.","Il nous faut l’empreinte carbone de votre vanne à opercule 4 pouces, du berceau à la porte, selon l’ISO 14067."),
   you("So from steel production up to the valve leaving our gate, for one valve, with the data sources documented.","Donc de la production de l’acier jusqu’à la sortie de la vanne de notre usine, pour une vanne, avec les sources de données documentées."),
   say(MARTA,"Exactly. And tell us which data are primary and which come from databases.","Exactement. Et précisez quelles données sont primaires et lesquelles viennent de bases de données.")]},
  {l:"flow",h:_("Key choices in ISO 14067","Les choix clés de l’ISO 14067"),steps:[
   {h:_("Unit","Unité"),p:_("Declared unit: one 4-inch gate valve. A functional unit would describe its service, such as 25 years of flow control.","Unité déclarée : une vanne 4 pouces. Une unité fonctionnelle décrirait le service rendu, comme 25 ans de régulation.")},
   {h:_("System boundary","Frontière du système"),p:_("Cradle to gate: materials, processing, transport to Cordova, manufacturing.","Du berceau à la porte : matières, transformation, transport vers Cordova, fabrication.")},
   {h:_("Data","Données"),p:_("Primary data from Cordova and suppliers where possible; secondary data from databases elsewhere.","Données primaires de Cordova et des fournisseurs si possible ; données secondaires de bases ailleurs.")}]}]},
 {k:"num",q:_("One valve uses 18 kg of steel at 2.1 kgCO₂e/kg, 12 kWh of electricity at 0.42 kgCO₂e/kWh, paint at 1.2 kgCO₂e and inbound transport at 2.0 kgCO₂e. What is the cradle-to-gate footprint, in kgCO₂e?","Une vanne utilise 18 kg d’acier à 2,1 kgCO₂e/kg, 12 kWh d’électricité à 0,42 kgCO₂e/kWh, de la peinture pour 1,2 kgCO₂e et un transport amont de 2,0 kgCO₂e. Quelle est l’empreinte du berceau à la porte, en kgCO₂e ?"),
  a:46.04,tol:0.05,unit:_("kgCO₂e","kgCO₂e"),h:_("37.8 + 5.04 + 1.2 + 2.0.","37,8 + 5,04 + 1,2 + 2,0."),
  w:_("About 46 kgCO₂e, 82% from steel. Switching to steel made in electric arc furnaces with recycled scrap could cut it sharply.","Environ 46 kgCO₂e, dont 82 % pour l’acier. Passer à un acier de four électrique à base de ferraille recyclée pourrait le réduire fortement.")},
 {k:"sort",q:_("Primary or secondary data?","Données primaires ou secondaires ?"),cats:_(["Primary","Secondary"],["Primaires","Secondaires"]),
  items:[[_("Cordova’s metered electricity per valve","L’électricité mesurée par vanne chez Cordova"),0],[_("A database average for steel production","Une moyenne de base de données pour la production d’acier"),1],[_("The forge’s own measured gas use per body","La consommation de gaz mesurée par la forge pour chaque corps"),0],[_("A generic factor for truck transport","Un facteur générique pour le transport routier"),1]],
  w:_("Customers increasingly ask for primary data from key suppliers, especially for the biggest contributors like steel.","Les clients demandent de plus en plus des données primaires des fournisseurs clés, surtout pour les plus gros postes comme l’acier.")}
 ]}
],
quiz:[
 {q:_("Product carbon footprints follow…","Les empreintes carbone produit suivent…"),o:_(["ISO 14067","ISO 14064-1","ISO 50001","ISO 14068-1"],["L’ISO 14067","L’ISO 14064-1","L’ISO 50001","L’ISO 14068-1"]),a:0,w:_("2018 edition.","Édition 2018.")},
 {q:_("Cradle to gate stops when…","Le périmètre du berceau à la porte s’arrête…"),o:_(["The product leaves the factory","The product is used","The product is recycled","Steel is mined"],["À la sortie d’usine du produit","À l’utilisation du produit","Au recyclage du produit","À l’extraction du minerai"]),a:0,w:_("Use and end of life excluded.","Utilisation et fin de vie exclues.")},
 {q:_("A database average for steel is…","Une moyenne de base de données pour l’acier est…"),o:_(["Secondary data","Primary data","A functional unit","An offset"],["Une donnée secondaire","Une donnée primaire","Une unité fonctionnelle","Une compensation"]),a:0,w:_("Not measured by the supplier.","Non mesurée par le fournisseur.")},
 {q:_("“One 4-inch valve” is a…","« Une vanne 4 pouces » est…"),o:_(["Declared unit","Functional unit","Boundary","Category"],["Une unité déclarée","Une unité fonctionnelle","Une frontière","Une catégorie"]),a:0,w:_("A functional unit describes the service.","L’unité fonctionnelle décrit le service.")}
]};

M[2]={id:"icm3",t:_("Carbon neutrality claims: ISO 14068-1","Les allégations de neutralité carbone : ISO 14068-1"),
lessons:[
{id:"icm3l1",min:11,t:_("Reduce first, offset last","Réduire d’abord, compenser en dernier"),
 goals:_(["Apply the carbon neutrality hierarchy","Know what replaced PAS 2060","Avoid greenwashing claims"],["Appliquer la hiérarchie de la neutralité carbone","Savoir ce qui a remplacé PAS 2060","Éviter les allégations d’écoblanchiment"]),
 steps:[
 {k:"vis",v:"deck",h:_("What it takes to say “carbon neutral”","Ce qu’il faut pour dire « neutre en carbone »"),
  slides:[
  {l:"dialog",scene:_("Plant manager’s office","Bureau du directeur d’usine"),lines:[
   say(DIEGO,"If we buy 43,300 tonnes of cheap credits, we are carbon neutral this year, right?","Si on achète 43 300 tonnes de crédits bon marché, on est neutre en carbone cette année, non ?"),
   you("Not under ISO 14068-1. Reductions come first, we need a long-term management plan, and a first claim cannot rest entirely on offsets.","Pas selon l’ISO 14068-1. Les réductions passent d’abord, il faut un plan de management de long terme, et une première allégation ne peut pas reposer entièrement sur la compensation."),
   say(SOFIA,"And in Europe, generic “carbon neutral” claims based on offsets face new restrictions. We should be very careful with wording.","Et en Europe, les allégations génériques « neutre en carbone » fondées sur la compensation sont désormais restreintes. Prudence sur la formulation.")]},
  {l:"flow",h:_("The ISO 14068-1 hierarchy","La hiérarchie de l’ISO 14068-1"),steps:[
   {h:_("Quantify","Quantifier"),p:_("Organization with ISO 14064-1, product with ISO 14067.","Organisation selon l’ISO 14064-1, produit selon l’ISO 14067.")},
   {h:_("Reduce and remove","Réduire et absorber"),p:_("Direct and indirect reductions, and more removals, take precedence.","Les réductions directes et indirectes, et l’augmentation des absorptions, priment.")},
   {h:_("Offset residual emissions","Compenser le résidu"),p:_("Only what remains, with credible credits.","Seulement ce qui reste, avec des crédits crédibles.")},
   {h:_("Plan and verify","Planifier et vérifier"),p:_("A carbon neutrality management plan with targets; verification to ISO 14064-3.","Un plan de management de la neutralité carbone avec des cibles ; vérification selon l’ISO 14064-3.")}]},
  {l:"big",kick:_("PAS 2060 is gone","PAS 2060 n’existe plus"),big:_("ISO 14068-1, published in November 2023, replaced the British PAS 2060, which BSI withdrew on 30 November 2025.","L’ISO 14068-1, publiée en novembre 2023, a remplacé la PAS 2060 britannique, retirée par BSI le 30 novembre 2025.")}]},
 {k:"order",q:_("Put Cordova’s path to a credible carbon neutrality claim in order.","Remettez dans l’ordre le parcours de Cordova vers une allégation crédible de neutralité carbone."),
  items:_(["Quantify emissions with ISO 14064-1","Adopt a management plan with reduction targets","Cut emissions: renewable power, scrap-based steel","Offset only residual emissions","Get the claim verified and word it precisely"],["Quantifier les émissions selon l’ISO 14064-1","Adopter un plan de management avec cibles de réduction","Réduire : électricité renouvelable, acier recyclé","Ne compenser que le résidu","Faire vérifier l’allégation et la formuler précisément"]),
  w:_("The order is the point of the standard: offsets come last, never first.","L’ordre est le cœur de la norme : la compensation vient en dernier, jamais en premier.")},
 {k:"spot",q:_("Draft claims for Cordova’s website. Tap the ones that would not hold up.","Projets d’allégations pour le site de Cordova. Touchez celles qui ne tiendraient pas."),
  sents:_(["Cordova is 100% carbon neutral thanks to tree-planting credits.","Since 2025, Cordova has cut its category 2 emissions by 40% by switching to renewable electricity.","Our valves are climate-friendly.","The cradle-to-gate footprint of our 4-inch gate valve is 46 kgCO₂e, calculated to ISO 14067."],["Cordova est 100 % neutre en carbone grâce à des crédits de plantation d’arbres.","Depuis 2025, Cordova a réduit de 40 % ses émissions de catégorie 2 en passant à l’électricité renouvelable.","Nos vannes sont bonnes pour le climat.","L’empreinte du berceau à la porte de notre vanne 4 pouces est de 46 kgCO₂e, calculée selon l’ISO 14067."]),a:[0,2],
  w:_("Offset-only neutrality and vague “climate-friendly” claims are exactly what ISO 14068-1 and new consumer protection rules target. Specific, measured claims hold up.","La neutralité fondée sur la seule compensation et les allégations vagues sont précisément visées par l’ISO 14068-1 et les nouvelles règles de protection des consommateurs. Les allégations précises et mesurées tiennent.")}
 ]},
{id:"icm3l2",min:9,t:_("What makes a carbon credit credible","Ce qui rend un crédit carbone crédible"),
 goals:_(["Judge the quality of carbon credits","Tell avoidance from removal credits","Avoid double counting"],["Juger la qualité des crédits carbone","Distinguer crédits d’évitement et d’absorption","Éviter le double comptage"]),
 steps:[
 {k:"vis",v:"deck",h:_("Not all tonnes are equal","Toutes les tonnes ne se valent pas"),
  slides:[
  {l:"icons",h:_("Quality tests for a credit","Les tests de qualité d’un crédit"),items:[
   {ic:"target",h:_("Additionality","Additionnalité"),p:_("The reduction would not have happened without the credit revenue.","La réduction n’aurait pas eu lieu sans les revenus du crédit.")},
   {ic:"clock",h:_("Permanence","Permanence"),p:_("The carbon stays out of the air; forests can burn.","Le carbone reste hors de l’atmosphère ; une forêt peut brûler.")},
   {ic:"chart",h:_("No over-crediting","Pas de surévaluation"),p:_("Conservative baselines and measurement.","Des scénarios de référence et des mesures prudents.")},
   {ic:"x",h:_("No double counting","Pas de double comptage"),p:_("Each tonne is claimed once, then retired in a registry.","Chaque tonne n’est revendiquée qu’une fois, puis retirée dans un registre.")}]}]},
 {k:"sort",q:_("Avoidance or removal credit?","Crédit d’évitement ou d’absorption ?"),cats:_(["Avoidance or reduction","Removal"],["Évitement ou réduction","Absorption"]),
  items:[[_("Protecting a forest that was going to be cleared","Protéger une forêt qui allait être défrichée"),0],[_("Direct air capture with geological storage","Captage direct dans l’air avec stockage géologique"),1],[_("Replacing diesel generators with solar","Remplacer des groupes diesel par du solaire"),0],[_("Planting trees on degraded land","Planter des arbres sur des terres dégradées"),1]],
  w:_("Removal credits take carbon out of the air; avoidance credits stop it getting there. Net zero frameworks increasingly expect removals for residual emissions.","Les crédits d’absorption retirent du carbone de l’air ; les crédits d’évitement l’empêchent d’y arriver. Les cadres net zéro attendent de plus en plus des absorptions pour le résidu.")},
 {k:"mcq",q:_("A broker offers Cordova credits already retired by another company. What is the problem?","Un courtier propose à Cordova des crédits déjà retirés par une autre entreprise. Quel est le problème ?"),
  o:_(["The same tonne would count twice","The price is far too high","The credits are too recent","Nothing wrong with that at all"],["La même tonne compterait deux fois","Le prix est beaucoup trop élevé","Les crédits sont trop récents","Aucun problème là-dedans"]),a:0,
  w:_("A retired credit has been used. Buying it again is double counting, and the claim would be false.","Un crédit retiré a déjà servi. Le racheter, c’est du double comptage, et l’allégation serait fausse.")}
 ]}
],
quiz:[
 {q:_("Carbon neutrality claims follow…","Les allégations de neutralité carbone suivent…"),o:_(["ISO 14068-1","ISO 14064-2","ISO 9001","ISO 26000"],["L’ISO 14068-1","L’ISO 14064-2","L’ISO 9001","L’ISO 26000"]),a:0,w:_("Published in 2023.","Publiée en 2023.")},
 {q:_("In ISO 14068-1, offsetting comes…","Dans l’ISO 14068-1, la compensation vient…"),o:_(["After reductions, for residuals","First, before anything","Instead of reductions","Never under any case"],["Après les réductions, pour le résidu","En premier","À la place des réductions","Jamais"]),a:0,w:_("Hierarchy.","Hiérarchie.")},
 {q:_("PAS 2060 was withdrawn on…","La PAS 2060 a été retirée le…"),o:_(["30 November 2025","30 November 2023","1 January 2027","It is still in force"],["30 novembre 2025","30 novembre 2023","1er janvier 2027","Elle est toujours en vigueur"]),a:0,w:_("Replaced by ISO 14068-1.","Remplacée par l’ISO 14068-1.")},
 {q:_("“Our valves are climate-friendly” is…","« Nos vannes sont bonnes pour le climat » est…"),o:_(["A vague claim to avoid","A precise claim","An ISO 14067 result","A verified statement"],["Une allégation vague à éviter","Une allégation précise","Un résultat ISO 14067","Une déclaration vérifiée"]),a:0,w:_("Unsubstantiated.","Non étayée.")}
]};

const EX=[
{q:_("Which standard covers organizational GHG inventories?","Quelle norme couvre les inventaires GES des organisations ?"),o:_(["ISO 14064-1","ISO 14067","ISO 14068-1","ISO 14064-3"],["ISO 14064-1","ISO 14067","ISO 14068-1","ISO 14064-3"]),a:0,w:_("2018 edition.","Édition 2018.")},
{q:_("How many categories does ISO 14064-1 use?","Combien de catégories l’ISO 14064-1 utilise-t-elle ?"),o:_(["6","3","4","10"],["6","3","4","10"]),a:0,w:_("Direct, then five indirect categories.","Directes, puis cinq catégories indirectes.")},
{q:_("Which category holds emissions from imported electricity?","Quelle catégorie contient les émissions de l’électricité importée ?"),o:_(["Category 2","Category 1","Category 4","Category 6"],["Catégorie 2","Catégorie 1","Catégorie 4","Catégorie 6"]),a:0,w:_("Scope 2 in the GHG Protocol.","Scope 2 du GHG Protocol.")},
{q:_("Which approaches can set organizational boundaries?","Quelles approches peuvent fixer le périmètre organisationnel ?"),o:_(["Control approach","Equity share approach","Approach by profit margin","Approach by headcount"],["Approche par le contrôle","Approche par la part de capital","Approche par la marge","Approche par l’effectif"]),a:[0,1],w:_("Stated and applied consistently.","Indiquée et appliquée de façon cohérente.")},
{q:_("2,400 + 6,800 + 3,100 + 31,000 tCO₂e. What is the total?","2 400 + 6 800 + 3 100 + 31 000 tCO₂e. Quel est le total ?"),o:_(["43,300","40,300","33,400","9,200"],["43 300","40 300","33 400","9 200"]),a:0,w:_("Sum of four categories.","Somme de quatre catégories.")},
{q:_("Which standard covers the verification of GHG statements?","Quelle norme couvre la vérification des déclarations GES ?"),o:_(["ISO 14064-3","ISO 14064-2","ISO 14067","ISO 9001"],["ISO 14064-3","ISO 14064-2","ISO 14067","ISO 9001"]),a:0,w:_("2019 edition.","Édition 2019.")},
{q:_("Which standard accredits GHG validation and verification bodies?","Quelle norme sert à accréditer les organismes de validation et de vérification GES ?"),o:_(["ISO 14065","ISO 14001","ISO 26000","ISO 31000"],["ISO 14065","ISO 14001","ISO 26000","ISO 31000"]),a:0,w:_("Requirements for those bodies.","Exigences pour ces organismes.")},
{q:_("What is the wording of limited assurance?","Quelle est la formulation de l’assurance limitée ?"),o:_(["“Nothing has come to our attention…”","“In our opinion, it is fair…”","“Certified carbon neutral”","“Approved by ISO”"],["« Rien n’a été porté à notre attention… »","« À notre avis, elle est sincère… »","« Certifiée neutre en carbone »","« Approuvée par l’ISO »"]),a:0,w:_("Negative wording.","Formulation négative.")},
{q:_("16,190 MWh × an increase of 0.02 tCO₂e/MWh. What is the change?","16 190 MWh × une hausse de 0,02 tCO₂e/MWh. Quelle est la variation ?"),o:_(["About 324 tCO₂e","About 32 tCO₂e","About 3,238 tCO₂e","About 810 tCO₂e"],["Environ 324 tCO₂e","Environ 32 tCO₂e","Environ 3 238 tCO₂e","Environ 810 tCO₂e"]),a:0,w:_("16,190 × 0.02.","16 190 × 0,02.")},
{q:_("Which standard covers product carbon footprints?","Quelle norme couvre l’empreinte carbone des produits ?"),o:_(["ISO 14067","ISO 14064-1","ISO 14068-1","ISO 50001"],["ISO 14067","ISO 14064-1","ISO 14068-1","ISO 50001"]),a:0,w:_("2018 edition.","Édition 2018.")},
{q:_("What does a cradle-to-gate boundary exclude?","Qu’exclut une frontière du berceau à la porte ?"),o:_(["Use and end of life","Raw materials","Manufacturing","Inbound transport"],["L’utilisation et la fin de vie","Les matières premières","La fabrication","Le transport amont"]),a:0,w:_("Stops at the factory gate.","S’arrête à la porte de l’usine.")},
{q:_("18 kg steel × 2.1 + 12 kWh × 0.42 + 1.2 + 2.0 kgCO₂e. What is the footprint?","18 kg d’acier × 2,1 + 12 kWh × 0,42 + 1,2 + 2,0 kgCO₂e. Quelle est l’empreinte ?"),o:_(["About 46 kgCO₂e","About 38 kgCO₂e","About 52 kgCO₂e","About 41 kgCO₂e"],["Environ 46 kgCO₂e","Environ 38 kgCO₂e","Environ 52 kgCO₂e","Environ 41 kgCO₂e"]),a:0,w:_("37.8 + 5.04 + 1.2 + 2.0.","37,8 + 5,04 + 1,2 + 2,0.")},
{q:_("Which are primary data?","Lesquelles sont des données primaires ?"),o:_(["Metered electricity per part","A supplier’s measured gas use","Plant-specific scrap rate","A database average for steel"],["L’électricité mesurée par pièce","Le gaz mesuré chez un fournisseur","Le taux de rebut propre à l’usine","Une moyenne de base pour l’acier"]),a:[0,1,2],w:_("Databases give secondary data.","Les bases donnent des données secondaires.")},
{q:_("“25 years of flow control” describes…","« 25 ans de régulation de débit » décrit…"),o:_(["A functional unit","A declared unit","A boundary","A category"],["Une unité fonctionnelle","Une unité déclarée","Une frontière","Une catégorie"]),a:0,w:_("The service delivered.","Le service rendu.")},
{q:_("Which standard sets requirements for carbon neutrality claims?","Quelle norme fixe les exigences des allégations de neutralité carbone ?"),o:_(["ISO 14068-1","ISO 14064-1","ISO 14067","ISO 14001"],["ISO 14068-1","ISO 14064-1","ISO 14067","ISO 14001"]),a:0,w:_("Published in November 2023.","Publiée en novembre 2023.")},
{q:_("What did ISO 14068-1 replace?","Qu’a remplacé l’ISO 14068-1 ?"),o:_(["PAS 2060","ISO 14001","The GHG Protocol","ISO 50001"],["PAS 2060","ISO 14001","Le GHG Protocol","ISO 50001"]),a:0,w:_("Withdrawn on 30 November 2025.","Retirée le 30 novembre 2025.")},
{q:_("In the ISO 14068-1 hierarchy, what takes precedence over offsetting?","Dans la hiérarchie de l’ISO 14068-1, qu’est-ce qui prime sur la compensation ?"),o:_(["Reductions and removals","Buying more credits","Marketing campaigns","Changing the base year"],["Réductions et absorptions","Acheter plus de crédits","Les campagnes marketing","Changer l’année de référence"]),a:0,w:_("Offsets for residual emissions only.","Compensation du seul résidu.")},
{q:_("Can a first carbon neutrality claim rest entirely on offsets under ISO 14068-1?","Une première allégation de neutralité peut-elle reposer entièrement sur la compensation selon l’ISO 14068-1 ?"),o:_(["No","Yes","Only for products","Only in Europe"],["Non","Oui","Seulement pour les produits","Seulement en Europe"]),a:0,w:_("Real reductions must be in place.","De vraies réductions doivent exister.")},
{q:_("What does ISO 14068-1 require besides quantification?","Qu’exige l’ISO 14068-1 en plus de la quantification ?"),o:_(["A carbon neutrality management plan","A product recall plan","A national tax declaration","A new company logo"],["Un plan de management de la neutralité","Un plan de rappel de produits","Une déclaration fiscale nationale","Un nouveau logo pour l’entreprise"]),a:0,w:_("With short- and long-term targets.","Avec des cibles de court et long terme.")},
{q:_("Which claim is best supported?","Quelle allégation est la mieux étayée ?"),o:_(["“46 kgCO₂e per valve, to ISO 14067”","“100% carbon neutral via tree credits”","“Climate-friendly valves for all”","“Green by design, always”"],["« 46 kgCO₂e par vanne, selon l’ISO 14067 »","« 100 % neutre grâce aux arbres plantés »","« Des vannes bonnes pour le climat »","« Verte dès la conception, toujours »"]),a:0,w:_("Specific and measured.","Précise et mesurée.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.ic={id:"ic",label:_("ISO TRACK · CARBON","PARCOURS ISO · CARBONE"),
 t:_("Carbon Standards: ISO 14064, 14067 and 14068","Les normes carbone : ISO 14064, 14067 et 14068"),
 d:_("The ISO carbon family in practice: organizational inventories and categories with ISO 14064-1, verification with ISO 14064-3, product footprints with ISO 14067, and credible carbon neutrality claims with ISO 14068-1, which replaced PAS 2060. Played at a parts maker facing a customer’s carbon requests.","La famille carbone de l’ISO en pratique : inventaires et catégories selon l’ISO 14064-1, vérification selon l’ISO 14064-3, empreintes produit selon l’ISO 14067, et allégations crédibles de neutralité carbone selon l’ISO 14068-1, qui a remplacé la PAS 2060. Joué chez un fabricant de pièces face aux demandes carbone d’un client."),
 case:{icon:"🌫️",name:"Cordova Components",h:_("A verified inventory, a valve footprint, and a risky claim","Un inventaire vérifié, l’empreinte d’une vanne et une allégation risquée"),p:_("You build Cordova’s first GHG inventory, calculate the footprint of a gate valve, and stop the plant manager from buying his way to “carbon neutral”.","Vous bâtissez le premier inventaire GES de Cordova, calculez l’empreinte d’une vanne et empêchez le directeur d’acheter sa « neutralité carbone ».")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO certification, verification or verifier qualification. Ankaa Partners is not affiliated with ISO or any certification or verification body.","Certificat de formation Ankaa Partners. Ce n’est ni une certification ISO, ni une vérification, ni une qualification de vérificateur. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme de certification ou de vérification."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ic=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("ic");
})();
