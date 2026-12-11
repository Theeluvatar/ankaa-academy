/* Course 2 — Module 5: SASB, CDP and the reporting calendar */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C2M = window.C2M || [];

M[4] = {id:"c2m5", t:_("SASB, CDP and one reporting calendar","SASB, CDP et un seul calendrier de reporting"),
lessons:[
/* ---------- 5.1 ---------- */
{id:"c2m5l1",min:10,t:_("SASB: materiality by industry","SASB : la matérialité par secteur"),
 goals:_(["Describe how the SASB Standards are organised","Read the SASB topics for Denmore’s industries","Use SASB to scope non-climate risks under IFRS S1 and UK SRS S1"],["Décrire l’organisation des normes SASB","Lire les sujets SASB des secteurs de Denmore","Utiliser le SASB pour délimiter les risques hors climat au titre d’IFRS S1 et des UK SRS S1"]),
 steps:[
 {k:"vis",v:"deck",h:_("77 industries, one question each","77 secteurs, une question chacun"),
  slides:[
  {l:"big",kick:_("The idea","L’idée"),big:_("The sustainability issues that move value are not the same for a bank and a foundry.","Les enjeux de durabilité qui font bouger la valeur ne sont pas les mêmes pour une banque et une fonderie."),sub:_("SASB answered this with 77 industry standards, each listing the few topics likely to be financially material in that industry, with metrics to measure them.","Le SASB y a répondu avec 77 normes sectorielles, chacune listant les quelques sujets susceptibles d’être financièrement matériels dans ce secteur, avec des indicateurs pour les mesurer.")},
  {l:"icons",h:_("Five dimensions, 26 issue categories","Cinq dimensions, 26 catégories d’enjeux"),items:[
    {ic:"leaf",h:_("Environment","Environnement"),p:_("Emissions, energy, water, waste, ecological impacts","Émissions, énergie, eau, déchets, impacts écologiques")},
    {ic:"globe",h:_("Social capital","Capital social"),p:_("Human rights, customer welfare, data security, product quality","Droits humains, bien-être des clients, sécurité des données, qualité des produits")},
    {ic:"eye",h:_("Human capital","Capital humain"),p:_("Labour practices, health and safety, engagement","Pratiques sociales, santé et sécurité, engagement")},
    {ic:"target",h:_("Business model and innovation","Modèle d’affaires et innovation"),p:_("Product design and lifecycle, materials sourcing, supply chain, physical climate impacts","Conception et cycle de vie des produits, approvisionnement, chaîne d’approvisionnement, impacts physiques du climat")},
    {ic:"scale",h:_("Leadership and governance","Leadership et gouvernance"),p:_("Business ethics, competitive behaviour, regulatory and systemic risk","Éthique des affaires, comportement concurrentiel, risques réglementaires et systémiques")}]},
  {l:"timeline",h:_("From voluntary tool to part of the ISSB","D’outil volontaire à composante de l’ISSB"),ev:[
    {d:"2011",t:_("SASB founded in the US.","Création du SASB aux États-Unis.")},
    {d:"2018",t:_("77 industry standards finalised.","Finalisation des 77 normes sectorielles.")},
    {d:"2022",t:_("The IFRS Foundation absorbs SASB through the Value Reporting Foundation.","La Fondation IFRS absorbe le SASB via la Value Reporting Foundation.")},
    {d:"2023",t:_("IFRS S1 requires companies to refer to and consider the SASB Standards when identifying their risks and opportunities.","IFRS S1 impose de se référer aux normes SASB et d’en examiner l’applicabilité pour identifier risques et opportunités.")}]}
 ]},
 {k:"vis",v:"mind",h:_("SASB topics in Denmore’s two industries","Les sujets SASB des deux secteurs de Denmore"),
  intro:_("Denmore sells to industrial customers and to car makers, so two SASB standards apply. Open each.","Denmore vend à des clients industriels et à des constructeurs automobiles : deux normes SASB s’appliquent. Ouvrez chacune."),
  center:_("Denmore’s SASB scope","Le champ SASB de Denmore"),
  branches:[
   {h:_("Industrial Machinery & Goods","Machines et biens industriels"),ic:"factory",p:_("The standard for Denmore’s core business.","La norme du cœur d’activité de Denmore."),kids:_(["Energy management","Employee health and safety","Fuel economy and emissions in use","Materials sourcing","Remanufacturing design and services"],["Gestion de l’énergie","Santé et sécurité des salariés","Consommation et émissions à l’usage","Approvisionnement en matériaux","Conception pour le reconditionnement et services"])},
   {h:_("Auto Parts","Équipementiers automobiles"),ic:"plane",p:_("The standard for components sold to car makers.","La norme des composants vendus aux constructeurs."),kids:_(["Energy management","Waste management","Product safety","Design for fuel efficiency","Materials sourcing","Materials efficiency"],["Gestion de l’énergie","Gestion des déchets","Sécurité des produits","Conception pour l’efficacité énergétique","Approvisionnement en matériaux","Efficacité matières"])}]},
 {k:"multi",q:_("Which topics appear in both of Denmore’s SASB standards? Select all that apply.","Quels sujets figurent dans les deux normes SASB de Denmore ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Energy management","Materials sourcing","Data security","Product safety","Employee health and safety"],["Gestion de l’énergie","Approvisionnement en matériaux","Sécurité des données","Sécurité des produits","Santé et sécurité des salariés"]),a:[0,1],
  w:_("Energy and materials sourcing are common to both. Data security appears in neither, which matches a B2B manufacturer with little consumer data.","L’énergie et l’approvisionnement en matériaux sont communs aux deux. La sécurité des données ne figure dans aucune, ce qui correspond à un industriel B2B avec peu de données de consommateurs.")},
 {k:"match",q:_("Turn each SASB topic into the financial risk Denmore would disclose under UK SRS S1.","Transformez chaque sujet SASB en risque financier que Denmore publierait au titre des UK SRS S1."),
  pairs:_([["Energy management","Exposure to industrial electricity and gas prices"],["Materials sourcing","Supply disruption and price swings in metals"],["Employee health and safety","Fines, stoppages and recruitment costs after accidents"],["Design for fuel efficiency","Losing contracts if parts are too heavy for electric vehicles"]],
              [["Gestion de l’énergie","Exposition aux prix industriels de l’électricité et du gaz"],["Approvisionnement en matériaux","Ruptures d’approvisionnement et variations de prix des métaux"],["Santé et sécurité des salariés","Amendes, arrêts et coûts de recrutement après des accidents"],["Conception pour l’efficacité énergétique","Perte de contrats si les pièces sont trop lourdes pour les véhicules électriques"]]),
  w:_("This is how SASB is used inside the ISSB system: it suggests where to look, and the company explains the financial effect in its own case.","C’est ainsi que le SASB s’utilise dans le système ISSB : il indique où regarder, et l’entreprise explique l’effet financier dans son propre cas.")},
 {k:"mcq",q:_("A manager says SASB was discontinued when the ISSB arrived. What is accurate?","Un responsable affirme que le SASB a disparu avec l’arrivée de l’ISSB. Qu’est-ce qui est exact ?"),
  o:_(["Correct: the SASB standards are no longer maintained","The ISSB maintains them, and IFRS S1 requires companies to consider them","SASB merged into GRI to form the Sector Standards","SASB now sets the rules for sustainability assurance"],["C’est exact : les normes SASB ne sont plus tenues à jour","L’ISSB tient les normes SASB, et IFRS S1 impose d’en examiner l’applicabilité","Le SASB a fusionné avec la GRI pour créer les normes sectorielles","Le SASB fixe désormais les règles de l’assurance de durabilité"]),a:1,
  w:_("SASB moved from a voluntary US tool to a reference built into the global baseline.","Le SASB est passé d’outil volontaire américain à référence intégrée au socle mondial.")}
 ]},

/* ---------- 5.2 ---------- */
{id:"c2m5l2",min:10,t:_("CDP: the questionnaire investors read","CDP : le questionnaire que lisent les investisseurs"),
 goals:_(["Explain how CDP works and why investors use it","Read the scoring scale from F to A","Plan Denmore’s move from C to B"],["Expliquer le fonctionnement du CDP et pourquoi les investisseurs l’utilisent","Lire l’échelle de notation de F à A","Planifier le passage de Denmore de C à B"]),
 steps:[
 {k:"vis",v:"deck",h:_("A disclosure platform with teeth","Une plateforme de publication qui a du poids"),
  c:_("Denmore scored C on climate last year. Two of its five largest shareholders are CDP signatories and have asked for a plan to reach B.","Denmore a obtenu C sur le climat l’an dernier. Deux de ses cinq principaux actionnaires sont signataires du CDP et demandent un plan pour atteindre B."),
  slides:[
  {l:"big",kick:_("Why it is hard to ignore","Pourquoi il est difficile de l’ignorer"),big:_("Investors and large buyers send the request. The company answers, or is scored F.","Les investisseurs et les grands acheteurs envoient la demande. L’entreprise répond, ou reçoit F."),sub:_("Since 2024, CDP has used a single questionnaire that covers climate, water and forests, with modules on biodiversity and plastics, and is aligned with IFRS S2.","Depuis 2024, le CDP utilise un questionnaire unique couvrant climat, eau et forêts, avec des modules sur la biodiversité et le plastique, et aligné sur IFRS S2.")},
  {l:"bars",h:_("The scoring ladder","L’échelle de notation"),rows:[
    {lab:_("A · Leadership","A · Leadership"),v:100,val:_("Best practice, verified data, ambitious targets","Meilleures pratiques, données vérifiées, objectifs ambitieux")},
    {lab:_("B · Management","B · Gestion"),v:75,val:_("Coordinated action on climate issues","Action coordonnée sur les enjeux climat")},
    {lab:_("C · Awareness","C · Prise de conscience"),v:50,val:_("Knows its impacts and risks; Denmore today","Connaît ses impacts et risques ; Denmore aujourd’hui")},
    {lab:_("D · Disclosure","D · Publication"),v:25,val:_("Answered, but little more","A répondu, mais guère plus")},
    {lab:_("F · Failure to disclose","F · Absence de réponse"),v:5,val:_("Requested and did not answer","Sollicitée et n’a pas répondu")}],
   note:_("Each level has a minus band (A-, B-, C-, D-). The scoring methodology is published each year, so a company can see exactly what it is missing.","Chaque niveau a une variante moins (A-, B-, C-, D-). La méthode est publiée chaque année : une entreprise voit exactement ce qui lui manque.")}
 ]},
 {k:"vis",v:"mind",layout:"tree",h:_("What stands between C and B","Ce qui sépare C de B"),
  intro:_("Five gaps. Each one is already on another programme’s list, which is the useful part.","Cinq écarts. Chacun figure déjà dans un autre programme, et c’est là tout l’intérêt."),
  center:_("Denmore: C to B","Denmore : de C à B"),
  branches:[
   {h:_("Verification","Vérification"),ic:"check",p:_("Emissions are self-reported. Limited assurance on Scope 1 and 2 is needed. Same work as preparing the UK SRS figures for scrutiny.","Les émissions sont autodéclarées. Il faut une assurance limitée sur les scopes 1 et 2. Même travail que la préparation des chiffres UK SRS.")},
   {h:_("Target","Objectif"),ic:"target",p:_("No formal target. A dated target with a baseline closes this, and the same target goes into the UK SRS metrics section.","Pas d’objectif formel. Un objectif daté avec une année de référence comble l’écart, et le même objectif figure dans la partie indicateurs des UK SRS.")},
   {h:_("Financial quantification","Chiffrage financier"),ic:"coin",p:_("Risks are described in words. Putting ranges on the main ones is also what UK SRS strategy asks.","Les risques sont décrits en mots. Leur donner des fourchettes est aussi ce que demande la partie stratégie des UK SRS.")},
   {h:_("Board specificity","Précision sur le conseil"),ic:"bank",p:_("Generic governance text. Frequency, information reviewed and decisions taken close it, in CDP and UK SRS alike.","Texte générique sur la gouvernance. Fréquence, informations examinées et décisions prises comblent l’écart, au CDP comme dans les UK SRS.")},
   {h:_("Scope 3","Scope 3"),ic:"search",p:_("No view on which categories matter. The Scope 3 screening for UK SRS answers it.","Aucune vue sur les catégories pertinentes. Le criblage scope 3 réalisé pour les UK SRS y répond.")}]},
 {k:"sort",q:_("Which CDP score best fits each company?","Quelle note CDP correspond le mieux à chaque entreprise ?"),cats:_(["A","B","C","F"],["A","B","C","F"]),
  items:[[_("Verified Scope 1, 2 and 3, a science-based target, and supplier engagement with results","Scopes 1, 2 et 3 vérifiés, objectif fondé sur la science, et dialogue fournisseurs avec résultats"),0],
         [_("A dated target, board oversight described precisely, emission reduction projects running","Un objectif daté, une supervision du conseil décrite précisément, des projets de réduction en cours"),1],
         [_("Risks identified and emissions estimated, but no target and no verification","Risques identifiés et émissions estimées, mais ni objectif ni vérification"),2],
         [_("Received the request from investors and did not respond","A reçu la demande des investisseurs et n’a pas répondu"),3]],
  w:_("The step from C to B is about management: targets, governance and action that can be shown. The step to A adds verification and ambition.","Le passage de C à B porte sur la gestion : objectifs, gouvernance et actions démontrables. Le passage à A ajoute la vérification et l’ambition.")},
 {k:"spot",q:_("Extract from Denmore’s draft CDP response. Tap the answers that would hold the score at C.","Extrait du projet de réponse CDP de Denmore. Touchez les réponses qui maintiendraient la note à C."),
  sents:_(["The board’s sustainability committee reviews climate risk quarterly and approved our 2030 target in March.","Our emissions have not been externally verified.","We aim to reduce emissions significantly over time.","Scope 1 and 2 emissions were 41,200 tCO₂e, calculated with the GHG Protocol.","Climate risks are described qualitatively in our annual report."],
          ["Le comité durabilité du conseil examine le risque climatique chaque trimestre et a approuvé notre objectif 2030 en mars.","Nos émissions n’ont pas été vérifiées par un tiers.","Nous visons une réduction significative des émissions au fil du temps.","Les émissions de scopes 1 et 2 s’élèvent à 41 200 tCO₂e, calculées selon le GHG Protocol.","Les risques climatiques sont décrits de façon qualitative dans notre rapport annuel."]),
  a:[1,2,4],
  w:_("No verification, a target with no number or date, and risks without any financial magnitude. Those are three of the five gaps.","Pas de vérification, un objectif sans chiffre ni date, et des risques sans ordre de grandeur financier. Ce sont trois des cinq écarts.")},
 {k:"mcq",q:_("What is the most efficient way for Denmore to reach B?","Quelle est la façon la plus efficace pour Denmore d’atteindre B ?"),
  o:_(["Hire a specialist consultant to rewrite the CDP answers","Treat the five gaps in the UK SRS programme, then answer CDP from the same data","Wait until CDP disclosure becomes mandatory in the UK","Answer only the climate module and skip water and forests"],["Engager un consultant spécialisé pour réécrire les réponses CDP","Traiter les cinq écarts dans le programme UK SRS, puis répondre au CDP avec les mêmes données","Attendre que la réponse au CDP devienne obligatoire au Royaume-Uni","Ne répondre qu’au module climat et ignorer l’eau et les forêts"]),a:1,
  w:_("Rewriting answers without changing the underlying practice rarely moves a score. Fixing the practice moves both.","Réécrire les réponses sans changer les pratiques fait rarement bouger une note. Changer les pratiques fait bouger les deux.")}
 ]},

/* ---------- 5.3 ---------- */
{id:"c2m5l3",min:12,t:_("One dataset, one calendar","Un jeu de données, un calendrier"),
 goals:_(["Explain why separate reporting programmes cost more and convince less","Map six data streams to their destinations","Build a year-round reporting calendar for Denmore"],["Expliquer pourquoi des programmes séparés coûtent plus et convainquent moins","Relier six flux de données à leurs destinations","Construire un calendrier de reporting annuel pour Denmore"]),
 steps:[
 {k:"vis",v:"deck",h:_("From five programmes to one","De cinq programmes à un seul"),
  slides:[
  {l:"compare",h:_("Silos and a single source","Silos et source unique"),
   left:{h:_("In silos","En silos"),items:_(["UK SRS, GRI, CDP, customer requests and investor questionnaires each collect their own data","The same figure appears with three different values","The team spends the year reacting to deadlines"],["UK SRS, GRI, CDP, demandes clients et questionnaires investisseurs collectent chacun leurs données","Le même chiffre apparaît avec trois valeurs différentes","L’équipe passe l’année à courir après les échéances"])},
   right:{h:_("From a single source","À partir d’une source unique"),items:_(["Data collected once, to the most demanding standard","Each output takes the framing it needs from the same figures","Assurance covers one dataset, not five"],["Données collectées une fois, au niveau le plus exigeant","Chaque publication prend la présentation qu’il lui faut à partir des mêmes chiffres","L’assurance couvre un jeu de données, pas cinq"])}},
  {l:"bars",h:_("Six streams and how many outputs each one feeds","Six flux et le nombre de publications que chacun alimente"),rows:[
    {lab:_("Governance narrative","Récit de gouvernance"),v:100,val:_("UK SRS · GRI 2 · CDP · customer questionnaires","UK SRS · GRI 2 · CDP · questionnaires clients")},
    {lab:_("GHG emissions","Émissions de GES"),v:100,val:_("UK SRS S2 · GRI 102 · CDP · product footprints","UK SRS S2 · GRI 102 · CDP · empreintes produits")},
    {lab:_("Climate risk and scenarios","Risque climatique et scénarios"),v:75,val:_("UK SRS S2 · CDP · lenders","UK SRS S2 · CDP · prêteurs")},
    {lab:_("Materiality assessment","Analyse de matérialité"),v:75,val:_("UK SRS S1 · GRI 3 · customer ESRS requests","UK SRS S1 · GRI 3 · demandes ESRS des clients")},
    {lab:_("Energy","Énergie"),v:50,val:_("GRI 103 · CDP","GRI 103 · CDP")},
    {lab:_("Workforce and safety","Effectifs et sécurité"),v:50,val:_("GRI 2 and 403 · UK SRS S1","GRI 2 et 403 · UK SRS S1")}],
   note:_("Most of Denmore’s reporting load comes from two streams: governance and emissions. Get those right once and half the work is done.","L’essentiel de la charge de reporting de Denmore vient de deux flux : gouvernance et émissions. Bien les traiter une fois, c’est faire la moitié du travail.")},
  {l:"timeline",h:_("Denmore’s FY2027 cycle","Le cycle 2027 de Denmore"),ev:[
    {d:_("Jan","Janv."),t:_("Collection starts for all six streams, using ESRS-level definitions so that customer requests are covered.","Lancement de la collecte des six flux, avec les définitions ESRS pour couvrir les demandes clients.")},
    {d:_("Feb","Févr."),t:_("Validation and gap review; assurance provider agrees the scope for Scope 1 and 2.","Validation et revue des écarts ; l’auditeur valide le périmètre pour les scopes 1 et 2.")},
    {d:_("Mar","Mars"),t:_("Materiality assessment closed, with stakeholder input from all three countries.","Clôture de l’analyse de matérialité, avec la contribution des parties prenantes des trois pays.")},
    {d:_("Apr","Avr."),t:_("UK SRS sections drafted alongside the financial statements; limited assurance on emissions.","Rédaction des sections UK SRS en parallèle des états financiers ; assurance limitée sur les émissions.")},
    {d:_("Apr–May","Avr.-mai"),t:_("Annual report with the first UK SRS disclosure published.","Publication du rapport annuel avec la première publication UK SRS.")},
    {d:_("Jun–Sep","Juin-sept."),t:_("GRI report published; CDP answered from finished data; customer requests served from the same set.","Publication du rapport GRI ; réponse au CDP à partir des données finalisées ; demandes clients servies avec le même jeu.")},
    {d:_("Oct","Oct."),t:_("Debrief and plan for FY2028, when Scope 3 becomes due.","Bilan et préparation de l’exercice 2028, où le scope 3 devient exigible.")}]}
 ]},
 {k:"order",q:_("Put these reporting outputs in the order Denmore should finalise them.","Remettez ces publications dans l’ordre où Denmore doit les finaliser."),
  items:_(["Materiality assessment","UK SRS disclosure in the annual report","GRI sustainability report","CDP response"],["Analyse de matérialité","Publication UK SRS dans le rapport annuel","Rapport de durabilité GRI","Réponse au CDP"]),
  w:_("The annual report is the only mandatory, dated output, the one closest to the audited accounts, so it is the critical path. Everything after it reuses its figures.","Le rapport annuel est la seule publication obligatoire, datée et proche de l’audit : c’est le chemin critique. Tout ce qui suit réutilise ses chiffres.")},
 {k:"vis",v:"mind",h:_("Five principles for an integrated programme","Cinq principes pour un programme intégré"),
  center:_("Collect once, report many times","Collecter une fois, publier plusieurs fois"),
  branches:[
   {h:_("The highest standard drives","La norme la plus exigeante commande"),ic:"target",p:_("Collect to the most demanding definition you are likely to face. Lower requirements are then met automatically.","Collecter selon la définition la plus exigeante que l’on risque de rencontrer. Les exigences moindres sont alors satisfaites d’office.")},
   {h:_("Materiality once","Matérialité une fois"),ic:"scale",p:_("One double materiality assessment yields the GRI topic list, the UK SRS S1 scope and the basis for customer answers.","Une seule analyse de double matérialité donne la liste d’enjeux GRI, le champ UK SRS S1 et la base des réponses clients.")},
   {h:_("Governance once","Gouvernance une fois"),ic:"bank",p:_("One full account of board oversight; each output takes the extract it needs.","Un seul récit complet de la supervision du conseil ; chaque publication en prend l’extrait qu’il lui faut.")},
   {h:_("Index first","L’index d’abord"),ic:"doc",p:_("Build the GRI content index and the UK SRS requirement map on day one.","Construire l’index GRI et la carte des exigences UK SRS dès le premier jour.")},
   {h:_("CDP as the test","Le CDP comme test"),ic:"check",p:_("If CDP can be answered from existing data with little extra work, the integration is real.","Si l’on peut répondre au CDP avec les données existantes et peu de travail supplémentaire, l’intégration est réelle.")}]},
 {k:"mcq",q:_("Denmore’s team proposes separate data collection for UK SRS, GRI, CDP and customer requests. The head of sustainability disagrees. Who is right?","L’équipe de Denmore propose une collecte séparée pour les UK SRS, la GRI, le CDP et les demandes clients. Le directeur durabilité n’est pas d’accord. Qui a raison ?"),
  o:_(["The team: each framework needs its own unique data set","The head of sustainability: most data is shared, and one programme at the highest bar serves all four","Both: run two programmes, one for climate data and one for everything else","Neither: the right answer depends entirely on the sector"],["L’équipe : chaque cadre exige son propre jeu de données","Le directeur durabilité : l’essentiel est commun, et un seul programme exigeant sert les quatre","Les deux : mener deux programmes, un pour le climat et un pour tout le reste","Aucun : la bonne réponse dépend entièrement du secteur"]),a:1,
  w:_("Emissions, energy, water, safety, workforce and governance data are shared. Only the framing differs.","Les données d’émissions, d’énergie, d’eau, de sécurité, d’effectifs et de gouvernance sont communes. Seule la présentation diffère.")},
 {k:"sort",q:_("Three changes may reach Denmore in the next few years. How should the programme respond to each?","Trois évolutions pourraient toucher Denmore dans les prochaines années. Comment le programme doit-il répondre à chacune ?"),cats:_(["Extend the boundary","Add an output from existing data","Add a new data stream"],["Étendre le périmètre","Ajouter une publication à partir des données existantes","Ajouter un nouveau flux de données"]),
  items:[[_("The group passes the CSRD non-EU test as EU sales grow","Le groupe franchit le seuil CSRD non européen avec la croissance des ventes dans l’UE"),0],
         [_("Pune is brought into the reporting boundary","Pune est intégrée au périmètre de reporting"),0],
         [_("A large customer asks for answers in the EU voluntary standard format","Un grand client demande des réponses au format de la norme volontaire européenne"),1],
         [_("Scope 3 becomes due under UK SRS in FY2028","Le scope 3 devient exigible au titre des UK SRS sur l’exercice 2028"),2],
         [_("An investor asks for a TNFD-style nature assessment","Un investisseur demande une analyse nature de type TNFD"),2]],
  w:_("A well-built architecture absorbs most change as a boundary or an output. Only genuinely new subjects need a new stream.","Une architecture bien construite absorbe la plupart des changements comme un périmètre ou une publication. Seuls les sujets réellement nouveaux exigent un nouveau flux.")}
 ]}
],
quiz:[
 {q:_("How many dimensions do the SASB Standards use?","Combien de dimensions utilisent les normes SASB ?"),
  o:_(["Three: environmental, social and governance","Five: environment, social capital, human capital, business model and innovation, leadership and governance","Six: the five SASB dimensions plus a cross-sector dimension for metrics shared by all industries","Twenty-six, one per general issue category","Seventy-seven, one per industry standard"],["Trois : environnement, social et gouvernance","Cinq : environnement, capital social, capital humain, modèle d’affaires et innovation, leadership et gouvernance","Six : les cinq dimensions SASB plus une dimension transversale pour les indicateurs communs à tous","Vingt-six, une par catégorie d’enjeux générale","Soixante-dix-sept, une par norme sectorielle"]),a:1,
  w:_("Five dimensions, 26 issue categories, 77 industries.","Cinq dimensions, 26 catégories d’enjeux, 77 secteurs.")},
 {q:_("What does a CDP A score represent?","Que représente une note A au CDP ?"),
  o:_(["A complete submission returned on time","Leadership: best practice, verified data and ambitious action","Net zero achieved across all three scopes","Full compliance with the GRI Standards and the content index","An automatic score for FTSE 100 companies"],["Une réponse complète remise dans les délais","Le leadership : meilleures pratiques, données vérifiées et actions ambitieuses","La neutralité carbone atteinte sur les trois scopes","La conformité totale aux normes GRI et à leur index de contenu","Une note automatique pour les sociétés du FTSE 100"]),a:1,
  w:_("D is disclosure, C awareness, B management, A leadership.","D pour publication, C prise de conscience, B gestion, A leadership.")},
 {q:_("What is the critical path in Denmore’s FY2027 reporting calendar?","Quel est le chemin critique du calendrier de reporting 2027 de Denmore ?"),
  o:_(["The CDP response","The UK SRS disclosure in the annual report","The GRI report","A CSRD statement for Stuttgart","All outputs in parallel"],["La réponse au CDP","La publication UK SRS dans le rapport annuel","Le rapport GRI","Un état CSRD pour Stuttgart","Toutes les publications en parallèle"]),a:1,
  w:_("It is the only mandatory, dated output now that Stuttgart is out of CSRD scope.","C’est la seule publication obligatoire et datée depuis que Stuttgart est sortie du champ de la CSRD.")},
 {q:_("Which principle ensures that lower requirements are met automatically?","Quel principe garantit que les exigences moindres sont satisfaites d’office ?"),
  o:_(["Collecting to the most demanding standard","Building the index last","Answering CDP first","Collecting separately for each framework","Reporting only what is mandatory"],["Collecter selon la norme la plus exigeante","Construire l’index en dernier","Répondre au CDP en premier","Collecter séparément pour chaque cadre","Ne publier que l’obligatoire"]),a:0,
  w:_("Data defined to ESRS or UK SRS level can be framed down for GRI, CDP or customers, but not the other way round.","Des données définies au niveau ESRS ou UK SRS peuvent être adaptées à la GRI, au CDP ou aux clients, mais pas l’inverse.")},
 {q:_("What does IFRS S1 require companies to do with the SASB Standards?","Qu’impose IFRS S1 aux entreprises vis-à-vis des normes SASB ?"),
  o:_(["Nothing: they are optional and meant for US companies only","Refer to them and consider their applicability to risks and opportunities","Report every SASB metric for all 77 industries","Use them only when preparing for external assurance","Replace them with the GRI Sector Standards where available"],["Rien : elles sont facultatives et réservées aux entreprises américaines","S’y référer et examiner leur applicabilité aux risques et opportunités","Publier tous les indicateurs SASB des 77 secteurs","Ne les utiliser que pour préparer l’assurance externe","Les remplacer par les normes sectorielles GRI quand elles existent"]),a:1,
  w:_("The company can depart from SASB if it explains why, but it must look.","L’entreprise peut s’écarter du SASB si elle explique pourquoi, mais elle doit l’examiner.")}
]};
})();
