/* Reporting standards, course: SASB Standards in Practice. Dec 2026.
   Independent training; not affiliated with or endorsed by the IFRS Foundation or the ISSB.
   Sources checked Dec 2026: 77 industry standards in 11 SICS sectors; standards maintained by the ISSB since the 2022 consolidation;
   IFRS S1 requires entities to refer to and consider SASB disclosure topics; international applicability amendments (2023) removed
   jurisdiction-specific references; Enhancing the SASB Standards: July 2025 ED (9 comprehensive: Extractives & Minerals Processing + Processed Foods,
   41 targeted), March 2026 ED (Agricultural Products; Meat, Poultry & Dairy; Electric Utilities), feedback discussed May and Nov 2026, not yet final.
   Processed Foods (FB-PF) topics: energy management, water management, food safety, health and nutrition, product labelling and marketing,
   packaging lifecycle management, environmental and social impacts of ingredient supply chain, ingredient sourcing. Activity metrics: weight of
   products sold, number of production facilities.
   Case: Alvorada Foods (fictional), shared with the ISSB, CDP, AA1000 and SA8000 courses. */
(function(){
const _=(en,fr)=>({en,fr});
const RAF={name:_("Rafael Lima","Rafael Lima"),role:_("Head of sustainability","Directeur développement durable"),c:"#2E8B6E"};
const MAR={name:_("Marta Nunes","Marta Nunes"),role:_("Investor relations","Relations investisseurs"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});
const M=[];

M[0]={id:"sasbm1",t:_("What the SASB Standards are","Ce que sont les normes SASB"),
lessons:[
{id:"sasbm1l1",min:10,t:_("77 industries, one question","77 industries, une question"),
 goals:_(["Explain why SASB is organised by industry","Use the SICS classification","Find Alvorada’s industry"],["Expliquer pourquoi SASB est organisé par industrie","Utiliser la classification SICS","Trouver l’industrie d’Alvorada"]),
 steps:[
 {k:"vis",v:"deck",h:_("Industry first","L’industrie d’abord"),
  intro:_("Alvorada Foods has published its first ISSB-based report. An investor writes back: “Good start, but where are the SASB Processed Foods metrics?” Rafael asks you to make sense of SASB.","Alvorada Foods a publié son premier rapport fondé sur l’ISSB. Un investisseur répond : « Bon début, mais où sont les indicateurs SASB Aliments transformés ? » Rafael vous demande d’y voir clair."),
  slides:[
  {l:"big",kick:_("The SASB idea","L’idée SASB"),big:_("The sustainability issues that move a company’s value depend mostly on its industry.","Les enjeux de durabilité qui pèsent sur la valeur d’une entreprise dépendent surtout de son industrie."),sub:_("A bank and a biscuit maker face different risks, so they report different things.","Une banque et un fabricant de biscuits font face à des risques différents ; ils publient donc des choses différentes.")},
  {l:"icons",h:_("How it is organised","Comment c’est organisé"),items:[
   F("globe","11 sectors","11 secteurs","The Sustainable Industry Classification System (SICS).","Le Sustainable Industry Classification System (SICS)."),
   F("doc","77 industry standards","77 normes sectorielles","One standard per industry.","Une norme par industrie."),
   F("bank","Maintained by the ISSB","Maintenues par l’ISSB","Since the 2022 consolidation into the IFRS Foundation.","Depuis le regroupement de 2022 au sein de la Fondation IFRS.")]},
  {l:"dialog",scene:_("Which industry are we?","Quelle est notre industrie ?"),lines:[
   say(RAF,"We make biscuits, spreads and roasted coffee. Is that one industry or three?","Nous faisons biscuits, pâtes à tartiner et café torréfié. Une industrie ou trois ?"),
   you("SICS puts packaged foods and roasted coffee in Processed Foods, within Food & Beverage. That is our primary industry.","SICS classe aliments emballés et café torréfié dans Aliments transformés, au sein d’Alimentation et boissons. C’est notre industrie principale.")]}]},
 {k:"mcq",q:_("Why are SASB Standards industry-specific?","Pourquoi les normes SASB sont-elles sectorielles ?"),
  o:_(["Material issues differ mostly by industry","Each country asked for its own set","Industries pay for their own standard","Investors only read one sector"],["Les enjeux matériels diffèrent surtout par industrie","Chaque pays a voulu son propre jeu","Chaque industrie finance sa norme","Les investisseurs ne lisent qu’un secteur"]),a:0,
  w:_("SASB’s research found that financially material sustainability issues cluster by industry. That is the founding idea.","Les recherches de SASB ont montré que les enjeux financièrement matériels se regroupent par industrie. C’est l’idée fondatrice.")},
 {k:"match",q:_("Match each company to its likely SICS industry.","Associez chaque entreprise à son industrie SICS probable."),
  pairs:_([["Alvorada Foods (biscuits, spreads)","Processed Foods"],["A soy trader and crusher","Agricultural Products"],["A supermarket chain","Food Retailers & Distributors"],["A bottled-water company","Non-Alcoholic Beverages"]],[["Alvorada Foods (biscuits, pâtes à tartiner)","Aliments transformés"],["Un négociant et triturateur de soja","Produits agricoles"],["Une chaîne de supermarchés","Distributeurs alimentaires"],["Une société d’eau en bouteille","Boissons non alcoolisées"]]),
  w:_("Alvorada’s soy suppliers fall under Agricultural Products, which matters when it looks at its supply chain.","Les fournisseurs de soja d’Alvorada relèvent des Produits agricoles, ce qui compte pour sa chaîne d’approvisionnement.")}
 ]},

{id:"sasbm1l2",min:11,t:_("Anatomy of a SASB Standard","Anatomie d’une norme SASB"),
 goals:_(["Name the four building blocks","Read a metric code","Tell quantitative from discussion metrics"],["Nommer les quatre composantes","Lire un code d’indicateur","Distinguer indicateurs chiffrés et descriptifs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four building blocks","Quatre composantes"),slides:[
  {l:"icons",h:_("What each standard contains","Ce que contient chaque norme"),items:[
   F("target","Disclosure topics","Sujets de publication","The issues likely to affect value in that industry.","Les enjeux susceptibles d’affecter la valeur dans l’industrie."),
   F("chart","Metrics","Indicateurs","Quantitative or discussion-based, for each topic.","Chiffrés ou descriptifs, pour chaque sujet."),
   F("doc","Technical protocols","Protocoles techniques","Definitions, scope and calculation for each metric.","Définitions, périmètre et calcul de chaque indicateur."),
   F("scale","Activity metrics","Indicateurs d’activité","Size of the business, used to normalise the others.","Taille de l’activité, pour normaliser les autres.")]},
  {l:"flow",h:_("Reading a metric code","Lire un code d’indicateur"),steps:[
   {h:_("FB","FB"),p:_("Sector: Food & Beverage.","Secteur : Alimentation et boissons.")},
   {h:_("PF","PF"),p:_("Industry: Processed Foods.","Industrie : Aliments transformés.")},
   {h:_("140a","140a"),p:_("Topic: water management.","Sujet : gestion de l’eau.")},
   {h:_(".1",".1"),p:_("First metric under that topic.","Premier indicateur du sujet.")}]}]},
 {k:"sort",q:_("Quantitative metric or discussion and analysis?","Indicateur chiffré ou description et analyse ?"),cats:_(["Quantitative","Discussion and analysis"],["Chiffré","Description et analyse"]),
  items:[[_("Total energy consumed, in gigajoules","Énergie totale consommée, en gigajoules"),0],[_("Description of water management risks and strategies","Description des risques et stratégies liés à l’eau"),1],[_("Number of recalls issued","Nombre de rappels de produits"),0],[_("Strategies to use environmentally friendly packaging","Stratégies pour des emballages plus respectueux"),1]],
  w:_("Most topics mix both: a number investors can compare, and a narrative explaining how it is managed.","La plupart des sujets mêlent les deux : un chiffre comparable et un récit sur la façon de le gérer.")},
 {k:"mcq",q:_("What is an activity metric used for?","À quoi sert un indicateur d’activité ?"),
  o:_(["To normalise other metrics by size","To rank the company against peers","To replace the financial statements","To score the board’s performance"],["À normaliser les autres indicateurs par la taille","À classer l’entreprise face aux pairs","À remplacer les états financiers","À noter la performance du conseil"]),a:0,
  w:_("For Processed Foods: weight of products sold and number of production facilities. Water per tonne makes two companies comparable.","Pour les Aliments transformés : poids des produits vendus et nombre de sites de production. L’eau par tonne rend deux entreprises comparables.")}
 ]},

{id:"sasbm1l3",min:11,t:_("SASB inside the ISSB world","SASB dans le monde de l’ISSB"),
 goals:_(["Explain SASB’s role under IFRS S1","Describe the 2023 international update","Follow the enhancement project"],["Expliquer le rôle de SASB sous IFRS S1","Décrire la mise à jour internationale de 2023","Suivre le projet d’amélioration"]),
 steps:[
 {k:"vis",v:"deck",h:_("From a US project to a global source","D’un projet américain à une source mondiale"),slides:[
  {l:"timeline",h:_("Key steps","Étapes clés"),ev:[
   {d:"2018",t:_("77 industry standards published, first for US filers.","77 normes sectorielles publiées, d’abord pour les émetteurs américains.")},
   {d:"2022",t:_("SASB joins the IFRS Foundation with the Value Reporting Foundation.","SASB rejoint la Fondation IFRS avec la Value Reporting Foundation.")},
   {d:"2023",t:_("International applicability: US-specific references removed.","Applicabilité internationale : références américaines retirées.")},
   {d:"2025",t:_("Exposure draft on 9 standards, including Processed Foods.","Exposé-sondage sur 9 normes, dont Aliments transformés.")},
   {d:"2026",t:_("Second draft on 3 standards; feedback being discussed, not yet final.","Second exposé sur 3 normes ; retours en discussion, pas encore final.")}]},
  {l:"compare",neutral:true,h:_("Two ways a company uses SASB","Deux usages de SASB"),
   left:{h:_("Under IFRS S1","Sous IFRS S1"),items:_(["Must consider SASB topics when finding material information","Uses metrics where they fit its facts"],["Doit examiner les sujets SASB pour trouver l’information matérielle","Utilise les indicateurs adaptés à sa situation"])},
   right:{h:_("Stand-alone","Seule"),items:_(["Publishes a SASB index answering investor requests","No compliance claim to the ISSB"],["Publie un index SASB pour répondre aux investisseurs","Sans déclaration de conformité ISSB"])}}]},
 {k:"mcq",q:_("What did the 2023 international applicability amendments do?","Qu’ont fait les amendements d’applicabilité internationale de 2023 ?"),
  o:_(["Removed US-specific references","Cut the number of industries to 30","Made SASB mandatory in Europe","Added impact materiality"],["Retiré les références américaines","Réduit les industries à 30","Rendu SASB obligatoire en Europe","Ajouté la matérialité d’impact"]),a:0,
  w:_("Metrics that relied on US laws or data were replaced by jurisdiction-neutral ones, so companies anywhere can use them.","Les indicateurs liés aux lois ou données américaines ont été remplacés par des versions neutres, utilisables partout.")},
 {k:"mcq",q:_("Processed Foods is under review. What should Alvorada report this year?","Aliments transformés est en révision. Que doit publier Alvorada cette année ?"),
  o:_(["The current standard, while watching the changes","Nothing until the review is final","The exposure draft, as if it were final","Only the metrics it likes"],["La norme actuelle, en suivant les évolutions","Rien avant la fin de la révision","L’exposé-sondage, comme s’il était final","Seulement les indicateurs qui lui plaisent"]),a:0,
  w:_("Proposals are not requirements. Watching them helps plan data collection for the coming years.","Des propositions ne sont pas des exigences. Les suivre aide à préparer la collecte des années suivantes.")}
 ]}
],
quiz:[
 {q:_("How many SASB industry standards are there?","Combien de normes sectorielles SASB existe-t-il ?"),o:_(["77","11","15","200"],["77","11","15","200"]),a:0,w:_("In 11 sectors.","Dans 11 secteurs.")},
 {q:_("Who maintains the SASB Standards today?","Qui maintient les normes SASB aujourd’hui ?"),o:_(["The ISSB","The GRI","EFRAG","The SEC"],["L’ISSB","GRI","L’EFRAG","La SEC"]),a:0,w:_("Since 2022.","Depuis 2022.")},
 {q:_("In FB-PF-140a.1, “PF” stands for…","Dans FB-PF-140a.1, « PF » désigne…"),o:_(["Processed Foods","Packaging Footprint","Product Facts","Primary Fuel"],["Aliments transformés","Empreinte d’emballage","Fiche produit","Combustible principal"]),a:0,w:_("The industry.","L’industrie.")},
 {q:_("Technical protocols give…","Les protocoles techniques donnent…"),o:_(["Definitions and calculation rules","Lists of investor contacts","Rankings of the industry","Forms for board approval"],["Définitions et règles de calcul","Les contacts des investisseurs","Des classements sectoriels","Des formulaires du conseil"]),a:0,w:_("So figures are comparable.","Pour des chiffres comparables.")}
]};

M[1]={id:"sasbm2",t:_("Processed Foods, topic by topic","Aliments transformés, sujet par sujet"),
lessons:[
{id:"sasbm2l1",min:12,t:_("Energy, water and packaging","Énergie, eau et emballage"),
 goals:_(["Report the environmental topics","Compute water-stress shares","Explain packaging metrics"],["Publier les sujets environnementaux","Calculer les parts en stress hydrique","Expliquer les indicateurs d’emballage"]),
 steps:[
 {k:"vis",v:"deck",h:_("Operations and packaging","Opérations et emballage"),slides:[
  {l:"icons",h:_("Three environmental topics","Trois sujets environnementaux"),items:[
   F("factory","Energy management","Gestion de l’énergie","Energy consumed, % grid electricity, % renewable.","Énergie consommée, % d’électricité du réseau, % renouvelable."),
   F("drop","Water management","Gestion de l’eau","Water withdrawn and consumed, % in high water stress; risks and strategies.","Eau prélevée et consommée, % en stress hydrique élevé ; risques et stratégies."),
   F("recycle","Packaging lifecycle","Cycle de vie des emballages","Weight of packaging, % recycled or renewable, % recyclable, reusable or compostable.","Poids des emballages, % recyclé ou renouvelable, % recyclable, réutilisable ou compostable.")]},
  {l:"bars",h:_("Alvorada, water withdrawn by site (thousand m³)","Alvorada, eau prélevée par site (milliers de m³)"),rows:[
   {lab:_("Campinas (high stress)","Campinas (stress élevé)"),v:100,val:"820"},
   {lab:_("Recife (high stress)","Recife (stress élevé)"),v:62,val:"510"},
   {lab:_("Seven other Brazilian sites","Sept autres sites brésiliens"),v:85,val:"700"},
   {lab:_("Portugal","Portugal"),v:21,val:"170"}],
   note:_("Total 2,200 thousand m³. Water stress is defined with the WRI Aqueduct tool.","Total 2 200 milliers de m³. Le stress hydrique est défini avec l’outil Aqueduct du WRI.")}]},
 N(_("What percentage of Alvorada’s water is withdrawn in regions with high baseline water stress? (One decimal.)","Quel pourcentage de l’eau d’Alvorada est prélevé en zones de stress hydrique initial élevé ? (Une décimale.)"),60.5,0.1,"%",_("(820 + 510) / 2,200 = 60.5 %. That share tells investors where operations are exposed.","(820 + 510) / 2 200 = 60,5 %. Cette part montre aux investisseurs où les opérations sont exposées.")),
 {k:"mcq",q:_("Alvorada reports that 70 % of its packaging is “recyclable”. What should a careful reader also ask for?","Alvorada déclare 70 % d’emballages « recyclables ». Que doit aussi demander un lecteur attentif ?"),
  o:_(["Its recycled or renewable content","The colour of the packaging","The number of suppliers","The packaging marketing budget"],["Le contenu recyclé ou renouvelable","La couleur des emballages","Le nombre de fournisseurs","Le budget marketing des emballages"]),a:0,
  w:_("Recyclable says what could happen at end of life; recycled content says what went in. SASB asks for both.","Recyclable dit ce qui pourrait arriver en fin de vie ; le contenu recyclé dit ce qui entre. SASB demande les deux.")}
 ]},

{id:"sasbm2l2",min:12,t:_("Food safety, nutrition and labelling","Sécurité sanitaire, nutrition et étiquetage"),
 goals:_(["Report the product topics","Explain why recalls are value-relevant","Spot risky marketing claims"],["Publier les sujets produits","Expliquer pourquoi les rappels comptent pour la valeur","Repérer les allégations marketing risquées"]),
 steps:[
 {k:"vis",v:"deck",h:_("What is in the packet","Ce qu’il y a dans le paquet"),slides:[
  {l:"icons",h:_("Three product topics","Trois sujets produits"),items:[
   F("check","Food safety","Sécurité sanitaire","Audit non-conformance rates (GFSI schemes), recalls and the food they covered.","Taux de non-conformités d’audit (référentiels GFSI), rappels et volumes concernés."),
   F("leaf","Health and nutrition","Santé et nutrition","Revenue from products meeting health criteria; how the company responds to nutrition concerns.","Revenus des produits répondant à des critères de santé ; réponse aux préoccupations nutritionnelles."),
   F("doc","Labelling and marketing","Étiquetage et marketing","Marketing to children, labelling incidents, legal losses on claims.","Marketing auprès des enfants, incidents d’étiquetage, pertes judiciaires sur les allégations.")]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("A recall at Alvorada","Un rappel chez Alvorada"),meta:_("March 2025","Mars 2025"),
   facts:_(["Undeclared hazelnut traces in a peanut spread","Two recalls, 410 tonnes withdrawn","Direct cost R$ 18 m; one retailer delisted the brand for six months"],["Traces de noisette non déclarées dans une pâte à l’arachide","Deux rappels, 410 tonnes retirées","Coût direct 18 M R$ ; un distributeur a déréférencé la marque six mois"]),
   lesson:_("Recalls hit revenue, costs and customer relationships at once. That is why they sit in an investor standard.","Les rappels frappent à la fois revenus, coûts et relations clients. C’est pourquoi ils figurent dans une norme pour investisseurs.")}]},
 {k:"sort",q:_("Which topic does each item belong to?","À quel sujet appartient chaque élément ?"),cats:_(["Food safety","Health and nutrition","Labelling and marketing"],["Sécurité sanitaire","Santé et nutrition","Étiquetage et marketing"]),
  items:[[_("Two recalls in 2025","Deux rappels en 2025"),0],[_("Biscuits reformulated with 25 % less sugar","Biscuits reformulés avec 25 % de sucre en moins"),1],[_("An advertising campaign aimed at children","Une campagne publicitaire visant les enfants"),2],[_("Major non-conformances found in factory audits","Non-conformités majeures en audit d’usine"),0]],
  w:_("Each topic links to a different value driver: product losses, demand shifts and legal or reputation risk.","Chaque sujet renvoie à un moteur de valeur différent : pertes produit, évolution de la demande, risque juridique ou réputationnel.")},
 {k:"spot",q:_("Tap the claims on Alvorada’s new packet that create labelling risk.","Touchez les allégations du nouveau paquet d’Alvorada qui créent un risque d’étiquetage."),
  sents:_(["Contains wheat and soy.","Healthy choice for growing kids!","100 % natural.","Best before: see side of pack.","Made in Campinas, Brazil."],["Contient du blé et du soja.","Le bon choix santé pour les enfants !","100 % naturel.","À consommer de préférence avant : voir côté.","Fabriqué à Campinas, Brésil."]),a:[1,2],
  w:_("Vague health and “natural” claims, especially aimed at children, are the ones regulators and courts challenge.","Les allégations vagues de santé et de « naturel », surtout envers les enfants, sont celles que contestent régulateurs et tribunaux.")}
 ]},

{id:"sasbm2l3",min:12,t:_("Ingredient supply chain and sourcing","Chaîne d’approvisionnement et ingrédients"),
 goals:_(["Report supply chain impacts","Identify priority ingredients","Link sourcing to water and climate risk"],["Publier les impacts de la chaîne d’approvisionnement","Identifier les ingrédients prioritaires","Relier l’approvisionnement aux risques eau et climat"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where most of the risk lives","Là où se trouve l’essentiel du risque"),slides:[
  {l:"icons",h:_("Two supply chain topics","Deux sujets d’approvisionnement"),items:[
   F("globe","Environmental and social impacts","Impacts environnementaux et sociaux","% of food ingredients certified to third-party standards; supplier audit findings and corrective actions.","% d’ingrédients certifiés par des tiers ; constats d’audit fournisseurs et actions correctives."),
   F("leaf","Ingredient sourcing","Approvisionnement en ingrédients","% sourced from regions with high water stress; priority ingredients and their climate and environmental risks.","% issu de régions à fort stress hydrique ; ingrédients prioritaires et leurs risques climatiques et environnementaux.")]},
  {l:"bars",h:_("Alvorada’s priority ingredients (share of spend)","Ingrédients prioritaires d’Alvorada (part des achats)"),rows:[
   {lab:_("Coffee","Café"),v:100,val:"34 %"},{lab:_("Cocoa","Cacao"),v:62,val:"21 %"},{lab:_("Wheat","Blé"),v:53,val:"18 %"},{lab:_("Soy","Soja"),v:35,val:"12 %"},{lab:_("Palm oil","Huile de palme"),v:21,val:"7 %"}],
   note:_("These five are 92 % of ingredient spend. Coffee and cocoa carry the most climate risk; soy, cocoa and palm the most deforestation risk.","Ces cinq représentent 92 % des achats d’ingrédients. Café et cacao portent le plus de risque climatique ; soja, cacao et palme le plus de risque de déforestation.")}]},
 N(_("Alvorada bought 60,000 t of cocoa, of which 27,000 t was certified to a third-party standard. Percentage certified?","Alvorada a acheté 60 000 t de cacao, dont 27 000 t certifiées par un tiers. Pourcentage certifié ?"),45,0,"%",_("27,000 / 60,000 = 45 %. Report it per ingredient and say which standards count.","27 000 / 60 000 = 45 %. À publier par ingrédient, en précisant les référentiels retenus.")),
 {k:"mcq",q:_("Which ingredient should Alvorada describe first under ingredient sourcing?","Quel ingrédient Alvorada doit-elle décrire en premier sous approvisionnement en ingrédients ?"),
  o:_(["Coffee: largest spend and high climate risk","Salt: cheap and widely available","Sugar: on every label","Vanilla: the most expensive per kilo"],["Le café : premier achat et fort risque climatique","Le sel : bon marché et disponible","Le sucre : sur chaque étiquette","La vanille : la plus chère au kilo"]),a:0,
  w:_("Priority comes from the size of the exposure and the risk, not from unit price or visibility.","La priorité vient de la taille de l’exposition et du risque, pas du prix unitaire ni de la visibilité.")}
 ]}
],
quiz:[
 {q:_("Water stress for SASB metrics is usually defined with…","Le stress hydrique des indicateurs SASB se définit en général avec…"),o:_(["WRI Aqueduct","ISO 9001","The GHG Protocol","Local weather apps"],["Aqueduct du WRI","ISO 9001","Le GHG Protocol","Des applis météo"]),a:0,w:_("High baseline water stress.","Stress hydrique initial élevé.")},
 {q:_("Food safety metrics include…","Les indicateurs de sécurité sanitaire incluent…"),o:_(["Recalls and audit findings","Board diversity figures","Energy used per tonne","The number of brands"],["Rappels et constats d’audit","La diversité du conseil","L’énergie par tonne vendue","Le nombre de marques"]),a:0,w:_("Including GFSI schemes.","Dont les référentiels GFSI.")},
 {q:_("Packaging metrics ask for recyclable share and…","Les indicateurs d’emballage demandent la part recyclable et…"),o:_(["Recycled or renewable content","The packaging colour","Supplier count","Shelf price"],["Le contenu recyclé ou renouvelable","La couleur","Le nombre de fournisseurs","Le prix en rayon"]),a:0,w:_("Input and end of life.","Entrée et fin de vie.")},
 {q:_("Priority ingredients are chosen by…","Les ingrédients prioritaires se choisissent par…"),o:_(["Exposure size and risk","Unit price","Label visibility","Alphabetical order"],["Taille d’exposition et risque","Prix unitaire","Visibilité sur l’étiquette","Ordre alphabétique"]),a:0,w:_("Where value is at stake.","Là où la valeur est en jeu.")}
]};

