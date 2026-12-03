/* AI track, course 3: Automations and AI agents. Dec 2026.
   Case: Brightwater Advisory automates supplier ESG questionnaire triage for a retail client. */
(function(){
const _=(en,fr)=>({en,fr});
const NOOR={name:_("Noor Haddad","Noor Haddad"),role:_("Managing partner","Associée gérante"),c:"#8A4FA8"};
const TOMAS={name:_("Tomás Reyes","Tomás Reyes"),role:_("IT and security lead","Responsable informatique et sécurité"),c:"#3F6FB5"};
const PRIYA={name:_("Priya Nair","Priya Nair"),role:_("Senior consultant","Consultante senior"),c:"#2E8B6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"ai3m1",t:_("From repetitive task to automation","De la tâche répétitive à l’automatisation"),
lessons:[
{id:"ai3m1l1",min:10,t:_("Triggers, actions and AI steps","Déclencheurs, actions et étapes IA"),
 goals:_(["Map a manual process","Know trigger, action and AI step","Pick tasks worth automating"],["Cartographier un processus manuel","Connaître déclencheur, action et étape IA","Choisir les tâches qui valent l’automatisation"]),
 steps:[
 {k:"vis",v:"deck",h:_("1,400 supplier questionnaires","1 400 questionnaires fournisseurs"),
  intro:_("Brightwater’s client, the food retailer Verdel, sends an ESG questionnaire to 1,400 suppliers each spring. Answers arrive as emails, PDFs and spreadsheets. Two analysts spend six weeks reading, filing and chasing them.","Le client de Brightwater, le distributeur alimentaire Verdel, envoie chaque printemps un questionnaire ESG à 1 400 fournisseurs. Les réponses arrivent par courriel, PDF et tableur. Deux analystes passent six semaines à les lire, les classer et relancer."),
  slides:[
  {l:"dialog",scene:_("Kick-off with the client team","Lancement avec l’équipe client"),lines:[
   say(PRIYA,"Most of the work is mechanical: save the attachment, find the supplier, check which questions are blank, send a reminder.","L’essentiel du travail est mécanique : enregistrer la pièce jointe, retrouver le fournisseur, repérer les questions vides, relancer."),
   say(NOOR,"And the rest?","Et le reste ?"),
   you("Reading free-text answers and flagging risks. That’s where an AI step helps, with an analyst checking anything flagged.","Lire les réponses libres et signaler les risques. C’est là qu’une étape IA aide, avec un analyste qui vérifie tout ce qui est signalé.")]},
  {l:"flow",h:_("Anatomy of an automation","Anatomie d’une automatisation"),steps:[
   {h:_("Trigger","Déclencheur"),p:_("An event starts it: a new email in the questionnaire inbox.","Un événement la lance : un nouveau courriel dans la boîte des questionnaires.")},
   {h:_("Actions","Actions"),p:_("Fixed steps: save the file, look up the supplier ID, update the tracker.","Des étapes fixes : enregistrer le fichier, retrouver l’identifiant fournisseur, mettre à jour le suivi.")},
   {h:_("AI step","Étape IA"),p:_("Read the answers, extract fields, flag missing data and risks into a set structure.","Lire les réponses, extraire les champs, signaler données manquantes et risques dans une structure définie.")},
   {h:_("Route","Orienter"),p:_("Complete and low risk: file it. Flagged: send to an analyst.","Complet et peu risqué : classer. Signalé : envoyer à un analyste.")}]}]},
 {k:"sort",q:_("Which steps need an AI step, and which are plain rules?","Quelles étapes demandent une étape IA, et lesquelles sont de simples règles ?"),cats:_(["Plain rule or action","AI step"],["Simple règle ou action","Étape IA"]),
  items:[[_("Save every attachment to the supplier’s folder","Enregistrer chaque pièce jointe dans le dossier du fournisseur"),0],[_("Summarize a supplier’s free-text answer on forced labour risks","Résumer la réponse libre d’un fournisseur sur les risques de travail forcé"),1],[_("Send a reminder 14 days after the deadline","Relancer 14 jours après l’échéance"),0],[_("Pull emission figures from a scanned PDF in any layout","Extraire les chiffres d’émissions d’un PDF numérisé de mise en page variable"),1]],
  w:_("Use rules where the logic is fixed; they are cheaper, faster and fully predictable. Use AI where judgment or messy input is involved.","Utilisez des règles quand la logique est fixe : moins chères, plus rapides, totalement prévisibles. L’IA sert là où il y a jugement ou données désordonnées.")},
 {k:"multi",q:_("Which signs show a task is a good candidate for automation?","Quels signes montrent qu’une tâche se prête à l’automatisation ?"),
  o:_(["It repeats often with similar steps","Its inputs arrive in a known place","Mistakes are easy to catch and fix","It needs a fresh judgment every time"],["Elle se répète souvent avec des étapes similaires","Ses entrées arrivent à un endroit connu","Les erreurs sont faciles à repérer et corriger","Elle exige un jugement nouveau à chaque fois"]),a:[0,1,2],
  w:_("Frequent, structured and forgiving tasks pay back first.","Les tâches fréquentes, structurées et tolérantes aux erreurs sont rentabilisées en premier.")}
 ]},
{id:"ai3m1l2",min:9,t:_("Is it worth it? Time, cost and errors","Est-ce rentable ? Temps, coût et erreurs"),
 goals:_(["Estimate time saved","Count running costs","Include the cost of checking"],["Estimer le temps gagné","Compter les coûts de fonctionnement","Inclure le coût de la vérification"]),
 steps:[
 {k:"vis",v:"deck",h:_("A business case on one slide","Un dossier de rentabilité sur une diapositive"),
  slides:[
  {l:"sim",h:_("Hours saved per season","Heures gagnées par saison"),intro:_("Move the sliders. Each flagged questionnaire costs 8 minutes of analyst review.","Déplacez les curseurs. Chaque questionnaire signalé coûte 8 minutes de revue analyste."),
   inputs:[{k:"n",lab:_("Questionnaires","Questionnaires"),min:200,max:2000,step:100,v:1400},{k:"m",lab:_("Minutes saved each","Minutes gagnées par unité"),min:5,max:40,step:5,v:20},{k:"r",lab:_("Share still reviewed","Part encore revue"),min:0,max:60,step:5,v:25,unit:"%"}],
   outs:[{lab:_("Net hours saved","Heures nettes gagnées"),f:"n*m/60 - n*(r/100)*8/60",d:0,unit:"h",max:1000},{lab:_("Analyst review hours","Heures de revue analyste"),f:"n*(r/100)*8/60",d:0,unit:"h"}],
   note:_("Maintenance and error handling come on top.","La maintenance et la gestion des erreurs s’y ajoutent.")}]},
 {k:"num",q:_("1,400 questionnaires, 20 minutes saved on each. How many hours is that before any review time?","1 400 questionnaires, 20 minutes gagnées sur chacun. Combien d’heures, avant tout temps de revue ?"),a:466.7,tol:1,unit:"h",
  w:_("1,400 × 20 = 28,000 minutes, ÷ 60 ≈ 466.7 hours.","1 400 × 20 = 28 000 minutes, ÷ 60 ≈ 466,7 heures.")},
 {k:"mcq",q:_("What do teams most often leave out of an automation business case?","Qu’oublient le plus souvent les équipes dans un dossier de rentabilité d’automatisation ?"),
  o:_(["The time people spend checking outputs","The licence fee of the automation tool","The number of questionnaires per year","The name of the project sponsor"],["Le temps passé à vérifier les résultats","Le prix de la licence de l’outil","Le nombre de questionnaires par an","Le nom du sponsor du projet"]),a:0,
  w:_("Review time, maintenance when inputs change and error handling are real costs.","Le temps de revue, la maintenance quand les entrées changent et la gestion des erreurs sont des coûts réels.")}
 ]}
],
quiz:[
 {q:_("What starts an automation?","Qu’est-ce qui lance une automatisation ?"),o:_(["A trigger event","A monthly invoice","A model update","A user’s password"],["Un événement déclencheur","Une facture mensuelle","Une mise à jour du modèle","Le mot de passe d’un utilisateur"]),a:0,w:_("E.g. a new email.","Par ex. un nouveau courriel.")},
 {q:_("Sending a reminder after 14 days needs…","Relancer après 14 jours demande…"),o:_(["A plain rule","An AI step","A fine-tuned model","An agent"],["Une simple règle","Une étape IA","Un modèle ajusté","Un agent"]),a:0,w:_("Fixed logic.","Logique fixe.")},
 {q:_("Reading free-text answers for risks needs…","Lire des réponses libres pour repérer des risques demande…"),o:_(["An AI step with review","A fixed date rule","A file rename rule","No step at all"],["Une étape IA avec revue","Une règle de date fixe","Une règle de renommage","Aucune étape"]),a:0,w:_("Judgment on messy input.","Jugement sur données désordonnées.")},
 {q:_("A good business case includes…","Un bon dossier de rentabilité inclut…"),o:_(["Time spent checking outputs","Only the hours saved","Only the licence cost","The team’s favourite tool"],["Le temps de vérification des résultats","Seulement les heures gagnées","Seulement le coût de licence","L’outil préféré de l’équipe"]),a:0,w:_("Net savings.","Gains nets.")}
]};

M[1]={id:"ai3m2",t:_("Workflows and agents","Workflows et agents"),
lessons:[
{id:"ai3m2l1",min:10,t:_("When to use an agent","Quand utiliser un agent"),
 goals:_(["Tell a workflow from an agent","Know the risks of autonomy","Choose the simplest design"],["Distinguer workflow et agent","Connaître les risques de l’autonomie","Choisir la conception la plus simple"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who decides the next step?","Qui décide de l’étape suivante ?"),
  slides:[
  {l:"compare",neutral:true,h:_("Workflow versus agent","Workflow contre agent"),
   left:{h:_("Workflow","Workflow"),items:_(["You design the steps in advance","AI fills specific steps","Predictable, easy to test and audit"],["Vous concevez les étapes à l’avance","L’IA remplit des étapes précises","Prévisible, facile à tester et auditer"])},
   right:{h:_("Agent","Agent"),items:_(["The model decides which tool to use next","Loops until it judges the goal is met","Flexible, harder to predict and control"],["Le modèle choisit l’outil suivant","Boucle jusqu’à juger l’objectif atteint","Souple, plus difficile à prévoir et contrôler"])}},
  {l:"dialog",scene:_("Design review","Revue de conception"),lines:[
   say(TOMAS,"A vendor demo showed an agent that reads the inbox, researches each supplier online and emails them directly. Should we do that?","Une démo montrait un agent qui lit la boîte, se renseigne sur chaque fournisseur en ligne et leur écrit directement. On le fait ?"),
   you("Our steps are known, so a workflow does the job. If we add an agent later, for supplier research say, it drafts emails and an analyst sends them.","Nos étapes sont connues, donc un workflow suffit. Si on ajoute plus tard un agent, pour la recherche sur les fournisseurs par exemple, il rédige les courriels et un analyste les envoie."),
   say(NOOR,"So start simple and add autonomy only where it earns its place.","Donc commencer simple et n’ajouter de l’autonomie que là où elle se justifie.")]}]},
 {k:"match",q:_("Match each need to the simplest design that works.","Associez chaque besoin à la conception la plus simple qui fonctionne."),
  pairs:_([["File each questionnaire and update the tracker","Plain automation, no AI"],["Extract fields from varied PDFs into a table","Workflow with an AI step"],["Research an unknown supplier across several sources and write a profile","Agent, with review"],["Rename files by supplier ID","Plain automation, no AI"]],[["Classer chaque questionnaire et mettre à jour le suivi","Automatisation simple, sans IA"],["Extraire des champs de PDF variés dans un tableau","Workflow avec étape IA"],["Se renseigner sur un fournisseur inconnu via plusieurs sources et rédiger un profil","Agent, avec revue"],["Renommer les fichiers par identifiant fournisseur","Automatisation simple, sans IA"]]),
  w:_("Agents suit open-ended tasks where the steps cannot be known in advance.","Les agents conviennent aux tâches ouvertes dont les étapes ne peuvent être connues à l’avance.")},
 {k:"mcq",q:_("Why prefer a workflow when the steps are known?","Pourquoi préférer un workflow quand les étapes sont connues ?"),
  o:_(["It is more predictable and easier to test","Agents are banned under the EU AI Act","Workflows never contain any AI steps","Agents cannot read PDFs or spreadsheets"],["Il est plus prévisible et plus facile à tester","Les agents sont interdits par le règlement européen","Les workflows ne contiennent jamais d’IA","Les agents ne lisent ni PDF ni tableurs"]),a:0,
  w:_("Autonomy adds cost, latency and new ways to fail. Use it where flexibility is worth that.","L’autonomie ajoute coût, délai et nouvelles façons d’échouer. À utiliser là où la souplesse le justifie.")}
 ]},
{id:"ai3m2l2",min:10,t:_("Structured outputs and human checkpoints","Sorties structurées et points de contrôle humains"),
 goals:_(["Ask AI steps for structured data","Place human checkpoints well","Handle low-confidence cases"],["Demander des données structurées aux étapes IA","Bien placer les points de contrôle humains","Gérer les cas de faible confiance"]),
 steps:[
 {k:"vis",v:"deck",h:_("Make the AI step fill a form","Faire remplir un formulaire à l’étape IA"),
  slides:[
  {l:"icons",h:_("The extraction schema","Le schéma d’extraction"),items:[
   {ic:"tag",h:_("supplier_id","supplier_id"),p:_("Matched against the supplier list, never invented.","Rapproché de la liste fournisseurs, jamais inventé.")},
   {ic:"chart",h:_("scope1_2_tco2e","scope1_2_tco2e"),p:_("A number, or empty if not given.","Un nombre, ou vide s’il n’est pas fourni.")},
   {ic:"alert",h:_("risk_flags","risk_flags"),p:_("From a fixed list: forced labour, deforestation, missing data…","Dans une liste fixe : travail forcé, déforestation, données manquantes…")},
   {ic:"eye",h:_("evidence_quote","evidence_quote"),p:_("The exact sentence that supports each flag.","La phrase exacte qui justifie chaque signalement.")}]},
  {l:"flow",h:_("Where people check","Où les personnes vérifient"),steps:[
   {h:_("Auto-file","Classement automatique"),p:_("Complete, no flags, figures within expected range.","Complet, sans signalement, chiffres dans la fourchette attendue.")},
   {h:_("Analyst queue","File analyste"),p:_("Any risk flag, missing key field or figure out of range.","Tout signalement, champ clé manquant ou chiffre hors fourchette.")},
   {h:_("Spot checks","Contrôles par sondage"),p:_("A random 5% of auto-filed items each week.","5 % des éléments classés automatiquement, tirés au hasard chaque semaine.")}]}]},
 {k:"spot",q:_("An AI step returned this record. Tap the fields an analyst should question.","Une étape IA a renvoyé cette fiche. Touchez les champs qu’un analyste doit remettre en cause."),
  sents:_(["supplier_id: VS-01877 (matched to the supplier list)","scope1_2_tco2e: 48,000 for a 12-person spice importer","risk_flags: none","evidence_quote: “We are working on it.” given for a forced labour audit question"],["supplier_id : VS-01877 (rapproché de la liste fournisseurs)","scope1_2_tco2e : 48 000 pour un importateur d’épices de 12 personnes","risk_flags : aucun","evidence_quote : « Nous y travaillons. » donné pour une question d’audit sur le travail forcé"]),a:[1,2,3],
  w:_("48,000 tonnes is implausible for 12 people, and a vague answer on forced labour should raise a flag, not pass as none.","48 000 tonnes est invraisemblable pour 12 personnes, et une réponse vague sur le travail forcé doit déclencher un signalement, pas « aucun ».")},
 {k:"mcq",q:_("Why ask the AI step to quote its evidence?","Pourquoi demander à l’étape IA de citer sa preuve ?"),
  o:_(["Analysts can verify each flag quickly","It makes the model run more cheaply","It replaces the need for any review","Suppliers prefer longer reports"],["Les analystes vérifient vite chaque signalement","Cela fait tourner le modèle moins cher","Cela supprime tout besoin de revue","Les fournisseurs préfèrent des rapports longs"]),a:0,
  w:_("A quote turns “trust me” into “check here”.","Une citation transforme « croyez-moi » en « vérifiez ici ».")}
 ]}
],
quiz:[
 {q:_("In an agent, who chooses the next step?","Dans un agent, qui choisit l’étape suivante ?"),o:_(["The model itself","The designer, in advance","A fixed timer","The supplier"],["Le modèle lui-même","Le concepteur, à l’avance","Une minuterie fixe","Le fournisseur"]),a:0,w:_("It loops with tools.","Il boucle avec des outils.")},
 {q:_("Known, fixed steps suit…","Des étapes connues et fixes conviennent à…"),o:_(["A workflow","An autonomous agent","A fine-tuned model","A chatbot only"],["Un workflow","Un agent autonome","Un modèle ajusté","Un simple chatbot"]),a:0,w:_("Predictable.","Prévisible.")},
 {q:_("A structured output means the AI step…","Une sortie structurée signifie que l’étape IA…"),o:_(["Fills set fields in a set format","Writes a free essay each time","Chooses its own field names","Skips fields it finds hard"],["Remplit des champs définis au format défini","Rédige à chaque fois un texte libre","Choisit ses propres noms de champs","Saute les champs difficiles"]),a:0,w:_("A form, not prose.","Un formulaire, pas de la prose.")},
 {q:_("Spot checks on auto-filed items…","Les contrôles par sondage des éléments classés…"),o:_(["Catch errors that passed the rules","Replace the analyst queue","Slow the workflow down a lot","Are only needed in year one"],["Repèrent les erreurs passées entre les règles","Remplacent la file analyste","Ralentissent beaucoup le workflow","Ne servent que la première année"]),a:0,w:_("Quality over time.","Qualité dans la durée.")}
]};

M[2]={id:"ai3m3",t:_("Running automations safely","Faire tourner les automatisations en sécurité"),
lessons:[
{id:"ai3m3l1",min:10,t:_("Guardrails, logs and failure modes","Garde-fous, journaux et modes de défaillance"),
 goals:_(["Plan for failures","Log what matters","Set spending and action limits"],["Anticiper les défaillances","Journaliser l’essentiel","Fixer des limites de dépense et d’action"]),
 steps:[
 {k:"vis",v:"deck",h:_("The Friday night loop","La boucle du vendredi soir"),
  slides:[
  {l:"dialog",scene:_("Monday morning","Lundi matin"),lines:[
   say(TOMAS,"A supplier’s auto-reply answered our reminder, which triggered another reminder. 3,100 emails over the weekend.","La réponse automatique d’un fournisseur a répondu à notre relance, ce qui a déclenché une autre relance. 3 100 courriels pendant le week-end."),
   say(NOOR,"How did nobody notice?","Comment personne ne l’a remarqué ?"),
   you("No limit on reminders per supplier and no alert. We add both, and we ignore auto-replies.","Aucune limite de relances par fournisseur et aucune alerte. On ajoute les deux, et on ignore les réponses automatiques.")]},
  {l:"icons",h:_("Guardrails every automation needs","Les garde-fous de toute automatisation"),items:[
   {ic:"scale",h:_("Limits","Limites"),p:_("Caps on actions, messages and spend per run and per day.","Plafonds d’actions, de messages et de dépense par exécution et par jour.")},
   {ic:"alert",h:_("Alerts","Alertes"),p:_("Someone is told when error rates or volumes jump.","Quelqu’un est prévenu quand erreurs ou volumes s’envolent.")},
   {ic:"search",h:_("Logs","Journaux"),p:_("Inputs, AI outputs, decisions and who approved what.","Entrées, sorties IA, décisions et qui a validé quoi.")},
   {ic:"x",h:_("Kill switch","Arrêt d’urgence"),p:_("One clear way to stop it, and an owner who knows how.","Un moyen clair de l’arrêter, et un responsable qui sait le faire.")}]}]},
 {k:"multi",q:_("Which guardrails would have prevented the weekend loop?","Quels garde-fous auraient empêché la boucle du week-end ?"),
  o:_(["A cap on reminders per supplier","An alert on unusual email volume","Ignoring automatic replies","A larger language model"],["Un plafond de relances par fournisseur","Une alerte sur un volume inhabituel","Ignorer les réponses automatiques","Un modèle de langage plus grand"]),a:[0,1,2],
  w:_("Most automation incidents are plain logic loops, not AI errors.","La plupart des incidents d’automatisation sont de simples boucles logiques, pas des erreurs d’IA.")},
 {k:"order",q:_("An automation misbehaves. Put the response in order.","Une automatisation déraille. Remettez la réponse dans l’ordre."),
  items:_(["Stop it with the kill switch","Check the logs for scope and cause","Contain the effects, such as apologizing to suppliers","Fix the logic and add a guardrail","Restart with monitoring and tell stakeholders"],["L’arrêter avec l’arrêt d’urgence","Consulter les journaux pour l’étendue et la cause","Limiter les effets, par exemple s’excuser auprès des fournisseurs","Corriger la logique et ajouter un garde-fou","Redémarrer sous surveillance et informer les parties prenantes"]),
  w:_("Stop, understand, contain, fix, restart. The same as any incident.","Arrêter, comprendre, contenir, corriger, redémarrer. Comme tout incident.")}
 ]},
{id:"ai3m3l2",min:10,t:_("Capstone: launch the triage workflow","Projet final : lancer le workflow de tri"),
 goals:_(["Run a pilot","Set acceptance criteria","Hand over with an owner"],["Mener un pilote","Fixer des critères d’acceptation","Transmettre avec un responsable"]),
 steps:[
 {k:"vis",v:"deck",h:_("Pilot on 200 questionnaires","Pilote sur 200 questionnaires"),
  slides:[
  {l:"bars",h:_("Pilot against acceptance criteria","Pilote face aux critères d’acceptation"),rows:[{lab:_("Fields extracted correctly (target 95%)","Champs extraits correctement (cible 95 %)"),v:96,val:_("96%","96 %")},{lab:_("Real risks flagged (target 98%)","Risques réels signalés (cible 98 %)"),v:94,val:_("94%","94 %")},{lab:_("Sent to analyst queue","Envoyés à la file analyste"),v:31,val:_("31%","31 %")}]}]},
 {k:"mcq",q:_("Extraction meets its target, but only 94% of real risks are flagged against a 98% target. What do you do?","L’extraction atteint sa cible, mais seuls 94 % des risques réels sont signalés pour une cible de 98 %. Que faites-vous ?"),
  o:_(["Hold launch and study the missed risks","Launch now, since extraction passed","Lower the target to 94% and launch","Remove risk flagging from the scope"],["Différer et étudier les risques manqués","Lancer, puisque l’extraction est validée","Baisser la cible à 94 % et lancer","Retirer le signalement des risques"]),a:0,
  w:_("Missing a forced labour risk costs far more than reviewing an extra file. Fix the misses, often by tightening the instructions or routing more cases to people, then retest.","Manquer un risque de travail forcé coûte bien plus que revoir un dossier de plus. Corrigez les manques, souvent en resserrant les consignes ou en orientant plus de cas vers les personnes, puis retestez.")},
 {k:"fill",q:_("Complete the handover note.","Complétez la note de passation."),
  text:_("The workflow has a named {0}, daily {1} on volume and errors, a weekly {2} of auto-filed items, and a documented {3} for stopping it.","Le workflow a un {0} nommé, des {1} quotidiennes sur volume et erreurs, un {2} hebdomadaire des éléments classés automatiquement, et une procédure d’{3} documentée."),
  bank:_(["owner","alerts","spot check","kill switch","sponsor","emails","party","upgrade"],["responsable","alertes","sondage","arrêt d’urgence","sponsor","courriels","fête","mise à niveau"]),a:[0,1,2,3],
  w:_("Automations without owners decay quietly until something breaks.","Les automatisations sans responsable se dégradent en silence jusqu’à la panne.")}
 ]}
],
quiz:[
 {q:_("Most automation incidents come from…","La plupart des incidents d’automatisation viennent…"),o:_(["Plain logic loops","Model hallucinations","Slow internet","Too many users"],["De simples boucles logiques","Des hallucinations du modèle","D’internet lent","De trop d’utilisateurs"]),a:0,w:_("Like the weekend loop.","Comme la boucle du week-end.")},
 {q:_("The first step when an automation misbehaves is…","La première étape quand une automatisation déraille est…"),o:_(["Stop it","Rewrite it","Blame the vendor","Email suppliers"],["L’arrêter","La réécrire","Accuser l’éditeur","Écrire aux fournisseurs"]),a:0,w:_("Kill switch.","Arrêt d’urgence.")},
 {q:_("An acceptance criterion missed on risk flagging means…","Un critère d’acceptation manqué sur le signalement des risques signifie…"),o:_(["Hold launch and fix it","Launch anyway","Lower the target","Remove the criterion"],["Différer et corriger","Lancer quand même","Baisser la cible","Retirer le critère"]),a:0,w:_("Misses are costly.","Les manques coûtent cher.")},
 {q:_("Logs should record…","Les journaux doivent enregistrer…"),o:_(["Inputs, outputs and approvals","Only the start time","Only the errors","Nothing personal ever"],["Entrées, sorties et validations","Seulement l’heure de début","Seulement les erreurs","Jamais rien de personnel"]),a:0,w:_("Audit trail.","Piste d’audit.")}
]};

const EX=[
{q:_("What are the three building blocks of a typical automation?","Quels sont les trois éléments d’une automatisation type ?"),o:_(["Trigger, actions and routing","Model, prompt and chat","Server, password and invoice","Agent, dataset and chart"],["Déclencheur, actions et orientation","Modèle, requête et chat","Serveur, mot de passe et facture","Agent, données et graphique"]),a:0,w:_("Plus AI steps where needed.","Plus des étapes IA si besoin.")},
{q:_("Which task is best handled by a plain rule?","Quelle tâche se traite le mieux par une simple règle ?"),o:_(["Sending a reminder after 14 days","Summarizing free-text answers","Judging a supplier’s risk","Reading varied scanned PDFs"],["Relancer après 14 jours","Résumer des réponses libres","Juger le risque d’un fournisseur","Lire des PDF numérisés variés"]),a:0,w:_("Fixed logic.","Logique fixe.")},
{q:_("Which signs make a task a good automation candidate?","Quels signes rendent une tâche propice à l’automatisation ?"),o:_(["It repeats often","Inputs arrive in a known place","Errors are easy to catch","Every case needs fresh judgment"],["Elle se répète souvent","Les entrées arrivent à un endroit connu","Les erreurs sont faciles à repérer","Chaque cas exige un jugement nouveau"]),a:[0,1,2],w:_("Frequent, structured, forgiving.","Fréquente, structurée, tolérante.")},
{q:_("1,400 questionnaires save 20 minutes each. About how many hours is that?","1 400 questionnaires font gagner 20 minutes chacun. Environ combien d’heures ?"),o:_(["467","280","1,400","933"],["467","280","1 400","933"]),a:0,w:_("28,000 ÷ 60.","28 000 ÷ 60.")},
{q:_("What cost is most often missing from automation business cases?","Quel coût manque le plus souvent dans les dossiers de rentabilité ?"),o:_(["Time spent reviewing outputs","The tool’s licence fee","The volume of items","The sponsor’s salary"],["Le temps de revue des résultats","Le prix de la licence de l’outil","Le volume annuel d’éléments","Le salaire du sponsor du projet"]),a:0,w:_("Plus maintenance.","Plus la maintenance.")},
{q:_("What distinguishes an agent from a workflow?","Qu’est-ce qui distingue un agent d’un workflow ?"),o:_(["The model chooses the next step","It never uses any tools","It only runs once a year","It cannot call other apps"],["Le modèle choisit l’étape suivante","Il n’utilise jamais d’outils","Il ne tourne qu’une fois par an","Il ne peut appeler d’autres applications"]),a:0,w:_("Autonomy.","Autonomie.")},
{q:_("When the steps of a process are known, which design is usually best?","Quand les étapes d’un processus sont connues, quelle conception est en général la meilleure ?"),o:_(["A workflow","A fully autonomous agent","A fine-tuned model","A new chatbot"],["Un workflow","Un agent totalement autonome","Un modèle ajusté","Un nouveau chatbot"]),a:0,w:_("Predictable and testable.","Prévisible et testable.")},
{q:_("Which task suits an agent best?","Quelle tâche convient le mieux à un agent ?"),o:_(["Researching an unknown supplier across sources","Renaming files by supplier ID","Saving attachments to a folder","Sending reminders on a fixed date"],["Se renseigner sur un fournisseur inconnu via plusieurs sources","Renommer des fichiers selon l’identifiant fournisseur","Enregistrer les pièces jointes dans un dossier","Relancer les fournisseurs à une date fixe"]),a:0,w:_("Open-ended steps.","Étapes ouvertes.")},
{q:_("What does autonomy add to a system?","Qu’ajoute l’autonomie à un système ?"),o:_(["Flexibility, plus cost and new failure modes","Guaranteed accuracy at no extra cost","Lower latency in every case","Freedom from any need for review"],["De la souplesse, plus coût et nouveaux risques","Une exactitude garantie sans surcoût","Moins de délai dans tous les cas","L’absence de tout besoin de revue"]),a:0,w:_("Use where it earns its place.","Là où elle se justifie.")},
{q:_("Why ask AI steps for structured outputs?","Pourquoi demander des sorties structurées aux étapes IA ?"),o:_(["Later steps can check and route them","They look better in emails","They make the model creative","They remove the need for rules"],["Les étapes suivantes peuvent les vérifier et orienter","Elles rendent mieux dans les courriels","Elles rendent le modèle créatif","Elles suppriment le besoin de règles"]),a:0,w:_("A form, not prose.","Un formulaire, pas de la prose.")},
{q:_("An AI step reports 48,000 tCO₂e for a 12-person importer. What should happen?","Une étape IA indique 48 000 tCO₂e pour un importateur de 12 personnes. Que doit-il se passer ?"),o:_(["Route it to an analyst","File it automatically","Delete the supplier record","Email the figure to the client"],["L’orienter vers un analyste","Le classer automatiquement","Supprimer la fiche fournisseur","Envoyer le chiffre au client"]),a:0,w:_("Out of range.","Hors fourchette.")},
{q:_("Why should AI steps quote evidence for each flag?","Pourquoi les étapes IA doivent-elles citer une preuve pour chaque signalement ?"),o:_(["So people can verify flags quickly","To make the outputs longer","To lower the cost of the model","To skip analyst review entirely"],["Pour que l’on vérifie vite les signalements","Pour allonger les résultats","Pour réduire le coût du modèle","Pour sauter la revue analyste"]),a:0,w:_("Check here.","Vérifier ici.")},
{q:_("What is the purpose of spot checks on auto-filed items?","À quoi servent les contrôles par sondage des éléments classés automatiquement ?"),o:_(["Catch errors that passed the rules","Replace the analyst queue","Speed up the workflow","Train new analysts"],["Repérer les erreurs passées entre les règles","Remplacer entièrement la file analyste","Accélérer nettement le workflow","Former les nouveaux analystes"]),a:0,w:_("Quality over time.","Qualité dans la durée.")},
{q:_("What caused the weekend email loop?","Qu’est-ce qui a causé la boucle de courriels du week-end ?"),o:_(["Auto-replies triggering reminders","A model hallucination","A server outage","A supplier hacking the inbox"],["Des réponses automatiques déclenchant des relances","Une hallucination du modèle de langage","Une panne prolongée du serveur","Un fournisseur piratant la boîte de réception"]),a:0,w:_("Plain logic loop.","Simple boucle logique.")},
{q:_("Which guardrails belong in every automation?","Quels garde-fous appartiennent à toute automatisation ?"),o:_(["Limits on actions and spend","Alerts on unusual volumes","A kill switch with an owner","Unlimited retries on failure"],["Des limites d’actions et de dépense","Des alertes sur volumes inhabituels","Un arrêt d’urgence avec responsable","Des relances illimitées en cas d’échec"]),a:[0,1,2],w:_("Limit, alert, stop.","Limiter, alerter, arrêter.")},
{q:_("What is the first step when an automation misbehaves?","Quelle est la première étape quand une automatisation déraille ?"),o:_(["Stop it","Fix the code","Inform the board","Delete the logs"],["L’arrêter","Corriger le code","Informer le conseil","Effacer les journaux"]),a:0,w:_("Then understand, contain, fix.","Puis comprendre, contenir, corriger.")},
{q:_("What should automation logs record?","Que doivent enregistrer les journaux d’automatisation ?"),o:_(["Inputs, outputs, decisions and approvals","Only the start and end times","Only the errors raised","Only the model’s name"],["Entrées, sorties, décisions et validations","Seulement les heures de début et de fin","Seulement les erreurs","Seulement le nom du modèle"]),a:0,w:_("Audit trail.","Piste d’audit.")},
{q:_("The pilot flags 94% of real risks against a 98% target. What do you do?","Le pilote signale 94 % des risques réels pour une cible de 98 %. Que faites-vous ?"),o:_(["Hold launch and fix the misses","Launch, since extraction passed","Lower the target to 94%","Drop risk flagging"],["Différer et corriger les manques","Lancer, puisque l’extraction passe","Baisser la cible à 94 %","Abandonner le signalement"]),a:0,w:_("Misses are costly.","Les manques coûtent cher.")},
{q:_("Why should every automation have a named owner?","Pourquoi chaque automatisation doit-elle avoir un responsable nommé ?"),o:_(["Unowned automations decay unnoticed","Vendors require it by contract","It lowers licence costs","It doubles the speed"],["Sans responsable, elles se dégradent en silence","Les éditeurs l’exigent par contrat","Cela réduit les coûts de licence","Cela double la vitesse"]),a:0,w:_("Someone watches it.","Quelqu’un la surveille.")},
{q:_("In the triage workflow, which items go to the analyst queue?","Dans le workflow de tri, quels éléments vont à la file analyste ?"),o:_(["Any risk flag or missing key field","Only items from large suppliers","Only items received on Mondays","None, all are filed automatically"],["Tout signalement ou champ clé manquant","Seulement ceux des grands fournisseurs","Seulement ceux reçus le lundi","Aucun, tout est classé automatiquement"]),a:0,w:_("Plus out-of-range figures.","Plus les chiffres hors fourchette.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.ai3={id:"ai3",label:_("AI TRACK · COURSE 3","PARCOURS IA · COURS 3"),
 t:_("Automation and AI Agents","Automatisation et agents IA"),
 d:_("Triggers, actions and AI steps, choosing what to automate, net-savings business cases, workflows versus agents, structured outputs and human checkpoints, guardrails, logs, kill switches and incident response, then a pilot with acceptance criteria. You automate supplier ESG questionnaire triage for a retail client.","Déclencheurs, actions et étapes IA, le choix de ce qu’il faut automatiser, des dossiers de rentabilité en gains nets, workflows contre agents, sorties structurées et contrôles humains, garde-fous, journaux, arrêt d’urgence et gestion d’incident, puis un pilote avec critères d’acceptation. Vous automatisez le tri des questionnaires ESG fournisseurs d’un distributeur."),
 case:{icon:"⚙️",name:"Brightwater × Verdel",h:_("1,400 questionnaires, six weeks of reading","1 400 questionnaires, six semaines de lecture"),p:_("You design a triage workflow, decide where AI helps and where rules do, survive a weekend email loop, and hold the launch until risk flagging meets its target.","Vous concevez un workflow de tri, décidez où l’IA aide et où les règles suffisent, gérez une boucle de courriels un week-end, et différez le lancement jusqu’à ce que le signalement des risques atteigne sa cible.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ai3=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("ai3");
})();
