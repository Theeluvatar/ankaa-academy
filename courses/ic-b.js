/* Carbon standards course, extension (Dec 2026): ISO 14064-1 in depth, ISO 14064-3 verification,
   ISO 14064-2 projects, ISO 14067 method and ISO 14068-1 management plan. Loaded after ic.js.
   Requirements are paraphrased; the standards are not reproduced. Figures follow the existing Cordova case. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.ic; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

/* ---------- Module 1: ISO 14064-1 in depth ---------- */
mod("icm1").lessons.splice(1,0,
{id:"icm1l1b",min:12,t:_("Significant indirect emissions and categories 5 and 6","Émissions indirectes significatives et catégories 5 et 6"),
 goals:_(["Define and apply significance criteria for indirect emissions","Place emissions in categories 5 and 6","Justify every exclusion"],["Définir et appliquer des critères de significativité pour les émissions indirectes","Classer les émissions dans les catégories 5 et 6","Justifier chaque exclusion"]),
 steps:[
 {k:"vis",v:"deck",h:_("ISO 14064-1 asks you to decide what matters","L’ISO 14064-1 demande de décider ce qui compte"),slides:[
  {l:"flow",h:_("Six categories","Six catégories"),steps:[
   {h:_("1 Direct","1 Directes"),p:_("Emissions and removals from sources the organization owns or controls.","Émissions et absorptions des sources détenues ou contrôlées.")},
   {h:_("2 Imported energy","2 Énergie importée"),p:_("Electricity, steam, heat and cooling bought in.","Électricité, vapeur, chaleur et froid achetés.")},
   {h:_("3 Transport","3 Transport"),p:_("Goods in and out, business travel, commuting.","Marchandises entrantes et sortantes, déplacements, trajets domicile-travail.")},
   {h:_("4 Products used","4 Produits utilisés"),p:_("Purchased goods, capital goods, waste disposal services.","Biens achetés, biens d’équipement, services de traitement des déchets.")},
   {h:_("5 Use of products sold","5 Utilisation des produits vendus"),p:_("Use stage and end of life of what the organization sells.","Phase d’utilisation et fin de vie de ce que l’organisation vend.")},
   {h:_("6 Other","6 Autres"),p:_("Indirect emissions that fit no other category.","Émissions indirectes qui n’entrent dans aucune autre catégorie.")}]},
  {l:"icons",h:_("Typical significance criteria","Critères de significativité courants"),items:[
   {ic:"chart",h:_("Magnitude","Ampleur"),p:_("Share of the total, often with a numeric threshold.","Part du total, souvent avec un seuil chiffré.")},
   {ic:"target",h:_("Influence","Influence"),p:_("How far the organization can reduce them.","Dans quelle mesure l’organisation peut les réduire.")},
   {ic:"alert",h:_("Risk or opportunity","Risque ou opportunité"),p:_("Exposure to regulation, customers or costs.","Exposition à la réglementation, aux clients ou aux coûts.")},
   {ic:"doc",h:_("Sector guidance","Lignes directrices sectorielles"),p:_("What peers and programmes expect to see.","Ce qu’attendent les pairs et les programmes.")}]},
  {l:"big",kick:_("Cordova’s rule","La règle de Cordova"),big:_("An indirect source is significant if it exceeds 1% of the total, or if the customer asks for it, or if Cordova can strongly influence it.","Une source indirecte est significative si elle dépasse 1 % du total, si le client la demande, ou si Cordova peut fortement l’influencer."),sub:_("The criteria and every exclusion are documented and explained in the report.","Les critères et chaque exclusion sont documentés et expliqués dans le rapport.")}]},
 {k:"sort",q:_("Which category?","Quelle catégorie ?"),cats:_(["Category 3","Category 4","Category 5"],["Catégorie 3","Catégorie 4","Catégorie 5"]),
  items:[[_("Trucks delivering steel bar to Monterrey","Camions qui livrent les barres d’acier à Monterrey"),0],[_("Producing the steel Cordova buys","Production de l’acier acheté par Cordova"),1],[_("Recycling of valves at the end of their life","Recyclage des vannes en fin de vie"),2],[_("Employees driving to the plant","Trajets des salariés vers l’usine"),0],[_("Landfill of Cordova’s mixed waste","Mise en décharge des déchets mélangés de Cordova"),1]]},
 {k:"num",q:_("Business travel is 210 tCO₂e. Cordova’s total is 43,300 tCO₂e. What share is that?","Les déplacements professionnels représentent 210 tCO₂e pour un total de 43 300 tCO₂e. Quelle part cela fait-il ?"),a:0.48,tol:0.01,unit:_("%","%"),
  w:_("210 ÷ 43,300 = 0.48%, under the 1% threshold. It can be excluded if no other criterion applies, with the justification disclosed.","210 ÷ 43 300 = 0,48 %, sous le seuil de 1 %. Elle peut être exclue si aucun autre critère ne s’applique, avec justification publiée.")},
 {k:"mcq",q:_("Cordova’s valves use no energy in service. Can category 5 be excluded?","Les vannes de Cordova ne consomment aucune énergie en service. Peut-on exclure la catégorie 5 ?"),
  o:_(["Yes, if shown insignificant and justified","Yes, without any explanation","No, category 5 is always required","No, it must equal category 4"],["Oui, si non significative et justifiée","Oui, sans aucune explication","Non, la catégorie 5 est toujours exigée","Non, elle doit égaler la catégorie 4"]),a:0,
  w:_("Indirect categories are quantified where significant. End-of-life steel recycling may still be worth estimating; the reasoning goes in the report.","Les catégories indirectes sont quantifiées si elles sont significatives. Le recyclage de l’acier en fin de vie peut mériter une estimation ; le raisonnement figure au rapport.")}
 ]},
{id:"icm1l1c",min:12,t:_("Base year, recalculation, removals and uncertainty","Année de référence, recalcul, absorptions et incertitude"),
 goals:_(["Set a base year and a recalculation policy","Decide when the base year must be recalculated","Report biogenic CO₂, removals and uncertainty correctly"],["Fixer une année de référence et une politique de recalcul","Décider quand recalculer l’année de référence","Déclarer correctement le CO₂ biogénique, les absorptions et l’incertitude"]),
 steps:[
 {k:"vis",v:"deck",h:_("Making years comparable","Rendre les années comparables"),slides:[
  {l:"icons",h:_("Triggers for recalculating the base year","Déclencheurs du recalcul de l’année de référence"),items:[
   {ic:"factory",h:_("Structural change","Changement de structure"),p:_("Acquisitions, divestments, outsourcing or insourcing.","Acquisitions, cessions, externalisation ou internalisation.")},
   {ic:"doc",h:_("Method change","Changement de méthode"),p:_("New factors or calculation methods that change results.","Nouveaux facteurs ou méthodes qui modifient les résultats.")},
   {ic:"x",h:_("Errors","Erreurs"),p:_("Discovery of significant errors.","Découverte d’erreurs significatives.")}]},
  {l:"compare",neutral:true,h:_("Report separately, never net","Déclarer à part, jamais en net"),
   left:{h:_("Separate lines","Lignes séparées"),items:_(["Biogenic CO₂ from burning wood pallets","Removals, such as trees planted on Cordova’s land"],["CO₂ biogénique issu de la combustion de palettes","Absorptions, comme les arbres plantés sur le terrain de Cordova"])},
   right:{h:_("Not in the inventory total","Hors du total de l’inventaire"),items:_(["Carbon credits bought","Avoided emissions claimed for customers"],["Crédits carbone achetés","Émissions évitées revendiquées pour les clients"])}},
  {l:"big",kick:_("Uncertainty","Incertitude"),big:_("ISO 14064-1 asks to assess uncertainty in quantification and report it. Large uncertainty on steel factors is normal; hiding it is not.","L’ISO 14064-1 demande d’évaluer et de déclarer l’incertitude de la quantification. Une forte incertitude sur les facteurs de l’acier est normale ; la cacher ne l’est pas."),sub:_("Primary data from suppliers is the main way to reduce it.","Les données primaires des fournisseurs sont le principal moyen de la réduire.")}]},
 {k:"num",q:_("Cordova buys a forge that emits 2,600 tCO₂e a year. Its base-year total was 43,300 tCO₂e and its policy recalculates above 5%. By what percentage does the acquisition change the base year?","Cordova rachète une forge qui émet 2 600 tCO₂e par an. Son année de référence totalise 43 300 tCO₂e et sa politique recalcule au-delà de 5 %. De quel pourcentage l’acquisition modifie-t-elle l’année de référence ?"),a:6,tol:0.05,unit:_("%","%"),
  w:_("2,600 ÷ 43,300 = 6.0%, above 5%: the base year is recalculated to include the forge as if it had been owned then.","2 600 ÷ 43 300 = 6,0 %, au-dessus de 5 % : l’année de référence est recalculée en incluant la forge comme si elle avait été détenue.")},
 {k:"mcq",q:_("Cordova planted trees that absorb an estimated 40 tCO₂ a year. How is this reported?","Cordova a planté des arbres qui absorbent environ 40 tCO₂ par an. Comment le déclarer ?"),
  o:_(["As removals, apart from emissions","Subtracted from category 1 emissions","Sold as a carbon credit","Not reported at all"],["Comme absorptions, à part des émissions","Déduites des émissions de catégorie 1","Vendues comme crédit carbone","Pas déclarées du tout"]),a:0,
  w:_("Removals are quantified and reported separately. They are not netted against emissions in the inventory.","Les absorptions sont quantifiées et déclarées séparément. Elles ne sont pas déduites des émissions dans l’inventaire.")},
 {k:"sort",q:_("Recalculate the base year or not? Cordova’s threshold is 5%.","Recalculer l’année de référence ou non ? Le seuil de Cordova est de 5 %."),cats:_(["Recalculate","Do not recalculate"],["Recalculer","Ne pas recalculer"]),
  items:[[_("Acquiring a forge worth 6% of the base year","Rachat d’une forge valant 6 % de l’année de référence"),0],[_("Production grows by 10%","La production augmente de 10 %"),1],[_("An error found that understated steel by 8%","Une erreur qui sous-estimait l’acier de 8 %"),0],[_("A hot summer raises cooling use by 2%","Un été chaud augmente la climatisation de 2 %"),1]]}
 ]},
{id:"icm1l1d",min:11,t:_("The GHG report under ISO 14064-1","Le rapport GES selon l’ISO 14064-1"),
 goals:_(["List what the GHG report must contain","Present emissions by gas and by category","Prepare a report a verifier can test"],["Lister ce que doit contenir le rapport GES","Présenter les émissions par gaz et par catégorie","Préparer un rapport vérifiable"]),
 steps:[
 {k:"vis",v:"deck",h:_("What the reader must find","Ce que le lecteur doit trouver"),slides:[
  {l:"icons",h:_("Core contents","Contenu essentiel"),items:[
   {ic:"doc",h:_("Who, when, what","Qui, quand, quoi"),p:_("Organization, responsible person, period, organizational and reporting boundaries.","Organisation, responsable, période, périmètres organisationnel et de déclaration.")},
   {ic:"chart",h:_("Figures","Chiffres"),p:_("Direct emissions by gas, indirect by category, biogenic CO₂ and removals apart, in tCO₂e.","Émissions directes par gaz, indirectes par catégorie, CO₂ biogénique et absorptions à part, en tCO₂e.")},
   {ic:"search",h:_("Methods","Méthodes"),p:_("Methods and factors, GWP source, exclusions with reasons, base year and recalculations, uncertainty.","Méthodes et facteurs, source des PRG, exclusions motivées, année de référence et recalculs, incertitude.")},
   {ic:"check",h:_("Statement","Déclaration"),p:_("That the report is prepared to ISO 14064-1, and whether it was verified, at which level of assurance.","Que le rapport suit l’ISO 14064-1, et s’il a été vérifié, à quel niveau d’assurance.")}]},
  {l:"bars",h:_("Cordova by category (tCO₂e)","Cordova par catégorie (tCO₂e)"),rows:[
   {lab:_("Category 1 Direct","Catégorie 1 Directes"),v:2400,val:_("2,400","2 400")},
   {lab:_("Category 2 Imported energy","Catégorie 2 Énergie importée"),v:6800,val:_("6,800","6 800")},
   {lab:_("Category 3 Transport","Catégorie 3 Transport"),v:3100,val:_("3,100","3 100")},
   {lab:_("Category 4 Products used","Catégorie 4 Produits utilisés"),v:31000,val:_("31,000","31 000")}]}]},
 {k:"spot",q:_("Read Cordova’s draft report. Tap what a verifier would challenge.","Lisez le projet de rapport de Cordova. Touchez ce qu’un vérificateur contesterait.") ,
  sents:_(["Direct emissions are 2,400 tCO₂e: 2,310 CO₂, 40 CH₄ and 50 N₂O in CO₂e, using IPCC AR6 values.","Category 4 is 31,000 tCO₂e minus 5,000 t of credits, giving 26,000.","Business travel was excluded as it is 0.48% of the total.","GWP values are from the IPCC Fifth Assessment Report for refrigerants and the Sixth for all other gases."],["Les émissions directes sont de 2 400 tCO₂e : 2 310 de CO₂, 40 de CH₄ et 50 de N₂O en CO₂e, avec les valeurs AR6 du GIEC.","La catégorie 4 vaut 31 000 tCO₂e moins 5 000 t de crédits, soit 26 000.","Les déplacements professionnels sont exclus car ils pèsent 0,48 % du total.","Les PRG proviennent du cinquième rapport du GIEC pour les fluides et du sixième pour les autres gaz."]),a:[1,3],
  w:_("Credits never reduce inventory figures. Mixing GWP sources breaks consistency; one source is used and stated.","Les crédits ne réduisent jamais les chiffres de l’inventaire. Mélanger les sources de PRG rompt la cohérence ; une seule source est utilisée et indiquée.")},
 {k:"num",q:_("What share of Cordova’s total is category 4?","Quelle part du total de Cordova représente la catégorie 4 ?"),a:71.6,tol:0.1,unit:_("%","%"),
  w:_("31,000 ÷ 43,300 = 71.6%.","31 000 ÷ 43 300 = 71,6 %.")}
 ]});

