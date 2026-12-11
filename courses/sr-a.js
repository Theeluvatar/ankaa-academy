/* Supply chain course 5 — Risk, Resilience and Sustainability. Modules 1–3. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SRM = window.SRM || [];

M[0] = {id:"srm1", t:_("Mapping the chain beyond Tier 1","Cartographier la chaîne au-delà du rang 1"),
lessons:[
{id:"srm1l1",min:11,t:_("Tiers and hidden dependencies","Rangs et dépendances cachées"),
 goals:_(["Explain supplier tiers","Find concentration points beyond direct suppliers","Tell single from sole sourcing"],["Expliquer les rangs de fournisseurs","Repérer les points de concentration au-delà des fournisseurs directs","Distinguer source unique choisie et source unique subie"]),
 steps:[
 {k:"vis",v:"deck",h:_("You know your suppliers. Do you know theirs?","Vous connaissez vos fournisseurs. Connaissez-vous les leurs ?"),
  intro:_("Atlas Foods again. Last year a single port strike in one cocoa-exporting country stopped chocolate biscuit production for three weeks, although Atlas had “three cocoa suppliers”.","Retour chez Atlas Foods. L’an dernier, une seule grève portuaire dans un pays exportateur de cacao a arrêté la production de biscuits au chocolat pendant trois semaines, alors qu’Atlas avait « trois fournisseurs de cacao »."),
  slides:[
  {l:"flow",h:_("Tiers, from Atlas outwards","Les rangs, depuis Atlas"),steps:[
    {h:_("Tier 1","Rang 1"),p:_("Direct suppliers: the three cocoa powder traders Atlas buys from.","Fournisseurs directs : les trois négociants de cacao en poudre chez qui Atlas achète.")},
    {h:_("Tier 2","Rang 2"),p:_("Their suppliers: the grinders that turn beans into powder.","Leurs fournisseurs : les broyeurs qui transforment les fèves en poudre.")},
    {h:_("Tier 3 and beyond","Rang 3 et au-delà"),p:_("Exporters, cooperatives, farms, and the ports between them.","Exportateurs, coopératives, plantations, et les ports entre eux.")},
    {h:_("The discovery","La découverte"),p:_("All three traders bought from grinders supplied through the same port. Three suppliers, one point of failure.","Les trois négociants achetaient à des broyeurs approvisionnés par le même port. Trois fournisseurs, un seul point de défaillance.")}]},
  {l:"compare",neutral:true,h:_("Single or sole?","Source unique choisie ou subie ?"),
   left:{h:_("Single source","Source unique choisie"),items:_(["One supplier chosen although others exist","A decision you can reverse, at a cost"],["Un seul fournisseur retenu alors que d’autres existent","Une décision réversible, avec un coût"])},
   right:{h:_("Sole source","Source unique subie"),items:_(["Only one supplier exists: patent, specification, geography","Cannot be fixed by sourcing alone: redesign, stock or long-term agreements"],["Un seul fournisseur existe : brevet, spécification, géographie","Ne se règle pas par les seuls achats : reconception, stock ou accords long terme"])}},
  {l:"icons",h:_("How to map beyond Tier 1","Comment cartographier au-delà du rang 1"),items:[
    {ic:"doc",h:_("Ask","Demander"),p:_("Supplier questionnaires on sites, sub-suppliers and origins; contractual duty to disclose.","Questionnaires sur sites, sous-traitants et origines ; obligation contractuelle de transparence.")},
    {ic:"search",h:_("Trace","Tracer"),p:_("Bills of lading, certification databases, customs data.","Connaissements, bases de certification, données douanières.")},
    {ic:"target",h:_("Prioritise","Prioriser"),p:_("Map deeply only for critical items: strategic and bottleneck categories from course 3.","Cartographier en profondeur seulement les articles critiques : familles stratégiques et goulots du cours 3.")},
    {ic:"clock",h:_("Refresh","Actualiser"),p:_("Supply chains change; a map from three years ago is a guess.","Les chaînes changent ; une carte vieille de trois ans est une supposition.")}]}
 ]},
 {k:"sort",q:_("Single source or sole source?","Source unique choisie ou subie ?"),cats:_(["Single source (a choice)","Sole source (no alternative)"],["Source unique choisie","Source unique subie"]),
  items:[[_("Atlas buys all its cartons from one of six local makers for a better price","Atlas achète tous ses cartons à l’un des six fabricants locaux pour un meilleur prix"),0],[_("A patented date flavouring made by one company","Un arôme de datte breveté fabriqué par une seule entreprise"),1],[_("Printed film from one printer that holds Atlas’s cylinders","Du film imprimé chez un imprimeur qui détient les cylindres d’Atlas"),0],[_("A special emulsifier approved in the recipe, made by one plant worldwide","Un émulsifiant spécifique homologué dans la recette, fabriqué par une seule usine au monde"),1]],
  w:_("Cylinders can be moved, so the film is a single source by choice. Sole sources call for engineering or stock, not just a tender.","Les cylindres peuvent être déplacés : le film est une source unique choisie. Les sources subies demandent de l’ingénierie ou du stock, pas un simple appel d’offres.")},
 {k:"mcq",q:_("Atlas’s map shows that both of its vegetable-oil suppliers refine in the same industrial zone. What is the main risk?","La carte d’Atlas montre que ses deux fournisseurs d’huile raffinent dans la même zone industrielle. Quel est le principal risque ?"),o:_(["Higher prices, as both suppliers face the same local costs","One event there (fire, flood, outage) stops both: dual sourcing gives no real cover","Lower quality, as the two refiners share raw materials","None: having two suppliers already covers the risk"],["Des prix plus élevés","Un seul événement sur place (incendie, inondation, coupure) arrête les deux : la double source ne protège pas vraiment","Une qualité moindre","Aucun"]),a:1,w:_("Diversification only works if the sources fail independently.","La diversification ne marche que si les sources défaillent de façon indépendante.")}
 ]},

{id:"srm1l2",min:11,t:_("Measuring concentration","Mesurer la concentration"),
 goals:_(["Calculate supplier and country concentration","Use the Herfindahl–Hirschman index","Turn a map into a list of priorities"],["Calculer la concentration par fournisseur et par pays","Utiliser l’indice de Herfindahl-Hirschman","Transformer une carte en liste de priorités"]),
 steps:[
 {k:"vis",v:"deck",h:_("Put a number on dependence","Chiffrer la dépendance"),
  slides:[
  {l:"big",kick:_("Herfindahl–Hirschman index","Indice de Herfindahl-Hirschman"),big:_("HHI = sum of the squared market shares (in %)","IHH = somme des carrés des parts (en %)"),sub:_("One supplier with 100% gives 10,000. Ten equal suppliers give 1,000. Competition authorities treat values above about 2,500 as highly concentrated; the same reading works for a buyer’s dependence.","Un fournisseur à 100 % donne 10 000. Dix fournisseurs égaux donnent 1 000. Les autorités de concurrence considèrent qu’au-delà d’environ 2 500 le marché est très concentré ; la même lecture vaut pour la dépendance d’un acheteur.")},
  {l:"bars",h:_("Atlas cocoa by origin country (share of volume)","Cacao d’Atlas par pays d’origine (part du volume)"),rows:[
    {lab:_("Country A","Pays A"),v:60,val:_("60%","60 %"),c:"#C2782A"},{lab:_("Country B","Pays B"),v:30,val:_("30%","30 %")},{lab:_("Country C","Pays C"),v:10,val:_("10%","10 %")}],
   note:_("HHI = 60² + 30² + 10² = 3,600 + 900 + 100 = 4,600: highly concentrated, whatever the number of traders on paper.","IHH = 60² + 30² + 10² = 3 600 + 900 + 100 = 4 600 : très concentré, quel que soit le nombre de négociants sur le papier.")}
 ]},
 {k:"num",q:_("Palm oil comes from three origins with shares of 50%, 30% and 20%. What is the HHI?","L’huile de palme provient de trois origines à 50 %, 30 % et 20 %. Quel est l’IHH ?"),a:3800,tol:0,w:_("2,500 + 900 + 400 = 3,800.","2 500 + 900 + 400 = 3 800.")},
 {k:"num",q:_("Atlas rebalances cocoa to 40%, 35%, 25%. What is the new HHI?","Atlas rééquilibre le cacao à 40 %, 35 %, 25 %. Quel est le nouvel IHH ?"),a:3450,tol:0,w:_("1,600 + 1,225 + 625 = 3,450, down from 4,600 but still concentrated. A fourth origin would help more.","1 600 + 1 225 + 625 = 3 450, contre 4 600, mais toujours concentré. Une quatrième origine aiderait davantage.")},
 {k:"num",q:_("Atlas spends €40m a year; €14m goes to single- or sole-sourced items. What share of spend is single-sourced, in percent?","Atlas dépense 40 M€ par an ; 14 M€ vont à des articles en source unique. Quelle part des dépenses est en source unique, en pourcentage ?"),a:35,tol:0,unit:_("%","%"),w:_("14 ÷ 40 = 35%. The next question is which of those items can stop a line.","14 ÷ 40 = 35 %. La question suivante est de savoir lesquels peuvent arrêter une ligne.")}
 ]}
],
quiz:[
 {q:_("Tier 2 suppliers are…","Les fournisseurs de rang 2 sont…"),o:_(["Your direct suppliers","Your suppliers’ suppliers","Your customers","Logistics providers"],["Vos fournisseurs directs","Les fournisseurs de vos fournisseurs","Vos clients","Les prestataires logistiques"]),a:1,w:_("One step further upstream.","Un cran plus en amont.")},
 {q:_("A sole source is…","Une source unique subie est…"),o:_(["A choice to use one supplier","The only supplier that exists","A cheap supplier","A local supplier"],["Le choix d’un seul fournisseur","Le seul fournisseur existant","Un fournisseur bon marché","Un fournisseur local"]),a:1,w:_("No alternative on the market.","Aucune alternative sur le marché.")},
 {q:_("Shares 70% and 30%. HHI?","Parts 70 % et 30 %. IHH ?"),o:_(["5,800","10,000","4,900","2,100"],["5 800","10 000","4 900","2 100"]),a:0,w:_("4,900 + 900.","4 900 + 900.")},
 {q:_("Four equal suppliers. HHI?","Quatre fournisseurs égaux. IHH ?"),o:_(["2,500","1,000","4,000","625"],["2 500","1 000","4 000","625"]),a:0,w:_("4 × 25².","4 × 25².")},
 {q:_("Dual sourcing protects only if…","La double source ne protège que si…"),o:_(["Both suppliers are cheap","The sources fail independently","Both are in the same zone","Contracts are long"],["Les deux fournisseurs sont bon marché","Les sources défaillent de façon indépendante","Les deux sont dans la même zone","Les contrats sont longs"]),a:1,w:_("Shared upstream points defeat it.","Des points amont communs l’annulent.")}
]};

M[1] = {id:"srm2", t:_("Scoring risk","Évaluer le risque"),
lessons:[
{id:"srm2l1",min:12,t:_("Probability, impact and the risk matrix","Probabilité, impact et matrice des risques"),
 goals:_(["Score risks on probability and impact","Calculate expected loss","Know the limits of a heat map"],["Noter les risques en probabilité et en impact","Calculer la perte attendue","Connaître les limites d’une carte de chaleur"]),
 steps:[
 {k:"vis",v:"deck",h:_("From a list of worries to a ranked register","D’une liste d’inquiétudes à un registre classé"),
  slides:[
  {l:"flow",h:_("Building a risk register","Construire un registre des risques"),steps:[
    {h:_("Identify","Identifier"),p:_("Supplier failure, port strike, drought, cyber attack, regulatory ban, quality incident.","Défaillance fournisseur, grève portuaire, sécheresse, cyberattaque, interdiction réglementaire, incident qualité.")},
    {h:_("Score","Noter"),p:_("Probability 1–5 and impact 1–5; criticality = probability × impact.","Probabilité de 1 à 5 et impact de 1 à 5 ; criticité = probabilité × impact.")},
    {h:_("Rank and assign","Classer et attribuer"),p:_("Each risk gets an owner, a response and a review date.","Chaque risque reçoit un responsable, une réponse et une date de revue.")},
    {h:_("Respond","Répondre"),p:_("Avoid, reduce, transfer (insurance, contract) or accept.","Éviter, réduire, transférer (assurance, contrat) ou accepter.")}]},
  {l:"big",kick:_("Expected loss","Perte attendue"),big:_("Expected annual loss = annual probability × financial impact","Perte annuelle attendue = probabilité annuelle × impact financier"),sub:_("A 10% chance of a €750,000 loss is €75,000 a year on average. It tells you how much protection is worth paying for, although one event can still cost the full €750,000.","10 % de chance de perdre 750 000 € représentent 75 000 € par an en moyenne. Cela indique combien la protection vaut, même si un seul événement peut coûter les 750 000 € entiers.")},
  {l:"icons",h:_("Limits of the heat map","Limites de la carte de chaleur"),items:[
    {ic:"alert",h:_("Rare disasters look small","Les catastrophes rares paraissent petites"),p:_("Probability 1 × impact 5 = 5, the same as a frequent nuisance. Look at impact separately.","Probabilité 1 × impact 5 = 5, comme une nuisance fréquente. Regardez l’impact à part.")},
    {ic:"scale",h:_("False precision","Fausse précision"),p:_("Scores are judgements. Agree what each level means in money and days.","Les notes sont des jugements. Définissez chaque niveau en argent et en jours.")},
    {ic:"chart",h:_("Links between risks","Liens entre risques"),p:_("A drought raises both supply and price risk at once.","Une sécheresse fait monter en même temps le risque d’approvisionnement et de prix.")}]}
 ]},
 {k:"num",q:_("Risk: drought cuts the date harvest. Probability 4, impact 3. What is the criticality score?","Risque : une sécheresse réduit la récolte de dattes. Probabilité 4, impact 3. Quelle est la criticité ?"),a:12,tol:0,w:_("4 × 3 = 12 out of 25.","4 × 3 = 12 sur 25.")},
 {k:"num",q:_("A cyber attack on the ERP has an estimated 5% annual probability and would cost €1.2m. What is the expected annual loss, in euros?","Une cyberattaque sur l’ERP a une probabilité annuelle estimée de 5 % et coûterait 1,2 M€. Quelle est la perte annuelle attendue, en euros ?"),a:60000,tol:0,unit:_("€","€"),w:_("0.05 × 1,200,000 = €60,000. Backups and a recovery plan costing less than that a year are easy to justify.","0,05 × 1 200 000 = 60 000 €. Des sauvegardes et un plan de reprise coûtant moins que cela par an se justifient facilement.")},
 {k:"match",q:_("Match each risk to the most natural response.","Associez chaque risque à la réponse la plus naturelle."),pairs:_([["Fire at the main warehouse","Transfer: insurance"],["Supplier located in an area with recurring floods","Reduce: qualify a second site elsewhere"],["Planned new ingredient with a high allergen risk","Avoid: choose another recipe"],["Small price swings on office supplies","Accept"]],[["Incendie dans l’entrepôt principal","Transférer : assurance"],["Fournisseur situé dans une zone aux inondations récurrentes","Réduire : qualifier un second site ailleurs"],["Nouvel ingrédient prévu à fort risque allergène","Éviter : choisir une autre recette"],["Petites variations de prix des fournitures de bureau","Accepter"]]),w:_("Insurance pays for losses but does not keep supermarket shelves full; it is rarely enough alone.","L’assurance compense les pertes mais ne remplit pas les rayons ; elle suffit rarement seule.")}
 ]},

{id:"srm2l2",min:12,t:_("Time to recover and time to survive","Temps de reprise et temps de survie"),
 goals:_(["Define time to recover and time to survive","Calculate financial exposure to a disruption","Prioritise suppliers by exposure, not spend"],["Définir le temps de reprise et le temps de survie","Calculer l’exposition financière à une rupture","Prioriser les fournisseurs selon l’exposition, pas la dépense"]),
 steps:[
 {k:"vis",v:"deck",h:_("How long can you last, and how long will it take?","Combien de temps tenir, et combien de temps pour repartir ?"),
  slides:[
  {l:"compare",neutral:true,h:_("Two durations","Deux durées"),
   left:{h:_("Time to recover (TTR)","Temps de reprise (TTR)"),items:_(["How long a supplier or site needs to return to full supply after a disruption","Asked of the supplier, then challenged"],["Le temps nécessaire à un fournisseur ou un site pour revenir à pleine capacité après une rupture","Demandé au fournisseur, puis challengé"])},
   right:{h:_("Time to survive (TTS)","Temps de survie (TTS)"),items:_(["How long Atlas can keep serving customers without that supply","Stock, alternatives, substitutes"],["Combien de temps Atlas peut continuer à servir ses clients sans cet approvisionnement","Stock, alternatives, substituts"])}},
  {l:"big",kick:_("Exposure","Exposition"),big:_("If TTR > TTS, the gap is lost production. Exposure ≈ (TTR − TTS) × margin lost per week.","Si TTR > TTS, l’écart est de la production perdue. Exposition ≈ (TTR − TTS) × marge perdue par semaine."),sub:_("Atlas’s printed-film supplier has a fire: TTR 8 weeks; Atlas holds 3 weeks of film (TTS). Five weeks without biscuit packaging at €150,000 margin a week = €750,000.","L’imprimeur de film d’Atlas a un incendie : TTR 8 semaines ; Atlas détient 3 semaines de film (TTS). Cinq semaines sans emballage à 150 000 € de marge par semaine = 750 000 €.")},
  {l:"sim",h:_("Try it: exposure to one supplier","Essayez : l’exposition à un fournisseur"),intro:_("Change recovery time, survival time and weekly margin at stake.","Modifiez le temps de reprise, le temps de survie et la marge hebdomadaire en jeu."),
   inputs:[{k:"r",lab:_("Time to recover (weeks)","Temps de reprise (semaines)"),min:1,max:26,step:1,v:8},{k:"s",lab:_("Time to survive (weeks)","Temps de survie (semaines)"),min:0,max:20,step:1,v:3},{k:"m",lab:_("Margin lost per week (k€)","Marge perdue par semaine (k€)"),min:10,max:500,step:10,v:150},{k:"p",lab:_("Annual probability (%)","Probabilité annuelle (%)"),min:1,max:50,step:1,v:10}],
   outs:[{lab:_("Weeks of lost supply","Semaines d’approvisionnement perdues"),f:"max(0,r-s)",d:0},{lab:_("Exposure if it happens","Exposition si cela arrive"),f:"max(0,r-s)*m",d:0,unit:_("k€","k€"),max:5000},{lab:_("Expected annual loss","Perte annuelle attendue"),f:"max(0,r-s)*m*p/100",d:0,unit:_("k€","k€")}],
   note:_("Raising survival time (stock, a qualified second source) is often cheaper than shortening a supplier’s recovery time.","Allonger le temps de survie (stock, seconde source qualifiée) coûte souvent moins cher que raccourcir le temps de reprise du fournisseur.")}
 ]},
 {k:"num",q:_("The sole emulsifier plant has a TTR of 12 weeks. Atlas holds 4 weeks of stock. The products using it earn €80,000 margin a week. What is the exposure, in euros?","L’unique usine d’émulsifiant a un TTR de 12 semaines. Atlas détient 4 semaines de stock. Les produits qui l’utilisent rapportent 80 000 € de marge par semaine. Quelle est l’exposition, en euros ?"),a:640000,tol:0,unit:_("€","€"),w:_("(12 − 4) × 80,000 = €640,000.","(12 − 4) × 80 000 = 640 000 €.")},
 {k:"num",q:_("Atlas raises the emulsifier stock to 10 weeks. What is the new exposure, in euros?","Atlas porte le stock d’émulsifiant à 10 semaines. Quelle est la nouvelle exposition, en euros ?"),a:160000,tol:0,unit:_("€","€"),w:_("(12 − 10) × 80,000 = €160,000. Check shelf life before buying more.","(12 − 10) × 80 000 = 160 000 €. Vérifiez la durée de conservation avant d’en acheter plus.")},
 {k:"mcq",q:_("Flour is Atlas’s biggest spend (€12m) but eight mills can supply within days. The emulsifier costs €40k a year. Which deserves more resilience effort?","La farine est la plus grosse dépense d’Atlas (12 M€) mais huit minoteries peuvent livrer en quelques jours. L’émulsifiant coûte 40 k€ par an. Lequel mérite le plus d’effort de résilience ?"),o:_(["Flour, because it is the largest spend","The emulsifier: high exposure, sole source, long TTR","Both equally, as both are critical inputs","Neither, as both are easy to source"],["La farine, car c’est la plus grosse dépense","L’émulsifiant : forte exposition, source unique, TTR long","Les deux autant, car ce sont des intrants critiques","Aucun, car les deux s’achètent facilement"]),a:1,w:_("Exposure, not spend, drives resilience priorities. This is the main lesson of the TTR/TTS approach.","C’est l’exposition, pas la dépense, qui fixe les priorités de résilience. C’est la leçon principale de l’approche TTR/TTS.")}
 ]}
],
quiz:[
 {q:_("Probability 3, impact 5. Criticality?","Probabilité 3, impact 5. Criticité ?"),o:_(["8","15","2","25"],["8","15","2","25"]),a:1,w:_("3 × 5.","3 × 5.")},
 {q:_("20% chance of a €500k loss. Expected annual loss?","20 % de chance de perdre 500 k€. Perte annuelle attendue ?"),o:_(["€100,000","€500,000","€25,000","€400,000"],["100 000 €","500 000 €","25 000 €","400 000 €"]),a:0,w:_("0.2 × 500,000.","0,2 × 500 000.")},
 {q:_("TTR 6 weeks, TTS 6 weeks. Lost weeks?","TTR 6 semaines, TTS 6 semaines. Semaines perdues ?"),o:_(["0","6","12","3"],["0","6","12","3"]),a:0,w:_("Survival covers recovery.","La survie couvre la reprise.")},
 {q:_("Which response is insurance?","Quelle réponse est l’assurance ?"),o:_(["Avoid","Reduce","Transfer","Accept"],["Éviter","Réduire","Transférer","Accepter"]),a:2,w:_("The financial loss is transferred.","La perte financière est transférée.")},
 {q:_("Resilience priorities should follow…","Les priorités de résilience doivent suivre…"),o:_(["Spend","Exposure","Supplier size","Alphabetical order"],["La dépense","L’exposition","La taille du fournisseur","L’ordre alphabétique"]),a:1,w:_("TTR, TTS and margin at stake.","TTR, TTS et marge en jeu.")}
]};

M[2] = {id:"srm3", t:_("Building resilience","Construire la résilience"),
lessons:[
{id:"srm3l1",min:12,t:_("Levers of resilience","Les leviers de la résilience"),
 goals:_(["Compare redundancy and flexibility","Judge whether dual sourcing pays","Choose levers by risk"],["Comparer redondance et flexibilité","Juger si la double source est rentable","Choisir les leviers selon le risque"]),
 steps:[
 {k:"vis",v:"deck",h:_("Resilience costs money. So does fragility.","La résilience coûte. La fragilité aussi."),
  slides:[
  {l:"compare",neutral:true,h:_("Two families of levers","Deux familles de leviers"),
   left:{h:_("Redundancy","Redondance"),items:_(["Extra stock, spare capacity, second suppliers","Simple, but costs money every year even when nothing happens"],["Stock supplémentaire, capacité de réserve, seconds fournisseurs","Simple, mais coûte chaque année même quand rien n’arrive"])},
   right:{h:_("Flexibility","Flexibilité"),items:_(["Standard components, multi-skilled staff, lines that can switch products, alternative recipes approved in advance","Cheaper to hold, but needs preparation and testing"],["Composants standard, personnel polyvalent, lignes capables de changer de produit, recettes alternatives homologuées d’avance","Moins cher à porter, mais exige préparation et tests"])}},
  {l:"flow",h:_("Does dual sourcing pay? Worked","La double source est-elle rentable ? Exemple résolu"),steps:[
    {h:_("Exposure","Exposition"),p:_("Film: €750,000 if the printer fails; 10% a year: expected loss €75,000.","Film : 750 000 € si l’imprimeur défaille ; 10 % par an : perte attendue 75 000 €.")},
    {h:_("Cost of a second source","Coût d’une seconde source"),p:_("Splitting 30% of volume to a second printer costs €40,000 a year in lost discounts and cylinders.","Confier 30 % du volume à un second imprimeur coûte 40 000 € par an en remises perdues et cylindres.")},
    {h:_("Effect","Effet"),p:_("With a qualified second source, TTS rises to about 8 weeks: exposure falls to almost zero.","Avec une seconde source qualifiée, le TTS monte à environ 8 semaines : l’exposition tombe presque à zéro.")},
    {h:_("Decision","Décision"),p:_("€40,000 to remove €75,000 of expected loss: worth it, and it strengthens the BATNA from course 3.","40 000 € pour supprimer 75 000 € de perte attendue : rentable, et cela renforce la MESORE du cours 3.")}]}
 ]},
 {k:"num",q:_("A second cocoa origin would cost €25,000 a year. It would cut expected annual loss from €90,000 to €30,000. What is the net annual benefit, in euros?","Une seconde origine de cacao coûterait 25 000 € par an. Elle réduirait la perte annuelle attendue de 90 000 € à 30 000 €. Quel est le bénéfice net annuel, en euros ?"),a:35000,tol:0,unit:_("€","€"),w:_("Risk reduction €60,000 − cost €25,000 = €35,000.","Réduction du risque 60 000 € − coût 25 000 € = 35 000 €.")},
 {k:"num",q:_("Holding 4 more weeks of emulsifier stock worth €3,000 a week, at a 25% holding rate, costs how much a year, in euros?","Détenir 4 semaines de plus d’émulsifiant à 3 000 € la semaine, avec un taux de possession de 25 %, coûte combien par an, en euros ?"),a:3000,tol:0,unit:_("€","€"),w:_("4 × 3,000 = €12,000 of stock × 25% = €3,000 a year, against €480,000 of exposure removed earlier. Cheap insurance.","4 × 3 000 = 12 000 € de stock × 25 % = 3 000 € par an, contre 480 000 € d’exposition supprimée plus haut. Une assurance bon marché.")},
 {k:"sort",q:_("Redundancy or flexibility?","Redondance ou flexibilité ?"),cats:_(["Redundancy","Flexibility"],["Redondance","Flexibilité"]),
  items:[[_("Six extra weeks of emulsifier stock","Six semaines de plus de stock d’émulsifiant"),0],[_("An alternative recipe with sunflower oil approved in advance","Une recette alternative à l’huile de tournesol homologuée d’avance"),1],[_("Packing staff trained on all three lines","Des emballeurs formés sur les trois lignes"),1],[_("A second film printer under contract","Un second imprimeur de film sous contrat"),0]],w:_("Good programmes combine both: redundancy for the few sole-source items, flexibility everywhere else.","Les bons programmes combinent les deux : redondance pour les quelques sources subies, flexibilité partout ailleurs.")}
 ]},

{id:"srm3l2",min:11,t:_("Continuity plans and stress tests","Plans de continuité et tests de résistance"),
 goals:_(["Structure a business continuity plan","Run a disruption stress test","Learn from the test"],["Structurer un plan de continuité d’activité","Mener un test de résistance à une rupture","Tirer les leçons du test"]),
 steps:[
 {k:"vis",v:"deck",h:_("A plan nobody has tested is a hope","Un plan jamais testé est un espoir"),
  slides:[
  {l:"flow",h:_("What a continuity plan contains","Ce que contient un plan de continuité"),steps:[
    {h:_("Scope","Périmètre"),p:_("Critical products, sites and suppliers, from the exposure ranking.","Produits, sites et fournisseurs critiques, selon le classement d’exposition.")},
    {h:_("Triggers","Déclencheurs"),p:_("Who declares a crisis, on what signal.","Qui déclare la crise, sur quel signal.")},
    {h:_("Actions","Actions"),p:_("Pre-agreed steps: switch supplier, allocate stock to key customers, run alternative recipe.","Étapes convenues d’avance : changer de fournisseur, allouer le stock aux clients clés, lancer la recette alternative.")},
    {h:_("Roles and contacts","Rôles et contacts"),p:_("Named people, deputies, phone numbers that work at night.","Personnes nommées, suppléants, numéros joignables la nuit.")},
    {h:_("Communication","Communication"),p:_("What customers, staff and authorities are told, and when.","Ce qu’on dit aux clients, au personnel et aux autorités, et quand.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Stress test: Tanger Med closed for ten days","Test de résistance : Tanger Med fermé dix jours"),meta:_("Tabletop exercise with supply chain, sales and finance","Exercice sur table avec supply chain, ventes et finance"),
   facts:_(["Export containers can be rerouted through Casablanca, but bookings take four days to change","Two Spanish retailers have penalty clauses for late delivery","The exercise found that nobody had the forwarder’s night contact and that sales could not see stock by customer"],["Les conteneurs export peuvent passer par Casablanca, mais modifier les réservations prend quatre jours","Deux distributeurs espagnols ont des clauses de pénalité de retard","L’exercice a révélé que personne n’avait le contact de nuit du transitaire et que les ventes ne voyaient pas le stock par client"]),
   lesson:_("The value of a stress test lies in the gaps it finds. Each gap gets an owner and a date, then the test is repeated.","La valeur d’un test de résistance tient aux failles qu’il révèle. Chaque faille reçoit un responsable et une date, puis le test est refait.")}
 ]},
 {k:"order",q:_("Put the steps of a stress test in order.","Remettez dans l’ordre les étapes d’un test de résistance."),items:_(["Choose a plausible, severe scenario","Gather the people who would really respond","Walk through the scenario hour by hour, using the plan","Record every gap and delay","Assign owners and dates to fix them, then retest"],["Choisir un scénario plausible et sévère","Réunir les personnes qui répondraient vraiment","Dérouler le scénario heure par heure avec le plan","Noter chaque faille et chaque retard","Attribuer responsables et dates de correction, puis retester"]),w:_("A test that finds nothing usually means the scenario was too easy.","Un test qui ne trouve rien signifie en général que le scénario était trop facile.")},
 {k:"spot",q:_("Which sentence from the test report shows the most urgent gap?","Quelle phrase du compte rendu de test montre la faille la plus urgente ?"),sents:_(["Rerouting through Casablanca adds €180 per container.","The plan lists a crisis lead but no deputy, and she was on leave during the test.","Spanish customers would receive goods three days late.","The stock report took two hours to produce."],["Le passage par Casablanca ajoute 180 € par conteneur.","Le plan désigne une responsable de crise mais aucun suppléant, et elle était en congé pendant le test.","Les clients espagnols recevraient la marchandise avec trois jours de retard.","Le rapport de stock a pris deux heures à produire."]),a:[1],w:_("Without someone empowered to decide, every other action waits.","Sans personne habilitée à décider, toutes les autres actions attendent.")}
 ]}
],
quiz:[
 {q:_("Which is a flexibility lever?","Lequel est un levier de flexibilité ?"),o:_(["Extra safety stock","A pre-approved alternative recipe","Spare warehouse","Insurance"],["Un stock de sécurité en plus","Une recette alternative homologuée d’avance","Un entrepôt de réserve","Une assurance perte d’exploitation"]),a:1,w:_("Ready to switch.","Prêt à basculer.")},
 {q:_("Expected loss falls from €100k to €20k for €50k a year. Net benefit?","La perte attendue passe de 100 k€ à 20 k€ pour 50 k€ par an. Bénéfice net ?"),o:_(["€30k","€80k","€50k","−€30k"],["30 k€","80 k€","50 k€","−30 k€"]),a:0,w:_("80 − 50.","80 − 50.")},
 {q:_("Stock €20k, holding 20%. Annual cost?","Stock 20 k€, possession 20 %. Coût annuel ?"),o:_(["€4k","€20k","€2k","€40k"],["4 k€","20 k€","2 k€","40 k€"]),a:0,w:_("0.2 × 20,000.","0,2 × 20 000.")},
 {q:_("The main value of a stress test is…","La principale valeur d’un test de résistance est…"),o:_(["Proving the plan works","Finding gaps to fix","Satisfying auditors","Training new hires"],["Prouver que le plan marche","Trouver les failles à corriger","Satisfaire les auditeurs","Former les nouveaux"]),a:1,w:_("Gaps found now are cheap.","Les failles trouvées maintenant coûtent peu.")},
 {q:_("A continuity plan must name…","Un plan de continuité doit nommer…"),o:_(["Only the chief executive","Decision-makers and their deputies","The main competitors","Local journalists"],["Seulement le dirigeant","Les décideurs et leurs suppléants","Les principaux concurrents","Les journalistes locaux"]),a:1,w:_("People are away when crises hit.","Les gens sont absents quand la crise arrive.")}
]};
})();
