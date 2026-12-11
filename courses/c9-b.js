/* Course 9 — Modules 4–5 */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C9M = window.C9M || [];

M[3] = {id:"c9m4", t:_("Fund disclosure rules: SFDR and UK SDR","Les règles de publication des fonds : SFDR et SDR britannique"),
lessons:[
{id:"c9m4l1",min:11,t:_("SFDR today, and the reform under way","Le SFDR aujourd’hui, et la réforme en cours"),
 goals:_(["Tell Article 6, 8 and 9 funds apart","Apply the three conditions of a sustainable investment","Know where SFDR 2.0 and the UK labels stand"],["Distinguer les fonds article 6, 8 et 9","Appliquer les trois conditions d’un investissement durable","Savoir où en sont le SFDR 2.0 et les labels britanniques"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three classifications","Trois classifications"),
  slides:[
  {l:"compare",neutral:true,h:_("Article 8 and Article 9","Article 8 et article 9"),
   left:{h:_("Article 8","Article 8"),items:_(["Promotes environmental or social characteristics","Financial return remains the main objective","Discloses how characteristics are met and any share of sustainable investment"],["Promeut des caractéristiques environnementales ou sociales","Le rendement financier reste l’objectif principal","Publie comment les caractéristiques sont respectées et la part éventuelle d’investissements durables"])},
   right:{h:_("Article 9","Article 9"),items:_(["Sustainable investment is the objective","Essentially all holdings must qualify","Discloses how the objective is reached and how harm is avoided"],["L’investissement durable est l’objectif","La quasi-totalité des lignes doit être éligible","Publie comment l’objectif est atteint et comment le préjudice est évité"])}},
  {l:"flow",h:_("A sustainable investment under Article 2(17)","Un investissement durable selon l’article 2(17)"),steps:[
    {h:_("Contribution","Contribution"),p:_("It contributes to an environmental or social objective.","Il contribue à un objectif environnemental ou social.")},
    {h:_("Do no significant harm","Ne pas causer de préjudice important"),p:_("It does not significantly harm any other objective, usually tested with the principal adverse impact indicators.","Il ne nuit pas de façon importante aux autres objectifs, en général testé avec les indicateurs d’incidences négatives.")},
    {h:_("Good governance","Bonne gouvernance"),p:_("The investee follows good governance practices.","L’entreprise investie applique de bonnes pratiques de gouvernance.")}]},
  {l:"timeline",h:_("What is changing","Ce qui change"),ev:[
    {d:"2022–23",t:_("Hundreds of funds are moved from Article 9 to 8, or 8 to 6, as documentation rules bite.","Des centaines de fonds passent de l’article 9 à 8, ou de 8 à 6, sous l’effet des exigences de documentation.")},
    {d:"2024–25",t:_("ESMA fund naming guidelines apply: names with ESG or sustainability terms need at least 80% of investments meeting the stated characteristics, plus benchmark-based exclusions.","Les lignes directrices de l’AEMF sur les noms de fonds s’appliquent : un nom ESG ou durable exige au moins 80 % d’investissements conformes, plus des exclusions fondées sur des indices de référence.")},
    {d:"Nov 2025",t:_("The Commission proposes SFDR 2.0: three voluntary categories, Sustainable, Transition and ESG Basics, each with a 70% threshold.","La Commission propose le SFDR 2.0 : trois catégories volontaires, Durable, Transition et ESG de base, chacune avec un seuil de 70 %.")},
    {d:"Late 2026",t:_("Council and Parliament positions are agreed and negotiations are under way. The new regime is unlikely to apply before 2029; the current rules apply until then.","Les positions du Conseil et du Parlement sont arrêtées et les négociations sont en cours. Le nouveau régime ne devrait pas s’appliquer avant 2029 ; les règles actuelles s’appliquent d’ici là.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Meridian’s position","La situation de Meridian"),meta:_("UK manager, distributing in the EU","Gérant britannique, distribuant dans l’UE"),
   facts:_(["SFDR applies to products distributed to EU investors, whatever the manager’s home country","In the UK, the FCA’s Sustainability Disclosure Requirements add an anti-greenwashing rule and four optional fund labels","Existing strategies are Article 6: no ESG claim","The new European equity fund is designed as Article 8"],["Le SFDR s’applique aux produits distribués à des investisseurs européens, quel que soit le pays du gérant","Au Royaume-Uni, les exigences de la FCA sur la publication de durabilité ajoutent une règle anti-écoblanchiment et quatre labels facultatifs","Les stratégies existantes sont article 6 : aucune promesse ESG","Le nouveau fonds d’actions européennes est conçu comme article 8"]),
   lesson:_("Design the fund so that its evidence would hold under today’s rules and fit the likely new categories, not only the label it launches with.","Concevoir le fonds pour que ses preuves tiennent sous les règles actuelles et s’accordent aux nouvelles catégories probables, pas seulement au label du lancement.")}
 ]},
 {k:"sort",q:_("Article 6, 8 or 9?","Article 6, 8 ou 9 ?"),cats:_(["Article 6","Article 8","Article 9"],["Article 6","Article 8","Article 9"]),
  items:[[_("A global equity fund with no ESG process and no ESG claim","Un fonds d’actions mondiales sans processus ni promesse ESG"),0],[_("A fund that integrates ESG, excludes coal and engages, with financial return as its aim","Un fonds qui intègre l’ESG, exclut le charbon et dialogue, avec le rendement financier pour but"),1],[_("A fund whose objective is to finance renewable energy, with every holding assessed as sustainable","Un fonds dont l’objectif est de financer les énergies renouvelables, chaque ligne étant évaluée comme durable"),2],[_("Meridian’s new European equity fund","Le nouveau fonds d’actions européennes de Meridian"),1]],
  w:_("Classify by what the portfolio can prove, not by ambition. That was the lesson of the 2022–23 downgrades.","Classer selon ce que le portefeuille peut prouver, pas selon l’ambition. C’est la leçon des déclassements de 2022-2023.")},
 {k:"multi",q:_("Which conditions must an investment meet to be a sustainable investment under Article 2(17)? Select all that apply.","Quelles conditions un investissement doit-il remplir pour être durable selon l’article 2(17) ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Contribute to an environmental or social objective","Do no significant harm to other objectives","Follow good governance practices","Be aligned with the EU Taxonomy","Have an ESG rating of A or above"],["Contribuer à un objectif environnemental ou social","Ne pas causer de préjudice important aux autres objectifs","Appliquer de bonnes pratiques de gouvernance","Être aligné sur la taxonomie européenne","Avoir une note ESG de A ou plus"]),a:[0,1,2],
  w:_("Taxonomy alignment is one way to show contribution but is not required. Ratings play no formal role.","L’alignement sur la taxonomie est une façon de démontrer la contribution, mais n’est pas obligatoire. Les notations n’ont aucun rôle formel.")}
 ]},

{id:"c9m4l2",min:10,t:_("Principal adverse impacts","Les principales incidences négatives"),
 goals:_(["Say who must publish a PAI statement","Know the mandatory indicators","Handle data gaps honestly"],["Dire qui doit publier une déclaration d’incidences négatives","Connaître les indicateurs obligatoires","Traiter honnêtement les lacunes de données"]),
 steps:[
 {k:"vis",v:"deck",h:_("What the portfolio does to the world","Ce que le portefeuille fait au monde"),
  slides:[
  {l:"compare",neutral:true,h:_("Who publishes","Qui publie"),
   left:{h:_("Mandatory","Obligatoire"),items:_(["Financial market participants with more than 500 employees","Entity level, across all investments","On the website by 30 June each year"],["Les acteurs des marchés financiers de plus de 500 salariés","Au niveau de l’entité, sur tous les investissements","Sur le site internet au 30 juin de chaque année"])},
   right:{h:_("Below 500","Moins de 500"),items:_(["Publish, or explain why not","Meridian, with about 120 staff, chooses to publish, in line with its PRI commitment"],["Publier, ou expliquer pourquoi pas","Meridian, avec environ 120 personnes, choisit de publier, en cohérence avec son engagement PRI"])}},
  {l:"icons",h:_("The 18 mandatory indicators","Les 18 indicateurs obligatoires"),items:[
    {ic:"factory",h:_("Climate and environment (9)","Climat et environnement (9)"),p:_("GHG emissions, carbon footprint, intensity, fossil fuel exposure, non-renewable energy, energy intensity, biodiversity, water emissions, hazardous waste.","Émissions de GES, empreinte carbone, intensité, exposition aux fossiles, énergie non renouvelable, intensité énergétique, biodiversité, rejets dans l’eau, déchets dangereux.")},
    {ic:"eye",h:_("Social and governance (5)","Social et gouvernance (5)"),p:_("Global Compact and OECD violations, lack of monitoring, gender pay gap, board gender diversity, controversial weapons.","Violations du Pacte mondial et des principes de l’OCDE, absence de suivi, écart salarial, mixité du conseil, armes controversées.")},
    {ic:"globe",h:_("Sovereigns (2) and real estate (2)","Souverains (2) et immobilier (2)"),p:_("GHG intensity and social violations for countries; fossil fuel and energy efficiency exposure for property.","Intensité GES et violations sociales pour les pays ; exposition aux fossiles et efficacité énergétique pour l’immobilier.")}]},
  {l:"bars",h:_("Five data problems","Cinq problèmes de données"),rows:[
    {lab:_("Scope 3 missing for small caps","Scope 3 manquant pour les petites valeurs"),v:85,val:_("GHG indicator understated","Indicateur GES sous-estimé")},
    {lab:_("Non-EU companies","Entreprises hors UE"),v:70,val:_("Structured data often unavailable","Données structurées souvent indisponibles")},
    {lab:_("Sovereigns","Souverains"),v:60,val:_("Proxies from IEA and World Bank","Approximations de l’AIE et de la Banque mondiale")},
    {lab:_("Estimates","Estimations"),v:75,val:_("Disclose coverage next to each figure","Publier la couverture à côté de chaque chiffre")},
    {lab:_("Data age","Ancienneté des données"),v:50,val:_("Company data 6–18 months behind","Données d’entreprises en retard de 6 à 18 mois")}]}
 ]},
 {k:"num",q:_("A portfolio holds three companies: 50% in one with 120 tCO₂e per €m revenue, 30% in one with 40, and 20% in one with 300. What is the weighted average carbon intensity?","Un portefeuille détient trois entreprises : 50 % dans une à 120 tCO₂e par M€ de chiffre d’affaires, 30 % dans une à 40, et 20 % dans une à 300. Quelle est l’intensité carbone moyenne pondérée ?"),
  a:132, tol:1, unit:_("tCO₂e per €m","tCO₂e par M€"),
  h:_("0.5×120 + 0.3×40 + 0.2×300","0,5×120 + 0,3×40 + 0,2×300"),
  w:_("132. The 20% holding drives almost half the result, which is why engagement priorities often start with the few highest emitters.","132. La ligne de 20 % pèse presque la moitié du résultat : c’est pourquoi les priorités de dialogue commencent souvent par les quelques plus gros émetteurs.")},
 {k:"mcq",q:_("Meridian’s Scope 3 data covers only part of its holdings. How should its PAI statement handle this?","Les données de scope 3 de Meridian ne couvrent qu’une partie de ses lignes. Comment sa déclaration doit-elle le traiter ?"),
  o:_(["Leave Scope 3 out of the statement without comment","Report the figure with its coverage, explain the limit and the improvement plan","Fill the gaps with sector averages without saying so","Delay the statement until data coverage reaches 100% of holdings"],["Omettre le scope 3 de la déclaration sans commentaire","Publier le chiffre avec sa couverture, expliquer la limite et le plan d’amélioration","Combler les trous par des moyennes sectorielles sans le dire","Reporter la déclaration jusqu’à 100 % de couverture"]),a:1,
  w:_("Coverage and estimation must be visible. A precise-looking number built on estimates is itself a greenwashing risk.","La couverture et les estimations doivent être visibles. Un chiffre d’apparence précise bâti sur des estimations est en soi un risque d’écoblanchiment.")}
 ]},

{id:"c9m4l3",min:9,t:_("Greenwashing risk in funds","Le risque d’écoblanchiment dans les fonds"),
 goals:_(["Know the regulators’ definition of greenwashing","Learn from the Article 9 downgrade wave","Apply the naming rules to Meridian’s fund"],["Connaître la définition de l’écoblanchiment par les régulateurs","Tirer les leçons de la vague de déclassements des fonds article 9","Appliquer les règles de dénomination au fonds de Meridian"]),
 steps:[
 {k:"vis",v:"deck",h:_("Unintentional is still greenwashing","Involontaire, c’est encore de l’écoblanchiment"),
  slides:[
  {l:"big",kick:_("The definition","La définition"),big:_("Greenwashing is a sustainability claim that does not clearly and fairly reflect the underlying profile of a firm or product.","L’écoblanchiment est une affirmation de durabilité qui ne reflète pas clairement et loyalement le profil réel d’une entreprise ou d’un produit."),sub:_("European supervisors, 2023. Intent does not matter. The UK anti-greenwashing rule, in force since May 2024, follows the same logic.","Autorités européennes de supervision, 2023. L’intention ne compte pas. La règle anti-écoblanchiment britannique, en vigueur depuis mai 2024, suit la même logique.")},
  {l:"icons",h:_("Four disciplines for Meridian","Quatre disciplines pour Meridian"),items:[
    {ic:"doc",h:_("Classify on evidence","Classer sur preuves"),p:_("Documented characteristics, harm tests and governance checks for each holding.","Caractéristiques, tests de préjudice et contrôles de gouvernance documentés pour chaque ligne.")},
    {ic:"eye",h:_("Review marketing","Relire le marketing"),p:_("“ESG-integrated” is not “sustainable” unless the naming thresholds are met.","« Intégrant l’ESG » n’est pas « durable » si les seuils de dénomination ne sont pas atteints.")},
    {ic:"clock",h:_("Review every year","Revoir chaque année"),p:_("Portfolio, data and guidance all change.","Le portefeuille, les données et les lignes directrices évoluent.")},
    {ic:"alert",h:_("Escalate","Remonter"),p:_("New guidance triggers reassessment and, if needed, investor communication.","Toute nouvelle ligne directrice déclenche une réévaluation et, si besoin, une communication aux investisseurs.")}]}
 ]},
 {k:"spot",q:_("Draft marketing for Meridian’s Article 8 fund. Tap the claims that create greenwashing risk.","Projet de marketing du fonds article 8 de Meridian. Touchez les affirmations qui créent un risque d’écoblanchiment."),
  sents:_(["The fund integrates ESG risks into every investment decision.","A sustainable fund that protects the planet.","Companies with more than 25% of revenue from thermal coal are excluded.","Investing here helps cut global emissions.","We engage with our ten largest holdings and publish our voting record."],
          ["Le fonds intègre les risques ESG dans chaque décision d’investissement.","Un fonds durable qui protège la planète.","Les entreprises tirant plus de 25 % de leur chiffre d’affaires du charbon thermique sont exclues.","Investir ici aide à réduire les émissions mondiales.","Nous dialoguons avec nos dix premières lignes et publions nos votes."]),
  a:[1,3],
  w:_("“Sustainable” triggers naming thresholds the fund does not meet, and an impact claim on global emissions cannot be substantiated for a listed equity fund.","« Durable » déclenche des seuils de dénomination que le fonds n’atteint pas, et une promesse d’impact sur les émissions mondiales est indémontrable pour un fonds d’actions cotées.")},
 {k:"mcq",q:_("Why did hundreds of funds move from Article 9 to Article 8 in 2022–23?","Pourquoi des centaines de fonds sont-ils passés de l’article 9 à l’article 8 en 2022-2023 ?"),
  o:_(["Their investors asked for the change in writing","They could not show almost all holdings met the sustainable investment test","Article 9 was abolished by the 2022 delegated rules","To lower fees and make the funds cheaper to run and distribute"],["Leurs investisseurs l’ont demandé par écrit","Ils ne pouvaient pas prouver que presque toutes les lignes passaient le test durable","L’article 9 a été supprimé par les règles déléguées de 2022","Pour baisser les frais et réduire les coûts de gestion"]),a:1,
  w:_("Build the documentation first, then choose the classification it supports.","Construire d’abord la documentation, puis choisir la classification qu’elle permet.")}
 ]}
],
quiz:[
 {q:_("To whom does SFDR apply?","À qui s’applique le SFDR ?"),o:_(["Only to firms based in the European Union","Financial market participants selling to EU investors","Only to banks and their lending activities","Only to occupational pension funds"],["Seulement aux sociétés établies dans l’Union européenne","Aux acteurs financiers qui vendent des produits à des investisseurs européens","Seulement aux banques et à leurs activités de crédit","Seulement aux fonds de pension professionnels"]),a:1,w:_("Distribution, not domicile, is the trigger.","C’est la distribution, pas le siège, qui déclenche.")},
 {q:_("What separates Article 8 from Article 9?","Qu’est-ce qui sépare l’article 8 de l’article 9 ?"),o:_(["The level of management and performance fees","Art. 8 promotes E/S characteristics; Art. 9 has a sustainable aim","The size of assets under management in the fund","The country where the fund is domiciled and sold"],["Le niveau des frais de gestion et de performance","Art. 8 : promotion de caractéristiques ; art. 9 : objectif durable","La taille des encours gérés par le fonds","Le pays de domiciliation du fonds"]),a:1,w:_("Characteristic versus objective.","Caractéristique contre objectif.")},
 {q:_("What are the three Article 2(17) conditions?","Quelles sont les trois conditions de l’article 2(17) ?"),o:_(["Contribution, no significant harm, good governance","Rating, return, risk and its monitoring","Taxonomy, label, external assurance","Size, sector, country of the issuer"],["Contribution, absence de préjudice important, bonne gouvernance","Contribution, absence de préjudice notable, bonne gouvernance","Taxonomie, label, assurance externe","Taille, secteur, pays de l’émetteur"]),a:0,w:_("Taxonomy alignment is optional.","L’alignement taxonomique est facultatif.")},
 {q:_("Who must publish a PAI statement?","Qui doit publier une déclaration d’incidences négatives ?"),o:_(["Every financial firm, whatever its size","Participants over 500 employees; others publish or explain","Only Article 9 funds and their managers","Nobody: the statement is fully voluntary"],["Toute entreprise financière, quelle que soit sa taille","Les acteurs de plus de 500 salariés ; les autres publient ou expliquent","Seulement les fonds article 9 et leurs gérants","Personne : la déclaration est volontaire"]),a:1,w:_("Entity level, by 30 June.","Au niveau de l’entité, au 30 juin.")},
 {q:_("Where does SFDR 2.0 stand at the end of 2026?","Où en est le SFDR 2.0 fin 2026 ?"),o:_(["In force since January 2026","Under negotiation by Parliament and Council; unlikely to apply before 2029","Abandoned by the Commission in favour of national labels","In force only in the United Kingdom under its own rules"],["En vigueur depuis janvier 2026","En négociation entre Parlement et Conseil ; peu probable avant 2029","Abandonné par la Commission au profit des labels nationaux","En vigueur seulement au Royaume-Uni selon ses propres règles"]),a:1,w:_("Current SFDR rules apply until then.","Les règles actuelles du SFDR s’appliquent d’ici là.")}
]};

M[4] = {id:"c9m5", t:_("Ownership, impact and portfolio carbon","Actionnariat, impact et carbone du portefeuille"),
lessons:[
{id:"c9m5l1",min:10,t:_("Engagement and voting","Dialogue et vote"),
 goals:_(["Weigh engagement against divestment","Climb the escalation ladder","Use collaborative engagement wisely"],["Peser le dialogue face au désinvestissement","Gravir l’échelle d’escalade","Utiliser à bon escient le dialogue collectif"]),
 steps:[
 {k:"vis",v:"deck",h:_("Ownership as a tool","L’actionnariat comme outil"),
  slides:[
  {l:"compare",neutral:true,h:_("Engage or divest?","Dialoguer ou désinvestir ?"),
   left:{h:_("Engagement","Dialogue"),items:_(["Research by Dimson, Karakaş and Li found positive abnormal returns after successful engagements","Long-term holders have most leverage","Keeps a voice at the table"],["Les travaux de Dimson, Karakaş et Li ont trouvé des rendements anormaux positifs après des dialogues réussis","Les détenteurs de long terme ont le plus de poids","Garde une voix à la table"])},
   right:{h:_("Divestment","Désinvestissement"),items:_(["A market signal","Removes the exposure","Best used as the last rung, explained to the company"],["Un signal de marché","Supprime l’exposition","À utiliser comme dernier échelon, expliqué à l’entreprise"])}},
  {l:"timeline",h:_("The escalation ladder","L’échelle d’escalade"),ev:[
    {d:"1",t:_("Private letters and meetings. Most issues are resolved here.","Lettres et rencontres privées. La plupart des sujets se règlent ici.")},
    {d:"2",t:_("Escalate to the chair; make expectations public; signal voting consequences.","Remonter au président ; rendre les attentes publiques ; annoncer les conséquences de vote.")},
    {d:"3",t:_("Vote against directors or pay; support credible shareholder resolutions.","Voter contre des administrateurs ou la rémunération ; soutenir des résolutions crédibles.")},
    {d:"4",t:_("Co-file a resolution.","Co-déposer une résolution.")},
    {d:"5",t:_("Divest, and say why.","Désinvestir, et dire pourquoi.")}]},
  {l:"big",kick:_("Collaborative engagement","Le dialogue collectif"),big:_("One investor owning 0.5% is a voice. A coalition owning 30% of the register is a different conversation.","Un investisseur détenant 0,5 % est une voix. Une coalition détenant 30 % du capital, c’est une autre conversation."),sub:_("Climate Action 100+, IIGCC and the PRI platform pool investors. Some large US managers left climate coalitions in 2024–25, so coalitions now rely more on European and Asian asset owners.","Climate Action 100+, l’IIGCC et la plateforme des PRI rassemblent les investisseurs. Certains grands gérants américains ont quitté les coalitions climat en 2024-2025, qui s’appuient désormais davantage sur des investisseurs européens et asiatiques.")}
 ]},
 {k:"order",q:_("Put Meridian’s escalation steps in order.","Remettez dans l’ordre les étapes d’escalade de Meridian."),
  items:_(["Private letter and meeting","Escalate to the chair and publish expectations","Vote against the chair at the AGM","Co-file a shareholder resolution","Divest and explain the decision"],["Lettre et rencontre privées","Remonter au président et publier les attentes","Voter contre le président en assemblée","Co-déposer une résolution","Désinvestir et expliquer la décision"]),
  w:_("Each rung raises the cost of ignoring the investor. Skipping straight to divestment gives up the influence the earlier rungs provide.","Chaque échelon augmente le coût d’ignorer l’investisseur. Passer directement au désinvestissement renonce à l’influence des échelons précédents.")},
 {k:"mcq",q:_("What makes a proxy voting policy credible?","Qu’est-ce qui rend une politique de vote crédible ?"),
  o:_(["Following proxy adviser recommendations on every vote","A published policy with specific ESG standards, applied consistently, reported yearly","Voting with management by default unless there is a scandal","Abstaining on all ESG resolutions to stay neutral"],["Suivre les recommandations des agences de vote à chaque scrutin","Une politique publiée aux critères ESG précis, appliquée avec constance et rendue publique chaque année","Voter avec la direction par défaut, sauf en cas de scandale avéré dans l’entreprise","S’abstenir sur toutes les résolutions ESG pour rester neutre"]),a:1,
  w:_("Director elections are the strongest routine lever. A policy that never results in a vote against has no teeth.","L’élection des administrateurs est le levier ordinaire le plus fort. Une politique qui n’aboutit jamais à un vote contre n’a pas de poids.")}
 ]},

{id:"c9m5l2",min:10,t:_("Impact investing","L’investissement à impact"),
 goals:_(["Apply the three pillars of impact investing","Build a theory of change","Measure with IRIS+ and the IFC principles"],["Appliquer les trois piliers de l’investissement à impact","Construire une théorie du changement","Mesurer avec IRIS+ et les principes de l’IFC"]),
 steps:[
 {k:"vis",v:"deck",h:_("Intention, additionality, measurement","Intention, additionnalité, mesure"),
  slides:[
  {l:"icons",h:_("Three pillars","Trois piliers"),items:[
    {ic:"target",h:_("Intentionality","Intentionnalité"),p:_("Impact is an explicit objective, written into the mandate before investing.","L’impact est un objectif explicite, inscrit au mandat avant d’investir.")},
    {ic:"coin",h:_("Additionality","Additionnalité"),p:_("The capital or support would not otherwise be there. Low for listed equity, high for project debt in underserved markets.","Le capital ou le soutien n’existerait pas autrement. Faible en actions cotées, forte en dette de projet sur des marchés mal financés.")},
    {ic:"chart",h:_("Measurement","Mesure"),p:_("Outcomes defined first, measured during, reported against targets.","Des résultats définis d’abord, mesurés pendant, publiés face aux objectifs.")}]},
  {l:"flow",h:_("Theory of change","Théorie du changement"),steps:[
    {h:_("Inputs","Ressources"),p:_("Capital, expertise, networks.","Capital, expertise, réseaux.")},
    {h:_("Activities","Activités"),p:_("What the investee does with them.","Ce qu’en fait l’entreprise financée.")},
    {h:_("Outputs","Réalisations"),p:_("MW installed, homes built.","MW installés, logements construits.")},
    {h:_("Outcomes","Résultats"),p:_("Households with clean power, families housed affordably.","Des foyers avec une électricité propre, des familles logées à prix abordable.")},
    {h:_("Impact","Impact"),p:_("The part due to this investment, against what would have happened anyway.","La part due à cet investissement, par rapport à ce qui serait arrivé de toute façon.")}]}
 ]},
 {k:"sort",q:_("Output, outcome or impact?","Réalisation, résultat ou impact ?"),cats:_(["Output","Outcome","Impact"],["Réalisation","Résultat","Impact"]),
  items:[[_("40 MW of solar capacity installed","40 MW de capacité solaire installés"),0],[_("12,000 households now on clean electricity","12 000 foyers désormais alimentés en électricité propre"),1],[_("Emissions avoided that would not have been without this financing","Des émissions évitées qui ne l’auraient pas été sans ce financement"),2],[_("300 affordable homes completed","300 logements abordables achevés"),0],[_("Rent burden of tenants falls below 30% of income","La part du loyer dans le revenu des locataires passe sous 30 %"),1]],
  w:_("Outputs are easy to count, outcomes harder, and impact, net of what would have happened anyway, hardest of all.","Les réalisations se comptent facilement, les résultats moins, et l’impact, net de ce qui serait arrivé de toute façon, encore moins.")},
 {k:"mcq",q:_("Meridian wants to market its listed equity fund as an impact fund. What is the problem?","Meridian veut présenter son fonds d’actions cotées comme un fonds à impact. Quel est le problème ?"),
  o:_(["None, provided the holdings have high ESG scores","Buying listed shares rarely adds capital, so impact claims are limited to engagement","Impact funds are legally barred from holding listed equities","The fees are too low to fund impact measurement"],["Aucun, si les lignes ont de bonnes notes ESG","Acheter des actions cotées apporte rarement du capital : l’impact se limite au dialogue","Les fonds à impact n’ont pas le droit de détenir des actions cotées","Les frais sont trop bas pour financer la mesure d’impact"]),a:1,
  w:_("Its infrastructure debt, which finances new assets directly, is where Meridian can credibly claim impact.","C’est sa dette d’infrastructure, qui finance directement de nouveaux actifs, qui permet à Meridian de revendiquer un impact crédible.")}
 ]},

{id:"c9m5l3",min:10,t:_("Measuring portfolio carbon","Mesurer le carbone du portefeuille"),
 goals:_(["Tell financed emissions, WACI and temperature alignment apart","Apply the PCAF method and its data quality scores","Know the main net-zero frameworks for investors"],["Distinguer émissions financées, intensité moyenne pondérée et alignement de température","Appliquer la méthode PCAF et ses scores de qualité","Connaître les principaux cadres de neutralité pour les investisseurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three metrics, three questions","Trois indicateurs, trois questions"),
  slides:[
  {l:"icons",h:_("Portfolio carbon metrics","Les indicateurs carbone d’un portefeuille"),items:[
    {ic:"factory",h:_("Financed emissions","Émissions financées"),p:_("Your share of each company’s emissions: amount invested ÷ enterprise value including cash × emissions. Grows with portfolio size.","Votre part des émissions de chaque entreprise : montant investi ÷ valeur d’entreprise trésorerie incluse × émissions. Augmente avec la taille du portefeuille.")},
    {ic:"chart",h:_("WACI","Intensité moyenne pondérée"),p:_("Portfolio-weighted tCO₂e per € million of revenue. Comparable across portfolio sizes.","Les tCO₂e par million d’euros de chiffre d’affaires, pondérées par le portefeuille. Comparable quelle que soit la taille.")},
    {ic:"globe",h:_("Temperature alignment","Alignement de température"),p:_("An implied warming figure in °C. Easy to communicate, sensitive to method.","Un réchauffement implicite en °C. Facile à communiquer, sensible à la méthode.")}]},
  {l:"bars",h:_("PCAF data quality scores","Les scores de qualité de données PCAF"),rows:[
    {lab:_("Score 1","Score 1"),v:100,val:_("Verified, reported emissions","Émissions publiées et vérifiées")},
    {lab:_("Score 2","Score 2"),v:80,val:_("Reported, unverified","Publiées, non vérifiées")},
    {lab:_("Score 3","Score 3"),v:60,val:_("Estimated from physical activity data","Estimées à partir de données d’activité physique")},
    {lab:_("Score 4","Score 4"),v:40,val:_("Estimated from revenue and sector factors","Estimées à partir du chiffre d’affaires et de facteurs sectoriels")},
    {lab:_("Score 5","Score 5"),v:20,val:_("Estimated from asset values and sector averages","Estimées à partir de la valeur des actifs et de moyennes sectorielles")}],
   note:_("Disclose the weighted score next to the financed emissions figure. A total built mostly on scores 4 and 5 is highly uncertain.","Publier le score pondéré à côté des émissions financées. Un total construit surtout sur les scores 4 et 5 est très incertain.")}
 ]},
 {k:"num",q:_("Meridian holds €50m of a company with an enterprise value including cash of €2bn and Scope 1 and 2 emissions of 400,000 tCO₂e. What are Meridian’s financed emissions, in tCO₂e?","Meridian détient 50 M€ d’une entreprise dont la valeur d’entreprise trésorerie incluse est de 2 Md€ et les émissions de scopes 1 et 2 de 400 000 tCO₂e. Quelles sont les émissions financées de Meridian, en tCO₂e ?"),
  a:10000, tol:0, unit:_("tCO₂e","tCO₂e"),
  h:_("(50 ÷ 2,000) × 400,000","(50 ÷ 2 000) × 400 000"),
  w:_("10,000 tCO₂e: a 2.5% share of the company’s emissions.","10 000 tCO₂e : une part de 2,5 % des émissions de l’entreprise.")},
 {k:"match",q:_("Match each framework or tool to what it does.","Associez chaque cadre ou outil à ce qu’il fait."),
  pairs:_([["PCAF","Standard method for calculating financed emissions"],["SBTi for financial institutions","Independent validation of science-based portfolio targets"],["Net Zero Investment Framework (IIGCC)","Guidance on aligning portfolios: finance the transition, avoid lock-in, engage"],["IRIS+","Catalogue of impact metrics"]],[["PCAF","Méthode de référence pour calculer les émissions financées"],["SBTi pour les institutions financières","Validation indépendante d’objectifs de portefeuille fondés sur la science"],["Net Zero Investment Framework (IIGCC)","Un guide pour aligner les portefeuilles : financer la transition, éviter les verrouillages, dialoguer"],["IRIS+","Catalogue d’indicateurs d’impact"]]),
  w:_("Measurement, target validation, alignment practice and impact metrics are four different jobs. Mixing them up is a common source of confused claims.","Mesure, validation d’objectifs, pratique d’alignement et indicateurs d’impact sont quatre tâches différentes. Les confondre est une source fréquente d’affirmations confuses.")}
 ]}
],
quiz:[
 {q:_("When is divestment best used?","Quand le désinvestissement est-il le plus utile ?"),o:_(["First, to send a strong signal","As the last rung, after engagement, explained","Never, since it ends all influence","Only for bond holdings at maturity"],["En premier, pour envoyer un signal fort","En dernier recours, après le dialogue, et expliqué","Jamais, car cela met fin à toute influence","Seulement pour les obligations à échéance"]),a:1,w:_("Engagement keeps the voice.","Le dialogue garde la voix.")},
 {q:_("What are the three pillars of impact investing?","Quels sont les trois piliers de l’investissement à impact ?"),o:_(["Return, risk, liquidity","Intentionality, additionality, measurement","Exclusion, integration, voting","Size, sector, region"],["Rendement, risque, liquidité","Intentionnalité, additionnalité, mesure","Exclusion, intégration, vote","Taille, secteur, région"]),a:1,w:_("Listed equity usually lacks additionality.","Les actions cotées manquent en général d’additionnalité.")},
 {q:_("What does WACI measure?","Que mesure l’intensité moyenne pondérée ?"),o:_(["Total emissions of the portfolio","Portfolio-weighted carbon intensity per unit of sales","The portfolio’s implied temperature","The fund’s fees per tonne of CO₂ emitted"],["Les émissions totales du portefeuille","L’intensité carbone par unité de CA, pondérée par le portefeuille","La température implicite du portefeuille","Les frais du fonds rapportés à chaque tonne de CO₂ émise"]),a:1,w:_("Comparable across portfolio sizes.","Comparable quelle que soit la taille.")},
 {q:_("What must accompany a PCAF financed emissions figure?","Que doit accompagner un chiffre d’émissions financées PCAF ?"),o:_(["The PCAF logo","The data quality score","A reduction target","An ESG rating"],["Le logo du PCAF","Le score de qualité des données","Un objectif de réduction","Une notation ESG"]),a:1,w:_("Scores run from 1 (verified) to 5 (proxy).","Les scores vont de 1 (vérifié) à 5 (approximation).")},
 {q:_("Where can Meridian credibly claim impact?","Où Meridian peut-elle revendiquer un impact crédible ?"),o:_(["Its listed equity fund with high scores","Its infrastructure debt, which directly finances new assets","Its exclusion list for controversial sectors","Its website and annual impact brochure"],["Son fonds d’actions cotées bien noté","Sa dette d’infrastructure, qui finance directement de nouveaux actifs","Sa liste d’exclusions pour les secteurs controversés","Son site internet et sa brochure d’impact annuelle"]),a:1,w:_("Additionality is highest there.","C’est là que l’additionnalité est la plus forte.")}
]};
})();
