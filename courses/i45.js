/* ISO track: ISO 45001 Occupational health and safety management systems. Dec 2026.
   Current edition: ISO 45001:2018 with Amendment 1:2024 (climate action). Revision reached DIS in June 2026; publication expected in 2027.
   Clause numbers follow the 2018 edition.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const JAVI={name:_("Javier Soto","Javier Soto"),role:_("Press line operator, worker representative","Opérateur presse, représentant des salariés"),c:"#A8576A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i45m1",t:_("Workers at the centre","Les travailleurs au centre"),
lessons:[
{id:"i45m1l1",min:10,t:_("What ISO 45001 asks of leaders and workers","Ce que l’ISO 45001 demande aux dirigeants et aux travailleurs"),
 goals:_(["Know the edition in force and the coming revision","Explain consultation versus participation","See why leadership cannot be delegated"],["Connaître l’édition en vigueur et la révision à venir","Expliquer consultation et participation","Comprendre pourquoi le leadership ne se délègue pas"]),
 steps:[
 {k:"vis",v:"deck",h:_("A finger lost on press 4","Un doigt perdu sur la presse 4"),
  intro:_("In March a press operator at Cordova lost the tip of a finger while clearing a jam on press 4. The light curtain had been bypassed with tape to keep the line running. Diego now wants ISO 45001, and the European customer has made it a condition for 2027 contracts.","En mars, un opérateur de Cordova a perdu le bout d’un doigt en dégageant un bourrage sur la presse 4. Le rideau lumineux avait été neutralisé avec du ruban adhésif pour que la ligne tourne. Diego veut maintenant l’ISO 45001, et le client européen en fait une condition pour les contrats 2027."),
  slides:[
  {l:"big",kick:_("The edition in force","L’édition en vigueur"),big:_("ISO 45001:2018, with its 2024 climate amendment, is the standard you certify against today. Its revision reached the draft international standard stage in June 2026, with publication expected in 2027.","L’ISO 45001:2018, avec son amendement climat de 2024, est la norme de certification aujourd’hui. Sa révision a atteint le stade de projet de norme internationale en juin 2026, avec une publication attendue en 2027."),sub:_("The draft adds more on worker well-being, diversity of workers and return to work. Certification bodies expect a transition period, likely three years.","Le projet renforce le bien-être, la diversité des travailleurs et le retour au travail. Les organismes certificateurs prévoient une transition, probablement de trois ans.")},
  {l:"dialog",scene:_("The day after the injury","Le lendemain de l’accident"),lines:[
   say(DIEGO,"Sofía will own safety. I’ll sign whatever she needs.","Sofía portera la sécurité. Je signerai tout ce qu’il lui faut."),
   say(SOFIA,"I can run the system. But I can’t give people time to fix guards or stop a line. Only you can.","Je peux faire tourner le système. Mais je ne peux pas donner aux gens le temps de réparer les protections ni arrêter une ligne. Vous seul le pouvez."),
   say(JAVI,"And nobody asked us why we tape the curtain. We do it because the jam clears ten times a shift.","Et personne ne nous a demandé pourquoi on scotche le rideau. On le fait parce qu’il y a dix bourrages par poste."),
   you("Then that’s our first lesson: leadership in clause 5.1 and worker participation in 5.4 are where this starts.","Alors voilà la première leçon : le leadership au 5.1 et la participation des travailleurs au 5.4 sont le point de départ.")]},
  {l:"compare",neutral:true,h:_("Consultation versus participation (clause 5.4)","Consultation et participation (article 5.4)"),
   left:{h:_("Consultation","Consultation"),items:_(["Seeking workers’ views before a decision","E.g. on the OH&S policy, objectives, contractors","Management still decides"],["Recueillir l’avis des travailleurs avant une décision","Par ex. sur la politique, les objectifs, les sous-traitants","La direction décide"])},
   right:{h:_("Participation","Participation"),items:_(["Involving workers in decision-making","E.g. hazard identification, incident investigation, choosing controls","Non-managerial workers take part directly"],["Associer les travailleurs à la décision","Par ex. identification des dangers, enquêtes, choix des mesures","Les non-cadres y prennent part directement"])}}]},
 {k:"sort",q:_("Under clause 5.4, is each topic mainly for consultation or for participation?","Selon l’article 5.4, chaque sujet relève-t-il surtout de la consultation ou de la participation ?"),cats:_(["Consultation","Participation"],["Consultation","Participation"]),
  items:[[_("Setting the OH&S policy","Établir la politique SST"),0],[_("Identifying hazards on press 4","Identifier les dangers de la presse 4"),1],[_("Investigating the finger injury","Enquêter sur la blessure au doigt"),1],[_("Deciding what to outsource","Décider de ce qui est externalisé"),0]],
  w:_("Participation means hands-on involvement in the work of the system; consultation means views are sought before decisions.","La participation, c’est l’implication concrète dans le système ; la consultation, c’est recueillir l’avis avant de décider.")},
 {k:"mcq",q:_("What does ISO 45001 say about removing barriers to participation?","Que dit l’ISO 45001 sur les obstacles à la participation ?"),
  o:_(["Fear of reprisal and lack of time must be addressed","Barriers are a matter for trade unions alone","Only managers need training on participation","Participation is optional for small sites"],["La peur des représailles et le manque de temps doivent être traités","Les obstacles relèvent des seuls syndicats","Seuls les cadres ont besoin de formation","La participation est facultative pour les petits sites"]),a:0,
  w:_("Clause 5.4 asks the organization to determine and remove obstacles such as language, literacy, reprisals and lack of time.","L’article 5.4 demande d’identifier et lever les obstacles : langue, illettrisme, représailles, manque de temps.")}
 ]},
{id:"i45m1l2",min:10,t:_("Hazards, risks and the hierarchy of controls","Dangers, risques et hiérarchie des mesures"),
 goals:_(["Identify hazards systematically","Score OH&S risk","Choose controls from the top of the hierarchy"],["Identifier les dangers de façon méthodique","Évaluer le risque SST","Choisir les mesures en haut de la hiérarchie"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fixing press 4 properly","Réparer vraiment la presse 4"),
  slides:[
  {l:"flow",h:_("The hierarchy of controls (clause 8.1.2)","La hiérarchie des mesures (article 8.1.2)"),steps:[
   {h:_("Eliminate","Supprimer"),p:_("Remove the hazard: redesign the feed so jams do not happen.","Supprimer le danger : revoir l’alimentation pour éviter les bourrages.")},
   {h:_("Substitute","Substituer"),p:_("Replace with something less hazardous.","Remplacer par moins dangereux.")},
   {h:_("Engineering controls","Mesures techniques"),p:_("Guards, interlocks, a tamper-proof light curtain.","Protecteurs, verrouillages, rideau lumineux infalsifiable.")},
   {h:_("Administrative controls","Mesures organisationnelles"),p:_("Procedures, lockout, training, signs.","Procédures, consignation, formation, signalisation.")},
   {h:_("PPE","EPI"),p:_("Gloves and the like: the last line, never the only one.","Gants et autres : le dernier rempart, jamais le seul.")}]},
  {l:"sim",h:_("Score the press 4 risk","Évaluer le risque de la presse 4"),intro:_("Risk = likelihood × severity, each on a 1 to 5 scale. Above 12 is intolerable.","Risque = probabilité × gravité, chacune de 1 à 5. Au-dessus de 12, c’est intolérable."),
   inputs:[{k:"l",lab:_("Likelihood","Probabilité"),min:1,max:5,step:1,v:4},{k:"s",lab:_("Severity","Gravité"),min:1,max:5,step:1,v:4}],
   outs:[{lab:_("Risk score","Score de risque"),f:"l*s",d:0,max:25}],
   note:_("Ten jams a shift with a bypassed curtain: likelihood 4, severity 4. A fixed interlock brings likelihood down to 1.","Dix bourrages par poste avec un rideau neutralisé : probabilité 4, gravité 4. Un verrouillage fixe fait tomber la probabilité à 1.")}]},
 {k:"order",q:_("Rank the press 4 options from most to least effective.","Classez les options pour la presse 4 de la plus à la moins efficace."),
  items:_(["Redesign the feed so the jams stop","Install a tamper-proof interlocked light curtain","Lockout procedure and retraining before clearing jams","Cut-resistant gloves for operators"],["Revoir l’alimentation pour supprimer les bourrages","Installer un rideau lumineux verrouillé infalsifiable","Procédure de consignation et nouvelle formation","Gants anti-coupure pour les opérateurs"]),
  w:_("Work down the hierarchy. Often you combine levels, but you justify why the higher ones were not possible.","On descend la hiérarchie. On combine souvent plusieurs niveaux, mais on justifie pourquoi les plus élevés n’étaient pas possibles.")},
 {k:"num",q:_("After the interlock, likelihood drops from 4 to 1 and severity stays at 4. What is the new risk score?","Après le verrouillage, la probabilité passe de 4 à 1 et la gravité reste à 4. Quel est le nouveau score ?"),a:4,tol:0,
  w:_("1 × 4 = 4, down from 16.","1 × 4 = 4, contre 16 auparavant.")},
 {k:"multi",q:_("Which sources should feed hazard identification under clause 6.1.2.1?","Quelles sources doivent nourrir l’identification des dangers selon l’article 6.1.2.1 ?"),
  o:_(["Routine and non-routine tasks, such as clearing jams","Past incidents and near misses","Social factors such as workload and harassment","Only the tasks listed in job descriptions"],["Tâches courantes et non courantes, comme les bourrages","Incidents et presque-accidents passés","Facteurs sociaux comme charge de travail et harcèlement","Seulement les tâches des fiches de poste"]),a:[0,1,2],
  w:_("The jam clearing that hurt Javier’s colleague was a non-routine task missing from any job description.","Le dégagement de bourrage qui a blessé le collègue de Javier était une tâche non courante absente des fiches de poste.")}
 ]}
],
quiz:[
 {q:_("Which ISO 45001 edition do you certify against today?","Sur quelle édition de l’ISO 45001 se certifie-t-on aujourd’hui ?"),o:_(["2018, with the 2024 amendment","2026, published in April","2027, already in force","2015, the first edition"],["2018, avec l’amendement 2024","2026, publiée en avril","2027, déjà en vigueur","2015, la première édition"]),a:0,w:_("Revision expected 2027.","Révision attendue en 2027.")},
 {q:_("Involving workers in incident investigation is…","Associer les travailleurs aux enquêtes d’incident relève de…"),o:_(["Participation","Consultation","Communication","Delegation"],["La participation","La consultation","La communication","La délégation"]),a:0,w:_("Hands-on involvement.","Implication concrète.")},
 {q:_("The most effective control is…","La mesure la plus efficace est…"),o:_(["Eliminating the hazard","Wearing better gloves","Adding warning signs","Retraining operators"],["Supprimer le danger","Porter de meilleurs gants","Ajouter des panneaux","Former de nouveau"]),a:0,w:_("Top of the hierarchy.","Haut de la hiérarchie.")},
 {q:_("PPE should be…","Les EPI doivent être…"),o:_(["The last line of defence","The first control chosen","Enough on their own","Optional for contractors"],["Le dernier rempart","La première mesure choisie","Suffisants à eux seuls","Facultatifs pour les sous-traitants"]),a:0,w:_("Never the only one.","Jamais la seule.")}
]};

M[1]={id:"i45m2",t:_("Running the system day to day","Faire vivre le système au quotidien"),
lessons:[
{id:"i45m2l1",min:10,t:_("Contractors, change and emergencies","Sous-traitants, changements et urgences"),
 goals:_(["Control contractor risk","Manage change before it bites","Test emergency plans"],["Maîtriser le risque des sous-traitants","Gérer le changement avant qu’il ne frappe","Tester les plans d’urgence"]),
 steps:[
 {k:"vis",v:"deck",h:_("The roof job","Le chantier de toiture"),
  slides:[
  {l:"dialog",scene:_("Contractor briefing","Accueil d’un sous-traitant"),lines:[
   say(SOFIA,"A roofing firm starts Monday on the paint shop roof. Their crew has never been here.","Une entreprise de couverture commence lundi sur le toit de l’atelier peinture. Leur équipe n’est jamais venue."),
   you("Clause 8.1.4.2 makes their hazards ours too: work at height above our solvent line, and our hazards theirs. We coordinate permits, induction and a stop-work right.","L’article 8.1.4.2 fait de leurs dangers les nôtres : travail en hauteur au-dessus de notre ligne de solvants, et nos dangers deviennent les leurs. On coordonne permis, accueil et droit d’arrêt."),
   say(DIEGO,"And the new robot cell next month?","Et la nouvelle cellule robotisée le mois prochain ?"),
   you("That’s management of change, clause 8.1.3: assess the hazards before installation, not after the first incident.","C’est la gestion du changement, article 8.1.3 : évaluer les dangers avant l’installation, pas après le premier incident.")]},
  {l:"icons",h:_("Three controls auditors check","Trois points que vérifient les auditeurs"),items:[
   {ic:"factory",h:_("Contractors (8.1.4.2)","Sous-traitants (8.1.4.2)"),p:_("Selection criteria, induction, permits to work, supervision.","Critères de sélection, accueil, permis de travail, supervision.")},
   {ic:"recycle",h:_("Change (8.1.3)","Changement (8.1.3)"),p:_("New equipment, processes, shifts or staffing assessed beforehand.","Nouveaux équipements, procédés, horaires ou effectifs évalués en amont.")},
   {ic:"alert",h:_("Emergencies (8.2)","Urgences (8.2)"),p:_("Plans for fire, spills, injuries, extreme heat; tested in drills.","Plans pour incendie, déversement, blessure, chaleur extrême ; testés par des exercices.")}]}]},
 {k:"spot",q:_("Lena reviews the roof job file. Tap the weaknesses.","Lena examine le dossier du chantier de toiture. Touchez les faiblesses."),
  sents:_(["The contractor’s insurance and safety record were checked before selection.","The crew was given the site map by email instead of an induction.","No hot work or work-at-height permit was issued for the paint shop roof.","Sofía walked the job twice a day and had authority to stop it."],["L’assurance et l’historique sécurité du sous-traitant ont été vérifiés avant sélection.","L’équipe a reçu le plan du site par courriel au lieu d’un accueil.","Aucun permis de travail en hauteur ni permis feu n’a été émis pour le toit.","Sofía a visité le chantier deux fois par jour avec autorité pour l’arrêter."]),a:[1,2],
  w:_("A map is not an induction, and work at height above a solvent line without permits is a major gap.","Un plan n’est pas un accueil, et un travail en hauteur au-dessus d’une ligne de solvants sans permis est un écart majeur.")},
 {k:"mcq",q:_("Cordova plans to move from two to three shifts. What does clause 8.1.3 require?","Cordova prévoit de passer de deux à trois postes. Qu’exige l’article 8.1.3 ?"),
  o:_(["Assess fatigue and other new risks beforehand","Nothing, since no equipment changes","Inform workers once the change is made","Update the policy after the first month"],["Évaluer la fatigue et les autres risques avant","Rien, puisque aucun équipement ne change","Informer les travailleurs une fois le changement fait","Mettre à jour la politique après un mois"]),a:0,
  w:_("Changes in work organization, such as shift patterns, are changes too.","Les changements d’organisation du travail, comme les horaires, sont aussi des changements.")}
 ]},
{id:"i45m2l2",min:10,t:_("Measuring safety: leading and lagging indicators","Mesurer la sécurité : indicateurs avancés et retardés"),
 goals:_(["Calculate an injury frequency rate","Use leading indicators","Avoid indicators that hide problems"],["Calculer un taux de fréquence","Utiliser des indicateurs avancés","Éviter les indicateurs qui cachent les problèmes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Zero injuries, and a bonus for it","Zéro accident, et une prime pour ça"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of indicators","Deux familles d’indicateurs"),
   left:{h:_("Lagging","Retardés"),items:_(["Count harm after it happens","Lost-time injury frequency rate","Days lost, recordable cases"],["Comptent les dommages après coup","Taux de fréquence des accidents avec arrêt","Jours perdus, cas enregistrables"])},
   right:{h:_("Leading","Avancés"),items:_(["Measure prevention before harm","Near misses reported, hazards closed on time","Inspections done, training completed"],["Mesurent la prévention en amont","Presque-accidents déclarés, dangers traités à temps","Inspections faites, formations suivies"])}},
  {l:"dialog",scene:_("Reviewing the bonus scheme","Revue du système de primes"),lines:[
   say(JAVI,"Supervisors get a bonus for zero lost-time injuries. So people with small injuries are put on light duty and nothing gets recorded.","Les chefs touchent une prime pour zéro accident avec arrêt. Alors les petites blessures passent en poste aménagé et rien n’est enregistré."),
   you("Then the bonus is hiding the very data we need. We reward near-miss reporting and hazards fixed instead.","Alors la prime cache justement les données dont on a besoin. On récompense plutôt les presque-accidents déclarés et les dangers corrigés.")]}]},
 {k:"num",q:_("Cordova recorded 3 lost-time injuries in 1,200,000 hours worked. What is the LTIFR per million hours?","Cordova a enregistré 3 accidents avec arrêt pour 1 200 000 heures travaillées. Quel est le taux de fréquence par million d’heures ?"),a:2.5,tol:0.01,
  w:_("3 × 1,000,000 ÷ 1,200,000 = 2.5. Some countries use 200,000 hours instead; always state the base.","3 × 1 000 000 ÷ 1 200 000 = 2,5. Certains pays utilisent 200 000 heures ; toujours préciser la base.")},
 {k:"sort",q:_("Leading or lagging?","Avancé ou retardé ?"),cats:_(["Leading","Lagging"],["Avancé","Retardé"]),
  items:[[_("Near misses reported per month","Presque-accidents déclarés par mois"),0],[_("Lost-time injury frequency rate","Taux de fréquence des accidents avec arrêt"),1],[_("Share of hazards closed within 30 days","Part des dangers traités sous 30 jours"),0],[_("Days lost to injury","Jours perdus pour accident"),1]],
  w:_("A healthy system shows rising near-miss reports at first, because people trust that reporting helps.","Un système sain voit d’abord monter les déclarations de presque-accidents, parce que les gens ont confiance.")}
 ]}
],
quiz:[
 {q:_("Contractor hazards are covered by clause…","Les dangers liés aux sous-traitants relèvent de l’article…"),o:_(["8.1.4.2","6.1.2.1","9.1.2","10.2"],["8.1.4.2","6.1.2.1","9.1.2","10.2"]),a:0,w:_("Procurement: contractors.","Achats : sous-traitants.")},
 {q:_("A move to three shifts falls under…","Le passage à trois postes relève de…"),o:_(["Management of change","Emergency preparedness","Management review","Document control"],["La gestion du changement","La préparation aux urgences","La revue de direction","La maîtrise documentaire"]),a:0,w:_("8.1.3.","8.1.3.")},
 {q:_("A leading indicator measures…","Un indicateur avancé mesure…"),o:_(["Prevention before harm","Injuries after they occur","Insurance premiums paid","Days lost each year"],["La prévention avant le dommage","Les blessures après coup","Les primes d’assurance","Les jours perdus par an"]),a:0,w:_("E.g. near misses reported.","Par ex. presque-accidents déclarés.")},
 {q:_("Bonuses for zero injuries can…","Les primes pour zéro accident peuvent…"),o:_(["Discourage reporting","Always improve safety","Replace leading indicators","Satisfy clause 5.4"],["Décourager la déclaration","Toujours améliorer la sécurité","Remplacer les indicateurs avancés","Satisfaire l’article 5.4"]),a:0,w:_("They hide data.","Elles cachent les données.")}
]};

M[2]={id:"i45m3",t:_("Incidents and the audit","Incidents et audit"),
lessons:[
{id:"i45m3l1",min:10,t:_("Investigating incidents without blame","Enquêter sans chercher de coupable"),
 goals:_(["Investigate to root causes","Involve workers","Close actions and check effectiveness"],["Remonter aux causes racines","Associer les travailleurs","Clore les actions et vérifier leur efficacité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Why was the curtain taped?","Pourquoi le rideau était-il scotché ?"),
  slides:[
  {l:"flow",h:_("Five whys on press 4","Cinq pourquoi sur la presse 4"),steps:[
   {h:_("Why the injury?","Pourquoi la blessure ?"),p:_("A hand entered the die area while the press cycled.","Une main est entrée dans la zone d’outil pendant un cycle.")},
   {h:_("Why no stop?","Pourquoi pas d’arrêt ?"),p:_("The light curtain was taped over.","Le rideau lumineux était masqué par du ruban.")},
   {h:_("Why taped?","Pourquoi masqué ?"),p:_("Operators cleared jams ten times a shift and the curtain reset took two minutes.","Les opérateurs dégageaient dix bourrages par poste et le réarmement prenait deux minutes.")},
   {h:_("Why so many jams?","Pourquoi tant de bourrages ?"),p:_("A cheaper coil supplier since January with thickness variation.","Un fournisseur de bobines moins cher depuis janvier, d’épaisseur variable.")},
   {h:_("Why not caught?","Pourquoi non détecté ?"),p:_("Purchasing changes were never assessed for OH&S effects.","Les changements d’achat n’étaient jamais évalués sous l’angle SST.")}]}]},
 {k:"mcq",q:_("Which corrective action addresses the root cause?","Quelle action corrective traite la cause racine ?"),
  o:_(["Include OH&S in supplier change approval","Discipline the operator who taped it","Remind everyone not to bypass guards","Put up a bigger warning sign on press 4"],["Intégrer la SST dans la validation des changements fournisseurs","Sanctionner l’opérateur qui a scotché","Rappeler à tous de ne pas neutraliser","Installer un plus grand panneau sur la presse 4"]),a:0,
  w:_("Blaming the operator stops the investigation at the second why. Clause 10.2 asks for causes and actions that prevent recurrence.","Blâmer l’opérateur arrête l’enquête au deuxième pourquoi. L’article 10.2 demande des causes et des actions qui évitent la récurrence.")},
 {k:"order",q:_("Put Cordova’s incident process in order.","Remettez le processus d’incident de Cordova dans l’ordre."),
  items:_(["Make the area safe and care for the injured","Report and record the incident","Investigate with workers to root causes","Decide actions using the hierarchy of controls","Check after three months that the actions worked"],["Sécuriser la zone et soigner le blessé","Déclarer et enregistrer l’incident","Enquêter avec les travailleurs jusqu’aux causes","Décider des actions selon la hiérarchie des mesures","Vérifier après trois mois que les actions ont marché"]),
  w:_("Effectiveness review is the step most often missing at audit.","La vérification d’efficacité est l’étape la plus souvent absente en audit.")}
 ]},
{id:"i45m3l2",min:10,t:_("The certification audit","L’audit de certification"),
 goals:_(["Face a stage 2 audit","Grade findings","Show evidence of participation"],["Affronter un audit d’étape 2","Classer les constats","Prouver la participation"]),
 steps:[
 {k:"vis",v:"deck",h:_("Stage 2, day one","Étape 2, premier jour"),
  slides:[
  {l:"dialog",scene:_("On the shop floor","En atelier"),lines:[
   say(LENA,"Javier, when did you last take part in a risk assessment?","Javier, quand avez-vous participé à une évaluation des risques pour la dernière fois ?"),
   say(JAVI,"Two weeks ago, on the new robot cell. We changed the fence height after we tried it.","Il y a deux semaines, sur la nouvelle cellule robotisée. On a changé la hauteur de la clôture après l’avoir essayée."),
   say(LENA,"And the night shift? Their safety committee minutes stop in June.","Et l’équipe de nuit ? Les comptes rendus de leur comité sécurité s’arrêtent en juin."),
   you("The night representative left in June and wasn’t replaced. We’ll show you the election scheduled for next week.","Le représentant de nuit est parti en juin sans être remplacé. Nous vous montrerons l’élection prévue la semaine prochaine.")]}]},
 {k:"sort",q:_("Grade Lena’s findings.","Classez les constats de Lena."),cats:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration"]),
  items:[[_("Night shift has had no worker participation for five months","L’équipe de nuit n’a eu aucune participation depuis cinq mois"),1],[_("Guards are bypassed on three presses and no one has acted","Des protections sont neutralisées sur trois presses sans réaction"),0],[_("Near-miss forms could be offered in a mobile app","Les fiches de presque-accident pourraient passer sur appli mobile"),2],[_("One drill record is missing a signature","Un compte rendu d’exercice n’est pas signé"),1]],
  w:_("A systemic failure that leaves serious risk uncontrolled is major. Isolated lapses are minor.","Une défaillance systémique qui laisse un risque grave non maîtrisé est majeure. Les manquements isolés sont mineurs.")},
 {k:"fill",q:_("Complete Lena’s summary.","Complétez la synthèse de Lena."),
  text:_("Leadership is visible, workers {0} in hazard identification, controls follow the {1}, but participation lapsed on the night {2} and one incident lacked an {3} review.","Le leadership est visible, les travailleurs {0} à l’identification des dangers, les mesures suivent la {1}, mais la participation a cessé sur le poste de {2} et un incident manque d’une revue d’{3}."),
  bank:_(["take part","hierarchy","shift","effectiveness","complain","budget","bus","audit"],["participent","hiérarchie","nuit","efficacité","se plaignent","budget","bus","audit"]),a:[0,1,2,3],
  w:_("A good summary names strengths and gaps with their evidence.","Une bonne synthèse nomme forces et écarts avec leurs preuves.")}
 ]}
],
quiz:[
 {q:_("Disciplining the operator as the main action…","Sanctionner l’opérateur comme action principale…"),o:_(["Stops at a shallow cause","Fixes the root cause","Meets clause 10.2 fully","Prevents recurrence"],["S’arrête à une cause superficielle","Corrige la cause racine","Satisfait pleinement le 10.2","Évite la récurrence"]),a:0,w:_("Keep asking why.","Continuer à demander pourquoi.")},
 {q:_("The step most often missing after incidents is…","L’étape la plus souvent oubliée après un incident est…"),o:_(["Checking effectiveness","Reporting the incident","Caring for the injured","Recording the date"],["La vérification d’efficacité","La déclaration","Les soins au blessé","L’enregistrement de la date"]),a:0,w:_("Did it work?","Est-ce que ça a marché ?")},
 {q:_("Guards bypassed on three presses with no action is…","Des protections neutralisées sur trois presses sans réaction, c’est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Not a finding"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Pas un constat"]),a:0,w:_("Systemic, serious.","Systémique et grave.")},
 {q:_("Evidence of participation is best shown by…","La participation se prouve le mieux par…"),o:_(["Workers describing their role","A signed policy poster","The manager’s statement","A training budget"],["Des travailleurs décrivant leur rôle","Une affiche de politique signée","La déclaration du directeur","Un budget de formation"]),a:0,w:_("Interviews on the floor.","Entretiens en atelier.")}
]};

const EX=[
{q:_("Which edition of ISO 45001 is used for certification in December 2026?","Quelle édition de l’ISO 45001 sert à la certification en décembre 2026 ?"),o:_(["ISO 45001:2018 with Amendment 1:2024","ISO 45001:2026 published in April","ISO 45001:2027 already published","OHSAS 18001:2007"],["ISO 45001:2018 avec l’amendement 1:2024","ISO 45001:2026 publiée en avril","ISO 45001:2027 déjà publiée","OHSAS 18001:2007"]),a:0,w:_("The revision is expected in 2027.","La révision est attendue en 2027.")},
{q:_("Which themes does the 2026 draft of ISO 45001 strengthen?","Quels thèmes le projet 2026 de l’ISO 45001 renforce-t-il ?"),o:_(["Worker well-being","Diversity of workers","Return to work","Product quality"],["Le bien-être des travailleurs","La diversité des travailleurs","Le retour au travail","La qualité des produits"]),a:[0,1,2],w:_("Per the DIS.","Selon le DIS.")},
{q:_("Clause 5.4 covers…","L’article 5.4 couvre…"),o:_(["Consultation and participation of workers","Emergency preparedness and response","Management review inputs","Calibration of equipment"],["La consultation et participation des travailleurs","La préparation et la réponse aux situations d’urgence","Les éléments d’entrée de la revue de direction","L’étalonnage des équipements de mesure"]),a:0,w:_("A core 45001 clause.","Un article central de la 45001.")},
{q:_("What is the difference between consultation and participation?","Quelle différence entre consultation et participation ?"),o:_(["Participation involves workers in decisions","Consultation is only for managers","They mean exactly the same thing","Participation is optional under the standard"],["La participation associe les travailleurs aux décisions","La consultation ne concerne que les cadres","Elles signifient exactement la même chose","La participation est facultative"]),a:0,w:_("Consultation seeks views.","La consultation recueille l’avis.")},
{q:_("Which are barriers to participation the organization should remove?","Quels obstacles à la participation l’organisation doit-elle lever ?"),o:_(["Fear of reprisal","Language and literacy","Lack of time","Workers’ opinions"],["La peur des représailles","La langue et l’illettrisme","Le manque de temps","Les opinions des travailleurs"]),a:[0,1,2],w:_("Clause 5.4.","Article 5.4.")},
{q:_("What is the correct order of the hierarchy of controls?","Quel est le bon ordre de la hiérarchie des mesures ?"),o:_(["Eliminate, substitute, engineer, administer, PPE","PPE, administer, engineer, substitute","Administer, PPE, eliminate, engineer","Engineer, PPE, substitute, eliminate"],["Supprimer, substituer, technique, organisation, EPI","EPI, organisation, technique, substituer","Organisation, EPI, supprimer, technique","Technique, EPI, substituer, supprimer"]),a:0,w:_("Clause 8.1.2.","Article 8.1.2.")},
{q:_("A tamper-proof interlocked light curtain is…","Un rideau lumineux verrouillé infalsifiable est…"),o:_(["An engineering control","An administrative control","A form of elimination","Personal protective equipment"],["Une mesure technique","Une mesure organisationnelle","Une suppression du danger","Un équipement de protection individuelle"]),a:0,w:_("Physical safeguard.","Protection physique.")},
{q:_("Likelihood 4 and severity 4 on 1–5 scales give a risk score of…","Une probabilité de 4 et une gravité de 4 sur des échelles de 1 à 5 donnent un score de…"),o:_(["16","8","20","4"],["16","8","20","4"]),a:0,w:_("4 × 4.","4 × 4.")},
{q:_("Which task type is often missed in hazard identification?","Quel type de tâche est souvent oublié dans l’identification des dangers ?"),o:_(["Non-routine tasks like clearing jams","Routine assembly tasks","Office paperwork","Tasks in job descriptions"],["Les tâches non courantes comme les bourrages","Les tâches d’assemblage courantes","La paperasse de bureau","Les tâches des fiches de poste"]),a:0,w:_("Clause 6.1.2.1.","Article 6.1.2.1.")},
{q:_("A roofing contractor works above the solvent line. Which clause applies first?","Un couvreur travaille au-dessus de la ligne de solvants. Quel article s’applique d’abord ?"),o:_(["8.1.4.2 on contractors","9.3 on management review","7.5 on documented information","10.3 on continual improvement"],["8.1.4.2 sur les sous-traitants","9.3 sur la revue de direction","7.5 sur les informations documentées","10.3 sur l’amélioration continue"]),a:0,w:_("Coordinate hazards both ways.","Coordonner les dangers dans les deux sens.")},
{q:_("Moving from two to three shifts requires…","Passer de deux à trois postes exige…"),o:_(["A change risk assessment beforehand","No action, since equipment is unchanged","Only a new rota on the noticeboard","A review one year after the change"],["Une évaluation des risques avant le changement","Aucune action, l’équipement ne change pas","Seulement un nouveau planning affiché","Une revue un an après"]),a:0,w:_("Clause 8.1.3.","Article 8.1.3.")},
{q:_("Emergency plans under clause 8.2 should be…","Les plans d’urgence de l’article 8.2 doivent être…"),o:_(["Tested periodically in drills","Kept confidential from workers","Written once and never changed","Limited to fire scenarios"],["Testés périodiquement par des exercices","Tenus secrets envers les travailleurs","Écrits une fois et jamais modifiés","Limités au risque incendie"]),a:0,w:_("And reviewed after drills.","Et revus après exercice.")},
{q:_("3 lost-time injuries in 1,200,000 hours give an LTIFR per million hours of…","3 accidents avec arrêt pour 1 200 000 heures donnent un taux par million d’heures de…"),o:_(["2.5","3.6","0.4","25"],["2,5","3,6","0,4","25"]),a:0,w:_("3 × 10⁶ ÷ 1.2 × 10⁶.","3 × 10⁶ ÷ 1,2 × 10⁶.")},
{q:_("Which is a leading indicator?","Lequel est un indicateur avancé ?"),o:_(["Near misses reported per month","Lost-time injury frequency rate","Days lost to injury","Workers’ compensation costs"],["Presque-accidents déclarés par mois","Taux de fréquence avec arrêt","Jours perdus pour accident","Coûts d’indemnisation"]),a:0,w:_("Measures prevention.","Mesure la prévention.")},
{q:_("Why can bonuses tied to zero injuries be harmful?","Pourquoi les primes liées à zéro accident peuvent-elles nuire ?"),o:_(["They discourage reporting","They cost too little","They are banned by ISO","They raise near-miss reports"],["Elles découragent la déclaration","Elles coûtent trop peu","L’ISO les interdit","Elles augmentent les déclarations"]),a:0,w:_("Data goes underground.","Les données disparaissent.")},
{q:_("In the press 4 case, what was the root cause?","Dans le cas de la presse 4, quelle était la cause racine ?"),o:_(["Supplier changes not assessed for OH&S","An operator ignoring the rules","A faulty warning sign","Too few gloves in stock"],["Des changements fournisseurs non évalués en SST","Un opérateur ignorant délibérément les règles","Un panneau d’avertissement défectueux","Trop peu de gants disponibles en stock"]),a:0,w:_("Five whys.","Cinq pourquoi.")},
{q:_("What does clause 10.2 expect after an incident?","Qu’attend l’article 10.2 après un incident ?"),o:_(["Root causes and actions preventing recurrence","Disciplinary action as the main response","A report to the customer within a day","Closing the case once the worker returns"],["Causes racines et actions évitant la récurrence","Une sanction comme réponse principale","Un rapport au client sous un jour","Clore dès le retour du salarié"]),a:0,w:_("And effectiveness review.","Et vérification d’efficacité.")},
{q:_("Guards bypassed on three presses with no management action is graded…","Des protections neutralisées sur trois presses sans réaction de la direction se classent…"),o:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement","Observation only"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration","Simple observation"]),a:0,w:_("Systemic and serious.","Systémique et grave.")},
{q:_("What is the best audit evidence of worker participation?","Quelle est la meilleure preuve d’audit de la participation ?"),o:_(["Workers explaining their role in assessments","A participation clause in the policy","The plant manager’s assurance","A list of committee members"],["Des travailleurs expliquant leur rôle","Une clause de participation dans la politique","L’assurance du directeur","Une liste de membres du comité"]),a:0,w:_("Interviews.","Entretiens.")},
{q:_("Who must ensure resources and remove obstacles for OH&S?","Qui doit assurer les ressources et lever les obstacles en SST ?"),o:_(["Top management","The EHS coordinator alone","An external consultant","The certification body"],["La direction","La coordinatrice EHS seule","Un consultant externe","L’organisme certificateur"]),a:0,w:_("Clause 5.1.","Article 5.1.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i45={id:"i45",label:_("ISO TRACK · ISO 45001","PARCOURS ISO · ISO 45001"),
 t:_("ISO 45001 Occupational Health and Safety","La santé et sécurité au travail ISO 45001"),
 d:_("ISO 45001:2018 and its coming revision: leadership, worker consultation and participation, hazard identification and risk scoring, the hierarchy of controls, contractors, management of change and emergencies, leading and lagging indicators, blame-free incident investigation and the certification audit. Played after a press injury at a parts maker.","L’ISO 45001:2018 et sa révision à venir : leadership, consultation et participation des travailleurs, identification des dangers et cotation des risques, hiérarchie des mesures, sous-traitants, gestion du changement et urgences, indicateurs avancés et retardés, enquête sans recherche de coupable et audit de certification. Joué après un accident sur une presse chez un fabricant de pièces."),
 case:{icon:"🦺",name:"Cordova Components",h:_("A taped light curtain and a lost fingertip","Un rideau lumineux scotché et un doigt blessé"),p:_("You trace a press injury back to a purchasing decision, fix the guard properly, rethink a bonus that hides injuries, and take the plant through its stage 2 audit.","Vous remontez d’un accident sur presse jusqu’à une décision d’achat, corrigez vraiment la protection, revoyez une prime qui cache les accidents, et menez l’usine à son audit d’étape 2.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 45001 certification and not an auditor qualification. ISO does not certify people. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. Ce n’est pas une certification ISO 45001 ni une qualification d’auditeur. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i45=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i45");
})();
