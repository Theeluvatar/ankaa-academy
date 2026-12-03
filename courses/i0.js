/* ISO track, course 0: Management systems foundations (Harmonized Structure, certification, ISO 19011 internal audit). Dec 2026.
   Case: Cordova Components, a metal parts maker in Monterrey, Mexico. The learner is the new management system coordinator.
   Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor, certification body","Auditrice principale, organisme certificateur"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const ANA={name:_("Ana Torres","Ana Torres"),role:_("Quality manager","Responsable qualité"),c:"#3C8C6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i0m1",t:_("What a management system is","Ce qu’est un système de management"),
lessons:[
{id:"i0m1l1",min:9,t:_("Your first week at Cordova","Votre première semaine chez Cordova"),
 goals:_(["Explain what a management system is","Tell requirement standards from guidelines","Know who writes, certifies and accredits"],["Expliquer ce qu’est un système de management","Distinguer normes d’exigences et lignes directrices","Savoir qui rédige, certifie et accrédite"]),
 steps:[
 {k:"vis",v:"deck",h:_("A customer wants a certificate","Un client veut un certificat"),
  intro:_("Cordova Components machines valves and pump parts in Monterrey, Mexico, with 350 employees. A large European pump maker will only sign a five-year contract if Cordova is certified to ISO 9001 within a year, and ISO 14001 soon after. You have just been hired to coordinate the project.","Cordova Components usine des pièces de vannes et de pompes à Monterrey, au Mexique, avec 350 salariés. Un grand fabricant européen de pompes ne signera un contrat de cinq ans que si Cordova est certifiée ISO 9001 d’ici un an, puis ISO 14001. Vous venez d’être recruté pour coordonner le projet."),
  slides:[
  {l:"dialog",scene:_("Monday, plant manager’s office","Lundi, bureau du directeur d’usine"),lines:[
   say(DIEGO,"We need the ISO certificate. Can we just buy a set of procedures and frame the certificate by June?","Il nous faut le certificat ISO. On ne peut pas acheter un jeu de procédures et encadrer le certificat d’ici juin ?"),
   you("A certificate only says an independent auditor found our system works as the standard requires. We have to run it first.","Un certificat dit seulement qu’un auditeur indépendant a constaté que notre système fonctionne comme l’exige la norme. Il faut d’abord le faire tourner."),
   say(ANA,"And the auditor will want records from at least a few months of real operation, not a binder written last week.","Et l’auditrice voudra des enregistrements de plusieurs mois de fonctionnement réel, pas un classeur écrit la semaine dernière.")]},
  {l:"big",kick:_("A management system","Un système de management"),big:_("The set of policies, processes and responsibilities an organization uses to reach its objectives, and to keep improving.","L’ensemble des politiques, processus et responsabilités qu’une organisation utilise pour atteindre ses objectifs et s’améliorer en continu."),sub:_("ISO 9001 does this for quality, ISO 14001 for the environment, ISO 45001 for health and safety, and so on.","ISO 9001 le fait pour la qualité, ISO 14001 pour l’environnement, ISO 45001 pour la santé et la sécurité, et ainsi de suite.")},
  {l:"flow",h:_("Who does what","Qui fait quoi"),steps:[
   {h:_("ISO writes the standard","L’ISO rédige la norme"),p:_("Through committees of national experts. ISO itself certifies no one.","Par des comités d’experts nationaux. L’ISO elle-même ne certifie personne.")},
   {h:_("A certification body audits","Un organisme certificateur audite"),p:_("Such as a national or international audit firm, working to ISO/IEC 17021-1.","Un cabinet d’audit national ou international, qui travaille selon l’ISO/IEC 17021-1.")},
   {h:_("An accreditation body checks the auditor","Un organisme d’accréditation contrôle l’auditeur"),p:_("A national body, member of the International Accreditation Forum (IAF), accredits certification bodies.","Un organisme national, membre de l’International Accreditation Forum (IAF), accrédite les organismes certificateurs.")}]}]},
 {k:"mcq",q:_("A website offers “ISO 9001 certificates in 48 hours, no audit needed.” What should you tell Diego?","Un site propose « des certificats ISO 9001 en 48 heures, sans audit ». Que dites-vous à Diego ?"),
  o:_(["It is worthless: no audit, no certificate","It is fine as long as the price is low","ISO sells certificates online directly","It is valid for one year, then renewed"],["Il ne vaut rien : sans audit, pas de certificat","C’est bien tant que le prix est bas","L’ISO vend directement des certificats en ligne","Il vaut un an, puis se renouvelle"]),a:0,
  w:_("The customer will check that the certificate comes from an accredited certification body. You can check this in the IAF CertSearch database.","Le client vérifiera que le certificat vient d’un organisme accrédité. On peut le contrôler dans la base IAF CertSearch.")},
 {k:"sort",q:_("Can an organization be certified to each standard?","Une organisation peut-elle être certifiée selon chaque norme ?"),cats:_(["Certifiable requirements","Guidelines only"],["Exigences certifiables","Lignes directrices seulement"]),
  items:[[_("ISO 9001 Quality management systems","ISO 9001 Systèmes de management de la qualité"),0],[_("ISO 31000 Risk management","ISO 31000 Management du risque"),1],[_("ISO 14001 Environmental management systems","ISO 14001 Systèmes de management environnemental"),0],[_("ISO 26000 Social responsibility","ISO 26000 Responsabilité sociétale"),1]],
  w:_("Requirement standards use “shall” and can be audited for certification. Guidelines use “should” and cannot.","Les normes d’exigences utilisent « doit » et peuvent être auditées pour certification. Les lignes directrices utilisent « devrait » et ne le peuvent pas.")}
 ]},
{id:"i0m1l2",min:9,t:_("The certification cycle","Le cycle de certification"),
 goals:_(["Describe the three-year cycle","Explain stage 1 and stage 2 audits","Know what surveillance means"],["Décrire le cycle de trois ans","Expliquer les audits d’étape 1 et d’étape 2","Savoir ce que recouvre la surveillance"]),
 steps:[
 {k:"vis",v:"deck",h:_("From first audit to renewal","Du premier audit au renouvellement"),
  slides:[
  {l:"flow",h:_("A typical three-year cycle","Un cycle type de trois ans"),steps:[
   {h:_("Stage 1","Étape 1"),p:_("Readiness review: documents, scope, internal audit and management review done?","Revue de préparation : documents, périmètre, audit interne et revue de direction faits ?")},
   {h:_("Stage 2","Étape 2"),p:_("On-site audit of how the system really works. Certificate if no open major nonconformity.","Audit sur site du fonctionnement réel. Certificat si aucune non-conformité majeure ouverte.")},
   {h:_("Surveillance, years 1 and 2","Surveillance, années 1 et 2"),p:_("Shorter audits each year on a sample of processes.","Des audits plus courts chaque année sur un échantillon de processus.")},
   {h:_("Recertification, year 3","Renouvellement, année 3"),p:_("A full audit before the certificate expires.","Un audit complet avant l’expiration du certificat.")}]},
  {l:"dialog",scene:_("Stage 1, closing meeting","Étape 1, réunion de clôture"),lines:[
   say(LENA,"Your documents are in good shape. But you have not yet completed an internal audit or a management review.","Vos documents sont en bon état. Mais vous n’avez pas encore réalisé d’audit interne ni de revue de direction."),
   say(DIEGO,"Can we do those after stage 2?","On peut les faire après l’étape 2 ?"),
   say(LENA,"No. I need to see one full cycle working before I recommend certification.","Non. Je dois voir un cycle complet fonctionner avant de recommander la certification.")]}]},
 {k:"order",q:_("Put Cordova’s path to certification in order.","Remettez le parcours de Cordova vers la certification dans l’ordre."),
  items:_(["Build and run the system for a few months","Hold an internal audit and a management review","Stage 1 audit","Stage 2 audit","First surveillance audit"],["Construire et faire tourner le système quelques mois","Réaliser un audit interne et une revue de direction","Audit d’étape 1","Audit d’étape 2","Premier audit de surveillance"]),
  w:_("Certificates usually run for three years, with surveillance audits in between.","Les certificats durent en général trois ans, avec des audits de surveillance entre-temps.")}
 ]}
],
quiz:[
 {q:_("Who issues an ISO 9001 certificate?","Qui délivre un certificat ISO 9001 ?"),o:_(["An accredited certification body","ISO itself","The national government","The customer"],["Un organisme certificateur accrédité","L’ISO elle-même, à Genève","Le gouvernement du pays","Le client qui l’exige"]),a:0,w:_("ISO certifies no one.","L’ISO ne certifie personne.")},
 {q:_("ISO 31000 is…","L’ISO 31000 est…"),o:_(["A guideline, not certifiable","A certifiable standard","A law","A financial standard"],["Des lignes directrices non certifiables","Une norme certifiable par audit","Une loi internationale","Une norme comptable et financière"]),a:0,w:_("It uses “should”.","Elle utilise « devrait ».")},
 {q:_("A certification cycle usually lasts…","Un cycle de certification dure en général…"),o:_(["3 years","1 year","5 years","10 years"],["3 ans","1 an","5 ans","10 ans"]),a:0,w:_("With annual surveillance.","Avec une surveillance annuelle.")},
 {q:_("Stage 1 mainly checks…","L’étape 1 vérifie surtout…"),o:_(["Readiness for stage 2","Final certification","Financial accounts","Product prices"],["La préparation à l’étape 2","La certification finale","Les comptes","Les prix des produits"]),a:0,w:_("Documents, scope, internal audit, management review.","Documents, périmètre, audit interne, revue de direction.")}
]};

M[1]={id:"i0m2",t:_("The Harmonized Structure","La structure harmonisée"),
lessons:[
{id:"i0m2l1",min:10,t:_("Ten clauses shared by every standard","Dix chapitres communs à toutes les normes"),
 goals:_(["Name clauses 4 to 10","Link them to Plan-Do-Check-Act","Explain why integration is easier"],["Citer les chapitres 4 à 10","Les relier au cycle PDCA","Expliquer pourquoi l’intégration est plus simple"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same skeleton, different subject","Même squelette, sujet différent"),
  slides:[
  {l:"bars",h:_("The Harmonized Structure (clauses 4 to 10)","La structure harmonisée (chapitres 4 à 10)"),rows:[
   {lab:_("4 Context of the organization","4 Contexte de l’organisation"),v:60,val:_("Plan","Planifier")},
   {lab:_("5 Leadership","5 Leadership"),v:60,val:_("Plan","Planifier")},
   {lab:_("6 Planning","6 Planification"),v:60,val:_("Plan","Planifier")},
   {lab:_("7 Support","7 Support"),v:75,val:_("Do","Faire")},
   {lab:_("8 Operation","8 Réalisation des activités opérationnelles"),v:75,val:_("Do","Faire")},
   {lab:_("9 Performance evaluation","9 Évaluation des performances"),v:90,val:_("Check","Vérifier")},
   {lab:_("10 Improvement","10 Amélioration"),v:100,val:_("Act","Agir")}],
   note:_("Clauses 1 to 3 are scope, normative references, and terms and definitions. The requirements start at clause 4.","Les chapitres 1 à 3 portent sur le domaine d’application, les références normatives, et les termes et définitions. Les exigences commencent au chapitre 4.")},
  {l:"big",kick:_("Why it matters","Pourquoi c’est important"),big:_("ISO 9001, 14001, 45001, 50001, 27001 and many others share this structure and much of the same core text.","ISO 9001, 14001, 45001, 50001, 27001 et bien d’autres partagent cette structure et une grande partie du même texte de base."),sub:_("Cordova can build one integrated system and add standards to it, instead of running separate systems for quality and environment.","Cordova peut bâtir un système intégré et y ajouter des normes, plutôt que de gérer des systèmes séparés pour la qualité et l’environnement.")},
  {l:"big",kick:_("A 2024 change in every standard","Une modification de 2024 dans toutes les normes"),big:_("In February 2024, ISO amended its management system standards so that, in clause 4.1, the organization determines whether climate change is a relevant issue.","En février 2024, l’ISO a modifié ses normes de systèmes de management : au chapitre 4.1, l’organisation détermine si le changement climatique est un enjeu pertinent."),sub:_("A note in 4.2 adds that interested parties can have climate-related requirements. Newer editions, such as ISO 14001:2026, build this into their text.","Une note en 4.2 précise que les parties intéressées peuvent avoir des exigences liées au climat. Les éditions récentes, comme l’ISO 14001:2026, l’intègrent dans leur texte.")}]},
 {k:"match",q:_("Match each Cordova activity to its clause.","Associez chaque activité de Cordova à son chapitre."),
  pairs:_([["Listing customers, regulators and neighbours and what they need","4 Context"],["The plant manager signs the quality policy","5 Leadership"],["Training machinists on the new gauges","7 Support"],["Running the internal audit","9 Performance evaluation"],["Fixing the root cause of a customer complaint","10 Improvement"]],[["Lister clients, autorités et riverains et leurs attentes","4 Contexte"],["Le directeur d’usine signe la politique qualité","5 Leadership"],["Former les usineurs aux nouveaux calibres","7 Support"],["Réaliser l’audit interne","9 Évaluation des performances"],["Traiter la cause racine d’une réclamation client","10 Amélioration"]]),
  w:_("Once you know this skeleton, you can find your way in any management system standard.","Une fois ce squelette connu, on s’oriente dans n’importe quelle norme de système de management.")},
 {k:"mcq",q:_("Which clause holds the core operational requirements, such as how products are made?","Quel chapitre contient les exigences opérationnelles, comme la façon de fabriquer les produits ?"),
  o:_(["Clause 8 Operation","Clause 4 Context","Clause 3 Terms","Clause 10 Improvement"],["Chapitre 8 Réalisation","Chapitre 4 Contexte","Chapitre 3 Termes","Chapitre 10 Amélioration"]),a:0,
  w:_("Clause 8 is where each standard differs most: product realization in ISO 9001, operational control of environmental aspects in ISO 14001.","Le chapitre 8 est celui où les normes diffèrent le plus : réalisation du produit en ISO 9001, maîtrise opérationnelle des aspects environnementaux en ISO 14001.")}
 ]},
{id:"i0m2l2",min:9,t:_("Risk, documented information and interested parties","Risques, informations documentées et parties intéressées"),
 goals:_(["Apply risk-based thinking","Tell “maintain” from “retain”","Identify interested parties and their requirements"],["Appliquer l’approche par les risques","Distinguer « tenir à jour » et « conserver »","Identifier les parties intéressées et leurs exigences"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three ideas that run through every clause","Trois idées présentes dans tous les chapitres"),
  slides:[
  {l:"compare",neutral:true,h:_("Documented information","Informations documentées"),
   left:{h:_("“Maintain” = documents","« Tenir à jour » = documents"),items:_(["Describes how things should be done","Policy, procedures, work instructions","Kept current"],["Décrit comment faire","Politique, procédures, instructions de travail","Maintenu à jour"])},
   right:{h:_("“Retain” = records","« Conserver » = enregistrements"),items:_(["Evidence of what was done","Calibration certificates, audit reports, training records","Not changed after the fact"],["Preuve de ce qui a été fait","Certificats d’étalonnage, rapports d’audit, attestations de formation","Pas modifiés après coup"])}},
  {l:"icons",h:_("Risk-based thinking","L’approche par les risques"),items:[
   {ic:"search",h:_("Identify","Identifier"),p:_("What could stop us reaching our objectives, and what could help?","Qu’est-ce qui pourrait nous empêcher d’atteindre nos objectifs, et qu’est-ce qui pourrait aider ?")},
   {ic:"scale",h:_("Prioritize","Prioriser"),p:_("Act in proportion to the risk; not every risk needs a procedure.","Agir à proportion du risque ; tout risque ne demande pas une procédure.")},
   {ic:"check",h:_("Check","Vérifier"),p:_("Review whether actions worked.","Vérifier que les actions ont fonctionné.")}]}]},
 {k:"sort",q:_("Is each item a document to maintain or a record to retain?","Chaque élément est-il un document à tenir à jour ou un enregistrement à conserver ?"),cats:_(["Maintain (document)","Retain (record)"],["Tenir à jour (document)","Conserver (enregistrement)"]),
  items:[[_("Work instruction for the CNC lathe","Instruction de travail du tour CNC"),0],[_("Calibration certificate of a micrometer","Certificat d’étalonnage d’un micromètre"),1],[_("Quality policy","Politique qualité"),0],[_("Minutes of last month’s management review","Compte rendu de la revue de direction du mois dernier"),1]],
  w:_("Auditors look for records as evidence. A procedure says what should happen; a record proves it did.","Les auditeurs cherchent des enregistrements comme preuves. Une procédure dit ce qui doit se passer ; un enregistrement prouve que c’est arrivé.")},
 {k:"multi",q:_("Which are interested parties of Cordova under clause 4.2?","Lesquelles sont des parties intéressées de Cordova au sens du chapitre 4.2 ?"),
  o:_(["The European pump customer","Neighbours of the plant","Cordova’s employees","A competitor’s marketing slogan"],["Le client européen de pompes","Les riverains de l’usine","Les salariés de Cordova","Le slogan publicitaire d’un concurrent"]),a:[0,1,2],
  w:_("Interested parties are people or organizations that can affect, be affected by, or perceive themselves affected by Cordova’s activities.","Les parties intéressées sont les personnes ou organismes qui peuvent affecter les activités de Cordova, être affectés par elles, ou se sentir affectés.")}
 ]}
],
quiz:[
 {q:_("The requirements of a management system standard start at clause…","Les exigences d’une norme de système de management commencent au chapitre…"),o:_(["4","1","3","6"],["4","1","3","6"]),a:0,w:_("Context of the organization.","Contexte de l’organisation.")},
 {q:_("Internal audit sits in clause…","L’audit interne se trouve au chapitre…"),o:_(["9","7","8","10"],["9","7","8","10"]),a:0,w:_("Performance evaluation.","Évaluation des performances.")},
 {q:_("A calibration certificate is…","Un certificat d’étalonnage est…"),o:_(["A record to retain","A document to maintain","A policy","Not needed"],["Un enregistrement à conserver","Un document à tenir à jour","Une politique","Inutile"]),a:0,w:_("Evidence of what was done.","Preuve de ce qui a été fait.")},
 {q:_("Since 2024, clause 4.1 asks whether…","Depuis 2024, le chapitre 4.1 demande si…"),o:_(["Climate change is relevant","Profits are rising this year","The CEO agrees with the plan","Products are cheap enough"],["Le climat est un enjeu pertinent","Les bénéfices augmentent cette année","Le PDG est d’accord avec le plan","Les produits sont assez bon marché"]),a:0,w:_("Climate action amendment.","Amendement sur l’action climatique.")}
]};

M[2]={id:"i0m3",t:_("Internal audit with ISO 19011","L’audit interne avec l’ISO 19011"),
lessons:[
{id:"i0m3l1",min:10,t:_("Thinking like an auditor","Penser comme un auditeur"),
 goals:_(["Apply the seven principles of auditing","Collect objective evidence","Use a process approach"],["Appliquer les sept principes de l’audit","Recueillir des preuves objectives","Suivre une approche processus"]),
 steps:[
 {k:"vis",v:"deck",h:_("ISO 19011: guidelines for auditing management systems","ISO 19011 : lignes directrices pour l’audit des systèmes de management"),
  slides:[
  {l:"icons",h:_("The seven principles of auditing","Les sept principes de l’audit"),items:[
   {ic:"check",h:_("Integrity and fair presentation","Intégrité et restitution impartiale"),p:_("Honest work; findings reported truthfully.","Un travail honnête ; des constats rapportés fidèlement.")},
   {ic:"eye",h:_("Due professional care and confidentiality","Conscience professionnelle et confidentialité"),p:_("Diligence and judgement; information protected.","Diligence et jugement ; informations protégées.")},
   {ic:"scale",h:_("Independence","Indépendance"),p:_("Auditors do not audit their own work.","Les auditeurs n’auditent pas leur propre travail.")},
   {ic:"search",h:_("Evidence-based and risk-based approach","Approche fondée sur la preuve et sur les risques"),p:_("Verifiable evidence; focus on what matters most.","Des preuves vérifiables ; priorité à ce qui compte le plus.")}]},
  {l:"dialog",scene:_("Your first internal audit, machining hall","Votre premier audit interne, atelier d’usinage"),lines:[
   you("Can you show me how you check the bore diameter on these valve bodies?","Pouvez-vous me montrer comment vous contrôlez le diamètre d’alésage de ces corps de vanne ?"),
   say(ANA,"Ask the operator, not me. And look at the gauge label, the record sheet and the drawing. That is three sources of evidence.","Demandez à l’opérateur, pas à moi. Et regardez l’étiquette du calibre, la fiche d’enregistrement et le plan. Ce sont trois sources de preuve."),
   you("The gauge label says calibration due 15 September. Today is 2 December.","L’étiquette du calibre indique un étalonnage prévu au 15 septembre. Nous sommes le 2 décembre.")]}]},
 {k:"mcq",q:_("Ana wrote the machining procedures. Should she audit the machining process?","Ana a rédigé les procédures d’usinage. Doit-elle auditer le processus d’usinage ?"),
  o:_(["No, she would be auditing her own work","Yes, she knows it best","Yes, if she is quick","Only if the plant manager agrees"],["Non, elle auditerait son propre travail","Oui, elle le connaît le mieux","Oui, si elle va vite","Seulement si le directeur est d’accord"]),a:0,
  w:_("Independence is an audit principle. In a small company, swap auditors between areas so no one audits their own work.","L’indépendance est un principe d’audit. Dans une petite entreprise, on croise les auditeurs pour que personne n’audite son propre travail.")},
 {k:"multi",q:_("Which count as objective evidence in an audit?","Lesquels constituent des preuves objectives en audit ?"),
  o:_(["A calibration label you can see","A completed inspection record","An operator showing the task","The manager saying “it’s fine”"],["Une étiquette d’étalonnage visible","Une fiche de contrôle remplie","Un opérateur qui montre la tâche","Le chef qui dit « tout va bien »"]),a:[0,1,2],
  w:_("Evidence must be verifiable: seen, read or observed. An unsupported statement is not evidence.","Une preuve doit être vérifiable : vue, lue ou observée. Une affirmation non étayée n’est pas une preuve.")}
 ]},
{id:"i0m3l2",min:11,t:_("Grading and writing findings","Classer et rédiger les constats"),
 goals:_(["Tell a major from a minor nonconformity","Recognize an opportunity for improvement","Write a finding with requirement, evidence and statement"],["Distinguer non-conformité majeure et mineure","Reconnaître une piste d’amélioration","Rédiger un constat avec exigence, preuve et énoncé"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three kinds of finding","Trois sortes de constats"),
  slides:[
  {l:"icons",h:_("How certification audits usually grade findings","Comment les audits de certification classent en général les constats"),items:[
   {ic:"alert",h:_("Major nonconformity","Non-conformité majeure"),p:_("A requirement not met in a way that puts the system’s ability to deliver its intended results in doubt, or a total absence of a required process.","Une exigence non satisfaite d’une manière qui met en doute la capacité du système à obtenir les résultats attendus, ou l’absence totale d’un processus exigé.")},
   {ic:"x",h:_("Minor nonconformity","Non-conformité mineure"),p:_("A requirement not met, but isolated, with no doubt about the system as a whole.","Une exigence non satisfaite, mais ponctuelle, sans doute sur le système dans son ensemble.")},
   {ic:"leaf",h:_("Opportunity for improvement","Piste d’amélioration"),p:_("No requirement broken; a suggestion to do better.","Aucune exigence enfreinte ; une suggestion pour mieux faire.")}]},
  {l:"flow",h:_("A well-written finding","Un constat bien rédigé"),steps:[
   {h:_("Requirement","Exigence"),p:_("Which clause, quoted or paraphrased.","Quel chapitre, cité ou reformulé.")},
   {h:_("Evidence","Preuve"),p:_("What you saw, where, when, with identifiers.","Ce que vous avez vu, où, quand, avec identifiants.")},
   {h:_("Statement","Énoncé"),p:_("Why the evidence does not meet the requirement.","Pourquoi la preuve ne satisfait pas l’exigence.")}]}]},
 {k:"sort",q:_("Grade each finding from Cordova’s internal audit.","Classez chaque constat de l’audit interne de Cordova."),cats:_(["Major","Minor","Opportunity for improvement"],["Majeure","Mineure","Piste d’amélioration"]),
  items:[[_("One gauge past its calibration date; all others in date","Un calibre au-delà de sa date d’étalonnage ; tous les autres à jour"),1],[_("No internal audit has ever been carried out","Aucun audit interne n’a jamais été réalisé"),0],[_("Work instructions are correct but hard to read on the shop floor","Les instructions sont justes mais difficiles à lire en atelier"),2],[_("Nonconforming parts are shipped with no control in any area","Des pièces non conformes partent sans aucun contrôle, dans tous les secteurs"),0]],
  w:_("Grading is about the effect on the system: an isolated slip is minor; a missing process or a systemic failure is major.","Le classement dépend de l’effet sur le système : un écart ponctuel est mineur ; un processus absent ou une défaillance systémique est majeur.")},
 {k:"order",q:_("Put the parts of your finding on the out-of-date gauge in order.","Remettez dans l’ordre les parties de votre constat sur le calibre périmé."),
  items:_(["Requirement: monitoring and measuring equipment shall be calibrated at specified intervals","Evidence: bore gauge G-114 in cell 3, calibration due 15 September, seen in use on 2 December","Statement: the gauge was used for product acceptance after its calibration expired","Grade: minor, as the other 37 gauges sampled were in date"],["Exigence : les équipements de mesure doivent être étalonnés à intervalles définis","Preuve : calibre d’alésage G-114, cellule 3, étalonnage prévu au 15 septembre, vu en usage le 2 décembre","Énoncé : le calibre a servi à l’acceptation des produits après expiration de son étalonnage","Classement : mineure, les 37 autres calibres échantillonnés étant à jour"]),
  w:_("A good finding can be understood by someone who was not there. Avoid opinions and names of people.","Un bon constat se comprend sans avoir été présent. Évitez les opinions et les noms de personnes.")},
 {k:"mcq",q:_("The out-of-date gauge was used to accept parts for 11 weeks. What should Cordova do besides recalibrating it?","Le calibre périmé a servi à accepter des pièces pendant 11 semaines. Que doit faire Cordova en plus de le réétalonner ?"),
  o:_(["Check the parts it accepted","Nothing more than recalibration","Throw the gauge away at once","Remove the record from the file"],["Vérifier les pièces acceptées","Rien de plus que l’étalonnage","Jeter le calibre tout de suite","Retirer l’enregistrement du dossier"]),a:0,
  w:_("If calibration shows the gauge was out of tolerance, parts accepted with it may need checking or recall. Then look for the root cause, such as no reminder system.","Si l’étalonnage montre une dérive, les pièces acceptées avec ce calibre peuvent devoir être revérifiées ou rappelées. Puis chercher la cause racine, comme l’absence de rappel.")}
 ]}
],
quiz:[
 {q:_("Which is an ISO 19011 principle of auditing?","Lequel est un principe d’audit de l’ISO 19011 ?"),o:_(["Independence","Speed","Profitability","Popularity"],["L’indépendance","La rapidité","La rentabilité","La popularité"]),a:0,w:_("Seven principles.","Sept principes.")},
 {q:_("“It’s fine, trust me” is…","« Tout va bien, faites-moi confiance » est…"),o:_(["Not objective evidence","Strong, reliable evidence","A record to retain","A graded finding"],["Une affirmation, pas une preuve","Une preuve solide et fiable","Un enregistrement à conserver","Un constat déjà classé"]),a:0,w:_("Evidence must be verifiable.","Une preuve doit être vérifiable.")},
 {q:_("A missing required process is usually graded…","Un processus exigé absent est en général classé…"),o:_(["Major","Minor","Observation","Not a finding"],["Majeure","Mineure","Observation","Pas un constat"]),a:0,w:_("Doubt about the system.","Doute sur le système.")},
 {q:_("A finding has three parts:","Un constat comporte trois parties :"),o:_(["Requirement, evidence, statement","Name, date and signature","Cause, cost and blame","Risk, chance and luck"],["Exigence, preuve, énoncé","Nom, date, signature","Cause, coût, coupable","Risque, chance, hasard"]),a:0,w:_("Plus the grade.","Plus le classement.")}
]};

M[3]={id:"i0m4",t:_("One integrated system","Un système intégré"),
lessons:[
{id:"i0m4l1",min:10,t:_("Adding standards without adding bureaucracy","Ajouter des normes sans ajouter de bureaucratie"),
 goals:_(["Plan an integrated management system","Share common processes across standards","Avoid duplicate documents"],["Planifier un système de management intégré","Partager les processus communs entre normes","Éviter les doublons documentaires"]),
 steps:[
 {k:"vis",v:"deck",h:_("Quality now, environment next","La qualité maintenant, l’environnement ensuite"),
  slides:[
  {l:"compare",neutral:true,h:_("What Cordova shares between ISO 9001 and ISO 14001","Ce que Cordova partage entre ISO 9001 et ISO 14001"),
   left:{h:_("Shared once","Partagé une fois"),items:_(["Context and interested parties (4)","Policy, roles and leadership (5)","Document control, competence, internal audit, management review, corrective action"],["Contexte et parties intéressées (4)","Politique, rôles et leadership (5)","Maîtrise documentaire, compétences, audit interne, revue de direction, actions correctives"])},
   right:{h:_("Specific to each","Propre à chacun"),items:_(["9001: product design, production control, release of parts","14001: environmental aspects, compliance obligations, emergency response"],["9001 : conception, maîtrise de la production, libération des pièces","14001 : aspects environnementaux, obligations de conformité, situations d’urgence"])}},
  {l:"dialog",scene:_("Six months later, steering meeting","Six mois plus tard, comité de pilotage"),lines:[
   say(DIEGO,"Quality went well. Do we now hire a separate environment team with its own manuals?","La qualité s’est bien passée. On recrute maintenant une équipe environnement avec ses propres manuels ?"),
   you("No. We add environmental aspects and compliance to the system we already run. One internal audit, one management review, one corrective action process.","Non. On ajoute les aspects environnementaux et la conformité au système qui tourne déjà. Un audit interne, une revue de direction, un processus d’actions correctives."),
   say(LENA,"Many certification bodies can also audit both standards in one combined visit.","Beaucoup d’organismes peuvent aussi auditer les deux normes lors d’une même visite.")]}]},
 {k:"sort",q:_("When Cordova adds ISO 14001, is each process shared or new?","Quand Cordova ajoute l’ISO 14001, chaque processus est-il partagé ou nouveau ?"),cats:_(["Shared with ISO 9001","New for ISO 14001"],["Partagé avec ISO 9001","Nouveau pour ISO 14001"]),
  items:[[_("Internal audit programme","Programme d’audit interne"),0],[_("Register of environmental aspects","Registre des aspects environnementaux"),1],[_("Management review","Revue de direction"),0],[_("Register of environmental legal requirements","Registre des exigences légales environnementales"),1]],
  w:_("An integrated system saves time for everyone, including auditors, and keeps decisions in one place.","Un système intégré fait gagner du temps à tous, auditeurs compris, et garde les décisions au même endroit.")},
 {k:"mcq",q:_("Which ISO handbook helps organizations combine several management system standards?","Quel guide de l’ISO aide à combiner plusieurs normes de systèmes de management ?"),
  o:_(["The handbook on integrated use","The ISO 9000 vocabulary only","ISO 31000 on its own","ISO 19011 on its own"],["Le guide sur l’utilisation intégrée","Le seul vocabulaire ISO 9000","L’ISO 31000 à elle seule","L’ISO 19011 à elle seule"]),a:0,
  w:_("ISO publishes a handbook on the integrated use of management system standards. The Harmonized Structure makes it practical.","L’ISO publie un guide sur l’utilisation intégrée des normes de systèmes de management. La structure harmonisée la rend praticable.")}
 ]},
{id:"i0m4l2",min:11,t:_("Final round: the stage 2 audit","Dernière manche : l’audit d’étape 2"),
 goals:_(["Find nonconformities in realistic scenes","Grade them","Link each to its clause"],["Trouver les non-conformités dans des scènes réalistes","Les classer","Relier chacune à son chapitre"]),
 steps:[
 {k:"vis",v:"deck",h:_("Lena walks the plant","Lena parcourt l’usine"),
  slides:[
  {l:"dialog",scene:_("Stage 2, morning, shipping area","Étape 2, matin, zone d’expédition"),lines:[
   say(LENA,"These crates are marked “HOLD – rejected”. Why are they on the truck?","Ces caisses sont marquées « BLOQUÉ – rejeté ». Pourquoi sont-elles dans le camion ?"),
   say(DIEGO,"The customer was in a hurry. We decided to ship and sort it out later.","Le client était pressé. On a décidé d’expédier et de régler ça plus tard."),
   say(LENA,"Is there a record of that decision, and of the customer’s agreement?","Existe-t-il un enregistrement de cette décision, et de l’accord du client ?")]},
  {l:"dialog",scene:_("Stage 2, afternoon, training office","Étape 2, après-midi, bureau formation"),lines:[
   say(LENA,"Please show me the competence records for the three new welders hired in October.","Montrez-moi les preuves de compétence des trois soudeurs recrutés en octobre."),
   say(ANA,"Two have their certificates on file. The third started before his test; it is booked for next week.","Deux ont leur certificat au dossier. Le troisième a commencé avant son test ; il est prévu la semaine prochaine."),
   say(LENA,"Is he welding pressure parts today?","Soude-t-il des pièces sous pression aujourd’hui ?")]}]},
 {k:"spot",q:_("Lena’s notes from the day. Tap the observations that are nonconformities.","Les notes de Lena de la journée. Touchez les observations qui sont des non-conformités."),
  sents:_(["Rejected parts were loaded for shipment with no record of a release decision or customer concession.","The quality policy is displayed in Spanish and English in the canteen.","A welder without a qualification record is welding pressure-retaining parts.","Management review minutes from November cover all required inputs."],["Des pièces rejetées ont été chargées sans enregistrement de décision de libération ni de dérogation client.","La politique qualité est affichée en espagnol et en anglais à la cantine.","Un soudeur sans enregistrement de qualification soude des pièces sous pression.","Le compte rendu de revue de direction de novembre couvre toutes les données d’entrée exigées."]),a:[0,2],
  w:_("Shipping rejected parts without authorization breaks the control of nonconforming outputs. An unqualified welder breaks the competence requirement.","Expédier des pièces rejetées sans autorisation enfreint la maîtrise des éléments de sortie non conformes. Un soudeur non qualifié enfreint l’exigence de compétence.")},
 {k:"match",q:_("Link each finding to the ISO 9001 clause it breaks.","Reliez chaque constat au chapitre ISO 9001 qu’il enfreint."),
  pairs:_([["Rejected parts shipped without authorization","8.7 Control of nonconforming outputs"],["Welder without qualification record","7.2 Competence"],["Gauge used after calibration expired","7.1.5 Monitoring and measuring resources"],["No internal audit carried out","9.2 Internal audit"]],[["Pièces rejetées expédiées sans autorisation","8.7 Maîtrise des éléments de sortie non conformes"],["Soudeur sans enregistrement de qualification","7.2 Compétences"],["Calibre utilisé après expiration de l’étalonnage","7.1.5 Ressources pour la surveillance et la mesure"],["Aucun audit interne réalisé","9.2 Audit interne"]]),
  w:_("Clause numbers here follow ISO 9001:2015, which the 2026 edition largely keeps. Check the edition you are audited against.","Les numéros de chapitre suivent ici l’ISO 9001:2015, que l’édition 2026 conserve largement. Vérifiez l’édition de votre audit.")},
 {k:"mcq",q:_("At the closing meeting, Lena raises the shipping finding as a major nonconformity. What happens to certification?","En réunion de clôture, Lena classe le constat d’expédition en non-conformité majeure. Qu’advient-il de la certification ?"),
  o:_(["It waits until the major is corrected and verified","Certification is granted anyway","Cordova is banned for five years","The finding is deleted if Diego objects"],["Elle attend la correction et la vérification de la majeure","La certification est accordée quand même","Cordova est exclue pour cinq ans","Le constat est supprimé si Diego conteste"]),a:0,
  w:_("Certification bodies do not certify with an open major nonconformity. Cordova must correct it, find the root cause and show evidence, often within 90 days.","Les organismes ne certifient pas avec une non-conformité majeure ouverte. Cordova doit la corriger, en trouver la cause racine et en apporter la preuve, souvent sous 90 jours.")}
 ]}
],
quiz:[
 {q:_("In an integrated system, internal audit is…","Dans un système intégré, l’audit interne est…"),o:_(["One process for all standards","Separate for each standard","Not needed","Done by ISO"],["Un processus pour toutes les normes","Séparé pour chaque norme","Inutile dans ce cas","Réalisé par l’ISO elle-même"]),a:0,w:_("Shared processes.","Processus partagés.")},
 {q:_("Shipping rejected parts without authorization breaks…","Expédier des pièces rejetées sans autorisation enfreint…"),o:_(["Control of nonconforming outputs","Competence of staff","Internal audit planning","Context of the organization"],["La maîtrise des éléments non conformes","Les compétences du personnel","La planification de l’audit interne","Le contexte de l’organisation"]),a:0,w:_("Clause 8.7 in ISO 9001:2015.","Chapitre 8.7 de l’ISO 9001:2015.")},
 {q:_("With an open major nonconformity, certification is…","Avec une non-conformité majeure ouverte, la certification est…"),o:_(["On hold until it is closed","Granted","Granted with a discount","Cancelled forever"],["Suspendue jusqu’à sa clôture","Accordée","Accordée avec remise","Annulée à jamais"]),a:0,w:_("Correct and verify first.","Corriger et vérifier d’abord.")},
 {q:_("A register of environmental aspects is…","Un registre des aspects environnementaux est…"),o:_(["Specific to ISO 14001","Shared with ISO 9001","Part of ISO 19011","Not required"],["Propre à l’ISO 14001","Partagé avec l’ISO 9001","Partie de l’ISO 19011","Non exigé"]),a:0,w:_("Clause 6.1.2 of ISO 14001.","Chapitre 6.1.2 de l’ISO 14001.")}
]};

const EX=[
{q:_("Who issues certificates to ISO management system standards?","Qui délivre les certificats aux normes de systèmes de management ISO ?"),o:_(["Accredited certification bodies","ISO itself, from Geneva","National parliaments","The customers who ask for it"],["Les organismes certificateurs accrédités","L’ISO elle-même, à Genève","Les parlements nationaux","Les clients qui le demandent"]),a:0,w:_("ISO writes standards but certifies no one.","L’ISO rédige les normes mais ne certifie personne.")},
{q:_("Which standard sets requirements for bodies that certify management systems?","Quelle norme fixe les exigences applicables aux organismes qui certifient les systèmes de management ?"),o:_(["ISO/IEC 17021-1","ISO 19011:2018","ISO 9000:2015","ISO 31000:2018"],["ISO/IEC 17021-1","ISO 19011:2018","ISO 9000:2015","ISO 31000:2018"]),a:0,w:_("Certification bodies are accredited against it.","Les organismes sont accrédités selon elle.")},
{q:_("Which of these standards can an organization be certified to?","Selon lesquelles de ces normes une organisation peut-elle être certifiée ?"),o:_(["ISO 9001","ISO 14001","ISO 45001","ISO 26000"],["ISO 9001","ISO 14001","ISO 45001","ISO 26000"]),a:[0,1,2],w:_("ISO 26000 is guidance only.","L’ISO 26000 n’est que des lignes directrices.")},
{q:_("What is the main purpose of a stage 1 audit?","Quel est l’objet principal d’un audit d’étape 1 ?"),o:_(["Check readiness for stage 2","Grant the certificate","Audit suppliers","Set prices"],["Vérifier la préparation à l’étape 2","Délivrer directement le certificat","Auditer les fournisseurs du client","Fixer les prix de la certification"]),a:0,w:_("Documents, scope, internal audit, review.","Documents, périmètre, audit interne, revue.")},
{q:_("How long does a certificate usually last before recertification?","Combien de temps dure en général un certificat avant renouvellement ?"),o:_(["Three years","One year","Five years","Unlimited"],["Trois ans","Un an","Cinq ans","Sans limite"]),a:0,w:_("With surveillance audits in years 1 and 2.","Avec des audits de surveillance les années 1 et 2.")},
{q:_("In the Harmonized Structure, which clause covers leadership?","Dans la structure harmonisée, quel chapitre traite du leadership ?"),o:_(["5","4","6","9"],["5","4","6","9"]),a:0,w:_("Clause 5.","Chapitre 5.")},
{q:_("Which PDCA step do clauses 9 and 10 correspond to?","À quelles étapes du PDCA correspondent les chapitres 9 et 10 ?"),o:_(["Check and Act","Plan and Do","Do and Check","Plan only"],["Vérifier et Agir","Planifier et Faire","Faire et Vérifier","Planifier seulement"]),a:0,w:_("Performance evaluation and improvement.","Évaluation des performances et amélioration.")},
{q:_("What did the 2024 amendment add to clause 4.1 of ISO management system standards?","Qu’a ajouté l’amendement de 2024 au chapitre 4.1 des normes de systèmes de management ISO ?"),o:_(["Whether climate change is relevant","A financial audit requirement","A new clause 11 on climate","Mandatory use of ISO 31000"],["Si le changement climatique est pertinent","Une exigence d’audit financier","Un nouveau chapitre 11 sur le climat","L’usage obligatoire de l’ISO 31000"]),a:0,w:_("With a note in 4.2 on interested parties.","Avec une note en 4.2 sur les parties intéressées.")},
{q:_("“Retain documented information” means…","« Conserver des informations documentées » signifie…"),o:_(["Keep records as evidence","Write a new procedure","Delete old files","Translate the manual"],["Garder des enregistrements comme preuves","Rédiger une procédure","Supprimer les vieux fichiers","Traduire le manuel"]),a:0,w:_("“Maintain” is for documents.","« Tenir à jour » concerne les documents.")},
{q:_("Which are interested parties under clause 4.2?","Lesquels sont des parties intéressées au sens du chapitre 4.2 ?"),o:_(["Customers","Regulators","Neighbours of the site","Fictional characters in ads"],["Les clients","Les autorités","Les riverains du site","Des personnages publicitaires fictifs"]),a:[0,1,2],w:_("Those who affect or are affected.","Ceux qui affectent ou sont affectés.")},
{q:_("Which document gives guidelines for auditing management systems?","Quel document donne des lignes directrices pour l’audit des systèmes de management ?"),o:_(["ISO 19011","ISO 9001","ISO 14001","ISO 50001"],["ISO 19011","ISO 9001","ISO 14001","ISO 50001"]),a:0,w:_("Current edition 2018.","Édition en vigueur 2018.")},
{q:_("How many principles of auditing does ISO 19011 set out?","Combien de principes d’audit l’ISO 19011 énonce-t-elle ?"),o:_(["7","4","10","12"],["7","4","10","12"]),a:0,w:_("Including independence and an evidence-based approach.","Dont l’indépendance et l’approche fondée sur la preuve.")},
{q:_("An auditor wrote the procedure being audited. Which principle is at risk?","Un auditeur a rédigé la procédure auditée. Quel principe est menacé ?"),o:_(["Independence","Confidentiality","Fair presentation","Due care"],["L’indépendance","La confidentialité","La restitution impartiale","La conscience professionnelle"]),a:0,w:_("No auditing your own work.","On n’audite pas son propre travail.")},
{q:_("Which is objective evidence?","Lequel est une preuve objective ?"),o:_(["A signed inspection record","A manager’s assurance","A rumour","A plan for next year"],["Une fiche de contrôle signée","L’assurance d’un chef","Une rumeur","Un plan pour l’an prochain"]),a:0,w:_("Verifiable.","Vérifiable.")},
{q:_("One gauge out of 38 is past its calibration date. How is this usually graded?","Un calibre sur 38 a dépassé sa date d’étalonnage. Comment le classe-t-on en général ?"),o:_(["Minor nonconformity","Major nonconformity","No finding","Opportunity for improvement"],["Non-conformité mineure","Non-conformité majeure","Aucun constat","Piste d’amélioration"]),a:0,w:_("Isolated, no doubt about the system.","Ponctuelle, sans doute sur le système.")},
{q:_("Which situation is usually a major nonconformity?","Quelle situation constitue en général une non-conformité majeure ?"),o:_(["No internal audit ever done","One late training record","A typo in a form","Hard-to-read signage"],["Aucun audit interne jamais réalisé","Une attestation de formation en retard","Une coquille dans un formulaire","Une signalétique peu lisible"]),a:0,w:_("A required process is missing.","Un processus exigé est absent.")},
{q:_("What are the three parts of a well-written finding?","Quelles sont les trois parties d’un constat bien rédigé ?"),o:_(["Requirement, evidence, statement","Name, blame and a fine","Title, logo and a date","Cost, delay and the risk"],["Exigence, preuve, énoncé","Nom, faute, amende","Titre, logo, date","Coût, délai, risque"]),a:0,w:_("Then the grade.","Puis le classement.")},
{q:_("Rejected parts are shipped without authorization. Which ISO 9001 clause applies?","Des pièces rejetées sont expédiées sans autorisation. Quel chapitre de l’ISO 9001 s’applique ?"),o:_(["Control of nonconforming outputs","Competence of the staff","Context of the organization","Leadership and commitment"],["Maîtrise des éléments non conformes","Compétences du personnel","Contexte de l’organisation","Leadership et engagement"]),a:0,w:_("Clause 8.7 in ISO 9001:2015.","Chapitre 8.7 de l’ISO 9001:2015.")},
{q:_("What can an integrated management system share across standards?","Que peut partager un système de management intégré entre normes ?"),o:_(["Internal audit and management review","Product design rules","Environmental aspects register","Welding procedures"],["Audit interne et revue de direction","Règles de conception produit","Registre des aspects environnementaux","Modes opératoires de soudage"]),a:0,w:_("Common Harmonized Structure processes.","Processus communs de la structure harmonisée.")},
{q:_("With an open major nonconformity after stage 2, what does the certification body do?","Avec une non-conformité majeure ouverte après l’étape 2, que fait l’organisme certificateur ?"),o:_(["Waits for correction and evidence","Certifies the company anyway","Bans the company for years","Deletes the finding on request"],["Attend la correction et les preuves","Certifie l’entreprise quand même","Exclut l’entreprise pour des années","Supprime le constat sur demande"]),a:0,w:_("Often within about 90 days.","Souvent sous 90 jours environ.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i0={id:"i0",label:_("ISO TRACK · FOUNDATION","PARCOURS ISO · SOCLE"),
 t:_("Management Systems Foundations","Les fondamentaux des systèmes de management"),
 d:_("How ISO management systems and certification work, the Harmonized Structure shared by ISO 9001, 14001, 45001 and others, risk-based thinking and documented information, internal audit with ISO 19011, and one integrated system for several standards. You play the new coordinator at a Mexican parts maker, up to its stage 2 audit.","Le fonctionnement des systèmes de management ISO et de la certification, la structure harmonisée commune à l’ISO 9001, 14001, 45001 et d’autres, l’approche par les risques et les informations documentées, l’audit interne selon l’ISO 19011, et un système intégré pour plusieurs normes. Vous jouez le nouveau coordinateur d’un fabricant de pièces mexicain, jusqu’à son audit d’étape 2."),
 case:{icon:"⚙️",name:"Cordova Components",h:_("Certified within a year, or no contract","Certifiée en un an, ou pas de contrat"),p:_("A European customer demands ISO 9001, then ISO 14001. You build the system with the quality manager, run the first internal audit, and face the lead auditor on the shop floor.","Un client européen exige l’ISO 9001, puis l’ISO 14001. Vous bâtissez le système avec la responsable qualité, menez le premier audit interne et affrontez l’auditrice principale en atelier.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i0=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i0");
})();
