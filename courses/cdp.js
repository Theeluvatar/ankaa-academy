/* Reporting standards, course: CDP Disclosure in Practice. Dec 2026.
   Independent training; not affiliated with or endorsed by CDP or the CDP Foundation.
   Sources checked Dec 2026: integrated corporate questionnaire since 2024 (climate change, forests, water security; plastics and biodiversity
   questions); 2026 cycle: window June–October, new adaptation and resilience questions, plastics revised, first ocean datapoints, no new
   essential criteria; scoring still on climate, forests and water; levels Disclosure, Awareness, Management, Leadership (D- to A);
   requested companies that do not respond receive an F; CDP aligned with IFRS S2; CDP signalled an earlier, shorter 2027 cycle.
   June 2026: CDP announced a split into CDP (commercial, majority-backed by Permira) and CDP Foundation (charity, shareholder with board seats);
   2026 cycle unaffected.
   Case: Alvorada Foods (fictional), shared with the ISSB, SASB, AA1000 and SA8000 courses. */
(function(){
const _=(en,fr)=>({en,fr});
const RAF={name:_("Rafael Lima","Rafael Lima"),role:_("Head of sustainability","Directeur développement durable"),c:"#2E8B6E"};
const JOA={name:_("Joana Ferreira","Joana Ferreira"),role:_("Head of procurement","Directrice des achats"),c:"#7A5BA8"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});
const M=[];

M[0]={id:"cdpm1",t:_("What CDP is and who asks","Ce qu’est CDP et qui le demande"),
lessons:[
{id:"cdpm1l1",min:10,t:_("Why companies answer CDP","Pourquoi les entreprises répondent à CDP"),
 goals:_(["Explain who requests CDP disclosure","Know what happens if you do not respond","Place CDP after the 2026 restructuring"],["Expliquer qui demande une réponse CDP","Savoir ce qui arrive sans réponse","Situer CDP après la réorganisation de 2026"]),
 steps:[
 {k:"vis",v:"deck",h:_("Requested, not required","Demandé, pas imposé"),
  intro:_("Three requests reached Alvorada Foods this spring: one from investors through CDP, two from European supermarket customers through CDP’s supply chain programme. Last year Alvorada ignored them and got an F. This year you answer.","Trois demandes sont arrivées chez Alvorada Foods ce printemps : une d’investisseurs via CDP, deux de clients supermarchés européens via le programme chaîne d’approvisionnement de CDP. L’an dernier, Alvorada les a ignorées et a reçu un F. Cette année, vous répondez."),
  slides:[
  {l:"icons",h:_("Who asks","Qui demande"),items:[
   F("bank","Investors","Investisseurs","Financial institutions request data through CDP to price environmental risk.","Les institutions financières demandent des données via CDP pour évaluer le risque environnemental."),
   F("factory","Customers","Clients","Large buyers request data from their suppliers through CDP’s supply chain programme.","De grands acheteurs interrogent leurs fournisseurs via le programme chaîne d’approvisionnement."),
   F("globe","The company itself","L’entreprise elle-même","Some disclose without a request, to be visible and benchmarked.","Certaines répondent sans demande, pour être visibles et comparées.")]},
  {l:"big",kick:_("Not answering is visible","Ne pas répondre se voit"),big:_("A company that is requested and does not respond receives an F.","Une entreprise sollicitée qui ne répond pas reçoit un F."),sub:_("Customers often use CDP scores in supplier selection, so an F can cost contracts.","Les clients utilisent souvent les notes CDP pour choisir leurs fournisseurs : un F peut coûter des contrats.")},
  {l:"timeline",h:_("CDP in a few dates","CDP en quelques dates"),ev:[
   {d:"2000",t:_("Founded as the Carbon Disclosure Project.","Fondé sous le nom de Carbon Disclosure Project.")},
   {d:"2024",t:_("One integrated questionnaire for climate, forests and water; aligned with IFRS S2.","Un questionnaire intégré pour climat, forêts et eau ; aligné sur IFRS S2.")},
   {d:"2026",t:_("Split into CDP, a commercial company backed by Permira, and CDP Foundation, a charity that stays a shareholder.","Scission entre CDP, société commerciale soutenue par Permira, et CDP Foundation, organisation caritative qui reste actionnaire.")}]}]},
 {k:"mcq",q:_("Last year Alvorada did not answer three requests. What did that produce?","L’an dernier, Alvorada n’a pas répondu à trois demandes. Avec quel résultat ?"),
  o:_(["An F score, visible to requesters","No score and no consequence","A D- score by default","A fine from CDP"],["Une note F, visible des demandeurs","Aucune note, aucune conséquence","Une note D- par défaut","Une amende de CDP"]),a:0,
  w:_("CDP is voluntary and cannot fine anyone, but non-response is scored F and visible to those who asked.","CDP est volontaire et ne sanctionne pas financièrement, mais l’absence de réponse vaut F, visible des demandeurs.")},
 {k:"sort",q:_("Investor request or customer request?","Demande d’investisseur ou de client ?"),cats:_(["Investor","Customer"],["Investisseur","Client"]),
  items:[[_("A pension fund signatory to CDP","Un fonds de pension signataire de CDP"),0],[_("A German supermarket chain","Une chaîne de supermarchés allemande"),1],[_("An asset manager pricing deforestation risk","Un gérant d’actifs évaluant le risque de déforestation"),0],[_("A coffee shop chain buying Alvorada’s roasts","Une chaîne de cafés achetant les torréfactions d’Alvorada"),1]],
  w:_("Both flows use the same questionnaire; customers may also ask supplier-specific questions.","Les deux passent par le même questionnaire ; les clients peuvent ajouter des questions fournisseurs.")}
 ]},

{id:"cdpm1l2",min:11,t:_("The integrated questionnaire","Le questionnaire intégré"),
 goals:_(["Describe the structure of the questionnaire","Use routing to see the right questions","Know what changed in 2026"],["Décrire la structure du questionnaire","Utiliser l’aiguillage pour voir les bonnes questions","Savoir ce qui a changé en 2026"]),
 steps:[
 {k:"vis",v:"deck",h:_("One questionnaire, routed to you","Un questionnaire, aiguillé pour vous"),slides:[
  {l:"flow",h:_("How a response is built","Comment se construit une réponse"),steps:[
   {h:_("Set-up","Paramétrage"),p:_("Sector, size and themes decide which questions appear.","Secteur, taille et thèmes décident des questions affichées.")},
   {h:_("Introduction","Introduction"),p:_("Organisation, boundary, reporting year.","Organisation, périmètre, année de reporting.")},
   {h:_("Common modules","Modules communs"),p:_("Governance, risks, strategy, targets.","Gouvernance, risques, stratégie, objectifs.")},
   {h:_("Theme data","Données par thème"),p:_("Climate, forests, water, plastics, biodiversity.","Climat, forêts, eau, plastiques, biodiversité.")}]},
  {l:"icons",h:_("New in the 2026 cycle","Nouveau dans le cycle 2026"),items:[
   F("alert","Adaptation and resilience","Adaptation et résilience","New questions on how companies adapt to physical climate risk.","Nouvelles questions sur l’adaptation aux risques climatiques physiques."),
   F("recycle","Plastics","Plastiques","Revised and expanded questions.","Questions revues et élargies."),
   F("globe","Ocean","Océan","First ocean datapoints.","Premières données sur l’océan."),
   F("check","Scoring stable","Notation stable","Still climate, forests and water; no new essential criteria.","Toujours climat, forêts et eau ; pas de nouveaux critères essentiels.")]}]},
 {k:"mcq",q:_("Why does the set-up section matter so much?","Pourquoi la section de paramétrage compte-t-elle autant ?"),
  o:_(["It decides which questions you are shown","It is the only scored section","It sets the price of the response","It replaces the governance module"],["Elle décide des questions affichées","C’est la seule section notée","Elle fixe le prix de la réponse","Elle remplace le module gouvernance"]),a:0,
  w:_("Choose the wrong sector or skip forests, and Alvorada would miss questions its customers expect.","Mauvais secteur ou forêts oubliées, et Alvorada manquerait des questions attendues par ses clients.")},
 {k:"multi",q:_("Which themes should Alvorada open in the set-up? Select all that apply.","Quels thèmes Alvorada doit-elle activer au paramétrage ? Plusieurs réponses."),
  o:_(["Climate change","Forests (soy, cocoa, coffee, palm oil)","Water security","None: climate alone is enough"],["Changement climatique","Forêts (soja, cacao, café, huile de palme)","Sécurité de l’eau","Aucun : le climat suffit"]),a:[0,1,2],
  w:_("Alvorada depends on forest-risk commodities and runs factories in water-stressed areas. All three scored themes apply.","Alvorada dépend de matières premières à risque forestier et a des usines en stress hydrique. Les trois thèmes notés s’appliquent.")}
 ]},

{id:"cdpm1l3",min:11,t:_("CDP and the reporting standards","CDP et les normes de reporting"),
 goals:_(["Explain CDP’s alignment with IFRS S2","Reuse data across reports","Avoid two versions of the same figure"],["Expliquer l’alignement de CDP sur IFRS S2","Réutiliser les données entre rapports","Éviter deux versions d’un même chiffre"]),
 steps:[
 {k:"vis",v:"deck",h:_("Collect once, report many times","Collecter une fois, publier plusieurs fois"),slides:[
  {l:"compare",neutral:true,h:_("CDP and IFRS S2","CDP et IFRS S2"),
   left:{h:_("IFRS S2","IFRS S2"),items:_(["A standard, adopted by jurisdictions","Published with the financial statements","Climate only"],["Une norme, adoptée par des juridictions","Publiée avec les états financiers","Climat seulement"])},
   right:{h:_("CDP","CDP"),items:_(["A disclosure platform, answered on request","Scored D- to A each year","Climate, forests, water and more"],["Une plateforme, renseignée sur demande","Notée de D- à A chaque année","Climat, forêts, eau et plus"])}},
  {l:"dialog",scene:_("One emissions figure","Un seul chiffre d’émissions"),lines:[
   say(RAF,"Our ISSB report says Scope 1 is 180,000 t. The CDP draft says 172,000 t.","Notre rapport ISSB dit 180 000 t en scope 1. Le projet CDP dit 172 000 t."),
   you("The CDP draft left out the Portuguese plant. Same boundary, same year, same number, or investors will ask which one is true.","Le projet CDP a oublié l’usine portugaise. Même périmètre, même année, même chiffre, sinon les investisseurs demanderont lequel est juste.")]}]},
 {k:"mcq",q:_("What does CDP’s alignment with IFRS S2 allow Alvorada to do?","Que permet à Alvorada l’alignement de CDP sur IFRS S2 ?"),
  o:_(["Reuse its S2 climate data in CDP","Skip the ISSB report","Get an automatic A","Report only to CDP from now on"],["Réutiliser ses données climat S2 dans CDP","Se passer du rapport ISSB","Obtenir un A automatique","Ne répondre qu’à CDP désormais"]),a:0,
  w:_("Alignment saves work. It does not change the scoring, and CDP asks more than S2 does on forests and water.","L’alignement fait gagner du temps. Il ne change pas la notation, et CDP demande plus que S2 sur forêts et eau.")}
 ]}
],
quiz:[
 {q:_("A requested company that does not respond gets…","Une entreprise sollicitée qui ne répond pas reçoit…"),o:_(["An F","A D-","No score","A fine"],["Un F","Un D-","Aucune note","Une amende"]),a:0,w:_("Visible to requesters.","Visible des demandeurs.")},
 {q:_("Since 2024, CDP uses…","Depuis 2024, CDP utilise…"),o:_(["One integrated questionnaire","Three separate questionnaires","Only a climate form","The GRI index"],["Un questionnaire intégré","Trois questionnaires séparés","Un formulaire climat seul","L’index GRI"]),a:0,w:_("Climate, forests, water and more.","Climat, forêts, eau et plus.")},
 {q:_("Which themes are scored in 2026?","Quels thèmes sont notés en 2026 ?"),o:_(["Climate, forests, water","Plastics and ocean","Biodiversity only","All of them equally"],["Climat, forêts, eau","Plastiques et océan","Biodiversité seule","Tous également"]),a:0,w:_("No new essential criteria.","Pas de nouveaux critères essentiels.")},
 {q:_("In 2026, CDP announced it would…","En 2026, CDP a annoncé…"),o:_(["Split into a company and a foundation","Stop scoring every company","Merge with the GRI","Become a market regulator"],["Se scinder en société et fondation","Arrêter toute forme de notation","Fusionner avec la GRI","Devenir un régulateur de marché"]),a:0,w:_("Permira backs the commercial CDP.","Permira soutient la société CDP.")}
]};

M[1]={id:"cdpm2",t:_("How CDP scores","Comment CDP note"),
lessons:[
{id:"cdpm2l1",min:12,t:_("The four levels, from D to A","Les quatre niveaux, de D à A"),
 goals:_(["Explain the four scoring levels","Understand what a score measures","Read where points are lost"],["Expliquer les quatre niveaux de notation","Comprendre ce que mesure une note","Voir où les points se perdent"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four levels, eight grades","Quatre niveaux, huit notes"),slides:[
  {l:"bars",h:_("Scoring levels","Niveaux de notation"),rows:[
   {lab:_("Disclosure: D- / D","Publication : D- / D"),v:25,val:_("Complete?","Complet ?")},
   {lab:_("Awareness: C- / C","Sensibilisation : C- / C"),v:50,val:_("Understood?","Compris ?")},
   {lab:_("Management: B- / B","Gestion : B- / B"),v:75,val:_("Acted on?","Géré ?")},
   {lab:_("Leadership: A- / A","Leadership : A- / A"),v:100,val:_("Best practice?","Exemplaire ?")}],
   note:_("A company must reach a threshold at one level before points at the next level count.","Une entreprise doit atteindre un seuil à un niveau avant que les points du niveau suivant comptent.")},
  {l:"big",kick:_("What a score measures","Ce que mesure une note"),big:_("The completeness and maturity of disclosure and management, not the size of the footprint.","La complétude et la maturité de la publication et de la gestion, pas la taille de l’empreinte."),sub:_("A heavy emitter with strong governance, targets and data can score higher than a light emitter that manages nothing.","Un gros émetteur bien gouverné, avec objectifs et données, peut obtenir mieux qu’un petit émetteur qui ne gère rien.")}]},
 {k:"order",q:_("Put the scoring levels in order, from lowest to highest.","Ordonnez les niveaux de notation, du plus bas au plus haut."),
  items:_(["Disclosure","Awareness","Management","Leadership"],["Publication","Sensibilisation","Gestion","Leadership"]),
  w:_("D, C, B, A. Each level needs a threshold before the next counts.","D, C, B, A. Chaque niveau exige un seuil avant que le suivant compte.")},
 {k:"mcq",q:_("A competitor scores A on climate with twice Alvorada’s emissions. What does that tell you?","Un concurrent obtient A en climat avec deux fois les émissions d’Alvorada. Qu’en déduire ?"),
  o:_(["Its disclosure and management are mature","Its footprint must be smaller","CDP made a scoring error","It paid for a better score"],["Sa publication et sa gestion sont matures","Son empreinte est plus faible","CDP s’est trompé","Il a acheté sa note"]),a:0,
  w:_("Scores reward how well a company knows and manages its impacts, not how small they are.","Les notes récompensent la connaissance et la gestion des impacts, pas leur petitesse.")}
 ]},

{id:"cdpm2l2",min:12,t:_("Essential criteria and verification","Critères essentiels et vérification"),
 goals:_(["Explain why essential criteria cap scores","Plan third-party verification","Avoid the common caps"],["Expliquer pourquoi les critères essentiels plafonnent les notes","Planifier la vérification par un tiers","Éviter les plafonds courants"]),
 steps:[
 {k:"vis",v:"deck",h:_("Some points are conditions","Certains points sont des conditions"),slides:[
  {l:"big",kick:_("Essential criteria","Critères essentiels"),big:_("To reach Leadership, a company must meet a set of essential criteria, whatever its other points.","Pour atteindre le Leadership, une entreprise doit remplir des critères essentiels, quels que soient ses autres points."),sub:_("Missing one caps the score below A. CDP publishes them each cycle with the scoring methodology.","En manquer un plafonne la note sous A. CDP les publie à chaque cycle avec la méthodologie.")},
  {l:"icons",h:_("Typical examples (climate)","Exemples typiques (climat)"),items:[
   F("check","Verified emissions","Émissions vérifiées","Third-party verification of Scope 1 and 2, and of part of Scope 3.","Vérification par un tiers des scopes 1 et 2, et d’une partie du scope 3."),
   F("target","A credible target","Un objectif crédible","An emissions reduction target of sufficient ambition.","Un objectif de réduction d’émissions assez ambitieux."),
   F("doc","A transition plan","Un plan de transition","A plan aligned with 1.5 °C, publicly available.","Un plan aligné sur 1,5 °C, accessible au public."),
   F("bank","Board oversight","Supervision du conseil","Clear responsibility at board level.","Une responsabilité claire au niveau du conseil.")]}]},
 {k:"mcq",q:_("Alvorada earns many Leadership points but has no third-party verification of its emissions. What happens?","Alvorada obtient beaucoup de points Leadership mais sans vérification externe de ses émissions. Que se passe-t-il ?"),
  o:_(["Its score is capped below A","It still gets an A","It drops to a D score","It receives an F"],["Sa note est plafonnée sous A","Elle obtient quand même A","Elle tombe à D","Elle reçoit un F"]),a:0,
  w:_("Essential criteria are gates. Plan verification early: assurers need months.","Les critères essentiels sont des portes. Planifiez la vérification tôt : il faut des mois.")},
 {k:"spot",q:_("Tap the gaps likely to cap Alvorada’s climate score.","Touchez les lacunes susceptibles de plafonner la note climat d’Alvorada."),
  sents:_(["The board’s audit committee oversees climate twice a year.","Scope 1 and 2 have not been verified by a third party.","The target is −42 % by 2032, validated by the SBTi.","The transition plan was approved by the board but is not public.","Scope 3 category 1 is estimated from spend data."],["Le comité d’audit du conseil supervise le climat deux fois par an.","Les scopes 1 et 2 n’ont pas été vérifiés par un tiers.","L’objectif est −42 % d’ici 2032, validé par la SBTi.","Le plan de transition a été approuvé par le conseil mais n’est pas public.","La catégorie 1 du scope 3 est estimée à partir des dépenses."]),a:[1,3],
  w:_("Missing verification and a non-public plan are typical gates. Spend-based Scope 3 costs points but is not a cap by itself.","Absence de vérification et plan non public sont des portes classiques. Un scope 3 par les dépenses coûte des points sans plafonner à lui seul.")}
 ]},

{id:"cdpm2l3",min:11,t:_("Reading a score report","Lire un rapport de notation"),
 goals:_(["Read category scores","Find the biggest point losses","Turn them into an action list"],["Lire les notes par catégorie","Trouver les plus grosses pertes de points","En faire une liste d’actions"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where the points went","Où sont passés les points"),slides:[
  {l:"bars",h:_("Alvorada’s first climate response, by category (% of points)","Première réponse climat d’Alvorada, par catégorie (% des points)"),rows:[
   {lab:_("Governance","Gouvernance"),v:80,val:"80 %"},
   {lab:_("Risk disclosure","Publication des risques"),v:70,val:"70 %"},
   {lab:_("Targets","Objectifs"),v:65,val:"65 %"},
   {lab:_("Scope 1 and 2 emissions","Émissions scopes 1 et 2"),v:45,val:"45 %"},
   {lab:_("Value chain engagement","Mobilisation de la chaîne"),v:20,val:"20 %"}],
   note:_("Overall score: C. Weakest areas: verification of emissions and work with suppliers.","Note globale : C. Points faibles : vérification des émissions et travail avec les fournisseurs.")}]},
 {k:"mcq",q:_("Which action would raise Alvorada’s score the most?","Quelle action ferait le plus monter la note d’Alvorada ?"),
  o:_(["Verify emissions and engage key suppliers","Rewrite the governance answers","Add more photos to the response","Answer the unscored ocean questions"],["Vérifier les émissions et mobiliser les fournisseurs","Réécrire les réponses gouvernance","Ajouter des photos à la réponse","Répondre aux questions océan non notées"]),a:0,
  w:_("The largest gaps are in emissions verification and supply chain engagement; governance is already strong.","Les plus gros écarts sont la vérification et la mobilisation de la chaîne ; la gouvernance est déjà solide.")}
 ]}
],
quiz:[
 {q:_("The highest scoring level is…","Le niveau le plus élevé est…"),o:_(["Leadership","Management","Awareness","Excellence"],["Leadership","Gestion","Sensibilisation","Excellence"]),a:0,w:_("A- and A.","A- et A.")},
 {q:_("A CDP score mainly reflects…","Une note CDP reflète surtout…"),o:_(["Maturity of disclosure","The size of its emissions","Its market capitalisation","Its number of employees"],["La maturité de la publication","Le volume de ses émissions","Sa capitalisation boursière","Son nombre de salariés"]),a:0,w:_("Not the footprint itself.","Pas l’empreinte elle-même.")},
 {q:_("Missing an essential criterion…","Manquer un critère essentiel…"),o:_(["Caps the score below A","Gives an F score","Has no effect at all","Adds bonus points"],["Plafonne la note sous A","Donne une note F","N’a aucun effet","Ajoute des points"]),a:0,w:_("They are gates.","Ce sont des portes.")},
 {q:_("Points at a level count only when…","Les points d’un niveau ne comptent que si…"),o:_(["The level below is passed","The board signs it off","The company pays a fee","Peers score lower"],["Le niveau inférieur est atteint","Le conseil d’administration valide","L’entreprise paie des frais","Les pairs obtiennent moins"]),a:0,w:_("Levels build on each other.","Les niveaux s’empilent.")}
]};

