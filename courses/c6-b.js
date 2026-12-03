/* Course 6 — Modules 3–5 */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C6M = window.C6M || [];

M[2] = {id:"c6m3", t:_("Goals, targets and KPIs","Objectifs, cibles et indicateurs"),
lessons:[
{id:"c6m3l1",min:10,t:_("Setting goals and baselines","Fixer les objectifs et les années de référence"),
 goals:_(["Build a three-level goal structure","Avoid the three baseline traps","Calibrate ambition with outside references"],["Construire une structure d’objectifs à trois niveaux","Éviter les trois pièges de l’année de référence","Calibrer l’ambition avec des références externes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Vision, goals, targets","Vision, objectifs, cibles"),
  slides:[
  {l:"flow",h:_("Three levels","Trois niveaux"),steps:[
    {h:_("Vision, about 10 years","Vision, environ 10 ans"),p:_("What Merova wants to become. Not measurable on its own.","Ce que Merova veut devenir. Non mesurable en soi.")},
    {h:_("Strategic goals, 3 to 5 years","Objectifs stratégiques, 3 à 5 ans"),p:_("Measurable outcomes the company can be held to, each linked to a material topic.","Des résultats mesurables qu’on peut opposer à l’entreprise, chacun lié à un sujet matériel.")},
    {h:_("Operational targets, 1 to 3 years","Cibles opérationnelles, 1 à 3 ans"),p:_("The actions and milestones that deliver the goals.","Les actions et jalons qui réalisent les objectifs.")}]},
  {l:"icons",h:_("Three baseline traps","Trois pièges de l’année de référence"),items:[
    {ic:"x",h:_("No baseline","Pas de référence"),p:_("“Cut emissions by 30%”, from when? If the base year and value are not published, the claim cannot be checked.","« Réduire les émissions de 30 % », depuis quand ? Sans année et valeur de référence publiées, l’affirmation est invérifiable.")},
    {ic:"search",h:_("A convenient base year","Une année de référence commode"),p:_("Choosing an unusually bad year makes later progress look larger.","Choisir une année exceptionnellement mauvaise fait paraître les progrès plus grands.")},
    {ic:"chart",h:_("Intensity hiding growth","L’intensité qui cache la croissance"),p:_("Emissions per euro of revenue fall while total emissions rise.","Les émissions par euro de chiffre d’affaires baissent pendant que le total augmente.")}]},
  {l:"bars",h:_("Three levels of ambition","Trois niveaux d’ambition"),rows:[
    {lab:_("Regulatory compliance","Conformité réglementaire"),v:33,val:_("Meets the law; signals a defensive stance","Respecte la loi ; signale une posture défensive")},
    {lab:_("Sector average","Moyenne du secteur"),v:66,val:_("Matches peers; satisfies mainstream investors","S’aligne sur les pairs ; satisfait les investisseurs généralistes")},
    {lab:_("Best in class","Meilleur de sa catégorie"),v:100,val:_("Leads on key metrics; needs real delivery capacity","Mène sur les indicateurs clés ; exige une vraie capacité d’exécution")}],
   note:_("External references help place a target: SBTi for climate, living-wage benchmarks for pay, ILO conventions for labour. The SDGs help explain why a goal matters, but they are not a target-setting method.","Des références externes aident à situer un objectif : SBTi pour le climat, salaires vitaux pour la rémunération, conventions de l’OIT pour le travail. Les ODD aident à expliquer pourquoi un objectif compte, mais ce n’est pas une méthode de fixation d’objectifs.")}
 ]},
 {k:"spot",q:_("Draft goals from Merova’s strategy paper. Tap the ones that fall into a baseline trap.","Projets d’objectifs du document stratégique de Merova. Touchez ceux qui tombent dans un piège de référence."),
  sents:_(["Cut Scope 1 and 2 emissions by 42% in absolute terms by 2030 against 2022.","Reduce packaging by 30%.","Halve carbon intensity per euro of sales by 2030, while planning to double sales.","Use 2020, when stores were closed for months, as the base year for energy use.","Reach a gender pay gap below 5% in every entity by the end of 2026."],
          ["Réduire de 42 % en absolu les émissions de scopes 1 et 2 d’ici 2030 par rapport à 2022.","Réduire les emballages de 30 %.","Diviser par deux l’intensité carbone par euro de ventes d’ici 2030, tout en prévoyant de doubler les ventes.","Prendre 2020, année où les magasins ont fermé des mois, comme référence pour la consommation d’énergie.","Atteindre un écart de rémunération femmes-hommes inférieur à 5 % dans chaque entité fin 2026."]),
  a:[1,2,3],
  w:_("No baseline, intensity masking growth, and a base year chosen when energy use was artificially low. The 5% pay gap goal also matches the threshold of the EU Pay Transparency Directive.","Pas de référence, une intensité qui masque la croissance, et une année de référence où la consommation était artificiellement basse. L’objectif de 5 % correspond aussi au seuil de la directive européenne sur la transparence salariale.")},
 {k:"mcq",q:_("A new head of sustainability proposes using the UN SDGs as Merova’s main framework for setting targets. What is the best assessment?","Un nouveau directeur durabilité propose d’utiliser les ODD comme cadre principal de fixation des objectifs de Merova. Quelle est la meilleure appréciation ?"),
  o:_(["Excellent: the SDGs define company targets","Useful to explain why topics matter, but targets should come from the materiality assessment and from methods such as SBTi or living-wage benchmarks","The SDGs are mandatory under CSRD","The SDGs only apply to governments, so they are useless"],["Excellent : les ODD définissent des objectifs d’entreprise","Utile pour expliquer pourquoi les sujets comptent, mais les objectifs doivent venir de l’analyse de matérialité et de méthodes comme SBTi ou les salaires vitaux","Les ODD sont obligatoires sous la CSRD","Les ODD ne concernent que les États, ils sont donc inutiles"]),a:1,
  w:_("The SDGs are a communication frame. Targets need a baseline, a metric and a method.","Les ODD sont un cadre de communication. Un objectif a besoin d’une référence, d’un indicateur et d’une méthode.")}
 ]},

{id:"c6m3l2",min:10,t:_("Targets that drive action","Des objectifs qui font agir"),
 goals:_(["Apply SMART plus transparency to an ESG target","Recognise five ways targets fail","Rewrite a weak target into a strong one"],["Appliquer SMART plus transparence à un objectif ESG","Reconnaître cinq façons dont les objectifs échouent","Réécrire un objectif faible en objectif solide"]),
 steps:[
 {k:"vis",v:"deck",h:_("SMART, plus one letter","SMART, plus une lettre"),
  slides:[
  {l:"icons",h:_("SMART for ESG","SMART pour l’ESG"),items:[
    {ic:"target",h:_("Specific","Spécifique"),p:_("What, where, for whom, within which boundary.","Quoi, où, pour qui, dans quel périmètre.")},
    {ic:"chart",h:_("Measurable","Mesurable"),p:_("A defined metric and a documented method.","Un indicateur défini et une méthode documentée.")},
    {ic:"check",h:_("Achievable","Atteignable"),p:_("A delivery path and resources, not only ambition.","Un chemin d’exécution et des moyens, pas seulement de l’ambition.")},
    {ic:"scale",h:_("Relevant","Pertinent"),p:_("Traceable to a material topic.","Rattaché à un sujet matériel.")},
    {ic:"clock",h:_("Time-bound","Daté"),p:_("An end date and yearly milestones.","Une échéance et des jalons annuels.")},
    {ic:"eye",h:_("Transparent","Transparent"),p:_("Published method and a baseline others can verify.","Une méthode publiée et une référence vérifiable par d’autres.")}]},
  {l:"compare",h:_("Input or outcome?","Moyen ou résultat ?"),
   left:{h:_("Input","Moyen"),items:_(["“Conduct 100 supplier audits a year.”","Measures what the company does","100 audits that find problems and fix none change nothing"],["« Réaliser 100 audits fournisseurs par an. »","Mesure ce que fait l’entreprise","100 audits qui trouvent des problèmes sans en corriger aucun ne changent rien"])},
   right:{h:_("Outcome","Résultat"),items:_(["“90% of Tier 1 suppliers meeting the human rights due diligence standard by December 2027.”","Measures whether conditions improved","Audits become a means, not the goal"],["« 90 % des fournisseurs de rang 1 conformes à la norme de vigilance droits humains d’ici décembre 2027. »","Mesure si les conditions se sont améliorées","Les audits deviennent un moyen, pas le but"])}}
 ]},
 {k:"multi",q:_("Merova’s published target: “We will reduce our carbon intensity by 20% by 2030.” Which weaknesses does it have? Select all that apply.","L’objectif publié par Merova : « Nous réduirons notre intensité carbone de 20 % d’ici 2030. » Quelles faiblesses présente-t-il ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Intensity can fall while absolute emissions rise","No base year or base value","2030 is too far away to be useful","It is not linked to any material topic","No scope boundary or interim milestones"],["L’intensité peut baisser pendant que les émissions absolues augmentent","Pas d’année ni de valeur de référence","2030 est trop lointain pour être utile","Il n’est lié à aucun sujet matériel","Pas de périmètre ni de jalons intermédiaires"]),a:[0,1,4],
  w:_("Climate is material for Merova and 2030 is a normal horizon. The problems are the metric, the baseline and the missing boundary and milestones.","Le climat est matériel pour Merova et 2030 est un horizon normal. Les problèmes sont l’indicateur, la référence, et l’absence de périmètre et de jalons.")},
 {k:"fill",q:_("Rewrite Merova’s climate target so it passes every test.","Réécrivez l’objectif climat de Merova pour qu’il passe tous les tests."),
  text:_("Reduce {0} Scope 1 and 2 emissions by 42% by 31 December 2030 against a {1} baseline, with interim milestones of 15% by 2026 and 28% by 2028. The target is {2}-validated and progress is reported each year with {3} data.",
         "Réduire de 42 % les émissions {0} de scopes 1 et 2 d’ici le 31 décembre 2030 par rapport à une référence {1}, avec des jalons de 15 % en 2026 et 28 % en 2028. L’objectif est validé par {2} et les progrès sont publiés chaque année avec des données {3}."),
  bank:_(["absolute","2022","SBTi","assured","intensity","2020","SDG"],["absolues","2022","la SBTi","vérifiées","en intensité","2020","les ODD"]),
  a:[0,1,2,3],
  w:_("Absolute, dated, externally anchored and verifiable. The milestones make course correction possible before 2030.","Absolu, daté, ancré dans une référence externe et vérifiable. Les jalons permettent de corriger la trajectoire avant 2030.")},
 {k:"mcq",q:_("Why is “90% of Tier 1 suppliers meeting the due diligence standard by 2027” stronger than “100 supplier audits a year”?","Pourquoi « 90 % des fournisseurs de rang 1 conformes à la norme de vigilance d’ici 2027 » est-il plus fort que « 100 audits fournisseurs par an » ?"),
  o:_(["It is a bigger number","It measures the outcome rather than the activity","Audits are not allowed","It is cheaper"],["C’est un chiffre plus élevé","Il mesure le résultat plutôt que l’activité","Les audits sont interdits","Il coûte moins cher"]),a:1,
  w:_("Outcome targets make the company responsible for change, not for effort.","Les objectifs de résultat rendent l’entreprise responsable du changement, pas de l’effort.")}
 ]},

