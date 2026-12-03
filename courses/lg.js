/* Lean Six Sigma Green Belt (Nov 2026). Case: Alvara Coffee, a roastery filling 500 g bags (modules 1–5); capstone: Meridian Lab turnaround time (module 6). */
(function(){
const _=(en,fr)=>({en,fr});
const M=[];

M[0]={id:"lgm1",t:_("Define and steer a project","Définir et piloter un projet"),
lessons:[
{id:"lgm1l1",min:10,t:_("Choosing a project worth doing","Choisir un projet qui vaut la peine"),
 goals:_(["Screen project ideas","Estimate the cost of poor quality","Tell hard from soft savings"],["Trier les idées de projet","Estimer le coût de la non-qualité","Distinguer gains durs et gains indirects"]),
 steps:[
 {k:"vis",v:"deck",h:_("Overfilling costs money every second","Le surremplissage coûte de l’argent à chaque seconde"),
  intro:_("Alvara Coffee roasts and packs coffee in Hamburg. Line 3 fills 500 g bags at 60 bags a minute, two shifts, 250 days a year. To avoid underweight bags, operators set the filler high: the average bag holds 506 g.","Alvara Coffee torréfie et conditionne du café à Hambourg. La ligne 3 remplit des sachets de 500 g à 60 sachets par minute, en deux équipes, 250 jours par an. Pour éviter les sachets trop légers, les opérateurs règlent la doseuse haut : le sachet moyen contient 506 g."),
  slides:[
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Alvara Coffee, line 3","Alvara Coffee, ligne 3"),meta:_("500 g bags, Hamburg","Sachets de 500 g, Hambourg"),
   facts:_(["Average fill 506 g against 500 g declared","Underweight bags must be rare: EU average-quantity rules allow only a small share below the tolerance","Roasted coffee costs Alvara about €12 per kg","About 1.4 million bags a year on this line"],["Remplissage moyen de 506 g pour 500 g déclarés","Les sachets trop légers doivent rester rares : les règles européennes de quantité moyenne n’en tolèrent qu’une petite part sous la tolérance","Le café torréfié coûte environ 12 € le kg à Alvara","Environ 1,4 million de sachets par an sur cette ligne"])},
  {l:"icons",h:_("A good Green Belt project","Un bon projet Green Belt"),items:[
   {ic:"coin",h:_("Clear money or customer impact","Impact clair en argent ou client"),p:_("Here: giveaway coffee and compliance risk.","Ici : café offert et risque de non-conformité.")},
   {ic:"target",h:_("Measurable today","Mesurable aujourd’hui"),p:_("Bag weights are recorded by the checkweigher.","Les poids sont enregistrés par la trieuse pondérale.")},
   {ic:"clock",h:_("Four to six months","Quatre à six mois"),p:_("Small enough to finish alongside a day job.","Assez petit pour être fini en plus de son poste.")},
   {ic:"search",h:_("Unknown cause","Cause inconnue"),p:_("If the fix is obvious, just do it; no project needed.","Si la solution est évidente, il suffit de l’appliquer, sans projet.")}]}]},
 {k:"num",q:_("Line 3 overfills by 6 g per bag on 1.4 million bags a year. Coffee costs €12 per kg. What is the annual cost of the giveaway, in euros?","La ligne 3 surremplit de 6 g par sachet sur 1,4 million de sachets par an. Le café coûte 12 € le kg. Quel est le coût annuel de ce café offert, en euros ?"),
  a:100800,tol:0,unit:_("€","€"),h:_("6 g × 1.4 million = 8,400 kg.","6 g × 1,4 million = 8 400 kg.")
  ,w:_("8,400 kg × €12 = €100,800 a year. Cutting the average to 502 g without more underweight bags would save about two thirds of it.","8 400 kg × 12 € = 100 800 € par an. Ramener la moyenne à 502 g sans plus de sachets légers en économiserait environ les deux tiers.")},
 {k:"sort",q:_("Classify each benefit of the project.","Classez chaque bénéfice du projet."),cats:_(["Hard saving (in the P&L)","Soft benefit"],["Gain dur (au compte de résultat)","Bénéfice indirect"]),
  items:[[_("Less coffee given away per bag","Moins de café offert par sachet"),0],[_("Fewer rejected bags reworked by hand","Moins de sachets rejetés repris à la main"),0],[_("Lower risk of a fine from weights inspectors","Moins de risque d’amende des services de métrologie"),1],[_("Operators less stressed about adjustments","Des opérateurs moins stressés par les réglages"),1]],
  w:_("Finance validates hard savings. Soft benefits are real but should not be added to the money total.","La finance valide les gains durs. Les bénéfices indirects sont réels mais ne s’ajoutent pas au total financier.")}
 ]},
{id:"lgm1l2",min:9,t:_("Charter, stakeholders and tollgates","Charte, parties prenantes et jalons"),
 goals:_(["Write a Green Belt charter","Map stakeholders","Run phase tollgate reviews"],["Rédiger une charte Green Belt","Cartographier les parties prenantes","Mener les revues de fin de phase"]),
 steps:[
 {k:"vis",v:"deck",h:_("Managing the people side","Gérer le volet humain"),
  slides:[
  {l:"big",kick:_("The Green Belt charter","La charte Green Belt"),big:_("Goal: reduce line 3 average fill from 506 g to 502 g by 31 May 2027, with no increase in bags below 495 g.","Objectif : ramener le remplissage moyen de la ligne 3 de 506 g à 502 g d’ici le 31 mai 2027, sans hausse des sachets sous 495 g."),sub:_("Two measures: the primary one (average fill) and a guardrail (underweight bags) so the project cannot succeed by creating a new problem.","Deux mesures : la principale (remplissage moyen) et un garde-fou (sachets légers), pour que le projet ne réussisse pas en créant un autre problème.")},
  {l:"compare",neutral:true,h:_("Stakeholder grid","Grille des parties prenantes"),
   left:{h:_("High influence","Forte influence"),items:_(["Plant manager (sponsor): manage closely","Quality manager: manage closely, owns compliance","Maintenance lead: keep satisfied"],["Directeur d’usine (sponsor) : gérer de près","Responsable qualité : gérer de près, porte la conformité","Responsable maintenance : garder satisfait"])},
   right:{h:_("Lower influence","Influence plus faible"),items:_(["Line operators: keep informed and involve, they know the machine","Sales: keep informed","Finance: consult for savings"],["Opérateurs de ligne : informer et impliquer, ils connaissent la machine","Ventes : informer","Finance : consulter pour les gains"])}},
  {l:"flow",h:_("Tollgate reviews","Revues de jalon"),steps:[
   {h:_("End of each phase","Fin de chaque phase"),p:_("A 30-minute review with the sponsor and coach.","Une revue de 30 minutes avec le sponsor et le coach.")},
   {h:_("Evidence","Preuves"),p:_("Are the phase deliverables done and solid?","Les livrables de la phase sont-ils faits et solides ?")},
   {h:_("Decision","Décision"),p:_("Go, go with conditions, or stop.","Continuer, continuer sous conditions, ou arrêter.")}]}]},
 {k:"mcq",q:_("Why add the guardrail “no increase in bags below 495 g” to the goal?","Pourquoi ajouter le garde-fou « pas de hausse des sachets sous 495 g » à l’objectif ?"),
  o:_(["So lowering the setting cannot fake success","To make the charter look more complete","Because guardrails are required by law","To keep the sales team on board"],["Pour qu’on ne puisse pas tricher en baissant le réglage","Pour que la charte paraisse plus complète","Parce que la loi impose toujours un garde-fou","Pour garder l’équipe commerciale à bord"]),a:0,
  w:_("Lowering the mean without reducing spread would push more bags below the limit. The real goal is less variation, then a lower target.","Baisser la moyenne sans réduire la dispersion pousserait plus de sachets sous la limite. Le vrai objectif est de réduire la variabilité, puis la cible.")},
 {k:"mcq",q:_("At the Measure tollgate, the team cannot yet show that the checkweigher is reliable. What should the sponsor decide?","À la revue de fin de Mesurer, l’équipe ne peut pas encore montrer que la trieuse pondérale est fiable. Que doit décider le sponsor ?"),
  o:_(["Go on condition the gauge study is done first","Go, since reliability does not matter here","Stop the project at this tollgate","Skip to Improve to save some time"],["Continuer à condition de finir d’abord l’étude de mesure","Continuer, la fiabilité n’a pas d’importance ici","Arrêter le projet à ce jalon","Passer à Innover pour gagner du temps"]),a:0,
  w:_("Analysing unreliable data leads to wrong conclusions. The next module covers how to check it.","Analyser des données peu fiables mène à de fausses conclusions. Le module suivant montre comment le vérifier.")}
 ]}
],
quiz:[
 {q:_("5 g overfill on 1 million bags, coffee €10/kg. Annual cost?","5 g de surremplissage sur 1 million de sachets, café à 10 €/kg. Coût annuel ?"),o:_(["€50,000","€5,000","€500,000","€50"],["50 000 €","5 000 €","500 000 €","50 €"]),a:0,w:_("5,000 kg × €10.","5 000 kg × 10 €.")},
 {q:_("A project guardrail metric…","Une mesure garde-fou…"),o:_(["Prevents success that creates a new problem","Replaces the main goal of the project","Is optional decoration on the charter","Measures the morale of the team"],["Empêche un succès qui crée un autre problème","Remplace l’objectif principal du projet","Est une décoration facultative de la charte","Mesure le moral de l’équipe projet"]),a:0,w:_("Here, underweight bags.","Ici, les sachets légers.")},
 {q:_("Which is a hard saving?","Lequel est un gain dur ?"),o:_(["Less coffee given away","Happier operators","Better reputation","Lower stress"],["Moins de café offert","Des opérateurs plus heureux","Une meilleure réputation","Moins de stress"]),a:0,w:_("It shows in the P&L.","Il apparaît au compte de résultat.")},
 {q:_("A tollgate decision can be…","Une décision de jalon peut être…"),o:_(["Go, go with conditions, or stop","Only go, never stop","Only stop or restart","A vote by the operators"],["Continuer, continuer sous conditions, ou arrêter","Seulement continuer, jamais arrêter","Seulement arrêter ou relancer","Un vote à main levée des opérateurs"]),a:0,w:_("Evidence-based.","Fondée sur les preuves.")}
]};

M[1]={id:"lgm2",t:_("Measure: trust the data, size the gap","Mesurer : fiabiliser les données, mesurer l’écart"),
lessons:[
{id:"lgm2l1",min:11,t:_("Measurement system analysis","Analyse du système de mesure"),
 goals:_(["Explain repeatability and reproducibility","Read a gauge R&R result","Decide whether a measurement system is fit for use"],["Expliquer répétabilité et reproductibilité","Lire un résultat de R&R","Décider si un système de mesure est utilisable"]),
 steps:[
 {k:"vis",v:"deck",h:_("Is the scale telling the truth?","La balance dit-elle la vérité ?"),
  slides:[
  {l:"compare",neutral:true,h:_("Two sources of measurement error","Deux sources d’erreur de mesure"),
   left:{h:_("Repeatability","Répétabilité"),items:_(["Same person, same part, same gauge, measured again","Variation from the instrument itself","“Equipment variation”"],["Même personne, même pièce, même instrument, mesuré à nouveau","Variation venant de l’instrument lui-même","« Variation de l’équipement »"])},
   right:{h:_("Reproducibility","Reproductibilité"),items:_(["Different people measuring the same parts","Variation from method or operator","“Appraiser variation”"],["Différentes personnes mesurant les mêmes pièces","Variation venant de la méthode ou de l’opérateur","« Variation des opérateurs »"])}},
  {l:"flow",h:_("A typical gauge R&R study","Une étude R&R type"),steps:[
   {h:_("Parts","Pièces"),p:_("10 bags chosen to cover the real range of weights.","10 sachets choisis pour couvrir la plage réelle des poids.")},
   {h:_("Operators","Opérateurs"),p:_("3 people, each weighing every bag 3 times, blind and in random order.","3 personnes, chacune pèse chaque sachet 3 fois, à l’aveugle et dans un ordre aléatoire.")},
   {h:_("Result","Résultat"),p:_("%GRR: the share of observed variation taken up by the measurement system.","%GRR : la part de la variation observée prise par le système de mesure.")}]},
  {l:"bars",h:_("Common guidelines (AIAG)","Repères courants (AIAG)"),rows:[
   {lab:_("Under 10%","Moins de 10 %"),v:30,val:_("Acceptable","Acceptable")},
   {lab:_("10% to 30%","De 10 % à 30 %"),v:65,val:_("May be acceptable, depending on use and cost","Peut être acceptable selon l’usage et le coût")},
   {lab:_("Over 30%","Plus de 30 %"),v:100,val:_("Unacceptable: fix the measurement first","Inacceptable : corriger d’abord la mesure")}],
   note:_("Also check the number of distinct categories: at least 5 means the system can tell parts apart.","Vérifiez aussi le nombre de catégories distinctes : au moins 5 signifie que le système sait distinguer les pièces.")}]},
 {k:"mcq",q:_("Alvara’s study gives %GRR = 34%, mostly from reproducibility: operators read the manual scale differently. What next?","L’étude d’Alvara donne un %GRR de 34 %, surtout dû à la reproductibilité : les opérateurs lisent la balance manuelle différemment. Que faire ?"),
  o:_(["Fix the weighing method, then repeat the study","Use the data anyway, since it is all there is","Buy a new filler for line 3 straight away","Average the three operators and carry on"],["Corriger la méthode de pesée, puis refaire l’étude","Utiliser les données quand même, faute de mieux","Acheter tout de suite une nouvelle doseuse","Moyenner les trois opérateurs et continuer"]),a:0,
  w:_("Above 30%, measurement noise can hide or fake effects. Reproducibility points to method and training; repeatability would point to the instrument.","Au-delà de 30 %, le bruit de mesure peut masquer ou fabriquer des effets. La reproductibilité désigne méthode et formation ; la répétabilité désignerait l’instrument.")},
 {k:"sort",q:_("Which source of measurement error does each finding point to?","Quelle source d’erreur de mesure chaque constat désigne-t-il ?"),cats:_(["Repeatability (equipment)","Reproducibility (operators)"],["Répétabilité (équipement)","Reproductibilité (opérateurs)"]),
  items:[[_("The same person gets different weights for the same bag","Une même personne obtient des poids différents pour un même sachet"),0],[_("Night shift readings are always 1 g lower than day shift","Les relevés de nuit sont toujours inférieurs de 1 g à ceux du jour"),1],[_("The scale drifts when the room warms up","La balance dérive quand la pièce se réchauffe"),0],[_("One operator tares the scale, the others do not","Un opérateur fait la tare, les autres non"),1]],
  w:_("Repeatability lives in the gauge; reproducibility in how people use it.","La répétabilité se trouve dans l’instrument ; la reproductibilité dans la façon de l’utiliser.")}
 ]},
{id:"lgm2l2",min:12,t:_("Process capability: Cp and Cpk","Capabilité du processus : Cp et Cpk"),
 goals:_(["Calculate Cp and Cpk","Explain the difference between them","Link Cpk to a sigma level"],["Calculer Cp et Cpk","Expliquer leur différence","Relier Cpk à un niveau sigma"]),
 steps:[
 {k:"vis",v:"deck",h:_("Does the process fit inside the specification?","Le processus tient-il dans la spécification ?"),
  slides:[
  {l:"flow",h:_("Two indices","Deux indices"),steps:[
   {h:_("Cp: potential","Cp : potentiel"),p:_("(USL − LSL) ÷ 6σ. How many process spreads fit in the tolerance, if perfectly centred.","(LSS − LIS) ÷ 6σ. Combien de fois la dispersion tient dans la tolérance, si le processus était parfaitement centré.")},
   {h:_("Cpk: actual","Cpk : réel"),p:_("min[(USL − μ), (μ − LSL)] ÷ 3σ. Uses the distance to the nearest limit, so it penalises an off-centre process.","min[(LSS − μ), (μ − LIS)] ÷ 3σ. Utilise la distance à la limite la plus proche, donc pénalise un processus décentré.")},
   {h:_("Benchmarks","Repères"),p:_("Cpk 1.00: limits at ±3σ. Cpk 1.33 is a common minimum. Cpk 2.00 corresponds to six sigma short term.","Cpk 1,00 : limites à ±3σ. Cpk 1,33 est un minimum courant. Cpk 2,00 correspond à six sigma à court terme.")}]},
  {l:"sim",h:_("Try it: capability of line 3","Essayez : capabilité de la ligne 3"),intro:_("Specification 495 g to 515 g. Move the mean and the spread.","Spécification de 495 g à 515 g. Déplacez la moyenne et la dispersion."),
   inputs:[{k:"m",lab:_("Process mean (g)","Moyenne du processus (g)"),min:496,max:514,step:0.5,v:506},{k:"s",lab:_("Standard deviation (g × 10)","Écart-type (g × 10)"),min:5,max:40,step:1,v:25}],
   outs:[{lab:_("Cp","Cp"),f:"20/(6*s/10)",d:2},{lab:_("Cpk","Cpk"),f:"min(515-m,m-495)/(3*s/10)",d:2},{lab:_("Sigma level (3 × Cpk)","Niveau sigma (3 × Cpk)"),f:"3*min(515-m,m-495)/(3*s/10)",d:1}],
   note:_("Cp only improves by reducing spread. Cpk improves by reducing spread or by centring.","Le Cp ne s’améliore qu’en réduisant la dispersion. Le Cpk s’améliore en réduisant la dispersion ou en centrant.")}]},
 {k:"num",q:_("Specification 495 g to 515 g. The process has a mean of 501 g and a standard deviation of 2 g. What is Cpk?","Spécification de 495 g à 515 g. Le processus a une moyenne de 501 g et un écart-type de 2 g. Quel est le Cpk ?"),
  a:1,tol:0.005,h:_("Nearest limit is 495: distance 6 g. Divide by 3σ = 6.","La limite la plus proche est 495 : distance 6 g. Divisez par 3σ = 6.")
  ,w:_("min(14, 6) ÷ 6 = 1.00. Cp would be 20 ÷ 12 = 1.67: the process could do much better if centred.","min(14, 6) ÷ 6 = 1,00. Le Cp serait de 20 ÷ 12 = 1,67 : le processus ferait bien mieux s’il était centré.")},
 {k:"num",q:_("Same specification (495–515 g), standard deviation 2.5 g. What is Cp?","Même spécification (495–515 g), écart-type de 2,5 g. Quel est le Cp ?"),
  a:1.33,tol:0.01,h:_("20 ÷ (6 × 2.5).","20 ÷ (6 × 2,5).")
  ,w:_("20 ÷ 15 = 1.33.","20 ÷ 15 = 1,33.")},
 {k:"mcq",q:_("A process has Cp = 1.8 but Cpk = 0.9. What is the best first action?","Un processus a un Cp de 1,8 mais un Cpk de 0,9. Quelle est la meilleure première action ?"),
  o:_(["Centre the process on the target","Reduce the spread as a matter of urgency","Widen the specification limits","Do nothing, since Cp is high"],["Centrer le processus sur la cible","Réduire la dispersion en urgence","Élargir les limites de spécification","Ne rien faire, puisque le Cp est élevé"]),a:0,
  w:_("A large gap between Cp and Cpk means the process is off-centre. Centring is usually cheaper than reducing variation.","Un grand écart entre Cp et Cpk signifie un processus décentré. Centrer coûte en général moins que réduire la variabilité.")}
 ]},
{id:"lgm2l3",min:9,t:_("Baseline and sampling","Situation de départ et échantillonnage"),
 goals:_(["Set a baseline over enough time","Choose a sensible sample","Check stability before capability"],["Établir une situation de départ sur une durée suffisante","Choisir un échantillon pertinent","Vérifier la stabilité avant la capabilité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Capability only means something for a stable process","La capabilité n’a de sens que pour un processus stable"),
  slides:[
  {l:"big",kick:_("Order matters","L’ordre compte"),big:_("First check stability on a control chart, then calculate capability.","D’abord vérifier la stabilité sur une carte de contrôle, ensuite calculer la capabilité."),sub:_("If the process shifts from day to day, any Cpk is a snapshot of an unpredictable process and cannot be used to predict.","Si le processus change d’un jour à l’autre, tout Cpk n’est qu’un instantané d’un processus imprévisible et ne permet aucune prévision.")},
  {l:"icons",h:_("Sampling choices","Choix d’échantillonnage"),items:[
   {ic:"clock",h:_("Cover real conditions","Couvrir les conditions réelles"),p:_("All shifts, blends and days of the week, over two to four weeks.","Toutes les équipes, mélanges et jours de la semaine, sur deux à quatre semaines.")},
   {ic:"chart",h:_("Rational subgroups","Sous-groupes rationnels"),p:_("Five consecutive bags every hour: variation inside a subgroup is short term.","Cinq sachets consécutifs chaque heure : la variation dans un sous-groupe est de court terme.")},
   {ic:"search",h:_("Record context","Noter le contexte"),p:_("Shift, blend, operator, filler head, so you can stratify later.","Équipe, mélange, opérateur, tête de dosage, pour stratifier ensuite.")}]}]},
 {k:"mcq",q:_("The team has three days of weight data, all from the day shift and one blend. What is wrong with using it as a baseline?","L’équipe dispose de trois jours de données de poids, toutes de l’équipe de jour et d’un seul mélange. Pourquoi ne pas en faire la situation de départ ?"),
  o:_(["It misses night shift and other blends","Three days is always too much data","Day shift data is never reliable","Nothing, since any data will do"],["Elle omet l’équipe de nuit et les autres mélanges","Trois jours, c’est toujours trop de données","Les données de jour ne sont jamais fiables","Rien, puisque toutes les données conviennent"]),a:0,
  w:_("A baseline must represent how the process really runs, otherwise the improvement cannot be judged fairly.","Une situation de départ doit représenter le fonctionnement réel, sinon l’amélioration ne peut être jugée correctement.")}
 ]}
],
quiz:[
 {q:_("%GRR of 8% means…","Un %GRR de 8 % signifie…"),o:_(["The measurement system is acceptable","The gauge must be replaced now","Operators disagree a great deal","The process itself is capable"],["Le système de mesure est acceptable","L’instrument doit être remplacé","Les opérateurs divergent beaucoup","Le processus lui-même est capable"]),a:0,w:_("Under 10%.","Moins de 10 %.")},
 {q:_("LSL 10, USL 22, mean 18, σ 1. Cpk?","LIS 10, LSS 22, moyenne 18, σ 1. Cpk ?"),o:_(["1.33","2.00","2.67","0.75"],["1,33","2,00","2,67","0,75"]),a:0,w:_("min(4, 8) ÷ 3.","min(4, 8) ÷ 3.")},
 {q:_("Cp ignores…","Le Cp ignore…"),o:_(["Where the mean sits","The spread","The specification","The sample size"],["La position de la moyenne","La dispersion","La spécification","La taille d’échantillon"]),a:0,w:_("Cpk accounts for centring.","Le Cpk tient compte du centrage.")},
 {q:_("Before calculating capability, check…","Avant de calculer la capabilité, il faut vérifier…"),o:_(["Stability on a control chart","The project budget","The signed charter","Recent customer surveys"],["La stabilité sur une carte de contrôle","Le budget du projet","La charte signée","Les enquêtes clients récentes"]),a:0,w:_("Capability assumes a stable process.","La capabilité suppose un processus stable.")}
]};