M[2]={id:"sasbm3",t:_("Using SASB well","Bien utiliser SASB"),
lessons:[
{id:"sasbm3l1",min:12,t:_("From SASB topics to your own materiality","Des sujets SASB à votre propre matérialité"),
 goals:_(["Use SASB as a starting point","Drop, keep or add topics with reasons","Handle several industries"],["Utiliser SASB comme point de départ","Retirer, garder ou ajouter des sujets avec des raisons","Gérer plusieurs industries"]),
 steps:[
 {k:"vis",v:"deck",h:_("A starting list, not the answer","Une liste de départ, pas la réponse"),slides:[
  {l:"flow",h:_("Three moves","Trois gestes"),steps:[
   {h:_("Map","Cartographier"),p:_("List the topics of every industry you are in.","Lister les sujets de chaque industrie où vous êtes.")},
   {h:_("Judge","Juger"),p:_("Test each one against your own facts and size.","Confronter chacun à vos faits et à votre taille.")},
   {h:_("Add","Ajouter"),p:_("Include material issues SASB does not list.","Ajouter les enjeux matériels que SASB ne liste pas.")}]},
  {l:"dialog",scene:_("Investor call preparation","Préparation d’un appel investisseurs"),lines:[
   say(MAR,"Two investors asked why we skip health and nutrition. They see sugar taxes coming.","Deux investisseurs demandent pourquoi nous omettons santé et nutrition. Ils voient venir des taxes sur le sucre."),
   say(RAF,"We judged it low because only biscuits are affected.","Nous l’avions jugé faible car seuls les biscuits sont concernés."),
   you("Biscuits are 38 % of revenue, and Brazil and Portugal both tax sugary products already. We should keep the topic and explain how we respond.","Les biscuits font 38 % du chiffre d’affaires, et le Brésil comme le Portugal taxent déjà les produits sucrés. Gardons le sujet et expliquons notre réponse.")]}]},
 {k:"mcq",q:_("Alvorada also runs 40 coffee shops, about 2 % of revenue. What should it do with the Restaurants standard?","Alvorada exploite aussi 40 cafés, environ 2 % du chiffre d’affaires. Que faire de la norme Restaurants ?"),
  o:_(["Consider its topics, and keep only the material ones","Report every Restaurants metric in full","Ignore it, as it is not the main industry","Report the coffee shops as Processed Foods"],["Examiner ses sujets et ne garder que les matériels","Publier tous les indicateurs Restaurants","L’ignorer, ce n’est pas l’industrie principale","Classer les cafés en Aliments transformés"]),a:0,
  w:_("A company in several industries considers each relevant standard, then judges materiality. A 2 % activity may yield little.","Une entreprise multi-industrie examine chaque norme pertinente, puis juge la matérialité. Une activité de 2 % pèse souvent peu.")},
 {k:"sort",q:_("Keep, drop or add, given Alvorada’s facts?","Garder, retirer ou ajouter, selon les faits d’Alvorada ?"),cats:_(["Keep (SASB topic, material)","Drop with reason","Add (not in SASB)"],["Garder (sujet SASB matériel)","Retirer avec raison","Ajouter (hors SASB)"]),
  items:[[_("Ingredient sourcing: coffee and cocoa","Approvisionnement : café et cacao"),0],[_("A Restaurants metric on food waste in 40 cafés","Un indicateur Restaurants sur le gaspillage dans 40 cafés"),1],[_("EU deforestation rules on soy and cocoa exports","Règles européennes sur la déforestation du soja et du cacao"),2],[_("Food safety","Sécurité sanitaire"),0]],
  w:_("SASB covers deforestation partly within supply chain topics; Alvorada may still give it a clear, dedicated disclosure because of its EU exposure.","SASB traite la déforestation en partie dans les sujets d’approvisionnement ; Alvorada peut lui consacrer une information dédiée vu son exposition européenne.")}
 ]},

{id:"sasbm3l2",min:12,t:_("Comparable data: protocols and intensities","Des données comparables : protocoles et intensités"),
 goals:_(["Follow a technical protocol","Normalise with activity metrics","Avoid common data errors"],["Suivre un protocole technique","Normaliser avec les indicateurs d’activité","Éviter les erreurs de données courantes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same metric, same rules","Même indicateur, mêmes règles"),slides:[
  {l:"icons",h:_("Common errors","Erreurs courantes"),items:[
   F("alert","Wrong boundary","Mauvais périmètre","Leaving out the Portuguese plant without saying so.","Omettre l’usine portugaise sans le dire."),
   F("scale","Mixed units","Unités mélangées","kWh in one site, GJ in another, added together.","kWh sur un site, GJ sur un autre, additionnés."),
   F("doc","Own definitions","Définitions maison","Calling a product “healthy” by an internal rule, not the protocol.","Qualifier un produit de « sain » selon une règle interne, pas le protocole."),
   F("chart","No denominator","Pas de dénominateur","Totals only, so peers of different size cannot be compared.","Seulement des totaux, impossibles à comparer entre pairs de tailles différentes.")]},
  {l:"bars",h:_("Water per tonne of product (m³/t)","Eau par tonne de produit (m³/t)"),rows:[
   {lab:_("Alvorada","Alvorada"),v:69,val:"2.75"},{lab:_("Peer A (larger)","Pair A (plus grand)"),v:100,val:"4.0"},{lab:_("Peer B (smaller)","Pair B (plus petit)"),v:55,val:"2.2"}],
   note:_("Totals would rank the larger peer worst; intensities show the real picture.","En totaux, le pair le plus grand serait le pire ; les intensités montrent la réalité.")}]},
 N(_("Alvorada withdrew 2,200 thousand m³ of water and sold 800,000 t of products. Water per tonne, in m³/t? (Two decimals.)","Alvorada a prélevé 2 200 milliers de m³ et vendu 800 000 t de produits. Eau par tonne, en m³/t ? (Deux décimales.)"),2.75,0.01,_("m³/t","m³/t"),_("2,200,000 / 800,000 = 2.75 m³/t.","2 200 000 / 800 000 = 2,75 m³/t.")),
 N(_("Energy: Campinas reports 90,000 MWh, the other sites 1,300,000 GJ. Total in GJ? (1 MWh = 3.6 GJ.)","Énergie : Campinas déclare 90 000 MWh, les autres sites 1 300 000 GJ. Total en GJ ? (1 MWh = 3,6 GJ.)"),1624000,0,"GJ",_("90,000 × 3.6 = 324,000 GJ; + 1,300,000 = 1,624,000 GJ. SASB asks for gigajoules.","90 000 × 3,6 = 324 000 GJ ; + 1 300 000 = 1 624 000 GJ. SASB demande des gigajoules."))
 ]},

{id:"sasbm3l3",min:11,t:_("How investors read a SASB disclosure","Comment les investisseurs lisent une publication SASB"),
 goals:_(["Build a usable SASB index","Explain omissions properly","Answer investor questions"],["Construire un index SASB utile","Justifier correctement les omissions","Répondre aux questions des investisseurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Make it easy to find","Rendre facile à trouver"),slides:[
  {l:"icons",h:_("A good SASB index","Un bon index SASB"),items:[
   F("doc","Code and metric","Code et indicateur","One row per metric, with the SASB code.","Une ligne par indicateur, avec le code SASB."),
   F("chart","Value or location","Valeur ou renvoi","The figure itself, or the exact page.","Le chiffre lui-même, ou la page exacte."),
   F("search","Omissions explained","Omissions expliquées","Not material, not available yet, or confidential, with a date to fix.","Non matériel, pas encore disponible ou confidentiel, avec une date."),
   F("check","Assurance noted","Assurance signalée","Which figures an assurer checked.","Les chiffres vérifiés par un tiers.")]}]},
 {k:"spot",q:_("Tap the index rows that an investor would reject.","Touchez les lignes d’index qu’un investisseur rejetterait."),
  sents:_(["FB-PF-140a.1: 2,200 thousand m³ withdrawn; 60.5 % in high water stress (page 41).","FB-PF-250a.2: “see our website”.","FB-PF-260a.1: omitted.","FB-PF-410a.1: 62,000 t of packaging; 31 % recycled or renewable; 70 % recyclable.","FB-PF-440a.1: not yet available; data system in place for 2027 report."],["FB-PF-140a.1 : 2 200 milliers de m³ prélevés ; 60,5 % en stress hydrique élevé (page 41).","FB-PF-250a.2 : « voir notre site ».","FB-PF-260a.1 : omis.","FB-PF-410a.1 : 62 000 t d’emballages ; 31 % recyclé ou renouvelable ; 70 % recyclable.","FB-PF-440a.1 : pas encore disponible ; système de collecte en place pour le rapport 2027."]),a:[1,2],
  w:_("A vague link and an unexplained omission give investors nothing. An omission with a reason and a date is acceptable.","Un renvoi vague et une omission sans explication n’apportent rien. Une omission motivée et datée est acceptable.")}
 ]}
],
quiz:[
 {q:_("A company in two industries should…","Une entreprise présente dans deux industries doit…"),o:_(["Consider both standards","Use only the largest","Pick its favourite","Invent a new one"],["Examiner les deux normes","N’utiliser que la plus grande","Choisir sa préférée","En inventer une"]),a:0,w:_("Then judge materiality.","Puis juger la matérialité.")},
 {q:_("Intensities divide a metric by…","Les intensités divisent un indicateur par…"),o:_(["An activity metric","The share price","The tax rate","The number of directors"],["Un indicateur d’activité","Le cours de bourse","Le taux d’impôt","Le nombre d’administrateurs"]),a:0,w:_("Such as tonnes sold.","Comme les tonnes vendues.")},
 {q:_("SASB energy metrics are reported in…","Les indicateurs SASB d’énergie sont publiés en…"),o:_(["Gigajoules","Barrels","Calories","Horsepower"],["Gigajoules","Barils","Calories","Chevaux-vapeur"]),a:0,w:_("1 MWh = 3.6 GJ.","1 MWh = 3,6 GJ.")},
 {q:_("An acceptable omission comes with…","Une omission acceptable s’accompagne…"),o:_(["A reason and a date","A logo","A hyperlink only","No comment"],["D’une raison et d’une date","D’un logo","D’un simple lien","D’aucun commentaire"]),a:0,w:_("So investors can follow up.","Pour que les investisseurs suivent.")}
]};

