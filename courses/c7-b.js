/* Course 7 — Modules 4–5 */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C7M = window.C7M || [];

M[3] = {id:"c7m4", t:_("Analysing performance","Analyser la performance"),
lessons:[
{id:"c7m4l1",min:10,t:_("Normalisation and benchmarking","Normalisation et comparaison"),
 goals:_(["Explain why absolute figures mislead","Choose the right denominator","Benchmark against the right reference group"],["Expliquer pourquoi les chiffres absolus induisent en erreur","Choisir le bon dénominateur","Se comparer au bon groupe de référence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Context is everything","Le contexte est tout"),
  slides:[
  {l:"compare",neutral:true,h:_("Two denominators","Deux dénominateurs"),
   left:{h:_("Per € million of revenue","Par million d’euros de chiffre d’affaires"),items:_(["Comparable across industries","Most used in external reporting","Moves with prices, not only with efficiency"],["Comparable entre secteurs","Le plus utilisé dans les publications externes","Varie avec les prix, pas seulement avec l’efficacité"])},
   right:{h:_("Per tonne of output","Par tonne produite"),items:_(["Operationally meaningful","Best for comparing plants","Only works within a similar product mix"],["Parlant pour les opérations","Le meilleur pour comparer des usines","Ne vaut qu’à mix de produits comparable"])}},
  {l:"bars",h:_("Volta’s GHG intensity, tCO₂e per € million","L’intensité GES de Volta, tCO₂e par million d’euros"),rows:[
    {lab:_("Germany","Allemagne"),v:58,val:_("28.4","28,4"),c:"#4CAF7A"},
    {lab:_("Poland","Pologne"),v:63,val:_("31.2","31,2"),c:"#E8A33D"},
    {lab:_("Sector median (CDP, industrial manufacturing)","Médiane du secteur (CDP, industrie manufacturière)"),v:70,val:_("34.5","34,5")},
    {lab:_("Mexico","Mexique"),v:85,val:_("42.1","42,1"),c:"#D9534F"}],
   note:_("Germany beats the sector median; Mexico is about 48% above Germany, more than its product mix explains. That is where to look first.","L’Allemagne fait mieux que la médiane ; le Mexique dépasse l’Allemagne d’environ 48 %, plus que ne l’explique son mix de produits. C’est là qu’il faut regarder d’abord.")},
  {l:"flow",h:_("Three reference groups","Trois groupes de référence"),steps:[
    {h:_("Internal","Interne"),p:_("Volta’s three sites against each other. Most actionable, same definitions. Start here.","Les trois sites de Volta entre eux. Le plus actionnable, mêmes définitions. Commencer ici.")},
    {h:_("Sector","Secteur"),p:_("The industrial manufacturing median, from CDP or rating data. Shows market position.","La médiane de l’industrie manufacturière, d’après le CDP ou les notations. Montre la position sur le marché.")},
    {h:_("Best practice","Meilleure pratique"),p:_("The top quartile. Defines the ambition.","Le premier quartile. Définit l’ambition.")}]}
 ]},
 {k:"num",q:_("Volta’s Scope 1 and 2 emissions rose 9% while revenue grew 22%. By roughly how much did GHG intensity per € million change? Enter the percentage fall, rounded to a whole number.","Les émissions de scopes 1 et 2 de Volta ont augmenté de 9 % pendant que le chiffre d’affaires progressait de 22 %. De combien environ l’intensité GES par million d’euros a-t-elle changé ? Entrez la baisse en pourcentage, arrondie à l’unité."),
  a:11, tol:1, unit:_("% lower","% de baisse"),
  h:_("1.09 ÷ 1.22","1,09 ÷ 1,22"),
  w:_("About 11% lower. Absolute emissions rose and intensity fell: both facts belong in the board report, with the absolute figure kept in view because that is what the climate responds to.","Environ 11 % de moins. Les émissions absolues ont augmenté et l’intensité a baissé : les deux faits ont leur place dans le rapport au conseil, en gardant le chiffre absolu en vue car c’est lui qui compte pour le climat.")},
 {k:"mcq",q:_("Volta wants to benchmark its LTIFR of 2.3 against a sector figure of 3.8. What must it check first?","Volta veut comparer son LTIFR de 2,3 à un chiffre sectoriel de 3,8. Que doit-elle vérifier d’abord ?"),
  o:_(["Nothing: a lower frequency rate is always better","That both use the same definition: multiplier, population and lost-time rule","The sector’s total revenue and number of companies","The year in which the sector figure was published and by whom"],["Rien : un taux de fréquence plus bas est toujours meilleur","Que les deux suivent la même définition : multiplicateur, population, règle d’arrêt","Le chiffre d’affaires total et le nombre d’entreprises du secteur","L’année de publication du chiffre sectoriel"]),a:1,
  w:_("A rate per 200,000 hours and one per 1,000,000 hours differ by a factor of five. Comparisons across definitions are meaningless.","Un taux pour 200 000 heures et un taux pour 1 000 000 d’heures diffèrent d’un facteur cinq. Comparer des définitions différentes n’a aucun sens.")}
 ]},

{id:"c7m4l2",min:10,t:_("Reading trends and finding gaps","Lire les tendances et repérer les écarts"),
 goals:_(["Ask five questions before reading any trend","Tell real improvement from a method change","Turn a trend into a management decision"],["Poser cinq questions avant de lire une tendance","Distinguer un vrai progrès d’un changement de méthode","Transformer une tendance en décision de gestion"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you celebrate","Avant de se réjouir"),
  slides:[
  {l:"icons",h:_("Five questions","Cinq questions"),items:[
    {ic:"globe",h:_("Boundary","Périmètre"),p:_("New sites, acquisitions, disposals?","De nouveaux sites, des acquisitions, des cessions ?")},
    {ic:"doc",h:_("Method","Méthode"),p:_("New emission factors, a new estimation approach?","De nouveaux facteurs d’émission, une nouvelle approche d’estimation ?")},
    {ic:"chart",h:_("Denominator","Dénominateur"),p:_("Revenue or output changes behind an intensity figure?","Des variations de chiffre d’affaires ou de production derrière une intensité ?")},
    {ic:"check",h:_("Data quality","Qualité des données"),p:_("Was year one collected with the same rigour as year three?","La première année a-t-elle été collectée avec la même rigueur que la troisième ?")},
    {ic:"factory",h:_("Operations","Opérations"),p:_("Is there an operational explanation for the change?","Y a-t-il une explication opérationnelle au changement ?")}]},
  {l:"compare",neutral:true,h:_("Three kinds of trajectory","Trois types de trajectoire"),
   left:{h:_("Real and apparent","Réel et apparent"),items:_(["Genuine improvement: steady fall, no boundary or method change, operational reasons","Method change dressed as progress: a switch from spend-based to activity-based Scope 3"],["Vrai progrès : baisse régulière, sans changement de périmètre ni de méthode, raisons opérationnelles","Changement de méthode déguisé en progrès : passage d’un scope 3 monétaire à un scope 3 fondé sur les activités"])},
   right:{h:_("Hidden","Caché"),items:_(["Deterioration hidden by growth: intensity falls while absolute emissions rise","Each needs a different message"],["Une dégradation masquée par la croissance : l’intensité baisse pendant que les émissions absolues montent","Chacun appelle un message différent"])}},
  {l:"flow",h:_("A three-sentence performance narrative","Un récit de performance en trois phrases"),steps:[
    {h:_("Where are we?","Où en sommes-nous ?"),p:_("Performance against target or benchmark.","La performance face à l’objectif ou à la référence.")},
    {h:_("Why?","Pourquoi ?"),p:_("What drives the trend, tested against the five questions.","Ce qui explique la tendance, vérifié par les cinq questions.")},
    {h:_("So what?","Et donc ?"),p:_("The decision management now needs to take.","La décision que la direction doit maintenant prendre.")}]}
 ]},
 {k:"mcq",q:_("Volta’s Scope 3 Category 1 fell 22% in a year. What should be checked first?","Le scope 3 catégorie 1 de Volta a baissé de 22 % en un an. Que faut-il vérifier d’abord ?"),
  o:_(["Whether suppliers were thanked for their effort","Whether the method changed, such as spend-based to supplier data","Whether revenue grew over the same period","Whether the reduction target was set too low"],["Si les fournisseurs ont été remerciés de leurs efforts","Si la méthode a changé, par exemple du monétaire aux données fournisseurs","Si le chiffre d’affaires a progressé sur la période","Si l’objectif de réduction était trop faible"]),a:1,
  w:_("Spend-based estimates have the widest uncertainty of any Scope 3 method. A switch can move the figure far more than any real change.","Les estimations monétaires ont l’incertitude la plus large de toutes les méthodes du scope 3. Un changement de méthode peut déplacer le chiffre bien plus qu’un vrai changement.")},
 {k:"fill",q:_("Complete Volta’s performance narrative for the board.","Complétez le récit de performance de Volta pour le conseil."),
  text:_("GHG intensity fell {0} over two years, mainly because of Germany’s renewable electricity contract signed in early 2024. At the current pace, the group will miss its 2030 target, with {1} accounting for most of the gap. The board is asked to approve an energy {2} at the Mexican plant before the next {3} cycle.",
         "L’intensité GES a baissé de {0} en deux ans, surtout grâce au contrat d’électricité renouvelable signé par l’Allemagne début 2024. Au rythme actuel, le groupe manquera son objectif 2030, le {1} représentant l’essentiel de l’écart. Le conseil est invité à approuver un {2} énergétique de l’usine mexicaine avant le prochain cycle {3}."),
  bank:_(["8%","Mexico","audit","budget","40%","Germany","party"],["8 %","Mexique","audit","budgétaire","40 %","l’Allemagne","festif"]),
  a:[0,1,2,3],
  w:_("Where we are, why, and what decision is needed. A board can act on three sentences; it cannot act on a table.","Où nous en sommes, pourquoi, et quelle décision prendre. Un conseil peut agir sur trois phrases ; pas sur un tableau.")}
 ]},

{id:"c7m4l3",min:9,t:_("Dashboards for the right audience","Des tableaux de bord pour le bon public"),
 goals:_(["Design a board dashboard","Design an operational dashboard","Spot the common design mistakes"],["Concevoir un tableau de bord pour le conseil","Concevoir un tableau de bord opérationnel","Repérer les erreurs de conception fréquentes"]),
 steps:[
 {k:"vis",v:"deck",h:_("One dashboard cannot serve everyone","Un seul tableau de bord ne peut servir tout le monde"),
  slides:[
  {l:"compare",neutral:true,h:_("Board and operations","Conseil et opérations"),
   left:{h:_("Board, quarterly","Conseil, trimestriel"),items:_(["10 to 12 KPIs at most","Red, amber or green against target","Trend direction","One sentence of “so what” per area","What needs a decision this quarter"],["10 à 12 indicateurs au maximum","Rouge, orange ou vert face à l’objectif","Le sens de la tendance","Une phrase « et donc » par domaine","Ce qui demande une décision ce trimestre"])},
   right:{h:_("Operations, monthly","Opérations, mensuel"),items:_(["Site-level detail","Leading and lagging together","Drill down from group to site to metric","Variance explanations"],["Le détail par site","Indicateurs avancés et retardés ensemble","Navigation du groupe au site puis à l’indicateur","Explication des écarts"])}},
  {l:"big",kick:_("Where this course stops","Où s’arrête ce cours"),big:_("Course 7 ends when the data is clean, validated and used internally. Course 8 starts when it is turned into external disclosure.","Le cours 7 s’arrête quand les données sont propres, validées et utilisées en interne. Le cours 8 commence quand elles deviennent publication externe.")}
 ]},
 {k:"multi",q:_("Volta’s board dashboard shows 48 KPIs as raw numbers with no targets or trends. What is wrong? Select all that apply.","Le tableau de bord du conseil de Volta affiche 48 indicateurs en chiffres bruts, sans objectifs ni tendances. Qu’est-ce qui ne va pas ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Far too many KPIs","No status against target","No trend","The numbers are too precise"],["Beaucoup trop d’indicateurs","Aucun statut face à l’objectif","Aucune tendance","Les chiffres sont trop précis"]),a:[0,1,2],
  w:_("A board needs a handful of material KPIs, each with status, direction and a sentence on what it means.","Un conseil a besoin d’une poignée d’indicateurs matériels, chacun avec un statut, une direction et une phrase sur ce qu’il signifie.")},
 {k:"mcq",q:_("Near-miss reports at one plant fell from 47 to 18 a quarter while the LTIFR stayed flat. The site manager calls it progress. What is the better reading?","Les signalements de presque-accidents d’une usine sont passés de 47 à 18 par trimestre pendant que le LTIFR restait stable. Le directeur de site y voit un progrès. Quelle est la meilleure lecture ?"),
  o:_(["He is right: fewer near misses mean safer working conditions","A warning: falling reports usually mean people stopped reporting, not that risks went","The near-miss data is irrelevant to safety performance","Near misses do not matter when injuries are flat"],["Il a raison : moins de presque-accidents, c’est un travail plus sûr","Un signal d’alerte : la baisse signifie souvent qu’on ne signale plus, pas moins de risque","Les données de presque-accidents ne disent rien de la sécurité","Les presque-accidents importent peu si les accidents sont stables"]),a:1,
  w:_("This is the leading indicator doing its job. Investigate before the lagging indicator confirms it.","C’est l’indicateur avancé qui fait son travail. Enquêter avant que l’indicateur retardé ne le confirme.")}
 ]}
],
quiz:[
 {q:_("Emissions rose 9% and revenue rose 22%. What happened to intensity?","Les émissions ont augmenté de 9 % et le chiffre d’affaires de 22 %. Qu’est-il arrivé à l’intensité ?"),o:_(["It rose 9%","It fell about 11%","It stayed flat","It rose 31%"],["Elle a augmenté de 9 %","Elle a baissé d’environ 11 %","Elle est restée stable","Elle a augmenté de 31 %"]),a:1,w:_("Report both absolute and intensity figures.","Publier à la fois l’absolu et l’intensité.")},
 {q:_("Scope 3 Category 1 fell 22%. What is the first check?","Le scope 3 catégorie 1 a baissé de 22 %. Quel est le premier contrôle ?"),o:_(["Supplier satisfaction","A change of method","Revenue","Headcount"],["La satisfaction des fournisseurs","Un changement de méthode","Le chiffre d’affaires","L’effectif"]),a:1,w:_("Method changes often masquerade as progress.","Les changements de méthode se font souvent passer pour des progrès.")},
 {q:_("How many KPIs belong on a board dashboard?","Combien d’indicateurs sur un tableau de bord du conseil ?"),o:_(["All of them","About 10 to 12","Exactly 3","At least 40"],["Tous","Environ 10 à 12","Exactement 3","Au moins 40"]),a:1,w:_("Only the most material, with status and trend.","Seulement les plus matériels, avec statut et tendance.")},
 {q:_("Where should benchmarking start in year one?","Par où commencer les comparaisons la première année ?"),o:_(["The best performer in the world","Internal: Volta’s sites against each other","A peer chosen at random","Technology companies with good data"],["Le meilleur performeur au monde","En interne : les sites de Volta entre eux","Un pair choisi au hasard","Les entreprises tech aux bonnes données"]),a:1,w:_("Same definitions, most actionable.","Mêmes définitions, le plus actionnable.")},
 {q:_("Falling near-miss reports with flat injuries suggest…","Des signalements de presque-accidents en baisse avec des accidents stables suggèrent…"),o:_(["Better safety on the shop floor","People may have stopped reporting","Nothing worth investigating","A data entry error only"],["Une meilleure sécurité dans l’atelier","Les gens ont peut-être cessé de signaler","Rien qui mérite une enquête","Seulement une erreur de saisie"]),a:1,w:_("Investigate before injuries rise.","Enquêter avant que les accidents augmentent.")}
]};