M[2]={id:"cdpm3",t:_("Alvorada’s three themes","Les trois thèmes d’Alvorada"),
lessons:[
{id:"cdpm3l1",min:12,t:_("Climate: emissions, targets, suppliers","Climat : émissions, objectifs, fournisseurs"),
 goals:_(["Answer the core climate questions","Show Scope 3 work","Engage suppliers in a way CDP rewards"],["Répondre aux questions climat essentielles","Montrer le travail sur le scope 3","Mobiliser les fournisseurs d’une façon que CDP valorise"]),
 steps:[
 {k:"vis",v:"deck",h:_("The climate answers that carry weight","Les réponses climat qui pèsent"),slides:[
  {l:"icons",h:_("Four blocks","Quatre blocs"),items:[
   F("factory","Emissions","Émissions","Scope 1, 2 (location and market) and relevant Scope 3 categories, with methods and verification.","Scopes 1, 2 (localisation et marché) et catégories pertinentes du scope 3, avec méthodes et vérification."),
   F("target","Targets","Objectifs","Base year, coverage, progress, validation.","Année de référence, couverture, progrès, validation."),
   F("doc","Transition plan","Plan de transition","Actions, money, assumptions, public availability.","Actions, financement, hypothèses, publication."),
   F("globe","Value chain engagement","Mobilisation de la chaîne","How suppliers and customers are engaged, with coverage figures.","Comment fournisseurs et clients sont mobilisés, avec taux de couverture.")]},
  {l:"dialog",scene:_("Supplier engagement","Mobilisation des fournisseurs"),lines:[
   say(JOA,"We sent a climate survey to all 2,400 suppliers. Is that engagement?","Nous avons envoyé un questionnaire climat à nos 2 400 fournisseurs. C’est de la mobilisation ?"),
   you("It’s a start. CDP looks at coverage: what share of Scope 3 those suppliers represent, and what changed because of it.","C’est un début. CDP regarde la couverture : quelle part du scope 3 ces fournisseurs représentent, et ce qui a changé grâce à cela.")]}]},
 N(_("Alvorada’s 120 largest suppliers, now engaged, account for 1.56 Mt of its 2.4 Mt Scope 3. What share is covered?","Les 120 plus grands fournisseurs d’Alvorada, désormais mobilisés, représentent 1,56 Mt sur 2,4 Mt de scope 3. Quelle part est couverte ?"),65,0,"%",_("1.56 / 2.4 = 65 %. Engaging 5 % of suppliers can cover most of the emissions.","1,56 / 2,4 = 65 %. Mobiliser 5 % des fournisseurs peut couvrir l’essentiel des émissions.")),
 {k:"mcq",q:_("CDP asks for Scope 2 market-based as well as location-based. Why does that differ from IFRS S2?","CDP demande le scope 2 marché en plus de la localisation. Pourquoi cela diffère-t-il d’IFRS S2 ?"),
  o:_(["S2 needs location-based; CDP wants both","S2 bans market-based figures","CDP bans location-based figures","The two ask for the same thing"],["S2 exige la localisation ; CDP les deux","S2 interdit la méthode marché","CDP interdit la méthode localisation","Les deux demandent la même chose"]),a:0,
  w:_("Report both consistently. The location-based figure must match the ISSB report.","Publiez les deux de façon cohérente. Le chiffre localisation doit correspondre au rapport ISSB.")}
 ]},

{id:"cdpm3l2",min:12,t:_("Forests: traceability and deforestation-free volumes","Forêts : traçabilité et volumes sans déforestation"),
 goals:_(["Report by commodity","Separate traceable from deforestation-free","Set a credible cut-off date"],["Publier par matière première","Distinguer traçable et sans déforestation","Fixer une date butoir crédible"]),
 steps:[
 {k:"vis",v:"deck",h:_("Commodity by commodity","Matière par matière"),slides:[
  {l:"icons",h:_("What the forests theme asks","Ce que demande le thème forêts"),items:[
   F("leaf","Which commodities","Quelles matières","Volumes and sourcing countries for each forest-risk commodity, such as soy, palm oil, cocoa and coffee.","Volumes et pays d’origine de chaque matière à risque forestier, comme soja, huile de palme, cacao et café."),
   F("search","Traceability","Traçabilité","% traceable to a level such as the mill, farm or plantation.","% traçable jusqu’à un niveau comme le moulin, l’exploitation ou la plantation."),
   F("check","Deforestation-free","Sans déforestation","% verified free of deforestation and conversion after a cut-off date.","% vérifié sans déforestation ni conversion après une date butoir."),
   F("target","Commitments and targets","Engagements et objectifs","Public no-deforestation commitment, cut-off date, deadline.","Engagement public zéro déforestation, date butoir, échéance.")]},
  {l:"bars",h:_("Alvorada’s cocoa, 60,000 t","Le cacao d’Alvorada, 60 000 t"),rows:[
   {lab:_("Traceable to farm","Traçable jusqu’à l’exploitation"),v:70,val:"42,000 t"},
   {lab:_("Verified deforestation-free","Vérifié sans déforestation"),v:45,val:"27,000 t"},
   {lab:_("Unknown origin","Origine inconnue"),v:30,val:"18,000 t"}],
   note:_("Traceable does not mean deforestation-free: 15,000 t can be traced but have not been verified.","Traçable ne veut pas dire sans déforestation : 15 000 t sont traçables mais non vérifiées.")}]},
 N(_("What share of Alvorada’s cocoa is traceable to farm level?","Quelle part du cacao d’Alvorada est traçable jusqu’à l’exploitation ?"),70,0,"%",_("42,000 / 60,000 = 70 %.","42 000 / 60 000 = 70 %.")),
 {k:"mcq",q:_("Rafael wants to report “70 % deforestation-free cocoa”. Is that right?","Rafael veut publier « 70 % de cacao sans déforestation ». Est-ce juste ?"),
  o:_(["No: 70 % is traceable, 45 % is verified","Yes: traceable means deforestation-free","Yes, if suppliers say so","No: the figure should be 100 %"],["Non : 70 % est traçable, 45 % est vérifié","Oui : traçable veut dire sans déforestation","Oui, si les fournisseurs le disent","Non : le chiffre devrait être 100 %"]),a:0,
  w:_("Mixing traceability and verification is the most common forests error, and it is a greenwashing risk.","Confondre traçabilité et vérification est l’erreur forêts la plus courante, et un risque d’écoblanchiment.")}
 ]},

{id:"cdpm3l3",min:11,t:_("Water: facilities, risks and targets","Eau : sites, risques et objectifs"),
 goals:_(["Report water by facility","Identify facilities with substantive risk","Link water targets to the risk"],["Publier l’eau par site","Identifier les sites à risque important","Relier les objectifs eau au risque"]),
 steps:[
 {k:"vis",v:"deck",h:_("Water is local","L’eau est locale"),slides:[
  {l:"icons",h:_("What the water theme asks","Ce que demande le thème eau"),items:[
   F("drop","Totals","Totaux","Withdrawals, discharges and consumption, with change and reasons.","Prélèvements, rejets et consommation, avec évolution et raisons."),
   F("factory","Facilities","Sites","Detail for facilities exposed to substantive water risk.","Détail des sites exposés à un risque eau important."),
   F("alert","Risks and opportunities","Risques et opportunités","Financial effects, in operations and supply chain.","Effets financiers, dans les opérations et la chaîne."),
   F("target","Targets","Objectifs","Linked to the basins where risk is high.","Liés aux bassins où le risque est élevé.")]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Campinas, 2025","Campinas, 2025"),meta:_("Piracicaba basin","Bassin du Piracicaba"),
   facts:_(["820 thousand m³ withdrawn, 37 % of the group","Rationing in 2024 cut output for 11 days","A water recycling unit would save 30 %"],["820 milliers de m³ prélevés, 37 % du groupe","Un rationnement en 2024 a réduit la production pendant 11 jours","Une unité de recyclage économiserait 30 %"]),
   lesson:_("A facility-level target here is worth more to CDP readers than a group-wide percentage.","Ici, un objectif au niveau du site vaut plus pour les lecteurs CDP qu’un pourcentage groupe.")}]},
 N(_("The recycling unit saves 30 % of Campinas’ 820 thousand m³. Savings, in thousand m³?","L’unité de recyclage économise 30 % des 820 milliers de m³ de Campinas. Économie, en milliers de m³ ?"),246,0,_("thousand m³","milliers de m³"),_("820 × 0.30 = 246 thousand m³, 11 % of the group total from one site.","820 × 0,30 = 246 milliers de m³, soit 11 % du total groupe pour un seul site."))
 ]}
],
quiz:[
 {q:_("Supplier engagement is judged mainly on…","La mobilisation des fournisseurs se juge surtout sur…"),o:_(["Coverage and results","Number of emails sent","Survey design","Supplier names"],["La couverture et les résultats","Le nombre de courriels","Le design du questionnaire","Les noms des fournisseurs"]),a:0,w:_("Share of Scope 3 covered.","Part du scope 3 couverte.")},
 {q:_("Traceable cocoa is…","Le cacao traçable est…"),o:_(["Not necessarily deforestation-free","Always deforestation-free","Always certified","Always local"],["Pas forcément sans déforestation","Toujours sans déforestation","Toujours certifié","Toujours local"]),a:0,w:_("Verification is a separate step.","La vérification est une étape distincte.")},
 {q:_("Water disclosure in CDP focuses on…","La publication eau dans CDP vise…"),o:_(["Facilities at substantive risk","Water used at head office","Bottled water purchases","National rainfall averages"],["Les sites à risque important","La consommation du siège","L’eau en bouteille achetée","Les moyennes de pluie"]),a:0,w:_("Water is local.","L’eau est locale.")},
 {q:_("1.56 Mt of 2.4 Mt Scope 3 covered is…","1,56 Mt sur 2,4 Mt de scope 3 couverts font…"),o:_(["65 %","56 %","24 %","1.56 %"],["65 %","56 %","24 %","1,56 %"]),a:0,w:_("1.56 / 2.4.","1,56 / 2,4.")}
]};

