/* Lean Six Sigma White Belt (Nov 2026). Case: Harbourline Distribution, an e-commerce fulfilment centre near Rotterdam. */
(function(){
const _=(en,fr)=>({en,fr});
const M=[];

M[0]={id:"lwm1",t:_("Why Lean Six Sigma","Pourquoi le Lean Six Sigma"),
lessons:[
{id:"lwm1l1",min:8,t:_("Two traditions, one toolkit","Deux traditions, une boîte à outils"),
 goals:_(["Explain what Lean and Six Sigma each bring","Place both in their history","Tell a flow problem from a variation problem"],["Expliquer l’apport du Lean et du Six Sigma","Situer les deux dans leur histoire","Distinguer un problème de flux d’un problème de variabilité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Waste and variation","Gaspillage et variabilité"),
  intro:_("Harbourline Distribution runs an e-commerce fulfilment centre near Rotterdam for European retailers. It ships about 4,200 orders a day and promises same-day dispatch for orders received before 16:00. Today 18% leave late.","Harbourline Distribution exploite un centre de préparation de commandes e-commerce près de Rotterdam pour des distributeurs européens. Il expédie environ 4 200 commandes par jour et promet un départ le jour même pour toute commande reçue avant 16 h. Aujourd’hui, 18 % partent en retard."),
  slides:[
  {l:"big",kick:_("The short version","En résumé"),big:_("Lean removes waste. Six Sigma reduces variation.","Le Lean supprime le gaspillage. Le Six Sigma réduit la variabilité."),sub:_("Lean asks why work waits, moves and piles up. Six Sigma asks why results differ from one time to the next. Most real problems need both.","Le Lean demande pourquoi le travail attend, se déplace et s’accumule. Le Six Sigma demande pourquoi les résultats varient d’une fois à l’autre. La plupart des vrais problèmes demandent les deux.")},
  {l:"compare",neutral:true,h:_("Where each comes from","D’où vient chacun"),
   left:{h:_("Lean","Lean"),items:_(["Toyota Production System, built by Taiichi Ohno from the 1950s","Flow, pull and the elimination of waste","The word “lean” was coined in 1988 by John Krafcik, in an MIT study of car plants"],["Système de production Toyota, bâti par Taiichi Ohno à partir des années 1950","Flux, flux tiré et élimination du gaspillage","Le mot « lean » a été proposé en 1988 par John Krafcik, dans une étude du MIT sur les usines automobiles"])},
   right:{h:_("Six Sigma","Six Sigma"),items:_(["Motorola, 1986, led by engineer Bill Smith","Data, statistics and the DMAIC method","Made famous by General Electric under Jack Welch from 1995"],["Motorola, 1986, sous l’impulsion de l’ingénieur Bill Smith","Données, statistiques et méthode DMAIC","Rendu célèbre par General Electric sous Jack Welch à partir de 1995"])}},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Harbourline Distribution","Harbourline Distribution"),meta:_("Fulfilment centre, Rotterdam area","Centre de préparation, région de Rotterdam"),
   facts:_(["About 4,200 orders a day, two shifts, 160 staff","Promise: orders received by 16:00 leave the same day","18% of orders miss the evening trucks","0.9% of order lines are picked wrong, so customers return them"],["Environ 4 200 commandes par jour, deux équipes, 160 personnes","Promesse : toute commande reçue avant 16 h part le jour même","18 % des commandes ratent les camions du soir","0,9 % des lignes sont mal préparées, et les clients les renvoient"])}]},
 {k:"mcq",q:_("A typical Harbourline order spends 26 hours in the building, but only about 12 minutes of that is actual work. Which approach should lead?","Une commande type passe 26 heures dans le bâtiment chez Harbourline, mais seulement 12 minutes environ de travail réel. Quelle approche doit primer ?"),
  o:_(["Lean: the problem is waiting and flow, not the work itself","Six Sigma: run a regression on picking times","Hire more pickers to speed up the work","Buy a faster conveyor"],["Le Lean : le problème est l’attente et le flux, pas le travail lui-même","Le Six Sigma : faire une régression sur les temps de picking","Embaucher plus de préparateurs","Acheter un convoyeur plus rapide"]),a:0,
  w:_("When almost all the lead time is waiting, speeding up the work changes little. Lean tools that expose queues and batches come first.","Quand presque tout le délai est de l’attente, accélérer le travail change peu de chose. Les outils Lean qui révèlent files et lots passent d’abord.")},
 {k:"sort",q:_("Which tradition would look at each problem first?","Quelle tradition regarderait chaque problème en premier ?"),cats:_(["Lean (waste, flow)","Six Sigma (variation)"],["Lean (gaspillage, flux)","Six Sigma (variabilité)"]),
  items:[[_("Orders sit in a queue for hours before packing","Des commandes attendent des heures avant l’emballage"),0],[_("Parcel weights vary widely for the same product","Le poids des colis varie fortement pour un même produit"),1],[_("Pickers walk the full aisle length several times per wave","Les préparateurs parcourent toute l’allée plusieurs fois par vague"),0],[_("Label print quality differs between printers","La qualité d’impression des étiquettes varie selon l’imprimante"),1],[_("Three days of packaging stock stacked in the way","Trois jours de stock d’emballages encombrent le passage"),0],[_("Scale readings differ depending on the operator","Les pesées diffèrent selon l’opérateur"),1]],
  w:_("In practice the two overlap, and one project often uses both toolkits.","En pratique, les deux se recouvrent, et un même projet utilise souvent les deux boîtes à outils.")}
 ]},
{id:"lwm1l2",min:8,t:_("What “six sigma” means","Ce que signifie « six sigma »"),
 goals:_(["Define unit, opportunity and defect","Calculate DPMO","Link sigma levels to defect rates"],["Définir unité, opportunité et défaut","Calculer un DPMO","Relier niveaux sigma et taux de défauts"]),
 steps:[
 {k:"vis",v:"deck",h:_("Counting defects the Six Sigma way","Compter les défauts à la manière Six Sigma"),
  slides:[
  {l:"big",kick:_("The headline number","Le chiffre phare"),big:_("3.4 defects per million opportunities","3,4 défauts par million d’opportunités"),sub:_("That is the long-term performance of a process running at six sigma. It assumes the process mean drifts by 1.5 sigma over time, a convention Motorola built into its tables.","C’est la performance à long terme d’un processus à six sigma. Elle suppose que la moyenne dérive de 1,5 sigma dans le temps, une convention intégrée par Motorola dans ses tables.")},
  {l:"flow",h:_("From units to DPMO","Des unités au DPMO"),steps:[
   {h:_("Unit","Unité"),p:_("What you deliver: one order.","Ce que l’on livre : une commande.")},
   {h:_("Opportunity","Opportunité"),p:_("Each place it can go wrong: right item, right quantity, right address, readable label, sound packaging.","Chaque point où elle peut échouer : bon article, bonne quantité, bonne adresse, étiquette lisible, emballage intact.")},
   {h:_("Defect","Défaut"),p:_("Any opportunity that fails the customer’s requirement.","Toute opportunité qui ne respecte pas l’exigence du client.")},
   {h:_("DPMO","DPMO"),p:_("Defects ÷ (units × opportunities per unit) × 1,000,000.","Défauts ÷ (unités × opportunités par unité) × 1 000 000.")}]},
  {l:"bars",h:_("Long-term defects per million, by sigma level","Défauts par million à long terme, selon le niveau sigma"),rows:[
   {lab:_("2 sigma","2 sigma"),v:100,val:_("308,537","308 537")},
   {lab:_("3 sigma","3 sigma"),v:22,val:_("66,807","66 807")},
   {lab:_("4 sigma","4 sigma"),v:2,val:_("6,210","6 210")},
   {lab:_("5 sigma","5 sigma"),v:0.5,val:_("233","233")},
   {lab:_("6 sigma","6 sigma"),v:0.2,val:_("3.4","3,4")}],
   note:_("Each extra sigma cuts defects dramatically. Few service processes reach six sigma; the point is the direction, not a badge.","Chaque sigma supplémentaire réduit fortement les défauts. Peu de processus de service atteignent six sigma ; ce qui compte est la direction, pas le badge.")}]},
 {k:"num",q:_("Harbourline counts 5 opportunities per order. On one day it ships 4,200 orders and finds 63 defects. What is the DPMO?","Harbourline compte 5 opportunités par commande. Un jour, il expédie 4 200 commandes et trouve 63 défauts. Quel est le DPMO ?"),
  a:3000,tol:0,unit:_("DPMO","DPMO"),h:_("Opportunities = 4,200 × 5.","Opportunités = 4 200 × 5."),
  w:_("63 ÷ 21,000 × 1,000,000 = 3,000 DPMO, between 4 and 4.5 sigma on the long-term table.","63 ÷ 21 000 × 1 000 000 = 3 000 DPMO, entre 4 et 4,5 sigma dans la table à long terme.")},
 {k:"mcq",q:_("Harbourline’s average dispatch time is exactly on target, yet customers still complain about late orders. What does this show?","Le délai moyen d’expédition de Harbourline est exactement dans la cible, et pourtant les clients se plaignent de retards. Que montre ce constat ?"),
  o:_(["Customers feel the variation, not the average","The tracking data must simply be wrong","Customers are being unreasonable about it","The 3-day target should be raised to 4"],["Les clients ressentent la variabilité, pas la moyenne","Les données de suivi sont forcément fausses","Les clients exagèrent sur ce point","Il faut relever la cible de 3 à 4 jours"]),a:0,
  w:_("An average on target can hide many orders far beyond it. Six Sigma focuses on spread because that is what the customer experiences, one order at a time.","Une moyenne dans la cible peut cacher beaucoup de commandes bien au-delà. Le Six Sigma s’intéresse à la dispersion, car c’est ce que vit le client, commande après commande.")}
 ]}
],
quiz:[
 {q:_("Lean mainly targets…","Le Lean vise surtout…"),o:_(["Waste and flow","Statistical variation","Marketing","Financial audits"],["Le gaspillage et le flux","La variabilité statistique","Le marketing","Les audits financiers"]),a:0,w:_("Six Sigma targets variation.","Le Six Sigma vise la variabilité.")},
 {q:_("Six Sigma was born at…","Le Six Sigma est né chez…"),o:_(["Motorola, 1986","Toyota, 1950","Ford, 1913","Apple, 2007"],["Motorola, en 1986","Toyota, en 1950","Ford, en 1913","Apple, en 2007"]),a:0,w:_("GE popularised it from 1995.","GE l’a popularisé à partir de 1995.")},
 {q:_("10 defects in 500 units with 4 opportunities each. DPMO?","10 défauts sur 500 unités à 4 opportunités chacune. DPMO ?"),o:_(["5,000","20,000","2,500","10,000"],["5 000","20 000","2 500","10 000"]),a:0,w:_("10 ÷ 2,000 × 1,000,000.","10 ÷ 2 000 × 1 000 000.")},
 {q:_("Six sigma long term corresponds to…","Six sigma à long terme correspond à…"),o:_(["3.4 DPMO","66,807 DPMO","0 defects","1% defects"],["3,4 DPMO","66 807 DPMO","0 défaut","1 % de défauts"]),a:0,w:_("With the conventional 1.5 sigma shift.","Avec le décalage conventionnel de 1,5 sigma.")}
]};