M[3]={id:"sasbm4",t:_("Review and exam preparation","Révision et préparation à l’examen"),
lessons:[
{id:"sasbm4l1",min:14,t:_("Reviewing Alvorada’s SASB disclosure","Relire la publication SASB d’Alvorada"),
 goals:_(["Test a draft against the standard","Prioritise corrections","Explain them to the team"],["Confronter un projet à la norme","Hiérarchiser les corrections","Les expliquer à l’équipe"]),
 steps:[
 {k:"vis",v:"deck",h:_("Five checks","Cinq contrôles"),slides:[
  {l:"icons",h:_("Before publishing","Avant publication"),items:[
   F("search","Right industries","Bonnes industries","Primary and secondary, checked against SICS.","Principale et secondaires, vérifiées avec SICS."),
   F("target","Topics judged","Sujets jugés","Each kept, dropped or added with a reason.","Chacun gardé, retiré ou ajouté avec une raison."),
   F("doc","Protocols followed","Protocoles suivis","Units, boundaries and definitions as written.","Unités, périmètres et définitions tels qu’écrits."),
   F("scale","Activity metrics","Indicateurs d’activité","Present, so intensities can be computed.","Présents, pour calculer les intensités."),
   F("check","Index clear","Index clair","Every metric answered or omission explained.","Chaque indicateur renseigné ou omission expliquée.")]}]},
 {k:"spot",q:_("Tap the sentences in the draft that need fixing.","Touchez les phrases du projet à corriger."),
  sents:_(["Primary industry: Processed Foods (SICS FB-PF).","Energy: 90,000 MWh at Campinas plus 1,300,000 GJ elsewhere, total 1,390,000.","Water: 60.5 % of withdrawals in high baseline water stress (WRI Aqueduct).","Products are “healthy” when the marketing team classifies them so.","Activity metrics: 800,000 t sold; 10 production facilities."],["Industrie principale : Aliments transformés (SICS FB-PF).","Énergie : 90 000 MWh à Campinas plus 1 300 000 GJ ailleurs, total 1 390 000.","Eau : 60,5 % des prélèvements en stress hydrique initial élevé (Aqueduct du WRI).","Les produits sont « sains » quand le marketing les classe ainsi.","Indicateurs d’activité : 800 000 t vendues ; 10 sites de production."]),a:[1,3],
  w:_("Mixed units give a meaningless total; an internal “healthy” label breaks the technical protocol.","Des unités mélangées donnent un total absurde ; un label « sain » interne enfreint le protocole technique.")}
 ]},

{id:"sasbm4l2",min:18,t:_("Problem set: SASB numbers","Série d’exercices : les chiffres SASB"),
 goals:_(["Compute shares and intensities","Convert units","Check results for sense"],["Calculer parts et intensités","Convertir les unités","Vérifier la cohérence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:_("Formulas for this set","Formules de cette série"),items:[
  F("chart","Share","Part","part ÷ total × 100","partie ÷ total × 100"),
  F("scale","Intensity","Intensité","metric ÷ activity metric","indicateur ÷ indicateur d’activité"),
  F("factory","Energy","Énergie","MWh × 3.6 = GJ","MWh × 3,6 = GJ")]}]},
 N(_("Problem 1. Of 1,624,000 GJ, 520,000 GJ came from renewable sources. Percentage renewable? (One decimal.)","Problème 1. Sur 1 624 000 GJ, 520 000 GJ sont renouvelables. Pourcentage renouvelable ? (Une décimale.)"),32,0.1,"%",_("520,000 / 1,624,000 = 32.0 %.","520 000 / 1 624 000 = 32,0 %.")),
 N(_("Problem 2. Energy per tonne: 1,624,000 GJ for 800,000 t sold. GJ per tonne? (Two decimals.)","Problème 2. Énergie par tonne : 1 624 000 GJ pour 800 000 t vendues. GJ par tonne ? (Deux décimales.)"),2.03,0.01,_("GJ/t","GJ/t"),_("1,624,000 / 800,000 = 2.03 GJ/t.","1 624 000 / 800 000 = 2,03 GJ/t.")),
 N(_("Problem 3. 62,000 t of packaging, of which 19,220 t is recycled or renewable. Percentage?","Problème 3. 62 000 t d’emballages, dont 19 220 t recyclées ou renouvelables. Pourcentage ?"),31,0,"%",_("19,220 / 62,000 = 31 %.","19 220 / 62 000 = 31 %.")),
 N(_("Problem 4. Recalls withdrew 410 t of the 800,000 t sold. Share in parts per million (ppm)?","Problème 4. Les rappels ont retiré 410 t sur 800 000 t vendues. Part en parties par million (ppm) ?"),512.5,0.5,"ppm",_("410 / 800,000 × 1,000,000 = 512.5 ppm. Small in volume, large in cost and reputation.","410 / 800 000 × 1 000 000 = 512,5 ppm. Faible en volume, lourd en coût et en réputation."))
 ]}
],
quiz:[
 {q:_("Adding MWh and GJ without conversion is…","Additionner des MWh et des GJ sans conversion est…"),o:_(["A protocol error","Acceptable","Required","Best practice"],["Une erreur de protocole","Acceptable","Exigé","Une bonne pratique"]),a:0,w:_("Convert to GJ.","Convertir en GJ.")},
 {q:_("A “healthy” label based on marketing’s view…","Un label « sain » fondé sur l’avis du marketing…"),o:_(["Breaks the protocol","Is fine if stated","Is required","Raises comparability"],["Enfreint le protocole","Convient s’il est indiqué","Est exigé","Améliore la comparabilité"]),a:0,w:_("Use the protocol’s criteria.","Utiliser les critères du protocole.")},
 {q:_("1,624,000 GJ for 800,000 t is…","1 624 000 GJ pour 800 000 t font…"),o:_(["2.03 GJ/t","0.49 GJ/t","20.3 GJ/t","203 GJ/t"],["2,03 GJ/t","0,49 GJ/t","20,3 GJ/t","203 GJ/t"]),a:0,w:_("Divide by tonnes.","Diviser par les tonnes.")},
 {q:_("Alvorada’s primary SICS industry is…","L’industrie SICS principale d’Alvorada est…"),o:_(["Processed Foods","Restaurants","Agricultural Products","Food Retailers"],["Aliments transformés","Restaurants","Produits agricoles","Distributeurs alimentaires"]),a:0,w:_("FB-PF.","FB-PF.")}
]};

