/* ISO 28000 course, extension (Dec 2026): context, scope and policy, threat scenarios and vulnerability scoring,
   seal integrity, customs security programmes, information security in logistics, security plans and exercises,
   monitoring and audit, and an audit simulation. ISO 28000:2022 follows the Harmonized Structure; requirements
   are paraphrased. Loaded after i28.js. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i28; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i28m1").lessons.push(
{id:"i28m1l3",min:11,t:_("Context, scope and the security policy (4 and 5)","Contexte, domaine et politique de sûreté (4 et 5)"),
 goals:_(["Set the scope along the supply chain Cordova controls or influences","Write a security policy with clear commitments","Assign security roles and authority"],["Fixer le domaine le long de la chaîne que Cordova maîtrise ou influence","Rédiger une politique de sûreté aux engagements clairs","Attribuer rôles et autorité en matière de sûreté"]),
 steps:[
 {k:"vis",v:"deck",h:_("From the mill to the border","De l’aciérie à la frontière"),slides:[
  {l:"flow",h:_("Cordova’s chain","La chaîne de Cordova"),steps:[
   {h:_("Inbound","Amont"),p:_("Steel coils by truck from the mill.","Bobines d’acier par camion depuis l’aciérie.")},
   {h:_("Plant","Usine"),p:_("Receiving, storage, production, loading dock.","Réception, stockage, production, quai de chargement.")},
   {h:_("Outbound","Aval"),p:_("Carriers to Laredo and the Texas customer.","Transporteurs vers Laredo et le client texan.")},
   {h:_("Information","Information"),p:_("Shipping data, customs filings, GPS tracking.","Données d’expédition, déclarations en douane, suivi GPS.")}]},
  {l:"icons",h:_("The security policy commits to…","La politique de sûreté s’engage à…"),items:[
   {ic:"check",h:_("Requirements","Exigences"),p:_("Meet legal, customs and customer security requirements.","Respecter les exigences légales, douanières et clients.")},
   {ic:"target",h:_("Objectives","Objectifs"),p:_("Provide a framework for security objectives.","Fournir un cadre aux objectifs de sûreté.")},
   {ic:"chart",h:_("Improvement","Amélioration"),p:_("Continually improve the security management system.","Améliorer en continu le système de management de la sûreté.")}]}]},
 {k:"mcq",q:_("Cordova’s carriers are independent firms. Should outbound transport be in the scope?","Les transporteurs de Cordova sont indépendants. Le transport aval doit-il être dans le domaine ?"),
  o:_(["Yes, as activities Cordova can influence","No, carriers are outside Cordova’s control","Only if Cordova owns the trucks","Only the part on Mexican roads"],["Oui, comme activités que Cordova peut influencer","Non, les transporteurs échappent à Cordova","Seulement si Cordova possède les camions","Seulement la partie sur routes mexicaines"]),a:0,
  w:_("Most cargo security risks sit in transport. Contracts, requirements and monitoring give Cordova influence.","La plupart des risques de sûreté du fret se situent dans le transport. Contrats, exigences et suivi donnent de l’influence à Cordova.")},
 {k:"multi",q:_("Which belong in Cordova’s security roles? Select all that apply.","Qu’est-ce qui relève des rôles de sûreté de Cordova ? Sélectionnez toutes les bonnes réponses."),
  o:_(["A named security manager reporting to top management","Dock supervisors responsible for seal checks","Authority to stop a shipment that fails checks","The marketing team’s social media posts"],["Un responsable sûreté nommé rendant compte à la direction","Des chefs de quai responsables du contrôle des scellés","L’autorité d’arrêter une expédition non conforme","Les publications du marketing sur les réseaux"]),a:[0,1,2],
  w:_("Roles need names, responsibilities and the authority to act.","Les rôles exigent des noms, des responsabilités et l’autorité d’agir.")}
 ]},
{id:"i28m1l4",min:12,t:_("Threat scenarios and vulnerability scoring","Scénarios de menace et cotation des vulnérabilités"),
 goals:_(["Describe credible threat scenarios","Score likelihood, vulnerability and consequence","Prioritise treatment"],["Décrire des scénarios de menace crédibles","Coter probabilité, vulnérabilité et conséquence","Prioriser le traitement"]),
 steps:[
 {k:"vis",v:"deck",h:_("Think like the adversary","Penser comme l’adversaire"),slides:[
  {l:"bars",h:_("Cordova’s scenarios (threat × vulnerability × consequence, 1–5 each, out of 125)","Les scénarios de Cordova (menace × vulnérabilité × conséquence, 1 à 5 chacune, sur 125)"),rows:[
   {lab:_("Drugs hidden in a trailer at a rest stop","Drogue cachée dans une remorque sur une aire de repos"),v:60,val:_("60","60")},
   {lab:_("Cargo theft on the Monterrey–Laredo highway","Vol de cargaison sur l’autoroute Monterrey–Laredo"),v:48,val:_("48","48")},
   {lab:_("Insider shares shipment schedules","Un initié divulgue les horaires d’expédition"),v:36,val:_("36","36")},
   {lab:_("Fake carrier collects a load","Un faux transporteur récupère un chargement"),v:32,val:_("32","32")}]},
  {l:"big",kick:_("Vulnerability is what Cordova controls","La vulnérabilité, c’est ce que Cordova maîtrise"),big:_("Threats come from outside. Vulnerability depends on Cordova’s controls: seals, routes, vetting, data access.","Les menaces viennent de l’extérieur. La vulnérabilité dépend des maîtrises de Cordova : scellés, itinéraires, vérifications, accès aux données."),sub:_("Treatment usually lowers vulnerability, not the threat itself.","Le traitement réduit en général la vulnérabilité, pas la menace elle-même.")}]},
 {k:"num",q:_("Drugs in a trailer: threat 4, vulnerability 3, consequence 5. What is the score?","Drogue dans une remorque : menace 4, vulnérabilité 3, conséquence 5. Quel est le score ?"),a:60,tol:0,unit:_("/125","/125"),
  w:_("4 × 3 × 5 = 60.","4 × 3 × 5 = 60.")},
 {k:"num",q:_("After banning unscheduled stops and adding GPS geofencing, vulnerability falls to 1. What is the new score?","Après interdiction des arrêts non prévus et ajout d’un géorepérage GPS, la vulnérabilité tombe à 1. Quel est le nouveau score ?"),a:20,tol:0,unit:_("/125","/125"),
  w:_("4 × 1 × 5 = 20, down from 60.","4 × 1 × 5 = 20, contre 60 auparavant.")},
 {k:"mcq",q:_("A new carrier asks to collect loads with drivers whose names change every week. Which scenario does this raise?","Un nouveau transporteur veut collecter avec des chauffeurs dont les noms changent chaque semaine. Quel scénario cela soulève-t-il ?"),
  o:_(["A fake or compromised carrier","Normal driver rotation","A data entry error only","No security concern"],["Un transporteur faux ou compromis","Une rotation normale des chauffeurs","Une simple erreur de saisie","Aucune question de sûreté"]),a:0,
  w:_("Unverified, changing drivers are a classic sign of fictitious pickups. Driver identity checks against the booking are a key control.","Des chauffeurs changeants et non vérifiés sont un signe classique de faux enlèvements. Vérifier l’identité du chauffeur contre la réservation est une maîtrise clé.")}
 ]});

mod("i28m2").lessons.push(
{id:"i28m2l3",min:12,t:_("Seal integrity: ISO 17712 and the VVTT check","Intégrité des scellés : ISO 17712 et le contrôle VVTT"),
 goals:_(["Use high-security seals that meet ISO 17712","Apply the view, verify, tug, twist and turn routine","Control seal stock and records"],["Utiliser des scellés haute sécurité conformes à l’ISO 17712","Appliquer la routine voir, vérifier, tirer, tordre, tourner","Maîtriser le stock de scellés et les enregistrements"]),
 steps:[
 {k:"vis",v:"deck",h:_("A seal is only as good as the process around it","Un scellé ne vaut que par le processus qui l’entoure"),slides:[
  {l:"flow",h:_("VVTT","VVTT"),steps:[
   {h:_("View","Voir"),p:_("Look at the seal and locking mechanism for damage.","Examiner le scellé et le mécanisme de fermeture.")},
   {h:_("Verify","Vérifier"),p:_("Check the number against the shipping documents.","Comparer le numéro aux documents d’expédition.")},
   {h:_("Tug","Tirer"),p:_("Pull to make sure it is properly locked.","Tirer pour s’assurer qu’il est bien verrouillé.")},
   {h:_("Twist and turn","Tordre et tourner"),p:_("Twist and turn to detect tampering or a cut-and-glued seal.","Tordre et tourner pour détecter une manipulation ou un scellé coupé puis recollé.")}]},
  {l:"icons",h:_("Seal controls","Maîtrise des scellés"),items:[
   {ic:"doc",h:_("ISO 17712 high security","ISO 17712 haute sécurité"),p:_("Mechanical seals tested for strength and tamper evidence.","Scellés mécaniques testés pour la résistance et les traces d’effraction.")},
   {ic:"x",h:_("Locked stock","Stock verrouillé"),p:_("Seals kept locked, issued by a named person, log of every number.","Scellés sous clé, remis par une personne désignée, registre de chaque numéro.")},
   {ic:"check",h:_("Two people","Deux personnes"),p:_("One applies, another verifies and records.","L’une pose, l’autre vérifie et enregistre.")}]}]},
 {k:"num",q:_("The seal log shows 1,200 seals received and 1,146 applied. The safe holds 51. How many seals are unaccounted for?","Le registre indique 1 200 scellés reçus et 1 146 posés. Le coffre en contient 51. Combien de scellés manquent ?"),a:3,tol:0,unit:_("seals","scellés"),
  w:_("1,200 − 1,146 − 51 = 3 missing seals, which must be investigated and reported.","1 200 − 1 146 − 51 = 3 scellés manquants, à rechercher et signaler.")},
 {k:"order",q:_("Order the seal procedure at Cordova’s dock.","Ordonnez la procédure de scellés au quai de Cordova."),
  items:_(["Inspect the empty trailer before loading","Load under camera coverage","Issue a seal from the locked stock and log its number","Apply the seal with a second person present","Perform VVTT and record the result","Send the seal number to the carrier and customer"],["Inspecter la remorque vide avant chargement","Charger sous vidéosurveillance","Sortir un scellé du stock verrouillé et noter son numéro","Poser le scellé en présence d’une seconde personne","Faire le VVTT et en consigner le résultat","Transmettre le numéro au transporteur et au client"])},
 {k:"mcq",q:_("At the border the seal number does not match the documents. What should the procedure say?","À la frontière, le numéro du scellé ne correspond pas aux documents. Que doit prévoir la procédure ?"),
  o:_(["Treat it as a security incident and report it","Replace the seal and continue","Ignore it if the load looks intact","Ask the driver to correct the documents"],["Le traiter comme un incident de sûreté et le signaler","Remplacer le scellé et continuer","L’ignorer si le chargement semble intact","Demander au chauffeur de corriger les documents"]),a:0,
  w:_("A mismatch can mean tampering. It triggers the incident procedure and notification of the right parties.","Une discordance peut signifier une effraction. Elle déclenche la procédure d’incident et l’alerte des bonnes parties.")}
 ]},
{id:"i28m2l4",min:11,t:_("Customs security programmes and ISO 28000","Programmes de sûreté douanière et ISO 28000"),
 goals:_(["Relate ISO 28000 to customs programmes such as C-TPAT and AEO","Use one system to meet several sets of criteria","Know what each recognition brings"],["Relier l’ISO 28000 aux programmes douaniers comme C-TPAT et OEA","Utiliser un système pour satisfaire plusieurs référentiels","Savoir ce qu’apporte chaque reconnaissance"]),
 steps:[
 {k:"vis",v:"deck",h:_("Different badges, similar controls","Des labels différents, des maîtrises proches"),slides:[
  {l:"compare",neutral:true,h:_("Two kinds of recognition","Deux types de reconnaissance"),
   left:{h:_("ISO 28000 certification","Certification ISO 28000"),items:_(["A management system audited by a certification body","Risk-based, any part of the supply chain"],["Un système de management audité par un organisme de certification","Fondé sur les risques, toute partie de la chaîne"])},
   right:{h:_("Customs programmes","Programmes douaniers"),items:_(["US C-TPAT and Mexico’s Authorized Economic Operator","Validated by customs; can bring fewer inspections and faster border crossing"],["C-TPAT aux États-Unis et Opérateur économique agréé au Mexique","Validés par la douane ; peuvent réduire les contrôles et accélérer le passage"])}},
  {l:"icons",h:_("Controls they share","Maîtrises communes"),items:[
   {ic:"check",h:_("Seals and inspections","Scellés et inspections"),p:_("High-security seals and multi-point trailer inspections.","Scellés haute sécurité et inspections de remorque en plusieurs points.")},
   {ic:"mega",h:_("Business partners","Partenaires"),p:_("Security requirements for carriers and suppliers.","Exigences de sûreté pour transporteurs et fournisseurs.")},
   {ic:"search",h:_("People and access","Personnes et accès"),p:_("Background checks where lawful, badges, visitor control.","Vérifications d’antécédents si la loi le permet, badges, contrôle des visiteurs.")}]}]},
 {k:"mcq",q:_("The Texas customer asks whether Cordova is a C-TPAT partner. Does ISO 28000 certification answer that?","Le client texan demande si Cordova est partenaire C-TPAT. La certification ISO 28000 y répond-elle ?"),
  o:_(["No, but it supports the evidence needed","Yes, they are the same thing","Yes, ISO issues C-TPAT status","No, the two are incompatible"],["Non, mais elle étaie les preuves nécessaires","Oui, c’est la même chose","Oui, l’ISO délivre le statut C-TPAT","Non, les deux sont incompatibles"]),a:0,
  w:_("Customs programmes are run by customs authorities. A working ISO 28000 system makes it easier to meet and show their criteria.","Les programmes douaniers sont gérés par les douanes. Un système ISO 28000 opérationnel aide à satisfaire et prouver leurs critères.")}
 ]},
{id:"i28m2l5",min:11,t:_("Information security in logistics","Sécurité de l’information en logistique"),
 goals:_(["Protect shipment data that criminals can use","Control access to tracking and booking systems","Respond to a data leak"],["Protéger les données d’expédition exploitables par des criminels","Maîtriser l’accès aux systèmes de suivi et de réservation","Réagir à une fuite de données"]),
 steps:[
 {k:"vis",v:"deck",h:_("Data can be stolen before cargo is","Les données peuvent être volées avant la cargaison"),slides:[
  {l:"icons",h:_("What criminals want to know","Ce que veulent savoir les criminels"),items:[
   {ic:"clock",h:_("When","Quand"),p:_("Pickup times and routes.","Heures d’enlèvement et itinéraires.")},
   {ic:"factory",h:_("What","Quoi"),p:_("High-value loads and their contents.","Chargements de valeur et leur contenu.")},
   {ic:"globe",h:_("Where","Où"),p:_("Live GPS positions and stops.","Positions GPS en direct et arrêts.")}]},
  {l:"flow",h:_("Cordova’s controls","Les maîtrises de Cordova"),steps:[
   {h:_("Need to know","Besoin d’en connaître"),p:_("Only planners and the security team see schedules.","Seuls planificateurs et équipe sûreté voient les horaires.")},
   {h:_("Strong access","Accès renforcé"),p:_("Individual logins and two-factor authentication on tracking.","Identifiants individuels et double authentification sur le suivi.")},
   {h:_("Booking verification","Vérification des réservations"),p:_("Callbacks to known numbers before changing a pickup.","Rappel à des numéros connus avant de modifier un enlèvement.")}]}]},
 {k:"num",q:_("43 people had access to the GPS tracking portal. After a review, 11 keep it. By what percentage did access fall?","43 personnes avaient accès au portail de suivi GPS. Après revue, 11 le gardent. De quel pourcentage l’accès a-t-il baissé ?"),a:74.4,tol:0.1,unit:_("%","%"),
  w:_("(43 − 11) ÷ 43 = 74.4%.","(43 − 11) ÷ 43 = 74,4 %.")},
 {k:"mcq",q:_("An email from the “carrier” asks to change tonight’s pickup address. What should the planner do?","Un e-mail du « transporteur » demande de changer l’adresse d’enlèvement de ce soir. Que doit faire le planificateur ?"),
  o:_(["Call the carrier on a known number first","Change it, the email looks genuine","Reply to the email to confirm","Forward it to the driver directly"],["Appeler d’abord le transporteur à un numéro connu","Le changer, l’e-mail semble authentique","Répondre à l’e-mail pour confirmer","Le transférer directement au chauffeur"]),a:0,
  w:_("Spoofed emails are a common route to cargo theft. Verification through a known channel is the control.","Les e-mails usurpés sont une voie courante de vol de fret. La vérification par un canal connu est la maîtrise.")}
 ]});

mod("i28m3").lessons.splice(1,0,
{id:"i28m3l1b",min:12,t:_("Security plans, exercises and recovery","Plans de sûreté, exercices et reprise"),
 goals:_(["Write response and recovery plans for key scenarios","Set recovery time objectives","Run and learn from exercises"],["Rédiger des plans de réponse et de reprise pour les scénarios clés","Fixer des objectifs de délai de reprise","Mener des exercices et en tirer les leçons"]),
 steps:[
 {k:"vis",v:"deck",h:_("When prevention fails","Quand la prévention échoue"),slides:[
  {l:"flow",h:_("Hijacked truck plan","Plan camion détourné"),steps:[
   {h:_("Detect","Détecter"),p:_("GPS geofence alert or panic button.","Alerte de géorepérage GPS ou bouton d’urgence.")},
   {h:_("Respond","Répondre"),p:_("Call driver, alert carrier and authorities, protect people first.","Appeler le chauffeur, alerter transporteur et autorités, protéger d’abord les personnes.")},
   {h:_("Inform","Informer"),p:_("Customer and customs where required.","Client et douane si nécessaire.")},
   {h:_("Recover","Reprendre"),p:_("Replacement shipment within the recovery time objective.","Expédition de remplacement dans le délai de reprise visé.")}]},
  {l:"bars",h:_("Last exercise: minutes to each step","Dernier exercice : minutes jusqu’à chaque étape"),rows:[
   {lab:_("Alert seen by the control room","Alerte vue par la salle de contrôle"),v:6,val:_("6","6")},
   {lab:_("Carrier and authorities informed","Transporteur et autorités informés"),v:19,val:_("19","19")},
   {lab:_("Customer informed","Client informé"),v:55,val:_("55","55")}],
   note:_("The plan targets 30 minutes to inform the customer.","Le plan vise 30 minutes pour informer le client.")}]},
 {k:"num",q:_("The customer was informed after 55 minutes against a 30-minute target. By how many minutes was the target missed?","Le client a été informé après 55 minutes pour un objectif de 30. De combien de minutes l’objectif a-t-il été manqué ?"),a:25,tol:0,unit:_("minutes","minutes"),
  w:_("55 − 30 = 25 minutes. The exercise report should find why and fix it.","55 − 30 = 25 minutes. Le compte rendu d’exercice doit en trouver la cause et y remédier.")},
 {k:"mcq",q:_("After the exercise, the night control room did not have the customer’s emergency number. What comes next?","Après l’exercice, la salle de contrôle de nuit n’avait pas le numéro d’urgence du client. Quelle suite donner ?"),
  o:_(["Update the plan and contact list, then retest","Note it and wait for a real incident","Blame the night operator","Cancel future exercises"],["Mettre à jour plan et contacts, puis retester","Le noter et attendre un vrai incident","Blâmer l’opérateur de nuit","Annuler les prochains exercices"]),a:0,
  w:_("Exercises exist to find gaps. Plans are revised and tested again.","Les exercices servent à trouver les lacunes. Les plans sont révisés et testés à nouveau.")}
 ]},
{id:"i28m3l1c",min:11,t:_("Monitoring, internal audit and management review","Surveillance, audit interne et revue de direction"),
 goals:_(["Track security indicators","Audit the dock and carriers","Bring incidents and exercises to management review"],["Suivre des indicateurs de sûreté","Auditer le quai et les transporteurs","Apporter incidents et exercices à la revue de direction"]),
 steps:[
 {k:"vis",v:"deck",h:_("Proving security works","Prouver que la sûreté fonctionne"),slides:[
  {l:"bars",h:_("Cordova’s security indicators this year","Les indicateurs de sûreté de Cordova cette année"),rows:[
   {lab:_("Trailers inspected before loading (%)","Remorques inspectées avant chargement (%)"),v:97,val:_("97%","97 %")},
   {lab:_("Seal checks recorded (%)","Contrôles de scellés enregistrés (%)"),v:99,val:_("99%","99 %")},
   {lab:_("Carriers with signed security requirements (%)","Transporteurs avec exigences de sûreté signées (%)"),v:82,val:_("82%","82 %")},
   {lab:_("GPS alerts answered within 10 minutes (%)","Alertes GPS traitées sous 10 minutes (%)"),v:88,val:_("88%","88 %")}]}]},
 {k:"num",q:_("Cordova uses 17 carriers; 14 have signed its security requirements. What share is that?","Cordova fait appel à 17 transporteurs ; 14 ont signé ses exigences de sûreté. Quelle part cela représente-t-il ?"),a:82.4,tol:0.1,unit:_("%","%"),
  w:_("14 ÷ 17 = 82.4%. The three others should not get high-risk loads.","14 ÷ 17 = 82,4 %. Les trois autres ne devraient pas recevoir de chargements à risque.")},
 {k:"multi",q:_("Which belong in the security management review? Select all that apply.","Qu’est-ce qui relève de la revue de direction sûreté ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Incidents and near misses","Exercise results and lessons","Changes in threats on key routes","The canteen menu"],["Incidents et presque-incidents","Résultats et leçons des exercices","Évolution des menaces sur les itinéraires clés","Le menu de la cantine"]),a:[0,1,2],
  w:_("The review looks at performance, changes in context and the results of tests.","La revue examine la performance, l’évolution du contexte et les résultats des tests.")}
 ]});

mod("i28m3").lessons.push(
{id:"i28m3l3",min:14,t:_("Audit simulation at Cordova","Simulation d’audit chez Cordova"),
 goals:_(["Audit the dock, seals and carrier controls","Write findings with requirement and evidence","Recommend a decision"],["Auditer le quai, les scellés et la maîtrise des transporteurs","Rédiger des constats avec exigence et preuve","Recommander une décision"]),
 steps:[
 {k:"vis",v:"deck",h:_("You audit outbound shipments","Vous auditez les expéditions"),slides:[
  {l:"flow",h:_("The trail","La piste"),steps:[
   {h:_("Risk assessment","Évaluation des risques"),p:_("Scenarios scored, treatments chosen.","Scénarios cotés, traitements choisis.")},
   {h:_("Dock","Quai"),p:_("Inspections, cameras, seal procedure.","Inspections, caméras, procédure de scellés.")},
   {h:_("Carriers","Transporteurs"),p:_("Contracts, driver checks, GPS monitoring.","Contrats, vérification des chauffeurs, suivi GPS.")}]}]},
 {k:"spot",q:_("Your notes. Tap the nonconformities.","Vos notes. Touchez les non-conformités.") ,
  sents:_(["Seal numbers in the log match the shipping documents for all 20 sampled loads.","The seal safe was open and unattended during the night shift.","Three carriers moving high-value loads have no signed security requirements.","The last hijacking exercise led to an updated contact list."],["Les numéros de scellés du registre correspondent aux documents pour les 20 chargements échantillonnés.","Le coffre à scellés était ouvert et sans surveillance pendant l’équipe de nuit.","Trois transporteurs de chargements de valeur n’ont pas signé les exigences de sûreté.","Le dernier exercice de détournement a conduit à une mise à jour des contacts."]),a:[1,2],
  w:_("Unsecured seal stock and unvetted carriers for high-risk loads break the controls the risk assessment relies on.","Un stock de scellés non protégé et des transporteurs non vérifiés pour des chargements à risque contreviennent aux maîtrises sur lesquelles repose l’évaluation des risques.")},
 {k:"mcq",q:_("You find two minor nonconformities and no major. What do you recommend?","Vous relevez deux non-conformités mineures et aucune majeure. Que recommandez-vous ?"),
  o:_(["Certification, with accepted action plans","Refusal until both are closed","A new risk assessment first","Certification with no follow-up"],["La certification, avec plans d’action acceptés","Le refus tant qu’elles ne sont pas levées","D’abord une nouvelle évaluation des risques","La certification sans suivi"]),a:0,
  w:_("Minor nonconformities need accepted action plans, checked at surveillance.","Les non-conformités mineures exigent des plans d’action acceptés, vérifiés à la surveillance.")}
 ]});

C.d=_("ISO 28000:2022 on one Mexican manufacturer shipping to Texas: context, scope and policy, threat scenarios and vulnerability scoring, trailers, docks and ISO 17712 seals with the VVTT check, partners and people, customs programmes such as C-TPAT and AEO, information security in logistics, incident response, security plans and exercises, monitoring, internal audit, management review and the certification audit, ending with an audit simulation.","L’ISO 28000:2022 chez un fabricant mexicain qui expédie au Texas : contexte, domaine et politique, scénarios de menace et cotation des vulnérabilités, remorques, quais et scellés ISO 17712 avec le contrôle VVTT, partenaires et personnes, programmes douaniers comme C-TPAT et OEA, sécurité de l’information en logistique, réponse aux incidents, plans de sûreté et exercices, surveillance, audit interne, revue de direction et audit de certification, avec une simulation d’audit.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i28; if(X) X.push(
{q:_("Treatment in security risk usually reduces…","En sûreté, le traitement réduit le plus souvent…"),o:_(["Vulnerability","The threat itself","The consequence scale","The number of carriers"],["La vulnérabilité","La menace elle-même","L’échelle des conséquences","Le nombre de transporteurs"]),a:0,w:_("Controls are what the organization owns.","Les maîtrises relèvent de l’organisation.")},
{q:_("Which standard covers mechanical freight container seals?","Quelle norme couvre les scellés mécaniques de conteneurs ?"),o:_(["ISO 17712","ISO 9001","ISO 14001","ISO 22301"],["ISO 17712","ISO 9001","ISO 14001","ISO 22301"]),a:0,w:_("High-security seals.","Scellés haute sécurité.")},
{q:_("VVTT stands for…","VVTT signifie…"),o:_(["View, verify, tug, twist and turn","Verify, validate, test, track","View, video, time, track","Vet, verify, train, test"],["Voir, vérifier, tirer, tordre, tourner","Vérifier, valider, tester, tracer","Voir, filmer, chronométrer, tracer","Contrôler, vérifier, former, tester"]),a:0,w:_("Seal check routine.","Routine de contrôle du scellé.")},
{q:_("A seal number mismatch at the border should be…","Un numéro de scellé discordant à la frontière doit être…"),o:_(["Treated as a security incident","Corrected by the driver","Ignored if the load is intact","Replaced quietly"],["Traité comme un incident de sûreté","Corrigé par le chauffeur","Ignoré si le chargement est intact","Remplacé discrètement"]),a:0,w:_("Possible tampering.","Effraction possible.")},
{q:_("C-TPAT status is granted by…","Le statut C-TPAT est accordé par…"),o:_(["US Customs and Border Protection","ISO in Geneva","An accredited certification body","The Texas customer"],["Les douanes américaines (CBP)","L’ISO","Un organisme de certification","Le client"]),a:0,w:_("A customs programme.","Un programme douanier.")},
{q:_("A request to change a pickup address by email should be…","Une demande de changement d’adresse d’enlèvement par e-mail doit être…"),o:_(["Verified on a known number","Applied at once","Answered by email","Sent to the driver"],["Vérifiée à un numéro connu","Appliquée aussitôt","Confirmée par e-mail","Transmise au chauffeur"]),a:0,w:_("Spoofing is common.","L’usurpation est fréquente.")},
{q:_("1,200 received − 1,146 applied − 51 in stock leaves…","1 200 reçus − 1 146 posés − 51 en stock laissent…"),o:_(["3 seals missing","51 seals missing","None missing","54 seals missing"],["3 scellés manquants","51 scellés manquants","Aucun manquant","54 scellés manquants"]),a:0,w:_("To investigate.","À rechercher.")},
{q:_("Security exercises are mainly meant to…","Les exercices de sûreté servent surtout à…"),o:_(["Find gaps in plans","Prove plans are perfect","Train only managers","Replace audits"],["Trouver les lacunes des plans","Prouver que les plans sont parfaits","Former seulement les cadres","Remplacer les audits"]),a:0,w:_("Then revise and retest.","Puis réviser et retester.")},
{q:_("Outbound carriers belong in scope because…","Les transporteurs aval sont dans le domaine car…"),o:_(["Cordova can influence them","Cordova owns them","Law requires ownership","They pay for audits"],["Cordova peut les influencer","Cordova les possède","La loi exige la propriété","Ils paient les audits"]),a:0,w:_("Through contracts and monitoring.","Par contrats et suivi.")},
{q:_("An open, unattended seal safe is…","Un coffre à scellés ouvert et sans surveillance est…"),o:_(["A nonconformity","An improvement","Acceptable at night","Out of scope"],["Une non-conformité","Une amélioration","Acceptable la nuit","Hors domaine"]),a:0,w:_("Seal stock must be secured.","Le stock de scellés doit être protégé.")}
);
})();