/* ---------- New module: verification with ISO 14064-3 ---------- */
const ver={id:"icm4",t:_("Verification and validation: ISO 14064-3","Vérification et validation : ISO 14064-3"),lessons:[
{id:"icm4l1",min:12,t:_("Levels of assurance and materiality","Niveaux d’assurance et seuil de signification"),
 goals:_(["Tell reasonable from limited assurance","Apply a materiality threshold","Tell verification from validation"],["Distinguer assurance raisonnable et limitée","Appliquer un seuil de signification","Distinguer vérification et validation"]),
 steps:[
 {k:"vis",v:"deck",h:_("How much confidence, at what threshold","Quel degré de confiance, à quel seuil"),slides:[
  {l:"compare",neutral:true,h:_("Two levels of assurance","Deux niveaux d’assurance"),
   left:{h:_("Reasonable","Raisonnable"),items:_(["Extensive testing of data and controls","Positive opinion: the statement is fairly stated"],["Tests approfondis des données et des contrôles","Opinion positive : la déclaration est présentée sincèrement"])},
   right:{h:_("Limited","Limitée"),items:_(["Fewer procedures, mostly analysis and enquiry","Negative opinion: nothing has come to our attention"],["Moins de procédures, surtout analyses et entretiens","Opinion négative : rien n’a attiré notre attention"])}},
  {l:"icons",h:_("Verification or validation","Vérification ou validation"),items:[
   {ic:"clock",h:_("Verification","Vérification"),p:_("Historical: last year’s GHG statement.","Historique : la déclaration GES de l’an dernier.")},
   {ic:"target",h:_("Validation","Validation"),p:_("Forward-looking: a project’s expected reductions or a planned method.","Prospective : les réductions attendues d’un projet ou une méthode prévue.")},
   {ic:"check",h:_("Agreed-upon procedures","Procédures convenues"),p:_("Specific checks agreed with the client, no opinion given.","Contrôles précis convenus avec le client, sans opinion.")}]},
  {l:"big",kick:_("Materiality","Seuil de signification"),big:_("A misstatement is material if it could change the decisions of intended users. Quantitatively, verifiers often use 5% of the total for reasonable assurance.","Une anomalie est significative si elle peut changer les décisions des utilisateurs visés. En chiffres, les vérificateurs retiennent souvent 5 % du total en assurance raisonnable."),sub:_("Qualitative matters, such as a deliberate omission, can be material at any size.","Des éléments qualitatifs, comme une omission délibérée, peuvent être significatifs quelle que soit leur taille.")}]},
 {k:"num",q:_("Cordova’s total is 43,300 tCO₂e with a 5% materiality threshold. What is the threshold in tCO₂e?","Le total de Cordova est de 43 300 tCO₂e avec un seuil de 5 %. Quel est le seuil en tCO₂e ?"),a:2165,tol:1,unit:_("tCO₂e","tCO₂e"),
  w:_("43,300 × 0.05 = 2,165 tCO₂e.","43 300 × 0,05 = 2 165 tCO₂e.")},
 {k:"num",q:_("The verifier finds three uncorrected errors: +900, −250 and +1,400 tCO₂e. What is the net misstatement as a percentage of the total?","Le vérificateur relève trois erreurs non corrigées : +900, −250 et +1 400 tCO₂e. Quelle est l’anomalie nette en pourcentage du total ?"),a:4.7,tol:0.05,unit:_("%","%"),
  w:_("900 − 250 + 1,400 = 2,050; ÷ 43,300 = 4.7%. Just below 5%, but the verifier will also look at the errors gross and ask for corrections.","900 − 250 + 1 400 = 2 050 ; ÷ 43 300 = 4,7 %. Juste sous 5 %, mais le vérificateur regardera aussi les erreurs en brut et demandera des corrections.")},
 {k:"mcq",q:_("The customer asks for “reasonable assurance”. What does that mean for Cordova?","Le client demande une « assurance raisonnable ». Qu’est-ce que cela implique pour Cordova ?"),
  o:_(["More testing and a positive opinion","A shorter, cheaper review","A self-declaration","No site visit"],["Plus de tests et une opinion positive","Une revue plus courte et moins chère","Une auto-déclaration","Aucune visite de site"]),a:0,
  w:_("Reasonable assurance needs more evidence than limited assurance and ends in a positive-form opinion.","L’assurance raisonnable exige plus de preuves que l’assurance limitée et se conclut par une opinion positive.")}
 ]},
{id:"icm4l2",min:12,t:_("The verification process","Le déroulement de la vérification"),
 goals:_(["Follow the steps from agreement to statement","Prepare evidence a verifier will sample","Read a verification statement"],["Suivre les étapes de l’accord à la déclaration","Préparer des preuves que le vérificateur échantillonnera","Lire une déclaration de vérification"]),
 steps:[
 {k:"vis",v:"deck",h:_("From contract to opinion","Du contrat à l’opinion"),slides:[
  {l:"flow",h:_("The steps","Les étapes"),steps:[
   {h:_("Agreement","Accord"),p:_("Objectives, criteria, scope, level of assurance, materiality.","Objectifs, critères, périmètre, niveau d’assurance, seuil.")},
   {h:_("Strategic analysis and risk","Analyse stratégique et risques"),p:_("Where errors are most likely and most costly.","Là où les erreurs sont les plus probables et les plus coûteuses.")},
   {h:_("Plans","Plans"),p:_("Verification plan and evidence-gathering plan with sampling.","Plan de vérification et plan de collecte des preuves avec échantillonnage.")},
   {h:_("Evidence","Preuves"),p:_("Site visit, data tracing, recalculation, interviews.","Visite de site, traçage des données, recalcul, entretiens.")},
   {h:_("Opinion and statement","Opinion et déclaration"),p:_("After independent review within the verification body.","Après revue indépendante au sein de l’organisme de vérification.")}]},
  {l:"big",kick:_("Who can verify","Qui peut vérifier"),big:_("Verification bodies are usually accredited to ISO 14065, with team competence guided by ISO 14066.","Les organismes de vérification sont généralement accrédités selon l’ISO 14065, avec des compétences d’équipe encadrées par l’ISO 14066."),sub:_("Customers often require accreditation; a consultant who helped build the inventory cannot verify it.","Les clients exigent souvent l’accréditation ; un consultant qui a aidé à construire l’inventaire ne peut pas le vérifier.")}]},
 {k:"order",q:_("Order the verification of Cordova’s inventory.","Ordonnez la vérification de l’inventaire de Cordova."),
  items:_(["Agree scope, criteria, assurance level and materiality","Analyse where misstatement risks are highest","Write the verification and sampling plans","Visit the site and trace data to invoices and meters","Evaluate findings against materiality","Issue the verification statement after independent review"],["Convenir du périmètre, des critères, du niveau d’assurance et du seuil","Analyser où les risques d’anomalie sont les plus élevés","Rédiger les plans de vérification et d’échantillonnage","Visiter le site et remonter les données aux factures et compteurs","Évaluer les constats au regard du seuil","Émettre la déclaration après revue indépendante"])},
 {k:"multi",q:_("Which evidence should Sofía prepare for the site visit? Select all that apply.","Quelles preuves Sofía doit-elle préparer pour la visite ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Electricity invoices matching the 16,190 MWh","Steel purchase records by supplier and tonnage","Sources of every emission factor used","A press release announcing carbon neutrality"],["Factures d’électricité correspondant aux 16 190 MWh","Achats d’acier par fournisseur et tonnage","Sources de chaque facteur d’émission utilisé","Un communiqué annonçant la neutralité carbone"]),a:[0,1,2],
  w:_("The verifier traces figures to source documents and checks factors. Claims are not evidence.","Le vérificateur remonte les chiffres aux documents sources et contrôle les facteurs. Une allégation n’est pas une preuve.")},
 {k:"mcq",q:_("The consultant who built Cordova’s inventory offers to verify it at a discount. What is the problem?","Le consultant qui a construit l’inventaire propose de le vérifier à prix réduit. Quel est le problème ?"),
  o:_(["Lack of independence","The discounted price","He is based abroad","Nothing at all"],["Le manque d’indépendance","Le prix réduit proposé","Il est basé à l’étranger","Aucun problème"]),a:0,
  w:_("A verifier cannot check work they produced. Impartiality is a core principle of ISO 14064-3 and ISO 14065.","Un vérificateur ne peut pas contrôler un travail qu’il a produit. L’impartialité est un principe central de l’ISO 14064-3 et de l’ISO 14065.")}
 ]}
]};