{id:"c6m3l3",min:11,t:_("Social targets across three countries","Des objectifs sociaux dans trois pays"),
 goals:_(["Explain why social targets are harder than climate targets","Design a living-wage target across geographies","Use an ILO gap analysis to set the bar"],["Expliquer pourquoi les objectifs sociaux sont plus difficiles que les objectifs climat","Concevoir un objectif de salaire vital pour plusieurs pays","Utiliser une analyse d’écart OIT pour placer la barre"]),
 steps:[
 {k:"vis",v:"deck",h:_("No single metric for people","Pas d’indicateur unique pour les personnes"),
  slides:[
  {l:"compare",neutral:true,h:_("Climate and social, side by side","Climat et social, côte à côte"),
   left:{h:_("Climate","Climat"),items:_(["One metric: tonnes of CO₂e","One method: the GHG Protocol","One reference: SBTi"],["Un indicateur : les tonnes de CO₂e","Une méthode : le GHG Protocol","Une référence : la SBTi"])},
   right:{h:_("Social","Social"),items:_(["Several populations: own staff, agency workers, supply chain","Different legal floors in each country","Several dimensions: pay, hours, freedom of association, safety"],["Plusieurs populations : salariés, intérimaires, chaîne d’approvisionnement","Des planchers légaux différents dans chaque pays","Plusieurs dimensions : salaire, horaires, liberté syndicale, sécurité"])}},
  {l:"flow",h:_("ILO gap analysis in four steps","L’analyse d’écart OIT en quatre étapes"),steps:[
    {h:_("Map ratification","Cartographier les ratifications"),p:_("The core conventions on freedom of association (87, 98) and child labour (138, 182) in each country.","Les conventions fondamentales sur la liberté syndicale (87, 98) et le travail des enfants (138, 182) dans chaque pays.")},
    {h:_("Find the gap","Repérer l’écart"),p:_("Between what was ratified and what is actually protected.","Entre ce qui est ratifié et ce qui est réellement protégé.")},
    {h:_("Set the target at the ILO standard","Fixer l’objectif au niveau OIT"),p:_("Not at the local legal floor, which can sit below it.","Pas au plancher légal local, qui peut être en dessous.")},
    {h:_("Address structural gaps","Traiter les écarts structurels"),p:_("Union exclusion in export zones needs industry advocacy, not just a supplier code.","L’exclusion syndicale dans les zones d’exportation demande un plaidoyer sectoriel, pas seulement un code fournisseurs.")}]},
  {l:"compare",neutral:true,h:_("Working hours in Bangladesh","Le temps de travail au Bangladesh"),
   left:{h:_("The rules","Les règles"),items:_(["ILO: 48 regular hours, overtime voluntary and paid","Bangladesh Labour Act: overtime up to 60 hours a week"],["OIT : 48 heures normales, heures supplémentaires volontaires et payées","Code du travail bangladais : jusqu’à 60 heures par semaine avec les heures supplémentaires"])},
   right:{h:_("Designing the target","Concevoir l’objectif"),items:_(["A cap on weekly hours at Tier 1 factories","Measured through worker-reported data, because management records understate overtime","The verification method is part of the target"],["Un plafond d’heures hebdomadaires dans les usines de rang 1","Mesuré par des données déclarées par les ouvriers, car les registres de la direction sous-estiment les heures supplémentaires","La méthode de vérification fait partie de l’objectif"])}}
 ]},
 {k:"order",q:_("Phase Merova’s living-wage goal sensibly, from first to last.","Échelonnez de façon logique l’objectif de salaire vital de Merova, du premier au dernier."),
  items:_(["Own employees in Portugal and the Netherlands","Directly contracted agency workers","Tier 1 suppliers in Portugal","Tier 1 suppliers in Turkey","Tier 1 suppliers in Bangladesh, through a three-year programme with industry partners such as ACT"],["Les salariés au Portugal et aux Pays-Bas","Les intérimaires sous contrat direct","Les fournisseurs de rang 1 au Portugal","Les fournisseurs de rang 1 en Turquie","Les fournisseurs de rang 1 au Bangladesh, via un programme de trois ans avec des partenaires sectoriels comme ACT"]),
  w:_("Start where Merova controls pay directly, end where it needs suppliers and other buyers to move together.","Commencer là où Merova fixe directement les salaires, finir là où il faut que fournisseurs et autres acheteurs avancent ensemble.")},
 {k:"mcq",q:_("Bangladesh’s legal minimum is far below a living wage. Where should Merova set its supplier pay target?","Le minimum légal bangladais est très inférieur au salaire vital. Où Merova doit-elle placer son objectif de rémunération fournisseurs ?"),
  o:_(["At the legal minimum, to stay competitive","At an independently calculated living wage, with a phased timeline","At the Portuguese minimum wage","No target, since pay is the supplier’s business"],["Au minimum légal, pour rester compétitive","À un salaire vital calculé de façon indépendante, avec un calendrier échelonné","Au salaire minimum portugais","Aucun objectif, le salaire relève du fournisseur"]),a:1,
  w:_("A target at the local floor would leave the actual impact untouched. Phasing makes the higher bar achievable.","Un objectif au plancher local laisserait l’impact réel intact. L’échelonnement rend la barre plus haute atteignable.")}
 ]},

