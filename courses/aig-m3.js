/* AI Governance, Risk and Regulation (aig), module 5: running it. Dec 2026. Sources: see courses/aig.js. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIG_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIG_M=window.AIG_M||[];

M[4]={id:"aigm5",t:_("Running it","Faire vivre la gouvernance"),
lessons:[
{id:"aigm5l1",min:10,t:_("Buying AI tools","Acheter des outils d’IA"),
 goals:_(["Ask vendors the questions that matter","Read the answers for data use and model changes","Build exit and notice terms into the contract"],["Poser aux fournisseurs les bonnes questions","Lire les réponses sur l’usage des données et les changements de modèle","Prévoir sortie et préavis dans le contrat"]),
 steps:[
 {k:"vis",v:"deck",h:_("A new scheduling tool","Un nouvel outil de planification"),
  slides:[
  {l:"dialog",scene:_("A vendor demo","Une démonstration fournisseur"),lines:[
   say(P.RACHID,"This tool plans warehouse shifts with AI. The demo was impressive. Can we sign?","Cet outil planifie les équipes d’entrepôt par IA. La démo était impressionnante. On signe ?"),
   you("It decides who works when, so it touches staff. Five questions first.","Il décide qui travaille quand, donc il touche le personnel. Cinq questions d’abord.")]},
  {l:"icons",h:_("Questions for any AI vendor","Questions à tout fournisseur d’IA"),items:[
   {ic:"doc",h:_("Our data","Nos données"),p:_("Used to train your models? Stored where? Deleted when?","Utilisées pour entraîner vos modèles ? Stockées où ? Effacées quand ?")},
   {ic:"chart",h:_("Testing","Tests"),p:_("Accuracy and bias results, on data like ours.","Résultats de précision et de biais, sur des données proches.")},
   {ic:"clock",h:_("Changes","Changements"),p:_("Notice before the model changes; logs we can export.","Préavis avant changement de modèle ; journaux exportables.")}]},
  {l:"compare",h:_("Two vendor answers","Deux réponses de fournisseurs"),
   left:{h:_("Red flag","Signal d’alerte"),items:_(["“Our AI is unbiased by design.”","“We may use your data to improve our services.”"],["« Notre IA est sans biais par conception. »","« Nous pouvons utiliser vos données pour améliorer nos services. »"])},
   right:{h:_("Good sign","Bon signe"),items:_(["“Here are bias test results by group, and the method.”","“Your data is never used for training; contract clause 7.”"],["« Voici les résultats de tests de biais par groupe, et la méthode. »","« Vos données ne servent jamais à l’entraînement ; clause 7. »"])}},
  {l:"big",kick:_("Plan the exit","Prévoir la sortie"),big:_("If the vendor changes the model, raises prices or closes, what happens to Talmar’s shifts? Agree data export, notice periods and a fallback before signing.","Si le fournisseur change le modèle, augmente ses prix ou ferme, que deviennent les équipes de Talmar ? Convenez export des données, préavis et solution de repli avant de signer."),sub:_("A tool you cannot leave is a tool you cannot govern.","Un outil qu’on ne peut quitter est un outil qu’on ne peut gouverner.")}]},
 {k:"sort",q:_("Red flag or good sign?","Signal d’alerte ou bon signe ?"),cats:_(["Red flag","Good sign"],["Signal d’alerte","Bon signe"]),
  items:[[_("“The model is proprietary; we cannot share test results.”","« Le modèle est propriétaire ; nous ne partageons pas les tests. »"),0],[_("“We give 60 days’ notice before any model change.”","« Nous donnons 60 jours de préavis avant tout changement de modèle. »"),1],[_("“Your data may be used to train our models.”","« Vos données peuvent servir à entraîner nos modèles. »"),0],[_("“You can export all logs and data at any time.”","« Vous pouvez exporter journaux et données à tout moment. »"),1],[_("“Our AI is 100% accurate.”","« Notre IA est fiable à 100 %. »"),0]],
  w:_("Evidence, notice and exportable data are good signs. Secrecy, training on your data and perfect-accuracy claims are red flags.","Preuves, préavis et données exportables sont de bons signes. Secret, entraînement sur vos données et précision parfaite sont des signaux d’alerte.")},
 {k:"mcq",q:_("The vendor says its scheduling tool is not high-risk, so no testing is needed. You…","Le fournisseur dit que son outil n’est pas à haut risque, donc sans tests. Vous…"),
  o:_(["Check it yourself: allocating work to staff can be high-risk","Accept: the vendor knows its product best","Ask the vendor to put it in writing and sign","Use the tool only at the Tangier site"],["Vérifiez vous-même : répartir le travail peut être à haut risque","Acceptez : le fournisseur connaît son produit","Demandez-le par écrit et signez","N’utilisez l’outil qu’à Tanger"]),a:0,
  w:_("AI that allocates tasks to workers based on their behaviour or traits is listed as high-risk. The deployer must check, not rely on a sales claim.","L’IA qui répartit les tâches selon le comportement ou les traits des salariés est listée à haut risque. Le déployeur doit vérifier, pas croire un argument commercial.")}
 ]},
{id:"aigm5l2",min:9,t:_("Human oversight that works","Une surveillance humaine qui fonctionne"),
 goals:_(["Recognise automation bias","Give reviewers time, information and authority","Use override rates as a warning signal"],["Reconnaître le biais d’automatisation","Donner aux relecteurs temps, information et autorité","Utiliser les taux de désaccord comme signal d’alerte"]),
 steps:[
 {k:"vis",v:"deck",h:_("A person in the loop, really","Une personne dans la boucle, vraiment"),
  slides:[
  {l:"big",kick:_("Automation bias","Le biais d’automatisation"),big:_("People tend to accept what a system suggests, more so when they are busy, tired or untrained. Oversight that ignores this is a signature, not a check.","On tend à accepter ce que suggère un système, surtout pressé, fatigué ou non formé. Une surveillance qui l’ignore est une signature, pas un contrôle."),sub:_("The answer is design, not blame.","La réponse est la conception, pas le blâme.")},
  {l:"bars",h:_("How often reviewers disagree with the screener","À quelle fréquence les relecteurs contredisent le tri"),rows:[
   {lab:_("Lyon, 3 minutes per file","Lyon, 3 minutes par dossier"),val:_("11%","11 %"),v:11},
   {lab:_("Montreal, 3 minutes per file","Montréal, 3 minutes par dossier"),val:_("9%","9 %"),v:9},
   {lab:_("Tangier, 20 seconds per file","Tanger, 20 secondes par dossier"),val:_("0%","0 %"),v:0}],
   note:_("Illustrative figures. Zero disagreement is a warning, not a success.","Chiffres d’illustration. Zéro désaccord est une alerte, pas une réussite.")},
  {l:"icons",h:_("What reviewers need","Ce dont les relecteurs ont besoin"),items:[
   {ic:"clock",h:_("Time","Du temps"),p:_("Enough to read the file, not just the score.","Assez pour lire le dossier, pas seulement le score.")},
   {ic:"search",h:_("Information","De l’information"),p:_("Why the system scored it, and its known limits.","Pourquoi le système a noté ainsi, et ses limites.")},
   {ic:"check",h:_("Authority","De l’autorité"),p:_("Power to overrule, without having to justify it upward.","Le pouvoir de contredire sans se justifier en haut.")}]},
  {l:"dialog",scene:_("Tangier’s numbers","Les chiffres de Tanger"),lines:[
   say(P.HUGO,"Tangier reviews 400 files a day with two people.","Tanger relit 400 dossiers par jour à deux."),
   you("Twenty seconds each: they can only confirm the score. Either more reviewers, or fewer files sent to review.","Vingt secondes chacun : ils ne peuvent que confirmer le score. Soit plus de relecteurs, soit moins de dossiers en relecture.")]}]},
 {k:"mcq",q:_("Tangier reviewers never overturn the screener. Most likely cause?","Les relecteurs de Tanger ne contredisent jamais le tri. Cause la plus probable ?"),
  o:_(["Too little time per file to judge it","The screener is perfect in Tangier","Tangier applicants are all equally strong","Reviewers in Tangier are less able"],["Trop peu de temps par dossier pour juger","Le tri est parfait à Tanger","Les candidats de Tanger se valent tous","Les relecteurs de Tanger sont moins compétents"]),a:0,
  w:_("Twenty seconds allows only a glance at the score. The fix is workload and design, not blaming the reviewers.","Vingt secondes ne permettent qu’un coup d’œil au score. La solution est la charge et la conception, pas le blâme.")},
 {k:"multi",q:_("Which changes make oversight real?","Quels changements rendent la surveillance réelle ?"),
  o:_(["Show reviewers the reasons behind each score","Let reviewers overrule without approval","Plan enough reviewer time per file","Hide the score so reviewers decide alone"],["Montrer aux relecteurs les raisons de chaque score","Laisser les relecteurs contredire sans accord","Prévoir assez de temps par dossier","Cacher le score pour qu’ils décident seuls"]),a:[0,1,2],
  w:_("Reasons, authority and time make oversight work. Hiding the score removes useful information instead of correcting bias.","Raisons, autorité et temps font fonctionner la surveillance. Cacher le score retire une information utile au lieu de corriger le biais.")}
 ]},
{id:"aigm5l3",min:10,t:_("Monitoring and incidents","Suivi et incidents"),
 goals:_(["Monitor AI systems after go-live","Define what counts as an AI incident","Respond and report in the right order"],["Suivre les systèmes d’IA après la mise en service","Définir ce qui compte comme incident IA","Réagir et signaler dans le bon ordre"]),
 steps:[
 {k:"vis",v:"deck",h:_("Something changed in October","Quelque chose a changé en octobre"),
  slides:[
  {l:"dialog",scene:_("The monthly test","Le test mensuel"),lines:[
   say(P.AMINE,"In October, rejection of women applicants for driver jobs rose from 38% to 61%.","En octobre, le rejet des candidates pour les postes de chauffeur est passé de 38 % à 61 %."),
   say(P.HUGO,"Nothing changed on our side.","Rien n’a changé chez nous."),
   you("The vendor pushed a model update on 2 October. This is an incident until we know more.","Le fournisseur a mis à jour le modèle le 2 octobre. C’est un incident jusqu’à preuve du contraire.")]},
  {l:"icons",h:_("What to watch after go-live","Ce qu’il faut suivre après la mise en service"),items:[
   {ic:"chart",h:_("Results by group","Résultats par groupe"),p:_("Rates for each group, against the baseline.","Taux de chaque groupe, face à la référence.")},
   {ic:"recycle",h:_("Changes","Changements"),p:_("Model updates, new data, new uses.","Mises à jour du modèle, nouvelles données, nouveaux usages.")},
   {ic:"mega",h:_("Complaints","Réclamations"),p:_("From applicants, staff, customers.","De candidats, salariés, clients.")}]},
  {l:"flow",h:_("Responding to an AI incident","Réagir à un incident IA"),steps:[
   {h:_("Contain","Contenir"),p:_("Pause or send everything to people.","Suspendre ou tout confier à des personnes.")},
   {h:_("Inform","Informer"),p:_("Provider at once; authority if serious.","Le fournisseur aussitôt ; l’autorité si grave.")},
   {h:_("Fix","Corriger"),p:_("Find the cause; review affected decisions.","Trouver la cause ; revoir les décisions touchées.")},
   {h:_("Learn","Apprendre"),p:_("Update the register and controls.","Mettre à jour registre et mesures.")}]},
  {l:"big",kick:_("Affected people","Les personnes touchées"),big:_("Applicants rejected in October deserve a second look. Fixing the model without reviewing past decisions leaves the harm in place.","Les candidates rejetées en octobre méritent un second examen. Corriger le modèle sans revoir les décisions passées laisse le dommage en place."),sub:_("For high-risk systems, deployers must inform the provider, and serious incidents go to the authorities.","Pour les systèmes à haut risque, le déployeur informe le fournisseur, et les incidents graves vont aux autorités.")}]},
 {k:"order",q:_("Put Talmar’s response in order.","Remettez la réaction de Talmar dans l’ordre."),
  items:_(["Send all driver applications to human review","Inform the vendor and ask what changed on 2 October","Re-examine the October rejections","Add model-update checks to the risk register"],["Confier toutes les candidatures chauffeur à des personnes","Informer le fournisseur et demander ce qui a changé le 2 octobre","Réexaminer les rejets d’octobre","Ajouter le contrôle des mises à jour au registre des risques"]),
  w:_("Stop the harm, inform the provider, repair past decisions, then prevent a repeat.","Arrêter le dommage, informer le fournisseur, réparer les décisions passées, puis éviter la répétition.")},
 {k:"mcq",q:_("Which is an AI incident at Talmar?","Lequel est un incident IA chez Talmar ?"),
  o:_(["A model update that shifts rejection rates for one group","A planned renewal of a software licence next month","A staff request to add a new AI writing tool","A quiet day with few chats on the customer chatbot"],["Une mise à jour qui déplace les taux de rejet d’un groupe","Un renouvellement prévu de licence logicielle","Une demande d’un nouvel outil par le personnel","Une journée calme sur le chatbot client"]),a:0,
  w:_("An incident is an event where the system causes or could cause harm, here unfair treatment of applicants. The others are routine.","Un incident est un événement où le système cause ou peut causer un dommage, ici un traitement injuste. Les autres relèvent de la routine.")}
 ]},
{id:"aigm5l4",min:9,t:_("Reporting AI governance","Rendre compte de la gouvernance de l’IA"),
 goals:_(["Build a short AI dashboard for the board","Place AI governance in the sustainability report","Report facts, not adjectives"],["Construire un court tableau de bord IA pour le conseil","Placer la gouvernance de l’IA dans le rapport de durabilité","Publier des faits, pas des adjectifs"]),
 steps:[
 {k:"vis",v:"deck",h:_("One page for the board","Une page pour le conseil"),
  slides:[
  {l:"icons",h:_("The board’s AI page","La page IA du conseil"),items:[
   {ic:"doc",h:_("Inventory","Inventaire"),p:_("24 systems; 3 high-risk; 0 prohibited.","24 systèmes ; 3 à haut risque ; 0 interdit.")},
   {ic:"alert",h:_("Incidents","Incidents"),p:_("1 in October: cause, fix, people re-examined.","1 en octobre : cause, correction, personnes réexaminées.")},
   {ic:"check",h:_("Readiness","Préparation"),p:_("High-risk duties from Dec 2027: 60% ready.","Obligations à haut risque dès déc. 2027 : prêt à 60 %.")}]},
  {l:"dialog",scene:_("The sustainability report","Le rapport de durabilité"),lines:[
   say(P.SOFIA,"Does AI belong in our sustainability report?","L’IA a-t-elle sa place dans notre rapport de durabilité ?"),
   you("Where it is material. AI that screens and schedules 2,400 people affects our own workforce, so it belongs there. And the board’s oversight of it is a governance fact.","Là où c’est matériel. Une IA qui trie et planifie 2 400 personnes touche notre personnel, donc elle y a sa place. Et la surveillance du conseil est un fait de gouvernance.")]},
  {l:"compare",h:_("Adjectives or facts","Adjectifs ou faits"),
   left:{h:_("Adjectives","Adjectifs"),items:_(["“We use AI responsibly and ethically.”","“Our AI is fair and transparent.”"],["« Nous utilisons l’IA de façon responsable et éthique. »","« Notre IA est équitable et transparente. »"])},
   right:{h:_("Facts","Faits"),items:_(["“3 high-risk systems; monthly bias tests by age and gender.”","“1 incident in 2026; 214 applications re-examined.”"],["« 3 systèmes à haut risque ; tests mensuels de biais par âge et sexe. »","« 1 incident en 2026 ; 214 candidatures réexaminées. »"])}},
  {l:"big",kick:_("Same rules as any claim","Les mêmes règles que toute allégation"),big:_("Statements about AI in a report are read by investors, staff and regulators. They need the same evidence as any other figure.","Les déclarations sur l’IA dans un rapport sont lues par investisseurs, salariés et régulateurs. Elles exigent les mêmes preuves que tout autre chiffre."),sub:_("If you cannot show it, do not write it.","Si vous ne pouvez pas le montrer, ne l’écrivez pas.")}]},
 {k:"multi",q:_("What belongs on the board’s AI page?","Qu’est-ce qui a sa place sur la page IA du conseil ?"),
  o:_(["Number of high-risk systems and their status","Incidents, with cause and fix","Readiness for coming legal deadlines","The full text of every vendor contract"],["Le nombre de systèmes à haut risque et leur état","Les incidents, avec cause et correction","La préparation aux échéances légales","Le texte intégral de chaque contrat fournisseur"]),a:[0,1,2],
  w:_("The board needs exposure, incidents and readiness on one page. Contract detail stays with legal.","Le conseil a besoin de l’exposition, des incidents et de la préparation sur une page. Le détail des contrats reste au juridique.")},
 {k:"spot",q:_("Tap the sentences that should not appear in the report as written.","Touchez les phrases à ne pas publier telles quelles."),
  sents:_(["Talmar uses AI in an ethical and fully responsible way.","Three AI systems used in recruitment and scheduling are classed as high-risk.","Rejection rates are tested monthly by age and gender.","Our AI is free of any bias."],["Talmar utilise l’IA de façon éthique et pleinement responsable.","Trois systèmes d’IA utilisés en recrutement et planification sont classés à haut risque.","Les taux de rejet sont testés chaque mois par âge et sexe.","Notre IA est exempte de tout biais."]),a:[0,3],
  w:_("“Ethical and fully responsible” says nothing checkable, and “free of any bias” cannot be proven. The other two are facts with evidence behind them.","« Éthique et pleinement responsable » n’est pas vérifiable, et « exempte de tout biais » est improuvable. Les deux autres sont des faits étayés.")}
 ]}
],
quiz:[
 {q:_("Which vendor answer is a red flag?","Quelle réponse de fournisseur est un signal d’alerte ?"),o:_(["“Your data may train our models.”","“Here are our bias test results.”","“60 days’ notice before model changes.”","“You can export all logs.”"],["« Vos données peuvent entraîner nos modèles. »","« Voici nos tests de biais. »","« 60 jours de préavis avant changement. »","« Vous pouvez exporter les journaux. »"]),a:0,w:_("Your data leaves your control.","Vos données vous échappent.")},
 {q:_("Zero reviewer overrides usually signal…","Zéro désaccord des relecteurs signale souvent…"),o:_(["Rubber-stamping","A perfect model","Strong applicants","Good training"],["Une validation automatique","Un modèle parfait","De bons candidats","Une bonne formation"]),a:0,w:_("Automation bias.","Le biais d’automatisation.")},
 {q:_("The first step after an AI incident is to…","La première étape après un incident IA est de…"),o:_(["Contain the harm","Write the board report","Change vendor","Wait for complaints"],["Contenir le dommage","Rédiger le rapport au conseil","Changer de fournisseur","Attendre les réclamations"]),a:0,w:_("Stop the harm first.","Arrêter le dommage d’abord.")},
 {q:_("AI belongs in the sustainability report when…","L’IA a sa place dans le rapport de durabilité quand…"),o:_(["Its effects are material","The board likes AI","A vendor asks for it","It is mentioned in the press"],["Ses effets sont matériels","Le conseil aime l’IA","Un fournisseur le demande","La presse en parle"]),a:0,w:_("Materiality decides.","La matérialité décide.")}
]};
})();