M[4] = {id:"c7m5", t:_("Ratings and questionnaires","Notations et questionnaires"),
lessons:[
{id:"c7m5l1",min:10,t:_("How ESG ratings work","Comment fonctionnent les notations ESG"),
 goals:_(["Describe what each major provider measures","Explain the three-layer method behind ratings","Read Volta’s divergent ratings correctly"],["Décrire ce que mesure chaque grand fournisseur","Expliquer la méthode en trois couches des notations","Lire correctement les notations divergentes de Volta"]),
 steps:[
 {k:"vis",v:"deck",h:_("Different questions, different answers","Des questions différentes, des réponses différentes"),
  slides:[
  {l:"flow",h:_("How a rating is built","Comment se construit une notation"),steps:[
    {h:_("Data","Données"),p:_("Company disclosures plus third-party sources: news, regulators, NGOs.","Les publications de l’entreprise plus des sources tierces : presse, régulateurs, ONG.")},
    {h:_("Scoring","Notation"),p:_("Each data point scored against the provider’s own criteria.","Chaque donnée notée selon les critères propres au fournisseur.")},
    {h:_("Weighting","Pondération"),p:_("Scores combined with industry-specific weights.","Les notes combinées avec des pondérations par secteur.")}]},
  {l:"compare",neutral:true,h:_("Volta’s ratings","Les notations de Volta"),
   left:{h:_("MSCI: BB","MSCI : BB"),items:_(["How well Volta manages its ESG risks compared with industrial peers","Industry-adjusted"],["La qualité de la gestion des risques ESG de Volta par rapport à ses pairs industriels","Ajusté au secteur"])},
   right:{h:_("Sustainalytics: 28.7, medium risk","Sustainalytics : 28,7, risque moyen"),items:_(["How much unmanaged ESG risk Volta carries","An absolute risk score: lower is better"],["Le niveau de risque ESG non géré que porte Volta","Une note de risque absolue : plus bas, c’est mieux"])}},
  {l:"big",kick:_("Neither is wrong","Aucune n’a tort"),big:_("They answer different questions, so they should not be expected to agree.","Elles répondent à des questions différentes : on ne doit pas s’attendre à ce qu’elles concordent."),sub:_("A controversy picked up in the news can also lower a rating quickly, whatever the underlying performance.","Une controverse relayée par la presse peut aussi faire baisser une note rapidement, quelle que soit la performance réelle.")}
 ]},
 {k:"mcq",q:_("A board member asks why MSCI and Sustainalytics rate Volta differently, and which is right. What is the best answer?","Un administrateur demande pourquoi MSCI et Sustainalytics notent Volta différemment, et laquelle a raison. Quelle est la meilleure réponse ?"),
  o:_(["MSCI is the official rating used by regulators","They measure different things: MSCI relative risk management, Sustainalytics absolute unmanaged risk","One of the two agencies has a data error that the company should get corrected","Sustainalytics uses out-of-date company information"],["MSCI est la notation officielle utilisée par les régulateurs","Elles mesurent autre chose : MSCI la gestion relative du risque, Sustainalytics le risque non géré","L’une des deux agences a une erreur de données à corriger","Sustainalytics utilise des informations dépassées et incomplètes sur l’entreprise"]),a:1,
  w:_("Understanding the question each rating asks is the first step to using it.","Comprendre la question que pose chaque notation est le premier pas pour l’utiliser.")},
 {k:"sort",q:_("What mainly drives each rating?","Qu’est-ce qui détermine surtout chaque notation ?"),cats:_(["MSCI","Sustainalytics"],["MSCI","Sustainalytics"]),
  items:[[_("Board structure and ESG-linked pay","Structure du conseil et rémunération liée à l’ESG"),0],[_("Absolute exposure from a carbon-intensive product portfolio","L’exposition absolue liée à un portefeuille de produits carbonés"),1],[_("Quality and completeness of public disclosure, relative to peers","La qualité et la complétude des publications, par rapport aux pairs"),0],[_("Risk left over after management actions","Le risque restant après les actions de la direction"),1]],
  w:_("Same company, same year, different lenses.","Même entreprise, même année, des prismes différents.")}
 ]},

{id:"c7m5l2",min:9,t:_("Using ratings without gaming them","Utiliser les notations sans les manipuler"),
 goals:_(["Tell strategic improvement from score optimisation","Separate disclosure gaps from performance gaps","Correct factual errors through provider processes"],["Distinguer amélioration stratégique et optimisation de la note","Séparer les lacunes de publication des lacunes de performance","Corriger les erreurs factuelles via les processus des fournisseurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Improvement, not optimisation","Amélioration, pas optimisation"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of gap","Deux types de lacune"),
   left:{h:_("Disclosure gap","Lacune de publication"),items:_(["You do it but have not disclosed it","Volta tracks supplier code sign-offs but has never published the figure","Fix: publish it properly"],["Vous le faites mais ne l’avez pas publié","Volta suit les signatures du code fournisseurs mais n’a jamais publié le chiffre","Solution : le publier correctement"])},
   right:{h:_("Performance gap","Lacune de performance"),items:_(["You do not do it","Volta has no ESG-linked executive pay","Fix: change the practice, then disclose"],["Vous ne le faites pas","Volta n’a pas de rémunération des dirigeants liée à l’ESG","Solution : changer la pratique, puis publier"])}},
  {l:"bars",h:_("Volta’s MSCI pillar scores","Les notes par pilier de Volta chez MSCI"),rows:[
    {lab:_("Environment","Environnement"),v:60,val:_("B: helped by Germany’s renewable electricity","B : aidé par l’électricité renouvelable allemande")},
    {lab:_("Social","Social"),v:50,val:_("BB: diversity data inconsistent across sites","BB : données de diversité incohérentes entre sites")},
    {lab:_("Governance","Gouvernance"),v:35,val:_("B-: no ESG-linked pay, ESG committee mandate incomplete","B- : pas de rémunération liée à l’ESG, mandat du comité ESG incomplet")}]}
 ]},
 {k:"sort",q:_("Disclosure gap or performance gap?","Lacune de publication ou de performance ?"),cats:_(["Disclosure gap","Performance gap"],["Publication","Performance"]),
  items:[[_("Supplier code sign-off data exists but is not published","Les données de signature du code fournisseurs existent mais ne sont pas publiées"),0],[_("No ESG metric in executive pay","Aucun indicateur ESG dans la rémunération des dirigeants"),1],[_("A whistleblowing policy exists but is not on the website","Une politique d’alerte existe mais n’est pas sur le site"),0],[_("No water management plan at the Mexican plant","Aucun plan de gestion de l’eau à l’usine mexicaine"),1]],
  w:_("Publishing fixes the first kind quickly. Rewording disclosure to imply the second kind exists is gaming, and analysts notice.","Publier corrige vite le premier type. Reformuler la publication pour laisser croire que le second existe, c’est manipuler, et les analystes le remarquent.")},
 {k:"mcq",q:_("The sustainability team proposes rewording the governance section so MSCI credits Volta for ESG pay and a complete committee mandate. Is that a good idea?","L’équipe durabilité propose de reformuler la section gouvernance pour que MSCI crédite Volta d’une rémunération ESG et d’un mandat de comité complet. Est-ce une bonne idée ?"),
  o:_(["Yes: rewording is quick and costs nothing","No: both are performance gaps; adopt the practices, then disclose","Yes, as long as the company lawyers agree","Only for one year, until the practices actually exist"],["Oui : reformuler est rapide et ne coûte rien","Non : ce sont des lacunes de performance ; adopter les pratiques, puis publier","Oui, tant que les juristes de l’entreprise sont d’accord","Pour un an seulement, le temps que les pratiques existent"]),a:1,
  w:_("Finalising the committee mandate is cheap and fast. That is the honest route to a better score.","Finaliser le mandat du comité est peu coûteux et rapide. C’est la voie honnête vers une meilleure note.")}
 ]},

