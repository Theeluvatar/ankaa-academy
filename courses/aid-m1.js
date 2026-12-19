/* AI-Assisted Development (aid), modules 1 and 2. Dec 2026. Rebuilt AI track, course 6 (replaces ai4 on approval).
   Sources: see courses/aid.js. Case organisation and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AID_P=window.AID_P||{
 SALMA:{name:_("Salma Ait Lahcen","Salma Ait Lahcen"),role:_("Sustainability and traceability lead","Responsable durabilité et traçabilité"),c:"#2E8B6E"},
 RAYAN:{name:_("Rayan Ouhmad","Rayan Ouhmad"),role:_("IT consultant (part-time)","Consultant informatique (temps partiel)"),c:"#3F6FB5"},
 CAMILLE:{name:_("Camille Duval","Camille Duval"),role:_("Export manager, France","Responsable export, France"),c:"#A8576A"},
 HASSAN:{name:_("Hassan Bouzid","Hassan Bouzid"),role:_("Cooperative director","Directeur de la coopérative"),c:"#B86B3C"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AID_M=window.AID_M||[];

M[0]={id:"aidm1",t:_("What you can build","Ce que vous pouvez construire"),
lessons:[
{id:"aidm1l1",min:10,t:_("From idea to a small tool","De l’idée à un petit outil"),
 goals:_(["Recognise tasks a small tool can solve","Pick the lightest form: formula, script or web page","Know when a tool is too big to build yourself"],["Reconnaître les tâches qu’un petit outil peut régler","Choisir la forme la plus légère : formule, script ou page web","Savoir quand un outil est trop gros pour soi"]),
 steps:[
 {k:"vis",v:"deck",h:_("Forty spreadsheets a season","Quarante tableurs par saison"),
  c:_("Arganis Cooperative groups 38 women’s cooperatives around Essaouira that produce argan oil, exported to France and Canada. Buyers now ask for traceability from tree to bottle. With no developer on staff, you use AI coding assistants to build the small tools the team needs.","Arganis Cooperative regroupe 38 coopératives féminines autour d’Essaouira qui produisent de l’huile d’argan, exportée en France et au Canada. Les acheteurs exigent la traçabilité de l’arbre au flacon. Sans développeur, vous utilisez des assistants de code IA pour bâtir les petits outils dont l’équipe a besoin."),
  slides:[
  {l:"dialog",scene:_("Harvest season at Arganis","La saison de récolte chez Arganis"),lines:[
   say(P.SALMA,"Each cooperative sends a spreadsheet of batches. I merge forty files by hand every week.","Chaque coopérative envoie un tableur de lots. Je fusionne quarante fichiers à la main chaque semaine."),
   you("That is a perfect first tool: a script that merges them and flags missing batch numbers.","C’est un premier outil idéal : un script qui les fusionne et signale les numéros de lot manquants.")]},
  {l:"icons",h:_("Three light forms of tool","Trois formes légères d’outil"),items:[
   {ic:"chart",h:_("Formula","Formule"),p:_("Inside the spreadsheet you already use.","Dans le tableur que vous utilisez déjà.")},
   {ic:"doc",h:_("Script","Script"),p:_("Runs on your computer: merge, clean, convert.","Tourne sur votre ordinateur : fusionner, nettoyer, convertir.")},
   {ic:"globe",h:_("Web page","Page web"),p:_("A form or dashboard others can open.","Un formulaire ou tableau de bord ouvert à d’autres.")}]},
  {l:"compare",h:_("Build it yourself, or not","Le faire soi-même, ou non"),
   left:{h:_("Leave to professionals","À confier à des pros"),items:_(["Payments or customer accounts","Data from thousands of people","Systems others depend on 24/7"],["Paiements ou comptes clients","Données de milliers de personnes","Systèmes dont d’autres dépendent 24 h/24"])},
   right:{h:_("Good to build with AI","Bon à faire avec l’IA"),items:_(["Merging and checking files","Internal calculators","A form for a few dozen users"],["Fusionner et contrôler des fichiers","Calculateurs internes","Un formulaire pour quelques dizaines d’utilisateurs"])}},
  {l:"big",kick:_("The lightest tool that works","L’outil le plus léger qui marche"),big:_("A formula beats a script; a script beats a web app. Each step up adds hosting, security and upkeep.","Une formule vaut mieux qu’un script ; un script mieux qu’une application web. Chaque marche ajoute hébergement, sécurité et maintenance."),sub:_("Start small; grow only when people actually use it.","Commencez petit ; grandissez seulement si on s’en sert vraiment.")}]},
 {k:"sort",q:_("Which form fits each need?","Quelle forme convient à chaque besoin ?"),cats:_(["Formula","Script","Web page"],["Formule","Script","Page web"]),
  items:[[_("Total litres per cooperative in one sheet","Total de litres par coopérative dans une feuille"),0],[_("Merge 40 weekly files into one and flag gaps","Fusionner 40 fichiers hebdomadaires et signaler les trous"),1],[_("Let cooperatives enter batches from their phones","Laisser les coopératives saisir leurs lots sur téléphone"),2],[_("Convert kilos of kernels to expected litres in a column","Convertir les kilos d’amandons en litres attendus dans une colonne"),0],[_("Rename 300 lab certificates by batch number","Renommer 300 certificats d’analyse par numéro de lot"),1]],
  w:_("Calculations inside one sheet are formulas. Batch work on files is a script. Something others use from their phones needs a web page.","Les calculs dans une feuille sont des formules. Le traitement de fichiers, un script. Ce que d’autres utilisent sur téléphone exige une page web.")},
 {k:"mcq",q:_("Which project should Arganis NOT build alone with an AI assistant?","Quel projet Arganis ne doit-elle PAS construire seule avec un assistant IA ?"),
  o:_(["An online shop taking card payments from customers","A script that merges weekly batch files","A calculator for expected oil yield","A form for 38 cooperatives to report batches"],["Une boutique en ligne qui encaisse des paiements par carte","Un script qui fusionne les fichiers de lots","Un calculateur du rendement attendu en huile","Un formulaire pour que 38 coopératives déclarent leurs lots"]),a:0,
  w:_("Card payments bring security and compliance duties a small team cannot carry alone. Use an established platform or a professional.","Les paiements par carte imposent des obligations de sécurité et de conformité qu’une petite équipe ne peut porter seule. Passez par une plateforme établie ou un professionnel.")}
 ]},
{id:"aidm1l2",min:10,t:_("Kinds of coding assistant","Les sortes d’assistants de code"),
 goals:_(["Tell chat assistants from coding agents","Know what a coding agent can do in your files","Choose the right one for the task"],["Distinguer assistants de conversation et agents de code","Savoir ce qu’un agent de code peut faire dans vos fichiers","Choisir le bon selon la tâche"]),
 steps:[
 {k:"vis",v:"deck",h:_("Chat or agent","Conversation ou agent"),
  slides:[
  {l:"compare",neutral:true,h:_("Two ways to get code","Deux façons d’obtenir du code"),
   left:{h:_("Chat assistant","Assistant de conversation"),items:_(["You paste, it replies with code","You copy the code into files","Good for formulas and short scripts"],["Vous collez, il répond avec du code","Vous copiez le code dans les fichiers","Bien pour formules et scripts courts"])},
   right:{h:_("Coding agent","Agent de code"),items:_(["Works inside a project folder","Reads, edits and runs files itself","Good for a whole small app"],["Travaille dans un dossier de projet","Lit, modifie et exécute les fichiers","Bien pour toute une petite application"])}},
  {l:"dialog",scene:_("The batch form","Le formulaire des lots"),lines:[
   say(P.SALMA,"For the merge script, chat was fine. For the phone form, copying code back and forth is getting messy.","Pour le script de fusion, la conversation suffisait. Pour le formulaire, les copier-coller deviennent ingérables."),
   you("Then a coding agent in a project folder. It can see every file, run the page and fix what breaks.","Alors un agent de code dans un dossier de projet. Il voit tous les fichiers, lance la page et corrige ce qui casse.")]},
  {l:"icons",h:_("What a coding agent can do","Ce que peut faire un agent de code"),items:[
   {ic:"search",h:_("Read","Lire"),p:_("All files in the folder you give it.","Tous les fichiers du dossier que vous lui donnez.")},
   {ic:"doc",h:_("Edit","Modifier"),p:_("Create and change files.","Créer et changer des fichiers.")},
   {ic:"factory",h:_("Run","Exécuter"),p:_("Commands, tests, the app itself.","Commandes, tests, l’application elle-même.")}]},
  {l:"big",kick:_("More power, more care","Plus de pouvoir, plus de prudence"),big:_("An agent that can run commands can also delete files or send data. Give it a project folder, not your whole computer, and approve commands you do not understand.","Un agent qui exécute des commandes peut aussi supprimer des fichiers ou envoyer des données. Donnez-lui un dossier de projet, pas tout l’ordinateur, et validez les commandes que vous ne comprenez pas."),sub:_("Keep a backup copy before each working session.","Gardez une copie avant chaque séance de travail.")}]},
 {k:"mcq",q:_("Salma needs one spreadsheet formula. Best tool?","Salma a besoin d’une formule de tableur. Meilleur outil ?"),
  o:_(["A chat assistant","A coding agent with full computer access","A professional developer on contract","A new web application built for it"],["Un assistant de conversation","Un agent de code avec accès à tout l’ordinateur","Un développeur professionnel sous contrat","Une nouvelle application web dédiée"]),a:0,
  w:_("A formula is a short answer you paste into a cell. An agent or a developer would be far more than the task needs.","Une formule est une réponse courte à coller dans une cellule. Un agent ou un développeur dépasserait largement le besoin.")},
 {k:"multi",q:_("Which precautions fit a coding agent?","Quelles précautions conviennent à un agent de code ?"),
  o:_(["Give it one project folder only","Approve commands you do not understand","Keep a backup before each session","Let it use your administrator account"],["Lui donner un seul dossier de projet","Valider les commandes incomprises","Garder une copie avant chaque séance","Le laisser utiliser votre compte administrateur"]),a:[0,1,2],
  w:_("Limit its reach, stay in the loop on risky commands and keep a way back. Admin rights widen the damage of any mistake.","Limiter sa portée, rester dans la boucle sur les commandes risquées et garder une voie de retour. Les droits admin élargissent les dégâts d’une erreur.")}
 ]},
{id:"aidm1l3",min:10,t:_("Writing a spec first","Écrire d’abord une spécification"),
 goals:_(["Write a one-page spec before asking for code","Include users, data, rules and what done looks like","Use examples to remove ambiguity"],["Rédiger une spécification d’une page avant de demander du code","Y mettre utilisateurs, données, règles et critères de fin","Lever les ambiguïtés par des exemples"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Make me a traceability app”","« Fais-moi une appli de traçabilité »"),
  slides:[
  {l:"dialog",scene:_("The first attempt","Le premier essai"),lines:[
   say(P.SALMA,"I asked for “a traceability app”. It built a login system, a map and a blockchain. Nothing I needed.","J’ai demandé « une appli de traçabilité ». Il a fait des comptes, une carte et une blockchain. Rien d’utile."),
   you("It filled the gaps with guesses. One page saying who uses it, what they enter and what counts as done fixes that.","Il a comblé les vides par des suppositions. Une page disant qui l’utilise, ce qu’on saisit et ce qui compte comme fini règle ça.")]},
  {l:"icons",h:_("A one-page spec","Une spécification d’une page"),items:[
   {ic:"target",h:_("Purpose and users","But et utilisateurs"),p:_("Who uses it, on what device, for what.","Qui l’utilise, sur quel appareil, pour quoi.")},
   {ic:"doc",h:_("Data and rules","Données et règles"),p:_("Fields, formats, checks, with examples.","Champs, formats, contrôles, avec exemples.")},
   {ic:"check",h:_("Done means","Fini signifie"),p:_("Tests a person can run to accept it.","Tests qu’une personne peut faire pour accepter.")}]},
  {l:"compare",h:_("Vague or precise","Vague ou précis"),
   left:{h:_("Vague","Vague"),items:_(["“Users enter batch details.”","“It should be easy to use.”"],["« Les utilisateurs saisissent les lots. »","« Ça doit être simple. »"])},
   right:{h:_("Precise","Précis"),items:_(["“Batch number like ESS-COOP12-0461, date, kilos, cooperative from a list.”","“Works on a basic Android phone, French and Arabic.”"],["« Numéro de lot type ESS-COOP12-0461, date, kilos, coopérative dans une liste. »","« Marche sur un Android basique, en français et en arabe. »"])}},
  {l:"big",kick:_("Also say what it must not do","Dites aussi ce qu’il ne doit pas faire"),big:_("“No accounts, no map, no external services, no personal data beyond the cooperative’s name.” Limits keep the tool small and safe.","« Pas de comptes, pas de carte, pas de services externes, pas de données personnelles au-delà du nom de la coopérative. » Les limites gardent l’outil petit et sûr."),sub:_("Ask the assistant to list its questions before writing code.","Demandez à l’assistant de lister ses questions avant de coder.")}]},
 {k:"spot",q:_("Tap the spec lines an assistant could not build from without guessing.","Touchez les lignes de spécification qu’un assistant ne pourrait suivre sans deviner."),
  sents:_(["The form should be modern and user-friendly.","Batch numbers follow the pattern ESS-COOP12-0461.","Kilos must be a number between 1 and 2,000.","Data should be handled appropriately.","The form works offline and sends when a connection returns."],["Le formulaire doit être moderne et convivial.","Les numéros de lot suivent le format ESS-COOP12-0461.","Les kilos sont un nombre entre 1 et 2 000.","Les données doivent être traitées de façon appropriée.","Le formulaire marche hors ligne et envoie au retour du réseau."]),a:[0,3],
  w:_("“Modern and user-friendly” and “appropriately” leave every choice open. The others give patterns, ranges and behaviour that can be built and tested.","« Moderne et convivial » et « appropriée » laissent tout ouvert. Les autres donnent formats, plages et comportements testables.")},
 {k:"mcq",q:_("Before the assistant writes any code, the most useful request is…","Avant que l’assistant écrive du code, la demande la plus utile est…"),
  o:_(["“List the questions you need answered about this spec.”","“Write the whole app now; we will fix it later.”","“Use the most modern technologies you know.”","“Add every feature you think could be useful.”"],["« Liste les questions auxquelles je dois répondre sur cette spécification. »","« Écris toute l’appli maintenant ; on corrigera après. »","« Utilise les technologies les plus modernes que tu connais. »","« Ajoute toutes les fonctions qui pourraient servir. »"]),a:0,
  w:_("Questions surface the gaps the assistant would otherwise fill with guesses. The other requests invite exactly the over-building Salma got.","Les questions font apparaître les trous que l’assistant comblerait par des suppositions. Les autres demandes invitent au sur-développement subi par Salma.")}
 ]}
],
quiz:[
 {q:_("The lightest tool that works is usually…","L’outil le plus léger qui marche est en général…"),o:_(["A formula before a script, a script before an app", "A full web application from the start", "A blockchain-based traceability platform", "A native mobile app for each phone"],["Une formule avant un script, un script avant une appli", "Une application web complète dès le départ", "Une plateforme de traçabilité sur blockchain", "Une appli mobile native pour chaque téléphone"]),a:0,w:_("Less upkeep.","Moins de maintenance.")},
 {q:_("A coding agent differs from a chat assistant because it…","Un agent de code diffère d’un assistant de conversation car il…"),o:_(["Reads, edits and runs files in a project", "Writes better English than chat tools", "Is always free to use for everyone", "Cannot make mistakes in its code"],["Lit, modifie et exécute les fichiers d’un projet", "Écrit un meilleur anglais que les autres", "Est toujours gratuit pour tout le monde", "Ne peut pas se tromper dans son code"]),a:0,w:_("More power, more care.","Plus de pouvoir, plus de prudence.")},
 {q:_("A good spec includes…","Une bonne spécification inclut…"),o:_(["Users, data rules and what done means", "Only the name of the app", "A colour palette and a logo", "The developer’s CV and rates"],["Utilisateurs, règles de données, critères de fin", "Seulement le nom de l’application", "Une palette de couleurs et un logo", "Le CV et les tarifs du développeur"]),a:0,w:_("Fewer guesses.","Moins de suppositions.")},
 {q:_("Taking card payments should be…","Encaisser des paiements par carte doit être…"),o:_(["Left to an established platform", "Built alone with AI in a week", "Handled in a shared spreadsheet", "Skipped until buyers complain"],["Confié à une plateforme établie", "Construit seul avec l’IA en une semaine", "Géré dans un tableur partagé", "Ignoré jusqu’aux plaintes des acheteurs"]),a:0,w:_("Security and compliance duties.","Obligations de sécurité et de conformité.")}
]};

M[1]={id:"aidm2",t:_("Working with a coding assistant","Travailler avec un assistant de code"),
lessons:[
{id:"aidm2l1",min:10,t:_("Small steps, checked each time","Des petites étapes, vérifiées à chaque fois"),
 goals:_(["Break a build into small, testable steps","Check each step before the next","Stop and reset when a session goes in circles"],["Découper une construction en petites étapes testables","Vérifier chaque étape avant la suivante","Arrêter et repartir quand une séance tourne en rond"]),
 steps:[
 {k:"vis",v:"deck",h:_("The form, one piece at a time","Le formulaire, pièce par pièce"),
  slides:[
  {l:"flow",h:_("Building the batch form","Construire le formulaire des lots"),steps:[
   {h:_("Step 1","Étape 1"),p:_("A page with the fields; nothing saved yet.","Une page avec les champs ; rien d’enregistré.")},
   {h:_("Step 2","Étape 2"),p:_("Checks on each field, with messages.","Contrôles de chaque champ, avec messages.")},
   {h:_("Step 3","Étape 3"),p:_("Save to a file; read it back.","Enregistrer dans un fichier ; le relire.")},
   {h:_("Step 4","Étape 4"),p:_("Offline mode, then sending.","Mode hors ligne, puis envoi.")}]},
  {l:"dialog",scene:_("Going in circles","Tourner en rond"),lines:[
   say(P.SALMA,"For two hours it fixed one bug and broke another. Now nothing works.","Depuis deux heures, il corrige un bug et en casse un autre. Plus rien ne marche."),
   you("Go back to the last version that worked, start a fresh session, and give it only the one problem.","Reviens à la dernière version qui marchait, ouvre une nouvelle séance, et donne-lui ce seul problème.")]},
  {l:"icons",h:_("Signs to stop and reset","Signes qu’il faut arrêter et repartir"),items:[
   {ic:"recycle",h:_("Same fix, again","La même correction, encore"),p:_("It undoes and redoes the same change.","Il défait et refait la même modification.")},
   {ic:"alert",h:_("Growing changes","Modifications qui gonflent"),p:_("A small bug leads to rewriting many files.","Un petit bug mène à réécrire beaucoup de fichiers.")},
   {ic:"clock",h:_("Long session","Longue séance"),p:_("Hours of history it no longer keeps straight.","Des heures d’historique qu’il ne suit plus.")}]},
  {l:"big",kick:_("Check before moving on","Vérifier avant d’avancer"),big:_("After each step, open the page and try it yourself, including wrong inputs. If you cannot tell whether it works, the step was too big.","Après chaque étape, ouvrez la page et essayez vous-même, y compris avec de mauvaises saisies. Si vous ne savez pas si ça marche, l’étape était trop grosse."),sub:_("“It says it is done” is not a check.","« Il dit que c’est fini » n’est pas une vérification.")}]},
 {k:"order",q:_("Put the build steps in a sensible order.","Remettez les étapes dans un ordre sensé."),
  items:_(["Show the form fields on a page","Add checks and error messages for each field","Save entries and read them back","Add offline mode and sending"],["Afficher les champs du formulaire","Ajouter contrôles et messages d’erreur par champ","Enregistrer les saisies et les relire","Ajouter le hors-ligne et l’envoi"]),
  w:_("Each step builds on one that already works, so a failure points to the newest change.","Chaque étape s’appuie sur une étape qui marche : une panne désigne la dernière modification.")},
 {k:"mcq",q:_("The assistant has broken and fixed the same thing three times. Best move?","L’assistant a cassé et réparé la même chose trois fois. Meilleure décision ?"),
  o:_(["Restore the last working version and start a fresh session","Keep asking in the same session until it works","Ask it to rewrite the whole app from scratch","Switch off all checks so the errors stop showing"],["Restaurer la dernière version qui marche et ouvrir une nouvelle séance","Continuer dans la même séance jusqu’à ce que ça marche","Lui demander de réécrire toute l’appli","Couper les contrôles pour ne plus voir les erreurs"]),a:0,
  w:_("A long, tangled session degrades. A clean start from a known good version, with one clear problem, usually works faster.","Une séance longue et emmêlée se dégrade. Repartir d’une version saine avec un seul problème clair va souvent plus vite.")}
 ]},
{id:"aidm2l2",min:10,t:_("Version control as a safety net","Le contrôle de version comme filet de sécurité"),
 goals:_(["Save versions you can return to","Keep a test version apart from the live one","Read what changed before accepting it"],["Enregistrer des versions où revenir","Séparer la version de test de la version en ligne","Lire ce qui a changé avant de l’accepter"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Can we go back to Tuesday?”","« On peut revenir à mardi ? »"),
  slides:[
  {l:"big",kick:_("Version control","Le contrôle de version"),big:_("A tool such as Git records each saved state of your project with a note. You can see what changed, and return to any earlier version.","Un outil comme Git enregistre chaque état du projet avec une note. On voit ce qui a changé et on peut revenir à toute version antérieure."),sub:_("Coding agents can make these saves for you; ask them to, after each working step.","Les agents de code peuvent faire ces enregistrements ; demandez-le après chaque étape qui marche.")},
  {l:"compare",neutral:true,h:_("Test version and live version","Version de test et version en ligne"),
   left:{h:_("Test version","Version de test"),items:_(["Where new changes land first","Only the team uses it","Breaking it is fine"],["Où arrivent d’abord les changements","Seule l’équipe l’utilise","La casser est sans gravité"])},
   right:{h:_("Live version","Version en ligne"),items:_(["What the 38 cooperatives use","Changes arrive only after checks","One person approves each release"],["Ce qu’utilisent les 38 coopératives","Les changements n’arrivent qu’après contrôle","Une personne valide chaque mise en ligne"])}},
  {l:"dialog",scene:_("A Friday change","Un changement du vendredi"),lines:[
   say(P.CAMILLE,"On Friday the export sheet stopped showing lab results. The French buyer is waiting.","Vendredi, la feuille export a cessé d’afficher les analyses. L’acheteur français attend."),
   you("The history shows Friday’s change. We return the live version to Thursday now, and fix the change on the test version.","L’historique montre le changement de vendredi. On remet la version en ligne à jeudi tout de suite, et on corrige sur la version de test.")]},
  {l:"icons",h:_("Habits that save you","Les habitudes qui sauvent"),items:[
   {ic:"check",h:_("Save after each working step","Enregistrer après chaque étape qui marche"),p:_("With a one-line note of what changed.","Avec une note d’une ligne.")},
   {ic:"search",h:_("Read the changes","Lire les changements"),p:_("Ask the agent to summarise what it modified.","Demandez à l’agent de résumer ce qu’il a modifié.")},
   {ic:"x",h:_("Never edit live directly","Ne jamais modifier en ligne directement"),p:_("Test first, then release.","Tester d’abord, puis publier.")}]}]},
 {k:"mcq",q:_("The live export sheet broke after Friday’s change. First action?","La feuille export en ligne a cassé après le changement de vendredi. Première action ?"),
  o:_(["Return the live version to Thursday’s state","Fix it directly on the live version, quickly","Ask the buyer to wait until next week","Delete the export sheet and rebuild it"],["Remettre la version en ligne à l’état de jeudi","La corriger directement en ligne, vite","Demander à l’acheteur d’attendre la semaine prochaine","Supprimer la feuille et la reconstruire"]),a:0,
  w:_("Restoring the last good version ends the harm in minutes; the fix then happens safely on the test version.","Restaurer la dernière bonne version arrête le problème en quelques minutes ; la correction se fait ensuite en sécurité sur la version de test.")},
 {k:"sort",q:_("Test version or live version?","Version de test ou version en ligne ?"),cats:_(["Test version","Live version"],["Version de test","Version en ligne"]),
  items:[[_("Trying a new field for organic certification","Essayer un nouveau champ pour la certification bio"),0],[_("Where cooperatives enter this week’s batches","Où les coopératives saisissent les lots de la semaine"),1],[_("Letting the agent try a risky change","Laisser l’agent tenter un changement risqué"),0],[_("Receives changes only after approval","Reçoit les changements seulement après validation"),1]],
  w:_("Experiments belong on the test version. The live version receives only approved, checked changes.","Les essais vont sur la version de test. La version en ligne ne reçoit que des changements validés et contrôlés.")}
 ]},
{id:"aidm2l3",min:10,t:_("Testing what you built","Tester ce que vous avez construit"),
 goals:_(["Turn the spec into test cases","Try wrong, empty and extreme inputs","Ask the assistant to write automatic tests"],["Transformer la spécification en cas de test","Essayer des saisies fausses, vides et extrêmes","Demander à l’assistant d’écrire des tests automatiques"]),
 steps:[
 {k:"vis",v:"deck",h:_("Breaking it on purpose","Le casser exprès"),
  slides:[
  {l:"icons",h:_("Three kinds of test input","Trois sortes de saisies de test"),items:[
   {ic:"check",h:_("Normal","Normales"),p:_("ESS-COOP12-0461, 120 kg, today’s date.","ESS-COOP12-0461, 120 kg, date du jour.")},
   {ic:"x",h:_("Wrong","Fausses"),p:_("“12O” with a letter O, a date in 2062.","« 12O » avec un O, une date en 2062.")},
   {ic:"alert",h:_("Edge","Limites"),p:_("Empty fields, 2,000 kg exactly, Arabic text.","Champs vides, 2 000 kg pile, texte arabe.")}]},
  {l:"dialog",scene:_("A field test","Un test de terrain"),lines:[
   say(P.SALMA,"In the cooperative, a member typed kilos with a comma: 120,5. The form saved 1,205.","À la coopérative, une adhérente a tapé les kilos avec une virgule : 120,5. Le formulaire a enregistré 1 205."),
   you("French and Arabic users write decimals with a comma. That goes into the spec and into the tests.","Les utilisateurs francophones et arabophones écrivent les décimales avec une virgule. Ça va dans la spécification et dans les tests.")]},
  {l:"flow",h:_("From spec to tests","De la spécification aux tests"),steps:[
   {h:_("Rule","Règle"),p:_("Kilos between 1 and 2,000.","Kilos entre 1 et 2 000.")},
   {h:_("Cases","Cas"),p:_("0, 1, 120,5, 2,000, 2,001, empty.","0, 1, 120,5, 2 000, 2 001, vide.")},
   {h:_("Expected","Attendu"),p:_("Accepted or a clear message.","Accepté ou un message clair.")},
   {h:_("Automate","Automatiser"),p:_("The assistant writes tests that rerun each change.","L’assistant écrit des tests relancés à chaque changement.")}]},
  {l:"big",kick:_("Tests that run themselves","Des tests qui tournent seuls"),big:_("Ask the assistant for automatic tests from your list of cases. Every future change then reruns them, catching old bugs that come back.","Demandez à l’assistant des tests automatiques à partir de votre liste. Chaque changement futur les relance et rattrape les vieux bugs qui reviennent."),sub:_("Read the tests: an assistant can write tests that always pass.","Lisez les tests : un assistant peut écrire des tests qui passent toujours.")}]},
 {k:"multi",q:_("Which inputs belong in the test list for the kilos field?","Quelles saisies vont dans la liste de test du champ kilos ?"),
  o:_(["120,5 written with a comma","An empty field","2,001, just above the limit","Only 120, a normal value"],["120,5 écrit avec une virgule","Un champ vide","2 001, juste au-dessus de la limite","Seulement 120, une valeur normale"]),a:[0,1,2],
  w:_("Real-world formats, empty fields and limits are where forms break. Normal values alone prove little.","Formats réels, champs vides et limites sont là où les formulaires cassent. Des valeurs normales seules prouvent peu.")},
 {k:"mcq",q:_("The assistant says “all 25 tests pass”. What do you check?","L’assistant dit « les 25 tests passent ». Que vérifiez-vous ?"),
  o:_(["That the tests really check the rules in the spec","Nothing: passing tests prove the app works","Only that there are more than 20 tests","That the tests ran in under a second"],["Que les tests vérifient vraiment les règles de la spécification","Rien : des tests réussis prouvent que l’appli marche","Seulement qu’il y a plus de 20 tests","Que les tests ont tourné en moins d’une seconde"]),a:0,
  w:_("A test can be written to pass whatever the app does. Reading what each test checks, against the spec, is what gives confidence.","Un test peut être écrit pour passer quoi que fasse l’appli. Lire ce que chaque test vérifie, face à la spécification, donne la confiance.")}
 ]},
{id:"aidm2l4",min:9,t:_("Reading errors and debugging","Lire les erreurs et déboguer"),
 goals:_(["Give the assistant the exact error and steps","Reproduce a bug before fixing it","Confirm the fix with the same steps"],["Donner à l’assistant l’erreur exacte et les étapes","Reproduire un bug avant de le corriger","Confirmer la correction avec les mêmes étapes"]),
 steps:[
 {k:"vis",v:"deck",h:_("“It doesn’t work”","« Ça ne marche pas »"),
  slides:[
  {l:"compare",h:_("Two bug reports","Deux signalements de bug"),
   left:{h:_("Useless","Inutile"),items:_(["“The form doesn’t work on my phone.”"],["« Le formulaire ne marche pas sur mon téléphone. »"])},
   right:{h:_("Useful","Utile"),items:_(["“On Android, after Save with no network, the page goes blank. Error: QuotaExceededError.”"],["« Sur Android, après Enregistrer sans réseau, la page devient blanche. Erreur : QuotaExceededError. »"])}},
  {l:"flow",h:_("A debugging routine","Une routine de débogage"),steps:[
   {h:_("Reproduce","Reproduire"),p:_("Find steps that cause it every time.","Trouver les étapes qui le provoquent à coup sûr.")},
   {h:_("Report","Signaler"),p:_("Steps, expected, actual, exact error text.","Étapes, attendu, obtenu, texte exact de l’erreur.")},
   {h:_("Fix","Corriger"),p:_("One change at a time.","Une modification à la fois.")},
   {h:_("Confirm","Confirmer"),p:_("Same steps; add a test.","Mêmes étapes ; ajouter un test.")}]},
  {l:"dialog",scene:_("The blank page","La page blanche"),lines:[
   say(P.RAYAN,"The phone stored every photo of every lab certificate offline. Storage filled up.","Le téléphone stockait hors ligne chaque photo de certificat. La mémoire s’est remplie."),
   you("So the fix is to keep photos small and send them first when the network returns. And a test with 200 stored batches.","Donc la correction : des photos légères, envoyées en premier au retour du réseau. Et un test avec 200 lots stockés.")]},
  {l:"big",kick:_("The exact words matter","Les mots exacts comptent"),big:_("Copy the full error message, not a paraphrase. It often names the cause, and the assistant can search the code for it.","Copiez le message d’erreur complet, pas une paraphrase. Il nomme souvent la cause, et l’assistant peut la chercher dans le code."),sub:_("A screenshot plus the steps beats a long description.","Une capture plus les étapes vaut mieux qu’une longue description.")}]},
 {k:"order",q:_("Put the debugging routine in order.","Remettez la routine de débogage dans l’ordre."),
  items:_(["Find steps that cause the bug every time","Report steps, expected and actual result, exact error","Fix one thing at a time","Repeat the same steps and add a test"],["Trouver les étapes qui provoquent le bug à coup sûr","Signaler étapes, attendu, obtenu, erreur exacte","Corriger une chose à la fois","Refaire les mêmes étapes et ajouter un test"]),
  w:_("A bug you can reproduce can be fixed and confirmed. One you cannot reproduce can only be guessed at.","Un bug reproductible se corrige et se confirme. Un bug non reproductible ne peut qu’être deviné.")},
 {k:"mcq",q:_("Which report helps the assistant most?","Quel signalement aide le plus l’assistant ?"),
  o:_(["Steps, what you expected, what happened and the exact error","“It’s broken again, please fix it properly this time.”","“The form is slow and sometimes weird on phones.”","A description of how frustrating the bug is"],["Étapes, attendu, obtenu et erreur exacte","« C’est encore cassé, corrige-le bien cette fois. »","« Le formulaire est lent et parfois bizarre sur téléphone. »","Une description de la frustration causée"]),a:0,
  w:_("Precise steps and the error text point to the cause. Vague reports lead to guessed fixes that may break something else.","Des étapes précises et le texte de l’erreur désignent la cause. Les signalements vagues mènent à des corrections devinées qui cassent autre chose.")}
 ]}
],
quiz:[
 {q:_("After each step, you should…","Après chaque étape, il faut…"),o:_(["Try it yourself, including wrong inputs", "Trust the assistant when it says done", "Move straight on to the next step", "Rewrite the app to be on the safe side"],["Essayer soi-même, mauvaises saisies comprises", "Croire l’assistant quand il dit fini", "Passer tout de suite à l’étape suivante", "Réécrire l’appli par précaution"]),a:0,w:_("Check before moving on.","Vérifier avant d’avancer.")},
 {q:_("New changes should land first on…","Les nouveaux changements arrivent d’abord sur…"),o:_(["The test version","The live version","Users’ phones","The buyer’s system"],["La version de test","La version en ligne","Les téléphones des utilisateurs","Le système de l’acheteur"]),a:0,w:_("Test, then release.","Tester, puis publier.")},
 {q:_("Decimal commas (120,5) belong…","Les décimales à virgule (120,5) vont…"),o:_(["In the spec and the tests","Nowhere: users must adapt","Only in the French version","In the error log"],["Dans la spécification et les tests","Nulle part : aux utilisateurs de s’adapter","Seulement en version française","Dans le journal d’erreurs"]),a:0,w:_("Real formats break forms.","Les formats réels cassent les formulaires.")},
 {q:_("A useful bug report includes…","Un signalement utile inclut…"),o:_(["Steps and the exact error text", "“It doesn’t work” and nothing more", "A general feeling about the app", "Only the name of the app"],["Les étapes et le texte exact de l’erreur", "« Ça ne marche pas », sans plus", "Une impression générale sur l’appli", "Seulement le nom de l’application"]),a:0,w:_("Reproduce, then fix.","Reproduire, puis corriger.")}
]};
})();