M[3]={id:"cdpm4",t:_("Review and exam preparation","Révision et préparation à l’examen"),
lessons:[
{id:"cdpm4l1",min:14,t:_("From C to B: an improvement plan","De C à B : un plan d’amélioration"),
 goals:_(["Prioritise actions by points and effort","Sequence a one-year plan","Avoid answers that look good but score nothing"],["Prioriser les actions selon points et effort","Ordonner un plan sur un an","Éviter les réponses flatteuses qui ne rapportent rien"]),
 steps:[
 {k:"vis",v:"deck",h:_("A plan for next year’s response","Un plan pour la réponse de l’an prochain"),slides:[
  {l:"flow",h:_("Alvorada’s plan","Le plan d’Alvorada"),steps:[
   {h:_("Jan–Mar","Janv.–mars"),p:_("Appoint a verifier for Scope 1 and 2.","Nommer un vérificateur pour les scopes 1 et 2.")},
   {h:_("Apr–May","Avr.–mai"),p:_("Publish the transition plan; engage the top 120 suppliers.","Publier le plan de transition ; mobiliser les 120 premiers fournisseurs.")},
   {h:_("Jun–Sep","Juin–sept."),p:_("Answer with the same data as the ISSB report.","Répondre avec les mêmes données que le rapport ISSB.")},
   {h:_("Dec","Déc."),p:_("Read the score report; set next year’s plan.","Lire le rapport de notation ; fixer le plan suivant.")}]}]},
 {k:"order",q:_("Put these actions in the order Alvorada should start them.","Ordonnez ces actions dans l’ordre où Alvorada doit les lancer."),
  items:_(["Choose and appoint a verifier","Publish the transition plan","Submit the CDP response","Review the score report"],["Choisir et nommer un vérificateur","Publier le plan de transition","Soumettre la réponse CDP","Analyser le rapport de notation"]),
  w:_("Verification takes longest, so it starts first. CDP has signalled an earlier, shorter cycle for 2027, which makes early work even more important.","La vérification est la plus longue : elle commence en premier. CDP a annoncé un cycle 2027 plus tôt et plus court, ce qui rend l’anticipation encore plus importante.")},
 {k:"sort",q:_("Scores points or does not?","Rapporte des points ou non ?"),cats:_(["Likely to score","Unlikely to score"],["Probablement noté","Peu probablement noté"]),
  items:[[_("Third-party verification of Scope 1 and 2","Vérification externe des scopes 1 et 2"),0],[_("A longer company history section","Une section historique plus longue"),1],[_("Engagement covering 65 % of Scope 3","Une mobilisation couvrant 65 % du scope 3"),0],[_("Marketing photos of plantations","Des photos marketing de plantations"),1]],
  w:_("Scoring rewards evidence of management. Narrative padding does not.","La notation récompense les preuves de gestion. Le remplissage narratif, non.")}
 ]},

{id:"cdpm4l2",min:16,t:_("Problem set: CDP numbers","Série d’exercices : les chiffres CDP"),
 goals:_(["Compute coverage and shares","Check consistency with other reports","Spot impossible figures"],["Calculer couvertures et parts","Vérifier la cohérence avec les autres rapports","Repérer les chiffres impossibles"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:_("Formulas for this set","Formules de cette série"),items:[
  F("chart","Share","Part","part ÷ total × 100","partie ÷ total × 100"),
  F("scale","Change","Évolution","(new − old) ÷ old × 100","(nouveau − ancien) ÷ ancien × 100")]}]},
 N(_("Problem 1. Soy: 150,000 t bought, 96,000 t verified deforestation-free. Percentage?","Problème 1. Soja : 150 000 t achetées, 96 000 t vérifiées sans déforestation. Pourcentage ?"),64,0,"%",_("96,000 / 150,000 = 64 %.","96 000 / 150 000 = 64 %.")),
 N(_("Problem 2. Water withdrawn fell from 2,420 to 2,200 thousand m³. Change, in percent? (One decimal, negative.)","Problème 2. L’eau prélevée est passée de 2 420 à 2 200 milliers de m³. Évolution, en pourcentage ? (Une décimale, négative.)"),-9.1,0.1,"%",_("(2,200 − 2,420) / 2,420 = −9.1 %.","(2 200 − 2 420) / 2 420 = −9,1 %.")),
 N(_("Problem 3. The CDP draft shows Scope 1 of 172,000 t; the ISSB report 180,000 t. By how many tonnes do they differ?","Problème 3. Le projet CDP indique 172 000 t de scope 1 ; le rapport ISSB 180 000 t. Écart en tonnes ?"),8000,0,"t",_("8,000 t: the Portuguese plant left out of the CDP boundary.","8 000 t : l’usine portugaise oubliée dans le périmètre CDP.")),
 N(_("Problem 4. Palm oil: 21,000 t traceable to mill of 25,000 t bought. Percentage?","Problème 4. Huile de palme : 21 000 t traçables jusqu’au moulin sur 25 000 t achetées. Pourcentage ?"),84,0,"%",_("21,000 / 25,000 = 84 %.","21 000 / 25 000 = 84 %."))
 ]}
],
quiz:[
 {q:_("Which action usually takes longest to arrange?","Quelle action est en général la plus longue à organiser ?"),o:_(["Third-party verification","Writing the introduction","Choosing a theme colour","Uploading the file"],["La vérification externe","Rédiger l’introduction","Choisir une couleur","Téléverser le fichier"]),a:0,w:_("Start it first.","À lancer en premier.")},
 {q:_("A longer history section in the response…","Une section historique plus longue…"),o:_(["Is unlikely to add points","Raises the score","Is an essential criterion","Is required"],["Rapporte peu de points","Augmente la note","Est un critère essentiel","Est exigée"]),a:0,w:_("Evidence scores, padding does not.","Les preuves comptent, pas le remplissage.")},
 {q:_("96,000 of 150,000 t verified is…","96 000 sur 150 000 t vérifiées font…"),o:_(["64 %","96 %","15 %","36 %"],["64 %","96 %","15 %","36 %"]),a:0,w:_("96 / 150.","96 / 150.")},
 {q:_("CDP and ISSB figures for the same year should be…","Les chiffres CDP et ISSB d’une même année doivent être…"),o:_(["The same, or reconciled","Different on purpose","Rounded differently","Kept secret"],["Identiques, ou rapprochés","Volontairement différents","Arrondis autrement","Gardés secrets"]),a:0,w:_("Same boundary, same number.","Même périmètre, même chiffre.")}
]};

