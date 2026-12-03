/* Course 6 — Materiality and ESG Strategy. Modules 1–2. Regulation as at November 2026. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C6M = window.C6M || [];

M[0] = {id:"c6m1", t:_("What materiality really means","Ce que signifie vraiment la matérialité"),
lessons:[
{id:"c6m1l1",min:9,t:_("Two tests, not one","Deux tests, pas un seul"),
 goals:_(["Trace materiality back to financial accounting","Tell financial materiality from impact materiality","Name the three debates that keep materiality contested"],["Retracer l’origine comptable de la matérialité","Distinguer matérialité financière et matérialité d’impact","Nommer les trois débats qui rendent la matérialité contestée"]),
 steps:[
 {k:"vis",v:"deck",h:_("A word borrowed from the auditors","Un mot emprunté aux auditeurs"),
  c:_("Merova Group: a European fashion retailer listed on Euronext, €1.8bn revenue, 8,000 employees, sourcing from Bangladesh, Turkey and Portugal. You are leading its next materiality assessment.","Merova Group : un distributeur européen de mode coté sur Euronext, 1,8 Md€ de chiffre d’affaires, 8 000 salariés, qui s’approvisionne au Bangladesh, en Turquie et au Portugal. Vous pilotez sa prochaine analyse de matérialité."),
  slides:[
  {l:"big",kick:_("The accounting origin","L’origine comptable"),big:_("Information is material if leaving it out could reasonably be expected to change the decisions of the people who rely on it.","Une information est matérielle si son omission pourrait raisonnablement modifier les décisions de ceux qui s’y fient."),sub:_("That is the IASB’s definition, and the SEC’s is close to it. For financial reporting, “the people who rely on it” means investors and lenders.","C’est la définition de l’IASB, et celle de la SEC en est proche. En reporting financier, « ceux qui s’y fient » sont les investisseurs et les prêteurs.")},
  {l:"compare",neutral:true,h:_("ESG asks a second question","L’ESG pose une deuxième question"),
   left:{h:_("Financial materiality (outside in)","Matérialité financière (de l’extérieur vers l’intérieur)"),items:_(["Does this topic create risk or opportunity for the company’s performance?","Used by ISSB, SASB and UK SRS"],["Ce sujet crée-t-il un risque ou une opportunité pour la performance de l’entreprise ?","Utilisée par l’ISSB, le SASB et les UK SRS"])},
   right:{h:_("Impact materiality (inside out)","Matérialité d’impact (de l’intérieur vers l’extérieur)"),items:_(["Does the company significantly affect people or the environment here?","Used by GRI, and together with the first test by ESRS"],["L’entreprise affecte-t-elle significativement les personnes ou l’environnement sur ce sujet ?","Utilisée par la GRI, et avec le premier test par les ESRS"])}},
  {l:"icons",h:_("Three open debates","Trois débats ouverts"),items:[
    {ic:"scale",h:_("Who decides?","Qui décide ?"),p:_("The company, the regulator, investors and civil society each give different answers.","L’entreprise, le régulateur, les investisseurs et la société civile donnent chacun une réponse différente.")},
    {ic:"clock",h:_("Over what horizon?","Sur quel horizon ?"),p:_("A climate risk that will be material in 2035 may not clear today’s financial threshold.","Un risque climatique matériel en 2035 peut ne pas franchir le seuil financier d’aujourd’hui.")},
    {ic:"globe",h:_("Does impact count on its own?","L’impact compte-t-il à lui seul ?"),p:_("The EU says yes. The ISSB and the US say materiality means effect on the company.","L’UE dit oui. L’ISSB et les États-Unis réservent la matérialité à l’effet sur l’entreprise.")}]}
 ]},
 {k:"sort",q:_("Merova’s preliminary topics. Which test does each mainly pass?","Les sujets préliminaires de Merova. Quel test chacun passe-t-il surtout ?"),cats:_(["Financial","Impact","Both"],["Financier","Impact","Les deux"]),
  items:[[_("Cybersecurity and customer data","Cybersécurité et données clients"),0],[_("Economic dependence of a Portuguese town on one supplier","La dépendance économique d’une ville portugaise envers un fournisseur"),1],[_("Labour conditions at Bangladeshi factories","Les conditions de travail dans les usines bangladaises"),2],[_("Access to sustainability-linked financing","L’accès au financement lié à la durabilité"),0],[_("Dye effluent in a Turkish river basin","Les rejets de teinture dans un bassin fluvial turc"),2],[_("Microplastics shed by synthetic garments","Les microplastiques libérés par les vêtements synthétiques"),1]],
  w:_("Labour and water score on both: they harm people and expose Merova to due diligence law, buyers’ requirements and supply disruption.","Le travail et l’eau passent les deux tests : ils nuisent aux personnes et exposent Merova au droit du devoir de vigilance, aux exigences des acheteurs et aux ruptures d’approvisionnement.")},
 {k:"mcq",q:_("What is the core difference between the two tests?","Quelle est la différence essentielle entre les deux tests ?"),
  o:_(["Financial materiality is about the past, impact about the future","Financial materiality looks at effects on the company; impact materiality at the company’s effects on people and the environment","Impact materiality applies only to NGOs","They are the same test with different names"],["La matérialité financière porte sur le passé, l’impact sur l’avenir","La matérialité financière regarde les effets sur l’entreprise ; la matérialité d’impact, les effets de l’entreprise sur les personnes et l’environnement","La matérialité d’impact ne concerne que les ONG","C’est le même test sous deux noms"]),a:1,
  w:_("Outside in, inside out. Most of the hard cases are topics that pass one test clearly and the other only weakly.","De l’extérieur vers l’intérieur, et l’inverse. La plupart des cas difficiles sont des sujets qui passent nettement un test et faiblement l’autre.")}
 ]},

{id:"c6m1l2",min:11,t:_("Double materiality under the ESRS","La double matérialité selon les ESRS"),
 goals:_(["Confirm Merova’s position under the CSRD after the Omnibus","Score impacts and financial effects with the ESRS criteria","Apply the aggregation rule across a large supply base"],["Confirmer la situation de Merova face à la CSRD après l’Omnibus","Évaluer impacts et effets financiers selon les critères ESRS","Appliquer la règle d’agrégation à une large base de fournisseurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Impacts, risks and opportunities","Impacts, risques et opportunités"),
  slides:[
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Merova and the CSRD","Merova et la CSRD"),meta:_("8,000 employees · €1.8bn turnover · listed","8 000 salariés · 1,8 Md€ de chiffre d’affaires · cotée"),
   facts:_(["Merova has reported under the CSRD since FY2024 as a large listed company","The 2026 Omnibus kept companies above 1,000 employees and €450m turnover in scope: Merova stays in","The simplified ESRS apply from FY2027, with far fewer data points, but double materiality remains the entry point"],["Merova publie au titre de la CSRD depuis l’exercice 2024 en tant que grande société cotée","L’Omnibus de 2026 a maintenu dans le champ les entreprises de plus de 1 000 salariés et 450 M€ de chiffre d’affaires : Merova y reste","Les ESRS simplifiées s’appliquent dès l’exercice 2027, avec beaucoup moins de données, mais la double matérialité reste le point d’entrée"]),
   lesson:_("For Merova the question is not whether to run a double materiality assessment, but whether it will hold up when the assurer looks at it.","Pour Merova, la question n’est pas de savoir s’il faut une analyse de double matérialité, mais si elle tiendra face à l’auditeur.")},
  {l:"compare",neutral:true,h:_("How each side is scored","Comment chaque volet est évalué"),
   left:{h:_("Impacts","Impacts"),items:_(["Negative: scale, scope and irremediable character","Positive: scale and scope only","Likelihood only for potential impacts; actual impacts are happening"],["Négatifs : ampleur, portée et caractère irrémédiable","Positifs : ampleur et portée seulement","La probabilité seulement pour les impacts potentiels ; les impacts réels sont en cours"])},
   right:{h:_("Risks and opportunities","Risques et opportunités"),items:_(["Size of the financial effect on revenue, costs, assets or cost of capital","Likelihood","Short (under 1 year), medium (1–5) and long term (over 5)"],["L’ampleur de l’effet financier sur le chiffre d’affaires, les coûts, les actifs ou le coût du capital","La probabilité","Court terme (moins d’un an), moyen (1 à 5 ans) et long terme (plus de 5 ans)"])}},
  {l:"big",kick:_("The aggregation rule","La règle d’agrégation"),big:_("No single supplier’s packaging waste is material. The waste of 400 suppliers together may well be.","Les déchets d’emballage d’un seul fournisseur ne sont pas matériels. Ceux de 400 fournisseurs ensemble peuvent très bien l’être."),sub:_("ESRS 1 asks companies to consider whether impacts that are small one by one add up to something significant across the value chain.","ESRS 1 demande aux entreprises d’examiner si des impacts faibles un par un deviennent significatifs à l’échelle de la chaîne de valeur.")}
 ]},
 {k:"multi",q:_("Merova is assessing a potential negative impact: forced overtime at a new Turkish supplier, not yet observed. Which criteria apply? Select all that apply.","Merova évalue un impact négatif potentiel : des heures supplémentaires forcées chez un nouveau fournisseur turc, pas encore constatées. Quels critères s’appliquent ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Scale","Scope","Irremediable character","Likelihood","Size of the financial effect"],["Ampleur","Portée","Caractère irrémédiable","Probabilité","Ampleur de l’effet financier"]),a:[0,1,2,3],
  w:_("All three severity criteria plus likelihood, because the impact has not happened yet. Financial effect belongs to the other side of the assessment.","Les trois critères de gravité plus la probabilité, puisque l’impact ne s’est pas encore produit. L’effet financier relève de l’autre volet de l’analyse.")},
 {k:"mcq",q:_("Dye runoff from Merova’s Turkish suppliers is contaminating a river now. How is it scored?","Les rejets de teinture des fournisseurs turcs de Merova contaminent une rivière en ce moment. Comment l’évaluer ?"),
  o:_(["Severity and likelihood","Severity only: scale, scope and irremediable character, since the impact is actual","Likelihood only","It cannot be scored without financial data"],["Gravité et probabilité","La gravité seulement : ampleur, portée et caractère irrémédiable, puisque l’impact est réel","La probabilité seulement","Impossible à évaluer sans données financières"]),a:1,
  w:_("An actual impact has a likelihood of one. Adding a probability score would understate it.","Un impact réel a une probabilité de un. Ajouter une note de probabilité le sous-estimerait.")}
 ]},

{id:"c6m1l3",min:10,t:_("One process, two frameworks","Un processus, deux référentiels"),
 goals:_(["Design one assessment that serves both ESRS and ISSB","Use the four-quadrant view to decide responses","Answer an investor who questions an impact-only topic"],["Concevoir une analyse qui serve à la fois les ESRS et l’ISSB","Utiliser la vue en quatre quadrants pour décider des réponses","Répondre à un investisseur qui conteste un sujet matériel seulement côté impact"]),
 steps:[
 {k:"vis",v:"deck",h:_("Run once, use twice","Une seule analyse, deux usages"),
  slides:[
  {l:"flow",h:_("Four layers","Quatre couches"),steps:[
    {h:_("Shared foundation","Socle commun"),p:_("One long-list of impacts, risks and opportunities, one stakeholder map, one value chain scope.","Une seule longue liste d’impacts, risques et opportunités, une cartographie des parties prenantes, un périmètre de chaîne de valeur.")},
    {h:_("Financial assessment","Analyse financière"),p:_("Magnitude and likelihood of risks and opportunities. Serves the ISSB view and the ESRS financial side.","Ampleur et probabilité des risques et opportunités. Sert la vue ISSB et le volet financier des ESRS.")},
    {h:_("Impact assessment","Analyse d’impact"),p:_("Severity and likelihood of impacts. The additional layer the ESRS require.","Gravité et probabilité des impacts. La couche supplémentaire exigée par les ESRS.")},
    {h:_("Two outputs","Deux résultats"),p:_("The full double materiality result for the CSRD, and the financial subset for investors using ISSB.","Le résultat complet de double matérialité pour la CSRD, et le sous-ensemble financier pour les investisseurs qui utilisent l’ISSB.")}]},
  {l:"compare",neutral:true,h:_("Where the two frameworks agree and differ","Où les deux référentiels convergent et divergent"),
   left:{h:_("Converge","Convergent"),items:_(["Climate risk and its financial effects","Governance of sustainability","Risk management processes","Much of the metric set"],["Le risque climatique et ses effets financiers","La gouvernance de la durabilité","Les processus de gestion des risques","Une grande partie des indicateurs"])},
   right:{h:_("Diverge","Divergent"),items:_(["Impacts with no financial link","Who the report is for","The documentation of the impact assessment"],["Les impacts sans lien financier","À qui s’adresse le rapport","La documentation de l’analyse d’impact"])}}
 ]},
 {k:"vis",v:"mind",h:_("Four quadrants, four responses","Quatre quadrants, quatre réponses"),
  center:_("Material for whom?","Matériel pour qui ?"),
  branches:[
   {h:_("Both","Les deux"),ic:"target",p:_("Supply chain labour, climate transition, packaging waste. A full strategic response and disclosure.","Le travail dans la chaîne d’approvisionnement, la transition climatique, les déchets d’emballage. Une réponse stratégique complète et une publication.")},
   {h:_("Financial only","Financier seulement"),ic:"coin",p:_("Cybersecurity, data privacy, access to green finance. Managed as business risks; the impact side is monitored.","La cybersécurité, la protection des données, l’accès au financement vert. Gérés comme risques d’entreprise ; le volet impact est suivi.")},
   {h:_("Impact only","Impact seulement"),ic:"eye",p:_("Community dependence in Portugal, biodiversity beyond Tier 1. Disclosed under ESRS with a proportionate response; absent from the ISSB view.","La dépendance d’une communauté au Portugal, la biodiversité au-delà du rang 1. Publiés selon les ESRS avec une réponse proportionnée ; absents de la vue ISSB.")},
   {h:_("Neither","Aucun"),ic:"x",p:_("Corporate volunteering, office recycling. Not material; can still exist as programmes, just not as strategy.","Le bénévolat d’entreprise, le tri au bureau. Non matériels ; ils peuvent exister comme programmes, pas comme stratégie.")}]},
 {k:"mcq",q:_("An investor asks why community dependence in Portugal is in Merova’s material topics when it “doesn’t affect financial performance”. What is the best answer?","Un investisseur demande pourquoi la dépendance d’une communauté portugaise figure parmi les sujets matériels de Merova alors qu’elle « n’affecte pas la performance financière ». Quelle est la meilleure réponse ?"),
  o:_(["Agree and remove it","Explain that the ESRS make it material on impact alone, and that the strategic response is proportionate and separate from the materiality finding","Say that it will become financially material soon","Move it to an appendix"],["Être d’accord et le retirer","Expliquer que les ESRS le rendent matériel sur le seul critère d’impact, et que la réponse stratégique est proportionnée et distincte du constat de matérialité","Dire qu’il deviendra bientôt financièrement matériel","Le déplacer en annexe"]),a:1,
  w:_("Materiality and response are two decisions. Something can be material and still need only a modest response.","Matérialité et réponse sont deux décisions distinctes. Un sujet peut être matériel et n’appeler qu’une réponse modeste.")},
 {k:"match",q:_("Place each Merova topic in its quadrant.","Placez chaque sujet de Merova dans son quadrant."),
  pairs:_([["Labour conditions at Tier 1 suppliers","Material for both"],["Ransomware attack on the e-commerce site","Financial only"],["Air quality near Bangladeshi dye houses","Impact only"],["Staff charity day","Neither"]],[["Les conditions de travail chez les fournisseurs de rang 1","Matériel pour les deux"],["Une attaque par rançongiciel du site marchand","Financier seulement"],["La qualité de l’air près des teintureries bangladaises","Impact seulement"],["La journée caritative du personnel","Aucun"]]),
  w:_("Topics can migrate. Air quality near dye houses could move into “both” if buyers or due diligence rules start to act on it.","Les sujets peuvent migrer. La qualité de l’air près des teintureries pourrait passer dans « les deux » si les acheteurs ou le droit du devoir de vigilance s’en saisissent.")}
 ]},

{id:"c6m1l4",min:9,t:_("From compliance to strategy","De la conformité à la stratégie"),
 goals:_(["Trace every target and KPI back to a material topic","Spot the three failure modes of materiality practice","Know when to reassess between annual cycles"],["Relier chaque objectif et indicateur à un sujet matériel","Repérer les trois défaillances des analyses de matérialité","Savoir quand réévaluer entre deux cycles annuels"]),
 steps:[
 {k:"vis",v:"deck",h:_("Materiality drives everything after it","La matérialité commande tout ce qui suit"),
  slides:[
  {l:"flow",h:_("The cascade","La cascade"),steps:[
    {h:_("Assessment","Analyse"),p:_("Finds the significant impacts, risks and opportunities.","Identifie les impacts, risques et opportunités significatifs.")},
    {h:_("Material topics","Sujets matériels"),p:_("The confirmed list.","La liste confirmée.")},
    {h:_("Strategy","Stratégie"),p:_("Built around those topics only.","Construite autour de ces seuls sujets.")},
    {h:_("Targets and KPIs","Objectifs et indicateurs"),p:_("Each one anchored to a material topic.","Chacun ancré dans un sujet matériel.")},
    {h:_("Reporting","Reporting"),p:_("Performance against the material topics.","La performance sur les sujets matériels.")}]},
  {l:"icons",h:_("Three ways it goes wrong","Trois façons de se tromper"),items:[
    {ic:"chart",h:_("Topic inflation","L’inflation de sujets"),p:_("Twenty-five material topics. Test: can leadership name the top five without the report?","Vingt-cinq sujets matériels. Test : la direction peut-elle citer les cinq premiers sans le rapport ?")},
    {ic:"search",h:_("Self-selection","L’autosélection"),p:_("The material topics match existing programmes exactly. Test: did any topic require new investment?","Les sujets matériels correspondent exactement aux programmes existants. Test : un sujet a-t-il exigé un nouvel investissement ?")},
    {ic:"eye",h:_("Stakeholder theatre","Le théâtre des parties prenantes"),p:_("Engagement happened, nothing changed. Test: name one score that moved because of stakeholder input.","Le dialogue a eu lieu, rien n’a changé. Test : citer une note qui a bougé grâce aux parties prenantes.")}]}
 ]},
 {k:"multi",q:_("Merova’s last assessment found 24 material topics, all matching programmes already running, and no stakeholder input changed a rating. Which failure modes are present? Select all that apply.","La dernière analyse de Merova a trouvé 24 sujets matériels, tous alignés sur des programmes existants, et aucune contribution des parties prenantes n’a changé une note. Quelles défaillances sont présentes ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Topic inflation","Self-selection","Stakeholder theatre","Aggregation failure"],["L’inflation de sujets","L’autosélection","Le théâtre des parties prenantes","Un défaut d’agrégation"]),a:[0,1,2],
  w:_("All three at once, which is common. Nothing in the description tells us about aggregation.","Les trois à la fois, ce qui est fréquent. Rien dans la description ne renseigne sur l’agrégation.")},
 {k:"sort",q:_("Which events should trigger a reassessment before the next annual cycle?","Quels événements doivent déclencher une réévaluation avant le prochain cycle annuel ?"),cats:_(["Trigger now","Wait for the annual cycle"],["Réévaluer maintenant","Attendre le cycle annuel"]),
  items:[[_("Merova acquires a footwear manufacturer","Merova rachète un fabricant de chaussures"),0],[_("A factory fire at a Tier 1 supplier","Un incendie dans l’usine d’un fournisseur de rang 1"),0],[_("A new ESG rating agency methodology","Une nouvelle méthodologie d’agence de notation"),1],[_("Merova enters a new sourcing country","Merova s’approvisionne dans un nouveau pays"),0],[_("A minor update to the GRI glossary","Une mise à jour mineure du glossaire GRI"),1]],
  w:_("Changes to the business itself or to the severity of an impact cannot wait twelve months. Methodology tweaks usually can.","Les changements de l’activité elle-même ou de la gravité d’un impact ne peuvent pas attendre douze mois. Les ajustements de méthode, en général, si.")}
 ]}
],
quiz:[
 {q:_("What is the core distinction between financial and impact materiality?","Quelle est la distinction essentielle entre matérialité financière et d’impact ?"),o:_(["Past versus future","Effects on the company versus the company’s effects on people and the environment","Quantitative versus qualitative","EU versus US"],["Passé contre avenir","Les effets sur l’entreprise contre les effets de l’entreprise sur les personnes et l’environnement","Quantitatif contre qualitatif","UE contre États-Unis"]),a:1,w:_("Outside in, inside out.","De l’extérieur vers l’intérieur, et l’inverse.")},
 {q:_("Which criteria apply to a potential negative impact under ESRS?","Quels critères s’appliquent à un impact négatif potentiel selon les ESRS ?"),o:_(["Scale only","Scale, scope, irremediable character and likelihood","Likelihood only","Financial effect"],["L’ampleur seulement","Ampleur, portée, caractère irrémédiable et probabilité","La probabilité seulement","L’effet financier"]),a:1,w:_("Actual impacts drop the likelihood criterion.","Les impacts réels n’ont pas de critère de probabilité.")},
 {q:_("What does the aggregation rule in ESRS 1 require?","Qu’exige la règle d’agrégation d’ESRS 1 ?"),o:_(["Adding all topics into one score","Considering whether small impacts add up to a material one across the value chain","Reporting only aggregated data","Averaging across countries"],["Additionner tous les sujets en une note","Examiner si des impacts faibles deviennent matériels à l’échelle de la chaîne de valeur","Ne publier que des données agrégées","Faire la moyenne entre pays"]),a:1,w:_("400 suppliers’ packaging waste is the example.","Les déchets d’emballage de 400 fournisseurs en sont l’exemple.")},
 {q:_("Does Merova remain in CSRD scope after the 2026 Omnibus?","Merova reste-t-elle dans le champ de la CSRD après l’Omnibus de 2026 ?"),o:_(["No, listed companies left the scope","Yes, with 8,000 employees and €1.8bn turnover it exceeds both thresholds","Only if it opts in","Only its Portuguese subsidiary"],["Non, les sociétés cotées sont sorties du champ","Oui, avec 8 000 salariés et 1,8 Md€ elle dépasse les deux seuils","Seulement si elle choisit d’y entrer","Seulement sa filiale portugaise"]),a:1,w:_("Over 1,000 employees and over €450m turnover.","Plus de 1 000 salariés et plus de 450 M€.")},
 {q:_("What is dynamic materiality?","Qu’est-ce que la matérialité dynamique ?"),o:_(["Changing the method every year","Recognising that topics move as regulation, science and the business change, with reassessment at least annually and after major events","A matrix that animates","Letting investors decide"],["Changer de méthode chaque année","Reconnaître que les sujets évoluent avec la réglementation, la science et l’activité, avec une réévaluation au moins annuelle et après les événements majeurs","Une matrice animée","Laisser les investisseurs décider"]),a:1,w:_("Biodiversity is the textbook example.","La biodiversité en est l’exemple type.")}
]};

M[1] = {id:"c6m2", t:_("Running the assessment","Mener l’analyse"),
lessons:[
{id:"c6m2l1",min:10,t:_("Who to involve, and how","Qui impliquer, et comment"),
 goals:_(["Map stakeholders by influence and by knowledge of impacts","Pick engagement methods that fit each group","Design questions that surface what you did not expect"],["Cartographier les parties prenantes selon leur influence et leur connaissance des impacts","Choisir des méthodes de dialogue adaptées à chaque groupe","Concevoir des questions qui font émerger l’inattendu"]),
 steps:[
 {k:"vis",v:"deck",h:_("Commercial power is not knowledge","Le poids commercial n’est pas la connaissance"),
  slides:[
  {l:"compare",neutral:true,h:_("Two ways to rank stakeholders","Deux façons de classer les parties prenantes"),
   left:{h:_("Commercial ranking","Classement commercial"),items:_(["By revenue, buying power or regulatory authority","Investors and big customers at the top"],["Par chiffre d’affaires, pouvoir d’achat ou autorité réglementaire","Investisseurs et grands clients en tête"])},
   right:{h:_("Materiality ranking","Classement pour la matérialité"),items:_(["By knowledge of impacts and risks","Supply chain workers near the top: no leverage, but direct experience"],["Par la connaissance des impacts et des risques","Les travailleurs de la chaîne d’approvisionnement près du sommet : aucun levier, mais une expérience directe"])}},
  {l:"bars",h:_("Methods: reach against depth","Méthodes : portée contre profondeur"),rows:[
    {lab:_("Online survey","Enquête en ligne"),v:30,val:_("Many people, shallow answers","Beaucoup de monde, réponses superficielles")},
    {lab:_("Focus group","Groupe de discussion"),v:60,val:_("Employees by site, community representatives","Salariés par site, représentants des communautés")},
    {lab:_("One-to-one interview","Entretien individuel"),v:80,val:_("Investors, board, regulators","Investisseurs, conseil, régulateurs")},
    {lab:_("Expert panel","Panel d’experts"),v:85,val:_("Emerging or technical topics","Sujets émergents ou techniques")},
    {lab:_("Multi-stakeholder workshop","Atelier multipartite"),v:100,val:_("Highest quality, highest effort","Meilleure qualité, effort maximal")}],
   note:_("Bar length shows depth of insight. Most good assessments combine three or four methods.","La longueur indique la profondeur. La plupart des bonnes analyses combinent trois ou quatre méthodes.")},
  {l:"compare",neutral:true,h:_("Question design","La conception des questions"),
   left:{h:_("Rating scale","Échelle de notation"),items:_(["“Rate these 18 topics from 1 to 5.”","Easy to aggregate","Only finds what was already on the list"],["« Notez ces 18 sujets de 1 à 5. »","Facile à agréger","Ne trouve que ce qui figurait déjà sur la liste"])},
   right:{h:_("Open question","Question ouverte"),items:_(["“Which three issues concern you most about Merova? Why?”","Surfaces the unexpected","Harder to analyse"],["« Quels sont les trois sujets qui vous préoccupent le plus chez Merova ? Pourquoi ? »","Fait émerger l’inattendu","Plus difficile à analyser"])}}
 ]},
 {k:"match",q:_("Match each Merova stakeholder group to the best method.","Associez chaque groupe de parties prenantes de Merova à la meilleure méthode."),
  pairs:_([["Top 20 institutional shareholders","One-to-one interviews"],["Tier 1 factory workers in Bangladesh","Focus groups run by a trusted local NGO"],["4,000 store and logistics employees","Survey with follow-up focus groups"],["Climate and human rights specialists","Expert panel"]],[["Les 20 premiers actionnaires institutionnels","Entretiens individuels"],["Les ouvriers des usines de rang 1 au Bangladesh","Groupes de discussion animés par une ONG locale de confiance"],["4 000 salariés des magasins et de la logistique","Enquête suivie de groupes de discussion"],["Spécialistes du climat et des droits humains","Panel d’experts"]]),
  w:_("Workers will not speak freely in a session run by the buyer or by factory management. The trusted intermediary is part of the method.","Les ouvriers ne parleront pas librement dans une séance animée par l’acheteur ou la direction de l’usine. L’intermédiaire de confiance fait partie de la méthode.")},
 {k:"mcq",q:_("Why must supply chain workers be included even though they have no influence over Merova?","Pourquoi faut-il inclure les travailleurs de la chaîne d’approvisionnement alors qu’ils n’ont aucune influence sur Merova ?"),
  o:_(["CSRD requires a quota of workers","They have direct knowledge of the impacts the assessment is trying to measure","They are future customers","Investors require it"],["La CSRD impose un quota de travailleurs","Ils ont une connaissance directe des impacts que l’analyse cherche à mesurer","Ce sont de futurs clients","Les investisseurs l’exigent"]),a:1,
  w:_("Leaving them out systematically undercounts impact materiality.","Les exclure sous-évalue systématiquement la matérialité d’impact.")}
 ]},

{id:"c6m2l2",min:10,t:_("Engaging across three sourcing countries","Dialoguer dans trois pays d’approvisionnement"),
 goals:_(["Explain why one engagement design cannot fit all geographies","Adapt the method to Bangladesh, Turkey and Portugal","Combine findings without losing local differences"],["Expliquer pourquoi un même dispositif ne convient pas à toutes les géographies","Adapter la méthode au Bangladesh, à la Turquie et au Portugal","Réunir les résultats sans perdre les différences locales"]),
 steps:[
 {k:"vis",v:"deck",h:_("Amsterdam methods do not work in Chittagong","Les méthodes d’Amsterdam ne marchent pas à Chittagong"),
  slides:[
  {l:"icons",h:_("Three things that change by country","Trois choses qui changent selon le pays"),items:[
    {ic:"alert",h:_("Power and retaliation","Pouvoir et représailles"),p:_("Workers in export factories may face real consequences for speaking to a buyer.","Les ouvriers des usines exportatrices peuvent subir de vraies conséquences s’ils parlent à un acheteur.")},
    {ic:"globe",h:_("Who you can work through","Avec qui travailler"),p:_("The NGOs, unions and civil society that exist differ from one country to the next.","Les ONG, syndicats et organisations de la société civile diffèrent d’un pays à l’autre.")},
    {ic:"doc",h:_("Language","Langage"),p:_("“Materiality” means nothing on a factory floor. Questions must be about daily working life.","« Matérialité » ne veut rien dire dans un atelier. Les questions doivent porter sur la vie de travail quotidienne.")}]},
  {l:"compare",neutral:true,h:_("Bangladesh and Portugal","Bangladesh et Portugal"),
   left:{h:_("Bangladesh","Bangladesh"),items:_(["Unions restricted in export processing zones","A record of dismissals after workers spoke to buyers","Strong NGO networks trusted by workers","Mixed literacy: surveys alone will not work"],["Syndicats restreints dans les zones franches d’exportation","Des licenciements documentés après des échanges avec des acheteurs","De solides réseaux d’ONG en qui les ouvriers ont confiance","Une alphabétisation inégale : les enquêtes seules ne suffisent pas"])},
   right:{h:_("Portugal","Portugal"),items:_(["Full EU legal protection and working enforcement","Unions and works councils can be engaged directly","Standard surveys and interviews work","The baseline against which the others are adjusted"],["Pleine protection juridique européenne et contrôle effectif","Syndicats et comités d’entreprise peuvent être consultés directement","Enquêtes et entretiens classiques fonctionnent","La référence à partir de laquelle on ajuste les autres"])}},
  {l:"bars",h:_("What each country raised first","Ce que chaque pays a soulevé en premier"),rows:[
    {lab:_("Bangladesh","Bangladesh"),v:100,val:_("Freedom of association and safety (ESRS S2)","Liberté syndicale et sécurité (ESRS S2)")},
    {lab:_("Turkey","Turquie"),v:85,val:_("Pay for migrant workers (ESRS S2)","La rémunération des travailleurs migrants (ESRS S2)")},
    {lab:_("Portugal","Portugal"),v:60,val:_("Contract security and pay in Merova’s own sites (ESRS S1)","La sécurité des contrats et la rémunération sur les sites de Merova (ESRS S1)")}],
   note:_("All three point to labour as material. The impacts behind that label, and the right responses, are different in each place.","Les trois désignent le travail comme matériel. Les impacts derrière cette étiquette, et les bonnes réponses, diffèrent selon le lieu.")}
 ]},
 {k:"sort",q:_("Which engagement design fits each country?","Quel dispositif convient à chaque pays ?"),cats:_(["Bangladesh","Turkey","Portugal"],["Bangladesh","Turquie","Portugal"]),
  items:[[_("Worker focus groups run off-site by a trusted NGO, with no factory managers present","Des groupes d’ouvriers animés hors site par une ONG de confiance, sans la direction de l’usine"),0],[_("Interviews in Arabic and Kurdish with Syrian migrant workers through a refugee organisation","Des entretiens en arabe et en kurde avec des travailleurs syriens via une association de réfugiés"),1],[_("A meeting with the works council at the owned distribution centre","Une réunion avec le comité d’entreprise du centre de distribution détenu"),2],[_("An anonymous phone line in Bangla promoted through worker associations","Une ligne téléphonique anonyme en bangla relayée par les associations d’ouvriers"),0]],
  w:_("The aim is the same quality of input everywhere. Getting there takes different routes.","L’objectif est la même qualité d’information partout. Pour y parvenir, les chemins diffèrent.")},
 {k:"mcq",q:_("After engagement, Merova’s team proposes one combined score for “labour standards”. What is lost?","Après le dialogue, l’équipe de Merova propose une note unique pour « normes sociales ». Qu’est-ce qui se perd ?"),
  o:_(["Nothing: one label is clearer","The fact that severity and the right response differ by country, so the strategy would aim at an average that exists nowhere","Comparability with peers","The investor view"],["Rien : une seule étiquette est plus claire","Le fait que la gravité et la bonne réponse diffèrent selon le pays : la stratégie viserait une moyenne qui n’existe nulle part","La comparabilité avec les pairs","La vue des investisseurs"]),a:1,
  w:_("Keep the topic, but keep the country-level scores beneath it.","Garder le sujet, mais conserver les notes par pays en dessous.")}
 ]},

{id:"c6m2l3",min:10,t:_("Local context before you score","Le contexte local avant de noter"),
 goals:_(["Explain why the same topic scores differently by place","Use five local inputs before scoring","Read the evidence behind three Merova scores"],["Expliquer pourquoi un même sujet se note différemment selon le lieu","Utiliser cinq éléments locaux avant de noter","Lire les éléments derrière trois notes de Merova"]),
 steps:[
 {k:"vis",v:"deck",h:_("Same category, different score","Même catégorie, note différente"),
  slides:[
  {l:"bars",h:_("Pay in Bangladesh’s garment sector, per month","La rémunération dans la confection au Bangladesh, par mois"),rows:[
    {lab:_("Legal minimum wage (set in 2023)","Salaire minimum légal (fixé en 2023)"),v:54,val:_("BDT 12,500, about €105","12 500 BDT, environ 105 €")},
    {lab:_("Living wage estimate, Dhaka","Estimation du salaire vital, Dhaka"),v:100,val:_("About BDT 23,000","Environ 23 000 BDT")}],
   note:_("A gap of about 84% between the legal minimum and a living wage. For workers paid the minimum, this is an actual impact, not a potential one.","Un écart d’environ 84 % entre le minimum légal et un salaire vital. Pour les ouvriers payés au minimum, c’est un impact réel, pas potentiel.")},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("The Gediz basin, Turkey","Le bassin du Gediz, Turquie"),meta:_("Merova’s main Turkish dyeing cluster","Le principal pôle de teinture turc de Merova"),
   facts:_(["Agriculture and textile dyeing compete for scarce water","WWF Turkey and local groups have documented heavy-metal pollution from textile effluent","Communities downstream report health effects"],["L’agriculture et la teinture textile se disputent une eau rare","WWF Turquie et des associations locales ont documenté une pollution aux métaux lourds liée aux effluents textiles","Les communautés en aval signalent des effets sur la santé"]),
   lesson:_("This impact never appears in a long-list built from standards and peer reports alone. It shows up only when someone looks at the basin.","Cet impact n’apparaît jamais dans une longue liste construite à partir des seules normes et des rapports des pairs. Il n’apparaît que si quelqu’un regarde le bassin.")},
  {l:"flow",h:_("Five inputs before scoring any country","Cinq éléments avant de noter un pays"),steps:[
    {h:_("Legal floor","Le plancher légal"),p:_("Local law compared with ILO and living-wage standards. The gap sets the baseline severity.","Le droit local comparé aux normes de l’OIT et au salaire vital. L’écart fixe la gravité de départ.")},
    {h:_("Ecosystem fragility","La fragilité des écosystèmes"),p:_("Water stress, biodiversity, air quality. Drives irremediable character.","Stress hydrique, biodiversité, qualité de l’air. Détermine le caractère irrémédiable.")},
    {h:_("Community dependence","La dépendance des communautés"),p:_("How much the local economy relies on the operation. Drives scale and scope.","À quel point l’économie locale dépend de l’activité. Détermine ampleur et portée.")},
    {h:_("Enforcement","Le contrôle"),p:_("What is enforced, not what is written.","Ce qui est appliqué, pas ce qui est écrit.")},
    {h:_("Civil society","La société civile"),p:_("Who holds data and standing in that place.","Qui détient des données et une légitimité sur place.")}]}
 ]},
 {k:"num",q:_("A living wage of BDT 23,000 against a minimum of BDT 12,500. By what percentage does the living wage exceed the minimum? (Round to the nearest whole number.)","Un salaire vital de 23 000 BDT face à un minimum de 12 500 BDT. De quel pourcentage le salaire vital dépasse-t-il le minimum ? (Arrondissez à l’unité.)"),
  a:84, tol:1, unit:_("%","%"),
  h:_("(23,000 − 12,500) ÷ 12,500","(23 000 − 12 500) ÷ 12 500"),
  w:_("84%. A target pegged to legal compliance would leave that whole gap untouched.","84 %. Un objectif calé sur la conformité légale laisserait tout cet écart intact.")},
 {k:"match",q:_("Which local input does each piece of evidence feed?","Quel élément local chaque information alimente-t-elle ?"),
  pairs:_([["Bangladesh’s labour law excludes unions from export zones","Legal floor"],["The Gediz basin is classed as highly water-stressed","Ecosystem fragility"],["One supplier employs a third of a Portuguese town","Community dependence"],["Labour inspectors visit factories rarely in practice","Enforcement"]],[["Le droit du travail bangladais exclut les syndicats des zones d’exportation","Plancher légal"],["Le bassin du Gediz est classé en fort stress hydrique","Fragilité des écosystèmes"],["Un fournisseur emploie un tiers d’une ville portugaise","Dépendance des communautés"],["Les inspecteurs du travail visitent rarement les usines en pratique","Contrôle"]]),
  w:_("Applied the same way for every country, these five inputs make scores comparable and defensible.","Appliqués de la même façon dans chaque pays, ces cinq éléments rendent les notes comparables et défendables.")}
 ]},

{id:"c6m2l4",min:11,t:_("Long-listing and scoring","Longue liste et notation"),
 goals:_(["Build a long-list from five sources","Score impacts and financial effects with a rubric","Choose and document a materiality threshold"],["Construire une longue liste à partir de cinq sources","Noter impacts et effets financiers avec une grille","Choisir et documenter un seuil de matérialité"]),
 steps:[
 {k:"vis",v:"deck",h:_("From 60 candidates to a defensible list","De 60 candidats à une liste défendable"),
  slides:[
  {l:"icons",h:_("Five sources for the long-list","Cinq sources pour la longue liste"),items:[
    {ic:"doc",h:_("ESRS topics","Sujets ESRS"),p:_("E1–E5, S1–S4 and G1 as a checklist.","E1 à E5, S1 à S4 et G1 comme liste de contrôle.")},
    {ic:"factory",h:_("Sector guidance","Guides sectoriels"),p:_("SASB’s apparel and retail standards.","Les normes SASB de l’habillement et de la distribution.")},
    {ic:"chart",h:_("Peers","Pairs"),p:_("Topics disclosed by comparable retailers.","Les sujets publiés par des distributeurs comparables.")},
    {ic:"eye",h:_("Stakeholders","Parties prenantes"),p:_("What surveys, interviews and focus groups raised.","Ce qu’ont soulevé enquêtes, entretiens et groupes de discussion.")},
    {ic:"alert",h:_("Internal risk","Risques internes"),p:_("Management’s knowledge of operational and regulatory risks.","La connaissance des risques opérationnels et réglementaires par la direction.")}]},
  {l:"compare",neutral:true,h:_("Three ways to set the threshold","Trois façons de fixer le seuil"),
   left:{h:_("Options","Options"),items:_(["Absolute score, for example 9 out of 16","Percentile, for example the top quarter","Governance override by the steering committee"],["Note absolue, par exemple 9 sur 16","Percentile, par exemple le premier quart","Dérogation décidée par le comité de pilotage"])},
   right:{h:_("Risks","Risques"),items:_(["Mechanical, may not fit the sector","Relative: may make weak topics material, or drop strong ones","Subjective unless documented"],["Mécanique, peut ne pas convenir au secteur","Relatif : peut rendre matériels des sujets faibles, ou en écarter de forts","Subjectif sauf s’il est documenté"])}},
  {l:"bars",h:_("Merova scoring extract","Extrait de la notation de Merova"),rows:[
    {lab:_("Labour standards, Tier 1","Normes sociales, rang 1"),v:95,val:_("Impact high · financial high → material","Impact élevé · financier élevé → matériel")},
    {lab:_("Packaging waste","Déchets d’emballage"),v:80,val:_("Impact high · financial medium → material","Impact élevé · financier moyen → matériel")},
    {lab:_("Climate transition","Transition climatique"),v:80,val:_("Impact medium · financial high → material","Impact moyen · financier élevé → matériel")},
    {lab:_("Community dependence, Portugal","Dépendance d’une communauté, Portugal"),v:60,val:_("Impact high · financial low → material on impact","Impact élevé · financier faible → matériel côté impact")},
    {lab:_("Cybersecurity","Cybersécurité"),v:60,val:_("Impact low · financial high → material on finance","Impact faible · financier élevé → matériel côté financier")},
    {lab:_("Office sustainability","Durabilité des bureaux"),v:15,val:_("Low · low → not material","Faible · faible → non matériel")}]}
 ]},
 {k:"mcq",q:_("What is the main risk of using only a percentile threshold, such as “the top 25% are material”?","Quel est le principal risque d’un seuil uniquement en percentile, comme « les 25 % du haut sont matériels » ?"),
  o:_(["It produces too many topics","It is relative, so it can make low-scoring topics material or drop high-scoring ones depending on the rest of the list","Auditors do not accept percentiles","It ignores stakeholders"],["Il produit trop de sujets","Il est relatif : il peut rendre matériels des sujets peu notés ou en écarter de très notés selon le reste de la liste","Les auditeurs refusent les percentiles","Il ignore les parties prenantes"]),a:1,
  w:_("Best practice is an absolute threshold, with documented overrides for specific exceptions.","La bonne pratique est un seuil absolu, avec des dérogations documentées pour des exceptions précises.")},
 {k:"order",q:_("Put the assessment steps in order.","Remettez les étapes de l’analyse dans l’ordre."),
  items:_(["Build the long-list from five sources","Gather local context for each country","Score impacts and financial effects","Apply the documented threshold","Validate with management and the board"],["Construire la longue liste à partir de cinq sources","Rassembler le contexte local de chaque pays","Noter impacts et effets financiers","Appliquer le seuil documenté","Valider avec la direction et le conseil"]),
  w:_("Context comes before scoring, not after. Scores set without it are hard to defend and harder to correct.","Le contexte vient avant la notation, pas après. Des notes fixées sans lui sont difficiles à défendre, et encore plus à corriger.")}
 ]},

{id:"c6m2l5",min:9,t:_("The matrix: what it shows and hides","La matrice : ce qu’elle montre et ce qu’elle cache"),
 goals:_(["Read a double materiality matrix","Name its three limitations","Know why the underlying documentation matters more than the chart"],["Lire une matrice de double matérialité","Citer ses trois limites","Savoir pourquoi la documentation sous-jacente compte plus que le graphique"]),
 steps:[
 {k:"vis",v:"deck",h:_("A communication tool, not an analysis","Un outil de communication, pas une analyse"),
  slides:[
  {l:"icons",h:_("Three limitations","Trois limites"),items:[
    {ic:"chart",h:_("Collapse","Écrasement"),p:_("Rich scores reduced to two coordinates. Two topics in the same spot may have got there for very different reasons.","Des notes riches réduites à deux coordonnées. Deux sujets au même endroit peuvent y être pour des raisons très différentes.")},
    {ic:"target",h:_("False precision","Fausse précision"),p:_("Scores of 10 and 11 look different on the chart. Within the margin of judgment, they are the same.","Des notes de 10 et 11 semblent différentes sur le graphique. Dans la marge de jugement, elles sont identiques.")},
    {ic:"clock",h:_("No time axis","Pas d’axe du temps"),p:_("A topic material in 2035 looks the same as one material today.","Un sujet matériel en 2035 ressemble à un sujet matériel aujourd’hui.")}]},
  {l:"flow",h:_("Validation in three tiers","Une validation en trois niveaux"),steps:[
    {h:_("Management","Direction"),p:_("Does the result match operational knowledge?","Le résultat correspond-il à la connaissance opérationnelle ?")},
    {h:_("Board or ESG committee","Conseil ou comité ESG"),p:_("Confirms financially material topics and reviews the method.","Confirme les sujets financièrement matériels et examine la méthode.")},
    {h:_("External","Externe"),p:_("Expert review, the assurer’s look at the process, feedback to stakeholders.","Revue d’experts, examen du processus par l’auditeur, retour vers les parties prenantes.")}]}
 ]},
 {k:"mcq",q:_("Why do investors and assurers ask for the documentation behind the matrix?","Pourquoi investisseurs et auditeurs demandent-ils la documentation derrière la matrice ?"),
  o:_(["The chart is too small","Two coordinates hide which sub-topics, places and assumptions drove each score","Matrices are not allowed under ESRS","To check the colours"],["Le graphique est trop petit","Deux coordonnées cachent quels sous-sujets, lieux et hypothèses ont produit chaque note","Les matrices sont interdites par les ESRS","Pour vérifier les couleurs"]),a:1,
  w:_("The matrix is the summary. The scoring records are the evidence.","La matrice est le résumé. Les fiches de notation sont la preuve.")},
 {k:"spot",q:_("Notes from Merova’s steering committee. Tap the statements that over-read the matrix.","Notes du comité de pilotage de Merova. Touchez les affirmations qui surinterprètent la matrice."),
  sents:_(["Packaging sits slightly above cybersecurity, so it is clearly the bigger issue.","The matrix shows labour and climate as material on both axes.","Biodiversity is near the bottom, so we can ignore it for the next five years.","We should keep the scoring sheets with the matrix for the assurer.","Water and packaging are almost at the same point, so they must have the same drivers."],
          ["Les emballages sont un peu au-dessus de la cybersécurité, c’est donc clairement l’enjeu le plus important.","La matrice montre le travail et le climat comme matériels sur les deux axes.","La biodiversité est près du bas, on peut donc l’ignorer pendant cinq ans.","Nous devrions garder les fiches de notation avec la matrice pour l’auditeur.","L’eau et les emballages sont presque au même point, ils ont donc les mêmes causes."]),
  a:[0,2,4],
  w:_("False precision, no time axis and collapse, in that order. The other two statements are sound.","Fausse précision, absence d’axe du temps et écrasement, dans cet ordre. Les deux autres affirmations sont justes.")}
 ]}
],
quiz:[
 {q:_("Why include supply chain workers in materiality engagement?","Pourquoi inclure les travailleurs de la chaîne d’approvisionnement dans le dialogue ?"),o:_(["They have commercial power","They have direct knowledge of impacts","CSRD sets a quota","They are shareholders"],["Ils ont un poids commercial","Ils ont une connaissance directe des impacts","La CSRD impose un quota","Ce sont des actionnaires"]),a:1,w:_("Knowledge, not leverage.","La connaissance, pas le levier.")},
 {q:_("What is the risk of a percentile-only threshold?","Quel est le risque d’un seuil uniquement en percentile ?"),o:_(["Too few topics","It is relative, not absolute","Auditors ban it","It costs more"],["Trop peu de sujets","Il est relatif, pas absolu","Les auditeurs l’interdisent","Il coûte plus cher"]),a:1,w:_("Use an absolute threshold with documented overrides.","Utiliser un seuil absolu avec des dérogations documentées.")},
 {q:_("How should an actual impact be scored?","Comment noter un impact réel ?"),o:_(["Severity and likelihood","Severity only","Likelihood only","Financial effect only"],["Gravité et probabilité","Gravité seulement","Probabilité seulement","Effet financier seulement"]),a:1,w:_("It is happening, so likelihood is not a variable.","Il est en cours : la probabilité n’est pas une variable.")},
 {q:_("Which limitation explains why the matrix needs supporting documentation?","Quelle limite explique que la matrice ait besoin d’une documentation ?"),o:_(["Colour choice","Collapse of rich scores into two coordinates","It is too large","It lacks a title"],["Le choix des couleurs","L’écrasement de notes riches en deux coordonnées","Elle est trop grande","Elle n’a pas de titre"]),a:1,w:_("Position hides the reasons.","La position cache les raisons.")},
 {q:_("An investor says a topic Merova rated immaterial is critical. What should Merova do first?","Un investisseur juge critique un sujet que Merova a jugé non matériel. Que doit faire Merova d’abord ?"),o:_(["Add it immediately","Document the claim and its evidence, then decide whether it is a disagreement on facts or on values","Ignore it","Ask the rating agency"],["L’ajouter immédiatement","Documenter l’affirmation et ses preuves, puis voir s’il s’agit d’un désaccord sur les faits ou sur les valeurs","L’ignorer","Demander à l’agence de notation"]),a:1,w:_("Facts can be checked; values need a governance decision.","Les faits se vérifient ; les valeurs exigent une décision de gouvernance.")}
]};
})();
