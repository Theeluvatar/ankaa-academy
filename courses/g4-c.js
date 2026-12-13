/* GRI track, course 4, second extension (Dec 2026): CDP, sector lenses (GRI Sector Standards and SASB industries), and a new
   module on what changes in 2026–2027 and how to run one content index for several frameworks. Loaded after g4-b.js. Case: Aurelia Packaging.
   Sources checked Dec 2026: GRI 102: Climate Change 2025 and GRI 103: Energy 2025 published June 2025, effective for reports published
   on or after 1 January 2027, replacing GRI 305 and GRI 302; GRI 101: Biodiversity 2024 effective 1 January 2026. Revised ESRS adopted by the
   Commission on 3 July 2026 (over 60% fewer mandatory datapoints), applying from financial years starting 1 January 2027. ISSB decided
   (Nov 2025) to set nature-related requirements drawing on TNFD; in April 2026 it chose a Practice Statement rather than a new standard,
   with an exposure draft in October 2026; TNFD completed its technical work by Q3 2026. CDP: one integrated questionnaire since 2024, built
   on IFRS S2. SASB: 77 industries; Containers & Packaging is one of them. GRI Sector Standards so far: 11 oil and gas, 12 coal,
   13 agriculture, aquaculture and fishing, 14 mining; none for packaging. GRI 1: a content index and a statement of use are required for
   both "in accordance with" and "with reference to", and GRI must be notified. Independent exam preparation; not affiliated with GRI. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.g4; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("g4m1").lessons.push(
{id:"g4m1l3",min:11,t:_("CDP: answering the questionnaire from GRI data","Le CDP : répondre au questionnaire avec les données GRI"),
 goals:_(["Explain what CDP is and who asks for it","Reuse GRI emissions and energy data in a CDP response","Know what CDP asks that GRI does not"],["Expliquer ce qu’est le CDP et qui le demande","Réutiliser les données GRI d’émissions et d’énergie dans une réponse au CDP","Savoir ce que le CDP demande et que GRI ne demande pas"]),
 steps:[
 {k:"vis",v:"deck",h:_("A disclosure system, not a standard","Un système de publication, pas une norme"),slides:[
  {l:"big",kick:_("CDP","CDP"),big:_("A questionnaire that customers and investors send, scored from D to A.","Un questionnaire envoyé par les clients et les investisseurs, noté de D à A."),sub:_("Since 2024 climate, water and forests sit in one integrated questionnaire built on IFRS S2. Aurelia’s Japanese customer asks for it through CDP’s supply chain programme.","Depuis 2024, climat, eau et forêts tiennent dans un questionnaire intégré construit sur IFRS S2. Le client japonais d’Aurelia le demande via le programme chaîne d’approvisionnement du CDP.")},
  {l:"compare",neutral:true,h:_("What carries over from the GRI report","Ce qui passe du rapport GRI au CDP"),
   left:{h:_("Reused as is","Réutilisé tel quel"),items:_(["Scope 1, 2 and 3 emissions, with methods and base year","Energy consumption by source","Reduction targets and progress","Governance of climate issues"],["Émissions des scopes 1, 2 et 3, avec méthodes et année de référence","Consommation d’énergie par source","Objectifs de réduction et progrès","Gouvernance des enjeux climatiques"])},
   right:{h:_("Extra work for CDP","Travail en plus pour le CDP"),items:_(["Financial effects of risks and opportunities","Scenario analysis","Verification status of each figure","Water and forest data for wood fibre"],["Effets financiers des risques et opportunités","Analyse de scénarios","Statut de vérification de chaque chiffre","Données eau et forêts pour la fibre de bois"])}},
  {l:"icons",h:_("Three habits that keep both answers consistent","Trois habitudes pour garder deux réponses cohérentes"),items:[
   {ic:"doc",h:_("One figure, one source","Un chiffre, une source"),p:_("CDP pulls from the same inventory as the report, never from a separate spreadsheet.","Le CDP puise dans le même inventaire que le rapport, jamais dans un tableur à part.")},
   {ic:"clock",h:_("Same reporting year","Même année de référence"),p:_("CDP opens in mid-year: answer with the last closed year, the one in the report.","Le CDP ouvre en milieu d’année : répondez avec le dernier exercice clos, celui du rapport.")},
   {ic:"search",h:_("Explain differences","Expliquer les écarts"),p:_("If a figure was restated, say so in both places.","Si un chiffre a été retraité, dites-le aux deux endroits.")}]}
 ]},
 {k:"sort",q:_("Can Aurelia reuse its GRI report for each CDP request, or does it need new work?","Aurelia peut-elle réutiliser son rapport GRI pour chaque demande du CDP, ou faut-il un travail nouveau ?"),cats:_(["Reuse the GRI data","New work needed"],["Réutiliser les données GRI","Travail nouveau"]),
  items:[[_("Gross scope 1 emissions by gas","Émissions brutes du scope 1 par gaz"),0],[_("Potential financial impact of a carbon price on margins","Impact financier potentiel d’un prix du carbone sur les marges"),1],[_("Energy consumed from renewable sources","Énergie consommée d’origine renouvelable"),0],[_("Climate scenario analysis and its results","Analyse de scénarios climatiques et ses résultats"),1],[_("Who on the board oversees climate","Qui supervise le climat au conseil"),0]],
  w:_("GRI looks at impacts on the world; CDP, like IFRS S2, also asks about effects on the company. The impact data transfers; the financial analysis has to be built.","GRI regarde les impacts sur le monde ; le CDP, comme IFRS S2, interroge aussi les effets sur l’entreprise. Les données d’impact se transposent ; l’analyse financière est à construire.")},
 {k:"mcq",q:_("Aurelia’s CDP response shows 98,500 tCO₂e; its GRI report for the same year shows 96,000. What should it do?","La réponse d’Aurelia au CDP indique 98 500 tCO₂e ; son rapport GRI pour la même année, 96 000. Que doit-elle faire ?"),
  o:_(["Find the cause, correct one source or explain the restatement in both","Keep both, since CDP and GRI use different rules for emissions","Use the lower figure in both, as it is more favourable for the score","Leave it: CDP answers are confidential and never compared"],["Trouver la cause, corriger une source ou expliquer le retraitement aux deux endroits","Garder les deux, le CDP et GRI ayant des règles d’émissions différentes","Prendre le chiffre le plus bas partout, plus favorable pour la note","Laisser ainsi : les réponses CDP sont confidentielles et jamais comparées"]),a:0,
  w:_("Both rely on the GHG Protocol, so the figures should match. Most CDP responses are public, and analysts do compare them.","Les deux reposent sur le GHG Protocol : les chiffres doivent concorder. La plupart des réponses au CDP sont publiques, et les analystes les comparent.")}
 ]},

{id:"g4m1l4",min:11,t:_("Sector lenses: GRI Sector Standards and SASB industries","Les lunettes sectorielles : normes sectorielles GRI et industries SASB"),
 goals:_(["Name the GRI Sector Standards published so far","Explain what a SASB industry standard contains","Choose a sector reference when no GRI Sector Standard exists"],["Citer les normes sectorielles GRI publiées","Expliquer ce que contient une norme sectorielle SASB","Choisir une référence sectorielle quand aucune norme GRI n’existe"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two ways of saying “what matters in your sector”","Deux façons de dire « ce qui compte dans votre secteur »"),slides:[
  {l:"compare",neutral:true,h:_("Same idea, different question","Même idée, question différente"),
   left:{h:_("GRI Sector Standards","Normes sectorielles GRI"),items:_(["Likely material topics: the sector’s biggest impacts on people and the planet","Published: 11 oil and gas, 12 coal, 13 agriculture, aquaculture and fishing, 14 mining","Mandatory to use when one applies"],["Enjeux probablement matériels : les plus grands impacts du secteur sur les personnes et la planète","Publiées : 11 pétrole et gaz, 12 charbon, 13 agriculture, aquaculture et pêche, 14 mines","Obligatoires quand l’une s’applique"])},
   right:{h:_("SASB industry standards","Normes sectorielles SASB"),items:_(["Topics likely to affect enterprise value, with metrics","77 industries, now maintained by the ISSB","Basis of the industry guidance under IFRS S2"],["Enjeux susceptibles d’affecter la valeur de l’entreprise, avec indicateurs","77 industries, désormais gérées par l’ISSB","Base des guides sectoriels d’IFRS S2"])}},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Aurelia has no GRI Sector Standard","Aurelia n’a pas de norme sectorielle GRI"),meta:_("Packaging is not yet covered","L’emballage n’est pas encore couvert"),
   facts:_(["It still runs its own materiality assessment under GRI 3","It uses the SASB Containers & Packaging standard as a cross-check","Its topics: GHG emissions, energy, water, waste, fibre sourcing, product lifecycle","It states which sources informed the list"],["Elle mène quand même sa propre analyse de matérialité selon GRI 3","Elle utilise la norme SASB Containers & Packaging comme vérification croisée","Ses enjeux : GES, énergie, eau, déchets, approvisionnement en fibre, cycle de vie des produits","Elle indique les sources qui ont nourri la liste"]),
   lesson:_("A SASB topic is a candidate, not a conclusion: GRI 3 still requires the assessment of impacts.","Un enjeu SASB est une piste, pas une conclusion : GRI 3 exige toujours l’évaluation des impacts.")},
  {l:"icons",h:_("When a Sector Standard applies","Quand une norme sectorielle s’applique"),items:[
   {ic:"check",h:_("Review every listed topic","Examiner chaque enjeu listé"),p:_("Each is either material or explained as not material.","Chacun est soit matériel, soit expliqué comme non matériel.")},
   {ic:"doc",h:_("Index them","Les indexer"),p:_("The content index lists the sector topics and their references.","L’index de contenu liste les enjeux sectoriels et leurs références.")},
   {ic:"x",h:_("No silent omissions","Pas d’omission silencieuse"),p:_("Leaving out a sector topic without a reason is a gap a reader will notice.","Écarter un enjeu sectoriel sans raison est une lacune que le lecteur remarquera.")}]}
 ]},
 {k:"mcq",q:_("A GRI Sector Standard lists a topic that a mining company believes is not material for it. What must it do?","Une norme sectorielle GRI liste un enjeu qu’une entreprise minière juge non matériel pour elle. Que doit-elle faire ?"),
  o:_(["Explain in the content index why the topic is not material","Report on the topic anyway, because Sector Standards are binding","Drop the topic silently, since materiality is the company’s own call","Switch to SASB, which has no requirement to explain omissions"],["Expliquer dans l’index de contenu pourquoi l’enjeu n’est pas matériel","Publier quand même, les normes sectorielles étant contraignantes","Écarter l’enjeu sans le dire, la matérialité relevant de l’entreprise","Passer au SASB, qui n’exige aucune explication des omissions"]),a:0,
  w:_("The sector list is a starting point that must be checked topic by topic. Not material is an acceptable answer; an unexplained gap is not.","La liste sectorielle est un point de départ à vérifier enjeu par enjeu. « Non matériel » est une réponse acceptable ; un trou inexpliqué ne l’est pas.")},
 {k:"match",q:_("Match each organization to its sector reference.","Associez chaque organisation à sa référence sectorielle."),
  pairs:_([["A copper mine in Chile","GRI 14: Mining Sector 2024"],["A salmon farm in Norway","GRI 13: Agriculture, Aquaculture and Fishing"],["A US packaging company reporting to investors","SASB Containers & Packaging"],["An offshore gas producer","GRI 11: Oil and Gas Sector 2021"]],[["Une mine de cuivre au Chili","GRI 14 : secteur minier 2024"],["Un élevage de saumon en Norvège","GRI 13 : agriculture, aquaculture et pêche"],["Un emballeur américain qui publie pour ses investisseurs","SASB Containers & Packaging"],["Un producteur de gaz en mer","GRI 11 : secteur pétrole et gaz 2021"]]),
  w:_("Where both exist, a company can use both: the GRI standard for impacts, the SASB metrics for investors.","Quand les deux existent, une entreprise peut utiliser les deux : la norme GRI pour les impacts, les indicateurs SASB pour les investisseurs.")}
 ]}
);

C.modules.push({id:"g4m5",t:_("Keeping up: new standards and one index","Se tenir à jour : nouvelles normes et index unique"),
lessons:[
{id:"g4m5l1",min:12,t:_("What changes in 2026 and 2027","Ce qui change en 2026 et 2027"),
 goals:_(["Name the GRI standards that replace GRI 302 and 305","Know when the revised ESRS apply","Follow where nature reporting is heading"],["Citer les normes GRI qui remplacent GRI 302 et 305","Savoir quand s’appliquent les ESRS révisées","Suivre l’évolution du reporting sur la nature"]),
 steps:[
 {k:"vis",v:"deck",h:_("The landscape is moving under Aurelia’s feet","Le paysage bouge sous les pieds d’Aurelia"),slides:[
  {l:"timeline",h:_("The dates that matter","Les dates qui comptent"),ev:[
   {d:"2026",t:_("GRI 101: Biodiversity 2024 takes effect on 1 January.","GRI 101 : Biodiversité 2024 entre en vigueur le 1er janvier.")},
   {d:"2026",t:_("July: the Commission adopts the revised ESRS, with over 60% fewer mandatory datapoints.","Juillet : la Commission adopte les ESRS révisées, avec plus de 60 % de données obligatoires en moins.")},
   {d:"2026",t:_("October: the ISSB consults on nature-related requirements drawing on the TNFD.","Octobre : l’ISSB consulte sur des exigences liées à la nature, inspirées de la TNFD.")},
   {d:"2027",t:_("GRI 102: Climate Change and GRI 103: Energy apply to reports published from 1 January.","GRI 102 : Changement climatique et GRI 103 : Énergie s’appliquent aux rapports publiés dès le 1er janvier.")},
   {d:"2027",t:_("Revised ESRS mandatory for financial years starting on or after 1 January.","ESRS révisées obligatoires pour les exercices ouverts à compter du 1er janvier.")}]},
  {l:"icons",h:_("What GRI 102 and 103 change","Ce que changent GRI 102 et 103"),items:[
   {ic:"target",h:_("Transition plan","Plan de transition"),p:_("102-1 asks for the plan, aligned with limiting warming to 1.5 °C.","Le 102-1 demande le plan, aligné sur une limite de 1,5 °C.")},
   {ic:"alert",h:_("Adaptation","Adaptation"),p:_("102-2 covers the adaptation plan.","Le 102-2 couvre le plan d’adaptation.")},
   {ic:"scale",h:_("Just transition","Transition juste"),p:_("102-3 covers effects on workers and communities.","Le 102-3 couvre les effets sur les travailleurs et les communautés.")},
   {ic:"chart",h:_("Energy in the value chain","Énergie dans la chaîne"),p:_("103-3 adds upstream and downstream energy use.","Le 103-3 ajoute la consommation amont et aval.")}]},
  {l:"big",kick:_("Nature","La nature"),big:_("The ISSB will not write a separate nature standard for now.","L’ISSB n’écrira pas de norme distincte sur la nature pour l’instant."),sub:_("It chose a Practice Statement drawing on TNFD, with the force of a standard for companies that apply it. TNFD finished its technical work in 2026. For Aurelia, the TNFD work on wood fibre carries straight over.","Elle a choisi une déclaration de pratique inspirée de la TNFD, avec la force d’une norme pour ceux qui l’appliquent. La TNFD a achevé son travail technique en 2026. Pour Aurelia, le travail TNFD sur la fibre de bois se reporte tel quel.")}
 ]},
 {k:"mcq",q:_("Aurelia publishes its 2026 GRI report in March 2027. Which climate standard applies?","Aurelia publie son rapport GRI 2026 en mars 2027. Quelle norme climat s’applique ?"),
  o:_(["GRI 102: Climate Change 2025, as the report is published after 1 January 2027","GRI 305: Emissions 2016, as the reporting period is still 2026","Either one, at Aurelia’s choice, until GRI 305 is withdrawn in 2030","Neither: climate disclosures moved from GRI to IFRS S2 in 2026"],["GRI 102 : Changement climatique 2025, le rapport paraissant après le 1er janvier 2027","GRI 305 : Émissions 2016, la période couverte restant 2026","L’une ou l’autre au choix, jusqu’au retrait de GRI 305 en 2030","Aucune : le climat est passé de GRI à IFRS S2 en 2026"]),a:0,
  w:_("GRI effective dates follow the publication date of the report, not the period it covers. Earlier adoption is encouraged.","Les dates d’entrée en vigueur GRI suivent la date de publication du rapport, pas la période couverte. Une adoption anticipée est encouragée.")},
 {k:"sort",q:_("Which new GRI disclosure does each Aurelia item belong to?","À quelle nouvelle information GRI appartient chaque élément d’Aurelia ?"),cats:_(["GRI 102: Climate Change","GRI 103: Energy"],["GRI 102 : Changement climatique","GRI 103 : Énergie"]),
  items:[[_("Plan to close a coal-fired boiler and retrain its operators","Plan de fermeture d’une chaudière au charbon et de reconversion de ses opérateurs"),0],[_("Electricity used by customers’ filling lines for Aurelia packs","Électricité consommée par les lignes de remplissage des clients pour les emballages Aurelia"),1],[_("Flood defences for the plant near the Po","Protections contre les crues pour l’usine proche du Pô"),0],[_("Megajoules per tonne of board produced","Mégajoules par tonne de carton produite"),1]],
  w:_("Retraining belongs to the just transition disclosure, flood defences to adaptation. Downstream energy and energy intensity sit in GRI 103.","La reconversion relève de la transition juste, les protections contre les crues de l’adaptation. L’énergie aval et l’intensité énergétique relèvent de GRI 103.")}
 ]},

{id:"g4m5l2",min:12,t:_("One content index for several frameworks","Un index de contenu pour plusieurs référentiels"),
 goals:_(["List what a GRI content index must contain","Build a single index that serves GRI, ESRS and ISSB readers","Count the work saved by tagging datapoints once"],["Lister le contenu obligatoire d’un index GRI","Bâtir un index unique pour les lecteurs GRI, ESRS et ISSB","Mesurer le travail épargné en étiquetant chaque donnée une seule fois"]),
 steps:[
 {k:"vis",v:"deck",h:_("The index is the reader’s map","L’index est la carte du lecteur"),slides:[
  {l:"icons",h:_("What GRI 1 requires in the index","Ce que GRI 1 exige dans l’index"),items:[
   {ic:"doc",h:_("Statement of use","Déclaration d’utilisation"),p:_("“In accordance with” or “with reference to”, and the period.","« En conformité avec » ou « en référence à », et la période.")},
   {ic:"search",h:_("Location of each disclosure","Emplacement de chaque information"),p:_("Page or link, for GRI 2, GRI 3 and every material topic.","Page ou lien, pour GRI 2, GRI 3 et chaque enjeu matériel.")},
   {ic:"x",h:_("Omissions with reasons","Omissions motivées"),p:_("Not applicable, legal prohibition, confidentiality or information unavailable.","Sans objet, interdiction légale, confidentialité ou information indisponible.")},
   {ic:"mega",h:_("Notify GRI","Informer GRI"),p:_("Required for both statements of use.","Exigé pour les deux déclarations d’utilisation.")}]},
  {l:"flow",h:_("Tag once, publish many times","Étiqueter une fois, publier plusieurs fois"),steps:[
   {h:_("One datapoint","Une donnée"),p:_("Gross scope 1 emissions, 2026.","Émissions brutes du scope 1, 2026.")},
   {h:_("Three tags","Trois étiquettes"),p:_("GRI 102-5, ESRS E1, IFRS S2 paragraph 29.","GRI 102-5, ESRS E1, IFRS S2 paragraphe 29.")},
   {h:_("One index","Un index"),p:_("A column per framework pointing to the same page.","Une colonne par référentiel, vers la même page.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Aurelia’s combined index","L’index combiné d’Aurelia"),meta:_("Four columns","Quatre colonnes"),
   facts:_(["Column 1: the GRI disclosure, with page and any omission","Column 2: the ESRS reference, for the EU parent","Column 3: the IFRS S2 paragraph, for North American investors","Column 4: the CDP question, for the Japanese customer"],["Colonne 1 : l’information GRI, avec page et éventuelle omission","Colonne 2 : la référence ESRS, pour la maison mère européenne","Colonne 3 : le paragraphe IFRS S2, pour les investisseurs nord-américains","Colonne 4 : la question CDP, pour le client japonais"]),
   lesson:_("Readers find their framework in one place, and the team maintains one dataset instead of four.","Chaque lecteur trouve son référentiel au même endroit, et l’équipe tient un jeu de données au lieu de quatre.")}
 ]},
 {k:"num",q:_("Aurelia’s three reports ask for 120 climate datapoints in total. 70 of those requests are the same figure asked by two or three frameworks, which comes to 30 distinct figures. How many distinct datapoints must the team collect?","Les trois rapports d’Aurelia demandent 120 données climat au total, mais 70 d’entre elles sont le même chiffre demandé par deux ou trois référentiels, soit 30 chiffres distincts. Combien de données distinctes l’équipe doit-elle collecter ?"),a:80,tol:0,unit:_("datapoints","données"),h:_("The 50 unique requests stay; the 70 shared ones shrink to 30.","Les 50 demandes uniques restent ; les 70 partagées se réduisent à 30."),
  w:_("120 − 70 = 50 unique requests, plus 30 shared figures = 80 datapoints instead of 120: a third less to collect, check and assure.","120 − 70 = 50 demandes uniques, plus 30 chiffres partagés = 80 données au lieu de 120 : un tiers de moins à collecter, vérifier et faire assurer.")},
 {k:"mcq",q:_("Aurelia omits water withdrawal at one leased warehouse because the landlord holds the meter data. What does the index need?","Aurelia omet les prélèvements d’eau d’un entrepôt loué car le bailleur détient les relevés. Que doit contenir l’index ?"),
  o:_(["The omission, the reason “information unavailable”, and the plan to obtain it","Nothing, since leased sites fall outside every GRI disclosure","A note that the figure is zero until the landlord shares the data","An estimate presented as measured data, to keep the index complete"],["L’omission, le motif « information indisponible » et le plan pour l’obtenir","Rien, les sites loués échappant à toute information GRI","Une mention que le chiffre vaut zéro jusqu’à l’envoi des relevés","Une estimation présentée comme mesurée, pour un index complet"]),a:0,
  w:_("Information unavailable is an accepted reason when the company explains what it is doing to get the data. A false zero or an unlabelled estimate misleads.","« Information indisponible » est un motif admis si l’entreprise explique comment elle compte obtenir la donnée. Un faux zéro ou une estimation non signalée induisent en erreur.")}
 ]},

{id:"g4m5l3",min:12,t:_("Capstone: Aurelia’s reporting calendar","Synthèse : le calendrier de reporting d’Aurelia"),
 goals:_(["Sequence the year’s reporting so one dataset feeds every output","Decide what comes first when deadlines clash","Defend the plan to a sceptical CFO"],["Ordonner l’année pour qu’un seul jeu de données alimente toutes les publications","Décider des priorités quand les échéances se télescopent","Défendre le plan face à un directeur financier sceptique"]),
 steps:[
 {k:"vis",v:"deck",h:_("Twelve months, four outputs","Douze mois, quatre publications"),slides:[
  {l:"timeline",h:_("Aurelia’s year","L’année d’Aurelia"),ev:[
   {d:"Jan",t:_("Close the inventory and the double materiality update.","Clôturer l’inventaire et la mise à jour de la double matérialité.")},
   {d:"Mar",t:_("Management report: ESRS statement, assured with limited assurance.","Rapport de gestion : déclaration ESRS, avec assurance limitée.")},
   {d:"Apr",t:_("GRI report and combined content index.","Rapport GRI et index de contenu combiné.")},
   {d:"Jun",t:_("IFRS S2 climate disclosure for investors.","Publication climat IFRS S2 pour les investisseurs.")},
   {d:"Sep",t:_("CDP response from the same figures.","Réponse au CDP avec les mêmes chiffres.")}]},
  {l:"dialog",scene:_("The CFO’s objection","L’objection du directeur financier"),lines:[
   {who:"x",name:_("Marco Bellini","Marco Bellini"),role:_("Chief financial officer","Directeur financier"),c:"#B86B3C",say:_("Four reports. Why not just the one the law requires?","Quatre rapports. Pourquoi pas seulement celui que la loi impose ?")},
   {who:"you",say:_("Because three of them are asked for by people who pay us: the bank, the investors and our biggest customer. And they cost little extra: 80 datapoints, not 240.","Parce que trois sont demandés par ceux qui nous paient : la banque, les investisseurs et notre plus gros client. Et ils coûtent peu en plus : 80 données, pas 240.")},
   {who:"x",name:_("Marco Bellini","Marco Bellini"),role:_("Chief financial officer","Directeur financier"),c:"#B86B3C",say:_("And if the figures differ between them?","Et si les chiffres diffèrent d’un rapport à l’autre ?")},
   {who:"you",say:_("They can’t, if they all come from one inventory that the assurer has already checked in March.","Ils ne peuvent pas, s’ils viennent tous d’un inventaire que l’auditeur a déjà vérifié en mars.")}]}
 ]},
 {k:"order",q:_("Put Aurelia’s reporting year in order.","Remettez l’année de reporting d’Aurelia dans l’ordre."),
  items:_(["Close the inventory and update materiality","Publish the assured ESRS statement","Publish the GRI report and combined index","Publish the IFRS S2 climate disclosure","Answer CDP from the same figures"],["Clôturer l’inventaire et mettre à jour la matérialité","Publier la déclaration ESRS assurée","Publier le rapport GRI et l’index combiné","Publier l’information climat IFRS S2","Répondre au CDP avec les mêmes chiffres"]),
  w:_("The assured statement comes first, so every later output reuses checked figures.","La déclaration assurée vient en premier : toutes les publications suivantes réutilisent des chiffres vérifiés.")},
 {k:"mcq",q:_("Which argument best answers the CFO?","Quel argument répond le mieux au directeur financier ?"),
  o:_(["Users who fund or buy from Aurelia ask for them, and one dataset keeps the extra cost small","GRI requires companies in CSRD scope to also publish IFRS S2 and CDP reports","More reports always improve ESG ratings, whatever their content","Publishing several reports protects the company from greenwashing claims"],["Ceux qui financent Aurelia ou lui achètent les demandent, et un jeu de données limite le surcoût","GRI impose aux entreprises soumises à la CSRD de publier aussi IFRS S2 et CDP","Plus de rapports améliorent toujours les notations ESG, quel que soit leur contenu","Publier plusieurs rapports protège l’entreprise des accusations d’écoblanchiment"]),a:0,
  w:_("The case rests on who asks and on cost. No framework obliges a company to adopt another, and volume does not protect anyone.","L’argument tient à qui demande et au coût. Aucun référentiel n’oblige à en adopter un autre, et le volume ne protège personne.")}
 ]}
],
quiz:[
 {q:_("GRI 102 and GRI 103 replace…","GRI 102 et GRI 103 remplacent…"),o:_(["GRI 305 and GRI 302","GRI 2 and GRI 3","GRI 101 and GRI 201","GRI 11 and GRI 14"],["GRI 305 et GRI 302","GRI 2 et GRI 3","GRI 101 et GRI 201","GRI 11 et GRI 14"]),a:0,w:_("Emissions and energy, from reports published in 2027.","Émissions et énergie, pour les rapports publiés dès 2027.")},
 {q:_("GRI effective dates follow…","Les dates d’effet GRI suivent…"),o:_(["The report’s publication date","The start of the reporting period","The company’s financial year end","The date of the assurance opinion"],["La date de publication du rapport","Le début de la période couverte","La clôture de l’exercice","La date de l’avis d’assurance"]),a:0,w:_("Reports published on or after the date.","Les rapports publiés à partir de cette date.")},
 {q:_("A GRI content index is required for…","Un index de contenu GRI est exigé pour…"),o:_(["Both “in accordance” and “with reference”","“In accordance” reports only","Reports with external assurance only","Companies in a GRI sector only"],["« En conformité » et « en référence »","Les rapports « en conformité » seuls","Les rapports avec assurance seuls","Les entreprises d’un secteur GRI seules"]),a:0,w:_("Both, with a statement of use and notice to GRI.","Les deux, avec déclaration d’utilisation et notification à GRI.")},
 {q:_("For nature-related disclosure, the ISSB chose…","Pour l’information sur la nature, l’ISSB a choisi…"),o:_(["A Practice Statement drawing on TNFD","A new standard, IFRS S3, on biodiversity","To adopt GRI 101 as it stands","To leave nature to national regulators"],["Une déclaration de pratique inspirée de la TNFD","Une nouvelle norme IFRS S3 sur la biodiversité","D’adopter GRI 101 tel quel","De laisser la nature aux régulateurs nationaux"]),a:0,w:_("Exposure draft in October 2026.","Projet soumis à consultation en octobre 2026.")}
]});
})();