M[2]={id:"lgm3",t:_("Analyse with statistics","Analyser avec les statistiques"),
lessons:[
{id:"lgm3l1",min:12,t:_("Hypothesis testing logic","La logique des tests d’hypothèse"),
 goals:_(["State null and alternative hypotheses","Interpret a p-value","Explain type I and type II errors"],["Formuler hypothèses nulle et alternative","Interpréter une valeur p","Expliquer les erreurs de première et de seconde espèce"]),
 steps:[
 {k:"vis",v:"deck",h:_("Is the difference real or just noise?","La différence est-elle réelle ou du bruit ?"),
  slides:[
  {l:"flow",h:_("Five steps","Cinq étapes"),steps:[
   {h:_("Hypotheses","Hypothèses"),p:_("H0: no difference (night mean = day mean). H1: there is a difference.","H0 : pas de différence (moyenne nuit = moyenne jour). H1 : il y a une différence.")},
   {h:_("Risk α","Risque α"),p:_("Usually 0.05: the chance you accept of a false alarm.","En général 0,05 : le risque accepté de fausse alerte.")},
   {h:_("Test","Test"),p:_("Choose it by data type and number of groups.","Le choisir selon le type de données et le nombre de groupes.")},
   {h:_("p-value","Valeur p"),p:_("If H0 were true, how likely is a difference at least this large?","Si H0 était vraie, quelle serait la probabilité d’une différence au moins aussi grande ?")},
   {h:_("Decide","Décider"),p:_("p < α: reject H0, the difference is statistically significant. Then ask whether it matters in practice.","p < α : rejeter H0, la différence est statistiquement significative. Puis se demander si elle compte en pratique.")}]},
  {l:"compare",neutral:true,h:_("Two ways to be wrong","Deux façons de se tromper"),
   left:{h:_("Type I error (α)","Erreur de première espèce (α)"),items:_(["Concluding there is a difference when there is none","A false alarm","You change a process for nothing"],["Conclure à une différence qui n’existe pas","Une fausse alerte","On modifie un processus pour rien"])},
   right:{h:_("Type II error (β)","Erreur de seconde espèce (β)"),items:_(["Missing a difference that exists","A missed signal","Power = 1 − β grows with sample size"],["Rater une différence qui existe","Un signal manqué","La puissance = 1 − β augmente avec la taille d’échantillon"])}}]},
 {k:"mcq",q:_("Comparing day and night fill weights, the test gives p = 0.003. With α = 0.05, what do you conclude?","En comparant les poids de jour et de nuit, le test donne p = 0,003. Avec α = 0,05, que concluez-vous ?"),
  o:_(["Reject H0: the shifts differ significantly","Accept that the shifts are identical","The test failed","The difference is 0.3%"],["Rejeter H0 : les équipes diffèrent significativement","Admettre que les équipes sont identiques","Le test a échoué","La différence est de 0,3 %"]),a:0,
  w:_("p is far below 0.05. Next, check whether the size of the difference matters in grams and euros.","p est bien inférieur à 0,05. Ensuite, on vérifie si l’ampleur de l’écart compte en grammes et en euros.")},
 {k:"mcq",q:_("Another test gives p = 0.30. Which statement is correct?","Un autre test donne p = 0,30. Quelle affirmation est correcte ?"),
  o:_(["Not enough evidence of a difference","H0 has been proven true","There is a 30% chance H1 is true","The difference must be large"],["Pas assez de preuves d’une différence","H0 est désormais prouvée vraie","Il y a 30 % de chances que H1 soit vraie","La différence est forcément grande"]),a:0,
  w:_("Failing to reject H0 is not proving it. A small sample may simply lack power.","Ne pas rejeter H0 ne la prouve pas. Un petit échantillon peut simplement manquer de puissance.")}
 ]},
{id:"lgm3l2",min:12,t:_("Comparing means: t-tests and ANOVA","Comparer des moyennes : tests t et ANOVA"),
 goals:_(["Choose between one-sample, two-sample and paired t-tests","Calculate a one-sample t statistic","Know when to use ANOVA"],["Choisir entre tests t à un échantillon, deux échantillons et appariés","Calculer une statistique t à un échantillon","Savoir quand utiliser l’ANOVA"]),
 steps:[
 {k:"vis",v:"deck",h:_("Which test for which question","Quel test pour quelle question"),
  slides:[
  {l:"icons",h:_("Tests on means","Tests sur les moyennes"),items:[
   {ic:"target",h:_("One-sample t","t à un échantillon"),p:_("Is the mean different from a target? Mean fill vs 502 g.","La moyenne diffère-t-elle d’une cible ? Remplissage moyen contre 502 g.")},
   {ic:"scale",h:_("Two-sample t","t à deux échantillons"),p:_("Do two groups differ? Day vs night shift.","Deux groupes diffèrent-ils ? Équipe de jour contre nuit.")},
   {ic:"check",h:_("Paired t","t apparié"),p:_("Same items measured twice? Each bag on scale A and scale B.","Mêmes éléments mesurés deux fois ? Chaque sachet sur la balance A et la B.")},
   {ic:"chart",h:_("ANOVA","ANOVA"),p:_("Three or more groups? The four filler heads.","Trois groupes ou plus ? Les quatre têtes de dosage.")}]},
  {l:"big",kick:_("One-sample t statistic","Statistique t à un échantillon"),big:_("t = (x̄ − μ₀) ÷ (s ÷ √n)","t = (x̄ − μ₀) ÷ (s ÷ √n)"),sub:_("Compare |t| with the critical value for n − 1 degrees of freedom. For 24 degrees of freedom and α = 0.05 two-sided, it is 2.064.","On compare |t| à la valeur critique pour n − 1 degrés de liberté. Pour 24 degrés de liberté et α = 0,05 bilatéral, elle vaut 2,064.")}]},
 {k:"num",q:_("After a setting change, 25 bags have a mean of 503 g and a standard deviation of 5 g. Testing against a target of 502 g, what is t?","Après un changement de réglage, 25 sachets ont une moyenne de 503 g et un écart-type de 5 g. Contre une cible de 502 g, combien vaut t ?"),
  a:1,tol:0.005,h:_("s ÷ √n = 5 ÷ 5 = 1.","s ÷ √n = 5 ÷ 5 = 1.")
  ,w:_("t = 1 ÷ 1 = 1.0, below 2.064: no significant difference from 502 g.","t = 1 ÷ 1 = 1,0, sous 2,064 : pas de différence significative avec 502 g.")},
 {k:"match",q:_("Match each question to the right test.","Associez chaque question au bon test."),
  pairs:_([["Do the four filler heads give different mean weights?","ANOVA"],["Is the night shift mean different from the day shift mean?","Two-sample t-test"],["Is the line’s mean fill different from 502 g?","One-sample t-test"],["Do 30 bags weigh the same on the old and new scale?","Paired t-test"]],[["Les quatre têtes de dosage donnent-elles des poids moyens différents ?","ANOVA"],["La moyenne de nuit diffère-t-elle de celle de jour ?","Test t à deux échantillons"],["Le remplissage moyen de la ligne diffère-t-il de 502 g ?","Test t à un échantillon"],["30 sachets pèsent-ils pareil sur l’ancienne et la nouvelle balance ?","Test t apparié"]]),
  w:_("Running several t-tests instead of one ANOVA raises the overall chance of a false alarm.","Faire plusieurs tests t au lieu d’une ANOVA augmente le risque global de fausse alerte.")}
 ]},
{id:"lgm3l3",min:11,t:_("Counts and relationships: chi-square and regression","Comptages et relations : khi-deux et régression"),
 goals:_(["Use chi-square for categorical data","Interpret correlation and R²","Read a simple regression equation"],["Utiliser le khi-deux pour des données catégorielles","Interpréter corrélation et R²","Lire une équation de régression simple"]),
 steps:[
 {k:"vis",v:"deck",h:_("When the data are counts or pairs","Quand les données sont des comptages ou des paires"),
  slides:[
  {l:"compare",neutral:true,h:_("Two tools","Deux outils"),
   left:{h:_("Chi-square test","Test du khi-deux"),items:_(["Categorical data: counts in a table","Are underweight rejects linked to blend (A, B, C)?","Compares observed counts with expected counts"],["Données catégorielles : comptages dans un tableau","Les rejets légers sont-ils liés au mélange (A, B, C) ?","Compare les effectifs observés aux effectifs attendus"])},
   right:{h:_("Correlation and regression","Corrélation et régression"),items:_(["Two continuous variables","Does fill weight depend on bean density?","r from −1 to +1; R² = share of variation explained"],["Deux variables continues","Le poids dépend-il de la densité des grains ?","r de −1 à +1 ; R² = part de la variation expliquée"])}},
  {l:"case",stamp:_("Regression at Alvara","Régression chez Alvara"),name:_("Fill weight vs bean density","Poids selon la densité des grains"),meta:_("40 hourly samples","40 échantillons horaires"),
   facts:_(["Equation: weight = 452 + 0.13 × density (g/L)","r = 0.85, so R² = 0.72: density explains 72% of the variation in average fill","The filler doses by volume, so denser beans give heavier bags","Action to test: adjust the dosing volume when a new blend arrives"],["Équation : poids = 452 + 0,13 × densité (g/L)","r = 0,85, donc R² = 0,72 : la densité explique 72 % de la variation du remplissage moyen","La doseuse dose en volume : des grains plus denses donnent des sachets plus lourds","Action à tester : ajuster le volume de dosage à l’arrivée d’un nouveau mélange"])}]},
 {k:"num",q:_("Using weight = 452 + 0.13 × density, what average weight do you predict for a blend of density 400 g/L, in grams?","Avec poids = 452 + 0,13 × densité, quel poids moyen prévoyez-vous pour un mélange de densité 400 g/L, en grammes ?"),
  a:504,tol:0.01,unit:_("g","g"),h:_("0.13 × 400 = 52.","0,13 × 400 = 52.")
  ,w:_("452 + 52 = 504 g. Only predict inside the range of densities you observed.","452 + 52 = 504 g. Ne prédisez que dans la plage de densités observée.")},
 {k:"mcq",q:_("A correlation coefficient of r = 0.6 means R² is…","Un coefficient de corrélation r = 0,6 donne un R² de…"),
  o:_(["0.36, about a third explained","0.6, so 60% is explained","1.2, double the correlation","0.06, almost nothing"],["0,36, environ un tiers expliqué","0,6, donc 60 % expliqué","1,2, le double de r","0,06, presque rien"]),a:0,
  w:_("R² = r². Even a decent-looking r can leave most variation unexplained.","R² = r². Même un r d’apparence correcte peut laisser l’essentiel de la variation inexpliqué.")},
 {k:"mcq",q:_("Which test checks whether the share of rejected bags differs between three blends?","Quel test vérifie si la part de sachets rejetés diffère entre trois mélanges ?"),
  o:_(["Chi-square test","Two-sample t-test","Regression","Paired t-test"],["Le test du khi-deux","Le test t à deux échantillons","La régression","Le test t apparié"]),a:0,
  w:_("Rejected or not, by blend: counts in a table, so chi-square.","Rejeté ou non, par mélange : des comptages dans un tableau, donc khi-deux.")}
 ]}
],
quiz:[
 {q:_("p = 0.02 with α = 0.05 means…","p = 0,02 avec α = 0,05 signifie…"),o:_(["Reject H0","Accept H0 as proven","The test is invalid","Collect less data"],["Rejeter H0","Accepter H0 comme prouvée","Le test est invalide","Collecter moins de données"]),a:0,w:_("p < α.","p < α.")},
 {q:_("A type I error is…","Une erreur de première espèce est…"),o:_(["A false alarm","A missed signal","A data entry error","A gauge error"],["Une fausse alerte","Un signal manqué","Une erreur de saisie","Une erreur d’instrument"]),a:0,w:_("Its risk is α.","Son risque est α.")},
 {q:_("Comparing four machines’ means uses…","Comparer les moyennes de quatre machines se fait par…"),o:_(["ANOVA","Chi-square","Paired t","Regression"],["L’ANOVA","Le khi-deux","Le t apparié","La régression"]),a:0,w:_("Three or more groups.","Trois groupes ou plus.")},
 {q:_("r = 0.9. R²?","r = 0,9. R² ?"),o:_(["0.81","0.9","0.18","0.45"],["0,81","0,9","0,18","0,45"]),a:0,w:_("r squared.","r au carré.")}
]};

