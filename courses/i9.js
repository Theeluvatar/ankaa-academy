/* ISO track: ISO 9001:2026 Quality management systems. Dec 2026.
   Case: Cordova Components (Monterrey, Mexico) builds and runs its quality management system, up to the certification audit.
   Clause references follow the Harmonized Structure and ISO 9001:2015 numbering, which the 2026 edition largely keeps.
   Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const ANA={name:_("Ana Torres","Ana Torres"),role:_("Quality manager","Responsable qualité"),c:"#3C8C6E"};
const RAUL={name:_("Raúl Medina","Raúl Medina"),role:_("Purchasing lead","Responsable achats"),c:"#3F6FB5"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i9m1",t:_("Quality management, and what changed in 2026","Le management de la qualité, et ce qui a changé en 2026"),
lessons:[
{id:"i9m1l1",min:9,t:_("Seven principles behind ISO 9001","Sept principes derrière l’ISO 9001"),
 goals:_(["Name the seven quality management principles","Link each to a practice at Cordova","Explain the process approach"],["Citer les sept principes du management de la qualité","Relier chacun à une pratique chez Cordova","Expliquer l’approche processus"]),
 steps:[
 {k:"vis",v:"deck",h:_("Quality is a system, not a department","La qualité est un système, pas un service"),
  slides:[
  {l:"dialog",scene:_("Quality kick-off, meeting room","Lancement qualité, salle de réunion"),lines:[
   say(DIEGO,"Quality is Ana’s job. The rest of us make parts.","La qualité, c’est le travail d’Ana. Nous, on fabrique des pièces."),
   say(ANA,"Then who decides the machine settings, who buys the steel, who talks to the customer? That is where quality is made.","Alors qui règle les machines, qui achète l’acier, qui parle au client ? C’est là que la qualité se fait."),
   you("ISO 9001 asks top management to own the system. My job is to help everyone run it.","L’ISO 9001 demande à la direction de porter le système. Mon rôle est d’aider chacun à le faire tourner.")]},
  {l:"icons",h:_("The seven principles (ISO 9000)","Les sept principes (ISO 9000)"),items:[
   {ic:"target",h:_("Customer focus and leadership","Orientation client et leadership"),p:_("Meet and exceed customer needs; leaders set direction.","Satisfaire et dépasser les attentes ; la direction fixe le cap.")},
   {ic:"check",h:_("Engagement of people","Implication du personnel"),p:_("Competent, empowered people at every level.","Des personnes compétentes et responsabilisées à tous les niveaux.")},
   {ic:"recycle",h:_("Process approach and improvement","Approche processus et amélioration"),p:_("Manage linked activities as a system; keep improving.","Gérer les activités liées comme un système ; s’améliorer sans cesse.")},
   {ic:"chart",h:_("Evidence-based decisions and relationship management","Décisions fondées sur des preuves et gestion des relations"),p:_("Decide on data; manage suppliers and partners.","Décider sur des données ; gérer fournisseurs et partenaires.")}]}]},
 {k:"match",q:_("Match each Cordova practice to the principle it shows.","Associez chaque pratique de Cordova au principe qu’elle illustre."),
  pairs:_([["Monthly scorecard of scrap and returns guides decisions","Evidence-based decision making"],["Key steel suppliers join a quarterly quality review","Relationship management"],["Operators can stop the line when a part looks wrong","Engagement of people"],["The plant manager chairs the management review","Leadership"]],[["Un tableau mensuel des rebuts et retours guide les décisions","Prise de décision fondée sur des preuves"],["Les principaux fournisseurs d’acier participent à une revue qualité trimestrielle","Management des relations avec les parties intéressées"],["Les opérateurs peuvent arrêter la ligne si une pièce semble douteuse","Implication du personnel"],["Le directeur d’usine préside la revue de direction","Leadership"]]),
  w:_("The principles are in ISO 9000, not ISO 9001, but every requirement of ISO 9001 rests on them.","Les principes figurent dans l’ISO 9000, pas dans l’ISO 9001, mais chaque exigence de l’ISO 9001 repose sur eux.")}
 ]},
{id:"i9m1l2",min:9,t:_("ISO 9001:2026: an evolution","ISO 9001:2026 : une évolution"),
 goals:_(["Summarize the main 2026 changes","Know the transition period","Plan Cordova’s approach"],["Résumer les principaux changements de 2026","Connaître la période de transition","Planifier l’approche de Cordova"]),
 steps:[
 {k:"vis",v:"deck",h:_("What is new in the 2026 edition","Ce qui est nouveau dans l’édition 2026"),
  slides:[
  {l:"big",kick:_("Published in September 2026","Publiée en septembre 2026"),big:_("ISO 9001:2026 keeps the process approach, PDCA and risk-based thinking. It adds emphasis on quality culture, ethical behaviour, organizational knowledge, resilience and climate.","L’ISO 9001:2026 garde l’approche processus, le PDCA et l’approche par les risques. Elle met davantage l’accent sur la culture qualité, le comportement éthique, les connaissances organisationnelles, la résilience et le climat."),sub:_("Certification bodies expect a three-year transition. Certificates to ISO 9001:2015 stay valid during it. Check your certification body’s dates.","Les organismes certificateurs prévoient une transition de trois ans. Les certificats ISO 9001:2015 restent valables pendant cette période. Vérifiez les dates de votre organisme.")},
  {l:"icons",h:_("What it means in practice","Ce que cela change en pratique"),items:[
   {ic:"check",h:_("Quality culture and ethics","Culture qualité et éthique"),p:_("Leaders promote them, not just a policy on the wall.","La direction les promeut, au-delà d’une politique affichée.")},
   {ic:"alert",h:_("Risks and opportunities","Risques et opportunités"),p:_("Clearer expectations on how each is assessed and addressed.","Des attentes plus claires sur la façon d’évaluer et de traiter chacun.")},
   {ic:"globe",h:_("Climate","Climat"),p:_("The 2024 climate change amendment is built into the text.","L’amendement climat de 2024 est intégré au texte.")},
   {ic:"doc",h:_("Terms in the standard","Termes dans la norme"),p:_("Core terms now sit in ISO 9001 itself, less reliance on ISO 9000.","Les termes de base figurent dans l’ISO 9001, avec moins de renvois à l’ISO 9000.")}]}]},
 {k:"mcq",q:_("Cordova starts building its system in December 2026. Which edition should it use?","Cordova commence à bâtir son système en décembre 2026. Quelle édition doit-elle utiliser ?"),
  o:_(["ISO 9001:2026","ISO 9001:2015","ISO 9001:2008","Either, it makes no difference"],["ISO 9001:2026","ISO 9001:2015","ISO 9001:2008","Les deux, c’est égal"]),a:0,
  w:_("A new system should start on the current edition, so it does not have to transition a year later.","Un nouveau système doit partir de l’édition en vigueur, pour ne pas devoir migrer un an plus tard.")},
 {k:"multi",q:_("Which themes does ISO 9001:2026 emphasize more than the 2015 edition?","Quels thèmes l’ISO 9001:2026 met-elle davantage en avant que l’édition 2015 ?"),
  o:_(["Quality culture","Ethical behaviour","Climate-related issues","Mandatory quality manual"],["La culture qualité","Le comportement éthique","Les enjeux climatiques","Un manuel qualité obligatoire"]),a:[0,1,2],
  w:_("No quality manual has been mandatory since 2015. The organization decides which documented information it needs.","Aucun manuel qualité n’est obligatoire depuis 2015. L’organisation décide des informations documentées dont elle a besoin.")}
 ]}
],
quiz:[
 {q:_("The seven quality management principles are set out in…","Les sept principes du management de la qualité figurent dans…"),o:_(["ISO 9000","ISO 9001","ISO 19011","ISO 14001"],["L’ISO 9000","L’ISO 9001","L’ISO 19011","L’ISO 14001"]),a:0,w:_("Fundamentals and vocabulary.","Principes essentiels et vocabulaire.")},
 {q:_("Which is a quality management principle?","Lequel est un principe du management de la qualité ?"),o:_(["Process approach","Lowest price","Maximum output","Zero paperwork"],["Approche processus","Prix le plus bas","Production maximale","Zéro papier"]),a:0,w:_("One of seven.","Un des sept.")},
 {q:_("ISO 9001:2026 was published in…","L’ISO 9001:2026 a été publiée en…"),o:_(["September 2026","January 2025","April 2026","December 2027"],["Septembre 2026","Janvier 2025","Avril 2026","Décembre 2027"]),a:0,w:_("With a three-year transition.","Avec une transition de trois ans.")},
 {q:_("Is a quality manual mandatory?","Un manuel qualité est-il obligatoire ?"),o:_(["No, not since 2015","Yes, always","Only in Europe","Only for large firms"],["Non, plus depuis 2015","Oui, toujours","Seulement en Europe","Seulement pour les grandes entreprises"]),a:0,w:_("The organization decides.","L’organisation décide.")}
]};

M[1]={id:"i9m2",t:_("Context, leadership and planning","Contexte, leadership et planification"),
lessons:[
{id:"i9m2l1",min:10,t:_("Scope, policy and objectives","Périmètre, politique et objectifs"),
 goals:_(["Define a defensible scope","Write a quality policy that means something","Set measurable quality objectives"],["Définir un périmètre défendable","Rédiger une politique qualité qui a du sens","Fixer des objectifs qualité mesurables"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clauses 4 to 6 at Cordova","Les chapitres 4 à 6 chez Cordova"),
  slides:[
  {l:"dialog",scene:_("Drafting the scope","Rédaction du périmètre"),lines:[
   say(DIEGO,"Let’s leave the welding shop out of the scope. It causes most of our complaints.","Laissons l’atelier de soudage hors du périmètre. C’est lui qui cause la plupart des réclamations."),
   you("If welding affects the parts the customer receives, an auditor will not accept excluding it. A scope must be credible.","Si le soudage affecte les pièces livrées au client, un auditeur n’acceptera pas de l’exclure. Un périmètre doit être crédible."),
   say(ANA,"We can only call a requirement not applicable if it really does not affect product conformity, like design, if we only machine to customer drawings.","On ne peut déclarer une exigence non applicable que si elle n’affecte vraiment pas la conformité du produit, comme la conception, si l’on usine uniquement sur plans clients.")]},
  {l:"flow",h:_("From policy to objectives","De la politique aux objectifs"),steps:[
   {h:_("Quality policy (5.2)","Politique qualité (5.2)"),p:_("Fits the context, commits to meeting requirements and improving, frames objectives.","Adaptée au contexte, engage à satisfaire les exigences et à s’améliorer, sert de cadre aux objectifs.")},
   {h:_("Quality objectives (6.2)","Objectifs qualité (6.2)"),p:_("Measurable, monitored, communicated, with owner, resources and deadline.","Mesurables, suivis, communiqués, avec responsable, moyens et échéance.")},
   {h:_("Risks and opportunities (6.1)","Risques et opportunités (6.1)"),p:_("Actions proportionate to their potential effect on conformity.","Des actions proportionnées à leur effet potentiel sur la conformité.")}]}]},
 {k:"spot",q:_("Cordova’s draft quality objectives. Tap the ones that are not measurable.","Le projet d’objectifs qualité de Cordova. Touchez ceux qui ne sont pas mesurables."),
  sents:_(["Be the best supplier in Mexico.","Cut customer returns from 1.8% to 0.8% of parts shipped by December 2027.","Improve quality everywhere.","Deliver 97% of orders on the confirmed date, measured monthly."],["Être le meilleur fournisseur du Mexique.","Réduire les retours clients de 1,8 % à 0,8 % des pièces expédiées d’ici décembre 2027.","Améliorer la qualité partout.","Livrer 97 % des commandes à la date confirmée, mesuré chaque mois."]),a:[0,2],
  w:_("An auditor will ask how each objective is measured and how you are doing against it.","Un auditeur demandera comment chaque objectif est mesuré et où vous en êtes.")},
 {k:"mcq",q:_("Cordova only machines parts to its customers’ drawings and never designs them. What can it do with clause 8.3 on design and development?","Cordova n’usine que sur plans clients et ne conçoit jamais de pièces. Que peut-elle faire du chapitre 8.3 sur la conception et le développement ?"),
  o:_(["Justify it as not applicable","Exclude the welding shop instead","Ignore it without saying why","Write a design procedure anyway"],["Le justifier comme non applicable","Exclure l’atelier de soudage à la place","L’ignorer sans explication","Rédiger quand même une procédure de conception"]),a:0,
  w:_("A requirement can be declared not applicable if it does not affect the ability to ensure conformity of products and services, with a justification in the scope.","Une exigence peut être déclarée non applicable si elle n’affecte pas la capacité à assurer la conformité des produits et services, avec une justification dans le périmètre.")}
 ]},
{id:"i9m2l2",min:9,t:_("Risks and opportunities in practice","Les risques et opportunités en pratique"),
 goals:_(["Build a simple risk register","Decide proportionate actions","Spot opportunities, not only threats"],["Construire un registre des risques simple","Décider d’actions proportionnées","Repérer les opportunités, pas seulement les menaces"]),
 steps:[
 {k:"vis",v:"deck",h:_("A one-page risk register","Un registre des risques d’une page"),
  slides:[
  {l:"case",stamp:_("Cordova risk register","Registre des risques de Cordova"),name:_("Top four entries","Les quatre premières lignes"),meta:_("Reviewed every quarter","Revu chaque trimestre"),
   facts:_(["Single source for forged valve bodies: qualify a second forge","Two senior CNC programmers near retirement: capture their knowledge","Heat waves stop the paint line: plan shifts and cooling","Opportunity: a hydrogen valve market wants tighter tolerances"],["Source unique pour les corps forgés : qualifier une deuxième forge","Deux programmeurs CNC seniors proches de la retraite : capter leur savoir","Les canicules arrêtent la ligne de peinture : adapter les horaires et le refroidissement","Opportunité : un marché de vannes hydrogène demande des tolérances plus serrées"])}]},
 {k:"sort",q:_("Is each entry a risk or an opportunity?","Chaque ligne est-elle un risque ou une opportunité ?"),cats:_(["Risk","Opportunity"],["Risque","Opportunité"]),
  items:[[_("Only one forge supplies valve bodies","Une seule forge fournit les corps de vanne"),0],[_("New customers in hydrogen equipment","De nouveaux clients dans l’équipement hydrogène"),1],[_("Senior programmers retiring with undocumented know-how","Des programmeurs seniors partent avec un savoir non documenté"),0],[_("A new laser measuring cell could cut inspection time","Une nouvelle cellule de mesure laser réduirait le temps de contrôle"),1]],
  w:_("Retiring experts link to organizational knowledge (7.1.6), a theme the 2026 edition stresses.","Le départ d’experts renvoie aux connaissances organisationnelles (7.1.6), un thème que l’édition 2026 souligne.")},
 {k:"mcq",q:_("Diego asks for a procedure for every risk in the register. What is the better approach?","Diego demande une procédure pour chaque risque du registre. Quelle est la meilleure approche ?"),
  o:_(["Actions in proportion to each risk","A procedure for every single risk","No action until a problem occurs","Only insurance policies"],["Des actions proportionnées à chaque risque","Une procédure pour chaque risque","Aucune action avant un problème","Seulement des contrats d’assurance"]),a:0,
  w:_("ISO 9001 asks for actions proportionate to the potential impact on conformity. Some risks need a plan; others just monitoring.","L’ISO 9001 demande des actions proportionnées à l’impact potentiel sur la conformité. Certains risques demandent un plan, d’autres une simple surveillance.")}
 ]}
],
quiz:[
 {q:_("A quality objective must be…","Un objectif qualité doit être…"),o:_(["Measurable","Secret","Approved by ISO","Unchanging"],["Mesurable","Secret","Approuvé par l’ISO","Immuable"]),a:0,w:_("Clause 6.2.","Chapitre 6.2.")},
 {q:_("A requirement can be not applicable when it…","Une exigence peut être non applicable si elle…"),o:_(["Does not affect product conformity","Is expensive to meet in full","Causes customer complaints","Is hard for staff to understand"],["N’affecte pas la conformité du produit","Coûte cher à satisfaire entièrement","Cause des réclamations clients","Est difficile à comprendre pour le personnel"]),a:0,w:_("With justification.","Avec justification.")},
 {q:_("Actions on risks should be…","Les actions sur les risques doivent être…"),o:_(["Proportionate","Identical for all risks","Avoided","Delegated to ISO"],["Proportionnées","Identiques pour tous les risques","Évitées","Déléguées à l’ISO"]),a:0,w:_("To the potential impact.","À l’impact potentiel.")},
 {q:_("Retiring experts relate to clause…","Le départ d’experts relève du chapitre…"),o:_(["7.1.6 Organizational knowledge","8.7 Nonconforming outputs","9.3 Management review","4.3 Scope"],["7.1.6 Connaissances organisationnelles","8.7 Éléments de sortie non conformes","9.3 Revue de direction annuelle","4.3 Domaine d’application du système"]),a:0,w:_("Knowledge.","Les connaissances.")}
]};

M[2]={id:"i9m3",t:_("Support and operation","Support et réalisation"),
lessons:[
{id:"i9m3l1",min:11,t:_("People, measurement and documents","Personnes, mesure et documents"),
 goals:_(["Show evidence of competence","Control measuring equipment","Control documented information"],["Prouver les compétences","Maîtriser les équipements de mesure","Maîtriser les informations documentées"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clause 7 on the shop floor","Le chapitre 7 en atelier"),
  slides:[
  {l:"dialog",scene:_("Inspection room","Salle de contrôle"),lines:[
   say(LENA,"This micrometer has no calibration label. How do you know it measures correctly?","Ce micromètre n’a pas d’étiquette d’étalonnage. Comment savez-vous qu’il mesure juste ?"),
   say(ANA,"It is a personal tool an operator brought from home. It should not be here.","C’est un outil personnel qu’un opérateur a apporté de chez lui. Il ne devrait pas être là."),
   say(LENA,"Was it used to accept parts?","A-t-il servi à accepter des pièces ?")]},
  {l:"icons",h:_("Evidence an auditor looks for","Les preuves qu’un auditeur cherche"),items:[
   {ic:"check",h:_("Competence (7.2)","Compétences (7.2)"),p:_("Required competence defined, then training or experience recorded.","Compétences requises définies, puis formation ou expérience enregistrée.")},
   {ic:"target",h:_("Measuring resources (7.1.5)","Ressources de mesure (7.1.5)"),p:_("Calibrated, identified, protected from damage; action if found out of tolerance.","Étalonnées, identifiées, protégées ; action en cas de dérive constatée.")},
   {ic:"doc",h:_("Documented information (7.5)","Informations documentées (7.5)"),p:_("Current version at the point of use; obsolete copies removed.","Version en vigueur au poste ; copies périmées retirées.")}]}]},
 {k:"sort",q:_("Which clause does each finding relate to?","À quel chapitre chaque constat se rattache-t-il ?"),cats:_(["7.2 Competence","7.1.5 Measuring resources","7.5 Documented information"],["7.2 Compétences","7.1.5 Ressources de mesure","7.5 Informations documentées"]),
  items:[[_("Revision B drawing at the lathe; revision C is current","Plan indice B au tour ; l’indice C est en vigueur"),2],[_("Uncalibrated personal micrometer used at inspection","Micromètre personnel non étalonné utilisé au contrôle"),1],[_("No record that the new inspector was trained","Aucune preuve de formation du nouveau contrôleur"),0],[_("Torque wrench with an expired calibration label","Clé dynamométrique à l’étiquette d’étalonnage expirée"),1]],
  w:_("An obsolete drawing at a machine is a classic finding, and can produce a whole batch of wrong parts.","Un plan périmé à la machine est un constat classique, qui peut produire tout un lot de pièces fausses.")},
 {k:"mcq",q:_("The operator’s micrometer was used to accept 200 parts. What should Cordova do first?","Le micromètre de l’opérateur a servi à accepter 200 pièces. Que doit faire Cordova d’abord ?"),
  o:_(["Check it, then assess the 200 parts","Throw it away and move on","Nothing, if no customer complained","Thank the operator"],["Le vérifier, puis évaluer les 200 pièces","Le jeter et passer à autre chose","Rien, si aucun client ne s’est plaint","Remercier l’opérateur"]),a:0,
  w:_("If a measuring device is found unfit, the organization must assess whether earlier results are valid and act, up to recalling parts.","Si un instrument se révèle inapte, l’organisation doit évaluer la validité des résultats antérieurs et agir, jusqu’au rappel de pièces.")}
 ]},
{id:"i9m3l2",min:11,t:_("Suppliers, production and nonconforming parts","Fournisseurs, production et pièces non conformes"),
 goals:_(["Control external providers","Control production and release","Handle nonconforming outputs"],["Maîtriser les prestataires externes","Maîtriser la production et la libération","Traiter les éléments de sortie non conformes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clause 8 from steel to shipping","Le chapitre 8 de l’acier à l’expédition"),
  slides:[
  {l:"dialog",scene:_("Purchasing office","Bureau des achats"),lines:[
   say(RAUL,"The new forge in Saltillo is 12% cheaper. I ordered 5,000 bodies yesterday.","La nouvelle forge de Saltillo est 12 % moins chère. J’ai commandé 5 000 corps hier."),
   you("Did we evaluate them first? Material certificates, a first-article inspection, their own quality system?","Les a-t-on évalués avant ? Certificats matière, inspection premier article, leur propre système qualité ?"),
   say(RAUL,"Not yet. But they said they are ISO certified.","Pas encore. Mais ils disent être certifiés ISO."),
   say(ANA,"Then we check the certificate is real and in scope, and we inspect the first lot before release.","Alors on vérifie que le certificat est réel et couvre ce périmètre, et on contrôle le premier lot avant libération.")]},
  {l:"flow",h:_("Key operation requirements","Exigences clés de réalisation"),steps:[
   {h:_("8.4 External providers","8.4 Prestataires externes"),p:_("Evaluate, select, monitor and re-evaluate suppliers by their ability to meet requirements.","Évaluer, sélectionner, surveiller et réévaluer les fournisseurs selon leur aptitude.")},
   {h:_("8.5 Production control","8.5 Maîtrise de la production"),p:_("Controlled conditions: instructions, suitable equipment, monitoring, competent people, identification and traceability.","Conditions maîtrisées : instructions, équipements adaptés, surveillance, personnel compétent, identification et traçabilité.")},
   {h:_("8.6 Release","8.6 Libération"),p:_("Parts ship only when planned checks are passed, with a record of who released them.","Les pièces ne partent qu’une fois les contrôles prévus réussis, avec trace de qui les a libérées.")},
   {h:_("8.7 Nonconforming outputs","8.7 Éléments non conformes"),p:_("Identify and control them: correct, segregate, return, or ship only with authorized concession.","Les identifier et les maîtriser : corriger, isoler, retourner, ou expédier seulement avec dérogation autorisée.")}]}]},
 {k:"order",q:_("Put the steps for qualifying the new forge in order.","Remettez dans l’ordre les étapes de qualification de la nouvelle forge."),
  items:_(["Check its certificate is valid and covers forging","Evaluate its quality system and capacity","Inspect the first article against the drawing","Approve it with criteria for ongoing monitoring","Re-evaluate on delivery and quality performance"],["Vérifier que son certificat est valide et couvre le forgeage","Évaluer son système qualité et sa capacité","Contrôler le premier article selon le plan","L’approuver avec des critères de suivi","La réévaluer selon ses performances de livraison et de qualité"]),
  w:_("A certificate is a good sign, not a guarantee. The supplier still has to prove it can make your part.","Un certificat est un bon signe, pas une garantie. Le fournisseur doit encore prouver qu’il sait faire votre pièce.")},
 {k:"num",q:_("The Saltillo forge delivered 5,000 bodies; 140 failed incoming inspection. What is the reject rate, in percent?","La forge de Saltillo a livré 5 000 corps ; 140 ont échoué au contrôle de réception. Quel est le taux de rejet, en pourcentage ?"),
  a:2.8,tol:0.01,unit:_("%","%"),h:_("140 ÷ 5,000 × 100.","140 ÷ 5 000 × 100."),
  w:_("2.8%, well above Cordova’s 0.5% supplier target. It goes into the supplier’s re-evaluation and may trigger a corrective action request.","2,8 %, bien au-dessus de l’objectif fournisseur de 0,5 %. Ce taux entre dans la réévaluation du fournisseur et peut déclencher une demande d’action corrective.")}
 ]}
],
quiz:[
 {q:_("Supplier evaluation and monitoring sit in clause…","L’évaluation et le suivi des fournisseurs relèvent du chapitre…"),o:_(["8.4","7.2","9.3","4.2"],["8.4","7.2","9.3","4.2"]),a:0,w:_("External providers.","Prestataires externes.")},
 {q:_("An obsolete drawing at a machine breaks…","Un plan périmé à la machine enfreint…"),o:_(["Control of documented information","Leadership and commitment","Customer satisfaction","Context of the organization"],["La maîtrise des informations documentées","Le leadership et l’engagement","La satisfaction des clients","Le contexte de l’organisation"]),a:0,w:_("Clause 7.5.","Chapitre 7.5.")},
 {q:_("Parts may ship with a known nonconformity only…","Des pièces non conformes ne peuvent partir que…"),o:_(["With an authorized concession","If the truck is waiting","If the price is lowered","Never in any case"],["Avec une dérogation autorisée","Si le camion attend","Si le prix baisse","Jamais, en aucun cas"]),a:0,w:_("Often from the customer.","Souvent du client.")},
 {q:_("A supplier’s ISO certificate is…","Le certificat ISO d’un fournisseur est…"),o:_(["A good sign, not a guarantee","Proof of perfect parts","Never worth checking","A legal contract"],["Un bon signe, pas une garantie","La preuve de pièces parfaites","Inutile à vérifier","Un contrat juridique"]),a:0,w:_("Still evaluate the supplier.","Évaluer quand même le fournisseur.")}
]};

M[3]={id:"i9m4",t:_("Performance evaluation and improvement","Évaluation des performances et amélioration"),
lessons:[
{id:"i9m4l1",min:10,t:_("Measuring, auditing and reviewing","Mesurer, auditer et revoir"),
 goals:_(["Monitor customer satisfaction","Plan an internal audit programme","Run a management review with the right inputs"],["Surveiller la satisfaction client","Planifier un programme d’audit interne","Mener une revue de direction avec les bonnes données d’entrée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clause 9: is the system working?","Chapitre 9 : le système fonctionne-t-il ?"),
  slides:[
  {l:"bars",h:_("Cordova’s first six months","Les six premiers mois de Cordova"),rows:[
   {lab:_("Customer returns (% of parts)","Retours clients (% des pièces)"),v:65,val:_("1.8% → 1.2%","1,8 % → 1,2 %")},
   {lab:_("On-time delivery","Livraison à l’heure"),v:94,val:_("89% → 94%","89 % → 94 %")},
   {lab:_("Internal scrap","Rebuts internes"),v:40,val:_("4.1% → 3.3%","4,1 % → 3,3 %")},
   {lab:_("Customer satisfaction survey (out of 10)","Enquête de satisfaction (sur 10)"),v:72,val:_("7.2","7,2")}],
   note:_("Customer satisfaction can come from surveys, but also from returns, complaints, warranty claims and lost orders.","La satisfaction client peut venir d’enquêtes, mais aussi des retours, réclamations, garanties et commandes perdues.")},
  {l:"flow",h:_("Management review inputs (9.3), in short","Données d’entrée de la revue de direction (9.3), en bref"),steps:[
   {h:_("Actions and changes","Actions et changements"),p:_("Status of actions from earlier reviews; changes in internal and external issues.","Suite des revues précédentes ; évolution des enjeux internes et externes.")},
   {h:_("Performance","Performance"),p:_("Customer satisfaction, objectives, process performance, nonconformities, audits, suppliers.","Satisfaction client, objectifs, performance des processus, non-conformités, audits, fournisseurs.")},
   {h:_("Resources, risks and improvement","Ressources, risques et amélioration"),p:_("Adequacy of resources, effectiveness of risk actions, opportunities.","Adéquation des ressources, efficacité des actions sur les risques, opportunités.")}]}]},
 {k:"multi",q:_("Which are valid sources of customer satisfaction data?","Lesquelles sont des sources valables de données sur la satisfaction client ?"),
  o:_(["Customer returns and complaints","Warranty claims","Lost orders","The sales team’s optimism"],["Les retours et réclamations clients","Les réclamations sous garantie","Les commandes perdues","L’optimisme de l’équipe commerciale"]),a:[0,1,2],
  w:_("ISO 9001 asks the organization to monitor customers’ perceptions; it does not require a survey.","L’ISO 9001 demande de surveiller la perception des clients ; elle n’impose pas d’enquête.")},
 {k:"mcq",q:_("The management review minutes list only “production volumes and sales.” What would an auditor say?","Le compte rendu de revue de direction ne mentionne que « volumes de production et ventes ». Que dirait un auditeur ?"),
  o:_(["Required inputs are missing","It is complete","Only sales matter","Reviews are optional"],["Des données d’entrée exigées manquent","Il est complet","Seules les ventes comptent","Les revues sont facultatives"]),a:0,
  w:_("Customer satisfaction, audit results, supplier performance and risk actions are among the required inputs. The outputs must include decisions on improvement and resources.","La satisfaction client, les résultats d’audit, la performance fournisseurs et les actions sur les risques figurent parmi les données exigées. Les éléments de sortie doivent inclure des décisions sur l’amélioration et les ressources.")}
 ]},
{id:"i9m4l2",min:10,t:_("Corrective action that sticks","Une action corrective qui tient"),
 goals:_(["Separate correction from corrective action","Find a root cause","Check effectiveness"],["Distinguer correction et action corrective","Trouver une cause racine","Vérifier l’efficacité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Clause 10.2 in five moves","Le chapitre 10.2 en cinq temps"),
  slides:[
  {l:"compare",neutral:true,h:_("Correction or corrective action?","Correction ou action corrective ?"),
   left:{h:_("Correction","Correction"),items:_(["Fixes this problem now","Sort and rework the 140 bad bodies","Needed, but not enough"],["Règle ce problème maintenant","Trier et reprendre les 140 corps défectueux","Nécessaire, mais insuffisant"])},
   right:{h:_("Corrective action","Action corrective"),items:_(["Removes the cause so it does not recur","Supplier fixes its die wear checks","Then verify it worked"],["Supprime la cause pour éviter la récurrence","Le fournisseur corrige le suivi d’usure de ses matrices","Puis vérifier l’efficacité"])}},
  {l:"flow",h:_("The sequence","La séquence"),steps:[
   {h:_("React","Réagir"),p:_("Contain and correct; deal with consequences.","Contenir et corriger ; traiter les conséquences.")},
   {h:_("Find the cause","Trouver la cause"),p:_("Five whys, Ishikawa, data.","Cinq pourquoi, Ishikawa, données.")},
   {h:_("Check for similar cases","Chercher des cas similaires"),p:_("Could it happen elsewhere?","Cela peut-il arriver ailleurs ?")},
   {h:_("Act","Agir"),p:_("Implement the action.","Mettre en œuvre l’action.")},
   {h:_("Verify","Vérifier"),p:_("Review effectiveness, update risks if needed.","Évaluer l’efficacité, mettre à jour les risques si besoin.")}]}]},
 {k:"sort",q:_("Correction or corrective action?","Correction ou action corrective ?"),cats:_(["Correction","Corrective action"],["Correction","Action corrective"]),
  items:[[_("Replace the obsolete drawing at the lathe","Remplacer le plan périmé au tour"),0],[_("Link the drawing system so revisions update every workstation","Relier le système de plans pour mettre à jour tous les postes à chaque indice"),1],[_("Re-inspect the 200 parts accepted with the micrometer","Recontrôler les 200 pièces acceptées avec le micromètre"),0],[_("Ban personal tools and add a calibration check to the start-of-shift list","Interdire les outils personnels et ajouter un contrôle d’étalonnage en début de poste"),1]],
  w:_("Auditors often find corrections dressed up as corrective actions. Ask: would this stop it happening again?","Les auditeurs trouvent souvent des corrections déguisées en actions correctives. Demandez-vous : cela empêcherait-il la récidive ?")},
 {k:"mcq",q:_("Three months after the fix, returns from the forge are back up. What does that tell you?","Trois mois après la correction, les retours liés à la forge remontent. Qu’est-ce que cela vous dit ?"),
  o:_(["The action was not effective","The problem is solved","Customers are wrong","The audit was too strict"],["L’action n’a pas été efficace","Le problème est résolu","Les clients se trompent","L’audit était trop sévère"]),a:0,
  w:_("Reviewing effectiveness is part of clause 10.2. Reopen the root cause analysis.","Évaluer l’efficacité fait partie du chapitre 10.2. Rouvrez l’analyse de cause.")}
 ]}
],
quiz:[
 {q:_("Customer satisfaction must be monitored by…","La satisfaction client doit être surveillée par…"),o:_(["Any suitable method","A survey only","ISO","The sales team’s opinion"],["Toute méthode adaptée","Une enquête seulement","L’ISO","L’avis des commerciaux"]),a:0,w:_("Returns, complaints, surveys…","Retours, réclamations, enquêtes…")},
 {q:_("Reworking bad parts is…","Reprendre des pièces défectueuses est…"),o:_(["A correction","A corrective action","A preventive action","An audit"],["Une correction","Une action corrective","Une action préventive","Un audit"]),a:0,w:_("It fixes this case only.","Elle ne règle que ce cas.")},
 {q:_("A corrective action must be…","Une action corrective doit être…"),o:_(["Checked for effectiveness","Kept secret from staff","Approved by ISO first","As cheap as possible"],["Vérifiée quant à son efficacité","Gardée secrète du personnel","Approuvée d’abord par l’ISO","La moins chère possible"]),a:0,w:_("Clause 10.2.","Chapitre 10.2.")},
 {q:_("Management review outputs include decisions on…","Les éléments de sortie de la revue de direction incluent des décisions sur…"),o:_(["Improvement and resources","Lunch menus in the canteen","Holiday dates for staff","Colours of the logo"],["L’amélioration et les ressources","Les menus de la cantine","Les dates de congés du personnel","Les couleurs du logo"]),a:0,w:_("Clause 9.3.3.","Chapitre 9.3.3.")}
]};

M[4]={id:"i9m5",t:_("The certification audit","L’audit de certification"),
lessons:[
{id:"i9m5l1",min:12,t:_("Face the auditor","Face à l’auditrice"),
 goals:_(["Produce the right evidence under questioning","Grade the auditor’s findings","Respond with root cause and corrective action"],["Fournir les bonnes preuves sous questionnement","Classer les constats de l’auditrice","Répondre par la cause racine et l’action corrective"]),
 steps:[
 {k:"vis",v:"deck",h:_("Stage 2, day one","Étape 2, premier jour"),
  slides:[
  {l:"dialog",scene:_("09:30, opening interview with top management","09 h 30, entretien d’ouverture avec la direction"),lines:[
   say(LENA,"How does the quality system support your business strategy?","Comment le système qualité soutient-il votre stratégie ?"),
   say(DIEGO,"Our objective is to win the hydrogen valve market. So we cut returns and invested in a laser measuring cell. The board decided it at the March review.","Notre objectif est de gagner le marché des vannes hydrogène. Nous avons donc réduit les retours et investi dans une cellule de mesure laser. Le comité l’a décidé à la revue de mars."),
   say(LENA,"Can I see the minutes and the objective tracking?","Puis-je voir le compte rendu et le suivi de l’objectif ?")]},
  {l:"dialog",scene:_("14:00, warehouse","14 h 00, entrepôt"),lines:[
   say(LENA,"How do you trace this finished valve back to the steel heat it was forged from?","Comment remontez-vous de cette vanne finie à la coulée d’acier dont elle est issue ?"),
   you("The serial number on the body links to the work order, which records the forge lot, and the forge lot carries the mill certificate with the heat number.","Le numéro de série sur le corps renvoie à l’ordre de fabrication, qui enregistre le lot de forge, lequel porte le certificat matière avec le numéro de coulée."),
   say(LENA,"Show me, for serial 24-0871.","Montrez-moi, pour le numéro 24-0871.")]}]},
 {k:"match",q:_("Match each auditor request to the evidence that answers it.","Associez chaque demande de l’auditrice à la preuve qui y répond."),
  pairs:_([["How do you know objectives are on track?","Monthly objective dashboard"],["Trace this valve to its steel","Work order with forge lot and mill certificate"],["Show me the new inspector is competent","Training record and signed-off practical test"],["How did management act on audit results?","Management review minutes with decisions"]],[["Comment savez-vous que les objectifs sont tenus ?","Tableau de bord mensuel des objectifs"],["Remontez cette vanne jusqu’à son acier","Ordre de fabrication avec lot de forge et certificat matière"],["Montrez-moi que le nouveau contrôleur est compétent","Attestation de formation et test pratique validé"],["Comment la direction a-t-elle agi sur les résultats d’audit ?","Compte rendu de revue de direction avec décisions"]]),
  w:_("Prepare evidence trails before the audit: an auditor picks a thread and follows it.","Préparez les chemins de preuves avant l’audit : l’auditeur tire un fil et le suit.")},
 {k:"spot",q:_("Lena’s day-two notes. Tap the nonconformities.","Les notes de Lena du deuxième jour. Touchez les non-conformités."),
  sents:_(["The Saltillo forge was approved with no evaluation record; 2.8% of its first lot was rejected.","Customer returns fell from 1.8% to 1.2% over six months.","The hydrogen valve quality objective has an owner, budget and deadline.","Three customer complaints were closed with “operator retrained” and no root cause analysis."],["La forge de Saltillo a été approuvée sans enregistrement d’évaluation ; 2,8 % de son premier lot a été rejeté.","Les retours clients sont passés de 1,8 % à 1,2 % en six mois.","L’objectif qualité vannes hydrogène a un responsable, un budget et une échéance.","Trois réclamations ont été closes avec « opérateur reformé », sans analyse de cause."]),a:[0,3],
  w:_("“Operator retrained” is a classic weak closure: it treats a person as the cause instead of the process that allowed the error.","« Opérateur reformé » est une clôture faible classique : elle désigne une personne comme cause plutôt que le processus qui a permis l’erreur.")},
 {k:"sort",q:_("Grade Lena’s findings.","Classez les constats de Lena."),cats:_(["Major","Minor","Opportunity for improvement"],["Majeure","Mineure","Piste d’amélioration"]),
  items:[[_("One supplier approved without evaluation; others properly evaluated","Un fournisseur approuvé sans évaluation ; les autres évalués correctement"),1],[_("No root cause analysis for any customer complaint in the year","Aucune analyse de cause pour aucune réclamation de l’année"),0],[_("Dashboard could show trends over 12 months, not only monthly values","Le tableau de bord pourrait montrer les tendances sur 12 mois, pas seulement le mois"),2]],
  w:_("A systemic failure of corrective action is serious: the system cannot learn from its problems.","Une défaillance systémique des actions correctives est grave : le système ne peut pas apprendre de ses problèmes.")},
 {k:"fill",q:_("Complete Cordova’s response to the major nonconformity.","Complétez la réponse de Cordova à la non-conformité majeure."),
  text:_("Correction: reopen the {0} complaints. Root cause: the complaint form had no {1} field, so teams closed them quickly. Corrective action: add a mandatory five whys step and a {2} check 90 days after closure.","Correction : rouvrir les {0} réclamations. Cause racine : le formulaire de réclamation n’avait pas de champ {1}, d’où des clôtures rapides. Action corrective : ajouter une étape cinq pourquoi obligatoire et une vérification de l’{2} 90 jours après clôture."),
  bank:_(["three","root cause","effectiveness","price","blame","thirty"],["trois","cause racine","efficacité","prix","faute","trente"]),a:[0,1,2],
  w:_("A strong response shows correction, root cause and corrective action, and evidence that it works.","Une réponse solide montre la correction, la cause racine et l’action corrective, et la preuve de son efficacité.")}
 ]}
],
quiz:[
 {q:_("Traceability from finished part to raw material relates to…","La traçabilité de la pièce finie à la matière relève de…"),o:_(["Traceability, clause 8.5","Leadership and commitment","Context of the organization","Management review inputs"],["La traçabilité, chapitre 8.5","Le leadership et l’engagement","Le contexte de l’organisation","Les données de la revue de direction"]),a:0,w:_("Clause 8.5.2 in ISO 9001:2015.","Chapitre 8.5.2 de l’ISO 9001:2015.")},
 {q:_("“Operator retrained” with no analysis is…","« Opérateur reformé » sans analyse est…"),o:_(["A weak corrective action","Best practice in quality","A proper root cause","Required by ISO 9001"],["Une action corrective faible","Une bonne pratique qualité","Une vraie cause racine","Exigé par l’ISO 9001"]),a:0,w:_("Look at the process.","Regardez le processus.")},
 {q:_("No root cause analysis for any complaint is likely…","Aucune analyse de cause pour aucune réclamation est probablement…"),o:_(["A major nonconformity","An opportunity only","Not a finding at all","A minor typing error"],["Une non-conformité majeure","Une piste d’amélioration","Pas un constat","Une coquille mineure"]),a:0,w:_("Systemic.","Systémique.")},
 {q:_("An auditor following one valve’s history is…","Un auditeur qui suit l’histoire d’une vanne…"),o:_(["Following an audit trail","Wasting time","Doing a financial audit","Breaking the rules"],["Suit une piste d’audit","Perd son temps","Fait un audit financier","Enfreint les règles"]),a:0,w:_("Evidence trails.","Chemins de preuves.")}
]};

const EX=[
{q:_("Where are the seven quality management principles set out?","Où sont énoncés les sept principes du management de la qualité ?"),o:_(["ISO 9000","ISO 9001","ISO 19011","ISO 31000"],["ISO 9000","ISO 9001","ISO 19011","ISO 31000"]),a:0,w:_("Fundamentals and vocabulary.","Principes essentiels et vocabulaire.")},
{q:_("Which are quality management principles?","Lesquels sont des principes du management de la qualité ?"),o:_(["Customer focus","Evidence-based decision making","Relationship management","Lowest cost sourcing"],["Orientation client","Décision fondée sur des preuves","Management des relations","Achat au plus bas coût"]),a:[0,1,2],w:_("Seven principles in all.","Sept principes en tout.")},
{q:_("When was ISO 9001:2026 published?","Quand l’ISO 9001:2026 a-t-elle été publiée ?"),o:_(["September 2026","April 2026","January 2027","March 2025"],["Septembre 2026","Avril 2026","Janvier 2027","Mars 2025"]),a:0,w:_("A three-year transition followed.","Une transition de trois ans a suivi.")},
{q:_("What happens to ISO 9001:2015 certificates during the transition?","Que deviennent les certificats ISO 9001:2015 pendant la transition ?"),o:_(["They stay valid until the deadline","They expire at once","They become 2026 certificates","They need a court ruling"],["Ils restent valables jusqu’à l’échéance","Ils expirent aussitôt","Ils deviennent des certificats 2026","Ils exigent une décision de justice"]),a:0,w:_("Transition at a surveillance or recertification audit.","Transition lors d’un audit de surveillance ou de renouvellement.")},
{q:_("Which themes does ISO 9001:2026 stress more than 2015?","Quels thèmes l’ISO 9001:2026 souligne-t-elle plus que l’édition 2015 ?"),o:_(["Quality culture","Ethical behaviour","Climate-related issues","A mandatory quality manual"],["La culture qualité","Le comportement éthique","Les enjeux climatiques","Un manuel qualité obligatoire"]),a:[0,1,2],w:_("No manual is mandatory.","Aucun manuel n’est obligatoire.")},
{q:_("When can an ISO 9001 requirement be declared not applicable?","Quand une exigence ISO 9001 peut-elle être déclarée non applicable ?"),o:_(["When it does not affect conformity","When it is costly","When an auditor is strict","When staff dislike it"],["Quand elle n’affecte pas la conformité","Quand elle est coûteuse","Quand l’auditeur est sévère","Quand le personnel ne l’aime pas"]),a:0,w:_("Justified in the scope.","Justifiée dans le périmètre.")},
{q:_("Which is a well-formed quality objective?","Lequel est un objectif qualité bien formulé ?"),o:_(["Returns below 0.8% by December 2027","Be the best supplier","Improve quality everywhere","Make customers happy"],["Retours sous 0,8 % d’ici décembre 2027","Être le meilleur fournisseur","Améliorer la qualité partout","Rendre les clients heureux"]),a:0,w:_("Measurable, with a deadline.","Mesurable, avec une échéance.")},
{q:_("How should actions on risks be sized under ISO 9001?","Comment dimensionner les actions sur les risques selon l’ISO 9001 ?"),o:_(["In proportion to potential impact","Identically for every risk","Only after a failure","By the size of the budget"],["Selon l’impact potentiel","Pareil pour chaque risque","Seulement après une défaillance","Selon la taille du budget"]),a:0,w:_("Proportionate.","Proportionnées.")},
{q:_("Senior experts retiring with undocumented know-how relates to…","Des experts qui partent avec un savoir non documenté relèvent de…"),o:_(["Organizational knowledge","Customer property","Release of products","Context only"],["Les connaissances organisationnelles","La propriété du client","La libération des produits","Le seul contexte"]),a:0,w:_("Clause 7.1.6.","Chapitre 7.1.6.")},
{q:_("A measuring device is found out of tolerance. What must the organization do?","Un instrument de mesure se révèle hors tolérance. Que doit faire l’organisation ?"),o:_(["Assess earlier results and act","Only recalibrate it","Nothing if no complaint","Hide the result"],["Évaluer les résultats antérieurs et agir","Seulement le réétalonner","Rien sans réclamation client","Cacher le résultat de l’étalonnage"]),a:0,w:_("Clause 7.1.5.","Chapitre 7.1.5.")},
{q:_("An obsolete drawing is found at a machine. Which clause applies?","Un plan périmé est trouvé à une machine. Quel chapitre s’applique ?"),o:_(["7.5 Documented information","5.2 Policy","9.1.2 Satisfaction","4.3 Scope"],["7.5 Informations documentées","5.2 Politique qualité","9.1.2 Satisfaction du client","4.3 Domaine d’application"]),a:0,w:_("Current version at point of use.","Version en vigueur au poste.")},
{q:_("Which clause covers evaluating and monitoring suppliers?","Quel chapitre couvre l’évaluation et le suivi des fournisseurs ?"),o:_(["8.4 External providers","7.2 Competence","10.3 Continual improvement","6.3 Planning of changes"],["8.4 Prestataires externes","7.2 Compétences","10.3 Amélioration continue","6.3 Planification des modifications"]),a:0,w:_("Evaluate, select, monitor, re-evaluate.","Évaluer, sélectionner, surveiller, réévaluer.")},
{q:_("140 of 5,000 parts fail inspection. What is the reject rate?","140 pièces sur 5 000 échouent au contrôle. Quel est le taux de rejet ?"),o:_(["2.8%","1.4%","14%","0.28%"],["2,8 %","1,4 %","14 %","0,28 %"]),a:0,w:_("140 ÷ 5,000.","140 ÷ 5 000.")},
{q:_("When may parts with a known nonconformity be shipped?","Quand des pièces non conformes peuvent-elles être expédiées ?"),o:_(["With an authorized concession","When the truck is late","When the price is cut","Whenever sales agree"],["Avec une dérogation autorisée","Quand le camion est en retard","Quand le prix est réduit","Quand les ventes sont d’accord"]),a:0,w:_("Clause 8.7.","Chapitre 8.7.")},
{q:_("Which are valid ways to monitor customer satisfaction?","Lesquelles sont des façons valables de surveiller la satisfaction client ?"),o:_(["Complaints and returns","Surveys","Lost orders","Guesses by sales staff"],["Réclamations et retours","Enquêtes","Commandes perdues","Suppositions des commerciaux"]),a:[0,1,2],w:_("ISO 9001 does not require a survey.","L’ISO 9001 n’impose pas d’enquête.")},
{q:_("Management review minutes cover only volumes and sales. What is wrong?","Le compte rendu de revue de direction ne couvre que volumes et ventes. Qu’est-ce qui ne va pas ?"),o:_(["Required inputs are missing","Nothing at all","It is too long","It should be secret"],["Des données d’entrée exigées manquent","Rien du tout, il est complet","Il est beaucoup trop long","Il devrait rester secret"]),a:0,w:_("Clause 9.3.2.","Chapitre 9.3.2.")},
{q:_("Reworking 140 bad parts is…","Reprendre 140 pièces défectueuses est…"),o:_(["A correction","A corrective action","A management review","A risk assessment"],["Une correction","Une action corrective","Une revue de direction","Une évaluation des risques"]),a:0,w:_("It fixes this case only.","Elle ne règle que ce cas.")},
{q:_("Complaints closed with “operator retrained” and no analysis show…","Des réclamations closes avec « opérateur reformé » sans analyse montrent…"),o:_(["Weak corrective action","Strong leadership","Good traceability","Excellent culture"],["Des actions correctives faibles","Un leadership fort","Une bonne traçabilité","Une excellente culture"]),a:0,w:_("No root cause.","Pas de cause racine.")},
{q:_("Returns rise again after a corrective action. What does clause 10.2 require?","Les retours remontent après une action corrective. Qu’exige le chapitre 10.2 ?"),o:_(["Review its effectiveness","Close the case anyway","Blame the customer","Stop measuring"],["Évaluer son efficacité","Clore le dossier quand même","Blâmer le client","Arrêter de mesurer"]),a:0,w:_("Reopen the analysis.","Rouvrir l’analyse.")},
{q:_("An auditor traces a valve back to its steel heat. What is being tested?","Un auditeur remonte une vanne jusqu’à sa coulée d’acier. Qu’est-ce qui est testé ?"),o:_(["Identification and traceability","Customer satisfaction levels","Wording of the quality policy","The layout of the offices"],["L’identification et la traçabilité","La satisfaction client","La rédaction de la politique","L’agencement des bureaux"]),a:0,w:_("Clause 8.5.2 in ISO 9001:2015.","Chapitre 8.5.2 de l’ISO 9001:2015.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i9={id:"i9",label:_("ISO TRACK · ISO 9001","PARCOURS ISO · ISO 9001"),
 t:_("ISO 9001:2026 Quality Management","Le management de la qualité ISO 9001:2026"),
 d:_("ISO 9001 from the inside: the seven principles and the 2026 changes, scope, policy, objectives and risks, competence, calibration, documents, suppliers, production, release and nonconforming parts, customer satisfaction, management review and corrective action, then the certification audit. Played at a Mexican parts maker.","L’ISO 9001 de l’intérieur : les sept principes et les changements de 2026, périmètre, politique, objectifs et risques, compétences, étalonnage, documents, fournisseurs, production, libération et pièces non conformes, satisfaction client, revue de direction et action corrective, puis l’audit de certification. Joué chez un fabricant de pièces mexicain."),
 case:{icon:"🔩",name:"Cordova Components",h:_("From a binder to a system that works","D’un classeur à un système qui fonctionne"),p:_("You set Cordova’s quality objectives, qualify a cheap new forge, fix a calibration slip and defend the system in front of the lead auditor.","Vous fixez les objectifs qualité de Cordova, qualifiez une nouvelle forge bon marché, corrigez un écart d’étalonnage et défendez le système face à l’auditrice principale.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 9001 certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO 9001 ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i9=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i9");
})();