const EX=[
 {q:_("The SASB Standards are organised by…","Les normes SASB sont organisées par…"),o:_(["Industry","Country","Company size","Stakeholder group"],["Industrie","Pays","Taille d’entreprise","Partie prenante"]),a:0,w:_("77 industries.","77 industries.")},
 {q:_("SICS has how many sectors?","SICS compte combien de secteurs ?"),o:_(["11","77","5","24"],["11","77","5","24"]),a:0,w:_("Covering 77 industries.","Pour 77 industries.")},
 {q:_("Since 2022 the SASB Standards are the responsibility of…","Depuis 2022, les normes SASB relèvent de…"),o:_(["The ISSB","GRI","The SEC","EFRAG"],["L’ISSB","GRI","La SEC","L’EFRAG"]),a:0,w:_("Through the IFRS Foundation.","Via la Fondation IFRS.")},
 {q:_("Under IFRS S1, SASB disclosure topics must be…","Selon IFRS S1, les sujets SASB doivent être…"),o:_(["Referred to and considered","Copied out in full","Left out entirely","Audited by SASB"],["Consultés et examinés","Recopiés intégralement","Ignorés","Audités par SASB"]),a:0,w:_("Then materiality is judged.","Puis la matérialité est jugée.")},
 {q:_("What did the 2023 amendments change?","Qu’ont changé les amendements de 2023 ?"),o:_(["They removed US-specific references","They added impact materiality","They cut industries to 30","They made SASB mandatory"],["Ils ont retiré les références américaines","Ils ont ajouté la matérialité d’impact","Ils ont réduit les industries à 30","Ils ont rendu SASB obligatoire"]),a:0,w:_("International applicability.","Applicabilité internationale.")},
 {q:_("The proposed amendments to Processed Foods are…","Les amendements proposés à Aliments transformés sont…"),o:_(["Still under discussion","Final since 2023","Withdrawn","Mandatory in Brazil"],["Encore en discussion","Finaux depuis 2023","Retirés","Obligatoires au Brésil"]),a:0,w:_("Feedback discussed in 2026.","Retours examinés en 2026.")},
 {q:_("Which is NOT a building block of a SASB Standard?","Lequel n’est PAS une composante d’une norme SASB ?"),o:_(["Impact scores","Disclosure topics","Technical protocols","Activity metrics"],["Notes d’impact","Sujets de publication","Protocoles techniques","Indicateurs d’activité"]),a:0,w:_("SASB has no scoring.","SASB ne note pas.")},
 {q:_("In FB-PF-140a.1, “FB” is…","Dans FB-PF-140a.1, « FB » est…"),o:_(["The sector","The topic","The metric number","The country"],["Le secteur","Le sujet","Le numéro d’indicateur","Le pays"]),a:0,w:_("Food & Beverage.","Alimentation et boissons.")},
 {q:_("Activity metrics for Processed Foods include…","Les indicateurs d’activité des Aliments transformés incluent…"),o:_(["Weight of products sold","Number of shareholders","Share price","Advertising spend"],["Le poids des produits vendus","Le nombre d’actionnaires","Le cours de bourse","Les dépenses publicitaires"]),a:0,w:_("And number of production facilities.","Et le nombre de sites de production.")},
 {q:_("Which tool usually defines high baseline water stress?","Quel outil définit en général le stress hydrique élevé ?"),o:_(["WRI Aqueduct","ISO 14001","GHG Protocol","CDP scoring"],["Aqueduct du WRI","ISO 14001","GHG Protocol","Notation CDP"]),a:0,w:_("World Resources Institute.","World Resources Institute.")},
 {q:_("1,330 of 2,200 thousand m³ in high stress is…","1 330 sur 2 200 milliers de m³ en stress élevé font…"),o:_(["60.5 %","39.5 %","16.5 %","1.65 %"],["60,5 %","39,5 %","16,5 %","1,65 %"]),a:0,w:_("1,330 / 2,200.","1 330 / 2 200.")},
 {q:_("Food safety metrics include…","Les indicateurs de sécurité sanitaire incluent…"),o:_(["Recalls and GFSI audits","Pay of the board","Weight of packaging","Share in water stress"],["Rappels et audits GFSI","La rémunération du conseil","Le poids des emballages","Le stress hydrique"]),a:0,w:_("Recalls hit revenue and costs.","Les rappels frappent revenus et coûts.")},
 {q:_("Why does SASB ask about marketing to children?","Pourquoi SASB interroge-t-il le marketing envers les enfants ?"),o:_(["It creates legal and brand risk","It lowers energy use","It is a GRI requirement","It improves profit margins"],["Il crée un risque juridique","Il réduit l’énergie","C’est une exigence GRI","Il améliore les marges"]),a:0,w:_("Value-relevant risk.","Un risque qui touche la valeur.")},
 {q:_("Packaging metrics cover…","Les indicateurs d’emballage couvrent…"),o:_(["Weight and recycled content","Colour and font used","Names of suppliers","Prices on the shelf"],["Poids et contenu recyclé","Couleur et police","Noms des fournisseurs","Prix de vente en rayon"]),a:0,w:_("Input and end of life.","Entrée et fin de vie.")},
 {q:_("27,000 t certified out of 60,000 t of cocoa is…","27 000 t certifiées sur 60 000 t de cacao font…"),o:_(["45 %","27 %","55 %","4.5 %"],["45 %","27 %","55 %","4,5 %"]),a:0,w:_("27 / 60.","27 / 60.")},
 {q:_("Priority ingredients are those with…","Les ingrédients prioritaires sont ceux qui ont…"),o:_(["Large exposure and high risk","The highest unit price","The most label space","The oldest suppliers"],["Forte exposition et risque élevé","Le prix unitaire le plus haut","Le plus de place sur l’étiquette","Les fournisseurs les plus anciens"]),a:0,w:_("For Alvorada: coffee and cocoa first.","Pour Alvorada : café et cacao d’abord.")},
 {q:_("A material issue SASB does not list should be…","Un enjeu matériel absent de SASB doit être…"),o:_(["Added to the disclosure","Ignored","Reported to SASB","Hidden in a footnote"],["Ajouté à la publication","Ignoré","Signalé à SASB","Caché dans une note"]),a:0,w:_("SASB is a starting point.","SASB est un point de départ.")},
 {q:_("A company in two industries should…","Une entreprise sur deux industries doit…"),o:_(["Consider both standards","Use only the main one","Pick the shorter one","Merge them into one"],["Examiner les deux normes","N’utiliser que la principale","Choisir la plus courte","Les fusionner"]),a:0,w:_("Then judge materiality.","Puis juger la matérialité.")},
 {q:_("2,200,000 m³ for 800,000 t is…","2 200 000 m³ pour 800 000 t font…"),o:_(["2.75 m³/t","0.36 m³/t","27.5 m³/t","1.75 m³/t"],["2,75 m³/t","0,36 m³/t","27,5 m³/t","1,75 m³/t"]),a:0,w:_("Divide by tonnes.","Diviser par les tonnes.")},
 {q:_("90,000 MWh equals…","90 000 MWh équivalent à…"),o:_(["324,000 GJ","25,000 GJ","90,000 GJ","3,240 GJ"],["324 000 GJ","25 000 GJ","90 000 GJ","3 240 GJ"]),a:0,w:_("× 3.6.","× 3,6.")},
 {q:_("Why compare intensities rather than totals?","Pourquoi comparer des intensités plutôt que des totaux ?"),o:_(["Companies differ in size","Totals are secret","Intensities are always lower","SASB bans totals"],["Les tailles d’entreprise diffèrent","Les totaux sont secrets","Les intensités sont plus basses","SASB interdit les totaux"]),a:0,w:_("Activity metrics make them comparable.","Les indicateurs d’activité rendent comparable.")},
 {q:_("Which index entry would an investor accept?","Quelle ligne d’index un investisseur accepterait-il ?"),o:_(["“Not yet available; system ready for 2027”","“See our website”","“Omitted”","“Confidential” with no reason"],["« Indisponible ; prêt pour 2027 »","« Voir notre site »","« Omis »","« Confidentiel » sans raison"]),a:0,w:_("A reason and a date.","Une raison et une date.")},
 {q:_("Classifying products as “healthy” by internal rules…","Qualifier des produits de « sains » selon des règles internes…"),o:_(["Breaks the technical protocol","Is encouraged","Is required by S2","Improves comparability"],["Enfreint le protocole technique","Est encouragé","Est exigé par S2","Améliore la comparabilité"]),a:0,w:_("Use the protocol’s definitions.","Utiliser les définitions du protocole.")},
 {q:_("Alvorada’s soy suppliers fall under which SASB industry?","Les fournisseurs de soja d’Alvorada relèvent de quelle industrie SASB ?"),o:_(["Agricultural Products","Processed Foods","Restaurants","Chemicals"],["Produits agricoles","Aliments transformés","Restaurants","Chimie"]),a:0,w:_("Useful for supply chain analysis.","Utile pour l’analyse de la chaîne.")},
 {q:_("410 t recalled out of 800,000 t sold is about…","410 t rappelées sur 800 000 t vendues font environ…"),o:_(["513 ppm","51 ppm","5,125 ppm","0.5 ppm"],["513 ppm","51 ppm","5 125 ppm","0,5 ppm"]),a:0,w:_("410 / 800,000 × 10⁶.","410 / 800 000 × 10⁶.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.sasb={id:"sasb",label:_("REPORTING STANDARDS · SASB","NORMES DE REPORTING · SASB"),
 t:_("SASB Standards in Practice","Les normes SASB en pratique"),
 d:_("How the 77 industry standards work, how to read a metric, and how to apply the Processed Foods standard topic by topic: energy, water, packaging, food safety, nutrition, labelling and ingredient sourcing. Then materiality judgement, comparable data, a usable SASB index and a review of a real-looking draft.","Le fonctionnement des 77 normes sectorielles, la lecture d’un indicateur, puis la norme Aliments transformés sujet par sujet : énergie, eau, emballage, sécurité sanitaire, nutrition, étiquetage et ingrédients. Ensuite le jugement de matérialité, des données comparables, un index SASB utile et la relecture d’un projet réaliste."),
 case:{icon:"☕",name:"Alvorada Foods",h:_("Investors want the industry metrics","Les investisseurs veulent les indicateurs sectoriels"),p:_("After its first ISSB-based report, Alvorada Foods is asked for its SASB Processed Foods metrics. You build the disclosure, from the right industry to a clean index.","Après son premier rapport fondé sur l’ISSB, Alvorada Foods doit fournir ses indicateurs SASB Aliments transformés. Vous construisez la publication, de la bonne industrie à un index propre.")},
 certDisc:_("Independent training by Ankaa Partners. Not affiliated with or endorsed by the IFRS Foundation or the ISSB.","Formation indépendante d’Ankaa Partners. Sans lien avec la Fondation IFRS ou l’ISSB, ni approuvée par elles."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).sasb=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("sasb");
})();