/* ---------- New module: projects with ISO 14064-2 ---------- */
const prj={id:"icm5",t:_("Reduction projects: ISO 14064-2","Projets de réduction : ISO 14064-2"),lessons:[
{id:"icm5l1",min:12,t:_("Baseline, additionality and leakage","Scénario de référence, additionnalité et fuites"),
 goals:_(["Select and justify a baseline scenario","Quantify reductions against the baseline","Account for leakage"],["Choisir et justifier un scénario de référence","Quantifier les réductions par rapport à la référence","Tenir compte des fuites"]),
 steps:[
 {k:"vis",v:"deck",h:_("What would have happened anyway?","Que se serait-il passé de toute façon ?"),slides:[
  {l:"flow",h:_("Quantifying a project","Quantifier un projet"),steps:[
   {h:_("Project boundary","Périmètre du projet"),p:_("Sources, sinks and reservoirs controlled by, related to or affected by the project.","Sources, puits et réservoirs maîtrisés par le projet, liés à lui ou affectés par lui.")},
   {h:_("Baseline scenario","Scénario de référence"),p:_("The most plausible situation without the project, justified.","La situation la plus plausible sans le projet, justifiée.")},
   {h:_("Project emissions","Émissions du projet"),p:_("What is emitted with the project in place.","Ce qui est émis avec le projet en place.")},
   {h:_("Leakage","Fuites"),p:_("Emissions shifted outside the boundary because of the project.","Émissions déplacées hors du périmètre à cause du projet.")},
   {h:_("Reductions","Réductions"),p:_("Baseline − project − leakage.","Référence − projet − fuites.")}]},
  {l:"sim",h:_("Heat recovery project at the paint oven","Projet de récupération de chaleur au four de peinture"),intro:_("Reductions = baseline − project − leakage (tCO₂e per year).","Réductions = référence − projet − fuites (tCO₂e par an)."),
   inputs:[{k:"b",lab:_("Baseline: gas burner alone","Référence : brûleur gaz seul"),min:500,max:2000,step:10,v:1200},{k:"p",lab:_("Project: burner with heat recovery","Projet : brûleur avec récupération"),min:200,max:1500,step:10,v:750},{k:"l",lab:_("Leakage","Fuites"),min:0,max:200,step:5,v:30}],
   outs:[{lab:_("Reductions","Réductions"),f:"Math.max(0,b-p-l)",d:0,unit:_("tCO₂e","tCO₂e"),max:1500}],
   note:_("Leakage here: extra electricity for the heat exchanger fans.","Fuites ici : électricité supplémentaire des ventilateurs de l’échangeur.")}]},
 {k:"num",q:_("Baseline 1,200 tCO₂e, project 750 tCO₂e, leakage 30 tCO₂e. What are the reductions?","Référence 1 200 tCO₂e, projet 750 tCO₂e, fuites 30 tCO₂e. Quelles sont les réductions ?"),a:420,tol:0,unit:_("tCO₂e","tCO₂e"),
  w:_("1,200 − 750 − 30 = 420 tCO₂e a year.","1 200 − 750 − 30 = 420 tCO₂e par an.")},
 {k:"mcq",q:_("The oven was already scheduled for heat recovery under a government efficiency rule. What does that mean for selling credits?","La récupération de chaleur était déjà imposée par une règle publique d’efficacité. Qu’est-ce que cela implique pour vendre des crédits ?"),
  o:_(["The reductions are not additional","The credits are worth more","The baseline rises sharply","Nothing changes at all"],["Les réductions ne sont pas additionnelles","Les crédits valent davantage","La référence augmente fortement","Rien ne change du tout"]),a:0,
  w:_("If the reduction would happen anyway, for legal or economic reasons, it belongs in the baseline. Selling it as a credit would overstate impact.","Si la réduction aurait lieu de toute façon, pour des raisons légales ou économiques, elle fait partie de la référence. La vendre comme crédit surestimerait l’impact.")},
 {k:"sort",q:_("Source, sink or reservoir?","Source, puits ou réservoir ?"),cats:_(["Source","Sink","Reservoir"],["Source","Puits","Réservoir"]),
  items:[[_("The gas burner","Le brûleur gaz"),0],[_("A growing forest absorbing CO₂","Une forêt en croissance qui absorbe du CO₂"),1],[_("Carbon stored in a geological formation","Carbone stocké dans une formation géologique"),2],[_("A diesel forklift","Un chariot gazole"),0]]}
 ]},
{id:"icm5l2",min:11,t:_("Monitoring, permanence and validation of a project","Surveillance, permanence et validation d’un projet"),
 goals:_(["Write a monitoring plan","Manage the risk of reversal for removals","Know when validation and verification take place"],["Rédiger un plan de surveillance","Gérer le risque d’inversion pour les absorptions","Savoir quand ont lieu validation et vérification"]),
 steps:[
 {k:"vis",v:"deck",h:_("A project is judged twice","Un projet est jugé deux fois"),slides:[
  {l:"timeline",h:_("Project life cycle","Cycle de vie du projet"),ev:[
   {d:_("Before","Avant"),t:_("Project plan; validation of baseline, boundary and method","Plan de projet ; validation de la référence, du périmètre et de la méthode")},
   {d:_("Each year","Chaque année"),t:_("Monitoring under the plan: meters, data quality, records","Surveillance selon le plan : compteurs, qualité des données, enregistrements")},
   {d:_("Each period","Chaque période"),t:_("Verification of reductions achieved; credits issued by a programme","Vérification des réductions obtenues ; crédits émis par un programme")}]},
  {l:"big",kick:_("Permanence","Permanence"),big:_("Removals can be reversed: a forest can burn. Projects must assess and manage the risk, for example with buffer pools of unsold credits.","Les absorptions peuvent s’inverser : une forêt peut brûler. Les projets doivent évaluer et gérer ce risque, par exemple avec des réserves tampons de crédits non vendus."),sub:_("Reductions from the heat recovery project carry no such risk.","Les réductions du projet de récupération de chaleur ne présentent pas ce risque.")}]},
 {k:"multi",q:_("What belongs in the heat recovery monitoring plan? Select all that apply.","Que doit contenir le plan de surveillance de la récupération de chaleur ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Gas meter readings and calibration","Electricity used by the fans","Who records data and how often","The sales price of the credits"],["Relevés et étalonnage du compteur gaz","Électricité consommée par les ventilateurs","Qui enregistre les données et à quelle fréquence","Le prix de vente des crédits"]),a:[0,1,2],
  w:_("The plan covers parameters, methods, frequency, responsibilities and quality control, including leakage sources.","Le plan couvre les paramètres, méthodes, fréquences, responsabilités et contrôle qualité, y compris les sources de fuites.")},
 {k:"num",q:_("A forest project removes 10,000 tCO₂ and puts 15% in a buffer pool. How many credits can be sold?","Un projet forestier absorbe 10 000 tCO₂ et place 15 % dans une réserve tampon. Combien de crédits peuvent être vendus ?"),a:8500,tol:0,unit:_("credits","crédits"),
  w:_("10,000 × 0.85 = 8,500.","10 000 × 0,85 = 8 500.")}
 ]}
]};