M[3]={id:"lgm4",t:_("Improve: experiment and de-risk","Innover : expérimenter et sécuriser"),
lessons:[
{id:"lgm4l1",min:12,t:_("Design of experiments","Les plans d’expériences"),
 goals:_(["Explain why one-factor-at-a-time fails","Plan a 2² full factorial","Calculate main effects and an interaction"],["Expliquer pourquoi un facteur à la fois échoue","Planifier un plan factoriel complet 2²","Calculer effets principaux et interaction"]),
 steps:[
 {k:"vis",v:"deck",h:_("Change several factors at once, on purpose","Changer plusieurs facteurs à la fois, volontairement"),
  slides:[
  {l:"big",kick:_("Why not one factor at a time?","Pourquoi pas un facteur à la fois ?"),big:_("It needs more runs and it cannot see interactions.","Il demande plus d’essais et ne voit pas les interactions."),sub:_("An interaction means the effect of one factor depends on the level of another, for example speed matters only at high auger pressure.","Une interaction signifie que l’effet d’un facteur dépend du niveau d’un autre, par exemple la vitesse ne compte qu’à forte pression de vis.")},
  {l:"case",stamp:_("A 2² experiment on line 3","Un plan 2² sur la ligne 3"),name:_("Line speed (A) and auger pressure (B)","Vitesse de ligne (A) et pression de vis (B)"),meta:_("Average weight of 20 bags per run","Poids moyen de 20 sachets par essai"),
   facts:_(["A low, B low: 498 g","A high, B low: 504 g","A low, B high: 500 g","A high, B high: 506 g"],["A bas, B bas : 498 g","A haut, B bas : 504 g","A bas, B haut : 500 g","A haut, B haut : 506 g"])},
  {l:"flow",h:_("Reading the results","Lire les résultats"),steps:[
   {h:_("Effect of A","Effet de A"),p:_("Mean at high A − mean at low A = (504 + 506) ÷ 2 − (498 + 500) ÷ 2 = 6 g.","Moyenne à A haut − moyenne à A bas = (504 + 506) ÷ 2 − (498 + 500) ÷ 2 = 6 g.")},
   {h:_("Effect of B","Effet de B"),p:_("(500 + 506) ÷ 2 − (498 + 504) ÷ 2 = 2 g.","(500 + 506) ÷ 2 − (498 + 504) ÷ 2 = 2 g.")},
   {h:_("Interaction AB","Interaction AB"),p:_("[(498 + 506) − (504 + 500)] ÷ 2 = 0: no interaction here.","[(498 + 506) − (504 + 500)] ÷ 2 = 0 : pas d’interaction ici.")}]}]},
 {k:"num",q:_("How many runs does a full factorial design with 3 factors at 2 levels need, without replicates?","Combien d’essais faut-il pour un plan factoriel complet à 3 facteurs à 2 niveaux, sans répétition ?"),
  a:8,tol:0,unit:_("runs","essais"),h:_("2 to the power 3.","2 puissance 3.")
  ,w:_("2³ = 8 runs. Replicating and randomising the order protects against noise and drift.","2³ = 8 essais. Répéter et randomiser l’ordre protège contre le bruit et les dérives.")},
 {k:"num",q:_("New 2² results: low/low 40, high A/low B 50, low A/high B 44, high/high 62. What is the main effect of A?","Nouveaux résultats 2² : bas/bas 40, A haut/B bas 50, A bas/B haut 44, haut/haut 62. Quel est l’effet principal de A ?"),
  a:14,tol:0,h:_("(50 + 62) ÷ 2 − (40 + 44) ÷ 2.","(50 + 62) ÷ 2 − (40 + 44) ÷ 2.")
  ,w:_("56 − 42 = 14. Here the interaction is [(40 + 62) − (50 + 44)] ÷ 2 = 4: A matters more when B is high.","56 − 42 = 14. L’interaction vaut [(40 + 62) − (50 + 44)] ÷ 2 = 4 : A compte plus quand B est haut.")}
 ]},
{id:"lgm4l2",min:11,t:_("FMEA: anticipate what could go wrong","AMDE : anticiper ce qui peut mal tourner"),
 goals:_(["Build an FMEA line","Calculate an RPN","Know the newer action priority approach"],["Construire une ligne d’AMDE","Calculer un IPR","Connaître l’approche plus récente par priorité d’action"]),
 steps:[
 {k:"vis",v:"deck",h:_("Failure mode and effects analysis","Analyse des modes de défaillance et de leurs effets"),
  slides:[
  {l:"flow",h:_("One FMEA line","Une ligne d’AMDE"),steps:[
   {h:_("Failure mode","Mode de défaillance"),p:_("Dosing volume not adjusted when a new blend arrives.","Volume de dosage non ajusté à l’arrivée d’un nouveau mélange.")},
   {h:_("Effect and severity (S)","Effet et gravité (G)"),p:_("Underweight bags reach customers: S = 8.","Des sachets légers arrivent chez les clients : G = 8.")},
   {h:_("Cause and occurrence (O)","Cause et occurrence (O)"),p:_("No step in the blend changeover checklist: O = 5.","Aucune étape dans la liste de changement de mélange : O = 5.")},
   {h:_("Current control and detection (D)","Contrôle actuel et détection (D)"),p:_("Checkweigher rejects only below 485 g: D = 6.","La trieuse ne rejette que sous 485 g : D = 6.")},
   {h:_("Priority","Priorité"),p:_("RPN = S × O × D = 240.","IPR = G × O × D = 240.")}]},
  {l:"big",kick:_("A useful update","Une mise à jour utile"),big:_("Since 2019, the AIAG-VDA FMEA handbook ranks risks by action priority rather than by RPN alone.","Depuis 2019, le manuel AMDE AIAG-VDA classe les risques par priorité d’action plutôt que par le seul IPR."),sub:_("RPN can rank a severity 10 risk below a minor one with high occurrence. Action priority looks at severity first, then occurrence, then detection.","L’IPR peut classer un risque de gravité 10 sous un risque mineur mais fréquent. La priorité d’action regarde d’abord la gravité, puis l’occurrence, puis la détection.")}]},
 {k:"num",q:_("A failure mode has severity 7, occurrence 4 and detection 5. What is the RPN?","Un mode de défaillance a une gravité de 7, une occurrence de 4 et une détection de 5. Quel est l’IPR ?"),
  a:140,tol:0,h:_("S × O × D.","G × O × D.")
  ,w:_("7 × 4 × 5 = 140.","7 × 4 × 5 = 140.")},
 {k:"mcq",q:_("Risk X: S 10, O 2, D 3 (RPN 60). Risk Y: S 3, O 6, D 5 (RPN 90). Which deserves attention first?","Risque X : G 10, O 2, D 3 (IPR 60). Risque Y : G 3, O 6, D 5 (IPR 90). Lequel mérite l’attention en premier ?"),
  o:_(["X, because its severity is maximal","Y, because its RPN is higher","Neither, both are acceptable","Both equally, at the same time"],["X, car sa gravité est maximale","Y, car son IPR est plus élevé","Aucun, les deux sont acceptables","Les deux à égalité, en même temps"]),a:0,
  w:_("A severity of 10 usually means a safety or legal impact. This is exactly why action priority replaced pure RPN ranking.","Une gravité de 10 signifie en général un impact sécurité ou légal. C’est précisément pourquoi la priorité d’action a remplacé le classement par IPR.")}
 ]},
{id:"lgm4l3",min:9,t:_("Choosing and piloting the solution","Choisir et piloter la solution"),
 goals:_(["Select solutions with a criteria matrix","Plan a pilot with a prediction","Confirm results with a test"],["Choisir les solutions avec une matrice de critères","Planifier un pilote avec une prévision","Confirmer les résultats par un test"]),
 steps:[
 {k:"vis",v:"deck",h:_("From experiment to new standard","De l’expérience au nouveau standard"),
  slides:[
  {l:"case",stamp:_("Pilot on line 3","Pilote sur la ligne 3"),name:_("Three changes, four weeks","Trois changements, quatre semaines"),meta:_("Prediction: mean 502 g, σ down from 2.5 g to 1.5 g","Prévision : moyenne 502 g, σ de 2,5 g à 1,5 g"),
   facts:_(["Dosing volume set from a density table at each blend change","Line speed fixed at the setting the experiment showed most stable","Digital scale and one weighing procedure for all shifts","Result: mean 502.1 g, σ 1.4 g, bags below 495 g down from 0.3% to 0.01%"],["Volume de dosage fixé par une table de densité à chaque changement de mélange","Vitesse de ligne fixée au réglage le plus stable d’après l’expérience","Balance numérique et procédure de pesée unique pour toutes les équipes","Résultat : moyenne 502,1 g, σ 1,4 g, sachets sous 495 g passés de 0,3 % à 0,01 %"])},
  {l:"big",kick:_("Confirm with data","Confirmer par les données"),big:_("A two-sample t-test on before and after weights confirms the mean shift; an F-test or Levene’s test confirms the lower spread.","Un test t à deux échantillons avant/après confirme le changement de moyenne ; un test F ou de Levene confirme la baisse de la dispersion.")}]},
 {k:"num",q:_("After the pilot: mean 502 g, σ 1.5 g, specification 495–515 g. What is the new Cpk?","Après le pilote : moyenne 502 g, σ 1,5 g, spécification 495–515 g. Quel est le nouveau Cpk ?"),
  a:1.56,tol:0.01,h:_("Nearest limit 495: distance 7 g; 3σ = 4.5.","Limite la plus proche 495 : distance 7 g ; 3σ = 4,5.")
  ,w:_("7 ÷ 4.5 = 1.56, up from 1.00 at the start, with 4 g less coffee per bag.","7 ÷ 4,5 = 1,56, contre 1,00 au départ, avec 4 g de café de moins par sachet.")},
 {k:"mcq",q:_("Why reduce the spread before lowering the target weight?","Pourquoi réduire la dispersion avant de baisser le poids cible ?"),
  o:_(["Less spread lets the mean move safely","Because weights and measures law requires it","Spread does not matter for fill weight","To make the experiment run longer"],["Moins de dispersion permet de baisser la moyenne sans risque","Parce que la loi de métrologie l’impose","La dispersion ne compte pas pour le poids","Pour faire durer l’expérience plus longtemps"]),a:0,
  w:_("The safety margin needed is a multiple of σ. Halve σ and you can safely halve the margin.","La marge de sécurité nécessaire est un multiple de σ. Divisez σ par deux, et la marge peut l’être aussi.")}
 ]}
],
quiz:[
 {q:_("A 2⁴ full factorial needs…","Un plan factoriel complet 2⁴ demande…"),o:_(["16 runs","8 runs","4 runs","24 runs"],["16 essais","8 essais","4 essais","24 essais"]),a:0,w:_("2 × 2 × 2 × 2.","2 × 2 × 2 × 2.")},
 {q:_("S 8, O 3, D 4. RPN?","G 8, O 3, D 4. IPR ?"),o:_(["96","15","32","24"],["96","15","32","24"]),a:0,w:_("8 × 3 × 4.","8 × 3 × 4.")},
 {q:_("An interaction means…","Une interaction signifie…"),o:_(["One factor’s effect depends on another’s level","Two factors are in fact identical","The experiment has failed","No factor has any real effect"],["L’effet d’un facteur dépend du niveau d’un autre","Deux facteurs sont en fait identiques","L’expérience a échoué","Aucun facteur n’a d’effet réel"]),a:0,w:_("OFAT cannot see it.","Un facteur à la fois ne la voit pas.")},
 {q:_("The AIAG-VDA handbook ranks risks by…","Le manuel AIAG-VDA classe les risques par…"),o:_(["Action priority","RPN only","Cost","Alphabetical order"],["Priorité d’action","IPR seulement","Coût","Ordre alphabétique"]),a:0,w:_("Severity first.","La gravité d’abord.")}
]};

