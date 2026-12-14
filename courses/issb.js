/* Reporting standards, course: IFRS S1 and IFRS S2 in practice (ISSB). Dec 2026.
   Independent training; not affiliated with or endorsed by the IFRS Foundation or the ISSB, and not part of the ISSB Training Partner Programme.
   Sources checked Dec 2026: IFRS S1 and IFRS S2 issued June 2023, effective for annual periods beginning on or after 1 January 2024;
   IOSCO endorsement July 2023; CDSB and VRF (SASB) consolidated into the IFRS Foundation in 2022; TCFD disbanded October 2023.
   S1 materiality: information is material if omitting, misstating or obscuring it could reasonably be expected to influence primary users' decisions.
   S1: shall refer to and consider the applicability of SASB disclosure topics; may consider CDSB guidance, GRI and ESRS.
   Transition reliefs (first annual period): climate-only reporting; no comparatives; report with the next half-year report; Scope 3 relief;
   relief to keep a non-GHG Protocol method. Proportionality: reasonable and supportable information available without undue cost or effort.
   S2 cross-industry metric categories: GHG emissions; transition risks; physical risks; opportunities; capital deployment; internal carbon prices; remuneration.
   Amendments to IFRS S2 issued 11 December 2025 (Scope 3 Category 15 may be limited to financed emissions; GICS no longer required for
   financed-emissions breakdown; extended jurisdictional relief on GHG measurement), applying from 1 January 2027, earlier application permitted.
   Adoption: IFRS Foundation (Nov 2026) reports nearly 50 jurisdictions on the journey to using ISSB Standards; jurisdictional profiles.
   Brazil: CVM Resolution 193 (2023) made CBPS/ISSB-based reporting mandatory from 2026; Resolution CVM 244 (29 May 2026) made it voluntary,
   with a minimum three-year commitment once a company opts in.
   Case: Alvorada Foods (fictional), listed in São Paulo; the same company runs through the SASB, CDP, AA1000 and SA8000 courses. */
