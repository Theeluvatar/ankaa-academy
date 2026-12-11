/* Supply chain course 2 — Inventory and Operations Planning. Modules 4–5 and final exam. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SIM_ = window.SIM_ || [];

M[3] = {id:"sim4", t:_("MPS, MRP, MRP II and DDMRP","PDP, MRP, MRP II et DDMRP"),
lessons:[
{id:"sim4l1",min:11,t:_("The master production schedule","Le programme directeur de production"),
 goals:_(["Turn the S&OP family plan into a product schedule","Calculate discrete available-to-promise","Explain time fences"],["Traduire le plan S&OP par famille en programme par produit","Calculer le disponible à la vente discret","Expliquer les horizons gelés"]),
 steps:[
 {k:"vis",v:"deck",h:_("From families to products, week by week","Des familles aux produits, semaine par semaine"),
  slides:[
  {l:"flow",h:_("What the MPS does","Ce que fait le PDP"),steps:[
    {h:_("Disaggregate","Désagréger"),p:_("1,250 tonnes of biscuits in March becomes so many cartons of each flavour, each week.","1 250 tonnes de biscuits en mars deviennent tant de cartons de chaque parfum, chaque semaine.")},
    {h:_("Balance","Équilibrer"),p:_("Respect line capacity and the S&OP total.","Respecter la capacité des lignes et le total du S&OP.")},
    {h:_("Drive MRP","Piloter le MRP"),p:_("Every component requirement is calculated from it.","Tous les besoins en composants en découlent.")},
    {h:_("Promise","Promettre"),p:_("It is the basis for available-to-promise.","Il sert de base au disponible à la vente.")}]},
  {l:"flow",h:_("Discrete ATP, worked","Disponible à la vente discret, exemple résolu"),steps:[
    {h:_("Data","Données"),p:_("Date biscuits. On hand 50. MPS receipts: 100 in week 1, 100 in week 3. Customer orders: 80, 40, 70, 20 in weeks 1–4.","Biscuits aux dattes. Stock 50. Réceptions PDP : 100 en semaine 1, 100 en semaine 3. Commandes : 80, 40, 70, 20 en semaines 1 à 4.")},
    {h:_("Week 1","Semaine 1"),p:_("ATP = 50 + 100 − (80 + 40) = 30. Orders up to the next MPS receipt count against it.","ATP = 50 + 100 − (80 + 40) = 30. Les commandes jusqu’à la prochaine réception PDP s’imputent dessus.")},
    {h:_("Week 3","Semaine 3"),p:_("ATP = 100 − (70 + 20) = 10.","ATP = 100 − (70 + 20) = 10.")},
    {h:_("Reading","Lecture"),p:_("Sales can still promise 30 cartons for weeks 1–2 and 10 for weeks 3–4.","Les ventes peuvent encore promettre 30 cartons pour les semaines 1–2 et 10 pour les semaines 3–4.")}]},
  {l:"compare",neutral:true,h:_("Time fences","Les horizons de planification"),
   left:{h:_("Frozen zone","Zone gelée"),items:_(["Next 1–2 weeks: materials bought, lines booked","Changes only with senior approval"],["1 à 2 semaines : matières achetées, lignes réservées","Changements seulement avec l’accord de la direction"])},
   right:{h:_("Slushy and liquid zones","Zones semi-ferme et libre"),items:_(["Weeks 3–8: changes possible within limits","Beyond: free to change; the plan follows the forecast"],["Semaines 3 à 8 : changements possibles dans certaines limites","Au-delà : libre ; le plan suit la prévision"])}}
 ]},
 {k:"num",q:_("Sauce: on hand 40, MPS receipt 120 in week 1 and 120 in week 3. Orders: 60 (wk 1), 70 (wk 2), 50 (wk 3), 30 (wk 4). What is ATP in week 1?","Sauce : stock 40, réception PDP de 120 en semaine 1 et de 120 en semaine 3. Commandes : 60 (sem. 1), 70 (sem. 2), 50 (sem. 3), 30 (sem. 4). Quel est l’ATP en semaine 1 ?"),a:30,tol:0,unit:_("cartons","cartons"),w:_("40 + 120 − (60 + 70) = 30.","40 + 120 − (60 + 70) = 30.")},
 {k:"num",q:_("Same data. What is ATP in week 3?","Mêmes données. Quel est l’ATP en semaine 3 ?"),a:40,tol:0,unit:_("cartons","cartons"),w:_("120 − (50 + 30) = 40.","120 − (50 + 30) = 40.")},
 {k:"mcq",q:_("In week 1 sales asks to swap the date biscuits on line 2 for chocolate. Materials are already in the plant and the line is booked. What does the frozen fence imply?","En semaine 1, les ventes demandent de remplacer les biscuits aux dattes par du chocolat sur la ligne 2. Matières déjà à l’usine, ligne réservée. Qu’implique l’horizon gelé ?"),
  o:_(["Do it: the customer is always king","Only with senior approval, after costing the disruption","Refuse every change, whatever the reason","Change the forecast instead of the plan"],["Le faire : le client est toujours roi","Seulement avec l’accord de la direction, après chiffrage de la perturbation","Refuser tout changement, quelle qu’en soit la raison","Changer la prévision plutôt que le plan"]),a:1,
  w:_("Frozen does not mean impossible; it means the cost of change is high enough to need a decision.","Gelé ne veut pas dire impossible ; cela veut dire que le coût du changement exige une décision.")}
 ]},

{id:"sim4l2",min:15,t:_("MRP by hand","Le MRP à la main"),
 goals:_(["Read a bill of materials","Calculate gross and net requirements level by level","Offset planned orders by lead time"],["Lire une nomenclature","Calculer besoins bruts et nets niveau par niveau","Décaler les ordres planifiés du délai"]),
 steps:[
 {k:"vis",v:"mind",h:_("Bill of materials: Atlas gift box","Nomenclature : coffret cadeau Atlas"),
  layout:"tree",center:_("Gift box · LT 1 wk","Coffret · délai 1 sem."),
  branches:[
   {h:_("Tray × 2","Plateau × 2"),ic:"factory",p:_("Level 1 · made in-house · lead time 2 weeks","Niveau 1 · fabriqué · délai 2 semaines"),kids:_(["Biscuit pack × 3 (level 2, lead time 1 week)"],["Paquet de biscuits × 3 (niveau 2, délai 1 semaine)"])},
   {h:_("Sleeve × 1","Fourreau × 1"),ic:"doc",p:_("Level 1 · bought, lead time 1 week","Niveau 1 · acheté, délai 1 semaine"),kids:_(["Printed by a Casablanca supplier"],["Imprimé par un fournisseur casablancais"])}]},
 {k:"vis",v:"deck",h:_("The MRP logic","La logique du MRP"),
  slides:[
  {l:"flow",h:_("Five steps for every item","Cinq étapes pour chaque article"),steps:[
    {h:_("Gross requirement","Besoin brut"),p:_("From the MPS for the top item; from parents’ planned releases × quantity per for the others.","Issu du PDP pour l’article de tête ; des lancements planifiés des parents × quantité par lien pour les autres.")},
    {h:_("Net requirement","Besoin net"),p:_("Gross − projected on hand − scheduled receipts (+ safety stock if any).","Brut − stock prévisionnel − réceptions attendues (+ stock de sécurité éventuel).")},
    {h:_("Planned receipt","Réception planifiée"),p:_("The net requirement, rounded to the lot-sizing rule (lot-for-lot here).","Le besoin net, arrondi selon la règle de lot (lot pour lot ici).")},
    {h:_("Planned release","Lancement planifié"),p:_("The receipt moved back by the item’s lead time.","La réception avancée du délai de l’article.")},
    {h:_("Explode","Éclater"),p:_("Releases become gross requirements of the components.","Les lancements deviennent les besoins bruts des composants.")}]},
  {l:"flow",h:_("Gift box (LT 1 week, on hand 20)","Coffret (délai 1 semaine, stock 20)"),steps:[
    {h:_("Gross","Brut"),p:_("MPS: 100 in week 5, 150 in week 6.","PDP : 100 en semaine 5, 150 en semaine 6.")},
    {h:_("Net","Net"),p:_("Week 5: 100 − 20 = 80. Week 6: 150.","Semaine 5 : 100 − 20 = 80. Semaine 6 : 150.")},
    {h:_("Releases","Lancements"),p:_("80 in week 4, 150 in week 5.","80 en semaine 4, 150 en semaine 5.")}]},
  {l:"flow",h:_("Tray (2 per box, LT 2 weeks, on hand 60)","Plateau (2 par coffret, délai 2 semaines, stock 60)"),steps:[
    {h:_("Gross","Brut"),p:_("2 × releases of the box: 160 in week 4, 300 in week 5.","2 × lancements du coffret : 160 en semaine 4, 300 en semaine 5.")},
    {h:_("Net","Net"),p:_("Week 4: 160 − 60 = 100. Week 5: 300.","Semaine 4 : 160 − 60 = 100. Semaine 5 : 300.")},
    {h:_("Releases","Lancements"),p:_("100 in week 2, 300 in week 3.","100 en semaine 2, 300 en semaine 3.")}]},
  {l:"flow",h:_("Biscuit pack (3 per tray, LT 1 week, on hand 0)","Paquet de biscuits (3 par plateau, délai 1 semaine, stock 0)"),steps:[
    {h:_("Gross","Brut"),p:_("3 × releases of the tray: 300 in week 2, 900 in week 3.","3 × lancements du plateau : 300 en semaine 2, 900 en semaine 3.")},
    {h:_("Net","Net"),p:_("The same, with no stock.","Identique, faute de stock.")},
    {h:_("Releases","Lancements"),p:_("300 in week 1, 900 in week 2.","300 en semaine 1, 900 en semaine 2.")}]}
 ]},
 {k:"num",q:_("Now the sleeve: 1 per box, lead time 1 week, 50 on hand. Gross requirements come from the box releases (80 in week 4, 150 in week 5). What is the net requirement in week 4?","Passons au fourreau : 1 par coffret, délai 1 semaine, 50 en stock. Les besoins bruts viennent des lancements du coffret (80 en semaine 4, 150 en semaine 5). Quel est le besoin net en semaine 4 ?"),a:30,tol:0,unit:_("sleeves","fourreaux"),w:_("80 − 50 = 30.","80 − 50 = 30.")},
 {k:"num",q:_("In which week must the order for those 30 sleeves be released? (Enter the week number.)","En quelle semaine faut-il lancer la commande de ces 30 fourreaux ? (Entrez le numéro de semaine.)"),a:3,tol:0,unit:_("week","semaine"),w:_("Needed in week 4, lead time 1 week: release in week 3. The 150 for week 5 are released in week 4.","Besoin en semaine 4, délai 1 semaine : lancement en semaine 3. Les 150 de la semaine 5 sont lancés en semaine 4.")},
 {k:"num",q:_("A scheduled receipt of 40 trays is already due in week 4. Recalculate the tray net requirement for week 4.","Une réception attendue de 40 plateaux est déjà prévue en semaine 4. Recalculez le besoin net en plateaux de la semaine 4."),a:60,tol:0,unit:_("trays","plateaux"),w:_("160 − 60 on hand − 40 scheduled = 60. The release in week 2 falls to 60, and biscuit packs needed in week 2 fall to 180.","160 − 60 en stock − 40 attendus = 60. Le lancement de la semaine 2 tombe à 60, et les paquets nécessaires en semaine 2 à 180.")},
 {k:"order",q:_("Put the MRP processing steps for one item in order.","Remettez dans l’ordre les étapes de calcul MRP pour un article."),
  items:_(["Take gross requirements from the parent’s planned releases","Subtract projected stock and scheduled receipts","Apply the lot-sizing rule","Offset by the lead time to get planned releases","Pass releases down as gross requirements of the components"],["Prendre les besoins bruts des lancements du parent","Retrancher stock prévisionnel et réceptions attendues","Appliquer la règle de lot","Décaler du délai pour obtenir les lancements","Transmettre les lancements comme besoins bruts des composants"]),
  w:_("MRP works level by level from the top, which is why low-level coding matters when one component is used at several levels.","Le MRP travaille niveau par niveau depuis le haut, d’où l’importance du codage au plus bas niveau quand un composant apparaît à plusieurs niveaux.")}
 ]},

{id:"sim4l3",min:13,t:_("MRP II, capacity and DDMRP","MRP II, capacité et DDMRP"),
 goals:_(["Check a plan with rough-cut capacity","Explain what MRP II adds","Size a DDMRP buffer and decide when to order"],["Vérifier un plan par la capacité globale","Expliquer ce qu’apporte le MRP II","Dimensionner un tampon DDMRP et décider quand commander"]),
 steps:[
 {k:"vis",v:"deck",h:_("Materials are not enough","Les matières ne suffisent pas"),
  slides:[
  {l:"flow",h:_("From MRP to MRP II","Du MRP au MRP II"),steps:[
    {h:_("MRP","MRP"),p:_("Materials only. Assumes infinite capacity.","Matières seulement. Suppose une capacité infinie.")},
    {h:_("Closed-loop MRP","MRP en boucle fermée"),p:_("Adds capacity checks: rough-cut against the MPS, detailed (CRP) against MRP orders.","Ajoute les contrôles de capacité : global face au PDP, détaillé (CRP) face aux ordres MRP.")},
    {h:_("MRP II","MRP II"),p:_("Manufacturing resource planning: links S&OP, MPS, MRP, capacity and finance in one system. The ancestor of today’s ERP.","Management des ressources de production : relie S&OP, PDP, MRP, capacité et finance en un système. L’ancêtre des ERP actuels.")}]},
  {l:"flow",h:_("Rough-cut capacity check, worked","Contrôle de capacité globale, exemple résolu"),steps:[
    {h:_("Load","Charge"),p:_("MPS for week 12: 5,000 cartons × 0.03 oven hours = 150 hours.","PDP de la semaine 12 : 5 000 cartons × 0,03 heure de four = 150 heures.")},
    {h:_("Capacity","Capacité"),p:_("Two shifts: 120 oven hours.","Deux équipes : 120 heures de four.")},
    {h:_("Result","Résultat"),p:_("Load 125% of capacity. Add a shift, move volume to week 11, or change the MPS.","Charge à 125 % de la capacité. Ajouter une équipe, avancer du volume en semaine 11, ou modifier le PDP.")}]},
  {l:"compare",neutral:true,h:_("Classic MRP and DDMRP","MRP classique et DDMRP"),
   left:{h:_("Classic MRP","MRP classique"),items:_(["Every item planned from the forecast, all the way down","A forecast error at the top ripples through every level: nervousness","Long cumulative lead times"],["Chaque article planifié depuis la prévision, jusqu’en bas","Une erreur en tête se propage à tous les niveaux : nervosité","Délais cumulés longs"])},
   right:{h:_("Demand-driven MRP","MRP piloté par la demande"),items:_(["Strategic buffers at chosen points decouple the chain","Each buffer replenishes from actual demand, within zones","Shorter, protected lead times; MRP logic kept between buffers"],["Des tampons stratégiques à des points choisis découplent la chaîne","Chaque tampon se recomplète sur la demande réelle, par zones","Délais plus courts et protégés ; la logique MRP est conservée entre tampons"])}},
  {l:"flow",h:_("A DDMRP buffer, worked: cocoa","Un tampon DDMRP, exemple résolu : cacao"),steps:[
    {h:_("Inputs","Données"),p:_("Average daily usage 100 kg; decoupled lead time 10 days; lead-time factor 0.5; variability factor 0.5; minimum order 400 kg; order cycle 5 days.","Consommation moyenne 100 kg/jour ; délai découplé 10 jours ; facteur délai 0,5 ; facteur variabilité 0,5 ; minimum de commande 400 kg ; cycle de commande 5 jours.")},
    {h:_("Yellow","Jaune"),p:_("Usage × lead time = 1,000 kg.","Consommation × délai = 1 000 kg.")},
    {h:_("Red","Rouge"),p:_("Base 1,000 × 0.5 = 500, plus safety 500 × 0.5 = 250: 750 kg.","Base 1 000 × 0,5 = 500, plus sécurité 500 × 0,5 = 250 : 750 kg.")},
    {h:_("Green","Vert"),p:_("Largest of minimum order 400, yellow × lead-time factor 500, order cycle × usage 500: 500 kg. Top of green = 750 + 1,000 + 500 = 2,250 kg.","Le plus grand entre minimum 400, jaune × facteur délai 500, cycle × consommation 500 : 500 kg. Haut du vert = 750 + 1 000 + 500 = 2 250 kg.")}]},
  {l:"big",kick:_("When to order","Quand commander"),big:_("Net flow position = on hand + on order − qualified demand","Position de flux net = stock + en commande − demande qualifiée"),sub:_("Qualified demand is orders due today, past due, and spikes inside the horizon. When the net flow position is at or below the top of yellow, order up to the top of green.","La demande qualifiée regroupe les commandes du jour, en retard, et les pics dans l’horizon. Quand la position de flux net est au niveau du haut du jaune ou en dessous, on commande jusqu’au haut du vert.")}
 ]},
 {k:"num",q:_("Cocoa buffer above. On hand 900 kg, on order 800 kg, qualified demand 300 kg. What is the net flow position?","Tampon de cacao ci-dessus. Stock 900 kg, en commande 800 kg, demande qualifiée 300 kg. Quelle est la position de flux net ?"),a:1400,tol:0,unit:_("kg","kg"),w:_("900 + 800 − 300 = 1,400 kg.","900 + 800 − 300 = 1 400 kg.")},
 {k:"num",q:_("Top of yellow is 750 + 1,000 = 1,750 kg, so an order is due. How much should be ordered?","Le haut du jaune vaut 750 + 1 000 = 1 750 kg : il faut commander. Quelle quantité ?"),a:850,tol:0,unit:_("kg","kg"),w:_("Top of green 2,250 − 1,400 = 850 kg.","Haut du vert 2 250 − 1 400 = 850 kg.")},
 {k:"num",q:_("The oven needs 0.04 hours per carton and has 140 hours a week. What is the maximum MPS for the week, in cartons?","Le four demande 0,04 heure par carton et dispose de 140 heures par semaine. Quel est le PDP maximum de la semaine, en cartons ?"),a:3500,tol:0,unit:_("cartons","cartons"),w:_("140 ÷ 0.04 = 3,500 cartons.","140 ÷ 0,04 = 3 500 cartons.")},
 {k:"mcq",q:_("Atlas’s planners complain that MRP messages change every night after small forecast updates. Which response addresses the cause?","Les planificateurs d’Atlas se plaignent que les messages MRP changent chaque nuit après de petites mises à jour de la prévision. Quelle réponse traite la cause ?"),
  o:_(["Run MRP less often, for example weekly","Decoupling buffers at strategic points so forecast noise stops spreading (DDMRP)","Increase all lead times to absorb the changes","Switch off the forecast and plan on firm customer orders only"],["Lancer le MRP moins souvent, par exemple chaque semaine","Des tampons de découplage aux points clés pour stopper le bruit de prévision (DDMRP)","Allonger tous les délais pour absorber les changements","Couper la prévision et planifier sur les seules commandes fermes des clients"]),a:1,
  w:_("Nervousness comes from dependent planning across many levels. Buffers break the chain into shorter, independent segments.","La nervosité vient de la planification dépendante sur de nombreux niveaux. Les tampons coupent la chaîne en segments plus courts et indépendants.")}
 ]}
],
quiz:[
 {q:_("On hand 30, MPS 100 in week 1, orders 50 and 60 in weeks 1–2, next MPS week 3. ATP week 1?","Stock 30, PDP 100 en semaine 1, commandes 50 et 60 en semaines 1–2, prochain PDP semaine 3. ATP semaine 1 ?"),o:_(["20","80","130","−20"],["20","80","130","−20"]),a:0,w:_("30 + 100 − 110 = 20.","30 + 100 − 110 = 20.")},
 {q:_("Parent release 50 in week 6; 4 components per parent; component LT 2. Component gross requirement?","Lancement parent 50 en semaine 6 ; 4 composants par parent ; délai composant 2. Besoin brut du composant ?"),o:_(["200 in week 6","200 in week 4","50 in week 4","200 in week 8"],["200 en semaine 6","200 en semaine 4","50 en semaine 4","200 en semaine 8"]),a:0,w:_("Gross requirement falls when the parent is released; the component’s own release is then week 4.","Le besoin brut tombe au lancement du parent ; le lancement du composant est ensuite en semaine 4.")},
 {q:_("Gross 300, on hand 80, scheduled receipt 100. Net?","Brut 300, stock 80, réception attendue 100. Net ?"),o:_(["120","220","300","20"],["120","220","300","20"]),a:0,w:_("300 − 80 − 100 = 120.","300 − 80 − 100 = 120.")},
 {q:_("What does MRP II add to MRP?","Qu’ajoute le MRP II au MRP ?"),o:_(["Statistical demand forecasting","Capacity and finance in a closed loop","Kanban pull signals","Nothing of real substance"],["La prévision statistique","Capacité et finance en boucle fermée","Les signaux kanban","Rien de vraiment substantiel"]),a:1,w:_("Manufacturing resource planning.","Management des ressources de production.")},
 {q:_("In DDMRP, you order when the net flow position is…","En DDMRP, on commande quand la position de flux net est…"),o:_(["Above top of green","At or below top of yellow","In green","Zero"],["Au-dessus du haut du vert","Au niveau ou sous le haut du jaune","Dans le vert","Nulle"]),a:1,w:_("Then order up to top of green.","On commande alors jusqu’au haut du vert.")}
]};

M[4] = {id:"sim5", t:_("Capacity, scheduling and bottlenecks","Capacité, ordonnancement et goulots"),
lessons:[
{id:"sim5l1",min:11,t:_("Measuring capacity","Mesurer la capacité"),
 goals:_(["Calculate rated capacity","Calculate OEE","Find the bottleneck of a line"],["Calculer la capacité nominale","Calculer le TRS","Trouver le goulot d’une ligne"]),
 steps:[
 {k:"vis",v:"deck",h:_("What a line can really do","Ce qu’une ligne peut vraiment faire"),
  slides:[
  {l:"big",kick:_("Rated capacity","Capacité nominale"),big:_("Available time × utilisation × efficiency","Temps disponible × utilisation × efficience"),sub:_("Two shifts × 8 hours × 5 days = 80 hours. Utilisation 90% (breaks, changeovers), efficiency 95% (speed against standard): 80 × 0.9 × 0.95 = 68.4 standard hours a week.","Deux équipes × 8 heures × 5 jours = 80 heures. Utilisation 90 % (pauses, changements de série), efficience 95 % (vitesse face au standard) : 80 × 0,9 × 0,95 = 68,4 heures standard par semaine.")},
  {l:"flow",h:_("OEE: overall equipment effectiveness","TRS : taux de rendement synthétique"),steps:[
    {h:_("Availability","Disponibilité"),p:_("Running time ÷ planned time. Breakdowns and changeovers eat it.","Temps de marche ÷ temps planifié. Pannes et changements de série le réduisent.")},
    {h:_("Performance","Performance"),p:_("Actual speed ÷ ideal speed. Micro-stops and slow running.","Vitesse réelle ÷ vitesse idéale. Micro-arrêts et ralentissements.")},
    {h:_("Quality","Qualité"),p:_("Good units ÷ total units. Broken biscuits, mislabelled cartons.","Unités bonnes ÷ unités produites. Biscuits cassés, cartons mal étiquetés.")},
    {h:_("OEE","TRS"),p:_("The product: 0.90 × 0.85 × 0.98 ≈ 75%. World-class lines are often quoted around 85%.","Le produit : 0,90 × 0,85 × 0,98 ≈ 75 %. On cite souvent 85 % pour les meilleures lignes.")}]},
  {l:"bars",h:_("Biscuit line, units per hour by step","Ligne biscuits, unités par heure par étape"),rows:[
    {lab:_("Mixing","Pétrissage"),v:600,val:_("600","600")},{lab:_("Forming","Formage"),v:550,val:_("550","550")},{lab:_("Oven","Four"),v:450,val:_("450","450"),c:"#C2782A"},{lab:_("Packing","Emballage"),v:500,val:_("500","500")}],
   note:_("The line cannot produce more than 450 an hour, whatever the other steps do. An hour lost at the oven is an hour lost for the plant; an hour lost at mixing is often a mirage.","La ligne ne peut produire plus de 450 par heure, quoi que fassent les autres étapes. Une heure perdue au four est une heure perdue pour l’usine ; une heure perdue au pétrissage est souvent un mirage.")}
 ]},
 {k:"num",q:_("The sauce line runs 3 shifts of 8 hours, 6 days a week. Utilisation 85%, efficiency 90%. What is the rated capacity in standard hours per week? (One decimal.)","La ligne sauces tourne en 3 équipes de 8 heures, 6 jours par semaine. Utilisation 85 %, efficience 90 %. Quelle est la capacité nominale en heures standard par semaine ? (Une décimale.)"),a:110.2,tol:0.1,unit:_("hours","heures"),h:_("144 × 0.85 × 0.90","144 × 0,85 × 0,90"),w:_("144 × 0.765 = 110.16 ≈ 110.2 hours.","144 × 0,765 = 110,16 ≈ 110,2 heures.")},
 {k:"num",q:_("Availability 80%, performance 90%, quality 95%. What is the OEE, in percent? (One decimal.)","Disponibilité 80 %, performance 90 %, qualité 95 %. Quel est le TRS, en pourcentage ? (Une décimale.)"),a:68.4,tol:0.1,unit:_("%","%"),w:_("0.80 × 0.90 × 0.95 = 0.684. Availability is the weakest factor: start there.","0,80 × 0,90 × 0,95 = 0,684. La disponibilité est le facteur le plus faible : commencez par là.")},
 {k:"mcq",q:_("Atlas can buy a faster mixer (+150 units an hour) or a second packing machine. Which raises line output?","Atlas peut acheter un pétrin plus rapide (+150 unités par heure) ou une deuxième machine d’emballage. Laquelle augmente la production de la ligne ?"),
  o:_(["The mixer, as it is faster","The second packing machine","Both raise it equally","Neither, unless the oven improves"],["Le pétrin, car il est plus rapide","La seconde machine d’emballage","Les deux l’augmentent autant","Aucune, sauf si le four est amélioré"]),a:3,
  w:_("Output is set by the oven at 450. Investing elsewhere only builds work in progress.","La production est fixée par le four, à 450. Investir ailleurs ne fait que créer des en-cours.")}
 ]},

{id:"sim5l2",min:12,t:_("Scheduling rules","Les règles d’ordonnancement"),
 goals:_(["Sequence jobs by SPT and EDD","Calculate flow time and tardiness","Choose a rule for the objective"],["Séquencer les ordres par SPT et EDD","Calculer temps de passage et retards","Choisir une règle selon l’objectif"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four jobs, one oven","Quatre ordres, un four"),
  slides:[
  {l:"flow",h:_("The jobs (days, all available today)","Les ordres (jours, tous disponibles aujourd’hui)"),steps:[
    {h:_("J1","J1"),p:_("Processing 4, due day 6.","Durée 4, dû au jour 6.")},
    {h:_("J2","J2"),p:_("Processing 2, due day 4.","Durée 2, dû au jour 4.")},
    {h:_("J3","J3"),p:_("Processing 6, due day 14.","Durée 6, dû au jour 14.")},
    {h:_("J4","J4"),p:_("Processing 3, due day 8.","Durée 3, dû au jour 8.")}]},
  {l:"compare",neutral:true,h:_("Two rules compared","Deux règles comparées"),
   left:{h:_("SPT: shortest processing time first","SPT : durée la plus courte d’abord"),items:_(["Order J2, J4, J1, J3; completion 2, 5, 9, 15","Average flow time 31 ÷ 4 = 7.75 days","Tardiness: J1 3 days, J3 1 day; total 4"],["Ordre J2, J4, J1, J3 ; fins 2, 5, 9, 15","Temps de passage moyen 31 ÷ 4 = 7,75 jours","Retards : J1 3 jours, J3 1 jour ; total 4"])},
   right:{h:_("EDD: earliest due date first","EDD : date due la plus proche d’abord"),items:_(["Order J2, J1, J4, J3; completion 2, 6, 9, 15","Average flow time 32 ÷ 4 = 8 days","Tardiness: J4 1 day, J3 1 day; total 2"],["Ordre J2, J1, J4, J3 ; fins 2, 6, 9, 15","Temps de passage moyen 32 ÷ 4 = 8 jours","Retards : J4 1 jour, J3 1 jour ; total 2"])}},
  {l:"big",kick:_("The rule of thumb","La règle pratique"),big:_("SPT minimises average flow time and WIP. EDD minimises maximum lateness.","SPT minimise le temps de passage moyen et les en-cours. EDD minimise le retard maximal."),sub:_("Neither is best for everything. In food, changeover sequence (light to dark, mild to spicy, allergen-free first) often matters more than either.","Aucune n’est la meilleure partout. En agroalimentaire, l’ordre des changements de série (du clair au foncé, du doux au piquant, sans allergène d’abord) compte souvent davantage.")}
 ]},
 {k:"order",q:_("Five sauce jobs with processing times A 5, B 2, C 8, D 3, E 6 days. Put them in SPT order.","Cinq ordres de sauce de durées A 5, B 2, C 8, D 3, E 6 jours. Mettez-les dans l’ordre SPT."),
  items:_(["B (2 days)","D (3 days)","A (5 days)","E (6 days)","C (8 days)"],["B (2 jours)","D (3 jours)","A (5 jours)","E (6 jours)","C (8 jours)"]),w:_("Completion times 2, 5, 10, 16, 24.","Fins à 2, 5, 10, 16, 24.")},
 {k:"num",q:_("Using that SPT order (completions 2, 5, 10, 16, 24), what is the average flow time? (One decimal.)","Avec cet ordre SPT (fins à 2, 5, 10, 16, 24), quel est le temps de passage moyen ? (Une décimale.)"),a:11.4,tol:0.05,unit:_("days","jours"),w:_("57 ÷ 5 = 11.4 days.","57 ÷ 5 = 11,4 jours.")},
 {k:"num",q:_("Due dates are A 9, B 4, C 20, D 6, E 14. With the SPT sequence, what is the total tardiness in days?","Les dates dues sont A 9, B 4, C 20, D 6, E 14. Avec la séquence SPT, quel est le retard total en jours ?"),a:7,tol:0,unit:_("days","jours"),h:_("Compare each completion with its due date: B 2/4, D 5/6, A 10/9, E 16/14, C 24/20.","Comparez chaque fin à sa date due : B 2/4, D 5/6, A 10/9, E 16/14, C 24/20.")
  ,w:_("A 1 + E 2 + C 4 = 7 days.","A 1 + E 2 + C 4 = 7 jours.")},
 {k:"mcq",q:_("A retailer charges penalties for any late delivery and the biggest penalty grows with lateness. Which rule should the scheduler start from?","Une enseigne applique des pénalités à tout retard, croissantes avec la durée du retard. De quelle règle l’ordonnanceur doit-il partir ?"),o:_(["SPT","EDD","First come, first served","Longest job first"],["SPT","EDD","Premier arrivé, premier servi","Le plus long d’abord"]),a:1,w:_("EDD minimises the maximum lateness.","EDD minimise le retard maximal.")}
 ]},

{id:"sim5l3",min:11,t:_("Managing the bottleneck","Piloter le goulot"),
 goals:_(["Apply the five focusing steps of the theory of constraints","Explain drum-buffer-rope","Write the deliverable: an inventory and capacity plan for Atlas"],["Appliquer les cinq étapes de la théorie des contraintes","Expliquer le tambour-tampon-corde","Rédiger le livrable : un plan stocks et capacité pour Atlas"]),
 steps:[
 {k:"vis",v:"deck",h:_("The theory of constraints","La théorie des contraintes"),
  slides:[
  {l:"flow",h:_("Five focusing steps","Cinq étapes de focalisation"),steps:[
    {h:_("1. Identify","1. Identifier"),p:_("Find the constraint: the oven.","Trouver la contrainte : le four.")},
    {h:_("2. Exploit","2. Exploiter"),p:_("Never let it stop: staggered breaks, quick changeovers, quality check before the oven, not after.","Ne jamais l’arrêter : pauses décalées, changements rapides, contrôle qualité avant le four, pas après.")},
    {h:_("3. Subordinate","3. Subordonner"),p:_("Pace everything else to it. Mixing faster than the oven only builds dough that goes stale.","Caler tout le reste sur lui. Pétrir plus vite que le four ne fait que produire de la pâte qui rassit.")},
    {h:_("4. Elevate","4. Élever"),p:_("Only then invest: a second oven, a third shift.","Seulement ensuite investir : un deuxième four, une troisième équipe.")},
    {h:_("5. Repeat","5. Recommencer"),p:_("The constraint moves, perhaps to packing. Start again.","La contrainte se déplace, peut-être à l’emballage. Recommencer.")}]},
  {l:"icons",h:_("Drum, buffer, rope","Tambour, tampon, corde"),items:[
    {ic:"clock",h:_("Drum","Tambour"),p:_("The bottleneck’s schedule sets the beat for the plant.","Le programme du goulot donne le rythme de l’usine.")},
    {ic:"alert",h:_("Buffer","Tampon"),p:_("A time buffer of work in front of the oven, so upstream hiccups never starve it.","Un tampon de travail en temps devant le four, pour qu’aucun aléa amont ne l’affame.")},
    {ic:"target",h:_("Rope","Corde"),p:_("Material is released to the line only as fast as the oven consumes it.","Les matières ne sont lancées qu’au rythme où le four les consomme.")}]}
 ]},
 {k:"num",q:_("The oven runs 450 units an hour and the contribution margin is €0.40 per unit. What does one lost hour at the oven cost Atlas in margin, in euros?","Le four produit 450 unités par heure et la marge sur coût variable est de 0,40 € par unité. Combien coûte à Atlas une heure perdue au four, en marge, en euros ?"),a:180,tol:0,unit:_("€","€"),w:_("450 × 0.40 = €180 per hour, which is why a 15-minute quicker changeover at the oven can justify spending that would never pay off at mixing.","450 × 0,40 = 180 € par heure : c’est pourquoi gagner 15 minutes de changement au four peut justifier une dépense qui ne serait jamais rentable au pétrissage.")},
 {k:"sort",q:_("Which focusing step does each action belong to?","À quelle étape de focalisation appartient chaque action ?"),cats:_(["Exploit","Subordinate","Elevate"],["Exploiter","Subordonner","Élever"]),
  items:[[_("Stagger lunch breaks so the oven never stops","Décaler les déjeuners pour que le four ne s’arrête jamais"),0],[_("Slow the mixer to the oven’s pace","Ralentir le pétrin au rythme du four"),1],[_("Install a second tunnel oven","Installer un deuxième four tunnel"),2],[_("Move the broken-biscuit check before the oven","Placer le contrôle des biscuits cassés avant le four"),0],[_("Release dough only when the oven buffer drops","Ne lancer la pâte que quand le tampon du four baisse"),1]],
  w:_("Exploit and subordinate are nearly free. Elevating costs money and should come last.","Exploiter et subordonner ne coûtent presque rien. Élever coûte de l’argent et doit venir en dernier.")},
 {k:"multi",q:_("Your deliverable is an inventory and capacity plan for Atlas’s biscuit family. Which elements must it contain? Select all that apply.","Votre livrable est un plan stocks et capacité pour la famille biscuits d’Atlas. Quels éléments doit-il contenir ? Sélectionnez toutes les bonnes réponses."),
  o:_(["ABC/XYZ classification of materials with a policy per class","EOQ, safety stock and reorder point for the A items, with the service level chosen","The production strategy and decoupling point for each market","An MRP run for the gift box with planned releases","A capacity check of the oven against the MPS, with the bottleneck actions","Every supplier’s bank details"],["La classification ABC/XYZ des matières avec une politique par classe","Quantité économique, stock de sécurité et point de commande des articles A, avec le niveau de service retenu","La stratégie de production et le point de découplage pour chaque marché","Un calcul MRP du coffret avec les lancements planifiés","Un contrôle de capacité du four face au PDP, avec les actions sur le goulot","Les coordonnées bancaires de chaque fournisseur"]),a:[0,1,2,3,4],
  w:_("Each element ties back to a module. Together they show the plant can serve the S&OP plan from course 1 at a known stock cost.","Chaque élément renvoie à un module. Ensemble, ils montrent que l’usine peut servir le plan S&OP du cours 1 à un coût de stock connu.")}
 ]}
],
quiz:[
 {q:_("80 available hours, utilisation 90%, efficiency 90%. Rated capacity?","80 heures disponibles, utilisation 90 %, efficience 90 %. Capacité nominale ?"),o:_(["64.8","72","80","58.3"],["64,8","72","80","58,3"]),a:0,w:_("80 × 0.81 = 64.8.","80 × 0,81 = 64,8.")},
 {q:_("OEE with 90%, 90%, 90%?","TRS avec 90 %, 90 %, 90 % ?"),o:_(["90%","81%","72.9%","70%"],["90 %","81 %","72,9 %","70 %"]),a:2,w:_("0.9³ = 0.729.","0,9³ = 0,729.")},
 {q:_("Steps at 300, 250, 400 units/h. Line output?","Étapes à 300, 250, 400 unités/h. Production de la ligne ?"),o:_(["250","300","317","400"],["250","300","317","400"]),a:0,w:_("The slowest step.","L’étape la plus lente.")},
 {q:_("Which rule minimises average flow time?","Quelle règle minimise le temps de passage moyen ?"),o:_(["EDD","SPT","FCFS","LPT"],["EDD","SPT","Premier arrivé","Le plus long d’abord"]),a:1,w:_("Shortest processing time.","Durée la plus courte.")},
 {q:_("Second step of the theory of constraints?","Deuxième étape de la théorie des contraintes ?"),o:_(["Elevate","Exploit","Subordinate","Identify"],["Élever","Exploiter","Subordonner","Identifier"]),a:1,w:_("Identify, exploit, subordinate, elevate, repeat.","Identifier, exploiter, subordonner, élever, recommencer.")}
]};

window.SIEXAM = [
 {q:_("COGS €60m, average inventory €7.5m. Turns?","Coût des ventes 60 M€, stock moyen 7,5 M€. Rotation ?"),o:_(["6","8","7.5","10"],["6","8","7,5","10"]),a:1,w:_("60 ÷ 7.5 = 8.","60 ÷ 7,5 = 8.")},
 {q:_("Opening 300 at €2, buy 200 at €3, use 400. FIFO cost of usage?","Initial 300 à 2 €, achat 200 à 3 €, consommation 400. Coût FIFO ?"),o:_(["€900","€1,000","€1,100","€960"],["900 €","1 000 €","1 100 €","960 €"]),a:0,w:_("300×2 + 100×3 = 900.","300×2 + 100×3 = 900.")},
 {q:_("Same data, weighted average cost of usage?","Mêmes données, coût moyen pondéré de la consommation ?"),o:_(["€960","€900","€1,000","€1,100"],["960 €","900 €","1 000 €","1 100 €"]),a:0,w:_("€1,200 ÷ 500 = €2.40; 400 × 2.40 = €960.","1 200 € ÷ 500 = 2,40 € ; 400 × 2,40 = 960 €.")},
 {q:_("Same data, LIFO ending inventory value?","Mêmes données, valeur du stock final en LIFO ?"),o:_(["€200","€300","€240","€100"],["200 €","300 €","240 €","100 €"]),a:0,w:_("100 units of the oldest lot at €2.","100 unités du lot le plus ancien à 2 €.")},
 {q:_("Which statement about IAS 2 is correct?","Quelle affirmation sur l’IAS 2 est juste ?"),o:_(["It requires LIFO for all stock","It permits FIFO and weighted average, not LIFO","It permits any costing method","It only applies to raw materials"],["Elle impose le LIFO pour tout stock","Elle autorise FIFO et coût moyen, pas le LIFO","Elle autorise toute méthode de coût","Elle ne vise que les matières premières"]),a:1,w:_("LIFO is prohibited under IFRS.","Le LIFO est interdit en IFRS.")},
 {q:_("Item values 500, 300, 100, 60, 40 (k€). Share of the top two?","Valeurs 500, 300, 100, 60, 40 (k€). Part des deux premiers ?"),o:_(["50%","80%","60%","90%"],["50 %","80 %","60 %","90 %"]),a:1,w:_("800 ÷ 1,000 = 80%.","800 ÷ 1 000 = 80 %.")},
 {q:_("D 5,000, S €80, H €5. EOQ?","D 5 000, S 80 €, H 5 €. Quantité économique ?"),o:_(["400","283","160,000","200"],["400","283","160 000","200"]),a:0,w:_("√(800,000 ÷ 5) = √160,000 = 400.","√(800 000 ÷ 5) = √160 000 = 400.")},
 {q:_("Same data. Total annual ordering plus holding cost at the EOQ?","Mêmes données. Coût annuel total de commande et de possession à l’optimum ?"),o:_(["€1,000","€2,000","€4,000","€500"],["1 000 €","2 000 €","4 000 €","500 €"]),a:1,w:_("12.5 orders × €80 = €1,000; 200 × €5 = €1,000.","12,5 commandes × 80 € = 1 000 € ; 200 × 5 € = 1 000 €.")},
 {q:_("Daily demand 80, LT 7 days, σ daily 15, z 1.65. Safety stock?","Demande 80 par jour, délai 7 jours, σ journalier 15, z 1,65. Stock de sécurité ?"),o:_(["65","173","25","99"],["65","173","25","99"]),a:0,w:_("1.65 × 15 × √7 ≈ 1.65 × 15 × 2.646 ≈ 65.","1,65 × 15 × √7 ≈ 1,65 × 15 × 2,646 ≈ 65.")},
 {q:_("Same data. Reorder point?","Mêmes données. Point de commande ?"),o:_(["560","625","645","595"],["560","625","645","595"]),a:1,w:_("560 + 65 = 625.","560 + 65 = 625.")},
 {q:_("Periodic review: 50/day, R 14, L 6, safety 120. Order-up-to level?","Révision périodique : 50 par jour, R 14, L 6, sécurité 120. Niveau de recomplètement ?"),o:_(["1,000","1,120","820","420"],["1 000","1 120","820","420"]),a:1,w:_("50 × 20 + 120 = 1,120.","50 × 20 + 120 = 1 120.")},
 {q:_("Customer accepts 3 days; production takes 5, delivery 1. What strategy is needed?","Le client accepte 3 jours ; la production prend 5, la livraison 1. Quelle stratégie faut-il ?"),o:_(["Make to order, as usual","Make to stock (or ATO if the last steps are short)","Engineer to order for each customer","No stock at all, to cut costs"],["Production à la commande, comme d’habitude","Sur stock (ou ATO si les dernières étapes sont courtes)","Conception à la commande pour chaque client","Aucun stock du tout, pour réduire les coûts"]),a:1,w:_("6 days > 3: stock must sit closer to the customer.","6 jours > 3 : le stock doit être plus près du client.")},
 {q:_("D 240/h, L 0.25 h, α 0, C 20. Kanbans?","D 240/h, L 0,25 h, α 0, C 20. Kanbans ?"),o:_(["2","3","4","12"],["2","3","4","12"]),a:1,w:_("240 × 0.25 ÷ 20 = 3.","240 × 0,25 ÷ 20 = 3.")},
 {q:_("Throughput 120/h, flow time 3 h. WIP by Little’s law?","Débit 120/h, temps de passage 3 h. En-cours selon Little ?"),o:_(["40","123","360","117"],["40","123","360","117"]),a:2,w:_("120 × 3 = 360.","120 × 3 = 360.")},
 {q:_("Product A = 3 B. A released: 40 in week 5. B on hand 50, LT 2. Planned release of B?","Produit A = 3 B. A lancé : 40 en semaine 5. B en stock 50, délai 2. Lancement planifié de B ?"),o:_(["70 in week 3","120 in week 3","70 in week 5","120 in week 5"],["70 en semaine 3","120 en semaine 3","70 en semaine 5","120 en semaine 5"]),a:0,w:_("Gross 120 in week 5, net 70, released week 3.","Brut 120 en semaine 5, net 70, lancé en semaine 3.")},
 {q:_("MPS 4,000 units × 0.035 h; capacity 120 h. Load?","PDP 4 000 unités × 0,035 h ; capacité 120 h. Charge ?"),o:_(["117%","86%","100%","140%"],["117 %","86 %","100 %","140 %"]),a:0,w:_("140 ÷ 120 ≈ 117%.","140 ÷ 120 ≈ 117 %.")},
 {q:_("DDMRP: top of yellow 1,500, top of green 2,100. On hand 600, on order 900, qualified demand 200. Order?","DDMRP : haut du jaune 1 500, haut du vert 2 100. Stock 600, en commande 900, demande qualifiée 200. Commande ?"),o:_(["800","No order","600","1,300"],["800","Pas de commande","600","1 300"]),a:0,w:_("NFP 1,300 ≤ 1,500: order 2,100 − 1,300 = 800.","Position 1 300 ≤ 1 500 : commander 2 100 − 1 300 = 800.")},
 {q:_("Availability 85%, performance 95%, quality 99%. OEE?","Disponibilité 85 %, performance 95 %, qualité 99 %. TRS ?"),o:_(["80%","85%","76%","90%"],["80 %","85 %","76 %","90 %"]),a:0,w:_("0.85 × 0.95 × 0.99 ≈ 0.80.","0,85 × 0,95 × 0,99 ≈ 0,80.")},
 {q:_("Jobs (processing, due): P (3, 5), Q (1, 2), R (4, 10). EDD total tardiness?","Ordres (durée, date due) : P (3, 5), Q (1, 2), R (4, 10). Retard total en EDD ?"),o:_(["0","1","2","3"],["0","1","2","3"]),a:0,w:_("Q ends 1, P 4, R 8: all on time.","Q finit à 1, P à 4, R à 8 : tous à l’heure.")},
 {q:_("Where should a quality check be placed relative to a bottleneck?","Où placer un contrôle qualité par rapport au goulot ?"),o:_(["After it, at the end of the line","Before it, so it never handles bad units","It does not matter where","Remove the check entirely"],["Après le goulot, en fin de ligne","Avant, pour qu’il ne traite aucune pièce mauvaise","Peu importe, tant que le contrôle existe","Supprimer le contrôle"]),a:1,w:_("Bottleneck time is the plant’s time.","Le temps du goulot est le temps de l’usine.")}
];
})();
