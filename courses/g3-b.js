/* GRI track, course 3 extension (Dec 2026): justifying exclusions, sector data and calculations for GRI 13 and 14,
   payments to governments, the content index with sector reference numbers and a review series.
   Loaded after g3.js. Cases: Serra Alta (GRI 13) and Kivalo Copper (GRI 14). */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.g3; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("g3m2").lessons.push(
{id:"g3m2l3",min:12,t:_("Justifying every topic left out","Justifier chaque enjeu écarté"),
 goals:_(["Review each likely material topic against the organization’s own impacts","Write a defensible explanation for a topic found not material","Keep the decision record a reviewer will ask for"],["Examiner chaque enjeu probablement matériel au regard des impacts propres","Rédiger une explication solide pour un enjeu jugé non matériel","Conserver le dossier de décision qu’un relecteur demandera"]),
 steps:[
 {k:"vis",v:"deck",h:_("Every listed topic needs an answer","Chaque enjeu listé appelle une réponse"),slides:[
  {l:"flow",h:_("For each topic in GRI 13","Pour chaque enjeu de GRI 13"),steps:[
   {h:_("Check the impacts","Vérifier les impacts"),p:_("Do Serra Alta’s activities and business relationships cause, contribute to or link to them?","Les activités et relations d’affaires de Serra Alta les causent-elles, y contribuent-elles ou y sont-elles liées ?")},
   {h:_("Assess significance","Évaluer l’importance"),p:_("Using the same method and threshold as for all impacts.","Avec la même méthode et le même seuil que pour tous les impacts.")},
   {h:_("Decide","Décider"),p:_("Material, or not material with reasons.","Matériel, ou non matériel avec justification.")},
   {h:_("Record","Consigner"),p:_("Evidence, who decided, when; list non-material sector topics in the index with the explanation.","Preuves, décideur, date ; lister dans l’index les enjeux sectoriels non matériels avec l’explication.")}]},
  {l:"compare",neutral:true,h:_("Explanations that hold, and that do not","Explications recevables, et non recevables"),
   left:{h:_("Holds","Recevable"),items:_(["Antibiotics use: Serra Alta has no livestock or aquaculture, own or contracted","Animal health and welfare: same reason, confirmed by the supplier register"],["Utilisation d’antibiotiques : Serra Alta n’a ni élevage ni aquaculture, en propre ou sous contrat","Santé et bien-être animal : même raison, confirmée par le registre fournisseurs"])},
   right:{h:_("Does not hold","Non recevable"),items:_(["Living income: smallholders are independent, so not our concern","Land and resource rights: no complaints received this year"],["Revenu vital : les petits producteurs sont indépendants, ce n’est pas notre affaire","Droits fonciers et sur les ressources : aucune plainte reçue cette année"])}},
  {l:"big",kick:_("The test","Le test"),big:_("A topic is excluded because the impacts do not occur or are not significant, never because data is missing or the topic is uncomfortable.","Un enjeu est écarté parce que les impacts n’existent pas ou ne sont pas significatifs, jamais parce que les données manquent ou que le sujet dérange."),sub:_("Missing data is a reason for omission on a disclosure, not for removing a topic.","Le manque de données est un motif d’omission pour une information, pas une raison de retirer un enjeu.")}]},
 {k:"sort",q:_("Serra Alta reviews GRI 13 topics. Material or not?","Serra Alta examine les enjeux de GRI 13. Matériel ou non ?"),cats:_(["Material","Not material, justified"],["Matériel","Non matériel, justifié"]),
  items:[[_("Natural ecosystem conversion near the Cerrado","Conversion des écosystèmes naturels près du Cerrado"),0],[_("Antibiotics use, with no animals in the value chain","Utilisation d’antibiotiques, sans animaux dans la chaîne"),1],[_("Pesticides use on soy","Utilisation de pesticides sur le soja"),0],[_("Living income of 2,600 smallholders","Revenu vital de 2 600 petits producteurs"),0],[_("Animal health and welfare, with no animals","Santé et bien-être animal, sans animaux"),1]]},
 {k:"mcq",q:_("The team wants to drop “land and resource rights” because no complaint came in. What should the reviewer say?","L’équipe veut écarter « droits fonciers et sur les ressources » faute de plainte. Que doit dire le relecteur ?"),
  o:_(["No complaints is not evidence of no impact","Fine, if the board agrees","Fine, if it is listed in 2-27","Move it to the appendix"],["L’absence de plainte ne prouve pas l’absence d’impact","D’accord, si le conseil d’administration approuve","D’accord, si elle figure aussi en 2-27","La déplacer dans une annexe du rapport"]),a:0,
  w:_("Soy expansion in frontier areas carries land tenure risks. The assessment must look at actual and potential impacts, including on communities with weak access to complaint channels.","L’expansion du soja sur les fronts pionniers comporte des risques fonciers. L’évaluation doit considérer les impacts réels et potentiels, y compris sur des communautés qui accèdent mal aux voies de recours.")},
 {k:"fill",q:_("Complete the content index line for a sector topic found not material.","Complétez la ligne d’index d’un enjeu sectoriel jugé non matériel."),
  text:_("GRI 13 topic “Antibiotics use”: not {0}. Explanation: Serra Alta has no livestock or aquaculture operations, and its {1} register shows no animal products sourced. Reviewed by the sustainability committee in {2}.","Enjeu GRI 13 « Utilisation d’antibiotiques » : non {0}. Explication : Serra Alta n’a aucune activité d’élevage ou d’aquaculture, et son registre {1} ne montre aucun produit animal acheté. Examiné par le comité durabilité en {2}."),
  bank:_(["material","supplier","May","applicable","marketing","never"],["matériel","fournisseurs","mai","applicable","marketing","jamais"]),a:[0,1,2],
  w:_("The index lists the sector topic, states it is not material and explains why, with evidence.","L’index liste l’enjeu sectoriel, indique qu’il n’est pas matériel et explique pourquoi, preuves à l’appui.")}
 ]},
{id:"g3m2l4",min:13,t:_("Conversion-free sourcing and supply chain traceability","Approvisionnement sans conversion et traçabilité"),
 goals:_(["Calculate the share of volume verified deforestation- and conversion-free","Explain cut-off dates","Report traceability to farm level"],["Calculer la part des volumes vérifiés sans déforestation ni conversion","Expliquer les dates butoirs","Déclarer la traçabilité jusqu’à l’exploitation"]),
 steps:[
 {k:"vis",v:"deck",h:_("From commitment to verified volume","De l’engagement aux volumes vérifiés"),slides:[
  {l:"icons",h:_("Key ideas","Notions clés"),items:[
   {ic:"leaf",h:_("Conversion, not only deforestation","Conversion, pas seulement déforestation"),p:_("The Cerrado is savanna: clearing it is conversion even where it is not forest.","Le Cerrado est une savane : le défricher est une conversion même là où ce n’est pas une forêt.")},
   {ic:"clock",h:_("Cut-off date","Date butoir"),p:_("Land converted after this date does not count as conversion-free.","Les terres converties après cette date ne comptent pas comme sans conversion.")},
   {ic:"search",h:_("Traceability","Traçabilité"),p:_("Share of volume traced to the farm or the first collection point.","Part des volumes tracés jusqu’à l’exploitation ou au premier point de collecte.")}]},
  {l:"bars",h:_("Serra Alta’s soy volume (thousand tonnes)","Volumes de soja de Serra Alta (milliers de tonnes)"),rows:[
   {lab:_("Total soy","Soja total"),v:520,val:_("520","520")},
   {lab:_("Traced to farm","Tracé jusqu’à l’exploitation"),v:468,val:_("468","468")},
   {lab:_("Verified conversion-free","Vérifié sans conversion"),v:412,val:_("412","412")}]}]},
 {k:"num",q:_("What share of soy volume is verified conversion-free?","Quelle part des volumes de soja est vérifiée sans conversion ?"),a:79.2,tol:0.1,unit:_("%","%"),
  w:_("412 ÷ 520 = 79.2%.","412 ÷ 520 = 79,2 %.")},
 {k:"num",q:_("What share is traced to farm level?","Quelle part est tracée jusqu’à l’exploitation ?"),a:90,tol:0.1,unit:_("%","%"),
  w:_("468 ÷ 520 = 90.0%. Verification can only cover what is traced.","468 ÷ 520 = 90,0 %. La vérification ne peut porter que sur ce qui est tracé.")},
 {k:"mcq",q:_("A supplier farm cleared native savanna two years after Serra Alta’s cut-off date and has planted soy. How is its soy classed?","Une exploitation fournisseur a défriché de la savane deux ans après la date butoir et y cultive du soja. Comment classer ce soja ?"),
  o:_(["Not conversion-free","Conversion-free, as it is not forest","Conversion-free, if legal under national law","Excluded from the total volume"],["Pas sans conversion","Sans conversion, car ce n’est pas une forêt","Sans conversion, si c’est légal en droit national","Exclu du volume total"]),a:0,
  w:_("Conversion of any natural ecosystem after the cut-off date disqualifies the volume, whether or not it was legal locally.","La conversion de tout écosystème naturel après la date butoir disqualifie le volume, que ce soit légal localement ou non.")}
 ]},
{id:"g3m2l5",min:12,t:_("Living income and seasonal workers","Revenu vital et travailleurs saisonniers"),
 goals:_(["Calculate a living income gap","Report employment practices for seasonal workers","Link the data to GRI 13 topics"],["Calculer un écart au revenu vital","Déclarer les pratiques d’emploi des saisonniers","Relier les données aux enjeux de GRI 13"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two groups of people at the heart of GRI 13","Deux groupes au cœur de GRI 13"),slides:[
  {l:"bars",h:_("Smallholder coffee households, yearly ($)","Ménages de petits caféiculteurs, par an ($)"),rows:[
   {lab:_("Living income benchmark","Référence de revenu vital"),v:4700,val:_("4,700","4 700")},
   {lab:_("Average actual household income","Revenu réel moyen du ménage"),v:3100,val:_("3,100","3 100")}]},
  {l:"icons",h:_("Seasonal workers at harvest","Saisonniers à la récolte"),items:[
   {ic:"mega",h:_("Contracts","Contrats"),p:_("Written contracts, recruitment without fees, wages paid on time.","Contrats écrits, recrutement sans frais, salaires payés à temps.")},
   {ic:"alert",h:_("Health and safety","Santé et sécurité"),p:_("Heat, pesticides, housing and transport conditions.","Chaleur, pesticides, conditions de logement et de transport.")},
   {ic:"coin",h:_("Living wage","Salaire vital"),p:_("Compare wages with a credible living wage benchmark for the region.","Comparer les salaires à une référence crédible de salaire vital pour la région.")}]}]},
 {k:"num",q:_("What is the living income gap, as a percentage of the benchmark?","Quel est l’écart au revenu vital, en pourcentage de la référence ?"),a:34,tol:0.1,unit:_("%","%"),
  w:_("(4,700 − 3,100) ÷ 4,700 = 34.0%.","(4 700 − 3 100) ÷ 4 700 = 34,0 %.")},
 {k:"num",q:_("Serra Alta hired 1,450 seasonal workers; 1,190 had written contracts in a language they understand. What share is that?","Serra Alta a embauché 1 450 saisonniers ; 1 190 avaient un contrat écrit dans une langue qu’ils comprennent. Quelle part cela représente-t-il ?"),a:82.1,tol:0.1,unit:_("%","%"),
  w:_("1,190 ÷ 1,450 = 82.1%.","1 190 ÷ 1 450 = 82,1 %.")},
 {k:"mcq",q:_("Serra Alta pays a 10% premium over the market price to smallholders. Can it claim they earn a living income?","Serra Alta paie aux petits producteurs une prime de 10 % au-dessus du prix de marché. Peut-elle dire qu’ils gagnent un revenu vital ?"),
  o:_(["Not without measuring household income","Yes, any premium closes the gap","Yes, if certified organic","Only if smallholders agree"],["Pas sans mesurer le revenu des ménages","Oui, toute prime comble l’écart","Oui, si c’est certifié biologique","Seulement si les producteurs sont d’accord"]),a:0,
  w:_("A 10% price premium on part of the income does not close a 34% gap. The claim needs measured household income against a benchmark.","Une prime de 10 % sur une partie du revenu ne comble pas un écart de 34 %. L’affirmation exige un revenu mesuré comparé à une référence.")}
 ]});