M[1]={id:"lwm2",t:_("Seeing waste","Voir le gaspillage"),
lessons:[
{id:"lwm2l1",min:9,t:_("The eight wastes","Les huit gaspillages"),
 goals:_(["Name the eight wastes","Recognise each on the shop floor","Explain why overproduction is the worst"],["Nommer les huit gaspillages","Les reconnaître sur le terrain","Expliquer pourquoi la surproduction est le pire"]),
 steps:[
 {k:"vis",v:"deck",h:_("DOWNTIME: eight ways work is wasted","DOWNTIME : huit façons de gaspiller le travail"),
  intro:_("Ohno listed seven wastes; unused talent was added later. The English acronym DOWNTIME helps remember all eight.","Ohno a listé sept gaspillages ; le talent inutilisé a été ajouté plus tard. L’acronyme anglais DOWNTIME aide à retenir les huit."),
  slides:[
  {l:"icons",h:_("The first four","Les quatre premiers"),items:[
   {ic:"x",h:_("Defects","Défauts"),p:_("Wrong item picked, damaged parcel, wrong label. Every defect means rework or a return.","Mauvais article, colis abîmé, mauvaise étiquette. Chaque défaut entraîne reprise ou retour.")},
   {ic:"factory",h:_("Overproduction","Surproduction"),p:_("Packing orders before the truck slot is known, then repacking. It creates most other wastes.","Emballer avant de connaître le créneau camion, puis réemballer. Elle crée la plupart des autres gaspillages.")},
   {ic:"clock",h:_("Waiting","Attente"),p:_("Pickers idle while a wave is released; orders idle in a queue.","Des préparateurs inactifs pendant le lancement d’une vague ; des commandes immobiles dans une file.")},
   {ic:"eye",h:_("Non-used talent","Talent inutilisé"),p:_("Operators who know the fix but are never asked.","Des opérateurs qui connaissent la solution mais qu’on ne consulte jamais.")}]},
  {l:"icons",h:_("The next four","Les quatre suivants"),items:[
   {ic:"plane",h:_("Transportation","Transport"),p:_("Moving goods between zones more than needed.","Déplacer les marchandises entre zones plus que nécessaire.")},
   {ic:"doc",h:_("Inventory","Stocks"),p:_("Stock and work in progress beyond what the flow needs; it hides problems.","Des stocks et encours au-delà du besoin du flux ; ils cachent les problèmes.")},
   {ic:"target",h:_("Motion","Mouvements"),p:_("People walking, reaching, searching for tools or labels.","Des personnes qui marchent, se penchent, cherchent outils ou étiquettes.")},
   {ic:"scale",h:_("Extra processing","Surprocessus"),p:_("Double checks, extra wrapping, reports nobody reads.","Doubles contrôles, emballage superflu, rapports que personne ne lit.")}]},
  {l:"big",kick:_("Why overproduction comes first","Pourquoi la surproduction est le pire"),big:_("Making too much, too early, hides every other problem.","Produire trop, trop tôt, cache tous les autres problèmes."),sub:_("It fills space with inventory, needs transport and storage, and delays the moment you discover defects.","Elle remplit l’espace de stocks, exige transport et stockage, et retarde le moment où l’on découvre les défauts.")}]},
 {k:"match",q:_("Match each Harbourline observation to its waste.","Associez chaque observation chez Harbourline à son gaspillage."),
  pairs:_([["Pickers wait 15 minutes for the next wave","Waiting"],["Every parcel is weighed twice by two different people","Extra processing"],["Tape guns are kept in a cupboard 40 metres away","Motion"],["Two weeks of boxes stacked in the aisles","Inventory"],["A packer suggested a fix two years ago; nobody followed up","Non-used talent"],["Orders packed in the morning for a truck that leaves at 21:00","Overproduction"]],[["Les préparateurs attendent 15 minutes la vague suivante","Attente"],["Chaque colis est pesé deux fois par deux personnes","Surprocessus"],["Les dévidoirs de ruban sont rangés dans un placard à 40 mètres","Mouvements"],["Deux semaines de cartons empilés dans les allées","Stocks"],["Un emballeur a proposé une solution il y a deux ans ; aucune suite","Talent inutilisé"],["Commandes emballées le matin pour un camion qui part à 21 h","Surproduction"]]),
  w:_("Naming the waste makes it easier to discuss without blaming people: the problem is in the process.","Nommer le gaspillage aide à en parler sans accuser les personnes : le problème est dans le processus.")},
 {k:"mcq",q:_("Why is excess inventory called a waste that “hides problems”?","Pourquoi dit-on que l’excès de stock est un gaspillage qui « cache les problèmes » ?"),
  o:_(["Buffers absorb errors, so nobody fixes them","Stock is always being stolen from the racks","Accountants cannot count it reliably","It makes the warehouse look full and tidy"],["Les tampons absorbent les erreurs, sans correction","Le stock finit toujours par être volé","Les comptables ne savent pas le compter","Il donne un entrepôt plein et bien rangé"]),a:0,
  w:_("The classic image: inventory is the water level that hides the rocks. Lower it carefully and the rocks (problems) appear and can be removed.","L’image classique : le stock est le niveau d’eau qui cache les rochers. En le baissant prudemment, les rochers (les problèmes) apparaissent et peuvent être retirés.")}
 ]},
{id:"lwm2l2",min:9,t:_("Value-added time","Le temps à valeur ajoutée"),
 goals:_(["Classify steps as value-added, necessary or waste","Calculate process cycle efficiency","Explain why lead time matters more than work speed"],["Classer les étapes en valeur ajoutée, nécessaire ou gaspillage","Calculer l’efficacité du cycle","Expliquer pourquoi le délai compte plus que la vitesse de travail"]),
 steps:[
 {k:"vis",v:"deck",h:_("What the customer pays for","Ce que le client paie"),
  slides:[
  {l:"flow",h:_("Three kinds of activity","Trois types d’activité"),steps:[
   {h:_("Value-added","Valeur ajoutée"),p:_("Changes the product in a way the customer cares about, done right the first time: picking the item, packing it.","Transforme le produit d’une façon qui compte pour le client, bien fait du premier coup : prélever l’article, l’emballer.")},
   {h:_("Necessary non-value-added","Non-valeur ajoutée nécessaire"),p:_("Required by law or the business, but the customer would not pay for it: customs data, safety checks.","Imposée par la loi ou l’activité, mais le client ne la paierait pas : données douanières, contrôles de sécurité.")},
   {h:_("Pure waste","Gaspillage pur"),p:_("Neither: waiting, searching, re-handling, rework.","Ni l’un ni l’autre : attendre, chercher, manipuler à nouveau, reprendre.")}]},
  {l:"big",kick:_("A useful ratio","Un ratio utile"),big:_("Process cycle efficiency = value-added time ÷ total lead time","Efficacité du cycle = temps à valeur ajoutée ÷ délai total"),sub:_("At Harbourline: 12 minutes of value-added work in 26 hours is under 1%. In most service processes the figure is below 10%.","Chez Harbourline : 12 minutes de valeur ajoutée en 26 heures, c’est moins de 1 %. Dans la plupart des processus de service, le chiffre est sous 10 %.")}]},
 {k:"sort",q:_("Classify each step of a Harbourline order.","Classez chaque étape d’une commande chez Harbourline."),cats:_(["Value-added","Necessary non-value-added","Waste"],["Valeur ajoutée","Non-valeur ajoutée nécessaire","Gaspillage"]),
  items:[[_("Picking the ordered item from the shelf","Prélever l’article commandé en rayon"),0],[_("Packing the item securely","Emballer l’article de façon sûre"),0],[_("Entering customs data for a UK order","Saisir les données douanières d’une commande vers le Royaume-Uni"),1],[_("The order waiting six hours for the next wave","La commande qui attend six heures la vague suivante"),2],[_("Re-picking an item that was picked wrong","Reprendre un article mal préparé"),2],[_("Searching for a missing label roll","Chercher un rouleau d’étiquettes manquant"),2]],
  w:_("Rework is never value-added: the customer paid for the item once.","Une reprise n’est jamais à valeur ajoutée : le client a payé l’article une seule fois.")},
 {k:"num",q:_("A returns process has 18 minutes of value-added work and a total lead time of 6 hours. What is its process cycle efficiency, in %?","Un processus de retours compte 18 minutes de valeur ajoutée pour un délai total de 6 heures. Quelle est son efficacité de cycle, en % ?"),
  a:5,tol:0.01,unit:_("%","%"),h:_("Convert hours to minutes first.","Convertissez d’abord les heures en minutes."),
  w:_("18 ÷ 360 = 5%. Cutting the waiting would shorten lead time far more than working faster.","18 ÷ 360 = 5 %. Réduire l’attente raccourcirait bien plus le délai que travailler plus vite.")}
 ]},
{id:"lwm2l3",min:8,t:_("Putting a price on waste","Chiffrer le gaspillage"),
 goals:_(["Explain the cost of poor quality","Estimate the annual cost of a defect","Recognise the hidden factory"],["Expliquer le coût de la non-qualité","Estimer le coût annuel d’un défaut","Reconnaître l’usine cachée"]),
 steps:[
 {k:"vis",v:"deck",h:_("The hidden factory","L’usine cachée"),
  slides:[
  {l:"big",kick:_("Cost of poor quality","Coût de la non-qualité"),big:_("Every defect is paid for twice: once to make it, once to fix it.","Chaque défaut se paie deux fois : une fois pour le produire, une fois pour le corriger.")},
  {l:"icons",h:_("Where the money goes","Où part l’argent"),items:[
   {ic:"x",h:_("Internal failure","Défaillance interne"),p:_("Rework and scrap found before shipping.","Reprises et rebuts détectés avant expédition.")},
   {ic:"alert",h:_("External failure","Défaillance externe"),p:_("Returns, credits, lost customers.","Retours, avoirs, clients perdus.")},
   {ic:"search",h:_("Appraisal","Contrôle"),p:_("Inspections and double checks to catch defects.","Inspections et doubles contrôles pour détecter les défauts.")},
   {ic:"check",h:_("Prevention","Prévention"),p:_("Training, error-proofing, better design. The only cost that reduces the others.","Formation, détrompeurs, meilleure conception. Le seul coût qui réduit les autres.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("The rework corner","Le coin des reprises"),meta:_("Harbourline, aisle 14","Harbourline, allée 14"),
   facts:_(["Two people work full time correcting wrong picks before trucks leave","Nobody planned this team; it grew over the years","It appears in no process map: a “hidden factory”"],["Deux personnes corrigent à plein temps les erreurs de picking avant le départ des camions","Personne n’a planifié cette équipe ; elle s’est formée au fil des ans","Elle n’apparaît sur aucune cartographie : une « usine cachée »"])}]},
 {k:"num",q:_("About 38 wrong orders a day reach Harbourline customers. Each return costs €15 to handle, over 300 working days. What is the annual cost, in euros?","Environ 38 commandes erronées par jour arrivent chez les clients de Harbourline. Chaque retour coûte 15 € à traiter, sur 300 jours ouvrés. Quel est le coût annuel, en euros ?"),
  a:171000,tol:0,unit:_("€","€"),h:_("38 × 15 × 300.","38 × 15 × 300."),
  w:_("€171,000 a year, before counting lost customers. Pricing waste is often what gets a project approved.","171 000 € par an, sans compter les clients perdus. Chiffrer le gaspillage est souvent ce qui fait approuver un projet.")},
 {k:"mcq",q:_("Which spending reduces all the other costs of poor quality over time?","Quelle dépense réduit dans le temps tous les autres coûts de non-qualité ?"),
  o:_(["Prevention","More final inspection","A bigger returns team","Faster trucks"],["La prévention","Plus de contrôle final","Une équipe retours plus grande","Des camions plus rapides"]),a:0,
  w:_("Inspection catches defects after they are made; prevention stops them being made.","Le contrôle attrape les défauts une fois produits ; la prévention empêche de les produire.")}
 ]}
],
quiz:[
 {q:_("Which waste is often called the worst?","Quel gaspillage est souvent jugé le pire ?"),o:_(["Overproduction","Excess motion","Waiting time","Unused talent"],["La surproduction","Les mouvements inutiles","Le temps d’attente","Le talent inutilisé"]),a:0,w:_("It creates most of the others.","Elle crée la plupart des autres.")},
 {q:_("Re-picking a wrong item is…","Reprendre un article mal préparé est…"),o:_(["Waste","Value-added","Necessary","Prevention"],["Du gaspillage","De la valeur ajoutée","Nécessaire","De la prévention"]),a:0,w:_("Rework adds no value.","Une reprise n’ajoute aucune valeur.")},
 {q:_("VA time 30 min, lead time 10 h. Cycle efficiency?","Valeur ajoutée 30 min, délai 10 h. Efficacité du cycle ?"),o:_(["5%","30%","3%","50%"],["5 %","30 %","3 %","50 %"]),a:0,w:_("30 ÷ 600.","30 ÷ 600.")},
 {q:_("A team that quietly fixes errors before shipping is a…","Une équipe qui corrige discrètement les erreurs avant expédition est…"),o:_(["Hidden factory","Value stream","Kaizen event","Control plan"],["Une usine cachée","Une chaîne de valeur","Un chantier kaizen","Un plan de contrôle"]),a:0,w:_("Unplanned rework capacity.","Une capacité de reprise non planifiée.")}
]};

M[2]={id:"lwm3",t:_("The customer and the process","Le client et le processus"),
lessons:[
{id:"lwm3l1",min:8,t:_("From voice of the customer to CTQ","De la voix du client aux CTQ"),
 goals:_(["Collect the voice of the customer","Turn a vague need into a measurable requirement","Build a simple CTQ tree"],["Recueillir la voix du client","Transformer un besoin vague en exigence mesurable","Construire un arbre CTQ simple"]),
 steps:[
 {k:"vis",v:"deck",h:_("What “good” means to the customer","Ce que « bien » signifie pour le client"),
  slides:[
  {l:"flow",h:_("A CTQ tree","Un arbre CTQ"),steps:[
   {h:_("Need","Besoin"),p:_("In the customer’s words: “I want my orders on time.”","Dans les mots du client : « Je veux mes commandes à l’heure. »")},
   {h:_("Driver","Déterminant"),p:_("What makes the need true: dispatched the same day, delivered complete.","Ce qui satisfait le besoin : expédiée le jour même, livrée complète.")},
   {h:_("CTQ","CTQ"),p:_("Critical to quality, measurable: orders received by 16:00 leave on that evening’s truck.","Critique pour la qualité, mesurable : les commandes reçues avant 16 h partent par le camion du soir.")},
   {h:_("Specification","Spécification"),p:_("The target and limit: at least 98% of such orders, every day.","La cible et la limite : au moins 98 % de ces commandes, chaque jour.")}]},
  {l:"icons",h:_("Where the voice of the customer comes from","D’où vient la voix du client"),items:[
   {ic:"mega",h:_("Complaints","Réclamations"),p:_("Free, honest, but only from unhappy customers.","Gratuites, franches, mais seulement des clients mécontents.")},
   {ic:"search",h:_("Interviews and visits","Entretiens et visites"),p:_("Rich detail on what really matters.","Beaucoup de détails sur ce qui compte vraiment.")},
   {ic:"chart",h:_("Data","Données"),p:_("Returns, late deliveries, service tickets.","Retours, retards, tickets de service.")},
   {ic:"doc",h:_("Contracts","Contrats"),p:_("Service levels and penalties already agreed.","Niveaux de service et pénalités déjà convenus.")}]}]},
 {k:"mcq",q:_("Which is a well-formed CTQ for Harbourline’s retail customers?","Lequel est un CTQ bien formulé pour les distributeurs clients de Harbourline ?"),
  o:_(["98% of orders received by 16:00 dispatched the same day","Customers should be happy with service","Fast and friendly delivery","Better warehouse performance"],["98 % des commandes reçues avant 16 h expédiées le jour même","Les clients doivent être satisfaits du service","Une livraison rapide et sympathique","Une meilleure performance de l’entrepôt"]),a:0,
  w:_("A CTQ is measurable and linked to a target. The others are wishes that no one can check.","Un CTQ est mesurable et relié à une cible. Les autres sont des souhaits invérifiables.")},
 {k:"order",q:_("Put the CTQ tree in order, from the customer’s words to the measurable target.","Remettez l’arbre CTQ dans l’ordre, des mots du client à la cible mesurable."),
  items:_(["“I want complete orders”","Every ordered line is in the box","Order lines shipped correctly","At least 99.5% of lines correct"],["« Je veux des commandes complètes »","Chaque ligne commandée est dans le carton","Lignes expédiées correctement","Au moins 99,5 % de lignes correctes"]),
  w:_("Need, driver, CTQ, specification.","Besoin, déterminant, CTQ, spécification.")}
 ]},
{id:"lwm3l2",min:8,t:_("A first process map","Une première cartographie"),
 goals:_(["Use the basic mapping symbols","Draw a high-level map in five to seven steps","Map the process as it is, not as it should be"],["Utiliser les symboles de base","Dessiner une carte de haut niveau en cinq à sept étapes","Cartographier le processus tel qu’il est, pas tel qu’il devrait être"]),
 steps:[
 {k:"vis",v:"deck",h:_("Drawing the process","Dessiner le processus"),
  slides:[
  {l:"icons",h:_("Four symbols are enough","Quatre symboles suffisent"),items:[
   {ic:"target",h:_("Oval","Ovale"),p:_("Start and end of the process.","Début et fin du processus.")},
   {ic:"doc",h:_("Rectangle","Rectangle"),p:_("A step: verb + object, “pick items”.","Une étape : verbe + objet, « prélever les articles ».")},
   {ic:"alert",h:_("Diamond","Losange"),p:_("A decision with yes/no exits.","Une décision avec sorties oui/non.")},
   {ic:"plane",h:_("Arrow","Flèche"),p:_("The direction of flow.","Le sens du flux.")}]},
  {l:"big",kick:_("The golden rule","La règle d’or"),big:_("Map what actually happens. Walk the floor.","Cartographiez ce qui se passe vraiment. Allez sur le terrain."),sub:_("The procedure manual shows the ideal. The rework loops and workarounds you see on the floor are where improvement lives. Lean calls this going to the gemba, the real place.","Le manuel de procédures montre l’idéal. Les boucles de reprise et contournements vus sur le terrain sont là où se trouve l’amélioration. Le Lean appelle cela aller au gemba, le lieu réel.")}]},
 {k:"order",q:_("Put Harbourline’s high-level order process in order.","Remettez dans l’ordre le processus de commande de Harbourline, en vue d’ensemble."),
  items:_(["Receive order from the retailer’s web shop","Release order in a picking wave","Pick items","Pack and label","Load on the carrier’s truck"],["Recevoir la commande depuis la boutique en ligne du distributeur","Lancer la commande dans une vague de picking","Prélever les articles","Emballer et étiqueter","Charger dans le camion du transporteur"]),
  w:_("Five to seven boxes give a shared picture before anyone dives into detail.","Cinq à sept cases donnent une image commune avant d’entrer dans le détail.")},
 {k:"mcq",q:_("While walking the floor, the team finds a step that is not in the official procedure: packers re-check weights on a second scale. What should go on the map?","En allant sur le terrain, l’équipe découvre une étape absente de la procédure : les emballeurs revérifient le poids sur une seconde balance. Que mettre sur la carte ?"),
  o:_(["The extra step as it really happens","Nothing, since it is not official","Only the official procedure","A note to discipline the packers"],["L’étape supplémentaire, telle qu’elle se passe","Rien, puisqu’elle n’est pas officielle","Seulement la procédure officielle","Une note pour sanctionner les emballeurs"]),a:0,
  w:_("Unofficial steps often exist for a reason, such as an unreliable first scale. Mapping them is how you find root causes.","Les étapes officieuses existent souvent pour une raison, comme une première balance peu fiable. Les cartographier permet de trouver les causes.")}
 ]},
{id:"lwm3l3",min:9,t:_("Takt time: the customer’s rhythm","Le temps takt : le rythme du client"),
 goals:_(["Calculate takt time","Compare cycle time with takt","Explain what happens when cycle time exceeds takt"],["Calculer le temps takt","Comparer temps de cycle et takt","Expliquer ce qui se passe si le temps de cycle dépasse le takt"]),
 steps:[
 {k:"vis",v:"deck",h:_("The pace demand sets","Le rythme imposé par la demande"),
  slides:[
  {l:"big",kick:_("Takt time","Temps takt"),big:_("Takt = available working time ÷ customer demand","Takt = temps de travail disponible ÷ demande client"),sub:_("“Takt” is German for beat, as in a conductor’s baton. If a step takes longer than takt, work piles up in front of it.","« Takt » signifie battement en allemand, comme la baguette d’un chef d’orchestre. Si une étape dure plus que le takt, le travail s’accumule devant elle.")},
  {l:"sim",h:_("Try it: takt time","Essayez : le temps takt"),intro:_("Change the shift time and demand.","Modifiez le temps d’équipe et la demande."),
   inputs:[{k:"t",lab:_("Available minutes per day","Minutes disponibles par jour"),min:300,max:1200,step:30,v:900},{k:"d",lab:_("Orders per day at packing","Commandes par jour à l’emballage"),min:1000,max:6000,step:100,v:4200},{k:"c",lab:_("Packing cycle time per order (s)","Temps de cycle d’emballage par commande (s)"),min:5,max:40,step:1,v:15}],
   outs:[{lab:_("Takt time","Temps takt"),f:"t*60/d",d:1,unit:_("s","s")},{lab:_("Packing stations needed","Postes d’emballage nécessaires"),f:"c/(t*60/d)",d:1}],
   note:_("Stations needed = cycle time ÷ takt time, rounded up.","Postes nécessaires = temps de cycle ÷ takt, arrondi au supérieur.")}]},
 {k:"num",q:_("A packing area works 450 minutes per shift and must pack 900 orders per shift. What is the takt time, in seconds?","Une zone d’emballage travaille 450 minutes par équipe et doit emballer 900 commandes par équipe. Quel est le temps takt, en secondes ?"),
  a:30,tol:0,unit:_("s","s"),h:_("450 minutes × 60 ÷ 900.","450 minutes × 60 ÷ 900."),
  w:_("27,000 seconds ÷ 900 = 30 seconds per order.","27 000 secondes ÷ 900 = 30 secondes par commande.")},
 {k:"mcq",q:_("Takt is 30 seconds, but one packer needs 45 seconds per order. With one station, what happens?","Le takt est de 30 secondes, mais un emballeur a besoin de 45 secondes par commande. Avec un seul poste, que se passe-t-il ?"),
  o:_(["Orders pile up and trucks leave late","Nothing, since the average is still fine","The packer becomes idle for most of the day","Customer demand falls back automatically"],["Les commandes s’accumulent, les camions partent en retard","Rien, puisque la moyenne reste bonne","L’emballeur reste inactif la plus grande partie du jour","La demande des clients baisse d’elle-même"]),a:0,
  w:_("Cycle time above takt creates a bottleneck. Options: a second station, removing waste from the task, or levelling demand.","Un temps de cycle supérieur au takt crée un goulot. Options : un second poste, retirer le gaspillage de la tâche, ou lisser la demande.")}
 ]}
],
quiz:[
 {q:_("CTQ stands for…","CTQ signifie…"),o:_(["Critical to quality","Cost to quote","Control the queue","Customer target quota"],["Critique pour la qualité","Coût à chiffrer","Contrôler la file","Quota cible client"]),a:0,w:_("A measurable customer requirement.","Une exigence client mesurable.")},
 {q:_("A diamond on a process map shows…","Un losange sur une cartographie représente…"),o:_(["A decision","A start","A delay","A document"],["Une décision","Un début","Un retard","Un document"]),a:0,w:_("With yes/no exits.","Avec des sorties oui/non.")},
 {q:_("480 min available, demand 960 units. Takt?","480 min disponibles, demande de 960 unités. Takt ?"),o:_(["30 s","2 min","0.5 s","60 s"],["30 s","2 min","0,5 s","60 s"]),a:0,w:_("28,800 s ÷ 960.","28 800 s ÷ 960.")},
 {q:_("“Go to the gemba” means…","« Aller au gemba » signifie…"),o:_(["Go where the work happens","Read the written procedure","Ask the department manager","Run a staff survey first"],["Aller là où se fait le travail","Lire la procédure écrite","Demander au chef de service","Lancer d’abord une enquête interne"]),a:0,w:_("Observe the real process.","Observer le processus réel.")}
]};

M[3]={id:"lwm4",t:_("DMAIC, roles and first tools","DMAIC, rôles et premiers outils"),
lessons:[
{id:"lwm4l1",min:9,t:_("The five phases of DMAIC","Les cinq phases du DMAIC"),
 goals:_(["Name the five phases and their key question","Match outputs to phases","Explain why jumping to solutions fails"],["Nommer les cinq phases et leur question clé","Associer livrables et phases","Expliquer pourquoi sauter aux solutions échoue"]),
 steps:[
 {k:"vis",v:"deck",h:_("Define, Measure, Analyse, Improve, Control","Définir, Mesurer, Analyser, Innover, Contrôler"),
  slides:[
  {l:"flow",h:_("One question per phase","Une question par phase"),steps:[
   {h:_("Define","Définir"),p:_("What is the problem, for which customer, and what is the goal? Output: project charter.","Quel est le problème, pour quel client, et quel objectif ? Livrable : charte de projet.")},
   {h:_("Measure","Mesurer"),p:_("How big is it today, with reliable data? Output: baseline.","Quelle est son ampleur aujourd’hui, avec des données fiables ? Livrable : situation de départ.")},
   {h:_("Analyse","Analyser"),p:_("What are the proven root causes? Output: verified causes.","Quelles sont les causes racines prouvées ? Livrable : causes vérifiées.")},
   {h:_("Improve","Innover"),p:_("Which solutions remove those causes, tested on a pilot? Output: piloted solution.","Quelles solutions suppriment ces causes, testées en pilote ? Livrable : solution pilotée.")},
   {h:_("Control","Contrôler"),p:_("How do we keep the gain? Output: control plan, handover.","Comment garder le gain ? Livrable : plan de contrôle, passation.")}]},
  {l:"big",kick:_("The most common mistake","L’erreur la plus fréquente"),big:_("Starting with the solution.","Commencer par la solution."),sub:_("“We need a new conveyor” skips Measure and Analyse. If the real cause is late wave release, the conveyor fixes nothing and costs a fortune.","« Il nous faut un nouveau convoyeur » saute Mesurer et Analyser. Si la vraie cause est le lancement tardif des vagues, le convoyeur ne règle rien et coûte une fortune.")}]},
 {k:"match",q:_("Match each output to its DMAIC phase.","Associez chaque livrable à sa phase DMAIC."),
  pairs:_([["Project charter signed by the sponsor","Define"],["Baseline: 18% of orders late over four weeks","Measure"],["Data shows late wave release explains most delays","Analyse"],["Two-week pilot of earlier wave release","Improve"],["Daily chart and response plan owned by the shift manager","Control"]],[["Charte de projet signée par le sponsor","Définir"],["Situation de départ : 18 % de commandes en retard sur quatre semaines","Mesurer"],["Les données montrent que le lancement tardif des vagues explique la plupart des retards","Analyser"],["Pilote de deux semaines d’un lancement plus tôt","Innover"],["Graphique quotidien et plan de réaction confiés au chef d’équipe","Contrôler"]]),
  w:_("Each phase ends with a deliverable that the next phase builds on.","Chaque phase se termine par un livrable sur lequel s’appuie la suivante.")},
 {k:"order",q:_("Put the phases in order.","Remettez les phases dans l’ordre."),items:_(["Define","Measure","Analyse","Improve","Control"],["Définir","Mesurer","Analyser","Innover","Contrôler"]),w:_("D-M-A-I-C.","D-M-A-I-C.")}
 ]},
{id:"lwm4l2",min:7,t:_("Who does what","Qui fait quoi"),
 goals:_(["Describe the main roles in a project","Tell the belts apart","Know what a White Belt contributes"],["Décrire les rôles principaux d’un projet","Distinguer les ceintures","Savoir ce qu’apporte une ceinture blanche"]),
 steps:[
 {k:"vis",v:"deck",h:_("Roles in a Lean Six Sigma programme","Les rôles d’un programme Lean Six Sigma"),
  slides:[
  {l:"icons",h:_("Leadership roles","Rôles de direction"),items:[
   {ic:"bank",h:_("Sponsor or champion","Sponsor ou champion"),p:_("A manager who owns the business result, removes obstacles and signs the charter.","Un dirigeant qui porte le résultat, lève les obstacles et signe la charte.")},
   {ic:"factory",h:_("Process owner","Propriétaire du processus"),p:_("Runs the process day to day and keeps the gains after the project.","Gère le processus au quotidien et garde les gains après le projet.")},
   {ic:"target",h:_("Master Black Belt","Master Black Belt"),p:_("Expert coach who trains and mentors Black and Green Belts.","Expert coach qui forme et accompagne Black et Green Belts.")},
   {ic:"chart",h:_("Black Belt","Black Belt"),p:_("Full-time project leader on complex, cross-functional problems.","Chef de projet à plein temps sur des problèmes complexes et transverses.")}]},
  {l:"icons",h:_("Project roles","Rôles projet"),items:[
   {ic:"check",h:_("Green Belt","Green Belt"),p:_("Leads smaller projects alongside a day job, using the full DMAIC toolkit.","Mène des projets plus petits en plus de son poste, avec toute la boîte DMAIC.")},
   {ic:"doc",h:_("Yellow Belt","Yellow Belt"),p:_("Active team member: collects data, maps processes, runs simple tools.","Membre actif : collecte les données, cartographie, utilise les outils simples.")},
   {ic:"eye",h:_("White Belt","White Belt"),p:_("Understands the language and spots waste and improvement ideas.","Comprend le vocabulaire et repère gaspillages et pistes d’amélioration.")},
   {ic:"search",h:_("Subject experts","Experts métier"),p:_("Operators, IT, finance: they know how the work really runs.","Opérateurs, informatique, finance : ils savent comment le travail se fait.")}]}]},
 {k:"match",q:_("Match each person at Harbourline to their role.","Associez chaque personne chez Harbourline à son rôle."),
  pairs:_([["The operations director who signs the charter and secures budget","Sponsor"],["The outbound shift manager who will run the new process","Process owner"],["A planner leading the project part-time with DMAIC tools","Green Belt"],["A packer who collects timing data for the team","Yellow Belt"]],[["La directrice des opérations qui signe la charte et obtient le budget","Sponsor"],["Le chef d’équipe expédition qui fera tourner le nouveau processus","Propriétaire du processus"],["Un planificateur qui mène le projet à temps partiel avec les outils DMAIC","Green Belt"],["Un emballeur qui collecte les temps pour l’équipe","Yellow Belt"]]),
  w:_("Projects fail most often for lack of a committed sponsor or a process owner who keeps the gains.","Les projets échouent le plus souvent faute d’un sponsor engagé ou d’un propriétaire de processus qui garde les gains.")}
 ]},
{id:"lwm4l3",min:9,t:_("Two first tools: 5S and the 5 Whys","Deux premiers outils : 5S et 5 pourquoi"),
 goals:_(["Apply the five steps of 5S","Run a 5 Whys analysis","End a 5 Whys on a process cause, not a person"],["Appliquer les cinq étapes du 5S","Mener une analyse des 5 pourquoi","Terminer sur une cause de processus, pas une personne"]),
 steps:[
 {k:"vis",v:"deck",h:_("Order in the workplace, depth in the analysis","De l’ordre au poste, de la profondeur dans l’analyse"),
  slides:[
  {l:"flow",h:_("5S","5S"),steps:[
   {h:_("Sort","Trier"),p:_("Remove what is not needed at the workstation.","Retirer ce qui n’est pas utile au poste.")},
   {h:_("Set in order","Ranger"),p:_("A place for everything, close to where it is used.","Une place pour chaque chose, près de son usage.")},
   {h:_("Shine","Nettoyer"),p:_("Clean and inspect; dirt hides faults.","Nettoyer et inspecter ; la saleté cache les défauts.")},
   {h:_("Standardise","Standardiser"),p:_("Make the first three a routine, with visual standards.","Faire des trois premiers une routine, avec des standards visuels.")},
   {h:_("Sustain","Maintenir"),p:_("Audit and coach so it lasts.","Auditer et accompagner pour que cela dure.")}]},
  {l:"case",stamp:_("5 Whys at Harbourline","5 pourquoi chez Harbourline"),name:_("Why did the 21:00 truck leave without 300 orders?","Pourquoi le camion de 21 h est-il parti sans 300 commandes ?"),meta:_("Ask why until you reach something you can fix","Demander pourquoi jusqu’à une cause que l’on peut corriger"),
   facts:_(["Why? Packing finished at 21:20.","Why? The last wave reached packing at 20:30.","Why? The wave was released at 19:00.","Why? Waves are released when the previous one is fully picked.","Why? The wave rule was set when volumes were half today’s. Root cause: an outdated release rule."],["Pourquoi ? L’emballage a fini à 21 h 20.","Pourquoi ? La dernière vague est arrivée à l’emballage à 20 h 30.","Pourquoi ? La vague a été lancée à 19 h.","Pourquoi ? Une vague n’est lancée que quand la précédente est entièrement prélevée.","Pourquoi ? La règle date d’une époque où les volumes étaient deux fois moindres. Cause racine : une règle de lancement obsolète."])}]},
 {k:"order",q:_("Put the 5S steps in order.","Remettez les étapes du 5S dans l’ordre."),items:_(["Sort","Set in order","Shine","Standardise","Sustain"],["Trier","Ranger","Nettoyer","Standardiser","Maintenir"]),w:_("Sorting first avoids neatly arranging things you do not need.","Trier d’abord évite de ranger soigneusement ce qui ne sert pas.")},
 {k:"mcq",q:_("A 5 Whys on picking errors ends with “because the picker was careless”. What is wrong?","Une analyse des 5 pourquoi sur des erreurs de picking se termine par « parce que le préparateur était distrait ». Qu’est-ce qui ne va pas ?"),
  o:_(["It stops at a person, not the process","Nothing: the root cause has been found","Five whys is too many for a simple error","It should have started with the solution"],["Elle s’arrête à une personne, pas au processus","Rien : la cause racine a été trouvée","Cinq pourquoi, c’est trop pour une simple erreur","Il fallait partir de la solution envisagée"]),a:0,
  w:_("Look-alike items in adjacent bins, poor lighting or no scan check are process causes you can fix. Blame fixes nothing.","Des articles semblables dans des emplacements voisins, un mauvais éclairage ou l’absence de scan sont des causes de processus corrigeables. Accuser ne corrige rien.")}
 ]}
],
quiz:[
 {q:_("Which phase proves root causes?","Quelle phase prouve les causes racines ?"),o:_(["Analyse","Define","Control","Improve"],["Analyser","Définir","Contrôler","Innover"]),a:0,w:_("Measure gives the baseline; Analyse proves causes.","Mesurer donne la situation de départ ; Analyser prouve les causes.")},
 {q:_("Who keeps the gains after the project?","Qui garde les gains après le projet ?"),o:_(["The process owner","The Master Black Belt","The White Belt","The auditor"],["Le propriétaire du processus","Le Master Black Belt","La ceinture blanche","L’auditeur"]),a:0,w:_("They run the process daily.","Il gère le processus au quotidien.")},
 {q:_("The first S of 5S is…","Le premier S du 5S est…"),o:_(["Sort","Shine","Sustain","Standardise"],["Trier","Nettoyer","Maintenir","Standardiser"]),a:0,w:_("Remove what is not needed.","Retirer l’inutile.")},
 {q:_("A good 5 Whys ends on…","Un bon 5 pourquoi se termine sur…"),o:_(["A process cause you can fix","A person to blame for it","The customer who complained","A new budget for the team"],["Une cause de processus corrigeable","Une personne à blâmer","Le client qui s’est plaint","Un nouveau budget pour l’équipe"]),a:0,w:_("Fix the system, not the person.","Corriger le système, pas la personne.")}
]};

const EX=[
{q:_("What does Lean mainly try to eliminate?","Que cherche surtout à éliminer le Lean ?"),o:_(["Waste in the flow of work","Statistical variation in outputs","Management layers","Customer complaints"],["Le gaspillage dans le flux de travail","La variabilité statistique des résultats","Les niveaux hiérarchiques","Les réclamations clients"]),a:0,w:_("Six Sigma focuses on variation; Lean on waste and flow.","Le Six Sigma vise la variabilité ; le Lean, le gaspillage et le flux.")},
{q:_("Which company created Six Sigma, and when?","Quelle entreprise a créé le Six Sigma, et quand ?"),o:_(["Motorola, 1986","Toyota, 1988","General Electric, 1995","IBM, 1970"],["Motorola, en 1986","Toyota, en 1988","General Electric, en 1995","IBM, en 1970"]),a:0,w:_("GE made it famous from 1995; 1988 is when the word “lean” appeared.","GE l’a rendu célèbre dès 1995 ; 1988 est l’apparition du mot « lean ».")},
{q:_("2,000 invoices, 4 opportunities each, 40 defects. What is the DPMO?","2 000 factures, 4 opportunités chacune, 40 défauts. Quel est le DPMO ?"),o:_(["5,000","20,000","10,000","2,000"],["5 000","20 000","10 000","2 000"]),a:0,w:_("40 ÷ 8,000 × 1,000,000 = 5,000.","40 ÷ 8 000 × 1 000 000 = 5 000.")},
{q:_("A process at six sigma, long term, produces about…","Un processus à six sigma produit à long terme environ…"),o:_(["3.4 defects per million opportunities","Zero defects","1 defect per thousand","66,807 defects per million"],["3,4 défauts par million d’opportunités","Zéro défaut, sur toute la durée","Un défaut pour mille unités","66 807 défauts par million"]),a:0,w:_("66,807 corresponds to three sigma.","66 807 correspond à trois sigma.")},
{q:_("An average delivery time on target, with frequent late orders, points to a problem of…","Un délai moyen dans la cible, avec de fréquents retards, signale un problème de…"),o:_(["Variation","Overproduction","Demand","Training budget"],["Variabilité","Surproduction","Demande","Budget de formation"]),a:0,w:_("Customers feel each order, not the average.","Le client ressent chaque commande, pas la moyenne.")},
{q:_("Packing orders in the morning for a truck that leaves at 21:00 is mainly…","Emballer le matin des commandes pour un camion de 21 h relève surtout…"),o:_(["Overproduction","Motion","Defects","Extra processing"],["De la surproduction","Des mouvements","Des défauts","Du surprocessus"]),a:0,w:_("Doing work earlier than needed.","Faire le travail plus tôt que nécessaire.")},
{q:_("Which of these are among the eight wastes?","Lesquels font partie des huit gaspillages ?"),o:_(["Waiting","Non-used talent","Extra processing","Customer demand"],["L’attente","Le talent inutilisé","Le surprocessus","La demande client"]),a:[0,1,2],w:_("DOWNTIME: defects, overproduction, waiting, non-used talent, transportation, inventory, motion, extra processing.","DOWNTIME : défauts, surproduction, attente, talent inutilisé, transport, stocks, mouvements, surprocessus.")},
{q:_("A packer walks 40 metres to fetch the tape gun several times an hour. Which waste?","Un emballeur parcourt 40 mètres pour chercher le dévidoir plusieurs fois par heure. Quel gaspillage ?"),o:_(["Motion","Transportation","Inventory","Overproduction"],["Mouvements","Transport","Stocks","Surproduction"]),a:0,w:_("Motion concerns people; transportation concerns goods.","Les mouvements concernent les personnes ; le transport, les marchandises.")},
{q:_("Value-added time 24 minutes, total lead time 8 hours. Process cycle efficiency?","Temps à valeur ajoutée 24 minutes, délai total 8 heures. Efficacité du cycle ?"),o:_(["5%","3%","24%","30%"],["5 %","3 %","24 %","30 %"]),a:0,w:_("24 ÷ 480 = 5%.","24 ÷ 480 = 5 %.")},
{q:_("Entering mandatory customs data is best classified as…","La saisie obligatoire des données douanières se classe plutôt comme…"),o:_(["Necessary non-value-added","Value-added for the customer","Pure waste to remove","A prevention cost"],["Non-valeur ajoutée nécessaire","Valeur ajoutée pour le client","Gaspillage pur à supprimer","Un coût de prévention"]),a:0,w:_("Required, but not something the customer pays for.","Obligatoire, mais le client ne la paie pas.")},
{q:_("25 wrong orders a day, €20 each to handle, 250 working days. Annual cost?","25 commandes erronées par jour, 20 € chacune à traiter, 250 jours ouvrés. Coût annuel ?"),o:_(["€125,000","€12,500","€50,000","€500,000"],["125 000 €","12 500 €","50 000 €","500 000 €"]),a:0,w:_("25 × 20 × 250 = 125,000.","25 × 20 × 250 = 125 000.")},
{q:_("Which cost of quality reduces the others over time?","Quel coût de la qualité réduit les autres dans le temps ?"),o:_(["Prevention","Appraisal","Internal failure","External failure"],["La prévention","Le contrôle","La défaillance interne","La défaillance externe"]),a:0,w:_("Stopping defects beats catching them.","Empêcher les défauts vaut mieux que les attraper.")},
{q:_("Which is a properly measurable CTQ?","Lequel est un CTQ réellement mesurable ?"),o:_(["99.5% of order lines correct each week","Excellent order quality at all times","Customers love our service and team","Fewer mistakes than in the past"],["99,5 % de lignes correctes chaque semaine","Une excellente qualité de commande","Les clients adorent notre service","Moins d’erreurs qu’avant"]),a:0,w:_("Measurable, with a target and period.","Mesurable, avec une cible et une période.")},
{q:_("On a process map, a rectangle represents…","Sur une cartographie, un rectangle représente…"),o:_(["A process step","A decision","The start or end","A delay"],["Une étape","Une décision","Le début ou la fin","Un retard"]),a:0,w:_("Diamonds are decisions; ovals are start and end.","Les losanges sont des décisions ; les ovales, le début et la fin.")},
{q:_("A line runs 420 minutes a shift and must produce 840 units. What is the takt time?","Une ligne travaille 420 minutes par équipe et doit produire 840 unités. Quel est le temps takt ?"),o:_(["30 seconds","2 minutes","0.5 seconds","50 seconds"],["30 secondes","2 minutes","0,5 seconde","50 secondes"]),a:0,w:_("25,200 s ÷ 840 = 30 s.","25 200 s ÷ 840 = 30 s.")},
{q:_("Takt is 30 s and cycle time is 50 s on a single station. What follows?","Le takt est de 30 s et le temps de cycle de 50 s sur un seul poste. Qu’en résulte-t-il ?"),o:_(["A bottleneck where work piles up","Idle time at the station","Lower demand","Better quality"],["Un goulot où le travail s’accumule","Du temps mort au poste","Une demande client plus faible","Une meilleure qualité de travail"]),a:0,w:_("Two stations (50 ÷ 30 rounded up) or less waste in the task.","Deux postes (50 ÷ 30 arrondi au supérieur) ou moins de gaspillage dans la tâche.")},
{q:_("In which DMAIC phase is the baseline established?","Dans quelle phase du DMAIC établit-on la situation de départ ?"),o:_(["Measure","Define","Analyse","Control"],["Mesurer","Définir","Analyser","Contrôler"]),a:0,w:_("Define frames the problem; Measure quantifies it.","Définir cadre le problème ; Mesurer le quantifie.")},
{q:_("A manager says “we need a new conveyor” before any data is collected. What is the risk?","Un manager affirme « il nous faut un nouveau convoyeur » avant toute collecte de données. Quel est le risque ?"),o:_(["Paying for a fix that may miss the real cause","None, as long as the budget is available","The project will move far too slowly","The sponsor will quickly lose interest"],["Payer une solution qui rate peut-être la vraie cause","Aucun, tant que le budget est disponible","Le projet avancera beaucoup trop lentement","Le sponsor perdra vite tout intérêt"]),a:0,w:_("Measure and Analyse exist to prove causes before solutions.","Mesurer et Analyser servent à prouver les causes avant les solutions.")},
{q:_("Who leads smaller improvement projects alongside a regular job?","Qui mène des projets d’amélioration plus petits en plus de son poste ?"),o:_(["A Green Belt","A sponsor","A White Belt","A process owner"],["Une Green Belt","Un sponsor","Une ceinture blanche","Un propriétaire de processus"]),a:0,w:_("Black Belts lead larger projects full time.","Les Black Belts mènent les grands projets à plein temps.")},
{q:_("A 5 Whys on late trucks ends with “the wave release rule is outdated”. Why is this a good stopping point?","Un 5 pourquoi sur les camions en retard se termine par « la règle de lancement des vagues est obsolète ». Pourquoi est-ce un bon point d’arrêt ?"),o:_(["It is a process cause the team can change","It names who is responsible","It cannot be checked","It ends after exactly five questions"],["C’est une cause de processus que l’équipe peut changer","Elle désigne un responsable","Elle est invérifiable","Elle arrive après exactement cinq questions"]),a:0,w:_("The number five is a guide, not a rule; stop at a fixable cause.","Le chiffre cinq est un repère, pas une règle ; on s’arrête à une cause corrigeable.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.lw={id:"lw",label:_("OPERATIONAL EXCELLENCE · WHITE BELT","EXCELLENCE OPÉRATIONNELLE · CEINTURE BLANCHE"),
 t:_("Lean Six Sigma White Belt","Lean Six Sigma ceinture blanche"),
 d:_("Learn the language of process improvement: the two traditions, the eight wastes, value-added time, DPMO and sigma levels, CTQs, takt time and the DMAIC roadmap, applied to a fulfilment centre that ships orders late.","Apprendre le langage de l’amélioration des processus : les deux traditions, les huit gaspillages, le temps à valeur ajoutée, le DPMO et les niveaux sigma, les CTQ, le temps takt et la démarche DMAIC, appliqués à un centre logistique qui expédie en retard."),
 case:{icon:"📦",name:"Harbourline Distribution",h:_("A fulfilment centre where 18% of orders miss the evening trucks","Un centre logistique où 18 % des commandes ratent les camions du soir"),p:_("About 4,200 e-commerce orders a day for European retailers, near Rotterdam. You join the improvement team as it starts its first project.","Environ 4 200 commandes e-commerce par jour pour des distributeurs européens, près de Rotterdam. Vous rejoignez l’équipe amélioration au lancement de son premier projet.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).lw=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("lw");
})();
