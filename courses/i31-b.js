/* ISO 31000 course, extension (Dec 2026): principles in practice, appetite and criteria, IEC 31010 techniques,
   bowtie analysis, quantified scenarios, integration with management systems and strategy, maturity review,
   and ISO 31000 next to COSO ERM and the three lines model. ISO 31000 is guidance, not certifiable: the focus is
   implementation and integration. Loaded after i31.js. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i31; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i31m1").lessons.push(
{id:"i31m1l3",min:11,t:_("The eight principles in practice","Les huit principes en pratique"),
 goals:_(["Explain the purpose: creating and protecting value","Recognise each principle in daily practice","Spot where Cordova falls short"],["Expliquer la finalité : créer et protéger la valeur","Reconnaître chaque principe dans la pratique","Repérer où Cordova est en défaut"]),
 steps:[
 {k:"vis",v:"deck",h:_("Value creation and protection at the centre","La création et la préservation de la valeur au centre"),slides:[
  {l:"icons",h:_("Eight principles","Huit principes"),items:[
   {ic:"check",h:_("Integrated, structured, customized","Intégré, structuré, adapté"),p:_("Part of every activity, consistent, fitted to Cordova’s context.","Partie de chaque activité, cohérent, adapté au contexte de Cordova.")},
   {ic:"mega",h:_("Inclusive","Inclusif"),p:_("Stakeholders involved at the right time.","Parties prenantes associées au bon moment.")},
   {ic:"clock",h:_("Dynamic","Dynamique"),p:_("Risks emerge, change and disappear; management follows.","Les risques apparaissent, évoluent et disparaissent ; la gestion suit.")},
   {ic:"search",h:_("Best available information","Meilleure information disponible"),p:_("Past and current data and expectations, with their limits stated.","Données passées et actuelles et anticipations, avec leurs limites.")},
   {ic:"globe",h:_("Human and cultural factors","Facteurs humains et culturels"),p:_("Behaviour and culture shape every stage.","Comportements et culture influencent chaque étape.")},
   {ic:"chart",h:_("Continual improvement","Amélioration continue"),p:_("Learning and experience improve the approach.","L’apprentissage et l’expérience améliorent l’approche.")}]}]},
 {k:"match",q:_("Match each Cordova practice to the principle it reflects.","Associez chaque pratique de Cordova au principe qu’elle illustre."),
  pairs:_([["Operators join the risk workshop on the paint line","Inclusive"],["The steel risk is reviewed monthly as mill news arrives","Dynamic"],["Risk discussion is part of the annual budget meeting","Integrated"],["The data limits on supplier failure rates are stated","Best available information"]],[["Les opérateurs participent à l’atelier risques de la peinture","Inclusif"],["Le risque acier est revu chaque mois au fil des nouvelles de l’aciérie","Dynamique"],["Les risques sont discutés à la réunion budgétaire annuelle","Intégré"],["Les limites des données sur les défaillances fournisseurs sont indiquées","Meilleure information disponible"]])},
 {k:"mcq",q:_("Cordova updates its risk register once a year, in December, regardless of events. Which principle is weakest?","Cordova met à jour son registre une fois par an, en décembre, quoi qu’il arrive. Quel principe est le plus faible ?"),
  o:_(["Dynamic","Customized","Inclusive","Structured"],["Dynamique","Adapté","Inclusif","Structuré"]),a:0,
  w:_("Risk management should anticipate, detect and respond to changes when they happen, not on a calendar.","Le management du risque doit anticiper, détecter et réagir aux changements quand ils surviennent, pas selon un calendrier.")}
 ]},
{id:"i31m1l4",min:12,t:_("Risk appetite and risk criteria","Appétence au risque et critères de risque"),
 goals:_(["Express how much risk Cordova will accept in pursuit of objectives","Turn appetite into criteria and thresholds","Use the criteria in decisions"],["Exprimer combien de risque Cordova accepte pour atteindre ses objectifs","Traduire l’appétence en critères et seuils","Utiliser les critères dans les décisions"]),
 steps:[
 {k:"vis",v:"deck",h:_("How much risk is acceptable?","Combien de risque est acceptable ?"),slides:[
  {l:"compare",neutral:true,h:_("Appetite differs by objective","L’appétence varie selon l’objectif"),
   left:{h:_("Low appetite","Faible appétence"),items:_(["Worker safety: no risk of fatality is accepted","Legal compliance: no knowing breach"],["Sécurité des travailleurs : aucun risque mortel accepté","Conformité légale : aucune infraction en connaissance de cause"])},
   right:{h:_("Higher appetite","Appétence plus forte"),items:_(["New markets: accept some loss to win customers","Process innovation: accept trial failures"],["Nouveaux marchés : accepter des pertes pour gagner des clients","Innovation de procédé : accepter des essais ratés"])}},
  {l:"flow",h:_("From appetite to criteria","De l’appétence aux critères"),steps:[
   {h:_("Appetite","Appétence"),p:_("Board statement by objective.","Déclaration du conseil par objectif.")},
   {h:_("Criteria","Critères"),p:_("Scales for likelihood and consequence, in money, days, people.","Échelles de probabilité et de conséquence, en argent, jours, personnes.")},
   {h:_("Thresholds","Seuils"),p:_("Above which levels a risk goes to the board.","Au-delà de quels niveaux un risque remonte au conseil.")},
   {h:_("Decisions","Décisions"),p:_("Treat, accept or escalate.","Traiter, accepter ou faire remonter.")}]}]},
 {k:"num",q:_("Cordova’s criteria send to the board any risk with an expected annual loss above 2% of its 5 million operating profit. What is the threshold in thousands?","Les critères de Cordova font remonter au conseil tout risque dont la perte annuelle attendue dépasse 2 % de ses 5 millions de résultat opérationnel. Quel est le seuil en milliers ?"),a:100,tol:0,unit:_("thousand","milliers"),
  w:_("5,000 × 0.02 = 100 thousand.","5 000 × 0,02 = 100 milliers.")},
 {k:"mcq",q:_("A risk has an expected loss of 72 thousand a year. Under the 100 thousand threshold, what happens?","Un risque a une perte attendue de 72 milliers par an. Avec le seuil de 100 milliers, que se passe-t-il ?"),
  o:_(["Managed by its owner, reported in the register","Escalated to the board at once","Ignored, as it is below threshold","Transferred to insurance by default"],["Géré par son responsable, suivi au registre","Remonté au conseil immédiatement","Ignoré, car sous le seuil","Transféré à l’assurance par défaut"]),a:0,
  w:_("Below the threshold the risk stays with its owner, who still decides on treatment and reports it.","Sous le seuil, le risque reste à son responsable, qui décide du traitement et le suit.")}
 ]});

mod("i31m2").lessons.push(
{id:"i31m2l3",min:12,t:_("Choosing techniques with IEC 31010","Choisir les techniques avec l’IEC 31010"),
 goals:_(["Pick a technique that fits the question and the data","Use structured workshops without bias","Know when quantitative methods are worth it"],["Choisir une technique adaptée à la question et aux données","Animer des ateliers structurés sans biais","Savoir quand les méthodes quantitatives valent la peine"]),
 steps:[
 {k:"vis",v:"deck",h:_("IEC 31010 is ISO 31000’s toolbox","L’IEC 31010 est la boîte à outils de l’ISO 31000"),slides:[
  {l:"icons",h:_("Techniques Cordova uses","Techniques utilisées par Cordova"),items:[
   {ic:"search",h:_("FMEA","AMDEC"),p:_("Failure modes of the paint line, ranked by severity, occurrence and detection.","Modes de défaillance de la ligne de peinture, classés par gravité, occurrence et détection.")},
   {ic:"target",h:_("Bowtie","Nœud papillon"),p:_("Causes, preventive barriers, event, recovery barriers, consequences.","Causes, barrières de prévention, événement, barrières de protection, conséquences.")},
   {ic:"globe",h:_("Scenario analysis","Analyse de scénarios"),p:_("Climate and market futures with deep uncertainty.","Futurs climatiques et de marché à forte incertitude.")},
   {ic:"chart",h:_("Monte Carlo","Monte-Carlo"),p:_("Ranges instead of single numbers when data allows.","Des fourchettes plutôt que des chiffres uniques quand les données le permettent.")}]},
  {l:"big",kick:_("Biases to manage","Biais à gérer"),big:_("Group workshops drift toward the loudest voice, recent events and optimism. Anonymous scoring before discussion helps.","Les ateliers dérivent vers la voix la plus forte, les événements récents et l’optimisme. Une notation anonyme avant discussion aide."),sub:_("ISO 31000 lists human and cultural factors as a principle for this reason.","L’ISO 31000 fait des facteurs humains et culturels un principe pour cette raison.")}]},
 {k:"num",q:_("FMEA on the paint booth fan: severity 8, occurrence 4, detection 6. What is the risk priority number?","AMDEC sur le ventilateur de la cabine : gravité 8, occurrence 4, détection 6. Quel est l’indice de priorité de risque ?"),a:192,tol:0,unit:_("RPN","IPR"),
  w:_("8 × 4 × 6 = 192. Many teams also act on any severity of 9 or 10 regardless of the RPN.","8 × 4 × 6 = 192. Beaucoup d’équipes agissent aussi sur toute gravité de 9 ou 10, quel que soit l’IPR.")},
 {k:"match",q:_("Match each question to a suitable technique.","Associez chaque question à une technique adaptée."),
  pairs:_([["How could the paint line fail, and which failures matter most?","FMEA"],["What barriers stop a solvent fire and limit its damage?","Bowtie"],["How could a 2 °C or 4 °C world change demand?","Scenario analysis"],["What range of annual losses could steel outages cause?","Monte Carlo"]],[["Comment la ligne de peinture peut-elle défaillir, et quelles défaillances comptent ?","AMDEC"],["Quelles barrières empêchent un feu de solvant et limitent ses dégâts ?","Nœud papillon"],["Comment un monde à 2 °C ou 4 °C changerait-il la demande ?","Analyse de scénarios"],["Quelle fourchette de pertes annuelles les ruptures d’acier pourraient-elles causer ?","Monte-Carlo"]])}
 ]},
{id:"i31m2l4",min:12,t:_("Quantifying a risk with scenarios","Quantifier un risque par scénarios"),
 goals:_(["Build a few loss scenarios with probabilities","Calculate expected annual loss","Compare treatment cost with risk reduction"],["Construire quelques scénarios de perte avec probabilités","Calculer la perte annuelle attendue","Comparer le coût du traitement à la réduction du risque"]),
 steps:[
 {k:"vis",v:"deck",h:_("Beyond one number","Au-delà d’un seul chiffre"),slides:[
  {l:"bars",h:_("Steel supply disruption scenarios","Scénarios de rupture d’approvisionnement en acier"),rows:[
   {lab:_("One-week outage: 10% a year, cost 300 thousand","Arrêt d’une semaine : 10 % par an, coût 300 milliers"),v:30,val:_("30","30")},
   {lab:_("One-month outage: 3% a year, cost 1,200 thousand","Arrêt d’un mois : 3 % par an, coût 1 200 milliers"),v:36,val:_("36","36")}],
   note:_("Bars show expected loss per scenario, in thousands per year.","Les barres montrent la perte attendue par scénario, en milliers par an.")},
  {l:"sim",h:_("Second source decision","Décision de second fournisseur"),intro:_("Expected loss = Σ probability × cost. Net benefit = loss avoided − cost of treatment.","Perte attendue = Σ probabilité × coût. Bénéfice net = perte évitée − coût du traitement."),
   inputs:[{k:"r",lab:_("Share of loss avoided by a second mill (%)","Part de la perte évitée par une seconde aciérie (%)"),min:0,max:100,step:5,v:80},{k:"c",lab:_("Yearly cost of second source (thousand)","Coût annuel du second fournisseur (milliers)"),min:0,max:120,step:5,v:45}],
   outs:[{lab:_("Loss avoided","Perte évitée"),f:"66*r/100",d:1,max:70},{lab:_("Net benefit","Bénéfice net"),f:"66*r/100-c",d:1,max:70}],
   note:_("Total expected loss is 66 thousand a year before treatment.","La perte attendue totale est de 66 milliers par an avant traitement.")}]},
 {k:"num",q:_("What is the total expected annual loss from the two scenarios, in thousands?","Quelle est la perte annuelle attendue totale des deux scénarios, en milliers ?"),a:66,tol:0,unit:_("thousand","milliers"),
  w:_("0.10 × 300 + 0.03 × 1,200 = 30 + 36 = 66 thousand.","0,10 × 300 + 0,03 × 1 200 = 30 + 36 = 66 milliers.")},
 {k:"num",q:_("A second mill avoids 80% of the loss and costs 45 thousand a year. What is the net benefit?","Une seconde aciérie évite 80 % de la perte et coûte 45 milliers par an. Quel est le bénéfice net ?"),a:7.8,tol:0.05,unit:_("thousand","milliers"),
  w:_("66 × 0.8 = 52.8; 52.8 − 45 = 7.8 thousand a year, before counting the customer’s view of a single source.","66 × 0,8 = 52,8 ; 52,8 − 45 = 7,8 milliers par an, sans compter le regard du client sur une source unique.")},
 {k:"mcq",q:_("The one-month outage drives more expected loss than the one-week outage, though it is rarer. What does that show?","L’arrêt d’un mois pèse plus en perte attendue que celui d’une semaine, bien que plus rare. Qu’est-ce que cela montre ?"),
  o:_(["Rare, severe events can dominate the risk","Frequent events always matter most","The data must be wrong","Rare events can be ignored"],["Les événements rares et graves peuvent dominer le risque","Les événements fréquents comptent toujours le plus","Les données sont forcément fausses","Les événements rares peuvent être ignorés"]),a:0,
  w:_("This is why heat maps can mislead: low-likelihood, high-consequence risks deserve attention.","C’est pourquoi les cartes de chaleur peuvent tromper : les risques peu probables mais graves méritent l’attention.")}
 ]});

mod("i31m3").lessons.splice(1,0,
{id:"i31m3l1b",min:12,t:_("Integrating risk into the ISO systems and strategy","Intégrer le risque aux systèmes ISO et à la stratégie"),
 goals:_(["Merge the three ISO risk registers into one approach","Link risks to strategic objectives","Keep standard-specific requirements visible"],["Fusionner les trois registres ISO en une seule approche","Relier les risques aux objectifs stratégiques","Garder visibles les exigences propres à chaque norme"]),
 steps:[
 {k:"vis",v:"deck",h:_("One approach, several standards","Une approche, plusieurs normes"),slides:[
  {l:"flow",h:_("Cordova’s integration","L’intégration chez Cordova"),steps:[
   {h:_("Common criteria","Critères communs"),p:_("One scale for likelihood and consequence across quality, environment and safety.","Une échelle de probabilité et de conséquence pour qualité, environnement et sécurité.")},
   {h:_("One register","Un registre"),p:_("Each risk tagged to ISO 9001, 14001, 45001 or strategy.","Chaque risque étiqueté ISO 9001, 14001, 45001 ou stratégie.")},
   {h:_("Specific methods kept","Méthodes spécifiques conservées"),p:_("Aspects scoring and OH&S hazard assessment keep their own rules where required.","La cotation des aspects et l’évaluation des dangers SST gardent leurs règles quand elles sont exigées.")},
   {h:_("One report","Un rapport"),p:_("Top risks to objectives, whatever their source.","Les principaux risques pour les objectifs, quelle que soit leur origine.")}]}]},
 {k:"num",q:_("The three registers held 214 lines. After merging duplicates, 158 remain. How many were duplicates?","Les trois registres comptaient 214 lignes. Après fusion des doublons, il en reste 158. Combien étaient des doublons ?"),a:56,tol:0,unit:_("lines","lignes"),
  w:_("214 − 158 = 56, for example water rationing listed in both quality and environment.","214 − 158 = 56, par exemple le rationnement de l’eau listé en qualité et en environnement.")},
 {k:"mcq",q:_("Can Cordova drop its ISO 45001 hazard assessment now that it has one ISO 31000 register?","Cordova peut-elle abandonner son évaluation des dangers ISO 45001 maintenant qu’elle a un registre ISO 31000 ?"),
  o:_(["No: ISO 45001 requirements still apply","Yes: one register replaces all methods","Yes, if the board agrees","Only for office staff"],["Non : les exigences de l’ISO 45001 s’appliquent toujours","Oui : un registre remplace toutes les méthodes","Oui, si le conseil approuve","Seulement pour le personnel de bureau"]),a:0,
  w:_("ISO 31000 provides the overall approach. Certifiable standards keep their specific requirements, which feed the common register.","L’ISO 31000 fournit l’approche d’ensemble. Les normes certifiables gardent leurs exigences propres, qui alimentent le registre commun.")}
 ]},
{id:"i31m3l1c",min:11,t:_("ISO 31000, COSO ERM and the three lines","ISO 31000, COSO ERM et les trois lignes"),
 goals:_(["Compare ISO 31000 with COSO ERM","Place roles in the three lines model","Explain the board’s oversight role"],["Comparer l’ISO 31000 et COSO ERM","Placer les rôles dans le modèle des trois lignes","Expliquer le rôle de supervision du conseil"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two frameworks, one aim","Deux référentiels, un même but"),slides:[
  {l:"compare",neutral:true,h:_("ISO 31000 and COSO ERM","ISO 31000 et COSO ERM"),
   left:{h:_("ISO 31000:2018","ISO 31000:2018"),items:_(["Short, principles-based guidelines","Any organization, any risk"],["Lignes directrices courtes, fondées sur des principes","Toute organisation, tout risque"])},
   right:{h:_("COSO ERM 2017","COSO ERM 2017"),items:_(["Five components and twenty principles linked to strategy and performance","Common in listed companies and audit"],["Cinq composantes et vingt principes liés à la stratégie et à la performance","Répandu dans les sociétés cotées et l’audit"])}},
  {l:"flow",h:_("The three lines model","Le modèle des trois lignes"),steps:[
   {h:_("First line","Première ligne"),p:_("Managers who own and manage risks: production, purchasing.","Les managers qui portent et gèrent les risques : production, achats.")},
   {h:_("Second line","Deuxième ligne"),p:_("Risk, compliance and HSE functions that support and challenge.","Fonctions risques, conformité et HSE qui appuient et challengent.")},
   {h:_("Third line","Troisième ligne"),p:_("Internal audit, giving independent assurance.","L’audit interne, qui apporte une assurance indépendante.")},
   {h:_("Governing body","Organe de gouvernance"),p:_("Oversees and is accountable to stakeholders.","Supervise et rend des comptes aux parties prenantes.")}]}]},
 {k:"sort",q:_("Which line?","Quelle ligne ?"),cats:_(["First line","Second line","Third line"],["Première ligne","Deuxième ligne","Troisième ligne"]),
  items:[[_("Production manager owning the water rationing risk","Directeur de production porteur du risque eau"),0],[_("Risk coordinator who runs the register","Coordinateur risques qui tient le registre"),1],[_("Internal auditor testing the framework","Auditeur interne qui teste le dispositif"),2],[_("Purchasing manager negotiating a second mill","Responsable achats qui négocie une seconde aciérie"),0]]},
 {k:"mcq",q:_("Cordova’s parent uses COSO ERM. Must Cordova abandon ISO 31000?","La maison mère de Cordova utilise COSO ERM. Cordova doit-elle abandonner l’ISO 31000 ?"),
  o:_(["No: they are compatible and can be mapped","Yes: only one framework is allowed","Yes, COSO replaces all ISO standards","No, but reports cannot be shared"],["Non : ils sont compatibles et se croisent","Oui : un seul référentiel est permis","Oui, COSO remplace toutes les normes ISO","Non, mais les rapports ne peuvent être partagés"]),a:0,
  w:_("Both rest on similar ideas. Cordova can keep ISO 31000 and map its outputs to the parent’s COSO components.","Les deux reposent sur des idées proches. Cordova peut garder l’ISO 31000 et faire correspondre ses résultats aux composantes COSO du groupe.")}
 ]});

mod("i31m3").lessons.push(
{id:"i31m3l3",min:12,t:_("Reviewing the framework and measuring maturity","Revoir le dispositif et mesurer la maturité"),
 goals:_(["Evaluate the framework against its purpose","Score maturity on a few dimensions","Plan improvements for next year"],["Évaluer le dispositif au regard de sa finalité","Noter la maturité sur quelques dimensions","Planifier les améliorations de l’an prochain"]),
 steps:[
 {k:"vis",v:"deck",h:_("Is risk management helping decisions?","Le management du risque aide-t-il les décisions ?"),slides:[
  {l:"bars",h:_("Cordova’s maturity scores (1–5)","Scores de maturité de Cordova (1–5)"),rows:[
   {lab:_("Leadership and appetite","Leadership et appétence"),v:3,val:_("3","3")},
   {lab:_("Integration in decisions","Intégration aux décisions"),v:2,val:_("2","2")},
   {lab:_("Process and techniques","Processus et techniques"),v:4,val:_("4","4")},
   {lab:_("Reporting and indicators","Rapports et indicateurs"),v:3,val:_("3","3")},
   {lab:_("Culture and learning","Culture et apprentissage"),v:2,val:_("2","2")}]},
  {l:"big",kick:_("The best evidence","La meilleure preuve"),big:_("Decisions that changed because of risk information: the second mill, the reservoir indicator, the heat plan for the paint shop.","Des décisions qui ont changé grâce à l’information sur les risques : la seconde aciérie, l’indicateur du réservoir, le plan canicule de la peinture."),sub:_("A thicker register is not evidence of better risk management.","Un registre plus épais ne prouve pas un meilleur management du risque.")}]},
 {k:"num",q:_("What is Cordova’s average maturity score?","Quel est le score moyen de maturité de Cordova ?"),a:2.8,tol:0.01,unit:_("/5","/5"),
  w:_("(3 + 2 + 4 + 3 + 2) ÷ 5 = 2.8. Integration and culture are the weakest and drive next year’s plan.","(3 + 2 + 4 + 3 + 2) ÷ 5 = 2,8. Intégration et culture sont les plus faibles et orientent le plan de l’an prochain.")},
 {k:"mcq",q:_("What is the strongest sign that the framework works?","Quel est le signe le plus fort que le dispositif fonctionne ?"),
  o:_(["Risk information changed real decisions","The register grew from 214 to 300 lines","Every manager attended a workshop","The report has more colours"],["L’information sur les risques a changé de vraies décisions","Le registre est passé de 214 à 300 lignes","Chaque manager a suivi un atelier","Le rapport a plus de couleurs"]),a:0,
  w:_("ISO 31000 asks whether the framework supports achieving objectives; changed decisions are the evidence.","L’ISO 31000 demande si le dispositif aide à atteindre les objectifs ; les décisions modifiées en sont la preuve.")}
 ]});

C.d=_("ISO 31000 implemented and integrated in one Mexican manufacturer: risk as the effect of uncertainty on objectives, the eight principles, the framework and ownership, appetite and criteria, the risk process, IEC 31010 techniques including FMEA and bowtie, quantified scenarios and expected loss, treatment and indicators, climate and emerging risks, integration with ISO 9001, 14001 and 45001 and with strategy, COSO ERM and the three lines model, board reporting and a maturity review. ISO 31000 is guidance and is not certifiable.","L’ISO 31000 mise en œuvre et intégrée chez un fabricant mexicain : le risque comme effet de l’incertitude sur les objectifs, les huit principes, le cadre et la responsabilité, appétence et critères, le processus, les techniques de l’IEC 31010 dont l’AMDEC et le nœud papillon, scénarios chiffrés et perte attendue, traitement et indicateurs, risques climatiques et émergents, intégration avec l’ISO 9001, 14001 et 45001 et avec la stratégie, COSO ERM et les trois lignes, rapport au conseil et revue de maturité. L’ISO 31000 est un guide et n’est pas certifiable.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i31; if(X) X.push(
{q:_("The purpose of risk management under ISO 31000 is…","La finalité du management du risque selon l’ISO 31000 est…"),o:_(["Creating and protecting value","Avoiding every possible risk","Passing external audits","Buying enough insurance"],["Créer et préserver la valeur","Éviter tout risque","Réussir les audits","Acheter des assurances"]),a:0,w:_("At the centre of the principles.","Au centre des principes.")},
{q:_("Updating risks only once a year weakens the principle…","Mettre à jour les risques une fois par an affaiblit le principe…"),o:_(["Dynamic","Inclusive","Customized","Structured"],["Dynamique","Inclusif","Adapté","Structuré"]),a:0,w:_("Respond to change when it happens.","Réagir au changement quand il survient.")},
{q:_("Risk appetite should be set…","L’appétence au risque doit être fixée…"),o:_(["By objective, by the board","Once for all risks, by auditors","By each operator","By insurers"],["Par objectif, par le conseil","Une fois pour tous, par les auditeurs","Par chaque opérateur","Par les assureurs"]),a:0,w:_("Then turned into criteria.","Puis traduite en critères.")},
{q:_("Which standard lists risk assessment techniques?","Quelle norme liste les techniques d’appréciation du risque ?"),o:_(["IEC 31010","ISO 9001","ISO 19011","ISO 14064"],["IEC 31010","ISO 9001","ISO 19011","ISO 14064"]),a:0,w:_("ISO 31000’s companion.","Le compagnon de l’ISO 31000.")},
{q:_("An FMEA risk priority number is…","L’indice de priorité de risque d’une AMDEC est…"),o:_(["Severity × occurrence × detection","Cost × time to repair","Likelihood + impact score","Severity on its own"],["Gravité × occurrence × détection","Coût × délai de réparation","Probabilité + score d’impact","La gravité prise seule"]),a:0,w:_("Often with a severity override.","Souvent avec une priorité à la gravité.")},
{q:_("10% × 300 plus 3% × 1,200 gives an expected loss of…","10 % × 300 plus 3 % × 1 200 donnent une perte attendue de…"),o:_(["66","1,500","330","36"],["66","1 500","330","36"]),a:0,w:_("30 + 36.","30 + 36.")},
{q:_("A bowtie shows…","Un nœud papillon montre…"),o:_(["Causes, barriers and consequences","Only the costs involved","Only the risk owners","A timeline of past events"],["Causes, barrières et conséquences","Seulement les coûts","Seulement les responsables","Une chronologie"]),a:0,w:_("Around one event.","Autour d’un événement.")},
{q:_("Internal audit sits in…","L’audit interne se situe en…"),o:_(["The third line","The first line","The second line","No line"],["Troisième ligne","Première ligne","Deuxième ligne","Aucune ligne"]),a:0,w:_("Independent assurance.","Assurance indépendante.")},
{q:_("Merging risk registers means certifiable standards’ specific requirements…","Fusionner les registres signifie que les exigences propres aux normes certifiables…"),o:_(["Still apply","Disappear","Become optional","Move to insurers"],["S’appliquent toujours","Disparaissent","Deviennent facultatives","Passent aux assureurs"]),a:0,w:_("They feed the common register.","Elles alimentent le registre commun.")},
{q:_("The best evidence the framework works is…","La meilleure preuve que le dispositif fonctionne est…"),o:_(["Decisions that changed","A longer register","More workshops","A new logo"],["Des décisions qui ont changé","Un registre plus long","Plus d’ateliers","Un nouveau logo"]),a:0,w:_("Risk information in use.","L’information sur les risques utilisée.")}
);
})();