{id:"c6m3l4",min:10,t:_("KPIs that drive management","Des indicateurs qui pilotent la gestion"),
 goals:_(["Apply three tests to tell a KPI from an indicator","Pair leading and lagging indicators","Give each KPI an owner, a review rhythm and an escalation trigger"],["Appliquer trois tests pour distinguer un indicateur clé d’un simple indicateur","Associer indicateurs avancés et retardés","Donner à chaque indicateur clé un responsable, un rythme de revue et un seuil de remontée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Not everything measured is a KPI","Tout ce qu’on mesure n’est pas un indicateur clé"),
  slides:[
  {l:"flow",h:_("Three tests","Trois tests"),steps:[
    {h:_("Material link","Lien matériel"),p:_("Is it tied to a confirmed material topic?","Est-il lié à un sujet matériel confirmé ?")},
    {h:_("Management sensitivity","Sensibilité à la gestion"),p:_("Does it move when management actions succeed or fail? If not, it is an indicator.","Bouge-t-il quand les actions de la direction réussissent ou échouent ? Sinon, c’est un simple indicateur.")},
    {h:_("An owner","Un responsable"),p:_("Is there a named person who can be held to it?","Y a-t-il une personne nommée à qui l’opposer ?")}]},
  {l:"bars",h:_("Merova’s data, sorted by readiness","Les données de Merova, classées par disponibilité"),rows:[
    {lab:_("A · available and reliable","A · disponibles et fiables"),v:100,val:_("Report now","Publier maintenant")},
    {lab:_("B · available, quality issues","B · disponibles, problèmes de qualité"),v:60,val:_("Report with caveats and an improvement plan","Publier avec réserves et plan d’amélioration")},
    {lab:_("C · not available","C · indisponibles"),v:25,val:_("Do not report; build the data with a date","Ne pas publier ; construire la donnée avec une date")}]}
 ]},
 {k:"sort",q:_("Leading or lagging?","Avancé ou retardé ?"),cats:_(["Leading","Lagging"],["Avancé","Retardé"]),
  items:[[_("Absolute Scope 1 and 2 emissions","Émissions absolues de scopes 1 et 2"),1],[_("Share of energy audit actions completed","Part des actions d’audit énergétique réalisées"),0],[_("Gender pay gap","Écart de rémunération femmes-hommes"),1],[_("Supplier corrective action plans closed on time","Plans d’action correctifs fournisseurs clos dans les délais"),0],[_("Share of packaging meeting the circularity standard","Part des emballages conformes à la norme de circularité"),1],[_("Managers trained in fair pay decisions","Managers formés aux décisions salariales équitables"),0]],
  w:_("Lagging indicators tell you whether you got there. Leading indicators tell you in time to do something about it.","Les indicateurs retardés disent si l’on est arrivé. Les indicateurs avancés le disent à temps pour agir.")},
 {k:"match",q:_("Give each Merova KPI its owner.","Attribuez à chaque indicateur clé de Merova son responsable."),
  pairs:_([["Tier 1 suppliers with due diligence assessment complete","Chief Procurement Officer"],["Absolute Scope 1 and 2 emissions","Chief Operating Officer"],["Packaging meeting the circularity standard","Head of Product"],["Gender pay gap","Chief People Officer"]],[["Fournisseurs de rang 1 ayant achevé l’évaluation de vigilance","Directeur des achats"],["Émissions absolues de scopes 1 et 2","Directeur des opérations"],["Emballages conformes à la norme de circularité","Responsable produit"],["Écart de rémunération femmes-hommes","Directrice des ressources humaines"]]),
  w:_("A named person, not a function. The sustainability team is never the owner of all of them.","Une personne nommée, pas une fonction. L’équipe durabilité n’est jamais responsable de tous.")},
 {k:"mcq",q:_("What does the management sensitivity test check?","Que vérifie le test de sensibilité à la gestion ?"),
  o:_(["Whether managers like the metric","Whether the metric moves when management actions on the topic succeed or fail","Whether it is sensitive data","Whether it appears in the CEO’s bonus"],["Si les managers apprécient l’indicateur","Si l’indicateur bouge quand les actions de la direction sur le sujet réussissent ou échouent","S’il s’agit de données sensibles","S’il figure dans le bonus du PDG"]),a:1,
  w:_("A metric that does not respond to what management does cannot steer management.","Un indicateur qui ne réagit pas à ce que fait la direction ne peut pas la piloter.")}
 ]}
],
quiz:[
 {q:_("Which is a baseline trap?","Lequel est un piège de l’année de référence ?"),o:_(["Publishing base year and value","Choosing an unusually bad year as the base","Using absolute targets","Annual milestones"],["Publier l’année et la valeur de référence","Choisir une année exceptionnellement mauvaise comme référence","Utiliser des objectifs absolus","Des jalons annuels"]),a:1,w:_("Progress then looks larger than it is.","Les progrès paraissent alors plus grands qu’ils ne sont.")},
 {q:_("What does the T added to SMART stand for in ESG?","Que signifie le T ajouté à SMART pour l’ESG ?"),o:_(["Timely","Transparent: published method and verifiable baseline","Tax-efficient","Tested"],["Opportun","Transparent : méthode publiée et référence vérifiable","Fiscalement efficace","Testé"]),a:1,w:_("Others must be able to check progress.","D’autres doivent pouvoir vérifier les progrès.")},
 {q:_("Where should a supplier pay target sit in Bangladesh?","Où placer un objectif de rémunération fournisseurs au Bangladesh ?"),o:_(["Legal minimum","Independent living-wage benchmark, phased","Portuguese minimum","No target"],["Le minimum légal","Un salaire vital indépendant, échelonné","Le minimum portugais","Aucun objectif"]),a:1,w:_("The local floor can sit below the floor that matters.","Le plancher local peut être sous le plancher qui compte.")},
 {q:_("Which is an outcome target?","Lequel est un objectif de résultat ?"),o:_(["Conduct 100 audits","90% of Tier 1 suppliers meeting the due diligence standard by 2027","Hold four supplier webinars","Publish a supplier code"],["Réaliser 100 audits","90 % des fournisseurs de rang 1 conformes à la norme de vigilance d’ici 2027","Organiser quatre webinaires fournisseurs","Publier un code fournisseurs"]),a:1,w:_("Outcomes measure change, inputs measure effort.","Les résultats mesurent le changement, les moyens l’effort.")},
 {q:_("Which is a legitimate reason to change a target mid-period?","Quelle est une raison légitime de modifier un objectif en cours de route ?"),o:_(["Performance is behind schedule","A regulatory or structural change alters what the target measures","Investors lost interest","The CEO changed"],["La performance est en retard","Un changement réglementaire ou structurel modifie ce que mesure l’objectif","Les investisseurs ont perdu intérêt","Le PDG a changé"]),a:1,w:_("Shortfall calls for acceleration, not a new baseline.","Un retard appelle une accélération, pas une nouvelle référence.")}
]};

