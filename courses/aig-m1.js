/* AI Governance, Risk and Regulation (aig), modules 1 and 2. Dec 2026. Rebuilt AI track, course 3 (Brahim: "Approved! Do all remaining courses", 19 Dec 2026).
   Sources: see courses/aig.js. Case company and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIG_P=window.AIG_P||{
 SOFIA:{name:_("Sofia Rami","Sofia Rami"),role:_("Head of risk and compliance","Directrice risques et conformité"),c:"#3F6FB5"},
 HUGO:{name:_("Hugo Bernard","Hugo Bernard"),role:_("HR director","Directeur des ressources humaines"),c:"#A8576A"},
 AMINE:{name:_("Amine Tahiri","Amine Tahiri"),role:_("IT and data lead","Responsable informatique et données"),c:"#2E8B6E"},
 ELODIE:{name:_("Élodie Marchand","Élodie Marchand"),role:_("Legal counsel","Juriste"),c:"#7A5BA8"},
 RACHID:{name:_("Rachid Ouazzani","Rachid Ouazzani"),role:_("Operations director","Directeur des opérations"),c:"#B86B3C"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIG_M=window.AIG_M||[];

M[0]={id:"aigm1",t:_("Why AI governance","Pourquoi gouverner l’IA"),
lessons:[
{id:"aigm1l1",min:10,t:_("The AI inventory and shadow AI","L’inventaire de l’IA et l’IA de l’ombre"),
 goals:_(["Build an inventory of the AI a company uses","Find AI that nobody declared","Record purpose, owner and data for each system"],["Construire l’inventaire de l’IA utilisée par une entreprise","Repérer l’IA que personne n’a déclarée","Noter finalité, responsable et données de chaque système"]),
 steps:[
 {k:"vis",v:"deck",h:_("How much AI is really in use?","Combien d’IA est vraiment utilisée ?"),
  c:_("Talmar Logistics runs warehouses and road freight from Tangier, Lyon and Montreal, with about 2,400 staff. The board has asked for one list of every AI system in use before the next audit committee.","Talmar Logistics exploite des entrepôts et du transport routier depuis Tanger, Lyon et Montréal, avec environ 2 400 salariés. Le conseil veut une liste unique de tous les systèmes d’IA utilisés avant le prochain comité d’audit."),
  slides:[
  {l:"dialog",scene:_("Talmar’s first governance meeting","La première réunion de gouvernance chez Talmar"),lines:[
   say(P.SOFIA,"IT says we use three AI tools. The board wants a full list.","L’informatique dit qu’on utilise trois outils d’IA. Le conseil veut la liste complète."),
   say(P.AMINE,"Three that we bought. I suspect many more in use.","Trois que nous avons achetés. J’en soupçonne bien plus en usage."),
   you("Then we ask every department, and we check expense claims and browser logs.","Alors on interroge chaque service, et on vérifie notes de frais et journaux de navigation.")]},
  {l:"bars",h:_("What the survey found","Ce que l’enquête a trouvé"),rows:[
   {lab:_("Bought by IT","Achetés par l’informatique"),val:_("3","3"),v:3},
   {lab:_("Inside software we already pay for","Intégrés à des logiciels déjà payés"),val:_("7","7"),v:7},
   {lab:_("Paid on personal or team cards","Payés par carte personnelle ou d’équipe"),val:_("5","5"),v:5},
   {lab:_("Free public tools used at work","Outils publics gratuits utilisés au travail"),val:_("9","9"),v:9}],
   note:_("24 systems in total; 21 were never reviewed.","24 systèmes au total ; 21 n’ont jamais été examinés.")},
  {l:"icons",h:_("What each inventory line records","Ce que note chaque ligne de l’inventaire"),items:[
   {ic:"target",h:_("Purpose","Finalité"),p:_("What it is used for, and who is affected.","À quoi il sert, et qui est concerné.")},
   {ic:"doc",h:_("Data","Données"),p:_("What goes in: personal, confidential, public.","Ce qui entre : personnel, confidentiel, public.")},
   {ic:"check",h:_("Owner","Responsable"),p:_("One named person who answers for it.","Une personne nommée qui en répond.")}]},
  {l:"big",kick:_("Shadow AI","L’IA de l’ombre"),big:_("AI used without the company knowing is not governed: nobody checked the data it receives or the decisions it shapes.","L’IA utilisée à l’insu de l’entreprise n’est pas gouvernée : personne n’a vérifié les données qu’elle reçoit ni les décisions qu’elle influence."),sub:_("The aim is to bring it into the light, not to punish people who found useful tools.","Le but est de la faire sortir de l’ombre, pas de punir ceux qui ont trouvé des outils utiles.")}]},
 {k:"multi",q:_("Where would you look for AI that nobody declared?","Où chercher l’IA que personne n’a déclarée ?"),
  o:_(["Expense claims and team card payments","New AI features in software already licensed","A short survey of each department","Only the IT purchase register"],["Les notes de frais et paiements par carte d’équipe","Les nouvelles fonctions d’IA des logiciels sous licence","Une courte enquête dans chaque service","Seulement le registre d’achats informatiques"]),a:[0,1,2],
  w:_("Most AI enters without a purchase order: through card payments, free tools and features switched on in existing software. The IT register alone found 3 of 24.","La plupart de l’IA entre sans bon de commande : paiements par carte, outils gratuits, fonctions activées dans des logiciels existants. Le registre informatique seul en a trouvé 3 sur 24.")},
 {k:"mcq",q:_("A planner uses a free chat tool to draft customer emails with order details. First response?","Un planificateur utilise un outil gratuit pour rédiger des courriels clients avec détails de commande. Première réponse ?"),
  o:_(["Add it to the inventory and offer an approved alternative","Report the planner for a disciplinary sanction","Ignore it: the emails are only drafts","Block every AI website for all staff at once"],["L’ajouter à l’inventaire et proposer une solution validée","Signaler le planificateur pour sanction","L’ignorer : ce ne sont que des brouillons","Bloquer tout site d’IA pour tout le personnel"]),a:0,
  w:_("Customer data is leaving the company, so it matters. Recording it and giving people an approved tool fixes the risk and keeps them declaring what they use.","Des données clients sortent de l’entreprise, donc c’est important. L’inscrire et offrir un outil validé règle le risque et encourage à déclarer.")}
 ]},
{id:"aigm1l2",min:10,t:_("The risks that matter","Les risques qui comptent"),
 goals:_(["Name the main risk families of AI use","Link each risk to a real harm","Rank risks by who could be hurt and how badly"],["Nommer les grandes familles de risques de l’IA","Relier chaque risque à un dommage réel","Classer les risques selon qui serait touché et à quel point"]),
 steps:[
 {k:"vis",v:"deck",h:_("Six ways it goes wrong","Six façons de mal tourner"),
  slides:[
  {l:"icons",h:_("People and decisions","Personnes et décisions"),items:[
   {ic:"scale",h:_("Unfair outcomes","Résultats injustes"),p:_("A model that ranks some groups lower.","Un modèle qui classe certains groupes plus bas.")},
   {ic:"alert",h:_("Wrong answers","Réponses fausses"),p:_("Confident errors that someone acts on.","Des erreurs assurées sur lesquelles on agit.")},
   {ic:"eye",h:_("Privacy","Vie privée"),p:_("Personal data used beyond its purpose.","Des données personnelles hors de leur finalité.")}]},
  {l:"compare",neutral:true,h:_("Company and assets","Entreprise et actifs"),
   left:{h:_("Security and IP","Sécurité et propriété intellectuelle"),items:_(["Confidential data in public tools","Outputs that copy protected work","Prompt injection in connected tools"],["Données confidentielles dans des outils publics","Résultats copiant des œuvres protégées","Injection d’instructions dans des outils connectés"])},
   right:{h:_("Dependency","Dépendance"),items:_(["A vendor changes the model overnight","No plan if the tool stops","Skills lost because nobody checks"],["Un fournisseur change le modèle du jour au lendemain","Aucun plan si l’outil s’arrête","Des compétences perdues faute de contrôle"])}},
  {l:"dialog",scene:_("Which risk first?","Quel risque d’abord ?"),lines:[
   say(P.RACHID,"The route tool sometimes picks a slower road. That costs us fuel.","L’outil d’itinéraires choisit parfois une route plus lente. Ça nous coûte du carburant."),
   say(P.HUGO,"The CV screener rejected 900 applicants last month. Nobody looked at why.","Le tri de CV a rejeté 900 candidats le mois dernier. Personne n’a regardé pourquoi."),
   you("Fuel is money. The CV screener decides about people’s jobs. That one goes first.","Le carburant, c’est de l’argent. Le tri de CV décide de l’emploi des gens. Celui-là passe en premier.")]},
  {l:"big",kick:_("How to rank","Comment classer"),big:_("Rank by who could be harmed, how badly, how many, and whether it can be undone. A wrong decision about a person weighs more than a wasted kilometre.","Classez selon qui peut être lésé, à quel point, combien de personnes, et si c’est réversible. Une mauvaise décision sur une personne pèse plus qu’un kilomètre perdu."),sub:_("This is also how the law sorts AI: by its effect on people.","C’est aussi ainsi que la loi classe l’IA : par son effet sur les personnes.")}]},
 {k:"match",q:_("Match each Talmar incident to its risk family.","Associez chaque incident de Talmar à sa famille de risque."),
  pairs:_([["The CV screener rejects most applicants over 50","Unfair outcomes"],["The chatbot quotes a delivery price that does not exist","Wrong answers"],["Drivers’ fatigue videos are used to rate their attitude","Privacy"],["A supplier’s price list is pasted into a public tool","Security and IP"]],[["Le tri de CV rejette la plupart des candidats de plus de 50 ans","Résultats injustes"],["Le chatbot annonce un tarif de livraison inexistant","Réponses fausses"],["Les vidéos de fatigue servent à noter l’attitude des chauffeurs","Vie privée"],["La grille tarifaire d’un fournisseur est collée dans un outil public","Sécurité et propriété intellectuelle"]]),
  w:_("Each incident maps to a family, and each family has its own controls: bias testing, human review, purpose limits, approved tools.","Chaque incident relève d’une famille, et chaque famille a ses contrôles : tests de biais, relecture humaine, limitation des finalités, outils validés.")},
 {k:"order",q:_("Rank these risks, highest first.","Classez ces risques, du plus élevé au plus faible."),
  items:_(["CV screening that may exclude groups of applicants","Fatigue camera footage reused to judge drivers","Chatbot that sometimes gives wrong delivery times","Route tool that sometimes picks a slower road"],["Un tri de CV qui peut exclure des groupes de candidats","Des vidéos de fatigue réutilisées pour juger les chauffeurs","Un chatbot qui donne parfois de mauvais délais","Un outil d’itinéraires qui choisit parfois une route plus lente"]),
  w:_("Decisions about jobs come first, then misuse of workers’ data, then customer-facing errors, then pure cost.","Les décisions sur l’emploi d’abord, puis le détournement de données des salariés, puis les erreurs face aux clients, puis le simple coût.")}
 ]},
{id:"aigm1l3",min:9,t:_("Provider or deployer","Fournisseur ou déployeur"),
 goals:_(["Tell a provider from a deployer","Know when a user becomes a provider","Apply the roles to Talmar’s systems"],["Distinguer fournisseur et déployeur","Savoir quand un utilisateur devient fournisseur","Appliquer ces rôles aux systèmes de Talmar"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who carries which duty","Qui porte quelle obligation"),
  slides:[
  {l:"compare",neutral:true,h:_("Two roles in the AI Act","Deux rôles dans l’AI Act"),
   left:{h:_("Provider","Fournisseur"),items:_(["Develops the system or has it developed","Places it on the market under its name","Carries most design duties"],["Développe le système ou le fait développer","Le met sur le marché sous son nom","Porte l’essentiel des obligations de conception"])},
   right:{h:_("Deployer","Déployeur"),items:_(["Uses the system under its authority","Most companies, most of the time","Duties on use, oversight, information"],["Utilise le système sous son autorité","La plupart des entreprises, la plupart du temps","Obligations d’usage, de surveillance, d’information"])}},
  {l:"dialog",scene:_("The customer chatbot","Le chatbot client"),lines:[
   say(P.AMINE,"We built our chatbot on a vendor’s model, with our name and our data on it.","Nous avons construit notre chatbot sur le modèle d’un fournisseur, avec notre nom et nos données."),
   say(P.ELODIE,"Then for that chatbot, Talmar is the provider. The vendor provides the model underneath.","Alors pour ce chatbot, Talmar est le fournisseur. Le fournisseur externe fournit le modèle en dessous.")]},
  {l:"flow",h:_("When a deployer becomes a provider","Quand un déployeur devient fournisseur"),steps:[
   {h:_("Own name","Son nom"),p:_("It puts its name on a high-risk system.","Il met son nom sur un système à haut risque.")},
   {h:_("Big change","Grosse modification"),p:_("It substantially modifies one.","Il en modifie un de façon substantielle.")},
   {h:_("New purpose","Nouvelle finalité"),p:_("It turns a system to a high-risk use.","Il détourne un système vers un usage à haut risque.")},
   {h:_("Result","Résultat"),p:_("Provider duties now apply to it.","Les obligations de fournisseur s’appliquent.")}]},
  {l:"big",kick:_("Why roles matter","Pourquoi les rôles comptent"),big:_("The same CV screener can make Talmar a deployer, or a provider if Talmar retrains it and sells it to its clients. The role decides the duties.","Le même tri de CV peut faire de Talmar un déployeur, ou un fournisseur si Talmar le réentraîne et le vend à ses clients. Le rôle décide des obligations."),sub:_("Write the role on each line of the inventory.","Notez le rôle sur chaque ligne de l’inventaire.")}]},
 {k:"sort",q:_("What is Talmar’s role for each system?","Quel est le rôle de Talmar pour chaque système ?"),cats:_(["Deployer","Provider"],["Déployeur","Fournisseur"]),
  items:[[_("A bought CV screener, used as instructed","Un tri de CV acheté, utilisé selon les instructions"),0],[_("A chatbot built in-house on a vendor model, under Talmar’s name","Un chatbot construit en interne sur un modèle externe, au nom de Talmar"),1],[_("A route-optimisation service rented from a vendor","Un service d’optimisation d’itinéraires loué"),0],[_("A screening tool Talmar retrains and sells to its clients","Un outil de tri que Talmar réentraîne et vend à ses clients"),1],[_("Office software with AI writing help","Une bureautique avec aide à la rédaction par IA"),0]],
  w:_("Using a system as supplied makes Talmar a deployer. Building, branding or substantially changing it for others makes Talmar a provider.","Utiliser un système tel que livré fait de Talmar un déployeur. Le construire, le marquer à son nom ou le modifier substantiellement pour d’autres en fait un fournisseur.")},
 {k:"mcq",q:_("Talmar starts using a general chat tool to rank job applicants. What changed?","Talmar utilise un outil de conversation général pour classer des candidats. Qu’est-ce qui a changé ?"),
  o:_(["The use is now high-risk; Talmar may carry provider duties","Nothing: the vendor carries every duty","Only the vendor’s price, which will rise","Nothing, as long as a person reads the ranking"],["L’usage est à haut risque ; Talmar peut porter des obligations de fournisseur","Rien : le fournisseur porte toutes les obligations de la loi","Seulement le prix du fournisseur, qui va forcément augmenter","Rien, tant qu’une personne lit le classement final"]),a:0,
  w:_("Turning a general tool to a high-risk purpose such as recruitment can shift provider duties to the company that did it.","Détourner un outil général vers un usage à haut risque comme le recrutement peut transférer les obligations de fournisseur à l’entreprise qui le fait.")}
 ]}
],
quiz:[
 {q:_("Most undeclared AI enters a company through…","La plupart de l’IA non déclarée entre par…"),o:_(["Card payments, free tools and new software features","The IT department’s purchase register","Formal tenders run by procurement","Decisions taken by the board"],["Cartes de paiement, outils gratuits, nouvelles fonctions","Le registre d’achats du service informatique","Les appels d’offres menés par les achats","Les décisions prises par le conseil d’administration"]),a:0,w:_("No purchase order needed.","Pas besoin de bon de commande.")},
 {q:_("Each inventory line should name…","Chaque ligne d’inventaire doit nommer…"),o:_(["Purpose, data, owner and role","The vendor’s name only","The yearly price only","The size of the model"],["Finalité, données, responsable et rôle","Le nom du fournisseur seul","Le prix annuel seulement","La taille du modèle utilisé"]),a:0,w:_("Enough to govern it.","De quoi le gouverner.")},
 {q:_("Which risk comes first at Talmar?","Quel risque passe en premier chez Talmar ?"),o:_(["CV screening that may exclude groups","A slower route now and then","A dull chatbot tone","A slow dashboard"],["Le tri de CV qui peut exclure des groupes","Une route plus lente de temps en temps","Un ton de chatbot terne","Un tableau de bord lent"]),a:0,w:_("Decisions about people.","Décisions sur des personnes.")},
 {q:_("A company using an AI system under its authority is a…","Une entreprise utilisant un système d’IA sous son autorité est un…"),o:_(["Deployer","Provider","Distributor","Notified body"],["Déployeur","Fournisseur","Distributeur","Organisme notifié"]),a:0,w:_("Most companies are deployers.","La plupart des entreprises sont déployeurs.")}
]};

M[1]={id:"aigm2",t:_("The EU AI Act","L’AI Act européen"),
lessons:[
{id:"aigm2l1",min:10,t:_("Structure and timeline","Structure et calendrier"),
 goals:_(["Describe the risk-based structure of the AI Act","Know the application dates after the 2026 amendment","Place Talmar’s systems in the right tier"],["Décrire la structure par niveaux de risque de l’AI Act","Connaître les dates d’application après la modification de 2026","Placer les systèmes de Talmar au bon niveau"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four tiers, several dates","Quatre niveaux, plusieurs dates"),
  slides:[
  {l:"icons",h:_("The tiers that matter to most companies","Les niveaux qui comptent pour la plupart des entreprises"),items:[
   {ic:"x",h:_("Prohibited","Interdit"),p:_("Practices banned outright, such as social scoring.","Pratiques interdites, comme la notation sociale.")},
   {ic:"alert",h:_("High-risk","Haut risque"),p:_("Uses listed in the Act, such as recruitment: strict duties.","Usages listés, comme le recrutement : obligations strictes.")},
   {ic:"eye",h:_("Transparency","Transparence"),p:_("Chatbots and synthetic content must be disclosed.","Chatbots et contenus synthétiques doivent être signalés.")}]},
  {l:"timeline",h:_("When each part applies","Quand chaque partie s’applique"),ev:[
   {d:_("2 Feb 2025","2 févr. 2025"),t:_("Prohibited practices and AI literacy","Pratiques interdites et maîtrise de l’IA")},
   {d:_("2 Aug 2026","2 août 2026"),t:_("Transparency duties (Article 50)","Obligations de transparence (article 50)")},
   {d:_("2 Dec 2027","2 déc. 2027"),t:_("High-risk uses listed in Annex III","Usages à haut risque de l’annexe III")}]},
  {l:"dialog",scene:_("The 2026 amendment","La modification de 2026"),lines:[
   say(P.ELODIE,"The Digital Omnibus moved the high-risk dates. It has been in force since 27 July 2026.","Le Digital Omnibus a décalé les dates du haut risque. Il est en vigueur depuis le 27 juillet 2026."),
   say(P.HUGO,"So the CV screener can wait until December 2027?","Donc le tri de CV peut attendre décembre 2027 ?"),
   you("The duties start then. The work to meet them starts now: a year is short for testing and records.","Les obligations commencent alors. Le travail pour y répondre commence maintenant : un an, c’est court pour tests et traces.")]},
  {l:"big",kick:_("Most AI is in the lowest tier","La plupart de l’IA est au niveau le plus bas"),big:_("Route optimisation and writing help carry no specific AI Act duty beyond AI literacy. Other laws still apply: data protection, consumer law, employment law.","L’optimisation d’itinéraires et l’aide à la rédaction n’ont pas d’obligation spécifique au-delà de la maîtrise de l’IA. D’autres lois s’appliquent : données personnelles, consommation, droit du travail."),sub:_("AI in products already regulated (machines, medical devices): high-risk duties from 2 August 2028.","IA dans des produits déjà réglementés (machines, dispositifs médicaux) : obligations à haut risque dès le 2 août 2028.")}]},
 {k:"sort",q:_("Place each Talmar system in its AI Act tier.","Placez chaque système de Talmar dans son niveau."),cats:_(["High-risk","Transparency duty","No specific duty"],["Haut risque","Obligation de transparence","Pas d’obligation spécifique"]),
  items:[[_("CV screening of applicants","Tri des CV des candidats"),0],[_("Customer chatbot on the website","Chatbot client sur le site"),1],[_("Route optimisation","Optimisation d’itinéraires"),2],[_("Tool that rates warehouse staff performance","Outil qui évalue la performance du personnel d’entrepôt"),0],[_("AI help to draft internal memos","Aide IA à la rédaction de notes internes"),2]],
  w:_("Recruitment and worker evaluation are listed high-risk uses. A chatbot must tell people they talk to an AI. Routing and drafting carry no specific AI Act duty.","Recrutement et évaluation des travailleurs sont des usages listés à haut risque. Un chatbot doit dire qu’il est une IA. Itinéraires et rédaction n’ont pas d’obligation spécifique.")},
 {k:"mcq",q:_("From which date do high-risk duties apply to Talmar’s CV screener?","À partir de quelle date les obligations à haut risque s’appliquent-elles au tri de CV ?"),
  o:_(["2 December 2027","2 February 2025","2 August 2026","2 August 2030"],["2 décembre 2027","2 février 2025","2 août 2026","2 août 2030"]),a:0,
  w:_("The 2026 amendment set 2 December 2027 for stand-alone high-risk uses listed in Annex III, such as recruitment.","La modification de 2026 a fixé le 2 décembre 2027 pour les usages autonomes à haut risque de l’annexe III, comme le recrutement.")}
 ]},
{id:"aigm2l2",min:9,t:_("Prohibited practices","Les pratiques interdites"),
 goals:_(["Recognise the practices banned since February 2025","Spot a banned use hidden in an ordinary project","Know the exceptions that exist"],["Reconnaître les pratiques interdites depuis février 2025","Repérer un usage interdit caché dans un projet ordinaire","Connaître les exceptions prévues"]),
 steps:[
 {k:"vis",v:"deck",h:_("The fatigue camera","La caméra de fatigue"),
  slides:[
  {l:"dialog",scene:_("A vendor’s upgrade offer","Une offre de mise à niveau"),lines:[
   say(P.RACHID,"The camera vendor offers an upgrade: it would also detect if drivers are angry or stressed.","Le fournisseur de caméras propose une option : détecter aussi si les chauffeurs sont en colère ou stressés."),
   say(P.ELODIE,"Inferring workers’ emotions at work is banned, except for medical or safety reasons.","Déduire les émotions des salariés au travail est interdit, sauf pour raisons médicales ou de sécurité."),
   you("Fatigue for safety, maybe. Mood for management, no. We decline the upgrade.","La fatigue pour la sécurité, peut-être. L’humeur pour le management, non. On refuse l’option.")]},
  {l:"icons",h:_("Banned practices a company could stumble into","Pratiques interdites où une entreprise peut tomber"),items:[
   {ic:"eye",h:_("Emotion recognition at work","Reconnaissance des émotions au travail"),p:_("Banned in workplaces and schools, except medical or safety.","Interdite au travail et à l’école, sauf médical ou sécurité.")},
   {ic:"scale",h:_("Social scoring","Notation sociale"),p:_("Scoring people on behaviour, with unfair effects elsewhere.","Noter des personnes sur leur conduite, avec des effets injustes ailleurs.")},
   {ic:"search",h:_("Sensitive inference from biometrics","Déductions sensibles par biométrie"),p:_("Guessing religion, politics or orientation from faces.","Deviner religion, opinions ou orientation à partir du visage.")}]},
  {l:"big",kick:_("Applies since 2 February 2025","S’applique depuis le 2 février 2025"),big:_("No transition left. A banned practice found today must stop today.","Plus de transition. Une pratique interdite découverte aujourd’hui doit cesser aujourd’hui."),sub:_("The 2026 amendment added a ban on apps that create non-consensual sexual deepfakes.","La modification de 2026 a ajouté l’interdiction des applications créant des hypertrucages sexuels non consentis.")},
  {l:"compare",h:_("The same camera, two uses","La même caméra, deux usages"),
   left:{h:_("Banned","Interdit"),items:_(["Rating drivers’ mood for appraisals","Flagging “negative attitude” to managers"],["Noter l’humeur des chauffeurs pour les entretiens","Signaler une « attitude négative » aux managers"])},
   right:{h:_("Possible, with legal review","Possible, après revue juridique"),items:_(["Alerting a driver who is falling asleep","Footage kept only for safety, then deleted"],["Alerter un chauffeur qui s’endort","Images gardées pour la sécurité, puis effacées"])}}]},
 {k:"spot",q:_("Tap the proposals that fall under a ban.","Touchez les propositions qui tombent sous une interdiction."),
  sents:_(["Use the warehouse cameras to detect whether staff are frustrated.","Alert a driver when the camera sees their eyes closing.","Score employees on their social media behaviour to set bonuses.","Use AI to plan forklift maintenance.","Infer applicants’ religion from their photos to “balance teams”."],["Utiliser les caméras d’entrepôt pour détecter si le personnel est frustré.","Alerter un chauffeur quand la caméra voit ses yeux se fermer.","Noter les salariés sur leur conduite en ligne pour fixer les primes.","Utiliser l’IA pour planifier la maintenance des chariots.","Déduire la religion des candidats de leurs photos pour « équilibrer les équipes »."]),a:[0,2,4],
  w:_("Emotion recognition at work, social scoring and biometric inference of religion are banned. Drowsiness alerts for safety and maintenance planning are not.","Reconnaissance des émotions au travail, notation sociale et déduction biométrique de la religion sont interdites. L’alerte somnolence et la maintenance ne le sont pas.")},
 {k:"mcq",q:_("Why might the drowsiness alert be allowed?","Pourquoi l’alerte de somnolence pourrait-elle être permise ?"),
  o:_(["It serves safety, an exception the ban provides","Drivers signed their employment contract","The vendor says the tool is compliant","Cameras are never covered by the AI Act"],["Elle sert la sécurité, exception prévue par l’interdiction","Les chauffeurs ont signé leur contrat de travail","Le fournisseur dit l’outil conforme","Les caméras ne relèvent jamais de l’AI Act"]),a:0,
  w:_("The ban on emotion recognition at work excludes medical and safety uses. Even then, data protection and labour law still apply, so legal review is needed.","L’interdiction exclut les usages médicaux et de sécurité. Même alors, protection des données et droit du travail s’appliquent : une revue juridique s’impose.")}
 ]},
{id:"aigm2l3",min:11,t:_("High-risk systems and deployer duties","Systèmes à haut risque et obligations du déployeur"),
 goals:_(["List the duties of a high-risk deployer","Prepare the CV screener for December 2027","Inform workers and applicants correctly"],["Lister les obligations d’un déployeur à haut risque","Préparer le tri de CV pour décembre 2027","Informer correctement salariés et candidats"]),
 steps:[
 {k:"vis",v:"deck",h:_("The CV screener","Le tri de CV"),
  slides:[
  {l:"big",kick:_("Employment is a high-risk area","L’emploi est un domaine à haut risque"),big:_("AI used to filter applications, evaluate candidates, decide promotions or monitor performance is high-risk under Annex III.","L’IA utilisée pour filtrer les candidatures, évaluer les candidats, décider des promotions ou suivre la performance est à haut risque selon l’annexe III."),sub:_("The provider certifies the system. The deployer must use it properly.","Le fournisseur certifie le système. Le déployeur doit bien l’utiliser.")},
  {l:"icons",h:_("What Talmar must do as deployer","Ce que Talmar doit faire comme déployeur"),items:[
   {ic:"check",h:_("Use and oversee","Utiliser et surveiller"),p:_("Follow the instructions; trained people oversee.","Suivre les instructions ; des personnes formées surveillent.")},
   {ic:"chart",h:_("Monitor and log","Suivre et tracer"),p:_("Watch results; keep logs at least six months.","Suivre les résultats ; garder les journaux au moins six mois.")},
   {ic:"mega",h:_("Inform","Informer"),p:_("Tell workers, their representatives and applicants.","Informer salariés, représentants et candidats.")}]},
  {l:"dialog",scene:_("900 rejections","900 rejets"),lines:[
   say(P.HUGO,"The screener rejects automatically below a score of 40. Nobody reviews those.","Le tri rejette automatiquement sous un score de 40. Personne ne les revoit."),
   you("Then nobody oversees the decisions that matter most. We sample rejections every week and check results by age and gender.","Alors personne ne surveille les décisions qui comptent le plus. On échantillonne les rejets chaque semaine et on vérifie par âge et sexe.")]},
  {l:"flow",h:_("Getting ready by December 2027","Se préparer pour décembre 2027"),steps:[
   {h:_("Ask","Demander"),p:_("Provider’s instructions and conformity status.","Instructions et conformité du fournisseur.")},
   {h:_("Assign","Désigner"),p:_("Trained reviewers with power to overrule.","Des relecteurs formés, pouvant passer outre.")},
   {h:_("Test","Tester"),p:_("Results by group, every month.","Résultats par groupe, chaque mois.")},
   {h:_("Tell","Informer"),p:_("Works council and applicants, before use.","Représentants et candidats, avant usage.")}]}]},
 {k:"multi",q:_("Which are deployer duties for a high-risk system?","Lesquelles sont des obligations du déployeur d’un système à haut risque ?"),
  o:_(["Assign trained people to human oversight","Keep the system’s logs at least six months","Inform workers’ representatives before use at work","Obtain the CE marking for the system"],["Confier la surveillance humaine à des personnes formées","Garder les journaux au moins six mois","Informer les représentants du personnel avant usage","Obtenir le marquage CE du système"]),a:[0,1,2],
  w:_("Oversight, logs and information are on the deployer. Conformity assessment and CE marking are the provider’s job, unless the deployer has become a provider.","Surveillance, journaux et information incombent au déployeur. L’évaluation de conformité et le marquage CE reviennent au fournisseur, sauf si le déployeur l’est devenu.")},
 {k:"mcq",q:_("Reviewers never overturn the screener’s rejections. What is the problem?","Les relecteurs ne contredisent jamais les rejets du tri. Quel est le problème ?"),
  o:_(["Oversight exists on paper only","The screener is clearly very accurate","Reviewers should be removed to save time","There is no problem if logs are kept"],["La surveillance n’existe que sur le papier","Le tri est clairement très précis","Il faut supprimer les relecteurs pour gagner du temps","Aucun problème si les journaux sont gardés"]),a:0,
  w:_("Human oversight means real power and time to disagree. A rate of zero overrides usually signals rubber-stamping, not a perfect model.","La surveillance humaine suppose le pouvoir et le temps de contredire. Zéro désaccord signale souvent une validation automatique, pas un modèle parfait.")}
 ]},
{id:"aigm2l4",min:9,t:_("Transparency duties","Les obligations de transparence"),
 goals:_(["Know the Article 50 duties in force since August 2026","Disclose chatbots and synthetic content correctly","Tell the provider’s duty from the deployer’s"],["Connaître les obligations de l’article 50 en vigueur depuis août 2026","Signaler correctement chatbots et contenus synthétiques","Distinguer l’obligation du fournisseur de celle du déployeur"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Am I talking to a person?”","« Est-ce que je parle à une personne ? »"),
  slides:[
  {l:"icons",h:_("Article 50 in practice","L’article 50 en pratique"),items:[
   {ic:"mega",h:_("Chatbots","Chatbots"),p:_("People are told they are dealing with an AI.","Les personnes savent qu’elles parlent à une IA.")},
   {ic:"tag",h:_("Synthetic content","Contenus synthétiques"),p:_("Generated images, audio, video, text marked as such.","Images, sons, vidéos, textes générés marqués comme tels.")},
   {ic:"eye",h:_("Deepfakes","Hypertrucages"),p:_("Deployers disclose realistic fake content.","Les déployeurs signalent les faux réalistes.")}]},
  {l:"dialog",scene:_("The chatbot’s first line","La première phrase du chatbot"),lines:[
   say(P.AMINE,"Our chatbot is called “Léa” and has a photo of a smiling agent.","Notre chatbot s’appelle « Léa » avec la photo d’une agente souriante."),
   you("Then many customers will think Léa is a person. The first message says it is an AI assistant, and offers a human.","Alors beaucoup de clients croiront que Léa est une personne. Le premier message dit que c’est un assistant IA, et propose un humain.")]},
  {l:"timeline",h:_("Transparency dates","Les dates de la transparence"),ev:[
   {d:_("2 Aug 2026","2 août 2026"),t:_("Article 50 applies: chatbots, deepfakes, emotion recognition notices","L’article 50 s’applique : chatbots, hypertrucages, avis de reconnaissance des émotions")},
   {d:_("2 Dec 2026","2 déc. 2026"),t:_("Machine-readable marking for generative tools already on the market","Marquage lisible par machine pour les outils génératifs déjà sur le marché")},
   {d:_("Now","Maintenant"),t:_("Commission guidelines (July 2026) and a code of practice to follow","Lignes directrices (juillet 2026) et code de bonnes pratiques à suivre")}]},
  {l:"big",kick:_("A marketing video","Une vidéo marketing"),big:_("A realistic AI video of a “Talmar driver” who does not exist must be disclosed as generated. A cartoon clearly drawn as such needs a lighter touch.","Une vidéo IA réaliste d’un « chauffeur Talmar » qui n’existe pas doit être signalée comme générée. Un dessin manifestement dessiné demande moins."),sub:_("When in doubt, label it. Trust is cheaper to keep than to rebuild.","Dans le doute, étiquetez. La confiance coûte moins à garder qu’à reconstruire.")}]},
 {k:"mcq",q:_("Which opening line meets the chatbot duty?","Quelle phrase d’ouverture respecte l’obligation du chatbot ?"),
  o:_(["Hello, I am Talmar’s AI assistant. Type “agent” for a person.","Hello, I am Léa, how may I help you today?","Hello! Our team is here for you around the clock.","Hello, a Talmar adviser will answer your question."],["Bonjour, je suis l’assistant IA de Talmar. Tapez « agent » pour une personne.","Bonjour, je suis Léa, comment puis-je vous aider ?","Bonjour ! Notre équipe est là pour vous jour et nuit.","Bonjour, un conseiller Talmar va répondre à votre question."]),a:0,
  w:_("People must be told they are dealing with an AI unless it is obvious. Only the first line says so; the others suggest a human.","Les personnes doivent savoir qu’elles parlent à une IA, sauf évidence. Seule la première le dit ; les autres suggèrent un humain.")},
 {k:"sort",q:_("Does it need an AI disclosure?","Faut-il signaler l’IA ?"),cats:_(["Disclose","No specific duty"],["Signaler","Pas d’obligation spécifique"]),
  items:[[_("A realistic generated video of a fictional driver","Une vidéo réaliste générée d’un chauffeur fictif"),0],[_("The customer chatbot","Le chatbot client"),0],[_("An internal memo drafted with AI and fully edited by staff","Une note interne rédigée avec l’IA puis revue par le personnel"),1],[_("A generated voice for delivery update calls","Une voix générée pour les appels de suivi"),0],[_("Route plans computed by an AI tool","Des plans de tournée calculés par un outil d’IA"),1]],
  w:_("People interacting with AI, or shown realistic synthetic media, must be told. Edited internal text and computed routes carry no Article 50 duty.","Les personnes qui interagissent avec une IA ou voient des médias synthétiques réalistes doivent être informées. Un texte interne revu et des itinéraires calculés n’en relèvent pas.")}
 ]},
{id:"aigm2l5",min:9,t:_("AI literacy and penalties","Maîtrise de l’IA et sanctions"),
 goals:_(["Explain the AI literacy duty after the 2026 amendment","Know the scale of AI Act penalties","Build a proportionate literacy plan"],["Expliquer l’obligation de maîtrise de l’IA après 2026","Connaître l’échelle des sanctions","Bâtir un plan de maîtrise proportionné"]),
 steps:[
 {k:"vis",v:"deck",h:_("Training 2,400 people","Former 2 400 personnes"),
  slides:[
  {l:"big",kick:_("Article 4","Article 4"),big:_("Companies take measures to support AI literacy among staff who use AI, suited to their role and the systems involved. No set level or exam is imposed.","Les entreprises prennent des mesures pour soutenir la maîtrise de l’IA de leur personnel utilisateur, selon le rôle et les systèmes. Aucun niveau ni examen n’est imposé."),sub:_("As amended in 2026. In force since 2 February 2025.","Tel que modifié en 2026. En vigueur depuis le 2 février 2025.")},
  {l:"compare",neutral:true,h:_("Proportionate literacy at Talmar","Une maîtrise proportionnée chez Talmar"),
   left:{h:_("HR reviewers of the CV screener","Relecteurs RH du tri de CV"),items:_(["How the score works and fails","Bias checks and when to overrule","Half a day, with practice cases"],["Comment le score marche et échoue","Contrôles de biais et quand contredire","Une demi-journée, avec cas pratiques"])},
   right:{h:_("Office staff using writing help","Personnel de bureau avec aide à la rédaction"),items:_(["What not to paste","Checking facts before sending","One short module"],["Ce qu’il ne faut pas coller","Vérifier les faits avant d’envoyer","Un court module"])}},
  {l:"bars",h:_("Maximum fines under the AI Act","Amendes maximales selon l’AI Act"),rows:[
   {lab:_("Prohibited practices","Pratiques interdites"),val:_("€35M or 7%","35 M€ ou 7 %"),v:7},
   {lab:_("Most other breaches","La plupart des autres manquements"),val:_("€15M or 3%","15 M€ ou 3 %"),v:3},
   {lab:_("Wrong information to authorities","Informations inexactes aux autorités"),val:_("€7.5M or 1%","7,5 M€ ou 1 %"),v:1}],
   note:_("Whichever is higher, as % of worldwide annual turnover; for SMEs, whichever is lower.","Le plus élevé des deux, en % du chiffre d’affaires mondial ; pour les PME, le plus bas.")},
  {l:"dialog",scene:_("The budget question","La question du budget"),lines:[
   say(P.SOFIA,"Do we train all 2,400 people the same way?","On forme les 2 400 personnes de la même façon ?"),
   you("No. Depth follows the risk: the HR reviewers and the chatbot team first, a short module for everyone else.","Non. La profondeur suit le risque : relecteurs RH et équipe du chatbot d’abord, un court module pour les autres.")]}]},
 {k:"mcq",q:_("Which literacy plan fits Article 4 best?","Quel plan de maîtrise correspond le mieux à l’article 4 ?"),
  o:_(["Training matched to each role and the systems it uses","The same two-day course for all 2,400 staff","A certificate exam that every employee must pass","No training, since the vendors are responsible"],["Une formation adaptée à chaque rôle et à ses systèmes","Le même cours de deux jours pour 2 400 salariés","Un examen certifiant que chacun doit réussir","Aucune formation, les fournisseurs étant responsables"]),a:0,
  w:_("The duty is proportionate: measures suited to the role and the systems. No exam is imposed, and deployers keep the duty for their own staff.","L’obligation est proportionnée : des mesures adaptées au rôle et aux systèmes. Aucun examen n’est imposé, et le déployeur garde l’obligation pour son personnel.")},
 {k:"num",q:_("A group with €800 million worldwide turnover uses a banned practice. What is the 7% ceiling, in € million?","Un groupe réalisant 800 millions d’euros de chiffre d’affaires mondial utilise une pratique interdite. Quel est le plafond de 7 %, en millions d’euros ?"),a:56,tol:0.5,unit:_("€ million","M€"),
  h:_("800 × 7%, then compare with €35 million: the higher applies.","800 × 7 %, puis comparez à 35 M€ : le plus élevé s’applique."),
  w:_("7% of €800 million is €56 million, higher than €35 million, so the ceiling is €56 million.","7 % de 800 M€ font 56 M€, plus que 35 M€ : le plafond est donc de 56 M€.")}
 ]}
],
quiz:[
 {q:_("Prohibited AI practices apply since…","Les pratiques interdites s’appliquent depuis le…"),o:_(["2 February 2025","2 December 2027","2 August 2028","1 January 2030"],["2 février 2025","2 décembre 2027","2 août 2028","1er janvier 2030"]),a:0,w:_("No transition left.","Plus de transition.")},
 {q:_("Recruitment AI is in which tier?","Dans quel niveau est l’IA de recrutement ?"),o:_(["High-risk","Prohibited","Transparency only","No duty at all"],["Haut risque","Interdit","Transparence seulement","Aucune obligation"]),a:0,w:_("Listed in Annex III.","Listée à l’annexe III.")},
 {q:_("Inferring workers’ emotions at work is…","Déduire les émotions des salariés au travail est…"),o:_(["Banned, except for medical or safety reasons","Allowed if workers give consent","Allowed for senior managers only","High-risk, but allowed with logs"],["Interdit, sauf raisons médicales ou de sécurité","Permis si les salariés y consentent","Permis pour les cadres dirigeants seuls","À haut risque, mais permis avec journaux"]),a:0,w:_("A prohibited practice.","Une pratique interdite.")},
 {q:_("A deployer of a high-risk system keeps logs at least…","Un déployeur d’un système à haut risque garde les journaux au moins…"),o:_(["Six months","One week","Ten years","Until the model changes"],["Six mois","Une semaine","Dix ans","Jusqu’au changement de modèle"]),a:0,w:_("Unless other law requires otherwise.","Sauf autre exigence légale.")},
 {q:_("Since 2 August 2026, a chatbot must…","Depuis le 2 août 2026, un chatbot doit…"),o:_(["Tell people they are dealing with an AI","Use a human name","Be certified by a notified body","Record every voice call"],["Dire aux personnes qu’elles parlent à une IA","Porter un prénom humain","Être certifié par un organisme notifié","Enregistrer chaque appel"]),a:0,w:_("Article 50.","Article 50.")},
 {q:_("The AI literacy duty requires…","L’obligation de maîtrise de l’IA exige…"),o:_(["Measures suited to roles and systems","A set exam level for all staff","Training only for IT","Nothing for deployers"],["Des mesures adaptées aux rôles et systèmes","Un niveau d’examen fixé pour tous","Une formation pour l’informatique seule","Rien pour les déployeurs"]),a:0,w:_("Proportionate.","Proportionnée.")}
]};
})();
