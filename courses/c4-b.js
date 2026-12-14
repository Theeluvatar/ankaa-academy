/* Course 4 — Module 3, supply chain due diligence. Checked Dec 2026.
   Audit schemes named as they are today: Sedex SMETA (2- and 4-pillar), amfori BSCI, SA8000, Higg Facility Social & Labor Module (Cascale, formerly SAC).
   Open Supply Hub (formerly Open Apparel Registry). Multi-select quiz items rewritten as single-answer. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C4M = window.C4M || [];

M[2] = {id:"c4m3", t:_("Supply chain due diligence in practice","La vigilance sur la chaîne d’approvisionnement en pratique"),
lessons:[
{id:"c4m3l1",min:9,t:_("Mapping social risk before it finds you","Cartographier le risque social avant qu’il ne vous trouve"),
 goals:_(["Combine country, sector, commodity and spend into a priority","Name reliable country risk sources","Turn a map into tiers of effort"],["Combiner pays, secteur, matière et achats en une priorité","Citer des sources fiables de risque pays","Transformer une carte en niveaux d’effort"]),
 steps:[
 {k:"vis",v:"deck",h:_("Finite resources, so prioritise","Des moyens limités, donc des priorités"),
  slides:[
  {l:"icons",h:_("Four dimensions of risk","Quatre dimensions du risque"),items:[
    {ic:"globe",h:_("Country","Pays"),p:_("Rule of law, labour enforcement, civic freedom, conflict.","État de droit, contrôle du travail, libertés, conflits.")},
    {ic:"factory",h:_("Sector","Secteur"),p:_("Garments, agriculture, electronics, construction, domestic work.","Textile, agriculture, électronique, construction, travail domestique.")},
    {ic:"leaf",h:_("Commodity","Matière"),p:_("Palm oil, cocoa, cotton, cobalt, mica, sugar cane.","Huile de palme, cacao, coton, cobalt, mica, canne à sucre.")},
    {ic:"coin",h:_("Spend","Achats"),p:_("More spend usually means more leverage to change things.","Plus d’achats donne en général plus d’influence.")}]},
  {l:"icons",h:_("Where the country data comes from","D’où viennent les données pays"),items:[
    {ic:"mega",h:_("ITUC Global Rights Index","Indice CSI des droits dans le monde"),p:_("Workers’ rights ratings, 1 to 5+, every year.","Notes des droits des travailleurs, de 1 à 5+, chaque année.")},
    {ic:"search",h:_("Business & Human Rights Resource Centre","Centre de ressources sur les entreprises et les droits de l’homme"),p:_("Allegations by company and country.","Allégations par entreprise et par pays.")},
    {ic:"chart",h:_("Commercial indices","Indices commerciaux"),p:_("Verisk Maplecroft and similar, combined into one score.","Verisk Maplecroft et équivalents, combinés en un score.")},
    {ic:"doc",h:_("US lists","Listes américaines"),p:_("Department of Labor list of goods made with child or forced labour.","Liste du Département du Travail des biens issus du travail des enfants ou forcé.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Cascade’s risk map","La carte des risques de Cascade"),meta:_("Tier 1 by country, sector and spend","Rang 1 par pays, secteur et achats"),
   facts:_(["Palm oil, Malaysia: high country and commodity risk, high spend → Tier A","Chemical ingredients, India: medium country and sector risk → Tier B","Packaging, Morocco: medium country risk, lower sector risk → Tier B","Office supplies, EU: low on every dimension → Tier C"],["Huile de palme, Malaisie : risques pays et matière élevés, achats élevés → niveau A","Ingrédients chimiques, Inde : risques pays et secteur moyens → niveau B","Emballages, Maroc : risque pays moyen, secteur plus faible → niveau B","Fournitures de bureau, UE : faible sur tous les axes → niveau C"]),
   lesson:_("Tier A gets deep due diligence and senior attention; Tier C gets screening. The map is reviewed every year.","Le niveau A reçoit une vigilance approfondie et l’attention de la direction ; le niveau C un simple filtrage. La carte est revue chaque année.")}
 ]},
 {k:"sort",q:_("Which tier of due diligence does each supplier need?","Quel niveau de vigilance chaque fournisseur demande-t-il ?"),cats:_(["Tier A: deep","Tier B: standard","Tier C: screening"],["Niveau A : approfondi","Niveau B : standard","Niveau C : filtrage"]),
  items:[[_("Palm oil mill in Sabah using migrant labour","Huilerie de Sabah employant des migrants"),0],[_("Glass bottle maker in Spain","Verrier en Espagne"),2],[_("Surfactant producer in Gujarat","Producteur de tensioactifs au Gujarat"),1],[_("Cotton pad maker sourcing from a high-risk region","Fabricant de cotons sourçant dans une région à haut risque"),0],[_("Cardboard plant near Tangier","Cartonnerie près de Tanger"),1]],
  w:_("Commodity risk often outweighs country risk: cotton from a high-risk region is Tier A even if the converter sits in a lower-risk country.","Le risque matière l’emporte souvent sur le risque pays : un coton issu d’une région à haut risque est en niveau A même si le transformateur est dans un pays moins risqué.")},
 {k:"mcq",q:_("Which factor does not belong in a social risk map?","Quel facteur n’a pas sa place dans une carte des risques sociaux ?"),
  o:_(["The supplier’s revenue growth and profitability","Country risk for labour rights and law enforcement","Sector and commodity risk for known abuses","Spend, as a measure of the leverage available"],["La croissance et la rentabilité du fournisseur","Le risque pays sur les droits et l’application du droit","Le risque secteur et matière d’abus connus","Les achats, comme mesure de l’influence disponible"]),a:0,
  w:_("A profitable supplier can still abuse workers. Financial health matters for commercial risk, not for prioritising human rights due diligence.","Un fournisseur rentable peut maltraiter ses travailleurs. La santé financière compte pour le risque commercial, pas pour hiérarchiser la vigilance droits humains.")}
 ]},

{id:"c4m3l2",min:9,t:_("Supplier codes of conduct that do something","Des codes fournisseurs qui servent à quelque chose"),
 goals:_(["List what an effective code contains","Write a cascade clause","Avoid the four classic failures"],["Lister le contenu d’un code efficace","Rédiger une clause de cascade","Éviter les quatre échecs classiques"]),
 steps:[
 {k:"vis",v:"deck",h:_("Necessary, never sufficient","Nécessaire, jamais suffisant"),
  slides:[
  {l:"icons",h:_("What an effective code contains","Ce que contient un code efficace"),items:[
    {ic:"scale",h:_("Labour standards","Normes du travail"),p:_("The ILO principles, wages, hours, no recruitment fees.","Les principes de l’OIT, salaires, horaires, pas de frais de recrutement.")},
    {ic:"alert",h:_("Health and safety","Santé et sécurité"),p:_("Fire, building, chemical and dormitory safety.","Incendie, bâtiments, chimie, dortoirs.")},
    {ic:"leaf",h:_("Environment and ethics","Environnement et éthique"),p:_("Baseline environmental rules; no bribery.","Règles environnementales de base ; pas de corruption.")},
    {ic:"doc",h:_("Management systems","Systèmes de management"),p:_("Records, a worker grievance channel, and the cascade clause.","Registres, un canal de réclamation, et la clause de cascade.")}]},
  {l:"compare",h:_("Weak and strong wording","Formulation faible et forte"),
   left:{h:_("Weak","Faible"),items:_(["“Suppliers should avoid excessive overtime.”","“Suppliers are encouraged to inform their sub-suppliers.”","“Workers should be treated fairly.”"],["« Les fournisseurs devraient éviter les heures excessives. »","« Les fournisseurs sont invités à informer leurs sous-traitants. »","« Les travailleurs doivent être traités équitablement. »"])},
   right:{h:_("Strong","Forte"),items:_(["“Total hours shall not exceed 60 a week; overtime is voluntary and paid at a premium.”","“Suppliers shall apply this code to sub-suppliers and disclose them on request.”","“No worker shall pay a fee to obtain employment.”"],["« La durée totale ne dépasse pas 60 heures par semaine ; les heures sup. sont volontaires et majorées. »","« Les fournisseurs appliquent ce code à leurs sous-traitants et les déclarent sur demande. »","« Aucun travailleur ne paie de frais pour obtenir un emploi. »"])}},
  {l:"icons",h:_("Four ways codes fail","Quatre façons dont les codes échouent"),items:[
    {ic:"x",h:_("Tick-box signature","Signature pour la forme"),p:_("Signed, filed, never followed up.","Signé, classé, jamais suivi.")},
    {ic:"x",h:_("English only, too long","En anglais seulement, trop long"),p:_("The plant manager cannot apply it.","Le directeur d’usine ne peut pas l’appliquer.")},
    {ic:"x",h:_("Contradicted by purchasing","Contredit par les achats"),p:_("The code bans overtime; the order demands it.","Le code interdit les heures sup. ; la commande les impose.")},
    {ic:"x",h:_("No consequences","Aucune conséquence"),p:_("Breaches change nothing, so nobody takes it seriously.","Les manquements ne changent rien, donc personne ne le prend au sérieux.")}]},
  {l:"timeline",h:_("Cascade’s escalation path","Le chemin d’escalade de Cascade"),ev:[
    {d:"1",t:_("Improvement plan agreed with the supplier, with support.","Plan d’amélioration convenu avec le fournisseur, avec soutien.")},
    {d:"2",t:_("Formal warning and closer monitoring if deadlines slip.","Avertissement formel et suivi renforcé si les délais dérapent.")},
    {d:"3",t:_("New orders suspended for severe or repeated breaches.","Nouvelles commandes suspendues en cas de manquement grave ou répété.")},
    {d:"4",t:_("Responsible exit: notice, and attention to the workers left behind.","Sortie responsable : préavis, et attention aux travailleurs qui restent.")}]}
 ]},
 {k:"mcq",q:_("What is the main weakness of a code of conduct used on its own?","Quelle est la principale faiblesse d’un code de conduite utilisé seul ?"),
  o:_(["It sets a standard but verifies nothing: without checks and grievance channels it gives false comfort","Investors and ESG rating agencies do not accept codes as evidence of anything","Suppliers refuse to sign codes that run beyond a few pages","Codes are binding only in supply chains located in developed markets"],["Il fixe une norme sans rien vérifier : sans contrôles ni réclamations, il rassure à tort","Investisseurs et agences de notation n’acceptent pas les codes comme preuve","Les fournisseurs refusent de signer des codes de plus de quelques pages","Les codes ne lient que dans les chaînes situées dans les pays développés"]),a:0,
  w:_("A signature proves the standard was communicated, nothing more.","Une signature prouve que la norme a été communiquée, rien de plus.")},
 {k:"mcq",q:_("Why should a code avoid automatic termination for any breach?","Pourquoi un code doit-il éviter la rupture automatique pour tout manquement ?"),
  o:_(["It pushes suppliers to hide problems and leaves workers worse off","It is illegal in most countries to end a supply contract early","Buyers lose all their leverage once the code has been signed","Auditors cannot record findings once termination is possible"],["Il pousse les fournisseurs à cacher les problèmes et nuit aux travailleurs","Rompre un contrat d’approvisionnement est illégal dans la plupart des pays","L’acheteur perd toute influence une fois le code signé","Les auditeurs ne peuvent plus consigner de constats si la rupture est possible"]),a:0,
  w:_("Disclosure has to be safer than concealment. Exit stays available, as the last step.","Déclarer un problème doit être moins risqué que le cacher. La sortie reste possible, en dernier recours.")}
 ]},

{id:"c4m3l3",min:10,t:_("Social audits: method, limits and what to add","Les audits sociaux : méthode, limites et compléments"),
 goals:_(["Describe how a social audit runs","Name the limitations that matter","Add worker voice and other sources"],["Décrire le déroulement d’un audit social","Nommer les limites qui comptent","Ajouter la voix des travailleurs et d’autres sources"]),
 steps:[
 {k:"vis",v:"deck",h:_("A snapshot, not a guarantee","Un instantané, pas une garantie"),
  slides:[
  {l:"icons",h:_("Common schemes","Schémas courants"),items:[
    {ic:"doc",h:_("Sedex SMETA","Sedex SMETA"),p:_("2-pillar (labour, safety) or 4-pillar (plus environment, ethics).","2 piliers (travail, sécurité) ou 4 piliers (plus environnement, éthique).")},
    {ic:"doc",h:_("amfori BSCI","amfori BSCI"),p:_("Common code and audit method for many European retailers.","Code et méthode d’audit communs à de nombreux distributeurs européens.")},
    {ic:"check",h:_("SA8000","SA8000"),p:_("A certifiable management system standard.","Une norme de système de management certifiable.")},
    {ic:"doc",h:_("Higg FSLM","Higg FSLM"),p:_("Self-assessment plus verification, apparel and footwear.","Auto-évaluation puis vérification, textile et chaussure.")}]},
  {l:"flow",h:_("How an audit runs","Le déroulement d’un audit"),steps:[
    {h:_("Records","Documents"),p:_("Payroll, time cards, contracts, training.","Paie, pointages, contrats, formation.")},
    {h:_("Walkthrough","Visite"),p:_("Exits, machinery, chemicals, dormitories.","Issues, machines, produits chimiques, dortoirs.")},
    {h:_("Management","Direction"),p:_("Policies, systems, corrective actions.","Politiques, systèmes, actions correctives.")},
    {h:_("Workers","Travailleurs"),p:_("Confidential interviews, ideally off-site.","Entretiens confidentiels, idéalement hors site.")}]},
  {l:"icons",h:_("Limitations that matter","Les limites qui comptent"),items:[
    {ic:"clock",h:_("Announced visits","Visites annoncées"),p:_("Time to tidy up, and to coach workers.","Le temps de ranger, et de préparer les travailleurs.")},
    {ic:"doc",h:_("Double books","Doubles registres"),p:_("A clean payroll for auditors, a real one elsewhere.","Une paie propre pour l’auditeur, la vraie ailleurs.")},
    {ic:"eye",h:_("Hidden harm","Atteintes cachées"),p:_("Debt bondage and harassment rarely show on a walkthrough.","Servitude pour dettes et harcèlement se voient rarement en visite.")},
    {ic:"recycle",h:_("Audit fatigue","Lassitude des audits"),p:_("A large factory may face 15 to 20 buyer audits a year.","Une grande usine peut subir 15 à 20 audits d’acheteurs par an.")}]},
  {l:"icons",h:_("What to add","Ce qu’il faut ajouter"),items:[
    {ic:"mega",h:_("Worker voice","Voix des travailleurs"),p:_("Hotlines, apps and surveys run independently of management.","Lignes, applis et enquêtes indépendantes de la direction.")},
    {ic:"search",h:_("Outside intelligence","Informations extérieures"),p:_("Unions, NGOs, local media.","Syndicats, ONG, médias locaux.")},
    {ic:"globe",h:_("Remote sensing","Télédétection"),p:_("Satellite checks on land clearance near plantations.","Contrôle satellite des défrichements près des plantations.")},
    {ic:"recycle",h:_("Shared audits","Audits partagés"),p:_("One audit, many buyers, through Sedex or amfori.","Un audit, plusieurs acheteurs, via Sedex ou amfori.")}]}
 ]},
 {k:"mcq",q:_("Which statement about social audits is false?","Quelle affirmation sur les audits sociaux est fausse ?"),
  o:_(["A well-run audit reliably detects forced labour when present","Announced audits give factories time to hide problems","An audit captures conditions on one day only","Interviews with managers nearby discourage honest answers"],["Un audit bien mené détecte à coup sûr le travail forcé","Les audits annoncés laissent le temps de cacher les problèmes","Un audit ne saisit les conditions que sur une journée","Des entretiens près des cadres découragent la franchise"]),a:0,
  w:_("Debt bondage and document retention are routinely missed. That is why audits are one input among several.","La servitude pour dettes et la confiscation des papiers échappent souvent aux audits. C’est pourquoi l’audit n’est qu’une source parmi d’autres.")},
 {k:"spot",q:_("An audit summary for a Cascade chemical supplier. Tap the findings that should make you doubt the audit itself.","Un résumé d’audit d’un fournisseur chimique de Cascade. Touchez les constats qui doivent faire douter de l’audit lui-même."),
  sents:_(["The audit was announced three weeks in advance.","Emergency exits were clear and fire drills were recorded monthly.","All 25 interviewed workers gave identical answers on hours.","Interviews took place in the HR office with the HR manager present.","Payroll matched time cards for the sample month."],["L’audit a été annoncé trois semaines à l’avance.","Les issues de secours étaient dégagées et les exercices incendie consignés chaque mois.","Les 25 travailleurs interrogés ont donné des réponses identiques sur les horaires.","Les entretiens se sont tenus au bureau RH en présence du responsable RH.","La paie concordait avec les pointages pour le mois étudié."]),a:[0,2,3],
  w:_("Advance notice, identical answers and a manager in the room all point to coaching. Matching records are only reassuring if they are the only records.","Préavis, réponses identiques et présence d’un cadre évoquent un conditionnement. Des registres concordants ne rassurent que s’ils sont les seuls registres.")}
 ]},

{id:"c4m3l4",min:10,t:_("Transparency, traceability and questionnaires","Transparence, traçabilité et questionnaires"),
 goals:_(["Explain why visibility drops beyond Tier 1","Compare traceability models","Design a tiered supplier questionnaire"],["Expliquer pourquoi la visibilité chute au-delà du rang 1","Comparer les modèles de traçabilité","Concevoir un questionnaire fournisseur par niveaux"]),
 steps:[
 {k:"vis",v:"deck",h:_("The worst conditions sit furthest away","Les pires conditions sont les plus éloignées"),
  slides:[
  {l:"bars",h:_("Typical visibility by tier","Visibilité typique par rang"),rows:[
    {lab:_("Tier 1: direct suppliers","Rang 1 : fournisseurs directs"),v:100,val:_("known","connus")},
    {lab:_("Tier 2: their suppliers","Rang 2 : leurs fournisseurs"),v:45,val:_("partly known","en partie connus")},
    {lab:_("Tier 3+: farms, mines, mills","Rang 3+ : fermes, mines, huileries"),v:12,val:_("largely opaque","très opaques")}],
   note:_("Illustrative. Aggregators such as palm oil mills and traders mix volumes from many sources.","Illustratif. Des agrégateurs comme les huileries et négociants mélangent des volumes de nombreuses sources.")},
  {l:"icons",h:_("Three traceability models","Trois modèles de traçabilité"),items:[
    {ic:"search",h:_("Identity preserved or segregated","Identité préservée ou ségrégée"),p:_("The physical product is tracked and kept separate.","Le produit physique est suivi et séparé.")},
    {ic:"scale",h:_("Mass balance","Bilan massique"),p:_("Certified and uncertified volumes mixed, accounted in proportion.","Volumes certifiés et non certifiés mélangés, comptés en proportion.")},
    {ic:"tag",h:_("Book and claim","Book and claim"),p:_("Certificates traded separately from the product, like energy certificates.","Certificats échangés à part du produit, comme les certificats d’énergie.")}]},
  {l:"compare",h:_("Questions that produce evidence","Des questions qui produisent des preuves"),
   left:{h:_("Declaration","Déclaration"),items:_(["Do you have a grievance mechanism?","Do you respect working hours?","Do you pay recruitment fees?"],["Avez-vous un mécanisme de réclamation ?","Respectez-vous le temps de travail ?","Payez-vous des frais de recrutement ?"])},
   right:{h:_("Evidence","Preuve"),items:_(["How many grievances last year, and how many resolved?","Highest weekly hours worked in peak month, by department?","Who paid the agency that recruited your last 20 migrants?"],["Combien de réclamations l’an dernier, et combien résolues ?","Plus forte durée hebdomadaire au mois de pointe, par atelier ?","Qui a payé l’agence de vos 20 derniers migrants ?"])}},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Cascade’s three questionnaires","Les trois questionnaires de Cascade"),meta:_("Matched to the risk tiers","Calés sur les niveaux de risque"),
   facts:_(["Tier C: 10 questions — code signed, certifications, modern slavery statement","Tier B: 30 questions — labour, safety data, environment basics, grievance evidence","Tier A: 60 questions plus a site visit, worker survey and living wage data","Scores trigger corrective plans and, for good performers, longer contracts"],["Niveau C : 10 questions — code signé, certifications, déclaration esclavage moderne","Niveau B : 30 questions — travail, données sécurité, bases environnement, preuves de réclamations","Niveau A : 60 questions plus visite, enquête auprès des travailleurs et données de salaire vital","Les scores déclenchent des plans correctifs et, pour les meilleurs, des contrats plus longs"]),
   lesson:_("Data collected only for a report changes nothing. Tie it to decisions.","Des données collectées pour le seul rapport ne changent rien. Reliez-les à des décisions.")}
 ]},
 {k:"mcq",q:_("How should Cascade design its supplier questionnaire?","Comment Cascade doit-elle concevoir son questionnaire fournisseur ?"),
  o:_(["Short screening for all, deeper modules for high-risk suppliers, asking for evidence","One 200-question questionnaire for every supplier, whatever its risk","Buy ESG ratings for all suppliers and drop questionnaires entirely","Send questions only to suppliers that failed a past social audit"],["Un filtrage court pour tous, des modules approfondis pour les risqués, avec preuves","Un questionnaire de 200 questions pour tous, quel que soit le risque","Acheter des notations ESG pour tous et abandonner les questionnaires","N’interroger que les fournisseurs ayant échoué à un audit passé"]),a:0,
  w:_("Proportionate questions get better answers. Asking an IT supplier in Germany about pesticide use wastes everyone’s time.","Des questions proportionnées obtiennent de meilleures réponses. Interroger un fournisseur informatique allemand sur les pesticides fait perdre du temps à tout le monde.")},
 {k:"match",q:_("Match each claim to the traceability model behind it.","Associez chaque allégation au modèle de traçabilité qui la fonde."),
  pairs:_([["This bottle contains only certified palm oil from named mills","Segregated"],["40% of the palm oil bought is certified, mixed in the supply chain","Mass balance"],["Credits were bought to support certified smallholders","Book and claim"]],[["Ce flacon ne contient que de l’huile de palme certifiée d’huileries identifiées","Ségrégé"],["40 % de l’huile de palme achetée est certifiée, mélangée dans la chaîne","Bilan massique"],["Des crédits ont été achetés pour soutenir des petits producteurs certifiés","Book and claim"]]),
  w:_("Only segregated supply lets Cascade say what is physically in the product. The other two support claims about what it buys or funds.","Seule la ségrégation permet de dire ce que contient physiquement le produit. Les deux autres fondent des allégations sur ce que l’on achète ou finance.")}
 ]}
],
quiz:[
 {q:_("Which factor is not used to map supply chain social risk?","Quel facteur ne sert pas à cartographier le risque social de la chaîne ?"),o:_(["The supplier’s profitability","Country labour rights risk","Commodity risk of known abuses","Spend, as a source of leverage"],["La rentabilité du fournisseur","Le risque pays pour les droits","Le risque matière d’abus connus","Les achats, comme levier d’influence"]),a:0,w:_("Financial performance says nothing about how workers are treated.","La performance financière ne dit rien du traitement des travailleurs.")},
 {q:_("What is the critical weakness of a code of conduct used alone?","Quelle est la faiblesse majeure d’un code de conduite utilisé seul ?"),o:_(["It sets a standard but verifies nothing","Investors do not accept codes at all","Suppliers refuse to sign long codes","It only works in developed markets"],["Il fixe une norme sans rien vérifier","Les investisseurs ne les acceptent pas","Les fournisseurs refusent les codes longs","Il ne marche que dans les pays riches"]),a:0,w:_("Without checks, grievance channels and consequences, it is a paper commitment.","Sans contrôles, réclamations ni conséquences, c’est un engagement de papier.")},
 {q:_("Which is not a genuine limitation of social audits?","Laquelle n’est pas une vraie limite des audits sociaux ?"),o:_(["They always miss safety hazards","Workers can be coached beforehand","They capture a single day","Announced visits allow preparation"],["Ils ratent toujours les dangers","On peut préparer les travailleurs","Ils ne saisissent qu’une journée","Les visites annoncées laissent préparer"]),a:0,w:_("Audits are good at visible physical hazards; their blind spots are hidden practices.","Les audits repèrent bien les dangers physiques visibles ; leurs angles morts sont les pratiques cachées.")},
 {q:_("Which questionnaire approach gives the most useful data?","Quelle approche de questionnaire donne les données les plus utiles ?"),o:_(["Risk-based and tiered, asking for evidence","One long questionnaire sent to every supplier","Bought ratings instead of any questionnaire","Questions only for suppliers that failed audits"],["Par risque et par niveaux, avec preuves","Un long questionnaire envoyé à tous","Des notations achetées, sans questionnaire","Des questions aux seuls fournisseurs recalés"]),a:0,w:_("Short for all, deep where risk is high.","Court pour tous, approfondi là où le risque est élevé.")},
 {q:_("Why is full traceability important and difficult?","Pourquoi la traçabilité complète est-elle importante et difficile ?"),o:_(["It links products to specific sites; tiers, subcontracting and aggregators hide them","It measures transport emissions; hauliers refuse to share their route data","It matters for food only; manufactured goods rarely need it","It serves cost accounting; it is hard only for firms with many products"],["Elle relie les produits aux sites ; rangs, sous-traitance et agrégateurs les masquent","Elle mesure les émissions du transport ; les transporteurs cachent leurs trajets","Elle ne compte que pour l’alimentaire ; les produits manufacturés s’en passent","Elle sert la comptabilité ; elle n’est difficile que pour les grandes gammes"]),a:0,w:_("You cannot act on a site you cannot name.","On ne peut pas agir sur un site qu’on ne sait pas nommer.")}
]};
})();
