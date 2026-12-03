/* Greenwashing pilot: visual teaching replaces text cards (modules 1–2) */
(function(){
const _=(en,fr)=>({en,fr});
const V = {
gw11:[
 [{k:"vis",v:"mind",h:_("The legal test for greenwashing","Le critère juridique de l’écoblanchiment"),
   intro:_("Consumer law (in the EU the Unfair Commercial Practices Directive, in Morocco Law 31-08) asks one question: is the claim likely to mislead? A claim can be true word for word and still fail. Four ideas decide it.","Le droit de la consommation (dans l’UE la directive sur les pratiques commerciales déloyales, au Maroc la loi 31-08) pose une question : l’allégation est-elle susceptible de tromper ? Elle peut être vraie mot pour mot et échouer quand même. Quatre notions décident."),
   center:_("Is the claim misleading?","L’allégation est-elle trompeuse ?"),
   c:_("Brisa’s best-selling floor cleaner now has a green bottle, leaves and the name “Brisa Nature”. The formula has not changed.","Le nettoyant sol phare de Brisa a désormais une bouteille verte, des feuilles et le nom « Brisa Nature ». La formule n’a pas changé."),
   branches:[
    {h:_("Misleading action","Action trompeuse"),ic:"mega",p:_("Saying or showing something that creates a false impression.","Dire ou montrer quelque chose qui crée une fausse impression."),
     kids:_(["A leaf and “natural” on an unchanged chemical formula","“Recyclable” where nobody collects it"],["Une feuille et « naturel » sur une formule chimique inchangée","« Recyclable » là où personne ne le collecte"])},
    {h:_("Misleading omission","Omission trompeuse"),ic:"eye",p:_("Leaving out what a normal person needs to judge the claim.","Taire ce dont une personne normale a besoin pour juger l’allégation."),
     kids:_(["Promoting a recycled cap, silent on a non-recyclable bottle","Advertising a green project, silent on the core business"],["Mettre en avant un bouchon recyclé, en taisant une bouteille non recyclable","Promouvoir un projet vert, en taisant l’activité principale"])},
    {h:_("Average consumer","Consommateur moyen"),ic:"target",p:_("The benchmark is a reasonably informed, observant shopper in the target audience, not an expert.","La référence est un client raisonnablement informé et attentif du public visé, pas un expert.")},
    {h:_("Overall impression","Impression d’ensemble"),ic:"search",p:_("Words, images, colours, product names and context are read together.","Mots, images, couleurs, noms de produits et contexte sont lus ensemble.")},
   ]}],
 [{k:"vis",v:"deck",h:_("What one word cost Keurig","Ce qu’un seul mot a coûté à Keurig"),slides:[
   {l:"big",kick:_("Canada, January 2022","Canada, janvier 2022"),big:_("CA$3,885,000","3 885 000 $ CA"),sub:_("Penalty, charity donation and investigation costs for one word on a coffee pod: “recyclable”.","Sanction, don et frais d’enquête pour un seul mot sur une capsule de café : « recyclable ».")},
   {l:"claim",h:_("The claim","L’allégation"),claim:_("Recyclable","Recyclable"),small:_("Peel the lid, empty the grounds, recycle","Retirez l’opercule, videz le marc, recyclez"),ok:false,verdict:_("False or misleading wherever the pods were not accepted for recycling, which, outside British Columbia and Quebec, was generally the case.","Faux ou trompeur partout où les capsules n’étaient pas acceptées au recyclage, ce qui était généralement le cas hors Colombie-Britannique et Québec.")},
   {l:"case",name:_("Keurig Canada","Keurig Canada"),meta:_("Competition Bureau of Canada · settlement of 6 January 2022","Bureau de la concurrence du Canada · accord du 6 janvier 2022"),
    facts:_(["CA$3,000,000 penalty","CA$800,000 donation to an environmental charity","CA$85,000 of investigation costs","Claims and packaging had to change"],["Sanction de 3 000 000 $ CA","Don de 800 000 $ CA à un organisme environnemental","85 000 $ CA de frais d’enquête","Allégations et emballages à modifier"]),
    lesson:_("Recyclable implies “accepted and recycled where you live”, not “technically recyclable somewhere”.","Recyclable sous-entend « accepté et recyclé là où vous vivez », pas « techniquement recyclable quelque part ».")},
   {l:"compare",h:_("Two ways to judge the same claim","Deux façons de juger la même allégation"),
    left:{h:_("The lab view","La vue du labo"),items:_(["The plastic can be recycled","Each word is technically true","Instructions exist on the pack"],["Le plastique peut être recyclé","Chaque mot est techniquement vrai","Le mode d’emploi est sur l’emballage"])},
    right:{h:_("The consumer view","La vue du consommateur"),items:_(["My town doesn’t accept it","I believed I was recycling","I made a choice based on that"],["Ma ville ne l’accepte pas","Je croyais recycler","J’ai choisi en fonction de cela"])}}
 ]}]
],
gw12:[
 [{k:"vis",v:"mind",h:_("Six patterns behind most cases","Six schémas derrière la plupart des affaires"),
   intro:_("Name the pattern and you can explain the problem to marketing in one sentence.","Nommez le schéma et vous expliquez le problème au marketing en une phrase."),
   center:_("Greenwashing patterns","Schémas d’écoblanchiment"),
   branches:[
    {h:_("Vagueness","Le flou"),ic:"eye",p:_("Words that promise nothing measurable. Consumers assume the best meaning.","Des mots qui ne promettent rien de mesurable. Le consommateur suppose le sens le plus flatteur."),kids:_(["“eco”, “green”, “natural”","“responsible”, “planet-friendly”"],["« éco », « vert », « naturel »","« responsable », « ami de la planète »"])},
    {h:_("Hidden trade-off","Compromis caché"),ic:"scale",p:_("One real benefit hides a bigger impact.","Un vrai bénéfice masque un impact plus grand."),kids:_(["Recycled cap, non-recyclable bottle","“Local” product with deforestation-linked palm oil"],["Bouchon recyclé, bouteille non recyclable","Produit « local » à l’huile de palme liée à la déforestation"])},
    {h:_("No proof","Sans preuve"),ic:"doc",p:_("The advertiser must hold the evidence before publishing, not find it after a complaint.","L’annonceur doit détenir les preuves avant de publier, pas les chercher après une plainte.")},
    {h:_("Irrelevance","Hors-sujet"),ic:"x",p:_("True but meaningless, often a legal obligation dressed up as a benefit.","Vrai mais sans intérêt, souvent une obligation légale déguisée en avantage."),kids:_(["“CFC-free” on an aerosol","“No banned substances”"],["« Sans CFC » sur un aérosol","« Sans substances interdites »"])},
    {h:_("Self-made labels","Labels maison"),ic:"tag",p:_("An in-house badge designed to look like independent certification.","Un badge interne conçu pour ressembler à une certification indépendante.")},
    {h:_("Selective disclosure","Divulgation sélective"),ic:"search",p:_("Green initiatives promoted, core impact left out. Hardest to spot: every statement can be accurate.","Des initiatives vertes promues, l’impact principal tu. Le plus dur à repérer : chaque affirmation peut être exacte.")}
   ]}],
 [{k:"vis",v:"deck",h:_("Selective disclosure: the HSBC posters","Divulgation sélective : les affiches HSBC"),slides:[
   {l:"claim",h:_("What the posters said","Ce que disaient les affiches"),claim:_("Climate change doesn’t do borders","Climate change doesn’t do borders"),small:_("Up to $1 trillion of financing to help clients reach net zero · 2 million trees","Jusqu’à 1 000 milliards $ de financements pour aider les clients vers le zéro net · 2 millions d’arbres"),ok:false,verdict:_("Banned in its original form: it omitted material information about HSBC’s own contribution to emissions.","Interdite sous sa forme initiale : elle omettait une information substantielle sur la contribution de HSBC aux émissions.")},
   {l:"case",name:_("HSBC UK","HSBC UK"),meta:_("UK Advertising Standards Authority · ruling of 19 October 2022","Advertising Standards Authority (Royaume-Uni) · décision du 19 octobre 2022"),
    facts:_(["Two posters at bus stops in London and Bristol, October 2021, before COP26","The figures themselves were not found inaccurate","The problem: what was left out about financing of high-emitting industries","Future ads must not omit material information on HSBC’s emissions contribution"],["Deux affiches sur des abribus à Londres et Bristol, octobre 2021, avant la COP26","Les chiffres eux-mêmes n’ont pas été jugés inexacts","Le problème : ce qui était tu sur le financement d’industries très émettrices","Les futures publicités ne doivent pas omettre l’information sur la contribution de HSBC aux émissions"]),
    lesson:_("Accurate parts can add up to a misleading whole.","Des éléments exacts peuvent former un ensemble trompeur.")},
   {l:"flow",h:_("Before approving an initiative-based campaign","Avant de valider une campagne centrée sur une initiative"),steps:[
    {h:_("List what the campaign shows","Lister ce que montre la campagne"),p:_("The initiative, its figures, its images.","L’initiative, ses chiffres, ses images.")},
    {h:_("List what drives your real footprint","Lister ce qui fait votre empreinte réelle"),p:_("Core products, operations, financing.","Produits principaux, opérations, financements.")},
    {h:_("Compare the impression","Comparer l’impression"),p:_("Would a reader think the whole business is greener than it is?","Un lecteur penserait-il l’entreprise plus verte qu’elle n’est ?")},
    {h:_("Add context or narrow the claim","Ajouter du contexte ou restreindre"),p:_("Talk about the initiative as an initiative.","Parler de l’initiative comme d’une initiative.")}]}
 ]}]
],
gw13:[
 [{k:"vis",v:"deck",h:_("When the numbers do the misleading","Quand ce sont les chiffres qui trompent"),slides:[
   {l:"bars",ref:100,h:_("Intensity down, emissions up","L’intensité baisse, les émissions montent"),rows:[
    {lab:_("Emissions per tonne (2024 = 100)","Émissions par tonne (2024 = 100)"),v:90,val:_("90 · down 10%","90 · -10 %"),c:"#76A883"},
    {lab:_("Tonnes produced (2024 = 100)","Tonnes produites (2024 = 100)"),v:150,val:_("150 · up 50%","150 · +50 %"),c:"#7593D3"},
    {lab:_("Total emissions (2024 = 100)","Émissions totales (2024 = 100)"),v:135,val:_("135 · up 35%","135 · +35 %"),c:"#C0563B"}],
    note:_("The line marks the 2024 level. 1.5 × 0.9 = 1.35. A headline about the 10% would mislead anyone who assumes the total fell.","Le trait marque le niveau 2024. 1,5 × 0,9 = 1,35. Un titre sur les -10 % tromperait quiconque en déduit que le total a baissé.")},
   {l:"flow",h:_("The denominator trick","L’astuce du dénominateur"),steps:[
    {h:_("2024: one plant","2024 : une usine"),p:_("Emissions ÷ 300 staff at the high-emission site","Émissions ÷ 300 salariés du site très émetteur")},
    {h:_("2026: whole group","2026 : tout le groupe"),p:_("Same emissions ÷ 1,200 staff worldwide","Mêmes émissions ÷ 1 200 salariés dans le monde")},
    {h:_("Result","Résultat"),p:_("“Per employee” falls 75% with no tonne cut","Le « par salarié » chute de 75 % sans une tonne réduite")}]},
   {l:"compare",h:_("How to report numbers honestly","Publier des chiffres honnêtement"),
    left:{h:_("Misleading","Trompeur"),items:_(["Intensity only, absolute in a footnote","Boundary changed silently","Base year picked after a one-off peak"],["Seulement l’intensité, l’absolu en note","Périmètre changé sans le dire","Année de référence choisie après un pic ponctuel"])},
    right:{h:_("Credible","Crédible"),items:_(["Absolute and intensity side by side","Boundary changes disclosed and restated","Base year justified and stable"],["Absolu et intensité côte à côte","Changements de périmètre publiés et retraités","Année de référence justifiée et stable"])}}
 ]}],
 [{k:"vis",v:"deck",h:_("Climate pledges in court: KLM","Les engagements climatiques au tribunal : KLM"),slides:[
   {l:"timeline",h:_("From campaign to ruling","De la campagne au jugement"),ev:[
    {d:_("Dec 2021","Déc. 2021"),t:_("KLM launches its “Fly Responsibly” campaign","KLM lance sa campagne « Fly Responsibly »")},
    {d:_("Jul 2022","Juil. 2022"),t:_("Fossielvrij NL files a claim, backed by ClientEarth","Fossielvrij NL saisit la justice, avec l’appui de ClientEarth")},
    {d:_("Apr 2023","Avr. 2023"),t:_("KLM withdraws the campaign","KLM retire la campagne")},
    {d:_("20 Mar 2024","20 mars 2024"),t:_("District Court of Amsterdam: 15 of 19 statements misleading and unlawful","Tribunal d’Amsterdam : 15 affirmations sur 19 trompeuses et illicites")}]},
   {l:"icons",h:_("What the court objected to","Ce que le tribunal a reproché"),items:[
    {ic:"eye",h:_("Vague claims","Allégations vagues"),p:_("General statements about environmental benefits","Des affirmations générales sur des bénéfices environnementaux")},
    {ic:"plane",h:_("Rosy picture","Image trop flatteuse"),p:_("Overstated effect of sustainable fuel and reforestation","Effet exagéré des carburants durables et du reboisement")},
    {ic:"coin",h:_("Offset offers","Offres de compensation"),p:_("No direct link between the customer’s payment and the flight’s impact","Pas de lien direct entre le paiement du client et l’impact du vol")},
    {ic:"target",h:_("Paris pledges","Engagements de Paris"),p:_("Claims of commitment to the Paris goals","Des déclarations d’engagement envers les objectifs de Paris")}]},
   {l:"flow",h:_("What makes a climate claim credible","Ce qui rend une allégation climatique crédible"),steps:[
    {h:_("Absolute target","Objectif absolu"),p:_("Stated base year and interim milestones","Année de référence et jalons intermédiaires")},
    {h:_("A real plan","Un vrai plan"),p:_("How reductions happen, with budget and owners","Comment réduire, avec budget et responsables")},
    {h:_("Reductions apart from offsets","Réductions séparées de la compensation"),p:_("Never presented as the same thing","Jamais présentées comme équivalentes")},
    {h:_("Independent checks","Vérification indépendante"),p:_("Regular, published progress","Des progrès réguliers et publiés")}]}
 ]}]
],
gw21:[
 [{k:"vis",v:"mind",h:_("The EU blacklist for green claims","La liste noire européenne des allégations vertes"),
   intro:_("Directive (EU) 2024/825 applies from 27 September 2026. These five practices are banned in all circumstances, for any trader selling to EU consumers, wherever it is based.","La directive (UE) 2024/825 s’applique depuis le 27 septembre 2026. Ces cinq pratiques sont interdites en toutes circonstances, pour tout professionnel vendant à des consommateurs européens, où qu’il soit établi."),
   center:_("Banned per se since 27 Sep 2026","Interdit en soi depuis le 27/09/2026"),
   c:_("Brisa sells in France and Spain, so its EU packs and listings are covered, even though the company is in Morocco.","Brisa vend en France et en Espagne : ses emballages et annonces pour l’UE sont concernés, même si l’entreprise est au Maroc."),
   branches:[
    {h:_("Generic claims","Allégations génériques"),ic:"eye",p:_("“Eco”, “green”, “climate friendly” without recognised excellent environmental performance (e.g. EU Ecolabel).","« Éco », « vert », « bon pour le climat » sans excellente performance environnementale reconnue (ex. Écolabel européen).")},
    {h:_("Whole-product claims","Tout le produit"),ic:"search",p:_("A claim about the whole product or business when only one aspect qualifies.","Une allégation sur tout le produit ou l’entreprise quand un seul aspect est concerné."),kids:_(["“Made from recycled materials” when only the packaging is"],["« En matériaux recyclés » quand seul l’emballage l’est"])},
    {h:_("Offset-based claims","Compensation"),ic:"coin",p:_("Claiming, based on offsetting, that a product has a neutral, reduced or positive impact.","Affirmer, sur la base de la compensation, qu’un produit a un impact neutre, réduit ou positif.")},
    {h:_("Self-made labels","Labels maison"),ic:"tag",p:_("Sustainability labels not based on a certification scheme or set up by public authorities.","Labels de durabilité ne reposant pas sur une certification ou non établis par les autorités publiques.")},
    {h:_("Legal duties as features","Obligations légales"),ic:"scale",p:_("Presenting requirements that apply to all products in the category as a distinctive feature.","Présenter des exigences applicables à toute la catégorie comme une caractéristique distinctive.")},
   ]}],
 [{k:"vis",v:"deck",h:_("Ambiguous terms: the Katjes ruling","Les termes ambigus : l’arrêt Katjes"),slides:[
   {l:"claim",h:_("The advert, in a food-trade magazine","La publicité, dans un magazine professionnel"),claim:_("Since 2021, Katjes produces all products climate neutral","Depuis 2021, Katjes produit tous ses produits de façon climatiquement neutre"),ok:false,verdict:_("Misleading: the term had to be explained in the advert itself, not only on a website.","Trompeur : le terme devait être expliqué dans la publicité elle-même, pas seulement sur un site.")},
   {l:"case",name:_("Katjes","Katjes"),meta:_("German Federal Court of Justice (BGH) · 27 June 2024 · I ZR 98/23","Cour fédérale de justice allemande (BGH) · 27 juin 2024 · I ZR 98/23"),
    facts:_(["Production was not emission-free; Katjes supported climate projects to compensate","The lower courts had allowed the advert; the BGH overturned them","Reducing and offsetting are not equivalent ways to reach neutrality"],["La production n’était pas sans émissions ; Katjes soutenait des projets climat en compensation","Les juridictions inférieures avaient admis la publicité ; le BGH les a contredites","Réduire et compenser ne sont pas des moyens équivalents d’atteindre la neutralité"]),
    lesson:_("The explanation must sit next to the claim. A link elsewhere is not enough.","L’explication doit accompagner l’allégation. Un lien ailleurs ne suffit pas.")},
   {l:"compare",h:_("Reduction is not compensation","Réduire n’est pas compenser"),
    left:{h:_("Compensation","Compensation"),items:_(["Pays for a project elsewhere","Own emissions unchanged","Product neutrality claims to EU consumers now banned"],["Finance un projet ailleurs","Émissions propres inchangées","Allégations de neutralité produit interdites envers les consommateurs de l’UE"])},
    right:{h:_("Reduction","Réduction"),items:_(["Cuts your own emissions","Measured against a baseline","Can be claimed if specific and proven"],["Diminue vos propres émissions","Mesurée par rapport à une référence","Peut être revendiquée si précise et prouvée"])}}
 ]}]
],
gw22:[
 [{k:"vis",v:"deck",h:_("Future claims and comparisons","Allégations futures et comparaisons"),slides:[
   {l:"flow",h:_("A future claim needs all three","Une allégation future exige les trois"),steps:[
    {h:_("Public commitments","Engagements publics"),p:_("Clear, objective and verifiable","Clairs, objectifs et vérifiables")},
    {h:_("Detailed, realistic plan","Plan détaillé et réaliste"),p:_("Measurable, time-bound targets","Objectifs mesurables et datés")},
    {h:_("Independent verification","Vérification indépendante"),p:_("Regular, by a third-party expert, findings available to consumers","Régulière, par un expert tiers, conclusions accessibles aux consommateurs")}]},
   {l:"icons",h:_("A comparison must show","Une comparaison doit indiquer"),items:[
    {ic:"search",h:_("The method","La méthode"),p:_("How the difference was measured","Comment l’écart a été mesuré")},
    {ic:"scale",h:_("What is compared","Ce qui est comparé"),p:_("Which products or versions","Quels produits ou versions")},
    {ic:"clock",h:_("How it is kept up to date","Sa mise à jour"),p:_("When it was last checked","Date du dernier contrôle")}]},
   {l:"timeline",h:_("The Green Claims Directive that never was","La directive sur les allégations qui n’a jamais vu le jour"),ev:[
    {d:_("2023","2023"),t:_("Commission proposes a Green Claims Directive with checks before claims are used","La Commission propose une directive avec contrôle préalable des allégations")},
    {d:_("27 Sep 2026","27 sept. 2026"),t:_("The Empowering Consumers Directive applies","La directive sur l’autonomisation des consommateurs s’applique")},
    {d:_("Nov 2026","Nov. 2026"),t:_("Commission says it intends to withdraw the Green Claims proposal","La Commission annonce son intention de retirer la proposition")}]}
 ]}]
],
gw23:[
 [{k:"vis",v:"deck",h:_("The UK: two regulators, six principles","Le Royaume-Uni : deux régulateurs, six principes"),slides:[
   {l:"icons",h:_("Who polices green claims","Qui surveille les allégations"),items:[
    {ic:"mega",h:_("ASA","ASA"),p:_("Advertising codes; can ban ads (HSBC, 2022)","Codes publicitaires ; peut interdire des publicités (HSBC, 2022)")},
    {ic:"scale",h:_("CMA","CMA"),p:_("Consumer law; direct fines since April 2025","Droit de la consommation ; amendes directes depuis avril 2025")}]},
   {l:"big",kick:_("DMCC Act, since April 2025","DMCC Act, depuis avril 2025"),big:_("Up to 10% of global turnover","Jusqu’à 10 % du CA mondial"),sub:_("The CMA can decide a breach and fine without going to court first.","La CMA peut constater une infraction et sanctionner sans passer d’abord par un tribunal.")},
   {l:"icons",h:_("The Green Claims Code: claims must…","Le Green Claims Code : les allégations doivent…"),items:[
    {ic:"check",h:_("Be truthful and accurate","Être vraies et exactes")},{ic:"eye",h:_("Be clear and unambiguous","Être claires")},
    {ic:"search",h:_("Not hide important information","Ne rien cacher d’important")},{ic:"scale",h:_("Compare fairly","Comparer loyalement")},
    {ic:"recycle",h:_("Consider the full life cycle","Couvrir le cycle de vie")},{ic:"doc",h:_("Be substantiated","Être étayées")}]}
 ]}]
],
gw24:[
 [{k:"vis",v:"mind",layout:"tree",h:_("Which rules apply?","Quelles règles s’appliquent ?"),
   intro:_("Rules follow the audience: where they are, and whether they are consumers or investors.","Les règles suivent le public : où il se trouve, et s’il s’agit de consommateurs ou d’investisseurs."),
   center:_("Who is reading the claim?","Qui lit l’allégation ?"),
   branches:[
    {h:_("EU consumers","Consommateurs UE"),ic:"globe",p:_("EU blacklist and misleading-practice rules, whatever the seller’s country.","Liste noire et règles sur les pratiques trompeuses, quel que soit le pays du vendeur.")},
    {h:_("UK consumers","Consommateurs RU"),ic:"scale",p:_("CMA and ASA; fines up to 10% of global turnover.","CMA et ASA ; amendes jusqu’à 10 % du CA mondial.")},
    {h:_("Morocco","Maroc"),ic:"doc",p:_("Law 31-08 on consumer protection prohibits misleading advertising.","La loi 31-08 sur la protection du consommateur interdit la publicité trompeuse.")},
    {h:_("Canada","Canada"),ic:"target",p:_("Since June 2024, product claims need adequate and proper testing; business claims need an internationally recognised methodology.","Depuis juin 2024, les allégations produit exigent des épreuves suffisantes et appropriées ; celles sur l’entreprise, une méthodologie reconnue internationalement.")},
    {h:_("Investors","Investisseurs"),ic:"bank",p:_("Securities and financial regulators enforce ESG claims.","Les régulateurs financiers sanctionnent les allégations ESG."),kids:_(["DWS: $19m (SEC, 2023) and €25m (Frankfurt prosecutors, 2025)","EU fund-name guidelines: funds using ESG or sustainability terms must invest accordingly"],["DWS : 19 M$ (SEC, 2023) et 25 M€ (parquet de Francfort, 2025)","Lignes directrices UE sur les noms de fonds : un fonds utilisant des termes ESG ou durables doit investir en conséquence"])},
   ]},
  {k:"vis",v:"deck",h:_("Greenwashing to investors: DWS","L’écoblanchiment envers les investisseurs : DWS"),slides:[
   {l:"claim",h:_("How DWS described itself","Comment DWS se présentait"),claim:_("ESG is in our DNA","L’ESG est dans notre ADN"),ok:false,verdict:_("The ESG processes it marketed were not implemented as described.","Les processus ESG mis en avant n’étaient pas appliqués comme annoncé.")},
   {l:"timeline",h:_("Two enforcement actions","Deux sanctions"),ev:[
    {d:_("Aug 2018 – late 2021","Août 2018 – fin 2021"),t:_("Period in which the SEC found ESG processes were not followed","Période où la SEC a constaté que les processus ESG n’étaient pas suivis")},
    {d:_("Sep 2023","Sept. 2023"),t:_("SEC: DWS agrees to pay $19 million","SEC : DWS accepte de payer 19 millions $")},
    {d:_("Apr 2025","Avr. 2025"),t:_("Frankfurt prosecutors fine DWS €25 million","Le parquet de Francfort inflige 25 millions €")}]},
   {l:"big",kick:_("The lesson","La leçon"),big:_("Marketing must match practice","Le discours doit correspondre à la pratique"),sub:_("Shoppers or investors, the test is the same: does the claim describe what you actually do?","Clients ou investisseurs, le critère est le même : l’allégation décrit-elle ce que vous faites vraiment ?")}
 ]}]
 ]
};
const gw=(window.ACAD_COURSES||{}).gw; if(!gw) return;
const GOALS={
 gw11:_(["Apply the legal test regulators actually use","Tell a misleading action from a misleading omission","See why a technically true claim cost Keurig CA$3.9 million"],["Appliquer le critère juridique réellement utilisé","Distinguer action trompeuse et omission trompeuse","Comprendre pourquoi une allégation techniquement vraie a coûté 3,9 M$ CA à Keurig"]),
 gw12:_(["Recognise the six recurring greenwashing patterns","Spot selective disclosure, the hardest one","Give marketing a one-line reason for a rewrite"],["Reconnaître les six schémas récurrents","Repérer la divulgation sélective, la plus difficile","Donner au marketing une raison claire de réécrire"]),
 gw13:_(["Catch intensity and denominator tricks","Calculate what really happened to total emissions","Judge a climate pledge the way the KLM court did"],["Repérer les astuces d’intensité et de dénominateur","Calculer l’évolution réelle des émissions totales","Juger un engagement climatique comme le tribunal dans l’affaire KLM"]),
 gw21:_(["Know the five green claims banned in the EU since September 2026","Understand why offset-based neutrality claims are out","Apply the Katjes rule on ambiguous terms"],["Connaître les cinq allégations vertes interdites dans l’UE depuis septembre 2026","Comprendre pourquoi la neutralité par compensation est exclue","Appliquer la règle Katjes sur les termes ambigus"]),
 gw22:_(["Know what a future claim must be backed by","Write a compliant comparative claim","Understand what happened to the Green Claims Directive"],["Savoir sur quoi doit reposer une allégation future","Rédiger une allégation comparative conforme","Comprendre ce qu’est devenue la directive sur les allégations"]),
 gw23:_(["Know who enforces green claims in the UK","Size the CMA’s fining power","Use the six principles as a review checklist"],["Savoir qui contrôle les allégations au Royaume-Uni","Mesurer le pouvoir de sanction de la CMA","Utiliser les six principes comme grille de relecture"]),
 gw24:_(["Decide which rules apply to which audience","Know Canada’s 2024 substantiation rules","Learn from the DWS investor case"],["Déterminer quelles règles s’appliquent à quel public","Connaître les règles canadiennes de 2024","Tirer les leçons de l’affaire DWS"])
};
gw.modules.forEach(m=>m.lessons.forEach(l=>{ if(GOALS[l.id]) l.goals=GOALS[l.id]; }));

gw.modules.forEach(m=>m.lessons.forEach(l=>{
  const rep=V[l.id]; if(!rep) return;
  let li=0; const out=[];
  l.steps.forEach(s=>{ if(s.k==="learn"&&rep[li]){ out.push(...rep[li]); li++; } else out.push(s); });
  l.steps=out;
}));
})();