mod("g3m3").lessons.push(
{id:"g3m3l3",min:13,t:_("Tailings, closure and resettlement data under GRI 14","Résidus miniers, fermeture et réinstallation selon GRI 14"),
 goals:_(["Report tailings facilities and their safety management","Assess closure funding","Track livelihood restoration after resettlement"],["Déclarer les installations de résidus et leur gestion de la sécurité","Évaluer le financement de la fermeture","Suivre le rétablissement des moyens de subsistance après réinstallation"]),
 steps:[
 {k:"vis",v:"deck",h:_("The impacts that outlive the mine","Les impacts qui survivent à la mine"),slides:[
  {l:"icons",h:_("What Kivalo reports","Ce que publie Kivalo"),items:[
   {ic:"alert",h:_("Tailings facilities","Installations de résidus"),p:_("List, consequence classification, governance and emergency plans, as expected by the Global Industry Standard on Tailings Management.","Liste, classement des conséquences, gouvernance et plans d’urgence, comme l’attend la norme mondiale de l’industrie sur la gestion des résidus.")},
   {ic:"recycle",h:_("Closure","Fermeture"),p:_("Closure plans, estimated costs and financial provisions.","Plans de fermeture, coûts estimés et provisions financières.")},
   {ic:"mega",h:_("Resettlement","Réinstallation"),p:_("Households physically or economically displaced and livelihood restoration.","Ménages déplacés physiquement ou économiquement et rétablissement des moyens de subsistance.")}]},
  {l:"bars",h:_("Kivalo’s figures","Les chiffres de Kivalo"),rows:[
   {lab:_("Closure cost estimate ($ million)","Coût estimé de fermeture (millions de $)"),v:180,val:_("180","180")},
   {lab:_("Financial provision set aside ($ million)","Provision constituée (millions de $)"),v:126,val:_("126","126")},
   {lab:_("Households resettled","Ménages réinstallés"),v:340,val:_("340","340")},
   {lab:_("With livelihood restoration completed","Avec rétablissement des moyens de subsistance achevé"),v:255,val:_("255","255")}]}]},
 {k:"num",q:_("What share of the closure cost estimate is covered by the provision?","Quelle part du coût estimé de fermeture est couverte par la provision ?"),a:70,tol:0.1,unit:_("%","%"),
  w:_("126 ÷ 180 = 70%. The $54 million gap is a risk for communities and the state if the mine closes early.","126 ÷ 180 = 70 %. L’écart de 54 millions de dollars est un risque pour les communautés et l’État si la mine ferme prématurément.")},
 {k:"num",q:_("What share of resettled households have completed livelihood restoration?","Quelle part des ménages réinstallés a achevé le rétablissement de ses moyens de subsistance ?"),a:75,tol:0.1,unit:_("%","%"),
  w:_("255 ÷ 340 = 75%.","255 ÷ 340 = 75 %.")},
 {k:"mcq",q:_("Kivalo’s tailings facility has a consequence classification of “very high” because a village sits downstream. What must the report show?","L’installation de résidus de Kivalo est classée à conséquences « très élevées » car un village est en aval. Que doit montrer le rapport ?"),
  o:_(["How the risk is governed, monitored and prepared for","Only the volume of tailings stored","Nothing, for reasons of site security","Only the name of the engineer of record"],["Comment le risque est gouverné, surveillé et anticipé","Seulement le volume de l’installation","Rien, pour raisons de sécurité","Seulement le nom de l’ingénieur"]),a:0,
  w:_("GRI 14 asks for the approach to tailings management, including governance, monitoring and emergency preparedness with affected communities.","GRI 14 demande l’approche de gestion des résidus, y compris gouvernance, surveillance et préparation aux urgences avec les communautés concernées.")}
 ]},
{id:"g3m3l4",min:11,t:_("Payments to governments and artisanal mining","Paiements aux États et exploitation minière artisanale"),
 goals:_(["Report payments to governments by country and type","Handle artisanal and small-scale mining near the concession","Link both to anti-corruption and community topics"],["Déclarer les paiements aux États par pays et par type","Gérer l’exploitation artisanale près de la concession","Relier les deux aux enjeux anticorruption et communautés"]),
 steps:[
 {k:"vis",v:"deck",h:_("Money and neighbours","L’argent et les voisins"),slides:[
  {l:"bars",h:_("Kivalo’s payments to the Zambian government ($ million)","Paiements de Kivalo à l’État zambien (millions de $)"),rows:[
   {lab:_("Mineral royalties","Redevances minières"),v:62,val:_("62","62")},
   {lab:_("Corporate income tax","Impôt sur les sociétés"),v:41,val:_("41","41")},
   {lab:_("Licence fees","Droits de licence"),v:3,val:_("3","3")},
   {lab:_("Payroll taxes withheld","Impôts sur salaires retenus"),v:18,val:_("18","18")}]},
  {l:"big",kick:_("Artisanal miners","Mineurs artisanaux"),big:_("Artisanal miners on old waste rock are a livelihood issue, a safety issue and a security issue. GRI 14 treats it as a topic in its own right.","Les mineurs artisanaux sur les anciennes haldes posent une question de subsistance, de sécurité et de sûreté. GRI 14 en fait un enjeu à part entière."),sub:_("Forced eviction by security forces would also raise human rights impacts.","Une expulsion forcée par les forces de sécurité soulèverait aussi des impacts sur les droits humains.")}]},
 {k:"num",q:_("What is the total of royalties, corporate income tax and licence fees paid to the government?","Quel est le total des redevances, de l’impôt sur les sociétés et des droits de licence payés à l’État ?"),a:106,tol:0,unit:_("$ million","millions de $"),
  w:_("62 + 41 + 3 = 106. Payroll taxes withheld from employees are usually shown separately from the company’s own payments.","62 + 41 + 3 = 106. Les impôts retenus sur les salaires sont en général présentés séparément des paiements propres de l’entreprise.")},
 {k:"mcq",q:_("Kivalo plans to clear artisanal miners from its waste rock with private security. What should it do first?","Kivalo envisage d’évacuer les mineurs artisanaux de ses haldes avec une sécurité privée. Que doit-elle faire d’abord ?"),
  o:_(["Engage miners and authorities on safer options","Fence off the area at night","Call in the army to clear them","Ignore them while output is fine"],["Dialoguer avec mineurs et autorités sur des options sûres","Clôturer la zone pendant la nuit","Faire appel à l’armée pour les évacuer","Les ignorer tant que la production va bien"]),a:0,
  w:_("Engagement, formalisation support and safe access are expected before any security response, which must respect human rights.","Dialogue, appui à la formalisation et accès sécurisé sont attendus avant toute réponse sécuritaire, qui doit respecter les droits humains.")}
 ]});

