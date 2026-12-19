/* Connected AI: Assistants on Your Own Documents and Tools (aic), modules 1 and 2. Dec 2026. Rebuilt AI track, course 4 (replaces ai2 on approval).
   Sources: see courses/aic.js. Case company and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIC_P=window.AIC_P||{
 NORA:{name:_("Nora Bensaïd","Nora Bensaïd"),role:_("Head of sustainability","Directrice du développement durable"),c:"#2E8B6E"},
 MARC:{name:_("Marc Lefebvre","Marc Lefebvre"),role:_("IT architect","Architecte informatique"),c:"#3F6FB5"},
 SAMIRA:{name:_("Samira El Idrissi","Samira El Idrissi"),role:_("Customer service manager","Responsable du service client"),c:"#A8576A"},
 OLIVIER:{name:_("Olivier Caron","Olivier Caron"),role:_("Information security officer","Responsable de la sécurité de l’information"),c:"#7A5BA8"},
 HAMZA:{name:_("Hamza Chraibi","Hamza Chraibi"),role:_("Procurement analyst","Analyste achats"),c:"#B86B3C"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIC_M=window.AIC_M||[];

M[0]={id:"aicm1",t:_("Why connect AI","Pourquoi connecter l’IA"),
lessons:[
{id:"aicm1l1",min:9,t:_("What a model alone cannot know","Ce qu’un modèle seul ne peut pas savoir"),
 goals:_(["Explain why a general model does not know your company","Recognise answers invented to fill the gap","Decide when an assistant needs your own sources"],["Expliquer pourquoi un modèle général ne connaît pas votre entreprise","Reconnaître les réponses inventées pour combler le vide","Décider quand un assistant a besoin de vos propres sources"]),
 steps:[
 {k:"vis",v:"deck",h:_("“What is our recycled-content target?”","« Quel est notre objectif de contenu recyclé ? »"),
  c:_("Veltis Packaging makes plastic and cardboard packaging in Agadir, Lille and Montreal, with 1,300 staff. Customers, auditors and staff ask the same questions every day about its policies, certificates and ESG data. You lead the project to give them an assistant that answers from Veltis’s own documents.","Veltis Packaging fabrique des emballages plastique et carton à Agadir, Lille et Montréal, avec 1 300 salariés. Clients, auditeurs et salariés posent chaque jour les mêmes questions sur ses politiques, certificats et données ESG. Vous pilotez le projet d’assistant qui répond à partir des documents de Veltis."),
  slides:[
  {l:"dialog",scene:_("A test at Veltis","Un test chez Veltis"),lines:[
   say(P.NORA,"I asked a public chatbot for Veltis’s 2030 recycled-content target. It said 50%.","J’ai demandé à un chatbot public l’objectif 2030 de contenu recyclé de Veltis. Il a dit 50 %."),
   you("Our target is 35%, set last March. The model has never seen our documents, so it guessed.","Notre objectif est de 35 %, fixé en mars dernier. Le modèle n’a jamais vu nos documents, il a deviné.")]},
  {l:"icons",h:_("Three gaps in a model alone","Trois manques d’un modèle seul"),items:[
   {ic:"doc",h:_("Your documents","Vos documents"),p:_("Policies, contracts and data it was never trained on.","Politiques, contrats, données jamais vus à l’entraînement.")},
   {ic:"clock",h:_("Recent facts","Faits récents"),p:_("Anything after its training cut-off.","Tout ce qui suit sa date de fin d’entraînement.")},
   {ic:"factory",h:_("Your systems","Vos systèmes"),p:_("Live stock, orders or emissions data.","Stocks, commandes ou émissions en temps réel.")}]},
  {l:"big",kick:_("Why it still answers","Pourquoi il répond quand même"),big:_("A model predicts a likely answer. With no source, “likely” for a packaging firm may be 50%, so it says 50%, with the same confidence as a fact.","Un modèle prédit une réponse probable. Sans source, le « probable » pour un emballeur peut être 50 %, alors il dit 50 %, avec l’assurance d’un fait."),sub:_("Connecting it to your sources is how you replace guesses with your facts.","Le connecter à vos sources remplace les suppositions par vos faits.")},
  {l:"compare",h:_("The same question, two assistants","La même question, deux assistants"),
   left:{h:_("Model alone","Modèle seul"),items:_(["“The target is 50% by 2030.”","No source, no date"],["« L’objectif est 50 % d’ici 2030. »","Ni source, ni date"])},
   right:{h:_("Connected to Veltis sources","Connecté aux sources de Veltis"),items:_(["“35% by 2030, set in March 2026.”","Cites the board-approved policy, page 3"],["« 35 % d’ici 2030, fixé en mars 2026. »","Cite la politique validée par le conseil, page 3"])}}]},
 {k:"sort",q:_("Can a general model answer this reliably on its own?","Un modèle général peut-il répondre seul de façon fiable ?"),cats:_(["Yes, general knowledge","No, needs Veltis sources"],["Oui, savoir général","Non, sources Veltis nécessaires"]),
  items:[[_("What does “recycled content” usually mean?","Que signifie en général « contenu recyclé » ?"),0],[_("Which Veltis plants hold ISO 14001?","Quelles usines Veltis sont certifiées ISO 14001 ?"),1],[_("What is Veltis’s 2025 Scope 2 figure?","Quel est le chiffre de scope 2 de Veltis en 2025 ?"),1],[_("What is a life-cycle assessment?","Qu’est-ce qu’une analyse de cycle de vie ?"),0],[_("When does our certificate for the Lille site expire?","Quand expire notre certificat du site de Lille ?"),1]],
  w:_("General concepts are in the model’s training. Company facts, figures and dates are not: without your sources, the model can only guess.","Les notions générales sont dans l’entraînement. Les faits, chiffres et dates de l’entreprise non : sans vos sources, le modèle ne peut que deviner.")},
 {k:"mcq",q:_("Why did the chatbot say 50% with confidence?","Pourquoi le chatbot a-t-il dit 50 % avec assurance ?"),
  o:_(["It predicts a likely answer, with or without a source","It found an old Veltis report online","It mixed up Veltis with a competitor’s report","It was trained on Veltis’s internal documents"],["Il prédit une réponse probable, avec ou sans source","Il a trouvé un ancien rapport Veltis en ligne","Il a confondu Veltis avec le rapport d’un concurrent","Il a été entraîné sur les documents internes de Veltis"]),a:0,
  w:_("Confidence is the same whether the answer is grounded or guessed. That is why company questions need company sources.","L’assurance est la même, réponse fondée ou devinée. C’est pourquoi les questions sur l’entreprise exigent ses sources.")}
 ]},
{id:"aicm1l2",min:10,t:_("Three ways to give AI your context","Trois façons de donner votre contexte à l’IA"),
 goals:_(["Compare pasting, retrieval and tool connections","Match each to the right kind of question","See why they are often combined"],["Comparer copier-coller, recherche documentaire et connexion d’outils","Associer chacun au bon type de question","Comprendre pourquoi on les combine souvent"]),
 steps:[
 {k:"vis",v:"deck",h:_("Paste, retrieve or connect","Coller, rechercher ou connecter"),
  slides:[
  {l:"icons",h:_("Three ways in","Trois voies d’accès"),items:[
   {ic:"doc",h:_("Paste","Coller"),p:_("You attach the document yourself. Fine for one file, once.","Vous joignez le document. Bien pour un fichier, une fois.")},
   {ic:"search",h:_("Retrieve","Rechercher"),p:_("The assistant searches a document library and quotes it.","L’assistant cherche dans une bibliothèque et la cite.")},
   {ic:"factory",h:_("Connect","Connecter"),p:_("The assistant calls a system: stock, CRM, energy meters.","L’assistant interroge un système : stocks, CRM, compteurs.")}]},
  {l:"dialog",scene:_("Customer questions","Les questions des clients"),lines:[
   say(P.SAMIRA,"My team answers 300 questions a week. Half are about certificates and policies, half about order status.","Mon équipe répond à 300 questions par semaine. La moitié sur certificats et politiques, l’autre sur l’état des commandes."),
   you("Policies live in documents: retrieval. Order status lives in the order system: a tool connection.","Les politiques sont dans des documents : recherche. L’état des commandes est dans le système de commandes : connexion d’outil.")]},
  {l:"compare",neutral:true,h:_("Retrieval or tool","Recherche ou outil"),
   left:{h:_("Retrieval","Recherche"),items:_(["Text that changes slowly","Policies, reports, contracts","Answers quote a passage"],["Des textes qui changent lentement","Politiques, rapports, contrats","Les réponses citent un passage"])},
   right:{h:_("Tool connection","Connexion d’outil"),items:_(["Data that changes by the hour","Orders, stock, meter readings","Answers show a live value"],["Des données qui changent d’heure en heure","Commandes, stocks, relevés de compteurs","Les réponses montrent une valeur en direct"])}},
  {l:"big",kick:_("Often both","Souvent les deux"),big:_("“Is order 4471 made with 35% recycled content, as our policy promises?” needs the policy from documents and the order from a system.","« La commande 4471 contient-elle 35 % de recyclé, comme le promet notre politique ? » exige la politique (documents) et la commande (système)."),sub:_("Design around the questions people really ask.","Concevez autour des questions réellement posées.")}]},
 {k:"sort",q:_("Which route does each question need?","Quelle voie chaque question demande-t-elle ?"),cats:_(["Retrieval from documents","Live tool connection"],["Recherche dans les documents","Connexion d’outil en direct"]),
  items:[[_("What does our supplier code say on child labour?","Que dit notre code fournisseurs sur le travail des enfants ?"),0],[_("Has order 4471 shipped?","La commande 4471 est-elle expédiée ?"),1],[_("What is in our 2025 sustainability report on water?","Que dit notre rapport 2025 sur l’eau ?"),0],[_("How much electricity did Agadir use this week?","Combien d’électricité Agadir a-t-il consommé cette semaine ?"),1],[_("Which recycled resin grades are in stock in Lille today?","Quelles qualités de résine recyclée sont en stock à Lille aujourd’hui ?"),1]],
  w:_("Stable text is retrieved and quoted. Values that change by the hour come from the system that holds them.","Les textes stables sont recherchés et cités. Les valeurs qui changent d’heure en heure viennent du système qui les détient.")},
 {k:"mcq",q:_("Nora needs one answer from a single 40-page audit report, once. Best route?","Nora a besoin d’une réponse tirée d’un seul rapport d’audit de 40 pages, une fois. Meilleure voie ?"),
  o:_(["Paste the report into an approved assistant","Build a retrieval system for the whole company","Connect the assistant to the audit firm’s systems","Fine-tune a model on the audit report"],["Coller le rapport dans un assistant validé","Bâtir une recherche documentaire pour toute l’entreprise","Connecter l’assistant aux systèmes du cabinet d’audit","Ajuster un modèle sur le rapport d’audit"]),a:0,
  w:_("For one document used once, attaching it is enough. Retrieval and connections pay off when questions repeat across many documents or live data.","Pour un document utilisé une fois, le joindre suffit. Recherche et connexions se justifient quand les questions se répètent sur beaucoup de documents ou de données vivantes.")}
 ]},
{id:"aicm1l3",min:9,t:_("Choosing the first use case","Choisir le premier cas d’usage"),
 goals:_(["Score use cases by value and risk","Start where errors are visible and cheap","Define what success looks like before building"],["Noter les cas d’usage par valeur et risque","Commencer là où les erreurs sont visibles et peu coûteuses","Définir la réussite avant de construire"]),
 steps:[
 {k:"vis",v:"deck",h:_("Five ideas, one pilot","Cinq idées, un pilote"),
  slides:[
  {l:"bars",h:_("Questions per week, by request type","Questions par semaine, par type"),rows:[
   {lab:_("Certificates and policies (customers)","Certificats et politiques (clients)"),val:_("150","150"),v:150},
   {lab:_("Order status (customers)","État des commandes (clients)"),val:_("150","150"),v:150},
   {lab:_("HR policies (staff)","Politiques RH (salariés)"),val:_("90","90"),v:90},
   {lab:_("ESG questionnaires (customers)","Questionnaires ESG (clients)"),val:_("40","40"),v:40}],
   note:_("Count from Veltis’s ticket system, last quarter.","Décompte du système de tickets de Veltis, dernier trimestre.")},
  {l:"dialog",scene:_("Picking the pilot","Choisir le pilote"),lines:[
   say(P.MARC,"ESG questionnaires are the most painful. Start there?","Les questionnaires ESG sont les plus pénibles. On commence par là ?"),
   you("They are sent to customers under our name, with figures. Errors there are costly and hard to spot. Start with internal answers on certificates, reviewed by Samira’s team.","Ils partent chez les clients à notre nom, avec des chiffres. Les erreurs y coûtent cher et se voient mal. Commençons par les réponses internes sur les certificats, relues par l’équipe de Samira.")]},
  {l:"flow",h:_("A good first pilot","Un bon premier pilote"),steps:[
   {h:_("Frequent","Fréquent"),p:_("Enough questions to learn fast.","Assez de questions pour apprendre vite.")},
   {h:_("Bounded","Borné"),p:_("A clear set of source documents.","Un ensemble clair de documents sources.")},
   {h:_("Reviewed","Relu"),p:_("A person checks before it reaches a customer.","Une personne vérifie avant le client.")},
   {h:_("Measured","Mesuré"),p:_("Success defined in numbers first.","La réussite définie en chiffres d’abord.")}]},
  {l:"big",kick:_("Define success first","Définir la réussite d’abord"),big:_("For example: 90% of answers correct and cited on a test set of 60 real questions, and agents save at least 5 minutes per ticket.","Par exemple : 90 % de réponses justes et citées sur 60 vraies questions de test, et au moins 5 minutes gagnées par ticket."),sub:_("Without a target, every pilot looks like a success.","Sans cible, tout pilote ressemble à une réussite.")}]},
 {k:"order",q:_("Rank these pilots, best first pilot first.","Classez ces pilotes, le meilleur premier pilote d’abord."),
  items:_(["Internal answers on certificates, reviewed by agents","Staff questions on HR policies, with links to sources","Customer-facing chatbot on order status","Automatic answers to customer ESG questionnaires"],["Réponses internes sur les certificats, relues par les agents","Questions RH du personnel, avec liens vers les sources","Chatbot client sur l’état des commandes","Réponses automatiques aux questionnaires ESG des clients"]),
  w:_("Start where a person reviews and the source set is clear; move towards customer-facing and figure-heavy uses once the system has proven itself.","Commencez là où une personne relit et où les sources sont claires ; allez vers le client et les chiffres une fois le système éprouvé.")},
 {k:"mcq",q:_("Which success definition is usable?","Quelle définition de la réussite est utilisable ?"),
  o:_(["90% correct and cited on 60 real test questions","The assistant should be helpful and accurate","Users should like the new assistant","The assistant should answer every question"],["90 % justes et citées sur 60 vraies questions de test","L’assistant doit être utile et précis","Les utilisateurs doivent aimer l’assistant","L’assistant doit répondre à toutes les questions"]),a:0,
  w:_("A number on a fixed test set can be checked. “Answer every question” is even harmful: a good assistant says when it does not know.","Un chiffre sur un jeu de test fixe se vérifie. « Répondre à tout » est même nuisible : un bon assistant dit quand il ne sait pas.")}
 ]}
],
quiz:[
 {q:_("A general model asked about your company’s target will most likely…","Interrogé sur l’objectif de votre entreprise, un modèle général va le plus souvent…"),o:_(["Guess a plausible figure","Refuse every time","Find your intranet","Ask your IT team"],["Deviner un chiffre plausible","Refuser à chaque fois","Trouver votre intranet","Demander à votre service informatique"]),a:0,w:_("No source, so it predicts.","Sans source, il prédit.")},
 {q:_("Live order status is best reached by…","L’état des commandes en direct s’obtient au mieux par…"),o:_(["A tool connection to the order system","Retrieval over last year’s reports","Pasting a PDF","Fine-tuning"],["Une connexion au système de commandes","Une recherche dans les rapports passés","Le collage d’un PDF","L’ajustement fin"]),a:0,w:_("Values that change belong in systems.","Les valeurs changeantes sont dans les systèmes.")},
 {q:_("A good first pilot is…","Un bon premier pilote est…"),o:_(["Frequent, bounded, reviewed and measured","Customer-facing from day one","The hardest process","Unmeasured, to move fast"],["Fréquent, borné, relu et mesuré","Face au client dès le premier jour","Le processus le plus difficile","Non mesuré, pour aller vite"]),a:0,w:_("Learn safely first.","Apprendre sans risque d’abord.")},
 {q:_("Success should be defined…","La réussite se définit…"),o:_(["In numbers, before building","After launch, by feel","By the vendor","Never: it is a pilot"],["En chiffres, avant de construire","Après lancement, au ressenti","Par le fournisseur","Jamais : c’est un pilote"]),a:0,w:_("Otherwise every pilot succeeds.","Sinon tout pilote réussit.")}
]};

M[1]={id:"aicm2",t:_("Answers from your documents","Des réponses tirées de vos documents"),
lessons:[
{id:"aicm2l1",min:10,t:_("How retrieval works","Comment fonctionne la recherche documentaire"),
 goals:_(["Describe the steps of retrieval-augmented generation","Explain why passages are split into chunks","See where retrieval can fail"],["Décrire les étapes de la génération augmentée par recherche","Expliquer pourquoi on découpe en passages","Voir où la recherche peut échouer"]),
 steps:[
 {k:"vis",v:"deck",h:_("From question to cited answer","De la question à la réponse citée"),
  slides:[
  {l:"flow",h:_("Retrieval-augmented generation (RAG)","La génération augmentée par recherche (RAG)"),steps:[
   {h:_("Split","Découper"),p:_("Documents cut into passages.","Documents découpés en passages.")},
   {h:_("Index","Indexer"),p:_("Each passage stored by meaning.","Chaque passage rangé par sens.")},
   {h:_("Search","Chercher"),p:_("The question finds the closest passages.","La question trouve les passages proches.")},
   {h:_("Answer","Répondre"),p:_("The model answers from them, citing.","Le modèle répond à partir d’eux, en citant.")}]},
  {l:"dialog",scene:_("A wrong answer in testing","Une mauvaise réponse en test"),lines:[
   say(P.SAMIRA,"Asked about the Lille certificate, it quoted the Agadir one.","Interrogé sur le certificat de Lille, il a cité celui d’Agadir."),
   say(P.MARC,"Both passages look almost identical. The site name was in the page header, which we cut off.","Les deux passages se ressemblent presque. Le nom du site était dans l’en-tête, que nous avons coupé."),
   you("So each passage must carry its document title, site and date.","Donc chaque passage doit porter titre du document, site et date.")]},
  {l:"icons",h:_("Where retrieval goes wrong","Où la recherche se trompe"),items:[
   {ic:"search",h:_("Wrong passage","Mauvais passage"),p:_("Similar wording, different site or year.","Mots proches, autre site ou autre année.")},
   {ic:"doc",h:_("Missing passage","Passage absent"),p:_("The answer sits in a scan or table nobody indexed.","La réponse est dans un scan ou un tableau non indexé.")},
   {ic:"alert",h:_("Mixed passages","Passages mélangés"),p:_("The model blends an old and a new version.","Le modèle mélange ancienne et nouvelle version.")}]},
  {l:"big",kick:_("The model is only as good as what it is given","Le modèle ne vaut que ce qu’on lui donne"),big:_("Most wrong answers in a retrieval assistant come from the search step, not from the model. Fix what is retrieved before blaming the model.","La plupart des mauvaises réponses d’un assistant documentaire viennent de la recherche, pas du modèle. Corrigez ce qui est trouvé avant d’accuser le modèle."),sub:_("Ask your team to show the passages behind each wrong answer.","Faites montrer les passages derrière chaque mauvaise réponse.")}]},
 {k:"order",q:_("Put the retrieval steps in order.","Remettez les étapes de la recherche dans l’ordre."),
  items:_(["Split documents into passages","Store each passage in an index by meaning","Search the passages closest to the question","Write the answer from those passages, with citations"],["Découper les documents en passages","Ranger chaque passage dans un index par sens","Chercher les passages les plus proches de la question","Rédiger la réponse à partir de ces passages, avec citations"]),
  w:_("Preparation happens once; search and answer happen for each question.","La préparation se fait une fois ; recherche et réponse à chaque question.")},
 {k:"mcq",q:_("The assistant quoted the Agadir certificate for a Lille question. Most likely fix?","L’assistant a cité le certificat d’Agadir pour une question sur Lille. Correction la plus probable ?"),
  o:_(["Add site, title and date to every passage","Switch to a larger, more expensive model","Tell users to ask their question more slowly","Remove the Agadir certificate from the library"],["Ajouter site, titre et date à chaque passage","Passer à un modèle plus gros et plus cher","Demander aux utilisateurs de reformuler","Retirer le certificat d’Agadir de la bibliothèque"]),a:0,
  w:_("The search could not tell two similar passages apart. Labels on each passage fix the cause; a bigger model would still receive the wrong text.","La recherche ne distinguait pas deux passages proches. Des étiquettes règlent la cause ; un plus gros modèle recevrait toujours le mauvais texte.")}
 ]},
{id:"aicm2l2",min:10,t:_("Preparing the documents","Préparer les documents"),
 goals:_(["Select the sources an assistant should use","Remove outdated and duplicate versions","Give each source an owner and a review date"],["Choisir les sources qu’un assistant doit utiliser","Retirer les versions périmées et les doublons","Donner à chaque source un responsable et une date de revue"]),
 steps:[
 {k:"vis",v:"deck",h:_("14,000 files on the shared drive","14 000 fichiers sur le disque partagé"),
  slides:[
  {l:"dialog",scene:_("“Just index the shared drive”","« Indexez juste le disque partagé »"),lines:[
   say(P.MARC,"Simplest is to index the whole shared drive: 14,000 files.","Le plus simple : indexer tout le disque partagé, 14 000 fichiers."),
   say(P.NORA,"That includes five drafts of the climate policy and the 2021 targets we dropped.","Il y a cinq projets de la politique climat et les objectifs 2021 abandonnés."),
   you("Then the assistant will quote them. We index only approved, current versions.","Alors l’assistant les citera. On n’indexe que les versions validées et en vigueur.")]},
  {l:"icons",h:_("What goes in the library","Ce qui entre dans la bibliothèque"),items:[
   {ic:"check",h:_("Approved","Validé"),p:_("Final versions, signed off.","Versions finales, validées.")},
   {ic:"clock",h:_("Current","En vigueur"),p:_("Superseded versions archived, not indexed.","Versions remplacées archivées, non indexées.")},
   {ic:"doc",h:_("Readable","Lisible"),p:_("Scans turned into text; tables kept as tables.","Scans convertis en texte ; tableaux gardés en tableaux.")}]},
  {l:"bars",h:_("After the clean-up","Après le tri"),rows:[
   {lab:_("Files on the drive","Fichiers sur le disque"),val:_("14,000","14 000"),v:14000},
   {lab:_("Relevant to customer questions","Utiles aux questions clients"),val:_("1,900","1 900"),v:1900},
   {lab:_("Approved and current","Validés et en vigueur"),val:_("420","420"),v:420}],
   note:_("A smaller, cleaner library gives better answers.","Une bibliothèque plus petite et propre donne de meilleures réponses.")},
  {l:"big",kick:_("Every source has an owner","Chaque source a un responsable"),big:_("The owner confirms it is current and gets an alert when its review date passes. When a policy changes, the library changes the same day.","Le responsable confirme qu’elle est à jour et reçoit une alerte à sa date de revue. Quand une politique change, la bibliothèque change le jour même."),sub:_("An assistant built on stale documents gives stale answers with confidence.","Un assistant bâti sur des documents périmés donne des réponses périmées avec assurance.")}]},
 {k:"sort",q:_("Index it, or leave it out?","À indexer, ou à écarter ?"),cats:_(["Index","Leave out"],["Indexer","Écarter"]),
  items:[[_("Climate policy, approved March 2026","Politique climat, validée en mars 2026"),0],[_("Climate policy draft v3, 2025","Projet de politique climat v3, 2025"),1],[_("ISO 14001 certificate, Lille, valid to 2028","Certificat ISO 14001, Lille, valable jusqu’en 2028"),0],[_("2021 targets, withdrawn","Objectifs 2021, retirés"),1],[_("Supplier code of conduct, current version","Code de conduite fournisseurs, version en vigueur"),0],[_("Email thread discussing the targets","Fil de courriels sur les objectifs"),1]],
  w:_("Only approved, current sources go in. Drafts, withdrawn targets and discussions would be quoted as if they were Veltis’s position.","Seules les sources validées et en vigueur entrent. Projets, objectifs retirés et discussions seraient cités comme la position de Veltis.")},
 {k:"mcq",q:_("The climate policy is updated on 10 June. When should the library change?","La politique climat est mise à jour le 10 juin. Quand la bibliothèque doit-elle changer ?"),
  o:_(["The same day, by the document’s owner","At the next yearly clean-up","When a user reports a wrong answer","When IT has time to re-index everything"],["Le jour même, par le responsable du document","Au prochain tri annuel","Quand un utilisateur signale une erreur","Quand l’informatique aura le temps de tout réindexer"]),a:0,
  w:_("Until the library changes, the assistant keeps quoting the old policy. Owners and a same-day rule close that gap.","Tant que la bibliothèque ne change pas, l’assistant cite l’ancienne politique. Responsables et règle du jour même comblent l’écart.")}
 ]},
{id:"aicm2l3",min:9,t:_("Respecting who may see what","Respecter qui peut voir quoi"),
 goals:_(["Apply existing access rights to an assistant","Spot leaks through answers and summaries","Separate internal and customer-facing libraries"],["Appliquer les droits d’accès existants à un assistant","Repérer les fuites par les réponses et résumés","Séparer bibliothèques internes et clients"]),
 steps:[
 {k:"vis",v:"deck",h:_("The salary question","La question des salaires"),
  slides:[
  {l:"dialog",scene:_("A test that went wrong","Un test qui a mal tourné"),lines:[
   say(P.OLIVIER,"An operator asked about bonuses. The assistant summarised the managers’ pay grid.","Un opérateur a demandé les primes. L’assistant a résumé la grille des cadres."),
   say(P.MARC,"It sat in an indexed HR folder he cannot open.","Elle était dans un dossier RH indexé qu’il ne peut pas ouvrir."),
   you("Then the assistant must not open it for him. It searches only what the user may see.","Alors l’assistant ne doit pas l’ouvrir pour lui. Il cherche seulement ce que l’utilisateur peut voir.")]},
  {l:"big",kick:_("The rule","La règle"),big:_("An assistant searches with the rights of the person asking, never with broader rights of its own. A summary is still disclosure.","Un assistant cherche avec les droits de la personne qui demande, jamais avec des droits plus larges. Un résumé reste une divulgation."),sub:_("Check this before launch with test users at different levels.","Vérifiez-le avant lancement avec des utilisateurs de niveaux différents.")},
  {l:"compare",h:_("Unsafe and safe set-ups","Configurations risquée et sûre"),
   left:{h:_("Unsafe","Risquée"),items:_(["One index of everything, one service account","Customer bot reads internal folders"],["Un index de tout, un compte de service unique","Le bot client lit les dossiers internes"])},
   right:{h:_("Safe","Sûre"),items:_(["Search filtered by each user’s rights","Separate customer library, reviewed"],["Recherche filtrée selon les droits de chacun","Bibliothèque client séparée, relue"])}},
  {l:"icons",h:_("Pre-launch checks","Contrôles avant lancement"),items:[
   {ic:"search",h:_("Test as different users","Tester sous plusieurs profils"),p:_("Operator, manager, customer.","Opérateur, cadre, client.")},
   {ic:"x",h:_("Ask for what they must not see","Demander l’interdit"),p:_("Pay, contracts, personal data.","Salaires, contrats, données personnelles.")},
   {ic:"doc",h:_("Log the result","Consigner le résultat"),p:_("Keep the test record for audit.","Garder la trace pour l’audit.")}]}]},
 {k:"mcq",q:_("What caused the pay-grid leak?","Qu’est-ce qui a causé la fuite de la grille ?"),
  o:_(["The assistant searched with broader rights than the user","The model was too creative in its answer","The operator asked a forbidden question","The pay grid was badly formatted"],["L’assistant cherchait avec plus de droits que l’utilisateur","Le modèle était trop créatif","L’opérateur a posé une question interdite","La grille était mal mise en forme"]),a:0,
  w:_("Asking is not the fault. The set-up let the assistant read a folder the user could not open.","Demander n’est pas la faute. La configuration laissait l’assistant lire un dossier interdit à l’utilisateur.")},
 {k:"multi",q:_("Which belong in the customer-facing library?","Qu’est-ce qui a sa place dans la bibliothèque client ?"),
  o:_(["Published sustainability report","Valid product certificates","Public supplier code of conduct","Internal price negotiation notes"],["Rapport de durabilité publié","Certificats produits valides","Code de conduite fournisseurs public","Notes internes de négociation des prix"]),a:[0,1,2],
  w:_("Customers see only what Veltis would send them anyway. Internal notes stay in internal libraries.","Les clients ne voient que ce que Veltis leur enverrait de toute façon. Les notes internes restent internes.")}
 ]},
{id:"aicm2l4",min:10,t:_("Cited answers and “I don’t know”","Réponses citées et « je ne sais pas »"),
 goals:_(["Require a source for every factual answer","Make the assistant say when sources are silent","Check a citation in seconds"],["Exiger une source pour chaque réponse factuelle","Faire dire à l’assistant quand les sources se taisent","Vérifier une citation en quelques secondes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Trust you can check","Une confiance vérifiable"),
  slides:[
  {l:"compare",h:_("Two answers on PFAS","Deux réponses sur les PFAS"),
   left:{h:_("Uncited","Sans citation"),items:_(["“Veltis packaging contains no PFAS.”","Where does this come from?"],["« Les emballages Veltis ne contiennent aucun PFAS. »","D’où cela vient-il ?"])},
   right:{h:_("Cited","Cité"),items:_(["“Food-contact cardboard lines are PFAS-free since 2025 [Product declaration, p. 2].”","Scope and source visible"],["« Les cartons contact alimentaire sont sans PFAS depuis 2025 [Déclaration produit, p. 2]. »","Périmètre et source visibles"])}},
  {l:"dialog",scene:_("A question with no source","Une question sans source"),lines:[
   say(P.SAMIRA,"A customer asked about our plastic lines and PFAS. The library has nothing on plastics.","Un client a demandé pour nos lignes plastique et les PFAS. La bibliothèque n’a rien sur le plastique."),
   you("Then the right answer is: “Our documents do not cover this; I have passed it to the product team.” Not a guess.","Alors la bonne réponse est : « Nos documents ne couvrent pas ce point ; je transmets à l’équipe produit. » Pas une supposition.")]},
  {l:"flow",h:_("Instructions that shape the answer","Les consignes qui cadrent la réponse"),steps:[
   {h:_("Sources only","Sources seules"),p:_("Answer only from retrieved passages.","Répondre uniquement à partir des passages trouvés.")},
   {h:_("Cite","Citer"),p:_("Document and page for each fact.","Document et page pour chaque fait.")},
   {h:_("Say so","Le dire"),p:_("When sources are silent, say it.","Quand les sources se taisent, le dire.")},
   {h:_("Hand over","Transmettre"),p:_("Route to a named team.","Orienter vers une équipe nommée.")}]},
  {l:"big",kick:_("Check the citation","Vérifier la citation"),big:_("A citation can be wrong too: the page may not say what the answer claims. Reviewers open the source for every answer that goes to a customer.","Une citation peut être fausse : la page peut ne pas dire ce qu’affirme la réponse. Les relecteurs ouvrent la source de chaque réponse destinée à un client."),sub:_("One click to the passage makes this a ten-second check.","Un clic vers le passage en fait un contrôle de dix secondes.")}]},
 {k:"mcq",q:_("The library has nothing on PFAS in plastics. The assistant should…","La bibliothèque n’a rien sur les PFAS dans le plastique. L’assistant doit…"),
  o:_(["Say the documents do not cover it and hand over","Reuse the cardboard answer for plastics too","Answer from general knowledge on PFAS","Say Veltis products contain no PFAS at all"],["Dire que les documents ne couvrent pas ce point et transmettre","Reprendre la réponse carton pour le plastique","Répondre à partir du savoir général sur les PFAS","Dire que les produits Veltis n’ont aucun PFAS"]),a:0,
  w:_("Extending a cardboard fact to plastics, or guessing, puts an unsupported claim in front of a customer. Saying so and handing over is the correct behaviour.","Étendre un fait carton au plastique, ou deviner, met une affirmation non étayée devant un client. Le dire et transmettre est le bon comportement.")},
 {k:"spot",q:_("Source: “Food-contact cardboard lines are PFAS-free since January 2025.” Tap the answers the source does not support.","Source : « Les lignes carton contact alimentaire sont sans PFAS depuis janvier 2025. » Touchez les réponses que la source ne soutient pas."),
  sents:_(["Our food-contact cardboard has been PFAS-free since January 2025.","All Veltis packaging is PFAS-free.","Veltis has never used PFAS.","Since 2025, food-contact cardboard lines contain no PFAS."],["Nos cartons contact alimentaire sont sans PFAS depuis janvier 2025.","Tous les emballages Veltis sont sans PFAS.","Veltis n’a jamais utilisé de PFAS.","Depuis 2025, les lignes carton contact alimentaire ne contiennent pas de PFAS."]),a:[1,2],
  w:_("The source covers one product line from one date. “All packaging” widens the scope; “never” rewrites the history.","La source couvre une ligne de produits depuis une date. « Tous les emballages » élargit ; « jamais » réécrit l’histoire.")}
 ]}
],
quiz:[
 {q:_("Most wrong answers in a retrieval assistant come from…","La plupart des erreurs d’un assistant documentaire viennent de…"),o:_(["The search step","The model’s grammar","The users’ typing","The screen size"],["L’étape de recherche","La grammaire du modèle","La saisie des utilisateurs","La taille de l’écran"]),a:0,w:_("Fix what is retrieved.","Corriger ce qui est trouvé.")},
 {q:_("Which document belongs in the library?","Quel document a sa place dans la bibliothèque ?"),o:_(["The approved, current policy","Draft v3 of the policy","The withdrawn 2021 targets","An email discussion"],["La politique validée et en vigueur","Le projet v3 de la politique","Les objectifs 2021 retirés","Une discussion par courriel"]),a:0,w:_("Approved and current only.","Validé et en vigueur seulement.")},
 {q:_("An assistant should search with…","Un assistant doit chercher avec…"),o:_(["The rights of the person asking","Administrator rights","The widest rights possible","No access controls"],["Les droits de la personne qui demande","Des droits d’administrateur","Les droits les plus larges","Aucun contrôle d’accès"]),a:0,w:_("A summary is still disclosure.","Un résumé reste une divulgation.")},
 {q:_("When sources are silent, a good assistant…","Quand les sources se taisent, un bon assistant…"),o:_(["Says so and hands over","Guesses carefully","Uses general knowledge","Uses the closest document"],["Le dit et transmet","Devine prudemment","Utilise le savoir général","Prend le document le plus proche"]),a:0,w:_("No guesses on company facts.","Pas de suppositions sur les faits de l’entreprise.")},
 {q:_("Each passage should carry…","Chaque passage doit porter…"),o:_(["Document title, site and date","Its own text and nothing else","The name of the model used","A random number only"],["Titre du document, site et date","Son seul texte, sans rien d’autre","Le nom du modèle utilisé","Un numéro aléatoire seulement"]),a:0,w:_("So search can tell similar passages apart.","Pour distinguer les passages proches.")}
]};
})();