/* ---------- Module 2: ISO 14067 method ---------- */
mod("icm2").lessons.push(
{id:"icm2l2",min:12,t:_("Functional unit, system boundary and cut-off","Unité fonctionnelle, frontières du système et règles de coupure"),
 goals:_(["Choose a functional or declared unit","Draw cradle-to-gate and cradle-to-grave boundaries","Apply cut-off criteria and document them"],["Choisir une unité fonctionnelle ou déclarée","Tracer des frontières du berceau à la porte et du berceau à la tombe","Appliquer et documenter les règles de coupure"]),
 steps:[
 {k:"vis",v:"deck",h:_("Define what you measure before you measure it","Définir ce que l’on mesure avant de mesurer"),slides:[
  {l:"compare",neutral:true,h:_("Full or partial footprint","Empreinte complète ou partielle"),
   left:{h:_("Full CFP, functional unit","CFP complète, unité fonctionnelle"),items:_(["Cradle to grave","Example: control flow in a water pipe for 25 years"],["Du berceau à la tombe","Exemple : réguler le débit d’une conduite d’eau pendant 25 ans"])},
   right:{h:_("Partial CFP, declared unit","CFP partielle, unité déclarée"),items:_(["Cradle to gate, or another part of the life cycle","Example: one 4-inch gate valve at the factory gate"],["Du berceau à la porte, ou une autre partie du cycle de vie","Exemple : une vanne-opercule de 4 pouces à la sortie d’usine"])}},
  {l:"flow",h:_("The valve’s cradle-to-gate boundary","Les frontières du berceau à la porte de la vanne"),steps:[
   {h:_("Raw materials","Matières premières"),p:_("Steel, paint, packaging.","Acier, peinture, emballage.")},
   {h:_("Inbound transport","Transport entrant"),p:_("Steel and castings to Monterrey.","Acier et pièces moulées jusqu’à Monterrey.")},
   {h:_("Manufacturing","Fabrication"),p:_("Machining, assembly, painting, testing.","Usinage, assemblage, peinture, essais.")},
   {h:_("Gate","Porte"),p:_("Packed valve ready to ship.","Vanne emballée prête à expédier.")}]},
  {l:"big",kick:_("Cut-off","Règles de coupure"),big:_("Small inputs can be excluded only under criteria set in advance, such as less than 1% of mass and of emissions, and the total excluded must be stated.","Les petits intrants ne peuvent être exclus que selon des critères fixés à l’avance, comme moins de 1 % de la masse et des émissions, et le total exclu doit être indiqué."),sub:_("Excluding the paint because it is “small” fails if paint has a high factor per kilogram.","Exclure la peinture parce qu’elle est « petite » échoue si elle a un facteur élevé par kilogramme.")}]},
 {k:"sort",q:_("Inside the cradle-to-gate boundary or not?","Dans les frontières du berceau à la porte ou non ?"),cats:_(["Inside","Outside"],["Dedans","Dehors"]),
  items:[[_("Steel production","Production de l’acier"),0],[_("Painting the valve body","Peinture du corps de vanne"),0],[_("Shipping the valve to the customer","Expédition de la vanne au client"),1],[_("Recycling the valve after 25 years","Recyclage de la vanne après 25 ans"),1],[_("Pressure testing at Cordova","Essai de pression chez Cordova"),0]]},
 {k:"num",q:_("The valve’s packaging weighs 0.2 kg in a total product mass of 19.5 kg. What share of mass is that?","L’emballage de la vanne pèse 0,2 kg pour une masse totale de 19,5 kg. Quelle part de la masse cela représente-t-il ?"),a:1.03,tol:0.02,unit:_("%","%"),
  w:_("0.2 ÷ 19.5 = 1.03%, just above a 1% mass cut-off: it stays in.","0,2 ÷ 19,5 = 1,03 %, juste au-dessus d’un seuil de 1 % : il reste inclus.")},
 {k:"mcq",q:_("The customer asks for a functional unit, but Cordova only knows its own process. What should Cordova provide?","Le client demande une unité fonctionnelle, mais Cordova ne connaît que son propre procédé. Que doit fournir Cordova ?"),
  o:_(["A partial CFP with a declared unit","A full CFP with guessed use data","No footprint at all","The plant’s total divided by sales"],["Une CFP partielle avec une unité déclarée","Une CFP complète avec un usage supposé","Aucune empreinte","Le total de l’usine divisé par les ventes"]),a:0,
  w:_("A cradle-to-gate partial CFP is valid under ISO 14067 if labelled as such. The customer adds use and end of life in its own study.","Une CFP partielle du berceau à la porte est valable selon l’ISO 14067 si elle est désignée comme telle. Le client ajoute utilisation et fin de vie dans sa propre étude.")}
 ]},
{id:"icm2l3",min:12,t:_("Allocation and product category rules","Allocation et règles par catégorie de produits"),
 goals:_(["Apply the allocation hierarchy","Allocate shared emissions by mass","Use a product category rule where one exists"],["Appliquer la hiérarchie d’allocation","Allouer des émissions partagées par la masse","Utiliser une règle par catégorie de produits quand elle existe"]),
 steps:[
 {k:"vis",v:"deck",h:_("When one process makes several products","Quand un procédé fabrique plusieurs produits"),slides:[
  {l:"flow",h:_("The allocation hierarchy","La hiérarchie d’allocation"),steps:[
   {h:_("Avoid","Éviter"),p:_("Sub-divide the process with separate meters, or expand the system.","Subdiviser le procédé avec des compteurs séparés, ou élargir le système.")},
   {h:_("Physical","Physique"),p:_("Allocate by mass, volume or energy where it reflects the relationship.","Allouer par masse, volume ou énergie quand cela reflète la relation.")},
   {h:_("Other","Autre"),p:_("Economic value, as a last resort.","Valeur économique, en dernier recours.")}]},
  {l:"bars",h:_("Paint line output last year (tonnes)","Production de la ligne de peinture l’an dernier (tonnes)"),rows:[
   {lab:_("Gate valves","Vannes-opercules"),v:1800,val:_("1,800","1 800")},
   {lab:_("Brackets","Supports"),v:1200,val:_("1,200","1 200")}],
   note:_("The paint oven emitted 900 tCO₂e. There is one shared gas meter.","Le four de peinture a émis 900 tCO₂e. Il n’y a qu’un compteur gaz commun.")},
  {l:"big",kick:_("Product category rules","Règles par catégorie de produits"),big:_("A PCR sets the unit, boundary, cut-off and allocation for a product group so that footprints are comparable.","Une PCR fixe l’unité, les frontières, la coupure et l’allocation pour un groupe de produits, afin que les empreintes soient comparables."),sub:_("ISO 14067 asks to use relevant PCRs where they exist.","L’ISO 14067 demande d’utiliser les PCR pertinentes quand elles existent.")}]},
 {k:"num",q:_("Allocate the 900 tCO₂e paint oven emissions by mass. How much goes to the valves?","Allouez par la masse les 900 tCO₂e du four de peinture. Combien reviennent aux vannes ?"),a:540,tol:0,unit:_("tCO₂e","tCO₂e"),
  w:_("1,800 ÷ 3,000 = 60%; 900 × 0.6 = 540 tCO₂e.","1 800 ÷ 3 000 = 60 % ; 900 × 0,6 = 540 tCO₂e.")},
 {k:"mcq",q:_("Cordova could install a sub-meter on the oven zone used only for valves. What does ISO 14067 prefer?","Cordova pourrait poser un sous-compteur sur la zone du four réservée aux vannes. Que préfère l’ISO 14067 ?"),
  o:_(["Sub-metering, which avoids allocation","Mass allocation, which is simpler","Economic allocation by revenue","Allocating all to brackets"],["Le sous-comptage, qui évite l’allocation","L’allocation massique, plus simple","L’allocation économique par chiffre d’affaires","Tout allouer aux supports"]),a:0,
  w:_("Avoiding allocation through sub-division comes first in the hierarchy.","Éviter l’allocation par subdivision vient en premier dans la hiérarchie.")},
 {k:"sort",q:_("Which step of the hierarchy?","Quelle étape de la hiérarchie ?"),cats:_(["Avoid allocation","Physical allocation","Economic allocation"],["Éviter l’allocation","Allocation physique","Allocation économique"]),
  items:[[_("Separate meters for each product line","Compteurs séparés pour chaque ligne"),0],[_("Shared oven split by tonnes painted","Four commun réparti par tonnes peintes"),1],[_("Shared overheads split by sales value","Frais communs répartis par chiffre d’affaires"),2]]}
 ]},
{id:"icm2l4",min:11,t:_("The CFP study report and communication","Le rapport d’étude CFP et la communication"),
 goals:_(["List what the CFP study report contains","Report fossil, biogenic and land-use emissions separately","Communicate a footprint without misleading"],["Lister le contenu du rapport d’étude CFP","Déclarer séparément les émissions fossiles, biogéniques et liées aux terres","Communiquer une empreinte sans induire en erreur"]),
 steps:[
 {k:"vis",v:"deck",h:_("A number needs its context","Un chiffre a besoin de son contexte"),slides:[
  {l:"icons",h:_("The study report includes","Le rapport d’étude comprend"),items:[
   {ic:"doc",h:_("Goal and scope","Objectif et champ"),p:_("Unit, boundary, cut-off, allocation, PCR used, period.","Unité, frontières, coupure, allocation, PCR utilisée, période.")},
   {ic:"chart",h:_("Results","Résultats"),p:_("Total and by life-cycle stage; fossil, biogenic and land-use change separately.","Total et par étape du cycle de vie ; fossile, biogénique et changement d’affectation des terres séparément.")},
   {ic:"search",h:_("Data and limits","Données et limites"),p:_("Data quality, share of primary data, assumptions, sensitivity.","Qualité des données, part de données primaires, hypothèses, sensibilité.")}]},
  {l:"compare",neutral:true,h:_("Communicating the valve’s footprint","Communiquer l’empreinte de la vanne"),
   left:{h:_("Clear","Clair"),items:_(["46 kgCO₂e per 4-inch gate valve, cradle to gate, ISO 14067, 2026 data, 82% from steel"],["46 kgCO₂e par vanne-opercule de 4 pouces, du berceau à la porte, ISO 14067, données 2026, 82 % liés à l’acier"])},
   right:{h:_("Misleading","Trompeur"),items:_(["Our valve has the lowest footprint on the market","No unit, no boundary, no comparison basis"],["Notre vanne a l’empreinte la plus faible du marché","Ni unité, ni frontières, ni base de comparaison"])}}]},
 {k:"mcq",q:_("A competitor’s valve shows 38 kgCO₂e. Can Cordova say its 46 kg valve is worse?","La vanne d’un concurrent affiche 38 kgCO₂e. Cordova peut-elle dire que sa vanne de 46 kg est moins bonne ?"),
  o:_(["Only if both use the same unit, boundary and rules","Yes, 46 is more than 38","No, footprints can never be compared","Yes, if both are cradle to gate"],["Seulement si unité, frontières et règles sont identiques","Oui, 46 est supérieur à 38","Non, les empreintes ne sont jamais comparables","Oui, si les deux sont du berceau à la porte"]),a:0,
  w:_("Comparisons need the same functional or declared unit, boundary, data rules and PCR. Otherwise the numbers do not compare.","Les comparaisons exigent la même unité, les mêmes frontières, les mêmes règles de données et la même PCR. Sinon les chiffres ne se comparent pas.")},
 {k:"multi",q:_("Which must be reported separately in the CFP study? Select all that apply.","Que faut-il déclarer séparément dans l’étude CFP ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Fossil GHG emissions","Biogenic emissions and removals","Emissions from direct land-use change","The sales price of the valve"],["Les émissions fossiles","Les émissions et absorptions biogéniques","Les émissions liées au changement direct d’affectation des terres","Le prix de vente de la vanne"]),a:[0,1,2],
  w:_("ISO 14067 asks for these to be documented separately so users understand what drives the result.","L’ISO 14067 demande de les documenter séparément pour que les utilisateurs comprennent ce qui détermine le résultat.")}
 ]});

