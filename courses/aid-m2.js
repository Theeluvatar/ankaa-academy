/* AI-Assisted Development (aid), modules 3 and 4. Dec 2026. Sources: see courses/aid.js. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AID_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AID_M=window.AID_M||[];

M[2]={id:"aidm3",t:_("Safe and sound","Sûr et solide"),
lessons:[
{id:"aidm3l1",min:10,t:_("Keys, passwords and secrets","Clés, mots de passe et secrets"),
 goals:_(["Tell public keys from secret keys","Keep secrets out of code, chats and shared files","Act fast when a secret leaks"],["Distinguer clés publiques et clés secrètes","Garder les secrets hors du code, des conversations et des fichiers partagés","Réagir vite quand un secret fuit"]),
 steps:[
 {k:"vis",v:"deck",h:_("The key in the code","La clé dans le code"),
  slides:[
  {l:"dialog",scene:_("A worrying email","Un courriel inquiétant"),lines:[
   say(P.RAYAN,"The database provider warns: our secret key is visible in public files.","Le fournisseur de la base prévient : notre clé secrète est visible en public."),
   say(P.SALMA,"The assistant asked for it, so I pasted it.","L’assistant l’a demandée, je l’ai collée."),
   you("We change it now. Anyone who saw it could delete every batch.","On la change tout de suite. Quiconque l’a vue pourrait supprimer tous les lots.")]},
  {l:"compare",neutral:true,h:_("Two kinds of key","Deux sortes de clés"),
   left:{h:_("Public key","Clé publique"),items:_(["Meant to sit in a web page","Can only do what access rules allow","Safe if the rules are right"],["Faite pour figurer dans une page web","Ne peut faire que ce que les règles permettent","Sûre si les règles sont bonnes"])},
   right:{h:_("Secret key","Clé secrète"),items:_(["Bypasses access rules","Never in code, pages, chats or files","Held only by the owner"],["Contourne les règles d’accès","Jamais dans le code, les pages, les conversations, les fichiers","Détenue par le seul responsable"])}},
  {l:"icons",h:_("Where secrets must never go","Où les secrets ne doivent jamais aller"),items:[
   {ic:"doc",h:_("Code and project files","Code et fichiers du projet"),p:_("Especially anything shared or published.","Surtout ce qui est partagé ou publié.")},
   {ic:"mega",h:_("Chats with an assistant","Conversations avec un assistant"),p:_("Say where the key is set; never paste it.","Dites où la clé est réglée ; ne la collez jamais.")},
   {ic:"x",h:_("Screenshots and emails","Captures et courriels"),p:_("Check before you send.","Vérifiez avant d’envoyer.")}]},
  {l:"flow",h:_("If a secret leaks","Si un secret fuit"),steps:[
   {h:_("Revoke","Révoquer"),p:_("Cancel the key in the provider’s console.","Annuler la clé dans la console du fournisseur.")},
   {h:_("Replace","Remplacer"),p:_("Create a new one, stored safely.","En créer une nouvelle, rangée en sûreté.")},
   {h:_("Check","Vérifier"),p:_("Logs: was it used by anyone else?","Journaux : quelqu’un l’a-t-il utilisée ?")},
   {h:_("Clean","Nettoyer"),p:_("Remove it from files and history.","La retirer des fichiers et de l’historique.")}]}]},
 {k:"sort",q:_("Fine to put in the web page, or must stay secret?","Acceptable dans la page web, ou à garder secret ?"),cats:_(["Fine in the page","Must stay secret"],["Acceptable dans la page","À garder secret"]),
  items:[[_("The database’s public (anon) key, with access rules set","La clé publique (anon) de la base, avec règles d’accès"),0],[_("The database’s service key that bypasses rules","La clé de service qui contourne les règles"),1],[_("The admin account password","Le mot de passe du compte administrateur"),1],[_("The site’s public address","L’adresse publique du site"),0],[_("An email account’s app password","Le mot de passe d’application d’une messagerie"),1]],
  w:_("Public keys are designed to be seen and are limited by access rules. Anything that bypasses rules or logs in as someone stays secret.","Les clés publiques sont faites pour être vues et sont limitées par les règles d’accès. Tout ce qui contourne les règles ou se connecte comme quelqu’un reste secret.")},
 {k:"mcq",q:_("The assistant asks for your secret key “to finish the connection”. You…","L’assistant demande votre clé secrète « pour finir la connexion ». Vous…"),
  o:_(["Set it yourself in the protected settings and tell it where","Paste it in the chat, since it is a trusted tool","Put it in the code with a comment saying “secret”","Email it to yourself so the assistant can read it"],["La réglez vous-même dans les paramètres protégés et dites où","La collez dans la conversation, l’outil est fiable","La mettez dans le code avec un commentaire « secret »","Vous l’envoyez par courriel pour que l’assistant la lise"]),a:0,
  w:_("The assistant needs to know where the key lives, not its value. Pasting it puts it into chat history and often into files.","L’assistant doit savoir où est la clé, pas sa valeur. La coller la met dans l’historique et souvent dans des fichiers.")}
 ]},
{id:"aidm3l2",min:9,t:_("Personal data and where it lives","Les données personnelles et leur lieu de stockage"),
 goals:_(["Collect only the personal data a tool needs","Know where the data is hosted and who can see it","Set access rules before real data goes in"],["Ne collecter que les données personnelles nécessaires","Savoir où sont hébergées les données et qui les voit","Fixer les règles d’accès avant d’y mettre de vraies données"]),
 steps:[
 {k:"vis",v:"deck",h:_("The members’ list","La liste des adhérentes"),
  slides:[
  {l:"dialog",scene:_("A feature request","Une demande de fonction"),lines:[
   say(P.HASSAN,"Could the form also store each member’s ID card number and phone, for the buyers?","Le formulaire pourrait-il aussi stocker le numéro de carte d’identité et le téléphone de chaque adhérente, pour les acheteurs ?"),
   you("Buyers need the cooperative and the batch, not ID numbers. We keep the member’s name off the shared form and store nothing we do not need.","Les acheteurs ont besoin de la coopérative et du lot, pas des numéros d’identité. Le nom de l’adhérente ne figure pas dans le formulaire partagé, et on ne stocke rien d’inutile.")]},
  {l:"icons",h:_("Three questions before storing personal data","Trois questions avant de stocker des données personnelles"),items:[
   {ic:"target",h:_("Needed?","Nécessaire ?"),p:_("Would the tool work without it?","L’outil marcherait-il sans ?")},
   {ic:"globe",h:_("Where?","Où ?"),p:_("Which provider, which country, who can access.","Quel fournisseur, quel pays, qui y accède.")},
   {ic:"clock",h:_("How long?","Combien de temps ?"),p:_("When it is deleted.","Quand elle est supprimée.")}]},
  {l:"big",kick:_("The law applies to small tools too","La loi s’applique aussi aux petits outils"),big:_("In Morocco, Law 09-08 and the CNDP; in France, the GDPR; in Quebec, Law 25. A form built in an afternoon carries the same duties as any other system.","Au Maroc, la loi 09-08 et la CNDP ; en France, le RGPD ; au Québec, la Loi 25. Un formulaire fait en un après-midi a les mêmes obligations que tout système."),sub:_("Check with whoever handles data protection before launch.","Vérifiez avec la personne chargée de la protection des données avant lancement.")},
  {l:"compare",h:_("Before and after the access rules","Avant et après les règles d’accès"),
   left:{h:_("No rules yet","Pas encore de règles"),items:_(["Anyone with the public key reads every row","Real data loaded “to test”"],["Quiconque a la clé publique lit toutes les lignes","Vraies données chargées « pour tester »"])},
   right:{h:_("Rules first","Règles d’abord"),items:_(["Each cooperative sees only its own batches","Tests run on invented data"],["Chaque coopérative ne voit que ses lots","Tests faits sur des données inventées"])}}]},
 {k:"spot",q:_("Tap the fields the batch form does not need.","Touchez les champs dont le formulaire de lots n’a pas besoin."),
  sents:_(["Batch number","Cooperative name","Member’s national ID number","Weight in kilos","Member’s personal phone number"],["Numéro de lot","Nom de la coopérative","Numéro de carte d’identité de l’adhérente","Poids en kilos","Téléphone personnel de l’adhérente"]),a:[2,4],
  w:_("Traceability needs the batch, its origin and quantity. Personal identifiers add legal duties and risk without serving the purpose.","La traçabilité exige le lot, son origine et sa quantité. Les identifiants personnels ajoutent obligations et risques sans servir le but.")},
 {k:"mcq",q:_("When should access rules be set on the database?","Quand faut-il fixer les règles d’accès de la base ?"),
  o:_(["Before any real data goes in","After the first month of real use","When a cooperative complains","Only if the data is sold to buyers"],["Avant d’y mettre la moindre vraie donnée","Après un premier mois d’usage réel","Quand une coopérative se plaint","Seulement si les données sont vendues"]),a:0,
  w:_("With a public key in the page, missing rules mean anyone can read everything from day one.","Avec une clé publique dans la page, sans règles, n’importe qui lit tout dès le premier jour.")}
 ]},
{id:"aidm3l3",min:9,t:_("Packages and the supply chain of code","Les paquets et la chaîne d’approvisionnement du code"),
 goals:_(["Know that assistants pull in third-party packages","Check that a suggested package is real and maintained","Keep the number of dependencies low"],["Savoir que les assistants ajoutent des paquets tiers","Vérifier qu’un paquet suggéré existe et est maintenu","Limiter le nombre de dépendances"]),
 steps:[
 {k:"vis",v:"deck",h:_("A package that should not exist","Un paquet qui ne devrait pas exister"),
  slides:[
  {l:"big",kick:_("Your code is mostly other people’s code","Votre code est surtout celui des autres"),big:_("Assistants add ready-made packages for dates, files or charts. Each one is code you run without having read it.","Les assistants ajoutent des paquets tout faits pour dates, fichiers ou graphiques. Chacun est du code que vous exécutez sans l’avoir lu."),sub:_("Fewer packages means less to trust and less to update.","Moins de paquets, c’est moins à faire confiance et moins à mettre à jour.")},
  {l:"dialog",scene:_("A suspicious install","Une installation suspecte"),lines:[
   say(P.RAYAN,"The assistant installed “argan-batch-utils”. It has 12 downloads and appeared last week.","L’assistant a installé « argan-batch-utils ». 12 téléchargements, apparu la semaine dernière."),
   you("Assistants sometimes invent package names, and attackers publish packages under those names. Remove it and ask for a known library.","Les assistants inventent parfois des noms de paquets, et des attaquants publient des paquets sous ces noms. Retire-le et demande une bibliothèque connue.")]},
  {l:"icons",h:_("Before accepting a package","Avant d’accepter un paquet"),items:[
   {ic:"search",h:_("Is it real and known?","Existe-t-il, est-il connu ?"),p:_("Many users, a clear author, a history.","Beaucoup d’utilisateurs, un auteur clair, un historique.")},
   {ic:"clock",h:_("Is it maintained?","Est-il maintenu ?"),p:_("Recent updates and security fixes.","Mises à jour et correctifs récents.")},
   {ic:"x",h:_("Is it needed?","Est-il nécessaire ?"),p:_("Could a few lines of our own code do it?","Quelques lignes de notre code suffiraient-elles ?")}]},
  {l:"flow",h:_("Keeping dependencies healthy","Garder des dépendances saines"),steps:[
   {h:_("List","Lister"),p:_("Know every package the tool uses.","Connaître chaque paquet utilisé.")},
   {h:_("Pin","Figer"),p:_("Fix versions so updates are deliberate.","Fixer les versions pour des mises à jour choisies.")},
   {h:_("Alert","Alerter"),p:_("Turn on security alerts.","Activer les alertes de sécurité.")},
   {h:_("Update","Mettre à jour"),p:_("On the test version first.","Sur la version de test d’abord.")}]}]},
 {k:"mcq",q:_("The assistant suggests a package with 12 downloads, created last week. You…","L’assistant propose un paquet de 12 téléchargements, créé la semaine dernière. Vous…"),
  o:_(["Reject it; ask for a known library or plain code", "Install it, since the assistant chose it for you", "Install it only on the live version of the tool", "Check that its name sounds professional enough"],["Le refuser ; demander une bibliothèque connue", "L’installer, puisque l’assistant l’a choisi", "L’installer seulement sur la version en ligne", "Vérifier que son nom sonne assez professionnel"]),a:0,
  w:_("A new, barely used package matching an invented-sounding name is a classic trap. Known libraries or a few lines of plain code are safer.","Un paquet récent, peu utilisé, au nom inventé est un piège classique. Les bibliothèques connues ou quelques lignes de code simple sont plus sûres.")},
 {k:"sort",q:_("Good dependency habit or risky one?","Bonne habitude ou habitude risquée ?"),cats:_(["Good habit","Risky"],["Bonne habitude","Risquée"]),
  items:[[_("Security alerts switched on","Alertes de sécurité activées"),0],[_("Accepting every package the assistant adds","Accepter tout paquet ajouté par l’assistant"),1],[_("Updating packages on the test version first","Mettre à jour d’abord sur la version de test"),0],[_("Adding a package for one simple date format","Ajouter un paquet pour un simple format de date"),1]],
  w:_("Alerts and tested updates keep risk visible. Unchecked or unnecessary packages add code nobody reviewed.","Alertes et mises à jour testées gardent le risque visible. Les paquets non vérifiés ou inutiles ajoutent du code que personne n’a relu.")}
 ]}
],
quiz:[
 {q:_("A secret key should be…","Une clé secrète doit être…"),o:_(["Kept out of code, chats and files", "Pasted into the assistant’s chat", "Written in the code with a comment", "Shared with the team by email"],["Hors du code, des conversations, des fichiers", "Collée dans la conversation de l’assistant", "Écrite dans le code avec un commentaire", "Partagée avec l’équipe par courriel"]),a:0,w:_("It bypasses access rules.","Elle contourne les règles d’accès.")},
 {q:_("If a secret key leaks, first…","Si une clé secrète fuit, d’abord…"),o:_(["Revoke it","Hide the file","Wait and see","Tell the assistant"],["La révoquer","Cacher le fichier","Attendre","Prévenir l’assistant"]),a:0,w:_("Then replace, check, clean.","Puis remplacer, vérifier, nettoyer.")},
 {q:_("Access rules on a database are set…","Les règles d’accès d’une base se fixent…"),o:_(["Before real data goes in","After launch","When someone complains","Never for small tools"],["Avant d’y mettre de vraies données","Après lancement","Après une plainte","Jamais pour les petits outils"]),a:0,w:_("Rules first.","Les règles d’abord.")},
 {q:_("A new package with 12 downloads should be…","Un nouveau paquet à 12 téléchargements doit être…"),o:_(["Rejected in favour of a known library", "Trusted, as the assistant chose it", "Installed straight on the live version", "Copied into the project by hand"],["Refusé au profit d’une bibliothèque connue", "Cru, puisque l’assistant l’a choisi", "Installé directement en version en ligne", "Copié à la main dans le projet"]),a:0,w:_("Invented names can be traps.","Les noms inventés peuvent être des pièges.")}
]};

M[3]={id:"aidm4",t:_("Shipping and keeping it alive","Livrer et faire durer"),
lessons:[
{id:"aidm4l1",min:9,t:_("Releasing to real users","Publier pour de vrais utilisateurs"),
 goals:_(["Run a release checklist","Pilot with a few users first","Keep a way back if the release goes wrong"],["Suivre une liste de contrôle de publication","Piloter d’abord avec quelques utilisateurs","Garder une voie de retour si la publication tourne mal"]),
 steps:[
 {k:"vis",v:"deck",h:_("Going live with 38 cooperatives","Mettre en ligne pour 38 coopératives"),
  slides:[
  {l:"flow",h:_("A release in four moves","Une publication en quatre temps"),steps:[
   {h:_("Check","Contrôler"),p:_("Tests pass; phone-size check by a person.","Tests réussis ; vérification sur téléphone par une personne.")},
   {h:_("Pilot","Piloter"),p:_("Three cooperatives for two weeks.","Trois coopératives pendant deux semaines.")},
   {h:_("Approve","Valider"),p:_("One named person says go.","Une personne nommée donne le feu vert.")},
   {h:_("Release","Publier"),p:_("Everyone, with the old way still possible.","Tout le monde, l’ancienne voie restant possible.")}]},
  {l:"dialog",scene:_("The pilot","Le pilote"),lines:[
   say(P.SALMA,"Two of the three pilot cooperatives have almost no signal in the afternoon.","Deux des trois coopératives pilotes n’ont presque pas de réseau l’après-midi."),
   you("Good to learn now, not with all 38. The offline mode gets a field test before release.","Mieux vaut l’apprendre maintenant qu’avec les 38. Le mode hors ligne passe un test de terrain avant la publication.")]},
  {l:"icons",h:_("The release checklist","La liste de publication"),items:[
   {ic:"check",h:_("Tests and phone check","Tests et contrôle téléphone"),p:_("Automatic tests pass; a person tried it on a phone.","Tests automatiques réussis ; une personne a essayé sur téléphone.")},
   {ic:"doc",h:_("Short guide","Guide court"),p:_("One page with pictures, in French and Arabic.","Une page illustrée, en français et en arabe.")},
   {ic:"recycle",h:_("Way back","Voie de retour"),p:_("Previous version ready; spreadsheets still accepted.","Version précédente prête ; tableurs encore acceptés.")}]},
  {l:"big",kick:_("One person approves","Une personne valide"),big:_("The person who built it is not the one who approves it. A second pair of eyes catches what the builder no longer sees.","Celui qui construit n’est pas celui qui valide. Un second regard attrape ce que le constructeur ne voit plus."),sub:_("At Arganis, Hassan approves each release after Salma’s check.","Chez Arganis, Hassan valide chaque publication après le contrôle de Salma.")}]},
 {k:"order",q:_("Put the release steps in order.","Remettez les étapes de publication dans l’ordre."),
  items:_(["Tests pass and a person checks it on a phone","Pilot with three cooperatives","A named person approves","Release to all, with the old way still possible"],["Tests réussis et contrôle sur téléphone","Pilote avec trois coopératives","Une personne nommée valide","Publication pour tous, l’ancienne voie restant possible"]),
  w:_("Checks, then a small pilot, then approval, then a reversible release.","Contrôles, puis petit pilote, puis validation, puis publication réversible.")},
 {k:"mcq",q:_("Why keep spreadsheets accepted for a while after release?","Pourquoi accepter encore les tableurs quelque temps après la publication ?"),
  o:_(["So work continues if the new tool fails","To make the release look less important","Because cooperatives prefer printing them","So the old process can never be retired"],["Pour que le travail continue si le nouvel outil échoue","Pour que la publication paraisse moins importante","Parce que les coopératives préfèrent les imprimer","Pour que l’ancien processus ne soit jamais retiré"]),a:0,
  w:_("A fallback protects the harvest season from a bug. It is retired once the tool has proven itself.","Une solution de repli protège la récolte contre un bug. On la retire une fois l’outil éprouvé.")}
 ]},
{id:"aidm4l2",min:9,t:_("When to call a professional","Quand faire appel à un professionnel"),
 goals:_(["Recognise when a tool outgrows self-building","Prepare a hand-over a developer can use","Agree who maintains what"],["Reconnaître quand un outil dépasse l’auto-construction","Préparer une passation utilisable par un développeur","Convenir de qui maintient quoi"]),
 steps:[
 {k:"vis",v:"deck",h:_("The buyers want access","Les acheteurs veulent un accès"),
  slides:[
  {l:"dialog",scene:_("A bigger request","Une demande plus grande"),lines:[
   say(P.CAMILLE,"Three French buyers want logins to see their batches and lab results directly.","Trois acheteurs français veulent un accès pour voir leurs lots et analyses directement."),
   you("Outside accounts, contracts and confidential results: that is the point to bring in Rayan and a proper review.","Des comptes externes, des contrats et des résultats confidentiels : c’est le moment de faire venir Rayan et une vraie revue.")]},
  {l:"icons",h:_("Signs it has outgrown you","Signes que l’outil vous dépasse"),items:[
   {ic:"globe",h:_("Outside users","Utilisateurs externes"),p:_("Customers or the public log in.","Clients ou public se connectent.")},
   {ic:"coin",h:_("Money or contracts","Argent ou contrats"),p:_("It takes payments or holds commitments.","Il encaisse ou porte des engagements.")},
   {ic:"alert",h:_("Hard to fix","Difficile à corriger"),p:_("Each change breaks something; nobody understands it.","Chaque changement casse quelque chose ; personne ne le comprend.")}]},
  {l:"compare",h:_("A hand-over that fails or works","Une passation qui échoue ou réussit"),
   left:{h:_("Fails","Échoue"),items:_(["“Here is the folder, good luck.”","Secrets in the files, no tests"],["« Voici le dossier, bon courage. »","Secrets dans les fichiers, aucun test"])},
   right:{h:_("Works","Réussit"),items:_(["Spec, history, tests, known issues","Secrets handed over separately and changed"],["Spécification, historique, tests, problèmes connus","Secrets remis à part, puis changés"])}},
  {l:"big",kick:_("Self-building is a start, not a trap","L’auto-construction est un départ, pas un piège"),big:_("A working prototype with a clear spec and tests is a gift to a developer. It shows exactly what users need.","Un prototype qui marche, avec spécification et tests clairs, est un cadeau pour un développeur. Il montre exactement le besoin."),sub:_("Agree in writing who maintains what after the hand-over.","Convenez par écrit de qui maintient quoi après la passation.")}]},
 {k:"multi",q:_("Which signs say the tool needs a professional?","Quels signes indiquent qu’il faut un professionnel ?"),
  o:_(["Outside buyers will log in","It will hold confidential lab results","Every fix now breaks something else","It needs a new colour for a button"],["Des acheteurs externes vont se connecter","Il contiendra des analyses confidentielles","Chaque correction casse autre chose","Il faut une nouvelle couleur de bouton"]),a:[0,1,2],
  w:_("Outside access, sensitive data and fragile code raise the stakes. A colour change does not.","Accès externes, données sensibles et code fragile élèvent les enjeux. Une couleur, non.")},
 {k:"mcq",q:_("What makes the best hand-over to Rayan?","Qu’est-ce qui fait la meilleure passation à Rayan ?"),
  o:_(["Spec, version history, tests and known issues","The project folder with all keys still inside","A demo video without any documents","A list of the AI tools that were used"],["Spécification, historique, tests et problèmes connus","Le dossier du projet avec toutes les clés dedans","Une vidéo de démonstration sans documents","La liste des outils d’IA utilisés"]),a:0,
  w:_("Those four let a developer understand, verify and extend the tool. Keys are handed over separately and then replaced.","Ces quatre éléments permettent de comprendre, vérifier et étendre l’outil. Les clés sont remises à part puis remplacées.")}
 ]},
{id:"aidm4l3",min:9,t:_("Documentation and ownership","Documentation et responsabilité"),
 goals:_(["Write the short documents a tool needs to survive","Name an owner and a back-up person","Plan a yearly review or retirement"],["Rédiger les courts documents nécessaires à la survie d’un outil","Nommer un responsable et un suppléant","Prévoir une revue annuelle ou un retrait"]),
 steps:[
 {k:"vis",v:"deck",h:_("If Salma is away","Si Salma est absente"),
  slides:[
  {l:"dialog",scene:_("Holiday season","La période des congés"),lines:[
   say(P.HASSAN,"Salma is away for three weeks in August. What if the form stops?","Salma part trois semaines en août. Et si le formulaire s’arrête ?"),
   you("Then Rayan follows the one-page guide: where it runs, how to restore yesterday’s version, whom to call.","Alors Rayan suit la page de consignes : où il tourne, comment restaurer la version de la veille, qui appeler.")]},
  {l:"icons",h:_("Three short documents","Trois documents courts"),items:[
   {ic:"doc",h:_("README","Fiche projet"),p:_("What it does, where it runs, how to start it.","Ce qu’il fait, où il tourne, comment le lancer.")},
   {ic:"alert",h:_("If it breaks","En cas de panne"),p:_("Restore steps, contacts, fallback.","Étapes de restauration, contacts, solution de repli.")},
   {ic:"check",h:_("Change log","Journal des changements"),p:_("What changed, when, by whom.","Ce qui a changé, quand, par qui.")}]},
  {l:"timeline",h:_("The life of a small tool","La vie d’un petit outil"),ev:[
   {d:_("Launch","Lancement"),t:_("Owner, back-up and documents in place","Responsable, suppléant et documents en place")},
   {d:_("Each year","Chaque année"),t:_("Review: still used? still safe? packages up to date?","Revue : encore utilisé ? encore sûr ? paquets à jour ?")},
   {d:_("End","Fin"),t:_("Retire it: export data, close accounts, revoke keys","Le retirer : exporter les données, fermer les comptes, révoquer les clés")}]},
  {l:"big",kick:_("Ask the assistant to write them","Demandez à l’assistant de les écrire"),big:_("Coding assistants are good at drafting a README and a restore guide from the project. You check that a non-developer can follow them.","Les assistants de code rédigent bien une fiche projet et un guide de restauration. Vous vérifiez qu’un non-développeur peut les suivre."),sub:_("Test the guide: can Rayan restore the form without Salma?","Testez le guide : Rayan peut-il restaurer le formulaire sans Salma ?")}]},
 {k:"multi",q:_("What should be in place before Salma’s holiday?","Que faut-il avant les congés de Salma ?"),
  o:_(["A named back-up person","A restore guide that has been tested","Contacts for the hosting provider","A promise that nothing will break"],["Un suppléant nommé","Un guide de restauration testé","Les contacts de l’hébergeur","La promesse que rien ne cassera"]),a:[0,1,2],
  w:_("A back-up, a tested guide and contacts turn an outage into a short delay. Promises do not.","Un suppléant, un guide testé et des contacts transforment une panne en court retard. Les promesses, non.")},
 {k:"mcq",q:_("Retiring an old tool should include…","Retirer un vieil outil doit inclure…"),
  o:_(["Exporting data and revoking its keys","Deleting the folder and forgetting it","Leaving it online in case someone needs it","Keeping the keys active for later use"],["L’export des données et la révocation des clés","La suppression du dossier, sans plus","Le laisser en ligne au cas où","Garder les clés actives pour plus tard"]),a:0,
  w:_("Forgotten tools with live keys are open doors. A clean retirement keeps the data and closes access.","Des outils oubliés aux clés actives sont des portes ouvertes. Un retrait propre garde les données et ferme les accès.")}
 ]}
],
quiz:[
 {q:_("Before releasing to all users…","Avant de publier pour tous…"),o:_(["Pilot with a few users","Release on Friday evening","Skip the phone check","Delete the old process"],["Piloter avec quelques utilisateurs","Publier le vendredi soir","Sauter le contrôle téléphone","Supprimer l’ancien processus"]),a:0,w:_("Learn small first.","Apprendre petit d’abord.")},
 {q:_("Who approves a release?","Qui valide une publication ?"),o:_(["A named person other than the builder", "The builder alone, who knows it best", "The coding assistant that wrote it", "Nobody, if the tests have passed"],["Une personne nommée autre que le constructeur", "Le constructeur seul, qui le connaît bien", "L’assistant de code qui l’a écrit", "Personne, si les tests sont réussis"]),a:0,w:_("A second pair of eyes.","Un second regard.")},
 {q:_("External buyer logins mean…","Des accès pour acheteurs externes signifient…"),o:_(["Time to involve a professional", "A quick job for one evening", "No change in the level of risk", "A reason to remove some tests"],["Le moment d’associer un professionnel", "Un travail rapide pour un soir", "Aucun changement du niveau de risque", "Une raison de retirer des tests"]),a:0,w:_("Higher stakes.","Enjeux plus élevés.")},
 {q:_("Every small tool needs…","Chaque petit outil a besoin…"),o:_(["An owner, a back-up and short docs", "Nothing more once it works well", "A long manual of a hundred pages", "A brand-new AI model every year"],["Un responsable, un suppléant, de courts documents", "Rien de plus une fois qu’il marche bien", "Un long manuel d’une centaine de pages", "Un tout nouveau modèle d’IA chaque année"]),a:0,w:_("So it survives absences.","Pour survivre aux absences.")}
]};
})();
