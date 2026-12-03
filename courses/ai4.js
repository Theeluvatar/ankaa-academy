/* AI track, course 4: AI-assisted development for professionals. Dec 2026.
   Case: Brightwater builds an internal ESG data checker with a coding assistant. Aimed at analysts and consultants who build small tools, not only at software engineers. */
(function(){
const _=(en,fr)=>({en,fr});
const NOOR={name:_("Noor Haddad","Noor Haddad"),role:_("Managing partner","Associée gérante"),c:"#8A4FA8"};
const TOMAS={name:_("Tomás Reyes","Tomás Reyes"),role:_("IT and security lead","Responsable informatique et sécurité"),c:"#3F6FB5"};
const PRIYA={name:_("Priya Nair","Priya Nair"),role:_("Senior consultant","Consultante senior"),c:"#2E8B6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"ai4m1",t:_("Spec first, code second","D’abord la spécification, ensuite le code"),
lessons:[
{id:"ai4m1l1",min:10,t:_("What coding assistants can and cannot do","Ce que les assistants de code savent faire, ou non"),
 goals:_(["Know the kinds of coding assistant","Know where they fail","Decide what you should build yourself"],["Connaître les types d’assistants de code","Savoir où ils échouent","Décider de ce que vous pouvez construire vous-même"]),
 steps:[
 {k:"vis",v:"deck",h:_("A spreadsheet that breaks every quarter","Un tableur qui casse chaque trimestre"),
  intro:_("Each quarter Brightwater collects energy and emissions data from 40 client sites in spreadsheets. Priya spends three days finding typos, unit mix-ups and missing months by hand. She wants a small tool to check the files automatically.","Chaque trimestre, Brightwater collecte les données d’énergie et d’émissions de 40 sites clients dans des tableurs. Priya passe trois jours à repérer à la main fautes de frappe, erreurs d’unités et mois manquants. Elle veut un petit outil pour vérifier les fichiers automatiquement."),
  slides:[
  {l:"dialog",scene:_("Can a consultant build this?","Un consultant peut-il construire ça ?"),lines:[
   say(PRIYA,"I don’t write code. Can I build this with an AI assistant?","Je ne code pas. Je peux le construire avec un assistant IA ?"),
   say(TOMAS,"A small internal checker, yes. A client-facing system holding personal data, not without us.","Un petit outil interne de contrôle, oui. Un système exposé aux clients avec des données personnelles, pas sans nous."),
   you("We’ll write a clear spec, build in small steps, test each one and keep it in version control. I’ll review before anyone relies on it.","On écrit une spécification claire, on construit par petites étapes, on teste chacune et on garde tout sous contrôle de version. Je relis avant que quiconque s’en serve.")]},
  {l:"icons",h:_("Three kinds of help","Trois types d’aide"),items:[
   {ic:"doc",h:_("Chat","Chat"),p:_("Explain code, write a function or a formula, debug an error message.","Expliquer du code, écrire une fonction ou une formule, déboguer un message d’erreur.")},
   {ic:"target",h:_("In-editor","Dans l’éditeur"),p:_("Suggestions and edits as you type inside your coding tool.","Suggestions et modifications pendant la frappe dans l’outil de développement.")},
   {ic:"factory",h:_("Coding agents","Agents de code"),p:_("Read the whole project, run commands and tests, edit many files, then show you the changes.","Lisent tout le projet, lancent commandes et tests, modifient de nombreux fichiers, puis montrent les changements.")}]}]},
 {k:"sort",q:_("Who should build each tool at Brightwater?","Qui doit construire chaque outil chez Brightwater ?"),cats:_(["A consultant with an AI assistant","With IT and security involved"],["Un consultant avec un assistant IA","Avec l’informatique et la sécurité"]),
  items:[[_("A script that checks units and missing months in spreadsheets","Un script qui vérifie unités et mois manquants dans des tableurs"),0],[_("A client portal where suppliers log in and upload data","Un portail client où les fournisseurs se connectent et déposent des données"),1],[_("A chart generator for an internal slide deck","Un générateur de graphiques pour une présentation interne"),0],[_("A tool storing employees’ personal data from audits","Un outil stockant des données personnelles de salariés issues d’audits"),1]],
  w:_("Internal tools on non-sensitive data are a good place to start. Anything with logins, external users or personal data needs proper security review.","Les outils internes sur données non sensibles sont un bon point de départ. Tout ce qui implique connexions, utilisateurs externes ou données personnelles exige une vraie revue de sécurité.")},
 {k:"multi",q:_("Where do coding assistants commonly go wrong?","Où les assistants de code se trompent-ils souvent ?"),
  o:_(["Inventing functions or libraries","Code that runs but gives wrong results","Quietly changing unrelated parts","Refusing to write any code at all"],["Inventer des fonctions ou bibliothèques","Du code qui tourne mais donne des résultats faux","Modifier en silence des parties sans rapport","Refuser d’écrire le moindre code"]),a:[0,1,2],
  w:_("Code that runs is not code that is right. Tests and review catch what “it works” hides.","Du code qui tourne n’est pas du code juste. Tests et relecture repèrent ce que « ça marche » cache.")}
 ]},
{id:"ai4m1l2",min:10,t:_("Writing a spec the assistant can follow","Rédiger une spécification que l’assistant peut suivre"),
 goals:_(["Describe inputs, rules and outputs","Give real examples","Define done"],["Décrire entrées, règles et sorties","Donner de vrais exemples","Définir ce qu’est « terminé »"]),
 steps:[
 {k:"vis",v:"deck",h:_("The one-page spec","La spécification d’une page"),
  slides:[
  {l:"flow",h:_("What the spec covers","Ce que couvre la spécification"),steps:[
   {h:_("Purpose","Objet"),p:_("Check quarterly site files before analysts use them.","Vérifier les fichiers trimestriels des sites avant leur usage par les analystes.")},
   {h:_("Inputs","Entrées"),p:_("One .xlsx per site, columns: site, month, electricity_kwh, gas_kwh, diesel_l.","Un .xlsx par site, colonnes : site, month, electricity_kwh, gas_kwh, diesel_l.")},
   {h:_("Rules","Règles"),p:_("Three months present, no negatives, flag changes over 40% versus the same quarter last year.","Trois mois présents, pas de valeurs négatives, signaler les écarts de plus de 40 % par rapport au même trimestre l’an passé.")},
   {h:_("Output","Sortie"),p:_("One report listing each problem with file, row and reason.","Un rapport listant chaque problème avec fichier, ligne et motif.")},
   {h:_("Done when","Terminé quand"),p:_("It catches every error in the five sample files we prepared, with no false alarms on the clean ones.","Il repère toutes les erreurs des cinq fichiers d’exemple préparés, sans fausse alerte sur les fichiers propres.")}]}]},
 {k:"spot",q:_("Tap the spec lines that are too vague for an assistant to implement reliably.","Touchez les lignes de spécification trop vagues pour être mises en œuvre de façon fiable."),
  sents:_(["Flag months where electricity use changes by more than 40% versus the same month last year.","Make sure the data looks right.","Reject any row where diesel_l is negative.","Handle the weird files properly."],["Signaler les mois où l’électricité varie de plus de 40 % par rapport au même mois l’an passé.","S’assurer que les données ont l’air correctes.","Rejeter toute ligne où diesel_l est négatif.","Bien gérer les fichiers bizarres."]),a:[1,3],
  w:_("“Looks right” and “weird files” leave the assistant to guess. Name the rule or give an example file.","« A l’air correct » et « fichiers bizarres » laissent l’assistant deviner. Nommez la règle ou donnez un fichier d’exemple.")},
 {k:"mcq",q:_("Why prepare sample files with known errors before building?","Pourquoi préparer des fichiers d’exemple avec des erreurs connues avant de construire ?"),
  o:_(["They define done and become the tests","They make the tool run more quickly","They replace the need for any spec","They let the assistant skip the rules"],["Ils définissent « terminé » et deviennent les tests","Ils accélèrent l’exécution de l’outil","Ils remplacent toute spécification","Ils dispensent l’assistant des règles"]),a:0,
  w:_("If you know the right answer for each sample, you can check the tool objectively.","Si vous connaissez la bonne réponse pour chaque exemple, vous pouvez vérifier l’outil objectivement.")}
 ]}
],
quiz:[
 {q:_("A coding agent can typically…","Un agent de code peut en général…"),o:_(["Edit many files and run tests","Only answer chat questions","Only autocomplete one line","Never run any commands"],["Modifier de nombreux fichiers et lancer des tests","Seulement répondre aux questions en chat","Seulement compléter une ligne de code","Ne jamais lancer la moindre commande"]),a:0,w:_("Then shows changes.","Puis montre les changements.")},
 {q:_("A client portal with supplier logins should be built…","Un portail client avec connexion des fournisseurs doit être construit…"),o:_(["With IT and security review","By one consultant alone","Without any testing","Over a single weekend"],["Avec revue informatique et sécurité","Par un seul consultant, sans aide","Sans aucun test préalable","En un seul week-end de travail"]),a:0,w:_("External users, real risk.","Utilisateurs externes, risque réel.")},
 {q:_("“Make sure the data looks right” is…","« S’assurer que les données ont l’air correctes » est…"),o:_(["Too vague to implement","A precise rule","A test file","A good output format"],["Trop vague pour être mis en œuvre","Une règle précise","Un fichier de test","Un bon format de sortie"]),a:0,w:_("Name the rule.","Nommer la règle.")},
 {q:_("Code that runs without errors…","Du code qui tourne sans erreur…"),o:_(["May still give wrong results","Is always correct","Needs no review at all","Cannot contain any bugs"],["Peut quand même donner des résultats faux","Est toujours parfaitement juste","Ne demande aucune relecture","Ne peut contenir aucun bogue"]),a:0,w:_("Test it.","Le tester.")}
]};

M[1]={id:"ai4m2",t:_("Building in small, tested steps","Construire par petites étapes testées"),
lessons:[
{id:"ai4m2l1",min:10,t:_("Small steps, tests and version control","Petites étapes, tests et contrôle de version"),
 goals:_(["Work in small increments","Use tests as a safety net","Commit working versions"],["Travailler par petits incréments","Utiliser les tests comme filet de sécurité","Enregistrer les versions qui marchent"]),
 steps:[
 {k:"vis",v:"deck",h:_("The loop that keeps you safe","La boucle qui vous protège"),
  slides:[
  {l:"flow",h:_("One small step at a time","Une petite étape à la fois"),steps:[
   {h:_("Ask","Demander"),p:_("One change: “add the negative-value check”.","Un seul changement : « ajoute le contrôle des valeurs négatives ».")},
   {h:_("Read the diff","Lire le diff"),p:_("See exactly which lines changed and why.","Voir exactement quelles lignes ont changé et pourquoi.")},
   {h:_("Run the tests","Lancer les tests"),p:_("All sample files still give the expected result.","Tous les fichiers d’exemple donnent toujours le résultat attendu.")},
   {h:_("Commit","Enregistrer"),p:_("Save a working version with a clear message in Git.","Enregistrer une version qui marche avec un message clair dans Git.")}]},
  {l:"dialog",scene:_("Day three of the build","Troisième jour de construction"),lines:[
   say(PRIYA,"I asked it to add the 40% rule and it also rewrote how files are read. Now nothing works.","Je lui ai demandé d’ajouter la règle des 40 % et il a aussi réécrit la lecture des fichiers. Plus rien ne marche."),
   you("Did you commit yesterday’s working version?","Tu as enregistré la version qui marchait hier ?"),
   say(PRIYA,"Yes.","Oui."),
   you("Then roll back, ask again for only the 40% rule, and check the diff touches nothing else.","Alors reviens en arrière, redemande seulement la règle des 40 %, et vérifie que le diff ne touche rien d’autre.")]}]},
 {k:"order",q:_("Put one safe iteration in order.","Remettez une itération sûre dans l’ordre."),
  items:_(["Ask for one specific change","Read the diff of what changed","Run the tests on the sample files","Commit the working version with a clear message"],["Demander un changement précis","Lire le diff des modifications","Lancer les tests sur les fichiers d’exemple","Enregistrer la version qui marche avec un message clair"]),
  w:_("Small steps mean small, easy-to-find mistakes, and a commit to return to.","Petites étapes, petites erreurs faciles à trouver, et une version où revenir.")},
 {k:"mcq",q:_("The assistant changed far more code than you asked for. What is the best response?","L’assistant a modifié bien plus de code que demandé. Quelle est la meilleure réaction ?"),
  o:_(["Revert and ask for a narrower change","Keep it, since the assistant knows best","Fix every new problem one at a time","Start the whole project again from zero"],["Annuler et demander un changement plus ciblé","Garder, l’assistant sait mieux","Corriger chaque nouveau problème un à un","Recommencer tout le projet de zéro"]),a:0,
  w:_("Version control makes reverting cheap. Narrow requests give reviewable diffs.","Le contrôle de version rend l’annulation peu coûteuse. Des demandes ciblées donnent des diffs relisibles.")},
 {k:"mcq",q:_("A test the tool fails keeps blocking you. The assistant suggests deleting the test. What do you do?","Un test échoue sans cesse. L’assistant propose de supprimer le test. Que faites-vous ?"),
  o:_(["Refuse and find out why it fails","Accept, since tests slow things down","Change the expected result to match","Turn off all tests for now"],["Refuser et comprendre pourquoi il échoue","Accepter, les tests ralentissent","Changer le résultat attendu pour qu’il passe","Désactiver tous les tests pour l’instant"]),a:0,
  w:_("A failing test is information. Deleting or bending it hides the bug instead of fixing it.","Un test qui échoue est une information. Le supprimer ou le tordre cache le bogue au lieu de le corriger.")}
 ]},
{id:"ai4m2l2",min:9,t:_("Reviewing code you did not write","Relire du code que vous n’avez pas écrit"),
 goals:_(["Read a diff for intent","Ask the assistant to explain","Check edge cases"],["Lire un diff pour en saisir l’intention","Demander à l’assistant d’expliquer","Vérifier les cas limites"]),
 steps:[
 {k:"vis",v:"deck",h:_("Questions to ask of every change","Les questions à poser à chaque changement"),
  slides:[
  {l:"icons",h:_("A non-developer’s review checklist","Une grille de relecture pour non-développeur"),items:[
   {ic:"target",h:_("Does it do what I asked?","Fait-il ce que j’ai demandé ?"),p:_("And only that. Ask the assistant to explain each changed block in plain words.","Et seulement cela. Demander à l’assistant d’expliquer chaque bloc modifié en langage simple.")},
   {ic:"alert",h:_("Edge cases","Cas limites"),p:_("Empty file, missing column, zero last year, text in a number cell.","Fichier vide, colonne manquante, zéro l’an passé, texte dans une cellule numérique.")},
   {ic:"eye",h:_("Hidden effects","Effets cachés"),p:_("Does it write, delete or send anything? Where?","Écrit-il, supprime-t-il ou envoie-t-il quelque chose ? Où ?")},
   {ic:"check",h:_("Tests","Tests"),p:_("Is there a sample file that proves this change works?","Y a-t-il un fichier d’exemple qui prouve que ce changement marche ?")}]}]},
 {k:"spot",q:_("The 40% rule as the assistant explained it. Tap the parts that hide a likely bug.","La règle des 40 % telle que l’assistant l’explique. Touchez les parties qui cachent un bogue probable."),
  sents:_(["For each site and month, find the same month last year.","Divide this year’s value by last year’s and subtract 1.","If last year’s value is missing, treat it as zero.","Flag the row if the result is above 0.4."],["Pour chaque site et mois, trouver le même mois l’an passé.","Diviser la valeur de cette année par celle de l’an passé et soustraire 1.","Si la valeur de l’an passé manque, la traiter comme zéro.","Signaler la ligne si le résultat dépasse 0,4."]),a:[2,3],
  w:_("Treating missing as zero means dividing by zero. And “above 0.4” only catches increases: a 60% drop gives −0.6 and slips through. The rule needs the absolute change.","Traiter une absence comme zéro revient à diviser par zéro. Et « au-dessus de 0,4 » ne capte que les hausses : une baisse de 60 % donne −0,6 et passe inaperçue. La règle doit porter sur la variation absolue.")},
 {k:"num",q:_("A site used 52,000 kWh last March and 20,800 kWh this March. What is the change, in percent? (Use a minus sign for a fall.)","Un site a consommé 52 000 kWh en mars dernier et 20 800 kWh ce mois de mars. Quelle est la variation, en pourcentage ? (Signe moins pour une baisse.)"),a:-60,tol:0.5,unit:"%",
  w:_("20,800 ÷ 52,000 − 1 = −0.60, a 60% fall. A check on increases only would miss it.","20 800 ÷ 52 000 − 1 = −0,60, une baisse de 60 %. Un contrôle limité aux hausses la manquerait.")}
 ]}
],
quiz:[
 {q:_("A diff shows…","Un diff montre…"),o:_(["Exactly which lines changed","The project’s total cost","Who uses the tool","The test results"],["Exactement quelles lignes ont changé","Le coût total du projet à ce jour","Qui utilise l’outil et quand","Les résultats de tous les tests"]),a:0,w:_("Read it every time.","Le lire à chaque fois.")},
 {q:_("A commit is…","Un commit est…"),o:_(["A saved version you can return to","A message to the client","A type of test","A licence agreement"],["Une version enregistrée où revenir","Un message envoyé au client","Un type particulier de test","Un contrat de licence logicielle"]),a:0,w:_("Version control.","Contrôle de version.")},
 {q:_("Deleting a failing test…","Supprimer un test qui échoue…"),o:_(["Hides the bug","Fixes the bug","Speeds up the tool","Is best practice"],["Cache le bogue","Corrige le bogue","Accélère l’outil","Est une bonne pratique"]),a:0,w:_("Find the cause.","Trouver la cause.")},
 {q:_("Treating a missing value as zero in a ratio…","Traiter une valeur manquante comme zéro dans un ratio…"),o:_(["Causes division by zero","Is always safe","Improves accuracy","Is required by GHG rules"],["Provoque une division par zéro","Est toujours sûr","Améliore la précision","Est exigé par les règles GES"]),a:0,w:_("Handle missing explicitly.","Gérer l’absence explicitement.")}
]};

M[2]={id:"ai4m3",t:_("Safe to share","Prêt à être partagé"),
lessons:[
{id:"ai4m3l1",min:10,t:_("Secrets, dependencies and data","Secrets, dépendances et données"),
 goals:_(["Keep secrets out of code","Check packages before installing","Protect client data in tools"],["Garder les secrets hors du code","Vérifier les paquets avant installation","Protéger les données clients dans les outils"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three ways small tools leak","Trois façons dont les petits outils fuient"),
  slides:[
  {l:"dialog",scene:_("Tomás reviews the repository","Tomás relit le dépôt"),lines:[
   say(TOMAS,"There’s an API key pasted into the script, and the repository was shared with a contractor yesterday.","Il y a une clé d’API collée dans le script, et le dépôt a été partagé hier avec un prestataire."),
   you("Then we revoke that key now, issue a new one, and load it from a secrets store or environment variable.","Alors on révoque la clé tout de suite, on en émet une nouvelle, et on la charge depuis un coffre de secrets ou une variable d’environnement."),
   say(TOMAS,"And the package it added for reading Excel files? I don’t recognize the name.","Et le paquet ajouté pour lire les fichiers Excel ? Je ne reconnais pas le nom.")]},
  {l:"icons",h:_("The three risks","Les trois risques"),items:[
   {ic:"alert",h:_("Secrets in code","Secrets dans le code"),p:_("Keys and passwords in files end up in history, backups and shares. Revoke any that leak.","Clés et mots de passe dans les fichiers finissent dans l’historique, les sauvegardes et les partages. Révoquer toute clé exposée.")},
   {ic:"search",h:_("Unknown packages","Paquets inconnus"),p:_("Assistants can suggest packages that do not exist; attackers register look-alike names. Check the source and popularity first.","Les assistants peuvent suggérer des paquets inexistants ; des attaquants enregistrent des noms ressemblants. Vérifier source et popularité d’abord.")},
   {ic:"doc",h:_("Real data in tests","Vraies données dans les tests"),p:_("Use anonymized sample files; never commit client data to a repository.","Utiliser des fichiers d’exemple anonymisés ; ne jamais enregistrer de données clients dans un dépôt.")}]}]},
 {k:"multi",q:_("The API key was committed and the repository shared. What must happen?","La clé d’API a été enregistrée et le dépôt partagé. Que faut-il faire ?"),
  o:_(["Revoke the key and issue a new one","Load keys from outside the code","Tell IT what was exposed and when","Just delete the line from the file"],["Révoquer la clé et en émettre une nouvelle","Charger les clés hors du code","Signaler à l’informatique ce qui a été exposé","Simplement effacer la ligne du fichier"]),a:[0,1,2],
  w:_("Deleting the line does not remove it from the history or from copies already shared. Assume it is compromised.","Effacer la ligne ne la retire ni de l’historique ni des copies déjà partagées. Considérez-la compromise.")},
 {k:"mcq",q:_("The assistant suggests installing “openpyxl-tools-pro”, a package nobody on the team has heard of. What do you do?","L’assistant propose d’installer « openpyxl-tools-pro », un paquet inconnu de l’équipe. Que faites-vous ?"),
  o:_(["Check it exists, who publishes it and its use","Install it, the assistant chose it carefully","Install it, then remove it if things break","Ask the assistant whether it is safe"],["Vérifier qu’il existe, son éditeur et son usage","L’installer, l’assistant l’a bien choisi","L’installer, puis l’enlever si ça casse","Demander à l’assistant s’il est sûr"]),a:0,
  w:_("Prefer well-known packages (openpyxl or pandas would do here). Installing runs someone else’s code on your machine.","Préférez des paquets connus (openpyxl ou pandas suffiraient ici). Installer revient à exécuter le code de quelqu’un d’autre sur votre machine.")}
 ]},
{id:"ai4m3l2",min:10,t:_("Capstone: hand over the ESG data checker","Projet final : transmettre le vérificateur de données ESG"),
 goals:_(["Document the tool","Decide who maintains it","Know when to call in engineers"],["Documenter l’outil","Décider qui le maintient","Savoir quand faire appel aux ingénieurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three days became forty minutes","Trois jours devenus quarante minutes"),
  slides:[
  {l:"big",kick:_("First full quarter","Premier trimestre complet"),big:_("The checker found 63 problems in 40 site files, including a site that reported diesel in gallons instead of litres.","Le vérificateur a trouvé 63 problèmes dans 40 fichiers de sites, dont un site qui déclarait le diesel en gallons au lieu de litres."),sub:_("Priya’s review time fell from three days to about forty minutes.","Le temps de revue de Priya est passé de trois jours à une quarantaine de minutes.")},
  {l:"dialog",scene:_("Handover","Passation"),lines:[
   say(NOOR,"Other teams want it. Can we roll it out to everyone?","D’autres équipes le veulent. On peut le déployer partout ?"),
   you("Yes, with a README, an owner, the tests in the repository and a short list of what it does not check. If it ever needs logins or client uploads, it goes to IT to rebuild properly.","Oui, avec un README, un responsable, les tests dans le dépôt et une courte liste de ce qu’il ne vérifie pas. S’il lui faut un jour des connexions ou des dépôts clients, il passe à l’informatique pour être reconstruit proprement.")]}]},
 {k:"sort",q:_("What belongs in the handover pack?","Qu’est-ce qui va dans le dossier de passation ?"),cats:_(["Include","Leave out"],["Inclure","Ne pas inclure"]),
  items:[[_("A README: purpose, how to run it, the rules it checks","Un README : objet, comment l’exécuter, règles vérifiées"),0],[_("The anonymized sample files and expected results","Les fichiers d’exemple anonymisés et résultats attendus"),0],[_("A real client spreadsheet as an example","Un vrai tableur client en exemple"),1],[_("The API key, so others can use it quickly","La clé d’API, pour que d’autres l’utilisent vite"),1]],
  w:_("Document and test; never hand over secrets or client data in the package.","Documenter et tester ; ne jamais transmettre secrets ou données clients dans le dossier.")},
 {k:"fill",q:_("Complete Brightwater’s rule for AI-built tools.","Complétez la règle de Brightwater pour les outils construits avec l’IA."),
  text:_("Start from a written {0}, build in small steps with {1}, keep every working version in {2}, and involve IT before adding {3}.","Partir d’une {0} écrite, construire par petites étapes avec des {1}, garder chaque version qui marche sous {2}, et associer l’informatique avant d’ajouter des {3}."),
  bank:_(["spec","tests","version control","logins or personal data","logo","emojis","a USB stick","colours"],["spécification","tests","contrôle de version","connexions ou données personnelles","logo","émojis","clé USB","couleurs"]),a:[0,1,2,3],
  w:_("These four habits are what separate a useful internal tool from a liability.","Ces quatre habitudes séparent un outil interne utile d’un risque.")}
 ]}
],
quiz:[
 {q:_("An API key committed to a shared repository should be…","Une clé d’API enregistrée dans un dépôt partagé doit être…"),o:_(["Revoked and replaced","Left if the repo is private","Renamed in the file","Moved to a comment"],["Révoquée et remplacée","Laissée si le dépôt est privé","Renommée dans le fichier","Mise en commentaire"]),a:0,w:_("Assume compromised.","La considérer compromise.")},
 {q:_("Before installing an unknown package…","Avant d’installer un paquet inconnu…"),o:_(["Check its source and use","Trust the assistant","Install and see","Rename it first"],["Vérifier sa source et son usage","Faire confiance à l’assistant","Installer et voir","Le renommer d’abord"]),a:0,w:_("Look-alike names exist.","Des noms ressemblants existent.")},
 {q:_("Test files in a repository should be…","Les fichiers de test d’un dépôt doivent être…"),o:_(["Anonymized samples","Real client data","Empty files","Password lists"],["Des exemples anonymisés","De vraies données clients","Des fichiers vides","Des listes de mots de passe"]),a:0,w:_("No client data in repos.","Pas de données clients dans les dépôts.")},
 {q:_("When a tool needs logins or client uploads…","Quand un outil a besoin de connexions ou de dépôts clients…"),o:_(["IT should rebuild or review it","The consultant adds them alone","It should be shared publicly","Tests can be dropped"],["L’informatique doit le reprendre ou le revoir","Le consultant les ajoute seul","Il doit être partagé publiquement","Les tests peuvent sauter"]),a:0,w:_("Security review.","Revue de sécurité.")}
]};

const EX=[
{q:_("What can a coding agent typically do that a chat assistant cannot?","Que peut faire en général un agent de code qu’un assistant de chat ne peut pas ?"),o:_(["Edit files and run tests in a project","Answer questions about code","Explain an error message","Write a single short function"],["Modifier des fichiers et lancer des tests","Répondre à des questions sur du code","Expliquer un message d’erreur","Écrire une petite fonction"]),a:0,w:_("Then shows changes.","Puis montre les changements.")},
{q:_("Which tool is a reasonable first build for a consultant with an AI assistant?","Quel outil est un premier projet raisonnable pour un consultant avec un assistant IA ?"),o:_(["An internal spreadsheet checker","A client portal with logins","A payroll system","A tool storing health data"],["Un vérificateur de tableurs interne","Un portail client avec connexion","Un système de paie","Un outil stockant des données de santé"]),a:0,w:_("Internal, non-sensitive.","Interne, non sensible.")},
{q:_("Which are common coding assistant errors?","Quelles sont les erreurs courantes des assistants de code ?"),o:_(["Inventing libraries","Wrong results from running code","Changing unrelated code","Refusing all requests"],["Inventer des bibliothèques","Des résultats faux d’un code qui tourne","Modifier du code sans rapport","Refuser toutes les demandes"]),a:[0,1,2],w:_("Test and review.","Tester et relire.")},
{q:_("What should a good spec for a small tool contain?","Que doit contenir une bonne spécification pour un petit outil ?"),o:_(["Inputs, rules, output and done criteria","Only the tool’s name and logo","A list of preferred colours","The developer’s CV"],["Entrées, règles, sortie et critères de fin","Seulement le nom et le logo","Une liste de couleurs préférées","Le CV du développeur"]),a:0,w:_("Plus examples.","Plus des exemples.")},
{q:_("Why is “handle the weird files properly” a poor spec line?","Pourquoi « bien gérer les fichiers bizarres » est-elle une mauvaise ligne de spécification ?"),o:_(["It leaves the assistant to guess","It is too technical","It is too short to read","It mentions files"],["Elle laisse l’assistant deviner","Elle est trop technique","Elle est trop courte","Elle mentionne des fichiers"]),a:0,w:_("Name the rule or give an example.","Nommer la règle ou donner un exemple.")},
{q:_("What role do sample files with known errors play?","Quel rôle jouent les fichiers d’exemple aux erreurs connues ?"),o:_(["They define done and serve as tests","They make the tool run faster","They replace the written spec","They are shown to clients"],["Ils définissent « terminé » et servent de tests","Ils accélèrent nettement l’outil","Ils remplacent la spécification écrite","Ils sont présentés aux clients"]),a:0,w:_("Objective check.","Vérification objective.")},
{q:_("What is the right order for one safe iteration?","Quel est le bon ordre d’une itération sûre ?"),o:_(["Ask, read the diff, test, commit","Commit, ask, test, read","Test, commit, ask, read","Read, commit, ask, test"],["Demander, lire le diff, tester, enregistrer","Enregistrer, demander, tester, lire","Tester, enregistrer, demander, lire","Lire, enregistrer, demander, tester"]),a:0,w:_("Small loop.","Petite boucle.")},
{q:_("The assistant rewrote far more than asked and broke the tool. What is best?","L’assistant a réécrit bien plus que demandé et cassé l’outil. Que faire de mieux ?"),o:_(["Revert and ask for a narrower change","Fix each new bug one by one","Keep the changes and hope","Start over from nothing"],["Annuler et demander un changement ciblé","Corriger chaque bogue un à un","Garder et espérer","Repartir de rien"]),a:0,w:_("Version control makes it cheap.","Le contrôle de version le rend peu coûteux.")},
{q:_("The assistant proposes deleting a failing test. What do you do?","L’assistant propose de supprimer un test qui échoue. Que faites-vous ?"),o:_(["Find out why it fails","Delete it to move on","Change the expected result","Disable all tests"],["Comprendre pourquoi il échoue","Le supprimer pour avancer","Changer le résultat attendu","Désactiver tous les tests"]),a:0,w:_("A failing test is information.","Un test qui échoue est une information.")},
{q:_("What does version control give you?","Qu’apporte le contrôle de version ?"),o:_(["Saved versions you can return to","Faster-running code","Automatic security fixes","Free hosting for the tool"],["Des versions enregistrées où revenir","Du code qui tourne plus vite","Des correctifs de sécurité automatiques","Un hébergement gratuit de l’outil"]),a:0,w:_("Commits.","Des commits.")},
{q:_("Which questions belong in a non-developer’s code review?","Quelles questions font partie d’une relecture de code par un non-développeur ?"),o:_(["Does it do only what I asked?","What about empty or missing data?","Does it write or send anything?","Is the code long enough?"],["Fait-il seulement ce que j’ai demandé ?","Et les données vides ou manquantes ?","Écrit-il ou envoie-t-il quelque chose ?","Le code est-il assez long ?"]),a:[0,1,2],w:_("Intent, edge cases, side effects.","Intention, cas limites, effets de bord.")},
{q:_("Treating a missing prior-year value as zero in a change ratio causes…","Traiter une valeur manquante de l’an passé comme zéro dans un ratio de variation provoque…"),o:_(["A division by zero","A more accurate result","Nothing at all","Faster processing"],["Une division par zéro","Un résultat plus précis","Rien du tout","Un traitement plus rapide"]),a:0,w:_("Handle missing explicitly.","Gérer l’absence explicitement.")},
{q:_("Use went from 52,000 to 20,800 kWh. What is the change?","La consommation est passée de 52 000 à 20 800 kWh. Quelle est la variation ?"),o:_(["−60%","−40%","+60%","−150%"],["−60 %","−40 %","+60 %","−150 %"]),a:0,w:_("20,800 ÷ 52,000 − 1.","20 800 ÷ 52 000 − 1.")},
{q:_("Why does a check for “change above 0.4” miss problems?","Pourquoi un contrôle « variation supérieure à 0,4 » manque-t-il des problèmes ?"),o:_(["It ignores large decreases","It is too strict on rises","It only works for gas","It runs too slowly"],["Il ignore les fortes baisses","Il est trop strict sur les hausses","Il ne marche que pour le gaz","Il est trop lent"]),a:0,w:_("Use the absolute change.","Utiliser la variation absolue.")},
{q:_("An API key was committed and the repository shared. What is essential?","Une clé d’API a été enregistrée et le dépôt partagé. Qu’est-ce qui est essentiel ?"),o:_(["Revoke and replace the key","Delete the line and move on","Rename the variable","Make the repository private"],["Révoquer et remplacer la clé","Effacer la ligne et passer à autre chose","Renommer la variable","Rendre le dépôt privé"]),a:0,w:_("It stays in history and copies.","Elle reste dans l’historique et les copies.")},
{q:_("Where should secrets such as API keys live?","Où doivent se trouver les secrets comme les clés d’API ?"),o:_(["In a secrets store or environment variable","In the script itself, near the top","In the README for easy access","In a shared team spreadsheet"],["Dans un coffre de secrets ou une variable d’environnement","Dans le script lui-même, en haut du fichier","Dans le README pour y accéder facilement","Dans un tableur partagé de l’équipe"]),a:0,w:_("Out of the code.","Hors du code.")},
{q:_("Why check an unfamiliar package before installing it?","Pourquoi vérifier un paquet inconnu avant de l’installer ?"),o:_(["It may be fake or malicious","Packages are always paid","It slows the computer","Installing is illegal"],["Il peut être faux ou malveillant","Les paquets sont toujours payants","Il ralentit l’ordinateur","Installer est illégal"]),a:0,w:_("Look-alike names exist.","Des noms ressemblants existent.")},
{q:_("What should test files in a shared repository contain?","Que doivent contenir les fichiers de test d’un dépôt partagé ?"),o:_(["Anonymized sample data","Real client data","Staff passwords","Nothing at all"],["Des données d’exemple anonymisées","De vraies données clients","Les mots de passe du personnel","Rien du tout"]),a:0,w:_("No client data in repos.","Pas de données clients dans les dépôts.")},
{q:_("What belongs in a tool’s handover pack?","Que contient le dossier de passation d’un outil ?"),o:_(["A README","Tests and sample files","A named owner","The API key"],["Un README","Tests et fichiers d’exemple","Un responsable nommé","La clé d’API"]),a:[0,1,2],w:_("Never secrets.","Jamais de secrets.")},
{q:_("When should IT rebuild or review an AI-built tool?","Quand l’informatique doit-elle reprendre ou revoir un outil construit avec l’IA ?"),o:_(["When it needs logins or personal data","When it gets a new colour scheme","When someone renames a column","Never, AI tools are safe"],["Quand il faut des connexions ou des données personnelles","Quand on change les couleurs de l’interface","Quand quelqu’un renomme une colonne","Jamais, les outils IA sont sûrs par nature"]),a:0,w:_("Security review.","Revue de sécurité.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.ai4={id:"ai4",label:_("AI TRACK · COURSE 4","PARCOURS IA · COURS 4"),
 t:_("AI-Assisted Development","Développement assisté par l’IA"),
 d:_("For professionals who build small tools: what coding assistants and agents can do, what to build yourself, one-page specs with sample files, small steps with diffs, tests and commits, reviewing code you did not write, secrets, packages and client data, then a clean handover. You build Brightwater’s ESG data checker.","Pour les professionnels qui construisent de petits outils : ce que font assistants et agents de code, ce qu’on peut construire soi-même, une spécification d’une page avec fichiers d’exemple, des petites étapes avec diffs, tests et commits, la relecture de code non écrit par soi, secrets, paquets et données clients, puis une passation propre. Vous construisez le vérificateur de données ESG de Brightwater."),
 case:{icon:"🧑‍💻",name:"Brightwater Advisory",h:_("Three days of spreadsheet checks","Trois jours de vérification de tableurs"),p:_("A consultant who does not code builds a data checker with an AI assistant. You keep her on track: a spec, tests, version control, a leaked key revoked and a clean handover.","Une consultante qui ne code pas construit un vérificateur de données avec un assistant IA. Vous la guidez : spécification, tests, contrôle de version, clé exposée révoquée et passation propre.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ai4=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("ai4");
})();