/* ---------- Module 3: ISO 14068-1 management plan ---------- */
mod("icm3").lessons.push(
{id:"icm3l3",min:13,t:_("The carbon neutrality management plan and the claim","Le plan de gestion de la neutralité carbone et l’allégation"),
 goals:_(["Build the plan required by ISO 14068-1","Size offsetting to residual emissions only","Word a claim that holds up, including under EU consumer rules"],["Construire le plan exigé par l’ISO 14068-1","Dimensionner la compensation aux seules émissions résiduelles","Formuler une allégation solide, y compris au regard des règles européennes de consommation"]),
 steps:[
 {k:"vis",v:"deck",h:_("Neutrality is a pathway, not a purchase","La neutralité est une trajectoire, pas un achat"),slides:[
  {l:"flow",h:_("What ISO 14068-1 requires","Ce qu’exige l’ISO 14068-1"),steps:[
   {h:_("Commitment","Engagement"),p:_("Top management commits; the subject is defined: the whole organization or one product.","La direction s’engage ; le sujet est défini : toute l’organisation ou un produit.")},
   {h:_("Quantify","Quantifier"),p:_("Footprint to ISO 14064-1 or ISO 14067, including significant indirect emissions.","Empreinte selon l’ISO 14064-1 ou l’ISO 14067, y compris les émissions indirectes significatives.")},
   {h:_("Management plan","Plan de gestion"),p:_("Reduction targets and actions on a pathway consistent with limiting warming to 1.5 °C.","Objectifs et actions de réduction sur une trajectoire compatible avec une limitation du réchauffement à 1,5 °C.")},
   {h:_("Offset residual","Compenser le résiduel"),p:_("Credits meeting quality criteria, retired, not double counted.","Crédits répondant aux critères de qualité, retirés, sans double comptage.")},
   {h:_("Report and claim","Rapport et allégation"),p:_("Carbon neutrality report; claim with period, subject and verification type.","Rapport de neutralité carbone ; allégation avec période, sujet et type de vérification.")}]},
  {l:"bars",h:_("Cordova’s plan (tCO₂e)","Le plan de Cordova (tCO₂e)"),rows:[
   {lab:_("Base year total","Total de l’année de référence"),v:43300,val:_("43,300","43 300")},
   {lab:_("Renewable electricity","Électricité renouvelable"),v:6000,val:_("−6,000","−6 000")},
   {lab:_("Scrap-based steel for half of purchases","Acier à base de ferraille pour la moitié des achats"),v:11000,val:_("−11,000","−11 000")},
   {lab:_("Heat recovery and other measures","Récupération de chaleur et autres mesures"),v:1300,val:_("−1,300","−1 300")}]},
  {l:"big",kick:_("EU consumer rules","Règles européennes de consommation"),big:_("Since 27 September 2026, EU rules ban telling consumers that a product has a neutral, reduced or positive climate impact on the basis of offsetting.","Depuis le 27 septembre 2026, les règles européennes interdisent d’affirmer aux consommateurs qu’un produit a un impact climatique neutre, réduit ou positif sur la base de la compensation."),sub:_("ISO 14068-1 conformity does not lift that ban. Business-to-business claims still need care and evidence.","La conformité à l’ISO 14068-1 ne lève pas cette interdiction. Les allégations entre entreprises demandent toujours prudence et preuves.")}]},
 {k:"num",q:_("After the reductions shown, how many tCO₂e remain to offset?","Après les réductions indiquées, combien de tCO₂e restent à compenser ?"),a:25000,tol:0,unit:_("tCO₂e","tCO₂e"),
  w:_("43,300 − 6,000 − 11,000 − 1,300 = 25,000 tCO₂e.","43 300 − 6 000 − 11 000 − 1 300 = 25 000 tCO₂e.")},
 {k:"num",q:_("What percentage reduction from the base year does the plan achieve?","Quelle réduction en pourcentage par rapport à l’année de référence le plan obtient-il ?"),a:42.3,tol:0.1,unit:_("%","%"),
  w:_("18,300 ÷ 43,300 = 42.3%. The plan must show further reductions over time, not a fixed offset volume.","18 300 ÷ 43 300 = 42,3 %. Le plan doit montrer des réductions continues dans le temps, pas un volume fixe de compensation.")},
 {k:"spot",q:_("Cordova’s draft claim. Tap what would not hold up.","Le projet d’allégation de Cordova. Touchez ce qui ne tiendrait pas.") ,
  sents:_(["Cordova Components’ Monterrey site achieved carbon neutrality for 2026 in accordance with ISO 14068-1, with third-party verification.","Our gate valves are climate neutral for consumers across the EU.","Emissions were cut by 42% from the base year; 25,000 tCO₂e of residual emissions were offset with retired credits listed in the report.","We are carbon neutral forever."],["Le site de Monterrey de Cordova Components a atteint la neutralité carbone pour 2026 conformément à l’ISO 14068-1, avec vérification par tierce partie.","Nos vannes sont neutres pour le climat pour les consommateurs de toute l’UE.","Les émissions ont baissé de 42 % par rapport à l’année de référence ; 25 000 tCO₂e résiduelles ont été compensées par des crédits retirés listés dans le rapport.","Nous sommes neutres en carbone pour toujours."]),a:[1,3],
  w:_("Offset-based neutrality claims on products are banned for EU consumers, and a claim must name its period.","Les allégations de neutralité fondées sur la compensation sont interdites pour les produits vendus aux consommateurs européens, et une allégation doit préciser sa période.")}
 ]});