M[4]={id:"lgm5",t:_("Control: lock in the gains","Contrôler : verrouiller les gains"),
lessons:[
{id:"lgm5l1",min:12,t:_("X-bar and R charts","Cartes X-barre et R"),
 goals:_(["Choose a control chart for the data","Calculate X-bar and R chart limits","Apply the main run rules"],["Choisir une carte de contrôle selon les données","Calculer les limites des cartes X-barre et R","Appliquer les principales règles de lecture"]),
 steps:[
 {k:"vis",v:"deck",h:_("Charts for subgroups","Des cartes pour sous-groupes"),
  slides:[
  {l:"icons",h:_("Which chart?","Quelle carte ?"),items:[
   {ic:"chart",h:_("I-MR","I-MR"),p:_("One value at a time: daily rate, a single measurement.","Une valeur à la fois : taux quotidien, mesure unique.")},
   {ic:"scale",h:_("X-bar and R","X-barre et R"),p:_("Subgroups of 2 to 9: five bags every hour.","Sous-groupes de 2 à 9 : cinq sachets chaque heure.")},
   {ic:"doc",h:_("p chart","Carte p"),p:_("Proportion defective: share of rejected bags per day.","Proportion de défectueux : part de sachets rejetés par jour.")},
   {ic:"x",h:_("c or u chart","Carte c ou u"),p:_("Counts of defects: seal defects per 1,000 bags.","Nombre de défauts : défauts de soudure pour 1 000 sachets.")}]},
  {l:"flow",h:_("Limits for subgroups of 5","Limites pour des sous-groupes de 5"),steps:[
   {h:_("Averages chart","Carte des moyennes"),p:_("UCL/LCL = X̿ ± A₂ × R̄, with A₂ = 0.577.","LSC/LIC = X̿ ± A₂ × R̄, avec A₂ = 0,577.")},
   {h:_("Ranges chart","Carte des étendues"),p:_("UCL = D₄ × R̄ (D₄ = 2.114); LCL = D₃ × R̄ (D₃ = 0).","LSC = D₄ × R̄ (D₄ = 2,114) ; LIC = D₃ × R̄ (D₃ = 0).")},
   {h:_("Read R first","Lire R d’abord"),p:_("If spread is out of control, the averages limits are not reliable.","Si la dispersion est hors contrôle, les limites des moyennes ne sont pas fiables.")}]},
  {l:"icons",h:_("Signals of a special cause (Western Electric rules)","Signaux de cause spéciale (règles Western Electric)"),items:[
   {ic:"alert",h:_("One point beyond 3σ","Un point au-delà de 3σ"),p:_("Outside a control limit.","Hors d’une limite de contrôle.")},
   {ic:"target",h:_("2 of 3 beyond 2σ","2 sur 3 au-delà de 2σ"),p:_("On the same side of the centre line.","Du même côté de la ligne centrale.")},
   {ic:"clock",h:_("8 in a row on one side","8 de suite d’un côté"),p:_("A shift in the process mean.","Un déplacement de la moyenne.")},
   {ic:"chart",h:_("A steady trend","Une tendance continue"),p:_("Six or more points rising or falling, under common variants of the rules.","Six points ou plus en hausse ou en baisse, selon les variantes courantes des règles.")}]}]},
 {k:"num",q:_("Subgroups of 5 bags: grand mean X̿ = 502 g, average range R̄ = 3.5 g. What is the upper control limit of the averages chart, in grams?","Sous-groupes de 5 sachets : moyenne générale X̿ = 502 g, étendue moyenne R̄ = 3,5 g. Quelle est la limite supérieure de la carte des moyennes, en grammes ?"),
  a:504.02,tol:0.01,unit:_("g","g"),h:_("502 + 0.577 × 3.5.","502 + 0,577 × 3,5.")
  ,w:_("502 + 2.02 = 504.02 g. The ranges chart UCL is 2.114 × 3.5 = 7.4 g.","502 + 2,02 = 504,02 g. La LSC de la carte des étendues est 2,114 × 3,5 = 7,4 g.")},
 {k:"mcq",q:_("Nine consecutive subgroup means sit just above the centre line, all within the limits. What does this signal?","Neuf moyennes de sous-groupes consécutives sont juste au-dessus de la ligne centrale, toutes dans les limites. Que signale ce constat ?"),
  o:_(["A likely shift in the mean: investigate","Nothing, since all points are within limits","Better quality","A gauge error for sure"],["Un probable déplacement de la moyenne : enquêter","Rien, puisque tous les points sont dans les limites","Une meilleure qualité","Une erreur d’instrument à coup sûr"]),a:0,
  w:_("Eight or more points in a row on one side is very unlikely by chance; something has changed, perhaps a new blend.","Huit points ou plus de suite du même côté est très improbable par hasard ; quelque chose a changé, peut-être un nouveau mélange.")}
 ]},
{id:"lgm5l2",min:10,t:_("Control plan and benefits tracking","Plan de contrôle et suivi des gains"),
 goals:_(["Build a control plan for critical inputs and outputs","Mistake-proof the new standard","Track and validate savings"],["Construire un plan de contrôle des entrées et sorties critiques","Rendre le nouveau standard infaillible","Suivre et valider les gains"]),
 steps:[
 {k:"vis",v:"deck",h:_("Control the causes, not only the result","Contrôler les causes, pas seulement le résultat"),
  slides:[
  {l:"compare",neutral:true,h:_("What the control plan watches","Ce que surveille le plan de contrôle"),
   left:{h:_("Inputs (Xs)","Entrées (X)"),items:_(["Blend density entered at each changeover","Dosing volume set from the table","Line speed locked in the controller"],["Densité du mélange saisie à chaque changement","Volume de dosage fixé d’après la table","Vitesse de ligne verrouillée dans l’automate"])},
   right:{h:_("Outputs (Y)","Sortie (Y)"),items:_(["Fill weight on an X-bar and R chart, hourly","Share of bags below 495 g, daily","Reaction plan for each signal"],["Poids sur carte X-barre et R, chaque heure","Part de sachets sous 495 g, chaque jour","Plan de réaction pour chaque signal"])}},
  {l:"big",kick:_("The best control","Le meilleur contrôle"),big:_("A mistake-proof beats a procedure.","Un détrompeur vaut mieux qu’une procédure."),sub:_("At Alvara the filler now refuses to start after a blend change until a density value is entered. Nobody has to remember.","Chez Alvara, la doseuse refuse désormais de démarrer après un changement de mélange tant qu’une densité n’est pas saisie. Personne n’a à s’en souvenir.")}]},
 {k:"num",q:_("Average fill fell from 506 g to 502 g on 1.4 million bags a year. Coffee costs €12 per kg. What is the annual hard saving, in euros?","Le remplissage moyen est passé de 506 g à 502 g sur 1,4 million de sachets par an. Le café coûte 12 € le kg. Quel est le gain dur annuel, en euros ?"),
  a:67200,tol:0,unit:_("€","€"),h:_("4 g × 1.4 million = 5,600 kg.","4 g × 1,4 million = 5 600 kg.")
  ,w:_("5,600 kg × €12 = €67,200 a year, to be validated by finance after three months of stable data.","5 600 kg × 12 € = 67 200 € par an, à faire valider par la finance après trois mois de données stables.")},
 {k:"order",q:_("Put the close-out of the Green Belt project in order.","Remettez dans l’ordre la clôture du projet Green Belt."),
  items:_(["Show stable control charts over several weeks","Update standards, FMEA and training records","Hand the control plan to the process owner","Validate savings with finance","Present results at the final tollgate and close"],["Montrer des cartes stables sur plusieurs semaines","Mettre à jour standards, AMDE et dossiers de formation","Remettre le plan de contrôle au propriétaire du processus","Valider les gains avec la finance","Présenter les résultats au jalon final et clore"]),
  w:_("The FMEA is a living document: update it with the new controls and their detection ratings.","L’AMDE est un document vivant : on la met à jour avec les nouveaux contrôles et leur cotation de détection.")}
 ]}
],
quiz:[
 {q:_("Proportion of defective units per day uses a…","La proportion d’unités défectueuses par jour se suit avec…"),o:_(["p chart","X-bar and R chart","I-MR chart","Pareto"],["Une carte p","Une carte X-barre et R","Une carte I-MR","Un Pareto"]),a:0,w:_("Attribute data, proportion.","Données attributs, proportion.")},
 {q:_("n = 5, X̿ = 100, R̄ = 10. Averages UCL?","n = 5, X̿ = 100, R̄ = 10. LSC des moyennes ?"),o:_(["105.77","110","121.14","102"],["105,77","110","121,14","102"]),a:0,w:_("100 + 0.577 × 10.","100 + 0,577 × 10.")},
 {q:_("Which chart should be read first?","Quelle carte lire en premier ?"),o:_(["The R chart","The X-bar chart","Either","Neither"],["La carte R","La carte X-barre","N’importe laquelle","Aucune"]),a:0,w:_("Averages limits depend on R̄.","Les limites des moyennes dépendent de R̄.")},
 {q:_("A good control plan watches…","Un bon plan de contrôle surveille…"),o:_(["Critical inputs and the output","Only the final output","Only the project costs","Only the people involved"],["Les entrées critiques et la sortie","Seulement la sortie finale","Seulement les coûts du projet","Seulement les personnes impliquées"]),a:0,w:_("Control causes, not only results.","Contrôler les causes, pas seulement les résultats.")}
]};