{id:"c7m5l3",min:10,t:_("CDP and the S&P questionnaire, without double work","Le CDP et le questionnaire S&P, sans double travail"),
 goals:_(["Say what CDP and the S&P CSA ask for","Feed questionnaires from the governed dataset","Handle gaps honestly"],["Dire ce que demandent le CDP et le CSA de S&P","Alimenter les questionnaires depuis le jeu de données gouverné","Traiter les lacunes honnêtement"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same data, different format","Mêmes données, autre format"),
  slides:[
  {l:"compare",neutral:true,h:_("Two questionnaires","Deux questionnaires"),
   left:{h:_("CDP","CDP"),items:_(["A single questionnaire since 2024 covering climate, water and forests, aligned with IFRS S2","Requested by investors and by large customers through supply chain programmes","Scored from D- to A"],["Un questionnaire unique depuis 2024 couvrant climat, eau et forêts, aligné sur IFRS S2","Demandé par les investisseurs et par les grands clients via les programmes chaîne d’approvisionnement","Noté de D- à A"])},
   right:{h:_("S&P Global CSA","CSA de S&P Global"),items:_(["Questionnaire behind the Dow Jones sustainability indices","Industry-specific questions","Blank answers are scored as zero"],["Le questionnaire derrière les indices de durabilité Dow Jones","Des questions propres à chaque secteur","Les réponses vides sont notées zéro"])}},
  {l:"flow",h:_("Integrated, not standalone","Intégré, pas isolé"),steps:[
    {h:_("Map the questions","Relier les questions"),p:_("Each CDP question linked to a KPI code: Scope 1 to ENV-01, energy by fuel to ENV-06.","Chaque question du CDP reliée à un code d’indicateur : scope 1 à ENV-01, énergie par combustible à ENV-06.")},
    {h:_("Answer from the governed dataset","Répondre depuis les données gouvernées"),p:_("The same figures as the sustainability report and the dashboards.","Les mêmes chiffres que le rapport de durabilité et les tableaux de bord.")},
    {h:_("Plan the calendar","Planifier le calendrier"),p:_("No scramble in the weeks before the deadline.","Pas de course dans les semaines précédant l’échéance.")}]}
 ]},
 {k:"mcq",q:_("Eight weeks before the CDP deadline, Volta finds that one section needs scenario analysis it has never done. What should it do?","Huit semaines avant l’échéance du CDP, Volta découvre qu’une section exige une analyse de scénarios jamais réalisée. Que doit-elle faire ?"),
  o:_(["Invent plausible numbers to complete the section","Best qualitative answer, gap disclosed, scenario analysis planned separately","Give the best qualitative answer, disclose the gap and plan scenario analysis separately","Copy a peer’s published scenario analysis"],["Inventer des chiffres plausibles pour compléter","Meilleure réponse qualitative, lacune signalée, scénarios planifiés à part","Meilleure réponse qualitative, lacune signalée, analyse de scénarios planifiée à part","Copier l’analyse de scénarios publiée par un pair"]),a:2,
  w:_("An honest limitation costs a few points. Unverified numbers can cost credibility for years.","Une limite assumée coûte quelques points. Des chiffres non vérifiés peuvent coûter la crédibilité pendant des années.")},
{k:"spot",q:_("Notes from Volta’s CDP preparation. Tap the practices that will create inconsistencies.","Notes de la préparation CDP de Volta. Touchez les pratiques qui créeront des incohérences."),
  sents:_(["Scope 1 for CDP is taken from the locked KPI register.","The CDP team recalculates Scope 2 from invoices it collects itself in March.","Each CDP answer cites the KPI code it comes from.","Energy figures are copied from last year’s CDP response and adjusted by hand.","Any difference from the annual report is explained in the response."],["Le scope 1 du CDP est tiré du registre d’indicateurs gelé.","L’équipe CDP recalcule le scope 2 à partir de factures qu’elle collecte elle-même en mars.","Chaque réponse au CDP cite le code d’indicateur dont elle provient.","Les chiffres d’énergie sont copiés de la réponse CDP de l’an dernier et ajustés à la main.","Tout écart avec le rapport annuel est expliqué dans la réponse."]),
  a:[1,3],
  w:_("Parallel collection and hand-adjusted figures produce numbers that differ from the report. Analysts compare them.","Une collecte parallèle et des chiffres ajustés à la main produisent des écarts avec le rapport. Les analystes comparent.")},
  {k:"mcq",q:_("Twelve water questions in Volta’s S&P response were left blank because there is no formal water policy. Is that the right approach?","Douze questions sur l’eau ont été laissées vides dans la réponse S&P de Volta faute de politique formelle. Est-ce la bonne approche ?"),
  o:_(["Yes: a blank answer is read as not applicable","No: blanks score zero; a partial, honest answer on what Volta does today scores better","Yes: it avoids scrutiny of the water topic","No: the company should quickly draft and approve a water policy to answer"],["Oui : une réponse vide est lue comme sans objet","Non : un vide vaut zéro ; une réponse partielle et honnête sur l’existant vaut mieux","Oui : cela évite l’examen du sujet de l’eau","Non : l’entreprise devrait inventer une politique de l’eau"]),a:1,
  w:_("Volta certainly does some water monitoring. Describing it accurately is both better scoring and better practice.","Volta fait certainement un suivi de l’eau. Le décrire avec exactitude est à la fois mieux noté et une meilleure pratique.")}
 ]}
],
quiz:[
 {q:_("Why do MSCI and Sustainalytics rate Volta differently?","Pourquoi MSCI et Sustainalytics notent-ils Volta différemment ?"),o:_(["One is wrong","They answer different questions","Volta lobbied one of them","They use the same method"],["L’un a tort","Ils répondent à des questions différentes","Volta a fait pression sur l’un d’eux","Ils utilisent la même méthode"]),a:1,w:_("Relative risk management versus absolute unmanaged risk.","Gestion relative du risque contre risque non géré en absolu.")},
 {q:_("What is a disclosure gap?","Qu’est-ce qu’une lacune de publication ?"),o:_(["Something you do but have not published","Something you do not do at all","An error made by the rating agency","A report submitted after the deadline"],["Ce que vous faites sans l’avoir publié","Ce que vous ne faites pas du tout","Une erreur commise par l’agence de notation","Un rapport remis après la date limite"]),a:0,w:_("Fix it by publishing properly.","On la corrige en publiant correctement.")},
 {q:_("How should Volta handle a missing scenario analysis for CDP?","Comment Volta doit-elle gérer une analyse de scénarios manquante pour le CDP ?"),o:_(["Invent figures that look credible","Disclose the gap and plan the work","Skip the CDP response this year","Copy a peer’s published analysis"],["Inventer des chiffres crédibles","Signaler la lacune et planifier le travail","Ne pas répondre au CDP cette année","Copier l’analyse publiée d’un pair"]),a:1,w:_("Honesty over completeness.","L’honnêteté plutôt que l’exhaustivité.")},
 {q:_("How are blank answers treated in the S&P CSA?","Comment sont traitées les réponses vides dans le CSA de S&P ?"),o:_(["As not applicable","As zero","As average","They are ignored"],["Comme non applicables","Comme zéro","Comme une moyenne","Elles sont ignorées"]),a:1,w:_("A partial, accurate answer is better.","Une réponse partielle et exacte vaut mieux.")},
 {q:_("Why feed CDP from the governed dataset?","Pourquoi alimenter le CDP depuis le jeu de données gouverné ?"),o:_(["Company law requires a single dataset","Same figures everywhere, less work, fewer contradictions","It makes the CDP response look better","CDP asks for it explicitly in its scoring guidance"],["Le droit des sociétés impose un jeu unique","Mêmes chiffres partout, moins de travail, moins d’écarts","La réponse CDP en paraît meilleure","Le CDP le demande dans son guide"]),a:1,w:_("Consistency is also credibility.","La cohérence, c’est aussi la crédibilité.")}
]};
})();
