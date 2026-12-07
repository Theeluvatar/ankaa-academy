/* ISO 37001 and ISO 37301 course, extension (Dec 2026): governing body and scope, compliance obligations and risk,
   financial and non-financial controls, business associates, personnel controls and training, monitoring and audit,
   compliance culture and an audit simulation. Loaded after i37.js. Requirements are paraphrased. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i37; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i37m1").lessons.push(
{id:"i37m1l3",min:12,t:_("Scope, the governing body and top management (4 and 5)","Domaine, organe de gouvernance et direction (4 et 5)"),
 goals:_(["Define the scope of the anti-bribery and compliance systems","Tell the governing body’s role from top management’s","Set out the independence of the compliance function"],["Définir le domaine des systèmes anticorruption et conformité","Distinguer le rôle de l’organe de gouvernance de celui de la direction","Préciser l’indépendance de la fonction conformité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two levels of leadership","Deux niveaux de leadership"),slides:[
  {l:"compare",neutral:true,h:_("Who does what","Qui fait quoi"),
   left:{h:_("Governing body (the board)","Organe de gouvernance (le conseil)"),items:_(["Approves the policy","Oversees implementation and effectiveness","Receives reports directly from the compliance function"],["Approuve la politique","Supervise la mise en œuvre et l’efficacité","Reçoit directement les rapports de la fonction conformité"])},
   right:{h:_("Top management","Direction"),items:_(["Builds the system into business processes","Provides resources","Promotes a culture where concerns can be raised"],["Intègre le système aux processus métier","Fournit les ressources","Favorise une culture où l’on peut signaler"])}},
  {l:"icons",h:_("The compliance function needs…","La fonction conformité a besoin…"),items:[
   {ic:"scale",h:_("Authority","D’autorité"),p:_("Enough standing to challenge managers, including the plant manager.","D’un poids suffisant pour contester les managers, y compris le directeur d’usine.")},
   {ic:"x",h:_("Independence","D’indépendance"),p:_("Not reporting to the functions it oversees, such as purchasing.","Ne pas dépendre des fonctions qu’elle supervise, comme les achats.")},
   {ic:"mega",h:_("Direct access","D’un accès direct"),p:_("To the governing body when needed, without filtering.","À l’organe de gouvernance si nécessaire, sans filtre.")}]}]},
 {k:"sort",q:_("Governing body or top management?","Organe de gouvernance ou direction ?"),cats:_(["Governing body","Top management"],["Organe de gouvernance","Direction"]),
  items:[[_("Approves the anti-bribery policy","Approuve la politique anticorruption"),0],[_("Assigns budget for due diligence tools","Attribue le budget des outils de diligence"),1],[_("Reviews reports on system effectiveness","Examine les rapports sur l’efficacité du système"),0],[_("Builds controls into purchasing procedures","Intègre les contrôles aux procédures d’achat"),1]]},
 {k:"mcq",q:_("Cordova has no board in Mexico; it is a subsidiary of a family-owned group. Who acts as governing body?","Cordova n’a pas de conseil au Mexique ; c’est une filiale d’un groupe familial. Qui joue le rôle d’organe de gouvernance ?"),
  o:_(["The group board or its designated committee","Nobody, since there is no local board","The compliance officer herself","The external certification auditor"],["Le conseil du groupe ou son comité désigné","Personne, faute de conseil local","La responsable conformité elle-même","L’auditeur externe de certification"]),a:0,
  w:_("Where there is no local board, the standards accept the body or person with oversight, such as the parent’s board or a committee.","En l’absence de conseil local, les normes admettent l’organe ou la personne qui exerce la supervision, comme le conseil de la maison mère ou un comité.")}
 ]},
{id:"i37m1l4",min:12,t:_("Compliance obligations and compliance risk (ISO 37301)","Obligations de conformité et risques de non-conformité (ISO 37301)"),
 goals:_(["Build a register of compliance obligations","Assess compliance risks by likelihood and consequence","Link each risk to an owner and controls"],["Construire un registre des obligations de conformité","Évaluer les risques de non-conformité par probabilité et conséquence","Relier chaque risque à un responsable et à des contrôles"]),
 steps:[
 {k:"vis",v:"deck",h:_("Beyond bribery","Au-delà de la corruption"),slides:[
  {l:"bars",h:_("Cordova’s top compliance risks (out of 25)","Principaux risques de non-conformité de Cordova (sur 25)"),rows:[
   {lab:_("Export controls on steel to the US","Contrôles à l’exportation d’acier vers les États-Unis"),v:16,val:_("16","16")},
   {lab:_("Competition law: price talks at trade fairs","Droit de la concurrence : échanges de prix en salon"),v:15,val:_("15","15")},
   {lab:_("Personal data of employees","Données personnelles des salariés"),v:12,val:_("12","12")},
   {lab:_("Environmental permits","Permis environnementaux"),v:10,val:_("10","10")}]},
  {l:"flow",h:_("For each obligation","Pour chaque obligation"),steps:[
   {h:_("Identify","Identifier"),p:_("Laws, permits, contracts, codes the organization adopts.","Lois, permis, contrats, codes adoptés par l’organisation.")},
   {h:_("Assess risk","Évaluer le risque"),p:_("Likelihood and consequence of not complying.","Probabilité et conséquence d’un manquement.")},
   {h:_("Assign","Attribuer"),p:_("An owner in the business, not only the compliance team.","Un responsable dans les métiers, pas seulement l’équipe conformité.")},
   {h:_("Control and review","Maîtriser et réexaminer"),p:_("Controls, training, monitoring, and review when things change.","Contrôles, formation, surveillance, et réexamen en cas de changement.")}]}]},
 {k:"num",q:_("Competition law risk: likelihood 3, consequence 5. What is the score?","Risque de droit de la concurrence : probabilité 3, conséquence 5. Quel est le score ?"),a:15,tol:0,unit:_("/25","/25"),
  w:_("3 × 5 = 15. A cartel finding could cost a share of turnover and ban Cordova from tenders.","3 × 5 = 15. Une sanction pour entente pourrait coûter une part du chiffre d’affaires et exclure Cordova des appels d’offres.")},
 {k:"mcq",q:_("Who should own the export control obligation?","Qui doit être responsable de l’obligation de contrôle à l’exportation ?"),
  o:_(["The logistics manager, supported by compliance","The compliance officer alone","The external customs broker","Nobody until an audit finds a gap"],["Le responsable logistique, appuyé par la conformité","La responsable conformité seule","Le commissionnaire en douane externe","Personne tant qu’un audit n’a rien trouvé"]),a:0,
  w:_("Obligations are owned where the activity happens. Compliance supports, advises and monitors.","Les obligations relèvent de là où l’activité a lieu. La conformité appuie, conseille et surveille.")},
 {k:"sort",q:_("Which kind of compliance obligation?","Quel type d’obligation de conformité ?"),cats:_(["Requirement","Commitment"],["Exigence","Engagement"]),
  items:[[_("National anti-corruption law","Loi nationale anticorruption"),0],[_("The customer’s supplier code Cordova signed","Le code fournisseurs du client signé par Cordova"),1],[_("Cordova’s voluntary pledge on fair competition","L’engagement volontaire de Cordova sur la concurrence loyale"),1],[_("The wastewater discharge permit","Le permis de rejet des eaux usées"),0]]}
 ]});

mod("i37m2").lessons.push(
{id:"i37m2l3",min:12,t:_("Financial and non-financial controls (8.3 and 8.4)","Contrôles financiers et non financiers (8.3 et 8.4)"),
 goals:_(["Design payment controls that stop bribes","Apply non-financial controls in purchasing and sales","Test controls with data"],["Concevoir des contrôles de paiement qui bloquent les pots-de-vin","Appliquer des contrôles non financiers aux achats et ventes","Tester les contrôles avec des données"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where the money can leak","Là où l’argent peut fuir"),slides:[
  {l:"icons",h:_("Financial controls","Contrôles financiers"),items:[
   {ic:"check",h:_("Separation of duties","Séparation des tâches"),p:_("The person who orders cannot approve and pay.","La personne qui commande ne peut ni approuver ni payer.")},
   {ic:"coin",h:_("Approval levels","Niveaux d’approbation"),p:_("Two signatures above a threshold, for example $5,000.","Deux signatures au-delà d’un seuil, par exemple 5 000 $.")},
   {ic:"x",h:_("Restrictions","Restrictions"),p:_("No cash payments; no payments to third countries or personal accounts.","Pas d’espèces ; pas de paiements vers des pays tiers ou des comptes personnels.")},
   {ic:"search",h:_("Description checks","Contrôle des libellés"),p:_("Vague lines such as “expedite service” are queried before payment.","Les libellés vagues comme « service accéléré » sont interrogés avant paiement.")}]},
  {l:"icons",h:_("Non-financial controls","Contrôles non financiers"),items:[
   {ic:"doc",h:_("Tenders","Appels d’offres"),p:_("At least three bids, sealed, with documented evaluation.","Au moins trois offres, sous pli, avec évaluation documentée.")},
   {ic:"mega",h:_("Rotation","Rotation"),p:_("Buyers of high-risk categories rotate every few years.","Les acheteurs des catégories à risque changent tous les quelques ans.")},
   {ic:"target",h:_("Verification","Vérification"),p:_("Check that services paid for were actually delivered.","Vérifier que les services payés ont bien été rendus.")}]}]},
 {k:"num",q:_("Cordova paid 1,240 invoices to customs brokers. A data test flags 31 with vague descriptions. What share is that?","Cordova a payé 1 240 factures à des commissionnaires en douane. Un test de données en signale 31 aux libellés vagues. Quelle part cela représente-t-il ?"),a:2.5,tol:0.05,unit:_("%","%"),
  w:_("31 ÷ 1,240 = 2.5%. Each must be explained with evidence of the service.","31 ÷ 1 240 = 2,5 %. Chacune doit être justifiée par la preuve du service.")},
 {k:"mcq",q:_("A buyer splits a $9,000 order into two $4,500 orders to stay under the two-signature threshold. What is this?","Un acheteur scinde une commande de 9 000 $ en deux de 4 500 $ pour rester sous le seuil de double signature. De quoi s’agit-il ?"),
  o:_(["A red flag that controls are being bypassed","A normal way to save time on approvals","A sign the threshold is set too high","Nothing, since each order is compliant"],["Un signal que les contrôles sont contournés","Une façon normale de gagner du temps","Un signe que le seuil est trop élevé","Rien, puisque chaque commande est conforme"]),a:0,
  w:_("Order splitting is a classic way around approval limits. Data tests on same supplier, same day are a standard control.","Le fractionnement est un contournement classique des seuils. Les tests sur même fournisseur, même jour sont un contrôle standard.")},
 {k:"sort",q:_("Financial or non-financial control?","Contrôle financier ou non financier ?"),cats:_(["Financial","Non-financial"],["Financier","Non financier"]),
  items:[[_("Two signatures above $5,000","Deux signatures au-delà de 5 000 $"),0],[_("Three sealed bids for scrap sales","Trois offres sous pli pour la vente de ferraille"),1],[_("No cash payments","Pas de paiements en espèces"),0],[_("Rotating buyers in high-risk categories","Rotation des acheteurs des catégories à risque"),1]]}
 ]},
{id:"i37m2l4",min:12,t:_("Business associates and controlled organizations (8.2, 8.5, 8.6)","Partenaires commerciaux et organisations contrôlées (8.2, 8.5, 8.6)"),
 goals:_(["Scale due diligence to risk","Require anti-bribery controls from controlled organizations and partners","Write anti-bribery commitments into contracts"],["Proportionner la diligence au risque","Exiger des contrôles anticorruption des organisations contrôlées et des partenaires","Intégrer des engagements anticorruption aux contrats"]),
 steps:[
 {k:"vis",v:"deck",h:_("Most bribes pass through a third party","La plupart des pots-de-vin passent par un tiers"),slides:[
  {l:"flow",h:_("Cordova’s third-party process","Le processus tiers de Cordova"),steps:[
   {h:_("Classify","Classer"),p:_("Low, medium or high risk by country, activity and contact with officials.","Risque faible, moyen ou élevé selon le pays, l’activité et le contact avec des agents publics.")},
   {h:_("Due diligence","Diligence"),p:_("Ownership, reputation, references, reasons for fees.","Actionnariat, réputation, références, justification des honoraires.")},
   {h:_("Contract","Contrat"),p:_("Anti-bribery commitment, audit rights, right to terminate.","Engagement anticorruption, droit d’audit, droit de résiliation.")},
   {h:_("Monitor","Surveiller"),p:_("Review invoices and renew due diligence periodically.","Contrôler les factures et renouveler la diligence périodiquement.")}]},
  {l:"bars",h:_("Cordova’s third parties","Les tiers de Cordova"),rows:[
   {lab:_("Total business associates","Total des partenaires"),v:820,val:_("820","820")},
   {lab:_("Rated high risk","Classés à risque élevé"),v:46,val:_("46","46")},
   {lab:_("High risk with completed due diligence","Risque élevé avec diligence achevée"),v:39,val:_("39","39")},
   {lab:_("High risk with anti-bribery clause signed","Risque élevé avec clause anticorruption signée"),v:42,val:_("42","42")}]}]},
 {k:"num",q:_("What share of high-risk business associates have completed due diligence?","Quelle part des partenaires à risque élevé a une diligence achevée ?"),a:84.8,tol:0.1,unit:_("%","%"),
  w:_("39 ÷ 46 = 84.8%. The seven others should not be paid until it is done.","39 ÷ 46 = 84,8 %. Les sept autres ne devraient pas être payés avant son achèvement.")},
 {k:"mcq",q:_("A customs broker refuses to sign the anti-bribery clause. What does ISO 37001 expect?","Un commissionnaire en douane refuse de signer la clause anticorruption. Qu’attend l’ISO 37001 ?"),
  o:_(["Treat it as a red flag, and possibly not engage","Engage anyway, the clause is a formality","Pay a higher fee so that it signs","Ask the plant manager to waive the clause"],["Y voir un facteur de risque et décider, voire renoncer","S’engager quand même, la clause est une formalité","Payer davantage pour qu’il signe","Demander au directeur de lever la clause"]),a:0,
  w:_("Where practicable, more-than-low-risk associates are asked for anti-bribery commitments. A refusal is a red flag that weighs in the decision.","Si possible, on demande aux partenaires à risque plus que faible des engagements anticorruption. Un refus est un signal qui pèse dans la décision.")}
 ]},
{id:"i37m2l5",min:11,t:_("Personnel controls and training (7.2 and 7.3)","Contrôles du personnel et formation (7.2 et 7.3)"),
 goals:_(["Apply controls at hiring, promotion and bonus decisions","Target training to roles with more than low bribery risk","Measure training coverage"],["Appliquer des contrôles à l’embauche, la promotion et les primes","Cibler la formation sur les postes à risque plus que faible","Mesurer la couverture de la formation"]),
 steps:[
 {k:"vis",v:"deck",h:_("People in risky roles","Les personnes aux postes à risque"),slides:[
  {l:"icons",h:_("Controls on personnel","Contrôles sur le personnel"),items:[
   {ic:"search",h:_("Before hiring","Avant l’embauche"),p:_("Due diligence for positions with more than low bribery risk.","Diligence pour les postes à risque de corruption plus que faible.")},
   {ic:"coin",h:_("Bonuses","Primes"),p:_("Targets that do not reward bribery, such as sales at any price.","Des objectifs qui ne récompensent pas la corruption, comme les ventes à tout prix.")},
   {ic:"doc",h:_("Declarations","Déclarations"),p:_("Periodic statements of compliance and conflicts of interest.","Déclarations périodiques de conformité et de conflits d’intérêts.")},
   {ic:"check",h:_("Protection","Protection"),p:_("No penalty for refusing a bribe, even if business is lost.","Aucune sanction pour avoir refusé un pot-de-vin, même si une affaire est perdue.")}]}]},
 {k:"num",q:_("62 employees hold roles rated more than low risk. 54 completed the anti-bribery course this year. What is the coverage?","62 salariés occupent des postes à risque plus que faible. 54 ont suivi le module anticorruption cette année. Quelle est la couverture ?"),a:87.1,tol:0.1,unit:_("%","%"),
  w:_("54 ÷ 62 = 87.1%.","54 ÷ 62 = 87,1 %.")},
 {k:"mcq",q:_("The customs coordinator refused the facilitation fee and the shipment was nine days late. Her bonus depends on on-time delivery. What should Cordova do?","La coordinatrice douane a refusé le paiement de facilitation et l’expédition a pris neuf jours de retard. Sa prime dépend des délais. Que doit faire Cordova ?"),
  o:_(["Protect her bonus from the delay","Cut her bonus as the rule says","Ask her to pay next time","Move her to another job"],["Protéger sa prime contre ce retard","Réduire sa prime comme le prévoit la règle","Lui demander de payer la prochaine fois","La muter à un autre poste"]),a:0,
  w:_("Personnel must not suffer for refusing to take part in bribery. Bonus rules that punish refusal undermine the whole system.","Le personnel ne doit pas pâtir d’un refus de participer à la corruption. Des règles de prime qui sanctionnent ce refus minent tout le système.")}
 ]});

mod("i37m3").lessons.splice(1,0,
{id:"i37m3l1b",min:12,t:_("Monitoring, internal audit and review by the compliance function (9)","Surveillance, audit interne et revue par la fonction conformité (9)"),
 goals:_(["Monitor controls with data and indicators","Audit high-risk processes more often","Report to top management and the governing body"],["Surveiller les contrôles par des données et indicateurs","Auditer plus souvent les processus à risque","Rendre compte à la direction et à l’organe de gouvernance"]),
 steps:[
 {k:"vis",v:"deck",h:_("Is the system working?","Le système fonctionne-t-il ?"),slides:[
  {l:"bars",h:_("Indicators reported to the board","Indicateurs présentés au conseil"),rows:[
   {lab:_("Reports received","Signalements reçus"),v:14,val:_("14","14")},
   {lab:_("Closed within 90 days","Clos sous 90 jours"),v:11,val:_("11","11")},
   {lab:_("Gifts declared","Cadeaux déclarés"),v:37,val:_("37","37")},
   {lab:_("Payments flagged by data tests","Paiements signalés par les tests"),v:31,val:_("31","31")}]},
  {l:"flow",h:_("Three layers of review","Trois niveaux de revue"),steps:[
   {h:_("Internal audit","Audit interne"),p:_("Planned programme, impartial auditors, customs and scrap sales audited twice a year.","Programme planifié, auditeurs impartiaux, douane et vente de ferraille auditées deux fois par an.")},
   {h:_("Compliance function review","Revue par la fonction conformité"),p:_("Continual assessment of whether the system is adequate and effective.","Évaluation continue de l’adéquation et de l’efficacité du système.")},
   {h:_("Management and board review","Revue de la direction et du conseil"),p:_("Top management reviews; the governing body reviews at planned intervals.","La direction réexamine ; l’organe de gouvernance réexamine à intervalles planifiés.")}]}]},
 {k:"num",q:_("What share of the 14 reports was closed within 90 days?","Quelle part des 14 signalements a été close sous 90 jours ?"),a:78.6,tol:0.1,unit:_("%","%"),
  w:_("11 ÷ 14 = 78.6%.","11 ÷ 14 = 78,6 %.")},
 {k:"mcq",q:_("Zero reports were received in the Saltillo warehouse in three years. What is the best reading?","Aucun signalement n’a été reçu à l’entrepôt de Saltillo en trois ans. Quelle est la meilleure lecture ?"),
  o:_(["Check whether staff know or trust the channel","Saltillo has no bribery risk at all","The warehouse is the best-run site","Stop monitoring Saltillo to save time"],["Vérifier si le personnel connaît le canal et s’y fie","Saltillo n’a aucun risque de corruption","L’entrepôt est le site le mieux géré","Cesser de surveiller Saltillo"]),a:0,
  w:_("Silence often means fear or ignorance of the channel, not absence of problems.","Le silence traduit souvent la peur ou la méconnaissance du canal, pas l’absence de problème.")}
 ]},
{id:"i37m3l1c",min:11,t:_("Compliance culture and conflicts of interest","Culture de conformité et conflits d’intérêts"),
 goals:_(["Recognise signs of a healthy compliance culture","Manage conflicts of interest through declaration and recusal","Measure culture over time"],["Reconnaître les signes d’une culture de conformité saine","Gérer les conflits d’intérêts par déclaration et déport","Mesurer la culture dans le temps"]),
 steps:[
 {k:"vis",v:"deck",h:_("Culture is what people do when nobody checks","La culture, c’est ce que font les gens quand personne ne contrôle"),slides:[
  {l:"compare",neutral:true,h:_("Signals","Signaux"),
   left:{h:_("Healthy","Sain"),items:_(["People ask before accepting a gift","Managers thank those who raise concerns","Conflicts are declared before a tender"],["On demande avant d’accepter un cadeau","Les managers remercient ceux qui signalent","Les conflits sont déclarés avant un appel d’offres"])},
   right:{h:_("Unhealthy","Malsain"),items:_(["“Everyone does it here”","Reporters are moved or ignored","Targets met no matter how"],["« Tout le monde le fait ici »","Ceux qui signalent sont mutés ou ignorés","Objectifs atteints peu importe comment"])}}]},
 {k:"order",q:_("A buyer’s cousin owns a bidding scrap firm. Order the right handling.","Le cousin d’un acheteur possède une entreprise qui soumissionne pour la ferraille. Ordonnez la bonne gestion."),
  items:_(["The buyer declares the conflict in writing","Compliance records it in the register","The buyer is removed from the tender evaluation","Another evaluator scores the bids","The decision and its basis are documented"],["L’acheteur déclare le conflit par écrit","La conformité l’inscrit au registre","L’acheteur est écarté de l’évaluation","Un autre évaluateur note les offres","La décision et sa justification sont documentées"])},
 {k:"num",q:_("In the speak-up survey, 58% said they would feel safe reporting last year and 71% this year. What is the rise in percentage points?","Dans l’enquête sur la prise de parole, 58 % se disaient en confiance pour signaler l’an dernier et 71 % cette année. Quelle est la hausse en points ?"),a:13,tol:0,unit:_("points","points"),
  w:_("71 − 58 = 13 percentage points.","71 − 58 = 13 points de pourcentage.")}
 ]});

mod("i37m3").lessons.push(
{id:"i37m3l3",min:15,t:_("Audit simulation at Cordova","Simulation d’audit chez Cordova"),
 goals:_(["Audit customs payments and scrap sales","Write findings with requirement and evidence","Recommend a certification decision"],["Auditer les paiements en douane et la vente de ferraille","Rédiger des constats avec exigence et preuve","Recommander une décision de certification"]),
 steps:[
 {k:"vis",v:"deck",h:_("You audit two high-risk processes","Vous auditez deux processus à risque"),slides:[
  {l:"flow",h:_("The trail","La piste"),steps:[
   {h:_("Risk assessment","Évaluation des risques"),p:_("Customs and scrap rated high.","Douane et ferraille classées à risque élevé.")},
   {h:_("Controls","Contrôles"),p:_("Due diligence, contracts, payment checks, tenders.","Diligence, contrats, contrôles de paiement, appels d’offres.")},
   {h:_("Records","Enregistrements"),p:_("Sampled payments, tender files, conflict declarations.","Paiements échantillonnés, dossiers d’appel d’offres, déclarations de conflits.")}]}]},
 {k:"spot",q:_("Your notes. Tap the nonconformities.","Vos notes. Touchez les non-conformités.") ,
  sents:_(["All 25 sampled broker payments match contracts and service evidence.","Seven high-risk brokers were paid this year without completed due diligence.","The last scrap tender had three sealed bids and a documented evaluation.","The compliance officer’s reports to the board were edited by the plant manager before sending."],["Les 25 paiements échantillonnés correspondent aux contrats et aux preuves de service.","Sept commissionnaires à risque élevé ont été payés cette année sans diligence achevée.","Le dernier appel d’offres ferraille comptait trois offres sous pli et une évaluation documentée.","Les rapports de la responsable conformité au conseil ont été modifiés par le directeur avant envoi."]),a:[1,3],
  w:_("Paying high-risk associates without due diligence breaches 8.2. Filtering the compliance function’s reports breaches its independence and direct access (5.3.2).","Payer des partenaires à risque sans diligence enfreint 8.2. Filtrer les rapports de la fonction conformité enfreint son indépendance et son accès direct (5.3.2).")},
 {k:"sort",q:_("Grade each finding.","Classez chaque constat."),cats:_(["Major","Minor"],["Majeure","Mineure"]),
  items:[[_("Compliance reports systematically edited by the plant manager","Rapports de conformité systématiquement modifiés par le directeur"),0],[_("Seven of 46 high-risk brokers paid before due diligence was complete","Sept des 46 commissionnaires à risque payés avant la fin de la diligence"),1],[_("Two gifts missing from the register","Deux cadeaux absents du registre"),1]]},
 {k:"mcq",q:_("You have one major and two minors. What do you tell Cordova?","Vous avez une majeure et deux mineures. Que dites-vous à Cordova ?"),
  o:_(["No certificate until the major is fixed and verified","Certified today, with the major noted","The minors outweigh the major","Restart the whole audit next year"],["Pas de certificat avant la levée vérifiée de la majeure","Certifiée aujourd’hui, avec la majeure notée","Les mineures l’emportent sur la majeure","Recommencer tout l’audit l’an prochain"]),a:0,
  w:_("The independence of the compliance function is a cornerstone; its breakdown is a major nonconformity to close before certification.","L’indépendance de la fonction conformité est un pilier ; sa défaillance est une non-conformité majeure à lever avant la certification.")}
 ]});

C.d=_("ISO 37001 anti-bribery and ISO 37301 compliance management on one Mexican manufacturer: scope, governing body and an independent compliance function, bribery and compliance risk assessment, compliance obligations, due diligence, financial and non-financial controls, business associates and contracts, personnel controls and training, gifts and conflicts of interest, speaking up and investigations, monitoring, audit and review, compliance culture and the certification audit, ending with an audit simulation.","L’ISO 37001 anticorruption et l’ISO 37301 conformité sur un fabricant mexicain : domaine, organe de gouvernance et fonction conformité indépendante, évaluation des risques de corruption et de non-conformité, obligations de conformité, diligence raisonnable, contrôles financiers et non financiers, partenaires et contrats, contrôles du personnel et formation, cadeaux et conflits d’intérêts, signalement et enquêtes, surveillance, audit et revue, culture de conformité et audit de certification, avec une simulation d’audit.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i37; if(X) X.push(
{q:_("Who approves the anti-bribery policy?","Qui approuve la politique anticorruption ?"),o:_(["The governing body","The compliance officer","Each employee","The certification body"],["L’organe de gouvernance","La responsable conformité","Chaque salarié","L’organisme de certification"]),a:0,w:_("And oversees the system.","Et supervise le système.")},
{q:_("The compliance function must have…","La fonction conformité doit avoir…"),o:_(["Authority, independence, direct access","A sales target to meet","A reporting line to purchasing","No contact with the board"],["Autorité, indépendance, accès direct","Un objectif commercial","Un poste aux achats","Aucun contact avec le conseil"]),a:0,w:_("To the governing body.","À l’organe de gouvernance.")},
{q:_("Compliance obligations include…","Les obligations de conformité comprennent…"),o:_(["Requirements and voluntary commitments","Only criminal law provisions","Only signed customer contracts","Only published ISO standards"],["Exigences et engagements volontaires","Seulement le droit pénal","Seulement les contrats clients signés","Seulement les normes ISO publiées"]),a:0,w:_("ISO 37301.","ISO 37301.")},
{q:_("Splitting an order to avoid a second signature is…","Fractionner une commande pour éviter une seconde signature est…"),o:_(["A red flag","Good practice","Required","Harmless"],["Un signal d’alerte","Une bonne pratique","Exigé","Sans conséquence"]),a:0,w:_("Controls are being bypassed.","Les contrôles sont contournés.")},
{q:_("Due diligence on business associates should be…","La diligence sur les partenaires doit être…"),o:_(["Proportionate to risk","Identical for all","Skipped for brokers","Done once forever"],["Proportionnée au risque","Identique pour tous","Omise pour les commissionnaires","Faite une fois pour toutes"]),a:0,w:_("Clause 8.2.","Clause 8.2.")},
{q:_("A partner refusing an anti-bribery clause is…","Un partenaire qui refuse une clause anticorruption est…"),o:_(["A risk factor","Irrelevant","A sign of honesty","Required by law"],["Un facteur de risque","Sans importance","Un signe d’honnêteté","Exigé par la loi"]),a:0,w:_("It weighs in the decision.","Cela pèse dans la décision.")},
{q:_("An employee who refuses a bribe and loses a deal should…","Un salarié qui refuse un pot-de-vin et perd une affaire doit…"),o:_(["Suffer no penalty","Lose the bonus","Be moved","Be warned"],["Ne subir aucune sanction","Perdre sa prime","Être muté","Recevoir un avertissement"]),a:0,w:_("Clause 7.2.","Clause 7.2.")},
{q:_("Zero reports from a site for years most likely means…","Aucun signalement d’un site pendant des années signifie le plus souvent…"),o:_(["Low trust or awareness","No risk at all","Excellent culture","Bad data storage"],["Peu de confiance ou de connaissance","Aucun risque de corruption","Une excellente culture d’éthique","Un mauvais stockage des données"]),a:0,w:_("Check the channel.","Vérifier le canal.")},
{q:_("A conflict of interest in a tender is handled by…","Un conflit d’intérêts dans un appel d’offres se gère par…"),o:_(["Declaration and recusal","Silence","A bonus","Cancelling all tenders"],["Déclaration et déport","Le silence","Une prime","L’annulation de tous les appels"]),a:0,w:_("Documented.","Documenté.")},
{q:_("Editing the compliance officer’s board reports breaches…","Modifier les rapports de la responsable conformité au conseil enfreint…"),o:_(["Her independence","Gifts rules","Training rules","Due diligence"],["Son indépendance","Les règles cadeaux","Les règles de formation","La diligence"]),a:0,w:_("Direct access must be unfiltered.","L’accès direct doit être sans filtre.")}
);
})();
