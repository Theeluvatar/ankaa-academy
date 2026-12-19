/* AI Governance, Risk and Regulation (aig), modules 3 and 4. Dec 2026. Sources: see courses/aig.js. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIG_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIG_M=window.AIG_M||[];

M[2]={id:"aigm3",t:_("Beyond the EU","Au-delà de l’UE"),
lessons:[
{id:"aigm3l1",min:10,t:_("Canada and Quebec","Le Canada et le Québec"),
 goals:_(["Describe where AI rules stand in Canada","Apply Quebec’s notice on automated decisions","Follow Bill C-36 without treating it as law"],["Décrire où en sont les règles sur l’IA au Canada","Appliquer l’avis québécois sur les décisions automatisées","Suivre le projet C-36 sans le traiter comme une loi"]),
 steps:[
 {k:"vis",v:"deck",h:_("The Montreal site","Le site de Montréal"),
  slides:[
  {l:"timeline",h:_("Canada’s path so far","Le parcours du Canada"),ev:[
   {d:_("Jan 2025","Janv. 2025"),t:_("Bill C-27 and its AI act (AIDA) die when Parliament is prorogued","Le projet C-27 et sa loi sur l’IA (LIAD) meurent avec la prorogation")},
   {d:_("Jun 2026","Juin 2026"),t:_("National AI strategy; Bill C-36 tabled on privacy","Stratégie nationale d’IA ; dépôt du projet C-36 sur la vie privée")},
   {d:_("Today","Aujourd’hui"),t:_("No federal AI law; PIPEDA and provincial laws apply","Pas de loi fédérale sur l’IA ; la LPRPDE et les lois provinciales s’appliquent")}]},
  {l:"dialog",scene:_("Recruiting in Montreal","Recruter à Montréal"),lines:[
   say(P.HUGO,"We use the same CV screener in Montreal. There is no AI law in Canada, so we are fine?","On utilise le même tri de CV à Montréal. Pas de loi sur l’IA au Canada, donc tout va bien ?"),
   say(P.ELODIE,"Quebec’s Law 25 applies. If a decision is based only on automated processing, the person must be told.","La Loi 25 du Québec s’applique. Si une décision repose uniquement sur un traitement automatisé, la personne doit en être informée.")]},
  {l:"icons",h:_("What Quebec’s Law 25 asks for automated decisions","Ce que la Loi 25 exige pour les décisions automatisées"),items:[
   {ic:"mega",h:_("Notice","Avis"),p:_("Tell the person, at the latest when the decision is shared.","Informer la personne, au plus tard à l’annonce de la décision.")},
   {ic:"search",h:_("On request","Sur demande"),p:_("Data used, main reasons and factors.","Données utilisées, raisons et facteurs principaux.")},
   {ic:"check",h:_("Correction and review","Rectification et révision"),p:_("Data corrected; a person can submit observations.","Données corrigées ; la personne peut présenter ses observations.")}]},
  {l:"big",kick:_("Bill C-36","Le projet C-36"),big:_("Tabled on 15 June 2026, it would replace PIPEDA’s privacy part and add transparency duties for automated decision systems. It is a bill, not yet law.","Déposé le 15 juin 2026, il remplacerait la partie vie privée de la LPRPDE et ajouterait des obligations de transparence pour les systèmes de décision automatisée. C’est un projet, pas encore une loi."),sub:_("Watch it, prepare for it, but do not cite it as in force.","Suivez-le, préparez-vous, mais ne le citez pas comme en vigueur.")}]},
 {k:"mcq",q:_("A Montreal applicant is rejected by the screener with no human review. What does Quebec law require?","Un candidat montréalais est rejeté par le tri sans revue humaine. Qu’exige la loi québécoise ?"),
  o:_(["Inform the applicant the decision was automated","Nothing: Canada has no AI law in force","Delete the application within 24 hours","Obtain approval from a federal AI regulator"],["Informer le candidat que la décision était automatisée","Rien : le Canada n’a pas de loi sur l’IA","Effacer la candidature sous 24 heures","Obtenir l’accord d’un régulateur fédéral de l’IA"]),a:0,
  w:_("Law 25 requires notice when a decision is based exclusively on automated processing, with reasons and a chance to submit observations on request.","La Loi 25 exige un avis quand une décision repose exclusivement sur un traitement automatisé, avec raisons et possibilité d’observations sur demande.")},
 {k:"sort",q:_("In force today, or not yet?","En vigueur aujourd’hui, ou pas encore ?"),cats:_(["In force","Not yet law"],["En vigueur","Pas encore loi"]),
  items:[[_("Quebec Law 25 notice on automated decisions","Avis de la Loi 25 sur les décisions automatisées"),0],[_("Bill C-36 transparency duties","Obligations de transparence du projet C-36"),1],[_("PIPEDA","LPRPDE"),0],[_("AIDA, the federal AI act in Bill C-27","La LIAD, loi fédérale sur l’IA du projet C-27"),1]],
  w:_("Law 25 and PIPEDA apply now. C-36 is a bill; AIDA died with C-27 in January 2025.","La Loi 25 et la LPRPDE s’appliquent. C-36 est un projet ; la LIAD est morte avec C-27 en janvier 2025.")}
 ]},
{id:"aigm3l2",min:9,t:_("Morocco","Le Maroc"),
 goals:_(["Describe the rules that apply to AI in Morocco today","Apply Law 09-08 to AI uses","Prepare for client demands from the EU"],["Décrire les règles qui s’appliquent à l’IA au Maroc","Appliquer la loi 09-08 aux usages de l’IA","Se préparer aux exigences des clients européens"]),
 steps:[
 {k:"vis",v:"deck",h:_("The Tangier site","Le site de Tanger"),
  slides:[
  {l:"compare",neutral:true,h:_("Morocco today","Le Maroc aujourd’hui"),
   left:{h:_("In force","En vigueur"),items:_(["Law 09-08 on personal data","CNDP authorisations and declarations","Labour law on monitoring staff"],["Loi 09-08 sur les données personnelles","Autorisations et déclarations à la CNDP","Droit du travail sur la surveillance des salariés"])},
   right:{h:_("Under way","En préparation"),items:_(["Draft framework law “Digital X.0”","National roadmap “Morocco AI 2030” (Jan 2026)","No AI-specific law yet"],["Projet de loi-cadre « Digital X.0 »","Feuille de route « Morocco AI 2030 » (janv. 2026)","Pas encore de loi spécifique à l’IA"])}},
  {l:"dialog",scene:_("The fatigue cameras in Tangier","Les caméras de fatigue à Tanger"),lines:[
   say(P.RACHID,"No AI law here, so we can roll out the cameras in Tangier first.","Pas de loi sur l’IA ici, on peut déployer les caméras à Tanger d’abord."),
   say(P.ELODIE,"Video of identifiable drivers is personal data under Law 09-08. The CNDP must be notified, and drivers informed.","La vidéo de chauffeurs identifiables est une donnée personnelle selon la loi 09-08. Il faut saisir la CNDP et informer les chauffeurs.")]},
  {l:"big",kick:_("The contract route","La voie contractuelle"),big:_("Morocco has no law enforcing the AI Act, but EU clients pass its duties to their suppliers through contracts. A Lyon client may ask Talmar Tangier how its AI is governed.","Le Maroc n’applique pas l’AI Act, mais les clients européens en transmettent les obligations à leurs fournisseurs par contrat. Un client lyonnais peut demander à Talmar Tanger comment son IA est gouvernée."),sub:_("Governance built once can answer clients in every country.","Une gouvernance construite une fois répond aux clients de tous les pays.")},
  {l:"flow",h:_("An AI use at the Tangier site","Un usage d’IA sur le site de Tanger"),steps:[
   {h:_("Data","Données"),p:_("Personal data? Then Law 09-08.","Données personnelles ? Alors loi 09-08.")},
   {h:_("CNDP","CNDP"),p:_("Declaration or authorisation.","Déclaration ou autorisation.")},
   {h:_("People","Personnes"),p:_("Inform staff; consult as labour law needs.","Informer ; consulter selon le droit du travail.")},
   {h:_("Clients","Clients"),p:_("Meet contract clauses on AI.","Respecter les clauses sur l’IA.")}]}]},
 {k:"mcq",q:_("Which statement about Morocco is accurate today?","Quelle affirmation sur le Maroc est exacte aujourd’hui ?"),
  o:_(["No AI-specific law; Law 09-08 applies to personal data","The EU AI Act applies directly in Morocco","An AI law with a risk-based structure is in force","AI tools need prior approval from a national agency"],["Pas de loi spécifique ; la loi 09-08 s’applique aux données","L’AI Act s’applique directement au Maroc","Une loi sur l’IA par niveaux de risque est en vigueur","Les outils d’IA exigent l’accord préalable d’une agence"]),a:0,
  w:_("Drafts and a national roadmap exist, but no AI law is in force. Personal data rules already cover much of what AI does with data about people.","Des projets et une feuille de route existent, mais aucune loi sur l’IA n’est en vigueur. Les règles sur les données personnelles couvrent déjà beaucoup.")},
 {k:"multi",q:_("Before using fatigue cameras in Tangier, Talmar should…","Avant d’utiliser les caméras de fatigue à Tanger, Talmar doit…"),
  o:_(["Complete the CNDP formalities","Inform the drivers","Check client contract clauses on AI","Wait for the Moroccan AI law"],["Accomplir les formalités CNDP","Informer les chauffeurs","Vérifier les clauses clients sur l’IA","Attendre la loi marocaine sur l’IA"]),a:[0,1,2],
  w:_("Data protection, information of workers and contract duties apply now. Waiting for a future law is not a plan.","Protection des données, information des salariés et obligations contractuelles s’appliquent maintenant. Attendre une future loi n’est pas un plan.")}
 ]},
{id:"aigm3l3",min:9,t:_("Reach across borders and through contracts","La portée à travers les frontières et les contrats"),
 goals:_(["Know when the AI Act reaches companies outside the EU","Use one governance base for three countries","Read AI clauses in client contracts"],["Savoir quand l’AI Act atteint des entreprises hors UE","Utiliser une même base de gouvernance pour trois pays","Lire les clauses IA des contrats clients"]),
 steps:[
 {k:"vis",v:"deck",h:_("One system, three countries","Un système, trois pays"),
  slides:[
  {l:"icons",h:_("When the AI Act reaches outside the EU","Quand l’AI Act s’étend hors de l’UE"),items:[
   {ic:"globe",h:_("Placed on the EU market","Mis sur le marché de l’UE"),p:_("Wherever the provider is based.","Où que soit établi le fournisseur.")},
   {ic:"target",h:_("Output used in the EU","Résultat utilisé dans l’UE"),p:_("Even if the system runs abroad.","Même si le système tourne à l’étranger.")},
   {ic:"factory",h:_("Deployer in the EU","Déployeur dans l’UE"),p:_("Talmar Lyon is one.","Talmar Lyon en est un.")}]},
  {l:"dialog",scene:_("Screening from Tangier for Lyon","Trier depuis Tanger pour Lyon"),lines:[
   say(P.HUGO,"HR in Tangier screens applicants for jobs in Lyon.","Les RH de Tanger trient des candidats pour des postes à Lyon."),
   you("The output is used in the EU, for EU jobs. Treat it as in scope of the AI Act.","Le résultat sert dans l’UE, pour des postes dans l’UE. Considérons-le dans le champ de l’AI Act.")]},
  {l:"compare",h:_("Three rulebooks, or one base","Trois référentiels, ou une base"),
   left:{h:_("Country by country","Pays par pays"),items:_(["Three inventories, three policies","Gaps where rules differ"],["Trois inventaires, trois politiques","Des trous là où les règles diffèrent"])},
   right:{h:_("One base, local additions","Une base, des ajouts locaux"),items:_(["One inventory and policy for the group","Local notes: Law 25, Law 09-08, AI Act"],["Un inventaire et une politique pour le groupe","Notes locales : Loi 25, loi 09-08, AI Act"])}},
  {l:"big",kick:_("Client clauses","Les clauses clients"),big:_("Clients now ask: which AI touches our data, who oversees it, can you show it is tested? An inventory and a risk register answer most of these in a day.","Les clients demandent : quelle IA touche nos données, qui la surveille, pouvez-vous montrer les tests ? Un inventaire et un registre des risques y répondent en une journée."),sub:_("Never promise in a contract what your records cannot show.","Ne promettez jamais par contrat ce que vos traces ne peuvent montrer.")}]},
 {k:"sort",q:_("Likely in scope of the EU AI Act?","Probablement dans le champ de l’AI Act ?"),cats:_(["Likely in scope","Likely outside"],["Probablement dans le champ","Probablement hors champ"]),
  items:[[_("Tangier HR screening applicants for Lyon jobs","Les RH de Tanger trient pour des postes à Lyon"),0],[_("The chatbot answering French customers","Le chatbot répondant aux clients français"),0],[_("Montreal route planning for Canadian deliveries","Planification à Montréal de livraisons canadiennes"),1],[_("Tangier staff rota tool for Tangier staff only","Outil de planning du personnel de Tanger pour Tanger seulement"),1]],
  w:_("Use in the EU or output used in the EU brings a system into scope. Purely local use outside the EU does not, though local law still applies.","Un usage dans l’UE ou un résultat utilisé dans l’UE fait entrer un système dans le champ. Un usage purement local hors UE non, mais le droit local s’applique.")},
 {k:"mcq",q:_("A client contract asks Talmar to “guarantee AI is bias-free”. Best response?","Un contrat client demande de « garantir une IA sans biais ». Meilleure réponse ?"),
  o:_(["Offer testing and reporting duties you can evidence","Sign it: the vendor says the tool is fair","Sign it and plan to test the tool later","Refuse any clause that mentions AI"],["Proposer des obligations de tests et de rapports prouvables","Signer : le fournisseur dit l’outil équitable","Signer et prévoir de tester plus tard","Refuser toute clause qui parle d’IA"]),a:0,
  w:_("No one can guarantee zero bias. Commit to what you can prove: regular testing, results shared, corrections made.","Personne ne peut garantir zéro biais. Engagez-vous sur ce que vous pouvez prouver : tests réguliers, résultats partagés, corrections.")}
 ]}
],
quiz:[
 {q:_("Canada’s federal AI act (AIDA)…","La loi fédérale canadienne sur l’IA (LIAD)…"),o:_(["Died with Bill C-27 in January 2025","Has been in force since 2024","Applies only in Quebec","Was replaced by the EU AI Act"],["Est morte avec le projet C-27 en janvier 2025","Est en vigueur partout depuis 2024","Ne s’applique qu’au Québec, depuis 2023","A été remplacée par l’AI Act européen"]),a:0,w:_("Prorogation ended it.","La prorogation y a mis fin.")},
 {q:_("Quebec’s Law 25 requires, for decisions based only on automated processing…","La Loi 25 exige, pour les décisions uniquement automatisées…"),o:_(["Notice to the person","A ban on such decisions","Approval by a court","Nothing at all"],["Un avis à la personne","L’interdiction de ces décisions","L’accord d’un tribunal","Rien du tout"]),a:0,w:_("Plus reasons on request.","Avec les raisons sur demande.")},
 {q:_("In Morocco, video of identifiable drivers falls under…","Au Maroc, la vidéo de chauffeurs identifiables relève de…"),o:_(["Law 09-08 and the CNDP","The EU AI Act directly","No rule at all","Only the client’s contract"],["La loi 09-08 et la CNDP","L’AI Act directement","Aucune règle","Le seul contrat client"]),a:0,w:_("Personal data.","Des données personnelles.")},
 {q:_("The AI Act can reach a non-EU company when…","L’AI Act peut atteindre une entreprise hors UE quand…"),o:_(["The system’s output is used in the EU","Its staff speak French","It has an EU-registered website","It uses any AI at all"],["Le résultat du système est utilisé dans l’UE","Son personnel parle français","Elle a un site enregistré dans l’UE","Elle utilise une IA quelconque"]),a:0,w:_("Use in the EU matters.","L’usage dans l’UE compte.")},
 {q:_("A promise of “bias-free AI” in a contract is…","Une promesse d’« IA sans biais » dans un contrat est…"),o:_(["One you cannot evidence","Standard and harmless","Required by the AI Act","Proven by the vendor’s brochure"],["Une promesse impossible à prouver","Courante et sans risque","Exigée par l’AI Act","Prouvée par la brochure du fournisseur"]),a:0,w:_("Commit to testing instead.","Engagez-vous plutôt sur des tests.")}
]};

M[3]={id:"aigm4",t:_("Frameworks and the management system","Cadres et système de management"),
lessons:[
{id:"aigm4l1",min:9,t:_("The NIST AI Risk Management Framework","Le cadre NIST de gestion des risques de l’IA"),
 goals:_(["Name the four functions of the NIST AI RMF","Map Talmar’s work onto them","Use the framework without treating it as law"],["Nommer les quatre fonctions du NIST AI RMF","Y rattacher le travail de Talmar","Utiliser le cadre sans le traiter comme une loi"]),
 steps:[
 {k:"vis",v:"deck",h:_("A shared vocabulary","Un vocabulaire commun"),
  slides:[
  {l:"big",kick:_("NIST AI RMF 1.0","NIST AI RMF 1.0"),big:_("A voluntary framework from the US standards institute, published in 2023, used worldwide as a common language for AI risk.","Un cadre volontaire de l’institut de normalisation américain, publié en 2023, utilisé partout comme langage commun du risque IA."),sub:_("A profile for generative AI followed in 2024.","Un profil pour l’IA générative a suivi en 2024.")},
  {l:"flow",h:_("The four functions","Les quatre fonctions"),steps:[
   {h:_("Govern","Gouverner"),p:_("Policy, roles, culture: runs through all.","Politique, rôles, culture : traverse tout.")},
   {h:_("Map","Cartographier"),p:_("Context, purpose, who is affected.","Contexte, finalité, personnes concernées.")},
   {h:_("Measure","Mesurer"),p:_("Test accuracy, bias, robustness.","Tester précision, biais, robustesse.")},
   {h:_("Manage","Gérer"),p:_("Treat, monitor, respond.","Traiter, suivre, réagir.")}]},
  {l:"dialog",scene:_("Which framework?","Quel cadre ?"),lines:[
   say(P.SOFIA,"NIST is American. Why use it in Lyon and Tangier?","Le NIST est américain. Pourquoi l’utiliser à Lyon et Tanger ?"),
   you("It is free, practical and widely known. It gives us the method; the AI Act and local laws give us the obligations.","Il est gratuit, pratique et connu. Il nous donne la méthode ; l’AI Act et les lois locales donnent les obligations.")]},
  {l:"icons",h:_("Talmar’s work, by function","Le travail de Talmar, par fonction"),items:[
   {ic:"bank",h:_("Govern","Gouverner"),p:_("AI policy approved by the executive committee.","Politique IA approuvée par le comité exécutif.")},
   {ic:"search",h:_("Map","Cartographier"),p:_("Inventory and the people each system affects.","Inventaire et personnes touchées par chaque système.")},
   {ic:"chart",h:_("Measure and manage","Mesurer et gérer"),p:_("Monthly bias tests; fixes tracked.","Tests de biais mensuels ; corrections suivies.")}]}]},
 {k:"match",q:_("Match each activity to its NIST function.","Associez chaque activité à sa fonction NIST."),
  pairs:_([["Approve the AI policy and name owners","Govern"],["Describe who the CV screener affects","Map"],["Test rejection rates by age group","Measure"],["Pause the screener after a bias finding","Manage"]],[["Approuver la politique IA et nommer les responsables","Gouverner"],["Décrire qui le tri de CV concerne","Cartographier"],["Tester les taux de rejet par tranche d’âge","Mesurer"],["Suspendre le tri après un constat de biais","Gérer"]]),
  w:_("Govern sets the frame, Map gives context, Measure tests, Manage acts on what was found.","Gouverner pose le cadre, Cartographier donne le contexte, Mesurer teste, Gérer agit sur les constats.")},
 {k:"mcq",q:_("What is the legal status of the NIST AI RMF?","Quel est le statut juridique du NIST AI RMF ?"),
  o:_(["Voluntary guidance","A binding US federal law","Part of the EU AI Act","A certifiable ISO standard"],["Un guide volontaire","Une loi fédérale américaine contraignante","Une partie de l’AI Act","Une norme ISO certifiable"]),a:0,
  w:_("It is voluntary. Its value is a shared method that fits well with legal duties and with ISO/IEC 42001.","Il est volontaire. Sa valeur est une méthode commune qui s’accorde avec les obligations légales et l’ISO/IEC 42001.")}
 ]},
{id:"aigm4l2",min:10,t:_("ISO/IEC 42001","L’ISO/IEC 42001"),
 goals:_(["Explain what an AI management system is","Connect ISO/IEC 42001 to other ISO systems","Decide whether certification is worth it"],["Expliquer ce qu’est un système de management de l’IA","Relier l’ISO/IEC 42001 aux autres systèmes ISO","Décider si la certification en vaut la peine"]),
 steps:[
 {k:"vis",v:"deck",h:_("A management system for AI","Un système de management pour l’IA"),
  slides:[
  {l:"big",kick:_("ISO/IEC 42001:2023","ISO/IEC 42001:2023"),big:_("The first certifiable standard for an AI management system: policy, roles, risk and impact assessment, controls, internal audit and improvement.","La première norme certifiable de système de management de l’IA : politique, rôles, évaluation des risques et impacts, mesures, audit interne et amélioration."),sub:_("Same structure as ISO 9001, 14001 and 27001.","Même structure que l’ISO 9001, 14001 et 27001.")},
  {l:"dialog",scene:_("Talmar already holds ISO 9001 and 27001","Talmar détient déjà l’ISO 9001 et 27001"),lines:[
   say(P.SOFIA,"Do we need a whole new system?","Faut-il un système entièrement nouveau ?"),
   you("No. We add AI to the systems we have: same document control, same internal audit, same management review.","Non. On ajoute l’IA aux systèmes existants : même maîtrise documentaire, même audit interne, même revue de direction.")]},
  {l:"flow",h:_("Plan, do, check, act for AI","Planifier, faire, vérifier, agir pour l’IA"),steps:[
   {h:_("Plan","Planifier"),p:_("Policy, objectives, risk and impact assessment.","Politique, objectifs, évaluation risques et impacts.")},
   {h:_("Do","Faire"),p:_("Controls on data, models, suppliers, people.","Mesures sur données, modèles, fournisseurs, personnes.")},
   {h:_("Check","Vérifier"),p:_("Monitoring and internal audit.","Suivi et audit interne.")},
   {h:_("Act","Agir"),p:_("Corrective action and review.","Actions correctives et revue.")}]},
  {l:"compare",neutral:true,h:_("Certify or not","Certifier ou non"),
   left:{h:_("Reasons to certify","Raisons de certifier"),items:_(["Clients ask for proof","Many AI uses across sites","Already certified on other ISO systems"],["Les clients demandent des preuves","Beaucoup d’usages d’IA sur plusieurs sites","Déjà certifié sur d’autres systèmes ISO"])},
   right:{h:_("Reasons to wait","Raisons d’attendre"),items:_(["Few AI uses, all low-risk","No internal audit capacity yet","Use the standard as a guide first"],["Peu d’usages, tous à faible risque","Pas encore de capacité d’audit interne","Utiliser d’abord la norme comme guide"])}}]},
 {k:"mcq",q:_("What does ISO/IEC 42001 certification prove?","Que prouve une certification ISO/IEC 42001 ?"),
  o:_(["A working AI management system, audited by a third party","That every AI system is legally compliant","That the AI models are free of bias","That the AI Act no longer applies"],["Un système de management de l’IA en place, audité par un tiers","Que chaque système d’IA est légalement conforme","Que les modèles sont sans biais","Que l’AI Act ne s’applique plus"]),a:0,
  w:_("Certification shows the management system exists and works. It does not certify each model or replace legal compliance.","La certification montre que le système de management existe et fonctionne. Elle ne certifie pas chaque modèle et ne remplace pas la conformité légale.")},
 {k:"order",q:_("Put Talmar’s path to ISO/IEC 42001 in order.","Remettez dans l’ordre le chemin de Talmar vers l’ISO/IEC 42001."),
  items:_(["Approve the AI policy and scope","Assess risks and impacts of each system","Put controls in place and train people","Run an internal audit and a management review"],["Approuver la politique IA et le périmètre","Évaluer risques et impacts de chaque système","Mettre en place les mesures et former","Mener un audit interne et une revue de direction"]),
  w:_("Plan first, then implement, then check. Certification auditors look for evidence of the whole cycle.","Planifier, puis mettre en œuvre, puis vérifier. Les auditeurs cherchent la preuve de tout le cycle.")}
 ]},
{id:"aigm4l3",min:9,t:_("The AI policy","La politique IA"),
 goals:_(["Write an AI policy people can follow","Set clear rules on data and approved tools","Keep the policy short and owned"],["Rédiger une politique IA applicable","Fixer des règles claires sur les données et les outils validés","Garder la politique courte et portée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two pages, not twenty","Deux pages, pas vingt"),
  slides:[
  {l:"icons",h:_("What the policy covers","Ce que couvre la politique"),items:[
   {ic:"check",h:_("Approved tools","Outils validés"),p:_("The list, and how to request a new one.","La liste, et comment en demander un nouveau.")},
   {ic:"doc",h:_("Data rules","Règles sur les données"),p:_("What may go into which tool.","Ce qui peut entrer dans quel outil.")},
   {ic:"alert",h:_("Red lines","Lignes rouges"),p:_("Banned uses and uses that need approval.","Usages interdits et usages soumis à accord.")}]},
  {l:"dialog",scene:_("The first draft","Le premier projet"),lines:[
   say(P.ELODIE,"My draft is 22 pages and quotes every article of the AI Act.","Mon projet fait 22 pages et cite chaque article de l’AI Act."),
   you("Drivers and planners will never read it. Two pages of rules for staff; the legal detail goes in an annex for us.","Chauffeurs et planificateurs ne la liront jamais. Deux pages de règles pour le personnel ; le détail juridique en annexe pour nous.")]},
  {l:"compare",h:_("Vague rule or clear rule","Règle vague ou règle claire"),
   left:{h:_("Vague","Vague"),items:_(["“Use AI responsibly.”","“Be careful with sensitive data.”"],["« Utilisez l’IA de façon responsable. »","« Faites attention aux données sensibles. »"])},
   right:{h:_("Clear","Claire"),items:_(["“No customer or staff names in public AI tools.”","“Any AI that decides about people needs risk approval.”"],["« Aucun nom de client ou salarié dans un outil public. »","« Toute IA qui décide sur des personnes exige l’accord des risques. »"])}},
  {l:"big",kick:_("Owned and reviewed","Portée et revue"),big:_("A named owner, approval by the executive committee, a review every year or when a law or tool changes.","Un responsable nommé, une approbation du comité exécutif, une revue chaque année ou quand une loi ou un outil change."),sub:_("Tell people what to do when they are unsure: one contact, one channel.","Dites quoi faire en cas de doute : un contact, un canal.")}]},
 {k:"spot",q:_("Tap the policy rules that staff could not apply as written.","Touchez les règles que le personnel ne pourrait pas appliquer telles quelles."),
  sents:_(["Use AI in an ethical and responsible way.","Do not paste customer names, addresses or prices into public AI tools.","Be mindful of risks when using new technologies.","Any AI tool that screens, rates or monitors staff needs approval from risk and compliance.","Request new tools through the IT service desk."],["Utilisez l’IA de façon éthique et responsable.","Ne collez pas de noms, adresses ou prix de clients dans un outil public.","Soyez attentif aux risques des nouvelles technologies.","Tout outil d’IA qui trie, note ou surveille le personnel exige l’accord des risques et conformité.","Demandez les nouveaux outils via le support informatique."]),a:[0,2],
  w:_("“Ethical and responsible” and “be mindful” give no action. The other rules say what to do, what not to do and who decides.","« Éthique et responsable » et « soyez attentif » ne disent rien de concret. Les autres disent quoi faire, quoi éviter et qui décide.")},
 {k:"mcq",q:_("When should the AI policy be reviewed?","Quand revoir la politique IA ?"),
  o:_(["Every year, and when a law or key tool changes","Only when an incident happens","Only when a regulator asks for it","Never, once the board has approved it"],["Chaque année, et quand une loi ou un outil clé change","Seulement après un incident","Seulement à la demande d’un régulateur","Jamais, une fois approuvée par le conseil"]),a:0,
  w:_("AI rules and tools change fast. A yearly review plus event-driven updates keeps the policy usable.","Règles et outils changent vite. Une revue annuelle et des mises à jour ponctuelles gardent la politique utilisable.")}
 ]},
{id:"aigm4l4",min:11,t:_("The AI risk register and impact assessment","Le registre des risques IA et l’analyse d’impact"),
 goals:_(["Score an AI risk by likelihood and severity","Show the effect of controls on residual risk","Record an impact assessment for a high-risk use"],["Noter un risque IA par probabilité et gravité","Montrer l’effet des mesures sur le risque résiduel","Consigner une analyse d’impact pour un usage à haut risque"]),
 steps:[
 {k:"vis",v:"deck",h:_("Scoring the CV screener","Noter le tri de CV"),
  slides:[
  {l:"dialog",scene:_("The risk workshop","L’atelier des risques"),lines:[
   say(P.SOFIA,"Bias in the CV screener: how likely, how severe?","Le biais du tri de CV : quelle probabilité, quelle gravité ?"),
   say(P.HUGO,"Likely, 4 out of 5: last month’s rejections skew by age. Severe, 5: it is about jobs.","Probable, 4 sur 5 : les rejets du mois dernier penchent selon l’âge. Grave, 5 : il s’agit d’emplois."),
   you("Then 20 out of 25 before controls. Let us see what the controls bring.","Donc 20 sur 25 avant mesures. Voyons ce qu’apportent les mesures.")]},
  {l:"sim",h:_("Inherent and residual risk","Risque brut et résiduel"),
   inputs:[{k:"l",lab:_("Likelihood (1–5)","Probabilité (1–5)"),min:1,max:5,step:1,v:4},{k:"s",lab:_("Severity (1–5)","Gravité (1–5)"),min:1,max:5,step:1,v:5},{k:"c",lab:_("Risk reduced by controls (%)","Réduction par les mesures (%)"),min:0,max:90,step:10,v:50}],
   outs:[{lab:_("Inherent score","Score brut"),f:"l*s",d:0,unit:"/25",max:25},{lab:_("Residual score","Score résiduel"),f:"l*s*(1-c/100)",d:0,unit:"/25",max:25}]},
  {l:"icons",h:_("Controls for the CV screener","Mesures pour le tri de CV"),items:[
   {ic:"search",h:_("Weekly sample of rejections","Échantillon hebdomadaire des rejets"),p:_("A reviewer reads 30 rejected files.","Un relecteur lit 30 dossiers rejetés.")},
   {ic:"chart",h:_("Monthly group test","Test mensuel par groupe"),p:_("Rejection rates by age and gender.","Taux de rejet par âge et sexe.")},
   {ic:"x",h:_("No automatic rejection","Pas de rejet automatique"),p:_("Low scores go to a person.","Les scores bas vont à une personne.")}]},
  {l:"flow",h:_("The impact assessment","L’analyse d’impact"),steps:[
   {h:_("Who","Qui"),p:_("Applicants, including vulnerable groups.","Les candidats, y compris les plus vulnérables.")},
   {h:_("Harm","Dommage"),p:_("Unfair exclusion; no chance to object.","Exclusion injuste ; pas de recours.")},
   {h:_("Measures","Mesures"),p:_("Controls, notice, a contact for review.","Mesures, avis, un contact pour révision.")},
   {h:_("Sign-off","Validation"),p:_("Owner and risk committee, dated.","Responsable et comité des risques, datée.")}]}]},
 {k:"num",q:_("Likelihood 4, severity 5, controls reduce the risk by 60%. What is the residual score out of 25?","Probabilité 4, gravité 5, les mesures réduisent le risque de 60 %. Quel est le score résiduel sur 25 ?"),a:8,tol:0.1,unit:_("/25","/25"),
  h:_("4 × 5 = 20, then keep 40% of it.","4 × 5 = 20, puis gardez-en 40 %.")
  ,w:_("20 × (1 − 0.6) = 8. The register shows both scores, so the board sees what the controls are worth.","20 × (1 − 0,6) = 8. Le registre montre les deux scores : le conseil voit ce que valent les mesures.")},
 {k:"multi",q:_("What must the CV screener’s impact assessment record?","Que doit consigner l’analyse d’impact du tri de CV ?"),
  o:_(["Who could be harmed, and how","The measures and who signed off","How people can ask for a review","The vendor’s share price"],["Qui peut être lésé, et comment","Les mesures et qui a validé","Comment demander une révision","Le cours de bourse du fournisseur"]),a:[0,1,2],
  w:_("People affected, harms, measures, recourse and sign-off make the assessment usable and auditable.","Personnes concernées, dommages, mesures, recours et validation rendent l’analyse utile et vérifiable.")}
 ]}
],
quiz:[
 {q:_("The four NIST AI RMF functions are…","Les quatre fonctions du NIST AI RMF sont…"),o:_(["Govern, Map, Measure, Manage","Plan, Do, Check, Act","Identify, Protect, Detect, Respond","Collect, Clean, Train, Deploy"],["Gouverner, Cartographier, Mesurer, Gérer","Planifier, Faire, Vérifier, Agir","Identifier, Protéger, Détecter, Répondre","Collecter, Nettoyer, Entraîner, Déployer"]),a:0,w:_("Govern runs through the others.","Gouverner traverse les autres.")},
 {q:_("ISO/IEC 42001 is…","L’ISO/IEC 42001 est…"),o:_(["A certifiable AI management system standard","A regulation of the European Union","A US federal law on AI providers","A benchmark that ranks AI models"],["Une norme certifiable de management de l’IA","Un règlement de l’Union européenne","Une loi fédérale américaine sur l’IA","Un banc d’essai qui classe les modèles"]),a:0,w:_("Same structure as other ISO systems.","Même structure que les autres systèmes ISO.")},
 {q:_("A good AI policy rule…","Une bonne règle de politique IA…"),o:_(["Says what to do and who decides","Asks staff to be responsible","Quotes the full law","Changes every week"],["Dit quoi faire et qui décide","Demande d’être responsable","Cite la loi entière","Change chaque semaine"]),a:0,w:_("Actionable.","Applicable.")},
 {q:_("Likelihood 3 × severity 4, controls −50%: residual score?","Probabilité 3 × gravité 4, mesures −50 % : score résiduel ?"),o:_(["6","12","7","2"],["6","12","7","2"]),a:0,w:_("12 × 0.5 = 6.","12 × 0,5 = 6.")},
 {q:_("Residual risk is the risk…","Le risque résiduel est le risque…"),o:_(["Left after controls","Before any control","Accepted by the vendor","Removed by insurance"],["Restant après les mesures","Avant toute mesure","Accepté par le fournisseur","Supprimé par l’assurance"]),a:0,w:_("What remains to accept or treat.","Ce qui reste à accepter ou traiter.")}
]};
})();