M[5]={id:"lgm6",t:_("Capstone: a full DMAIC project","Projet final : un DMAIC complet"),
lessons:[
{id:"lgm6l1",min:12,t:_("Define and Measure at Meridian Lab","Définir et Mesurer chez Meridian Lab"),
 goals:_(["Frame a service project","Calculate a one-sided capability","Set a baseline in a service setting"],["Cadrer un projet de service","Calculer une capabilité unilatérale","Établir une situation de départ dans un service"]),
 steps:[
 {k:"vis",v:"deck",h:_("A new case: urgent test turnaround time","Un nouveau cas : le délai des analyses urgentes"),
  intro:_("Meridian Lab runs the clinical laboratory for a 600-bed hospital. Emergency doctors expect urgent blood test results within 60 minutes of the sample being taken. They complain results often arrive later.","Meridian Lab gère le laboratoire d’un hôpital de 600 lits. Les urgentistes attendent les résultats des analyses sanguines urgentes dans les 60 minutes suivant le prélèvement. Ils se plaignent de retards fréquents."),
  slides:[
  {l:"case",stamp:_("Capstone case","Cas du projet final"),name:_("Meridian Lab","Meridian Lab"),meta:_("Urgent tests, about 300 a day","Analyses urgentes, environ 300 par jour"),
   facts:_(["CTQ: result available within 60 minutes of sampling (upper specification only)","Baseline, 4 weeks, 8,400 tests: mean 52 minutes, standard deviation 10 minutes","22% of urgent results arrive after 60 minutes","Turnaround measured from barcode scan at sampling to result validation"],["CTQ : résultat disponible dans les 60 minutes après le prélèvement (spécification supérieure seulement)","Situation de départ, 4 semaines, 8 400 analyses : moyenne 52 minutes, écart-type 10 minutes","22 % des résultats urgents arrivent après 60 minutes","Délai mesuré du scan au prélèvement à la validation du résultat"])},
  {l:"big",kick:_("One-sided capability","Capabilité unilatérale"),big:_("With only an upper limit, Cpk = (USL − μ) ÷ 3σ.","Avec une seule limite supérieure, Cpk = (LSS − μ) ÷ 3σ."),sub:_("Turnaround times are often skewed to the right, so check the distribution; a transformation or a non-normal capability analysis may be needed.","Les délais sont souvent asymétriques à droite : il faut vérifier la distribution ; une transformation ou une analyse de capabilité non normale peut s’imposer.")}]},
 {k:"num",q:_("Baseline: mean 52 minutes, standard deviation 10 minutes, upper specification 60 minutes. What is Cpk?","Situation de départ : moyenne 52 minutes, écart-type 10 minutes, spécification supérieure 60 minutes. Quel est le Cpk ?"),
  a:0.27,tol:0.005,h:_("(60 − 52) ÷ 30.","(60 − 52) ÷ 30.")
  ,w:_("8 ÷ 30 = 0.27, a very incapable process. Both the mean and the spread must come down.","8 ÷ 30 = 0,27, un processus très peu capable. Moyenne et dispersion doivent toutes deux baisser.")},
 {k:"fill",q:_("Complete the project charter goal.","Complétez l’objectif de la charte de projet."),
  text:_("Reduce the share of urgent results later than {0} from {1} to {2} by {3}, without delaying routine tests.","Réduire la part des résultats urgents au-delà de {0} de {1} à {2} d’ici {3}, sans retarder les analyses de routine."),
  bank:_(["60 minutes","22%","5%","30 September 2027","faster","as soon as possible","all tests"],["60 minutes","22 %","5 %","fin septembre 2027","plus vite","dès que possible","toutes les analyses"]),a:[0,1,2,3],
  w:_("Specific, measured, with a guardrail on routine work.","Précis, chiffré, avec un garde-fou sur le travail de routine.")},
 {k:"mcq",q:_("Before using the turnaround data, the team checks that sampling times are scanned, not typed in later by nurses. Which step is this?","Avant d’utiliser les délais, l’équipe vérifie que les heures de prélèvement sont scannées, et non saisies plus tard par les infirmières. De quelle étape s’agit-il ?"),
  o:_(["Measurement system analysis","Hypothesis testing","Design of experiments","Control plan"],["L’analyse du système de mesure","Un test d’hypothèse","Un plan d’expériences","Le plan de contrôle"]),a:0,
  w:_("For time data, the “gauge” is how timestamps are captured. Hand-typed times are often rounded or delayed.","Pour des délais, l’« instrument » est la façon de capter les horodatages. Les heures saisies à la main sont souvent arrondies ou décalées.")}
 ]},
{id:"lgm6l2",min:12,t:_("Analyse: proving the causes","Analyser : prouver les causes"),
 goals:_(["Break total time into stages","Test a difference between groups","Use the right test for each question"],["Découper le délai total en étapes","Tester une différence entre groupes","Utiliser le bon test pour chaque question"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where do the minutes go?","Où partent les minutes ?"),
  slides:[
  {l:"bars",h:_("Median minutes by stage","Minutes médianes par étape"),rows:[
   {lab:_("Sample waits for transport on the ward","L’échantillon attend le transport au service"),v:100,val:_("18 min","18 min")},
   {lab:_("Transport to the lab","Transport vers le labo"),v:44,val:_("8 min","8 min")},
   {lab:_("Reception and centrifuge","Réception et centrifugation"),v:67,val:_("12 min","12 min")},
   {lab:_("Analyser run","Passage sur l’automate"),v:50,val:_("9 min","9 min")},
   {lab:_("Result validation","Validation du résultat"),v:22,val:_("4 min","4 min")}],
   note:_("Only the analyser run is truly value-added. Waiting on the ward is the largest block.","Seul le passage sur l’automate apporte vraiment de la valeur. L’attente au service est le plus gros bloc.")},
  {l:"case",stamp:_("Analyse results","Résultats de l’analyse"),name:_("Three questions, three tests","Trois questions, trois tests"),meta:_("α = 0.05","α = 0,05"),
   facts:_(["Night vs day turnaround (two-sample t): p = 0.41, no significant difference","Pneumatic tube vs porter transport (two-sample t on transport time): p < 0.001, tube 6 minutes faster","Late results by ward, 5 wards (chi-square): p = 0.002, two wards far above expected"],["Délai de nuit contre jour (t à deux échantillons) : p = 0,41, pas de différence significative","Pneumatique contre brancardier (t à deux échantillons sur le transport) : p < 0,001, le pneumatique est 6 minutes plus rapide","Résultats en retard par service, 5 services (khi-deux) : p = 0,002, deux services très au-dessus de l’attendu"])}]},
 {k:"mcq",q:_("The night shift was blamed for delays, but the test gives p = 0.41. What should the team conclude?","L’équipe de nuit était accusée des retards, mais le test donne p = 0,41. Que doit conclure l’équipe ?"),
  o:_(["No evidence night is slower: look elsewhere","Night shift is proven to be as fast","Night shift is slower by 41%","Repeat the test until it is significant"],["Aucune preuve que la nuit soit plus lente","La nuit est prouvée aussi rapide que le jour","La nuit est 41 % plus lente que le jour","Refaire le test jusqu’à ce qu’il soit significatif"]),a:0,
  w:_("Data protects people from wrong blame. Re-running tests until one is significant is a form of cheating called p-hacking.","Les données protègent les personnes d’accusations infondées. Refaire des tests jusqu’à obtenir un résultat significatif est une forme de triche appelée p-hacking.")},
 {k:"match",q:_("Match each Meridian question to the right tool.","Associez chaque question de Meridian au bon outil."),
  pairs:_([["Are late results more frequent on some of the 5 wards?","Chi-square test"],["Is tube transport faster than porters?","Two-sample t-test"],["Does turnaround rise with the number of samples per hour?","Regression"],["Do the 3 analysers give different run times?","ANOVA"]],[["Les retards sont-ils plus fréquents dans certains des 5 services ?","Test du khi-deux"],["Le pneumatique est-il plus rapide que les brancardiers ?","Test t à deux échantillons"],["Le délai augmente-t-il avec le nombre d’échantillons par heure ?","Régression"],["Les 3 automates ont-ils des temps de passage différents ?","ANOVA"]]),
  w:_("Counts by category: chi-square. Two groups: t-test. Three or more: ANOVA. Two continuous variables: regression.","Comptages par catégorie : khi-deux. Deux groupes : test t. Trois ou plus : ANOVA. Deux variables continues : régression.")}
 ]},
{id:"lgm6l3",min:12,t:_("Improve and Control: closing the project","Innover et Contrôler : clore le projet"),
 goals:_(["Pilot solutions against proven causes","Recalculate capability","Set up control and close"],["Piloter des solutions contre les causes prouvées","Recalculer la capabilité","Mettre en place le contrôle et clore"]),
 steps:[
 {k:"vis",v:"deck",h:_("From proven causes to a stable process","Des causes prouvées à un processus stable"),
  slides:[
  {l:"flow",h:_("Solutions piloted on the two worst wards","Solutions pilotées dans les deux services les plus en retard"),steps:[
   {h:_("Tube by default","Pneumatique par défaut"),p:_("Urgent samples go by pneumatic tube unless unsuitable.","Les échantillons urgents passent par le pneumatique, sauf incompatibilité.")},
   {h:_("Send at once","Envoi immédiat"),p:_("No batching on the ward: a red bag and an alert at sampling.","Pas de regroupement au service : sachet rouge et alerte au prélèvement.")},
   {h:_("Priority lane","File prioritaire"),p:_("A reserved centrifuge slot for urgent tubes.","Un créneau de centrifugeuse réservé aux tubes urgents.")}]},
  {l:"case",stamp:_("Pilot results","Résultats du pilote"),name:_("Eight weeks later","Huit semaines plus tard"),meta:_("Pilot wards","Services pilotes"),
   facts:_(["Mean turnaround 41 minutes, standard deviation 6 minutes","Share of urgent results after 60 minutes down from 22% to 1%","Routine tests unaffected","Rolled out to all wards; individuals chart of daily median turnaround, reviewed every morning"],["Délai moyen de 41 minutes, écart-type de 6 minutes","Part des résultats urgents au-delà de 60 minutes passée de 22 % à 1 %","Analyses de routine non affectées","Déployé dans tous les services ; carte des valeurs individuelles du délai médian quotidien, revue chaque matin"])}]},
 {k:"num",q:_("After improvement: mean 41 minutes, standard deviation 6 minutes, upper specification 60 minutes. What is the new Cpk?","Après amélioration : moyenne 41 minutes, écart-type 6 minutes, spécification supérieure 60 minutes. Quel est le nouveau Cpk ?"),
  a:1.06,tol:0.01,h:_("(60 − 41) ÷ 18.","(60 − 41) ÷ 18.")
  ,w:_("19 ÷ 18 = 1.06, up from 0.27. Not yet 1.33: a next project could target reception time.","19 ÷ 18 = 1,06, contre 0,27. Pas encore 1,33 : un prochain projet pourrait viser la réception.")},
 {k:"order",q:_("Put the capstone project deliverables in DMAIC order.","Remettez les livrables du projet final dans l’ordre du DMAIC."),
  items:_(["Charter with goal, scope and guardrail","Validated timestamps and a baseline capability","Stage analysis and statistical tests of causes","Piloted solutions with before-and-after comparison","Control chart, control plan and handover"],["Charte avec objectif, périmètre et garde-fou","Horodatages validés et capabilité de départ","Analyse par étape et tests statistiques des causes","Solutions pilotées avec comparaison avant/après","Carte de contrôle, plan de contrôle et passation"]),
  w:_("A Green Belt is judged on this chain of evidence: each phase rests on the one before.","Une Green Belt se juge sur cette chaîne de preuves : chaque phase repose sur la précédente.")},
 {k:"mcq",q:_("Six weeks after handover, the daily median shows 8 points in a row above the centre line. What should the process owner do?","Six semaines après la passation, le délai médian quotidien affiche 8 points de suite au-dessus de la ligne centrale. Que doit faire le propriétaire du processus ?"),
  o:_(["Follow the reaction plan and find what changed","Ignore it, since all points are within limits","Restart the whole DMAIC project from Define","Widen the control limits to fit the data"],["Appliquer le plan de réaction et chercher ce qui a changé","L’ignorer, puisque tous les points sont dans les limites","Relancer tout le projet DMAIC depuis Définir","Élargir les limites de contrôle pour coller aux données"]),a:0,
  w:_("A run of 8 is a special-cause signal even inside the limits. The control plan exists so the owner knows exactly what to check.","Une série de 8 est un signal de cause spéciale même dans les limites. Le plan de contrôle existe pour que le responsable sache exactement quoi vérifier.")}
 ]}
],
quiz:[
 {q:_("Upper spec 30, mean 24, σ 2. Cpk?","Spécification supérieure 30, moyenne 24, σ 2. Cpk ?"),o:_(["1.00","3.00","0.50","1.50"],["1,00","3,00","0,50","1,50"]),a:0,w:_("6 ÷ 6.","6 ÷ 6.")},
 {q:_("Late results by ward (counts) are tested with…","Les retards par service (comptages) se testent avec…"),o:_(["Chi-square","Paired t","Regression","Gauge R&R"],["Le khi-deux","Le t apparié","La régression","Le R&R"]),a:0,w:_("Categorical counts.","Comptages catégoriels.")},
 {q:_("Re-running tests until one is significant is…","Refaire des tests jusqu’à obtenir un résultat significatif, c’est…"),o:_(["p-hacking, a misuse of statistics","Good statistical practice","A step required by DMAIC","Part of a control plan"],["Du p-hacking, un mauvais usage des statistiques","Une bonne pratique statistique reconnue","Une étape exigée par la méthode DMAIC","Une partie normale du plan de contrôle"]),a:0,w:_("It inflates false alarms.","Cela multiplie les fausses alertes.")},
 {q:_("For time data, the measurement system is mainly…","Pour des délais, le système de mesure est surtout…"),o:_(["How timestamps are captured","The analyser in the lab","The ward that sends samples","The department budget"],["La façon de capter les horodatages","L’automate du laboratoire","Le service qui envoie les tubes","Le budget du service"]),a:0,w:_("Scanned beats typed.","Le scan vaut mieux que la saisie.")}
]};

