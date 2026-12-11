/* Course 8 — Modules 4–5 */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C8M = window.C8M || [];

M[3] = {id:"c8m4", t:_("Writing that earns trust","Une écriture qui inspire confiance"),
lessons:[
{id:"c8m4l1",min:10,t:_("The CEO statement and the materiality narrative","Le message du PDG et le récit de matérialité"),
 goals:_(["Give the CEO statement its four functions","Tell boilerplate from substance","Connect material topics to the structure of the report"],["Donner au message du PDG ses quatre fonctions","Distinguer le texte convenu du contenu","Relier les enjeux matériels à la structure du rapport"]),
 steps:[
 {k:"vis",v:"deck",h:_("The first page sets the tone for all the others","La première page donne le ton de toutes les autres"),
  slides:[
  {l:"icons",h:_("Four functions","Quatre fonctions"),items:[
    {ic:"target",h:_("Link strategy to impacts","Relier stratégie et impacts"),p:_("Name the material topics, not “sustainability”.","Nommer les enjeux matériels, pas « la durabilité ».")},
    {ic:"search",h:_("Explain the reasoning","Expliquer le raisonnement"),p:_("Why the approach is what it is.","Pourquoi l’approche est celle-là.")},
    {ic:"alert",h:_("Be honest","Être honnête"),p:_("What is not going well, and why.","Ce qui ne va pas, et pourquoi.")},
    {ic:"eye",h:_("Set the tone","Donner le ton"),p:_("An honest opening makes the data sections believable.","Une ouverture honnête rend les sections chiffrées crédibles.")}]},
  {l:"compare",h:_("Two openings","Deux ouvertures"),
   left:{h:_("Boilerplate","Texte convenu"),items:_(["“Proud to present… committed to sustainability… significant progress on our journey.”","No data, no topics, no difficulty"],["« Fiers de vous présenter… engagés pour la durabilité… des progrès significatifs sur notre chemin. »","Aucune donnée, aucun enjeu, aucune difficulté"])},
   right:{h:_("Substance","Contenu"),items:_(["The German transition risk, sized at £75–95m","Scope 1 and 2 down 22% against 2022","The gender pay gap widening from 14% to 17%, and why","The Malaysian water data gap"],["Le risque de transition allemand, chiffré à 75-95 M£","Les scopes 1 et 2 en baisse de 22 % par rapport à 2022","L’écart salarial passé de 14 % à 17 %, et pourquoi","La lacune sur les données d’eau en Malaisie"])}},
  {l:"big",kick:_("The credibility test","Le test de crédibilité"),big:_("Would an analyst learn anything from this statement that is not already in the tables?","Un analyste apprendrait-il dans ce message quelque chose qui ne figure pas déjà dans les tableaux ?"),sub:_("If not, the statement has not done its job.","Si non, le message n’a pas rempli son rôle.")}
 ]},
 {k:"spot",q:_("Draft CEO statement for Alderton. Tap the sentences that add nothing an analyst could use.","Projet de message du PDG d’Alderton. Touchez les phrases qui n’apportent rien d’utilisable à un analyste."),
  sents:_(["Sustainability is at the heart of everything we do.","Our German automotive coatings business, 23% of revenue, is exposed to the shift to electric vehicles; we estimate £75–95m of revenue at risk by 2030.","Our gender pay gap widened from 14% to 17%, mainly because of the seniority mix in the business we acquired; page 52 sets out our response.","We are on an exciting journey and look forward to the future.","Water data for Malaysia covers only the second half of the year because meters were installed in Q3."],
          ["La durabilité est au cœur de tout ce que nous faisons.","Notre activité allemande de revêtements automobiles, 23 % du chiffre d’affaires, est exposée au passage aux véhicules électriques ; nous estimons 75 à 95 M£ de chiffre d’affaires en jeu d’ici 2030.","Notre écart salarial est passé de 14 % à 17 %, surtout à cause de la structure d’ancienneté de l’activité rachetée ; la page 52 présente notre réponse.","Nous sommes sur un chemin passionnant et regardons l’avenir avec enthousiasme.","Les données d’eau de la Malaisie ne couvrent que le second semestre, car les compteurs ont été installés au T3."]),
  a:[0,3],
  w:_("The other three sentences name a risk, a setback and a gap. That is what makes a reader keep going.","Les trois autres phrases nomment un risque, un revers et une lacune. C’est ce qui donne envie de continuer à lire.")},
 {k:"mcq",q:_("What makes a CEO statement compliant with GRI 2-22?","Qu’est-ce qui rend un message du PDG conforme à GRI 2-22 ?"),
  o:_(["Its length and level of detail","It links the strategy to the business model and the material impacts","A signature and a portrait photo","A mention of the UN Sustainable Development Goals"],["Sa longueur et son niveau de détail","Il relie la stratégie au modèle d’affaires et aux impacts matériels","Une signature et une photo du dirigeant","La mention des Objectifs de développement durable"]),a:1,
  w:_("Generic commitment fails the requirement even when it is well written.","Un engagement générique ne satisfait pas l’exigence, même bien écrit.")}
 ]},

{id:"c8m4l2",min:10,t:_("Performance sections that connect strategy to data","Des sections de performance qui relient stratégie et données"),
 goals:_(["Use a five-step arc for each topic","Disaggregate where it matters","Combine narrative and tables"],["Utiliser un arc en cinq étapes pour chaque enjeu","Désagréger là où cela compte","Combiner récit et tableaux"]),
 steps:[
 {k:"vis",v:"deck",h:_("Is there a plan, and is it working?","Y a-t-il un plan, et fonctionne-t-il ?"),
  slides:[
  {l:"flow",h:_("Five steps","Cinq étapes"),steps:[
    {h:_("Context","Contexte"),p:_("Why the topic matters for Alderton specifically.","Pourquoi l’enjeu compte pour Alderton en particulier.")},
    {h:_("Targets","Objectifs"),p:_("Scope, base year, milestones.","Périmètre, référence, jalons.")},
    {h:_("Actions","Actions"),p:_("What was done and with what effect, not programme names.","Ce qui a été fait et avec quel effet, pas des noms de programmes.")},
    {h:_("Results","Résultats"),p:_("The figure, the prior year, the target, and why it moved.","Le chiffre, l’année précédente, l’objectif, et pourquoi il a bougé.")},
    {h:_("Next steps","Prochaines étapes"),p:_("What happens next year and what success looks like.","Ce qui se passe l’an prochain et à quoi ressemble la réussite.")}]},
  {l:"bars",h:_("Health and safety, disaggregated","Santé et sécurité, désagrégée"),rows:[
    {lab:_("Employee LTIFR","LTIFR salariés"),v:47,val:_("1.4: ahead of the 2027 milestone of 1.6","1,4 : en avance sur le jalon 2027 de 1,6"),c:"#4CAF7A"},
    {lab:_("Contractor LTIFR","LTIFR sous-traitants"),v:70,val:_("2.1: above target, the gap to explain","2,1 : au-dessus de l’objectif, l’écart à expliquer"),c:"#D9534F"},
    {lab:_("Near-miss reports","Signalements de presque-accidents"),v:60,val:_("Up 34%: a positive sign, if explained","En hausse de 34 % : un bon signe, s’il est expliqué")}],
   note:_("GRI 403 asks for employees and other workers separately. A combined figure would hide the contractor problem.","GRI 403 demande les salariés et les autres travailleurs séparément. Un chiffre combiné masquerait le problème des sous-traitants.")}
 ]},
 {k:"order",q:_("Put the climate section’s paragraphs in the five-step order.","Remettez les paragraphes de la section climat dans l’ordre des cinq étapes."),
  items:_(["Wolfsburg produces 71% of Scope 1 and 2 emissions","Target: 42% absolute cut by 2030 against 2022, SBTi-validated","Coating line converted at Wolfsburg, saving 1,200 MWh for £0.9m","9,660 tCO₂e, 22% below base, ahead of the 2025 milestone","Second line conversion and a supplier programme for Scope 3 in FY2027"],["Wolfsburg produit 71 % des émissions de scopes 1 et 2","Objectif : 42 % de baisse absolue d’ici 2030 par rapport à 2022, validé par la SBTi","Ligne de revêtement convertie à Wolfsburg, 1 200 MWh économisés pour 0,9 M£","9 660 tCO₂e, 22 % sous la référence, en avance sur le jalon 2025","Conversion d’une seconde ligne et programme fournisseurs pour le scope 3 en 2027"]),
  w:_("Context, target, actions, results, next steps. Skip actions or next steps and the reader cannot judge whether the plan is credible.","Contexte, objectif, actions, résultats, prochaines étapes. Sans actions ni prochaines étapes, le lecteur ne peut pas juger de la crédibilité du plan.")},
 {k:"mcq",q:_("“Our LTIFR was 1.4 this year.” What is wrong with this as a performance disclosure?","« Notre LTIFR était de 1,4 cette année. » Qu’est-ce qui ne va pas dans cette publication ?"),
  o:_(["The number is too low to be credible","A figure with no target, comparison, explanation or next step","LTIFR is not an indicator recognised by GRI","It should have been presented in a table"],["Le chiffre est trop bas pour être crédible","Un chiffre sans objectif, comparaison, explication ni suite","Le LTIFR n’est pas un indicateur reconnu par la GRI","Il aurait dû être présenté dans un tableau"]),a:1,
  w:_("A number alone answers “what?” but not “so what?”.","Un chiffre seul répond à « quoi ? » mais pas à « et alors ? ».")}
 ]},

{id:"c8m4l3",min:10,t:_("Gaps, misses and bad news","Lacunes, objectifs manqués et mauvaises nouvelles"),
 goals:_(["Disclose a data gap with four elements","Own a missed target with five elements","Report an incident factually"],["Publier une lacune de données avec quatre éléments","Assumer un objectif manqué avec cinq éléments","Rendre compte d’un incident de façon factuelle"]),
 steps:[
 {k:"vis",v:"deck",h:_("If something material happened, is it in the report?","Si quelque chose de matériel s’est produit, est-ce dans le rapport ?"),
  slides:[
  {l:"flow",h:_("A data gap, disclosed properly","Une lacune de données, bien publiée"),steps:[
    {h:_("Be specific","Être précis"),p:_("“Malaysian water for Q1–Q2 is unavailable: meters were installed in Q3.”","« L’eau en Malaisie pour T1-T2 est indisponible : les compteurs ont été installés au T3. »")},
    {h:_("Explain any estimate","Expliquer toute estimation"),p:_("“28,000 m³ extrapolated from production volume, ±15%.”","« 28 000 m³ extrapolés à partir des volumes produits, ±15 %. »")},
    {h:_("Give coverage","Donner la couverture"),p:_("“The reported figure covers 77% of operations.”","« Le chiffre publié couvre 77 % des activités. »")},
    {h:_("Commit to a fix","S’engager sur une correction"),p:_("“Full-year Malaysian data from FY2027.”","« Données annuelles complètes pour la Malaisie dès 2027. »")}]},
  {l:"icons",h:_("A missed target, owned","Un objectif manqué, assumé"),items:[
    {ic:"x",h:_("State the miss","Énoncer l’écart"),p:_("“The pay gap widened from 14% to 17%”, not “we are making progress”.","« L’écart salarial est passé de 14 % à 17 % », pas « nous progressons ».")},
    {ic:"search",h:_("Root cause","Cause"),p:_("The seniority mix of the acquired workforce.","La structure d’ancienneté des effectifs rachetés.")},
    {ic:"scale",h:_("What was in control","Ce qui était maîtrisé"),p:_("The acquisition was a choice; the inherited demographics were not.","L’acquisition était un choix ; la démographie héritée, non.")},
    {ic:"target",h:_("Specific response","Réponse précise"),p:_("A structured promotion review and targets for promotion cohorts.","Une revue structurée des promotions et des objectifs par cohorte.")},
    {ic:"clock",h:_("Revised commitment","Engagement révisé"),p:_("14% or below by FY2028.","14 % ou moins d’ici 2028.")}]}
 ]},
 {k:"mcq",q:_("The team wants to drop the prior-year pay gap figure because the gap widened. The head of sustainability objects. Who is right?","L’équipe veut retirer le chiffre de l’écart salarial de l’année précédente parce qu’il s’est creusé. La directrice durabilité s’y oppose. Qui a raison ?"),
  o:_(["The team: showing a deterioration hurts the company’s reputation","Head of sustainability: comparability needs the prior year; dropping it only when worse is selective","Both: keep the figure in the data table but leave it out of the narrative text","Neither: the whole pay gap topic should be dropped this year"],["L’équipe : montrer une dégradation nuit à la réputation de l’entreprise","La directrice durabilité : la comparabilité exige l’an passé ; le retirer quand ça se dégrade est sélectif","Les deux : garder le chiffre dans le tableau mais pas dans le texte du rapport","Aucun : il faut retirer tout le sujet de l’écart salarial cette année"]),a:1,
  w:_("Readers notice when a trend disappears in the year it turns. The explanation is the protection, not the omission.","Les lecteurs remarquent quand une tendance disparaît l’année où elle se retourne. C’est l’explication qui protège, pas l’omission.")},
 {k:"sort",q:_("Acceptable or not?","Acceptable ou non ?"),cats:_(["Acceptable","Not acceptable"],["Acceptable","Pas acceptable"]),
  items:[[_("“Some data is still being developed.”","« Certaines données sont encore en cours d’élaboration. »"),1],[_("Scope 1 rose 8% because of an acquired plant; the increase is 410 tCO₂e and the target is being re-based under SBTi rules","Le scope 1 a augmenté de 8 % à cause d’une usine rachetée ; la hausse est de 410 tCO₂e et l’objectif est recalculé selon les règles SBTi"),0],[_("A partial figure presented as a group total","Un chiffre partiel présenté comme un total groupe"),1],[_("A solvent leak at Wolfsburg described factually: contained, no injuries, regulator notified, valve maintenance procedure changed","Une fuite de solvant à Wolfsburg décrite factuellement : contenue, sans blessé, régulateur prévenu, procédure de maintenance des vannes modifiée"),0],[_("“We are making progress towards” a target that was missed","« Nous progressons vers » un objectif manqué"),1]],
  w:_("Specific, sized, explained and with a response: that is the pattern every difficult disclosure should follow.","Précis, chiffré, expliqué et avec une réponse : c’est le schéma que doit suivre toute publication difficile.")}
 ]}
],
quiz:[
 {q:_("What distinguishes a GRI 2-22 compliant CEO statement?","Qu’est-ce qui distingue un message du PDG conforme à GRI 2-22 ?"),o:_(["Its length and the number of pages","Link between strategy, business model and impacts","A photo of the chief executive on site","A positive and confident tone"],["Sa longueur et son nombre total de pages","Le lien stratégie, modèle d’affaires et impacts matériels","Une photo du directeur général sur un site","Un ton positif et assuré"]),a:1,w:_("Name the topics and the difficulties.","Nommer les enjeux et les difficultés.")},
 {q:_("What is wrong with “Our LTIFR was 1.4”?","Qu’est-ce qui ne va pas dans « Notre LTIFR était de 1,4 » ?"),o:_(["Nothing is wrong with it","No target, comparison, explanation or next step","It is the wrong safety metric to use","It is too precise to be credible"],["Rien, il est correct","Ni objectif, ni comparaison, ni explication, ni suite","Ce n’est pas le bon indicateur","Il est trop précis pour être crédible"]),a:1,w:_("Use the five-step arc.","Utiliser l’arc en cinq étapes.")},
 {q:_("How should the Malaysian water estimate be disclosed?","Comment publier l’estimation d’eau en Malaisie ?"),o:_(["As measured data, like the other sites","As an estimate, with method, uncertainty, coverage and a date for full data","Not disclosed at all until meters are installed","In a short footnote at the end of the report, without further detail"],["Comme une donnée mesurée, comme les autres sites","Comme estimation, avec méthode, incertitude, couverture et date des données complètes","Pas publiée du tout avant l’installation des compteurs","Dans une courte note de bas de page en fin de rapport, sans plus de détail"]),a:1,w:_("Four elements of transparency.","Quatre éléments de transparence.")},
 {q:_("Scope 1 rose 8% against a reduction target. What is the best approach?","Le scope 1 a augmenté de 8 % malgré un objectif de baisse. Quelle est la meilleure approche ?"),o:_(["Leave the figure out of the report","Explain the cause, the size and the response","Show only the intensity metric instead","Blame an unusually cold winter"],["Retirer le chiffre du rapport","Expliquer la cause, l’ampleur et la réponse","Ne montrer que l’indicateur en intensité","Invoquer un hiver exceptionnellement froid"]),a:1,w:_("Context with accountability.","Du contexte avec de la responsabilité.")},
 {q:_("Why keep the prior-year pay gap figure?","Pourquoi garder le chiffre de l’écart salarial de l’année précédente ?"),o:_(["For page layout and design reasons","Comparability, and to avoid selective disclosure","It makes the section shorter to read","External auditors prefer more numbers"],["Pour des raisons de mise en page","La comparabilité, et éviter une publication sélective","La section est plus courte à lire","Les auditeurs préfèrent plus de chiffres"]),a:1,w:_("Trends must not vanish when they turn.","Les tendances ne doivent pas disparaître quand elles se retournent.")}
]};

