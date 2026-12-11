/* Supply chain course 4 — Logistics, Networks and Distribution. Modules 1–3. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SLM = window.SLM || [];

M[0] = {id:"slm1", t:_("Designing the network","Concevoir le réseau"),
lessons:[
{id:"slm1l1",min:11,t:_("How many warehouses?","Combien d’entrepôts ?"),
 goals:_(["Explain the cost trade-offs of centralising","Apply the square-root law to inventory","Read a total logistics cost curve"],["Expliquer les arbitrages de coût de la centralisation","Appliquer la loi de la racine carrée aux stocks","Lire une courbe de coût logistique total"]),
 steps:[
 {k:"vis",v:"deck",h:_("Every extra warehouse moves four costs","Chaque entrepôt en plus fait bouger quatre coûts"),
  intro:_("Atlas Foods runs four regional warehouses in Morocco (Casablanca, Rabat, Marrakech, Fès) and ships exports through Casablanca and Tanger Med. The board asks whether that is the right network.","Atlas Foods exploite quatre entrepôts régionaux au Maroc (Casablanca, Rabat, Marrakech, Fès) et exporte via Casablanca et Tanger Med. Le conseil demande si c’est le bon réseau."),
  slides:[
  {l:"icons",h:_("What changes when you add a warehouse","Ce qui change quand on ajoute un entrepôt"),items:[
    {ic:"plane",h:_("Outbound transport falls","Le transport aval baisse"),p:_("Warehouses closer to customers mean shorter, cheaper last legs.","Des entrepôts plus proches des clients raccourcissent les derniers trajets.")},
    {ic:"factory",h:_("Inbound transport rises","Le transport amont monte"),p:_("More sites to replenish from the plant, often in smaller loads.","Plus de sites à réapprovisionner depuis l’usine, souvent par plus petits lots.")},
    {ic:"coin",h:_("Inventory rises","Le stock monte"),p:_("Each site holds its own safety stock.","Chaque site garde son propre stock de sécurité.")},
    {ic:"bank",h:_("Facility costs rise","Les coûts fixes montent"),p:_("Rent, staff, systems, management.","Loyers, personnel, systèmes, encadrement.")}]},
  {l:"big",kick:_("The square-root law","La loi de la racine carrée"),big:_("Total safety stock ≈ stock with one site × √(number of sites)","Stock de sécurité total ≈ stock avec un site × √(nombre de sites)"),sub:_("Going from 4 sites to 1 roughly halves safety stock (√4 = 2). It assumes similar demand per site and independent variation, so treat it as an estimate, not a law of nature.","Passer de 4 sites à 1 divise à peu près par deux le stock de sécurité (√4 = 2). La règle suppose une demande comparable par site et des variations indépendantes : c’est une estimation, pas une loi de la nature.")},
  {l:"bars",h:_("Atlas annual logistics cost by number of warehouses (€k, illustrative)","Coût logistique annuel d’Atlas selon le nombre d’entrepôts (k€, illustratif)"),rows:[
    {lab:_("1 warehouse","1 entrepôt"),v:5400,val:_("5,400","5 400")},{lab:_("2 warehouses","2 entrepôts"),v:4700,val:_("4,700","4 700"),c:"#2E9B6E"},{lab:_("3 warehouses","3 entrepôts"),v:4850,val:_("4,850","4 850")},{lab:_("4 warehouses (today)","4 entrepôts (actuel)"),v:5200,val:_("5,200","5 200")}],
   note:_("Transport falls as sites are added while stock and fixed costs rise: total cost is U-shaped. The minimum here is at two sites, but service level (delivery time to Fès) must be checked before deciding.","Le transport baisse quand on ajoute des sites tandis que stock et coûts fixes montent : le coût total forme un U. Le minimum est ici à deux sites, mais le niveau de service (délai vers Fès) doit être vérifié avant de décider.")}
 ]},
 {k:"num",q:_("Atlas’s four warehouses hold 8,000 pallets of safety stock in total. Using the square-root law, how many would one central warehouse hold?","Les quatre entrepôts d’Atlas détiennent 8 000 palettes de stock de sécurité au total. Selon la loi de la racine carrée, combien en détiendrait un entrepôt central ?"),a:4000,tol:0,unit:_("pallets","palettes"),w:_("8,000 ÷ √4 = 4,000.","8 000 ÷ √4 = 4 000.")},
 {k:"num",q:_("Same starting point. How many pallets with two warehouses? (Round to the nearest pallet.)","Même point de départ. Combien de palettes avec deux entrepôts ? (Arrondir à la palette.)"),a:5657,tol:1,unit:_("pallets","palettes"),h:_("One site holds 4,000; multiply by √2.","Un site en détient 4 000 ; multipliez par √2.")
  ,w:_("4,000 × 1.414 ≈ 5,657, a saving of about 2,343 pallets against today.","4 000 × 1,414 ≈ 5 657, soit environ 2 343 palettes de moins qu’aujourd’hui.")},
 {k:"mcq",q:_("Centralising to one Casablanca warehouse is cheapest on stock but pushes delivery to Fès from 1 day to 2. Retailers there require next-day delivery. What does that mean?","Centraliser dans un seul entrepôt à Casablanca est le moins cher en stock mais fait passer la livraison vers Fès de 1 à 2 jours. Les distributeurs locaux exigent une livraison en 24 heures. Qu’en déduire ?"),
  o:_(["Centralise anyway and accept the slower delivery","Service rules out one site; compare the options that meet it","Stop serving customers in Fès","Use air freight for all deliveries to Fès"],["Centraliser quand même et accepter le retard","Le service exclut un site unique ; comparer les options conformes","Cesser de servir les clients de Fès","Passer à l’aérien pour toutes les livraisons de Fès"]),a:1,
  w:_("Network design minimises cost subject to a service level, not cost alone.","La conception de réseau minimise le coût sous contrainte de service, pas le coût seul.")}
 ]},

{id:"slm1l2",min:12,t:_("Where to put them","Où les placer"),
 goals:_(["Calculate a centre of gravity by hand","Use a weighted factor rating for site choice","Know the limits of each method"],["Calculer à la main un centre de gravité","Utiliser une notation pondérée pour choisir un site","Connaître les limites de chaque méthode"]),
 steps:[
 {k:"vis",v:"deck",h:_("From a map of demand to a shortlist of sites","D’une carte de la demande à une liste de sites"),
  slides:[
  {l:"big",kick:_("Centre of gravity","Centre de gravité"),big:_("X* = Σ(xᵢ × Vᵢ) ÷ ΣVᵢ   Y* = Σ(yᵢ × Vᵢ) ÷ ΣVᵢ","X* = Σ(xᵢ × Vᵢ) ÷ ΣVᵢ   Y* = Σ(yᵢ × Vᵢ) ÷ ΣVᵢ"),sub:_("xᵢ and yᵢ are grid coordinates of each customer zone, Vᵢ the volume shipped there. The result minimises volume-weighted straight-line distance: a starting point, then checked against roads, land and labour.","xᵢ et yᵢ sont les coordonnées de chaque zone clients sur une grille, Vᵢ le volume qui y est livré. Le résultat minimise la distance à vol d’oiseau pondérée par les volumes : un point de départ, à confronter ensuite aux routes, au foncier et à la main-d’œuvre.")},
  {l:"flow",h:_("Worked example (grid in units of 50 km)","Exemple résolu (grille en unités de 50 km)"),steps:[
    {h:_("Zones","Zones"),p:_("Casablanca (2, 6) 500 t; Rabat (4, 8) 300 t; Marrakech (1, 2) 200 t; Fès (8, 8) 200 t. Total 1,200 t.","Casablanca (2, 6) 500 t ; Rabat (4, 8) 300 t ; Marrakech (1, 2) 200 t ; Fès (8, 8) 200 t. Total 1 200 t.")},
    {h:_("X*","X*"),p:_("(2×500 + 4×300 + 1×200 + 8×200) ÷ 1,200 = 4,000 ÷ 1,200 ≈ 3.33.","(2×500 + 4×300 + 1×200 + 8×200) ÷ 1 200 = 4 000 ÷ 1 200 ≈ 3,33.")},
    {h:_("Y*","Y*"),p:_("(6×500 + 8×300 + 2×200 + 8×200) ÷ 1,200 = 7,400 ÷ 1,200 ≈ 6.17.","(6×500 + 8×300 + 2×200 + 8×200) ÷ 1 200 = 7 400 ÷ 1 200 ≈ 6,17.")},
    {h:_("Reading","Lecture"),p:_("(3.33, 6.17) falls between Casablanca and Rabat: look for sites along that motorway corridor.","(3,33 ; 6,17) tombe entre Casablanca et Rabat : chercher des sites le long de cet axe autoroutier.")}]},
  {l:"compare",neutral:true,h:_("Two tools, used together","Deux outils, utilisés ensemble"),
   left:{h:_("Centre of gravity","Centre de gravité"),items:_(["Quantitative, quick, transport-focused","Ignores roads, land cost, labour, incentives"],["Quantitatif, rapide, centré sur le transport","Ignore routes, prix du foncier, main-d’œuvre, incitations"])},
   right:{h:_("Factor rating","Notation pondérée"),items:_(["Scores shortlisted sites on weighted criteria","Captures access, labour, cost, risk; subjective weights"],["Note les sites présélectionnés sur des critères pondérés","Intègre accès, main-d’œuvre, coût, risque ; pondérations subjectives"])}}
 ]},
 {k:"num",q:_("Recalculate X* if Fès volume doubles to 400 t (total 1,400 t). Two decimals.","Recalculez X* si le volume de Fès double à 400 t (total 1 400 t). Deux décimales."),a:4.0,tol:0.01,h:_("Numerator rises by 8 × 200 = 1,600.","Le numérateur augmente de 8 × 200 = 1 600.")
  ,w:_("5,600 ÷ 1,400 = 4.00. The optimum moves east as Fès grows.","5 600 ÷ 1 400 = 4,00. L’optimum se déplace vers l’est quand Fès grandit.")},
 {k:"num",q:_("Site factor rating. Weights: road access 40%, land cost 30%, labour 30%. Site Bouskoura scores 9, 5, 8. What is its weighted score? (One decimal.)","Notation de sites. Pondérations : accès routier 40 %, coût du foncier 30 %, main-d’œuvre 30 %. Le site de Bouskoura obtient 9, 5, 8. Quel est son score pondéré ? (Une décimale.)"),a:7.5,tol:0.01,w:_("3.6 + 1.5 + 2.4 = 7.5.","3,6 + 1,5 + 2,4 = 7,5.")},
 {k:"mcq",q:_("The centre of gravity points to farmland with no motorway access. What do you do?","Le centre de gravité désigne une zone agricole sans accès autoroutier. Que faites-vous ?"),o:_(["Build there anyway and fund a new access road to the motorway","Start from it: shortlist nearby sites with access, then compare factors and cost","Discard the method, since it gave a useless answer","Pick the cheapest land available anywhere in Morocco"],["Construire là quand même et financer une route d’accès à l’autoroute","Partir de là : retenir des sites proches desservis, puis comparer critères et coûts","Abandonner la méthode, qui donne une réponse inutile","Prendre le terrain le moins cher disponible au Maroc"]),a:1,w:_("Models suggest; costed scenarios decide.","Les modèles suggèrent ; les scénarios chiffrés décident.")}
 ]}
],
quiz:[
 {q:_("Safety stock with 9 sites is 9,000. With 1 site, about…","Stock de sécurité avec 9 sites : 9 000. Avec 1 site, environ…"),o:_(["1,000","3,000","4,500","9,000"],["1 000","3 000","4 500","9 000"]),a:1,w:_("9,000 ÷ √9.","9 000 ÷ √9.")},
 {q:_("Adding warehouses usually…","Ajouter des entrepôts…"),o:_(["Cuts outbound transport, raises stock and fixed costs","Cuts outbound transport; raises stock and fixed costs","Raises outbound transport costs","Has no effect on total inventory held"],["Réduit le transport aval, augmente stock et coûts fixes","Réduit tous les coûts du réseau","Augmente les coûts de transport aval","N’a aucun effet sur le stock total détenu"]),a:0,w:_("Hence a U-shaped total.","D’où un coût total en U.")},
 {q:_("Points (0,0) 100 t and (10,0) 300 t. X*?","Points (0,0) 100 t et (10,0) 300 t. X* ?"),o:_(["5","7.5","2.5","3"],["5","7,5","2,5","3"]),a:1,w:_("3,000 ÷ 400.","3 000 ÷ 400.")},
 {q:_("A limit of the centre-of-gravity method?","Une limite de la méthode du centre de gravité ?"),o:_(["It needs shipment volumes","It ignores real roads, land and labour","It is too slow to calculate","It needs specialist software"],["Elle exige les volumes expédiés","Elle ignore routes réelles, foncier et main-d’œuvre","Elle est trop lente à calculer","Elle exige un logiciel spécialisé coûteux"]),a:1,w:_("Straight-line distances only.","Distances à vol d’oiseau seulement.")},
 {q:_("Network design minimises cost…","La conception de réseau minimise le coût…"),o:_(["On its own, at any price","Subject to a service level","Of transport only","Of rent and leases only"],["Seul, à tout prix","Sous contrainte de service","Du transport uniquement","Des loyers uniquement"]),a:1,w:_("Service is the constraint.","Le service est la contrainte.")}
]};

M[1] = {id:"slm2", t:_("Transport","Le transport"),
lessons:[
{id:"slm2l1",min:12,t:_("Modes and cost structures","Modes et structures de coût"),
 goals:_(["Compare the five modes on cost, speed and reliability","Calculate a full-truckload break-even","Include transit inventory in a mode decision"],["Comparer les cinq modes sur coût, vitesse et fiabilité","Calculer un seuil de rentabilité du camion complet","Intégrer le stock en transit dans le choix de mode"]),
 steps:[
 {k:"vis",v:"deck",h:_("Cheaper per tonne usually means slower","Moins cher à la tonne veut souvent dire plus lent"),
  slides:[
  {l:"bars",h:_("Typical relative cost per tonne-km (road = 100)","Coût relatif typique à la tonne-km (route = 100)"),rows:[
    {lab:_("Air","Aérien"),v:100,val:_("400–800","400–800"),c:"#C2782A"},{lab:_("Road","Route"),v:25,val:_("100","100")},{lab:_("Rail","Rail"),v:12,val:_("40–60","40–60")},{lab:_("Sea","Maritime"),v:4,val:_("5–20","5–20"),c:"#2E9B6E"},{lab:_("Pipeline","Pipeline"),v:3,val:_("very low, bulk liquids only","très faible, liquides en vrac")}],
   note:_("Orders of magnitude only; actual rates depend on distance, lane balance and fuel. Air is reserved for urgent or high-value goods; Atlas uses road in Morocco and sea for exports.","Ordres de grandeur seulement ; les tarifs réels dépendent de la distance, de l’équilibre des flux et du carburant. L’aérien est réservé à l’urgent et à la forte valeur ; Atlas utilise la route au Maroc et la mer pour l’export.")},
  {l:"compare",neutral:true,h:_("Full truck or groupage?","Camion complet ou groupage ?"),
   left:{h:_("FTL (full truckload)","Camion complet (FTL)"),items:_(["Flat price per truck, whatever the load","Fast, direct, less handling"],["Prix forfaitaire par camion, quel que soit le chargement","Rapide, direct, moins de manutention"])},
   right:{h:_("LTL (less than truckload)","Groupage (LTL)"),items:_(["Price per kg or per pallet","Slower: goods pass through hubs","Cheaper for small shipments"],["Prix au kg ou à la palette","Plus lent : passage par des plateformes","Moins cher pour les petits envois"])}},
  {l:"big",kick:_("Break-even","Seuil de rentabilité"),big:_("Break-even weight = FTL price ÷ LTL rate per kg","Poids d’équilibre = prix du camion complet ÷ tarif groupage au kg"),sub:_("A Casablanca–Fès truck costs €1,800; groupage costs €0.12 per kg. Above 15,000 kg, book a full truck, even if it leaves partly empty.","Un camion Casablanca–Fès coûte 1 800 € ; le groupage 0,12 € le kg. Au-delà de 15 000 kg, réservez un camion complet, même s’il part en partie vide.")},
  {l:"big",kick:_("The hidden cost of slow modes","Le coût caché des modes lents"),big:_("Transit inventory cost = shipment value × holding rate × transit days ÷ 365","Coût du stock en transit = valeur de l’envoi × taux de possession × jours de transit ÷ 365"),sub:_("Goods on a ship are still Atlas’s money. Slow, cheap freight can lose against faster freight once this cost and the extra safety stock are added.","Les marchandises sur un navire restent l’argent d’Atlas. Un fret lent et bon marché peut perdre face à un fret plus rapide une fois ce coût et le stock de sécurité supplémentaire ajoutés.")}
 ]},
 {k:"num",q:_("A full truck costs €2,100; groupage costs €0.14 per kg. Above what weight is the full truck cheaper?","Un camion complet coûte 2 100 € ; le groupage 0,14 € le kg. Au-delà de quel poids le camion complet est-il moins cher ?"),a:15000,tol:0,unit:_("kg","kg"),w:_("2,100 ÷ 0.14 = 15,000 kg.","2 100 ÷ 0,14 = 15 000 kg.")},
 {k:"num",q:_("A shipment to Spain worth €200,000 takes 22 days by sea-and-road instead of 4 by direct road. Holding rate 20% a year. What is the extra transit inventory cost of the slow route, in euros? (Nearest euro.)","Un envoi vers l’Espagne d’une valeur de 200 000 € met 22 jours par mer et route au lieu de 4 par route directe. Taux de possession 20 % par an. Quel est le surcoût de stock en transit de la voie lente, en euros ? (À l’euro près.)"),a:1973,tol:1,unit:_("€","€"),h:_("200,000 × 0.20 × 18 ÷ 365","200 000 × 0,20 × 18 ÷ 365"),w:_("≈ €1,973. If the slow route saves less than that on freight, it is not cheaper.","≈ 1 973 €. Si la voie lente économise moins que cela sur le fret, elle n’est pas moins chère.")},
 {k:"sort",q:_("Which mode fits each Atlas flow best?","Quel mode convient le mieux à chaque flux d’Atlas ?"),cats:_(["Road","Sea","Air"],["Route","Maritime","Aérien"]),
  items:[[_("Daily replenishment of the Rabat warehouse","Réapprovisionnement quotidien de l’entrepôt de Rabat"),0],[_("Weekly containers of couscous to Marseille","Conteneurs hebdomadaires de couscous vers Marseille"),1],[_("Samples of a new biscuit for a buyer meeting in Paris tomorrow","Échantillons d’un nouveau biscuit pour un rendez-vous acheteur demain à Paris"),2],[_("Wheat imports from France, 5,000 tonnes","Importations de blé de France, 5 000 tonnes"),1]],w:_("Value density and urgency decide: low-value bulk goes by sea, urgent small items by air.","La densité de valeur et l’urgence tranchent : le vrac peu cher par mer, l’urgent et léger par air.")}
 ]},

{id:"slm2l2",min:12,t:_("Loads and routes","Chargements et tournées"),
 goals:_(["Check whether weight or volume limits a load","Calculate Clarke–Wright savings","Build a simple delivery route"],["Vérifier si le poids ou le volume limite un chargement","Calculer les économies de Clarke et Wright","Construire une tournée de livraison simple"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fill the truck, shorten the route","Remplir le camion, raccourcir la tournée"),
  slides:[
  {l:"flow",h:_("Weight or volume?","Poids ou volume ?"),steps:[
    {h:_("Trailer limits","Limites de la remorque"),p:_("About 24 tonnes payload and 33 standard pallets (Europe size) in a 13.6 m trailer.","Environ 24 tonnes de charge utile et 33 palettes standard (format européen) dans une remorque de 13,6 m.")},
    {h:_("Biscuits","Biscuits"),p:_("A pallet weighs 250 kg. 33 pallets = 8.25 tonnes: the truck is full by volume long before weight. Biscuits “cube out”.","Une palette pèse 250 kg. 33 palettes = 8,25 tonnes : le camion est plein en volume bien avant le poids. Les biscuits saturent le volume.")},
    {h:_("Couscous","Couscous"),p:_("A pallet weighs 900 kg. 24 ÷ 0.9 ≈ 26 pallets: weight limits first. Couscous “weighs out”.","Une palette pèse 900 kg. 24 ÷ 0,9 ≈ 26 palettes : le poids limite d’abord. Le couscous sature le poids.")},
    {h:_("Mix","Mélanger"),p:_("Loading couscous at the bottom and biscuits on top fills both limits: fewer trucks.","Charger le couscous en bas et les biscuits en haut remplit les deux limites : moins de camions.")}]},
  {l:"big",kick:_("Clarke–Wright savings","Économies de Clarke et Wright"),big:_("sᵢⱼ = d₀ᵢ + d₀ⱼ − dᵢⱼ","sᵢⱼ = d₀ᵢ + d₀ⱼ − dᵢⱼ"),sub:_("The distance saved by serving customers i and j on one route instead of two separate trips from depot 0. Rank all pairs by saving and merge routes from the largest, while respecting truck capacity.","La distance économisée en servant les clients i et j sur une seule tournée au lieu de deux allers-retours depuis le dépôt 0. On classe les paires par économie et on fusionne les tournées en partant de la plus forte, dans la limite de capacité du camion.")},
  {l:"flow",h:_("Worked example","Exemple résolu"),steps:[
    {h:_("Distances (km)","Distances (km)"),p:_("Depot to A 40, to B 50; A to B 30.","Dépôt à A 40, à B 50 ; A à B 30.")},
    {h:_("Separate trips","Allers-retours séparés"),p:_("2×40 + 2×50 = 180 km.","2×40 + 2×50 = 180 km.")},
    {h:_("Combined route","Tournée combinée"),p:_("40 + 30 + 50 = 120 km.","40 + 30 + 50 = 120 km.")},
    {h:_("Saving","Économie"),p:_("40 + 50 − 30 = 60 km, the same as 180 − 120.","40 + 50 − 30 = 60 km, soit 180 − 120.")}]}
 ]},
 {k:"num",q:_("A pallet of harissa jars weighs 700 kg. Payload 24 t, 33 pallet spaces. How many pallets fit in one truck?","Une palette de pots de harissa pèse 700 kg. Charge utile 24 t, 33 emplacements palettes. Combien de palettes tiennent dans un camion ?"),a:33,tol:0,unit:_("pallets","palettes"),h:_("Check both limits: weight and pallet spaces.","Vérifiez les deux limites : poids et emplacements."),
  w:_("Weight would allow 24,000 ÷ 700 ≈ 34, but there are only 33 spaces, so space limits first: 33 pallets, 23.1 tonnes.","Le poids permettrait 24 000 ÷ 700 ≈ 34, mais il n’y a que 33 emplacements : la place limite d’abord, 33 palettes, 23,1 tonnes.")},
 {k:"num",q:_("Depot to C 25 km, depot to D 35 km, C to D 20 km. What is the Clarke–Wright saving of linking C and D?","Dépôt à C 25 km, dépôt à D 35 km, C à D 20 km. Quelle est l’économie de Clarke et Wright en reliant C et D ?"),a:40,tol:0,unit:_("km","km"),w:_("25 + 35 − 20 = 40 km.","25 + 35 − 20 = 40 km.")},
 {k:"mcq",q:_("Savings: A–B 60, B–C 45, A–C 20. The truck can carry two customers’ loads only. Which route do you form first?","Économies : A–B 60, B–C 45, A–C 20. Le camion ne peut charger que deux clients. Quelle tournée formez-vous d’abord ?"),o:_(["A–C, the smallest saving","B–C, then A goes alone","A–B, then C goes alone","A–B–C on a single truck"],["A–C, la plus petite économie","B–C, puis A seul","A–B, puis C seul","A–B–C dans un seul camion"]),a:2,w:_("Take the largest saving that respects capacity. With room for two only, C is served on its own trip.","On prend la plus forte économie compatible avec la capacité. Avec de la place pour deux seulement, C est servi seul.")}
 ]}
],
quiz:[
 {q:_("FTL €1,500, LTL €0.10/kg. Break-even?","Camion complet 1 500 €, groupage 0,10 €/kg. Seuil ?"),o:_(["1,500 kg","15,000 kg","150,000 kg","10,000 kg"],["1 500 kg","15 000 kg","150 000 kg","10 000 kg"]),a:1,w:_("1,500 ÷ 0.10.","1 500 ÷ 0,10.")},
 {q:_("Cheapest mode per tonne-km for bulk over long distance?","Mode le moins cher à la tonne-km pour le vrac sur longue distance ?"),o:_(["Air","Road","Sea","Express parcel"],["Aérien","Route","Maritime","Messagerie express"]),a:2,w:_("Sea, at the cost of time.","La mer, au prix du temps.")},
 {q:_("Light, bulky goods usually…","Les marchandises légères et volumineuses…"),o:_(["Weigh out","Cube out","Fit any truck","Need air freight"],["Saturent le poids","Saturent le volume","Tiennent dans tout camion","Exigent l’aérien"]),a:1,w:_("Volume fills first.","Le volume se remplit d’abord.")},
 {q:_("d₀ᵢ 30, d₀ⱼ 30, dᵢⱼ 10. Saving?","d₀ᵢ 30, d₀ⱼ 30, dᵢⱼ 10. Économie ?"),o:_(["70","50","60","10"],["70","50","60","10"]),a:1,w:_("30 + 30 − 10.","30 + 30 − 10.")},
 {q:_("Value €100k, holding 18%, 10 extra days. Transit cost?","Valeur 100 k€, possession 18 %, 10 jours de plus. Coût en transit ?"),o:_(["€493","€1,800","€180","€4,930"],["493 €","1 800 €","180 €","4 930 €"]),a:0,w:_("100,000 × 0.18 × 10 ÷ 365.","100 000 × 0,18 × 10 ÷ 365.")}
]};

M[2] = {id:"slm3", t:_("Warehousing","L’entreposage"),
lessons:[
{id:"slm3l1",min:12,t:_("Inside the warehouse","À l’intérieur de l’entrepôt"),
 goals:_(["Describe the warehouse flow","Choose a picking method","Apply FEFO to food"],["Décrire les flux d’un entrepôt","Choisir une méthode de préparation","Appliquer le FEFO à l’alimentaire"]),
 steps:[
 {k:"vis",v:"deck",h:_("Picking is where the money goes","La préparation est là où part l’argent"),
  slides:[
  {l:"flow",h:_("Five activities","Cinq activités"),steps:[
    {h:_("Receiving","Réception"),p:_("Unload, check against the order, label.","Décharger, contrôler par rapport à la commande, étiqueter.")},
    {h:_("Put-away","Rangement"),p:_("Move to a storage location chosen by the system.","Déplacer vers un emplacement choisi par le système.")},
    {h:_("Storage","Stockage"),p:_("Pallet racking, drive-in for dense storage, cold rooms if needed.","Racks à palettes, accumulation pour le stockage dense, chambres froides si besoin.")},
    {h:_("Picking","Préparation"),p:_("Often half or more of warehouse labour cost, much of it walking.","Souvent la moitié ou plus du coût de main-d’œuvre, en grande partie de la marche.")},
    {h:_("Packing and shipping","Emballage et expédition"),p:_("Check, wrap, load in delivery sequence.","Contrôler, filmer, charger dans l’ordre de livraison.")}]},
  {l:"icons",h:_("Four picking methods","Quatre méthodes de préparation"),items:[
    {ic:"doc",h:_("Discrete","À la commande"),p:_("One picker, one order at a time. Simple, lots of walking.","Un préparateur, une commande à la fois. Simple, beaucoup de marche.")},
    {ic:"coin",h:_("Batch","Par lots"),p:_("Several orders picked together, then sorted. Less walking for small orders.","Plusieurs commandes prélevées ensemble, puis triées. Moins de marche pour les petites commandes.")},
    {ic:"target",h:_("Zone","Par zone"),p:_("Each picker owns an area; orders pass from zone to zone.","Chaque préparateur a sa zone ; les commandes passent d’une zone à l’autre.")},
    {ic:"clock",h:_("Wave","Par vague"),p:_("Orders released in waves timed to truck departures.","Commandes lancées par vagues calées sur les départs de camions.")}]},
  {l:"compare",neutral:true,h:_("FIFO or FEFO?","FIFO ou FEFO ?"),
   left:{h:_("FIFO","FIFO"),items:_(["First in, first out","Fine when shelf lives are equal"],["Premier entré, premier sorti","Convient quand les durées de vie sont égales"])},
   right:{h:_("FEFO","FEFO"),items:_(["First expired, first out","The rule for food: a later batch with a shorter date ships first","Retailers often refuse goods with less than a set share of shelf life left"],["Premier périmé, premier sorti","La règle en alimentaire : un lot arrivé plus tard mais à date plus courte part d’abord","Les distributeurs refusent souvent les produits sous une part minimale de durée de vie restante"])}},
  {l:"big",kick:_("Cross-docking","Le cross-docking"),big:_("Goods flow from inbound to outbound docks with little or no storage.","Les marchandises passent des quais d’arrivée aux quais de départ avec peu ou pas de stockage."),sub:_("It works for fast-moving goods with reliable inbound timing and pre-sorted orders, such as Atlas’s daily supermarket deliveries.","Cela fonctionne pour les produits à rotation rapide, avec des arrivées fiables et des commandes pré-triées, comme les livraisons quotidiennes d’Atlas aux supermarchés.")}
 ]},
 {k:"mcq",q:_("Two pallets of the same biscuit: batch 1 received 3 March, best before 30 August; batch 2 received 10 March, best before 15 August. Which ships first?","Deux palettes du même biscuit : lot 1 reçu le 3 mars, à consommer de préférence avant le 30 août ; lot 2 reçu le 10 mars, avant le 15 août. Laquelle part d’abord ?"),o:_(["Batch 1, it arrived first","Batch 2, it expires first","Either","Neither"],["Le lot 1, arrivé le premier","Le lot 2, qui périme le premier","Peu importe","Aucune"]),a:1,w:_("FEFO overrides arrival order.","Le FEFO prime sur l’ordre d’arrivée.")},
 {k:"match",q:_("Match each situation to the picking method.","Associez chaque situation à la méthode de préparation."),pairs:_([["Hundreds of small online orders of 1–3 items","Batch picking"],["Large warehouse with ambient, chilled and frozen areas","Zone picking"],["Trucks leaving at 6:00, 10:00 and 14:00","Wave picking"],["A few large orders of full pallets","Discrete picking"]],[["Des centaines de petites commandes en ligne de 1 à 3 articles","Préparation par lots"],["Grand entrepôt avec zones ambiante, froid positif et surgelé","Préparation par zone"],["Camions partant à 6 h, 10 h et 14 h","Préparation par vague"],["Quelques grosses commandes de palettes complètes","Préparation à la commande"]]),w:_("Methods are often combined, such as zone and wave together.","Les méthodes se combinent souvent, par exemple zone et vague ensemble.")}
 ]},

{id:"slm3l2",min:12,t:_("Sizing and measuring","Dimensionner et mesurer"),
 goals:_(["Calculate the number of pallet positions","Calculate picking staff needs","Read warehouse KPIs"],["Calculer le nombre d’emplacements palettes","Calculer les effectifs de préparation","Lire les indicateurs d’entrepôt"]),
 steps:[
 {k:"vis",v:"deck",h:_("How big, how many people","Quelle taille, combien de personnes"),
  slides:[
  {l:"flow",h:_("Pallet positions, worked","Emplacements palettes, exemple résolu"),steps:[
    {h:_("Average stock","Stock moyen"),p:_("6,000 pallets.","6 000 palettes.")},
    {h:_("Peak factor","Coefficient de pointe"),p:_("Stock before Ramadan reaches 1.2 × average: 7,200.","Avant le Ramadan, le stock atteint 1,2 × la moyenne : 7 200.")},
    {h:_("Utilisation","Taux d’occupation"),p:_("A warehouse above about 85–90% full slows down: 7,200 ÷ 0.85 ≈ 8,471 positions.","Au-delà d’environ 85 à 90 % de remplissage, un entrepôt ralentit : 7 200 ÷ 0,85 ≈ 8 471 emplacements.")}]},
  {l:"flow",h:_("Picking staff, worked","Effectif de préparation, exemple résolu"),steps:[
    {h:_("Workload","Charge"),p:_("12,000 order lines a day.","12 000 lignes de commande par jour.")},
    {h:_("Productivity","Productivité"),p:_("100 lines per picker per hour, 7 productive hours a shift.","100 lignes par préparateur et par heure, 7 heures productives par poste.")},
    {h:_("Staff","Effectif"),p:_("12,000 ÷ (100 × 7) ≈ 17.1: 18 pickers, before absence cover.","12 000 ÷ (100 × 7) ≈ 17,1 : 18 préparateurs, hors remplacement des absences.")}]},
  {l:"icons",h:_("Five KPIs","Cinq indicateurs"),items:[
    {ic:"check",h:_("Order accuracy","Exactitude des commandes"),p:_("Orders shipped without error ÷ all orders.","Commandes expédiées sans erreur ÷ toutes les commandes.")},
    {ic:"clock",h:_("Dock-to-stock time","Délai quai-stock"),p:_("Hours from unloading to available for picking.","Heures entre déchargement et disponibilité à la préparation.")},
    {ic:"chart",h:_("Lines per hour","Lignes par heure"),p:_("Picking productivity.","Productivité de préparation.")},
    {ic:"search",h:_("Inventory accuracy","Exactitude des stocks"),p:_("System stock matching physical counts.","Stock système conforme aux inventaires physiques.")},
    {ic:"coin",h:_("Cost per pallet or per line","Coût par palette ou par ligne"),p:_("Total cost ÷ volume handled.","Coût total ÷ volume traité.")}]}
 ]},
 {k:"num",q:_("Average stock 4,500 pallets, peak factor 1.3, target utilisation 90%. How many pallet positions are needed?","Stock moyen 4 500 palettes, coefficient de pointe 1,3, taux d’occupation cible 90 %. Combien d’emplacements faut-il ?"),a:6500,tol:0,unit:_("positions","emplacements"),w:_("4,500 × 1.3 ÷ 0.9 = 6,500.","4 500 × 1,3 ÷ 0,9 = 6 500.")},
 {k:"num",q:_("9,800 lines a day, 140 lines per picker-hour, 7 productive hours. How many pickers (rounded up)?","9 800 lignes par jour, 140 lignes par heure et par préparateur, 7 heures productives. Combien de préparateurs (arrondi au-dessus) ?"),a:10,tol:0,unit:_("pickers","préparateurs"),w:_("9,800 ÷ 980 = 10.","9 800 ÷ 980 = 10.")},
 {k:"num",q:_("Out of 5,000 orders, 4,925 shipped without error. What is order accuracy, in percent?","Sur 5 000 commandes, 4 925 sont parties sans erreur. Quelle est l’exactitude des commandes, en pourcentage ?"),a:98.5,tol:0.01,unit:_("%","%"),w:_("4,925 ÷ 5,000 = 98.5%.","4 925 ÷ 5 000 = 98,5 %.")},
 {k:"mcq",q:_("Pickers walk most of their shift. Which change cuts walking most for Atlas’s fast-moving biscuits?","Les préparateurs marchent la plus grande partie de leur poste. Quel changement réduit le plus la marche pour les biscuits à forte rotation ?"),o:_(["Store items alphabetically by product name","Slot fast movers (A by pick frequency) nearest the dispatch area","Add more aisles to spread the pickers out","Store items grouped by supplier and delivery date"],["Ranger par ordre alphabétique des produits","Placer les références à forte rotation (A en prélèvements) près des quais","Ajouter des allées pour répartir les préparateurs","Ranger les articles par fournisseur et date d’arrivée"]),a:1,w:_("ABC by picks, not by value, drives slotting.","L’implantation suit l’ABC en nombre de prélèvements, pas en valeur.")}
 ]}
],
quiz:[
 {q:_("The most labour-intensive warehouse activity is usually…","L’activité d’entrepôt la plus gourmande en main-d’œuvre est en général…"),o:_(["Receiving","Picking","Storage","Cleaning"],["La réception","La préparation","Le stockage","Le nettoyage"]),a:1,w:_("Much of it walking.","En grande partie de la marche.")},
 {q:_("FEFO means…","FEFO signifie…"),o:_(["First expired, first out","First entered, first out","Fast, efficient, flexible operations","Fixed export flow order"],["Premier périmé, premier sorti","Premier entré, premier sorti","Opérations rapides et flexibles","Ordre fixe des flux export"]),a:0,w:_("Shortest date ships first.","La date la plus courte part d’abord.")},
 {q:_("Average 2,000, peak 1.5, utilisation 75%. Positions?","Moyenne 2 000, pointe 1,5, occupation 75 %. Emplacements ?"),o:_(["3,000","4,000","2,250","4,500"],["3 000","4 000","2 250","4 500"]),a:1,w:_("2,000 × 1.5 ÷ 0.75.","2 000 × 1,5 ÷ 0,75.")},
 {q:_("Cross-docking suits…","Le cross-docking convient…"),o:_(["Slow-moving items stored in bulk","Fast movers with reliable inbound timing","Seasonal stock built ahead","Spare parts kept for years"],["Aux produits à faible rotation","Aux produits rapides aux arrivées fiables","Aux stocks saisonniers anticipés","Aux pièces détachées gardées des années"]),a:1,w:_("Little or no storage.","Peu ou pas de stockage.")},
 {q:_("Wave picking times releases to…","La préparation par vague cale les lancements sur…"),o:_(["Lunch breaks","Truck departures","Supplier deliveries","Month end"],["Les pauses","Les départs de camions","Les livraisons fournisseurs","La fin de mois"]),a:1,w:_("So orders are ready when trucks leave.","Pour que les commandes soient prêtes au départ.")}
]};
})();
