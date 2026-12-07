/* GRI track, course 4 extension (Dec 2026): disclosure-by-disclosure mapping to ESRS E1 and IFRS S2,
   where the frameworks differ, one dataset for three reports, and a review series. Loaded after g4.js.
   Case: Aurelia Packaging. ESRS numbering follows the 2023 delegated act; check the simplified ESRS for changes. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.g4; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("g4m2").lessons.push(
{id:"g4m2l3",min:13,t:_("Mapping GRI to ESRS E1, disclosure by disclosure","Correspondance GRI – ESRS E1, information par information"),
 goals:_(["Match GRI climate and energy disclosures to ESRS E1","Spot what ESRS asks beyond GRI","Plan the extra data Aurelia needs"],["Faire correspondre les informations climat et énergie GRI à l’ESRS E1","Repérer ce que l’ESRS demande au-delà de GRI","Planifier les données supplémentaires nécessaires à Aurelia"]),
 steps:[
 {k:"vis",v:"deck",h:_("Most of the work is reusable","L’essentiel du travail est réutilisable"),slides:[
  {l:"flow",h:_("Main correspondences (ESRS 2023 numbering)","Principales correspondances (numérotation ESRS 2023)"),steps:[
   {h:_("Transition plan","Plan de transition"),p:_("GRI 102 transition plan ↔ ESRS E1-1.","Plan de transition GRI 102 ↔ ESRS E1-1.")},
   {h:_("Energy","Énergie"),p:_("GRI 302-1 / GRI 103 ↔ ESRS E1-5, with the energy mix and fossil, nuclear and renewable split.","GRI 302-1 / GRI 103 ↔ ESRS E1-5, avec le mix et la répartition fossile, nucléaire, renouvelable.")},
   {h:_("Gross emissions","Émissions brutes"),p:_("GRI 305-1 to 305-3 / GRI 102 ↔ ESRS E1-6, scopes 1, 2 and 3 and total.","GRI 305-1 à 305-3 / GRI 102 ↔ ESRS E1-6, scopes 1, 2 et 3 et total.")},
   {h:_("Removals and credits","Absorptions et crédits"),p:_("Reported apart in both ↔ ESRS E1-7.","Publiés à part dans les deux ↔ ESRS E1-7.")},
   {h:_("Financial effects","Effets financiers"),p:_("GRI 201-2 ↔ ESRS E1-9 anticipated financial effects, which go much further.","GRI 201-2 ↔ ESRS E1-9 effets financiers attendus, bien plus détaillés.")}]},
  {l:"compare",neutral:true,h:_("What ESRS E1 adds for Aurelia","Ce que l’ESRS E1 ajoute pour Aurelia"),
   left:{h:_("Already in the GRI dataset","Déjà dans les données GRI"),items:_(["Scope 1, 2 and 3 in tCO₂e, energy in MWh, reduction targets"],["Scopes 1, 2 et 3 en tCO₂e, énergie en MWh, objectifs de réduction"])},
   right:{h:_("New work","Travail nouveau"),items:_(["GHG intensity per net revenue","Energy intensity for high climate impact sectors","Monetised anticipated financial effects of physical and transition risks"],["Intensité GES par chiffre d’affaires net","Intensité énergétique pour les secteurs à fort impact climatique","Effets financiers attendus chiffrés des risques physiques et de transition"])}}]},
 {k:"match",q:_("Match each GRI disclosure to its ESRS E1 counterpart.","Associez chaque information GRI à son équivalent ESRS E1."),
  pairs:_([["GRI 302-1 Energy consumption","ESRS E1-5"],["GRI 305-1 Direct emissions","ESRS E1-6"],["GRI 201-2 Financial implications of climate change","ESRS E1-9"],["Carbon credits reported apart","ESRS E1-7"]],[["GRI 302-1 Consommation d’énergie","ESRS E1-5"],["GRI 305-1 Émissions directes","ESRS E1-6"],["GRI 201-2 Implications financières du changement climatique","ESRS E1-9"],["Crédits carbone publiés à part","ESRS E1-7"]])},
 {k:"num",q:_("ESRS E1 needs 72 datapoints for Aurelia. Its GRI dataset already holds 58 of them. What share can be reused?","L’ESRS E1 exige 72 points de données pour Aurelia. Ses données GRI en contiennent déjà 58. Quelle part est réutilisable ?"),a:80.6,tol:0.1,unit:_("%","%"),
  w:_("58 ÷ 72 = 80.6%. The 14 gaps are mostly financial effects and intensities.","58 ÷ 72 = 80,6 %. Les 14 manques portent surtout sur les effets financiers et les intensités.")},
 {k:"num",q:_("Aurelia’s gross emissions are 96,000 tCO₂e and net revenue is €1.2 billion. What is the GHG intensity in tCO₂e per € million?","Les émissions brutes d’Aurelia sont de 96 000 tCO₂e pour un chiffre d’affaires net de 1,2 milliard d’euros. Quelle est l’intensité GES en tCO₂e par million d’euros ?"),a:80,tol:0.1,unit:_("tCO₂e/€m","tCO₂e/M€"),
  w:_("96,000 ÷ 1,200 = 80 tCO₂e per € million.","96 000 ÷ 1 200 = 80 tCO₂e par million d’euros.")}
 ]});

mod("g4m3").lessons.push(
{id:"g4m3l3",min:12,t:_("Mapping GRI to IFRS S2","Correspondance GRI – IFRS S2"),
 goals:_(["Match GRI climate disclosures to IFRS S2","Explain the measurement choices IFRS S2 adds","Prepare the investor version from the same data"],["Faire correspondre les informations climat GRI à l’IFRS S2","Expliquer les choix de mesure qu’ajoute l’IFRS S2","Préparer la version investisseurs à partir des mêmes données"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same tonnes, different reader","Mêmes tonnes, autre lecteur"),slides:[
  {l:"icons",h:_("Where IFRS S2 meets GRI","Où l’IFRS S2 rejoint GRI"),items:[
   {ic:"factory",h:_("Scopes 1, 2 and 3","Scopes 1, 2 et 3"),p:_("Measured with the GHG Protocol in both; IFRS S2 asks for scope 3 by category and the measurement approach.","Mesurés selon le GHG Protocol dans les deux ; l’IFRS S2 demande le scope 3 par catégorie et l’approche de mesure.")},
   {ic:"target",h:_("Targets and transition plan","Objectifs et plan de transition"),p:_("GRI 102 and IFRS S2 both ask how targets are set and whether credits are used.","GRI 102 et l’IFRS S2 demandent comment les objectifs sont fixés et si des crédits sont utilisés.")},
   {ic:"coin",h:_("Financial effects","Effets financiers"),p:_("IFRS S2 asks for current and anticipated effects on financial position, performance and cash flows.","L’IFRS S2 demande les effets actuels et attendus sur la situation financière, la performance et les flux de trésorerie.")},
   {ic:"chart",h:_("Industry metrics","Indicateurs sectoriels"),p:_("Industry-based metrics drawn from SASB, which GRI does not require.","Indicateurs sectoriels tirés du SASB, que GRI n’exige pas.")}]},
  {l:"compare",neutral:true,h:_("The materiality lens","Le prisme de matérialité"),
   left:{h:_("GRI","GRI"),items:_(["Impacts on economy, environment and people","Report what is material for impacts"],["Impacts sur l’économie, l’environnement et les personnes","Publier ce qui est matériel pour les impacts"])},
   right:{h:_("IFRS S2","IFRS S2"),items:_(["Climate risks and opportunities that could affect the company’s prospects","Report what is material for investors"],["Risques et opportunités climatiques susceptibles d’affecter les perspectives de l’entreprise","Publier ce qui est matériel pour les investisseurs"])}}]},
 {k:"sort",q:_("Required by IFRS S2, by GRI, or by both?","Exigé par l’IFRS S2, par GRI, ou par les deux ?"),cats:_(["Both","IFRS S2 only","GRI only"],["Les deux","IFRS S2 seulement","GRI seulement"]),
  items:[[_("Gross scope 1 emissions","Émissions brutes du scope 1"),0],[_("Industry-based metrics from SASB","Indicateurs sectoriels du SASB"),1],[_("Impacts of a factory’s water use on local people","Impacts de l’eau d’une usine sur les riverains"),2],[_("Effect of a carbon price on future cash flows","Effet d’un prix du carbone sur les flux futurs"),1]]},
 {k:"num",q:_("Aurelia reports 9 of the 15 scope 3 categories as relevant and measured. What share is that?","Aurelia publie 9 des 15 catégories du scope 3 comme pertinentes et mesurées. Quelle part cela représente-t-il ?"),a:60,tol:0.1,unit:_("%","%"),
  w:_("9 ÷ 15 = 60%. Both frameworks expect the excluded categories to be explained.","9 ÷ 15 = 60 %. Les deux référentiels attendent une explication des catégories exclues.")},
 {k:"mcq",q:_("The Japanese customer asks for disclosures under Japan’s SSBJ standards. What helps most?","Le client japonais demande des informations selon les normes japonaises SSBJ. Qu’est-ce qui aide le plus ?"),
  o:_(["They build on IFRS S2, so the same climate data serves","Starting a separate inventory for Japan","Using only GRI wording","Refusing, as GRI is enough"],["Elles reposent sur l’IFRS S2 : les mêmes données servent","Créer un inventaire séparé pour le Japon","N’utiliser que la terminologie des normes GRI","Refuser, car le rapport GRI suffit"]),a:0,
  w:_("The SSBJ standards are built on the ISSB standards. One climate dataset, well documented, serves GRI, IFRS S2 and SSBJ.","Les normes SSBJ reposent sur les normes ISSB. Un seul jeu de données climat, bien documenté, sert GRI, l’IFRS S2 et la SSBJ.")}
 ]},
{id:"g4m3l4",min:14,t:_("Capstone: one dataset, three reports","Mise en situation : un jeu de données, trois rapports"),
 goals:_(["Design a single data model for GRI, ESRS and IFRS S2","Assign owners and controls to shared datapoints","Explain differences in scope and presentation"],["Concevoir un modèle de données unique pour GRI, ESRS et IFRS S2","Attribuer responsables et contrôles aux données partagées","Expliquer les différences de périmètre et de présentation"]),
 steps:[
 {k:"vis",v:"deck",h:_("Collect once, report three times","Collecter une fois, publier trois fois"),slides:[
  {l:"flow",h:_("Aurelia’s design","La conception d’Aurelia"),steps:[
   {h:_("One data dictionary","Un dictionnaire unique"),p:_("Each datapoint defined once, tagged with GRI, ESRS and IFRS S2 references.","Chaque donnée définie une fois, étiquetée avec ses références GRI, ESRS et IFRS S2.")},
   {h:_("One boundary rule","Une règle de périmètre"),p:_("Same consolidation as the financial statements where frameworks require it.","Même consolidation que les états financiers quand les référentiels l’exigent.")},
   {h:_("Owners and controls","Responsables et contrôles"),p:_("Each figure has an owner, a source and a review step.","Chaque chiffre a un responsable, une source et une étape de revue.")},
   {h:_("Three outputs","Trois sorties"),p:_("GRI content index, ESRS sustainability statement, IFRS S2 disclosures.","Index GRI, déclaration de durabilité ESRS, informations IFRS S2.")}]},
  {l:"bars",h:_("Aurelia’s datapoints by framework","Les données d’Aurelia par référentiel"),rows:[
   {lab:_("Needed for GRI","Nécessaires pour GRI"),v:95,val:_("95","95")},
   {lab:_("Needed for ESRS E1","Nécessaires pour l’ESRS E1"),v:72,val:_("72","72")},
   {lab:_("Needed for IFRS S2","Nécessaires pour l’IFRS S2"),v:41,val:_("41","41")},
   {lab:_("Unique datapoints in the dictionary","Données uniques du dictionnaire"),v:128,val:_("128","128")}]}]},
 {k:"num",q:_("Without a shared dictionary, Aurelia would manage 95 + 72 + 41 datapoints. With it, 128. How many fewer is that?","Sans dictionnaire commun, Aurelia gérerait 95 + 72 + 41 données. Avec lui, 128. Combien de moins cela fait-il ?"),a:80,tol:0,unit:_("datapoints","données"),
  w:_("95 + 72 + 41 = 208; 208 − 128 = 80 fewer datapoints to collect and control.","95 + 72 + 41 = 208 ; 208 − 128 = 80 données de moins à collecter et contrôler.")},
 {k:"order",q:_("Order Aurelia’s steps to build the shared system.","Ordonnez les étapes d’Aurelia pour bâtir le système commun."),
  items:_(["List the requirements of each framework","Merge them into one data dictionary with cross-references","Set one boundary and consolidation rule","Assign owners, sources and controls","Collect and review data once","Produce the three reports from the same figures"],["Lister les exigences de chaque référentiel","Les fusionner dans un dictionnaire avec renvois croisés","Fixer une règle de périmètre et de consolidation","Attribuer responsables, sources et contrôles","Collecter et revoir les données une seule fois","Produire les trois rapports à partir des mêmes chiffres"])},
 {k:"mcq",q:_("The ESRS report shows 96,000 tCO₂e and the IFRS S2 report shows 91,000 tCO₂e for the same year. What is the most likely explanation to check?","Le rapport ESRS affiche 96 000 tCO₂e et le rapport IFRS S2 91 000 tCO₂e pour la même année. Quelle explication vérifier en priorité ?"),
  o:_(["Different boundaries or scope 3 categories","IFRS S2 always shows lower totals","A simple rounding difference","ESRS totals include carbon credits"],["Des périmètres ou catégories de scope 3 différents","L’IFRS S2 affiche toujours moins","Une simple différence d’arrondi","Les totaux ESRS incluent les crédits"]),a:0,
  w:_("Differences must come from documented choices, such as consolidation or categories, and be explained. Unexplained gaps destroy trust in both reports.","Les écarts doivent venir de choix documentés, comme la consolidation ou les catégories, et être expliqués. Un écart inexpliqué ruine la confiance dans les deux rapports.")}
 ]});

mod("g4m4").lessons.push(
{id:"g4m4l2",min:12,t:_("Review series: interoperability claims","Série de relecture : allégations d’interopérabilité"),
 goals:_(["Spot overstated claims about framework alignment","Check that figures match across reports","Word interoperability statements correctly"],["Repérer les allégations exagérées d’alignement","Vérifier la cohérence des chiffres entre rapports","Formuler correctement les déclarations d’interopérabilité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Precise words about standards","Des mots précis sur les normes"),slides:[
  {l:"compare",neutral:true,h:_("Claims","Allégations"),
   left:{h:_("Accurate","Exactes"),items:_(["Prepared in accordance with the GRI Standards; ESRS E1 disclosures reuse the same data, see the cross-reference table"],["Établi en conformité avec les normes GRI ; les informations ESRS E1 réutilisent les mêmes données, voir la table de correspondance"])},
   right:{h:_("Overstated","Exagérées"),items:_(["Our GRI report makes us CSRD compliant","Fully aligned with all global standards"],["Notre rapport GRI nous rend conformes à la CSRD","Entièrement aligné sur toutes les normes mondiales"])}}]},
 {k:"spot",q:_("Aurelia’s draft introduction. Tap the statements to correct.","L’introduction en projet d’Aurelia. Touchez les phrases à corriger.") ,
  sents:_(["This report is prepared in accordance with the GRI Standards for 2026.","Because we use GRI, our report also fulfils the ESRS and IFRS S2.","A cross-reference table shows where ESRS E1 and IFRS S2 disclosures can be found.","Our emissions are fully aligned with every international standard."],["Ce rapport est établi en conformité avec les normes GRI pour 2026.","Parce que nous utilisons GRI, notre rapport satisfait aussi l’ESRS et l’IFRS S2.","Une table de correspondance indique où trouver les informations ESRS E1 et IFRS S2.","Nos émissions sont entièrement alignées sur toutes les normes internationales."]),a:[1,3],
  w:_("Using GRI does not by itself meet ESRS or IFRS S2, which have their own requirements. Sweeping alignment claims cannot be verified.","Utiliser GRI ne satisfait pas à lui seul l’ESRS ou l’IFRS S2, qui ont leurs propres exigences. Les allégations d’alignement général sont invérifiables.")},
 {k:"mcq",q:_("The assurer asks how Aurelia knows the three reports use the same scope 1 figure. What is the best answer?","L’assureur demande comment Aurelia sait que les trois rapports utilisent le même chiffre du scope 1. Quelle est la meilleure réponse ?"),
  o:_(["All pull from one controlled datapoint","Each team checked its own report","The numbers look similar","The CEO signed all three"],["Tous puisent dans une donnée unique et contrôlée","Chaque équipe a vérifié son rapport","Les chiffres semblent proches","Le dirigeant a signé les trois"]),a:0,
  w:_("A single source of truth with controls is what makes consistency provable.","Une source unique avec contrôles est ce qui rend la cohérence démontrable.")}
 ]});

const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).g4; if(X) X.push(
{q:_("GRI 305-1 corresponds mainly to…","GRI 305-1 correspond principalement à…"),o:_(["ESRS E1-6","ESRS E1-1","ESRS S1-1","ESRS G1-1"],["ESRS E1-6","ESRS E1-1","ESRS S1-1","ESRS G1-1"]),a:0,w:_("Gross scope 1, 2, 3 and total.","Scopes 1, 2, 3 bruts et total.")},
{q:_("GRI 302-1 corresponds mainly to…","GRI 302-1 correspond principalement à…"),o:_(["ESRS E1-5","ESRS E1-9","ESRS E3-1","ESRS E1-7"],["ESRS E1-5","ESRS E1-9","ESRS E3-1","ESRS E1-7"]),a:0,w:_("Energy consumption and mix.","Consommation et mix énergétique.")},
{q:_("ESRS E1-9 goes beyond GRI 201-2 by asking for…","L’ESRS E1-9 va au-delà de GRI 201-2 en demandant…"),o:_(["Anticipated financial effects","Water withdrawal data","Board diversity figures","Names of key suppliers"],["Les effets financiers attendus","Des données sur l’eau","La diversité du conseil","Le nom des fournisseurs clés"]),a:0,w:_("Of physical and transition risks.","Des risques physiques et de transition.")},
{q:_("Which does IFRS S2 require that GRI does not?","Qu’exige l’IFRS S2 que GRI n’exige pas ?"),o:_(["Industry-based metrics","Scope 1 emissions","A transition plan","Removals apart"],["Des indicateurs sectoriels","Le scope 1","Un plan de transition","Les absorptions à part"]),a:0,w:_("Drawn from SASB.","Issus du SASB.")},
{q:_("The materiality lens of IFRS S2 is…","Le prisme de matérialité de l’IFRS S2 est…"),o:_(["Investors’ decisions","Impacts on people","Regulators’ views","Customer satisfaction"],["Les décisions des investisseurs","Les impacts sur les personnes","L’avis des régulateurs","La satisfaction client"]),a:0,w:_("Financial materiality.","Matérialité financière.")},
{q:_("Japan’s SSBJ standards are built on…","Les normes japonaises SSBJ reposent sur…"),o:_(["The ISSB standards","The GRI Standards","The ESRS","ISO 14064"],["Les normes ISSB","Les normes GRI","Les ESRS","L’ISO 14064"]),a:0,w:_("So IFRS S2 data serves.","Les données IFRS S2 servent donc.")},
{q:_("A shared data dictionary mainly…","Un dictionnaire de données commun sert surtout à…"),o:_(["Avoids collecting data twice","Replaces assurance","Removes the need for GRI","Lowers emissions"],["Éviter de collecter deux fois","Remplacer l’assurance","Se passer de GRI","Réduire les émissions"]),a:0,w:_("And keeps figures consistent.","Et garde les chiffres cohérents.")},
{q:_("Different emissions totals across reports must be…","Des totaux d’émissions différents entre rapports doivent être…"),o:_(["Explained by documented choices","Hidden from readers","Averaged into one figure","Rounded away quietly"],["Expliqués par des choix documentés","Cachés aux lecteurs","Moyennés en un seul chiffre","Effacés discrètement par arrondi"]),a:0,w:_("Boundaries, categories.","Périmètres, catégories.")},
{q:_("“Our GRI report makes us CSRD compliant” is…","« Notre rapport GRI nous rend conformes à la CSRD » est…"),o:_(["Overstated","Accurate","Required wording","GRI’s own claim"],["Exagéré","Exact","La formulation exigée","L’allégation de GRI elle-même"]),a:0,w:_("ESRS has its own requirements.","Les ESRS ont leurs propres exigences.")},
{q:_("9 of 15 scope 3 categories reported is…","9 catégories sur 15 du scope 3 publiées font…"),o:_(["60%","9%","15%","90%"],["60 %","9 %","15 %","90 %"]),a:0,w:_("With the rest explained.","Avec le reste expliqué.")}
);
})();
