/* Supply chain course — Demand Planning and S&OP. Modules 1–2. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SDM = window.SDM || [];

M[0] = {id:"sdm1", t:_("Understanding demand","Comprendre la demande"),
lessons:[
{id:"sdm1l1",min:10,t:_("Sales are not demand","Les ventes ne sont pas la demande"),
 goals:_(["Tell recorded sales from true demand","Recognise four ways history misleads a planner","Correct a sales history for a stockout"],["Distinguer ventes enregistrées et demande réelle","Reconnaître quatre façons dont l’historique trompe le planificateur","Corriger un historique de ventes après une rupture"]),
 steps:[
 {k:"vis",v:"deck",h:_("What the history actually records","Ce que l’historique enregistre vraiment"),
  intro:_("Atlas Foods: a Casablanca food manufacturer of about 900 people, making biscuits, sauces and couscous, selling through four regional warehouses in Morocco and exporting to France and Spain. You have just joined as demand planner.","Atlas Foods : un fabricant alimentaire de Casablanca d’environ 900 personnes, qui produit biscuits, sauces et couscous, vend via quatre entrepôts régionaux au Maroc et exporte vers la France et l’Espagne. Vous venez d’arriver comme planificateur de la demande."),
  slides:[
  {l:"big",kick:_("The first trap","Le premier piège"),big:_("A sales history records what you managed to deliver, not what customers wanted.","Un historique de ventes enregistre ce que vous avez réussi à livrer, pas ce que les clients voulaient."),sub:_("When the shelf was empty, demand still existed. It just left no trace in the system. Forecasting from raw sales builds yesterday’s shortages into tomorrow’s plan.","Quand le rayon était vide, la demande existait quand même. Elle n’a simplement laissé aucune trace dans le système. Prévoir à partir des ventes brutes inscrit les ruptures d’hier dans le plan de demain.")},
  {l:"icons",h:_("Four ways history misleads","Quatre façons dont l’historique trompe"),items:[
    {ic:"x",h:_("Stockouts","Ruptures"),p:_("Sales cap at available stock. Demand is “censored”.","Les ventes plafonnent au stock disponible. La demande est « censurée ».")},
    {ic:"tag",h:_("Promotions","Promotions"),p:_("A spike, then a dip as customers who stocked up buy less.","Un pic, puis un creux, car les clients qui ont stocké achètent moins.")},
    {ic:"clock",h:_("Calendar effects","Effets calendaires"),p:_("Ramadan, Eid, school holidays, months with five weekends.","Ramadan, Aïd, vacances scolaires, mois à cinq week-ends.")},
    {ic:"alert",h:_("One-offs","Événements ponctuels"),p:_("A large export order, a recall, a strike. Real, but not repeatable.","Une grosse commande export, un rappel, une grève. Réels, mais non reproductibles.")}]},
  {l:"flow",h:_("The four components of a demand series","Les quatre composantes d’une série de demande"),steps:[
    {h:_("Level","Niveau"),p:_("The average around which demand moves.","La moyenne autour de laquelle la demande évolue.")},
    {h:_("Trend","Tendance"),p:_("A steady rise or fall over time.","Une hausse ou une baisse régulière dans le temps.")},
    {h:_("Seasonality","Saisonnalité"),p:_("A pattern that repeats over a fixed period, such as each year.","Un schéma qui se répète sur une période fixe, comme chaque année.")},
    {h:_("Noise","Bruit"),p:_("Random variation that no method can predict. A good forecast does not chase it.","La variation aléatoire qu’aucune méthode ne peut prévoir. Une bonne prévision ne la poursuit pas.")}]}
 ]},
 {k:"num",q:_("Atlas sold 300 cartons of a sauce in a 30-day month, but the warehouse was out of stock for the last 10 days. Assuming demand was steady, what is the best estimate of true monthly demand, in cartons?","Atlas a vendu 300 cartons d’une sauce sur un mois de 30 jours, mais l’entrepôt était en rupture les 10 derniers jours. En supposant une demande régulière, quelle est la meilleure estimation de la demande mensuelle réelle, en cartons ?"),
  a:450, tol:0, unit:_("cartons","cartons"),
  h:_("300 cartons were sold in 20 days. Scale up to 30.","300 cartons ont été vendus en 20 jours. Ramenez à 30."),
  w:_("300 ÷ 20 × 30 = 450. Planning on 300 would repeat the shortage next month.","300 ÷ 20 × 30 = 450. Planifier sur 300 reproduirait la rupture le mois suivant.")},
 {k:"num",q:_("A biscuit normally sells 1,000 cartons a week. In a promotion week it sells 1,600; the following week only 800. What is the net extra volume the promotion generated, in cartons?","Un biscuit se vend normalement 1 000 cartons par semaine. En semaine de promotion, il en vend 1 600 ; la semaine suivante, seulement 800. Quel volume supplémentaire net la promotion a-t-elle généré, en cartons ?"),
  a:400, tol:0, unit:_("cartons","cartons"),
  h:_("Count the gain in the promotion week, then subtract the loss in the week after.","Comptez le gain de la semaine de promotion, puis retirez la perte de la semaine suivante."),
  w:_("+600 in the promotion week, −200 the week after: 400 net. Commercial teams usually quote the 600.","+600 la semaine de promotion, −200 la semaine suivante : 400 net. Les équipes commerciales citent en général les 600.")},
 {k:"sort",q:_("Before forecasting, what should the planner do with each data point?","Avant de prévoir, que doit faire le planificateur de chaque donnée ?"),cats:_(["Keep as it is","Adjust upwards","Remove or flag as one-off"],["Garder tel quel","Corriger à la hausse","Retirer ou signaler comme ponctuel"]),
  items:[[_("A normal month with full stock all month","Un mois normal avec du stock tout le mois"),0],[_("A month with a two-week stockout","Un mois avec deux semaines de rupture"),1],[_("A single export order ten times the usual size, not expected to repeat","Une commande export unique, dix fois la taille habituelle, sans suite prévue"),2],[_("Last year’s Ramadan peak","Le pic du Ramadan de l’an dernier"),0],[_("A week lost to a transport strike","Une semaine perdue à cause d’une grève des transports"),1]],
  w:_("Seasonal peaks are real demand and must stay. One-offs and shortages distort the base and must be corrected or isolated.","Les pics saisonniers sont une vraie demande et doivent rester. Les événements ponctuels et les ruptures faussent la base : il faut les corriger ou les isoler.")}
 ]},

{id:"sdm1l2",min:9,t:_("Where forecasts come from","D’où viennent les prévisions"),
 goals:_(["Tell independent from dependent demand","Choose between qualitative and quantitative methods","Place forecasting inside demand management"],["Distinguer demande indépendante et dépendante","Choisir entre méthodes qualitatives et quantitatives","Situer la prévision dans la gestion de la demande"]),
 steps:[
 {k:"vis",v:"deck",h:_("Forecast only what you must","Ne prévoir que ce qu’il faut"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of demand","Deux types de demande"),
   left:{h:_("Independent","Indépendante"),items:_(["Comes from the market","Finished biscuits, sauces, couscous","Must be forecast"],["Vient du marché","Biscuits, sauces et couscous finis","Doit être prévue"])},
   right:{h:_("Dependent","Dépendante"),items:_(["Derived from the production plan","Flour, sugar, packaging film","Calculated, not forecast (MRP, course 2)"],["Découle du plan de production","Farine, sucre, film d’emballage","Calculée, pas prévue (MRP, cours 2)"])}},
  {l:"compare",neutral:true,h:_("Two families of methods","Deux familles de méthodes"),
   left:{h:_("Qualitative","Qualitatives"),items:_(["Sales force input, expert panels, the Delphi method, market research","For new products or when history is missing or broken"],["Avis des commerciaux, panels d’experts, méthode Delphi, études de marché","Pour les nouveaux produits ou quand l’historique manque ou est rompu"])},
   right:{h:_("Quantitative","Quantitatives"),items:_(["Time series: moving averages, exponential smoothing, seasonal models","Causal: regression on price, promotions, weather","For stable products with good history"],["Séries chronologiques : moyennes mobiles, lissage exponentiel, modèles saisonniers","Causales : régression sur le prix, les promotions, la météo","Pour les produits stables avec un bon historique"])}},
  {l:"big",kick:_("Three laws of forecasting","Trois lois de la prévision"),big:_("Forecasts are always wrong. Aggregate forecasts are more accurate than detailed ones. Short-term forecasts are more accurate than long-term ones.","Les prévisions sont toujours fausses. Les prévisions agrégées sont plus justes que les prévisions détaillées. Les prévisions à court terme sont plus justes qu’à long terme."),sub:_("So a forecast should come with an estimate of its error, and plans should be made at the level of detail and horizon the decision actually needs.","Une prévision doit donc s’accompagner d’une estimation de son erreur, et les plans doivent être faits au niveau de détail et à l’horizon dont la décision a réellement besoin.")}
 ]},
 {k:"sort",q:_("Independent or dependent demand for Atlas?","Demande indépendante ou dépendante pour Atlas ?"),cats:_(["Independent","Dependent"],["Indépendante","Dépendante"]),
  items:[[_("Cartons of chocolate biscuits ordered by supermarkets","Cartons de biscuits au chocolat commandés par les supermarchés"),0],[_("Cocoa powder used in those biscuits","Cacao en poudre utilisé dans ces biscuits"),1],[_("Spare parts for customers’ dispensers sold separately","Pièces détachées de distributeurs vendues séparément aux clients"),0],[_("Cardboard cases for packing the biscuits","Caisses en carton pour emballer les biscuits"),1],[_("Jars of harissa sold to an export distributor","Pots de harissa vendus à un distributeur export"),0]],
  w:_("Spare parts sold to customers are independent demand even though they are components: what matters is who generates the demand.","Les pièces vendues aux clients sont une demande indépendante même si ce sont des composants : ce qui compte, c’est qui génère la demande.")},
 {k:"mcq",q:_("Atlas is launching a new date-filled biscuit with no sales history. Which approach fits best?","Atlas lance un nouveau biscuit fourré aux dattes, sans historique de ventes. Quelle approche convient le mieux ?"),
  o:_(["Exponential smoothing on last month’s biscuit sales","A qualitative forecast from sales input and a similar past launch’s curve","A three-month moving average of the whole biscuit range","Wait six months for sales history before forecasting"],["Un lissage exponentiel sur les ventes de biscuits du mois dernier","Une prévision qualitative : avis des commerciaux et courbe d’un lancement comparable","Une moyenne mobile sur trois mois de toute la gamme de biscuits","Attendre six mois d’historique de ventes avant de prévoir"]),a:1,
  w:_("Forecasting by analogy is the usual starting point for new products. Switch to statistical methods once enough history exists.","La prévision par analogie est le point de départ habituel pour un nouveau produit. On passe aux méthodes statistiques une fois l’historique suffisant.")},
 {k:"multi",q:_("Which statements are true? Select all that apply.","Quelles affirmations sont vraies ? Sélectionnez toutes les bonnes réponses."),
  o:_(["A forecast for all biscuits together is usually more accurate than one for each flavour","A 1-month forecast is usually more accurate than a 12-month forecast","A good method eventually produces forecasts with no error","Flour needs should be calculated from the production plan rather than forecast"],["Une prévision pour l’ensemble des biscuits est en général plus juste que pour chaque parfum","Une prévision à 1 mois est en général plus juste qu’à 12 mois","Une bonne méthode finit par produire des prévisions sans erreur","Les besoins en farine doivent être calculés à partir du plan de production plutôt que prévus"]),a:[0,1,3],
  w:_("Errors partly cancel out when you aggregate, and uncertainty grows with the horizon. No method removes error; good planning manages it.","Les erreurs se compensent en partie quand on agrège, et l’incertitude grandit avec l’horizon. Aucune méthode ne supprime l’erreur ; une bonne planification la gère.")}
 ]},

{id:"sdm1l3",min:9,t:_("The demand management process","Le processus de gestion de la demande"),
 goals:_(["Describe the four activities of demand management","Explain the order promising logic of available-to-promise","Spot the bullwhip effect and its causes"],["Décrire les quatre activités de la gestion de la demande","Expliquer la logique de promesse de commande du disponible à la vente","Repérer l’effet coup de fouet et ses causes"]),
 steps:[
 {k:"vis",v:"deck",h:_("More than a forecast","Plus qu’une prévision"),
  slides:[
  {l:"flow",h:_("Four activities","Quatre activités"),steps:[
    {h:_("Plan demand","Planifier la demande"),p:_("Forecast, then agree it with sales and marketing.","Prévoir, puis valider avec les ventes et le marketing.")},
    {h:_("Communicate","Communiquer"),p:_("Share the agreed demand plan with supply, finance and key customers.","Partager le plan validé avec la production, la finance et les clients clés.")},
    {h:_("Influence","Influencer"),p:_("Promotions, pricing and allocation shape demand towards what can be supplied profitably.","Promotions, prix et allocations orientent la demande vers ce qui peut être servi de façon rentable.")},
    {h:_("Manage and prioritise","Gérer et prioriser"),p:_("Promise orders against what is available, and decide who gets what when supply is short.","Promettre les commandes selon le disponible, et décider qui reçoit quoi en cas de pénurie.")}]},
  {l:"big",kick:_("Available-to-promise","Le disponible à la vente"),big:_("ATP = stock on hand + planned production − orders already promised.","Disponible à la vente = stock + production prévue − commandes déjà promises."),sub:_("It tells customer service what can be promised, by when, without breaking promises already made.","Il indique au service client ce qui peut être promis, et pour quand, sans casser les promesses déjà faites.")},
  {l:"bars",h:_("The bullwhip effect: order swings grow up the chain","L’effet coup de fouet : les variations de commandes grandissent en remontant la chaîne"),rows:[
    {lab:_("Consumers in shops","Consommateurs en magasin"),v:20,val:_("Small swings","Petites variations")},
    {lab:_("Retailers’ orders to Atlas","Commandes des distributeurs à Atlas"),v:45,val:_("Larger swings","Variations plus fortes")},
    {lab:_("Atlas production orders","Ordres de fabrication d’Atlas"),v:70,val:_("Larger still","Plus fortes encore")},
    {lab:_("Atlas orders to flour mills","Commandes d’Atlas aux minoteries"),v:100,val:_("Largest swings","Variations maximales")}],
   note:_("Causes: each stage forecasting from the orders it receives, ordering in batches, price promotions, and rationing games during shortages. Shared point-of-sale data is the main cure.","Causes : chaque maillon prévoit à partir des commandes reçues, commande par lots, promotions tarifaires et jeux de rationnement en pénurie. Le partage des données de sortie de caisse est le principal remède.")}
 ]},
 {k:"num",q:_("Atlas has 500 cartons in stock, a production batch of 800 arriving this week, and 1,050 cartons already promised to customers. How many cartons are available to promise this week?","Atlas a 500 cartons en stock, un lot de production de 800 arrivant cette semaine et 1 050 cartons déjà promis aux clients. Combien de cartons sont disponibles à la vente cette semaine ?"),
  a:250, tol:0, unit:_("cartons","cartons"),
  w:_("500 + 800 − 1,050 = 250. A salesperson promising 400 would break someone else’s order.","500 + 800 − 1 050 = 250. Un commercial qui promettrait 400 casserait la commande de quelqu’un d’autre.")},
 {k:"match",q:_("Match each cause of the bullwhip effect to its remedy.","Associez chaque cause de l’effet coup de fouet à son remède."),
  pairs:_([["Each stage forecasts from orders, not consumer sales","Share point-of-sale data along the chain"],["Ordering in large batches to save transport","Smaller, more frequent deliveries, such as mixed trucks"],["Price promotions that cause forward buying","Stable everyday pricing"],["Customers inflate orders when supply is rationed","Allocate on past sales, not on order size"]],[["Chaque maillon prévoit à partir des commandes, pas des ventes aux consommateurs","Partager les données de sortie de caisse le long de la chaîne"],["Commander par gros lots pour économiser le transport","Des livraisons plus petites et plus fréquentes, comme des camions panachés"],["Des promotions qui provoquent des achats anticipés","Des prix stables au quotidien"],["Les clients gonflent leurs commandes en cas de rationnement","Allouer selon les ventes passées, pas selon la taille des commandes"]]),
  w:_("All four causes are behavioural and contractual, not mathematical. That is why the fixes involve agreements with customers and suppliers.","Les quatre causes sont comportementales et contractuelles, pas mathématiques. C’est pourquoi les remèdes passent par des accords avec clients et fournisseurs.")}
 ]}
],
quiz:[
 {q:_("Why can sales history understate demand?","Pourquoi l’historique des ventes peut-il sous-estimer la demande ?"),o:_(["Because returns are deducted","Stockouts cap sales at the available stock","Because VAT distorts the figures","It never does if data is clean"],["Parce que les retours sont déduits","Les ruptures plafonnent les ventes au stock en rayon","Parce que la TVA fausse les chiffres","Jamais, si les données sont propres"]),a:1,w:_("Censored demand leaves no trace.","La demande censurée ne laisse aucune trace.")},
 {q:_("Sales of 240 units in 15 of 20 working days, with a stockout for the other 5. Estimated demand?","240 unités vendues en 15 des 20 jours ouvrés, avec une rupture les 5 autres. Demande estimée ?"),o:_(["240","300","320","360"],["240","300","320","360"]),a:2,w:_("240 ÷ 15 × 20 = 320.","240 ÷ 15 × 20 = 320.")},
 {q:_("Which item has dependent demand?","Quel article a une demande dépendante ?"),o:_(["Finished biscuits","Sugar used in production","Export sauce orders","Spare parts sold to customers"],["Les biscuits finis","Le sucre utilisé en production","Les commandes export de sauce","Les pièces vendues aux clients"]),a:1,w:_("It is derived from the production plan.","Elle découle du plan de production.")},
 {q:_("Stock 300, planned receipts 700, committed orders 820. What is ATP?","Stock 300, réceptions prévues 700, commandes engagées 820. Quel est le disponible à la vente ?"),o:_(["180","880","1,000","120"],["180","880","1 000","120"]),a:0,w:_("300 + 700 − 820 = 180.","300 + 700 − 820 = 180.")},
 {q:_("What is the most effective single remedy for the bullwhip effect?","Quel est le remède le plus efficace contre l’effet coup de fouet ?"),o:_(["Bigger safety stocks at every stage","Sharing point-of-sale demand data across the chain","More frequent promotions to smooth demand","Larger order batches to cut ordering costs"],["Plus de stock de sécurité à chaque étage","Partager les données de sortie de caisse le long de la chaîne","Des promotions plus fréquentes pour lisser la demande","Des lots plus gros pour réduire les coûts de commande"]),a:1,w:_("Each stage then plans from real consumer demand.","Chaque maillon planifie alors sur la vraie demande des consommateurs.")}
]};

M[1] = {id:"sdm2", t:_("Forecasting methods","Les méthodes de prévision"),
lessons:[
{id:"sdm2l1",min:11,t:_("Naive and moving-average forecasts","Prévisions naïves et moyennes mobiles"),
 goals:_(["Calculate naive, simple and weighted moving-average forecasts","Explain why moving averages lag a trend","Choose the number of periods"],["Calculer des prévisions naïves, en moyenne mobile simple et pondérée","Expliquer pourquoi les moyennes mobiles sont en retard sur une tendance","Choisir le nombre de périodes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Averaging out the noise","Lisser le bruit"),
  slides:[
  {l:"bars",h:_("Couscous demand, January to June (cartons)","Demande de couscous, janvier à juin (cartons)"),rows:[
    {lab:_("January","Janvier"),v:84,val:_("420","420")},{lab:_("February","Février"),v:90,val:_("450","450")},{lab:_("March","Mars"),v:96,val:_("480","480")},{lab:_("April","Avril"),v:88,val:_("440","440")},{lab:_("May","Mai"),v:94,val:_("470","470")},{lab:_("June","Juin"),v:100,val:_("500","500")}],
   note:_("We will use this series for every calculation in this lesson.","Nous utiliserons cette série pour tous les calculs de cette leçon.")},
  {l:"flow",h:_("Three simple methods, worked on July","Trois méthodes simples, appliquées à juillet"),steps:[
    {h:_("Naive","Naïve"),p:_("Next period equals the last one. July = June = 500.","La période suivante égale la dernière. Juillet = juin = 500.")},
    {h:_("Simple moving average, 3 months","Moyenne mobile simple, 3 mois"),p:_("Average of the last three: (440 + 470 + 500) ÷ 3 = 470.","Moyenne des trois derniers : (440 + 470 + 500) ÷ 3 = 470.")},
    {h:_("Weighted moving average","Moyenne mobile pondérée"),p:_("Weights 0.5, 0.3, 0.2 from most recent: 0.5×500 + 0.3×470 + 0.2×440 = 250 + 141 + 88 = 479.","Poids 0,5, 0,3, 0,2 du plus récent : 0,5×500 + 0,3×470 + 0,2×440 = 250 + 141 + 88 = 479.")}]},
  {l:"compare",neutral:true,h:_("How many periods?","Combien de périodes ?"),
   left:{h:_("Few periods","Peu de périodes"),items:_(["Reacts fast to real change","Also reacts to noise"],["Réagit vite à un vrai changement","Réagit aussi au bruit"])},
   right:{h:_("Many periods","Beaucoup de périodes"),items:_(["Smooth and stable","Slow to follow a trend or a shift"],["Lisse et stable","Lent à suivre une tendance ou une rupture"])}},
  {l:"big",kick:_("A limit to remember","Une limite à retenir"),big:_("A moving average always lags behind a trend.","Une moyenne mobile est toujours en retard sur une tendance."),sub:_("With rising demand, the average of past months is below the current level. For trending series, use a trend method (next lesson).","Quand la demande monte, la moyenne des mois passés est inférieure au niveau actuel. Pour une série en tendance, utilisez une méthode avec tendance (leçon suivante).")}
 ]},
 {k:"num",q:_("Using the same series, what is the 4-month simple moving average forecast for July?","Avec la même série, quelle est la prévision de juillet en moyenne mobile simple sur 4 mois ?"),
  a:472.5, tol:0.5, unit:_("cartons","cartons"),
  h:_("(480 + 440 + 470 + 500) ÷ 4","(480 + 440 + 470 + 500) ÷ 4"),
  w:_("1,890 ÷ 4 = 472.5. Adding March pulls the average up slightly here, because March was high.","1 890 ÷ 4 = 472,5. Ajouter mars relève un peu la moyenne ici, car mars était élevé.")},
 {k:"num",q:_("Now use weights 0.6, 0.3 and 0.1 (most recent first) on June, May and April. What is the July forecast?","Utilisez maintenant les poids 0,6, 0,3 et 0,1 (du plus récent) sur juin, mai et avril. Quelle est la prévision de juillet ?"),
  a:485, tol:0.5, unit:_("cartons","cartons"),
  h:_("0.6×500 + 0.3×470 + 0.1×440","0,6×500 + 0,3×470 + 0,1×440"),
  w:_("300 + 141 + 44 = 485. More weight on June makes the forecast more responsive.","300 + 141 + 44 = 485. Plus de poids sur juin rend la prévision plus réactive.")},
 {k:"mcq",q:_("Demand for a sauce has risen by about 20 cartons every month for a year. What will a 6-month moving average do?","La demande d’une sauce augmente d’environ 20 cartons par mois depuis un an. Que fera une moyenne mobile sur 6 mois ?"),
  o:_(["Forecast accurately, as the trend is steady","Consistently under-forecast, as it averages lower past values","Consistently over-forecast by about 20 cartons","Swing randomly around the true demand level"],["Prévoir juste, puisque la tendance est régulière","Sous-estimer sans cesse : elle moyenne des valeurs passées plus basses","Surestimer sans cesse d’environ 20 cartons","Osciller au hasard autour du vrai niveau de demande"]),a:1,
  w:_("The lag of a 6-month average is about 3.5 months, so here it under-forecasts by roughly 70 cartons every month.","Le retard d’une moyenne sur 6 mois est d’environ 3,5 mois : ici, elle sous-estime d’environ 70 cartons chaque mois.")}
 ]},

{id:"sdm2l2",min:12,t:_("Exponential smoothing","Le lissage exponentiel"),
 goals:_(["Apply the exponential smoothing formula by hand","Choose a smoothing constant","Add a trend with Holt’s method"],["Appliquer à la main la formule du lissage exponentiel","Choisir une constante de lissage","Ajouter une tendance avec la méthode de Holt"]),
 steps:[
 {k:"vis",v:"deck",h:_("Correct the forecast by a share of the error","Corriger la prévision d’une part de l’erreur"),
  slides:[
  {l:"big",kick:_("The formula","La formule"),big:_("New forecast = old forecast + α × (actual − old forecast)","Nouvelle prévision = ancienne prévision + α × (réel − ancienne prévision)"),sub:_("α, between 0 and 1, sets how much of the last error you correct. It needs only two numbers to run, which is why it is the workhorse of planning systems.","α, entre 0 et 1, fixe la part de la dernière erreur que l’on corrige. Il ne faut que deux chiffres pour la calculer, c’est pourquoi c’est le cheval de bataille des systèmes de planification.")},
  {l:"flow",h:_("Worked example","Exemple résolu"),steps:[
    {h:_("Data","Données"),p:_("July forecast 480, July actual 520, α = 0.2.","Prévision de juillet 480, réel de juillet 520, α = 0,2.")},
    {h:_("Error","Erreur"),p:_("520 − 480 = +40.","520 − 480 = +40.")},
    {h:_("Correction","Correction"),p:_("0.2 × 40 = 8.","0,2 × 40 = 8.")},
    {h:_("August forecast","Prévision d’août"),p:_("480 + 8 = 488.","480 + 8 = 488.")}]},
  {l:"sim",h:_("Try it: the effect of α","Essayez : l’effet de α"),intro:_("Move the sliders and watch the next forecast.","Déplacez les curseurs et observez la prochaine prévision."),
   inputs:[{k:"a",lab:_("Smoothing constant α (×100)","Constante de lissage α (×100)"),min:5,max:90,step:5,v:20},{k:"f",lab:_("Last forecast","Dernière prévision"),min:300,max:700,step:10,v:480},{k:"x",lab:_("Last actual demand","Dernière demande réelle"),min:300,max:700,step:10,v:520}],
   outs:[{lab:_("Next forecast","Prochaine prévision"),f:"f+a/100*(x-f)",d:0},{lab:_("Share of the error corrected","Part de l’erreur corrigée"),f:"a",d:0,unit:_("%","%")}],
   note:_("Low α (0.1–0.3) suits stable products: noise is ignored. High α suits products whose level genuinely shifts, at the price of chasing noise.","Un α faible (0,1 à 0,3) convient aux produits stables : le bruit est ignoré. Un α élevé convient quand le niveau change vraiment, au prix de poursuivre le bruit.")},
  {l:"flow",h:_("Adding trend: Holt’s method","Ajouter la tendance : la méthode de Holt"),steps:[
    {h:_("Two equations","Deux équations"),p:_("One smooths the level (α), one smooths the trend (β).","L’une lisse le niveau (α), l’autre lisse la tendance (β).")},
    {h:_("Forecast","Prévision"),p:_("Forecast k periods ahead = level + k × trend.","Prévision à k périodes = niveau + k × tendance.")},
    {h:_("Example","Exemple"),p:_("Level 500, trend +10 per month: next month 510, in three months 530.","Niveau 500, tendance +10 par mois : le mois prochain 510, dans trois mois 530.")}]}
 ]},
 {k:"num",q:_("Forecast for August was 488 and actual August demand was 460. With α = 0.2, what is the September forecast?","La prévision d’août était 488 et la demande réelle d’août 460. Avec α = 0,2, quelle est la prévision de septembre ?"),
  a:482.4, tol:0.1, unit:_("cartons","cartons"),
  h:_("Error = 460 − 488 = −28","Erreur = 460 − 488 = −28"),
  w:_("488 + 0.2 × (−28) = 488 − 5.6 = 482.4. Negative errors pull the forecast down by the same share.","488 + 0,2 × (−28) = 488 − 5,6 = 482,4. Les erreurs négatives font baisser la prévision dans la même proportion.")},
 {k:"num",q:_("Same data (forecast 488, actual 460), but α = 0.5. What is the September forecast?","Mêmes données (prévision 488, réel 460), mais α = 0,5. Quelle est la prévision de septembre ?"),
  a:474, tol:0.1, unit:_("cartons","cartons"),
  w:_("488 − 0.5 × 28 = 474. The higher α reacts two and a half times as much to the same error.","488 − 0,5 × 28 = 474. Un α plus élevé réagit deux fois et demie plus à la même erreur.")},
 {k:"num",q:_("With Holt’s method, the current level is 620 and the trend is +15 cartons a month. What is the forecast four months ahead?","Avec la méthode de Holt, le niveau actuel est 620 et la tendance +15 cartons par mois. Quelle est la prévision à quatre mois ?"),
  a:680, tol:0, unit:_("cartons","cartons"),
  w:_("620 + 4 × 15 = 680. Simple smoothing would forecast 620 for every future month.","620 + 4 × 15 = 680. Un lissage simple prévoirait 620 pour tous les mois futurs.")},
 {k:"mcq",q:_("A planner sets α = 0.9 for a stable product with noisy weekly sales. What happens?","Un planificateur fixe α = 0,9 pour un produit stable aux ventes hebdomadaires bruitées. Que se passe-t-il ?"),
  o:_(["Forecasts become smoother and more stable","Forecasts chase every random swing, and so do production plans","Nothing changes, since the product is stable","The forecast lags further behind real demand"],["Les prévisions deviennent plus lisses et stables","Les prévisions suivent chaque variation, et la production avec elles","Rien ne change, puisque le produit est stable","La prévision prend plus de retard sur la demande"]),a:1,
  w:_("That is a self-inflicted bullwhip effect. Keep α low when the level is stable.","C’est un effet coup de fouet qu’on s’inflige soi-même. Garder α faible quand le niveau est stable.")}
 ]},

{id:"sdm2l3",min:11,t:_("Seasonality","La saisonnalité"),
 goals:_(["Calculate seasonal indices","Deseasonalise and reseasonalise a forecast","Handle moving seasons such as Ramadan"],["Calculer des indices saisonniers","Désaisonnaliser et ressaisonnaliser une prévision","Gérer les saisons mobiles comme le Ramadan"]),
 steps:[
 {k:"vis",v:"deck",h:_("Patterns that repeat","Des schémas qui se répètent"),
  slides:[
  {l:"flow",h:_("Seasonal indices, worked","Indices saisonniers, exemple résolu"),steps:[
    {h:_("Quarterly demand last year","Demande trimestrielle l’an dernier"),p:_("Q1 300, Q2 500, Q3 700, Q4 500. Total 2,000; average 500.","T1 300, T2 500, T3 700, T4 500. Total 2 000 ; moyenne 500.")},
    {h:_("Index = quarter ÷ average","Indice = trimestre ÷ moyenne"),p:_("Q1 0.6, Q2 1.0, Q3 1.4, Q4 1.0. They add up to 4.","T1 0,6, T2 1,0, T3 1,4, T4 1,0. Leur somme fait 4.")},
    {h:_("Next year’s annual forecast","Prévision annuelle de l’an prochain"),p:_("2,200, so the deseasonalised quarter is 550.","2 200, soit un trimestre désaisonnalisé de 550.")},
    {h:_("Reseasonalise","Ressaisonnaliser"),p:_("Q3 forecast = 550 × 1.4 = 770.","Prévision T3 = 550 × 1,4 = 770.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Ramadan moves every year","Le Ramadan se déplace chaque année"),meta:_("About 11 days earlier each year","Environ 11 jours plus tôt chaque année"),
   facts:_(["Couscous, dates biscuits and harissa peak before and during Ramadan","A monthly index built on the calendar month puts the peak in the wrong month after a year or two","The fix: model the event, not the month, with an index for “weeks before Ramadan” and “Ramadan weeks”"],["Le couscous, les biscuits aux dattes et la harissa culminent avant et pendant le Ramadan","Un indice mensuel fondé sur le mois civil place le pic au mauvais mois au bout d’un an ou deux","La solution : modéliser l’événement, pas le mois, avec un indice « semaines avant le Ramadan » et « semaines de Ramadan »"]),
   lesson:_("Seasonality is not always tied to the Gregorian calendar. Eid, school calendars and export markets’ holidays need the same treatment.","La saisonnalité n’est pas toujours liée au calendrier grégorien. L’Aïd, les calendriers scolaires et les fêtes des marchés export appellent le même traitement.")}
 ]},
 {k:"num",q:_("Using the indices above (Q1 0.6), what is next year’s Q1 forecast if the annual forecast is 2,200?","Avec les indices ci-dessus (T1 0,6), quelle est la prévision du T1 de l’an prochain si la prévision annuelle est de 2 200 ?"),
  a:330, tol:0, unit:_("cartons","cartons"),
  w:_("2,200 ÷ 4 = 550; 550 × 0.6 = 330.","2 200 ÷ 4 = 550 ; 550 × 0,6 = 330.")},
 {k:"num",q:_("Last year’s monthly sales of harissa averaged 1,000 jars. Ramadan month sold 1,800. What is the Ramadan seasonal index?","Les ventes mensuelles de harissa étaient en moyenne de 1 000 pots l’an dernier. Le mois de Ramadan en a vendu 1 800. Quel est l’indice saisonnier du Ramadan ?"),
  a:1.8, tol:0.01,
  w:_("1,800 ÷ 1,000 = 1.8. If the average level grows to 1,100, the Ramadan forecast becomes 1,980.","1 800 ÷ 1 000 = 1,8. Si le niveau moyen passe à 1 100, la prévision du Ramadan devient 1 980.")},
 {k:"num",q:_("A Q3 actual of 840 cartons, with a Q3 index of 1.4. What is the deseasonalised demand for Q3?","Un réel de 840 cartons au T3, avec un indice T3 de 1,4. Quelle est la demande désaisonnalisée du T3 ?"),
  a:600, tol:0, unit:_("cartons","cartons"),
  h:_("Divide by the index.","Divisez par l’indice."),
  w:_("840 ÷ 1.4 = 600. Compared with a deseasonalised level of 550, demand is genuinely up, not just seasonally high.","840 ÷ 1,4 = 600. Face à un niveau désaisonnalisé de 550, la demande progresse vraiment, elle n’est pas seulement haute pour la saison.")}
 ]}
],
quiz:[
 {q:_("Demand: 300, 320, 340. What is the 3-period moving average forecast?","Demande : 300, 320, 340. Quelle est la prévision en moyenne mobile sur 3 périodes ?"),o:_(["320","340","330","310"],["320","340","330","310"]),a:0,w:_("960 ÷ 3 = 320, below the latest value because of the trend.","960 ÷ 3 = 320, sous la dernière valeur à cause de la tendance.")},
 {q:_("Forecast 200, actual 240, α = 0.25. Next forecast?","Prévision 200, réel 240, α = 0,25. Prochaine prévision ?"),o:_(["210","240","220","205"],["210","240","220","205"]),a:0,w:_("200 + 0.25 × 40 = 210.","200 + 0,25 × 40 = 210.")},
 {q:_("What does a higher α do?","Que fait un α plus élevé ?"),o:_(["Smooths the forecast much more","Reacts faster to recent demand, noise too","Removes the trend from the data","Adds a seasonal component to it"],["Lisse beaucoup plus la prévision","Réagit plus vite à la demande récente, bruit inclus","Retire la tendance des données","Ajoute une composante saisonnière au modèle"]),a:1,w:_("Responsiveness against stability.","Réactivité contre stabilité.")},
 {q:_("Level 400, trend +20. Forecast three periods ahead?","Niveau 400, tendance +20. Prévision à trois périodes ?"),o:_(["420","460","400","480"],["420","460","400","480"]),a:1,w:_("400 + 3 × 20 = 460.","400 + 3 × 20 = 460.")},
 {q:_("Annual forecast 4,000, Q4 index 1.2. Q4 forecast?","Prévision annuelle 4 000, indice T4 1,2. Prévision T4 ?"),o:_(["1,000","1,200","4,800","1,333"],["1 000","1 200","4 800","1 333"]),a:1,w:_("4,000 ÷ 4 × 1.2 = 1,200.","4 000 ÷ 4 × 1,2 = 1 200.")}
]};
})();