/* ---------- Insert new modules and update quizzes, description, exam ---------- */
const i1=C.modules.findIndex(m=>m.id==="icm1"); C.modules.splice(i1+1,0,ver,prj);
ver.quiz=[
{q:_("Limited assurance ends with…","L’assurance limitée se conclut par…"),o:_(["A negative-form opinion","A positive-form opinion","No conclusion","A certificate"],["Une opinion négative","Une opinion positive","Aucune conclusion","Un certificat"]),a:0,w:_("“Nothing has come to our attention.”","« Rien n’a attiré notre attention. »")},
{q:_("Validation looks at…","La validation porte sur…"),o:_(["Forward-looking claims","Last year’s data","Invoices only","The auditor’s fee"],["Des déclarations prospectives","Les données de l’an dernier","Les factures seulement","Les honoraires"]),a:0,w:_("Verification looks back.","La vérification regarde en arrière.")},
{q:_("Verification bodies are usually accredited to…","Les organismes de vérification sont généralement accrédités selon…"),o:_(["ISO 14065","ISO 9001","ISO 14001","ISO 45001"],["ISO 14065","ISO 9001","ISO 14001","ISO 45001"]),a:0,w:_("With competence per ISO 14066.","Avec compétences selon l’ISO 14066.")},
{q:_("A 5% threshold on 43,300 tCO₂e is…","Un seuil de 5 % sur 43 300 tCO₂e vaut…"),o:_(["2,165 tCO₂e","4,330 tCO₂e","216 tCO₂e","865 tCO₂e"],["2 165 tCO₂e","4 330 tCO₂e","216 tCO₂e","865 tCO₂e"]),a:0,w:_("43,300 × 0.05.","43 300 × 0,05.")}];
prj.quiz=[
{q:_("Project reductions equal…","Les réductions d’un projet sont égales à…"),o:_(["Baseline − project − leakage","Project − baseline","Baseline + leakage","Credits sold per year"],["Référence − projet − fuites","Projet − référence","Référence + fuites","Crédits vendus par an"]),a:0,w:_("ISO 14064-2.","ISO 14064-2.")},
{q:_("A reduction required by law anyway is…","Une réduction imposée de toute façon par la loi est…"),o:_(["Not additional","Doubly additional","A removal","Permanent"],["Non additionnelle","Doublement additionnelle","Une absorption","Permanente"]),a:0,w:_("It belongs in the baseline.","Elle fait partie de la référence.")},
{q:_("Buffer pools manage the risk of…","Les réserves tampons gèrent le risque…"),o:_(["Reversal","Leakage","Inflation","Low prices"],["D’inversion","De fuites","D’inflation","De prix bas"]),a:0,w:_("For removals.","Pour les absorptions.")},
{q:_("A forest absorbing CO₂ is a…","Une forêt qui absorbe du CO₂ est…"),o:_(["Sink","Source","Leakage","Baseline"],["Un puits","Une source","Une fuite","Une référence"]),a:0,w:_("Sources emit, sinks remove.","Les sources émettent, les puits absorbent.")}];
C.d=_("ISO 14064-1, 14064-2, 14064-3, 14067 and 14068-1 on one Mexican manufacturer: the six inventory categories and significance criteria, base year and recalculation, removals and uncertainty, the GHG report, levels of assurance and materiality, the verification process, reduction projects with baseline and leakage, product footprints with units, boundaries, cut-off and allocation, the study report, and a carbon neutrality management plan with claims that hold up.","L’ISO 14064-1, 14064-2, 14064-3, 14067 et 14068-1 sur un fabricant mexicain : les six catégories de l’inventaire et les critères de significativité, année de référence et recalcul, absorptions et incertitude, rapport GES, niveaux d’assurance et seuil de signification, déroulement de la vérification, projets de réduction avec référence et fuites, empreintes produit avec unités, frontières, coupure et allocation, rapport d’étude, et plan de gestion de la neutralité carbone avec des allégations solides.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ic; if(X) X.push(
{q:_("How many categories does ISO 14064-1 use?","Combien de catégories l’ISO 14064-1 utilise-t-elle ?"),o:_(["Six","Three","Four","Fifteen"],["Six","Trois","Quatre","Quinze"]),a:0,w:_("Direct plus five indirect.","Directes plus cinq indirectes.")},
{q:_("Category 5 covers…","La catégorie 5 couvre…"),o:_(["Use of products sold","Purchased goods","Imported energy","Business travel"],["L’utilisation des produits vendus","Les biens et services achetés","L’énergie importée sur site","Les déplacements professionnels"]),a:0,w:_("Use stage and end of life.","Utilisation et fin de vie.")},
{q:_("Removals are reported…","Les absorptions sont déclarées…"),o:_(["Separately","Netted from category 1","As credits","Not at all"],["Séparément","Déduites de la catégorie 1","Comme crédits","Pas du tout"]),a:0,w:_("Never netted.","Jamais en net.")},
{q:_("Which triggers a base-year recalculation?","Qu’est-ce qui déclenche un recalcul de l’année de référence ?"),o:_(["A significant acquisition","Normal production growth","An unusually warm summer","A new chief executive"],["Une acquisition significative","La hausse de production","Un été chaud","Un nouveau dirigeant"]),a:0,w:_("Structural change above the threshold.","Changement de structure au-delà du seuil.")},
{q:_("Reasonable assurance gives…","L’assurance raisonnable donne…"),o:_(["A positive opinion","A negative opinion","No opinion","A rating"],["Une opinion positive","Une opinion négative","Aucune opinion","Une notation"]),a:0,w:_("More evidence than limited.","Plus de preuves que la limitée.")},
{q:_("Leakage in a project is…","Les fuites d’un projet sont…"),o:_(["Emissions shifted outside the boundary","Gas escaping from pipes only","Credits sold twice","Baseline emissions"],["Des émissions déplacées hors du périmètre","Seulement du gaz qui s’échappe","Des crédits vendus deux fois","Les émissions de référence"]),a:0,w:_("Subtracted from reductions.","Déduites des réductions.")},
{q:_("A partial CFP uses…","Une CFP partielle utilise…"),o:_(["A declared unit","A functional unit","No unit","A monetary unit"],["Une unité déclarée","Une unité fonctionnelle","Aucune unité","Une unité monétaire"]),a:0,w:_("For example cradle to gate.","Par exemple du berceau à la porte.")},
{q:_("The first step of the allocation hierarchy is…","La première étape de la hiérarchie d’allocation est…"),o:_(["Avoid allocation","Economic allocation","Mass allocation","Equal split"],["Éviter l’allocation","L’allocation économique","L’allocation massique","Le partage égal"]),a:0,w:_("By sub-division or system expansion.","Par subdivision ou extension du système.")},
{q:_("Under ISO 14068-1, offsetting covers…","Selon l’ISO 14068-1, la compensation couvre…"),o:_(["Residual emissions only","All emissions from day one","Only scope 1","Future emissions"],["Les émissions résiduelles seulement","Toutes les émissions dès le départ","Seulement le scope 1","Les émissions futures"]),a:0,w:_("After reductions.","Après les réductions.")},
{q:_("Since September 2026, EU consumer rules ban product claims of climate neutrality based on…","Depuis septembre 2026, les règles européennes interdisent les allégations de neutralité climatique des produits fondées sur…"),o:_(["Offsetting","Renewable power","Recycled steel","Efficiency"],["La compensation","L’électricité renouvelable","L’acier recyclé","L’efficacité"]),a:0,w:_("Directive (EU) 2024/825.","Directive (UE) 2024/825.")}
);
})();
