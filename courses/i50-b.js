/* ISO 50001 course, extension (Dec 2026): scope and energy team, SEU Pareto, regression and normalization,
   policy, objectives and action plans, support and documents, internal audit and corrective action,
   ISO 50003 improvement evidence and an audit simulation. Loaded after i50.js. Requirements are paraphrased. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i50; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i50m1").lessons.unshift(
{id:"i50m1l0",min:11,t:_("Scope, boundaries and the energy management team (4 and 5)","Domaine, périmètres et équipe de management de l’énergie (4 et 5)"),
 goals:_(["Define the scope and boundaries of the EnMS","Set out what top management must do","Form an energy management team with authority"],["Définir le domaine et les périmètres du SMÉ","Préciser ce que doit faire la direction","Constituer une équipe énergie dotée d’autorité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Decide what is in before you measure","Décider ce qui est inclus avant de mesurer"),slides:[
  {l:"compare",neutral:true,h:_("Scope and boundaries","Domaine et périmètres"),
   left:{h:_("Scope","Domaine"),items:_(["The activities, facilities and decisions covered","Machining, painting, compressed air, buildings at Monterrey"],["Les activités, installations et décisions couvertes","Usinage, peinture, air comprimé, bâtiments de Monterrey"])},
   right:{h:_("Boundaries","Périmètres"),items:_(["The physical or site limits","The Monterrey site fence and its meters, including the warehouse"],["Les limites physiques ou de site","La clôture du site de Monterrey et ses compteurs, entrepôt compris"])}},
  {l:"icons",h:_("Top management and the team","La direction et l’équipe"),items:[
   {ic:"target",h:_("Top management","Direction"),p:_("Approves the energy policy, ensures EnPIs fit the organization, provides resources, forms the team.","Approuve la politique énergétique, s’assure que les IPÉ sont adaptés, fournit les ressources, constitue l’équipe.")},
   {ic:"mega",h:_("Energy management team","Équipe de management de l’énergie"),p:_("Maintenance, production, purchasing and finance, with authority to make improvements happen.","Maintenance, production, achats et finance, avec l’autorité pour faire aboutir les améliorations.")},
   {ic:"check",h:_("Clear roles","Rôles clairs"),p:_("Who reports energy performance to top management, and how often.","Qui rend compte de la performance énergétique à la direction, et à quelle fréquence.")}]},
  {l:"big",kick:_("A trap","Un piège"),big:_("Excluding the compressor house from the boundary would hide the biggest waste on site. Boundaries cannot be drawn to exclude significant energy uses that the organization controls.","Exclure la salle des compresseurs du périmètre cacherait le plus gros gaspillage du site. On ne peut pas tracer les périmètres pour écarter des usages énergétiques significatifs maîtrisés."),sub:_("Scope and boundaries are documented information.","Domaine et périmètres sont des informations documentées.")}]},
 {k:"multi",q:_("Who should sit on Cordova’s energy management team? Select all that apply.","Qui doit faire partie de l’équipe énergie de Cordova ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Héctor, maintenance manager","A production supervisor","Raúl, purchasing manager","A summer intern with no authority"],["Héctor, responsable maintenance","Un chef de production","Raúl, responsable achats","Un stagiaire d’été sans autorité"]),a:[0,1,2],
  w:_("The team needs the people who control significant energy uses and purchasing, with authority to act.","L’équipe réunit les personnes qui maîtrisent les usages significatifs et les achats, avec l’autorité pour agir.")},
 {k:"mcq",q:_("Diego suggests leaving the warehouse out of the boundary because it is “only lighting”. What should decide?","Diego propose d’exclure l’entrepôt du périmètre car « ce n’est que de l’éclairage ». Qu’est-ce qui doit trancher ?"),
  o:_(["Its energy use and whether Cordova controls it","Whether the auditor plans to visit it","The age of the warehouse building","The plant manager’s own preference"],["Sa consommation et le contrôle qu’en a Cordova","Si l’auditeur prévoit de le visiter","L’âge du bâtiment de l’entrepôt","La préférence du directeur d’usine"]),a:0,
  w:_("Scope and boundaries reflect what the organization controls. A small use can be in the boundary without being significant.","Domaine et périmètres reflètent ce que l’organisation maîtrise. Un petit usage peut être dans le périmètre sans être significatif.")}
 ]});

mod("i50m1").lessons.push(
{id:"i50m1l3",min:12,t:_("Finding significant energy uses with a Pareto (6.3)","Trouver les usages énergétiques significatifs par un Pareto (6.3)"),
 goals:_(["Break total energy down by use","Apply criteria to choose SEUs","Name the people whose work affects each SEU"],["Décomposer l’énergie totale par usage","Appliquer des critères pour choisir les UÉS","Nommer les personnes dont le travail influe sur chaque UÉS"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where 9.6 GWh goes","Où vont 9,6 GWh"),slides:[
  {l:"bars",h:_("Cordova’s annual energy use (MWh)","Consommation annuelle de Cordova (MWh)"),rows:[
   {lab:_("Paint curing ovens (gas)","Fours de cuisson peinture (gaz)"),v:3600,val:_("3,600","3 600")},
   {lab:_("Compressed air","Air comprimé"),v:2300,val:_("2,300","2 300")},
   {lab:_("Presses and machining motors","Presses et moteurs d’usinage"),v:1900,val:_("1,900","1 900")},
   {lab:_("Building cooling","Climatisation"),v:1000,val:_("1,000","1 000")},
   {lab:_("Lighting","Éclairage"),v:500,val:_("500","500")},
   {lab:_("Offices and other","Bureaux et autres"),v:300,val:_("300","300")}]},
  {l:"icons",h:_("Criteria Cordova uses","Critères retenus par Cordova"),items:[
   {ic:"chart",h:_("Share of consumption","Part de la consommation"),p:_("Top uses that together reach about 80%.","Les principaux usages qui atteignent ensemble environ 80 %.")},
   {ic:"target",h:_("Improvement potential","Potentiel d’amélioration"),p:_("Even a smaller use with large waste, such as leaks.","Même un usage plus faible avec un gros gaspillage, comme les fuites.")},
   {ic:"mega",h:_("People","Personnes"),p:_("Operators and technicians whose actions change the SEU’s performance.","Opérateurs et techniciens dont les actions modifient la performance de l’UÉS.")}]}]},
 {k:"num",q:_("What is Cordova’s total energy use in MWh?","Quelle est la consommation totale de Cordova en MWh ?"),a:9600,tol:0,unit:_("MWh","MWh"),
  w:_("3,600 + 2,300 + 1,900 + 1,000 + 500 + 300 = 9,600 MWh.","3 600 + 2 300 + 1 900 + 1 000 + 500 + 300 = 9 600 MWh.")},
 {k:"num",q:_("What share do the top three uses represent?","Quelle part représentent les trois premiers usages ?"),a:81.3,tol:0.1,unit:_("%","%"),
  w:_("(3,600 + 2,300 + 1,900) ÷ 9,600 = 81.3%. These are Cordova’s SEUs.","(3 600 + 2 300 + 1 900) ÷ 9 600 = 81,3 %. Ce sont les UÉS de Cordova.")},
 {k:"mcq",q:_("Building cooling is 10% of use but runs 24 hours a day in empty offices on weekends. Can it be an SEU?","La climatisation pèse 10 % mais tourne 24 h sur 24 dans des bureaux vides le week-end. Peut-elle être une UÉS ?"),
  o:_(["Yes, if its improvement potential is high","No, only uses above 20% count","No, buildings are never SEUs","Only if the auditor agrees"],["Oui, si son potentiel d’amélioration est élevé","Non, seuls les usages au-delà de 20 % comptent","Non, les bâtiments ne sont jamais des UÉS","Seulement si l’auditeur est d’accord"]),a:0,
  w:_("SEUs are chosen on criteria the organization sets: substantial consumption or considerable potential for improvement.","Les UÉS sont choisis selon des critères fixés par l’organisation : consommation importante ou potentiel d’amélioration considérable.")}
 ]},
{id:"i50m1l4",min:13,t:_("Relevant variables and regression (ISO 50006)","Variables pertinentes et régression (ISO 50006)"),
 goals:_(["Model energy use against a relevant variable","Use the model to normalize performance","Judge whether a model is good enough"],["Modéliser la consommation selon une variable pertinente","Utiliser le modèle pour normaliser la performance","Juger si un modèle est assez bon"]),
 steps:[
 {k:"vis",v:"deck",h:_("Compare like with like","Comparer ce qui est comparable"),slides:[
  {l:"sim",h:_("Cooling model","Modèle de climatisation"),intro:_("Expected kWh = 40,000 + 520 × cooling degree days. Saving = expected − actual.","kWh attendus = 40 000 + 520 × degrés-jours de climatisation. Économie = attendu − réel."),
   inputs:[{k:"d",lab:_("Cooling degree days this month","Degrés-jours de climatisation ce mois"),min:0,max:400,step:5,v:300},{k:"a",lab:_("Actual kWh","kWh réels"),min:50000,max:250000,step:1000,v:180000}],
   outs:[{lab:_("Expected kWh","kWh attendus"),f:"40000+520*d",d:0,max:260000},{lab:_("Normalized saving","Économie normalisée"),f:"40000+520*d-a",d:0,unit:_("kWh","kWh"),max:60000}],
   note:_("A hot month raises use without any loss of efficiency. The model separates weather from performance.","Un mois chaud augmente la consommation sans perte d’efficacité. Le modèle sépare la météo de la performance.")},
  {l:"icons",h:_("Is the model good enough?","Le modèle est-il assez bon ?"),items:[
   {ic:"chart",h:_("Fit","Ajustement"),p:_("R² shows how much of the variation the variable explains; a common rule of thumb is above 0.75.","Le R² indique la part de variation expliquée ; un repère courant est au-delà de 0,75.")},
   {ic:"search",h:_("Logic","Logique"),p:_("The variable must physically drive energy use.","La variable doit physiquement déterminer la consommation.")},
   {ic:"clock",h:_("Data period","Période de données"),p:_("At least a full operating cycle, often 12 months.","Au moins un cycle complet d’activité, souvent 12 mois.")}]}]},
 {k:"num",q:_("This month had 300 cooling degree days and cooling used 180,000 kWh. Using the model, what is the normalized saving?","Ce mois a compté 300 degrés-jours et la climatisation a consommé 180 000 kWh. Avec le modèle, quelle est l’économie normalisée ?"),a:16000,tol:1,unit:_("kWh","kWh"),
  w:_("Expected 40,000 + 520 × 300 = 196,000 kWh. Saving 196,000 − 180,000 = 16,000 kWh.","Attendu 40 000 + 520 × 300 = 196 000 kWh. Économie 196 000 − 180 000 = 16 000 kWh.")},
 {k:"mcq",q:_("A regression of compressed air against parts produced gives R² = 0.31. What does that suggest?","Une régression de l’air comprimé sur les pièces produites donne R² = 0,31. Qu’est-ce que cela suggère ?"),
  o:_(["Parts do not explain air use well","The compressors are efficient","The data is perfect","Air use is fixed by law"],["Les pièces expliquent mal la consommation d’air","Les compresseurs sont efficaces","Les données sont parfaites","La consommation d’air est fixée par la loi"]),a:0,
  w:_("Leaks run whether or not parts are made. Production hours, including idle time, may be the better variable.","Les fuites tournent qu’il y ait production ou non. Les heures de fonctionnement, temps mort compris, sont peut-être une meilleure variable.")}
 ]});

/* New module: policy, objectives and support */
const pol={id:"i50m4",t:_("Policy, objectives and support","Politique, objectifs et support"),lessons:[
{id:"i50m4l1",min:12,t:_("Energy policy, objectives, targets and action plans (5.2 and 6.2)","Politique énergétique, objectifs, cibles et plans d’action (5.2 et 6.2)"),
 goals:_(["Write an energy policy with the required commitments","Set objectives and energy targets","Plan actions with a method to verify results"],["Rédiger une politique énergétique avec les engagements exigés","Fixer objectifs et cibles énergétiques","Planifier des actions avec une méthode de vérification des résultats"]),
 steps:[
 {k:"vis",v:"deck",h:_("From commitment to kilowatt-hours","De l’engagement aux kilowattheures"),slides:[
  {l:"icons",h:_("The energy policy commits to…","La politique énergétique s’engage à…"),items:[
   {ic:"chart",h:_("Continual improvement","Amélioration continue"),p:_("Of energy performance and of the EnMS.","De la performance énergétique et du SMÉ.")},
   {ic:"coin",h:_("Information and resources","Informations et ressources"),p:_("Making them available to meet objectives and targets.","Les rendre disponibles pour atteindre objectifs et cibles.")},
   {ic:"doc",h:_("Legal requirements","Exigences légales"),p:_("Meeting applicable legal and other requirements on energy.","Respecter les exigences légales et autres applicables à l’énergie.")},
   {ic:"factory",h:_("Purchasing and design","Achats et conception"),p:_("Supporting energy-efficient products, services and design.","Soutenir des produits, services et conceptions efficaces en énergie.")}]},
  {l:"flow",h:_("An action plan line","Une ligne de plan d’action"),steps:[
   {h:_("Target","Cible"),p:_("Cut compressed air kWh per production hour by 20% by December 2027.","Réduire de 20 % les kWh d’air comprimé par heure de production d’ici décembre 2027.")},
   {h:_("Actions","Actions"),p:_("Monthly leak survey, pressure down to 6.5 bar, variable-speed compressor.","Recherche de fuites mensuelle, pression ramenée à 6,5 bar, compresseur à vitesse variable.")},
   {h:_("Who, when, resources","Qui, quand, ressources"),p:_("Héctor; quarterly milestones; budget approved.","Héctor ; jalons trimestriels ; budget approuvé.")},
   {h:_("Verification","Vérification"),p:_("Method to verify energy performance improvement, using the EnPI and baseline.","Méthode de vérification de l’amélioration, à partir de l’IPÉ et de la situation de référence.")}]}]},
 {k:"num",q:_("Compressed air uses 420 kWh per production hour today. What is the target after a 20% cut?","L’air comprimé consomme 420 kWh par heure de production aujourd’hui. Quelle est la cible après une baisse de 20 % ?"),a:336,tol:0,unit:_("kWh/h","kWh/h"),
  w:_("420 × 0.8 = 336 kWh per production hour.","420 × 0,8 = 336 kWh par heure de production.")},
 {k:"mcq",q:_("Which action plan element does ISO 50001 add compared with other standards?","Quel élément du plan d’action l’ISO 50001 ajoute-t-elle par rapport aux autres normes ?"),
  o:_(["How energy improvement will be verified","Who is responsible for it","The date it must be completed","The resources it will need"],["Comment l’amélioration énergétique sera vérifiée","Le responsable de l’action","La date d’achèvement prévue","Les ressources nécessaires à l’action"]),a:0,
  w:_("Action plans include the method for verifying the improvement in energy performance, not only completion of the task.","Les plans d’action comprennent la méthode de vérification de l’amélioration de la performance énergétique, pas seulement l’achèvement de la tâche.")}
 ]},
{id:"i50m4l2",min:11,t:_("Competence, awareness, communication and documents (7)","Compétences, sensibilisation, communication et documents (7)"),
 goals:_(["Make people working on SEUs competent","Let anyone suggest energy improvements","Keep the documented information ISO 50001 requires"],["Rendre compétentes les personnes qui interviennent sur les UÉS","Permettre à chacun de proposer des améliorations","Tenir les informations documentées exigées par l’ISO 50001"]),
 steps:[
 {k:"vis",v:"deck",h:_("People drive SEU performance","Les personnes font la performance des UÉS"),slides:[
  {l:"icons",h:_("Energy-specific documented information","Informations documentées propres à l’énergie"),items:[
   {ic:"doc",h:_("Energy review","Revue énergétique"),p:_("Methods, criteria and results.","Méthodes, critères et résultats.")},
   {ic:"chart",h:_("EnPIs and baseline","IPÉ et situation de référence"),p:_("How EnPIs are determined; baseline data and revisions.","Méthode de détermination des IPÉ ; données et révisions de la situation de référence.")},
   {ic:"search",h:_("Data collection plan","Plan de collecte des données"),p:_("What is measured, how, how often; kept as a record.","Ce qui est mesuré, comment, à quelle fréquence ; conservé comme enregistrement.")},
   {ic:"check",h:_("Results","Résultats"),p:_("Monitoring, verification of improvement, audits, management review.","Surveillance, vérification de l’amélioration, audits, revue de direction.")}]},
  {l:"big",kick:_("Suggestions count","Les suggestions comptent"),big:_("ISO 50001 asks that people doing work under the organization’s control can comment on or suggest improvements to the EnMS and energy performance.","L’ISO 50001 demande que les personnes travaillant sous le contrôle de l’organisation puissent commenter le SMÉ ou suggérer des améliorations."),sub:_("The weekend air leaks at Cordova were first noticed by a security guard.","Les fuites d’air du week-end chez Cordova ont d’abord été remarquées par un agent de sécurité.")}]},
 {k:"sort",q:_("Required documented information or the organization’s choice?","Information documentée exigée ou au choix de l’organisation ?"),cats:_(["Required","Organization’s choice"],["Exigée","Au choix de l’organisation"]),
  items:[[_("Energy baseline and its revisions","Situation de référence et ses révisions"),0],[_("A glossy energy brochure","Une brochure énergie en couleur"),1],[_("Data collection plan","Plan de collecte des données"),0],[_("Methods and criteria of the energy review","Méthodes et critères de la revue énergétique"),0]]},
 {k:"mcq",q:_("New oven operators were never told that standby mode saves 15% of gas. Which clause is weakest?","Les nouveaux opérateurs four n’ont jamais appris que le mode veille économise 15 % de gaz. Quelle clause est la plus faible ?"),
  o:_(["Competence and awareness for SEU operators","Wording of the energy policy","Scope and boundaries of the EnMS","The annual management review"],["Compétences et sensibilisation des opérateurs d’UÉS","Formulation de la politique énergétique","Domaine et périmètres","Revue de direction"]),a:0,
  w:_("People whose work affects SEUs must be competent and aware of how their actions affect energy performance.","Les personnes dont le travail influe sur les UÉS doivent être compétentes et conscientes de l’effet de leurs actions sur la performance énergétique.")}
 ]}
]};
const i1=C.modules.findIndex(m=>m.id==="i50m1"); C.modules.splice(i1+1,0,pol);

