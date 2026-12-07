/* ISO/UNDP 53001 course, extension (Dec 2026): context and scope, impact scoring, leadership and policy,
   objectives and data, value chain control, support and communication, internal audit and management review,
   and an audit simulation. ISO/UNDP 53001:2026 was launched on 28 September 2026; ISO/UNDP 53002 gives guidance.
   It follows the Harmonized Structure; requirements are paraphrased at that level. Loaded after i53.js. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i53; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i53m1").lessons.push(
{id:"i53m1l3",min:11,t:_("Context, interested parties and scope (clause 4)","Contexte, parties intéressées et domaine (clause 4)"),
 goals:_(["Describe Cordova’s context through an SDG lens","Identify interested parties affected by its impacts","Write a scope that covers the value chain it influences"],["Décrire le contexte de Cordova sous l’angle des ODD","Identifier les parties intéressées touchées par ses impacts","Rédiger un domaine qui couvre la chaîne de valeur qu’elle influence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same clause, wider view","Même clause, vision élargie"),slides:[
  {l:"icons",h:_("What changes compared with ISO 14001","Ce qui change par rapport à l’ISO 14001"),items:[
   {ic:"globe",h:_("Three pillars","Trois piliers"),p:_("Economic, social and environmental impacts together, at SDG target level.","Impacts économiques, sociaux et environnementaux ensemble, au niveau des cibles ODD.")},
   {ic:"mega",h:_("Affected people","Personnes touchées"),p:_("Workers, communities sharing the aquifer, suppliers’ workers, customers.","Travailleurs, communautés partageant la nappe, ouvriers des fournisseurs, clients.")},
   {ic:"leaf",h:_("Beneficial and adverse","Bénéfiques et négatifs"),p:_("Both kinds of impact, not only the good news.","Les deux types d’impact, pas seulement les bonnes nouvelles.")}]},
  {l:"big",kick:_("Intended outcomes","Résultats attendus"),big:_("ISO describes the outcomes as better performance, fulfilled compliance obligations, achieved SDG objectives and trust from stakeholders.","L’ISO décrit les résultats attendus : meilleure performance, obligations de conformité respectées, objectifs ODD atteints et confiance des parties prenantes."),sub:_("The scope must make those outcomes credible: excluding the supply chain would hide Cordova’s largest impacts.","Le domaine doit rendre ces résultats crédibles : exclure la chaîne d’approvisionnement cacherait les plus gros impacts de Cordova.")}]},
 {k:"multi",q:_("Which belong in Cordova’s SDG context analysis? Select all that apply.","Qu’est-ce qui relève de l’analyse de contexte ODD de Cordova ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Water stress in the Monterrey basin","Informal work among subcontracted cleaners","The national grid’s carbon intensity","The colour of the corporate brochure"],["Le stress hydrique du bassin de Monterrey","Le travail informel chez les agents de nettoyage sous-traités","L’intensité carbone du réseau national","La couleur de la brochure de l’entreprise"]),a:[0,1,2],
  w:_("Context covers conditions that affect, or are affected by, Cordova’s contribution to the SDGs.","Le contexte couvre les conditions qui influent sur la contribution de Cordova aux ODD, ou qui en sont affectées.")},
 {k:"mcq",q:_("Diego wants the scope limited to the factory gate. What is the issue?","Diego veut limiter le domaine à la sortie d’usine. Quel est le problème ?"),
  o:_(["It hides supply chain impacts Cordova can influence","None, the factory gate is the usual limit","It makes the certification audit too short","It breaks the terms of the customer contract"],["Il cache des impacts amont que Cordova peut influencer","Aucun, la sortie d’usine est la limite usuelle","Il rend l’audit trop court","Il rompt le contrat client"]),a:0,
  w:_("Steel and paint suppliers carry large climate and labour impacts. A scope that ignores what Cordova can influence weakens every claim.","Les fournisseurs d’acier et de peinture portent de gros impacts climat et travail. Un domaine qui ignore ce que Cordova peut influencer affaiblit toute allégation.")}
 ]},
{id:"i53m1l4",min:12,t:_("Scoring beneficial and adverse impacts","Coter les impacts bénéfiques et négatifs"),
 goals:_(["Score impacts by scale, severity and influence","Identify synergies and trade-offs between targets","Turn scores into a short list of priorities"],["Coter les impacts par ampleur, gravité et influence","Identifier synergies et arbitrages entre cibles","Transformer les scores en une courte liste de priorités"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fewer priorities, deeper action","Moins de priorités, une action plus profonde"),slides:[
  {l:"bars",h:_("Cordova’s top impacts (scale × influence, out of 25)","Principaux impacts de Cordova (ampleur × influence, sur 25)"),rows:[
   {lab:_("Water withdrawal in a stressed basin (target 6.4)","Prélèvements d’eau en bassin sous stress (cible 6.4)"),v:20,val:_("20","20")},
   {lab:_("Lost-time injuries (target 8.8)","Accidents avec arrêt (cible 8.8)"),v:16,val:_("16","16")},
   {lab:_("Purchased steel emissions (target 13.2)","Émissions de l’acier acheté (cible 13.2)"),v:15,val:_("15","15")},
   {lab:_("Local hiring and training (target 8.5)","Embauche et formation locales (cible 8.5)"),v:12,val:_("12","12")}]},
  {l:"compare",neutral:true,h:_("Connections","Interactions"),
   left:{h:_("Synergy","Synergie"),items:_(["Recycling rinse water cuts withdrawal and the energy to heat fresh water"],["Recycler l’eau de rinçage réduit les prélèvements et l’énergie pour chauffer l’eau neuve"])},
   right:{h:_("Trade-off","Arbitrage"),items:_(["An air-dry washer saves water but uses 30% more electricity"],["Un laveur à séchage à l’air économise l’eau mais consomme 30 % d’électricité de plus"])}}]},
 {k:"num",q:_("Local hiring: scale 4, influence 3. What is its score?","Embauche locale : ampleur 4, influence 3. Quel est son score ?"),a:12,tol:0,unit:_("/25","/25"),
  w:_("4 × 3 = 12.","4 × 3 = 12.")},
 {k:"num",q:_("The air-dry washer saves 9,000 m³ of water and adds 120 MWh of electricity at 0.44 tCO₂e/MWh. How many tCO₂e does it add?","Le laveur à séchage à l’air économise 9 000 m³ d’eau et ajoute 120 MWh d’électricité à 0,44 tCO₂e/MWh. Combien de tCO₂e ajoute-t-il ?"),a:52.8,tol:0.1,unit:_("tCO₂e","tCO₂e"),
  w:_("120 × 0.44 = 52.8 tCO₂e. The trade-off is now visible and can be weighed, or offset by renewable power.","120 × 0,44 = 52,8 tCO₂e. L’arbitrage devient visible et peut être pesé, ou compensé par de l’électricité renouvelable.")},
 {k:"mcq",q:_("Cordova’s team wants to prioritise 11 SDGs to show ambition. What is the better approach?","L’équipe de Cordova veut prioriser 11 ODD pour montrer son ambition. Quelle est la meilleure approche ?"),
  o:_(["A few targets where impact and influence are highest","All 17 goals, to show full coverage","The goals that customers mention most","Only the goals that bring good news"],["Quelques cibles où impact et influence sont les plus forts","Les 17 objectifs pour tout couvrir","Les objectifs que les clients citent le plus","Seulement les objectifs porteurs de bonnes nouvelles"]),a:0,
  w:_("A management system works on priorities. A long list dilutes resources and invites SDG-washing.","Un système de management travaille sur des priorités. Une longue liste dilue les ressources et favorise l’ODD-washing.")}
 ]});

mod("i53m2").lessons.push(
{id:"i53m2l3",min:11,t:_("Leadership and the SDG policy (clause 5)","Leadership et politique ODD (clause 5)"),
 goals:_(["Write an SDG policy tied to the priority impacts","Show top management’s role","Assign responsibilities across functions"],["Rédiger une politique ODD liée aux impacts prioritaires","Montrer le rôle de la direction","Attribuer les responsabilités entre fonctions"]),
 steps:[
 {k:"vis",v:"deck",h:_("One policy, real commitments","Une politique, de vrais engagements"),slides:[
  {l:"compare",neutral:true,h:_("Two policies","Deux politiques"),
   left:{h:_("Weak","Faible"),items:_(["Cordova supports all the Sustainable Development Goals."],["Cordova soutient tous les Objectifs de développement durable."])},
   right:{h:_("Strong","Solide"),items:_(["Cordova commits to cut water withdrawal in the Monterrey basin, prevent serious injuries and decarbonise purchased steel, to fulfil its compliance obligations and to improve continually, reporting progress each year."],["Cordova s’engage à réduire ses prélèvements dans le bassin de Monterrey, à prévenir les accidents graves et à décarboner l’acier acheté, à respecter ses obligations de conformité et à s’améliorer en continu, en rendant compte chaque année."])}},
  {l:"icons",h:_("Who does what","Qui fait quoi"),items:[
   {ic:"target",h:_("Top management","Direction"),p:_("Owns the policy and integrates SDG objectives into strategy and budgets.","Porte la politique et intègre les objectifs ODD à la stratégie et aux budgets.")},
   {ic:"mega",h:_("Function owners","Responsables de fonction"),p:_("Water with maintenance, safety with production, steel with purchasing.","L’eau avec la maintenance, la sécurité avec la production, l’acier avec les achats.")},
   {ic:"check",h:_("Coordinator","Coordinatrice"),p:_("Sofía reports SDG performance to top management.","Sofía rend compte de la performance ODD à la direction.")}]}]},
 {k:"spot",q:_("Tap the weak sentences in the draft policy.","Touchez les phrases faibles du projet de politique.") ,
  sents:_(["We commit to reduce water withdrawal per part in the Monterrey basin.","We are proud to contribute to all 17 goals.","Progress against our SDG objectives will be reported each year.","Sustainability is in our DNA."],["Nous nous engageons à réduire nos prélèvements d’eau par pièce dans le bassin de Monterrey.","Nous sommes fiers de contribuer aux 17 objectifs.","L’avancement de nos objectifs ODD sera publié chaque année.","La durabilité est dans notre ADN."]),a:[1,3],
  w:_("Policies commit to specific priorities and to reporting. Slogans and blanket claims cannot be managed or audited.","Une politique s’engage sur des priorités précises et sur le compte rendu. Slogans et allégations générales ne se gèrent ni ne s’auditent.")}
 ]},
{id:"i53m2l4",min:12,t:_("Value chain controls and data quality (clauses 8 and 9.1)","Maîtrise de la chaîne de valeur et qualité des données (clauses 8 et 9.1)"),
 goals:_(["Extend operational control to suppliers and contractors","Build a data plan for SDG indicators","Separate measured figures from estimates"],["Étendre la maîtrise opérationnelle aux fournisseurs et sous-traitants","Construire un plan de données pour les indicateurs ODD","Séparer chiffres mesurés et estimations"]),
 steps:[
 {k:"vis",v:"deck",h:_("Controls where the impacts are","Des maîtrises là où sont les impacts"),slides:[
  {l:"icons",h:_("Cordova’s value chain controls","Les maîtrises de Cordova dans la chaîne de valeur"),items:[
   {ic:"factory",h:_("Steel supplier","Fournisseur d’acier"),p:_("Carbon data per tonne and a target in the contract.","Données carbone par tonne et un objectif au contrat.")},
   {ic:"mega",h:_("Cleaning contractor","Prestataire de nettoyage"),p:_("Formal contracts, minimum wage checks, social security registration.","Contrats formels, contrôle du salaire minimum, affiliation à la sécurité sociale.")},
   {ic:"globe",h:_("Water","Eau"),p:_("Rinse-water recycling and monthly metering by line.","Recyclage des eaux de rinçage et comptage mensuel par ligne.")}]},
  {l:"bars",h:_("Data quality of Cordova’s SDG indicators","Qualité des données des indicateurs ODD de Cordova"),rows:[
   {lab:_("Water per part: metered","Eau par pièce : mesurée"),v:100,val:_("Measured","Mesuré")},
   {lab:_("Injury rate: recorded","Taux d’accidents : enregistré"),v:100,val:_("Measured","Mesuré")},
   {lab:_("Steel emissions: supplier average","Émissions de l’acier : moyenne fournisseur"),v:60,val:_("Estimated","Estimé")},
   {lab:_("Contractor wages: sample audit","Salaires des sous-traitants : audit par échantillon"),v:40,val:_("Sampled","Échantillonné")}]}]},
 {k:"num",q:_("Cordova sampled 25 of 60 contractor cleaners; 23 had social security registration. What share of the sample is registered?","Cordova a contrôlé 25 des 60 agents de nettoyage sous-traités ; 23 étaient affiliés à la sécurité sociale. Quelle part de l’échantillon est affiliée ?"),a:92,tol:0.1,unit:_("%","%"),
  w:_("23 ÷ 25 = 92%. Report it as a sample result, not as a figure for all 60.","23 ÷ 25 = 92 %. À présenter comme un résultat d’échantillon, pas comme un chiffre pour les 60.")},
 {k:"mcq",q:_("The steel emissions figure uses the supplier’s average, not Cordova’s actual grades. How should it be reported?","Le chiffre d’émissions de l’acier repose sur la moyenne du fournisseur, pas sur les nuances réellement achetées. Comment le publier ?"),
  o:_(["As an estimate, with the method stated","As a measured figure, it looks precise","Not at all until perfect data exists","Rounded to zero to be safe"],["Comme une estimation, avec la méthode","Comme une mesure, puisqu’il semble précis","Pas du tout tant que les données sont imparfaites","Arrondi à zéro par prudence"]),a:0,
  w:_("Transparency on data quality builds trust. Estimates are acceptable when labelled and improved over time.","La transparence sur la qualité des données crée la confiance. Une estimation est acceptable si elle est signalée et améliorée dans le temps.")}
 ]},
{id:"i53m2l5",min:11,t:_("Communicating contribution without SDG-washing (clause 7)","Communiquer sa contribution sans ODD-washing (clause 7)"),
 goals:_(["Word contribution claims at target level","Show adverse impacts alongside beneficial ones","Train staff who speak for the company"],["Formuler les contributions au niveau des cibles","Montrer les impacts négatifs à côté des bénéfiques","Former les personnes qui parlent pour l’entreprise"]),
 steps:[
 {k:"vis",v:"deck",h:_("Claims that hold","Des allégations solides"),slides:[
  {l:"compare",neutral:true,h:_("Wording","Formulation"),
   left:{h:_("Holds","Solide"),items:_(["Water per part fell 18% since 2024 at our Monterrey plant, contributing to target 6.4. Purchased steel emissions rose 4% with volumes."],["L’eau par pièce a baissé de 18 % depuis 2024 dans notre usine de Monterrey, contribuant à la cible 6.4. Les émissions de l’acier acheté ont augmenté de 4 % avec les volumes."])},
   right:{h:_("SDG-washing","ODD-washing"),items:_(["We champion SDGs 6, 8, 12 and 13.","Icons with no data, no boundary, no adverse impacts."],["Nous sommes champions des ODD 6, 8, 12 et 13.","Des icônes sans données, sans périmètre, sans impacts négatifs."])}}]},
 {k:"spot",q:_("Tap the claims to rewrite before the customer report goes out.","Touchez les allégations à réécrire avant l’envoi du rapport au client.") ,
  sents:_(["Our lost-time injury rate fell from 2.1 to 1.4 per million hours, contributing to target 8.8.","Cordova is a leader of SDG 13.","Water per part fell 18%, while total withdrawal rose 3% with higher output.","We are fully aligned with the 2030 Agenda."],["Notre taux d’accidents avec arrêt est passé de 2,1 à 1,4 par million d’heures, contribuant à la cible 8.8.","Cordova est un leader de l’ODD 13.","L’eau par pièce a baissé de 18 %, tandis que les prélèvements totaux ont augmenté de 3 % avec la production.","Nous sommes entièrement alignés sur l’Agenda 2030."]),a:[1,3],
  w:_("Unmeasured leadership and alignment claims are the SDG-washing the standard aims to replace. The other two are specific and balanced.","Les allégations de leadership et d’alignement non mesurées sont l’ODD-washing que la norme veut remplacer. Les deux autres sont précises et équilibrées.")}
 ]});

mod("i53m3").lessons.push(
{id:"i53m3l3",min:11,t:_("Internal audit and management review for SDGs (9.2 and 9.3)","Audit interne et revue de direction pour les ODD (9.2 et 9.3)"),
 goals:_(["Audit SDG objectives inside the integrated programme","Bring SDG performance and trade-offs to the review","Decide resources and next priorities"],["Auditer les objectifs ODD dans le programme intégré","Apporter performance ODD et arbitrages à la revue","Décider des ressources et des prochaines priorités"]),
 steps:[
 {k:"vis",v:"deck",h:_("One programme, one review","Un programme, une revue"),slides:[
  {l:"flow",h:_("Integrated cycle","Cycle intégré"),steps:[
   {h:_("Audit","Audit"),p:_("SDG objectives added to the existing 9001, 14001 and 45001 audit programme.","Les objectifs ODD ajoutés au programme d’audit 9001, 14001 et 45001 existant.")},
   {h:_("Review inputs","Entrées de la revue"),p:_("Progress on SDG objectives, trade-offs found, stakeholder feedback, data quality.","Avancement des objectifs ODD, arbitrages constatés, retours des parties prenantes, qualité des données.")},
   {h:_("Decisions","Décisions"),p:_("Resources, changed priorities, actions where objectives slip.","Ressources, priorités modifiées, actions là où les objectifs dérapent.")}]}]},
 {k:"num",q:_("Of Cordova’s 4 SDG objectives, 3 are on track. What share is that?","Sur les 4 objectifs ODD de Cordova, 3 sont en bonne voie. Quelle part cela représente-t-il ?"),a:75,tol:0,unit:_("%","%"),
  w:_("3 ÷ 4 = 75%. The steel objective is behind and needs a decision.","3 ÷ 4 = 75 %. L’objectif acier est en retard et appelle une décision.")},
 {k:"mcq",q:_("The neighbours’ association says aquifer levels keep falling despite Cordova’s savings. What should the review do?","L’association de riverains signale que la nappe continue de baisser malgré les économies de Cordova. Que doit faire la revue ?"),
  o:_(["Consider it and look at collective action in the basin","Ignore it, as Cordova met its own target","Ask the association for proof first","Move water out of the priorities"],["L’examiner et envisager une action collective dans le bassin","L’ignorer, Cordova a atteint son objectif","Demander d’abord des preuves à l’association","Retirer l’eau des priorités"]),a:0,
  w:_("Feedback from affected parties is a key input. A site target can be met while the basin still deteriorates.","Les retours des parties touchées sont une entrée clé. Un objectif de site peut être atteint alors que le bassin continue de se dégrader.")}
 ]},
{id:"i53m3l4",min:14,t:_("Audit simulation at Cordova","Simulation d’audit chez Cordova"),
 goals:_(["Follow an SDG objective from impact assessment to results","Write findings with requirement and evidence","Recommend a decision"],["Suivre un objectif ODD de l’évaluation des impacts aux résultats","Rédiger des constats avec exigence et preuve","Recommander une décision"]),
 steps:[
 {k:"vis",v:"deck",h:_("You audit the water objective","Vous auditez l’objectif eau"),slides:[
  {l:"flow",h:_("The trail","La piste"),steps:[
   {h:_("Impact assessment","Évaluation des impacts"),p:_("Water rated top priority, with method and stakeholders consulted.","Eau classée priorité, avec méthode et parties prenantes consultées.")},
   {h:_("Objective","Objectif"),p:_("30% less water per part by 2029, linked to target 6.4.","30 % d’eau en moins par pièce d’ici 2029, liée à la cible 6.4.")},
   {h:_("Controls","Maîtrises"),p:_("Rinse-water recycling, line meters, maintenance.","Recyclage des eaux de rinçage, compteurs par ligne, maintenance.")},
   {h:_("Results and claims","Résultats et allégations"),p:_("Monitoring data and the customer report.","Données de surveillance et rapport client.")}]}]},
 {k:"spot",q:_("Your notes. Tap the nonconformities.","Vos notes. Touchez les non-conformités.") ,
  sents:_(["The impact assessment records who was consulted, including the neighbours’ association.","The customer report claims Cordova is “water positive”, with no data behind it.","Line meters are read monthly and match the objective’s indicator.","The steel objective has no owner and no action plan."],["L’évaluation des impacts consigne les personnes consultées, dont l’association de riverains.","Le rapport client affirme que Cordova est « positive en eau », sans données.","Les compteurs par ligne sont relevés chaque mois et correspondent à l’indicateur de l’objectif.","L’objectif acier n’a ni responsable ni plan d’action."]),a:[1,3],
  w:_("Communication must be consistent with system data, and every objective needs an owner and a plan.","La communication doit être cohérente avec les données du système, et chaque objectif exige un responsable et un plan.")},
 {k:"mcq",q:_("You end with two minor nonconformities. What do you recommend?","Vous terminez avec deux non-conformités mineures. Que recommandez-vous ?"),
  o:_(["Certification, with accepted action plans","Refusal until both are closed","A new impact assessment first","Certification with no follow-up"],["La certification, avec plans d’action acceptés","Le refus tant qu’elles ne sont pas levées","D’abord une nouvelle évaluation des impacts","La certification sans suivi"]),a:0,
  w:_("Minors need accepted action plans, checked at the next surveillance audit.","Les mineures exigent des plans d’action acceptés, vérifiés au prochain audit de surveillance.")}
 ]});

C.d=_("ISO/UNDP 53001:2026, launched in September 2026, on one Mexican manufacturer: from SDG logos to a management system, context and scope, scoring beneficial and adverse impacts with synergies and trade-offs, leadership and policy, objectives and integration with ISO 9001, 14001 and 45001, value chain controls and data quality, honest communication, internal audit, management review and the certification audit, ending with an audit simulation.","L’ISO/UNDP 53001:2026, lancée en septembre 2026, sur un fabricant mexicain : des logos ODD au système de management, contexte et domaine, cotation des impacts bénéfiques et négatifs avec synergies et arbitrages, leadership et politique, objectifs et intégration avec l’ISO 9001, 14001 et 45001, maîtrise de la chaîne de valeur et qualité des données, communication honnête, audit interne, revue de direction et audit de certification, avec une simulation d’audit.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i53; if(X) X.push(
{q:_("Which document gives guidance on implementing ISO/UNDP 53001?","Quel document guide la mise en œuvre de l’ISO/UNDP 53001 ?"),o:_(["ISO/UNDP 53002","ISO 9004:2018","ISO 26000:2010","ISO 19011:2018"],["ISO/UNDP 53002","ISO 9004:2018","ISO 26000:2010","ISO 19011:2018"]),a:0,w:_("Requirements in 53001, guidance in 53002.","Exigences dans 53001, guide dans 53002.")},
{q:_("SDG impacts are assessed…","Les impacts ODD sont évalués…"),o:_(["At target level, beneficial and adverse","At goal level, positive only","Only for the supply chain","Only by marketing"],["Au niveau des cibles, bénéfiques et négatifs","Au niveau des objectifs, positifs seulement","Seulement pour la chaîne amont","Seulement par le marketing"]),a:0,w:_("Including trade-offs.","Y compris les arbitrages.")},
{q:_("A long list of priority SDGs mainly…","Une longue liste d’ODD prioritaires sert surtout à…"),o:_(["Dilutes action","Shows strength","Is required","Helps audits"],["Diluer l’action","Montrer sa force","Satisfaire une exigence","Aider les audits"]),a:0,w:_("Focus on a few.","Se concentrer sur quelques-uns.")},
{q:_("An air-dry washer that saves water but adds electricity shows…","Un laveur à l’air qui économise l’eau mais ajoute de l’électricité illustre…"),o:_(["A trade-off","A synergy","No connection","SDG-washing"],["Un arbitrage","Une synergie","Aucune interaction","De l’ODD-washing"]),a:0,w:_("Between targets 6.4 and 13.2.","Entre les cibles 6.4 et 13.2.")},
{q:_("Estimated data should be reported…","Une donnée estimée doit être publiée…"),o:_(["As an estimate, with the method","As a measured figure","Not at all until exact","Rounded down to zero"],["Comme estimation, avec la méthode","Comme un chiffre mesuré","Pas du tout tant qu’inexacte","Arrondie à zéro par prudence"]),a:0,w:_("Transparency builds trust.","La transparence crée la confiance.")},
{q:_("“We are fully aligned with the 2030 Agenda” is…","« Nous sommes entièrement alignés sur l’Agenda 2030 » est…"),o:_(["An unsupported claim","A required statement","A measured result","A legal duty"],["Une allégation non étayée","Une déclaration exigée","Un résultat mesuré","Une obligation légale"]),a:0,w:_("SDG-washing.","De l’ODD-washing.")},
{q:_("ISO/UNDP 53001 can be integrated with ISO 9001 because…","L’ISO/UNDP 53001 s’intègre à l’ISO 9001 car…"),o:_(["It shares the same structure","It replaces ISO 9001","It has no requirements","UNDP certifies both"],["Elle partage la même structure","Elle remplace l’ISO 9001","Elle n’a pas d’exigences","Le PNUD certifie les deux"]),a:0,w:_("Harmonized Structure.","Structure harmonisée.")},
{q:_("Feedback from affected communities is…","Les retours des communautés touchées sont…"),o:_(["An input to management review","Optional","Only for NGOs","Ignored if targets are met"],["Une entrée de la revue de direction","Facultatifs","Réservés aux ONG","Ignorés si les objectifs sont atteints"]),a:0,w:_("Relevant interested parties.","Parties intéressées pertinentes.")},
{q:_("A sample of 23 registered out of 25 should be reported as…","Un échantillon de 23 affiliés sur 25 doit être présenté comme…"),o:_(["A sample result","A figure for all workers","100% compliance","Confidential"],["Un résultat d’échantillon","Un chiffre pour tous","Une conformité à 100 %","Confidentiel"]),a:0,w:_("Be clear about coverage.","Préciser la couverture.")},
{q:_("When was ISO/UNDP 53001 launched?","Quand l’ISO/UNDP 53001 a-t-elle été lancée ?"),o:_(["September 2026","January 2024","June 2025","Not yet launched"],["Septembre 2026","Janvier 2024","Juin 2025","Pas encore lancée"]),a:0,w:_("At the ISO Annual Meeting in Paris.","À l’assemblée annuelle de l’ISO à Paris.")}
);
})();