mod("g3m4").lessons.push(
{id:"g3m4l2",min:14,t:_("Capstone: Kivalo’s content index with GRI 14","Mise en situation : l’index de Kivalo avec GRI 14"),
 goals:_(["Build the index rows for sector topics","Use sector reference numbers correctly","Handle omissions and non-material sector topics"],["Construire les lignes d’index des enjeux sectoriels","Utiliser correctement les numéros de référence sectoriels","Traiter omissions et enjeux sectoriels non matériels"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four rows to get right","Quatre lignes à réussir"),slides:[
  {l:"flow",h:_("A material sector topic in the index","Un enjeu sectoriel matériel dans l’index"),steps:[
   {h:_("Topic","Enjeu"),p:_("Named as in GRI 14, with its topic number.","Nommé comme dans GRI 14, avec son numéro.")},
   {h:_("3-3","3-3"),p:_("Management of the topic, with location.","Gestion de l’enjeu, avec emplacement.")},
   {h:_("Disclosures","Informations"),p:_("Each listed disclosure, its location and the sector reference number.","Chaque information listée, son emplacement et le numéro de référence sectoriel.")},
   {h:_("Omissions","Omissions"),p:_("Requirement, reason, explanation for anything not reported.","Exigence, motif, explication pour tout ce qui n’est pas publié.")}]}]},
 {k:"order",q:_("Order the header and rows of Kivalo’s index.","Ordonnez l’en-tête et les lignes de l’index de Kivalo."),
  items:_(["Statement of use, GRI 1 used, applicable Sector Standard: GRI 14","GRI 2 general disclosures","GRI 3-1 and 3-2","Material topic Tailings: 3-3, then listed disclosures with reference numbers","Material topic Closure and rehabilitation","Sector topics determined not material, with explanations"],["Déclaration d’utilisation, GRI 1 utilisée, norme sectorielle applicable : GRI 14","Informations générales GRI 2","GRI 3-1 et 3-2","Enjeu matériel Résidus : 3-3, puis informations listées avec numéros de référence","Enjeu matériel Fermeture et réhabilitation","Enjeux sectoriels jugés non matériels, avec explications"])},
 {k:"multi",q:_("Which must appear for the material topic “closure and rehabilitation”? Select all that apply.","Que doit-on trouver pour l’enjeu matériel « fermeture et réhabilitation » ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Disclosure 3-3 with its location","The disclosures GRI 14 lists for the topic","The sector reference number for each","The CEO’s opinion on closure"],["L’information 3-3 avec son emplacement","Les informations listées par GRI 14 pour l’enjeu","Le numéro de référence sectoriel de chacune","L’avis du dirigeant sur la fermeture"]),a:[0,1,2],
  w:_("Each material sector topic carries 3-3, its listed disclosures and their reference numbers, or valid omissions.","Chaque enjeu sectoriel matériel comporte 3-3, ses informations listées et leurs numéros de référence, ou des omissions valables.")},
 {k:"mcq",q:_("Kivalo does not operate in conflict-affected areas. A GRI 14 topic covers conflict-affected and high-risk areas. What goes in the index?","Kivalo n’opère pas en zone de conflit. Un enjeu de GRI 14 porte sur les zones de conflit et à haut risque. Que met-on dans l’index ?"),
  o:_(["The topic, marked not material, with an explanation","Nothing at all","The topic with every disclosure blank","A reason for omission on each disclosure"],["L’enjeu, marqué non matériel, avec une explication","Rien du tout","L’enjeu avec toutes les informations vides","Un motif d’omission pour chaque information"]),a:0,
  w:_("Sector topics determined not material are listed with an explanation. Reasons for omission apply to disclosures of material topics.","Les enjeux sectoriels jugés non matériels sont listés avec une explication. Les motifs d’omission concernent les informations des enjeux matériels.")}
 ]},
{id:"g3m4l3",min:12,t:_("Review series: sector report extracts","Série de relecture : extraits de rapports sectoriels"),
 goals:_(["Judge sector disclosures against GRI 13 and 14","Spot invalid exclusions","Spot figures that do not hold"],["Juger des informations sectorielles selon GRI 13 et 14","Repérer les exclusions invalides","Repérer les chiffres qui ne tiennent pas"]),
 steps:[
 {k:"vis",v:"deck",h:_("Read like a reviewer","Lire comme un relecteur"),slides:[
  {l:"big",kick:_("Three questions","Trois questions"),big:_("Is every listed topic either reported or excluded with a real reason? Do the figures add up? Is the bad news as visible as the good?","Chaque enjeu listé est-il publié ou écarté pour une vraie raison ? Les chiffres se recoupent-ils ? Les mauvaises nouvelles sont-elles aussi visibles que les bonnes ?"),sub:_("Two extracts follow.","Deux extraits suivent.")}]},
 {k:"spot",q:_("Extract 1, Serra Alta. Tap the problems.","Extrait 1, Serra Alta. Touchez les problèmes.") ,
  sents:_(["79% of soy volume was verified conversion-free against our cut-off date.","Natural ecosystem conversion is not material because our own farms are fully legal.","Antibiotics use is not material: we have no livestock or aquaculture in our value chain.","Smallholders earn a living income thanks to our 10% premium."],["79 % des volumes de soja ont été vérifiés sans conversion par rapport à notre date butoir.","La conversion des écosystèmes naturels n’est pas matérielle car nos exploitations sont entièrement légales.","L’utilisation d’antibiotiques n’est pas matérielle : nous n’avons ni élevage ni aquaculture dans notre chaîne.","Les petits producteurs gagnent un revenu vital grâce à notre prime de 10 %."]),a:[1,3],
  w:_("Legality is not the test, and supplier farms matter. A premium is not evidence of living income.","La légalité n’est pas le critère, et les exploitations fournisseurs comptent. Une prime ne prouve pas le revenu vital.")},
 {k:"spot",q:_("Extract 2, Kivalo. Tap the problems.","Extrait 2, Kivalo. Touchez les problèmes.") ,
  sents:_(["Closure costs are estimated at $180 million, of which $126 million is provisioned.","Tailings details are withheld for security reasons.","255 of 340 resettled households have completed livelihood restoration.","Artisanal mining is not material because the miners are trespassing."],["Les coûts de fermeture sont estimés à 180 millions de dollars, dont 126 millions provisionnés.","Les détails sur les résidus ne sont pas publiés pour des raisons de sécurité.","255 des 340 ménages réinstallés ont achevé le rétablissement de leurs moyens de subsistance.","L’exploitation artisanale n’est pas matérielle car les mineurs sont des intrus."]),a:[1,3],
  w:_("A blanket security claim cannot replace tailings governance disclosures, and trespass does not remove an impact on livelihoods and safety.","Une invocation générale de la sécurité ne remplace pas les informations sur la gouvernance des résidus, et l’intrusion ne supprime pas l’impact sur la subsistance et la sécurité.")}
 ]});

