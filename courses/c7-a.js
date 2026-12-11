/* Course 7 — ESG Data Collection, KPIs and Performance Measurement. Modules 1–3. As at November 2026. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C7M = window.C7M || [];

M[0] = {id:"c7m1", t:_("Data you can stand behind","Des données qu’on peut défendre"),
lessons:[
{id:"c7m1l1",min:10,t:_("Why ESG data is harder than financial data","Pourquoi les données ESG sont plus difficiles que les données financières"),
 goals:_(["Name five features that make ESG data hard","Place an organisation on the data quality ladder","Recognise the three failures behind most restatements"],["Citer cinq caractéristiques qui rendent les données ESG difficiles","Situer une organisation sur l’échelle de qualité des données","Reconnaître les trois défaillances à l’origine de la plupart des retraitements"]),
 steps:[
 {k:"vis",v:"deck",h:_("No single ledger","Pas de grand livre unique"),
  c:_("Volta Industries: a German industrial machinery group, about 2,400 employees and €620m revenue, with plants in Germany, Poland and Mexico and 400 Tier 1 suppliers in 23 countries. Its first CSRD report, on FY2027, will need limited assurance.","Volta Industries : un groupe allemand de machines industrielles, environ 2 400 salariés et 620 M€ de chiffre d’affaires, avec des usines en Allemagne, en Pologne et au Mexique, et 400 fournisseurs de rang 1 dans 23 pays. Son premier rapport CSRD, sur l’exercice 2027, devra faire l’objet d’une assurance limitée."),
  slides:[
  {l:"icons",h:_("Five structural differences","Cinq différences structurelles"),items:[
    {ic:"doc",h:_("No common chart of accounts","Pas de plan comptable commun"),p:_("Frameworks define the same metric differently. Scope 2 alone has two legitimate methods.","Les référentiels définissent différemment le même indicateur. Le seul scope 2 a deux méthodes légitimes.")},
    {ic:"globe",h:_("Scattered sources","Des sources dispersées"),p:_("Utility bills, HR systems, supplier surveys and audit reports, each in its own format.","Factures d’énergie, systèmes RH, questionnaires fournisseurs et rapports d’audit, chacun dans son format.")},
    {ic:"search",h:_("Estimation","L’estimation"),p:_("Scope 3 and supplier social data often cannot be observed directly.","Le scope 3 et les données sociales des fournisseurs ne peuvent souvent pas être observés directement.")},
    {ic:"clock",h:_("Moving standards","Des normes qui bougent"),p:_("GRI in 2021, ISSB in 2023, simplified ESRS from 2027.","La GRI en 2021, l’ISSB en 2023, les ESRS simplifiées dès 2027.")},
    {ic:"eye",h:_("Two audiences","Deux publics"),p:_("Managers need granular, frequent data; external readers need consolidated, audited figures.","Les managers veulent des données fines et fréquentes ; les lecteurs externes, des chiffres consolidés et vérifiés.")}]},
  {l:"flow",h:_("The quality ladder","L’échelle de qualité"),steps:[
    {h:_("Available","Disponible"),p:_("The data exists somewhere.","La donnée existe quelque part.")},
    {h:_("Accurate","Exacte"),p:_("It reflects what happened.","Elle reflète ce qui s’est passé.")},
    {h:_("Complete","Complète"),p:_("Every site and period is covered.","Chaque site et chaque période sont couverts.")},
    {h:_("Consistent","Cohérente"),p:_("Same definition, same method, everywhere. Most organisations stall here.","Même définition, même méthode, partout. La plupart des organisations bloquent ici.")},
    {h:_("Comparable","Comparable"),p:_("Year on year and against peers.","D’une année sur l’autre et face aux pairs.")},
    {h:_("Auditable","Vérifiable"),p:_("An independent reviewer can trace it back to source.","Un contrôleur indépendant peut remonter jusqu’à la source.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Volta’s starting position","Le point de départ de Volta"),meta:_("Data diagnostic","Diagnostic des données"),
   facts:_(["Energy comes from utility invoices; Poland and Mexico have no site-level meters","Scope 2 uses the location-based method only","Scope 3 Category 1 is a spend-based estimate with wide uncertainty","Headcount, turnover and safety data sit in three HR systems in three formats","Community data is not collected"],["L’énergie vient des factures ; la Pologne et le Mexique n’ont pas de compteurs par site","Le scope 2 n’utilise que la méthode fondée sur la localisation","Le scope 3 catégorie 1 est une estimation monétaire très incertaine","Effectifs, rotation et sécurité sont dans trois systèmes RH sous trois formats","Les données sur les communautés ne sont pas collectées"]),
   lesson:_("Volta is strong on availability and broadly accurate, but consistency fails at once. That is where the work starts.","Volta est solide sur la disponibilité et globalement exacte, mais la cohérence échoue tout de suite. C’est là que le travail commence.")}
 ]},
 {k:"match",q:_("Match each data failure to an example.","Associez chaque défaillance à un exemple."),
  pairs:_([["Estimation presented as measurement","A spend-based Scope 3 figure published with no note on method"],["Inconsistent boundary","Mexico included in 2025, excluded in 2026, with no explanation"],["Proxy data at scale","Industry-average emission factors used when site meter data exists"]],[["Une estimation présentée comme une mesure","Un scope 3 monétaire publié sans note de méthode"],["Un périmètre incohérent","Le Mexique inclus en 2025, exclu en 2026, sans explication"],["Des approximations à grande échelle","Des facteurs d’émission moyens du secteur utilisés alors que les compteurs du site existent"]]),
  w:_("These three failures cause most restatements and qualified assurance opinions.","Ces trois défaillances expliquent la plupart des retraitements et des opinions d’assurance avec réserve.")},
 {k:"mcq",q:_("Two analysts calculate Volta’s Scope 2 emissions from the same data and get different numbers. What is the most likely reason?","Deux analystes calculent le scope 2 de Volta à partir des mêmes données et obtiennent des chiffres différents. Quelle est la raison la plus probable ?"),
  o:_(["One of the two analysts made an arithmetic error in the sum","The GHG Protocol allows location-based and market-based methods, with different results","Scope 2 cannot be calculated reliably from invoices alone","The underlying electricity data is incomplete for some sites"],["L’un des deux analystes a fait une erreur d’addition","Le GHG Protocol autorise les méthodes localisation et marché, aux résultats différents","Le scope 2 ne peut pas être calculé de façon fiable à partir des factures","Les données d’électricité sont incomplètes pour certains sites"]),a:1,
  w:_("Both methods are legitimate. The fix is to define which one each KPI uses, and to report both where standards require it.","Les deux méthodes sont légitimes. La solution est de définir celle qu’utilise chaque indicateur, et de publier les deux quand les normes l’exigent.")}
 ]},

{id:"c7m1l2",min:10,t:_("Data governance","La gouvernance des données"),
 goals:_(["Describe the four pillars of ESG data governance","Set up three levels of data ownership","Check the five control points assurers look for"],["Décrire les quatre piliers de la gouvernance des données ESG","Mettre en place trois niveaux de responsabilité des données","Vérifier les cinq points de contrôle qu’examinent les auditeurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("A management system, not an IT project","Un système de management, pas un projet informatique"),
  slides:[
  {l:"flow",h:_("Three levels of ownership","Trois niveaux de responsabilité"),steps:[
    {h:_("Site data owners","Responsables de site"),p:_("Collect and submit accurate data: the facilities manager for energy, the HR manager for people.","Collectent et transmettent des données exactes : le responsable des services généraux pour l’énergie, le responsable RH pour les effectifs.")},
    {h:_("Functional consolidators","Consolidateurs fonctionnels"),p:_("Review and validate by pillar: the sustainability analyst for environment, the HR director for social.","Revoient et valident par pilier : l’analyste durabilité pour l’environnement, la directrice RH pour le social.")},
    {h:_("Central ESG owner","Responsable ESG central"),p:_("Owns the final dataset, disclosure consistency and the relationship with the assurer.","Porte le jeu de données final, la cohérence des publications et la relation avec l’auditeur.")}]},
  {l:"timeline",h:_("The collection cycle","Le cycle de collecte"),ev:[
    {d:"1",t:_("Request: templates with definitions, units and deadlines go to sites.","Demande : des modèles avec définitions, unités et échéances partent vers les sites.")},
    {d:"2",t:_("Submission: sites fill them in from source systems and attach evidence.","Transmission : les sites les remplissent depuis leurs systèmes et joignent les justificatifs.")},
    {d:"3",t:_("Functional review: completeness, outliers, consistency with prior periods; queries go back.","Revue fonctionnelle : complétude, valeurs aberrantes, cohérence avec les périodes précédentes ; les questions repartent.")},
    {d:"4",t:_("Central validation: consolidation, boundary checks, method checks.","Validation centrale : consolidation, contrôle du périmètre et des méthodes.")},
    {d:"5",t:_("Approval and lock: signed off and frozen before disclosure.","Approbation et gel : validé et figé avant publication.")}]},
  {l:"icons",h:_("Five control points","Cinq points de contrôle"),items:[
    {ic:"doc",h:_("Source evidence","Justificatifs"),p:_("Traceable to a bill, payroll record or meter reading.","Rattachable à une facture, une paie ou un relevé.")},
    {ic:"search",h:_("Method notes","Notes de méthode"),p:_("Written, applied consistently, disclosed.","Écrites, appliquées de façon constante, publiées.")},
    {ic:"clock",h:_("Change log","Journal des modifications"),p:_("Every correction recorded with its reason.","Chaque correction consignée avec sa raison.")},
    {ic:"check",h:_("Approval trail","Piste d’approbation"),p:_("Evidence of review at the right levels.","La preuve d’une revue aux bons niveaux.")},
    {ic:"bank",h:_("Access control","Contrôle des accès"),p:_("Only authorised people can change figures.","Seules les personnes autorisées peuvent modifier les chiffres.")}]}
 ]},
 {k:"multi",q:_("Volta’s current process: sites email data in any format, nobody writes down how estimates are made, corrections overwrite old figures, nobody signs off, and the spreadsheet is open to everyone. Which control points are missing? Select all that apply.","Le processus actuel de Volta : les sites envoient leurs données par courriel sous n’importe quel format, personne n’écrit comment les estimations sont faites, les corrections écrasent les anciens chiffres, personne ne valide, et le tableur est ouvert à tous. Quels points de contrôle manquent ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Source evidence","Method notes","Change log","Approval trail","Access control"],["Justificatifs","Notes de méthode","Journal des modifications","Piste d’approbation","Contrôle des accès"]),a:[0,1,2,3,4],
  w:_("All five. That is a common starting point, and the reason Volta needs six months before its first assurance engagement.","Les cinq. C’est un point de départ fréquent, et la raison pour laquelle Volta a besoin de six mois avant sa première mission d’assurance.")},
{k:"order",q:_("Put Volta’s collection cycle in order.","Remettez le cycle de collecte de Volta dans l’ordre."),
  items:_(["Templates sent to sites","Sites submit data with evidence","Functional review and queries","Central validation","Approval and lock"],["Envoi des modèles aux sites","Transmission des données avec justificatifs","Revue fonctionnelle et questions","Validation centrale","Approbation et gel"]),
  w:_("The lock at the end matters: once disclosed, figures change only through the change log.","Le gel final compte : une fois publiés, les chiffres ne changent que via le journal des modifications.")},
  {k:"mcq",q:_("The sustainability team routinely adjusts site figures “to make them consistent with prior years”. What is the problem?","L’équipe durabilité ajuste régulièrement les chiffres des sites « pour les rendre cohérents avec les années précédentes ». Quel est le problème ?"),
  o:_(["None: consistency over time is a data quality","It hides real changes at sites and, without a change log, cannot be explained to an assurer","It takes too long to close the reporting period","Only the finance director is allowed to adjust reported figures"],["Aucun : la cohérence dans le temps est une qualité","Cela masque les vrais changements et, sans journal des modifications, reste inexplicable","Cela prend trop de temps pour clôturer la période","Seul le directeur financier a le droit d’ajuster les chiffres publiés"]),a:1,
  w:_("A real 30% jump in energy use is information. Smoothing it away destroys the signal and creates an unexplained difference from the source.","Une vraie hausse de 30 % de la consommation d’énergie est une information. La lisser détruit le signal et crée un écart inexpliqué avec la source.")}
 ]},

{id:"c7m1l3",min:10,t:_("The auditability threshold","Le seuil de vérifiabilité"),
 goals:_(["Define investment-grade ESG data","Tell limited from reasonable assurance","Decide which data needs the full documentation treatment"],["Définir des données ESG « de qualité investissement »","Distinguer assurance limitée et raisonnable","Décider quelles données exigent une documentation complète"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three tests","Trois tests"),
  slides:[
  {l:"icons",h:_("What investment-grade means","Ce que signifie « qualité investissement »"),items:[
    {ic:"doc",h:_("Disclosure test","Test de publication"),p:_("Complete, accurate and consistent with the stated method.","Complète, exacte et conforme à la méthode annoncée.")},
    {ic:"alert",h:_("Challenge test","Test de contestation"),p:_("Holds up when an investor, NGO or journalist pushes on it.","Tient quand un investisseur, une ONG ou un journaliste la conteste.")},
    {ic:"check",h:_("Assurance test","Test d’assurance"),p:_("Enough evidence for an assurer to form an opinion.","Assez de preuves pour qu’un auditeur forme une opinion.")}]},
  {l:"compare",neutral:true,h:_("Two levels of assurance","Deux niveaux d’assurance"),
   left:{h:_("Limited","Limitée"),items:_(["“Nothing has come to our attention” that suggests material misstatement","Review of documentation, testing of selected items","What the CSRD requires"],["« Rien n’a attiré notre attention » qui suggère une anomalie significative","Revue de la documentation, test de certains éléments","Ce qu’exige la CSRD"])},
   right:{h:_("Reasonable","Raisonnable"),items:_(["“Fairly presented in all material respects”","Extensive testing, like a financial audit","No longer planned under the CSRD after the Omnibus"],["« Présentée sincèrement dans tous ses aspects significatifs »","Des tests approfondis, comme un audit financier","Plus prévue par la CSRD après l’Omnibus"])}},
  {l:"bars",h:_("How much rigour each KPI needs","Le niveau d’exigence de chaque indicateur"),rows:[
    {lab:_("High: quantitative, disclosed, assured","Élevé : quantitatif, publié, vérifié"),v:100,val:_("Scope 1 and 2, headcount, injury rate: full documentation","Scopes 1 et 2, effectifs, taux d’accidents : documentation complète")},
    {lab:_("Medium: disclosed, not assured","Moyen : publié, non vérifié"),v:60,val:_("Estimated Scope 3, diversity data: documented method, best data","Scope 3 estimé, données de diversité : méthode documentée, meilleures données")},
    {lab:_("Low: internal only","Faible : usage interne"),v:25,val:_("Management indicators: reasonable care","Indicateurs de gestion : diligence raisonnable")}]}
 ]},
 {k:"order",q:_("Put the four documents for a high-materiality KPI in the order you would build them.","Remettez les quatre documents d’un indicateur très matériel dans l’ordre où vous les construiriez."),
  items:_(["Metric definition card: boundary, units, calculation, standard reference","Data source register: system, owner, update frequency","Method note: estimation approach, rationale, uncertainty range","Annual verification note: review steps performed and findings"],["Fiche de définition : périmètre, unités, calcul, référence normative","Registre des sources : système, responsable, fréquence de mise à jour","Note de méthode : approche d’estimation, justification, marge d’incertitude","Note de vérification annuelle : contrôles effectués et constats"]),
  w:_("Definition first, verification last. An assurer will ask for all four for each high-materiality figure.","La définition d’abord, la vérification en dernier. Un auditeur demandera les quatre pour chaque chiffre très matériel.")},
 {k:"mcq",q:_("The assurer asks for documentation on total Scope 1 emissions, a qualitative note on board diversity policy, and an internal energy-saving idea count. Which needs the full four-document treatment?","L’auditeur demande la documentation du scope 1 total, d’une note qualitative sur la politique de diversité du conseil et d’un décompte interne d’idées d’économies d’énergie. Lequel exige les quatre documents ?"),
  o:_(["All three, since they all appear somewhere in the report","Scope 1 only: quantitative, disclosed and assured","The diversity policy note only, as governance is in scope","The idea count only, because it is an internal KPI"],["Les trois, puisqu’elles apparaissent toutes dans le rapport","Le scope 1 seulement : quantitatif, publié et vérifié","La note sur la diversité, car la gouvernance est couverte","Le décompte d’idées, car c’est un indicateur interne"]),a:1,
  w:_("Rigour should follow materiality. Applying full documentation to everything wastes effort that the key figures need.","L’exigence doit suivre la matérialité. Tout documenter à fond gaspille l’effort dont les chiffres clés ont besoin.")}
 ]}
],
quiz:[
 {q:_("Where do most organisations stall on the data quality ladder?","Où la plupart des organisations bloquent-elles sur l’échelle de qualité ?"),o:_(["Availability","Consistency","Accuracy","Nowhere"],["La disponibilité","La cohérence","L’exactitude","Nulle part"]),a:1,w:_("Same definition and method across all sites is where it gets hard.","La même définition et la même méthode sur tous les sites, c’est là que cela devient difficile.")},
 {q:_("What does limited assurance state?","Qu’affirme une assurance limitée ?"),o:_(["The data is fairly presented in all material respects","Nothing has come to the assurer’s attention indicating material misstatement","The data is perfect and free of any error at all","The company is compliant with every reporting regulation"],["Les données sont présentées sincèrement à tous égards significatifs","Rien n’a attiré l’attention de l’auditeur indiquant une anomalie significative","Les données sont parfaites et exemptes de toute erreur","L’entreprise respecte toutes les réglementations de reporting"]),a:1,w:_("A negative form of opinion.","Une opinion formulée en négatif.")},
 {q:_("Who owns the final ESG dataset?","Qui porte le jeu de données ESG final ?"),o:_(["Each site for its own figures","The central ESG owner","The IT team running the system","The external assurer"],["Chaque site pour ses propres chiffres","Le responsable ESG central","L’équipe informatique du système","L’auditeur externe"]),a:1,w:_("Sites submit, consolidators validate, the central owner signs off.","Les sites transmettent, les consolidateurs valident, le responsable central approuve.")},
 {q:_("Which is a control point assurers look for?","Lequel est un point de contrôle qu’examinent les auditeurs ?"),o:_(["A colourful dashboard for the board","A change log recording each correction and its reason","A press release announcing the results","A large team assigned to ESG reporting"],["Un tableau de bord coloré pour le conseil","Un journal consignant chaque correction et sa raison","Un communiqué de presse annonçant les résultats","Une grande équipe dédiée au reporting ESG"]),a:1,w:_("With source evidence, method notes, approvals and access control.","Avec justificatifs, notes de méthode, approbations et contrôle des accès.")},
 {q:_("Why is smoothing site data to match prior years a problem?","Pourquoi lisser les données des sites pour coller aux années précédentes pose-t-il problème ?"),o:_(["It slows down the reporting close","It hides real changes and cannot be explained to an assurer","It is illegal in every jurisdiction","It reduces the number of KPIs reported to investors"],["Cela ralentit la clôture du reporting","Cela masque les vrais changements, inexplicables à l’auditeur","C’est illégal dans tous les pays","Cela réduit le nombre d’indicateurs publiés"]),a:1,w:_("Unexplained differences from source fail assurance.","Des écarts inexpliqués avec la source font échouer l’assurance.")}
]};

M[1] = {id:"c7m2", t:_("Choosing the right KPIs","Choisir les bons indicateurs"),
lessons:[
{id:"c7m2l1",min:10,t:_("From material topic to metric","Du sujet matériel à l’indicateur"),
 goals:_(["Follow the four-step selection logic","Apply the five-quality test","Define boundaries before definitions"],["Suivre la logique de sélection en quatre étapes","Appliquer le test des cinq qualités","Définir les périmètres avant les définitions"]),
 steps:[
 {k:"vis",v:"deck",h:_("Start from what matters, not from the library","Partir de ce qui compte, pas de la bibliothèque"),
  slides:[
  {l:"flow",h:_("Four steps","Quatre étapes"),steps:[
    {h:_("Material topic","Sujet matériel"),p:_("Confirmed by the materiality assessment, such as energy and GHG emissions.","Confirmé par l’analyse de matérialité, comme l’énergie et les émissions de GES.")},
    {h:_("Metric category","Catégorie d’indicateur"),p:_("What needs measuring: absolute, intensity, reduction rate, renewable share.","Ce qu’il faut mesurer : absolu, intensité, taux de réduction, part renouvelable.")},
    {h:_("Framework metric","Indicateur de référence"),p:_("The closest standard metric: GRI 302, ESRS E1, SASB.","L’indicateur normalisé le plus proche : GRI 302, ESRS E1, SASB.")},
    {h:_("Operational definition","Définition opérationnelle"),p:_("Exactly how Volta will measure it, site by site.","Exactement comment Volta le mesurera, site par site.")}]},
  {l:"icons",h:_("Five qualities of a good KPI","Cinq qualités d’un bon indicateur"),items:[
    {ic:"target",h:_("Material","Matériel"),p:_("Traceable to a confirmed topic.","Rattaché à un sujet confirmé.")},
    {ic:"chart",h:_("Measurable","Mesurable"),p:_("Collected the same way each time.","Collecté de la même façon à chaque fois.")},
    {ic:"scale",h:_("Comparable","Comparable"),p:_("Stable over time and against peers.","Stable dans le temps et face aux pairs.")},
    {ic:"factory",h:_("Attributable","Attribuable"),p:_("Linked to specific operations and decisions.","Lié à des activités et décisions précises.")},
    {ic:"check",h:_("Verifiable","Vérifiable"),p:_("Backed by evidence an assurer can test.","Appuyé sur des preuves qu’un auditeur peut tester.")}]},
  {l:"icons",h:_("Boundary errors that break comparisons","Les erreurs de périmètre qui faussent les comparaisons"),items:[
    {ic:"bank",h:_("Control approach","Approche de contrôle"),p:_("Operational and financial control include different assets.","Le contrôle opérationnel et le contrôle financier n’incluent pas les mêmes actifs.")},
    {ic:"globe",h:_("Scope creep","Glissement de périmètre"),p:_("Adding Mexico in year two without saying so.","Ajouter le Mexique la deuxième année sans le dire.")},
    {ic:"factory",h:_("Supplier tiers","Rangs de fournisseurs"),p:_("Which tiers are in Scope 3, decided and documented.","Quels rangs sont dans le scope 3, décidé et documenté.")}]}
 ]},
 {k:"mcq",q:_("A manager picks every metric in GRI 302, 303, 305 and 401 because “that’s what the standards ask for”. What went wrong?","Un manager retient tous les indicateurs de GRI 302, 303, 305 et 401 parce que « c’est ce que demandent les normes ». Qu’est-ce qui cloche ?"),
  o:_(["Nothing: the GRI library is comprehensive by design","She worked back from the library: complete on paper, maybe not material","The GRI Standards are out of date for manufacturers","She should have used the SASB standards only, as investors prefer them"],["Rien : la bibliothèque GRI est complète par conception","Elle est partie de la bibliothèque : complète sur papier, peut-être pas matérielle","Les normes GRI sont dépassées pour les industriels","Elle aurait dû n’utiliser que les normes SASB, préférées des investisseurs"]),a:1,
  w:_("Material topic first, then the metric. The library is where you find definitions, not priorities.","Le sujet matériel d’abord, puis l’indicateur. La bibliothèque sert à trouver des définitions, pas des priorités.")},
 {k:"multi",q:_("Which KPI definitions are precise enough that two analysts would calculate the same number? Select all that apply.","Quelles définitions sont assez précises pour que deux analystes calculent le même chiffre ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Turnover: voluntary leavers in the period divided by average headcount for the period, as a percentage","Energy use: all energy the company uses","LTIFR: lost-time injuries × 1,000,000 ÷ hours worked by employees and supervised contractors, per GRI 403-9","Diversity: how diverse the workforce is","Gender pay gap: mean hourly pay of women as a percentage of men’s, from gross pay in the April payroll"],["Rotation : départs volontaires sur la période divisés par l’effectif moyen de la période, en pourcentage","Énergie : toute l’énergie utilisée par l’entreprise","LTIFR : accidents avec arrêt × 1 000 000 ÷ heures travaillées par les salariés et sous-traitants encadrés, selon GRI 403-9","Diversité : à quel point l’effectif est divers","Écart salarial : salaire horaire moyen des femmes en pourcentage de celui des hommes, à partir de la paie brute d’avril"]),a:[0,2,4],
  w:_("Each precise definition names the numerator, the denominator, the population and the source. The other two leave all of that open.","Chaque définition précise nomme le numérateur, le dénominateur, la population et la source. Les deux autres laissent tout cela ouvert.")}
 ]},

{id:"c7m2l2",min:9,t:_("A balanced KPI set","Un jeu d’indicateurs équilibré"),
 goals:_(["Combine quantitative and qualitative indicators","Pair leading and lagging indicators","Test a KPI set for balance"],["Combiner indicateurs quantitatifs et qualitatifs","Associer indicateurs avancés et retardés","Tester l’équilibre d’un jeu d’indicateurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four quadrants","Quatre quadrants"),
  slides:[
  {l:"compare",neutral:true,h:_("Leading and lagging","Avancés et retardés"),
   left:{h:_("Lagging: what happened","Retardés : ce qui s’est passé"),items:_(["Scope 1 emissions last year","Injuries last quarter","Employee turnover"],["Émissions de scope 1 l’an dernier","Accidents du dernier trimestre","Rotation du personnel"])},
   right:{h:_("Leading: what is coming","Avancés : ce qui arrive"),items:_(["Supplier audits completed on schedule","Sites with calibrated energy meters","Safety risk assessments completed","Near-miss reports"],["Audits fournisseurs réalisés dans les délais","Sites équipés de compteurs étalonnés","Évaluations des risques sécurité réalisées","Signalements de presque-accidents"])}},
  {l:"bars",h:_("Volta’s KPI register by pillar","Le registre d’indicateurs de Volta par pilier"),rows:[
    {lab:_("Environmental","Environnement"),v:100,val:_("14 KPIs, 2 leading","14 indicateurs, 2 avancés")},
    {lab:_("Social","Social"),v:93,val:_("13 KPIs, 3 leading","13 indicateurs, 3 avancés")},
    {lab:_("Governance","Gouvernance"),v:57,val:_("8 KPIs, 2 qualitative","8 indicateurs, 2 qualitatifs")}],
   note:_("35 KPIs in total. Enough to manage the business, few enough for each to have an owner.","35 indicateurs au total. Assez pour piloter l’activité, assez peu pour que chacun ait un responsable.")}
 ]},
 {k:"sort",q:_("Place each Volta indicator in its quadrant.","Placez chaque indicateur de Volta dans son quadrant."),cats:_(["Quantitative lagging","Quantitative leading","Qualitative"],["Quantitatif retardé","Quantitatif avancé","Qualitatif"]),
  items:[[_("Total Scope 1 emissions","Émissions totales de scope 1"),0],[_("Share of sites with calibrated meters","Part des sites avec compteurs étalonnés"),1],[_("Human rights due diligence conducted for all sites (yes/no, with evidence)","Vigilance droits humains menée sur tous les sites (oui/non, avec preuve)"),2],[_("Lost-time injury frequency rate","Taux de fréquence des accidents avec arrêt"),0],[_("Near-miss reporting rate","Taux de signalement des presque-accidents"),1],[_("Whistleblowing policy independently reviewed","Politique d’alerte revue de façon indépendante"),2]],
  w:_("Qualitative indicators capture governance and process quality that numbers miss. A good set has some of each.","Les indicateurs qualitatifs captent la qualité de la gouvernance et des processus que les chiffres ne voient pas. Un bon jeu en a de chaque type.")},
 {k:"mcq",q:_("Volta wants to know whether its safety culture is improving, not just whether injuries are falling. Which combination works best?","Volta veut savoir si sa culture sécurité progresse, pas seulement si les accidents baissent. Quelle combinaison est la meilleure ?"),
  o:_(["LTIFR and TRIFR side by side","Near-miss reporting rate tracked with LTIFR","Training hours delivered, on their own","The number of safety posters displayed"],["LTIFR et TRIFR côte à côte","Le taux de signalement des presque-accidents avec le LTIFR","Les heures de formation dispensées, seules","Le nombre d’affiches de sécurité affichées"]),a:1,
  w:_("Rising near-miss reports with stable or falling injuries is the signature of a culture where people report early.","Des signalements de presque-accidents en hausse avec des accidents stables ou en baisse, c’est la signature d’une culture où l’on signale tôt.")}
 ]},

{id:"c7m2l3",min:9,t:_("Building the KPI register","Construire le registre d’indicateurs"),
 goals:_(["Specify each register entry fully","Avoid the definition errors assurers find most","Keep the register up to date"],["Spécifier complètement chaque entrée du registre","Éviter les erreurs de définition les plus relevées par les auditeurs","Tenir le registre à jour"]),
 steps:[
 {k:"vis",v:"deck",h:_("A living document","Un document vivant"),
  slides:[
  {l:"compare",h:_("Definition errors and their fixes","Erreurs de définition et corrections"),
   left:{h:_("As found","Tel que trouvé"),items:_(["“Employee turnover rate”","“Energy consumption”","“Injury rate”"],["« Taux de rotation »","« Consommation d’énergie »","« Taux d’accidents »"])},
   right:{h:_("As corrected","Tel que corrigé"),items:_(["Voluntary or involuntary? Average or year-end headcount?","Electricity, fuels, heat and cooling? Landlord utilities in or out?","GRI 403 or OSHA? Per 200,000 or 1,000,000 hours? Contractors included?"],["Volontaire ou non ? Effectif moyen ou de fin d’année ?","Électricité, combustibles, chaleur et froid ? Charges du bailleur incluses ou non ?","GRI 403 ou OSHA ? Pour 200 000 ou 1 000 000 d’heures ? Sous-traitants inclus ?"])}},
  {l:"icons",h:_("When to update the register","Quand mettre à jour le registre"),items:[
    {ic:"scale",h:_("New materiality results","Nouveaux résultats de matérialité"),p:_("Topics added or removed.","Des sujets ajoutés ou retirés.")},
    {ic:"doc",h:_("Standard changes","Changements de normes"),p:_("GRI 102 and 103 from 2027, simplified ESRS.","GRI 102 et 103 dès 2027, ESRS simplifiées.")},
    {ic:"globe",h:_("Boundary changes","Changements de périmètre"),p:_("A new site, an acquisition, a disposal.","Un nouveau site, une acquisition, une cession.")},
    {ic:"check",h:_("Better data","De meilleures données"),p:_("An estimate replaced by measurement.","Une estimation remplacée par une mesure.")}]}
 ]},
 {k:"mcq",q:_("Volta’s register has grown to 52 KPIs. What should the head of sustainability do?","Le registre de Volta compte désormais 52 indicateurs. Que doit faire la directrice durabilité ?"),
  o:_(["Keep all of them: more indicators are always safer","Apply the five-quality and balance tests, and drop KPIs with no topic","Cut the list to exactly 20 KPIs chosen at random","Ask each site which indicators it prefers to keep"],["Tout garder : plus d’indicateurs, c’est toujours plus sûr","Appliquer les tests des cinq qualités et d’équilibre, retirer ceux sans sujet","Réduire la liste à exactement 20 indicateurs tirés au hasard","Demander à chaque site les indicateurs qu’il préfère garder"]),a:1,
  w:_("Every KPI costs collection, review and documentation effort. The ones that do not earn it dilute attention from those that do.","Chaque indicateur coûte en collecte, revue et documentation. Ceux qui ne le méritent pas détournent l’attention de ceux qui le méritent.")},
 {k:"mcq",q:_("Poland reports a 40% jump in quarterly energy use and blames a new production line. What is the right response?","La Pologne signale une hausse de 40 % de sa consommation trimestrielle d’énergie et l’attribue à une nouvelle ligne de production. Quelle est la bonne réaction ?"),
  o:_(["Reject the figure as a statistical outlier","Smooth it so that it matches the yearly trend","Ask for invoices and the line’s start date, accept if confirmed, document why","Ignore it until the year-end close, when all sites are consolidated"],["Rejeter le chiffre comme valeur aberrante","Le lisser pour qu’il suive la tendance annuelle","Demander factures et date de démarrage, accepter si confirmé, documenter","L’ignorer jusqu’à la clôture annuelle, quand tous les sites sont consolidés"]),a:2,
  w:_("Flagging an outlier is not rejecting it. A documented, real increase is exactly what good data should show.","Signaler une valeur aberrante n’est pas la rejeter. Une hausse réelle et documentée est exactement ce que de bonnes données doivent montrer.")}
 ]}
],
quiz:[
 {q:_("In what order should KPI selection run?","Dans quel ordre doit se faire la sélection des indicateurs ?"),o:_(["Start from the framework library, then find a topic","Material topic, category, framework metric, operational definition","Whatever the sites already collect today","Copy the KPIs that peers publish first"],["Partir de la bibliothèque, puis trouver un sujet","Sujet matériel, catégorie, indicateur de référence, définition","Ce que les sites collectent déjà aujourd’hui","Copier d’abord les indicateurs des pairs"]),a:1,w:_("Start from what matters.","Partir de ce qui compte.")},
 {q:_("Which is a leading indicator?","Lequel est un indicateur avancé ?"),o:_(["Last year’s Scope 1 emissions","Share of supplier audits completed on schedule","Annual staff turnover for last year","Last quarter’s recordable injuries"],["Le scope 1 de l’an dernier","La part d’audits fournisseurs faits dans les délais","La rotation du personnel de l’an dernier","Les accidents déclarés au trimestre dernier"]),a:1,w:_("It predicts future outcomes.","Il annonce les résultats futurs.")},
 {q:_("What makes a definition auditable?","Qu’est-ce qui rend une définition vérifiable ?"),o:_(["A short, memorable name","Named numerator, denominator, population and source","A logo and a colour code","A target value and a deadline for next year"],["Un nom court et facile à retenir","Numérateur, dénominateur, population et source nommés","Un logo et un code couleur","Une valeur cible et une échéance pour l’an prochain"]),a:1,w:_("Two analysts must get the same number.","Deux analystes doivent obtenir le même chiffre.")},
 {q:_("What does a rising near-miss rate with stable injuries suggest?","Que suggère un taux de presque-accidents en hausse avec des accidents stables ?"),o:_(["Safety performance is getting worse","People report earlier: a healthier culture","The near-miss data must be wrong","Nothing of any significance"],["La performance sécurité se dégrade","On signale plus tôt : une culture plus saine","Les données de presque-accidents sont fausses","Rien de significatif"]),a:1,w:_("Reporting is a sign of trust.","Signaler est un signe de confiance.")},
 {q:_("Which event should trigger a KPI register update?","Quel événement doit déclencher une mise à jour du registre ?"),o:_(["New furniture in the head office","An acquisition that changes the boundary","A new corporate logo","A change of auditor partner"],["Un nouveau mobilier au siège","Une acquisition qui change le périmètre","Un nouveau logo du groupe","Un changement d’associé chez l’auditeur"]),a:1,w:_("Also new materiality results, standard changes and better data.","Ainsi que de nouveaux résultats de matérialité, des changements de normes et de meilleures données.")}
]};

M[2] = {id:"c7m3", t:_("Collecting the data","Collecter les données"),
lessons:[
{id:"c7m3l1",min:10,t:_("Templates that work","Des modèles qui fonctionnent"),
 goals:_(["List the four mandatory elements of a template","Treat estimation as a documented process","Build quality checks into the form"],["Citer les quatre éléments obligatoires d’un modèle","Traiter l’estimation comme un processus documenté","Intégrer des contrôles qualité au formulaire"]),
 steps:[
 {k:"vis",v:"deck",h:_("The bridge between definition and data","Le pont entre la définition et la donnée"),
  slides:[
  {l:"icons",h:_("Four mandatory elements","Quatre éléments obligatoires"),items:[
    {ic:"tag",h:_("Name and code","Nom et code"),p:_("An exact match to the register, never paraphrased.","Une correspondance exacte avec le registre, jamais reformulée.")},
    {ic:"doc",h:_("Plain-language definition","Définition en langage clair"),p:_("A version a facilities manager understands.","Une version que comprend un responsable des services généraux.")},
    {ic:"chart",h:_("Data fields","Champs de saisie"),p:_("Unit, period, and a measured or estimated flag.","Unité, période, et un indicateur mesuré ou estimé.")},
    {ic:"search",h:_("Evidence instruction","Instruction de justificatif"),p:_("Exactly which document to attach.","Exactement quel document joindre.")}]},
  {l:"flow",h:_("Estimation, documented","L’estimation, documentée"),steps:[
    {h:_("Trigger","Déclencheur"),p:_("What is missing and why. Poland has no site meter yet.","Ce qui manque et pourquoi. La Pologne n’a pas encore de compteur.")},
    {h:_("Method","Méthode"),p:_("An approved approach: degree days, prior-period extrapolation, spend ratio, industry factor.","Une approche approuvée : degrés-jours, extrapolation, ratio de dépenses, facteur sectoriel.")},
    {h:_("Uncertainty","Incertitude"),p:_("An estimated range, disclosed in the verification note.","Une marge estimée, publiée dans la note de vérification.")}]},
  {l:"icons",h:_("Four checks inside the form","Quatre contrôles dans le formulaire"),items:[
    {ic:"clock",h:_("Prior period","Période précédente"),p:_("Variance above 15% needs an explanation before the form accepts it.","Un écart de plus de 15 % exige une explication avant validation.")},
    {ic:"scale",h:_("Plausibility range","Plage de plausibilité"),p:_("Values outside known ranges are flagged.","Les valeurs hors plage connue sont signalées.")},
    {ic:"check",h:_("Completeness","Complétude"),p:_("Mandatory fields block incomplete submissions.","Les champs obligatoires bloquent les envois incomplets.")},
    {ic:"alert",h:_("Uncertainty declaration","Déclaration d’incertitude"),p:_("Any estimate must state its range.","Toute estimation doit indiquer sa marge.")}]}
 ]},
 {k:"mcq",q:_("A template asks sites to “enter total employees”. Why will this fail?","Un modèle demande aux sites de « saisir le nombre total de salariés ». Pourquoi cela échouera-t-il ?"),
  o:_(["The resulting number will be too large to check","It does not say if contractors, part-timers or fixed-term staff count, headcount or FTE, or when","Employee numbers are not ESG data at all","Sites do not know exactly how many people they employ on a given day"],["Le nombre obtenu sera trop grand pour être vérifié","Il ne dit pas si sous-traitants, temps partiels ou CDD comptent, effectif ou ETP, ni quand","Les effectifs ne sont pas une donnée ESG","Les sites ne savent pas exactement combien de personnes ils emploient à une date donnée"]),a:1,
  w:_("Headcount is one of the most misreported ESG metrics precisely because it looks simple.","L’effectif est l’un des indicateurs ESG les plus mal déclarés, précisément parce qu’il paraît simple.")},
 {k:"order",q:_("Put the estimation steps in the order they appear in the template.","Remettez les étapes d’estimation dans l’ordre où elles apparaissent dans le modèle."),
  items:_(["Flag the figure as estimated","State what data is missing and why","Select the approved method","Give the uncertainty range"],["Signaler le chiffre comme estimé","Indiquer quelle donnée manque et pourquoi","Choisir la méthode approuvée","Donner la marge d’incertitude"]),
  w:_("Estimation is legitimate. Undisclosed estimation is the problem.","L’estimation est légitime. C’est l’estimation non signalée qui pose problème.")}
 ]},

{id:"c7m3l2",min:10,t:_("Getting data from people who don’t work for you","Obtenir des données de gens qui ne dépendent pas de vous"),
 goals:_(["Explain the authority gap behind poor submission rates","Use four strategies that make data collection stick","Harmonise data across three countries"],["Expliquer le déficit d’autorité derrière les faibles taux de retour","Utiliser quatre stratégies qui pérennisent la collecte","Harmoniser les données entre trois pays"]),
 steps:[
 {k:"vis",v:"deck",h:_("The sustainability team owns none of the systems","L’équipe durabilité ne possède aucun des systèmes"),
  slides:[
  {l:"icons",h:_("Four strategies","Quatre stratégies"),items:[
    {ic:"bank",h:_("Executive mandate","Mandat de la direction"),p:_("A letter from the CEO or CFO that makes ESG data a business requirement.","Une lettre du PDG ou du directeur financier qui fait des données ESG une exigence de l’entreprise.")},
    {ic:"tag",h:_("Named owners","Responsables nommés"),p:_("Data ownership written into job roles by line managers, not requested as a favour.","La responsabilité des données inscrite dans les fiches de poste par les managers, pas demandée comme un service.")},
    {ic:"doc",h:_("Make it easy","Faciliter"),p:_("A personal pack for each owner: their templates, definitions and where to find the data in their system.","Un dossier personnel pour chaque responsable : ses modèles, ses définitions et où trouver la donnée dans son système.")},
    {ic:"chart",h:_("Make it visible","Rendre visible"),p:_("Quarterly data quality scorecards by site and function.","Des tableaux trimestriels de qualité des données par site et par fonction.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Safety data in three countries","Les données de sécurité dans trois pays"),meta:_("Germany · Poland · Mexico","Allemagne · Pologne · Mexique"),
   facts:_(["Germany classifies incidents under the statutory accident insurance system (BG)","Poland uses the ZUS social insurance framework","Mexico uses IMSS","None maps directly to GRI 403-9"],["L’Allemagne classe les accidents selon l’assurance accidents légale (BG)","La Pologne utilise le cadre de la sécurité sociale ZUS","Le Mexique utilise l’IMSS","Aucun ne correspond directement à GRI 403-9"]),
   lesson:_("Build one conversion guide with the safety function, once. Every site keeps its national system and the group gets one comparable figure.","Construire une seule fois un guide de conversion avec la fonction sécurité. Chaque site garde son système national et le groupe obtient un chiffre comparable.")},
  {l:"bars",h:_("Supplier data: three approaches","Données fournisseurs : trois approches"),rows:[
    {lab:_("Spend-based estimate","Estimation monétaire"),v:30,val:_("No supplier contact, widest uncertainty: a baseline","Aucun contact fournisseur, incertitude maximale : un point de départ")},
    {lab:_("Standard questionnaire","Questionnaire standard"),v:60,val:_("Self-reported, moderate reliability","Autodéclaré, fiabilité moyenne")},
    {lab:_("Independent audit","Audit indépendant"),v:100,val:_("Most reliable and most expensive: for the highest-risk suppliers","Le plus fiable et le plus cher : pour les fournisseurs les plus à risque")}]}
 ]},
 {k:"mcq",q:_("After six months of email requests, Volta’s submission rate is 58% and formats vary. What is the root cause, and the fix?","Après six mois de demandes par courriel, le taux de retour de Volta est de 58 % et les formats varient. Quelle est la cause, et la solution ?"),
  o:_(["Sites are lazy, so send more frequent reminders","An authority gap: get a CEO or CFO mandate and named owners in job roles","The template is too long, so it should be shortened","The tool is wrong, so buy an ESG software platform"],["Les sites sont paresseux : envoyer plus de relances","Déficit d’autorité : mandat du PDG ou du DAF et responsables nommés dans les postes","Le modèle est trop long : il faut le raccourcir","L’outil ne convient pas : il faut acheter une plateforme logicielle ESG"]),a:1,
  w:_("The team is asking for data from functions it has no authority over. Reminders do not fix that; a mandate does.","L’équipe demande des données à des fonctions sur lesquelles elle n’a aucune autorité. Les relances n’y changent rien ; un mandat, si.")},
 {k:"match",q:_("Which supplier data approach fits each case?","Quelle approche de données fournisseurs convient à chaque cas ?"),
  pairs:_([["A first Scope 3 Category 1 baseline across 400 suppliers","Spend-based estimate"],["Mid-risk suppliers in the EU","Standard questionnaire"],["A casting supplier in a high-risk country with past labour complaints","Independent audit"]],[["Un premier point de départ du scope 3 catégorie 1 sur 400 fournisseurs","Estimation monétaire"],["Des fournisseurs à risque moyen dans l’UE","Questionnaire standard"],["Un fondeur dans un pays à risque élevé avec des plaintes sociales passées","Audit indépendant"]]),
  w:_("Match the cost of the method to the risk. Auditing all 400 would be unaffordable and unnecessary.","Adapter le coût de la méthode au risque. Auditer les 400 serait inabordable et inutile.")}
 ]},

{id:"c7m3l3",min:9,t:_("ESG software: when and how to choose","Logiciels ESG : quand et comment choisir"),
 goals:_(["Say what ESG platforms do and do not do","Avoid buying before fixing the process","Evaluate platforms against fixed criteria"],["Dire ce que font et ne font pas les plateformes ESG","Éviter d’acheter avant d’avoir corrigé le processus","Évaluer les plateformes selon des critères fixés"]),
 steps:[
 {k:"vis",v:"deck",h:_("Software automates a process. It does not create one.","Le logiciel automatise un processus. Il n’en crée pas."),
  slides:[
  {l:"icons",h:_("What platforms do","Ce que font les plateformes"),items:[
    {ic:"chart",h:_("Collect and aggregate","Collecter et agréger"),p:_("Structured entry, multi-site roll-up, calculations.","Saisie structurée, consolidation multisite, calculs.")},
    {ic:"clock",h:_("Audit trail","Piste d’audit"),p:_("Every change logged with user, time and reason.","Chaque modification consignée avec l’utilisateur, l’heure et la raison.")},
    {ic:"doc",h:_("Framework mapping","Correspondance avec les référentiels"),p:_("Data mapped to GRI, ESRS, ISSB and SASB.","Les données reliées à la GRI, aux ESRS, à l’ISSB et au SASB.")},
    {ic:"target",h:_("Reporting output","Sorties de reporting"),p:_("Content indexes, disclosure tables, dashboards.","Index de contenu, tableaux de publication, tableaux de bord.")}]},
  {l:"flow",h:_("The sequence that avoids the classic failure","La séquence qui évite l’échec classique"),steps:[
    {h:_("Fix governance","Corriger la gouvernance"),p:_("Owners, definitions, the collection cycle.","Responsables, définitions, cycle de collecte.")},
    {h:_("Run one manual cycle","Mener un cycle manuel"),p:_("Find where definitions and hand-offs break.","Trouver où définitions et passages de relais cassent.")},
    {h:_("Then buy","Puis acheter"),p:_("With requirements you now actually know.","Avec des exigences que l’on connaît enfin réellement.")}]}
 ]},
 {k:"mcq",q:_("A company bought an ESG platform before running any structured collection. Six months later it produces clean reports full of inconsistent data. What happened?","Une entreprise a acheté une plateforme ESG avant tout cycle de collecte structuré. Six mois plus tard, elle produit des rapports soignés pleins de données incohérentes. Que s’est-il passé ?"),
  o:_(["The vendor’s software is faulty and should be replaced","They bought before fixing the process: the platform reused the same broken hand-offs","ESG platforms never work well in mid-sized industrial companies","The data was corrupted by a cyber attack"],["Le logiciel du fournisseur est défectueux et doit être remplacé","Achat avant correction du processus : la plateforme a repris les mêmes relais défaillants","Les plateformes ESG ne marchent jamais dans les ETI","Les données ont été corrompues par une cyberattaque"]),a:1,
  w:_("Well-presented bad data is the most expensive outcome of all: it looks finished and isn’t.","Des données fausses bien présentées sont le pire résultat : elles ont l’air finies et ne le sont pas.")},
{k:"sort",q:_("Does a platform solve this, or does it stay a management problem?","Une plateforme résout-elle ce point, ou reste-t-il un problème de management ?"),cats:_(["Platform solves it","Still a management problem"],["La plateforme le résout","Reste un problème de management"]),
  items:[[_("Adding up data from three sites without manual errors","Additionner les données de trois sites sans erreur manuelle"),0],[_("Nobody in Mexico is responsible for energy data","Personne au Mexique n’est responsable des données d’énergie"),1],[_("Recording who changed a figure and when","Consigner qui a modifié un chiffre et quand"),0],[_("Poland and Germany define headcount differently","La Pologne et l’Allemagne définissent l’effectif différemment"),1],[_("Mapping a KPI to its ESRS and GRI references","Relier un indicateur à ses références ESRS et GRI"),0]],
  w:_("Platforms handle mechanics. Ownership and definitions have to be settled by people first.","Les plateformes gèrent la mécanique. Responsabilités et définitions doivent d’abord être réglées par des personnes.")},
  {k:"mcq",q:_("Platform A costs €80,000 a year and connects directly to Volta’s SAP and HR systems. Platform B costs €35,000 but needs manual CSV exports from all 15 source systems. Which is the better choice?","La plateforme A coûte 80 000 € par an et se connecte directement aux systèmes SAP et RH de Volta. La plateforme B coûte 35 000 € mais exige des exports CSV manuels depuis les 15 systèmes sources. Laquelle choisir ?"),
  o:_(["B: the €45,000 annual saving matters most","A: with 15 sources in three countries, manual exports recreate the errors","Neither: keep spreadsheets for another two years","B now, then switch to A once data volumes and sites grow"],["B : l’économie annuelle de 45 000 € prime","A : avec 15 sources dans trois pays, les exports manuels recréent les erreurs","Aucune : garder les tableurs encore deux ans","B maintenant, puis passer à A quand les volumes croîtront"]),a:1,
  w:_("Direct data import is one of the eight evaluation criteria for a reason. Manual re-entry is where errors come from.","L’import direct des données est l’un des huit critères d’évaluation pour une bonne raison. La ressaisie manuelle est la source des erreurs.")}
 ]}
],
quiz:[
 {q:_("What must a data collection template always include?","Que doit toujours contenir un modèle de collecte ?"),o:_(["The company logo and colours","Name and code, definition, measured or estimated flag, evidence instruction","Only the submission deadline","A chart of last year’s values to help sites compare their figures"],["Le logo et les couleurs de l’entreprise","Nom et code, définition, mesuré ou estimé, instruction de justificatif","Seulement la date limite de remise","Un graphique des valeurs de l’an dernier pour comparer les chiffres"]),a:1,w:_("Four mandatory elements.","Quatre éléments obligatoires.")},
 {q:_("What is the root cause of low submission rates from other functions?","Quelle est la cause des faibles taux de retour des autres fonctions ?"),o:_(["Laziness","An authority gap","Bad weather","Too few KPIs"],["La paresse","Un déficit d’autorité","La météo","Trop peu d’indicateurs"]),a:1,w:_("Solved by an executive mandate and named owners.","Résolu par un mandat de la direction et des responsables nommés.")},
 {q:_("Mexico’s energy use rose 38% after a new line started. What should happen?","La consommation du Mexique a augmenté de 38 % après le démarrage d’une ligne. Que faut-il faire ?"),o:_(["Reject it as an outlier","Accept it with the invoice and start date, and document","Smooth it into the trend of the previous quarters","Delete it from the dataset"],["La rejeter comme aberrante","L’accepter avec facture et date de démarrage, documenter","La lisser dans la tendance des trimestres précédents","La supprimer du jeu de données"]),a:1,w:_("The variance check worked as designed.","Le contrôle d’écart a fonctionné comme prévu.")},
 {q:_("What is the classic ESG software failure?","Quel est l’échec classique des logiciels ESG ?"),o:_(["Paying too little","Buying before fixing the process","Choosing a local vendor","Training too much"],["Payer trop peu","Acheter avant de corriger le processus","Choisir un fournisseur local","Trop former"]),a:1,w:_("Fix governance, run a manual cycle, then buy.","Corriger la gouvernance, mener un cycle manuel, puis acheter.")},
 {q:_("What do ESG platforms not solve?","Que ne résolvent pas les plateformes ESG ?"),o:_(["Audit trails for each data point","Aggregation across sites and countries","Unclear ownership and inconsistent definitions","Formatting of the final report"],["Les pistes d’audit pour chaque donnée","L’agrégation entre sites et pays","Responsabilités floues et définitions incohérentes","La mise en forme du rapport final"]),a:2,w:_("Those are management problems, not software problems.","Ce sont des problèmes de management, pas de logiciel.")}
]};
})();