mod("i50m3").lessons.splice(1,0,
{id:"i50m3l1b",min:12,t:_("Internal audit and corrective action for energy (9.2 and 10)","Audit interne et action corrective pour l’énergie (9.2 et 10)"),
 goals:_(["Audit whether the EnMS improves energy performance","Write energy findings with evidence","Correct and prevent recurrence"],["Auditer si le SMÉ améliore la performance énergétique","Rédiger des constats énergie avec preuves","Corriger et prévenir la récidive"]),
 steps:[
 {k:"vis",v:"deck",h:_("Audit the kilowatt-hours, not just the paperwork","Auditer les kilowattheures, pas seulement les papiers"),slides:[
  {l:"flow",h:_("What an energy audit checks","Ce que vérifie un audit énergie"),steps:[
   {h:_("Conformity","Conformité"),p:_("Requirements of ISO 50001 and Cordova’s own rules.","Exigences de l’ISO 50001 et règles propres de Cordova.")},
   {h:_("Effectiveness","Efficacité"),p:_("Whether the EnMS improves energy performance.","Si le SMÉ améliore la performance énergétique.")},
   {h:_("Objectives","Objectifs"),p:_("Whether objectives and targets are being met.","Si objectifs et cibles sont atteints.")}]},
  {l:"compare",neutral:true,h:_("The standby rule","La règle de mise en veille"),
   left:{h:_("Correction","Correction"),items:_(["Switch the ovens to standby today and retrain the shift"],["Mettre les fours en veille aujourd’hui et reformer l’équipe"])},
   right:{h:_("Corrective action","Action corrective"),items:_(["Root cause: the line controller never triggers standby automatically","Program automatic standby after 20 minutes idle"],["Cause racine : l’automate ne déclenche jamais la veille automatiquement","Programmer la veille automatique après 20 minutes d’arrêt"])}}]},
 {k:"num",q:_("Ovens stayed at full temperature for 600 idle hours last quarter. Standby would have saved 90 kWh per idle hour. How much energy was lost?","Les fours sont restés à pleine température pendant 600 heures d’arrêt le trimestre dernier. La veille aurait économisé 90 kWh par heure d’arrêt. Combien d’énergie a été perdue ?"),a:54000,tol:0,unit:_("kWh","kWh"),
  w:_("600 × 90 = 54,000 kWh in one quarter.","600 × 90 = 54 000 kWh en un trimestre.")},
 {k:"fill",q:_("Write the internal audit finding.","Rédigez le constat d’audit interne."),
  text:_("Requirement: clause {0} requires SEUs to be operated according to set criteria. Evidence: oven logs show full temperature during 600 idle hours, against the 20-minute standby rule. Finding: operating criteria for the oven {1} are not applied. Grade: {2}.","Exigence : la clause {0} exige que les UÉS soient exploités selon des critères fixés. Preuve : les relevés des fours montrent la pleine température pendant 600 heures d’arrêt, contre la règle de veille à 20 minutes. Constat : les critères d’exploitation de l’{1} four ne sont pas appliqués. Classement : {2}."),
  bank:_(["8.1","SEU","nonconformity","5.2","office","praise"],["8.1","UÉS","non-conformité","5.2","bureau","félicitation"]),a:[0,1,2],
  w:_("Requirement, evidence, finding, grade.","Exigence, preuve, constat, classement.")}
 ]},
{id:"i50m3l1c",min:12,t:_("Showing improvement for certification (ISO 50003)","Démontrer l’amélioration pour la certification (ISO 50003)"),
 goals:_(["Show energy performance improvement with normalized data","Know why certification bodies insist on it","Present the evidence to the auditor"],["Montrer l’amélioration de la performance énergétique avec des données normalisées","Savoir pourquoi les certificateurs y tiennent","Présenter les preuves à l’auditeur"]),
 steps:[
 {k:"vis",v:"deck",h:_("ISO 50001 is the one standard where results are audited","L’ISO 50001 est la norme où les résultats sont audités"),slides:[
  {l:"big",kick:_("ISO 50003","ISO 50003"),big:_("Certification bodies follow ISO 50003, which requires them to check that energy performance improvement has been demonstrated, including before recertification.","Les organismes de certification suivent l’ISO 50003, qui leur impose de vérifier que l’amélioration de la performance énergétique est démontrée, y compris avant le renouvellement."),sub:_("A perfect paper system with flat or worse normalized performance does not pass.","Un système parfait sur le papier avec une performance normalisée stable ou dégradée ne passe pas.")},
  {l:"bars",h:_("Cordova’s plant EnPI (kWh per normalized part)","IPÉ usine de Cordova (kWh par pièce normalisée)"),rows:[
   {lab:_("Baseline year","Année de référence"),v:3.2,val:_("3.20","3,20")},
   {lab:_("Year 1","Année 1"),v:3.05,val:_("3.05","3,05")},
   {lab:_("Year 2","Année 2"),v:2.88,val:_("2.88","2,88")}]}]},
 {k:"num",q:_("What is the improvement in the plant EnPI from the baseline to year 2?","Quelle est l’amélioration de l’IPÉ usine entre la référence et l’année 2 ?"),a:10,tol:0.1,unit:_("%","%"),
  w:_("(3.20 − 2.88) ÷ 3.20 = 10.0%.","(3,20 − 2,88) ÷ 3,20 = 10,0 %.")},
 {k:"mcq",q:_("Total energy use rose 4% because output rose 18%. Has energy performance improved?","La consommation totale a augmenté de 4 % car la production a crû de 18 %. La performance énergétique s’est-elle améliorée ?"),
  o:_(["Likely yes, once normalized for output","No, because total consumption rose","It cannot be known from these figures","Only if the energy bill also fell"],["Probablement oui, une fois normalisée par la production","Non, car la consommation totale a augmenté","On ne peut pas le savoir avec ces chiffres","Seulement si la facture d’énergie a aussi baissé"]),a:0,
  w:_("Energy performance is judged on normalized EnPIs. Using 4% more energy for 18% more output is an improvement per unit.","La performance énergétique se juge sur des IPÉ normalisés. Consommer 4 % de plus pour produire 18 % de plus est une amélioration par unité.")}
 ]});

