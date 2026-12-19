/* Automation and AI Agents (aia), modules 1 and 2. Dec 2026. Rebuilt AI track, course 5 (replaces ai3 on approval).
   Sources: see courses/aia.js. Case company, people and figures are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIA_P=window.AIA_P||{
 LINA:{name:_("Lina Moussaoui","Lina Moussaoui"),role:_("Chief operating officer","Directrice des opérations"),c:"#3F6FB5"},
 THEO:{name:_("Théo Garnier","Théo Garnier"),role:_("Finance manager","Responsable financier"),c:"#B86B3C"},
 KHADIJA:{name:_("Khadija Alami","Khadija Alami"),role:_("Sustainability coordinator","Coordinatrice développement durable"),c:"#2E8B6E"},
 PAUL:{name:_("Paul Tremblay","Paul Tremblay"),role:_("Guest relations manager, Quebec City","Responsable relation clients, Québec"),c:"#A8576A"},
 YANIS:{name:_("Yanis Berrada","Yanis Berrada"),role:_("Automation developer","Développeur automatisation"),c:"#7A5BA8"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIA_M=window.AIA_M||[];

M[0]={id:"aiam1",t:_("From chat to agents","Du chat aux agents"),
lessons:[
{id:"aiam1l1",min:10,t:_("Workflows and agents","Workflows et agents"),
 goals:_(["Tell a fixed workflow from an agent","Know what each does well","Pick the simpler option when it is enough"],["Distinguer un workflow fixe d’un agent","Savoir ce que chacun fait bien","Choisir l’option la plus simple quand elle suffit"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who decides the next step?","Qui décide de l’étape suivante ?"),
  c:_("Solenne Hotels runs nine hotels in Marrakech, Nice and Quebec City, with 1,100 staff. Its teams spend hours each week on invoices, supplier questionnaires, guest complaints and monthly energy reports. You lead the programme to automate this work with AI, safely.","Solenne Hotels exploite neuf hôtels à Marrakech, Nice et Québec, avec 1 100 salariés. Ses équipes passent des heures chaque semaine sur factures, questionnaires fournisseurs, réclamations clients et rapports énergie mensuels. Vous pilotez le programme qui automatise ce travail avec l’IA, en sécurité."),
  slides:[
  {l:"dialog",scene:_("Solenne’s first automation meeting","La première réunion automatisation de Solenne"),lines:[
   say(P.LINA,"A vendor wants to sell us “autonomous agents” for everything.","Un fournisseur veut nous vendre des « agents autonomes » pour tout."),
   you("Most of our tasks follow the same steps every time. Those need a workflow, not an agent.","La plupart de nos tâches suivent les mêmes étapes à chaque fois. Il leur faut un workflow, pas un agent.")]},
  {l:"compare",neutral:true,h:_("Workflow or agent","Workflow ou agent"),
   left:{h:_("Workflow","Workflow"),items:_(["Steps set in advance by people","AI used inside a step","Predictable, easy to test"],["Étapes fixées à l’avance par des personnes","L’IA utilisée dans une étape","Prévisible, facile à tester"])},
   right:{h:_("Agent","Agent"),items:_(["The model chooses the next step","Uses tools in a loop toward a goal","Flexible, harder to predict"],["Le modèle choisit l’étape suivante","Utilise des outils en boucle vers un but","Souple, moins prévisible"])}},
  {l:"flow",h:_("A workflow with one AI step: supplier invoices","Un workflow avec une étape IA : factures fournisseurs"),steps:[
   {h:_("Trigger","Déclencheur"),p:_("Invoice arrives in the mailbox.","La facture arrive dans la boîte.")},
   {h:_("AI step","Étape IA"),p:_("Extract supplier, amount, VAT, date.","Extraire fournisseur, montant, TVA, date.")},
   {h:_("Rule","Règle"),p:_("Match to purchase order; flag gaps.","Rapprocher du bon de commande ; signaler les écarts.")},
   {h:_("Person","Personne"),p:_("Approves payment.","Valide le paiement.")}]},
  {l:"big",kick:_("Start simple","Commencer simple"),big:_("Use the simplest set-up that works: a rule if rules suffice, a workflow with an AI step if one step needs judgement, an agent only when the path truly cannot be known in advance.","Prenez la configuration la plus simple qui marche : une règle si les règles suffisent, un workflow avec étape IA si une étape demande du jugement, un agent seulement si le chemin est vraiment imprévisible."),sub:_("Each step up adds cost, risk and testing.","Chaque marche ajoute coût, risque et tests.")}]},
 {k:"sort",q:_("Rule, workflow with an AI step, or agent?","Règle, workflow avec étape IA, ou agent ?"),cats:_(["Simple rule","Workflow with AI step","Agent"],["Règle simple","Workflow avec étape IA","Agent"]),
  items:[[_("Move invoices over €10,000 to the CFO’s queue","Envoyer les factures de plus de 10 000 € au directeur financier"),0],[_("Read each invoice and extract amount and VAT","Lire chaque facture et extraire montant et TVA"),1],[_("Research a new supplier across websites and registers, then draft a risk note","Rechercher un nouveau fournisseur sur sites et registres, puis rédiger une note de risque"),2],[_("Sort guest complaints by topic","Classer les réclamations par thème"),1],[_("Send the energy report on the 5th of each month","Envoyer le rapport énergie le 5 de chaque mois"),0]],
  w:_("Fixed conditions are rules. One judgement inside fixed steps is a workflow with an AI step. Open-ended research where the path changes each time suits an agent.","Les conditions fixes sont des règles. Un jugement dans des étapes fixes, c’est un workflow avec étape IA. Une recherche ouverte au chemin changeant convient à un agent.")},
 {k:"mcq",q:_("What defines an agent?","Qu’est-ce qui définit un agent ?"),
  o:_(["The model decides which step and tool come next","It uses the newest and largest AI model","It runs without any human involved at all","It is sold by a specialist agent vendor"],["Le modèle décide de l’étape et de l’outil suivants","Il utilise le modèle d’IA le plus récent et le plus gros","Il tourne sans aucune intervention humaine","Il est vendu par un éditeur spécialisé en agents"]),a:0,
  w:_("The difference is who decides the path. An agent can still have human checkpoints; a workflow can use a large model inside one step.","La différence est qui décide du chemin. Un agent peut avoir des points de contrôle humains ; un workflow peut utiliser un gros modèle dans une étape.")}
 ]},
{id:"aiam1l2",min:10,t:_("What an agent is made of","De quoi est fait un agent"),
 goals:_(["Name the parts of an agent","Explain the loop of plan, act and check","Define when an agent must stop"],["Nommer les éléments d’un agent","Expliquer la boucle planifier, agir, vérifier","Définir quand un agent doit s’arrêter"]),
 steps:[
 {k:"vis",v:"deck",h:_("Inside the supplier research agent","Dans l’agent de recherche fournisseurs"),
  slides:[
  {l:"icons",h:_("The parts of an agent","Les éléments d’un agent"),items:[
   {ic:"target",h:_("Goal and instructions","But et consignes"),p:_("What to achieve, rules, what not to do.","Quoi atteindre, règles, interdits.")},
   {ic:"factory",h:_("Tools","Outils"),p:_("Web search, registers, the supplier database.","Recherche web, registres, base fournisseurs.")},
   {ic:"clock",h:_("Limits","Limites"),p:_("Steps, time and budget before it must stop.","Étapes, temps et budget avant arrêt.")}]},
  {l:"flow",h:_("The agent loop","La boucle de l’agent"),steps:[
   {h:_("Plan","Planifier"),p:_("Decide the next step toward the goal.","Décider de l’étape suivante.")},
   {h:_("Act","Agir"),p:_("Call a tool: search, read, query.","Appeler un outil : chercher, lire, interroger.")},
   {h:_("Check","Vérifier"),p:_("Is the goal met? Is a limit reached?","But atteint ? Limite atteinte ?")},
   {h:_("Stop or repeat","Arrêter ou répéter"),p:_("Deliver, ask a person, or loop again.","Livrer, demander, ou reboucler.")}]},
  {l:"dialog",scene:_("The first test run","Le premier essai"),lines:[
   say(P.YANIS,"The agent ran 140 searches on one laundry supplier and never wrote the note.","L’agent a fait 140 recherches sur un fournisseur de blanchisserie sans jamais rédiger la note."),
   you("No stop condition. Twenty searches at most, then it writes what it has and lists what it could not find.","Pas de condition d’arrêt. Vingt recherches au plus, puis il rédige ce qu’il a et liste ce qu’il n’a pas trouvé.")]},
  {l:"big",kick:_("Stopping is a design choice","S’arrêter est un choix de conception"),big:_("Every agent needs a clear finish: goal reached, limit reached, or a question only a person can answer. Without it, agents loop, spend and drift.","Chaque agent a besoin d’une fin claire : but atteint, limite atteinte, ou question qu’une personne seule peut trancher. Sans cela, il boucle, dépense et dérive."),sub:_("“I could not find X” is a useful result.","« Je n’ai pas trouvé X » est un résultat utile.")}]},
 {k:"order",q:_("Put the agent loop in order.","Remettez la boucle de l’agent dans l’ordre."),
  items:_(["Plan the next step toward the goal","Call a tool to act","Check whether the goal or a limit is reached","Deliver, ask a person, or start the loop again"],["Planifier l’étape suivante vers le but","Appeler un outil pour agir","Vérifier si le but ou une limite est atteint","Livrer, demander à une personne, ou reboucler"]),
  w:_("Plan, act, check, then stop or repeat. The check is where limits and human hand-offs live.","Planifier, agir, vérifier, puis arrêter ou répéter. C’est à la vérification que vivent limites et passages de relais.")},
 {k:"multi",q:_("Which are good stop conditions for the supplier agent?","Quelles sont de bonnes conditions d’arrêt pour l’agent fournisseurs ?"),
  o:_(["All five questions in the template answered","Twenty searches done","A finding that needs a person’s judgement","When the model feels confident"],["Les cinq questions du modèle traitées","Vingt recherches faites","Un constat qui exige un jugement humain","Quand le modèle se sent sûr de lui"]),a:[0,1,2],
  w:_("Stop conditions must be checkable: a completed template, a count, a type of finding. A model’s confidence is not a reliable signal.","Les conditions d’arrêt doivent être vérifiables : modèle rempli, compteur, type de constat. La confiance du modèle n’est pas un signal fiable.")}
 ]},
{id:"aiam1l3",min:10,t:_("Choosing what to automate","Choisir quoi automatiser"),
 goals:_(["Estimate time saved before building","Weigh time saved against risk and upkeep","Rank candidate tasks"],["Estimer le temps gagné avant de construire","Peser le temps gagné face au risque et à la maintenance","Classer les tâches candidates"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four candidates","Quatre candidats"),
  slides:[
  {l:"bars",h:_("Hours per month today","Heures par mois aujourd’hui"),rows:[
   {lab:_("Supplier invoices","Factures fournisseurs"),val:_("120 h","120 h"),v:120},
   {lab:_("Guest complaint sorting","Tri des réclamations"),val:_("60 h","60 h"),v:60},
   {lab:_("Monthly energy report","Rapport énergie mensuel"),val:_("24 h","24 h"),v:24},
   {lab:_("Supplier ESG questionnaires","Questionnaires ESG fournisseurs"),val:_("40 h","40 h"),v:40}],
   note:_("Measured by the teams over one month.","Mesuré par les équipes sur un mois.")},
  {l:"sim",h:_("Is it worth automating?","Faut-il automatiser ?"),
   inputs:[{k:"n",lab:_("Tasks per month","Tâches par mois"),min:10,max:3000,step:10,v:1500},{k:"m",lab:_("Minutes per task today","Minutes par tâche aujourd’hui"),min:1,max:60,step:1,v:5},{k:"r",lab:_("Minutes per task to review","Minutes de relecture par tâche"),min:0,max:30,step:1,v:1}],
   outs:[{lab:_("Hours saved per month","Heures gagnées par mois"),f:"n*(m-r)/60",d:0,unit:"h",max:1500}]},
  {l:"dialog",scene:_("The energy report","Le rapport énergie"),lines:[
   say(P.KHADIJA,"The energy report takes 24 hours a month, but it goes to the board and the bank.","Le rapport énergie prend 24 heures par mois, mais il va au conseil et à la banque."),
   you("Then we automate the data collection, not the commentary. Errors there carry the highest cost.","Alors on automatise la collecte des données, pas le commentaire. Les erreurs y coûtent le plus.")]},
  {l:"icons",h:_("Beyond hours saved","Au-delà des heures gagnées"),items:[
   {ic:"alert",h:_("Cost of an error","Coût d’une erreur"),p:_("Who sees a mistake, and what it costs.","Qui voit l’erreur, et ce qu’elle coûte.")},
   {ic:"recycle",h:_("Upkeep","Maintenance"),p:_("Formats, systems and models change.","Formats, systèmes et modèles changent.")},
   {ic:"check",h:_("Stability","Stabilité"),p:_("Same steps every time, or new cases weekly?","Mêmes étapes, ou cas nouveaux chaque semaine ?")}]}]},
 {k:"num",q:_("1,500 invoices a month at 5 minutes each. Automation leaves 1 minute of review per invoice. Hours saved per month?","1 500 factures par mois à 5 minutes chacune. L’automatisation laisse 1 minute de relecture par facture. Heures gagnées par mois ?"),a:100,tol:0.5,unit:_("hours","heures"),
  h:_("1,500 × (5 − 1) minutes, then ÷ 60.","1 500 × (5 − 1) minutes, puis ÷ 60.")
  ,w:_("6,000 minutes, 100 hours a month. Counting review time keeps the estimate honest.","6 000 minutes, soit 100 heures par mois. Compter la relecture garde l’estimation honnête.")},
 {k:"mcq",q:_("Which task should come first?","Quelle tâche doit passer en premier ?"),
  o:_(["Supplier invoices: frequent, stable, reviewed before payment","The board energy report: highest visibility","Supplier ESG questionnaires: most tedious work","Guest replies sent without review: fastest gain"],["Les factures : fréquentes, stables, relues avant paiement","Le rapport énergie du conseil : le plus visible","Les questionnaires ESG : le travail le plus pénible","Les réponses clients sans relecture : gain le plus rapide"]),a:0,
  w:_("High volume, stable steps and a natural review point make invoices the safest strong win. Visibility and tedium are not reasons to go first.","Volume élevé, étapes stables et point de relecture naturel font des factures le gain le plus sûr. Visibilité et pénibilité ne sont pas des raisons de commencer.")}
 ]}
],
quiz:[
 {q:_("In a workflow, who decides the steps?","Dans un workflow, qui décide des étapes ?"),o:_(["People, in advance","The model, at run time","The supplier","Nobody"],["Les personnes, à l’avance","Le modèle, pendant l’exécution","Le fournisseur","Personne"]),a:0,w:_("Agents decide at run time.","Les agents décident en cours de route.")},
 {q:_("An agent needs…","Un agent a besoin…"),o:_(["A goal, tools and stop limits","Only a powerful model","No instructions","Unlimited budget"],["D’un but, d’outils et de limites d’arrêt","Seulement d’un modèle puissant","D’aucune consigne","D’un budget illimité"]),a:0,w:_("Limits stop loops.","Les limites arrêtent les boucles.")},
 {q:_("The simplest set-up that works is…","La configuration la plus simple qui marche est…"),o:_(["The right starting point","Always too weak","Only for small firms","An agent"],["Le bon point de départ","Toujours trop faible","Réservée aux petites entreprises","Un agent"]),a:0,w:_("Less cost, less risk.","Moins de coût, moins de risque.")},
 {q:_("Hours saved should count…","Les heures gagnées doivent compter…"),o:_(["Review time that remains","Only the old time","Vendor estimates","Nothing else"],["Le temps de relecture restant","Seulement l’ancien temps","Les estimations du fournisseur","Rien d’autre"]),a:0,w:_("Honest estimate.","Estimation honnête.")}
]};

M[1]={id:"aiam2",t:_("Designing automations","Concevoir les automatisations"),
lessons:[
{id:"aiam2l1",min:10,t:_("Map the process first","Cartographier le processus d’abord"),
 goals:_(["Map a process as it really runs","Find the steps that cause delay and errors","Fix the process before automating it"],["Cartographier un processus tel qu’il tourne vraiment","Trouver les étapes qui causent retards et erreurs","Corriger le processus avant de l’automatiser"]),
 steps:[
 {k:"vis",v:"deck",h:_("How invoices really move","Comment les factures circulent vraiment"),
  slides:[
  {l:"dialog",scene:_("Walking the process","Parcourir le processus"),lines:[
   say(P.THEO,"The procedure says invoices go straight to accounts payable.","La procédure dit que les factures vont directement à la comptabilité."),
   say(P.YANIS,"In practice, Nice prints them for the manager to sign, then scans them back.","En pratique, Nice les imprime pour signature du directeur, puis les rescanne."),
   you("Automating that would just make the printing faster. We map what really happens first.","Automatiser ça accélérerait juste l’impression. On cartographie d’abord ce qui se passe vraiment.")]},
  {l:"flow",h:_("Mapping in four moves","Cartographier en quatre temps"),steps:[
   {h:_("Follow","Suivre"),p:_("Ten real invoices, start to end.","Dix vraies factures, du début à la fin.")},
   {h:_("Time","Chronométrer"),p:_("Work time and waiting time.","Temps de travail et temps d’attente.")},
   {h:_("Find","Repérer"),p:_("Rework, duplicates, printouts.","Reprises, doublons, impressions.")},
   {h:_("Simplify","Simplifier"),p:_("Remove steps before automating.","Retirer des étapes avant d’automatiser.")}]},
  {l:"bars",h:_("Where a Nice invoice spends its 9 days","Où une facture de Nice passe ses 9 jours"),rows:[
   {lab:_("Waiting for signature","Attente de signature"),val:_("5 days","5 jours"),v:5},
   {lab:_("Waiting for a missing order number","Attente d’un numéro de commande"),val:_("3 days","3 jours"),v:3},
   {lab:_("Actual work","Travail effectif"),val:_("1 day","1 jour"),v:1}],
   note:_("Automation speeds up work; most delay is waiting.","L’automatisation accélère le travail ; l’essentiel du délai est de l’attente.")},
  {l:"big",kick:_("Fix, then automate","Corriger, puis automatiser"),big:_("Electronic approval and a rule that suppliers must quote an order number remove 8 of 9 days, before any AI is involved.","Une validation électronique et l’obligation de citer un numéro de commande retirent 8 jours sur 9, avant toute IA."),sub:_("Automating a broken process produces broken results faster.","Automatiser un processus cassé produit des résultats cassés plus vite.")}]},
 {k:"mcq",q:_("What should Solenne change before automating invoices in Nice?","Que doit changer Solenne avant d’automatiser les factures de Nice ?"),
  o:_(["Replace printed signatures with electronic approval","Buy a faster scanner for the Nice hotel","Add an AI step that reads the scanned signature","Ask managers to sign printed invoices faster"],["Remplacer la signature papier par une validation électronique","Acheter un scanner plus rapide pour Nice","Ajouter une IA qui lit la signature scannée","Demander aux directeurs de signer plus vite"]),a:0,
  w:_("The printing loop is waste. Removing it beats speeding it up, and it leaves a cleaner process to automate.","La boucle d’impression est un gaspillage. La retirer vaut mieux que l’accélérer, et laisse un processus plus propre à automatiser.")},
 {k:"sort",q:_("Work time or waiting time?","Temps de travail ou temps d’attente ?"),cats:_(["Work","Waiting"],["Travail","Attente"]),
  items:[[_("Keying the invoice into the system","Saisir la facture dans le système"),0],[_("Invoice sits in the manager’s tray","La facture dort dans la bannette du directeur"),1],[_("Checking the amount against the order","Comparer le montant à la commande"),0],[_("Email to the supplier waits for a reply","Le courriel au fournisseur attend une réponse"),1]],
  w:_("Automation shortens work time. Waiting time needs process changes: approvals, rules, deadlines.","L’automatisation réduit le temps de travail. L’attente demande des changements de processus : validations, règles, délais.")}
 ]},
{id:"aiam2l2",min:10,t:_("Rules for rules, AI for judgement","Des règles pour les règles, l’IA pour le jugement"),
 goals:_(["Assign each step to code, rules or AI","Keep calculations out of the model","Validate AI outputs with rules"],["Attribuer chaque étape au code, aux règles ou à l’IA","Garder les calculs hors du modèle","Valider les résultats de l’IA par des règles"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who does what in the energy report","Qui fait quoi dans le rapport énergie"),
  slides:[
  {l:"compare",neutral:true,h:_("Rules and code, or AI","Règles et code, ou IA"),
   left:{h:_("Rules and code","Règles et code"),items:_(["Sums, conversions, thresholds","Same input, same output","Cheap and testable"],["Sommes, conversions, seuils","Même entrée, même sortie","Peu coûteux et testable"])},
   right:{h:_("AI","IA"),items:_(["Reading messy documents","Classifying free text","Drafting a first comment"],["Lire des documents désordonnés","Classer du texte libre","Rédiger un premier commentaire"])}},
  {l:"dialog",scene:_("A wrong total","Un total faux"),lines:[
   say(P.KHADIJA,"The draft report says 1.9 GWh for the group. The meters add up to 2.3.","Le projet de rapport dit 1,9 GWh pour le groupe. Les compteurs donnent 2,3."),
   you("The model added the figures itself. Sums go to code; the model only writes the comment around them.","Le modèle a fait l’addition lui-même. Les sommes vont au code ; le modèle n’écrit que le commentaire autour.")]},
  {l:"flow",h:_("The energy report, rebuilt","Le rapport énergie, reconstruit"),steps:[
   {h:_("Collect","Collecter"),p:_("Code pulls meter data from nine hotels.","Le code récupère les compteurs des neuf hôtels.")},
   {h:_("Compute","Calculer"),p:_("Code sums, converts, compares to last year.","Le code additionne, convertit, compare.")},
   {h:_("Check","Contrôler"),p:_("Rules flag gaps and outliers.","Des règles signalent trous et écarts.")},
   {h:_("Comment","Commenter"),p:_("AI drafts text from the computed table.","L’IA rédige à partir du tableau calculé.")}]},
  {l:"icons",h:_("Rules that check AI outputs","Des règles qui contrôlent l’IA"),items:[
   {ic:"check",h:_("Format","Format"),p:_("Date is a date; amount is a number.","La date est une date ; le montant un nombre.")},
   {ic:"scale",h:_("Consistency","Cohérence"),p:_("Net + VAT = total, to the cent.","HT + TVA = TTC, au centime.")},
   {ic:"search",h:_("Known values","Valeurs connues"),p:_("Supplier exists in the supplier list.","Le fournisseur existe dans la liste.")}]}]},
 {k:"sort",q:_("Code and rules, or AI?","Code et règles, ou IA ?"),cats:_(["Code and rules","AI"],["Code et règles","IA"]),
  items:[[_("Add up nine hotels’ electricity","Additionner l’électricité des neuf hôtels"),0],[_("Read amounts from scanned invoices","Lire les montants de factures scannées"),1],[_("Convert gas m³ to kWh","Convertir le gaz de m³ en kWh"),0],[_("Classify a guest complaint as food, noise or billing","Classer une réclamation : repas, bruit ou facturation"),1],[_("Check that net + VAT equals the total","Vérifier que HT + TVA = TTC"),0]],
  w:_("Arithmetic and fixed checks belong in code: exact and cheap. Reading and classifying messy language is where AI adds value.","Calculs et contrôles fixes vont au code : exact et peu coûteux. Lire et classer un langage désordonné, c’est là que l’IA apporte.")},
 {k:"mcq",q:_("The AI extracted net €840, VAT €168, total €1,080. What should happen?","L’IA a extrait HT 840 €, TVA 168 €, TTC 1 080 €. Que doit-il se passer ?"),
  o:_(["A rule flags it: 840 + 168 is 1,008, not 1,080","Pay €1,080, the total shown on the invoice","Ask the AI to read the invoice once more","Accept it: the difference is under 10%"],["Une règle la signale : 840 + 168 font 1 008, pas 1 080","Payer 1 080 €, le total de la facture","Demander à l’IA de relire la facture","Accepter : l’écart est inférieur à 10 %"]),a:0,
  w:_("A simple consistency rule catches the mismatch, whether the AI misread or the invoice is wrong. A person then looks at the original.","Une règle de cohérence simple détecte l’écart, que l’IA ait mal lu ou que la facture soit fausse. Une personne regarde alors l’original.")}
 ]},
{id:"aiam2l3",min:9,t:_("Human checkpoints","Les points de contrôle humains"),
 goals:_(["Place checkpoints where errors cost most","Show reviewers what they need to decide fast","Adjust checks as accuracy is proven"],["Placer les contrôles là où les erreurs coûtent le plus","Montrer aux relecteurs de quoi décider vite","Ajuster les contrôles à mesure que la précision est prouvée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where a person steps in","Où une personne intervient"),
  slides:[
  {l:"icons",h:_("Typical checkpoints","Points de contrôle typiques"),items:[
   {ic:"coin",h:_("Before money moves","Avant tout paiement"),p:_("Payments, refunds, credit notes.","Paiements, remboursements, avoirs.")},
   {ic:"mega",h:_("Before anything leaves","Avant toute sortie"),p:_("Emails to guests, reports to banks.","Courriels clients, rapports aux banques.")},
   {ic:"alert",h:_("On exceptions","Sur exception"),p:_("Low confidence, failed rule, new supplier.","Faible confiance, règle échouée, nouveau fournisseur.")}]},
  {l:"dialog",scene:_("Guest complaint replies","Les réponses aux réclamations"),lines:[
   say(P.PAUL,"Can the AI reply to complaints directly? We get 200 a month in Quebec City.","L’IA peut-elle répondre directement ? On en reçoit 200 par mois à Québec."),
   you("It drafts; your team reviews and sends. After three months of measured quality, routine thank-you replies can go out with sampling.","Elle rédige ; votre équipe relit et envoie. Après trois mois de qualité mesurée, les simples remerciements pourront partir avec échantillonnage.")]},
  {l:"compare",h:_("A review screen that slows people, or one that helps","Un écran de relecture qui freine, ou qui aide"),
   left:{h:_("Slows","Freine"),items:_(["Only the AI output, no source","No reason for the flag"],["Seulement le résultat IA, sans source","Aucune raison au signalement"])},
   right:{h:_("Helps","Aide"),items:_(["Original next to the extraction","Why it was flagged, in one line"],["L’original à côté de l’extraction","Pourquoi c’est signalé, en une ligne"])}},
  {l:"timeline",h:_("Earning less review","Mériter moins de relecture"),ev:[
   {d:_("Months 1–3","Mois 1 à 3"),t:_("Every draft reviewed; errors counted by type","Chaque projet relu ; erreurs comptées par type")},
   {d:_("Months 4–6","Mois 4 à 6"),t:_("Routine replies sampled 1 in 5, if errors stay low","Réponses courantes échantillonnées 1 sur 5, si les erreurs restent basses")},
   {d:_("Always","Toujours"),t:_("Compensation offers and legal threats reviewed","Offres de dédommagement et menaces juridiques relues")}]}]},
 {k:"multi",q:_("Where must a person always check?","Où une personne doit-elle toujours contrôler ?"),
  o:_(["Before a refund is paid","Before an offer of compensation is sent","When a rule check fails","Before a complaint is sorted by topic"],["Avant le paiement d’un remboursement","Avant l’envoi d’une offre de dédommagement","Quand un contrôle par règle échoue","Avant le classement d’une réclamation"]),a:[0,1,2],
  w:_("Money, commitments and failed checks need a person. Sorting by topic is internal and easy to correct.","Argent, engagements et contrôles échoués exigent une personne. Le classement par thème est interne et facile à corriger.")},
 {k:"mcq",q:_("When can routine replies move from full review to sampling?","Quand les réponses courantes peuvent-elles passer de la relecture totale à l’échantillonnage ?"),
  o:_(["After measured quality stays high for months","As soon as the team feels comfortable","When complaint volumes rise too high","When the vendor says the model improved"],["Quand une qualité mesurée reste haute pendant des mois","Dès que l’équipe se sent à l’aise","Quand le volume de réclamations devient trop élevé","Quand le fournisseur dit que le modèle s’est amélioré"]),a:0,
  w:_("Less review is earned with evidence, and stops again if errors rise. Workload or vendor claims are not evidence.","Moins de relecture se mérite par des preuves, et s’arrête si les erreurs remontent. La charge ou les dires du fournisseur ne sont pas des preuves.")}
 ]},
{id:"aiam2l4",min:9,t:_("Errors and exceptions","Erreurs et exceptions"),
 goals:_(["Plan for failures before they happen","Route exceptions to a named person","Make failures visible, never silent"],["Prévoir les pannes avant qu’elles arrivent","Orienter les exceptions vers une personne nommée","Rendre les pannes visibles, jamais silencieuses"]),
 steps:[
 {k:"vis",v:"deck",h:_("The invoices that vanished","Les factures disparues"),
  slides:[
  {l:"dialog",scene:_("A supplier calls","Un fournisseur appelle"),lines:[
   say(P.THEO,"A laundry supplier says three invoices are unpaid. They are nowhere in the system.","Un blanchisseur dit que trois factures sont impayées. Elles ne sont nulle part dans le système."),
   say(P.YANIS,"They were image files with no text. The extraction failed and the workflow skipped them.","C’étaient des images sans texte. L’extraction a échoué et le workflow les a sautées."),
   you("A failure must land in someone’s queue, never disappear.","Un échec doit atterrir dans la file de quelqu’un, jamais disparaître.")]},
  {l:"icons",h:_("Failures to plan for","Les pannes à prévoir"),items:[
   {ic:"doc",h:_("Unreadable input","Entrée illisible"),p:_("Photos, handwriting, new layouts.","Photos, écriture manuscrite, nouvelles mises en page.")},
   {ic:"factory",h:_("System down","Système en panne"),p:_("Accounting or mailbox unavailable.","Comptabilité ou messagerie indisponibles.")},
   {ic:"alert",h:_("Odd result","Résultat étrange"),p:_("Amount far from usual, unknown supplier.","Montant inhabituel, fournisseur inconnu.")}]},
  {l:"flow",h:_("Every path ends somewhere","Chaque chemin aboutit quelque part"),steps:[
   {h:_("Detect","Détecter"),p:_("Each step reports success or failure.","Chaque étape signale réussite ou échec.")},
   {h:_("Route","Orienter"),p:_("Failures go to a named queue.","Les échecs vont dans une file nommée.")},
   {h:_("Alert","Alerter"),p:_("Old items in the queue raise an alert.","Les éléments anciens déclenchent une alerte.")},
   {h:_("Count","Compter"),p:_("Failure rate reviewed each week.","Taux d’échec revu chaque semaine.")}]},
  {l:"big",kick:_("No silent failures","Pas d’échecs silencieux"),big:_("A workflow that works 98% of the time and hides the other 2% is worse than a manual process. People must see what the automation did not do.","Un workflow qui marche à 98 % et cache les 2 % restants est pire qu’un processus manuel. On doit voir ce que l’automatisation n’a pas fait."),sub:_("Daily count: received, processed, sent to review, failed.","Décompte quotidien : reçus, traités, en relecture, en échec.")}]},
 {k:"mcq",q:_("What should happen when extraction fails on an invoice?","Que doit-il se passer quand l’extraction échoue sur une facture ?"),
  o:_(["It goes to a named person’s queue with the reason","The workflow skips it and moves on to the next","The AI guesses the amount from similar invoices","The supplier is asked to resend it automatically"],["Elle va dans la file d’une personne nommée, avec la raison","Le workflow la saute et passe à la suivante","L’IA devine le montant d’après des factures similaires","On demande automatiquement au fournisseur de la renvoyer"]),a:0,
  w:_("Skipping hides it; guessing creates wrong payments; auto-resending may loop. A named queue keeps it visible and handled.","La sauter la cache ; deviner crée de faux paiements ; renvoyer peut boucler. Une file nommée la garde visible et traitée.")},
 {k:"num",q:_("1,500 invoices a month and 2% fail extraction. How many reach the exception queue each month?","1 500 factures par mois et 2 % échouent à l’extraction. Combien arrivent dans la file d’exceptions chaque mois ?"),a:30,tol:0.1,unit:_("invoices","factures"),
  h:_("1,500 × 2%.","1 500 × 2 %.")
  ,w:_("30 invoices a month need a person. Plan that time in the business case; it is part of the real cost.","30 factures par mois exigent une personne. Prévoyez ce temps dans le dossier : il fait partie du coût réel.")}
 ]}
],
quiz:[
 {q:_("Before automating a process, first…","Avant d’automatiser un processus, d’abord…"),o:_(["Map how it really runs","Buy the tool","Train a model","Write the press release"],["Cartographier comment il tourne vraiment","Acheter l’outil d’automatisation","Entraîner un modèle sur mesure","Rédiger le communiqué interne"]),a:0,w:_("Fix, then automate.","Corriger, puis automatiser.")},
 {q:_("Group energy totals should be computed by…","Les totaux d’énergie du groupe doivent être calculés par…"),o:_(["Code","The language model","The guest","Guesswork"],["Le code","Le modèle de langage","Le client","L’estimation"]),a:0,w:_("Exact and testable.","Exact et testable.")},
 {q:_("A person must check before…","Une personne doit contrôler avant…"),o:_(["Money moves or messages leave","Complaints are sorted by topic","A working file is saved","A log line is written"],["Un paiement ou un envoi","Le classement par thème","L’enregistrement d’un fichier","L’écriture d’un journal"]),a:0,w:_("Where errors cost most.","Là où l’erreur coûte le plus.")},
 {q:_("A failed step should…","Une étape en échec doit…"),o:_(["Go to a named queue","Be skipped silently","Be guessed","Be deleted"],["Aller dans une file nommée","Être sautée en silence","Être devinée","Être supprimée"]),a:0,w:_("No silent failures.","Pas d’échecs silencieux.")},
 {q:_("Most of an invoice’s 9 days was…","L’essentiel des 9 jours d’une facture était…"),o:_(["Waiting","Typing","Scanning","AI processing"],["De l’attente","De la saisie","Du scan","Du traitement IA"]),a:0,w:_("Fix waiting with process changes.","L’attente se corrige par le processus.")}
]};
})();
