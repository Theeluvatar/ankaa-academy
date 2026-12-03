/* ISO track: ISO/UNDP 53001:2026 Management systems for the UN Sustainable Development Goals. Dec 2026.
   Launched by ISO and UNDP on 28 September 2026; first edition 2026. ISO/UNDP 53002 gives implementation guidance.
   Clause references use the Harmonized Structure (clauses 4 to 10); check the published text for detail.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO, UNDP or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const MARTA={name:_("Marta Klein","Marta Klein"),role:_("Customer sustainability buyer","Acheteuse durabilité chez le client"),c:"#A8576A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i53m1",t:_("From SDG logos to a management system","Des logos ODD à un système de management"),
lessons:[
{id:"i53m1l1",min:10,t:_("What ISO/UNDP 53001 is","Ce qu’est l’ISO/UNDP 53001"),
 goals:_(["Place 53001 among other standards","Tell 53001 from 53002","Spot SDG-washing"],["Situer la 53001 parmi les autres normes","Distinguer 53001 et 53002","Repérer le « SDG-washing »"]),
 steps:[
 {k:"vis",v:"deck",h:_("Eleven coloured squares","Onze carrés de couleur"),
  intro:_("Cordova’s sustainability brochure shows eleven SDG icons on its back page. Nobody can say what the company does for any of them. The European customer has just asked suppliers how they manage their contribution to the SDGs.","La brochure développement durable de Cordova affiche onze icônes ODD en dernière page. Personne ne sait dire ce que l’entreprise fait pour aucune d’elles. Le client européen vient de demander à ses fournisseurs comment ils pilotent leur contribution aux ODD."),
  slides:[
  {l:"big",kick:_("Launched on 28 September 2026","Lancée le 28 septembre 2026"),big:_("ISO/UNDP 53001 is the first international standard with requirements for a management system to optimize an organization’s contribution to the Sustainable Development Goals.","L’ISO/UNDP 53001 est la première norme internationale fixant des exigences pour un système de management qui optimise la contribution d’une organisation aux Objectifs de développement durable."),sub:_("Developed by ISO with UNDP. It follows the same structure as ISO 9001, 14001 and 45001, so it can sit in an integrated system.","Élaborée par l’ISO avec le PNUD. Elle suit la même structure que les ISO 9001, 14001 et 45001 et peut donc s’intégrer à un système existant.")},
  {l:"compare",neutral:true,h:_("Two companion documents","Deux documents complémentaires"),
   left:{h:_("ISO/UNDP 53001","ISO/UNDP 53001"),items:_(["Requirements (“shall”)","Can be audited and certified","Built on the Harmonized Structure"],["Exigences (« doit »)","Peut être auditée et certifiée","Fondée sur la structure harmonisée"])},
   right:{h:_("ISO/UNDP 53002","ISO/UNDP 53002"),items:_(["Guidance on implementing 53001","At final draft stage, due around the end of 2026","Not for certification"],["Lignes directrices pour mettre en œuvre la 53001","Au stade de projet final, attendue vers fin 2026","Non certifiable"])}},
  {l:"dialog",scene:_("Strategy meeting","Réunion stratégique"),lines:[
   say(DIEGO,"We already support eleven SDGs. Look at the brochure.","On soutient déjà onze ODD. Regardez la brochure."),
   say(MARTA,"Our auditors call that SDG-washing. Which goals do you affect most, positively and negatively, and how do you know?","Nos auditeurs appellent ça du SDG-washing. Sur quels objectifs avez-vous le plus d’effet, en bien et en mal, et comment le savez-vous ?"),
   you("53001 starts there: determine where our real impacts are, including the negative ones, and manage those, not a wall of logos.","La 53001 commence par là : déterminer où sont nos impacts réels, y compris négatifs, et les piloter, pas un mur de logos.")]}]},
 {k:"spot",q:_("Tap the brochure claims that look like SDG-washing.","Touchez les affirmations de la brochure qui ressemblent à du SDG-washing."),
  sents:_(["We contribute to all 17 SDGs through our daily operations.","Our water use per part fell 18% since 2024, measured on site meters.","Our products support SDG 13 Climate Action.","We paid all suppliers within 30 days in 2026, against 64 days in 2023."],["Nous contribuons aux 17 ODD par nos activités quotidiennes.","Notre consommation d’eau par pièce a baissé de 18 % depuis 2024, mesurée par compteurs.","Nos produits soutiennent l’ODD 13 Action climatique.","Nous avons payé tous nos fournisseurs sous 30 jours en 2026, contre 64 jours en 2023."]),a:[0,2],
  w:_("Vague claims with no evidence, boundary or target are what the standard is designed to replace. The measured claims could support SDG targets 6.4 and 8.3 honestly.","Les affirmations vagues, sans preuve, périmètre ni cible, sont ce que la norme veut remplacer. Les affirmations mesurées peuvent appuyer honnêtement les cibles 6.4 et 8.3.")},
 {k:"mcq",q:_("What makes 53001 different from simply mapping activities to SDG icons?","Qu’est-ce qui distingue la 53001 d’une simple mise en correspondance avec les icônes ODD ?"),
  o:_(["Requirements to plan, measure and improve contribution","A licence to use the official SDG logos","A ranking of companies by SDG score","A legal duty in every UN member state"],["Des exigences pour planifier, mesurer et améliorer la contribution","Une licence d’usage des logos ODD officiels","Un classement des entreprises par score ODD","Une obligation légale dans tous les pays de l’ONU"]),a:0,
  w:_("It is a management system: policy, objectives, operational control, monitoring and improvement.","C’est un système de management : politique, objectifs, maîtrise opérationnelle, surveillance et amélioration.")}
 ]},
{id:"i53m1l2",min:10,t:_("Determining SDG impacts and priorities","Déterminer impacts et priorités ODD"),
 goals:_(["Assess positive and negative impacts","See connections and trade-offs","Prioritize where you matter most"],["Évaluer impacts positifs et négatifs","Voir liens et arbitrages","Prioriser là où l’on compte le plus"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where Cordova really matters","Là où Cordova compte vraiment"),
  slides:[
  {l:"flow",h:_("A practical prioritization","Une priorisation concrète"),steps:[
   {h:_("Value chain map","Cartographie de la chaîne"),p:_("From steel and paint suppliers to truck makers and end of life.","Des fournisseurs d’acier et de peinture aux constructeurs et à la fin de vie.")},
   {h:_("Impacts on SDG targets","Impacts sur les cibles ODD"),p:_("At target level (e.g. 6.4 water efficiency), positive and negative.","Au niveau des cibles (par ex. 6.4 efficacité de l’eau), positifs et négatifs.")},
   {h:_("Scale, severity, influence","Ampleur, gravité, influence"),p:_("How big, how serious, how much Cordova can change it.","Quelle taille, quelle gravité, quelle capacité d’action de Cordova.")},
   {h:_("Connections","Interactions"),p:_("Synergies and trade-offs between goals.","Synergies et arbitrages entre objectifs.")},
   {h:_("Priorities","Priorités"),p:_("A short list the system will manage.","Une liste courte que le système pilotera.")}]},
  {l:"bars",h:_("Cordova’s prioritization scores (out of 25)","Scores de priorisation de Cordova (sur 25)"),rows:[{lab:_("6.4 Water efficiency in a stressed basin","6.4 Efficacité de l’eau en bassin sous stress"),v:22,val:_("22","22")},{lab:_("8.8 Safe working environments","8.8 Environnements de travail sûrs"),v:20,val:_("20","20")},{lab:_("SDG 13: emissions and climate","ODD 13 : émissions et climat"),v:18,val:_("18","18")},{lab:_("4.4 Skills for technical jobs","4.4 Compétences techniques"),v:12,val:_("12","12")},{lab:_("15.5 Biodiversity","15.5 Biodiversité"),v:6,val:_("6","6")}],note:_("Severity × influence, scored with workers, neighbours and the customer.","Gravité × influence, notés avec salariés, riverains et client.")}]},
 {k:"mcq",q:_("Cordova plans to cut water use by switching the parts washer to an air-dry system that uses 30% more electricity. What does 53001 expect?","Cordova envisage de réduire l’eau en passant le lavage à un séchage à l’air qui consomme 30 % d’électricité en plus. Qu’attend la 53001 ?"),
  o:_(["Assess the trade-off between water and climate goals","Pursue water only, since it scores highest","Avoid any change that affects two goals","Report only the water benefit externally"],["Évaluer l’arbitrage entre objectifs eau et climat","Viser l’eau seule, son score est le plus haut","Éviter tout changement touchant deux objectifs","Ne communiquer que le gain en eau"]),a:0,
  w:_("The standard asks organizations to understand interconnections and trade-offs instead of treating each goal separately.","La norme demande de comprendre les interactions et arbitrages au lieu de traiter chaque objectif isolément.")},
 {k:"multi",q:_("Who should Cordova involve when assessing its SDG impacts?","Qui Cordova doit-elle associer à l’évaluation de ses impacts ODD ?"),
  o:_(["Workers and their representatives","Neighbouring communities sharing the aquifer","Key customers and suppliers","Only the marketing department"],["Les salariés et leurs représentants","Les riverains qui partagent la nappe","Les principaux clients et fournisseurs","Seulement le service marketing"]),a:[0,1,2],
  w:_("People affected by impacts, not only those who benefit from good news, are relevant interested parties.","Les personnes touchées par les impacts, pas seulement celles qui profitent des bonnes nouvelles, sont des parties intéressées pertinentes.")}
 ]}
],
quiz:[
 {q:_("ISO/UNDP 53001 was launched in…","L’ISO/UNDP 53001 a été lancée en…"),o:_(["September 2026","January 2015","March 2024","June 2030"],["Septembre 2026","Janvier 2015","Mars 2024","Juin 2030"]),a:0,w:_("At the ISO Annual Meeting.","À l’assemblée annuelle de l’ISO.")},
 {q:_("Which document gives implementation guidance?","Quel document donne des lignes directrices de mise en œuvre ?"),o:_(["ISO/UNDP 53002","ISO 14064-1","ISO 9004","ISO 19011"],["ISO/UNDP 53002","ISO 14064-1","ISO 9004","ISO 19011"]),a:0,w:_("53001 has the requirements.","La 53001 contient les exigences.")},
 {q:_("“We contribute to all 17 SDGs” is…","« Nous contribuons aux 17 ODD » est…"),o:_(["A typical SDG-washing claim","Strong audit evidence","Required by the standard","A measured target"],["Une allégation typique de SDG-washing","Une preuve d’audit solide et suffisante","Une formulation exigée par la norme","Une cible mesurée et datée"]),a:0,w:_("No evidence or target.","Ni preuve ni cible.")},
 {q:_("Impacts should be assessed at the level of…","Les impacts s’évaluent au niveau des…"),o:_(["SDG targets, positive and negative","SDG logos and icons only","Individual marketing campaigns","The company’s share price"],["Cibles ODD, positifs et négatifs","Seuls logos et icônes ODD","Campagnes marketing une à une","Cours de bourse de l’entreprise"]),a:0,w:_("E.g. target 6.4.","Par ex. cible 6.4.")}
]};

M[1]={id:"i53m2",t:_("Building the system","Construire le système"),
lessons:[
{id:"i53m2l1",min:10,t:_("Policy, objectives and integration","Politique, objectifs et intégration"),
 goals:_(["Write SDG objectives tied to targets","Integrate with existing systems","Assign responsibilities"],["Rédiger des objectifs reliés aux cibles","Intégrer aux systèmes existants","Attribuer les responsabilités"]),
 steps:[
 {k:"vis",v:"deck",h:_("Not a fourth system","Pas un quatrième système"),
  slides:[
  {l:"dialog",scene:_("Integration workshop","Atelier d’intégration"),lines:[
   say(SOFIA,"We already run 9001, 14001 and 45001. I can’t maintain a fourth set of documents.","On gère déjà 9001, 14001 et 45001. Je ne peux pas tenir un quatrième jeu de documents."),
   you("You don’t have to. Clauses 4 to 10 are the same structure. Water already sits in 14001, safety in 45001. 53001 adds the SDG lens: impacts on people and planet, targets, and how they connect.","Pas besoin. Les articles 4 à 10 ont la même structure. L’eau est déjà dans la 14001, la sécurité dans la 45001. La 53001 ajoute le prisme ODD : impacts sur les personnes et la planète, cibles, et leurs liens."),
   say(DIEGO,"So one policy, one management review, one internal audit programme.","Donc une politique, une revue de direction, un programme d’audit interne.")]},
  {l:"icons",h:_("A good SDG objective","Un bon objectif ODD"),items:[
   {ic:"target",h:_("Linked to a target","Relié à une cible"),p:_("“Contributes to SDG target 6.4.”","« Contribue à la cible ODD 6.4. »")},
   {ic:"chart",h:_("Measurable","Mesurable"),p:_("Litres per part, with a baseline year.","Litres par pièce, avec une année de référence.")},
   {ic:"clock",h:_("Time-bound","Daté"),p:_("−30% by 2029.","−30 % d’ici 2029.")},
   {ic:"tag",h:_("Owned","Avec responsable"),p:_("Sofía, with a budget and a plan.","Sofía, avec un budget et un plan.")}]}]},
 {k:"spot",q:_("Tap the objectives that do not meet the standard’s spirit.","Touchez les objectifs qui ne respectent pas l’esprit de la norme."),
  sents:_(["Reduce water use per part by 30% by 2029 against 2024, contributing to target 6.4.","Promote the SDGs internally.","Cut the lost-time injury rate to below 1.0 by 2028, contributing to target 8.8.","Be a leader in sustainable development."],["Réduire l’eau par pièce de 30 % d’ici 2029 par rapport à 2024, en contribuant à la cible 6.4.","Promouvoir les ODD en interne.","Ramener le taux d’accidents avec arrêt sous 1,0 d’ici 2028, en contribuant à la cible 8.8.","Être un leader du développement durable."]),a:[1,3],
  w:_("Objectives need a measure, a date and a link to the impacts identified.","Les objectifs exigent une mesure, une date et un lien avec les impacts identifiés.")},
 {k:"order",q:_("Order the integration steps.","Ordonnez les étapes d’intégration."),
  items:_(["Extend the context and interested parties analysis to SDG impacts","Update the integrated policy with an SDG commitment","Set SDG objectives linked to targets and owners","Add SDG indicators to monitoring and internal audit","Review SDG performance in the joint management review"],["Étendre l’analyse du contexte et des parties intéressées aux impacts ODD","Mettre à jour la politique intégrée avec un engagement ODD","Fixer des objectifs ODD reliés aux cibles, avec responsables","Ajouter les indicateurs ODD à la surveillance et à l’audit interne","Examiner la performance ODD dans la revue de direction commune"]),
  w:_("Same Harmonized Structure, applied once.","Même structure harmonisée, appliquée une fois.")}
 ]},
{id:"i53m2l2",min:10,t:_("Measuring contribution honestly","Mesurer honnêtement la contribution"),
 goals:_(["Separate outputs from outcomes","Report negative impacts too","Avoid claiming others’ results"],["Distinguer réalisations et résultats","Rendre compte aussi des impacts négatifs","Ne pas s’attribuer les résultats des autres"]),
 steps:[
 {k:"vis",v:"deck",h:_("The apprenticeship numbers","Les chiffres de l’apprentissage"),
  slides:[
  {l:"flow",h:_("From activity to impact","De l’activité à l’impact"),steps:[
   {h:_("Input","Moyens"),p:_("120,000 spent on a technical apprenticeship scheme.","120 000 investis dans un programme d’apprentissage technique.")},
   {h:_("Output","Réalisation"),p:_("40 apprentices trained this year.","40 apprentis formés cette année.")},
   {h:_("Outcome","Résultat"),p:_("31 hired into skilled jobs within six months.","31 embauchés à des postes qualifiés sous six mois.")},
   {h:_("Impact","Impact"),p:_("Higher local incomes over time; shared with schools and other employers.","Hausse durable des revenus locaux ; partagée avec écoles et autres employeurs.")}]},
  {l:"dialog",scene:_("Drafting the SDG report","Rédaction du rapport ODD"),lines:[
   say(DIEGO,"Let’s say we created 40 skilled jobs.","Disons qu’on a créé 40 emplois qualifiés."),
   you("We trained 40 and 31 were hired, 12 of them by other firms. We can say that, and that schools and the state co-funded it.","On en a formé 40 et 31 ont été embauchés, dont 12 par d’autres entreprises. On peut dire ça, et que les écoles et l’État ont cofinancé."),
   say(MARTA,"And the negative side? Your water story should mention you still draw from a stressed aquifer.","Et le côté négatif ? Votre récit sur l’eau doit mentionner que vous puisez encore dans une nappe sous stress.")]}]},
 {k:"num",q:_("Of 40 apprentices, 31 were hired into skilled jobs within six months. What percentage is that?","Sur 40 apprentis, 31 ont été embauchés à des postes qualifiés sous six mois. Quel pourcentage ?"),a:77.5,tol:0.1,unit:"%",
  w:_("31 ÷ 40 = 0.775, so 77.5%. An outcome rate is more meaningful than the 40 trained.","31 ÷ 40 = 0,775, soit 77,5 %. Un taux de résultat parle davantage que les 40 formés.")},
 {k:"sort",q:_("Output or outcome?","Réalisation ou résultat ?"),cats:_(["Output","Outcome"],["Réalisation","Résultat"]),
  items:[[_("40 apprentices trained","40 apprentis formés"),0],[_("31 apprentices in skilled jobs after six months","31 apprentis en poste qualifié après six mois"),1],[_("A water recycling unit installed","Une unité de recyclage d’eau installée"),0],[_("Water drawn from the aquifer down 18%","Prélèvement dans la nappe en baisse de 18 %"),1]],
  w:_("Report outcomes where you can, and be clear about what others contributed.","Rendre compte des résultats quand c’est possible, en étant clair sur la part des autres.")}
 ]}
],
quiz:[
 {q:_("53001 shares its clause structure with…","La 53001 partage sa structure avec…"),o:_(["ISO 9001, 14001 and 45001","GRI and ESRS only","ISO 26000 guidance","No other standards"],["ISO 9001, 14001 et 45001","GRI et ESRS seulement","Les lignes directrices ISO 26000","Aucune autre norme"]),a:0,w:_("Harmonized Structure.","Structure harmonisée.")},
 {q:_("“Promote the SDGs internally” lacks…","« Promouvoir les ODD en interne » manque de…"),o:_(["A measure and a date","Enough enthusiasm","An official logo","A catchy slogan"],["Mesure et date","Enthousiasme","Logo","Slogan"]),a:0,w:_("Not an objective.","Pas un objectif.")},
 {q:_("31 apprentices hired is…","31 apprentis embauchés est…"),o:_(["An outcome","An input","An output","An activity"],["Un résultat","Un moyen","Une réalisation","Une activité"]),a:0,w:_("A change achieved.","Un changement obtenu.")},
 {q:_("Honest SDG reporting includes…","Un rapport ODD honnête inclut…"),o:_(["Negative impacts too","Only success stories","Others’ results as yours","All 17 SDG logos"],["Aussi les impacts négatifs","Seulement les réussites","Les résultats des autres","Les 17 logos ODD"]),a:0,w:_("Balance.","Équilibre.")}
]};

M[2]={id:"i53m3",t:_("Audit and assurance","Audit et assurance"),
lessons:[
{id:"i53m3l1",min:10,t:_("Auditing an SDG management system","Auditer un système de management ODD"),
 goals:_(["Know what auditors look for","Prepare evidence of impact determination","Grade findings"],["Savoir ce que cherchent les auditeurs","Préparer les preuves de la détermination des impacts","Classer les constats"]),
 steps:[
 {k:"vis",v:"deck",h:_("Lena asks about the aquifer","Lena interroge sur la nappe"),
  slides:[
  {l:"dialog",scene:_("First 53001 audit","Premier audit 53001"),lines:[
   say(LENA,"Your impact assessment rates biodiversity at 6 out of 25. The plant borders a dry riverbed listed as habitat. Who scored it?","Votre évaluation note la biodiversité 6 sur 25. L’usine borde un lit de rivière asséché classé habitat. Qui l’a noté ?"),
   say(SOFIA,"Our team, from a desk review.","Notre équipe, sur dossier."),
   say(LENA,"No ecologist and no local stakeholders. The method is fine; its application here is weak.","Ni écologue ni parties prenantes locales. La méthode est correcte ; son application ici est faible."),
   you("We’ll reassess with the state environment agency and the neighbourhood association, and record the result in the next review.","On réévalue avec l’agence environnementale de l’État et l’association de quartier, et on consigne le résultat à la prochaine revue.")]}]},
 {k:"sort",q:_("Grade the findings.","Classez les constats."),cats:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration"]),
  items:[[_("No determination of SDG impacts at all; objectives copied from a brochure","Aucune détermination des impacts ODD ; objectifs copiés d’une brochure"),0],[_("Biodiversity scored without affected stakeholders","Biodiversité notée sans les parties prenantes concernées"),1],[_("SDG indicators could be shown on the plant dashboard","Les indicateurs ODD pourraient figurer au tableau de bord"),2],[_("One SDG objective has no named owner","Un objectif ODD n’a pas de responsable nommé"),1]],
  w:_("Missing the core process is major; weaknesses in applying it are usually minor.","L’absence du processus central est majeure ; les faiblesses d’application sont en général mineures.")},
 {k:"mcq",q:_("What does a 53001 certificate tell the customer?","Que dit un certificat 53001 au client ?"),
  o:_(["The system for managing SDG contribution conforms","Cordova has achieved the SDGs it chose","Cordova’s products are carbon neutral","Cordova ranks among the top SDG performers"],["Le système de pilotage de la contribution est conforme","Cordova a atteint les ODD choisis","Les produits de Cordova sont neutres en carbone","Cordova figure parmi les meilleurs en ODD"]),a:0,
  w:_("Like other management system certificates, it attests to the system, not to outcomes or product claims.","Comme les autres certificats de système, il atteste du système, pas des résultats ni des allégations produit.")}
 ]},
{id:"i53m3l2",min:9,t:_("Linking 53001 to reporting","Relier la 53001 au reporting"),
 goals:_(["Connect 53001 to GRI and impact materiality","Use the system for credible disclosures","Avoid overclaiming certification"],["Relier la 53001 au GRI et à la matérialité d’impact","Utiliser le système pour des publications crédibles","Ne pas surinterpréter la certification"]),
 steps:[
 {k:"vis",v:"deck",h:_("One assessment, several uses","Une évaluation, plusieurs usages"),
  slides:[
  {l:"icons",h:_("How the pieces fit","Comment tout s’articule"),items:[
   {ic:"search",h:_("Impact determination","Détermination des impacts"),p:_("Close to the impact materiality logic of GRI 3 and ESRS.","Proche de la logique de matérialité d’impact de GRI 3 et des ESRS.")},
   {ic:"doc",h:_("Reporting","Reporting"),p:_("GRI or ESRS disclose; 53001 manages what is disclosed.","GRI ou ESRS publient ; la 53001 pilote ce qui est publié.")},
   {ic:"check",h:_("Assurance","Assurance"),p:_("A working system makes data easier to assure.","Un système qui fonctionne facilite l’assurance des données.")}]}]},
 {k:"mcq",q:_("Which statement may Cordova put in its report once certified?","Quelle phrase Cordova peut-elle mettre dans son rapport une fois certifiée ?"),
  o:_(["Our SDG management system is certified to ISO/UNDP 53001","Cordova is certified as an SDG-compliant company","UNDP endorses Cordova’s products","Our parts are certified to advance the SDGs"],["Notre système de management ODD est certifié ISO/UNDP 53001","Cordova est certifiée entreprise conforme aux ODD","Le PNUD cautionne les produits de Cordova","Nos pièces sont certifiées pour faire avancer les ODD"]),a:0,
  w:_("Name the standard and say it covers the management system. Do not imply product certification or endorsement.","Nommer la norme et dire qu’elle couvre le système de management. Ne pas suggérer une certification produit ni une caution.")},
 {k:"fill",q:_("Complete the board briefing.","Complétez la note au conseil."),
  text:_("53001 helps us find our real {0} on SDG targets, set measurable {1}, manage {2} between goals and report {3} as well as positive results.","La 53001 nous aide à trouver nos vrais {0} sur les cibles ODD, fixer des {1} mesurables, gérer les {2} entre objectifs et publier aussi les impacts {3}."),
  bank:_(["impacts","objectives","trade-offs","negative impacts","logos","slogans","rankings","awards"],["impacts","objectifs","arbitrages","négatifs","logos","slogans","classements","trophées"]),a:[0,1,2,3],
  w:_("That is the difference between SDG management and SDG marketing.","C’est la différence entre pilotage ODD et marketing ODD.")}
 ]}
],
quiz:[
 {q:_("A 53001 certificate attests to…","Un certificat 53001 atteste…"),o:_(["The management system","SDG outcomes achieved","Product neutrality","A UNDP endorsement"],["Du système de management","Des ODD atteints","De la neutralité des produits","D’une caution du PNUD"]),a:0,w:_("System, not outcomes.","Système, pas résultats.")},
 {q:_("No determination of SDG impacts at all is…","L’absence totale de détermination des impacts ODD est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Acceptable in year one"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Acceptable la première année"]),a:0,w:_("Core process missing.","Processus central absent.")},
 {q:_("53001 impact determination is close to…","La détermination des impacts de la 53001 est proche de…"),o:_(["Impact materiality in GRI 3","Financial audit sampling","Product testing","Credit scoring"],["La matérialité d’impact de GRI 3","L’échantillonnage d’audit financier","Les essais produits","La notation de crédit"]),a:0,w:_("Shared logic.","Logique commune.")},
 {q:_("“UNDP endorses our products” is…","« Le PNUD cautionne nos produits » est…"),o:_(["A misleading claim","An accurate claim","Required wording","A neutral statement"],["Une allégation trompeuse","Une allégation exacte","Une formulation obligatoire","Une phrase neutre"]),a:0,w:_("No endorsement.","Aucune caution.")}
]};

const EX=[
{q:_("What is ISO/UNDP 53001?","Qu’est-ce que l’ISO/UNDP 53001 ?"),o:_(["Requirements for an SDG management system","A guide to writing SDG reports","A product label for the SDGs","A UN treaty on sustainable development"],["Des exigences pour un système de management ODD","Un guide de rédaction de rapports ODD","Un label produit pour les ODD","Un traité de l’ONU"]),a:0,w:_("Launched September 2026.","Lancée en septembre 2026.")},
{q:_("Who developed ISO/UNDP 53001?","Qui a élaboré l’ISO/UNDP 53001 ?"),o:_(["ISO with UNDP","GRI with the ISSB","The European Commission","The OECD alone"],["L’ISO avec le PNUD","Le GRI avec l’ISSB","La Commission européenne","L’OCDE seule"]),a:0,w:_("Joint standard.","Norme conjointe.")},
{q:_("What is the role of ISO/UNDP 53002?","Quel est le rôle de l’ISO/UNDP 53002 ?"),o:_(["Implementation guidance for 53001","Requirements for certification bodies","A list of approved SDG claims","A scoring method for investors"],["Lignes directrices de mise en œuvre de la 53001","Exigences pour les organismes certificateurs","Une liste d’allégations approuvées","Une méthode de notation pour investisseurs"]),a:0,w:_("Not certifiable.","Non certifiable.")},
{q:_("Why does 53001 integrate easily with ISO 9001, 14001 and 45001?","Pourquoi la 53001 s’intègre-t-elle facilement aux ISO 9001, 14001 et 45001 ?"),o:_(["It uses the Harmonized Structure","It replaces all of them","It has no clauses","It is written by the same auditors"],["Elle utilise la structure harmonisée","Elle les remplace toutes","Elle n’a pas d’articles","Les mêmes auditeurs l’ont écrite"]),a:0,w:_("Clauses 4 to 10.","Articles 4 à 10.")},
{q:_("Which claims look like SDG-washing?","Quelles allégations ressemblent à du SDG-washing ?"),o:_(["We contribute to all 17 SDGs","Our products support SDG 13","We are an SDG leader","Water per part fell 18%, metered"],["Nous contribuons aux 17 ODD","Nos produits soutiennent l’ODD 13","Nous sommes leaders des ODD","L’eau par pièce a baissé de 18 %, mesurée"]),a:[0,1,2],w:_("Vague, unmeasured.","Vagues, non mesurées.")},
{q:_("At what level should SDG impacts be assessed?","À quel niveau évaluer les impacts ODD ?"),o:_(["SDG targets, positive and negative","The 17 goal titles only","Company departments one by one","Press releases and brochures"],["Les cibles ODD, positifs et négatifs","Les seuls intitulés des 17 objectifs","Les services de l’entreprise","Les communiqués de presse"]),a:0,w:_("E.g. 6.4, 8.8.","Par ex. 6.4, 8.8.")},
{q:_("Which factors help prioritize SDG impacts?","Quels facteurs aident à prioriser les impacts ODD ?"),o:_(["Scale of the impact","Severity for people or nature","The organization’s influence","The colour of the SDG icon"],["L’ampleur de l’impact","La gravité pour les personnes ou la nature","L’influence de l’organisation","La couleur de l’icône"]),a:[0,1,2],w:_("Plus stakeholder input.","Plus l’avis des parties prenantes.")},
{q:_("Saving water raises electricity use by 30%. What should Cordova do?","Économiser l’eau augmente l’électricité de 30 %. Que doit faire Cordova ?"),o:_(["Assess the water–climate trade-off","Ignore the climate effect","Abandon the water project","Report only the water gain"],["Évaluer l’arbitrage eau-climat","Ignorer l’effet climat","Abandonner le projet eau","Ne publier que le gain en eau"]),a:0,w:_("Interconnections.","Interactions.")},
{q:_("Which party is most relevant to an aquifer impact?","Quelle partie est la plus concernée par un impact sur la nappe ?"),o:_(["Neighbouring communities","Overseas shareholders only","The marketing agency","A logo designer"],["Les communautés riveraines","Les seuls actionnaires étrangers","L’agence marketing","Un graphiste"]),a:0,w:_("Affected people.","Personnes touchées.")},
{q:_("Which is a well-formed SDG objective?","Lequel est un objectif ODD bien formulé ?"),o:_(["Cut water per part 30% by 2029, target 6.4","Promote the SDGs internally across teams","Be recognized as a sustainability leader","Support all SDGs through operations"],["Réduire l’eau par pièce de 30 % d’ici 2029, cible 6.4","Promouvoir les ODD en interne auprès des équipes","Être reconnu comme leader de la durabilité","Soutenir tous les ODD par nos activités"]),a:0,w:_("Measurable, dated, linked.","Mesurable, daté, relié.")},
{q:_("How should 53001 sit beside existing ISO systems?","Comment la 53001 doit-elle s’articuler avec les systèmes ISO existants ?"),o:_(["Integrated into one system","As a separate fourth system","Replacing ISO 14001","Only in the marketing team"],["Intégrée dans un système unique","Comme un quatrième système séparé","En remplacement de l’ISO 14001","Seulement au marketing"]),a:0,w:_("One policy, one review.","Une politique, une revue.")},
{q:_("“40 apprentices trained” is…","« 40 apprentis formés » est…"),o:_(["An output","An outcome","An impact","An input"],["Une réalisation","Un résultat","Un impact","Un moyen"]),a:0,w:_("Activity delivered.","Activité réalisée.")},
{q:_("31 of 40 apprentices hired gives an outcome rate of…","31 apprentis embauchés sur 40 donnent un taux de…"),o:_(["77.5%","31%","40%","129%"],["77,5 %","31 %","40 %","129 %"]),a:0,w:_("31 ÷ 40.","31 ÷ 40.")},
{q:_("What should honest SDG reporting include?","Que doit inclure un rapport ODD honnête ?"),o:_(["Negative impacts","Others’ contributions","Measured outcomes","Only success stories"],["Les impacts négatifs","Les contributions des autres","Des résultats mesurés","Seulement les réussites"]),a:[0,1,2],w:_("Balanced.","Équilibré.")},
{q:_("Biodiversity was scored from a desk review without stakeholders. This is…","La biodiversité a été notée sur dossier sans parties prenantes. C’est…"),o:_(["A minor nonconformity","A major nonconformity","An improvement idea","Not a finding"],["Une non-conformité mineure","Une non-conformité majeure","Une piste d’amélioration","Pas un constat"]),a:0,w:_("Weak application.","Application faible.")},
{q:_("No SDG impact determination and copied objectives is…","Aucune détermination des impacts et des objectifs copiés, c’est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Normal at first"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Normal au début"]),a:0,w:_("Core process missing.","Processus central absent.")},
{q:_("What does a 53001 certificate attest?","Qu’atteste un certificat 53001 ?"),o:_(["That the management system conforms","That the SDGs have been achieved","That products are sustainable","That UNDP endorses the company"],["La conformité du système de management","L’atteinte effective des ODD choisis","La durabilité des produits vendus","Une caution officielle du PNUD"]),a:0,w:_("System only.","Le système seulement.")},
{q:_("Which reporting concept is closest to 53001 impact determination?","Quel concept de reporting est le plus proche de la détermination des impacts 53001 ?"),o:_(["Impact materiality","Financial consolidation","Segment reporting","Tax disclosure"],["La matérialité d’impact","La consolidation financière","L’information sectorielle","La publication fiscale"]),a:0,w:_("GRI 3, ESRS.","GRI 3, ESRS.")},
{q:_("Which certification claim is acceptable?","Quelle allégation de certification est acceptable ?"),o:_(["Our SDG management system is certified to 53001","We are an SDG-certified company","UNDP endorses our products","Our parts advance the SDGs, certified"],["Notre système de management ODD est certifié 53001","Nous sommes une entreprise certifiée ODD","Le PNUD cautionne nos produits","Nos pièces font avancer les ODD, certifié"]),a:0,w:_("Name the system.","Nommer le système.")},
{q:_("What separates SDG management from SDG marketing?","Qu’est-ce qui sépare pilotage ODD et marketing ODD ?"),o:_(["Measured objectives on real impacts","More SDG icons on brochures","A larger communications budget","Partnerships with celebrities"],["Des objectifs mesurés sur des impacts réels","Plus d’icônes ODD dans les brochures","Un plus gros budget communication","Des partenariats avec des célébrités"]),a:0,w:_("Evidence.","Des preuves.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i53={id:"i53",label:_("ISO TRACK · ISO/UNDP 53001","PARCOURS ISO · ISO/UNDP 53001"),
 t:_("ISO/UNDP 53001 SDG Management Systems","Les systèmes de management ODD ISO/UNDP 53001"),
 d:_("The new ISO/UNDP 53001:2026: requirements versus the 53002 guidance, spotting SDG-washing, determining positive and negative impacts at target level, trade-offs between goals, objectives tied to SDG targets, integration with 9001, 14001 and 45001, outputs versus outcomes, the audit and honest claims.","La nouvelle ISO/UNDP 53001:2026 : exigences et lignes directrices 53002, repérage du SDG-washing, détermination des impacts positifs et négatifs au niveau des cibles, arbitrages entre objectifs, objectifs reliés aux cibles ODD, intégration avec 9001, 14001 et 45001, réalisations et résultats, audit et allégations honnêtes."),
 case:{icon:"🎯",name:"Cordova Components",h:_("Eleven SDG icons and no evidence","Onze icônes ODD et aucune preuve"),p:_("You replace a wall of SDG logos with a real impact assessment, weigh water against climate, fold the SDGs into the existing ISO system and face the first 53001 audit.","Vous remplacez un mur de logos par une vraie évaluation des impacts, arbitrez entre eau et climat, intégrez les ODD au système ISO existant et affrontez le premier audit 53001.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO/UNDP 53001 certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO, UNDP or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO/UNDP 53001 ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO, ni au PNUD, ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i53=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i53");
})();
