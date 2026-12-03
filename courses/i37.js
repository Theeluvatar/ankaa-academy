/* ISO track: ISO 37001:2025 Anti-bribery and ISO 37301:2021 Compliance management systems. Dec 2026.
   ISO 37001:2025 (second edition, February 2025) replaced the 2016 edition: Harmonized Structure, anti-bribery culture, the "anti-bribery function", conflicts of interest, climate wording.
   ISO 37301:2021 is the certifiable compliance management system standard. Clause numbers follow the Harmonized Structure; check the published texts.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not legal advice; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const RAUL={name:_("Raúl Medina","Raúl Medina"),role:_("Purchasing manager","Responsable achats"),c:"#5B7A3A"};
const CARMEN={name:_("Carmen Ortiz","Carmen Ortiz"),role:_("Head of legal and compliance","Directrice juridique et conformité"),c:"#3F6FB5"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i37m1",t:_("Bribery risk and the 2025 edition","Le risque de corruption et l’édition 2025"),
lessons:[
{id:"i37m1l1",min:10,t:_("What ISO 37001 and ISO 37301 cover","Ce que couvrent l’ISO 37001 et l’ISO 37301"),
 goals:_(["Tell the two standards apart","Know what changed in 2025","See what certification can and cannot prove"],["Distinguer les deux normes","Savoir ce qui a changé en 2025","Voir ce que la certification prouve, ou non"]),
 steps:[
 {k:"vis",v:"deck",h:_("A customs “facilitation fee”","Une « commission de facilitation » en douane"),
  intro:_("A shipment of Cordova’s steel coils has been held at a border crossing for nine days. The customs broker says a 2,000-dollar “facilitation fee” will release it tomorrow. The European customer’s supplier code bans facilitation payments, and its new contracts ask suppliers to show an anti-bribery programme.","Un envoi de bobines d’acier de Cordova est bloqué à la frontière depuis neuf jours. Le transitaire affirme qu’une « commission de facilitation » de 2 000 dollars le libérera demain. Le code fournisseurs du client européen interdit les paiements de facilitation, et ses nouveaux contrats exigent un programme anticorruption."),
  slides:[
  {l:"dialog",scene:_("Diego’s office","Bureau de Diego"),lines:[
   say(RAUL,"Everyone pays these. If the line stops tomorrow it costs us 40,000 a day.","Tout le monde les paie. Si la ligne s’arrête demain, ça nous coûte 40 000 par jour."),
   say(CARMEN,"A facilitation payment to an official is a bribe under Mexican law and under the laws our customer follows. Paying through a broker doesn’t change that.","Un paiement de facilitation à un agent public est un pot-de-vin selon le droit mexicain et selon les lois que suit notre client. Passer par un transitaire n’y change rien."),
   you("And it’s exactly the situation an anti-bribery management system prepares us for: a clear rule, an escalation route and support for the people who say no.","Et c’est exactement la situation à laquelle un système de management anticorruption nous prépare : une règle claire, une voie d’escalade et un soutien pour ceux qui refusent.")]},
  {l:"compare",neutral:true,h:_("Two related standards","Deux normes liées"),
   left:{h:_("ISO 37001:2025","ISO 37001:2025"),items:_(["Anti-bribery management systems","Prevent, detect and respond to bribery","Certifiable; second edition February 2025"],["Systèmes de management anticorruption","Prévenir, détecter et traiter la corruption","Certifiable ; deuxième édition février 2025"])},
   right:{h:_("ISO 37301:2021","ISO 37301:2021"),items:_(["Compliance management systems","All compliance obligations: competition, sanctions, data, labour…","Certifiable; same structure, so they integrate"],["Systèmes de management de la conformité","Toutes les obligations : concurrence, sanctions, données, travail…","Certifiable ; même structure, donc intégrable"])}},
  {l:"icons",h:_("What changed in ISO 37001:2025","Ce qui a changé dans l’ISO 37001:2025"),items:[
   {ic:"doc",h:_("Harmonized Structure","Structure harmonisée"),p:_("Wording aligned with ISO 37301 and other systems.","Rédaction alignée sur l’ISO 37301 et les autres systèmes.")},
   {ic:"leaf",h:_("Anti-bribery culture","Culture anticorruption"),p:_("Culture is named as key to effectiveness.","La culture est désignée comme clé de l’efficacité.")},
   {ic:"tag",h:_("Anti-bribery function","Fonction anticorruption"),p:_("Replaces the “compliance function”, with clearer independence.","Remplace la « fonction conformité », avec une indépendance clarifiée.")},
   {ic:"scale",h:_("Conflicts of interest","Conflits d’intérêts"),p:_("A new definition and stronger treatment.","Une nouvelle définition et un traitement renforcé.")}]}]},
 {k:"mcq",q:_("What can ISO 37001 certification prove?","Que peut prouver une certification ISO 37001 ?"),
  o:_(["The organization runs a conforming anti-bribery system","No bribery has ever occurred in the organization","The organization is immune from prosecution","All business partners are free of corruption"],["L’organisation a un système anticorruption conforme","Aucune corruption n’a jamais eu lieu","L’organisation est à l’abri des poursuites","Tous les partenaires sont exempts de corruption"]),a:0,
  w:_("The standard itself says it cannot guarantee that no bribery will occur. A good system can still help show adequate procedures to regulators.","La norme elle-même dit qu’elle ne peut garantir l’absence de corruption. Un bon système peut toutefois aider à démontrer des procédures adéquates.")},
 {k:"sort",q:_("Which standard mainly covers each obligation?","Quelle norme couvre principalement chaque obligation ?"),cats:_(["ISO 37001 anti-bribery","ISO 37301 wider compliance"],["ISO 37001 anticorruption","ISO 37301 conformité élargie"]),
  items:[[_("Refusing a facilitation payment at customs","Refuser un paiement de facilitation en douane"),0],[_("Not sharing price plans with a competitor","Ne pas partager ses projets de prix avec un concurrent"),1],[_("Due diligence on a sales agent’s commissions","Diligence sur les commissions d’un agent commercial"),0],[_("Screening customers against sanctions lists","Filtrer les clients sur les listes de sanctions"),1]],
  w:_("37301 covers every compliance obligation; 37001 goes deep on bribery. Many firms run both in one system.","La 37301 couvre toutes les obligations ; la 37001 approfondit la corruption. Beaucoup d’entreprises gèrent les deux dans un seul système.")}
 ]},
{id:"i37m1l2",min:10,t:_("The bribery risk assessment","L’évaluation du risque de corruption"),
 goals:_(["Identify where bribery could happen","Score risks by likelihood and impact","Decide where controls go first"],["Identifier où la corruption peut survenir","Coter les risques par probabilité et impact","Décider où placer les contrôles d’abord"]),
 steps:[
 {k:"vis",v:"deck",h:_("Cordova’s bribery hot spots","Les points chauds de Cordova"),
  slides:[
  {l:"bars",h:_("Bribery risk scores (likelihood × impact, out of 25)","Scores de risque de corruption (probabilité × impact, sur 25)"),rows:[{lab:_("Customs and import brokers","Douane et transitaires"),v:20,val:_("20","20")},{lab:_("Environmental permits and inspections","Permis et inspections environnementales"),v:16,val:_("16","16")},{lab:_("Purchasing of scrap and steel","Achats de ferraille et d’acier"),v:15,val:_("15","15")},{lab:_("Gifts and hospitality with customers","Cadeaux et invitations clients"),v:9,val:_("9","9")},{lab:_("Recruitment","Recrutement"),v:6,val:_("6","6")}]},
  {l:"flow",h:_("Risk assessment steps","Étapes de l’évaluation des risques"),steps:[
   {h:_("Map interactions","Cartographier les interactions"),p:_("With officials, intermediaries, customers and suppliers.","Avec agents publics, intermédiaires, clients et fournisseurs.")},
   {h:_("Identify scenarios","Identifier les scénarios"),p:_("Who could offer or ask for what, and why.","Qui pourrait offrir ou demander quoi, et pourquoi.")},
   {h:_("Score","Coter"),p:_("Likelihood and impact, before and after controls.","Probabilité et impact, avant et après contrôles.")},
   {h:_("Review","Revoir"),p:_("At planned intervals and after significant changes.","À intervalles planifiés et après tout changement important.")}]}]},
 {k:"multi",q:_("Which situations raise bribery risk with an intermediary?","Quelles situations augmentent le risque de corruption avec un intermédiaire ?"),
  o:_(["Commissions far above the market rate","Requests for payment in cash or to a third country","Close links to the officials involved","A written contract with clear deliverables"],["Des commissions très au-dessus du marché","Des paiements en espèces ou vers un pays tiers","Des liens étroits avec les agents concernés","Un contrat écrit aux livrables clairs"]),a:[0,1,2],
  w:_("These are classic red flags; a clear contract is a control, not a red flag.","Ce sont des signaux d’alerte classiques ; un contrat clair est un contrôle, pas un signal.")},
 {k:"mcq",q:_("Cordova opens a plant in a new country next year. What does that mean for the risk assessment?","Cordova ouvre une usine dans un nouveau pays l’an prochain. Qu’est-ce que cela implique pour l’évaluation des risques ?"),
  o:_(["Review it before entering the new country","Keep it as is until the next annual cycle","Copy the Mexican scores to the new site","Wait for the first incident there to act"],["La revoir avant d’entrer dans le nouveau pays","La garder telle quelle jusqu’au cycle annuel","Recopier les scores mexicains pour le site","Attendre un premier incident pour agir"]),a:0,
  w:_("Significant changes in structure or activities trigger a review.","Les changements importants de structure ou d’activité déclenchent une revue.")}
 ]}
],
quiz:[
 {q:_("ISO 37001:2025 replaced the edition of…","L’ISO 37001:2025 a remplacé l’édition de…"),o:_(["2016","2021","2018","2010"],["2016","2021","2018","2010"]),a:0,w:_("Published February 2025.","Publiée en février 2025.")},
 {q:_("The 2025 edition renamed the compliance function as the…","L’édition 2025 a renommé la fonction conformité en…"),o:_(["Anti-bribery function","Ethics committee","Audit department","Risk office"],["Fonction anticorruption","Comité d’éthique","Service d’audit","Bureau des risques"]),a:0,w:_("With clearer independence.","Avec une indépendance clarifiée.")},
 {q:_("Sanctions screening falls mainly under…","Le filtrage des sanctions relève surtout de…"),o:_(["ISO 37301","ISO 37001","ISO 45001","ISO 50001"],["L’ISO 37301","L’ISO 37001","L’ISO 45001","L’ISO 50001"]),a:0,w:_("Wider compliance.","Conformité élargie.")},
 {q:_("Certification to ISO 37001 guarantees…","La certification ISO 37001 garantit…"),o:_(["A conforming system, not zero bribery","That bribery never happens","Immunity from prosecution","Clean business partners"],["Un système conforme, pas zéro corruption","Que la corruption n’arrive jamais","L’immunité de poursuites","Des partenaires irréprochables"]),a:0,w:_("System, not outcome.","Système, pas résultat.")}
]};

M[1]={id:"i37m2",t:_("Controls that work","Des contrôles qui fonctionnent"),
lessons:[
{id:"i37m2l1",min:10,t:_("Due diligence, gifts and conflicts of interest","Diligence, cadeaux et conflits d’intérêts"),
 goals:_(["Run proportionate due diligence","Set gift and hospitality rules","Handle conflicts of interest"],["Mener une diligence proportionnée","Fixer les règles cadeaux et invitations","Traiter les conflits d’intérêts"]),
 steps:[
 {k:"vis",v:"deck",h:_("The scrap buyer’s cousin","Le cousin de l’acheteur de ferraille"),
  slides:[
  {l:"dialog",scene:_("Compliance review","Revue conformité"),lines:[
   say(CARMEN,"Our scrap contract went to a new firm at 8% below market. The owner is the cousin of the buyer who ran the tender.","Notre contrat de ferraille est allé à une nouvelle société à 8 % sous le marché. Le propriétaire est le cousin de l’acheteur qui a mené l’appel d’offres."),
   say(RAUL,"He didn’t tell me. I’d have taken him off the tender.","Il ne m’a rien dit. Je l’aurais retiré de l’appel d’offres."),
   you("That’s the conflict-of-interest rule the 2025 edition strengthened: declare it, step aside, record the decision. We re-run the tender and check what the scrap was really worth.","C’est la règle des conflits d’intérêts renforcée par l’édition 2025 : déclarer, se retirer, consigner la décision. On relance l’appel d’offres et on vérifie la vraie valeur de la ferraille.")]},
  {l:"icons",h:_("Core controls","Contrôles essentiels"),items:[
   {ic:"search",h:_("Due diligence","Diligence raisonnable"),p:_("On business associates and staff in high-risk roles, proportionate to the risk.","Sur les partenaires et le personnel à risque, proportionnée au risque.")},
   {ic:"tag",h:_("Gifts and hospitality","Cadeaux et invitations"),p:_("Value limits, a register, no gifts during tenders or inspections.","Plafonds, registre, aucun cadeau pendant appels d’offres ou inspections.")},
   {ic:"scale",h:_("Conflicts of interest","Conflits d’intérêts"),p:_("Declare, assess, step aside, record.","Déclarer, évaluer, se retirer, consigner.")},
   {ic:"coin",h:_("Financial controls","Contrôles financiers"),p:_("Two signatures, no cash, payments only against invoices and contracts.","Double signature, pas d’espèces, paiements uniquement sur facture et contrat.")}]}]},
 {k:"sort",q:_("Under Cordova’s gifts policy, acceptable or not?","Selon la politique cadeaux de Cordova, acceptable ou non ?"),cats:_(["Acceptable, register it","Not acceptable"],["Acceptable, à enregistrer","Non acceptable"]),
  items:[[_("A branded notebook from a supplier at a trade fair","Un carnet logoté d’un fournisseur sur un salon"),0],[_("A weekend trip offered by a bidder during a tender","Un week-end offert par un soumissionnaire pendant un appel d’offres"),1],[_("A modest working lunch with a customer’s engineers","Un déjeuner de travail modeste avec les ingénieurs d’un client"),0],[_("Concert tickets for the environmental inspector before a visit","Des places de concert pour l’inspecteur avant une visite"),1]],
  w:_("Timing, value and the recipient’s role decide. Anything given to an official before an inspection is off limits.","Le moment, la valeur et la fonction du bénéficiaire décident. Rien ne se donne à un agent avant une inspection.")},
 {k:"mcq",q:_("How deep should due diligence on a business associate be?","Quelle profondeur pour la diligence sur un partenaire ?"),
  o:_(["Proportionate to the bribery risk they pose","The same full check for every supplier","None for suppliers below a fixed size","Only after a problem has been reported"],["Proportionnée au risque de corruption qu’il présente","Le même contrôle complet pour tous les fournisseurs","Aucune sous une certaine taille d’entreprise","Seulement après un signalement reçu"]),a:0,
  w:_("A customs broker dealing with officials needs far more scrutiny than a stationery supplier.","Un transitaire en contact avec des agents publics mérite bien plus d’examen qu’un fournisseur de papeterie.")}
 ]},
{id:"i37m2l2",min:10,t:_("Speaking up and investigating","Signaler et enquêter"),
 goals:_(["Set up a trusted reporting channel","Protect reporters from retaliation","Investigate fairly"],["Mettre en place un canal de signalement fiable","Protéger les lanceurs d’alerte","Enquêter équitablement"]),
 steps:[
 {k:"vis",v:"deck",h:_("An anonymous message","Un message anonyme"),
  slides:[
  {l:"dialog",scene:_("Hotline report","Signalement par la ligne"),lines:[
   say(CARMEN,"An anonymous report says the night-shift supervisor takes cash from agency workers to give them overtime.","Un signalement anonyme indique que le chef de nuit prend de l’argent aux intérimaires pour leur donner des heures sup."),
   say(DIEGO,"Let’s call the agency workers in tomorrow and ask who sent it.","Convoquons les intérimaires demain et demandons qui l’a envoyé."),
   you("No. We protect the reporter, whoever it is. An independent investigator, not the supervisor’s manager, checks the overtime records and pay data first.","Non. On protège l’auteur, quel qu’il soit. Un enquêteur indépendant, pas le manager du chef, vérifie d’abord les heures sup et les données de paie.")]},
  {l:"flow",h:_("A fair investigation","Une enquête équitable"),steps:[
   {h:_("Triage","Tri"),p:_("Assess the report; protect evidence and the reporter.","Évaluer le signalement ; protéger les preuves et l’auteur.")},
   {h:_("Independent investigator","Enquêteur indépendant"),p:_("No reporting line to the people involved.","Aucun lien hiérarchique avec les personnes concernées.")},
   {h:_("Evidence first","Preuves d’abord"),p:_("Records, then interviews, the subject last.","Documents, puis entretiens, la personne visée en dernier.")},
   {h:_("Decide and fix","Décider et corriger"),p:_("Sanction if proven; fix the control that failed.","Sanction si avéré ; corriger le contrôle défaillant.")}]}]},
 {k:"multi",q:_("What makes a reporting channel trustworthy?","Qu’est-ce qui rend un canal de signalement fiable ?"),
  o:_(["Anonymous reporting is possible","Retaliation is forbidden and punished","Reporters get feedback on the outcome","Reports go straight to the people accused"],["Le signalement anonyme est possible","Les représailles sont interdites et sanctionnées","L’auteur est informé des suites","Les signalements vont directement aux personnes visées"]),a:[0,1,2],
  w:_("If people fear exposure or see nothing happen, reports dry up.","Si les gens craignent d’être exposés ou ne voient rien se passer, les signalements se tarissent.")},
 {k:"order",q:_("Put the investigation steps in order.","Remettez les étapes de l’enquête dans l’ordre."),
  items:_(["Log the report and secure overtime and pay records","Appoint an investigator independent of the night shift","Analyse records for unusual overtime patterns","Interview witnesses, then the supervisor","Decide on sanctions and change the overtime approval control"],["Enregistrer le signalement et sécuriser les données d’heures et de paie","Nommer un enquêteur indépendant de l’équipe de nuit","Analyser les données pour repérer des anomalies","Entendre les témoins, puis le chef d’équipe","Décider des sanctions et revoir le contrôle des heures sup"]),
  w:_("Evidence before interviews; the subject heard last, with a fair chance to respond.","Les preuves avant les entretiens ; la personne visée entendue en dernier, avec un droit de réponse.")}
 ]}
],
quiz:[
 {q:_("A buyer related to a bidder should…","Un acheteur apparenté à un soumissionnaire doit…"),o:_(["Declare it and step aside","Keep quiet if the price is good","Ask the bidder to lower prices","Sign the contract quickly"],["Le déclarer et se retirer","Se taire si le prix est bon","Demander une baisse de prix","Signer vite le contrat"]),a:0,w:_("Conflict of interest.","Conflit d’intérêts.")},
 {q:_("Gifts to an inspector before a visit are…","Des cadeaux à un inspecteur avant une visite sont…"),o:_(["Not acceptable","Fine if registered","Fine under a limit","Fine if modest"],["Non acceptables","Admis si enregistrés","Admis sous un plafond","Admis s’ils sont modestes"]),a:0,w:_("Officials, timing.","Agents publics, moment.")},
 {q:_("The person accused should be interviewed…","La personne visée doit être entendue…"),o:_(["Last, after evidence is gathered","First, to save time","Never, to avoid conflict","By the reporter directly"],["En dernier, après les preuves","En premier, pour gagner du temps","Jamais, pour éviter le conflit","Par l’auteur du signalement"]),a:0,w:_("Fair process.","Procédure équitable.")},
 {q:_("Due diligence depth should be…","La profondeur de la diligence doit être…"),o:_(["Proportionate to risk","Identical for all","Skipped for small firms","Done only after incidents"],["Proportionnée au risque","Identique pour tous","Omise pour les petites entreprises","Faite seulement après incident"]),a:0,w:_("Risk-based.","Fondée sur le risque.")}
]};

M[2]={id:"i37m3",t:_("Governance, culture and audit","Gouvernance, culture et audit"),
lessons:[
{id:"i37m3l1",min:10,t:_("Tone from the top and the anti-bribery function","L’exemplarité de la direction et la fonction anticorruption"),
 goals:_(["Define the governing body’s role","Give the anti-bribery function independence","Measure culture"],["Définir le rôle de l’organe de gouvernance","Donner son indépendance à la fonction anticorruption","Mesurer la culture"]),
 steps:[
 {k:"vis",v:"deck",h:_("Nine days at the border","Neuf jours à la frontière"),
  slides:[
  {l:"dialog",scene:_("The decision","La décision"),lines:[
   say(DIEGO,"We won’t pay. I’ll call the customer and explain the delay myself.","On ne paiera pas. J’appelle le client et j’explique moi-même le retard."),
   say(CARMEN,"And I’ll file a complaint through the chamber of commerce about the broker.","Et je dépose une plainte via la chambre de commerce contre le transitaire."),
   you("That call matters more than any policy. Staff saw the plant manager accept a cost rather than pay. We’ll tell the story in the next training, without names.","Cet appel compte plus que toute politique. Le personnel a vu le directeur accepter un coût plutôt que payer. On racontera l’histoire à la prochaine formation, sans les noms.")]},
  {l:"icons",h:_("Who does what","Qui fait quoi"),items:[
   {ic:"bank",h:_("Governing body","Organe de gouvernance"),p:_("Approves the policy, oversees the system, receives reports.","Approuve la politique, supervise le système, reçoit les rapports.")},
   {ic:"factory",h:_("Top management","Direction"),p:_("Provides resources, leads by example, promotes culture.","Fournit les ressources, montre l’exemple, promeut la culture.")},
   {ic:"tag",h:_("Anti-bribery function","Fonction anticorruption"),p:_("Competent, independent, with direct access to the governing body.","Compétente, indépendante, avec accès direct à l’organe de gouvernance.")}]}]},
 {k:"mcq",q:_("Carmen reports to Raúl, the purchasing manager, on anti-bribery matters. What is the problem?","Carmen rend compte à Raúl, responsable achats, sur la corruption. Quel est le problème ?"),
  o:_(["Her independence over a high-risk area is compromised","Raúl lacks the time to read her reports","There is no problem with this reporting line","She should report to the customs broker"],["Son indépendance sur une zone à risque est compromise","Raúl n’a pas le temps de lire ses rapports","Cette ligne hiérarchique ne pose aucun problème","Elle devrait rendre compte au transitaire"]),a:0,
  w:_("The function needs direct access to top management and the governing body, not to a manager whose area it oversees.","La fonction doit avoir un accès direct à la direction et à l’organe de gouvernance, pas à un manager dont elle surveille le domaine.")},
 {k:"multi",q:_("Which indicators help show an anti-bribery culture?","Quels indicateurs aident à montrer une culture anticorruption ?"),
  o:_(["Speak-up survey results over time","Number of reports and time to close them","Gifts declined and registered","Number of posters on the walls"],["Résultats des enquêtes d’expression dans le temps","Nombre de signalements et délai de traitement","Cadeaux refusés et enregistrés","Nombre d’affiches aux murs"]),a:[0,1,2],
  w:_("Culture shows in behaviour and trust, not in decoration.","La culture se voit dans les comportements et la confiance, pas dans la décoration.")}
 ]},
{id:"i37m3l2",min:10,t:_("The certification audit","L’audit de certification"),
 goals:_(["Show controls operating","Grade findings","Integrate with 37301"],["Montrer des contrôles qui fonctionnent","Classer les constats","Intégrer avec la 37301"]),
 steps:[
 {k:"vis",v:"deck",h:_("Lena samples payments","Lena échantillonne les paiements"),
  slides:[
  {l:"dialog",scene:_("Stage 2 audit","Audit d’étape 2"),lines:[
   say(LENA,"I sampled 25 payments to customs brokers. Two have a line called “expedite services” with no description and no invoice detail.","J’ai échantillonné 25 paiements aux transitaires. Deux comportent une ligne « services d’accélération » sans description ni détail de facture."),
   say(CARMEN,"Both before our new financial controls in June.","Les deux sont antérieurs à nos nouveaux contrôles financiers de juin."),
   say(LENA,"Then show me they were investigated and that later payments are clean.","Alors montrez-moi qu’ils ont fait l’objet d’une enquête et que les paiements ultérieurs sont propres.")]}]},
 {k:"sort",q:_("Grade the findings.","Classez les constats."),cats:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration"]),
  items:[[_("No bribery risk assessment has ever been done","Aucune évaluation du risque de corruption n’a jamais été faite"),0],[_("The gifts register misses two entries this year","Le registre des cadeaux manque deux entrées cette année"),1],[_("Training could include the border story as a case","La formation pourrait intégrer l’histoire de la frontière"),2],[_("Due diligence on one low-risk supplier is a month late","La diligence sur un fournisseur à faible risque a un mois de retard"),1]],
  w:_("Without a risk assessment, controls have no basis: that is systemic.","Sans évaluation des risques, les contrôles n’ont pas de fondement : c’est systémique.")},
 {k:"fill",q:_("Complete the integration note.","Complétez la note d’intégration."),
  text:_("We run ISO 37001 and ISO 37301 as one {0}, with one compliance {1}, a shared {2} channel and a combined {3} programme.","Nous gérons l’ISO 37001 et l’ISO 37301 comme un seul {0}, avec une seule évaluation des {1} de conformité, un canal de {2} commun et un programme d’{3} combiné."),
  bank:_(["system","risk assessment","reporting","internal audit","brochure","holiday","press","advertising"],["système","risques","signalement","audit interne","brochure","vacances","presse","publicité"]),a:[0,1,2,3],
  w:_("Same structure, one system, less duplication.","Même structure, un seul système, moins de doublons.")}
 ]}
],
quiz:[
 {q:_("The anti-bribery function should have direct access to…","La fonction anticorruption doit avoir un accès direct à…"),o:_(["The governing body","The purchasing manager","The customs broker","External auditors only"],["L’organe de gouvernance","Le responsable achats","Le transitaire","Seulement aux auditeurs externes"]),a:0,w:_("Independence.","Indépendance.")},
 {q:_("Culture is best shown by…","La culture se montre le mieux par…"),o:_(["Behaviour and speak-up data","Posters and slogans","A long policy text","Annual gala dinners"],["Comportements et données de signalement","Affiches et slogans dans les locaux","Une longue politique très détaillée","Des dîners de gala annuels"]),a:0,w:_("Evidence of trust.","Preuves de confiance.")},
 {q:_("No bribery risk assessment at all is…","L’absence totale d’évaluation du risque de corruption est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Acceptable for SMEs"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Acceptable pour les PME"]),a:0,w:_("Systemic.","Systémique.")},
 {q:_("37001 and 37301 integrate because they share…","La 37001 et la 37301 s’intègrent car elles partagent…"),o:_(["The Harmonized Structure","The same scope exactly","A single certificate","The same publication year"],["La structure harmonisée","Exactement le même champ","Un certificat unique","La même année de publication"]),a:0,w:_("Clauses 4 to 10.","Articles 4 à 10.")}
]};

const EX=[
{q:_("When was ISO 37001:2025 published?","Quand l’ISO 37001:2025 a-t-elle été publiée ?"),o:_(["February 2025","October 2016","April 2021","September 2026"],["Février 2025","Octobre 2016","Avril 2021","Septembre 2026"]),a:0,w:_("Second edition.","Deuxième édition.")},
{q:_("Which changes came with ISO 37001:2025?","Quels changements sont arrivés avec l’ISO 37001:2025 ?"),o:_(["Anti-bribery culture made explicit","The anti-bribery function renamed","Stronger treatment of conflicts of interest","Facilitation payments now allowed"],["La culture anticorruption explicitée","La fonction anticorruption renommée","Un traitement renforcé des conflits d’intérêts","Les paiements de facilitation désormais admis"]),a:[0,1,2],w:_("Plus the Harmonized Structure.","Plus la structure harmonisée.")},
{q:_("What does ISO 37301 cover?","Que couvre l’ISO 37301 ?"),o:_(["Compliance management systems for all obligations","Only the risks of bribery and corruption","Methods for testing the safety of products","The audit of annual financial statements"],["Les systèmes de management de la conformité pour toutes les obligations","Seulement les risques de corruption et de trafic d’influence","Les méthodes d’essai de la sécurité des produits","L’audit des états financiers annuels de la société"]),a:0,w:_("Certifiable since 2021.","Certifiable depuis 2021.")},
{q:_("A broker asks for a “facilitation fee” to release goods from customs. What is it?","Un transitaire demande une « commission de facilitation » pour libérer des marchandises. De quoi s’agit-il ?"),o:_(["A bribe, even if paid through a broker","A normal customs service charge","A tax the company must pay","A tip that the standard allows"],["Un pot-de-vin, même via un transitaire","Des frais de service douaniers normaux","Une taxe à payer obligatoirement","Un pourboire admis par la norme"]),a:0,w:_("Banned by the policy.","Interdit par la politique.")},
{q:_("What can ISO 37001 certification not guarantee?","Que ne peut pas garantir une certification ISO 37001 ?"),o:_(["That no bribery will occur","That a system is in place","That controls were audited","That a policy exists"],["Qu’aucune corruption ne surviendra","Qu’un système existe","Que les contrôles ont été audités","Qu’une politique existe"]),a:0,w:_("System, not outcome.","Système, pas résultat.")},
{q:_("At Cordova, which activity carries the highest bribery risk?","Chez Cordova, quelle activité présente le plus haut risque de corruption ?"),o:_(["Customs and import brokers","Recruitment of office staff","Gifts with customer engineers","Office supplies purchasing"],["Douane et transitaires","Recrutement du personnel de bureau","Cadeaux avec les ingénieurs clients","Achat de fournitures"]),a:0,w:_("Score 20 of 25.","Score 20 sur 25.")},
{q:_("Which are red flags with an intermediary?","Quels sont les signaux d’alerte avec un intermédiaire ?"),o:_(["Commissions far above market","Cash or offshore payment requests","Links to the officials involved","A clear written contract"],["Commissions très au-dessus du marché","Demandes d’espèces ou de paiement à l’étranger","Liens avec les agents concernés","Un contrat écrit clair"]),a:[0,1,2],w:_("Classic signs.","Signes classiques.")},
{q:_("When must the bribery risk assessment be reviewed?","Quand revoir l’évaluation du risque de corruption ?"),o:_(["At planned intervals and after major changes","Only when a regulator formally asks","Once every ten years at the most","Only after a criminal conviction"],["À intervalles planifiés et après des changements majeurs","Seulement à la demande formelle d’un régulateur","Une fois tous les dix ans au maximum","Seulement après une condamnation pénale"]),a:0,w:_("E.g. a new country.","Par ex. un nouveau pays.")},
{q:_("A buyer’s cousin owns the winning bidder. What should have happened?","Le cousin d’un acheteur possède le soumissionnaire retenu. Que fallait-il faire ?"),o:_(["The buyer declares it and steps aside","The buyer negotiates a lower price","Nothing if the price is below market","The cousin signs a confidentiality form"],["L’acheteur le déclare et se retire","L’acheteur négocie un prix plus bas","Rien si le prix est sous le marché","Le cousin signe un engagement de confidentialité"]),a:0,w:_("Conflict of interest.","Conflit d’intérêts.")},
{q:_("Which gift is acceptable under Cordova’s policy?","Quel cadeau est acceptable selon la politique de Cordova ?"),o:_(["A branded notebook at a trade fair","A weekend trip during a tender","Concert tickets for an inspector","Cash for a customs officer"],["Un carnet logoté sur un salon","Un week-end pendant un appel d’offres","Des places de concert pour un inspecteur","De l’argent pour un douanier"]),a:0,w:_("Modest, registered, right timing.","Modeste, enregistré, bon moment.")},
{q:_("How should due diligence be scaled?","Comment calibrer la diligence raisonnable ?"),o:_(["In proportion to the bribery risk","Equally for all associates","Only for the largest suppliers","Only after an allegation"],["En proportion du risque de corruption","À l’identique pour tous","Seulement pour les plus gros fournisseurs","Seulement après une allégation"]),a:0,w:_("Risk-based.","Fondée sur le risque.")},
{q:_("Which financial controls reduce bribery risk?","Quels contrôles financiers réduisent le risque de corruption ?"),o:_(["Two signatures on payments","No cash payments","Payment only against invoice and contract","Paying brokers in advance in cash"],["Double signature des paiements","Aucun paiement en espèces","Paiement uniquement sur facture et contrat","Payer les transitaires d’avance en espèces"]),a:[0,1,2],w:_("Standard controls.","Contrôles standard.")},
{q:_("After an anonymous report, what should management avoid?","Après un signalement anonyme, que doit éviter la direction ?"),o:_(["Trying to identify the reporter","Securing the relevant records","Appointing an independent investigator","Analysing overtime data"],["Chercher à identifier l’auteur","Sécuriser les données concernées","Nommer un enquêteur indépendant","Analyser les heures supplémentaires"]),a:0,w:_("Protect reporters.","Protéger les auteurs.")},
{q:_("What makes a reporting channel trustworthy?","Qu’est-ce qui rend un canal de signalement fiable ?"),o:_(["Anonymity is possible","Retaliation is punished","Reporters get feedback","Reports go to the accused"],["L’anonymat est possible","Les représailles sont sanctionnées","L’auteur reçoit un retour","Les signalements vont aux personnes visées"]),a:[0,1,2],w:_("Trust.","Confiance.")},
{q:_("Who should be interviewed last in an investigation?","Qui doit être entendu en dernier dans une enquête ?"),o:_(["The person accused","The first witness","The reporter","The HR officer"],["La personne visée","Le premier témoin","L’auteur du signalement","Le responsable RH"]),a:0,w:_("After evidence.","Après les preuves.")},
{q:_("Why is it a problem if the anti-bribery function reports to the purchasing manager?","Pourquoi est-ce un problème si la fonction anticorruption rend compte au responsable achats ?"),o:_(["It compromises independence over a risk area","Purchasing managers are always corrupt","The standard bans all reporting lines","It is too expensive for the company"],["Cela compromet l’indépendance sur une zone à risque","Les acheteurs sont toujours corrompus","La norme interdit toute ligne hiérarchique","C’est trop coûteux pour l’entreprise"]),a:0,w:_("Direct access needed.","Accès direct nécessaire.")},
{q:_("What role does the governing body play?","Quel rôle joue l’organe de gouvernance ?"),o:_(["Approves the policy and oversees the system","Runs daily due diligence checks","Approves each gift personally","Investigates every report itself"],["Approuve la politique et supervise le système","Mène les diligences au quotidien","Approuve chaque cadeau personnellement","Enquête lui-même sur chaque signalement"]),a:0,w:_("Oversight.","Supervision.")},
{q:_("Which is the strongest sign of an anti-bribery culture?","Quel est le signe le plus fort d’une culture anticorruption ?"),o:_(["Leaders accepting a cost rather than paying","More posters on the canteen walls","A longer and more detailed code of conduct","A new logo for the compliance programme"],["Des dirigeants qui acceptent un coût plutôt que payer","Plus d’affiches sur les murs de la cantine","Un code de conduite plus long et détaillé","Un nouveau logo pour le programme de conformité"]),a:0,w:_("Tone from the top.","Exemplarité.")},
{q:_("No bribery risk assessment has ever been done. The finding is…","Aucune évaluation du risque de corruption n’a jamais été faite. Le constat est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Not a finding"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Pas un constat"]),a:0,w:_("Systemic.","Systémique.")},
{q:_("Why can ISO 37001 and ISO 37301 run as one system?","Pourquoi l’ISO 37001 et l’ISO 37301 peuvent-elles former un seul système ?"),o:_(["They share the Harmonized Structure","They have identical requirements","One certificate covers both by law","They were published the same day"],["Elles partagent la structure harmonisée","Leurs exigences sont identiques","Un certificat couvre les deux par la loi","Elles sont parues le même jour"]),a:0,w:_("Less duplication.","Moins de doublons.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i37={id:"i37",label:_("ISO TRACK · ISO 37001 & 37301","PARCOURS ISO · ISO 37001 ET 37301"),
 t:_("ISO 37001 Anti-Bribery and ISO 37301 Compliance","L’anticorruption ISO 37001 et la conformité ISO 37301"),
 d:_("ISO 37001:2025 and ISO 37301:2021 in practice: what changed in 2025, bribery risk assessment, red flags with intermediaries, proportionate due diligence, gifts and conflicts of interest, financial controls, speak-up channels and fair investigations, the anti-bribery function, culture and the certification audit.","L’ISO 37001:2025 et l’ISO 37301:2021 en pratique : ce qui a changé en 2025, évaluation du risque de corruption, signaux d’alerte avec les intermédiaires, diligence proportionnée, cadeaux et conflits d’intérêts, contrôles financiers, canaux de signalement et enquêtes équitables, fonction anticorruption, culture et audit de certification."),
 case:{icon:"⚖️",name:"Cordova Components",h:_("A facilitation fee at the border","Une commission de facilitation à la frontière"),p:_("You refuse a customs payment, uncover a conflict of interest in a scrap tender, protect an anonymous reporter and make the compliance function truly independent.","Vous refusez un paiement en douane, découvrez un conflit d’intérêts dans un appel d’offres de ferraille, protégez un lanceur d’alerte anonyme et rendez la fonction conformité réellement indépendante.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 37001 or ISO 37301 certification, not an auditor qualification and not legal advice. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO 37001 ou ISO 37301, ni une qualification d’auditeur, ni un conseil juridique. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i37=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i37");
})();