mod("i50m3").lessons.push(
{id:"i50m3l3",min:15,t:_("Audit simulation at Cordova","Simulation d’audit chez Cordova"),
 goals:_(["Follow the audit trail from energy review to verified savings","Grade findings","Recommend a certification decision"],["Suivre la piste d’audit de la revue énergétique aux économies vérifiées","Classer les constats","Recommander une décision de certification"]),
 steps:[
 {k:"vis",v:"deck",h:_("You audit compressed air","Vous auditez l’air comprimé"),slides:[
  {l:"flow",h:_("The trail","La piste"),steps:[
   {h:_("Energy review","Revue énergétique"),p:_("Compressed air listed as an SEU with relevant variables.","Air comprimé listé comme UÉS avec ses variables pertinentes.")},
   {h:_("EnPI and baseline","IPÉ et référence"),p:_("kWh per production hour, baseline year documented.","kWh par heure de production, année de référence documentée.")},
   {h:_("Operational control","Maîtrise opérationnelle"),p:_("Leak surveys, pressure setpoint, weekend shutdown.","Recherches de fuites, consigne de pression, arrêt du week-end.")},
   {h:_("Verification","Vérification"),p:_("Metered savings against the normalized baseline.","Économies mesurées par rapport à la référence normalisée.")}]}]},
 {k:"spot",q:_("Your notes. Tap the nonconformities.","Vos notes. Touchez les non-conformités.") ,
  sents:_(["The compressed air EnPI improved 14% against the normalized baseline, with meter data.","The weekend shutdown procedure exists but logs show compressors running on 9 of the last 12 Saturdays.","The leak survey results are recorded monthly with tags and repair dates.","The data collection plan lists a sub-meter that was removed six months ago."],["L’IPÉ air comprimé s’est amélioré de 14 % par rapport à la référence normalisée, données de comptage à l’appui.","La procédure d’arrêt du week-end existe mais les relevés montrent les compresseurs en marche 9 samedis sur les 12 derniers.","Les résultats de recherche de fuites sont enregistrés chaque mois avec étiquettes et dates de réparation.","Le plan de collecte des données cite un sous-compteur retiré il y a six mois."]),a:[1,3],
  w:_("Operating criteria not applied breaches 8.1; an outdated data collection plan breaches 6.6.","Des critères d’exploitation non appliqués enfreignent 8.1 ; un plan de collecte périmé enfreint 6.6.")},
 {k:"sort",q:_("Grade each finding.","Classez chaque constat."),cats:_(["Major","Minor","Opportunity for improvement"],["Majeure","Mineure","Piste de progrès"]),
  items:[[_("No energy performance improvement shown since the baseline","Aucune amélioration démontrée depuis la référence"),0],[_("Weekend shutdown missed on 9 Saturdays","Arrêt du week-end manqué 9 samedis"),1],[_("Data plan lists a removed sub-meter","Le plan de collecte cite un sous-compteur retiré"),1],[_("Operators could see live energy dashboards","Les opérateurs pourraient voir des tableaux de bord en direct"),2]]},
 {k:"mcq",q:_("You end with two minors and an EnPI improvement of 10% since the baseline. What do you recommend?","Vous terminez avec deux mineures et une amélioration de 10 % de l’IPÉ depuis la référence. Que recommandez-vous ?"),
  o:_(["Certification, with action plans for the minors","Refusal until both minors are closed","A new energy review first","Certification with no follow-up"],["La certification, avec des plans d’action pour les mineures","Le refus tant que les deux mineures ne sont pas levées","D’abord une nouvelle revue énergétique","La certification sans aucun suivi"]),a:0,
  w:_("Improvement is demonstrated and no major is open. Minors need accepted action plans, checked at surveillance.","L’amélioration est démontrée et aucune majeure n’est ouverte. Les mineures exigent des plans d’action acceptés, vérifiés à la surveillance.")}
 ]});