const EX=[
{q:_("A line overfills by 3 g on 2 million packs a year; product costs €8 per kg. Annual giveaway cost?","Une ligne surremplit de 3 g sur 2 millions d’unités par an ; le produit coûte 8 € le kg. Coût annuel ?"),o:_(["€48,000","€4,800","€480,000","€6,000"],["48 000 €","4 800 €","480 000 €","6 000 €"]),a:0,w:_("6,000 kg × €8.","6 000 kg × 8 €.")},
{q:_("Why does a Green Belt charter include a guardrail metric?","Pourquoi une charte Green Belt inclut-elle une mesure garde-fou ?"),o:_(["To stop the goal being met by creating a new problem","To replace the primary goal","Because auditors require two numbers","To measure the team’s motivation"],["Pour empêcher d’atteindre l’objectif en créant un autre problème","Pour remplacer l’objectif principal","Parce que les auditeurs veulent deux chiffres","Pour mesurer la motivation de l’équipe"]),a:0,w:_("Example: average fill down, underweight bags not up.","Exemple : remplissage moyen en baisse, sachets légers pas en hausse.")},
{q:_("A gauge R&R gives %GRR = 35%. What should the team do?","Une étude R&R donne un %GRR de 35 %. Que doit faire l’équipe ?"),o:_(["Fix the measurement system first","Analyse the data: 35% is fine","Buy new production equipment","Skip measurement, test solutions"],["Corriger d’abord le système de mesure","Analyser : 35 % est acceptable","Acheter un nouvel équipement de production","Ignorer la mesure, tester des solutions"]),a:0,w:_("Above 30% is unacceptable under common AIAG guidelines.","Au-delà de 30 %, c’est inacceptable selon les repères AIAG.")},
{q:_("Operators get different readings for the same parts, but each operator is consistent. This is mainly…","Les opérateurs obtiennent des lectures différentes pour les mêmes pièces, mais chacun est cohérent. C’est surtout…"),o:_(["Poor reproducibility","Poor repeatability","Low capability","A special cause"],["Une mauvaise reproductibilité","Une mauvaise répétabilité","Une faible capabilité","Une cause spéciale"]),a:0,w:_("Between-operator variation.","Variation entre opérateurs.")},
{q:_("LSL 20, USL 40, mean 32, σ 2. What is Cpk?","LIS 20, LSS 40, moyenne 32, σ 2. Quel est le Cpk ?"),o:_(["1.33","1.67","2.00","0.67"],["1,33","1,67","2,00","0,67"]),a:0,w:_("min(8, 12) ÷ 6 = 1.33.","min(8, 12) ÷ 6 = 1,33.")},
{q:_("Cp = 2.0 and Cpk = 0.8. What is the best first action?","Cp = 2,0 et Cpk = 0,8. Quelle est la meilleure première action ?"),o:_(["Centre the process","Reduce spread","Widen the tolerance","Stop measuring"],["Centrer le processus","Réduire la dispersion","Élargir la tolérance","Arrêter de mesurer"]),a:0,w:_("Spread is fine; the mean is off-centre.","La dispersion est bonne ; la moyenne est décalée.")},
{q:_("What must be checked before calculating capability?","Que faut-il vérifier avant de calculer la capabilité ?"),o:_(["That the process is stable","That the charter is signed by all","That the FMEA is fully complete","That the pilot has already run"],["Que le processus est stable","Que la charte est signée par tous","Que l’AMDE est entièrement terminée","Que le pilote a déjà eu lieu"]),a:0,w:_("Capability predicts only for a stable process.","La capabilité ne prédit que pour un processus stable.")},
{q:_("A test gives p = 0.01 with α = 0.05. What do you conclude?","Un test donne p = 0,01 avec α = 0,05. Que concluez-vous ?"),o:_(["Reject H0: the difference is significant","Accept H0 as proven true","The difference must be large","The data set is invalid"],["Rejeter H0 : la différence est significative","Accepter H0 comme prouvée vraie","La différence est forcément grande","Le jeu de données est invalide"]),a:0,w:_("Then judge practical significance.","Puis juger l’importance pratique.")},
{q:_("Concluding a change worked when it did not is a…","Conclure qu’un changement a fonctionné alors que non, c’est…"),o:_(["Type I error","Type II error","Measurement error","Sampling plan"],["Une erreur de première espèce","Une erreur de seconde espèce","Une simple erreur de mesure","Un plan d’échantillonnage"]),a:0,w:_("A false alarm, risk α.","Une fausse alerte, risque α.")},
{q:_("n = 36, x̄ = 104, s = 12, target 100. What is the one-sample t statistic?","n = 36, x̄ = 104, s = 12, cible 100. Quelle est la statistique t à un échantillon ?"),o:_(["2.0","0.33","4.0","12"],["2,0","0,33","4,0","12"]),a:0,w:_("4 ÷ (12 ÷ 6) = 2.0.","4 ÷ (12 ÷ 6) = 2,0.")},
{q:_("Which test compares the mean output of four machines?","Quel test compare la production moyenne de quatre machines ?"),o:_(["One-way ANOVA","Chi-square","Paired t-test","Gauge R&R"],["L’ANOVA à un facteur","Le khi-deux","Le test t apparié","Le R&R"]),a:0,w:_("Three or more group means.","Trois moyennes ou plus.")},
{q:_("Whether defect rates differ between three suppliers (defective or not) is tested with…","Savoir si les taux de défauts diffèrent entre trois fournisseurs (défectueux ou non) se teste avec…"),o:_(["A chi-square test","A two-sample t-test","Regression","An X-bar chart"],["Un test du khi-deux","Un test t à deux échantillons","La régression","Une carte X-barre"]),a:0,w:_("Counts in categories.","Comptages par catégorie.")},
{q:_("r = 0.7 between temperature and yield. What share of yield variation does temperature explain?","r = 0,7 entre température et rendement. Quelle part de la variation du rendement la température explique-t-elle ?"),o:_(["49%","70%","35%","84%"],["49 %","70 %","35 %","84 %"]),a:0,w:_("R² = 0.49.","R² = 0,49.")},
{q:_("2² results: low/low 10, A high 18, B high 12, both high 20. What is the main effect of A?","Résultats 2² : bas/bas 10, A haut 18, B haut 12, les deux hauts 20. Quel est l’effet principal de A ?"),o:_(["8","2","19","4"],["8","2","19","4"]),a:0,w:_("(18 + 20) ÷ 2 − (10 + 12) ÷ 2 = 8.","(18 + 20) ÷ 2 − (10 + 12) ÷ 2 = 8.")},
{q:_("What can a factorial experiment reveal that one-factor-at-a-time testing cannot?","Que peut révéler un plan factoriel qu’un test facteur par facteur ne peut pas ?"),o:_(["Interactions between factors","The cost of the project","The gauge R&R result","The customer’s CTQ"],["Les interactions entre facteurs","Le coût total du projet","Le résultat de l’étude R&R","Le CTQ exprimé par le client"]),a:0,w:_("And with fewer runs.","Et avec moins d’essais.")},
{q:_("Severity 9, occurrence 3, detection 4. What is the RPN?","Gravité 9, occurrence 3, détection 4. Quel est l’IPR ?"),o:_(["108","16","36","27"],["108","16","36","27"]),a:0,w:_("9 × 3 × 4.","9 × 3 × 4.")},
{q:_("Why did the AIAG-VDA FMEA handbook move away from ranking by RPN alone?","Pourquoi le manuel AMDE AIAG-VDA a-t-il abandonné le classement par seul IPR ?"),o:_(["RPN can rank a severe risk below a minor one","RPN is too hard to calculate quickly","RPN ignores how often failures occur","Regulators banned multiplying ratings"],["L’IPR peut classer un risque grave sous un mineur","L’IPR est trop difficile à calculer","L’IPR ignore la fréquence des défaillances","Les régulateurs interdisent de multiplier"]),a:0,w:_("Action priority looks at severity first.","La priorité d’action regarde la gravité d’abord.")},
{q:_("Subgroups of 5: X̿ = 50, R̄ = 4. Upper control limit of the averages chart?","Sous-groupes de 5 : X̿ = 50, R̄ = 4. LSC de la carte des moyennes ?"),o:_(["52.31","54","58.46","51.15"],["52,31","54","58,46","51,15"]),a:0,w:_("50 + 0.577 × 4 = 52.31.","50 + 0,577 × 4 = 52,31.")},
{q:_("Which patterns signal a special cause on a control chart?","Quels schémas signalent une cause spéciale sur une carte de contrôle ?"),o:_(["One point beyond a control limit","Eight points in a row on one side of the centre","Two of three points beyond 2σ on the same side","Points varying randomly within the limits"],["Un point au-delà d’une limite","Huit points de suite du même côté","Deux points sur trois au-delà de 2σ du même côté","Des points variant au hasard dans les limites"]),a:[0,1,2],w:_("Random variation inside the limits is common cause.","Une variation aléatoire dans les limites relève des causes communes.")},
{q:_("Upper specification 60 minutes, mean 45, σ 5. What is Cpk?","Spécification supérieure 60 minutes, moyenne 45, σ 5. Quel est le Cpk ?"),o:_(["1.00","3.00","0.33","1.50"],["1,00","3,00","0,33","1,50"]),a:0,w:_("(60 − 45) ÷ 15 = 1.00.","(60 − 45) ÷ 15 = 1,00.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.lg={id:"lg",label:_("OPERATIONAL EXCELLENCE · GREEN BELT","EXCELLENCE OPÉRATIONNELLE · CEINTURE VERTE"),
 t:_("Lean Six Sigma Green Belt","Lean Six Sigma ceinture verte"),
 d:_("Lead a DMAIC project with real statistics: gauge R&R, Cp and Cpk, hypothesis tests, ANOVA, chi-square and regression, designed experiments and FMEA, X-bar and R charts and a control plan, solved by hand on a coffee filling line, then a full capstone project in a hospital lab.","Mener un projet DMAIC avec de vraies statistiques : R&R, Cp et Cpk, tests d’hypothèse, ANOVA, khi-deux et régression, plans d’expériences et AMDE, cartes X-barre et R et plan de contrôle, résolus à la main sur une ligne de conditionnement de café, puis un projet final complet dans un laboratoire hospitalier."),
 case:{icon:"☕",name:"Alvara Coffee",h:_("A filling line that gives away €100,000 of coffee a year","Une ligne de conditionnement qui offre 100 000 € de café par an"),p:_("Line 3 fills 500 g bags at an average of 506 g to stay clear of underweight bags. You lead the Green Belt project, then apply the full method to urgent test turnaround at Meridian Lab.","La ligne 3 remplit des sachets de 500 g à 506 g en moyenne pour éviter les sachets légers. Vous menez le projet Green Belt, puis appliquez toute la méthode au délai des analyses urgentes chez Meridian Lab.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).lg=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("lg");
})();
