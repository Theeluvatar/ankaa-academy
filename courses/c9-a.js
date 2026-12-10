/* Course 9 — Sustainable Finance and ESG Investing. Modules 1–3. As at November 2026. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C9M = window.C9M || [];

M[0] = {id:"c9m1", t:_("Why ESG matters to investors","Pourquoi l’ESG compte pour les investisseurs"),
lessons:[
{id:"c9m1l1",min:10,t:_("How ESG factors reach risk and return","Comment les facteurs ESG atteignent le risque et le rendement"),
 goals:_(["Trace an ESG factor to value through five channels","Read the research evidence honestly","Explain the time horizon problem"],["Relier un facteur ESG à la valeur par cinq canaux","Lire honnêtement les résultats de la recherche","Expliquer le problème de l’horizon de temps"]),
 steps:[
 {k:"vis",v:"deck",h:_("Five channels to value","Cinq canaux vers la valeur"),
  c:_("Meridian Capital Partners: a London asset manager of about 120 people, running equities, £2.4bn of investment-grade credit and £0.4bn of infrastructure debt, mostly for UK pension funds. Today its ESG approach is an exclusion list and nothing more.","Meridian Capital Partners : un gérant londonien d’environ 120 personnes, qui gère des actions, 2,4 Md£ de crédit de qualité investissement et 0,4 Md£ de dette d’infrastructure, surtout pour des fonds de pension britanniques. Aujourd’hui, son approche ESG se limite à une liste d’exclusions."),
  slides:[
  {l:"icons",h:_("Where ESG shows up in valuation","Où l’ESG apparaît dans la valorisation"),items:[
    {ic:"chart",h:_("Revenue","Chiffre d’affaires"),p:_("Demand for better products; boycotts or bans after failures.","La demande pour de meilleurs produits ; boycotts ou interdictions après une défaillance.")},
    {ic:"coin",h:_("Costs","Coûts"),p:_("Fines, litigation, remediation, carbon prices.","Amendes, contentieux, remise en état, prix du carbone.")},
    {ic:"bank",h:_("Cost of capital","Coût du capital"),p:_("Governance risk in the equity premium; environmental liabilities in credit spreads.","Le risque de gouvernance dans la prime de risque ; les passifs environnementaux dans les spreads de crédit.")},
    {ic:"factory",h:_("Asset values","Valeur des actifs"),p:_("Physical damage, stranded assets, loss of social licence.","Dommages physiques, actifs échoués, perte d’acceptabilité sociale.")},
    {ic:"target",h:_("Valuation multiple","Multiple de valorisation"),p:_("Index inclusion and flows; controversy and exits.","Inclusion dans les indices et flux ; controverses et sorties.")}]},
  {l:"compare",neutral:true,h:_("What the evidence shows, and does not","Ce que montrent les études, et ce qu’elles ne montrent pas"),
   left:{h:_("Shows","Montrent"),items:_(["Across more than 2,000 studies, about 90% find a non-negative link between ESG and financial performance (Friede et al., 2015)","Governance quality is the most robust finding"],["Sur plus de 2 000 études, environ 90 % trouvent un lien non négatif entre ESG et performance financière (Friede et al., 2015)","La qualité de la gouvernance est le résultat le plus solide"])},
   right:{h:_("Does not show","Ne montrent pas"),items:_(["That ESG always outperforms","That every factor matters equally","That ESG scores measure risk accurately","Correlation is not causation"],["Que l’ESG surperforme toujours","Que tous les facteurs comptent autant","Que les notes ESG mesurent le risque avec exactitude","Corrélation n’est pas causalité"])}},
  {l:"compare",neutral:true,h:_("The time horizon problem","Le problème de l’horizon"),
   left:{h:_("When risks arrive","Quand les risques arrivent"),items:_(["Physical climate: 10–30 years","Stranded assets: 5–20 years","Supply chain liability: 3–7 years"],["Climat physique : 10 à 30 ans","Actifs échoués : 5 à 20 ans","Responsabilité dans la chaîne d’approvisionnement : 3 à 7 ans"])},
   right:{h:_("When managers are judged","Quand les gérants sont jugés"),items:_(["Performance reviews every 1–3 years","Meridian’s pension clients have 30–40 year liabilities","Trustees must state their policy on financially material ESG risks"],["Revues de performance tous les 1 à 3 ans","Les clients de Meridian ont des engagements de 30 à 40 ans","Les administrateurs de fonds de pension doivent publier leur politique sur les risques ESG financièrement matériels"])}}
 ]},
 {k:"match",q:_("Through which channel does each factor reach value?","Par quel canal chaque facteur atteint-il la valeur ?"),
  pairs:_([["An EU carbon price rise for a cement maker","Costs"],["A coastal refinery exposed to flooding","Asset values"],["A board with no independent directors","Cost of capital"],["Exclusion from a large ESG index","Valuation multiple"],["A consumer boycott after a labour scandal","Revenue"]],[["Une hausse du prix du carbone européen pour un cimentier","Coûts"],["Une raffinerie côtière exposée aux inondations","Valeur des actifs"],["Un conseil sans administrateur indépendant","Coût du capital"],["L’exclusion d’un grand indice ESG","Multiple de valorisation"],["Un boycott après un scandale social","Chiffre d’affaires"]]),
  w:_("If no mechanism links a factor to one of these channels, it may matter for impact but is probably not financially material.","Si aucun mécanisme ne relie un facteur à l’un de ces canaux, il peut compter pour l’impact mais n’est probablement pas financièrement matériel.")},
 {k:"mcq",q:_("What is the time horizon problem in ESG investing?","Qu’est-ce que le problème de l’horizon dans l’investissement ESG ?"),
  o:_(["ESG data arrives late","ESG risks often materialise over years or decades, while managers are judged over one to three","ESG funds are closed-ended","Ratings change too fast"],["Les données ESG arrivent tard","Les risques ESG se matérialisent souvent sur des années ou des décennies, alors que les gérants sont jugés sur un à trois ans","Les fonds ESG sont fermés","Les notations changent trop vite"]),a:1,
  w:_("Long-term asset owners, such as pension funds, are the investors best placed to act on it.","Les investisseurs de long terme, comme les fonds de pension, sont les mieux placés pour en tenir compte.")}
 ]},

{id:"c9m1l2",min:10,t:_("From exclusion to integration","De l’exclusion à l’intégration"),
 goals:_(["Describe five ESG investment approaches","Say what exclusions do and do not achieve","Define systematic integration"],["Décrire cinq approches d’investissement ESG","Dire ce que les exclusions accomplissent ou non","Définir l’intégration systématique"]),
 steps:[
 {k:"vis",v:"deck",h:_("From values to value","Des valeurs à la valeur"),
  slides:[
  {l:"flow",h:_("Five approaches","Cinq approches"),steps:[
    {h:_("Exclusion","Exclusion"),p:_("Remove companies or sectors. The usual starting point.","Retirer des entreprises ou des secteurs. Le point de départ habituel.")},
    {h:_("Integration","Intégration"),p:_("ESG factors in analysis alongside financial ones. No universe restriction.","Les facteurs ESG dans l’analyse, aux côtés des facteurs financiers. Aucune restriction d’univers.")},
    {h:_("Best in class","Meilleurs de leur catégorie"),p:_("Select sector leaders, keep diversification.","Sélectionner les leaders de chaque secteur, garder la diversification.")},
    {h:_("Thematic","Thématique"),p:_("Concentrated exposure to themes such as clean energy or water.","Une exposition concentrée à des thèmes comme l’énergie propre ou l’eau.")},
    {h:_("Impact","Impact"),p:_("Intended, measured outcomes alongside a return. Mostly private markets.","Des résultats visés et mesurés, en plus d’un rendement. Surtout sur les marchés privés.")}]},
  {l:"compare",neutral:true,h:_("Exclusions: honest limits","Les exclusions : leurs vraies limites"),
   left:{h:_("Achieve","Accomplissent"),items:_(["Remove the worst exposures","Meet values-based mandates","A clear story for clients"],["Retirent les pires expositions","Respectent les mandats fondés sur des valeurs","Un discours clair pour les clients"])},
   right:{h:_("Do not achieve","N’accomplissent pas"),items:_(["Any assessment of the remaining 95% of the portfolio","Any pressure on excluded companies, which rarely notice","Integration of ESG into security selection"],["Une évaluation des 95 % restants du portefeuille","Une pression sur les entreprises exclues, qui le remarquent rarement","L’intégration de l’ESG dans la sélection des titres"])}}
 ]},
 {k:"sort",q:_("Which approach does each description match?","À quelle approche correspond chaque description ?"),cats:_(["Exclusion","Integration","Thematic or impact"],["Exclusion","Intégration","Thématique ou impact"]),
  items:[[_("No company with more than 25% revenue from thermal coal","Aucune entreprise réalisant plus de 25 % de son chiffre d’affaires dans le charbon thermique"),0],[_("Carbon costs built into the discounted cash flow model","Les coûts du carbone intégrés au modèle de flux actualisés"),1],[_("A fund investing only in water infrastructure","Un fonds investi seulement dans les infrastructures de l’eau"),2],[_("Governance quality reflected in the discount rate","La qualité de la gouvernance reflétée dans le taux d’actualisation"),1],[_("Debt financing new rural solar capacity with outcome targets","Une dette qui finance de nouvelles capacités solaires rurales avec des objectifs de résultat"),2]],
  w:_("Integration does not exclude poor ESG performers. It makes them clear a higher bar.","L’intégration n’exclut pas les entreprises peu performantes en ESG. Elle leur impose une barre plus haute.")},
 {k:"mcq",q:_("A pharma company has no ESG ratings because it was recently listed. The analyst says it cannot be assessed. The portfolio manager disagrees. Who is right?","Une entreprise pharmaceutique récemment cotée n’a aucune notation ESG. L’analyste dit qu’on ne peut pas l’évaluer. Le gérant n’est pas d’accord. Qui a raison ?"),
  o:_(["The analyst: no rating, no assessment","The portfolio manager: integration is an analytical method; the analyst can assess the sector’s material factors from disclosures","Neither: exclude it","The analyst, because SFDR requires ratings"],["L’analyste : pas de note, pas d’évaluation","Le gérant : l’intégration est une méthode d’analyse ; l’analyste peut évaluer les facteurs matériels du secteur à partir des publications","Aucun : l’exclure","L’analyste, car le SFDR exige des notations"]),a:1,
  w:_("For pharma, that means drug safety, clinical trial integrity, access and pricing, and business ethics. Ratings help; they are not required.","Pour la pharmacie : sécurité des médicaments, intégrité des essais, accès et prix, éthique des affaires. Les notations aident ; elles ne sont pas indispensables.")}
 ]},

{id:"c9m1l3",min:10,t:_("ESG data for investors","Les données ESG pour les investisseurs"),
 goals:_(["Name four types of ESG data source","Explain why ratings disagree","Plan for weak data in credit and infrastructure"],["Citer quatre types de sources de données ESG","Expliquer pourquoi les notations divergent","Prévoir la faiblesse des données en crédit et en infrastructure"]),
 steps:[
 {k:"vis",v:"deck",h:_("Data you can use, and its limits","Des données utilisables, et leurs limites"),
  slides:[
  {l:"icons",h:_("Four sources","Quatre sources"),items:[
    {ic:"doc",h:_("Company disclosure","Publications des entreprises"),p:_("Reports, CDP, climate disclosures. Rich for large caps, thin for small ones.","Rapports, CDP, publications climat. Riches pour les grandes entreprises, maigres pour les petites.")},
    {ic:"chart",h:_("Ratings","Notations"),p:_("Pre-processed and comparable, but each provider uses its own method.","Prétraitées et comparables, mais chaque fournisseur a sa méthode.")},
    {ic:"search",h:_("Raw data vendors","Fournisseurs de données brutes"),p:_("Underlying data before scoring. Needs analytical capacity.","Les données avant notation. Exige une capacité d’analyse.")},
    {ic:"globe",h:_("Alternative data","Données alternatives"),p:_("Satellite, text analysis, supply chain mapping: to verify claims and spot risks early.","Satellite, analyse de textes, cartographie des chaînes : pour vérifier les affirmations et repérer les risques tôt.")}]},
  {l:"big",kick:_("Rating divergence","La divergence des notations"),big:_("Correlations between major ESG ratings range from about 0.4 to 0.7. For credit ratings they are above 0.9.","Les corrélations entre grandes notations ESG vont d’environ 0,4 à 0,7. Pour les notations de crédit, elles dépassent 0,9."),sub:_("Berg, Kölbel and Rigobon, 2022. Scope, measurement and weighting all differ. Use several sources and understand each method.","Berg, Kölbel et Rigobon, 2022. Le périmètre, la mesure et la pondération diffèrent. Utiliser plusieurs sources et comprendre chaque méthode.")},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Meridian’s data gaps","Les lacunes de données de Meridian"),meta:_("Current coverage","Couverture actuelle"),
   facts:_(["MSCI covers about 70% of equity assets; small and mid-caps are often unrated","About 35% of investment-grade credit holdings have no rating","Emerging-market sovereign coverage is minimal","Infrastructure debt has no rating source at all"],["MSCI couvre environ 70 % des actifs actions ; les petites et moyennes valeurs sont souvent non notées","Environ 35 % des lignes de crédit n’ont aucune notation","La couverture des souverains émergents est minimale","La dette d’infrastructure n’a aucune source de notation"]),
   lesson:_("Where ratings run out, Meridian uses SASB-based internal assessment, CDP data and, for infrastructure, asset-level and geospatial data, and keeps a log of which holdings rest on which source.","Là où les notations s’arrêtent, Meridian utilise une évaluation interne fondée sur le SASB, les données CDP et, pour l’infrastructure, des données par actif et géospatiales, et tient un registre de la source de chaque ligne.")}
 ]},
 {k:"match",q:_("Which source best fits each need?","Quelle source convient le mieux à chaque besoin ?"),
  pairs:_([["Checking deforestation near a supplier’s plantations","Satellite data"],["Verified Scope 1 and 2 for a large listed company","CDP response"],["Quick comparison across 600 listed holdings","Third-party ratings"],["An unrated small-cap industrial","Internal assessment of SASB material topics"]],[["Vérifier la déforestation près des plantations d’un fournisseur","Données satellite"],["Des scopes 1 et 2 vérifiés pour une grande société cotée","Réponse au CDP"],["Une comparaison rapide de 600 lignes cotées","Notations de tiers"],["Une petite valeur industrielle non notée","Évaluation interne des sujets SASB matériels"]]),
  w:_("No single source covers everything. The discipline is to know which source each judgment rests on.","Aucune source ne couvre tout. La discipline consiste à savoir sur quelle source repose chaque jugement.")}
 ]}
],
quiz:[
 {q:_("What does financial materiality mean for an investor?","Que signifie la matérialité financière pour un investisseur ?"),o:_(["Any environmental impact","An ESG factor that changes the risk-adjusted return","Whatever GRI lists","Only climate"],["Tout impact environnemental","Un facteur ESG qui modifie le rendement ajusté du risque","Ce que liste la GRI","Seulement le climat"]),a:1,w:_("Through revenue, costs, capital, assets or multiples.","Par le chiffre d’affaires, les coûts, le capital, les actifs ou les multiples.")},
 {q:_("What do exclusions fail to do?","Que ne font pas les exclusions ?"),o:_(["Remove tobacco","Assess the ESG quality of the remaining portfolio","Satisfy values mandates","Simplify reporting"],["Retirer le tabac","Évaluer la qualité ESG du reste du portefeuille","Respecter les mandats de valeurs","Simplifier le reporting"]),a:1,w:_("Most of the portfolio stays unassessed.","L’essentiel du portefeuille reste non évalué.")},
 {q:_("What is systematic ESG integration?","Qu’est-ce que l’intégration ESG systématique ?"),o:_(["Buying an ESG index","A structured, repeatable and documented use of ESG factors in analysis and portfolio construction","Excluding all fossil fuels","Using one rating"],["Acheter un indice ESG","Une utilisation structurée, reproductible et documentée des facteurs ESG dans l’analyse et la construction du portefeuille","Exclure toutes les énergies fossiles","Utiliser une seule notation"]),a:1,w:_("Applied to every holding, not ad hoc.","Appliquée à chaque ligne, pas au cas par cas.")},
 {q:_("Why do ESG ratings disagree?","Pourquoi les notations ESG divergent-elles ?"),o:_(["Bias","Different scope, measurement and weighting","They copy each other","Bad luck"],["Des biais","Périmètre, mesure et pondération différents","Elles se copient","La malchance"]),a:1,w:_("Correlations around 0.4 to 0.7.","Des corrélations d’environ 0,4 à 0,7.")},
 {q:_("Can an unrated company be assessed for ESG?","Une entreprise non notée peut-elle être évaluée en ESG ?"),o:_(["No","Yes, from disclosures and the sector’s material factors","Only by MSCI","Only in private markets"],["Non","Oui, à partir des publications et des facteurs matériels du secteur","Seulement par MSCI","Seulement sur les marchés privés"]),a:1,w:_("Integration is a method, not a data subscription.","L’intégration est une méthode, pas un abonnement à des données.")}
]};

M[1] = {id:"c9m2", t:_("Screening and portfolio construction","Filtrage et construction de portefeuille"),
lessons:[
{id:"c9m2l1",min:10,t:_("Negative screening and what it leaves behind","Le filtrage d’exclusion et ce qu’il laisse"),
 goals:_(["Tell values-based, norms-based and activity-based screens apart","See the problems with revenue thresholds","Measure what exclusions do to a portfolio"],["Distinguer les filtres fondés sur les valeurs, les normes et les activités","Voir les problèmes des seuils de chiffre d’affaires","Mesurer l’effet des exclusions sur un portefeuille"]),
 steps:[
 {k:"vis",v:"deck",h:_("What gets removed, and what stays","Ce qui est retiré, et ce qui reste"),
  slides:[
  {l:"icons",h:_("Four problems with revenue thresholds","Quatre problèmes des seuils de chiffre d’affaires"),items:[
    {ic:"scale",h:_("Arbitrary lines","Des lignes arbitraires"),p:_("4.9% and 5.1% tobacco revenue: the same business, opposite decisions.","4,9 % et 5,1 % de revenus du tabac : la même activité, des décisions opposées.")},
    {ic:"doc",h:_("Inconsistent reporting","Un reporting hétérogène"),p:_("Segment reporting, joint ventures and geography change the figure.","Le reporting par segment, les coentreprises et la géographie changent le chiffre.")},
    {ic:"search",h:_("Definitions","Les définitions"),p:_("“Thermal coal” means different things to different data providers.","« Charbon thermique » ne veut pas dire la même chose selon les fournisseurs.")},
    {ic:"globe",h:_("Supply chains","Les chaînes d’approvisionnement"),p:_("Suppliers and logistics firms serving the activity are invisible to revenue screens.","Les fournisseurs et logisticiens de l’activité échappent aux filtres de chiffre d’affaires.")}]},
  {l:"bars",h:_("Weight in the MSCI World of what a screen removes (approximate)","Poids dans le MSCI World de ce qu’un filtre retire (approx.)"),rows:[
    {lab:_("Thermal coal","Charbon thermique"),v:12,val:_("Well under 1%: tracking error barely felt","Bien moins de 1 % : écart de suivi à peine sensible")},
    {lab:_("Tobacco","Tabac"),v:20,val:_("About 1% (MSCI, 2018)","Environ 1 % (MSCI, 2018)")},
    {lab:_("Energy sector (oil and gas)","Secteur de l’énergie (pétrole et gaz)"),v:70,val:_("About 4%, concentrated in a few large stocks: a visible tracking error","Environ 4 %, concentrés sur quelques grandes valeurs : un écart de suivi visible")}],
   note:_("Sources: MSCI tobacco exclusion consultation (2018), MSCI World and MSCI World Energy factsheets (2025–2026). Weights move with markets.","Sources : consultation MSCI sur l’exclusion du tabac (2018), fiches MSCI World et MSCI World Energy (2025-2026). Les poids varient avec les marchés.")}
 ]},
 {k:"sort",q:_("Which type of screen is each rule?","Quel type de filtre est chaque règle ?"),cats:_(["Values-based","Norms-based","Activity-based"],["Valeurs","Normes","Activités"]),
  items:[[_("No adult entertainment companies, whatever the financial case","Aucune entreprise de divertissement pour adultes, quel que soit l’intérêt financier"),0],[_("Exclude persistent violators of the UN Global Compact principles","Exclure les auteurs de violations persistantes des principes du Pacte mondial"),1],[_("Exclude companies with more than 10% revenue from gambling","Exclure les entreprises tirant plus de 10 % de leur chiffre d’affaires des jeux d’argent"),2],[_("Exclude companies on a controversy watch list for labour abuses","Exclure les entreprises sur une liste de surveillance pour abus sociaux"),1],[_("Exclude oil sands producers above 5% of revenue","Exclure les producteurs de sables bitumineux au-delà de 5 % du chiffre d’affaires"),2]],
  w:_("Values say what we will not take part in, norms say who broke the rules, activity says how involved a company is.","Les valeurs disent à quoi on ne participe pas, les normes qui a enfreint les règles, les activités à quel point une entreprise est impliquée.")},
 {k:"mcq",q:_("Meridian’s exclusions remove tobacco, controversial weapons and coal above 30%. What does that leave unassessed?","Les exclusions de Meridian retirent le tabac, les armes controversées et le charbon au-delà de 30 %. Que reste-t-il de non évalué ?"),
  o:_(["Nothing important","About 97% of its European equity universe, including environmental violators and governance failures","Only bonds","Only small caps"],["Rien d’important","Environ 97 % de son univers d’actions européennes, y compris des pollueurs et des défaillances de gouvernance","Seulement les obligations","Seulement les petites valeurs"]),a:1,
  w:_("That is the gap integration is meant to close.","C’est l’écart que l’intégration doit combler.")}
 ]},

{id:"c9m2l2",min:10,t:_("Best in class, tilts and momentum","Meilleurs de leur catégorie, inclinaisons et dynamique"),
 goals:_(["Build a best-in-class portfolio step by step","Use ESG as a risk filter rather than a return signal","Tell operational ESG improvement from disclosure improvement"],["Construire un portefeuille « meilleurs de leur catégorie » étape par étape","Utiliser l’ESG comme filtre de risque plutôt que comme signal de rendement","Distinguer une amélioration ESG réelle d’une amélioration de publication"]),
 steps:[
 {k:"vis",v:"deck",h:_("Designing Meridian’s first ESG fund","Concevoir le premier fonds ESG de Meridian"),
  slides:[
  {l:"flow",h:_("Best in class in five steps","Les meilleurs de leur catégorie en cinq étapes"),steps:[
    {h:_("Universe","Univers"),p:_("For example MSCI Europe.","Par exemple MSCI Europe.")},
    {h:_("Exclusions","Exclusions"),p:_("Tobacco, weapons, coal, Global Compact violators.","Tabac, armes, charbon, auteurs de violations du Pacte mondial.")},
    {h:_("Rank within each sector","Classer dans chaque secteur"),p:_("By ESG score, sector by sector.","Par note ESG, secteur par secteur.")},
    {h:_("Select the top share","Retenir la tête de classement"),p:_("Half, a third or a quarter of each sector.","La moitié, le tiers ou le quart de chaque secteur.")},
    {h:_("Keep sector weights","Garder les poids sectoriels"),p:_("Avoid an accidental overweight in technology and underweight in energy.","Éviter une surpondération accidentelle de la technologie et une sous-pondération de l’énergie.")}]},
  {l:"big",kick:_("A practical finding","Un constat pratique"),big:_("ESG works better as a filter that removes high-risk companies than as a signal for picking winners.","L’ESG fonctionne mieux comme filtre qui écarte les entreprises à risque que comme signal pour choisir les gagnantes."),sub:_("Scores move slowly and look backwards. Their predictive power as a return factor is modest.","Les notes bougent lentement et regardent le passé. Leur pouvoir prédictif comme facteur de rendement est modeste.")},
  {l:"compare",neutral:true,h:_("ESG momentum: real change or better paperwork?","La dynamique ESG : vrai changement ou meilleure paperasse ?"),
   left:{h:_("Operational improvement","Amélioration opérationnelle"),items:_(["Fewer incidents","New practices and controls","Lower emissions"],["Moins d’incidents","De nouvelles pratiques et de nouveaux contrôles","Des émissions plus faibles"])},
   right:{h:_("Disclosure improvement","Amélioration de la publication"),items:_(["A first sustainability report","Answering CDP for the first time","The score rises, the business is unchanged"],["Un premier rapport de durabilité","Une première réponse au CDP","La note monte, l’activité ne change pas"])}}
 ]},
 {k:"order",q:_("Put the steps of Meridian’s best-in-class process in order.","Remettez dans l’ordre les étapes du processus de Meridian."),
  items:_(["Define the universe","Apply exclusion screens","Rank companies by ESG score within each sector","Select the top share of each sector","Weight within sector bands close to the benchmark"],["Définir l’univers","Appliquer les filtres d’exclusion","Classer les entreprises par note ESG dans chaque secteur","Retenir la tête de chaque secteur","Pondérer par bandes sectorielles proches de l’indice"]),
  w:_("Sector neutrality is what stops rating agencies’ sector biases from becoming accidental bets.","La neutralité sectorielle empêche les biais sectoriels des agences de devenir des paris involontaires.")},
 {k:"mcq",q:_("A company’s ESG score jumped after it published its first sustainability report. Is this a good ESG momentum buy?","La note ESG d’une entreprise a bondi après la publication de son premier rapport de durabilité. Est-ce un bon achat de dynamique ESG ?"),
  o:_(["Yes, the score rose","Not yet: the rise may reflect disclosure, not operational change; check incidents, emissions and practices","Yes, if MSCI agrees","No, momentum never works"],["Oui, la note a monté","Pas encore : la hausse peut refléter la publication, pas un changement opérationnel ; vérifier incidents, émissions et pratiques","Oui, si MSCI est d’accord","Non, la dynamique ne marche jamais"]),a:1,
  w:_("The analyst’s job is to tell the two apart.","Le travail de l’analyste est de distinguer les deux.")}
 ]},

{id:"c9m2l3",min:10,t:_("Sector materiality with SASB","La matérialité sectorielle avec le SASB"),
 goals:_(["Explain why one composite score compares unlike things","Use SASB to focus analysis by sector","Know SASB’s limits"],["Expliquer pourquoi une note composite compare des choses différentes","Utiliser le SASB pour cibler l’analyse par secteur","Connaître les limites du SASB"]),
 steps:[
 {k:"vis",v:"deck",h:_("Compare software on data security, cement on carbon","Comparer le logiciel sur la sécurité des données, le ciment sur le carbone"),
  slides:[
  {l:"compare",neutral:true,h:_("The composite score problem","Le problème de la note composite"),
   left:{h:_("Software","Logiciel"),items:_(["Data security and people weigh most","Carbon weighs little"],["La sécurité des données et le capital humain pèsent le plus","Le carbone pèse peu"])},
   right:{h:_("Cement","Ciment"),items:_(["Carbon and water weigh most","Data security barely matters"],["Le carbone et l’eau pèsent le plus","La sécurité des données compte à peine"])}},
  {l:"big",kick:_("SASB in one line","Le SASB en une ligne"),big:_("77 industries, 26 topics, 5 dimensions: for each industry, which topics are likely to be financially material.","77 secteurs, 26 sujets, 5 dimensions : pour chaque secteur, les sujets susceptibles d’être financièrement matériels."),sub:_("Built on evidence of links to financial performance, and now maintained by the ISSB.","Construit sur des preuves de liens avec la performance financière, et désormais tenu par l’ISSB.")},
  {l:"icons",h:_("Limits to keep in mind","Des limites à garder en tête"),items:[
    {ic:"clock",h:_("Updated slowly","Mis à jour lentement"),p:_("Emerging risks, such as PFAS liability in chemicals, may be missing.","Des risques émergents, comme la responsabilité liée aux PFAS en chimie, peuvent manquer.")},
    {ic:"scale",h:_("Industry, not company","Le secteur, pas l’entreprise"),p:_("It says what matters, not how much for one company.","Il dit ce qui compte, pas combien pour une entreprise donnée.")},
    {ic:"factory",h:_("Conglomerates","Les conglomérats"),p:_("One company can span several SASB industries.","Une entreprise peut relever de plusieurs secteurs SASB.")},
    {ic:"eye",h:_("Financial lens only","Prisme financier seulement"),p:_("It does not cover impact materiality.","Il ne couvre pas la matérialité d’impact.")}]}
 ]},
 {k:"match",q:_("Match each industry to one of its SASB-material topics.","Associez chaque secteur à l’un de ses sujets matériels SASB."),
  pairs:_([["Pharmaceuticals","Drug safety and clinical trial integrity"],["Metals and mining","Tailings and community relations"],["Asset management","Incentives and risk-taking by employees"],["Software","Data security"]],[["Pharmacie","Sécurité des médicaments et intégrité des essais cliniques"],["Mines et métaux","Résidus miniers et relations avec les communautés"],["Gestion d’actifs","Incitations et prise de risque des salariés"],["Logiciel","Sécurité des données"]]),
  w:_("An analyst covering mining and one covering pharma should be spending their ESG time on completely different questions.","Un analyste qui suit les mines et un autre qui suit la pharmacie doivent consacrer leur temps ESG à des questions totalement différentes.")},
 {k:"mcq",q:_("Meridian’s Article 8 fund design: exclusions, then keep only the top 50% by ESG score in each sector. What is the main risk?","Conception du fonds article 8 de Meridian : des exclusions, puis seulement la moitié supérieure par note ESG dans chaque secteur. Quel est le principal risque ?"),
  o:_(["Too few holdings to be diversified","Combined, the two steps can create sector and style concentration and large tracking error, which must be monitored and explained to clients","None","It will not qualify as Article 6"],["Trop peu de lignes pour être diversifié","Combinées, les deux étapes peuvent créer une concentration sectorielle et de style et un fort écart de suivi, qu’il faut surveiller et expliquer aux clients","Aucun","Il ne sera pas classé article 6"]),a:1,
  w:_("ESG screens also tilt portfolios towards quality. Attribution should separate ESG-driven from quality-driven returns.","Les filtres ESG inclinent aussi les portefeuilles vers la qualité. L’attribution doit séparer les rendements dus à l’ESG de ceux dus à la qualité.")}
 ]}
],
quiz:[
 {q:_("What is the fundamental weakness of a single revenue threshold?","Quelle est la faiblesse fondamentale d’un seuil unique de chiffre d’affaires ?"),o:_(["It is too strict","It draws an arbitrary line that ignores severity and supply chains","It is illegal","It is too complex"],["Il est trop strict","Il trace une ligne arbitraire qui ignore la gravité et les chaînes d’approvisionnement","Il est illégal","Il est trop complexe"]),a:1,w:_("Convention, not analysis.","Une convention, pas une analyse.")},
 {q:_("How does best in class differ from sector exclusion?","En quoi les meilleurs de leur catégorie diffèrent-ils de l’exclusion sectorielle ?"),o:_(["It removes more sectors","It keeps every sector and selects leaders within each","It ignores ESG","It is only for bonds"],["Il retire plus de secteurs","Il garde tous les secteurs et y sélectionne les leaders","Il ignore l’ESG","Il ne concerne que les obligations"]),a:1,w:_("Diversification is preserved.","La diversification est préservée.")},
 {q:_("What does SASB provide to investors?","Qu’apporte le SASB aux investisseurs ?"),o:_(["A rating","Industry-specific identification of likely financially material topics","A fund label","Impact metrics"],["Une notation","L’identification, par secteur, des sujets susceptibles d’être financièrement matériels","Un label de fonds","Des indicateurs d’impact"]),a:1,w:_("77 industries, 26 topics, 5 dimensions.","77 secteurs, 26 sujets, 5 dimensions.")},
 {q:_("What does ESG momentum select?","Que sélectionne la dynamique ESG ?"),o:_(["Highest scores","Improving scores, on the view that change is not yet priced","Lowest scores","Random stocks"],["Les meilleures notes","Les notes en amélioration, en pariant que le changement n’est pas encore dans les prix","Les plus mauvaises notes","Des titres au hasard"]),a:1,w:_("Check that improvement is operational.","Vérifier que l’amélioration est opérationnelle.")},
 {q:_("How is ESG best used in multi-factor portfolios?","Comment utiliser au mieux l’ESG dans des portefeuilles multifactoriels ?"),o:_(["As the main return signal","As a risk filter","Not at all","Only in bonds"],["Comme principal signal de rendement","Comme filtre de risque","Pas du tout","Seulement en obligations"]),a:1,w:_("Scores are slow and backward-looking.","Les notes sont lentes et tournées vers le passé.")}
]};

M[2] = {id:"c9m3", t:_("Sustainable debt","La dette durable"),
lessons:[
{id:"c9m3l1",min:10,t:_("Green bonds","Les obligations vertes"),
 goals:_(["Name the four core components of the Green Bond Principles","Spot contested eligible categories","Run Meridian’s five due diligence questions"],["Citer les quatre composantes des Green Bond Principles","Repérer les catégories éligibles contestées","Appliquer les cinq questions de diligence de Meridian"]),
 steps:[
 {k:"vis",v:"deck",h:_("Use of proceeds","L’utilisation des fonds"),
  slides:[
  {l:"flow",h:_("Four core components (ICMA)","Quatre composantes (ICMA)"),steps:[
    {h:_("Use of proceeds","Utilisation des fonds"),p:_("Only for eligible green projects.","Seulement des projets verts éligibles.")},
    {h:_("Project selection","Sélection des projets"),p:_("Objectives, criteria, and how environmental and social risks are handled.","Objectifs, critères, et traitement des risques environnementaux et sociaux.")},
    {h:_("Management of proceeds","Gestion des fonds"),p:_("Tracked until fully allocated.","Suivis jusqu’à leur allocation complète.")},
    {h:_("Reporting","Reporting"),p:_("Allocation and impact, at least annually.","Allocation et impact, au moins chaque année.")}]},
  {l:"compare",neutral:true,h:_("Reviews and standards","Revues et normes"),
   left:{h:_("Second-party opinion","Seconde opinion"),items:_(["Independent view of alignment before issuance","Recommended, not a core component","Does not verify how money was spent"],["Un avis indépendant sur l’alignement avant l’émission","Recommandé, pas une composante obligatoire","Ne vérifie pas l’utilisation réelle des fonds"])},
   right:{h:_("Stricter options","Options plus strictes"),items:_(["Climate Bonds certification, with sector criteria and verification","The EU Green Bond Standard, available since December 2024: proceeds aligned with the EU Taxonomy and supervised external reviewers"],["La certification Climate Bonds, avec critères sectoriels et vérification","La norme européenne des obligations vertes, disponible depuis décembre 2024 : fonds alignés sur la taxonomie européenne et réviseurs externes supervisés"])}}
 ]},
 {k:"sort",q:_("How contested is each eligible category among climate-focused investors?","À quel point chaque catégorie éligible est-elle contestée par les investisseurs climat ?"),cats:_(["Broadly accepted","Contested, check the framework"],["Largement acceptée","Contestée, vérifier le cadre"]),
  items:[[_("Building energy retrofits","La rénovation énergétique des bâtiments"),0],[_("Gas-fired power as a transition fuel","Les centrales à gaz comme énergie de transition"),1],[_("Large hydropower","La grande hydroélectricité"),1],[_("Onshore wind","L’éolien terrestre"),0],[_("Biomass with uncertified feedstock","La biomasse à matière première non certifiée"),1],[_("Carbon capture at a fossil plant","Le captage du carbone dans une centrale fossile"),1]],
  w:_("The Green Bond Principles define broad categories. Meridian’s own policy must decide which ones it accepts.","Les Green Bond Principles définissent des catégories larges. La politique de Meridian doit décider lesquelles elle accepte.")},
 {k:"mcq",q:_("A utility’s green bond funds “renewable energy and grid modernisation”, while the same company announces a new gas plant. Which due diligence question matters most?","L’obligation verte d’une compagnie d’électricité finance « les énergies renouvelables et la modernisation du réseau », pendant que la même entreprise annonce une nouvelle centrale à gaz. Quelle question de diligence compte le plus ?"),
  o:_(["The coupon","Whether the company’s overall capital spending is consistent with the bond’s green claims","The bond’s maturity","The rating agency"],["Le coupon","Si les investissements globaux de l’entreprise sont cohérents avec les promesses vertes de l’obligation","La maturité","L’agence de notation"]),a:1,
  w:_("Strategy incoherence is a classic greenwashing pattern: a green label on part of the balance sheet while the rest moves the other way.","L’incohérence stratégique est un schéma classique d’écoblanchiment : une étiquette verte sur une partie du bilan pendant que le reste va dans l’autre sens.")}
 ]},

{id:"c9m3l2",min:10,t:_("Sustainability-linked bonds","Les obligations liées à la durabilité"),
 goals:_(["Explain how an SLB differs from a green bond","Test KPIs and targets for credibility","Calculate the real weight of a coupon step-up"],["Expliquer en quoi une obligation liée à la durabilité diffère d’une obligation verte","Tester la crédibilité des indicateurs et des objectifs","Calculer le vrai poids d’une hausse de coupon"]),
 steps:[
 {k:"vis",v:"deck",h:_("A penalty, not a ring-fence","Une pénalité, pas un cantonnement"),
  slides:[
  {l:"compare",neutral:true,h:_("Two structures","Deux structures"),
   left:{h:_("Green bond","Obligation verte"),items:_(["Money restricted to eligible projects","Allocation and impact reporting"],["Fonds réservés à des projets éligibles","Reporting d’allocation et d’impact"])},
   right:{h:_("Sustainability-linked bond","Obligation liée à la durabilité"),items:_(["No restriction on use of money","Coupon linked to a company-wide target","Coupon steps up if the target is missed"],["Aucune restriction d’usage","Coupon lié à un objectif à l’échelle de l’entreprise","Le coupon augmente si l’objectif est manqué"])}},
  {l:"icons",h:_("Three credibility problems in targets","Trois problèmes de crédibilité des objectifs"),items:[
    {ic:"chart",h:_("Unambitious","Peu ambitieux"),p:_("Slower than the company’s own past trend.","Plus lent que la tendance passée de l’entreprise elle-même.")},
    {ic:"clock",h:_("Convenient baseline","Référence commode"),p:_("An unusually bad base year.","Une année de référence exceptionnellement mauvaise.")},
    {ic:"alert",h:_("Late observation date","Date d’observation tardive"),p:_("Tested a year or two before maturity, so the penalty applies to almost nothing.","Testé un an ou deux avant l’échéance : la pénalité ne porte presque sur rien.")}]}
 ]},
 {k:"num",q:_("A €1bn five-year SLB is tested at the end of year 3. If the target is missed, the coupon rises by 0.25% for the remaining two years. What is the total penalty, in € million?","Une obligation de 1 Md€ à cinq ans est testée fin de troisième année. Si l’objectif est manqué, le coupon augmente de 0,25 % pour les deux années restantes. Quelle est la pénalité totale, en millions d’euros ?"),
  a:5, tol:0, unit:_("€ million","M€"),
  h:_("2 years × 0.25% × €1,000m","2 ans × 0,25 % × 1 000 M€"),
  w:_("€5m. For a company with €10–20bn of revenue, that will not change a capital allocation decision. Credible SLBs use larger step-ups over the full remaining life.","5 M€. Pour une entreprise de 10 à 20 Md€ de chiffre d’affaires, cela ne change aucune décision d’investissement. Les obligations crédibles prévoient des hausses plus fortes sur toute la durée restante.")},
 {k:"spot",q:_("Terms of an SLB from a steel company. Tap the features that weaken it.","Conditions d’une obligation liée à la durabilité d’un sidérurgiste. Touchez les éléments qui l’affaiblissent."),
  sents:_(["The KPI is Scope 1 emissions intensity per tonne of steel, calculated under the GHG Protocol and verified each year.","The baseline year is 2023, when a blast furnace was offline for six months.","The target is 20% below baseline by 2029, slower than the company’s improvement over the last five years.","Observation date: one year before maturity.","Verification is by an independent assurance provider."],
          ["L’indicateur est l’intensité des émissions de scope 1 par tonne d’acier, calculée selon le GHG Protocol et vérifiée chaque année.","L’année de référence est 2023, quand un haut fourneau a été arrêté six mois.","L’objectif est 20 % sous la référence d’ici 2029, plus lent que l’amélioration des cinq dernières années.","Date d’observation : un an avant l’échéance.","La vérification est faite par un prestataire d’assurance indépendant."]),
  a:[1,2,3],
  w:_("The KPI and verification are sound. The baseline, ambition and observation date make the target easy and the penalty small.","L’indicateur et la vérification sont solides. La référence, l’ambition et la date d’observation rendent l’objectif facile et la pénalité faible.")}
 ]},

{id:"c9m3l3",min:9,t:_("Social bonds, transition finance and greenwashing","Obligations sociales, finance de transition et écoblanchiment"),
 goals:_(["Place each sustainable debt instrument","Assess social bond impact claims","Recognise four greenwashing patterns in debt"],["Situer chaque instrument de dette durable","Évaluer les affirmations d’impact des obligations sociales","Reconnaître quatre schémas d’écoblanchiment dans la dette"]),
 steps:[
 {k:"vis",v:"deck",h:_("A family of labels","Une famille d’étiquettes"),
  slides:[
  {l:"bars",h:_("Instruments by type","Les instruments par type"),rows:[
    {lab:_("Green bond","Obligation verte"),v:100,val:_("Proceeds to green projects","Fonds vers des projets verts")},
    {lab:_("Social bond","Obligation sociale"),v:100,val:_("Proceeds to social projects for defined target groups","Fonds vers des projets sociaux pour des publics définis")},
    {lab:_("Sustainability bond","Obligation durable"),v:100,val:_("Both green and social projects","Projets verts et sociaux")},
    {lab:_("Sustainability-linked bond or loan","Obligation ou prêt lié à la durabilité"),v:60,val:_("No use restriction; pricing linked to targets","Pas de restriction d’usage ; prix lié aux objectifs")},
    {lab:_("Transition bond","Obligation de transition"),v:40,val:_("Decarbonisation steps in hard-to-abate sectors; no detailed standard","Étapes de décarbonation dans les secteurs difficiles ; pas de norme détaillée")}]},
  {l:"icons",h:_("Four greenwashing patterns","Quatre schémas d’écoblanchiment"),items:[
    {ic:"tag",h:_("Label inflation","Inflation d’étiquette"),p:_("A strong framework document, little real scrutiny of proceeds.","Un beau document-cadre, peu de contrôle réel des fonds.")},
    {ic:"x",h:_("Strategy incoherence","Incohérence stratégique"),p:_("A green bond alongside new high-carbon spending.","Une obligation verte à côté de nouveaux investissements carbonés.")},
    {ic:"alert",h:_("Transition claim abuse","Abus du mot transition"),p:_("Business-as-usual efficiency sold as transition.","De l’efficacité ordinaire présentée comme une transition.")},
    {ic:"chart",h:_("Impact metric gaming","Manipulation des indicateurs d’impact"),p:_("Optimistic methods and favourable baselines.","Des méthodes optimistes et des références favorables.")}]}
 ]},
 {k:"mcq",q:_("What makes a transition bond credible?","Qu’est-ce qui rend une obligation de transition crédible ?"),
  o:_(["The word “transition” in its name","A science-aligned company transition plan, project-level disclosure and independent verification","A low coupon","A long maturity"],["Le mot « transition » dans son nom","Un plan de transition de l’entreprise aligné sur la science, une publication par projet et une vérification indépendante","Un coupon faible","Une longue maturité"]),a:1,
  w:_("Without those, incremental efficiency gets sold as transformation.","Sans cela, de simples gains d’efficacité sont vendus comme une transformation.")},
 {k:"mcq",q:_("A social bond claims to have “improved healthcare access for 2 million people”. What should Meridian check first?","Une obligation sociale affirme avoir « amélioré l’accès aux soins de 2 millions de personnes ». Que doit vérifier Meridian d’abord ?"),
  o:_(["The issuer’s credit rating","How “improved access” is defined and measured, and how much of the outcome is due to this bond rather than other programmes","The bond’s currency","The number of pages in the report"],["La note de crédit de l’émetteur","Comment « l’accès amélioré » est défini et mesuré, et quelle part du résultat revient à cette obligation plutôt qu’à d’autres programmes","La devise","Le nombre de pages du rapport"]),a:1,
  w:_("Social impact deserves the same rigour as environmental impact: definition, method and attribution.","L’impact social mérite la même rigueur que l’impact environnemental : définition, méthode et attribution.")}
 ]}
],
quiz:[
 {q:_("What are the four core components of the Green Bond Principles?","Quelles sont les quatre composantes des Green Bond Principles ?"),o:_(["Use of proceeds, project selection, management of proceeds, reporting","Rating, pricing, listing, reporting","Use of proceeds, coupon, maturity, review","Impact, return, risk, review"],["Utilisation des fonds, sélection des projets, gestion des fonds, reporting","Notation, prix, cotation, reporting","Utilisation des fonds, coupon, maturité, revue","Impact, rendement, risque, revue"]),a:0,w:_("External review is a key recommendation, not a component.","La revue externe est une recommandation clé, pas une composante.")},
 {q:_("What is the structural difference between an SLB and a green bond?","Quelle est la différence structurelle entre une obligation liée à la durabilité et une obligation verte ?"),o:_(["SLBs are shorter","SLBs do not restrict use of proceeds; their coupon depends on company-wide targets","Green bonds have no reporting","No difference"],["Les premières sont plus courtes","Elles ne restreignent pas l’usage des fonds ; leur coupon dépend d’objectifs d’entreprise","Les obligations vertes n’ont pas de reporting","Aucune différence"]),a:1,w:_("Penalty-based, not ring-fenced.","Fondée sur une pénalité, pas sur un cantonnement.")},
 {q:_("Why is a 0.25% step-up from year 3 of a five-year bond weak?","Pourquoi une hausse de 0,25 % à partir de la troisième année d’une obligation à cinq ans est-elle faible ?"),o:_(["It is illegal","The total penalty is small relative to the issuer’s size","It is too large","It applies forever"],["Elle est illégale","La pénalité totale est faible au regard de la taille de l’émetteur","Elle est trop forte","Elle s’applique à vie"]),a:1,w:_("€5m on €1bn.","5 M€ sur 1 Md€.")},
 {q:_("When is a transition bond appropriate?","Quand une obligation de transition est-elle appropriée ?"),o:_(["For any company","For credible decarbonisation steps in hard-to-abate sectors","For social housing","For tobacco"],["Pour toute entreprise","Pour des étapes crédibles de décarbonation dans les secteurs difficiles","Pour le logement social","Pour le tabac"]),a:1,w:_("Steel, cement, shipping, aviation.","Acier, ciment, transport maritime, aviation.")},
 {q:_("What does a second-party opinion not do?","Que ne fait pas une seconde opinion ?"),o:_(["Assess alignment with the principles","Verify how proceeds were actually spent","Review the framework","Comment on eligibility"],["Évaluer l’alignement avec les principes","Vérifier l’utilisation réelle des fonds","Examiner le cadre","Se prononcer sur l’éligibilité"]),a:1,w:_("Post-issuance verification is a separate step.","La vérification après émission est une étape distincte.")}
]};
})();
