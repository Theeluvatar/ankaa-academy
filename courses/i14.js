/* ISO track: ISO 14001:2026 Environmental management systems. Dec 2026.
   Case: Cordova Components (Monterrey, Mexico) extends its ISO 9001 system to ISO 14001.
   Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i14m1",t:_("ISO 14001:2026 and the context","L’ISO 14001:2026 et le contexte"),
lessons:[
{id:"i14m1l1",min:9,t:_("What changed in 2026","Ce qui a changé en 2026"),
 goals:_(["Summarize the 2026 edition","Know the transition period","Link environmental conditions to the business"],["Résumer l’édition 2026","Connaître la période de transition","Relier les conditions environnementales à l’activité"]),
 steps:[
 {k:"vis",v:"deck",h:_("From quality to environment","De la qualité à l’environnement"),
  intro:_("Cordova passed its ISO 9001 audit. Now the European customer wants ISO 14001 within a year. Monterrey lived through a severe water crisis in 2022, and the plant’s paint line uses solvents.","Cordova a réussi son audit ISO 9001. Le client européen veut maintenant l’ISO 14001 d’ici un an. Monterrey a connu une grave crise de l’eau en 2022, et la ligne de peinture de l’usine utilise des solvants."),
  slides:[
  {l:"big",kick:_("Published on 15 April 2026","Publiée le 15 avril 2026"),big:_("ISO 14001:2026 replaces the 2015 edition and its 2024 climate amendment. Certification bodies set a three-year transition.","L’ISO 14001:2026 remplace l’édition 2015 et son amendement climat de 2024. Les organismes certificateurs prévoient une transition de trois ans."),sub:_("The changes are moderate: a broader view of environmental conditions (climate, ecosystems, pollution, resource availability), a new clause 6.3 on planning of changes, and a much expanded guidance annex.","Les changements sont modérés : une vision élargie des conditions environnementales (climat, écosystèmes, pollution, disponibilité des ressources), un nouveau chapitre 6.3 sur la planification des modifications, et une annexe explicative très enrichie.")},
  {l:"dialog",scene:_("Steering meeting","Comité de pilotage"),lines:[
   say(DIEGO,"Environment is about recycling bins, right?","L’environnement, c’est les poubelles de tri, non ?"),
   say(SOFIA,"It is also about our water. If the city rations water again, the washing line stops and so does production.","C’est aussi notre eau. Si la ville rationne encore l’eau, la ligne de lavage s’arrête, et la production avec."),
   you("ISO 14001 looks both ways: our impact on the environment, and how environmental conditions affect us.","L’ISO 14001 regarde dans les deux sens : notre impact sur l’environnement, et l’effet des conditions environnementales sur nous.")]}]},
 {k:"multi",q:_("Which belong to the changes in ISO 14001:2026?","Lesquels font partie des changements de l’ISO 14001:2026 ?"),
  o:_(["A clause on planning of changes","A broader view of environmental conditions","The 2024 climate amendment built in","A mandatory carbon tax"],["Un chapitre sur la planification des modifications","Une vision élargie des conditions environnementales","L’amendement climat de 2024 intégré","Une taxe carbone obligatoire"]),a:[0,1,2],
  w:_("ISO standards cannot impose taxes. Compliance with local laws comes in through compliance obligations.","Une norme ISO ne peut pas imposer de taxe. Le respect des lois locales passe par les obligations de conformité.")},
 {k:"sort",q:_("Is each item an effect of Cordova on the environment, or of the environment on Cordova?","Chaque élément est-il un effet de Cordova sur l’environnement, ou de l’environnement sur Cordova ?"),cats:_(["Cordova on the environment","Environment on Cordova"],["Cordova sur l’environnement","L’environnement sur Cordova"]),
  items:[[_("Solvent emissions from the paint line","Émissions de solvants de la ligne de peinture"),0],[_("Water rationing during droughts","Rationnement de l’eau pendant les sécheresses"),1],[_("Used cutting oil sent for disposal","Huile de coupe usagée envoyée à l’élimination"),0],[_("Heat waves that stop the paint line","Canicules qui arrêtent la ligne de peinture"),1]],
  w:_("Clause 4.1 covers environmental conditions affecting the organization; clause 6.1.2 covers the organization’s aspects and impacts.","Le chapitre 4.1 couvre les conditions environnementales qui affectent l’organisation ; le 6.1.2, ses aspects et impacts.")}
 ]}
],
quiz:[
 {q:_("ISO 14001:2026 was published on…","L’ISO 14001:2026 a été publiée le…"),o:_(["15 April 2026","16 September 2026","1 January 2025","15 April 2024"],["15 avril 2026","16 septembre 2026","1er janvier 2025","15 avril 2024"]),a:0,w:_("Three-year transition.","Transition de trois ans.")},
 {q:_("The 2026 edition adds a clause on…","L’édition 2026 ajoute un chapitre sur…"),o:_(["Planning of changes","Carbon taxes","Product prices","Hiring"],["La planification des modifications","Les taxes carbone nationales","Les prix des produits finis","Le recrutement du personnel"]),a:0,w:_("Clause 6.3.","Chapitre 6.3.")},
 {q:_("Water rationing affecting production belongs to…","Un rationnement de l’eau qui affecte la production relève…"),o:_(["Context (4.1)","Aspects (6.1.2)","Competence (7.2)","Release (8.6)"],["Du contexte (4.1)","Des aspects (6.1.2)","Des compétences (7.2)","De la libération (8.6)"]),a:0,w:_("Environmental conditions.","Conditions environnementales.")},
 {q:_("ISO 14001 can be certified…","L’ISO 14001 peut être certifiée…"),o:_(["Yes, it has requirements","No, it is guidance","Only in Europe","Only with ISO 9001"],["Oui, elle contient des exigences","Non, ce sont des lignes directrices","Seulement en Europe","Seulement avec l’ISO 9001"]),a:0,w:_("It uses “shall”.","Elle utilise « doit ».")}
]};

M[1]={id:"i14m2",t:_("Aspects, impacts and compliance obligations","Aspects, impacts et obligations de conformité"),
lessons:[
{id:"i14m2l1",min:11,t:_("Finding significant aspects","Trouver les aspects significatifs"),
 goals:_(["Tell an aspect from an impact","Score significance","Use a life cycle perspective"],["Distinguer aspect et impact","Évaluer la significativité","Adopter une perspective de cycle de vie"]),
 steps:[
 {k:"vis",v:"deck",h:_("Aspect is the cause, impact is the effect","L’aspect est la cause, l’impact est l’effet"),
  slides:[
  {l:"compare",neutral:true,h:_("Two words auditors check","Deux mots que les auditeurs vérifient"),
   left:{h:_("Environmental aspect","Aspect environnemental"),items:_(["An element of activities, products or services that interacts with the environment","Solvent use on the paint line","Water use for parts washing"],["Élément des activités, produits ou services qui interagit avec l’environnement","Usage de solvants sur la ligne de peinture","Consommation d’eau pour le lavage des pièces"])},
   right:{h:_("Environmental impact","Impact environnemental"),items:_(["A change to the environment, adverse or beneficial","Air pollution and smog formation","Less water for the city in a drought"],["Modification de l’environnement, négative ou bénéfique","Pollution de l’air et formation de smog","Moins d’eau pour la ville en période de sécheresse"])}},
  {l:"sim",h:_("Try it: scoring an aspect","Essayez : noter un aspect"),intro:_("Cordova scores severity and likelihood from 1 to 5. A score of 12 or more is significant.","Cordova note la gravité et la probabilité de 1 à 5. Un score de 12 ou plus est significatif."),
   inputs:[{k:"s",lab:_("Severity","Gravité"),min:1,max:5,step:1,v:4},{k:"l",lab:_("Likelihood","Probabilité"),min:1,max:5,step:1,v:3}],
   outs:[{lab:_("Score","Score"),f:"s*l",d:0},{lab:_("Significant? (1 = yes)","Significatif ? (1 = oui)"),f:"s*l>=12?1:0",d:0}],
   note:_("Legal requirements and interested party concerns can make an aspect significant whatever its score.","Les exigences légales et les préoccupations des parties intéressées peuvent rendre un aspect significatif, quel que soit son score.")}]},
 {k:"sort",q:_("Aspect or impact?","Aspect ou impact ?"),cats:_(["Aspect","Impact"],["Aspect","Impact"]),
  items:[[_("Discharge of washing water","Rejet des eaux de lavage"),0],[_("Contamination of the local river","Contamination de la rivière locale"),1],[_("Electricity use by CNC machines","Consommation d’électricité des machines CNC"),0],[_("Greenhouse gas emissions from the grid","Émissions de gaz à effet de serre du réseau"),1]],
  w:_("Ask: is this something we do or use (aspect), or a change it causes in the environment (impact)?","Demandez-vous : est-ce quelque chose que nous faisons ou utilisons (aspect), ou un changement qu’il provoque dans l’environnement (impact) ?")},
 {k:"num",q:_("Water use for parts washing: severity 4 (Monterrey is water-stressed), likelihood 4. With a threshold of 12, what is the score?","Consommation d’eau pour le lavage : gravité 4 (Monterrey est en stress hydrique), probabilité 4. Avec un seuil de 12, quel est le score ?"),
  a:16,tol:0,h:_("4 × 4.","4 × 4."),
  w:_("16, so significant. Significant aspects need controls, objectives where relevant, and are communicated internally.","16, donc significatif. Les aspects significatifs demandent des moyens de maîtrise, des objectifs si pertinent, et sont communiqués en interne.")},
 {k:"mcq",q:_("Cordova’s valves are used for decades and then scrapped by customers. Does ISO 14001 ask Cordova to consider this?","Les vannes de Cordova servent des décennies puis sont mises au rebut par les clients. L’ISO 14001 demande-t-elle à Cordova d’en tenir compte ?"),
  o:_(["Yes, with a life cycle perspective","No, only the factory counts","Only if customers pay","Only for food products"],["Oui, selon une perspective de cycle de vie","Non, seule l’usine compte","Seulement si les clients paient","Seulement pour l’alimentaire"]),a:0,
  w:_("A life cycle perspective covers stages Cordova can control or influence, such as design for disassembly or material choice. It does not require a full life cycle assessment.","La perspective de cycle de vie couvre les étapes que Cordova maîtrise ou influence, comme la conception pour le démontage ou le choix des matériaux. Elle n’exige pas d’analyse de cycle de vie complète.")}
 ]},
{id:"i14m2l2",min:10,t:_("Compliance obligations","Les obligations de conformité"),
 goals:_(["Build a register of compliance obligations","Include voluntary commitments","Evaluate compliance"],["Construire un registre des obligations de conformité","Inclure les engagements volontaires","Évaluer la conformité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Laws, permits and promises","Lois, autorisations et promesses"),
  slides:[
  {l:"case",stamp:_("Cordova’s register","Le registre de Cordova"),name:_("Compliance obligations","Obligations de conformité"),meta:_("Clause 6.1.3, evaluated under 9.1.2","Chapitre 6.1.3, évalué en 9.1.2"),
   facts:_(["Federal and state rules on hazardous waste handling","Wastewater discharge permit with limits on oil and pH","Air emissions limits for the paint booth","Customer code of conduct requiring annual energy and water data"],["Règles fédérales et de l’État sur les déchets dangereux","Autorisation de rejet des eaux usées avec limites d’huile et de pH","Limites d’émissions atmosphériques de la cabine de peinture","Code de conduite client exigeant des données annuelles d’énergie et d’eau"])},
  {l:"dialog",scene:_("Environmental office","Bureau environnement"),lines:[
   say(SOFIA,"Last month’s wastewater test showed oil at 18 mg/L. Our permit limit is 15.","L’analyse des eaux usées du mois dernier montre 18 mg/L d’huile. Notre limite autorisée est de 15."),
   you("Then we have a compliance issue to correct and to report in the evaluation of compliance, not to hide.","Nous avons donc un problème de conformité à corriger et à faire apparaître dans l’évaluation de la conformité, pas à cacher."),
   say(SOFIA,"And probably a skimmer that nobody cleaned in the summer.","Et probablement un déshuileur que personne n’a nettoyé cet été.")]}]},
 {k:"multi",q:_("Which belong in Cordova’s register of compliance obligations?","Lesquels figurent dans le registre des obligations de conformité de Cordova ?"),
  o:_(["Wastewater discharge permit","Hazardous waste regulations","Customer code of conduct","A competitor’s sustainability report"],["L’autorisation de rejet des eaux usées","La réglementation sur les déchets dangereux","Le code de conduite du client","Le rapport de durabilité d’un concurrent"]),a:[0,1,2],
  w:_("Compliance obligations include legal requirements and other requirements the organization must or chooses to comply with, such as customer codes it has accepted.","Les obligations de conformité incluent les exigences légales et les autres exigences auxquelles l’organisation doit ou choisit de se conformer, comme les codes clients acceptés.")},
 {k:"num",q:_("The permit limit for oil is 15 mg/L. The sample shows 18 mg/L. By what percentage is the limit exceeded?","La limite autorisée d’huile est de 15 mg/L. L’échantillon montre 18 mg/L. De quel pourcentage la limite est-elle dépassée ?"),
  a:20,tol:0,unit:_("%","%"),h:_("(18 − 15) ÷ 15 × 100.","(18 − 15) ÷ 15 × 100."),
  w:_("20%. Correct it, look for the root cause, and check whether the authority must be notified under the permit.","20 %. Il faut corriger, chercher la cause racine, et vérifier si l’autorisation impose d’informer l’autorité.")}
 ]}
],
quiz:[
 {q:_("Solvent use on a paint line is…","L’usage de solvants sur une ligne de peinture est…"),o:_(["An aspect","An impact","A policy","An objective"],["Un aspect","Un impact","Une politique","Un objectif"]),a:0,w:_("The cause.","La cause.")},
 {q:_("Severity 3, likelihood 5, threshold 12. Significant?","Gravité 3, probabilité 5, seuil 12. Significatif ?"),o:_(["Yes, score 15","No, score 8","No, score 11","Yes, score 35"],["Oui, score 15","Non, score 8","Non, score 11","Oui, score 35"]),a:0,w:_("3 × 5.","3 × 5.")},
 {q:_("A customer code of conduct Cordova accepted is…","Un code de conduite client accepté par Cordova est…"),o:_(["A compliance obligation","Irrelevant to ISO 14001","A law","An aspect"],["Une obligation de conformité","Sans rapport avec l’ISO 14001","Une loi","Un aspect"]),a:0,w:_("Other requirements.","Autres exigences.")},
 {q:_("A life cycle perspective requires…","Une perspective de cycle de vie exige…"),o:_(["Considering stages it can influence","A full LCA by an expert","Ignoring what customers do","Paying a carbon tax"],["De considérer les étapes influençables","Une ACV complète par un expert","D’ignorer ce que font les clients","De payer une taxe carbone"]),a:0,w:_("Control or influence.","Maîtrise ou influence.")}
]};

M[2]={id:"i14m3",t:_("Operational control and emergencies","Maîtrise opérationnelle et situations d’urgence"),
lessons:[
{id:"i14m3l1",min:10,t:_("Controls on the shop floor","Les moyens de maîtrise en atelier"),
 goals:_(["Apply the hierarchy of controls","Control outsourced processes","Prepare for emergencies"],["Appliquer la hiérarchie des mesures","Maîtriser les processus externalisés","Se préparer aux situations d’urgence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clause 8 for the environment","Le chapitre 8 pour l’environnement"),
  slides:[
  {l:"flow",h:_("From strongest to weakest control","Du moyen le plus fort au plus faible"),steps:[
   {h:_("Eliminate","Supprimer"),p:_("Switch to a water-based paint with no solvent.","Passer à une peinture à l’eau sans solvant.")},
   {h:_("Substitute","Remplacer"),p:_("Use a less harmful cleaning agent.","Utiliser un nettoyant moins nocif.")},
   {h:_("Engineering control","Moyen technique"),p:_("Closed-loop washing that recycles water.","Un lavage en boucle fermée qui recycle l’eau.")},
   {h:_("Procedures and training","Procédures et formation"),p:_("Instructions for draining coolant safely.","Des instructions pour vidanger le liquide de coupe.")}]},
  {l:"dialog",scene:_("Paint shop, 16:40","Atelier de peinture, 16 h 40"),lines:[
   say(SOFIA,"A 200-litre drum of solvent just tipped over near the floor drain.","Un fût de 200 litres de solvant vient de se renverser près de l’avaloir."),
   you("Spill kit, block the drain, call the response team. Then we log it and check whether anything reached the sewer.","Kit antipollution, obturer l’avaloir, appeler l’équipe d’intervention. Puis on l’enregistre et on vérifie si quelque chose a atteint l’égout."),
   say(LENA,"When did you last test this emergency plan?","Quand avez-vous testé ce plan d’urgence pour la dernière fois ?")]}]},
 {k:"order",q:_("Rank these controls for solvent emissions from strongest to weakest.","Classez ces moyens contre les émissions de solvants, du plus fort au plus faible."),
  items:_(["Switch to a solvent-free powder coating","Use a low-solvent paint","Install an extraction and treatment system","Train painters to close containers"],["Passer à une peinture poudre sans solvant","Utiliser une peinture à faible teneur en solvant","Installer une extraction et un traitement","Former les peintres à fermer les contenants"]),
  w:_("Procedures matter, but they depend on people every time. Eliminating the aspect removes the risk.","Les procédures comptent, mais dépendent des personnes à chaque fois. Supprimer l’aspect supprime le risque.")},
 {k:"mcq",q:_("Cordova outsources its hazardous waste disposal to a contractor. What does ISO 14001 expect?","Cordova sous-traite l’élimination de ses déchets dangereux. Qu’attend l’ISO 14001 ?"),
  o:_(["Control or influence the outsourced process","Nothing, it is the contractor’s job","Only a cheaper price","Stop producing waste overnight"],["Maîtriser ou influencer le processus externalisé","Rien, c’est l’affaire du prestataire","Seulement un meilleur prix","Cesser du jour au lendemain de produire des déchets"]),a:0,
  w:_("Check the contractor’s licence, keep waste transfer records, and audit them if needed. Outsourcing a process does not outsource the responsibility.","Vérifier l’agrément du prestataire, garder les bordereaux de suivi des déchets, et l’auditer si besoin. Externaliser un processus n’externalise pas la responsabilité.")},
 {k:"multi",q:_("What should Cordova’s emergency preparedness include under clause 8.2?","Que doit inclure la préparation aux situations d’urgence de Cordova selon le chapitre 8.2 ?"),
  o:_(["Planned responses to spills and fires","Periodic tests of the plan","Training of relevant people","A promise that nothing will go wrong"],["Des réponses prévues aux déversements et incendies","Des tests périodiques du plan","La formation des personnes concernées","La promesse que rien n’arrivera"]),a:[0,1,2],
  w:_("Tests show whether the plan works; after a real event or a test, the plan is reviewed.","Les tests montrent si le plan fonctionne ; après un événement réel ou un test, le plan est revu.")}
 ]}
],
quiz:[
 {q:_("The strongest control is to…","Le moyen de maîtrise le plus fort consiste à…"),o:_(["Eliminate the aspect","Train staff","Write a procedure","Post a sign"],["Supprimer l’aspect","Former le personnel","Rédiger une procédure","Afficher un panneau"]),a:0,w:_("Hierarchy of controls.","Hiérarchie des mesures.")},
 {q:_("Outsourcing waste disposal means…","Sous-traiter l’élimination des déchets signifie…"),o:_(["Still controlling the process","No more responsibility","No records needed","No compliance checks"],["Maîtriser encore le processus","Plus aucune responsabilité","Aucun enregistrement","Aucun contrôle de conformité"]),a:0,w:_("Control or influence.","Maîtrise ou influence.")},
 {q:_("Emergency plans should be…","Les plans d’urgence doivent être…"),o:_(["Tested periodically","Kept secret","Written once and forgotten","Only for fires"],["Testés périodiquement","Gardés secrets","Rédigés une fois et oubliés","Réservés aux incendies"]),a:0,w:_("Clause 8.2.","Chapitre 8.2.")},
 {q:_("A closed-loop washing system is…","Un lavage en boucle fermée est…"),o:_(["An engineering control","Elimination of the aspect","A written procedure","An environmental policy"],["Un moyen technique","Une suppression","Une procédure","Une politique"]),a:0,w:_("It reduces, not removes.","Il réduit, sans supprimer.")}
]};

M[3]={id:"i14m4",t:_("Performance, compliance and the audit","Performance, conformité et audit"),
lessons:[
{id:"i14m4l1",min:11,t:_("Proving environmental performance","Prouver la performance environnementale"),
 goals:_(["Track environmental objectives","Evaluate compliance","Handle the auditor’s findings"],["Suivre les objectifs environnementaux","Évaluer la conformité","Traiter les constats de l’auditrice"]),
 steps:[
 {k:"vis",v:"deck",h:_("Data the auditor will ask for","Les données que l’auditrice demandera"),
  slides:[
  {l:"bars",h:_("Cordova’s environmental objectives, year one","Les objectifs environnementaux de Cordova, première année"),rows:[
   {lab:_("Water use per 1,000 parts (target −20%)","Eau pour 1 000 pièces (cible −20 %)"),v:85,val:_("−17%","−17 %")},
   {lab:_("Solvent purchased (target −30%)","Solvant acheté (cible −30 %)"),v:100,val:_("−34%","−34 %")},
   {lab:_("Hazardous waste per tonne of steel (target −10%)","Déchets dangereux par tonne d’acier (cible −10 %)"),v:60,val:_("−6%","−6 %")}],
   note:_("Stakeholders now expect measurable outcomes backed by data, not just intentions; the 2026 edition puts more weight on performance.","Les parties prenantes attendent désormais des résultats mesurables étayés par des données, pas seulement des intentions ; l’édition 2026 accorde plus de poids à la performance.")},
  {l:"dialog",scene:_("Stage 2 audit, environmental office","Audit d’étape 2, bureau environnement"),lines:[
   say(LENA,"Your evaluation of compliance says “all compliant”. But your own lab report shows oil at 18 mg/L against a limit of 15.","Votre évaluation de la conformité indique « tout conforme ». Mais votre propre rapport de laboratoire montre 18 mg/L d’huile pour une limite de 15."),
   say(SOFIA,"That sample was taken before we fixed the skimmer.","Cet échantillon date d’avant la réparation du déshuileur."),
   say(LENA,"Then the evaluation should say so: the exceedance, the cause, the correction, and the later results.","Alors l’évaluation doit le dire : le dépassement, la cause, la correction et les résultats suivants.")]}]},
 {k:"spot",q:_("Lena’s notes. Tap the nonconformities.","Les notes de Lena. Touchez les non-conformités."),
  sents:_(["The evaluation of compliance reports “all compliant” despite a recorded permit exceedance.","Solvent purchases fell 34% against a 30% target.","The emergency plan for spills has never been tested.","Significant aspects are communicated to shop-floor staff in toolbox talks."],["L’évaluation de la conformité indique « tout conforme » malgré un dépassement enregistré.","Les achats de solvant ont baissé de 34 % pour un objectif de 30 %.","Le plan d’urgence en cas de déversement n’a jamais été testé.","Les aspects significatifs sont communiqués au personnel d’atelier lors de causeries."]),a:[0,2],
  w:_("An inaccurate evaluation of compliance (9.1.2) and an untested emergency plan (8.2) are both findings.","Une évaluation de la conformité inexacte (9.1.2) et un plan d’urgence jamais testé (8.2) sont deux constats.")},
 {k:"match",q:_("Link each finding to its ISO 14001 clause.","Reliez chaque constat à son chapitre ISO 14001."),
  pairs:_([["Permit exceedance hidden in the compliance evaluation","9.1.2 Evaluation of compliance"],["Spill plan never tested","8.2 Emergency preparedness and response"],["No register of legal requirements","6.1.3 Compliance obligations"],["Waste contractor’s licence never checked","8.1 Operational planning and control"]],[["Dépassement masqué dans l’évaluation de la conformité","9.1.2 Évaluation de la conformité"],["Plan de déversement jamais testé","8.2 Préparation et réponse aux situations d’urgence"],["Aucun registre des exigences légales","6.1.3 Obligations de conformité"],["Agrément du prestataire déchets jamais vérifié","8.1 Planification et maîtrise opérationnelles"]]),
  w:_("Clause numbers follow ISO 14001:2015, which the 2026 edition keeps for these requirements; check your edition.","Les numéros suivent l’ISO 14001:2015, que l’édition 2026 conserve pour ces exigences ; vérifiez votre édition.")},
 {k:"mcq",q:_("Water use fell 17% against a 20% target. How should Cordova report it in the management review?","La consommation d’eau a baissé de 17 % pour un objectif de 20 %. Comment Cordova doit-elle le présenter en revue de direction ?"),
  o:_(["Target missed, with causes and next steps","Round it up to 20%","Leave it out","Change the target after the fact"],["Objectif manqué, avec causes et suite","L’arrondir à 20 %","Ne pas en parler","Changer l’objectif après coup"]),a:0,
  w:_("Management review looks at whether objectives were achieved and decides on actions. Honest data is what makes the system credible.","La revue de direction examine l’atteinte des objectifs et décide des actions. Des données honnêtes font la crédibilité du système.")}
 ]}
],
quiz:[
 {q:_("Evaluation of compliance sits in clause…","L’évaluation de la conformité se trouve au chapitre…"),o:_(["9.1.2","6.1.2","8.2","5.2"],["9.1.2","6.1.2","8.2","5.2"]),a:0,w:_("Performance evaluation.","Évaluation des performances.")},
 {q:_("“All compliant” despite an exceedance is…","« Tout conforme » malgré un dépassement est…"),o:_(["A nonconformity","Acceptable","An opportunity","A best practice"],["Une non-conformité","Acceptable","Une piste d’amélioration","Une bonne pratique"]),a:0,w:_("Inaccurate evaluation.","Évaluation inexacte.")},
 {q:_("A missed environmental target should be…","Un objectif environnemental manqué doit être…"),o:_(["Reported with causes and actions","Rounded up to the target","Hidden from the review","Deleted from the records"],["Présenté avec causes et actions","Arrondi à l’objectif","Caché à la revue","Supprimé des enregistrements"]),a:0,w:_("Honest data.","Des données honnêtes.")},
 {q:_("An untested emergency plan breaks…","Un plan d’urgence jamais testé enfreint…"),o:_(["8.2","9.3","7.2","4.3"],["8.2","9.3","7.2","4.3"]),a:0,w:_("Emergency preparedness.","Préparation aux situations d’urgence.")}
]};

const EX=[
{q:_("When was ISO 14001:2026 published?","Quand l’ISO 14001:2026 a-t-elle été publiée ?"),o:_(["15 April 2026","16 September 2026","1 January 2026","15 April 2025"],["15 avril 2026","16 septembre 2026","1er janvier 2026","15 avril 2025"]),a:0,w:_("Replacing the 2015 edition.","En remplacement de l’édition 2015.")},
{q:_("What does ISO 14001:2026 replace?","Que remplace l’ISO 14001:2026 ?"),o:_(["The 2015 edition and 2024 amendment","ISO 9001 for quality management","ISO 50001 for energy use","Local environmental laws"],["L’édition 2015 et son amendement de 2024","L’ISO 9001","L’ISO 50001","Les lois environnementales locales"]),a:0,w:_("The climate amendment is built in.","L’amendement climat est intégré.")},
{q:_("Which changes does the 2026 edition bring?","Quels changements apporte l’édition 2026 ?"),o:_(["Planning of changes (6.3)","A broader view of environmental conditions","An expanded guidance annex","Mandatory third-party LCAs"],["La planification des modifications (6.3)","Une vision élargie des conditions environnementales","Une annexe explicative enrichie","Des ACV tierces obligatoires"]),a:[0,1,2],w:_("Changes are moderate.","Des changements modérés.")},
{q:_("How long is the expected transition to ISO 14001:2026?","Quelle est la durée prévue de la transition vers l’ISO 14001:2026 ?"),o:_(["Three years","Six months","One year","Ten years"],["Trois ans","Six mois","Un an","Dix ans"]),a:0,w:_("Set by the accreditation community.","Fixée par les organismes d’accréditation.")},
{q:_("Which is an environmental aspect?","Lequel est un aspect environnemental ?"),o:_(["Discharge of washing water","River contamination","Smog formation","Loss of biodiversity"],["Le rejet des eaux de lavage","La contamination de la rivière","La formation de smog","La perte de biodiversité"]),a:0,w:_("The others are impacts.","Les autres sont des impacts.")},
{q:_("Severity 4, likelihood 4, threshold 12. What is the outcome?","Gravité 4, probabilité 4, seuil 12. Quel est le résultat ?"),o:_(["16, significant","8, not significant","12, borderline only","44, significant"],["16, significatif","8, non significatif","12, seulement limite","44, significatif"]),a:0,w:_("4 × 4.","4 × 4.")},
{q:_("What can make an aspect significant whatever its score?","Qu’est-ce qui peut rendre un aspect significatif quel que soit son score ?"),o:_(["A legal requirement","The colour of the product","The day of the week","The auditor’s mood"],["Une exigence légale","La couleur du produit","Le jour de la semaine","L’humeur de l’auditeur"]),a:0,w:_("Or interested party concerns.","Ou les préoccupations des parties intéressées.")},
{q:_("What does a life cycle perspective require?","Qu’exige une perspective de cycle de vie ?"),o:_(["Considering stages it can influence","A full LCA, certified by experts","Only the factory’s own impacts","Nothing at all for parts makers"],["Considérer les étapes influençables","Une ACV complète certifiée","Les seuls impacts de l’usine","Rien pour les fabricants de pièces"]),a:0,w:_("Control or influence.","Maîtrise ou influence.")},
{q:_("Which are compliance obligations?","Lesquelles sont des obligations de conformité ?"),o:_(["A discharge permit","Hazardous waste law","A customer code it accepted","A rival’s marketing claim"],["Une autorisation de rejet","La loi sur les déchets dangereux","Un code client accepté","Une allégation d’un concurrent"]),a:[0,1,2],w:_("Legal and other requirements.","Exigences légales et autres.")},
{q:_("Oil at 18 mg/L against a 15 mg/L limit. By how much is it exceeded?","Huile à 18 mg/L pour une limite de 15 mg/L. De combien est-elle dépassée ?"),o:_(["20%","3%","18%","83%"],["20 %","3 %","18 %","83 %"]),a:0,w:_("3 ÷ 15.","3 ÷ 15.")},
{q:_("Which control is strongest for solvent emissions?","Quel moyen est le plus fort contre les émissions de solvants ?"),o:_(["Switch to solvent-free coating","Train painters again","Post warning signs","Write a new procedure"],["Passer à un revêtement sans solvant","Former à nouveau les peintres","Afficher des panneaux de danger","Rédiger une nouvelle procédure"]),a:0,w:_("Eliminate first.","Supprimer d’abord.")},
{q:_("What does outsourcing hazardous waste disposal mean for Cordova?","Que signifie pour Cordova la sous-traitance de l’élimination des déchets dangereux ?"),o:_(["It must still control or influence it","It loses all responsibility","No records are needed","It can skip legal checks"],["Elle doit encore la maîtriser ou l’influencer","Elle n’a plus aucune responsabilité","Aucun enregistrement n’est utile","Elle peut sauter les contrôles légaux"]),a:0,w:_("Clause 8.1.","Chapitre 8.1.")},
{q:_("What should emergency preparedness include?","Que doit inclure la préparation aux situations d’urgence ?"),o:_(["Planned responses","Periodic tests","Training","A no-incident guarantee"],["Des réponses prévues","Des tests périodiques","De la formation","Une garantie zéro incident"]),a:[0,1,2],w:_("Clause 8.2.","Chapitre 8.2.")},
{q:_("Which clause covers evaluation of compliance?","Quel chapitre traite de l’évaluation de la conformité ?"),o:_(["9.1.2","6.1.2","8.1","10.2"],["9.1.2","6.1.2","8.1","10.2"]),a:0,w:_("Performance evaluation.","Évaluation des performances.")},
{q:_("An evaluation says “all compliant” despite a recorded exceedance. What is this?","Une évaluation indique « tout conforme » malgré un dépassement enregistré. Qu’est-ce ?"),o:_(["A nonconformity","Acceptable practice","An opportunity","Not an audit issue"],["Une non-conformité","Une pratique acceptable","Une piste d’amélioration","Hors du champ de l’audit"]),a:0,w:_("Inaccurate evaluation.","Évaluation inexacte.")},
{q:_("Which clause holds the register of environmental aspects?","Quel chapitre contient le registre des aspects environnementaux ?"),o:_(["6.1.2","9.2","7.4","5.3"],["6.1.2","9.2","7.4","5.3"]),a:0,w:_("Environmental aspects.","Aspects environnementaux.")},
{q:_("Water rationing that could stop production relates to…","Un rationnement de l’eau qui pourrait arrêter la production relève…"),o:_(["Context and conditions","Product release","Staff competence","Document control"],["Contexte et conditions","Libération des produits","Compétences du personnel","Maîtrise documentaire"]),a:0,w:_("Clause 4.1.","Chapitre 4.1.")},
{q:_("What must an ISO 14001 environmental policy commit to?","À quoi doit s’engager une politique environnementale ISO 14001 ?"),o:_(["Protect the environment, meet obligations","Maximize profit for shareholders","Reach zero emissions this year","Avoid all external audits"],["Protéger l’environnement, respecter ses obligations","Maximiser le profit des actionnaires","Atteindre zéro émission cette année","Éviter tout audit externe"]),a:0,w:_("Plus continual improvement.","Plus l’amélioration continue.")},
{q:_("A target was missed by 3 points. What should the management review do?","Un objectif a été manqué de 3 points. Que doit faire la revue de direction ?"),o:_(["Look at causes, decide actions","Round the result up to target","Remove the target entirely","Ignore it until next year"],["Examiner les causes, décider d’actions","Arrondir le résultat à l’objectif","Supprimer complètement l’objectif","L’ignorer jusqu’à l’an prochain"]),a:0,w:_("Honest data.","Des données honnêtes.")},
{q:_("Which is an engineering control?","Lequel est un moyen technique ?"),o:_(["Closed-loop water recycling","A training session for staff","A warning poster on the wall","A new environmental policy"],["Recyclage de l’eau en boucle fermée","Une formation du personnel","Une affiche d’avertissement","Une nouvelle politique environnementale"]),a:0,w:_("Reduces the aspect physically.","Réduit physiquement l’aspect.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i14={id:"i14",label:_("ISO TRACK · ISO 14001","PARCOURS ISO · ISO 14001"),
 t:_("ISO 14001:2026 Environmental Management","Le management environnemental ISO 14001:2026"),
 d:_("ISO 14001:2026 in practice: what changed in April 2026, environmental conditions and context, aspects and impacts with significance scoring, compliance obligations, the hierarchy of controls, outsourced processes and emergencies, objectives, evaluation of compliance and the certification audit. Played at a parts maker in water-stressed Monterrey.","L’ISO 14001:2026 en pratique : ce qui a changé en avril 2026, conditions environnementales et contexte, aspects et impacts avec notation de la significativité, obligations de conformité, hiérarchie des mesures, processus externalisés et urgences, objectifs, évaluation de la conformité et audit de certification. Joué chez un fabricant de pièces de Monterrey, en stress hydrique."),
 case:{icon:"💧",name:"Cordova Components",h:_("A water-stressed city and a solvent spill","Une ville en stress hydrique et un déversement de solvant"),p:_("You score Cordova’s environmental aspects, deal with a wastewater exceedance and a solvent spill, and defend the compliance evaluation in front of the lead auditor.","Vous évaluez les aspects environnementaux de Cordova, gérez un dépassement d’eaux usées et un déversement de solvant, et défendez l’évaluation de la conformité face à l’auditrice principale.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 14001 certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO 14001 ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i14=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i14");
})();
