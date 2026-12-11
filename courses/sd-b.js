/* Supply chain course — Demand Planning and S&OP. Modules 3–4 and final exam. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SDM = window.SDM || [];

M[2] = {id:"sdm3", t:_("Measuring error, bias and the role of AI","Mesurer l’erreur, le biais et le rôle de l’IA"),
lessons:[
{id:"sdm3l1",min:12,t:_("Forecast error metrics","Les indicateurs d’erreur de prévision"),
 goals:_(["Calculate error, MAD, MSE and MAPE by hand","Explain what each metric rewards and hides","Pick a metric for a given decision"],["Calculer à la main l’erreur, le MAD, le MSE et le MAPE","Expliquer ce que chaque indicateur récompense et masque","Choisir un indicateur selon la décision"]),
 steps:[
 {k:"vis",v:"deck",h:_("How wrong, and in which direction?","À quel point, et dans quel sens ?"),
  slides:[
  {l:"big",kick:_("Convention","Convention"),big:_("Error = actual − forecast.","Erreur = réel − prévision."),sub:_("A positive error means demand beat the forecast (under-forecast). Some textbooks and software use the opposite sign, so always check which one a report uses before reading it.","Une erreur positive signifie que la demande a dépassé la prévision (sous-prévision). Certains manuels et logiciels utilisent le signe inverse : vérifiez toujours la convention d’un rapport avant de le lire.")},
  {l:"flow",h:_("Worked example: four months of a sauce","Exemple résolu : quatre mois d’une sauce"),steps:[
    {h:_("Data","Données"),p:_("Actual 100, 120, 90, 110. Forecast 110, 100, 100, 100.","Réel 100, 120, 90, 110. Prévision 110, 100, 100, 100.")},
    {h:_("Errors","Erreurs"),p:_("−10, +20, −10, +10. Sum (running error) = +10.","−10, +20, −10, +10. Somme (erreur cumulée) = +10.")},
    {h:_("MAD","MAD"),p:_("Mean absolute deviation: (10 + 20 + 10 + 10) ÷ 4 = 12.5.","Écart absolu moyen : (10 + 20 + 10 + 10) ÷ 4 = 12,5.")},
    {h:_("MSE","MSE"),p:_("Mean squared error: (100 + 400 + 100 + 100) ÷ 4 = 175.","Erreur quadratique moyenne : (100 + 400 + 100 + 100) ÷ 4 = 175.")},
    {h:_("MAPE","MAPE"),p:_("Mean of |error| ÷ actual: (10% + 16.7% + 11.1% + 9.1%) ÷ 4 ≈ 11.7%.","Moyenne de |erreur| ÷ réel : (10 % + 16,7 % + 11,1 % + 9,1 %) ÷ 4 ≈ 11,7 %.")}]},
  {l:"compare",neutral:true,h:_("What each metric is good for","À quoi sert chaque indicateur"),
   left:{h:_("MAD and MSE","MAD et MSE"),items:_(["In units, so they feed safety stock directly","MSE punishes large misses much more than small ones","Cannot compare a 50-carton product with a 5,000-carton one"],["En unités, ils alimentent directement le stock de sécurité","Le MSE pénalise beaucoup plus les gros écarts que les petits","Ne permettent pas de comparer un produit à 50 cartons et un à 5 000"])},
   right:{h:_("MAPE","MAPE"),items:_(["In percent, so products and planners can be compared","Explodes when actuals are near zero","Treats over- and under-forecasting differently"],["En pourcentage, on peut comparer produits et planificateurs","S’envole quand le réel est proche de zéro","Ne traite pas pareil sur- et sous-prévision"])}},
  {l:"big",kick:_("Link to inventory","Lien avec le stock"),big:_("Standard deviation of error ≈ 1.25 × MAD.","Écart-type de l’erreur ≈ 1,25 × MAD."),sub:_("This holds when errors are roughly normal. It is how forecast quality turns into safety stock in course 2: halve the MAD and you roughly halve the safety stock.","Cela vaut quand les erreurs suivent à peu près une loi normale. C’est ainsi que la qualité de prévision devient du stock de sécurité dans le cours 2 : divisez le MAD par deux et le stock de sécurité baisse d’environ moitié.")}
 ]},
 {k:"num",q:_("Actuals 200, 180, 220. Forecasts 190, 200, 200. What is the MAD?","Réels 200, 180, 220. Prévisions 190, 200, 200. Quel est le MAD ?"),
  a:16.67, tol:0.05, unit:_("cartons","cartons"),
  h:_("Errors are +10, −20, +20. Average their absolute values.","Les erreurs sont +10, −20, +20. Faites la moyenne de leurs valeurs absolues."),
  w:_("(10 + 20 + 20) ÷ 3 ≈ 16.67.","(10 + 20 + 20) ÷ 3 ≈ 16,67.")},
 {k:"num",q:_("Same data. What is the MSE?","Mêmes données. Quel est le MSE ?"),
  a:300, tol:0.5,
  w:_("(100 + 400 + 400) ÷ 3 = 300. The two 20-carton misses count four times more than the 10-carton one.","(100 + 400 + 400) ÷ 3 = 300. Les deux écarts de 20 cartons pèsent quatre fois plus que celui de 10.")},
 {k:"num",q:_("Same data. What is the MAPE, in percent? (One decimal.)","Mêmes données. Quel est le MAPE, en pourcentage ? (Une décimale.)"),
  a:8.4, tol:0.15, unit:_("%","%"),
  h:_("10/200, 20/180, 20/220, then average.","10/200, 20/180, 20/220, puis la moyenne."),
  w:_("5.0% + 11.1% + 9.1% = 25.2%; ÷ 3 ≈ 8.4%.","5,0 % + 11,1 % + 9,1 % = 25,2 % ; ÷ 3 ≈ 8,4 %.")},
 {k:"num",q:_("A product’s MAD is 40 cartons. Estimate the standard deviation of forecast error.","Le MAD d’un produit est de 40 cartons. Estimez l’écart-type de l’erreur de prévision."),
  a:50, tol:0.5, unit:_("cartons","cartons"),
  w:_("1.25 × 40 = 50. This is the σ you will plug into the safety stock formula.","1,25 × 40 = 50. C’est le σ que vous mettrez dans la formule du stock de sécurité.")},
 {k:"mcq",q:_("A product sells 0, 2, 0, 1 cartons a month in a small export market. Why is MAPE a poor choice here?","Un produit se vend 0, 2, 0, 1 carton par mois sur un petit marché export. Pourquoi le MAPE est-il un mauvais choix ici ?"),
  o:_(["It is too hard to calculate by hand","Dividing by zero actuals makes it infinite or huge","It ignores whether the error is positive","It is measured in cartons, not percent"],["Il est trop difficile à calculer à la main","Diviser par un réel nul le rend indéfini ou énorme","Il ignore si l’erreur est positive","Il se mesure en cartons, pas en pourcentage"]),a:1,
  w:_("For intermittent demand, use MAD, or a weighted MAPE (sum of absolute errors ÷ sum of actuals).","Pour une demande intermittente, utilisez le MAD, ou un MAPE pondéré (somme des erreurs absolues ÷ somme des réels).")}
 ]},

{id:"sdm3l2",min:11,t:_("Bias and the tracking signal","Le biais et le signal de suivi"),
 goals:_(["Tell bias from random error","Calculate a tracking signal and read it against control limits","Recognise where human bias comes from"],["Distinguer biais et erreur aléatoire","Calculer un signal de suivi et le lire par rapport aux limites de contrôle","Reconnaître l’origine des biais humains"]),
 steps:[
 {k:"vis",v:"deck",h:_("Errors that do not cancel out","Les erreurs qui ne se compensent pas"),
  slides:[
  {l:"compare",neutral:true,h:_("Two forecasts with the same MAD","Deux prévisions au même MAD"),
   left:{h:_("Unbiased","Sans biais"),items:_(["Errors +10, −10, +10, −10","Running sum 0","Safety stock absorbs the noise"],["Erreurs +10, −10, +10, −10","Somme cumulée 0","Le stock de sécurité absorbe le bruit"])},
   right:{h:_("Biased","Biaisée"),items:_(["Errors +10, +10, +10, +10","Running sum +40","Stockouts every month: the method or the inputs are wrong"],["Erreurs +10, +10, +10, +10","Somme cumulée +40","Rupture chaque mois : la méthode ou les hypothèses sont fausses"])}},
  {l:"big",kick:_("Tracking signal","Signal de suivi"),big:_("Tracking signal = running sum of errors ÷ MAD.","Signal de suivi = somme cumulée des erreurs ÷ MAD."),sub:_("A common rule: investigate when it goes outside ±4 (some firms use ±3 or ±6). Positive means persistent under-forecasting, negative means over-forecasting.","Règle courante : enquêter quand il sort de ±4 (certaines entreprises utilisent ±3 ou ±6). Positif signifie une sous-prévision persistante, négatif une surprévision.")},
  {l:"icons",h:_("Where human bias comes from","D’où vient le biais humain"),items:[
    {ic:"target",h:_("Targets","Objectifs"),p:_("Sales teams forecast low to beat quota, or high to secure stock.","Les commerciaux prévoient bas pour dépasser leur objectif, ou haut pour sécuriser du stock.")},
    {ic:"mega",h:_("Optimism","Optimisme"),p:_("New launches and promotions are almost always over-forecast.","Les lancements et promotions sont presque toujours surestimés.")},
    {ic:"clock",h:_("Anchoring","Ancrage"),p:_("Last year’s number or the budget becomes the forecast.","Le chiffre de l’an dernier ou le budget devient la prévision.")},
    {ic:"scale",h:_("Asymmetric blame","Blâme asymétrique"),p:_("A stockout is visible, excess stock is not, so planners pad.","Une rupture se voit, un surstock non : les planificateurs gonflent.")}]}
 ]},
 {k:"num",q:_("Using the worked example (running sum +10, MAD 12.5), what is the tracking signal?","Avec l’exemple résolu (somme cumulée +10, MAD 12,5), quel est le signal de suivi ?"),
  a:0.8, tol:0.01,
  w:_("10 ÷ 12.5 = 0.8, well within ±4. No sign of bias yet.","10 ÷ 12,5 = 0,8, bien dans ±4. Pas encore de signe de biais.")},
 {k:"num",q:_("Over six months a biscuit has errors of +30, +25, +40, +20, +35, +30. What is the tracking signal?","Sur six mois, un biscuit a des erreurs de +30, +25, +40, +20, +35, +30. Quel est le signal de suivi ?"),
  a:6, tol:0.01,
  h:_("All errors are positive, so MAD = average error.","Toutes les erreurs sont positives, donc MAD = erreur moyenne."),
  w:_("Sum 180, MAD 30, signal 6. Outside ±4: the forecast is systematically too low. Check for a trend the method ignores.","Somme 180, MAD 30, signal 6. Hors de ±4 : la prévision est systématiquement trop basse. Cherchez une tendance que la méthode ignore.")},
 {k:"spot",q:_("Which sentence in this planner’s note reveals a bias rather than a method problem?","Quelle phrase de la note de ce planificateur révèle un biais plutôt qu’un problème de méthode ?"),
  sents:_(["The statistical forecast for Q3 is 5,200 cartons.","Sales has asked to raise it to 6,000 so that the warehouses are full for the launch.","Last year Q3 came in at 5,050.","The tracking signal over twelve months is −5."],["La prévision statistique du T3 est de 5 200 cartons.","Les ventes ont demandé de la porter à 6 000 pour que les entrepôts soient pleins au lancement.","L’an dernier, le T3 a atteint 5 050.","Le signal de suivi sur douze mois est de −5."]),a:[1],
  w:_("Raising a forecast to secure stock confuses the forecast with a supply decision. The −5 signal suggests it has happened before.","Relever une prévision pour sécuriser du stock confond prévision et décision d’approvisionnement. Le signal à −5 suggère que ce n’est pas la première fois.")},
 {k:"mcq",q:_("What is forecast value added (FVA) analysis?","Qu’est-ce que l’analyse de la valeur ajoutée de prévision (FVA) ?"),
  o:_(["Adding a safety margin to every forecast before release","Comparing error at each step (naive, statistical, sales, management) to find which help","Putting a price on the forecast for internal billing","Counting how many forecast meetings each month needs to close the plan"],["Ajouter une marge de sécurité à chaque prévision avant diffusion","Comparer l’erreur à chaque étape (naïve, statistique, ventes, direction) pour garder les utiles","Attribuer un prix à la prévision pour la facturation interne","Compter combien de réunions de prévision il faut chaque mois pour boucler"]),a:1,
  w:_("FVA studies regularly find that some manual overrides make forecasts worse. Those steps should be removed or changed.","Les études FVA montrent souvent que certaines corrections manuelles dégradent la prévision. Il faut supprimer ou changer ces étapes.")}
 ]},

{id:"sdm3l3",min:10,t:_("Machine learning and AI in forecasting","Apprentissage automatique et IA en prévision"),
 goals:_(["Explain what machine learning adds over classic time series","Judge when AI forecasting is worth it","Avoid common traps when deploying it"],["Expliquer ce que l’apprentissage automatique apporte par rapport aux séries chronologiques classiques","Juger quand la prévision par IA vaut la peine","Éviter les pièges courants lors du déploiement"]),
 steps:[
 {k:"vis",v:"deck",h:_("What changes, and what does not","Ce qui change, et ce qui ne change pas"),
  slides:[
  {l:"compare",neutral:true,h:_("Classic and machine-learning forecasting","Prévision classique et par apprentissage automatique"),
   left:{h:_("Classic time series","Séries chronologiques classiques"),items:_(["One product at a time, from its own history","Transparent, cheap, easy to explain","Struggles with promotions, prices, weather, new products"],["Un produit à la fois, à partir de son propre historique","Transparente, peu coûteuse, facile à expliquer","Peine avec les promotions, les prix, la météo, les nouveaux produits"])},
   right:{h:_("Machine learning","Apprentissage automatique"),items:_(["Learns across thousands of products and many drivers at once","Handles promotions, price changes and events better","Needs clean data, monitoring and people who can challenge it"],["Apprend sur des milliers de produits et de nombreux facteurs à la fois","Gère mieux les promotions, les prix et les événements","Exige des données propres, un suivi et des gens capables de la challenger"])}},
  {l:"icons",h:_("Four traps","Quatre pièges"),items:[
    {ic:"x",h:_("Dirty history","Historique sale"),p:_("The model learns stockouts as low demand, exactly as in module 1.","Le modèle apprend les ruptures comme une demande faible, exactement comme au module 1.")},
    {ic:"eye",h:_("Black box","Boîte noire"),p:_("If planners cannot explain a number, they override it, and the gain disappears.","Si les planificateurs ne peuvent pas expliquer un chiffre, ils le corrigent, et le gain disparaît.")},
    {ic:"chart",h:_("No baseline","Pas de référence"),p:_("Always compare against a naive and a smoothing forecast. Gains are often smaller than vendors claim.","Comparez toujours avec une prévision naïve et un lissage. Les gains sont souvent plus faibles qu’annoncé.")},
    {ic:"alert",h:_("Regime change","Changement de régime"),p:_("A pandemic or a new competitor breaks patterns the model learned.","Une pandémie ou un nouveau concurrent casse les schémas appris par le modèle.")}]},
  {l:"big",kick:_("Where generative AI helps today","Où l’IA générative aide aujourd’hui"),big:_("Not in producing the number, but around it.","Pas pour produire le chiffre, mais autour."),sub:_("Summarising market news for the demand review, drafting the S&OP narrative, explaining why the forecast moved, and checking the history for anomalies. The forecast itself still comes from a statistical or machine-learning model.","Résumer l’actualité du marché pour la revue de la demande, rédiger le récit du S&OP, expliquer pourquoi la prévision a bougé, et vérifier les anomalies de l’historique. La prévision elle-même vient toujours d’un modèle statistique ou d’apprentissage automatique.")}
 ]},
 {k:"multi",q:_("Atlas is considering a machine-learning forecasting tool. Which conditions make it likely to pay off? Select all that apply.","Atlas envisage un outil de prévision par apprentissage automatique. Quelles conditions le rendent probablement rentable ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Hundreds of products with frequent promotions","Three years of clean history with stockouts flagged","A team willing to measure FVA against the current method","Only twelve stable products","History full of uncorrected stockouts"],["Des centaines de produits avec des promotions fréquentes","Trois ans d’historique propre avec les ruptures signalées","Une équipe prête à mesurer la FVA par rapport à la méthode actuelle","Seulement douze produits stables","Un historique plein de ruptures non corrigées"]),a:[0,1,2],
  w:_("Scale, drivers and clean data are what machine learning exploits. For a few stable products, exponential smoothing is hard to beat.","L’échelle, les facteurs explicatifs et des données propres sont ce que l’apprentissage automatique exploite. Pour quelques produits stables, le lissage exponentiel est difficile à battre.")},
 {k:"order",q:_("Put the steps of a sound AI forecasting pilot in order.","Remettez dans l’ordre les étapes d’un pilote sérieux de prévision par IA."),
  items:_(["Clean the history and flag stockouts and promotions","Set the baseline error of the current method","Run the model on a hold-out period it has not seen","Compare error and bias against the baseline","Roll out to a product family with a monitoring routine"],["Nettoyer l’historique et signaler ruptures et promotions","Établir l’erreur de référence de la méthode actuelle","Faire tourner le modèle sur une période test qu’il n’a pas vue","Comparer erreur et biais avec la référence","Déployer sur une famille de produits avec un suivi régulier"]),
  w:_("Testing on data the model has not seen is what separates a real result from an overfitted demo.","Tester sur des données que le modèle n’a pas vues distingue un vrai résultat d’une démonstration surajustée.")}
 ]}
],
quiz:[
 {q:_("Errors +5, −15, +10. MAD?","Erreurs +5, −15, +10. MAD ?"),o:_(["0","10","30","−0"],["0","10","30","−0"]),a:1,w:_("(5 + 15 + 10) ÷ 3 = 10.","(5 + 15 + 10) ÷ 3 = 10.")},
 {q:_("Which metric penalises large errors most?","Quel indicateur pénalise le plus les gros écarts ?"),o:_(["MAD","MSE","MAPE","Running sum"],["MAD","MSE","MAPE","Somme cumulée"]),a:1,w:_("Errors are squared.","Les erreurs sont mises au carré.")},
 {q:_("Running sum −60, MAD 12. Tracking signal and meaning?","Somme cumulée −60, MAD 12. Signal de suivi et signification ?"),o:_(["−5: persistent over-forecasting","5: persistent under-forecasting","−0.2: within normal limits","−72: a calculation error"],["−5 : surprévision persistante","5 : sous-prévision persistante","−0,2 : dans les limites normales","−72 : une erreur de calcul"]),a:0,w:_("Negative errors mean the forecast exceeds actuals.","Des erreurs négatives signifient que la prévision dépasse le réel.")},
 {q:_("MAD 24. Approximate σ of error?","MAD 24. σ approximatif de l’erreur ?"),o:_(["19","24","30","48"],["19","24","30","48"]),a:2,w:_("1.25 × 24 = 30.","1,25 × 24 = 30.")},
 {q:_("What should an AI forecast always be compared with?","À quoi faut-il toujours comparer une prévision par IA ?"),o:_(["The annual budget figures","A simple baseline such as naive or smoothing","Last year’s AI forecast for the item","Nothing: AI forecasts stand alone"],["Les chiffres du budget annuel","Une référence simple : naïve ou lissage","La prévision IA de l’an dernier","Rien : la prévision IA se suffit"]),a:1,w:_("Without a baseline, the gain is unknown.","Sans référence, le gain est inconnu.")}
]};

M[3] = {id:"sdm4", t:_("Sales and operations planning","Le plan industriel et commercial (S&OP)"),
lessons:[
{id:"sdm4l1",min:10,t:_("What S&OP is for","À quoi sert le S&OP"),
 goals:_(["Place S&OP between strategy and scheduling","Describe the five monthly steps","Explain why it works at family level"],["Situer le S&OP entre la stratégie et l’ordonnancement","Décrire les cinq étapes mensuelles","Expliquer pourquoi il travaille au niveau des familles"]),
 steps:[
 {k:"vis",v:"deck",h:_("One plan, agreed by everyone","Un seul plan, validé par tous"),
  slides:[
  {l:"flow",h:_("The planning hierarchy","La hiérarchie de planification"),steps:[
    {h:_("Strategic and business plan","Plan stratégique et budget"),p:_("3–5 years, in money. Markets, capacity investments.","3 à 5 ans, en valeur. Marchés, investissements de capacité.")},
    {h:_("S&OP","S&OP"),p:_("18–24 months, monthly, by product family, in volume and value.","18 à 24 mois, mensuel, par famille de produits, en volume et en valeur.")},
    {h:_("Master production schedule","Programme directeur de production"),p:_("Weeks, by finished product. Covered in course 2.","Semaines, par produit fini. Traité au cours 2.")},
    {h:_("MRP and scheduling","MRP et ordonnancement"),p:_("Days, by component and machine.","Jours, par composant et machine.")}]},
  {l:"flow",h:_("The monthly cycle","Le cycle mensuel"),steps:[
    {h:_("1. Data gathering","1. Collecte des données"),p:_("Close last month, update the statistical forecast.","Clôturer le mois, mettre à jour la prévision statistique.")},
    {h:_("2. Demand review","2. Revue de la demande"),p:_("Sales and marketing agree an unconstrained demand plan.","Ventes et marketing valident un plan de demande non contraint.")},
    {h:_("3. Supply review","3. Revue de l’offre"),p:_("Operations tests it against capacity and materials.","Les opérations le confrontent à la capacité et aux matières.")},
    {h:_("4. Pre-S&OP","4. Pré-S&OP"),p:_("Resolve what can be resolved; prepare scenarios for the rest.","Régler ce qui peut l’être ; préparer des scénarios pour le reste.")},
    {h:_("5. Executive S&OP","5. S&OP de direction"),p:_("The leadership team decides, and the plan is frozen until next month.","La direction tranche, et le plan est figé jusqu’au mois suivant.")}]},
  {l:"big",kick:_("Why families?","Pourquoi les familles ?"),big:_("Capacity is decided on families; mixes are decided later.","La capacité se décide par famille ; le mix se décide plus tard."),sub:_("Atlas decides whether to add a biscuit shift based on total biscuit volume, not on the split between chocolate and date. Family forecasts are also more accurate, as you saw in module 1.","Atlas décide d’ajouter une équipe biscuits selon le volume total de biscuits, pas selon la répartition chocolat-dattes. Les prévisions par famille sont aussi plus justes, comme vu au module 1.")}
 ]},
 {k:"order",q:_("Put the S&OP monthly steps in order.","Remettez les étapes mensuelles du S&OP dans l’ordre."),
  items:_(["Data gathering","Demand review","Supply review","Pre-S&OP meeting","Executive S&OP meeting"],["Collecte des données","Revue de la demande","Revue de l’offre","Réunion pré-S&OP","Réunion S&OP de direction"]),
  w:_("Demand comes before supply so that operations plans against a real demand picture, not against last year’s capacity.","La demande précède l’offre pour que les opérations planifient face à une vraie image de la demande, et non à la capacité de l’an dernier.")},
 {k:"match",q:_("Match each decision to the planning level where it belongs.","Associez chaque décision au niveau de planification qui convient."),
  pairs:_([["Build a second plant in Tangier","Strategic plan"],["Add a Saturday shift on the biscuit lines from March","S&OP"],["Make 12,000 cartons of date biscuits in week 14","Master production schedule"],["Order 30 tonnes of flour for Tuesday","MRP"]],[["Construire une deuxième usine à Tanger","Plan stratégique"],["Ajouter une équipe le samedi sur les lignes biscuits dès mars","S&OP"],["Produire 12 000 cartons de biscuits aux dattes en semaine 14","Programme directeur de production"],["Commander 30 tonnes de farine pour mardi","MRP"]]),
  w:_("Each level works at its own horizon and level of detail, and each must stay consistent with the level above.","Chaque niveau travaille à son horizon et à son niveau de détail, et doit rester cohérent avec le niveau supérieur.")}
 ]},

{id:"sdm4l2",min:13,t:_("Aggregate planning strategies","Les stratégies de planification agrégée"),
 goals:_(["Build level and chase plans by hand","Cost each plan","Explain the logic of a mixed plan"],["Construire à la main un plan nivelé et un plan de poursuite","Chiffrer chaque plan","Expliquer la logique d’un plan mixte"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three ways to meet uneven demand","Trois façons de répondre à une demande irrégulière"),
  slides:[
  {l:"compare",neutral:true,h:_("Level and chase","Nivelé et poursuite"),
   left:{h:_("Level","Nivelé"),items:_(["Produce the same amount every period","Inventory absorbs the peaks","Stable workforce; holding cost"],["Produire la même quantité à chaque période","Le stock absorbe les pics","Effectif stable ; coût de stockage"])},
   right:{h:_("Chase","Poursuite"),items:_(["Produce exactly what is demanded each period","Workforce or overtime absorbs the peaks","Little inventory; hiring, layoff and overtime costs"],["Produire exactement la demande de chaque période","L’effectif ou les heures sup absorbent les pics","Peu de stock ; coûts d’embauche, de licenciement et d’heures sup"])}},
  {l:"flow",h:_("Worked example: biscuit family, four quarters","Exemple résolu : famille biscuits, quatre trimestres"),steps:[
    {h:_("Demand","Demande"),p:_("900, 1,100, 1,300, 1,100 tonnes. Total 4,400, average 1,100. No opening stock; output last quarter was 1,100.","900, 1 100, 1 300, 1 100 tonnes. Total 4 400, moyenne 1 100. Pas de stock initial ; production du trimestre précédent 1 100.")},
    {h:_("Level at 1,100","Nivelé à 1 100"),p:_("Ending stock: 200, 200, 0, 0. Holding at €2 per tonne per quarter: 400 × €2 = €800.","Stock de fin : 200, 200, 0, 0. Stockage à 2 € la tonne par trimestre : 400 × 2 € = 800 €.")},
    {h:_("Chase","Poursuite"),p:_("Output 900, 1,100, 1,300, 1,100. Changes: −200, +200, +200, −200. Hiring 400 × €5 = €2,000; layoffs 400 × €3 = €1,200. Total €3,200.","Production 900, 1 100, 1 300, 1 100. Variations : −200, +200, +200, −200. Embauche 400 × 5 € = 2 000 € ; licenciement 400 × 3 € = 1 200 €. Total 3 200 €.")},
    {h:_("Decision","Décision"),p:_("Level costs €800, chase €3,200: level wins here. With higher holding costs or perishable goods, the answer can flip.","Nivelé 800 €, poursuite 3 200 € : le nivelé l’emporte ici. Avec un stockage plus cher ou des produits périssables, la réponse peut s’inverser.")}]},
  {l:"big",kick:_("Check before you level","Vérifier avant de niveler"),big:_("A level plan must never let cumulative production fall below cumulative demand.","Un plan nivelé ne doit jamais laisser la production cumulée passer sous la demande cumulée."),sub:_("If demand peaks early, levelling at the average creates a shortage. Then you either start with stock, level at a higher rate, or mix.","Si la demande culmine tôt, niveler à la moyenne crée une pénurie. Il faut alors partir avec du stock, niveler plus haut, ou mixer.")}
 ]},
 {k:"num",q:_("Demand for sauces over four quarters: 600, 800, 1,000, 600 tonnes. Level production at the average with no opening stock. What is the ending inventory after Q2?","Demande de sauces sur quatre trimestres : 600, 800, 1 000, 600 tonnes. Production nivelée à la moyenne, sans stock initial. Quel est le stock de fin après le T2 ?"),
  a:100, tol:0, unit:_("tonnes","tonnes"),
  h:_("Average = 3,000 ÷ 4 = 750.","Moyenne = 3 000 ÷ 4 = 750."),
  w:_("Q1: 750 − 600 = 150. Q2: 150 + 750 − 800 = 100.","T1 : 750 − 600 = 150. T2 : 150 + 750 − 800 = 100.")},
 {k:"num",q:_("Same sauce plan (level at 750). What is the ending inventory after Q3, and is the plan feasible? Enter the Q3 ending inventory (negative means shortage).","Même plan de sauces (nivelé à 750). Quel est le stock de fin après le T3, et le plan est-il faisable ? Entrez le stock de fin du T3 (négatif = pénurie)."),
  a:-150, tol:0, unit:_("tonnes","tonnes"),
  w:_("100 + 750 − 1,000 = −150. The level plan fails in Q3: cumulative output 2,250 is below cumulative demand 2,400. Start Q1 with 150 tonnes in stock or level at 800.","100 + 750 − 1 000 = −150. Le plan nivelé échoue au T3 : la production cumulée de 2 250 est sous la demande cumulée de 2 400. Il faut démarrer avec 150 tonnes de stock ou niveler à 800.")},
 {k:"num",q:_("Chase plan for the same sauces, starting from previous output of 600. Hiring costs €4 per tonne of added capacity, layoffs €6 per tonne removed. What is the total change cost?","Plan de poursuite pour les mêmes sauces, en partant d’une production précédente de 600. L’embauche coûte 4 € par tonne de capacité ajoutée, le licenciement 6 € par tonne retirée. Quel est le coût total des variations ?"),
  a:4000, tol:0, unit:_("€","€"),
  h:_("Changes: 0, +200, +200, −400.","Variations : 0, +200, +200, −400."),
  w:_("Hiring 400 × €4 = €1,600; layoffs 400 × €6 = €2,400. Total €4,000.","Embauche 400 × 4 € = 1 600 € ; licenciement 400 × 6 € = 2 400 €. Total 4 000 €.")},
 {k:"vis",v:"deck",h:_("A mixed plan","Un plan mixte"),
  slides:[
  {l:"sim",h:_("Try it: level, chase or in between","Essayez : nivelé, poursuite ou entre les deux"),intro:_("Biscuit family from the worked example. Choose a steady base rate; overtime covers anything above it at a premium, and inventory carries the rest.","Famille biscuits de l’exemple résolu. Choisissez une cadence de base ; les heures sup couvrent ce qui dépasse avec une prime, et le stock porte le reste."),
   inputs:[{k:"b",lab:_("Base production per quarter (tonnes)","Production de base par trimestre (tonnes)"),min:900,max:1300,step:50,v:1100},{k:"h",lab:_("Holding cost per tonne per quarter (€)","Coût de stockage par tonne et par trimestre (€)"),min:1,max:10,step:1,v:2},{k:"o",lab:_("Overtime premium per tonne (€)","Prime d’heures sup par tonne (€)"),min:1,max:10,step:1,v:4}],
   outs:[{lab:_("Overtime needed over the year","Heures sup nécessaires sur l’année"),f:"max(0,1300-b)+max(0,1100-b)*2+max(0,900-b)",d:0,unit:_("tonnes","tonnes")},
         {lab:_("Inventory carried (sum of quarter ends)","Stock porté (somme des fins de trimestre)"),f:"max(0,b-900)+max(0,2*b-2000)+max(0,3*b-3300)",d:0,unit:_("tonne-quarters","tonnes-trimestres")},
         {lab:_("Approximate total cost","Coût total approximatif"),f:"(max(0,1300-b)+max(0,1100-b)*2+max(0,900-b))*o+(max(0,b-900)+max(0,2*b-2000)+max(0,3*b-3300))*h",d:0,unit:_("€","€")}],
   note:_("A simplified model: it ignores capacity limits and assumes stock built in one quarter can serve the next. Real S&OP scenarios add those constraints, but the trade-off is the same.","Modèle simplifié : il ignore les limites de capacité et suppose que le stock d’un trimestre sert au suivant. Les vrais scénarios S&OP ajoutent ces contraintes, mais l’arbitrage est le même.")}
 ]}
 ]},

{id:"sdm4l3",min:12,t:_("The executive S&OP pack","Le dossier S&OP de direction"),
 goals:_(["Structure a decision-ready S&OP pack","Present scenarios with their financial impact","Write the S&OP deliverable for Atlas"],["Structurer un dossier S&OP prêt pour la décision","Présenter des scénarios avec leur impact financier","Rédiger le livrable S&OP d’Atlas"]),
 steps:[
 {k:"vis",v:"mind",h:_("What goes into the pack","Ce que contient le dossier"),
  center:_("Executive S&OP pack","Dossier S&OP de direction"),
  branches:[
   {h:_("Performance","Performance"),ic:"chart",p:_("Last month against plan","Le mois écoulé face au plan"),kids:_(["Forecast error and bias by family","Service level, stock days","Plan adherence"],["Erreur et biais de prévision par famille","Niveau de service, jours de stock","Respect du plan"])},
   {h:_("Demand","Demande"),ic:"target",p:_("The agreed demand plan","Le plan de demande validé"),kids:_(["Changes since last month and why","Assumptions: promotions, Ramadan, export","Upside and downside range"],["Changements depuis le mois dernier et pourquoi","Hypothèses : promotions, Ramadan, export","Fourchette haute et basse"])},
   {h:_("Supply","Offre"),ic:"factory",p:_("Capacity and materials","Capacité et matières"),kids:_(["Load against capacity by line","Constrained materials","Supplier risks"],["Charge face à la capacité par ligne","Matières contraintes","Risques fournisseurs"])},
   {h:_("Finance","Finance"),ic:"coin",p:_("The plan in money","Le plan en valeur"),kids:_(["Revenue and margin against budget","Inventory value","Cost of each scenario"],["Chiffre d’affaires et marge face au budget","Valeur du stock","Coût de chaque scénario"])},
   {h:_("Decisions","Décisions"),ic:"scale",p:_("What the leadership team must decide","Ce que la direction doit trancher"),kids:_(["Two or three scenarios with a recommendation","Owner and deadline for each action"],["Deux ou trois scénarios avec une recommandation","Responsable et échéance pour chaque action"])}]},
 {k:"vis",v:"deck",h:_("Atlas, March S&OP","Atlas, S&OP de mars"),
  slides:[
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("The Ramadan peak does not fit","Le pic du Ramadan ne rentre pas"),meta:_("Biscuit family, next quarter","Famille biscuits, trimestre suivant"),
   facts:_(["Agreed demand: 1,450 tonnes. Capacity on two shifts: 1,250 tonnes.","Scenario A: a third shift for 8 weeks. Extra cost about €46,000; full demand served.","Scenario B: pre-build 200 tonnes over the previous two months. Holding and shelf-life risk about €18,000; requires warehouse space Atlas would have to rent.","Scenario C: serve 1,250 tonnes, allocating by customer priority. Lost margin about €70,000 and possible delisting with one retailer."],["Demande validée : 1 450 tonnes. Capacité en deux équipes : 1 250 tonnes.","Scénario A : une troisième équipe pendant 8 semaines. Surcoût d’environ 46 000 € ; toute la demande servie.","Scénario B : préproduire 200 tonnes sur les deux mois précédents. Stockage et risque de péremption d’environ 18 000 € ; nécessite un entrepôt qu’Atlas devrait louer.","Scénario C : servir 1 250 tonnes, en allouant par priorité client. Marge perdue d’environ 70 000 € et risque de déréférencement chez un distributeur."]),
   lesson:_("The pack does not decide. It sets out options, their cost and their risk, makes a recommendation, and lets the leadership team own the trade-off.","Le dossier ne décide pas. Il présente les options, leur coût et leur risque, fait une recommandation, et laisse la direction assumer l’arbitrage.")}
 ]},
 {k:"mcq",q:_("Shelf life of the biscuits is six months and space can be rented. Which recommendation best fits the figures?","La durée de conservation des biscuits est de six mois et un entrepôt peut être loué. Quelle recommandation correspond le mieux aux chiffres ?"),
  o:_(["Scenario C, because it costs nothing upfront","Scenario B, the cheapest way to meet full demand, with A as fallback","Scenario A, because shifts are always better than stock","Ask sales to lower the forecast to 1,250"],["Le scénario C, car il ne coûte rien d’emblée","Le scénario B, le moins cher pour servir toute la demande, A en repli","Le scénario A, car des équipes valent toujours mieux que du stock","Demander aux ventes de ramener la prévision à 1 250"]),a:1,
  w:_("€18,000 against €46,000 and €70,000. Lowering the forecast to fit capacity hides the problem and creates bias.","18 000 € contre 46 000 € et 70 000 €. Ramener la prévision à la capacité masque le problème et crée un biais.")},
 {k:"fill",q:_("Complete the decision line for the pack.","Complétez la ligne de décision du dossier."),
  text:_("Decision required: approve scenario {0} (pre-build 200 tonnes, about €18,000). Fallback: scenario {1}. Owner: {2}. Deadline: rental contract signed by {3}.","Décision requise : approuver le scénario {0} (préproduction de 200 tonnes, environ 18 000 €). Repli : scénario {1}. Responsable : {2}. Échéance : contrat de location signé d’ici {3}."),
  bank:_(["B","A","C","the supply chain director","15 January","the sales team","after Ramadan"],["B","A","C","le directeur supply chain","le 15 janvier","l’équipe commerciale","après le Ramadan"]),a:[0,1,3,4],
  w:_("Every decision in the pack has a named owner and a date that leaves time to act. A deadline after the peak is useless.","Chaque décision du dossier a un responsable nommé et une date qui laisse le temps d’agir. Une échéance après le pic ne sert à rien.")},
 {k:"multi",q:_("Your deliverable: which elements must the Atlas forecast and S&OP pack contain? Select all that apply.","Votre livrable : quels éléments le dossier de prévision et S&OP d’Atlas doit-il contenir ? Sélectionnez toutes les bonnes réponses."),
  o:_(["A cleaned history with stockouts and one-offs corrected","A forecast by family with the method and its MAD","The tracking signal and any bias found","Two or three supply scenarios with costs","A recommendation with owner and deadline","Every SKU’s forecast for the next two years in the main pages"],["Un historique nettoyé, ruptures et événements ponctuels corrigés","Une prévision par famille avec la méthode et son MAD","Le signal de suivi et les biais repérés","Deux ou trois scénarios d’offre chiffrés","Une recommandation avec responsable et échéance","La prévision de chaque référence sur deux ans dans les pages principales"]),a:[0,1,2,3,4],
  w:_("SKU detail belongs in an appendix or the planning system. Leaders decide on families, scenarios and money.","Le détail par référence va en annexe ou dans le système de planification. La direction décide sur des familles, des scénarios et de l’argent.")}
 ]}
],
quiz:[
 {q:_("At what level does S&OP usually plan?","À quel niveau le S&OP planifie-t-il en général ?"),o:_(["Individual SKU by day","Product family by month","Machine by hour","Total company by year only"],["Référence par jour","Famille de produits par mois","Machine par heure","Entreprise entière par an uniquement"]),a:1,w:_("Families, monthly, over 18–24 months.","Familles, mensuel, sur 18 à 24 mois.")},
 {q:_("Which review comes first in the cycle?","Quelle revue vient en premier dans le cycle ?"),o:_(["Supply review","Executive meeting","Demand review","Financial close only"],["Revue de l’offre","Réunion de direction","Revue de la demande","Clôture financière seulement"]),a:2,w:_("Supply plans against agreed demand.","L’offre planifie face à la demande validée.")},
 {q:_("Demand 400, 600, 800. Level at the average, no opening stock. Ending stock after period 2?","Demande 400, 600, 800. Nivelé à la moyenne, sans stock initial. Stock de fin après la période 2 ?"),o:_(["200","0","−200","400"],["200","0","−200","400"]),a:0,w:_("Average 600. 200 after P1, 200 after P2, 0 after P3.","Moyenne 600. 200 après P1, 200 après P2, 0 après P3.")},
 {q:_("A chase plan mainly incurs which costs?","Un plan de poursuite génère surtout quels coûts ?"),o:_(["Holding costs","Hiring, layoff and overtime","Obsolescence of stock","None of note"],["Le stockage","Embauche, licenciement, heures sup.","L’obsolescence des stocks","Aucun coût notable ici"]),a:1,w:_("Capacity follows demand.","La capacité suit la demande.")},
 {q:_("What must every decision in the executive pack have?","Qu’est-ce que chaque décision du dossier de direction doit avoir ?"),o:_(["A chart","An owner and a deadline","Unanimous approval","A SKU list"],["Un graphique","Un responsable et une échéance","Une approbation unanime","Une liste de références"]),a:1,w:_("Otherwise nothing happens.","Sinon rien ne se passe.")}
]};

/* Final exam: mid-term level, calculations and cases. */
window.SDEXAM = [
 {q:_("Sales of 360 cartons over 24 days of a 30-day month; stockout the rest. Estimated demand?","360 cartons vendus en 24 jours d’un mois de 30 jours ; rupture le reste. Demande estimée ?"),o:_(["360","400","450","432"],["360","400","450","432"]),a:2,w:_("360 ÷ 24 × 30 = 450.","360 ÷ 24 × 30 = 450.")},
 {q:_("Demand 510, 530, 520, 560. Three-period moving average forecast for the next period?","Demande 510, 530, 520, 560. Prévision en moyenne mobile sur trois périodes pour la période suivante ?"),o:_(["530","536.7","560","542"],["530","536,7","560","542"]),a:1,w:_("(530 + 520 + 560) ÷ 3 = 536.7.","(530 + 520 + 560) ÷ 3 = 536,7.")},
 {q:_("Weights 0.5, 0.3, 0.2 (most recent first) on 560, 520, 530. Forecast?","Poids 0,5, 0,3, 0,2 (du plus récent) sur 560, 520, 530. Prévision ?"),o:_(["542","536","546","550"],["542","536","546","550"]),a:0,w:_("280 + 156 + 106 = 542.","280 + 156 + 106 = 542.")},
 {q:_("Forecast 600, actual 640, α = 0.3. Next forecast?","Prévision 600, réel 640, α = 0,3. Prochaine prévision ?"),o:_(["612","628","640","604"],["612","628","640","604"]),a:0,w:_("600 + 0.3 × 40 = 612.","600 + 0,3 × 40 = 612.")},
 {q:_("Which α makes exponential smoothing behave most like a naive forecast?","Quel α rapproche le plus le lissage exponentiel d’une prévision naïve ?"),o:_(["0.05","0.2","0.5","0.95"],["0,05","0,2","0,5","0,95"]),a:3,w:_("With α near 1, the forecast becomes the last actual.","Avec α proche de 1, la prévision devient le dernier réel.")},
 {q:_("Holt: level 800, trend −12 per month. Forecast in five months?","Holt : niveau 800, tendance −12 par mois. Prévision dans cinq mois ?"),o:_(["740","788","860","800"],["740","788","860","800"]),a:0,w:_("800 − 5 × 12 = 740.","800 − 5 × 12 = 740.")},
 {q:_("Quarterly sales 450, 600, 900, 450. Seasonal index of Q3?","Ventes trimestrielles 450, 600, 900, 450. Indice saisonnier du T3 ?"),o:_(["1.2","1.5","1.6","0.9"],["1,2","1,5","1,6","0,9"]),a:1,w:_("Average 600; 900 ÷ 600 = 1.5.","Moyenne 600 ; 900 ÷ 600 = 1,5.")},
 {q:_("Annual forecast 2,800, Q3 index 1.5. Q3 forecast?","Prévision annuelle 2 800, indice T3 1,5. Prévision T3 ?"),o:_(["700","1,050","933","1,400"],["700","1 050","933","1 400"]),a:1,w:_("700 × 1.5 = 1,050.","700 × 1,5 = 1 050.")},
 {q:_("Why must a Ramadan peak be modelled as an event rather than a calendar month?","Pourquoi faut-il modéliser le pic du Ramadan comme un événement plutôt que comme un mois civil ?"),o:_(["It is too small","It moves about 11 days earlier each year","It always falls in March","Software cannot handle months"],["Il est trop petit","Il avance d’environ 11 jours chaque année","Il tombe toujours en mars","Les logiciels ne gèrent pas les mois"]),a:1,w:_("The lunar calendar shifts against the Gregorian one.","Le calendrier lunaire se décale par rapport au grégorien.")},
 {q:_("Actual 80, 100, 120; forecast 90, 90, 100. MAD?","Réel 80, 100, 120 ; prévision 90, 90, 100. MAD ?"),o:_(["10","13.3","20","6.7"],["10","13,3","20","6,7"]),a:1,w:_("(10 + 10 + 20) ÷ 3 = 13.3.","(10 + 10 + 20) ÷ 3 = 13,3.")},
 {q:_("Same data. Running sum of errors?","Mêmes données. Somme cumulée des erreurs ?"),o:_(["+20","−20","+40","0"],["+20","−20","+40","0"]),a:0,w:_("−10 + 10 + 20 = +20.","−10 + 10 + 20 = +20.")},
 {q:_("Same data. Tracking signal?","Mêmes données. Signal de suivi ?"),o:_(["1.5","0.67","2.0","6.0"],["1,5","0,67","2,0","6,0"]),a:0,w:_("20 ÷ 13.3 = 1.5.","20 ÷ 13,3 = 1,5.")},
 {q:_("MAD 32. Approximate standard deviation of error?","MAD 32. Écart-type approximatif de l’erreur ?"),o:_(["25.6","32","40","64"],["25,6","32","40","64"]),a:2,w:_("1.25 × 32 = 40.","1,25 × 32 = 40.")},
 {q:_("Tracking signal of +7 after a year. Most likely cause?","Signal de suivi de +7 au bout d’un an. Cause la plus probable ?"),o:_(["Random noise in weekly sales","A trend the method ignores, or sales forecasting low","Too much safety stock in the warehouse","A smoothing constant α set too high"],["Du bruit aléatoire dans les ventes","Une tendance ignorée par la méthode, ou des ventes prévues bas","Trop de stock de sécurité à l’entrepôt","Une constante de lissage α réglée trop haut pour ce produit"]),a:1,w:_("Persistent under-forecasting.","Sous-prévision persistante.")},
 {q:_("Stock 200, planned production 600, orders promised 650. ATP?","Stock 200, production prévue 600, commandes promises 650. Disponible à la vente ?"),o:_(["150","800","50","−50"],["150","800","50","−50"]),a:0,w:_("200 + 600 − 650 = 150.","200 + 600 − 650 = 150.")},
 {q:_("Which practice reduces the bullwhip effect?","Quelle pratique réduit l’effet coup de fouet ?"),o:_(["Frequent price promotions","Allocating shortages by order size","Sharing point-of-sale data with suppliers","Ordering in larger batches"],["Des promotions fréquentes","Allouer les pénuries selon la taille des commandes","Partager les données de sortie de caisse avec les fournisseurs","Commander par lots plus gros"]),a:2,w:_("Upstream stages then see real demand.","Les maillons amont voient alors la vraie demande.")},
 {q:_("Demand 700, 900, 1,100, 900. Level plan at the average, no opening stock, holding €3 per unit per period. Holding cost?","Demande 700, 900, 1 100, 900. Plan nivelé à la moyenne, sans stock initial, stockage 3 € par unité et par période. Coût de stockage ?"),o:_(["€600","€1,200","€900","€0"],["600 €","1 200 €","900 €","0 €"]),a:1,w:_("Level 900: ending stock 200, 200, 0, 0 = 400 × €3 = €1,200.","Nivelé 900 : stock de fin 200, 200, 0, 0 = 400 × 3 € = 1 200 €.")},
 {q:_("Same demand. Chase plan from previous output 900; hiring €4, layoff €2 per unit. Cost?","Même demande. Poursuite depuis une production précédente de 900 ; embauche 4 €, licenciement 2 € par unité. Coût ?"),o:_(["€2,400","€1,600","€2,000","€3,200"],["2 400 €","1 600 €","2 000 €","3 200 €"]),a:0,w:_("Changes −200, +200, +200, −200: hires 400 × €4 = €1,600, layoffs 400 × €2 = €800, total €2,400.","Variations −200, +200, +200, −200 : embauches 400 × 4 € = 1 600 €, licenciements 400 × 2 € = 800 €, total 2 400 €.")},
 {q:_("Demand 1,200, 800, 800, 800. Why does a level plan at 900 fail without opening stock?","Demande 1 200, 800, 800, 800. Pourquoi un plan nivelé à 900 échoue-t-il sans stock initial ?"),o:_(["Total output over the year is too low","Cumulative output falls below cumulative demand in period 1","Holding cost of the extra stock is too high","It does not fail if overtime is allowed"],["La production totale sur l’année est trop faible","La production cumulée passe sous la demande cumulée dès la période 1","Le coût de stockage du surplus est trop élevé","Il n’échoue pas si les heures sup sont permises"]),a:1,w:_("900 < 1,200 in period 1: a 300-unit shortage.","900 < 1 200 en période 1 : une pénurie de 300 unités.")},
 {q:_("In an executive S&OP, sales wants to cut the forecast to match capacity. Best response?","En S&OP de direction, les ventes veulent réduire la prévision pour l’aligner sur la capacité. Meilleure réponse ?"),o:_(["Accept, so that the plan balances on paper","Keep the unconstrained demand plan; show supply scenarios for the gap","Raise prices without discussion to cut demand","Ignore the gap until the next monthly S&OP cycle"],["Accepter, pour que le plan s’équilibre sur le papier","Garder la demande non contrainte et présenter des scénarios d’offre pour l’écart","Augmenter les prix sans discussion pour réduire la demande","Ignorer l’écart jusqu’au prochain cycle mensuel"]),a:1,w:_("Hiding demand creates bias and lost sales nobody decided on.","Masquer la demande crée un biais et des ventes perdues que personne n’a décidées.")}
];
})();
