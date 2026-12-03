/* ISO track: ISO 31000:2018 Risk management – Guidelines. Dec 2026.
   ISO 31000:2018 is current (reconfirmed in 2023); a third edition is in development at committee draft stage. It gives guidelines and is not intended for certification.
   Techniques: IEC 31010:2019. Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const ISABEL={name:_("Isabel Fuentes","Isabel Fuentes"),role:_("Board member, chair of the risk committee","Administratrice, présidente du comité des risques"),c:"#7A5BA8"};
const RAUL={name:_("Raúl Medina","Raúl Medina"),role:_("Purchasing manager","Responsable achats"),c:"#5B7A3A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i31m1",t:_("Principles and framework","Principes et cadre"),
lessons:[
{id:"i31m1l1",min:10,t:_("Risk as the effect of uncertainty on objectives","Le risque, effet de l’incertitude sur les objectifs"),
 goals:_(["Use the ISO 31000 definition of risk","Know the principles","Know what ISO 31000 is not"],["Utiliser la définition du risque de l’ISO 31000","Connaître les principes","Savoir ce que l’ISO 31000 n’est pas"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three risk registers that never meet","Trois registres de risques qui ne se croisent jamais"),
  intro:_("Cordova keeps a quality risk list for ISO 9001, an aspects register for ISO 14001 and an OH&S risk register for ISO 45001. The board has its own top-ten list made in a workshop five years ago. Nobody connects them, and the 2022 water crisis appeared on none.","Cordova tient une liste des risques qualité pour l’ISO 9001, un registre des aspects pour l’ISO 14001 et un registre des risques SST pour l’ISO 45001. Le conseil a sa propre liste des dix risques établie il y a cinq ans. Personne ne les relie, et la crise de l’eau de 2022 ne figurait dans aucune."),
  slides:[
  {l:"big",kick:_("The definition","La définition"),big:_("Risk is the effect of uncertainty on objectives. The effect can be positive, negative or both.","Le risque est l’effet de l’incertitude sur les objectifs. Cet effet peut être positif, négatif, ou les deux."),sub:_("ISO 31000:2018 gives guidelines, not requirements, and is not meant for certification. A third edition is being drafted.","L’ISO 31000:2018 donne des lignes directrices, pas des exigences, et ne vise pas la certification. Une troisième édition est en préparation.")},
  {l:"dialog",scene:_("Risk committee","Comité des risques"),lines:[
   say(ISABEL,"Can we get ISO 31000 certified? The customer would like that.","Peut-on se faire certifier ISO 31000 ? Le client apprécierait."),
   you("No, it isn’t a certification standard. What we can do is use it to bring our three registers and the board list into one way of managing risk, tied to the plant’s objectives.","Non, ce n’est pas une norme de certification. Ce qu’on peut faire, c’est s’en servir pour réunir nos trois registres et la liste du conseil dans une seule manière de gérer le risque, reliée aux objectifs de l’usine."),
   say(DIEGO,"And the water crisis would have shown up?","Et la crise de l’eau serait apparue ?"),
   you("If we start from objectives, yes: “deliver 98% on time” is threatened by anything that stops the washing line, including water.","Si on part des objectifs, oui : « livrer 98 % à l’heure » est menacé par tout ce qui arrête la ligne de lavage, y compris l’eau.")]},
  {l:"icons",h:_("Eight principles, one purpose: creating and protecting value","Huit principes, un but : créer et protéger la valeur"),items:[
   {ic:"recycle",h:_("Integrated","Intégré"),p:_("Part of all activities, not a separate exercise.","Partie de toutes les activités, pas un exercice à part.")},
   {ic:"doc",h:_("Structured and comprehensive","Structuré et global"),p:_("Consistent, comparable results.","Des résultats cohérents et comparables.")},
   {ic:"target",h:_("Customized","Adapté"),p:_("Fits the organization’s context and objectives.","Adapté au contexte et aux objectifs.")},
   {ic:"globe",h:_("Inclusive","Inclusif"),p:_("Involves stakeholders at the right time.","Associe les parties prenantes au bon moment.")},
   {ic:"clock",h:_("Dynamic","Dynamique"),p:_("Anticipates and responds to change.","Anticipe le changement et y répond.")},
   {ic:"search",h:_("Best available information","Meilleure information disponible"),p:_("Past, present and forecast, with its limits.","Passée, présente et prévisionnelle, avec ses limites.")},
   {ic:"eye",h:_("Human and cultural factors","Facteurs humains et culturels"),p:_("Behaviour shapes every stage.","Le comportement influence chaque étape.")},
   {ic:"chart",h:_("Continual improvement","Amélioration continue"),p:_("Learning and experience.","Apprentissage et retour d’expérience.")}]}]},
 {k:"mcq",q:_("Which statement about ISO 31000 is correct?","Quelle affirmation sur l’ISO 31000 est correcte ?"),
  o:_(["It gives guidelines and is not for certification","It is the certifiable risk standard for all sectors","It replaces the risk clauses in ISO 9001","It only covers financial and insurance risks"],["Elle donne des lignes directrices et ne vise pas la certification","C’est la norme certifiable des risques pour tous secteurs","Elle remplace les clauses risques de l’ISO 9001","Elle ne couvre que les risques financiers et d’assurance"]),a:0,
  w:_("It applies to any type of risk and any organization, and supports the risk clauses of certifiable standards.","Elle s’applique à tout type de risque et toute organisation, et soutient les clauses risques des normes certifiables.")},
 {k:"sort",q:_("Under the ISO 31000 definition, is each a risk, or something else?","Selon la définition de l’ISO 31000, chacun est-il un risque, ou autre chose ?"),cats:_(["A risk (uncertain effect on an objective)","Not a risk as defined"],["Un risque (effet incertain sur un objectif)","Pas un risque au sens défini"]),
  items:[[_("Water rationing could stop the washing line and miss delivery targets","Un rationnement d’eau pourrait arrêter le lavage et compromettre les livraisons"),0],[_("A new truck model could double demand for brackets","Un nouveau modèle de camion pourrait doubler la demande de supports"),0],[_("The plant has 412 employees","L’usine compte 412 salariés"),1],[_("The compressor broke last Tuesday","Le compresseur est tombé en panne mardi dernier"),1]],
  w:_("Facts and past events are not risks. Upside uncertainty, like extra demand, is a risk too.","Les faits et événements passés ne sont pas des risques. Une incertitude favorable, comme une hausse de la demande, en est aussi un.")}
 ]},
{id:"i31m1l2",min:9,t:_("The framework: leadership and integration","Le cadre : leadership et intégration"),
 goals:_(["Set up the framework","Define risk criteria and appetite","Assign accountability"],["Mettre en place le cadre","Définir critères de risque et appétence","Attribuer les responsabilités"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who owns the risk?","À qui appartient le risque ?"),
  slides:[
  {l:"flow",h:_("The framework cycle","Le cycle du cadre"),steps:[
   {h:_("Leadership and commitment","Leadership et engagement"),p:_("The board sets the tone and appetite.","Le conseil donne le ton et fixe l’appétence.")},
   {h:_("Design","Conception"),p:_("Roles, criteria, resources, communication.","Rôles, critères, ressources, communication.")},
   {h:_("Implement","Mise en œuvre"),p:_("Into decisions, budgets and projects.","Dans les décisions, budgets et projets.")},
   {h:_("Evaluate","Évaluation"),p:_("Is the framework working?","Le cadre fonctionne-t-il ?")},
   {h:_("Improve","Amélioration"),p:_("Adapt and integrate further.","Adapter et intégrer davantage.")}]},
  {l:"compare",neutral:true,h:_("Risk appetite in plain words","L’appétence au risque en clair"),
   left:{h:_("Low appetite","Faible appétence"),items:_(["Worker safety","Product safety and recalls","Bribery and legal compliance"],["Sécurité des travailleurs","Sécurité produit et rappels","Corruption et conformité légale"])},
   right:{h:_("Higher appetite","Appétence plus élevée"),items:_(["Trying new customers in new sectors","Testing new coating technologies","Automating a second line"],["Tester de nouveaux clients dans d’autres secteurs","Essayer de nouvelles technologies de revêtement","Automatiser une deuxième ligne"])}}]},
 {k:"mcq",q:_("Who should own the risk that water rationing stops the washing line?","Qui doit porter le risque qu’un rationnement d’eau arrête la ligne de lavage ?"),
  o:_(["The manager accountable for production output","The risk coordinator who keeps the register","The external auditor at the next visit","The insurance broker for the plant"],["Le responsable redevable de la production","La coordinatrice qui tient le registre","L’auditeur externe à sa prochaine visite","Le courtier d’assurance de l’usine"]),a:0,
  w:_("Risk owners have the authority to manage the risk. The coordinator supports and challenges; she does not own every risk.","Le propriétaire du risque a l’autorité pour le gérer. La coordinatrice soutient et challenge ; elle ne porte pas tous les risques.")},
 {k:"multi",q:_("What should Cordova’s risk criteria define?","Que doivent définir les critères de risque de Cordova ?"),
  o:_(["How likelihood and consequences are rated","Which levels need board attention","How several risks combine","The colour of the risk report cover"],["Comment coter probabilité et conséquences","Quels niveaux exigent l’attention du conseil","Comment plusieurs risques se combinent","La couleur de la couverture du rapport"]),a:[0,1,2],
  w:_("Criteria reflect values, objectives and appetite, and are set before assessing.","Les critères reflètent valeurs, objectifs et appétence, et sont fixés avant l’appréciation.")}
 ]}
],
quiz:[
 {q:_("In ISO 31000, risk is…","Dans l’ISO 31000, le risque est…"),o:_(["The effect of uncertainty on objectives","Any event that has already occurred","Only the chance of a loss","A synonym for hazard"],["L’effet de l’incertitude sur les objectifs","Tout événement déjà survenu","Seulement la possibilité d’une perte","Un synonyme de danger"]),a:0,w:_("Positive or negative.","Positif ou négatif.")},
 {q:_("Can an organization be certified to ISO 31000?","Une organisation peut-elle être certifiée ISO 31000 ?"),o:_(["No, it gives guidelines","Yes, every three years","Only in the EU","Only for banks"],["Non, ce sont des lignes directrices","Oui, tous les trois ans","Seulement dans l’UE","Seulement pour les banques"]),a:0,w:_("Not for certification.","Pas de certification.")},
 {q:_("The purpose of risk management in ISO 31000 is…","Le but du management du risque dans l’ISO 31000 est…"),o:_(["Creating and protecting value","Eliminating all risks","Satisfying insurers","Producing registers"],["Créer et protéger la valeur","Éliminer tous les risques","Satisfaire les assureurs","Produire des registres"]),a:0,w:_("Value.","La valeur.")},
 {q:_("A risk owner is someone who…","Un propriétaire du risque est quelqu’un qui…"),o:_(["Has authority to manage it","Writes the risk register","Audits the framework","Insures the plant"],["A l’autorité pour le gérer","Rédige le registre","Audite le cadre","Assure l’usine"]),a:0,w:_("Accountability.","Responsabilité.")}
]};

M[1]={id:"i31m2",t:_("The risk management process","Le processus de management du risque"),
lessons:[
{id:"i31m2l1",min:10,t:_("Identify, analyse, evaluate","Identifier, analyser, évaluer"),
 goals:_(["Run the risk assessment steps","Use a bow-tie","Know the limits of heat maps"],["Mener les étapes de l’appréciation","Utiliser un nœud papillon","Connaître les limites des matrices"]),
 steps:[
 {k:"vis",v:"deck",h:_("The single supplier","Le fournisseur unique"),
  slides:[
  {l:"flow",h:_("The process (clause 6)","Le processus (article 6)"),steps:[
   {h:_("Scope, context, criteria","Domaine, contexte, critères"),p:_("What we assess, against which objectives.","Ce qu’on apprécie, face à quels objectifs.")},
   {h:_("Identify","Identifier"),p:_("Sources, events, causes, consequences.","Sources, événements, causes, conséquences.")},
   {h:_("Analyse","Analyser"),p:_("Likelihood, consequences, existing controls.","Probabilité, conséquences, moyens de maîtrise existants.")},
   {h:_("Evaluate","Évaluer"),p:_("Compare with criteria; decide on action.","Comparer aux critères ; décider d’agir.")},
   {h:_("Treat","Traiter"),p:_("Select and implement options.","Choisir et mettre en œuvre des options.")}]},
  {l:"dialog",scene:_("Supply risk workshop","Atelier risques d’approvisionnement"),lines:[
   say(RAUL,"All our coated steel comes from one mill in Coahuila. They’ve never failed us.","Tout notre acier revêtu vient d’une seule aciérie du Coahuila. Elle ne nous a jamais fait défaut."),
   you("Past reliability is information, not proof. If that mill stops for a month, what happens to our delivery objective?","La fiabilité passée est une information, pas une preuve. Si cette aciérie s’arrête un mois, qu’advient-il de notre objectif de livraison ?"),
   say(RAUL,"We have two weeks of stock. After that, the lines stop.","On a deux semaines de stock. Après, les lignes s’arrêtent.")]},
  {l:"compare",neutral:true,h:_("A bow-tie for the mill outage","Un nœud papillon pour l’arrêt de l’aciérie"),
   left:{h:_("Causes and preventive controls","Causes et mesures préventives"),items:_(["Strike, fire, power cut, flood at the mill","Supplier audits, contract clauses, monitoring news"],["Grève, incendie, coupure, inondation à l’aciérie","Audits fournisseur, clauses contractuelles, veille"])},
   right:{h:_("Consequences and mitigating controls","Conséquences et mesures d’atténuation"),items:_(["Lines stop, late deliveries, penalties, lost customer","Safety stock, a qualified second source, customer plan"],["Arrêt des lignes, retards, pénalités, client perdu","Stock de sécurité, second fournisseur qualifié, plan client"])}}]},
 {k:"order",q:_("Put the risk assessment steps in order.","Remettez les étapes de l’appréciation du risque dans l’ordre."),
  items:_(["Agree the scope and the delivery objective at stake","Identify what could stop steel supply and why","Analyse likelihood, consequences and current controls","Compare the level with Cordova’s risk criteria","Decide whether and how to treat it"],["Convenir du domaine et de l’objectif de livraison en jeu","Identifier ce qui pourrait arrêter l’acier et pourquoi","Analyser probabilité, conséquences et mesures actuelles","Comparer le niveau aux critères de Cordova","Décider s’il faut le traiter et comment"]),
  w:_("Identification, analysis and evaluation together form risk assessment.","Identification, analyse et évaluation forment ensemble l’appréciation du risque.")},
 {k:"mcq",q:_("What is a known weakness of a 5×5 heat map?","Quelle est une faiblesse connue d’une matrice 5×5 ?"),
  o:_(["Rare but catastrophic risks can look moderate","It cannot show any likelihood at all","It is forbidden under ISO 31000","It only works for financial risks"],["Les risques rares mais catastrophiques peuvent paraître modérés","Elle ne peut montrer aucune forme de probabilité","Elle est explicitement interdite par l’ISO 31000","Elle ne fonctionne que pour les risques financiers"]),a:0,
  w:_("A 1-in-50-year flood scored 1 × 5 = 5 sits among trivial risks. Look at the consequence alone for severe cases, and use other techniques from IEC 31010.","Une crue cinquantennale notée 1 × 5 = 5 se retrouve parmi les risques mineurs. Regarder la seule conséquence pour les cas graves, et utiliser d’autres techniques de l’IEC 31010.")}
 ]},
{id:"i31m2l2",min:10,t:_("Treating, monitoring and reporting","Traiter, surveiller et rendre compte"),
 goals:_(["Choose treatment options","Use key risk indicators","Report risk usefully to the board"],["Choisir les options de traitement","Utiliser des indicateurs de risque clés","Rendre compte utilement au conseil"]),
 steps:[
 {k:"vis",v:"deck",h:_("Second source or more stock?","Second fournisseur ou plus de stock ?"),
  slides:[
  {l:"icons",h:_("Treatment options","Options de traitement"),items:[
   {ic:"x",h:_("Avoid","Éviter"),p:_("Stop the activity that creates the risk.","Arrêter l’activité qui crée le risque.")},
   {ic:"scale",h:_("Change likelihood or consequence","Modifier probabilité ou conséquence"),p:_("Qualify a second mill; hold more stock.","Qualifier une deuxième aciérie ; plus de stock.")},
   {ic:"coin",h:_("Share","Partager"),p:_("Insurance, contracts with the customer.","Assurance, contrats avec le client.")},
   {ic:"check",h:_("Retain","Accepter"),p:_("By informed decision, within appetite.","Par décision éclairée, dans l’appétence.")},
   {ic:"target",h:_("Pursue an opportunity","Saisir une opportunité"),p:_("Take or increase risk for upside.","Prendre ou accroître le risque pour un gain.")}]},
  {l:"sim",h:_("Cost of a one-month mill outage","Coût d’un arrêt d’un mois de l’aciérie"),intro:_("Expected annual loss = probability per year × loss if it happens.","Perte annuelle attendue = probabilité annuelle × perte si l’événement survient."),
   inputs:[{k:"p",lab:_("Probability per year","Probabilité par an"),min:1,max:30,step:1,v:8,unit:"%"},{k:"l",lab:_("Loss if it happens (thousands)","Perte si survenue (milliers)"),min:100,max:2000,step:50,v:900}],
   outs:[{lab:_("Expected annual loss (thousands)","Perte annuelle attendue (milliers)"),f:"p/100*l",d:0,max:600}],
   note:_("Qualifying a second mill costs 45 a year. Compare it with the expected loss, and with the severe case your appetite rules out.","Qualifier une deuxième aciérie coûte 45 par an. Comparez avec la perte attendue, et avec le cas grave que votre appétence exclut.")}]},
 {k:"num",q:_("The outage has an 8% yearly probability and would cost 900 thousand. What is the expected annual loss, in thousands?","L’arrêt a une probabilité annuelle de 8 % et coûterait 900 milliers. Quelle est la perte annuelle attendue, en milliers ?"),a:72,tol:0.5,
  w:_("0.08 × 900 = 72 thousand a year, well above the 45 a second source costs.","0,08 × 900 = 72 milliers par an, bien au-dessus des 45 que coûte un second fournisseur.")},
 {k:"match",q:_("Match each key risk indicator to the risk it watches.","Associez chaque indicateur de risque clé au risque surveillé."),
  pairs:_([["Days of coated steel in stock","Mill outage"],["Monterrey reservoir level","Water rationing"],["Overdue guard repairs","Serious injury"],["Share of sales from the top customer","Customer concentration"]],[["Jours d’acier revêtu en stock","Arrêt de l’aciérie"],["Niveau des réservoirs de Monterrey","Rationnement d’eau"],["Réparations de protections en retard","Accident grave"],["Part des ventes du premier client","Concentration client"]]),
  w:_("Good KRIs move before the event, giving time to act.","De bons indicateurs bougent avant l’événement, laissant le temps d’agir.")}
 ]}
],
quiz:[
 {q:_("Identification, analysis and evaluation together are…","Identification, analyse et évaluation forment ensemble…"),o:_(["Risk assessment","Risk treatment","Risk appetite","Risk reporting"],["L’appréciation du risque","Le traitement du risque","L’appétence au risque","Le reporting des risques"]),a:0,w:_("Clause 6.4.","Article 6.4.")},
 {q:_("Qualifying a second steel mill mainly…","Qualifier une deuxième aciérie surtout…"),o:_(["Reduces likelihood and consequence","Avoids the activity entirely","Transfers risk to insurers","Retains the risk as is"],["Réduit probabilité et conséquence","Évite totalement l’activité","Transfère le risque aux assureurs","Accepte le risque tel quel"]),a:0,w:_("Modify the risk.","Modifier le risque.")},
 {q:_("8% × 900 thousand is an expected loss of…","8 % × 900 milliers donnent une perte attendue de…"),o:_(["72 thousand","720 thousand","8 thousand","900 thousand"],["72 milliers","720 milliers","8 milliers","900 milliers"]),a:0,w:_("0.08 × 900.","0,08 × 900.")},
 {q:_("A good key risk indicator…","Un bon indicateur de risque clé…"),o:_(["Moves before the event","Counts past losses only","Never changes","Is set by the auditor"],["Bouge avant l’événement","Ne compte que les pertes passées","Ne change jamais","Est fixé par l’auditeur"]),a:0,w:_("Early warning.","Alerte précoce.")}
]};

M[2]={id:"i31m3",t:_("Risk in decisions","Le risque dans les décisions"),
lessons:[
{id:"i31m3l1",min:10,t:_("Climate and emerging risks","Risques climatiques et émergents"),
 goals:_(["Use scenarios for uncertain risks","Connect physical and transition risks","Feed risks to the ISO systems"],["Utiliser des scénarios pour les risques incertains","Relier risques physiques et de transition","Alimenter les systèmes ISO"]),
 steps:[
 {k:"vis",v:"deck",h:_("Hotter summers, stricter customers","Étés plus chauds, clients plus exigeants"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of climate risk","Deux types de risques climatiques"),
   left:{h:_("Physical","Physiques"),items:_(["Heat waves over 42 °C in the paint shop","Drought and water rationing","Floods on the highway to the border"],["Vagues de chaleur au-delà de 42 °C à l’atelier peinture","Sécheresse et rationnement d’eau","Crues sur l’autoroute vers la frontière"])},
   right:{h:_("Transition","De transition"),items:_(["Customer demands for low-carbon parts","Carbon pricing affecting steel costs","Electric trucks needing different parts"],["Exigences clients de pièces bas carbone","Tarification du carbone sur le coût de l’acier","Camions électriques nécessitant d’autres pièces"])}},
  {l:"dialog",scene:_("Board strategy day","Journée stratégique du conseil"),lines:[
   say(ISABEL,"How likely is a 45-degree summer? I need a number.","Quelle est la probabilité d’un été à 45 degrés ? Il me faut un chiffre."),
   you("For something this uncertain a single number misleads. We’ll test two or three scenarios and ask what each does to our objectives and which actions work in all of them.","Pour quelque chose d’aussi incertain, un chiffre unique induit en erreur. On teste deux ou trois scénarios, on regarde l’effet de chacun sur nos objectifs, et quelles actions marchent dans tous."),
   say(SOFIA,"And the heat risk for workers goes straight into the 45001 register.","Et le risque de chaleur pour les travailleurs va directement dans le registre 45001.")]}]},
 {k:"sort",q:_("Physical or transition risk?","Risque physique ou de transition ?"),cats:_(["Physical","Transition"],["Physique","De transition"]),
  items:[[_("Water rationing during a drought","Rationnement d’eau pendant une sécheresse"),0],[_("The customer requires a 30% lower carbon footprint per part","Le client exige une empreinte carbone par pièce réduite de 30 %"),1],[_("Heat stress for paint shop workers","Stress thermique pour les peintres"),0],[_("Electric trucks reduce demand for exhaust brackets","Les camions électriques réduisent la demande de supports d’échappement"),1]],
  w:_("Both kinds feed the same framework and the same objectives.","Les deux types alimentent le même cadre et les mêmes objectifs.")},
 {k:"mcq",q:_("Why use scenarios rather than one probability for climate risks?","Pourquoi utiliser des scénarios plutôt qu’une probabilité unique pour le climat ?"),
  o:_(["Deep uncertainty makes single numbers misleading","Scenarios are required for ISO 31000 certification","Probabilities cannot be calculated for any risk","Scenarios always give lower risk levels"],["L’incertitude profonde rend un chiffre unique trompeur","Les scénarios sont exigés pour la certification","Aucune probabilité ne peut jamais être calculée","Les scénarios donnent toujours des niveaux plus bas"]),a:0,
  w:_("“Best available information” includes being honest about its limits.","La « meilleure information disponible » inclut l’honnêteté sur ses limites.")}
 ]},
{id:"i31m3l2",min:10,t:_("Capstone: one risk picture for the board","Projet final : une vision unique des risques pour le conseil"),
 goals:_(["Merge registers around objectives","Report what the board needs","Evaluate the framework"],["Fusionner les registres autour des objectifs","Rendre compte de ce dont le conseil a besoin","Évaluer le cadre"]),
 steps:[
 {k:"vis",v:"deck",h:_("From 214 lines to one page","De 214 lignes à une page"),
  slides:[
  {l:"bars",h:_("Top risks to Cordova’s objectives","Principaux risques pour les objectifs de Cordova"),rows:[{lab:_("Single steel mill outage","Arrêt de l’aciérie unique"),v:20,val:_("20 · rising","20 · en hausse")},{lab:_("Water rationing","Rationnement d’eau"),v:18,val:_("18 · stable","18 · stable")},{lab:_("Customer concentration (61% of sales)","Concentration client (61 % des ventes)"),v:16,val:_("16 · stable","16 · stable")},{lab:_("Serious injury on presses","Accident grave sur presses"),v:12,val:_("12 · falling","12 · en baisse")},{lab:_("Shift to electric trucks","Passage aux camions électriques"),v:12,val:_("12 · opportunity","12 · opportunité")}],note:_("Each line has an owner, a treatment status and a key risk indicator.","Chaque ligne a un propriétaire, un état de traitement et un indicateur de risque clé.")}]},
 {k:"spot",q:_("Tap the weak points in this draft board report.","Touchez les faiblesses de ce projet de rapport au conseil."),
  sents:_(["The report lists all 214 risks from the three registers.","Each top risk names its owner, its trend and the status of treatment.","Risks are ranked only by score, with no link to objectives.","The electric truck shift is shown as both a threat and an opportunity."],["Le rapport liste les 214 risques des trois registres.","Chaque risque principal indique son propriétaire, sa tendance et l’état du traitement.","Les risques sont classés seulement par score, sans lien aux objectifs.","Le passage aux camions électriques figure à la fois comme menace et opportunité."]),a:[0,2],
  w:_("Boards need a short view of what threatens or could advance their objectives, not every line.","Un conseil a besoin d’une vue courte de ce qui menace ou peut servir ses objectifs, pas de chaque ligne.")},
 {k:"fill",q:_("Complete the framework review.","Complétez la revue du cadre."),
  text:_("Our risk management is now {0} into planning, each top risk has an {1}, indicators give early {2}, and we {3} the framework every year.","Notre management du risque est désormais {0} à la planification, chaque risque principal a un {1}, les indicateurs donnent une {2} précoce, et nous {3} le cadre chaque année."),
  bank:_(["integrated","owner","warning","evaluate","certified","insurer","award","outsource"],["intégré","propriétaire","alerte","évaluons","certifié","assureur","récompense","externalisons"]),a:[0,1,2,3],
  w:_("Integrated, owned, forward-looking and improved: the principles in practice.","Intégré, porté, prospectif et amélioré : les principes en pratique.")}
 ]}
],
quiz:[
 {q:_("Heat stress for workers is a…","Le stress thermique des travailleurs est un risque…"),o:_(["Physical climate risk","Transition climate risk","Purely financial risk","Reputational risk only"],["Climatique physique","Climatique de transition","Purement financier","Seulement de réputation"]),a:0,w:_("Direct effect of climate.","Effet direct du climat.")},
 {q:_("For deep uncertainty, it is better to use…","En cas d’incertitude profonde, mieux vaut utiliser…"),o:_(["Scenarios","One precise probability","No analysis at all","Only past data"],["Des scénarios","Une probabilité précise","Aucune analyse","Seulement le passé"]),a:0,w:_("Test several futures.","Tester plusieurs futurs.")},
 {q:_("A board risk report should…","Un rapport des risques au conseil doit…"),o:_(["Link top risks to objectives","List every register line","Avoid naming owners","Hide opportunities"],["Relier les principaux risques aux objectifs","Lister chaque ligne de registre","Éviter de nommer les propriétaires","Cacher les opportunités"]),a:0,w:_("Short and useful.","Court et utile.")},
 {q:_("Electric trucks for Cordova can be…","Les camions électriques peuvent être pour Cordova…"),o:_(["Both threat and opportunity","Only ever a threat","Irrelevant to risk work","A physical climate risk"],["À la fois menace et opportunité","Seulement une menace","Sans rapport avec le risque","Un risque physique"]),a:0,w:_("Risk can be positive.","Le risque peut être positif.")}
]};

const EX=[
{q:_("How does ISO 31000 define risk?","Comment l’ISO 31000 définit-elle le risque ?"),o:_(["Effect of uncertainty on objectives","Probability of a financial loss","A hazard that has occurred","Any non-compliance with a law"],["L’effet de l’incertitude sur les objectifs","La probabilité d’une perte financière","Un danger qui s’est réalisé","Tout manquement à une loi"]),a:0,w:_("Positive or negative.","Positif ou négatif.")},
{q:_("What is the status of ISO 31000 in December 2026?","Quel est le statut de l’ISO 31000 en décembre 2026 ?"),o:_(["The 2018 edition, with a revision in draft","A 2026 certifiable edition","Withdrawn and replaced by ISO 31010","A 2009 edition still in force"],["L’édition 2018, avec une révision en projet","Une édition 2026 certifiable","Retirée et remplacée par l’ISO 31010","Une édition 2009 toujours en vigueur"]),a:0,w:_("Committee draft stage.","Stade de projet de comité.")},
{q:_("Can organizations be certified to ISO 31000?","Les organisations peuvent-elles être certifiées ISO 31000 ?"),o:_(["No, it provides guidelines","Yes, like ISO 9001","Only public bodies","Only after ISO 45001"],["Non, ce sont des lignes directrices","Oui, comme l’ISO 9001","Seulement les organismes publics","Seulement après l’ISO 45001"]),a:0,w:_("Not intended for certification.","Non destinée à la certification.")},
{q:_("Which are ISO 31000 principles?","Lesquels sont des principes de l’ISO 31000 ?"),o:_(["Integrated","Inclusive","Dynamic","Confidential"],["Intégré","Inclusif","Dynamique","Confidentiel"]),a:[0,1,2],w:_("Eight principles.","Huit principes.")},
{q:_("What is the purpose of risk management according to ISO 31000?","Quel est le but du management du risque selon l’ISO 31000 ?"),o:_(["Creation and protection of value","Elimination of every risk","Satisfying the auditor","Lowering insurance premiums"],["Créer et protéger la valeur","Éliminer tous les risques","Satisfaire l’auditeur","Baisser les primes d’assurance"]),a:0,w:_("Value.","Valeur.")},
{q:_("Which is a risk under the ISO 31000 definition?","Lequel est un risque au sens de l’ISO 31000 ?"),o:_(["A new model could double demand","The plant has 412 employees","The compressor broke last week","Steel prices rose last year"],["Un nouveau modèle pourrait doubler la demande","L’usine compte 412 salariés","Le compresseur a cassé la semaine dernière","Le prix de l’acier a monté l’an passé"]),a:0,w:_("Uncertain, linked to objectives.","Incertain, lié aux objectifs.")},
{q:_("Who should own a risk?","Qui doit porter un risque ?"),o:_(["The person with authority to manage it","The risk coordinator in every case","The external auditor","The insurer"],["La personne qui a l’autorité pour le gérer","La coordinatrice dans tous les cas","L’auditeur externe","L’assureur"]),a:0,w:_("Accountability.","Responsabilité.")},
{q:_("What should risk criteria define?","Que doivent définir les critères de risque ?"),o:_(["How likelihood and consequences are rated","Levels needing escalation","How risks combine","The report’s font"],["La cotation de la probabilité et des conséquences","Les niveaux à faire remonter","La combinaison des risques","La police du rapport"]),a:[0,1,2],w:_("Set before assessment.","Fixés avant l’appréciation.")},
{q:_("What does risk assessment consist of?","En quoi consiste l’appréciation du risque ?"),o:_(["Identification, analysis and evaluation","Treatment, insurance and transfer","Reporting, review and auditing","Avoidance, sharing and retention"],["Identification, analyse et évaluation","Traitement, assurance et transfert","Reporting, revue et audit","Évitement, partage et acceptation"]),a:0,w:_("Clause 6.4.","Article 6.4.")},
{q:_("In a bow-tie, what sits on the right of the event?","Dans un nœud papillon, qu’y a-t-il à droite de l’événement ?"),o:_(["Consequences and mitigating controls","Causes and preventive controls","The risk owner’s name","The risk appetite statement"],["Conséquences et mesures d’atténuation","Causes et mesures préventives","Le nom du propriétaire","La déclaration d’appétence"]),a:0,w:_("Left: causes.","À gauche : causes.")},
{q:_("What is a weakness of 5×5 heat maps?","Quelle faiblesse présentent les matrices 5×5 ?"),o:_(["Rare catastrophic risks can look moderate","They cannot be used to rank risks","ISO 31000 explicitly forbids them","They need special software to draw"],["Les risques rares et catastrophiques peuvent paraître modérés","Elles ne permettent pas de classer les risques","L’ISO 31000 les interdit explicitement","Il faut un logiciel spécial pour les tracer"]),a:0,w:_("Check consequence alone.","Vérifier la seule conséquence.")},
{q:_("Which document describes risk assessment techniques?","Quel document décrit les techniques d’appréciation du risque ?"),o:_(["IEC 31010","ISO 19011","ISO 9004","ISO 14064-3"],["IEC 31010","ISO 19011","ISO 9004","ISO 14064-3"]),a:0,w:_("2019 edition.","Édition 2019.")},
{q:_("Qualifying a second steel mill is which treatment?","Qualifier une deuxième aciérie est quel traitement ?"),o:_(["Modifying likelihood and consequence","Avoiding the activity entirely","Sharing the risk with others","Retaining the risk as it is"],["Modifier probabilité et conséquence","Éviter totalement l’activité","Partager le risque avec d’autres","Accepter le risque tel quel"]),a:0,w:_("Reduce the risk.","Réduire le risque.")},
{q:_("8% yearly probability and a 900 thousand loss give an expected annual loss of…","Une probabilité annuelle de 8 % et une perte de 900 milliers donnent une perte attendue de…"),o:_(["72 thousand","720 thousand","112 thousand","8 thousand"],["72 milliers","720 milliers","112 milliers","8 milliers"]),a:0,w:_("0.08 × 900.","0,08 × 900.")},
{q:_("What makes a good key risk indicator?","Qu’est-ce qu’un bon indicateur de risque clé ?"),o:_(["It moves before the event occurs","It counts losses after the fact","It is identical for every risk","It never needs reviewing"],["Il bouge avant que l’événement survienne","Il compte les pertes après coup","Il est identique pour tous les risques","Il n’a jamais besoin d’être revu"]),a:0,w:_("Early warning.","Alerte précoce.")},
{q:_("Monterrey reservoir level is a KRI for…","Le niveau des réservoirs de Monterrey est un indicateur pour…"),o:_(["Water rationing","Customer concentration","Bribery","Machine guarding"],["Le rationnement d’eau","La concentration client","La corruption","Les protections machines"]),a:0,w:_("Leading signal.","Signal avancé.")},
{q:_("Which is a transition climate risk?","Lequel est un risque climatique de transition ?"),o:_(["Customers requiring lower-carbon parts","A heat wave in the paint shop","Floods on the border highway","Drought and water rationing"],["Des clients exigeant des pièces bas carbone","Une vague de chaleur à l’atelier","Des crues sur l’autoroute","La sécheresse et le rationnement"]),a:0,w:_("Market and policy change.","Évolution du marché et des politiques.")},
{q:_("Why use scenarios for climate risks?","Pourquoi utiliser des scénarios pour les risques climatiques ?"),o:_(["Single probabilities mislead under deep uncertainty","They are needed for ISO 31000 certification","They always produce lower risk scores","They make risk owners unnecessary"],["Un chiffre unique trompe en incertitude profonde","Ils sont nécessaires à la certification","Ils baissent toujours les scores","Ils remplacent les propriétaires"]),a:0,w:_("Honest about limits.","Honnête sur les limites.")},
{q:_("What should a board risk report include?","Que doit inclure un rapport des risques au conseil ?"),o:_(["Top risks linked to objectives","Owners and treatment status","Trends and key indicators","Every line of every register"],["Les principaux risques reliés aux objectifs","Propriétaires et état du traitement","Tendances et indicateurs clés","Chaque ligne de chaque registre"]),a:[0,1,2],w:_("Short and useful.","Court et utile.")},
{q:_("How does ISO 31000 relate to ISO 9001, 14001 and 45001?","Quel lien entre l’ISO 31000 et les ISO 9001, 14001 et 45001 ?"),o:_(["It supports their risk-based clauses","It replaces their risk clauses","It conflicts with them","It applies only to 9001"],["Elle soutient leurs clauses fondées sur le risque","Elle remplace leurs clauses risques","Elle les contredit","Elle ne s’applique qu’à la 9001"]),a:0,w:_("One way of managing risk.","Une seule façon de gérer le risque.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i31={id:"i31",label:_("ISO TRACK · ISO 31000","PARCOURS ISO · ISO 31000"),
 t:_("ISO 31000 Risk Management","Le management du risque ISO 31000"),
 d:_("ISO 31000:2018 in practice: risk as the effect of uncertainty on objectives, the eight principles, the framework and risk appetite, risk owners and criteria, identification, analysis and evaluation with bow-ties and the limits of heat maps, treatment options, expected loss, key risk indicators, climate scenarios and a one-page board report.","L’ISO 31000:2018 en pratique : le risque comme effet de l’incertitude sur les objectifs, les huit principes, le cadre et l’appétence, propriétaires et critères de risque, identification, analyse et évaluation avec nœuds papillon et limites des matrices, options de traitement, perte attendue, indicateurs de risque clés, scénarios climatiques et rapport d’une page au conseil."),
 case:{icon:"🧭",name:"Cordova Components",h:_("Three registers, and the water crisis on none","Trois registres, et la crise de l’eau dans aucun"),p:_("You bring Cordova’s separate risk lists together around its objectives, expose a single-supplier risk, weigh a second mill against expected loss and give the board one honest page.","Vous réunissez les listes de risques de Cordova autour de ses objectifs, révélez un risque de fournisseur unique, comparez un second fournisseur à la perte attendue et donnez au conseil une page honnête.")},
 certDisc:_("Ankaa Partners training certificate. ISO 31000 is not a certification standard; this is not an ISO certification or professional qualification. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. L’ISO 31000 n’est pas une norme de certification ; ce certificat n’est ni une certification ISO ni une qualification professionnelle. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i31=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i31");
})();