pol.quiz=[
{q:_("An action plan under ISO 50001 includes…","Un plan d’action selon l’ISO 50001 comprend…"),o:_(["How improvement will be verified","Only a deadline for each task","Only a budget for the year","A press release on savings"],["Comment l’amélioration sera vérifiée","Seulement une échéance par tâche","Seulement un budget annuel","Un communiqué sur les économies"]),a:0,w:_("Clause 6.2.","Clause 6.2.")},
{q:_("The data collection plan is…","Le plan de collecte des données est…"),o:_(["Required documented information","Optional for small sites","Kept by the energy utility","Needed only for gas use"],["Une information documentée exigée","Facultatif","Tenu par le fournisseur d’énergie","Seulement pour le gaz"]),a:0,w:_("Clause 6.6.","Clause 6.6.")},
{q:_("The energy policy commits to supporting…","La politique énergétique s’engage à soutenir…"),o:_(["Energy-efficient purchasing and design","Always buying the cheapest option","Higher output at any cost","Fewer internal audits"],["Achats et conception efficaces en énergie","Toujours acheter le moins cher","Une production accrue à tout prix","Moins d’audits internes"]),a:0,w:_("Clause 5.2.","Clause 5.2.")},
{q:_("Who can suggest energy improvements?","Qui peut suggérer des améliorations énergétiques ?"),o:_(["Anyone working under Cordova’s control","Only qualified engineers","Only managers and supervisors","Only the external auditor"],["Toute personne sous le contrôle de Cordova","Seulement les ingénieurs qualifiés","Seulement les cadres et chefs d’équipe","Seulement l’auditeur externe"]),a:0,w:_("Clause 7.3.","Clause 7.3.")}];
C.d=_("ISO 50001 clause by clause on one Mexican manufacturer: scope, boundaries and the energy team, the energy review and significant energy uses, relevant variables and regression, baselines and EnPIs, policy, objectives and action plans, competence and documents, operational control and data collection, design and procurement, measurement and verification, internal audit, ISO 50003 evidence of improvement and the certification audit, ending with an audit simulation.","L’ISO 50001 clause par clause sur un fabricant mexicain : domaine, périmètres et équipe énergie, revue énergétique et usages significatifs, variables pertinentes et régression, situations de référence et IPÉ, politique, objectifs et plans d’action, compétences et documents, maîtrise opérationnelle et collecte des données, conception et achats, mesure et vérification, audit interne, preuves d’amélioration selon l’ISO 50003 et audit de certification, avec une simulation d’audit.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i50; if(X) X.push(
{q:_("Boundaries in ISO 50001 are…","Les périmètres dans l’ISO 50001 sont…"),o:_(["Physical or site limits","Financial limits","Legal entities only","Time limits"],["Des limites physiques ou de site","Des limites financières","Les seules entités juridiques","Des limites de temps"]),a:0,w:_("Scope covers activities.","Le domaine couvre les activités.")},
{q:_("SEUs are chosen on…","Les UÉS sont choisis selon…"),o:_(["Criteria set by the organization","A fixed rule of 20% of use","A list provided by the auditor","Alphabetical order of uses"],["Des critères fixés par l’organisation","Une règle fixe de 20 % de la consommation","Une liste fournie par l’auditeur","L’ordre alphabétique des usages"]),a:0,w:_("Consumption or improvement potential.","Consommation ou potentiel d’amélioration.")},
{q:_("A low R² suggests…","Un R² faible suggère…"),o:_(["A poor relevant variable","Excellent efficiency","Perfect data","No savings"],["Une variable pertinente mal choisie","Une excellente efficacité","Des données parfaites","Aucune économie"]),a:0,w:_("Look for the real driver.","Chercher le vrai déterminant.")},
{q:_("Normalization adjusts energy use for…","La normalisation ajuste la consommation selon…"),o:_(["Relevant variables like output or weather","Changes in energy prices over time","Currency exchange rates","Staff holidays and absences"],["Les variables pertinentes : production, météo","Les variations du prix de l’énergie","Les taux de change des devises","Les congés et absences du personnel"]),a:0,w:_("So performance is compared fairly.","Pour comparer équitablement.")},
{q:_("ISO 50003 requires certification bodies to check…","L’ISO 50003 impose aux certificateurs de vérifier…"),o:_(["Demonstrated energy performance improvement","Lower energy bills than last year","Use of renewable electricity","Installation of a new boiler"],["L’amélioration démontrée de la performance énergétique","Des factures plus basses que l’an dernier","L’usage d’électricité renouvelable","L’installation d’une nouvelle chaudière"]),a:0,w:_("Including before recertification.","Y compris avant le renouvellement.")},
{q:_("4% more energy for 18% more output means…","4 % d’énergie en plus pour 18 % de production en plus signifie…"),o:_(["Better performance per unit","Worse energy performance","No change in performance","An error in the data"],["Une meilleure performance par unité","Une performance énergétique dégradée","Aucun changement de performance","Une erreur dans les données"]),a:0,w:_("Normalized view.","Vue normalisée.")},
{q:_("Who forms the energy management team?","Qui constitue l’équipe de management de l’énergie ?"),o:_(["Top management","The auditor","The utility","Any volunteer"],["La direction","L’auditeur","Le fournisseur d’énergie","Tout volontaire"]),a:0,w:_("Clause 5.1.","Clause 5.1.")},
{q:_("An outdated data collection plan breaches…","Un plan de collecte périmé enfreint…"),o:_(["Clause 6.6","Clause 4.1","Clause 5.2","Clause 10.3"],["La clause 6.6","La clause 4.1","La clause 5.2","La clause 10.3"]),a:0,w:_("Planning for collection of energy data.","Planification de la collecte des données.")},
{q:_("600 idle hours × 90 kWh is…","600 heures d’arrêt × 90 kWh font…"),o:_(["54,000 kWh","5,400 kWh","690 kWh","540,000 kWh"],["54 000 kWh","5 400 kWh","690 kWh","540 000 kWh"]),a:0,w:_("Lost to missing standby.","Perdus faute de veille.")},
{q:_("Operating SEUs outside set criteria breaches…","Exploiter des UÉS hors des critères fixés enfreint…"),o:_(["Clause 8.1","Clause 6.5","Clause 7.5","Clause 9.3"],["La clause 8.1","La clause 6.5","La clause 7.5","La clause 9.3"]),a:0,w:_("Operational planning and control.","Planification et maîtrise opérationnelles.")}
);
})();