const EX=[
 {q:_("Who can request a company’s CDP disclosure?","Qui peut demander une réponse CDP à une entreprise ?"),o:_(["Investors and customers","Only governments","Only NGOs","Only the company’s auditor"],["Investisseurs et clients","Seulement les États","Seulement les ONG","Seulement l’auditeur"]),a:0,w:_("Through CDP’s programmes.","Via les programmes de CDP.")},
 {q:_("A requested company that does not respond receives…","Une entreprise sollicitée sans réponse reçoit…"),o:_(["An F","A D-","No score","A warning only"],["Un F","Un D-","Aucune note","Un simple avertissement"]),a:0,w:_("Visible to requesters.","Visible des demandeurs.")},
 {q:_("Since 2024, CDP uses…","Depuis 2024, CDP utilise…"),o:_(["One integrated questionnaire","Three separate forms","A GRI index","A short survey"],["Un questionnaire intégré","Trois formulaires séparés","Un index GRI","Un court sondage"]),a:0,w:_("Climate, forests, water and more.","Climat, forêts, eau et plus.")},
 {q:_("In 2026, CDP scored…","En 2026, CDP a noté…"),o:_(["Climate, forests and water","Plastics and ocean","Biodiversity only","Every theme"],["Climat, forêts et eau","Plastiques et océan","La seule biodiversité","Tous les thèmes"]),a:0,w:_("Ocean datapoints were new and unscored.","Les données océan étaient nouvelles et non notées.")},
 {q:_("Which was new in the 2026 questionnaire?","Qu’est-ce qui était nouveau dans le questionnaire 2026 ?"),o:_(["Adaptation and resilience questions","A ban on Scope 3","Mandatory reasonable assurance","A new A+ grade"],["Des questions adaptation et résilience","L’interdiction du scope 3","L’assurance raisonnable obligatoire","Une note A+"]),a:0,w:_("Also first ocean datapoints.","Aussi les premières données océan.")},
 {q:_("The set-up section of the questionnaire decides…","La section de paramétrage décide…"),o:_(["Which questions appear","The final score","The response fee","The auditor"],["Des questions affichées","De la note finale","Des frais de réponse","De l’auditeur"]),a:0,w:_("Routing.","L’aiguillage.")},
 {q:_("In June 2026 CDP announced…","En juin 2026, CDP a annoncé…"),o:_(["A split, with Permira backing","A merger with the ISSB","The end of scoring","A move to Brazil"],["Une scission, avec Permira","Une fusion avec l’ISSB","La fin de la notation","Un déménagement au Brésil"]),a:0,w:_("CDP Foundation stays a shareholder.","CDP Foundation reste actionnaire.")},
 {q:_("CDP is aligned with which standard on climate?","CDP est aligné sur quelle norme pour le climat ?"),o:_(["IFRS S2","ISO 9001","SA8000","AA1000AS"],["IFRS S2","ISO 9001","SA8000","AA1000AS"]),a:0,w:_("Since the 2024 cycle.","Depuis le cycle 2024.")},
 {q:_("The four scoring levels are…","Les quatre niveaux de notation sont…"),o:_(["Disclosure to Leadership","Bronze to Platinum","Low to Top","Plan to Act"],["De la Publication au Leadership","Du niveau Bronze au Platine","De Faible à Excellent","De Planifier à Agir"]),a:0,w:_("D to A.","De D à A.")},
 {q:_("A CDP score mainly reflects…","Une note CDP reflète surtout…"),o:_(["Maturity of disclosure","The size of the footprint","The company’s share price","The age of the company"],["La maturité de la publication","La taille de l’empreinte","Le cours de bourse","L’âge de l’entreprise"]),a:0,w:_("Not absolute performance.","Pas la performance absolue.")},
 {q:_("Points at a higher level count only once…","Les points d’un niveau supérieur ne comptent qu’une fois…"),o:_(["The lower threshold is met","The CEO signs","The fee is paid","Peers have answered"],["Le seuil inférieur atteint","Le PDG a signé","Les frais payés","Les pairs ont répondu"]),a:0,w:_("Levels build on each other.","Les niveaux s’empilent.")},
 {q:_("Missing an essential criterion…","Manquer un critère essentiel…"),o:_(["Caps the score below A","Gives an F score","Adds a bonus to it","Has no effect at all"],["Plafonne la note sous A","Donne une note F","Ajoute un bonus","N’a aucun effet réel"]),a:0,w:_("Essential criteria are gates.","Ce sont des portes.")},
 {q:_("Which gap is a typical cap on a climate A?","Quelle lacune plafonne typiquement un A climat ?"),o:_(["No verification of Scope 1 and 2","A spend-based Scope 3","A long introduction","A small board of directors"],["Pas de vérification des scopes 1 et 2","Un scope 3 par les dépenses","Une longue introduction","Un petit conseil"]),a:0,w:_("Verification is an essential criterion.","La vérification est un critère essentiel.")},
 {q:_("Supplier engagement is judged on…","La mobilisation des fournisseurs se juge sur…"),o:_(["Coverage and results","Number of emails sent","The survey layout","The logos used"],["La couverture et les résultats","Le nombre de courriels","La mise en page","Les logos utilisés"]),a:0,w:_("Share of Scope 3 covered.","Part du scope 3 couverte.")},
 {q:_("1.56 Mt of 2.4 Mt Scope 3 is…","1,56 Mt sur 2,4 Mt de scope 3 font…"),o:_(["65 %","56 %","35 %","15.6 %"],["65 %","56 %","35 %","15,6 %"]),a:0,w:_("1.56 / 2.4.","1,56 / 2,4.")},
 {q:_("For Scope 2, CDP asks for…","Pour le scope 2, CDP demande…"),o:_(["Location and market-based","Market-based only","Location-based only","Nothing"],["Localisation et marché","Marché seulement","Localisation seulement","Rien"]),a:0,w:_("S2 requires location-based.","S2 exige la localisation.")},
 {q:_("Traceable cocoa is…","Le cacao traçable est…"),o:_(["Not necessarily deforestation-free","Always deforestation-free","Always organic","Always certified"],["Pas forcément sans déforestation","Toujours sans déforestation","Toujours bio","Toujours certifié"]),a:0,w:_("Verification is separate.","La vérification est distincte.")},
 {q:_("42,000 t traceable of 60,000 t is…","42 000 t traçables sur 60 000 t font…"),o:_(["70 %","42 %","60 %","30 %"],["70 %","42 %","60 %","30 %"]),a:0,w:_("42 / 60.","42 / 60.")},
 {q:_("A no-deforestation commitment should include…","Un engagement zéro déforestation doit inclure…"),o:_(["A cut-off date","A company logo","A short slogan","A price premium"],["Une date butoir","Un logo de marque","Un court slogan","Un prix majoré"]),a:0,w:_("And a deadline.","Et une échéance.")},
 {q:_("Water disclosure is most useful at…","La publication eau est la plus utile au niveau…"),o:_(["Facility and basin level","Group level only","Head office level","Country average"],["Du site et du bassin","Du groupe seulement","Du siège","De la moyenne nationale"]),a:0,w:_("Water risk is local.","Le risque eau est local.")},
 {q:_("Saving 30 % of 820 thousand m³ is…","Économiser 30 % de 820 milliers de m³ font…"),o:_(["246 thousand m³","82 thousand m³","574 thousand m³","30 thousand m³"],["246 milliers de m³","82 milliers de m³","574 milliers de m³","30 milliers de m³"]),a:0,w:_("820 × 0.3.","820 × 0,3.")},
 {q:_("Which action should start first in an improvement plan?","Quelle action lancer en premier dans un plan d’amélioration ?"),o:_(["Appointing a verifier","Submitting the response","Reading the score","Writing the summary"],["Nommer un vérificateur","Soumettre la réponse","Lire la note","Rédiger la synthèse"]),a:0,w:_("It takes longest.","C’est le plus long.")},
 {q:_("CDP and ISSB Scope 1 figures for the same year should…","Les chiffres scope 1 CDP et ISSB d’une même année doivent…"),o:_(["Match, or be reconciled","Differ by design","Use other years","Be estimated twice"],["Correspondre, ou être rapprochés","Différer volontairement","Porter sur d’autres années","Être estimés deux fois"]),a:0,w:_("Same boundary, same number.","Même périmètre, même chiffre.")},
 {q:_("Water withdrawn fell from 2,420 to 2,200. The change is about…","L’eau prélevée passe de 2 420 à 2 200. L’évolution est d’environ…"),o:_(["−9.1 %","−10 %","−22 %","+9.1 %"],["−9,1 %","−10 %","−22 %","+9,1 %"]),a:0,w:_("−220 / 2,420.","−220 / 2 420.")},
 {q:_("What has CDP signalled for 2027?","Qu’a annoncé CDP pour 2027 ?"),o:_(["An earlier, shorter cycle","No cycle at all","A two-year cycle","Paper-only responses"],["Un cycle plus tôt et plus court","Aucun cycle du tout","Un cycle sur deux ans","Des réponses sur papier"]),a:0,w:_("Plan earlier.","Anticiper.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.cdp={id:"cdp",label:_("REPORTING STANDARDS · CDP","NORMES DE REPORTING · CDP"),
 t:_("CDP Disclosure in Practice","La publication CDP en pratique"),
 d:_("Who asks for CDP and why, how the integrated questionnaire is routed, what changed in 2026, how scoring works from D to A, essential criteria and verification, and how to answer the climate, forests and water themes for a food company. Ends with a one-year plan to move from C to B.","Qui demande CDP et pourquoi, l’aiguillage du questionnaire intégré, les nouveautés 2026, la notation de D à A, les critères essentiels et la vérification, et les réponses climat, forêts et eau pour une entreprise alimentaire. Pour finir, un plan sur un an pour passer de C à B."),
 case:{icon:"☕",name:"Alvorada Foods",h:_("From an F to a real score","D’un F à une vraie note"),p:_("Investors and two European supermarkets asked Alvorada Foods to disclose through CDP. Last year it ignored them and got an F. This year you lead the response on climate, forests and water.","Des investisseurs et deux supermarchés européens ont demandé à Alvorada Foods de répondre à CDP. L’an dernier, elle les a ignorés et a reçu un F. Cette année, vous pilotez la réponse climat, forêts et eau.")},
 certDisc:_("Independent training by Ankaa Partners. Not affiliated with or endorsed by CDP or the CDP Foundation.","Formation indépendante d’Ankaa Partners. Sans lien avec CDP ou la CDP Foundation, ni approuvée par eux."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).cdp=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("cdp");
})();