M[4] = {id:"c8m5", t:_("Assurance and publication","Assurance et publication"),
lessons:[
{id:"c8m5l1",min:10,t:_("What assurance gives you","Ce que l’assurance apporte"),
 goals:_(["Tell limited from reasonable assurance","Know which standards apply","Choose a provider and a scope"],["Distinguer assurance limitée et raisonnable","Savoir quelles normes s’appliquent","Choisir un prestataire et un périmètre"]),
 steps:[
 {k:"vis",v:"deck",h:_("A conclusion, not a guarantee","Une conclusion, pas une garantie"),
  slides:[
  {l:"compare",neutral:true,h:_("Two levels","Deux niveaux"),
   left:{h:_("Limited","Limitée"),items:_(["“Nothing has come to our attention…”","Enquiry, analytical review, targeted testing","The CSRD level, now with no planned move beyond it"],["« Rien n’a attiré notre attention… »","Entretiens, revue analytique, tests ciblés","Le niveau de la CSRD, sans passage prévu au-delà"])},
   right:{h:_("Reasonable","Raisonnable"),items:_(["“Presents fairly, in all material respects”","Substantive testing, sampling, site visits","Close to a financial audit in effort"],["« Présente sincèrement, dans tous ses aspects significatifs »","Tests de détail, échantillonnage, visites de sites","Proche d’un audit financier en effort"])}},
  {l:"timeline",h:_("The standards","Les normes"),ev:[
    {d:"ISAE 3000",t:_("General standard for assurance on non-financial information: headcount, safety, water.","Norme générale d’assurance sur l’information non financière : effectifs, sécurité, eau.")},
    {d:"ISAE 3410",t:_("Specific to greenhouse gas statements: boundaries, emission factors, estimation.","Spécifique aux déclarations de gaz à effet de serre : périmètres, facteurs d’émission, estimations.")},
    {d:"ISSA 5000",t:_("The IAASB’s new standard for sustainability assurance, effective for periods starting on or after 15 December 2026, replacing the use of ISAE 3000 and 3410 for this purpose.","La nouvelle norme de l’IAASB pour l’assurance de durabilité, applicable aux périodes ouvertes à partir du 15 décembre 2026, qui remplace l’usage d’ISAE 3000 et 3410 dans ce domaine.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Alderton’s first assurance engagement","La première mission d’assurance d’Alderton"),meta:_("FY2026 report","Rapport 2026"),
   facts:_(["In scope: Scope 1, Scope 2 market-based, total headcount and employee LTIFR","Out of scope this year: Scope 3, Malaysian water, supply chain social data","Provider chosen for chemicals GHG experience and site visits in Germany and the UK","Next year: Scope 3 categories 1 to 5 and Malaysian safety data"],["Dans le périmètre : scope 1, scope 2 fondé sur le marché, effectif total et LTIFR salariés","Hors périmètre cette année : scope 3, eau en Malaisie, données sociales de la chaîne d’approvisionnement","Prestataire choisi pour son expérience GES en chimie et ses visites en Allemagne et au Royaume-Uni","L’an prochain : scope 3 catégories 1 à 5 et données de sécurité en Malaisie"]),
   lesson:_("Start with the figures investors rely on most, and widen the scope as data streams mature.","Commencer par les chiffres sur lesquels les investisseurs s’appuient le plus, puis élargir à mesure que les données mûrissent.")}
 ]},
 {k:"match",q:_("Match each statement to the right assurance concept.","Associez chaque affirmation à la bonne notion d’assurance."),
  pairs:_([["“Nothing has come to our attention that causes us to believe…”","Limited assurance"],["“Presents fairly, in all material respects”","Reasonable assurance"],["Standard for greenhouse gas statements","ISAE 3410"],["New global standard for sustainability assurance","ISSA 5000"]],[["« Rien n’a attiré notre attention qui nous laisse penser… »","Assurance limitée"],["« Présente sincèrement, dans tous ses aspects significatifs »","Assurance raisonnable"],["Norme pour les déclarations de gaz à effet de serre","ISAE 3410"],["Nouvelle norme mondiale d’assurance de durabilité","ISSA 5000"]]),
  w:_("Limited assurance is not low quality. It is a different form of conclusion, based on less evidence.","L’assurance limitée n’est pas une qualité médiocre. C’est une autre forme de conclusion, fondée sur moins de preuves.")},
 {k:"mcq",q:_("What does the CSRD require on assurance after the Omnibus?","Qu’exige la CSRD en matière d’assurance après l’Omnibus ?"),
  o:_(["Reasonable assurance from the very first reporting year","Limited assurance, with the planned move to reasonable assurance dropped","No assurance at all for the first three years","Assurance only on Scope 3 emissions data"],["Une assurance raisonnable dès la toute première année","Une assurance limitée, le passage prévu à l’assurance raisonnable étant abandonné","Aucune assurance pendant les trois premières années de publication","Une assurance seulement sur les émissions de scope 3"]),a:1,
  w:_("Many companies still choose reasonable assurance on key figures, such as Scope 1 and 2, because investors value it.","Beaucoup d’entreprises choisissent tout de même une assurance raisonnable sur des chiffres clés, comme les scopes 1 et 2, parce que les investisseurs y tiennent.")}
 ]},

{id:"c8m5l2",min:10,t:_("Getting ready for the assurer","Se préparer pour l’auditeur"),
 goals:_(["Assemble the four types of evidence","Know the five procedures an assurer runs","Avoid the four common preparation failures"],["Rassembler les quatre types de preuves","Connaître les cinq procédures de l’auditeur","Éviter les quatre échecs fréquents de préparation"]),
 steps:[
 {k:"vis",v:"deck",h:_("Could a stranger reproduce the figure?","Un inconnu pourrait-il reproduire le chiffre ?"),
  slides:[
  {l:"icons",h:_("Five procedures","Cinq procédures"),items:[
    {ic:"search",h:_("Tracing","Traçage"),p:_("From source record to calculation to published figure. The most common failure point.","De la pièce source au calcul puis au chiffre publié. Le point d’échec le plus fréquent.")},
    {ic:"chart",h:_("Recalculation","Recalcul"),p:_("The assurer redoes a sample.","L’auditeur refait un échantillon.")},
    {ic:"scale",h:_("Consistency","Cohérence"),p:_("Same method across sites and years.","La même méthode entre sites et années.")},
    {ic:"alert",h:_("Analytical review","Revue analytique"),p:_("Unexplained movements and odd ratios.","Les variations inexpliquées et les ratios anormaux.")},
    {ic:"eye",h:_("Inquiry and observation","Entretiens et observation"),p:_("Talking to data owners, visiting sites.","Parler aux responsables, visiter les sites.")}]},
  {l:"timeline",h:_("The engagement timeline","Le calendrier de la mission"),ev:[
    {d:_("Nov–Dec","Nov.-déc."),t:_("Scope and terms agreed, method explained to the assurer.","Périmètre et conditions arrêtés, méthode expliquée à l’auditeur.")},
    {d:_("Jan–Feb","Janv.-févr."),t:_("Sample tracing, site visits to Wolfsburg and the UK.","Traçage sur échantillon, visites de Wolfsburg et du Royaume-Uni.")},
    {d:_("March","Mars"),t:_("Full data package submitted after an internal dry run.","Dossier complet transmis après un essai interne.")},
    {d:_("April–May","Avril-mai"),t:_("Procedures, draft report, queries, representation letters.","Procédures, projet de rapport, questions, lettres d’affirmation.")},
    {d:_("June","Juin"),t:_("Final assurance report published with the sustainability report.","Rapport d’assurance définitif publié avec le rapport de durabilité.")}]}
 ]},
 {k:"match",q:_("Match each preparation failure to its prevention.","Associez chaque échec de préparation à sa prévention."),
  pairs:_([["A personal spreadsheet, overwritten, no versions","A shared, version-controlled file with a change log"],["Different emission factor years in the UK and Germany","Method locked at the start of the cycle"],["The person who prepared the data has left","Method documented independently of the preparer"],["“All manufacturing employees” but temporary staff excluded","Coverage definition reconciled against the HR extract"]],[["Un tableur personnel, écrasé, sans versions","Un fichier partagé, versionné, avec journal des modifications"],["Des facteurs d’émission d’années différentes au Royaume-Uni et en Allemagne","Méthode figée au début du cycle"],["La personne qui a préparé les données est partie","Méthode documentée indépendamment du préparateur"],["« Tous les salariés de production » mais intérimaires exclus","Définition de la couverture rapprochée de l’extraction RH"]]),
  w:_("A dry run by someone who did not prepare the figures finds most of these before the assurer does.","Un essai mené par quelqu’un qui n’a pas préparé les chiffres repère la plupart de ces points avant l’auditeur.")},
 {k:"multi",q:_("What is the minimum evidence an assurer needs for Alderton’s Scope 1 figure? Select all that apply.","Quelles preuves minimales l’auditeur exige-t-il pour le scope 1 d’Alderton ? Sélectionnez toutes les bonnes réponses."),
  o:_(["The calculation from source data through emission factors to the published figure","Source records such as meter readings and fuel invoices","Who prepared and who reviewed the data","The CEO’s statement","A press release"],["Le calcul des données sources jusqu’au chiffre publié, en passant par les facteurs d’émission","Les pièces sources comme les relevés et factures de combustible","Qui a préparé et qui a revu les données","Le message du PDG","Un communiqué de presse"]),a:[0,1,2],
  w:_("Assurers test the trail, not just the number.","Les auditeurs testent la piste, pas seulement le chiffre.")}
 ]},

{id:"c8m5l3",min:9,t:_("Publishing and talking about the report","Publier le rapport et en parler"),
 goals:_(["Run the review sequence before sign-off","Choose the publication channels","Plan communication before, on and after publication day"],["Organiser la séquence de revue avant validation","Choisir les canaux de publication","Préparer la communication avant, pendant et après le jour de publication"]),
 steps:[
 {k:"vis",v:"deck",h:_("One dataset, several channels","Un jeu de données, plusieurs canaux"),
  slides:[
  {l:"flow",h:_("Review sequence","Séquence de revue"),steps:[
    {h:_("Sustainability team","Équipe durabilité"),p:_("Completeness against the index, cross-references, facts.","Complétude face à l’index, renvois, faits.")},
    {h:_("Finance","Finance"),p:_("Financial figures and consistency with the accounts.","Chiffres financiers et cohérence avec les comptes.")},
    {h:_("Legal","Juridique"),p:_("Listing rules, inside information, statements that could create liability.","Règles de cotation, information privilégiée, déclarations engageant la responsabilité.")},
    {h:_("CSO and CEO","Directrice durabilité et PDG"),p:_("Sign-off and consistency of the CEO statement.","Validation et cohérence du message du PDG.")},
    {h:_("Audit committee and board","Comité d’audit et conseil"),p:_("Assurance scope, material disclosures, formal approval for GRI 2-14.","Périmètre d’assurance, publications matérielles, approbation formelle pour GRI 2-14.")}]},
  {l:"timeline",h:_("Three moments of communication","Trois moments de communication"),ev:[
    {d:_("Before","Avant"),t:_("Brief major shareholders on key themes and material changes, before any press coverage.","Informer les principaux actionnaires des thèmes clés et des changements matériels, avant toute couverture médiatique.")},
    {d:_("On the day","Le jour J"),t:_("Press release and two or three key results; an internal announcement to all staff.","Communiqué et deux ou trois résultats clés ; une annonce interne à tous les salariés.")},
    {d:_("After","Après"),t:_("Notify rating agencies, submit CDP from the same data, prepare earnings-call answers, keep an investor query log.","Prévenir les agences de notation, remplir le CDP avec les mêmes données, préparer les réponses aux questions des résultats, tenir un journal des questions d’investisseurs.")}]}
 ]},
 {k:"mcq",q:_("Can Alderton meet its climate disclosure obligation with the standalone sustainability report alone?","Alderton peut-elle satisfaire son obligation de publication climat avec le seul rapport de durabilité autonome ?"),
  o:_(["Yes, the standalone report is enough","No: it must be in the annual report, in full or by cross-reference","Only if the standalone report has been externally assured","Only for the German entity of the group"],["Oui, le rapport autonome suffit","Non : elle doit être dans le rapport annuel, en entier ou par renvoi","Seulement si le rapport autonome a été vérifié par un tiers externe","Seulement pour l’entité allemande du groupe"]),a:1,
  w:_("The listing rules attach the obligation to the annual financial report. The standalone report adds depth; it does not replace it.","Les règles de cotation rattachent l’obligation au rapport financier annuel. Le rapport autonome apporte de la profondeur ; il ne le remplace pas.")},
 {k:"mcq",q:_("After publication, an investor asks whether the missing Scope 3 Category 11 figure means Alderton is hiding something. What should Alderton do?","Après la publication, un investisseur demande si l’absence du scope 3 catégorie 11 signifie qu’Alderton cache quelque chose. Que doit faire Alderton ?"),
  o:_(["Ignore the question until the next annual report","Reply directly: why the gap was disclosed, the method issue, when the figure comes; log it","Publish a rough estimate on the website the same day to close the matter","Quietly remove the gap from the online version of the report"],["Ignorer la question jusqu’au prochain rapport annuel","Répondre : pourquoi la lacune, la difficulté de méthode, quand viendra le chiffre ; consigner l’engagement","Publier une estimation grossière sur le site le jour même","Retirer discrètement la lacune de la version en ligne du rapport pour clore le sujet"]),a:1,
  w:_("A disclosed gap with a credible plan usually reassures. The query log makes sure the promise is kept next year.","Une lacune publiée avec un plan crédible rassure en général. Le journal des questions garantit que la promesse sera tenue l’an prochain.")}
 ]}
],
quiz:[
 {q:_("What conclusion does limited assurance express?","Quelle conclusion exprime une assurance limitée ?"),o:_(["Fair presentation in all material respects","Nothing came to the assurer’s attention suggesting material misstatement","Full compliance with every reporting standard applied in the report","No conclusion is expressed by the assurer"],["Une présentation sincère à tous égards significatifs","Rien n’a attiré l’attention de l’auditeur suggérant une anomalie significative","Une conformité totale à toutes les normes de reporting","L’auditeur n’exprime aucune conclusion"]),a:1,w:_("A negative form.","Une forme négative.")},
 {q:_("Which standard is specific to greenhouse gas statements?","Quelle norme est spécifique aux déclarations de GES ?"),o:_(["ISAE 3000","ISAE 3410","IFRS 9","GRI 1"],["ISAE 3000","ISAE 3410","IFRS 9","GRI 1"]),a:1,w:_("ISSA 5000 is now taking over for sustainability assurance.","ISSA 5000 prend désormais le relais pour l’assurance de durabilité.")},
 {q:_("What is the most common point where assurance evidence breaks?","Où la piste d’assurance casse-t-elle le plus souvent ?"),o:_(["Recalculation of the totals","Tracing from source to published figure","Site visits by the assurer","Printing and layout errors"],["Le recalcul des totaux","Le traçage de la source au chiffre publié","Les visites de sites de l’auditeur","Les erreurs d’impression et de mise en page"]),a:1,w:_("Undocumented steps break the trail.","Des étapes non documentées cassent la piste.")},
 {q:_("When should the assurer be engaged?","Quand faire intervenir l’auditeur ?"),o:_(["After the report is drafted","Before data collection begins","After publication","Never"],["Une fois le rapport rédigé","Avant le début de la collecte","Après la publication","Jamais"]),a:1,w:_("Scope and method agreed early.","Périmètre et méthode arrêtés tôt.")},
 {q:_("Who should hear about the report first?","Qui doit être informé du rapport en premier ?"),o:_(["Journalists, to shape the story","Major shareholders, before press coverage","Competitors, as a courtesy","Nobody before publication"],["Les journalistes, pour cadrer le récit","Les principaux actionnaires, avant la presse","Les concurrents, par courtoisie","Personne avant la publication"]),a:1,w:_("Investors should hear it from the company.","Les investisseurs doivent l’apprendre de l’entreprise.")}
]};
})();