(function(){
const _=(en,fr)=>({en,fr});
const BEA={name:_("Beatriz Costa","Beatriz Costa"),role:_("Chief financial officer","Directrice financière"),c:"#B86B3C"};
const RAF={name:_("Rafael Lima","Rafael Lima"),role:_("Head of sustainability","Directeur développement durable"),c:"#2E8B6E"};
const HEL={name:_("Helena Duarte","Helena Duarte"),role:_("Audit committee chair","Présidente du comité d’audit"),c:"#7A5BA8"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});
const M=[];

M[0]={id:"issbm1",t:_("Foundations of the ISSB Standards","Les fondements des normes de l’ISSB"),
lessons:[
{id:"issbm1l1",min:11,t:_("Why a global baseline exists","Pourquoi une base mondiale existe"),
 goals:_(["Explain where the ISSB came from","Describe the building-block approach","Place Alvorada’s decision to report"],["Expliquer d’où vient l’ISSB","Décrire l’approche par blocs","Situer la décision d’Alvorada de publier"]),
 steps:[
 {k:"vis",v:"deck",h:_("From alphabet soup to one baseline","De la soupe d’acronymes à une base commune"),
  intro:_("Alvorada Foods, listed in São Paulo, makes biscuits, coffee and plant-based spreads in nine Brazilian factories and one in Portugal. It sources soy, cocoa, coffee and palm oil. Investors in London and New York have asked for ISSB-based reporting. You lead the project.","Alvorada Foods, cotée à São Paulo, fabrique biscuits, café et pâtes à tartiner végétales dans neuf usines au Brésil et une au Portugal. Elle s’approvisionne en soja, cacao, café et huile de palme. Des investisseurs de Londres et New York demandent un reporting fondé sur l’ISSB. Vous pilotez le projet."),
  slides:[
  {l:"timeline",h:_("How the ISSB came together","La construction de l’ISSB"),ev:[
   {d:"2021",t:_("IFRS Foundation creates the ISSB at COP26.","La Fondation IFRS crée l’ISSB à la COP26.")},
   {d:"2022",t:_("CDSB and the Value Reporting Foundation (SASB, Integrated Reporting) join the Foundation.","Le CDSB et la Value Reporting Foundation (SASB, rapport intégré) rejoignent la Fondation.")},
   {d:"2023",t:_("IFRS S1 and S2 issued in June; IOSCO endorses them in July; the TCFD disbands in October.","IFRS S1 et S2 publiées en juin ; l’OICV les approuve en juillet ; la TCFD est dissoute en octobre.")},
   {d:"2026",t:_("Nearly 50 jurisdictions are adopting or preparing to use them.","Près de 50 juridictions les adoptent ou s’y préparent.")}]},
  {l:"big",kick:_("The building-block approach","L’approche par blocs"),big:_("A global baseline for investors, on which jurisdictions can add their own requirements.","Une base mondiale pour les investisseurs, à laquelle chaque juridiction peut ajouter ses exigences."),sub:_("The EU’s ESRS add impact materiality on top; other jurisdictions adopt the baseline as is or start with climate.","Les ESRS européennes ajoutent la matérialité d’impact ; d’autres juridictions adoptent la base telle quelle ou commencent par le climat.")},
  {l:"dialog",scene:_("Kick-off with the CFO","Lancement avec la directrice financière"),lines:[
   say(BEA,"Brazil made this reporting voluntary again in May. Why should we start now?","Le Brésil a rendu ce reporting facultatif en mai. Pourquoi commencer maintenant ?"),
   say(RAF,"Our investors and two European customers ask for it anyway, and once we opt in, the CVM expects at least three years of reporting.","Nos investisseurs et deux clients européens le demandent de toute façon, et une fois engagés, la CVM attend au moins trois ans de reporting."),
   you("So we commit only when the data can hold for three years. Let’s start with what IFRS S1 requires of every topic.","Nous ne nous engageons donc que lorsque les données tiendront trois ans. Commençons par ce qu’IFRS S1 exige pour chaque sujet.")]}]},
 {k:"mcq",q:_("Who are the ISSB Standards written for first?","Pour qui les normes de l’ISSB sont-elles d’abord écrites ?"),
  o:_(["Investors, lenders and other creditors","Employees and trade unions","Local communities near sites","Customers comparing products"],["Investisseurs, prêteurs, créanciers","Salariés et leurs syndicats","Communautés proches des sites","Clients comparant des produits"]),a:0,
  w:_("They are the primary users of general purpose financial reports. Impact reporting for other stakeholders comes from GRI or the ESRS.","Ce sont les principaux utilisateurs de l’information financière à usage général. Le reporting d’impact pour les autres parties prenantes relève de GRI ou des ESRS.")},
 {k:"order",q:_("Put these milestones in order.","Remettez ces étapes dans l’ordre."),
  items:_(["ISSB created at COP26","SASB and CDSB join the IFRS Foundation","IFRS S1 and S2 issued","Amendments to IFRS S2 on greenhouse gas emissions"],["Création de l’ISSB à la COP26","SASB et CDSB rejoignent la Fondation IFRS","Publication d’IFRS S1 et S2","Amendements d’IFRS S2 sur les émissions"]),
  w:_("2021, 2022, June 2023, December 2025.","2021, 2022, juin 2023, décembre 2025.")}
 ]},

{id:"issbm1l2",min:12,t:_("IFRS S1: what counts as material","IFRS S1 : ce qui est matériel"),
 goals:_(["Apply the S1 definition of materiality","Link risks and opportunities to prospects","Use the short, medium and long term"],["Appliquer la définition de la matérialité d’IFRS S1","Relier risques et opportunités aux perspectives","Utiliser le court, moyen et long terme"]),
 steps:[
 {k:"vis",v:"deck",h:_("Information that could change an investor’s decision","Une information qui pourrait changer la décision d’un investisseur"),slides:[
  {l:"big",kick:_("Materiality in IFRS S1","La matérialité dans IFRS S1"),big:_("Material if omitting, misstating or obscuring it could reasonably be expected to influence primary users’ decisions.","Matérielle si son omission, son inexactitude ou son obscurcissement pourrait raisonnablement influencer les décisions des principaux utilisateurs."),sub:_("The same test as in financial reporting, applied to sustainability-related risks and opportunities.","Le même critère qu’en information financière, appliqué aux risques et opportunités liés à la durabilité.")},
  {l:"flow",h:_("From an issue to a disclosure","D’un enjeu à une information"),steps:[
   {h:_("Risk or opportunity","Risque ou opportunité"),p:_("Linked to sustainability, along the value chain.","Lié à la durabilité, le long de la chaîne de valeur.")},
   {h:_("Effect on prospects","Effet sur les perspectives"),p:_("Cash flows, access to finance or cost of capital.","Flux de trésorerie, accès au financement ou coût du capital.")},
   {h:_("Over which horizon","À quel horizon"),p:_("Short, medium or long term, as the entity defines them.","Court, moyen ou long terme, tels que l’entité les définit.")},
   {h:_("Material information","Information matérielle"),p:_("What users need about it.","Ce dont les utilisateurs ont besoin à ce sujet.")}]},
  {l:"icons",h:_("Alvorada’s first list","La première liste d’Alvorada"),items:[
   F("leaf","Deforestation in soy and cocoa","Déforestation dans le soja et le cacao","EU market access and customer contracts.","Accès au marché européen et contrats clients."),
   F("alert","Drought","Sécheresse","Coffee yields and water for two factories.","Rendements du café et eau de deux usines."),
   F("coin","Packaging rules","Règles d’emballage","Costs of recyclable materials in Portugal.","Coûts des matériaux recyclables au Portugal."),
   F("target","Plant-based demand","Demande végétale","A growth opportunity for spreads.","Une opportunité de croissance pour les pâtes à tartiner.")]}]},
 {k:"sort",q:_("Is each item material to Alvorada’s investors, on the facts given?","Chaque élément est-il matériel pour les investisseurs d’Alvorada, selon les faits donnés ?"),cats:_(["Likely material","Unlikely material"],["Probablement matériel","Peu probablement matériel"]),
  items:[[_("Drought cutting coffee supply by 15 %","Une sécheresse réduisant de 15 % l’approvisionnement en café"),0],[_("Recycled paper in head-office printers","Papier recyclé dans les imprimantes du siège"),1],[_("A European customer requiring deforestation-free soy","Un client européen exigeant un soja sans déforestation"),0],[_("A staff volunteering day","Une journée de bénévolat des salariés"),1]],
  w:_("Materiality is about effects on prospects. Small, contained matters rarely influence investors, even if they are good stories.","La matérialité porte sur les effets sur les perspectives. Les sujets petits et circonscrits influencent rarement les investisseurs, même s’ils font de bonnes histoires.")},
 {k:"mcq",q:_("Which statement about IFRS S1 materiality is correct?","Quelle affirmation sur la matérialité selon IFRS S1 est juste ?"),
  o:_(["It focuses on effects on the entity’s prospects, which can arise from its impacts","It requires reporting every impact on people and the planet","It is decided by the auditor, not the entity","It only covers risks that occur within one year"],["Elle vise les effets sur les perspectives, qui peuvent naître de ses impacts","Elle impose de publier chaque impact sur les personnes et la planète","Elle est décidée par l’auditeur, pas par l’entité","Elle ne couvre que les risques à moins d’un an"]),a:0,
  w:_("Impacts matter in S1 when they come back as risks or opportunities, for example through regulation or lost customers.","Les impacts comptent dans S1 lorsqu’ils reviennent sous forme de risques ou d’opportunités, par exemple via la réglementation ou des clients perdus.")}
 ]},

{id:"issbm1l3",min:11,t:_("Where to look: SASB and other sources of guidance","Où chercher : SASB et autres sources"),
 goals:_(["Know what S1 says about SASB","Use other frameworks without breaking S1","Avoid treating SASB as a checklist"],["Savoir ce qu’IFRS S1 dit de SASB","Utiliser d’autres cadres sans enfreindre S1","Éviter de traiter SASB comme une liste à cocher"]),
 steps:[
 {k:"vis",v:"deck",h:_("Not starting from a blank page","Ne pas partir d’une page blanche"),slides:[
  {l:"compare",neutral:true,h:_("Shall and may","Doit et peut"),
   left:{h:_("Shall refer to and consider","Doit consulter et examiner"),items:_(["SASB Standards disclosure topics for the industry","IFRS S2 industry-based guidance for climate"],["Les sujets SASB de l’industrie","Les guides sectoriels d’IFRS S2 pour le climat"])},
   right:{h:_("May refer to and consider","Peut consulter et examiner"),items:_(["CDSB Framework application guidance","Recent pronouncements of other bodies, peers’ practice","GRI Standards and ESRS, if they help meet investors’ needs"],["Les guides du cadre CDSB","Publications récentes d’autres organismes, pratique des pairs","Les normes GRI et les ESRS, s’ils aident à répondre aux investisseurs"])}},
  {l:"big",kick:_("A trap","Un piège"),big:_("Considering SASB does not mean copying every SASB metric.","Examiner SASB ne veut pas dire recopier chaque indicateur SASB."),sub:_("The entity concludes, topic by topic, whether the information is material. It may also disclose topics SASB does not list.","L’entité conclut, sujet par sujet, si l’information est matérielle. Elle peut aussi traiter des sujets que SASB ne liste pas.")},
  {l:"icons",h:_("Alvorada’s industry","L’industrie d’Alvorada"),items:[
   F("doc","SASB Processed Foods","SASB Aliments transformés","Topics include energy, water, food safety, packaging, ingredient sourcing.","Sujets : énergie, eau, sécurité sanitaire, emballage, approvisionnement en ingrédients."),
   F("search","Being revised","En révision","Processed Foods is one of 12 SASB Standards the ISSB has prioritised for enhancement.","Aliments transformés fait partie des 12 normes SASB que l’ISSB a priorisées pour amélioration."),
   F("check","Then judge","Puis juger","Each topic tested against Alvorada’s own facts.","Chaque sujet confronté aux faits propres à Alvorada.")]}]},
 {k:"mcq",q:_("Rafael wants to report only what the GRI Standards require, because “GRI is what we know”. What does IFRS S1 say?","Rafael veut publier seulement ce qu’exigent les normes GRI, car « c’est ce que nous connaissons ». Que dit IFRS S1 ?"),
  o:_(["GRI may help, but SASB topics must be considered","GRI is required by IFRS S1 for all topics","S1 forbids any reference to GRI","GRI and S1 have the same materiality test"],["GRI peut aider, mais les sujets SASB doivent être examinés","GRI est exigé par IFRS S1 pour tous les sujets","S1 interdit toute référence à GRI","GRI et S1 ont le même critère de matérialité"]),a:0,
  w:_("GRI looks at impacts; S1 at effects on prospects. GRI data can be reused where it serves investors.","GRI regarde les impacts ; S1 les effets sur les perspectives. Les données GRI peuvent être réutilisées si elles servent les investisseurs.")},
 {k:"sort",q:_("Shall or may consider?","Doit ou peut examiner ?"),cats:_(["Shall consider","May consider"],["Doit examiner","Peut examiner"]),
  items:[[_("SASB Processed Foods disclosure topics","Sujets SASB Aliments transformés"),0],[_("ESRS E4 on biodiversity","ESRS E4 sur la biodiversité"),1],[_("IFRS S2 industry-based guidance","Guides sectoriels d’IFRS S2"),0],[_("A peer’s sustainability report","Le rapport de durabilité d’un pair"),1]],
  w:_("The “shall consider” sources are named in the standard; the others are optional aids.","Les sources « à examiner » sont nommées dans la norme ; les autres sont des aides facultatives.")}
 ]}
],
quiz:[
 {q:_("Primary users under IFRS S1 are…","Les principaux utilisateurs selon IFRS S1 sont…"),o:_(["Investors, lenders, creditors","All stakeholders equally","Regulators only","Employees first"],["Investisseurs, prêteurs, créanciers","Toutes les parties prenantes","Les seuls régulateurs","Les salariés d’abord"]),a:0,w:_("Users of general purpose financial reports.","Les utilisateurs de l’information financière à usage général.")},
 {q:_("IFRS S1 requires the entity to consider…","IFRS S1 exige d’examiner…"),o:_(["SASB disclosure topics","GRI Topic Standards","ESRS datapoints","ISO 14001 clauses"],["Les sujets SASB","Les normes thématiques GRI","Les données ESRS","Les clauses ISO 14001"]),a:0,w:_("Shall refer to and consider their applicability.","Doit les consulter et examiner leur applicabilité.")},
 {q:_("Which body disbanded once the ISSB took over its work?","Quel organisme s’est dissous une fois son travail repris par l’ISSB ?"),o:_(["The TCFD","The GRI","EFRAG","IOSCO"],["La TCFD","GRI","L’EFRAG","L’OICV"]),a:0,w:_("October 2023.","Octobre 2023.")},
 {q:_("Effects on prospects include effects on…","Les effets sur les perspectives incluent les effets sur…"),o:_(["Cash flows and cost of capital","Brand awareness only","Employee happiness only","Share of voice in media"],["La trésorerie et le coût du capital","La seule notoriété de la marque","Le seul bien-être des salariés","La part de voix dans les médias"]),a:0,w:_("Also access to finance, over the short, medium and long term.","Aussi l’accès au financement, à court, moyen et long terme.")}
]};

M[1]={id:"issbm2",t:_("IFRS S1: how to report","IFRS S1 : comment publier"),
lessons:[
{id:"issbm2l1",min:11,t:_("The four core content areas","Les quatre piliers"),
 goals:_(["Apply governance, strategy, risk management and metrics to any topic","Avoid repeating the same text four times","Draft one pillar for Alvorada"],["Appliquer gouvernance, stratégie, gestion des risques et indicateurs à tout sujet","Éviter de répéter quatre fois le même texte","Rédiger un pilier pour Alvorada"]),
 steps:[
 {k:"vis",v:"deck",h:_("TCFD’s structure, for every topic","La structure de la TCFD, pour chaque sujet"),slides:[
  {l:"icons",h:_("Four pillars","Quatre piliers"),items:[
   F("bank","Governance","Gouvernance","Who oversees, how often, with which skills, and how it shapes decisions.","Qui supervise, à quelle fréquence, avec quelles compétences, et comment cela oriente les décisions."),
   F("target","Strategy","Stratégie","Risks and opportunities, effects on the business model, finances and plans.","Risques et opportunités, effets sur le modèle d’affaires, les finances et les plans."),
   F("alert","Risk management","Gestion des risques","How risks are identified, assessed, prioritised and monitored, and how that fits the overall process.","Comment les risques sont identifiés, évalués, hiérarchisés et suivis, et leur place dans le dispositif global."),
   F("chart","Metrics and targets","Indicateurs et objectifs","Performance, progress and the targets the entity has set or must meet.","Performance, progrès et objectifs fixés ou imposés.")]},
  {l:"big",kick:_("Avoid duplication","Éviter les doublons"),big:_("If governance is the same for every topic, describe it once and refer to it.","Si la gouvernance est la même pour tous les sujets, décrivez-la une fois et renvoyez-y."),sub:_("S1 asks for integrated disclosure where oversight is integrated, rather than one copy per topic.","S1 demande une présentation intégrée lorsque la supervision l’est, plutôt qu’une copie par sujet.")}]},
 {k:"sort",q:_("Which pillar does each Alvorada fact belong to?","À quel pilier appartient chaque fait d’Alvorada ?"),cats:_(["Governance","Strategy","Risk management","Metrics and targets"],["Gouvernance","Stratégie","Gestion des risques","Indicateurs et objectifs"]),
  items:[[_("The audit committee reviews deforestation risk twice a year","Le comité d’audit examine le risque de déforestation deux fois par an"),0],[_("Shifting 20 % of cocoa to certified suppliers by 2028","Basculer 20 % du cacao vers des fournisseurs certifiés d’ici 2028"),1],[_("Climate risks scored on the group risk matrix","Risques climat notés sur la matrice des risques du groupe"),2],[_("Water withdrawn per tonne of product","Eau prélevée par tonne de produit"),3]],
  w:_("Plans belong to strategy, the process to risk management, and the measure to metrics and targets.","Les plans relèvent de la stratégie, le processus de la gestion des risques, la mesure des indicateurs et objectifs.")},
 {k:"mcq",q:_("Alvorada’s board oversees climate, water and deforestation in the same way. What is the best way to report it?","Le conseil d’Alvorada supervise climat, eau et déforestation de la même façon. Quelle est la meilleure façon de le publier ?"),
  o:_(["Describe governance once, covering the three topics","Copy the same governance text three times","Leave governance out, as it is the same","Report governance only for climate"],["Décrire la gouvernance une fois, pour les trois sujets","Copier trois fois le même texte","Omettre la gouvernance, puisqu’elle est identique","Publier la gouvernance du seul climat"]),a:0,
  w:_("Integrated disclosure is shorter and clearer, and S1 asks for it where oversight is managed together.","Une présentation intégrée est plus courte et plus claire, et S1 la demande quand la supervision est commune.")}
 ]},

{id:"issbm2l2",min:12,t:_("Connected information, timing and location","Information connectée, calendrier et emplacement"),
 goals:_(["Use the same reporting entity and period as the financial statements","Connect sustainability and financial data","Place the disclosures correctly"],["Utiliser la même entité et la même période que les états financiers","Relier données de durabilité et données financières","Placer correctement l’information"]),
 steps:[
 {k:"vis",v:"deck",h:_("One company, one story","Une entreprise, une histoire"),slides:[
  {l:"icons",h:_("General requirements","Exigences générales"),items:[
   F("doc","Same entity","Même entité","The group in the consolidated financial statements.","Le groupe des états financiers consolidés."),
   F("clock","Same time","Même moment","Published with the financial statements, for the same period.","Publié avec les états financiers, pour la même période."),
   F("recycle","Connected","Connectée","Explain links to financial figures, and use consistent assumptions.","Expliquer les liens avec les chiffres financiers et utiliser des hypothèses cohérentes."),
   F("check","Statement of compliance","Déclaration de conformité","Explicit and unreserved, only if every requirement is met.","Explicite et sans réserve, seulement si toutes les exigences sont remplies.")]},
  {l:"dialog",scene:_("Audit committee preview","Préparation du comité d’audit"),lines:[
   say(HEL,"The financial statements assume coffee prices fall next year. The sustainability draft says drought will push them up. Which is it?","Les états financiers supposent une baisse du prix du café l’an prochain. Le projet de durabilité dit que la sécheresse le fera monter. Lequel croire ?"),
   you("They must use consistent assumptions, or explain why they differ. I’ll align them with finance before the board meeting.","Ils doivent utiliser des hypothèses cohérentes, ou expliquer l’écart. Je les aligne avec la finance avant le conseil.")]}]},
 {k:"mcq",q:_("Which statement of compliance may Alvorada make if it applied S2 fully but skipped two S1 requirements without using a relief?","Quelle déclaration de conformité Alvorada peut-elle faire si elle a appliqué S2 entièrement mais ignoré deux exigences de S1 sans recourir à un allègement ?"),
  o:_(["None: compliance must be explicit, unreserved and complete","“Complies with ISSB Standards, except for two requirements”","“Complies with IFRS S2”, as S1 is optional","“Substantially complies with ISSB Standards”"],["Aucune : la conformité doit être explicite, sans réserve et complète","« Conforme aux normes ISSB, sauf deux exigences »","« Conforme à IFRS S2 », S1 étant facultative","« Largement conforme aux normes ISSB »"]),a:0,
  w:_("S2 applies through S1, so compliance with S2 alone is not possible. Partial claims are not allowed.","S2 s’applique à travers S1 : on ne peut pas être conforme à S2 seule. Les déclarations partielles ne sont pas permises.")},
 {k:"spot",q:_("Tap the sentences in Alvorada’s draft that break the S1 general requirements.","Touchez les phrases du projet d’Alvorada qui enfreignent les exigences générales de S1."),
  sents:_(["The report covers the consolidated group, as in the financial statements.","Water data cover only our Brazilian factories, as the Portuguese plant is small.","The report will be published four months after the annual financial statements.","Coffee price assumptions match those used for inventory valuation.","We comply with the ISSB Standards, except for scenario analysis."],["Le rapport couvre le groupe consolidé, comme les états financiers.","Les données eau ne couvrent que les usines brésiliennes, l’usine portugaise étant petite.","Le rapport paraîtra quatre mois après les états financiers annuels.","Les hypothèses de prix du café sont celles de la valorisation des stocks.","Nous sommes conformes aux normes ISSB, sauf pour l’analyse de scénarios."]),a:[1,2,4],
  w:_("Silent boundary gaps, late publication outside the transition relief, and a qualified compliance claim are not allowed.","Un périmètre tronqué sans explication, une publication tardive hors allègement, et une conformité avec réserve ne sont pas permis.")}
 ]},

{id:"issbm2l3",min:12,t:_("Transition reliefs and proportionality","Allègements de transition et proportionnalité"),
 goals:_(["List the first-year reliefs","Use the “undue cost or effort” test properly","Plan Alvorada’s first two years"],["Lister les allègements de la première année","Utiliser correctement le critère du « coût ou effort excessif »","Planifier les deux premières années d’Alvorada"]),
 steps:[
 {k:"vis",v:"deck",h:_("A first year that is allowed to be partial","Une première année qui peut être partielle"),slides:[
  {l:"icons",h:_("Reliefs in the first annual reporting period","Allègements la première année"),items:[
   F("leaf","Climate first","Le climat d’abord","Report only climate under S2, with S1 applied to it.","Ne publier que le climat selon S2, avec S1 appliquée."),
   F("clock","Later timing","Calendrier décalé","Publish with the next half-year report instead of the annual report.","Publier avec le rapport semestriel suivant plutôt qu’avec le rapport annuel."),
   F("chart","No comparatives","Pas de comparatifs","Prior-period figures are not required.","Les chiffres de l’exercice précédent ne sont pas exigés."),
   F("globe","Scope 3 and method","Scope 3 et méthode","Scope 3 may be omitted; a non-GHG Protocol method may be kept.","Le scope 3 peut être omis ; une méthode autre que le GHG Protocol peut être conservée.")]},
  {l:"big",kick:_("Proportionality","Proportionnalité"),big:_("Use all reasonable and supportable information available without undue cost or effort.","Utiliser toute l’information raisonnable et justifiable disponible sans coût ni effort excessif."),sub:_("It applies to some judgements, such as scenario analysis, value chain scope and anticipated financial effects. It does not excuse leaving out a material topic.","Elle s’applique à certains jugements, comme l’analyse de scénarios, le périmètre de la chaîne de valeur et les effets financiers attendus. Elle ne permet pas d’omettre un sujet matériel.")}]},
 {k:"mcq",q:_("In its first year, Alvorada reports climate only and omits Scope 3. Its water risk is material. What happens to water?","La première année, Alvorada ne publie que le climat et omet le scope 3. Son risque eau est matériel. Qu’advient-il de l’eau ?"),
  o:_(["It can wait until year 2 under the climate-first relief, then must be reported","It never has to be reported, as only climate is mandatory","It must be in year 1, as reliefs do not apply to water","It may be replaced by a narrative on community projects"],["Il peut attendre l’an 2 grâce à l’allègement climat d’abord, puis doit être publié","Il n’a jamais à être publié, seul le climat étant obligatoire","Il doit figurer dès l’an 1, les allègements ne visant pas l’eau","Il peut être remplacé par un récit sur les projets locaux"]),a:0,
  w:_("The relief is temporary. In year 2, Alvorada reports all material sustainability-related risks and opportunities, and gives climate comparatives.","L’allègement est temporaire. En année 2, Alvorada publie tous les risques et opportunités matériels, avec des comparatifs climat.")},
 {k:"order",q:_("Order Alvorada’s plan.","Ordonnez le plan d’Alvorada."),
  items:_(["Year 1: climate only, published with the half-year report","Year 2: all material topics, on time with the annual report","Year 2: Scope 3 categories added","Year 3: limited assurance on greenhouse gas data"],["Année 1 : climat seul, publié avec le rapport semestriel","Année 2 : tous les sujets matériels, avec le rapport annuel","Année 2 : ajout des catégories du scope 3","Année 3 : assurance limitée sur les données GES"]),
  w:_("The order uses each relief once, then builds the full set. Assurance depends on the jurisdiction and is not required by the ISSB itself.","L’ordre utilise chaque allègement une fois, puis construit l’ensemble. L’assurance dépend de la juridiction et n’est pas exigée par l’ISSB.")}
 ]}
],
quiz:[
 {q:_("Sustainability disclosures under S1 cover the same entity as…","Les informations de durabilité selon S1 couvrent la même entité que…"),o:_(["The financial statements","The tax return","The largest factory","The parent company only"],["Les états financiers","La déclaration fiscale","La plus grande usine","La seule société mère"]),a:0,w:_("The reporting entity is the same.","L’entité est la même.")},
 {q:_("Which first-year relief exists?","Quel allègement de première année existe ?"),o:_(["Reporting climate only","Skipping governance forever","Omitting all metrics","No need for S1 at all"],["Ne publier que le climat","Omettre la gouvernance pour toujours","Omettre tous les indicateurs","Se passer de S1"]),a:0,w:_("Climate first.","Le climat d’abord.")},
 {q:_("A compliance statement under ISSB must be…","Une déclaration de conformité ISSB doit être…"),o:_(["Explicit and unreserved","Qualified where needed","Signed by GRI","Optional"],["Explicite et sans réserve","Assortie de réserves","Signée par GRI","Facultative"]),a:0,w:_("All requirements met.","Toutes les exigences remplies.")},
 {q:_("“Without undue cost or effort” helps with…","« Sans coût ni effort excessif » aide pour…"),o:_(["Some judgements, like scenarios","Skipping material topics","Avoiding governance","Publishing late"],["Certains jugements, comme les scénarios","Omettre des sujets matériels","Éviter la gouvernance","Publier en retard"]),a:0,w:_("Proportionality, not exemption.","Proportionnalité, pas exemption.")}
]};

M[2]={id:"issbm3",t:_("IFRS S2: governance, strategy and resilience","IFRS S2 : gouvernance, stratégie et résilience"),
lessons:[
{id:"issbm3l1",min:11,t:_("Climate risks and opportunities, and their effects","Risques et opportunités climatiques, et leurs effets"),
 goals:_(["Classify physical and transition risks","Describe effects on the business model and value chain","Disclose current and anticipated financial effects"],["Classer risques physiques et de transition","Décrire les effets sur le modèle d’affaires et la chaîne de valeur","Publier les effets financiers actuels et attendus"]),
 steps:[
 {k:"vis",v:"deck",h:_("From a risk list to financial effects","D’une liste de risques aux effets financiers"),slides:[
  {l:"compare",neutral:true,h:_("Two kinds of climate risk","Deux sortes de risque climatique"),
   left:{h:_("Physical","Physique"),items:_(["Acute: floods, droughts, heatwaves","Chronic: shifting rainfall, rising temperatures","At Alvorada: coffee yields in Minas Gerais"],["Aigu : inondations, sécheresses, canicules","Chronique : pluies qui changent, chaleur qui monte","Chez Alvorada : rendements du café au Minas Gerais"])},
   right:{h:_("Transition","Transition"),items:_(["Policy, legal, technology, market, reputation","At Alvorada: EU deforestation rules on soy and cocoa","Carbon pricing on European packaging"],["Politique, juridique, technologique, marché, réputation","Chez Alvorada : règles européennes sur la déforestation pour le soja et le cacao","Tarification du carbone sur l’emballage européen"])}},
  {l:"icons",h:_("What S2 asks about effects","Ce que S2 demande sur les effets"),items:[
   F("chart","Current","Actuels","How risks affected this year’s position, performance and cash flows.","Comment les risques ont affecté la situation, la performance et la trésorerie de l’exercice."),
   F("clock","Anticipated","Attendus","Short, medium and long term, including assets at risk of material adjustment next year.","À court, moyen et long terme, dont les actifs exposés à un ajustement significatif l’an prochain."),
   F("scale","Quantitative, unless…","Chiffrés, sauf si…","the effect cannot be separated, or measurement uncertainty is too high; then explain and give qualitative information.","l’effet n’est pas isolable, ou l’incertitude de mesure trop forte ; alors expliquer et donner une information qualitative.")]}]},
 N(_("A drought raised Alvorada’s green coffee costs by 12 % on a R$ 900 m purchase budget. What was the current financial effect, in R$ million?","Une sécheresse a augmenté de 12 % le coût du café vert d’Alvorada, sur un budget d’achat de 900 M R$. Quel est l’effet financier actuel, en M R$ ?"),108,0,_("R$ m","M R$"),_("900 × 0.12 = R$ 108 m higher cost of sales. That figure belongs in the S2 strategy section, connected to the income statement.","900 × 0,12 = 108 M R$ de coût des ventes en plus. Ce chiffre a sa place dans la partie stratégie de S2, reliée au compte de résultat.")),
 {k:"sort",q:_("Physical or transition risk?","Risque physique ou de transition ?"),cats:_(["Physical","Transition"],["Physique","Transition"]),
  items:[[_("Floods closing the Recife factory","Des inondations fermant l’usine de Recife"),0],[_("A European ban on products linked to deforestation","Une interdiction européenne des produits liés à la déforestation"),1],[_("Lower cocoa yields as West Africa warms","Des rendements de cacao en baisse avec le réchauffement en Afrique de l’Ouest"),0],[_("Customers switching to low-carbon packaging","Des clients passant aux emballages bas carbone"),1]],
  w:_("Physical risks come from the climate itself; transition risks from society’s response to it.","Les risques physiques viennent du climat ; les risques de transition de la réponse de la société.")}
 ]},

{id:"issbm3l2",min:12,t:_("Transition plans and targets in the strategy","Plans de transition et objectifs dans la stratégie"),
 goals:_(["Describe what S2 asks about transition plans","Link plans to resources and targets","Spot a plan that cannot be checked"],["Décrire ce que S2 demande sur les plans de transition","Relier les plans aux moyens et aux objectifs","Repérer un plan invérifiable"]),
 steps:[
 {k:"vis",v:"deck",h:_("A plan someone could check","Un plan vérifiable"),slides:[
  {l:"icons",h:_("What S2 asks","Ce que demande S2"),items:[
   F("target","Changes to the business","Changements de l’activité","Products, sourcing, operations and capital allocation.","Produits, approvisionnement, opérations et allocation du capital."),
   F("doc","Key assumptions","Hypothèses clés","Policies, technology and prices the plan depends on.","Politiques, technologies et prix dont dépend le plan."),
   F("coin","Resourcing","Financement","How the plan is funded, now and in future.","Comment le plan est financé, aujourd’hui et demain."),
   F("chart","Progress","Progrès","Quantitative and qualitative progress on previous plans.","Les progrès, chiffrés et qualitatifs, sur les plans antérieurs.")]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Alvorada’s draft transition plan","Le projet de plan de transition d’Alvorada"),meta:_("Board approved in March","Approuvé par le conseil en mars"),
   facts:_(["Scope 1 and 2: −42 % by 2032 from 2024, through biomass boilers and solar contracts","Soy and cocoa: 100 % verified deforestation-free by 2027","R$ 220 m of capital expenditure over five years, in the approved budget","Depends on: Brazilian grid staying low-carbon; certified cocoa supply"],["Scopes 1 et 2 : −42 % d’ici 2032 par rapport à 2024, par chaudières biomasse et contrats solaires","Soja et cacao : 100 % vérifiés sans déforestation d’ici 2027","220 M R$ d’investissements sur cinq ans, au budget approuvé","Dépend de : un réseau brésilien toujours peu carboné ; une offre de cacao certifié"]),
   lesson:_("Targets, actions, money and assumptions: all four are needed for a reader to judge whether the plan is credible.","Objectifs, actions, financement et hypothèses : les quatre sont nécessaires pour juger de la crédibilité du plan.")}]},
 N(_("Scope 1 and 2 were 240,000 t in 2024. What is the 2032 target level at −42 %, in tonnes?","Les scopes 1 et 2 valaient 240 000 t en 2024. Quel est le niveau cible 2032 à −42 %, en tonnes ?"),139200,0,"t",_("240,000 × 0.58 = 139,200 t.","240 000 × 0,58 = 139 200 t.")),
 {k:"mcq",q:_("Which sentence weakens the transition plan most?","Quelle phrase affaiblit le plus le plan de transition ?"),
  o:_(["“We will become carbon neutral, with funding to be decided later”","“R$ 220 m is in the approved five-year budget”","“The plan assumes Brazil’s grid stays below 0.1 t CO₂/MWh”","“Progress against 2024 is reported each year”"],["« Nous deviendrons neutres en carbone, le financement sera décidé plus tard »","« 220 M R$ figurent au budget quinquennal approuvé »","« Le plan suppose un réseau brésilien sous 0,1 t CO₂/MWh »","« Les progrès face à 2024 sont publiés chaque année »"]),a:0,
  w:_("An unfunded commitment cannot be checked. The other three give a reader something to test.","Un engagement non financé est invérifiable. Les trois autres donnent au lecteur de quoi juger.")}
 ]},

{id:"issbm3l3",min:12,t:_("Climate resilience and scenario analysis","Résilience climatique et analyse de scénarios"),
 goals:_(["Explain the resilience assessment","Choose an approach commensurate with circumstances","Disclose inputs and conclusions"],["Expliquer l’évaluation de la résilience","Choisir une approche proportionnée à la situation","Publier hypothèses et conclusions"]),
 steps:[
 {k:"vis",v:"deck",h:_("How strong is the strategy?","Quelle solidité pour la stratégie ?"),slides:[
  {l:"big",kick:_("Resilience","Résilience"),big:_("S2 asks for an assessment of climate resilience using climate-related scenario analysis.","S2 exige une évaluation de la résilience climatique fondée sur l’analyse de scénarios."),sub:_("The approach must be commensurate with the entity’s circumstances: its exposure, and its skills, capabilities and resources.","L’approche doit être proportionnée à la situation de l’entité : son exposition, ses compétences, capacités et moyens.")},
  {l:"flow",h:_("What to disclose","Ce qu’il faut publier"),steps:[
   {h:_("Scenarios used","Scénarios utilisés"),p:_("Which, from whom, and whether one is aligned with the Paris Agreement.","Lesquels, de qui, et si l’un est aligné sur l’accord de Paris.")},
   {h:_("Key assumptions","Hypothèses clés"),p:_("Policy, prices, physical hazards, time horizons.","Politiques, prix, aléas physiques, horizons.")},
   {h:_("Results","Résultats"),p:_("Effects on strategy and business model.","Effets sur la stratégie et le modèle d’affaires.")},
   {h:_("Response","Réponse"),p:_("Ability to adjust, and the uncertainties.","Capacité à s’adapter, et les incertitudes.")}]}]},
 {k:"mcq",q:_("Alvorada has a small team and no in-house climate modelling. What is a commensurate approach?","Alvorada a une petite équipe et aucune modélisation climatique interne. Quelle approche est proportionnée ?"),
  o:_(["A simple analysis of two public scenarios, improved over time","No scenario analysis until a large model can be built","A full Monte Carlo model of every factory","Copying a peer’s results without adaptation"],["Une analyse simple de deux scénarios publics, améliorée ensuite","Aucune analyse avant de pouvoir bâtir un grand modèle","Un modèle Monte-Carlo complet de chaque usine","Copier les résultats d’un pair sans adaptation"]),a:0,
  w:_("Scenario analysis is required; its sophistication follows the entity’s circumstances, and is expected to grow.","L’analyse de scénarios est exigée ; sa complexité suit la situation de l’entité et doit progresser.")},
 N(_("Under a 2 °C-aligned scenario, a carbon price of R$ 400/t applies to Alvorada’s 139,200 t in 2032. What annual cost would that be, in R$ million? (One decimal.)","Dans un scénario aligné sur 2 °C, un prix du carbone de 400 R$/t s’applique aux 139 200 t d’Alvorada en 2032. Quel coût annuel, en M R$ ? (Une décimale.)"),55.7,0.1,_("R$ m","M R$"),_("139,200 × 400 = R$ 55.7 m: roughly a quarter of the five-year plan budget, every year. The plan reduces this exposure.","139 200 × 400 = 55,7 M R$ : environ un quart du budget quinquennal du plan, chaque année. Le plan réduit cette exposition."))
 ]}
],
quiz:[
 {q:_("Floods are an example of…","Les inondations sont un exemple de…"),o:_(["Acute physical risk","Transition risk","Chronic physical risk","Market opportunity"],["Risque physique aigu","Risque de transition","Risque physique chronique","Opportunité de marché"]),a:0,w:_("Event-driven.","Lié à un événement.")},
 {q:_("Quantitative financial effects may be omitted when…","Les effets financiers chiffrés peuvent être omis quand…"),o:_(["Measurement uncertainty is too high","The figure looks unfavourable","The CFO prefers to leave it out","Peers do not report the figure"],["L’incertitude de mesure est trop forte","Le chiffre déplaît","La directrice financière le préfère","Les pairs ne le publient pas"]),a:0,w:_("Then explain why and give qualitative information.","Alors expliquer pourquoi et donner une information qualitative.")},
 {q:_("S2 scenario analysis must be…","L’analyse de scénarios S2 doit être…"),o:_(["Commensurate with circumstances","A full Monte Carlo model","Done by the ISSB","Optional"],["Proportionnée à la situation","Un modèle Monte-Carlo complet","Réalisée par l’ISSB","Facultative"]),a:0,w:_("Proportionate, and improving.","Proportionnée, et en progrès.")},
 {q:_("A credible transition plan shows…","Un plan de transition crédible montre…"),o:_(["Actions, funding and assumptions","A carbon neutrality slogan","Offsets as the only lever","A logo and a tagline"],["Actions, financement et hypothèses","Un slogan de neutralité","Seulement des compensations","Un logo"]),a:0,w:_("Plus progress against earlier plans.","Plus les progrès face aux plans antérieurs.")}
]};

M[3]={id:"issbm4",t:_("IFRS S2: metrics and targets","IFRS S2 : indicateurs et objectifs"),
lessons:[
{id:"issbm4l1",min:12,t:_("Greenhouse gas emissions under S2","Les émissions de GES selon S2"),
 goals:_(["Report Scope 1, 2 and 3 as S2 requires","Give location-based Scope 2 and contract information","Explain the Scope 3 measurement approach"],["Publier les scopes 1, 2 et 3 comme l’exige S2","Donner le scope 2 localisation et l’information contractuelle","Expliquer l’approche de mesure du scope 3"]),
 steps:[
 {k:"vis",v:"deck",h:_("Gross, by scope, with the method","Brut, par scope, avec la méthode"),slides:[
  {l:"icons",h:_("What S2 requires","Ce que S2 exige"),items:[
   F("factory","Absolute gross emissions","Émissions brutes absolues","Scope 1, 2 and 3 in tCO₂e, measured with the GHG Protocol (2004), unless a relief applies.","Scopes 1, 2 et 3 en tCO₂e, selon le GHG Protocol (2004), sauf allègement."),
   F("chart","Scope 2","Scope 2","Location-based, plus information on contractual instruments.","Méthode localisation, plus l’information sur les instruments contractuels."),
   F("globe","Scope 3","Scope 3","Categories included and a measurement framework favouring direct, primary, verified data.","Catégories incluses et cadre de mesure privilégiant les données directes, primaires et vérifiées."),
   F("doc","Approach","Approche","Consolidation approach and the reasons for it.","Approche de consolidation et ses raisons.")]},
  {l:"bars",h:_("Alvorada, 2025 (tCO₂e)","Alvorada, 2025 (tCO₂e)"),rows:[
   {lab:_("Scope 1","Scope 1"),v:8,val:_("180,000","180 000")},
   {lab:_("Scope 2, location-based","Scope 2, localisation"),v:3,val:_("60,000","60 000")},
   {lab:_("Scope 3","Scope 3"),v:100,val:_("2,400,000","2 400 000")}],
   note:_("Scope 3 is 91 % of the total, mostly purchased agricultural goods (category 1), including land-use change.","Le scope 3 représente 91 % du total, surtout des achats agricoles (catégorie 1), y compris le changement d’usage des sols.")}]},
 N(_("What share of Alvorada’s total emissions is Scope 3, in percent? (One decimal.)","Quelle part des émissions totales d’Alvorada le scope 3 représente-t-il, en pourcentage ? (Une décimale.)"),90.9,0.1,"%",_("2,400,000 / 2,640,000 = 90.9 %.","2 400 000 / 2 640 000 = 90,9 %.")),
 {k:"mcq",q:_("Alvorada buys renewable energy certificates covering all its electricity. What does S2 require for Scope 2?","Alvorada achète des certificats renouvelables couvrant toute son électricité. Qu’exige S2 pour le scope 2 ?"),
  o:_(["Location-based Scope 2, plus contract details","Market-based Scope 2 only, which would be zero","No Scope 2, as certificates offset it","Scope 2 only if the grid is coal-heavy"],["Le scope 2 localisation, plus les contrats","Le seul scope 2 marché, qui serait nul","Aucun scope 2, les certificats le compensant","Le scope 2 seulement si le réseau est charbonné"]),a:0,
  w:_("S2 requires location-based figures so users can compare; contract information explains what the company bought.","S2 exige la méthode localisation pour comparer ; l’information contractuelle explique ce que l’entreprise a acheté.")}
 ]},

{id:"issbm4l2",min:12,t:_("The seven cross-industry metrics","Les sept indicateurs transversaux"),
 goals:_(["Name the seven categories","Compute exposure percentages","Report internal carbon prices and remuneration"],["Nommer les sept catégories","Calculer des pourcentages d’exposition","Publier prix interne du carbone et rémunération"]),
 steps:[
 {k:"vis",v:"deck",h:_("Metrics every company reports","Les indicateurs de toute entreprise"),slides:[
  {l:"icons",h:_("Cross-industry metric categories","Catégories d’indicateurs transversaux"),items:[
   F("factory","GHG emissions","Émissions de GES","Scopes 1, 2, 3.","Scopes 1, 2, 3."),
   F("alert","Transition risks","Risques de transition","Amount and % of assets or activities vulnerable.","Montant et % d’actifs ou d’activités vulnérables."),
   F("globe","Physical risks","Risques physiques","Amount and % vulnerable.","Montant et % vulnérables."),
   F("target","Opportunities","Opportunités","Amount and % aligned.","Montant et % alignés."),
   F("coin","Capital deployment","Déploiement du capital","Spending and investment on climate.","Dépenses et investissements climat."),
   F("scale","Internal carbon price","Prix interne du carbone","How used, and the price per tonne.","Usage et prix par tonne."),
   F("bank","Remuneration","Rémunération","% of executive pay linked to climate.","% de la rémunération des dirigeants liée au climat.")]}]},
 N(_("Factories worth R$ 1.6 bn of Alvorada’s R$ 5.0 bn of property, plant and equipment sit in high flood-risk zones. Percentage of assets vulnerable to physical risk?","Des usines valant 1,6 Md R$ sur 5,0 Md R$ d’immobilisations corporelles d’Alvorada sont en zone de fort risque d’inondation. Pourcentage d’actifs vulnérables au risque physique ?"),32,0,"%",_("1.6 / 5.0 = 32 %. S2 asks for the amount and the percentage.","1,6 / 5,0 = 32 %. S2 demande le montant et le pourcentage.")),
 N(_("The CEO’s variable pay is R$ 4.0 m, of which R$ 0.6 m depends on emission targets. What percentage is climate-linked?","La part variable du directeur général vaut 4,0 M R$, dont 0,6 M R$ liés aux objectifs d’émissions. Quel pourcentage est lié au climat ?"),15,0,"%",_("0.6 / 4.0 = 15 %. S2 asks the percentage of executive remuneration recognised in the period that is linked to climate considerations.","0,6 / 4,0 = 15 %. S2 demande le pourcentage de rémunération des dirigeants comptabilisée dans l’exercice et liée au climat.")),
 {k:"match",q:_("Match each Alvorada figure to its metric category.","Associez chaque chiffre d’Alvorada à sa catégorie d’indicateur."),
  pairs:_([["R$ 220 m planned for boilers and solar","Capital deployment"],["R$ 150 per tonne used to screen investments","Internal carbon price"],["Plant-based spreads, 18 % of revenue","Opportunities"],["Soy volumes at risk from EU rules","Transition risks"]],[["220 M R$ prévus pour chaudières et solaire","Déploiement du capital"],["150 R$ la tonne pour filtrer les investissements","Prix interne du carbone"],["Pâtes à tartiner végétales, 18 % du chiffre d’affaires","Opportunités"],["Volumes de soja exposés aux règles européennes","Risques de transition"]]),
  w:_("Each category gives investors a figure to compare across companies.","Chaque catégorie donne aux investisseurs un chiffre comparable d’une entreprise à l’autre.")}
 ]},

{id:"issbm4l3",min:12,t:_("Targets, industry metrics and the 2025 amendments","Objectifs, indicateurs sectoriels et amendements de 2025"),
 goals:_(["Describe how targets must be disclosed","Use the industry-based guidance","Summarise the December 2025 amendments"],["Décrire la publication des objectifs","Utiliser les guides sectoriels","Résumer les amendements de décembre 2025"]),
 steps:[
 {k:"vis",v:"deck",h:_("Targets with their small print","Les objectifs et leurs détails"),slides:[
  {l:"icons",h:_("For each climate target","Pour chaque objectif climat"),items:[
   F("target","What and how much","Quoi et combien","Metric, objective, gross or net, absolute or intensity.","Indicateur, but, brut ou net, absolu ou en intensité."),
   F("clock","When","Quand","Base year, milestones and period.","Année de référence, jalons et période."),
   F("check","Validation","Validation","Whether a third party validated it, such as the SBTi.","Si un tiers l’a validé, comme la SBTi."),
   F("leaf","Carbon credits","Crédits carbone","Planned use, type, and whether removal or avoidance.","Usage prévu, type, et s’il s’agit d’absorption ou d’évitement.")]},
  {l:"timeline",h:_("Amendments to IFRS S2, December 2025","Amendements d’IFRS S2, décembre 2025"),ev:[
   {d:"1",t:_("Scope 3 category 15 can be limited to financed emissions; derivatives and facilitated emissions can be excluded, with an explanation.","La catégorie 15 du scope 3 peut se limiter aux émissions financées ; dérivés et émissions facilitées peuvent être exclus, avec explication.")},
   {d:"2",t:_("Financed emissions need not be broken down using GICS.","Les émissions financées n’ont plus à être ventilées selon la GICS.")},
   {d:"3",t:_("Wider relief to use a jurisdiction’s required GHG method and global warming potentials.","Allègement étendu pour utiliser la méthode GES et les PRG imposés par une juridiction.")},
   {d:"2027",t:_("Effective from 1 January 2027, earlier application permitted.","En vigueur au 1er janvier 2027, application anticipée permise.")}]}]},
 {k:"mcq",q:_("Who benefits most from the category 15 amendment?","Qui profite le plus de l’amendement sur la catégorie 15 ?"),
  o:_(["Banks, asset managers and insurers","Food manufacturers like Alvorada","Airlines","Mining companies"],["Banques, gestionnaires d’actifs et assureurs","Les fabricants alimentaires comme Alvorada","Les compagnies aériennes","Les sociétés minières"]),a:0,
  w:_("Category 15 covers investments, so financial institutions carry most of it.","La catégorie 15 couvre les investissements : les institutions financières en portent l’essentiel.")},
 {k:"spot",q:_("Tap the target disclosures that are incomplete under S2.","Touchez les objectifs dont la publication est incomplète selon S2."),
  sents:_(["Scope 1 and 2: −42 % absolute by 2032 against 2024, validated by the SBTi.","Net zero by 2050.","Deforestation-free soy and cocoa by 2027, verified by satellite monitoring of every farm.","Carbon neutral operations by 2028 using offsets."],["Scopes 1 et 2 : −42 % en absolu d’ici 2032 face à 2024, validé par la SBTi.","Zéro net en 2050.","Soja et cacao sans déforestation d’ici 2027, vérifiés par suivi satellite de chaque exploitation.","Opérations neutres en carbone en 2028 grâce à la compensation."]),a:[1,3],
  w:_("The net-zero target lacks scope, base year and the role of credits; the neutrality target lacks the type, quantity and quality of credits.","L’objectif zéro net n’a ni périmètre, ni année de référence, ni rôle des crédits ; l’objectif de neutralité n’indique ni type, ni volume, ni qualité des crédits.")}
 ]}
],
quiz:[
 {q:_("S2 requires Scope 2 using…","S2 exige le scope 2 selon…"),o:_(["The location-based method","The market-based method only","No method","Certificates only"],["La méthode localisation","La seule méthode marché","Aucune méthode","Les seuls certificats"]),a:0,w:_("Plus contract information.","Plus l’information contractuelle.")},
 {q:_("Which is a cross-industry metric category?","Laquelle est une catégorie transversale ?"),o:_(["Internal carbon price","Customer satisfaction","Brand value","Board diversity"],["Prix interne du carbone","Satisfaction client","Valeur de marque","Diversité du conseil"]),a:0,w:_("One of seven.","Une des sept.")},
 {q:_("The December 2025 amendments apply from…","Les amendements de décembre 2025 s’appliquent à partir du…"),o:_(["1 January 2027","1 January 2024","1 January 2030","Immediately"],["1er janvier 2027","1er janvier 2024","1er janvier 2030","Immédiatement"]),a:0,w:_("Earlier application permitted.","Application anticipée permise.")},
 {q:_("A target disclosure must state whether carbon credits are…","Un objectif doit préciser si les crédits carbone sont…"),o:_(["Removals or avoidance","Green or blue","Cheap or dear","Local or foreign"],["Absorption ou évitement","Verts ou bleus","Bon marché ou chers","Locaux ou étrangers"]),a:0,w:_("And their planned use.","Et leur usage prévu.")}
]};

M[4]={id:"issbm5",t:_("Applying the standards in practice","Appliquer les normes en pratique"),
lessons:[
{id:"issbm5l1",min:12,t:_("Alvorada’s materiality process, step by step","Le processus de matérialité d’Alvorada, pas à pas"),
 goals:_(["Run an investor-focused materiality process","Document judgements for the auditor","Reassess at each reporting date"],["Mener un processus de matérialité centré investisseurs","Documenter les jugements pour l’auditeur","Réévaluer à chaque clôture"]),
 steps:[
 {k:"vis",v:"deck",h:_("A process someone else can follow","Un processus qu’un tiers peut suivre"),slides:[
  {l:"flow",h:_("Five steps","Cinq étapes"),steps:[
   {h:_("Map the value chain","Cartographier la chaîne"),p:_("Farms, mills, factories, retailers, consumers.","Exploitations, moulins, usines, distributeurs, consommateurs.")},
   {h:_("List risks and opportunities","Lister risques et opportunités"),p:_("From SASB, peers, the risk register and investors.","Depuis SASB, les pairs, le registre des risques et les investisseurs.")},
   {h:_("Assess effects","Évaluer les effets"),p:_("Size and likelihood, over each horizon.","Ampleur et probabilité, à chaque horizon.")},
   {h:_("Decide the information","Décider l’information"),p:_("What users need, for each material item.","Ce dont les utilisateurs ont besoin, pour chaque élément matériel.")},
   {h:_("Record and review","Tracer et revoir"),p:_("Board sign-off; reassess each year.","Validation du conseil ; réévaluation annuelle.")}]},
  {l:"dialog",scene:_("Review with the audit committee","Revue avec le comité d’audit"),lines:[
   say(HEL,"Why is packaging material but plastic waste in Brazil is not?","Pourquoi l’emballage est-il matériel, mais pas les déchets plastiques au Brésil ?"),
   say(RAF,"Packaging rules in Portugal raise our costs by about R$ 30 m a year. Plastic waste is a real impact in Brazil, but no rule or customer makes it affect our cash flows yet.","Les règles d’emballage au Portugal augmentent nos coûts d’environ 30 M R$ par an. Les déchets plastiques sont un vrai impact au Brésil, mais aucune règle ni aucun client n’en font encore un enjeu de trésorerie."),
   you("Then we record that judgement and the trigger that would change it, such as a Brazilian extended producer responsibility law.","Alors nous consignons ce jugement et le déclencheur qui le changerait, comme une loi brésilienne de responsabilité élargie du producteur.")]}]},
 {k:"mcq",q:_("What should Alvorada keep on file for its materiality judgements?","Que doit conserver Alvorada pour ses jugements de matérialité ?"),
  o:_(["Sources, thresholds, reasoning, approvals and triggers for review","Only the final list of topics","Nothing, as materiality is a matter of opinion","The investors’ names and phone numbers"],["Sources, seuils, raisonnements et validations","La seule liste finale des sujets","Rien, la matérialité étant une opinion","Les noms et téléphones des investisseurs"]),a:0,
  w:_("Assurers test the process. A judgement without a trail cannot be assured.","Les auditeurs testent le processus. Un jugement sans trace ne peut pas être assuré.")}
 ]},

{id:"issbm5l2",min:12,t:_("Assurance and adoption around the world","Assurance et adoption dans le monde"),
 goals:_(["Describe limited assurance under ISSA 5000","Name the adoption approaches","Explain what “ISSB passporting” means"],["Décrire l’assurance limitée selon ISSA 5000","Nommer les approches d’adoption","Expliquer le « passeport ISSB »"]),
 steps:[
 {k:"vis",v:"deck",h:_("The standard is global; the rules are local","La norme est mondiale ; les règles sont locales"),slides:[
  {l:"icons",h:_("How jurisdictions use the standards","Comment les juridictions utilisent les normes"),items:[
   F("check","Full adoption","Adoption complète","S1 and S2 as issued, possibly with transition reliefs.","S1 et S2 telles que publiées, avec éventuels allègements."),
   F("leaf","Climate first","Le climat d’abord","S2 with S1 applied to climate only, for now.","S2, avec S1 appliquée au seul climat, pour l’instant."),
   F("doc","Partial or adapted","Partielle ou adaptée","Local standards built on the ISSB baseline.","Des normes locales bâties sur la base ISSB."),
   F("globe","Passporting","Passeport","Some jurisdictions accept ISSB-based reports from foreign issuers.","Certaines juridictions acceptent les rapports ISSB d’émetteurs étrangers.")]},
  {l:"compare",neutral:true,h:_("Assurance is a separate decision","L’assurance est une décision distincte"),
   left:{h:_("What the ISSB says","Ce que dit l’ISSB"),items:_(["Nothing: it sets disclosure, not assurance","Disclosures are designed to be assurable"],["Rien : elle fixe la publication, pas l’assurance","Les informations sont conçues pour être assurables"])},
   right:{h:_("What regulators decide","Ce que décident les régulateurs"),items:_(["Whether assurance is required, from when, and at which level","ISSA 5000 is the common standard for assurers"],["Si l’assurance est requise, à partir de quand, et à quel niveau","ISSA 5000 est la norme commune des auditeurs"])}}]},
 {k:"mcq",q:_("Alvorada opted in under the amended Brazilian rule. What has it committed to?","Alvorada s’est engagée selon la règle brésilienne modifiée. À quoi s’est-elle engagée ?"),
  o:_(["Reporting on these standards for three years","Nothing: it can stop after one report","Reasonable assurance from year one","Reporting under the ESRS instead"],["Publier selon les normes CBPS/ISSB au moins trois ans","Rien : elle peut arrêter après un rapport","Une assurance raisonnable dès l’an 1","Publier selon les ESRS à la place"]),a:0,
  w:_("Since May 2026 Brazilian reporting is voluntary, but a company that starts must keep going for a minimum of three years.","Depuis mai 2026, le reporting brésilien est volontaire, mais une entreprise qui commence doit continuer au moins trois ans.")},
 {k:"sort",q:_("Set by the ISSB or by each jurisdiction?","Fixé par l’ISSB ou par chaque juridiction ?"),cats:_(["ISSB","Jurisdiction"],["ISSB","Juridiction"]),
  items:[[_("The definition of material information","La définition de l’information matérielle"),0],[_("Whether assurance is mandatory","Le caractère obligatoire de l’assurance"),1],[_("Which companies must report, and from when","Quelles entreprises doivent publier, et dès quand"),1],[_("The seven cross-industry metric categories","Les sept catégories transversales"),0]],
  w:_("The ISSB writes the content; jurisdictions decide scope, timing and assurance.","L’ISSB écrit le contenu ; les juridictions décident du périmètre, du calendrier et de l’assurance.")}
 ]}
],
quiz:[
 {q:_("Does the ISSB require assurance?","L’ISSB exige-t-elle une assurance ?"),o:_(["No, jurisdictions decide","Yes, reasonable assurance","Yes, limited assurance","Only for Scope 3"],["Non, les juridictions décident","Oui, raisonnable","Oui, limitée","Seulement pour le scope 3"]),a:0,w:_("It sets disclosure only.","Elle ne fixe que la publication.")},
 {q:_("The common assurance standard for sustainability is…","La norme d’assurance commune pour la durabilité est…"),o:_(["ISSA 5000","IFRS 9","ISO 14064-1","GRI 1"],["ISSA 5000","IFRS 9","ISO 14064-1","GRI 1"]),a:0,w:_("Issued by the IAASB.","Publiée par l’IAASB.")},
 {q:_("A materiality judgement should come with…","Un jugement de matérialité doit s’accompagner…"),o:_(["A documented trail","A press release","A customer survey only","Nothing"],["D’une trace documentée","D’un communiqué","D’une simple enquête client","De rien"]),a:0,w:_("So it can be assured.","Pour pouvoir être assuré.")},
 {q:_("A “climate first” jurisdiction applies…","Une juridiction « climat d’abord » applique…"),o:_(["S2, with S1 for climate","S1 only","Neither standard","GRI instead"],["S2, avec S1 pour le climat","S1 seule, sans S2","Aucune des deux normes","Les normes GRI à la place"]),a:0,w:_("Often as a step to full adoption.","Souvent avant l’adoption complète.")}
]};

M[5]={id:"issbm6",t:_("Review and exam preparation","Révision et préparation à l’examen"),
lessons:[
{id:"issbm6l1",min:15,t:_("Reviewing a draft ISSB report","Relire un projet de rapport ISSB"),
 goals:_(["Test a draft against S1 and S2","Prioritise the fixes","Brief the audit committee"],["Confronter un projet à S1 et S2","Hiérarchiser les corrections","Préparer le comité d’audit"]),
 steps:[
 {k:"vis",v:"deck",h:_("Six questions to ask any draft","Six questions à poser à tout projet"),slides:[
  {l:"icons",h:_("The reviewer’s checklist","La grille du relecteur"),items:[
   F("doc","Entity and period","Entité et période","Same as the financial statements?","Les mêmes que les états financiers ?"),
   F("search","Materiality","Matérialité","Were SASB topics considered, and judgements recorded?","Les sujets SASB examinés et les jugements tracés ?"),
   F("recycle","Connections","Liens","Are assumptions consistent with the accounts?","Hypothèses cohérentes avec les comptes ?"),
   F("chart","Metrics","Indicateurs","All seven categories, Scope 2 location-based, Scope 3 approach?","Les sept catégories, scope 2 localisation, approche du scope 3 ?"),
   F("target","Targets","Objectifs","Base year, scope, validation, carbon credits?","Année de référence, périmètre, validation, crédits ?"),
   F("check","Compliance claim","Déclaration","Explicit, unreserved, true?","Explicite, sans réserve, exacte ?")]}]},
 {k:"spot",q:_("Tap the sentences in this draft that the audit committee must send back.","Touchez les phrases de ce projet que le comité d’audit doit renvoyer."),
  sents:_(["The report covers the same group and year as the consolidated financial statements.","Scope 2 is reported as zero because all electricity is covered by certificates.","SASB Processed Foods topics were reviewed; water and ingredient sourcing were judged material.","Our climate scenarios assume coffee prices that differ from the financial statements, without explanation.","32 % of property, plant and equipment is in high flood-risk zones."],["Le rapport couvre le même groupe et le même exercice que les comptes consolidés.","Le scope 2 est déclaré nul car toute l’électricité est couverte par des certificats.","Les sujets SASB Aliments transformés ont été examinés ; l’eau et l’approvisionnement en ingrédients jugés matériels.","Nos scénarios supposent des prix du café différents des états financiers, sans explication.","32 % des immobilisations corporelles sont en zone de fort risque d’inondation."]),a:[1,3],
  w:_("S2 requires location-based Scope 2, and unexplained inconsistencies with the accounts break the connected-information requirement.","S2 exige le scope 2 localisation, et des incohérences inexpliquées avec les comptes enfreignent l’exigence d’information connectée.")}
 ]},

{id:"issbm6l2",min:20,t:_("Problem set: the numbers behind S2","Série d’exercices : les chiffres derrière S2"),
 goals:_(["Compute exposure, pay and emission figures","Work without step-by-step prompts","Check results for sense"],["Calculer exposition, rémunération et émissions","Travailler sans guidage pas à pas","Vérifier la cohérence des résultats"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:_("Formulas for this set","Formules de cette série"),items:[
  F("chart","Share","Part","part ÷ total × 100","partie ÷ total × 100"),
  F("target","Target level","Niveau cible","base × (1 − reduction)","référence × (1 − réduction)"),
  F("coin","Carbon cost","Coût carbone","tonnes × price","tonnes × prix")]}]},
 N(_("Problem 1. R$ 450 m of Alvorada’s R$ 7.5 bn revenue comes from products with EU deforestation exposure. Percentage of revenue vulnerable to that transition risk?","Problème 1. 450 M R$ des 7,5 Md R$ de chiffre d’affaires d’Alvorada viennent de produits exposés aux règles européennes sur la déforestation. Pourcentage du chiffre d’affaires vulnérable à ce risque ?"),6,0,"%",_("450 / 7,500 = 6 %.","450 / 7 500 = 6 %.")),
 N(_("Problem 2. Scope 1 and 2 must fall from 240,000 t to 139,200 t over 8 years. Average reduction per year, in tonnes?","Problème 2. Les scopes 1 et 2 doivent passer de 240 000 t à 139 200 t en 8 ans. Réduction moyenne par an, en tonnes ?"),12600,0,"t",_("100,800 / 8 = 12,600 t a year.","100 800 / 8 = 12 600 t par an.")),
 N(_("Problem 3. An internal carbon price of R$ 150/t applied to 240,000 t gives what shadow cost, in R$ million?","Problème 3. Un prix interne du carbone de 150 R$/t appliqué à 240 000 t donne quel coût fictif, en M R$ ?"),36,0,_("R$ m","M R$"),_("240,000 × 150 = R$ 36 m.","240 000 × 150 = 36 M R$.")),
 N(_("Problem 4. Scope 3 category 1 is 2.1 Mt of Alvorada’s 2.4 Mt Scope 3. Share, in percent? (One decimal.)","Problème 4. La catégorie 1 du scope 3 vaut 2,1 Mt sur 2,4 Mt. Part, en pourcentage ? (Une décimale.)"),87.5,0.1,"%",_("2.1 / 2.4 = 87.5 %.","2,1 / 2,4 = 87,5 %.")),
 N(_("Problem 5. Climate-linked variable pay is R$ 0.9 m of R$ 7.5 m for the executive team. Percentage?","Problème 5. La rémunération variable liée au climat vaut 0,9 M R$ sur 7,5 M R$ pour la direction. Pourcentage ?"),12,0,"%",_("0.9 / 7.5 = 12 %.","0,9 / 7,5 = 12 %."))
 ]}
],
quiz:[
 {q:_("Scope 2 reported as zero because of certificates is…","Un scope 2 déclaré nul grâce aux certificats est…"),o:_(["Not compliant with S2","Best practice today","Required by S2","Neutral for users"],["Non conforme à S2","La meilleure pratique","Exigé par S2","Neutre pour le lecteur"]),a:0,w:_("Location-based is required.","La méthode localisation est exigée.")},
 {q:_("Unexplained differences in assumptions with the accounts break…","Des hypothèses incohérentes et inexpliquées avec les comptes enfreignent…"),o:_(["Connected information","The materiality test","Board governance","The SBTi criteria"],["L’information connectée","Le critère de matérialité","La gouvernance du conseil","Les critères de la SBTi"]),a:0,w:_("A general requirement of S1.","Une exigence générale de S1.")},
 {q:_("240,000 t at an internal price of R$ 150/t is…","240 000 t à un prix interne de 150 R$/t font…"),o:_(["R$ 36 m","R$ 3.6 m","R$ 360 m","R$ 1.6 m"],["36 M R$","3,6 M R$","360 M R$","1,6 M R$"]),a:0,w:_("Tonnes × price.","Tonnes × prix.")},
 {q:_("Before signing off, a reviewer checks the compliance claim is…","Avant validation, le relecteur vérifie que la déclaration est…"),o:_(["Explicit, unreserved and true","Short and easy to read","Qualified where needed","Signed by the ISSB"],["Explicite, sans réserve et exacte","Courte et facile à lire","Assortie de réserves","Signée par l’ISSB"]),a:0,w:_("Partial claims are not allowed.","Les déclarations partielles sont interdites.")}
]};