M[3] = {id:"c6m4", t:_("From strategy to roadmap","De la stratégie à la feuille de route"),
lessons:[
{id:"c6m4l1",min:10,t:_("Building the roadmap","Construire la feuille de route"),
 goals:_(["Structure a roadmap on three horizons","Prioritise by urgency, impact and dependencies","Connect the roadmap to governance and budgets"],["Structurer une feuille de route sur trois horizons","Prioriser selon l’urgence, l’impact et les dépendances","Relier la feuille de route à la gouvernance et aux budgets"]),
 steps:[
 {k:"vis",v:"deck",h:_("Each horizon earns the next","Chaque horizon mérite le suivant"),
  slides:[
  {l:"timeline",h:_("Three horizons","Trois horizons"),ev:[
    {d:_("0–18 months","0 à 18 mois"),t:_("Foundations: data systems, governance, policies and quick wins.","Les fondations : systèmes de données, gouvernance, politiques et gains rapides.")},
    {d:_("18 months–3 years","18 mois à 3 ans"),t:_("Performance: supplier programmes, operational initiatives, delivering targets.","La performance : programmes fournisseurs, initiatives opérationnelles, atteinte des objectifs.")},
    {d:_("3–5 years","3 à 5 ans"),t:_("Transformation: business model changes, industry collaboration, the next generation of commitments.","La transformation : évolution du modèle d’affaires, collaboration sectorielle, nouvelle génération d’engagements.")}]},
  {l:"big",kick:_("The credibility principle","Le principe de crédibilité"),big:_("Nobody believes horizon two until horizon one is delivered.","Personne ne croit à l’horizon deux tant que l’horizon un n’est pas livré."),sub:_("A roadmap that leads with transformation and skips foundations reads as aspiration, not as a plan.","Une feuille de route qui commence par la transformation et saute les fondations se lit comme une aspiration, pas comme un plan.")},
  {l:"compare",neutral:true,h:_("Hard, directional, conditional","Ferme, indicatif, conditionnel"),
   left:{h:_("What to commit","Ce qu’on engage"),items:_(["Horizon 1: firm commitments with budgets","Horizon 2: directional plans","Horizon 3: scenarios"],["Horizon 1 : engagements fermes et budgétés","Horizon 2 : plans indicatifs","Horizon 3 : scénarios"])},
   right:{h:_("Who reviews it","Qui le revoit"),items:_(["Board: milestones each quarter","ESG committee: monthly, with owners","Management: weekly or monthly KPI tracking"],["Le conseil : jalons chaque trimestre","Le comité ESG : chaque mois, avec les responsables","La direction : suivi des indicateurs chaque semaine ou chaque mois"])}}
 ]},
 {k:"sort",q:_("Which horizon does each Merova initiative belong to?","À quel horizon appartient chaque initiative de Merova ?"),cats:_(["Horizon 1","Horizon 2","Horizon 3"],["Horizon 1","Horizon 2","Horizon 3"]),
  items:[[_("Supplier data platform and due diligence policy","Plateforme de données fournisseurs et politique de vigilance"),0],[_("Energy audit of all owned stores","Audit énergétique de tous les magasins détenus"),0],[_("Living-wage programme with Tier 1 suppliers","Programme de salaire vital avec les fournisseurs de rang 1"),1],[_("Packaging redesign across 847 products","Refonte des emballages sur 847 produits"),1],[_("A resale and repair business line","Une activité de revente et de réparation"),2]],
  w:_("Data and policy come first because the later initiatives depend on them: you cannot run a supplier programme without knowing who the suppliers are.","Les données et la politique viennent d’abord car les initiatives suivantes en dépendent : on ne mène pas un programme fournisseurs sans savoir qui sont les fournisseurs.")},
 {k:"mcq",q:_("What is the credibility principle in a three-horizon roadmap?","Qu’est-ce que le principe de crédibilité dans une feuille de route à trois horizons ?"),
  o:_(["All horizons must be funded at once","Near-term delivery must be shown before longer-term ambition is believed","Horizon three matters most","Each horizon has its own team"],["Tous les horizons doivent être financés en même temps","Il faut montrer les résultats de court terme avant que l’ambition de long terme soit crue","L’horizon trois est le plus important","Chaque horizon a sa propre équipe"]),a:1,
  w:_("Credibility is built in sequence, and lost all at once.","La crédibilité se construit par étapes, et se perd d’un coup.")}
 ]},

{id:"c6m4l2",min:11,t:_("The business case for the CFO","L’argumentaire pour le directeur financier"),
 goals:_(["Name the four financial value drivers","Build a risk-adjusted case","Answer the CFO’s four usual objections"],["Citer les quatre leviers de valeur financière","Construire un argumentaire ajusté du risque","Répondre aux quatre objections habituelles du directeur financier"]),
 steps:[
 {k:"vis",v:"deck",h:_("Speak in expected value","Parler en valeur espérée"),
  slides:[
  {l:"icons",h:_("Four value drivers","Quatre leviers de valeur"),items:[
    {ic:"alert",h:_("Risk avoided","Risque évité"),p:_("Regulatory, reputational and supply disruption risk.","Risques réglementaires, de réputation et de rupture d’approvisionnement.")},
    {ic:"coin",h:_("Cost saved","Coûts économisés"),p:_("Energy, waste and the cost of disruption.","L’énergie, les déchets et le coût des ruptures.")},
    {ic:"target",h:_("Revenue","Revenus"),p:_("Products with a premium, and buyers who require ESG credentials.","Des produits mieux valorisés, et des acheteurs qui exigent des garanties ESG.")},
    {ic:"bank",h:_("Cost of capital","Coût du capital"),p:_("Sustainability-linked loans and better ratings.","Prêts liés à la durabilité et meilleures notations.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Merova and the CSDDD","Merova et la CSDDD"),meta:_("EU Corporate Sustainability Due Diligence Directive","Directive européenne sur le devoir de vigilance"),
   facts:_(["The 2026 Omnibus narrowed the directive to companies above 5,000 employees and €1.5bn turnover","With 8,000 employees and €1.8bn, Merova remains in scope","Obligations apply from July 2029, with due diligence focused on direct business partners unless there is evidence of problems further down"],["L’Omnibus de 2026 a restreint la directive aux entreprises de plus de 5 000 salariés et 1,5 Md€ de chiffre d’affaires","Avec 8 000 salariés et 1,8 Md€, Merova reste concernée","Les obligations s’appliquent dès juillet 2029, avec une vigilance centrée sur les partenaires directs sauf indices de problèmes plus loin dans la chaîne"]),
   lesson:_("The due diligence programme is not optional spending. The question for the CFO is how to sequence it, not whether to fund it.","Le programme de vigilance n’est pas une dépense facultative. La question pour le directeur financier est de l’échelonner, pas de le financer ou non.")},
  {l:"bars",h:_("Prioritised investment","Investissements priorisés"),rows:[
    {lab:_("Must do","Obligatoire"),v:100,val:_("CSRD reporting, due diligence foundations, governance","Reporting CSRD, bases de la vigilance, gouvernance")},
    {lab:_("Should do","Fortement recommandé"),v:70,val:_("Energy programme, supplier baseline, ESG data platform","Programme énergie, état des lieux fournisseurs, plateforme de données ESG")},
    {lab:_("Could do","Possible"),v:40,val:_("Faster packaging redesign, community engagement framework","Refonte accélérée des emballages, cadre de dialogue avec les communautés")}]}
 ]},
 {k:"num",q:_("An energy programme costs €1.2m and saves €400,000 a year. What is the simple payback period, in years?","Un programme énergétique coûte 1,2 M€ et économise 400 000 € par an. Quel est le délai de retour simple, en années ?"),
  a:3, tol:0, unit:_("years","ans"),
  w:_("Three years: well inside most CFOs’ planning horizon, which is why it belongs in “should do”.","Trois ans : bien dans l’horizon de planification de la plupart des directeurs financiers, d’où sa place en « fortement recommandé ».")},
 {k:"match",q:_("Match each CFO objection to the strongest reply.","Associez chaque objection du directeur financier à la meilleure réponse."),
  pairs:_([["“This is a cost centre.”","Risk avoided plus energy savings give a positive net value"],["“We can’t do it all at once.”","We are only asking for horizon one now"],["“Are competitors doing this?”","Due diligence and CSRD are legal requirements, not competitive choices"],["“How will we know it worked?”","KPIs with named owners, quarterly board review and a link to pay"]],[["« C’est un centre de coûts. »","Le risque évité plus les économies d’énergie donnent une valeur nette positive"],["« On ne peut pas tout faire d’un coup. »","Nous ne demandons que l’horizon un pour l’instant"],["« Les concurrents le font-ils ? »","La vigilance et la CSRD sont des obligations légales, pas des choix concurrentiels"],["« Comment saurons-nous que cela a marché ? »","Des indicateurs avec responsables nommés, une revue trimestrielle du conseil et un lien avec la rémunération"]]),
  w:_("A CFO thinks in probability-weighted returns and opportunity cost. Arguments framed that way get funded.","Un directeur financier raisonne en rendements pondérés par la probabilité et en coût d’opportunité. Les arguments présentés ainsi obtiennent des fonds.")}
 ]},

{id:"c6m4l3",min:9,t:_("Communicating the strategy","Communiquer la stratégie"),
 goals:_(["Tailor the message to four audiences","Avoid compliance theatre with suppliers","Pass the civil society credibility test"],["Adapter le message à quatre publics","Éviter le théâtre de la conformité avec les fournisseurs","Réussir le test de crédibilité de la société civile"]),
 steps:[
 {k:"vis",v:"deck",h:_("One strategy, four conversations","Une stratégie, quatre conversations"),
  slides:[
  {l:"icons",h:_("What each audience needs","Ce dont chaque public a besoin"),items:[
    {ic:"bank",h:_("Investors","Investisseurs"),p:_("A rigorous materiality process, credible targets, governance, assured data, and setbacks reported.","Une analyse de matérialité rigoureuse, des objectifs crédibles, une gouvernance, des données vérifiées, et les revers publiés.")},
    {ic:"eye",h:_("Employees","Salariés"),p:_("What it means in their job, and a way to say what they see.","Ce que cela change dans leur travail, et un moyen de dire ce qu’ils observent.")},
    {ic:"factory",h:_("Suppliers","Fournisseurs"),p:_("What is required, how it is assessed, what support they get.","Ce qui est exigé, comment c’est évalué, quel soutien ils reçoivent.")},
    {ic:"globe",h:_("Civil society","Société civile"),p:_("Whether hard topics are included, whether failures are disclosed, whether grievance channels work.","Si les sujets difficiles sont inclus, si les échecs sont publiés, si les mécanismes de réclamation fonctionnent.")}]},
  {l:"compare",h:_("Suppliers: requirement, or partnership?","Fournisseurs : exigence ou partenariat ?"),
   left:{h:_("Requirement only","Exigence seule"),items:_(["Here is what we need, by when, and the penalty","Small suppliers on thin margins cannot comply","Result: paperwork that hides reality"],["Voici ce qu’il nous faut, pour quand, et la sanction","Les petits fournisseurs aux marges faibles ne peuvent pas suivre","Résultat : de la paperasse qui cache la réalité"])},
   right:{h:_("Requirement with support","Exigence avec soutien"),items:_(["The reason, flexibility for real constraints, help provided","Shared audits and tiered requirements for small suppliers","Result: problems are reported and fixed"],["La raison, de la souplesse pour les vraies contraintes, une aide fournie","Des audits mutualisés et des exigences graduées pour les petits fournisseurs","Résultat : les problèmes sont signalés et corrigés"])}}
 ]},
 {k:"mcq",q:_("What creates compliance theatre in supply chains?","Qu’est-ce qui crée le théâtre de la conformité dans les chaînes d’approvisionnement ?"),
  o:_(["Too few audits","A powerful buyer demanding standards without providing support, so suppliers produce paperwork rather than change","Suppliers who dislike ESG","Too much transparency"],["Trop peu d’audits","Un acheteur puissant qui exige des normes sans apporter de soutien : les fournisseurs produisent des documents plutôt que du changement","Des fournisseurs hostiles à l’ESG","Trop de transparence"]),a:1,
  w:_("Merova holds the commercial power. Demanding compliance without help is using that power, not building a partnership.","Merova détient le pouvoir commercial. Exiger la conformité sans aide, c’est user de ce pouvoir, pas construire un partenariat.")},
 {k:"spot",q:_("Lines from Merova’s draft sustainability report. Tap the ones a careful NGO would distrust.","Phrases du projet de rapport de durabilité de Merova. Touchez celles dont une ONG attentive se méfierait."),
  sents:_(["We are proud that our supply chain is free of labour abuses.","Audits found unpaid overtime at 11 Tier 1 factories; nine have closed corrective plans and two remain open.","Our baseline data and method are published on our website.","We engage with stakeholders on all material issues.","Our worker hotline received 143 reports in Bangladesh, up from 40 the year before."],
          ["Nous sommes fiers que notre chaîne d’approvisionnement soit exempte d’abus.","Les audits ont trouvé des heures supplémentaires impayées dans 11 usines de rang 1 ; neuf ont clos leur plan correctif et deux restent ouverts.","Nos données de référence et notre méthode sont publiées sur notre site.","Nous dialoguons avec les parties prenantes sur tous les sujets matériels.","Notre ligne d’alerte a reçu 143 signalements au Bangladesh, contre 40 l’année précédente."]),
  a:[0,3],
  w:_("Claims of zero problems and vague engagement statements undermine trust. Disclosed problems and rising hotline use build it.","Les affirmations d’absence totale de problèmes et les déclarations vagues sur le dialogue minent la confiance. Les problèmes publiés et une ligne d’alerte de plus en plus utilisée la construisent.")}
 ]}
],
quiz:[
 {q:_("What comes first in a three-horizon roadmap?","Qu’est-ce qui vient en premier dans une feuille de route à trois horizons ?"),o:_(["Business model transformation","Foundations: data, governance, policies","Industry campaigns","New commitments"],["La transformation du modèle d’affaires","Les fondations : données, gouvernance, politiques","Les campagnes sectorielles","De nouveaux engagements"]),a:1,w:_("Later horizons depend on them.","Les horizons suivants en dépendent.")},
 {q:_("How should the supply chain due diligence investment be framed for the CFO?","Comment présenter l’investissement de vigilance au directeur financier ?"),o:_(["As the right thing to do","As expected value: risk avoided and costs saved against opportunity cost","As a marketing expense","As optional"],["Comme la chose juste à faire","En valeur espérée : risque évité et économies face au coût d’opportunité","Comme une dépense marketing","Comme facultatif"]),a:1,w:_("Speak the CFO’s language.","Parler la langue du directeur financier.")},
 {q:_("Is Merova in CSDDD scope after the Omnibus?","Merova est-elle dans le champ de la CSDDD après l’Omnibus ?"),o:_(["No","Yes, above 5,000 employees and €1.5bn turnover, from 2029","Only in Portugal","Only for Tier 3"],["Non","Oui, au-delà de 5 000 salariés et 1,5 Md€, à partir de 2029","Seulement au Portugal","Seulement pour le rang 3"]),a:1,w:_("8,000 employees and €1.8bn.","8 000 salariés et 1,8 Md€.")},
 {q:_("What do institutional investors look for in ESG strategy communication?","Que cherchent les investisseurs institutionnels dans la communication d’une stratégie ESG ?"),o:_(["Design quality","Materiality rigour, credible targets, governance, assured data and disclosed setbacks","Only achievements","SDG logos"],["La qualité graphique","La rigueur de la matérialité, des objectifs crédibles, la gouvernance, des données vérifiées et des revers publiés","Seulement les réussites","Des logos ODD"]),a:1,w:_("Progress transparency is the differentiator.","La transparence sur les progrès fait la différence.")},
 {q:_("Why not communicate the strategy through the annual report alone?","Pourquoi ne pas communiquer la stratégie par le seul rapport annuel ?"),o:_(["It is too expensive","Four audiences need different things","Regulators forbid it","It is too short"],["Il coûte trop cher","Quatre publics ont des besoins différents","Les régulateurs l’interdisent","Il est trop court"]),a:1,w:_("Investors, employees, suppliers and civil society ask different questions.","Investisseurs, salariés, fournisseurs et société civile posent des questions différentes.")}
]};

M[4] = {id:"c6m5", t:_("Hard cases and keeping credibility","Cas difficiles et crédibilité dans la durée"),
lessons:[
{id:"c6m5l1",min:10,t:_("Boundary cases","Les cas limites"),
 goals:_(["Recognise five types of boundary case","Keep country-level scores for asymmetric topics","Build a monitoring list with triggers"],["Reconnaître cinq types de cas limites","Conserver les notes par pays pour les sujets asymétriques","Construire une liste de suivi avec des déclencheurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where judgment is needed","Là où le jugement est nécessaire"),
  slides:[
  {l:"icons",h:_("Five boundary cases","Cinq cas limites"),items:[
    {ic:"scale",h:_("Near the threshold","Près du seuil"),p:_("A small change in assumptions flips the result.","Un petit changement d’hypothèse inverse le résultat.")},
    {ic:"clock",h:_("Emerging","Émergent"),p:_("Science or regulation is still developing.","La science ou la réglementation évolue encore.")},
    {ic:"eye",h:_("High impact, low financial","Impact fort, faible enjeu financier"),p:_("Material on impact alone under ESRS.","Matériel sur le seul critère d’impact selon les ESRS.")},
    {ic:"alert",h:_("Internal and external disagree","Désaccord interne et externe"),p:_("The team says low, a major stakeholder says critical.","L’équipe dit faible, une partie prenante majeure dit critique.")},
    {ic:"globe",h:_("Geographic asymmetry","Asymétrie géographique"),p:_("The same topic, very different scores by country.","Le même sujet, des notes très différentes selon le pays.")}]},
  {l:"bars",h:_("Freedom of association: one label, three realities","Liberté syndicale : une étiquette, trois réalités"),rows:[
    {lab:_("Bangladesh, export zones","Bangladesh, zones d’exportation"),v:100,val:_("Very high: unions restricted, protection absent in practice","Très élevé : syndicats restreints, protection absente en pratique"),c:"#D9534F"},
    {lab:_("Turkey","Turquie"),v:60,val:_("Medium: a legal right with practical limits, low union density","Moyen : un droit légal aux limites pratiques, faible syndicalisation"),c:"#E8A33D"},
    {lab:_("Portugal","Portugal"),v:25,val:_("Low: full EU protection and enforcement","Faible : pleine protection et contrôle européens"),c:"#4CAF7A"}],
   note:_("Report the topic as material, but keep the country scores visible, or the response will be calibrated to an average that exists nowhere.","Publier le sujet comme matériel, mais garder les notes par pays visibles, sinon la réponse sera calibrée sur une moyenne qui n’existe nulle part.")}
 ]},
 {k:"match",q:_("Match each monitoring-list topic to its trigger.","Associez chaque sujet de la liste de suivi à son déclencheur."),
  pairs:_([["Biodiversity beyond Tier 1","Sector guidance finalised, or three peers rate it material"],["Water stress in the Gediz basin","EU due diligence scope extended to environmental impacts further down the chain"],["Freedom of association in Bangladeshi export zones","A change to the export zone labour law"],["Community dependence in Portugal","A restructuring decision affecting the acquired sites"]],[["La biodiversité au-delà du rang 1","Un guide sectoriel finalisé, ou trois pairs qui la jugent matérielle"],["Le stress hydrique dans le bassin du Gediz","Une extension du devoir de vigilance européen aux impacts environnementaux plus loin dans la chaîne"],["La liberté syndicale dans les zones d’exportation bangladaises","Une modification du droit du travail des zones d’exportation"],["La dépendance d’une communauté au Portugal","Une décision de restructuration touchant les sites rachetés"]]),
  w:_("A monitoring list holds near-threshold and emerging topics, each with a named trigger and review frequency, so nothing important drops out of sight.","Une liste de suivi regroupe les sujets proches du seuil et émergents, chacun avec un déclencheur et une fréquence de revue, pour que rien d’important ne disparaisse.")},
 {k:"mcq",q:_("A topic sits just below the threshold and the steering committee wants to make it material. What makes the override defensible?","Un sujet est juste sous le seuil et le comité de pilotage veut le rendre matériel. Qu’est-ce qui rend la dérogation défendable ?"),
  o:_(["A majority vote","Documenting the score, the judgment and the evidence behind the change","The CEO’s approval alone","Changing the threshold for everyone"],["Un vote à la majorité","Documenter la note, le jugement et les éléments qui justifient le changement","La seule approbation du PDG","Changer le seuil pour tous"]),a:1,
  w:_("Score, judgment, evidence. Without all three, an override looks like a convenience in front of an assurer.","Note, jugement, éléments. Sans les trois, une dérogation ressemble à une facilité aux yeux de l’auditeur.")}
 ]},

{id:"c6m5l2",min:9,t:_("When stakeholders disagree","Quand les parties prenantes ne sont pas d’accord"),
 goals:_(["Recognise three common conflict patterns","Tell an evidence conflict from a values conflict","Resolve conflicts at the right governance level"],["Reconnaître trois schémas de conflit fréquents","Distinguer un conflit de faits d’un conflit de valeurs","Résoudre les conflits au bon niveau de gouvernance"]),
 steps:[
 {k:"vis",v:"deck",h:_("Facts or values?","Faits ou valeurs ?"),
  slides:[
  {l:"compare",neutral:true,h:_("Two kinds of conflict","Deux types de conflit"),
   left:{h:_("Evidence conflict","Conflit de faits"),items:_(["Disagreement about what is true","“What are conditions in the factories?”","Resolved by better data and independent checks"],["Désaccord sur ce qui est vrai","« Quelles sont les conditions dans les usines ? »","Se résout par de meilleures données et des contrôles indépendants"])},
   right:{h:_("Values conflict","Conflit de valeurs"),items:_(["Agreement on facts, disagreement on the response","“Is this level of impact acceptable?”","Resolved by a governance decision, not more data"],["Accord sur les faits, désaccord sur la réponse","« Ce niveau d’impact est-il acceptable ? »","Se résout par une décision de gouvernance, pas par plus de données"])}},
  {l:"big",kick:_("The diagnostic question","La question de diagnostic"),big:_("“If we had perfect information, would you change your position?”","« Si nous avions une information parfaite, changeriez-vous de position ? »"),sub:_("Yes means an evidence conflict. No means values. Most real conflicts are a mix of both.","Oui signifie un conflit de faits. Non, un conflit de valeurs. La plupart des conflits réels mêlent les deux.")},
  {l:"flow",h:_("Three principles for resolving it","Trois principes pour le résoudre"),steps:[
    {h:_("Record both positions","Consigner les deux positions"),p:_("The losing view goes into the record, not only the winning one.","La position perdante figure au dossier, pas seulement la gagnante.")},
    {h:_("Keep the method consistent","Garder la méthode constante"),p:_("No ad hoc departures from the scoring criteria under pressure.","Pas d’écart ponctuel aux critères de notation sous la pression.")},
    {h:_("Separate materiality from response","Séparer matérialité et réponse"),p:_("A material topic does not automatically need the most aggressive target.","Un sujet matériel n’appelle pas automatiquement l’objectif le plus agressif.")}]}
 ]},
 {k:"sort",q:_("Evidence conflict or values conflict?","Conflit de faits ou de valeurs ?"),cats:_(["Evidence","Values"],["Faits","Valeurs"]),
  items:[[_("An NGO says overtime is far higher than Merova’s audits show","Une ONG affirme que les heures supplémentaires sont bien plus élevées que ce que montrent les audits de Merova"),0],[_("Investors want a 2030 horizon; the NGO wants milestones in 2026","Les investisseurs veulent un horizon 2030 ; l’ONG veut des jalons en 2026"),1],[_("Two studies disagree on water use per tonne of dyed fabric","Deux études divergent sur l’eau consommée par tonne de tissu teint"),0],[_("Should financial return limit the scope of the living-wage programme?","Le rendement financier doit-il limiter le périmètre du programme de salaire vital ?"),1]],
  w:_("Gather data for the first kind; take the second to the ESG committee for a documented decision.","Rassembler des données pour le premier type ; porter le second au comité ESG pour une décision documentée.")},
 {k:"mcq",q:_("Who should settle a materiality conflict between investors and NGOs at Merova?","Qui doit trancher un conflit de matérialité entre investisseurs et ONG chez Merova ?"),
  o:_(["The sustainability team alone","The ESG committee, with both positions documented","The largest shareholder","The NGO with the most media coverage"],["L’équipe durabilité seule","Le comité ESG, avec les deux positions documentées","Le premier actionnaire","L’ONG la plus médiatisée"]),a:1,
  w:_("Values conflicts are governance decisions. Putting them in front of the committee makes the trade-off explicit and accountable.","Les conflits de valeurs sont des décisions de gouvernance. Les porter devant le comité rend l’arbitrage explicite et responsable.")}
 ]},

{id:"c6m5l3",min:10,t:_("Keeping the strategy credible over time","Garder la stratégie crédible dans la durée"),
 goals:_(["Run a real annual reassessment","Tell legitimate from illegitimate target changes","Handle an acquisition without losing credibility"],["Mener une vraie réévaluation annuelle","Distinguer les modifications d’objectifs légitimes et illégitimes","Gérer une acquisition sans perdre en crédibilité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Credibility is a track record","La crédibilité est un historique"),
  slides:[
  {l:"compare",neutral:true,h:_("Changing a target","Modifier un objectif"),
   left:{h:_("Legitimate","Légitime"),items:_(["A regulatory or scientific change","New evidence that changes the baseline","A structural change such as an acquisition"],["Un changement réglementaire ou scientifique","De nouveaux éléments qui changent la référence","Un changement structurel comme une acquisition"])},
   right:{h:_("Not legitimate","Illégitime"),items:_(["Performance is behind schedule","Stakeholders have moved on","The target has become inconvenient"],["La performance est en retard","Les parties prenantes sont passées à autre chose","L’objectif est devenu gênant"])}},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Merova buys a footwear maker","Merova rachète un fabricant de chaussures"),meta:_("2027 scenario","Scénario 2027"),
   facts:_(["Own workforce doubles and 67 new Tier 1 suppliers join, in Portugal and Spain","New impacts appear: chemicals in leather processing, community relations, a different labour profile","The supplier target covered 143 suppliers; there are now 210","The climate baseline must be recalculated for the structural change"],["Les effectifs doublent et 67 nouveaux fournisseurs de rang 1 arrivent, au Portugal et en Espagne","De nouveaux impacts apparaissent : chimie du cuir, relations avec les communautés, un autre profil social","L’objectif fournisseurs couvrait 143 fournisseurs ; il y en a désormais 210","La référence climat doit être recalculée pour ce changement structurel"]),
   lesson:_("A formal reassessment within six months of closing, not at the next annual cycle, and a public explanation of what changed and why.","Une réévaluation formelle dans les six mois suivant la clôture, sans attendre le cycle annuel, et une explication publique de ce qui change et pourquoi.")}
 ]},
 {k:"mcq",q:_("It is 2026. Merova’s Scope 1 and 2 emissions are 9% below 2022, but the approved pathway required 15%. The team proposes re-basing the target. What should happen?","Nous sommes en 2026. Les émissions de scopes 1 et 2 de Merova sont 9 % sous 2022, mais la trajectoire approuvée exigeait 15 %. L’équipe propose de changer la référence. Que faut-il faire ?"),
  o:_(["Re-base to make the gap disappear","Keep the target, disclose the shortfall and the plan to accelerate","Drop the target","Switch to an intensity target"],["Changer la référence pour effacer l’écart","Garder l’objectif, publier le retard et le plan d’accélération","Abandonner l’objectif","Passer à un objectif en intensité"]),a:1,
  w:_("Missing a milestone is not a reason to move the baseline. Disclosing the gap honestly protects credibility; hiding it destroys it when discovered.","Manquer un jalon n’est pas une raison de déplacer la référence. Publier honnêtement l’écart protège la crédibilité ; le cacher la détruit quand on le découvre.")},
 {k:"multi",q:_("What does the footwear acquisition mean for Merova’s materiality and targets? Select all that apply.","Que signifie le rachat du fabricant de chaussures pour la matérialité et les objectifs de Merova ? Sélectionnez toutes les bonnes réponses."),
  o:_(["A reassessment within months, not at the next annual cycle","The existing supplier target automatically covers the new suppliers","The climate baseline needs recalculating","KPI ownership must be updated for the new functions","New impacts, such as chemicals in leather, must be assessed"],["Une réévaluation sous quelques mois, sans attendre le cycle annuel","L’objectif fournisseurs actuel couvre automatiquement les nouveaux fournisseurs","La référence climat doit être recalculée","La responsabilité des indicateurs doit être mise à jour pour les nouvelles fonctions","De nouveaux impacts, comme la chimie du cuir, doivent être évalués"]),a:[0,2,3,4],
  w:_("The supplier target was defined for 143 named suppliers. Extending it to 210 is a decision to take and explain, not something that happens by itself.","L’objectif fournisseurs a été défini pour 143 fournisseurs nommés. L’étendre à 210 est une décision à prendre et à expliquer, pas quelque chose qui se fait tout seul.")}
 ]}
],
quiz:[
 {q:_("What goes on a materiality monitoring list?","Que met-on sur une liste de suivi de matérialité ?"),o:_(["Everything not material","Near-threshold and emerging topics, each with a trigger","Only financial topics","Topics investors dislike"],["Tout ce qui n’est pas matériel","Les sujets proches du seuil et émergents, chacun avec un déclencheur","Seulement les sujets financiers","Les sujets que les investisseurs n’aiment pas"]),a:1,w:_("So that nothing important drops out of view.","Pour que rien d’important ne sorte du champ.")},
 {q:_("How do you tell an evidence conflict from a values conflict?","Comment distinguer un conflit de faits d’un conflit de valeurs ?"),o:_(["Ask who is louder","Ask whether perfect information would change the position","Count the stakeholders","Check the rating"],["Demander qui parle le plus fort","Demander si une information parfaite changerait la position","Compter les parties prenantes","Vérifier la notation"]),a:1,w:_("Yes means facts; no means values.","Oui, ce sont les faits ; non, ce sont les valeurs.")},
 {q:_("What makes a governance override defensible?","Qu’est-ce qui rend une dérogation de gouvernance défendable ?"),o:_(["A vote","The score, the judgment and the evidence, all documented","Senior approval","A new threshold"],["Un vote","La note, le jugement et les éléments, tous documentés","Une approbation hiérarchique","Un nouveau seuil"]),a:1,w:_("Three documented elements.","Trois éléments documentés.")},
 {q:_("When should Merova reassess after an acquisition?","Quand Merova doit-elle réévaluer après une acquisition ?"),o:_(["At the next annual cycle","Within about six months of closing","After five years","Never"],["Au prochain cycle annuel","Dans les six mois environ après la clôture","Après cinq ans","Jamais"]),a:1,w:_("New impacts cannot wait a year unmanaged.","De nouveaux impacts ne peuvent pas attendre un an sans gestion.")},
 {q:_("Merova is behind its climate pathway. What protects credibility?","Merova est en retard sur sa trajectoire climat. Qu’est-ce qui protège sa crédibilité ?"),o:_(["Re-basing quietly","Disclosing the gap and the acceleration plan","Switching to intensity","Removing the milestone"],["Changer discrètement la référence","Publier l’écart et le plan d’accélération","Passer à l’intensité","Supprimer le jalon"]),a:1,w:_("Honest disclosure keeps trust.","La transparence garde la confiance.")}
]};
})();
