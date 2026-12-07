/* ISO 26000 and ISO 20400 course, extension (Dec 2026): core subjects in depth, stakeholder engagement,
   integration (ISO 26000 clause 7), ISO 20400 policy and organization, tender weighting, supplier development,
   honest reporting and a self-assessment. Both are guidance standards and are not certifiable: the focus is
   implementation and integration. Loaded after i26.js. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i26; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i26m1").lessons.push(
{id:"i26m1l3",min:12,t:_("The seven core subjects at Cordova","Les sept questions centrales chez Cordova"),
 goals:_(["Name the seven core subjects and the seven principles","Map Cordova’s issues to the core subjects","Spot subjects a company tends to overlook"],["Citer les sept questions centrales et les sept principes","Rattacher les enjeux de Cordova aux questions centrales","Repérer les questions qu’une entreprise a tendance à négliger"]),
 steps:[
 {k:"vis",v:"deck",h:_("A complete view of responsibility","Une vue complète de la responsabilité"),slides:[
  {l:"icons",h:_("Seven core subjects","Sept questions centrales"),items:[
   {ic:"target",h:_("Organizational governance","Gouvernance de l’organisation"),p:_("How decisions are made; the subject that makes the others work.","Comment les décisions sont prises ; la question qui fait fonctionner les autres.")},
   {ic:"mega",h:_("Human rights and labour practices","Droits de l’Homme et relations de travail"),p:_("Due diligence, agency workers, wages, health and safety.","Diligence, intérimaires, salaires, santé et sécurité.")},
   {ic:"leaf",h:_("The environment","L’environnement"),p:_("Water, emissions, waste, paint chemicals.","Eau, émissions, déchets, produits chimiques de peinture.")},
   {ic:"scale",h:_("Fair operating practices","Loyauté des pratiques"),p:_("Anti-corruption, fair competition, responsibility in the value chain.","Lutte contre la corruption, concurrence loyale, responsabilité dans la chaîne de valeur.")},
   {ic:"check",h:_("Consumer issues","Questions relatives aux consommateurs"),p:_("Product safety and information for the customer’s end users.","Sécurité des produits et information des utilisateurs finaux.")},
   {ic:"globe",h:_("Community involvement and development","Communautés et développement local"),p:_("Local jobs, skills, the shared aquifer.","Emplois locaux, compétences, nappe partagée.")}]},
  {l:"big",kick:_("Seven principles","Sept principes"),big:_("Accountability, transparency, ethical behaviour, respect for stakeholder interests, for the rule of law, for international norms of behaviour and for human rights.","Redevabilité, transparence, comportement éthique, reconnaissance des intérêts des parties prenantes, respect du principe de légalité, des normes internationales de comportement et des droits de l’Homme."),sub:_("They apply to every core subject.","Ils s’appliquent à chaque question centrale.")}]},
 {k:"sort",q:_("Which core subject?","Quelle question centrale ?"),cats:_(["Labour practices","The environment","Fair operating practices","Community involvement"],["Relations de travail","Environnement","Loyauté des pratiques","Communautés"]),
  items:[[_("Recruitment fees charged to agency workers","Frais de recrutement facturés aux intérimaires"),0],[_("Solvent emissions from the paint line","Émissions de solvants de la ligne de peinture"),1],[_("Paying small suppliers on time","Payer les petits fournisseurs à temps"),2],[_("Apprenticeships with the local technical school","Apprentissages avec l’école technique locale"),3]]},
 {k:"mcq",q:_("Cordova sells parts, not consumer goods. Can “consumer issues” be ignored?","Cordova vend des pièces, pas des biens de consommation. Peut-on ignorer les « questions relatives aux consommateurs » ?"),
  o:_(["Not entirely: product safety reaches end users","Yes, it never applies to suppliers","Yes, if the customer agrees","Only for export markets"],["Pas entièrement : la sécurité des produits touche l’usager final","Oui, cela ne s’applique jamais aux fournisseurs","Oui, si le client est d’accord","Seulement pour les marchés export"]),a:0,
  w:_("ISO 26000 asks the organization to judge relevance for each core subject. A faulty bracket can affect people far down the chain.","L’ISO 26000 demande de juger la pertinence de chaque question centrale. Un support défectueux peut toucher des personnes loin dans la chaîne.")}
 ]},
{id:"i26m1l4",min:12,t:_("Identifying and engaging stakeholders","Identifier et dialoguer avec les parties prenantes"),
 goals:_(["Identify stakeholders whose interests are affected","Plan engagement that is meaningful, not cosmetic","Record how engagement changed decisions"],["Identifier les parties prenantes dont les intérêts sont affectés","Planifier un dialogue réel, pas cosmétique","Consigner comment le dialogue a changé les décisions"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who has a stake?","Qui a un intérêt en jeu ?"),slides:[
  {l:"flow",h:_("Questions ISO 26000 suggests","Questions suggérées par l’ISO 26000"),steps:[
   {h:_("Obligations","Obligations"),p:_("To whom does Cordova have legal obligations?","Envers qui Cordova a-t-elle des obligations légales ?")},
   {h:_("Affected","Affectés"),p:_("Who could be positively or negatively affected?","Qui pourrait être affecté positivement ou négativement ?")},
   {h:_("Concerned","Concernés"),p:_("Who has raised concerns before?","Qui a déjà exprimé des préoccupations ?")},
   {h:_("Voiceless","Sans voix"),p:_("Who is affected but not organized to speak?","Qui est affecté sans être organisé pour s’exprimer ?")}]},
  {l:"compare",neutral:true,h:_("Engagement","Dialogue"),
   left:{h:_("Meaningful","Réel"),items:_(["Agency workers interviewed off site, in Spanish, by an independent organization","Results changed the agency contract"],["Intérimaires interrogés hors site, en espagnol, par une organisation indépendante","Les résultats ont modifié le contrat d’agence"])},
   right:{h:_("Cosmetic","Cosmétique"),items:_(["A survey emailed to the agency’s managers","No change followed"],["Une enquête envoyée par e-mail aux dirigeants de l’agence","Aucun changement n’a suivi"])}}]},
 {k:"multi",q:_("Which groups are affected but may lack a voice? Select all that apply.","Quels groupes sont affectés mais peuvent manquer de voix ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Agency workers on short contracts","Households sharing the aquifer","Workers at small paint suppliers","The European customer’s buyers"],["Les intérimaires en contrats courts","Les ménages partageant la nappe","Les ouvriers des petits fournisseurs de peinture","Les acheteurs du client européen"]),a:[0,1,2],
  w:_("The customer has a strong voice already. The others are affected but rarely at the table.","Le client a déjà une voix forte. Les autres sont affectés mais rarement autour de la table.")},
 {k:"mcq",q:_("What best shows engagement was meaningful?","Qu’est-ce qui montre le mieux qu’un dialogue a été réel ?"),
  o:_(["A decision changed because of what was heard","The number of meetings held","A photo of the workshop","A thank-you letter from the mayor"],["Une décision a changé grâce à ce qui a été entendu","Le nombre de réunions tenues","Une photo de l’atelier","Une lettre de remerciement du maire"]),a:0,
  w:_("Engagement is meaningful when it can influence decisions and the organization can show how it did.","Le dialogue est réel quand il peut influencer les décisions et que l’organisation peut montrer comment.")}
 ]},
{id:"i26m1l5",min:11,t:_("Integrating social responsibility (ISO 26000 clause 7)","Intégrer la responsabilité sociétale (ISO 26000 clause 7)"),
 goals:_(["Build responsibility into governance, systems and procedures","Use existing ISO systems as carriers","Avoid a parallel “CSR department” that changes nothing"],["Intégrer la responsabilité à la gouvernance, aux systèmes et aux procédures","Utiliser les systèmes ISO existants comme vecteurs","Éviter un « service RSE » parallèle qui ne change rien"]),
 steps:[
 {k:"vis",v:"deck",h:_("Not a side project","Pas un projet à part"),slides:[
  {l:"flow",h:_("Where it lives at Cordova","Où elle vit chez Cordova"),steps:[
   {h:_("Governance","Gouvernance"),p:_("The management committee reviews priorities twice a year.","Le comité de direction revoit les priorités deux fois par an.")},
   {h:_("Systems","Systèmes"),p:_("Water in ISO 14001, safety in ISO 45001, suppliers in purchasing procedures.","L’eau dans l’ISO 14001, la sécurité dans l’ISO 45001, les fournisseurs dans les procédures d’achat.")},
   {h:_("People","Personnes"),p:_("Objectives in managers’ reviews; training for buyers.","Objectifs dans les entretiens des managers ; formation des acheteurs.")},
   {h:_("Reporting","Rapports"),p:_("One annual report with targets, results and failures.","Un rapport annuel avec cibles, résultats et échecs.")}]}]},
 {k:"mcq",q:_("Diego proposes hiring a CSR officer to write an annual brochure. What does clause 7 suggest instead?","Diego propose d’embaucher un chargé RSE pour rédiger une brochure annuelle. Que suggère plutôt la clause 7 ?"),
  o:_(["Build priorities into existing decisions and systems","Keep CSR separate from operations","Publish the brochure first, act later","Outsource responsibility to a consultant"],["Intégrer les priorités aux décisions et systèmes existants","Séparer la RSE des opérations","Publier d’abord la brochure, agir ensuite","Externaliser la responsabilité à un consultant"]),a:0,
  w:_("Integration means social responsibility shapes everyday decisions, through governance, systems and procedures.","Intégrer signifie que la responsabilité sociétale façonne les décisions quotidiennes, via la gouvernance, les systèmes et les procédures.")},
 {k:"sort",q:_("Integrated or cosmetic?","Intégré ou cosmétique ?"),cats:_(["Integrated","Cosmetic"],["Intégré","Cosmétique"]),
  items:[[_("Supplier criteria built into the purchasing procedure","Critères fournisseurs intégrés à la procédure d’achat"),0],[_("A CSR page on the website with no targets","Une page RSE sur le site sans aucune cible"),1],[_("Safety objectives in supervisors’ bonuses","Objectifs sécurité dans les primes des chefs d’équipe"),0],[_("A yearly charity gala","Un gala caritatif annuel"),1]]}
 ]});

mod("i26m2").lessons.push(
{id:"i26m2l3",min:12,t:_("ISO 20400 policy and organizing procurement","Politique ISO 20400 et organisation des achats"),
 goals:_(["Write a sustainable procurement policy","Organize procurement with governance, people and incentives","Measure how much spend is covered"],["Rédiger une politique d’achats responsables","Organiser les achats avec gouvernance, personnes et incitations","Mesurer la part des dépenses couverte"]),
 steps:[
 {k:"vis",v:"deck",h:_("Policy, then enablers","La politique, puis les leviers"),slides:[
  {l:"flow",h:_("ISO 20400 structure","Structure de l’ISO 20400"),steps:[
   {h:_("Fundamentals","Fondamentaux"),p:_("Principles, core subjects and drivers.","Principes, questions centrales et motivations.")},
   {h:_("Policy and strategy","Politique et stratégie"),p:_("Commitment, priorities, alignment with organizational goals.","Engagement, priorités, alignement sur les objectifs de l’organisation.")},
   {h:_("Organizing procurement","Organiser les achats"),p:_("Governance, people, stakeholders, priorities, measurement, grievance.","Gouvernance, personnes, parties prenantes, priorités, mesure, réclamations.")},
   {h:_("The process","Le processus"),p:_("Planning, specifications, supplier selection, contract management, review.","Planification, cahier des charges, sélection, gestion des contrats, retour d’expérience.")}]},
  {l:"bars",h:_("Cordova’s spend coverage","Couverture des dépenses de Cordova"),rows:[
   {lab:_("Total spend ($ million)","Dépenses totales (millions de $)"),v:96,val:_("96","96")},
   {lab:_("Spend in categories with sustainability criteria","Dépenses des catégories avec critères durables"),v:61,val:_("61","61")}]}]},
 {k:"num",q:_("What share of Cordova’s spend is covered by sustainability criteria?","Quelle part des dépenses de Cordova est couverte par des critères de durabilité ?"),a:63.5,tol:0.1,unit:_("%","%"),
  w:_("61 ÷ 96 = 63.5%.","61 ÷ 96 = 63,5 %.")},
 {k:"mcq",q:_("Buyers’ bonuses depend only on price savings. What does ISO 20400 suggest?","Les primes des acheteurs dépendent uniquement des économies de prix. Que suggère l’ISO 20400 ?"),
  o:_(["Align incentives with sustainability goals","Keep price as the only measure","Remove all bonuses for buyers","Let suppliers set buyers’ targets"],["Aligner les incitations sur les objectifs de durabilité","Garder le prix comme seule mesure","Supprimer toutes les primes","Laisser les fournisseurs fixer les cibles"]),a:0,
  w:_("People and incentives are enablers. Rewarding price alone pushes buyers against the policy.","Personnes et incitations sont des leviers. Récompenser le seul prix pousse les acheteurs contre la politique.")}
 ]},
{id:"i26m2l4",min:12,t:_("Weighting sustainability in a tender","Pondérer la durabilité dans un appel d’offres"),
 goals:_(["Set award criteria and weights","Score bids consistently","Defend the award decision"],["Fixer critères d’attribution et pondérations","Noter les offres de façon cohérente","Défendre la décision d’attribution"]),
 steps:[
 {k:"vis",v:"deck",h:_("The paint tender","L’appel d’offres peinture"),slides:[
  {l:"sim",h:_("Tender scoring","Notation de l’offre"),intro:_("Score = 50% cost + 30% sustainability + 20% quality and service, each scored out of 100.","Score = 50 % coût + 30 % durabilité + 20 % qualité et service, chacun noté sur 100."),
   inputs:[{k:"c",lab:_("Cost score","Note coût"),min:0,max:100,step:1,v:78},{k:"s",lab:_("Sustainability score","Note durabilité"),min:0,max:100,step:1,v:90},{k:"q",lab:_("Quality and service score","Note qualité et service"),min:0,max:100,step:1,v:80}],
   outs:[{lab:_("Weighted score","Score pondéré"),f:"c*0.5+s*0.3+q*0.2",d:1,max:100}],
   note:_("Bid B: water-based paint, lower VOCs, take-back of drums.","Offre B : peinture à l’eau, moins de COV, reprise des fûts.")},
  {l:"compare",neutral:true,h:_("Two bids","Deux offres"),
   left:{h:_("Bid A, solvent paint","Offre A, peinture solvantée"),items:_(["Cost 95, sustainability 40, quality 80"],["Coût 95, durabilité 40, qualité 80"])},
   right:{h:_("Bid B, water-based","Offre B, à l’eau"),items:_(["Cost 78, sustainability 90, quality 80"],["Coût 78, durabilité 90, qualité 80"])}}]},
 {k:"num",q:_("What is Bid A’s weighted score?","Quel est le score pondéré de l’offre A ?"),a:75.5,tol:0.05,unit:_("/100","/100"),
  w:_("95 × 0.5 + 40 × 0.3 + 80 × 0.2 = 47.5 + 12 + 16 = 75.5.","95 × 0,5 + 40 × 0,3 + 80 × 0,2 = 47,5 + 12 + 16 = 75,5.")},
 {k:"num",q:_("What is Bid B’s weighted score?","Quel est le score pondéré de l’offre B ?"),a:82,tol:0.05,unit:_("/100","/100"),
  w:_("78 × 0.5 + 90 × 0.3 + 80 × 0.2 = 39 + 27 + 16 = 82. Bid B wins on the published criteria.","78 × 0,5 + 90 × 0,3 + 80 × 0,2 = 39 + 27 + 16 = 82. L’offre B l’emporte selon les critères publiés.")},
 {k:"mcq",q:_("After seeing the scores, the buyer wants to raise the cost weight to 70% so that Bid A wins. What is the problem?","Après avoir vu les notes, l’acheteur veut porter le poids du coût à 70 % pour que l’offre A gagne. Quel est le problème ?"),
  o:_(["Weights must be set before bids are opened","None, weights can change at any time","It is fine if the manager agrees","Only the sustainability weight is fixed"],["Les pondérations se fixent avant l’ouverture des offres","Aucun, elles peuvent changer à tout moment","C’est acceptable si le manager l’approuve","Seule la pondération durabilité est fixe"]),a:0,
  w:_("Changing criteria after seeing bids is unfair to suppliers and undermines the policy. It is also a classic integrity risk.","Changer les critères après avoir vu les offres est déloyal envers les fournisseurs et mine la politique. C’est aussi un risque classique d’intégrité.")}
 ]},
{id:"i26m2l5",min:11,t:_("Supplier engagement and development","Engagement et développement des fournisseurs"),
 goals:_(["Use leverage before exit","Support small suppliers to improve","Track improvement plans"],["Utiliser le levier avant la sortie","Aider les petits fournisseurs à progresser","Suivre les plans d’amélioration"]),
 steps:[
 {k:"vis",v:"deck",h:_("Improve the supply base, not only screen it","Améliorer la base fournisseurs, pas seulement la filtrer"),slides:[
  {l:"bars",h:_("Cordova’s supplier development this year","Le développement des fournisseurs de Cordova cette année"),rows:[
   {lab:_("Suppliers with improvement plans","Fournisseurs avec plan d’amélioration"),v:24,val:_("24","24")},
   {lab:_("Plans fully completed","Plans entièrement réalisés"),v:15,val:_("15","15")},
   {lab:_("Small suppliers given free training","Petits fournisseurs formés gratuitement"),v:31,val:_("31","31")},
   {lab:_("Relationships ended","Relations rompues"),v:2,val:_("2","2")}]}]},
 {k:"num",q:_("What share of improvement plans were fully completed?","Quelle part des plans d’amélioration a été entièrement réalisée ?"),a:62.5,tol:0.1,unit:_("%","%"),
  w:_("15 ÷ 24 = 62.5%.","15 ÷ 24 = 62,5 %.")},
 {k:"mcq",q:_("A small paint supplier cannot afford the safety data management Cordova requires. What fits ISO 20400 best?","Un petit fournisseur de peinture ne peut pas financer la gestion des données de sécurité exigée par Cordova. Qu’est-ce qui correspond le mieux à l’ISO 20400 ?"),
  o:_(["Help it build the capability, with a timeline","Drop it from the supplier list at once","Ignore the requirement for this supplier","Ask it to raise its prices to cover it"],["L’aider à acquérir la compétence, avec un calendrier","L’écarter immédiatement de la liste","Ignorer l’exigence pour ce fournisseur","Lui demander d’augmenter ses prix d’autant"]),a:0,
  w:_("ISO 20400 encourages working with suppliers, including small ones, to improve rather than shifting the burden or excluding them.","L’ISO 20400 encourage à travailler avec les fournisseurs, y compris les petits, pour progresser plutôt que de reporter la charge ou les exclure.")}
 ]});

mod("i26m3").lessons.splice(1,0,
{id:"i26m3l1b",min:11,t:_("Reporting progress without false certification claims","Rendre compte sans fausse allégation de certification"),
 goals:_(["Report targets, results and failures","Word references to ISO 26000 and ISO 20400 correctly","Refuse fake certificates"],["Publier cibles, résultats et échecs","Formuler correctement les références à l’ISO 26000 et à l’ISO 20400","Refuser les faux certificats"]),
 steps:[
 {k:"vis",v:"deck",h:_("Guidance cannot be certified","Un guide ne se certifie pas"),slides:[
  {l:"compare",neutral:true,h:_("Claims","Allégations"),
   left:{h:_("Accurate","Exactes"),items:_(["Our approach is guided by ISO 26000 and ISO 20400; progress against our targets is set out below"],["Notre démarche s’inspire de l’ISO 26000 et de l’ISO 20400 ; l’avancement de nos cibles figure ci-dessous"])},
   right:{h:_("False","Fausses"),items:_(["ISO 26000 certified","Certified to ISO 20400 by a consultant"],["Certifiée ISO 26000","Certifiée ISO 20400 par un consultant"])}}]},
 {k:"spot",q:_("Tap the statements to correct in Cordova’s report.","Touchez les phrases à corriger dans le rapport de Cordova.") ,
  sents:_(["Cordova is ISO 26000 certified.","90 agency workers were repaid recruitment fees totalling $315,000.","Our procurement is guided by ISO 20400; 63.5% of spend is covered by sustainability criteria.","All our suppliers are fully sustainable."],["Cordova est certifiée ISO 26000.","90 intérimaires ont été remboursés de frais de recrutement pour un total de 315 000 $.","Nos achats s’inspirent de l’ISO 20400 ; 63,5 % des dépenses sont couverts par des critères de durabilité.","Tous nos fournisseurs sont entièrement durables."]),a:[0,3],
  w:_("ISO 26000 is not certifiable, and blanket claims about suppliers cannot be verified.","L’ISO 26000 n’est pas certifiable, et une allégation générale sur les fournisseurs est invérifiable.")}
 ]},
{id:"i26m3l1c",min:12,t:_("Self-assessment and an improvement plan","Autoévaluation et plan d’amélioration"),
 goals:_(["Score maturity against ISO 26000 and ISO 20400","Choose a few improvements for next year","Link them to owners and indicators"],["Noter la maturité au regard de l’ISO 26000 et de l’ISO 20400","Choisir quelques améliorations pour l’an prochain","Les relier à des responsables et indicateurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where Cordova stands","Où en est Cordova"),slides:[
  {l:"bars",h:_("Self-assessment (1–5)","Autoévaluation (1–5)"),rows:[
   {lab:_("Governance and integration","Gouvernance et intégration"),v:3,val:_("3","3")},
   {lab:_("Stakeholder engagement","Dialogue avec les parties prenantes"),v:2,val:_("2","2")},
   {lab:_("Procurement policy and incentives","Politique d’achats et incitations"),v:3,val:_("3","3")},
   {lab:_("Supplier development","Développement des fournisseurs"),v:4,val:_("4","4")},
   {lab:_("Reporting and transparency","Rapports et transparence"),v:3,val:_("3","3")}]}]},
 {k:"num",q:_("What is Cordova’s average self-assessment score?","Quel est le score moyen d’autoévaluation de Cordova ?"),a:3,tol:0.01,unit:_("/5","/5"),
  w:_("(3 + 2 + 3 + 4 + 3) ÷ 5 = 3.0. Stakeholder engagement is the weakest area.","(3 + 2 + 3 + 4 + 3) ÷ 5 = 3,0. Le dialogue avec les parties prenantes est le point le plus faible.")},
 {k:"order",q:_("Order the steps of Cordova’s improvement cycle.","Ordonnez les étapes du cycle d’amélioration de Cordova."),
  items:_(["Self-assess against the guidance","Choose two or three priorities","Assign owners, targets and indicators","Implement through existing systems","Review results with stakeholders","Report progress and failures"],["S’autoévaluer au regard des lignes directrices","Choisir deux ou trois priorités","Attribuer responsables, cibles et indicateurs","Mettre en œuvre via les systèmes existants","Revoir les résultats avec les parties prenantes","Publier progrès et échecs"])}
 ]});

C.d=_("ISO 26000 and ISO 20400 implemented in one Mexican manufacturer: principles and the seven core subjects, relevance, significance and sphere of influence, stakeholder identification and engagement, integration through governance and existing ISO systems, the procurement policy and its enablers, supplier prioritization, tender weighting and total cost, supplier development, due diligence and grievance mechanisms, honest reporting without false certification claims, and a self-assessment. Both are guidance standards and are not certifiable.","L’ISO 26000 et l’ISO 20400 mises en œuvre chez un fabricant mexicain : principes et sept questions centrales, pertinence, importance et sphère d’influence, identification et dialogue avec les parties prenantes, intégration par la gouvernance et les systèmes ISO existants, politique d’achats et leviers, priorisation des fournisseurs, pondération des appels d’offres et coût total, développement des fournisseurs, diligence et mécanismes de réclamation, compte rendu honnête sans fausse allégation de certification, et autoévaluation. Ce sont des lignes directrices, non certifiables.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i26; if(X) X.push(
{q:_("How many core subjects does ISO 26000 define?","Combien de questions centrales l’ISO 26000 définit-elle ?"),o:_(["Seven","Five","Ten","Seventeen"],["Sept","Cinq","Dix","Dix-sept"]),a:0,w:_("Organizational governance first.","La gouvernance d’abord.")},
{q:_("Which is an ISO 26000 principle?","Lequel est un principe de l’ISO 26000 ?"),o:_(["Transparency","Profitability","Speed","Secrecy"],["La transparence","La rentabilité","La rapidité","Le secret"]),a:0,w:_("One of seven.","L’un des sept.")},
{q:_("Meaningful engagement is shown by…","Un dialogue réel se démontre par…"),o:_(["A changed decision","The number of meetings","Photos","A newsletter"],["Une décision modifiée","Le nombre de réunions","Des photos","Une lettre d’information"]),a:0,w:_("Influence on decisions.","L’influence sur les décisions.")},
{q:_("ISO 26000 clause 7 is about…","La clause 7 de l’ISO 26000 porte sur…"),o:_(["Integrating responsibility","Certification audits","Product labels","Tax"],["L’intégration de la responsabilité","Les audits de certification","L’étiquetage des produits","La fiscalité"]),a:0,w:_("Throughout the organization.","Dans toute l’organisation.")},
{q:_("Tender weights should be set…","Les pondérations d’un appel d’offres doivent être fixées…"),o:_(["Before bids are opened","After seeing bids","By the winning supplier","Never"],["Avant l’ouverture des offres","Après avoir vu les offres","Par le fournisseur retenu","Jamais"]),a:0,w:_("Fairness and integrity.","Loyauté et intégrité.")},
{q:_("95 × 0.5 + 40 × 0.3 + 80 × 0.2 equals…","95 × 0,5 + 40 × 0,3 + 80 × 0,2 égale…"),o:_(["75.5","82","71.5","79"],["75,5","82","71,5","79"]),a:0,w:_("47.5 + 12 + 16.","47,5 + 12 + 16.")},
{q:_("Buyer incentives under ISO 20400 should…","Les incitations des acheteurs selon l’ISO 20400 doivent…"),o:_(["Align with sustainability goals","Reward price savings only","Be removed altogether","Be set by the suppliers"],["S’aligner sur les objectifs de durabilité","Récompenser le seul prix","Être supprimées","Être fixées par les fournisseurs"]),a:0,w:_("An enabler.","Un levier.")},
{q:_("A small supplier lacking capability should first be…","Un petit fournisseur sans compétence doit d’abord être…"),o:_(["Helped to improve","Excluded at once","Ignored entirely","Fined for the gap"],["Aidé à progresser","Exclu sur-le-champ","Ignoré totalement","Sanctionné pour l’écart"]),a:0,w:_("Engagement before exit.","Le dialogue avant la sortie.")},
{q:_("“ISO 26000 certified” is…","« Certifiée ISO 26000 » est…"),o:_(["A false claim","An accurate claim","An optional label","A required statement"],["Une fausse allégation","Une allégation exacte","Un label facultatif","Une mention exigée"]),a:0,w:_("ISO 26000 is guidance.","L’ISO 26000 est un guide.")},
{q:_("An average self-assessment of 3, 2, 3, 4, 3 is…","Une autoévaluation moyenne de 3, 2, 3, 4, 3 donne…"),o:_(["3.0","2.5","3.5","15"],["3,0","2,5","3,5","15"]),a:0,w:_("15 ÷ 5.","15 ÷ 5.")}
);
})();