const EX=[
 {q:_("When were IFRS S1 and S2 issued?","Quand IFRS S1 et S2 ont-elles été publiées ?"),o:_(["June 2023","June 2021","January 2024","December 2025"],["Juin 2023","Juin 2021","Janvier 2024","Décembre 2025"]),a:0,w:_("Effective from 1 January 2024.","En vigueur au 1er janvier 2024.")},
 {q:_("Which organisation endorsed the ISSB Standards for capital markets in July 2023?","Quelle organisation a approuvé les normes ISSB pour les marchés en juillet 2023 ?"),o:_(["IOSCO","IAASB","EFRAG","SBTi"],["L’OICV","L’IAASB","L’EFRAG","La SBTi"]),a:0,w:_("International Organization of Securities Commissions.","Organisation internationale des commissions de valeurs.")},
 {q:_("Under IFRS S1, information is material if it could reasonably be expected to influence…","Selon IFRS S1, une information est matérielle si elle pourrait raisonnablement influencer…"),o:_(["Primary users’ decisions","All stakeholders’ opinions","The auditor’s fee","Media coverage"],["Les décisions des principaux utilisateurs","L’avis de toutes les parties prenantes","Les honoraires de l’auditeur","La couverture médiatique"]),a:0,w:_("Investors, lenders and other creditors.","Investisseurs, prêteurs et autres créanciers.")},
 {q:_("IFRS S1 requires an entity to refer to and consider…","IFRS S1 exige de consulter et d’examiner…"),o:_(["SASB disclosure topics","GRI Topic Standards","ESRS datapoints","CDP scores"],["Les sujets SASB","Les normes thématiques GRI","Les données ESRS","Les notes CDP"]),a:0,w:_("Others may be considered.","Les autres peuvent l’être.")},
 {q:_("Which source may an entity consider but is not required to?","Quelle source une entité peut-elle examiner sans y être tenue ?"),o:_(["The GRI Standards","SASB topics","IFRS S2 industry guidance","None of them"],["Les normes GRI","Les sujets SASB","Les guides sectoriels S2","Aucune"]),a:0,w:_("If they help meet investors’ needs.","S’ils aident à répondre aux investisseurs.")},
 {q:_("The four core content areas are…","Les quatre piliers sont…"),o:_(["Governance, strategy, risk, metrics","People, planet, profit, purpose","Scopes 1, 2, 3 and removals","Plan, do, check and act"],["Gouvernance, stratégie, risques, indicateurs","Personnes, planète, profit, raison d’être","Scopes 1, 2, 3 et absorptions","Planifier, faire, vérifier, agir"]),a:0,w:_("From the TCFD.","Issus de la TCFD.")},
 {q:_("Sustainability-related financial disclosures must normally be published…","Les informations financières liées à la durabilité doivent normalement paraître…"),o:_(["With the financial statements","Six months after the accounts","Only on request from investors","Every two years at most"],["Avec les états financiers","Six mois après les comptes","Sur demande des investisseurs","Tous les deux ans au plus"]),a:0,w:_("A first-year relief allows later.","Un allègement de première année permet plus tard.")},
 {q:_("Which first-year relief does NOT exist?","Quel allègement de première année n’existe PAS ?"),o:_(["Omitting governance disclosures","Reporting climate only","No comparatives","Omitting Scope 3"],["Omettre la gouvernance","Ne publier que le climat","Pas de comparatifs","Omettre le scope 3"]),a:0,w:_("Governance stays required.","La gouvernance reste exigée.")},
 {q:_("A company applied S2 but not all of S1. It may state compliance with…","Une entreprise a appliqué S2 mais pas toute S1. Elle peut se déclarer conforme à…"),o:_(["Neither standard","S2 only","Both, with a footnote","The ISSB baseline"],["Aucune norme","S2 seule","Les deux, avec une note","La base ISSB"]),a:0,w:_("S2 applies through S1; claims are unreserved.","S2 s’applique via S1 ; les déclarations sont sans réserve.")},
 {q:_("“Reasonable and supportable information without undue cost or effort” applies to…","« Information raisonnable et justifiable sans coût ni effort excessif » s’applique à…"),o:_(["Certain judgements and estimates","Omitting material topics","Skipping governance","Late publication"],["Certains jugements et estimations","L’omission de sujets matériels","L’absence de gouvernance","La publication tardive"]),a:0,w:_("Proportionality, not exemption.","Proportionnalité, pas exemption.")},
 {q:_("A chronic physical risk is…","Un risque physique chronique est…"),o:_(["Shifting rainfall patterns","A single severe flood","A new carbon tax","A climate lawsuit"],["Des régimes de pluie qui changent","Une grave inondation isolée","Une nouvelle taxe carbone","Un procès climatique"]),a:0,w:_("Long-term shifts.","Des évolutions de long terme.")},
 {q:_("Quantitative financial effects can be replaced by qualitative information when…","Les effets financiers chiffrés peuvent être remplacés par du qualitatif quand…"),o:_(["Effects cannot be separately identified","The figure looks unfavourable","The finance team is too busy","Peers leave the figure out"],["Les effets ne sont pas isolables","Le chiffre est défavorable","La direction financière est occupée","Les pairs font de même"]),a:0,w:_("Or measurement uncertainty is too high.","Ou l’incertitude de mesure est trop forte.")},
 {q:_("S2 scenario analysis must be…","L’analyse de scénarios S2 doit être…"),o:_(["Commensurate with its circumstances","Identical for all companies","Carried out only by banks","Optional in every case"],["Proportionnée à sa situation","Identique pour toutes","Réservée aux banques","Facultative dans tous les cas"]),a:0,w:_("Exposure and resources.","Exposition et moyens.")},
 {q:_("A transition plan disclosure should include…","Un plan de transition publié doit inclure…"),o:_(["Key assumptions and funding","Only the target year","A short campaign slogan","Comparisons with peers"],["Hypothèses clés et financement","La seule année cible","Un slogan","Des comparaisons avec les pairs"]),a:0,w:_("And progress on earlier plans.","Et les progrès des plans antérieurs.")},
 {q:_("Scope 1 and 2 of 240,000 t with a −42 % target gives a target level of…","Scopes 1 et 2 de 240 000 t avec un objectif de −42 % donnent un niveau de…"),o:_(["139,200 t","100,800 t","198,000 t","42,000 t"],["139 200 t","100 800 t","198 000 t","42 000 t"]),a:0,w:_("240,000 × 0.58.","240 000 × 0,58.")},
 {q:_("Which GHG framework does S2 require by default?","Quel cadre GES S2 exige-t-elle par défaut ?"),o:_(["The GHG Protocol (2004)","The ISO 9001 standard","The PAS 2050 method","The EU ETS rules"],["Le GHG Protocol (2004)","La norme ISO 9001","La méthode PAS 2050","Les règles du SEQE-UE"]),a:0,w:_("Unless a jurisdictional or transition relief applies.","Sauf allègement juridictionnel ou de transition.")},
 {q:_("For Scope 2, S2 requires…","Pour le scope 2, S2 exige…"),o:_(["Location-based figures plus contract information","Market-based only","Nothing if certificates are bought","Scope 2 netted into Scope 1"],["La localisation, plus les contrats","La seule méthode marché","Rien en cas de certificats","Le scope 2 fondu dans le scope 1"]),a:0,w:_("For comparability.","Pour la comparabilité.")},
 {q:_("Scope 3 of 2.4 Mt in a total of 2.64 Mt is about…","Un scope 3 de 2,4 Mt sur un total de 2,64 Mt représente environ…"),o:_(["91 %","24 %","64 %","100 %"],["91 %","24 %","64 %","100 %"]),a:0,w:_("2.4 / 2.64.","2,4 / 2,64.")},
 {q:_("How many cross-industry metric categories does S2 set?","Combien de catégories transversales S2 fixe-t-elle ?"),o:_(["Seven","Four","Fifteen","Three"],["Sept","Quatre","Quinze","Trois"]),a:0,w:_("GHG, transition, physical, opportunities, capital, carbon price, remuneration.","GES, transition, physique, opportunités, capital, prix du carbone, rémunération.")},
 {q:_("R$ 1.6 bn of R$ 5.0 bn of assets in flood zones is what percentage?","1,6 Md R$ sur 5,0 Md R$ d’actifs en zone inondable font quel pourcentage ?"),o:_(["32 %","16 %","50 %","3.1 %"],["32 %","16 %","50 %","3,1 %"]),a:0,w:_("1.6 / 5.0.","1,6 / 5,0.")},
 {q:_("For remuneration, S2 asks for…","Pour la rémunération, S2 demande…"),o:_(["The climate-linked % of executive pay","The CEO’s total salary package","The average pay of all staff","The dates of bonus payments"],["Le % de rémunération des dirigeants lié au climat","Le salaire total du directeur général","Le salaire moyen","Les dates des primes"]),a:0,w:_("Recognised in the period.","Comptabilisée dans l’exercice.")},
 {q:_("A target disclosure under S2 must say whether it was…","Un objectif publié selon S2 doit indiquer s’il a été…"),o:_(["Validated by a third party","Approved by the ISSB","Printed in colour","Shared with suppliers"],["Validé par un tiers","Approuvé par l’ISSB","Imprimé en couleur","Partagé avec les fournisseurs"]),a:0,w:_("Such as the SBTi.","Comme la SBTi.")},
 {q:_("The December 2025 amendments let entities limit category 15 to…","Les amendements de décembre 2025 permettent de limiter la catégorie 15 à…"),o:_(["Financed emissions","Scope 1","Travel","Purchased goods"],["Aux émissions financées","Au scope 1","Aux déplacements","Aux achats"]),a:0,w:_("Mainly relevant to financial institutions.","Concerne surtout les institutions financières.")},
 {q:_("The amendments also removed the requirement to use…","Les amendements ont aussi supprimé l’obligation d’utiliser…"),o:_(["GICS for financed emissions","The GHG Protocol entirely","Scope 2","Scenario analysis"],["La GICS pour les émissions financées","Tout le GHG Protocol","La publication du scope 2","L’analyse de scénarios"]),a:0,w:_("Other classifications may be used.","D’autres classifications sont permises.")},
 {q:_("Does the ISSB set assurance requirements?","L’ISSB fixe-t-elle des exigences d’assurance ?"),o:_(["No, jurisdictions do","Yes, reasonable assurance","Yes, limited assurance","Only for Scope 3"],["Non, ce sont les juridictions","Oui, raisonnable","Oui, limitée","Seulement le scope 3"]),a:0,w:_("ISSA 5000 is used by assurers.","Les auditeurs utilisent ISSA 5000.")},
 {q:_("Since May 2026, ISSB-based reporting in Brazil is…","Depuis mai 2026, le reporting ISSB au Brésil est…"),o:_(["Voluntary, with a three-year minimum once adopted","Mandatory for all listed companies","Banned","Required only for banks"],["Volontaire, avec un minimum de trois ans une fois adopté","Obligatoire pour toutes les sociétés cotées","Interdit","Exigé des seules banques"]),a:0,w:_("Resolution CVM 244.","Résolution CVM 244.")},
 {q:_("Which adoption approach starts with S2 only?","Quelle approche d’adoption commence par S2 seule ?"),o:_(["Climate first","Full adoption","Passporting","Partial incorporation"],["Le climat d’abord","L’adoption complète","Le passeport","L’intégration partielle"]),a:0,w:_("With S1 applied to climate.","Avec S1 appliquée au climat.")},
 {q:_("Why record the trigger that would make a non-material topic material?","Pourquoi consigner le déclencheur qui rendrait matériel un sujet non matériel ?"),o:_(["To reassess it when facts change","Because the ISSB publishes it","To avoid any future reporting","For use in marketing"],["Pour le réévaluer si les faits changent","Parce que l’ISSB le publie","Pour éviter tout futur reporting","Pour s’en servir en marketing"]),a:0,w:_("Materiality is reassessed at each reporting date.","La matérialité est réévaluée à chaque clôture.")},
 {q:_("An internal carbon price of R$ 150/t on 240,000 t gives a shadow cost of…","Un prix interne de 150 R$/t sur 240 000 t donne un coût fictif de…"),o:_(["R$ 36 m","R$ 3.6 m","R$ 360 m","R$ 1.5 m"],["36 M R$","3,6 M R$","360 M R$","1,5 M R$"]),a:0,w:_("Tonnes × price.","Tonnes × prix.")},
 {q:_("Which draft sentence breaks S2?","Quelle phrase d’un projet enfreint S2 ?"),o:_(["“Scope 2 is zero thanks to certificates”","“The report covers the consolidated group”","“SASB topics were considered”","“32 % of assets are in flood zones”"],["« Le scope 2 est nul grâce aux certificats »","« Le rapport couvre le groupe consolidé »","« Les sujets SASB ont été examinés »","« 32 % des actifs sont en zone inondable »"]),a:0,w:_("Location-based Scope 2 is required.","Le scope 2 localisation est exigé.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.issb={id:"issb",label:_("REPORTING STANDARDS · ISSB","NORMES DE REPORTING · ISSB"),
 t:_("IFRS S1 and S2 in Practice (ISSB)","IFRS S1 et S2 en pratique (ISSB)"),
 d:_("The ISSB Standards from the inside: investor-focused materiality, the four core content areas, transition reliefs, climate risks and their financial effects, transition plans, scenario analysis, the seven cross-industry metrics, the December 2025 amendments, assurance and adoption around the world. Applied to a food manufacturer preparing its first report.","Les normes de l’ISSB de l’intérieur : matérialité centrée investisseurs, quatre piliers, allègements de transition, risques climatiques et effets financiers, plans de transition, analyse de scénarios, sept indicateurs transversaux, amendements de décembre 2025, assurance et adoption dans le monde. Appliqué à un industriel de l’alimentaire qui prépare son premier rapport."),
 case:{icon:"☕",name:"Alvorada Foods",h:_("A first ISSB report, by choice","Un premier rapport ISSB, par choix"),p:_("A São Paulo-listed maker of biscuits, coffee and plant-based spreads, with soy, cocoa, coffee and palm oil supply chains. Investors and European customers want ISSB-based reporting; Brazilian rules now leave it voluntary. You lead the first report.","Un fabricant coté à São Paulo de biscuits, café et pâtes à tartiner végétales, aux chaînes d’approvisionnement en soja, cacao, café et huile de palme. Investisseurs et clients européens veulent un reporting ISSB ; les règles brésiliennes le laissent désormais volontaire. Vous pilotez le premier rapport.")},
 certDisc:_("Independent training by Ankaa Partners. Not affiliated with or endorsed by the IFRS Foundation or the ISSB, and not part of the ISSB Training Partner Programme.","Formation indépendante d’Ankaa Partners. Sans lien avec la Fondation IFRS ou l’ISSB, ni approuvée par elles, et hors du programme de partenaires de formation de l’ISSB."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).issb=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("issb");
})();