const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).g3; if(X) X.push(
{q:_("A sector topic found not material must be…","Un enjeu sectoriel jugé non matériel doit être…"),o:_(["Listed with an explanation","Left out silently","Reported in full anyway","Moved under GRI 2"],["Listé avec une explication","Omis sans rien dire","Publié en entier","Déplacé en GRI 2"]),a:0,w:_("In the content index.","Dans l’index de contenu.")},
{q:_("Which is a valid reason to exclude a sector topic?","Lequel est un motif valable pour écarter un enjeu sectoriel ?"),o:_(["The impacts do not occur","Data is missing","No complaints received","The topic is sensitive"],["Les impacts n’existent pas","Les données manquent","Aucune plainte reçue","Le sujet est sensible"]),a:0,w:_("With evidence.","Avec preuves.")},
{q:_("Clearing native savanna after the cut-off date is…","Défricher de la savane native après la date butoir est…"),o:_(["Conversion","Not relevant","Allowed if legal","Reforestation"],["Une conversion","Hors sujet","Admis si légal","Un reboisement"]),a:0,w:_("Not only forests count.","Les forêts ne sont pas seules en cause.")},
{q:_("412 of 520 kt verified conversion-free is…","412 sur 520 kt vérifiés sans conversion font…"),o:_(["79.2%","90.0%","52.0%","41.2%"],["79,2 %","90,0 %","52,0 %","41,2 %"]),a:0,w:_("412 ÷ 520.","412 ÷ 520.")},
{q:_("A living income gap compares household income with…","Un écart au revenu vital compare le revenu du ménage à…"),o:_(["A living income benchmark","The minimum wage","The market price","Last year’s income"],["Une référence de revenu vital","Le salaire minimum","Le prix du marché","Le revenu de l’an dernier"]),a:0,w:_("For the region and household type.","Pour la région et le type de ménage.")},
{q:_("Closure provisions below the cost estimate signal…","Des provisions de fermeture inférieures au coût estimé signalent…"),o:_(["A funding risk","Good management","A tax saving","Nothing"],["Un risque de financement","Une bonne gestion","Une économie d’impôt","Rien"]),a:0,w:_("For communities and the state.","Pour les communautés et l’État.")},
{q:_("Tailings disclosures under GRI 14 cover…","Les informations sur les résidus selon GRI 14 couvrent…"),o:_(["Governance, monitoring and emergency plans","The volume stored only","Nothing, for site security","The engineer’s name and licence"],["Gouvernance, surveillance et plans d’urgence","Le volume stocké seulement","Rien, pour la sécurité du site","Le nom et la licence de l’ingénieur"]),a:0,w:_("With affected communities.","Avec les communautés concernées.")},
{q:_("Each disclosure of a material sector topic shows…","Chaque information d’un enjeu sectoriel matériel indique…"),o:_(["Its sector reference number","Its cost to produce","The name of its author","Its number of pages"],["Son numéro de référence sectoriel","Son coût de production","Le nom de son auteur","Son nombre de pages total"]),a:0,w:_("As listed in the Sector Standard.","Comme listé dans la norme sectorielle.")},
{q:_("Artisanal miners on a concession are first addressed through…","Les mineurs artisanaux sur une concession sont d’abord traités par…"),o:_(["Engagement","Eviction","Fencing","Silence"],["Le dialogue","L’expulsion","La clôture","Le silence"]),a:0,w:_("Security responses must respect human rights.","Les réponses sécuritaires doivent respecter les droits humains.")},
{q:_("“Not material because our farms are legal” fails because…","« Non matériel car nos exploitations sont légales » échoue car…"),o:_(["Legality is not the materiality test","The sentence is too short","GRI bans the word legal","Farms are never material topics"],["La légalité n’est pas le critère de matérialité","C’est trop court","GRI interdit le mot légal","Les exploitations ne sont jamais matérielles"]),a:0,w:_("Impacts are the test.","Le critère, ce sont les impacts.")}
);
})();
