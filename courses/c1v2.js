/* Course 1 rebuilt from the Ankaa Partners scripts (Course1_Module1..4_Script_Clean, MegaFab dossier) */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C1V2 = window.C1V2 || {modules:[]};
const MF=_("MegaFab","MegaFab");

/* ===================== MODULE 1 — What is ESG? ===================== */
M.modules[0]={id:"c1m1", t:_("What is ESG?","Qu’est-ce que l’ESG ?"),
lessons:[
/* ---------- 1.1 ---------- */
{id:"c1m1l1",min:9,t:_("Why ESG emerged","Pourquoi l’ESG est apparu"),
 goals:_(["See why the biggest corporate failures were unmanaged risks","Know where ESG came from and how big it is","Use one clear definition of ESG"],["Comprendre pourquoi les plus grands échecs d’entreprise étaient des risques non gérés","Savoir d’où vient l’ESG et quel poids il a pris","Utiliser une définition claire de l’ESG"]),
 steps:[
 {k:"vis",v:"deck",h:_("Risks the balance sheet couldn’t see","Des risques invisibles au bilan"),
  c:_("MegaFab has just received a letter from Penrith Capital asking it to document its material ESG risks before the investment is finalised.","MegaFab vient de recevoir une lettre de Penrith Capital qui lui demande de documenter ses risques ESG matériels avant de finaliser l’investissement."),
  slides:[
  {l:"bars",h:_("Five failures, all visible in advance (US$ billions)","Cinq échecs, tous visibles à l’avance (milliards de dollars)"),rows:[
    {lab:_("Enron, 2001 · accounting fraud","Enron, 2001 · fraude comptable"),v:74,val:_("$74bn lost by investors","74 Md$ perdus par les investisseurs")},
    {lab:_("BP Deepwater Horizon, 2010","BP Deepwater Horizon, 2010"),v:65,val:_("$65bn total cost","65 Md$ de coût total")},
    {lab:_("Volkswagen, 2015 · emissions fraud","Volkswagen, 2015 · fraude aux émissions"),v:30,val:_("$30bn+ fines and settlements","30 Md$+ d’amendes et d’accords")},
    {lab:_("Facebook / Cambridge Analytica, 2019","Facebook / Cambridge Analytica, 2019"),v:5,val:_("$5bn FTC fine","5 Md$ d’amende de la FTC")}],
   note:_("Rana Plaza, Bangladesh, 2013: 1,134 garment workers killed in a building already flagged as unsafe. The cost was human first, then commercial for the brands sourcing there.","Rana Plaza, Bangladesh, 2013 : 1 134 ouvriers du textile tués dans un bâtiment déjà signalé comme dangereux. Le coût a d’abord été humain, puis commercial pour les marques qui s’y approvisionnaient.")},
  {l:"big",kick:_("The common thread","Le point commun"),big:_("None of these risks were on the balance sheet.","Aucun de ces risques ne figurait au bilan."),sub:_("Volkswagen was publishing award-winning sustainability reports while the emissions fraud was running. Traditional financial analysis had a blind spot.","Volkswagen publiait des rapports de durabilité primés pendant que la fraude aux émissions se poursuivait. L’analyse financière classique avait un angle mort.")},
  {l:"timeline",h:_("Where ESG came from","D’où vient l’ESG"),ev:[
    {d:"2004",t:_("“Who Cares Wins”: a UN Global Compact report backed by major banks and investors argues that E, S and G factors affect financial performance, and coins the term ESG","« Who Cares Wins » : un rapport du Pacte mondial des Nations unies, soutenu par de grandes banques et investisseurs, défend que les facteurs E, S et G influencent la performance financière, et crée le terme ESG")},
    {d:"2012",t:_("Under $15 trillion of assets managed with sustainable or ESG criteria","Moins de 15 000 milliards de dollars d’actifs gérés selon des critères durables ou ESG")},
    {d:"2020",t:_("Over $35 trillion: roughly a third of professionally managed assets in the major markets","Plus de 35 000 milliards : environ un tiers des actifs gérés professionnellement sur les grands marchés")}]},
  {l:"big",kick:_("The definition to use","La définition à retenir"),big:_("ESG is a framework for spotting and measuring non-financial risks and opportunities that affect long-term business performance.","L’ESG est un cadre pour repérer et mesurer les risques et opportunités non financiers qui influencent la performance à long terme de l’entreprise."),sub:_("An analytical tool, not a values pledge. About measurement, not storytelling. It extends financial analysis; it does not replace it.","Un outil d’analyse, pas une profession de foi. De la mesure, pas du storytelling. Il prolonge l’analyse financière, il ne la remplace pas.")},
  {l:"compare",h:_("MegaFab today","MegaFab aujourd’hui"),
   left:{h:_("What the investor asks","Ce que demande l’investisseur"),items:_(["Documentation of material ESG risks","The management approach for each","Before the investment is finalised"],["Une documentation des risques ESG matériels","L’approche de gestion pour chacun","Avant la finalisation de l’investissement"])},
   right:{h:_("Where MegaFab starts from","Le point de départ de MegaFab"),items:_(["Missing: a sustainability report, ESG data and an ESG team","In place: four plants, in the UK, Germany, Vietnam and Thailand","In place: 46 years of operating practice, never written down"],["À construire : un rapport de durabilité, des données ESG et une équipe ESG","Déjà là : quatre usines, au Royaume-Uni, en Allemagne, au Vietnam et en Thaïlande","Déjà là : 46 ans de pratiques réelles, jamais formalisées"])}}
 ]},
 {k:"mcq",q:_("Which statement matches the definition of ESG used in this course?","Quelle phrase correspond à la définition de l’ESG utilisée dans ce cours ?"),
  o:_(["A public pledge that the company cares about the planet and its people","A framework to spot and measure non-financial risks and opportunities that affect long-term value","A set of environmental laws that every listed company must follow","A replacement for financial analysis in investment decisions"],["Un engagement public de l’entreprise envers la planète et les personnes","Un cadre pour repérer et mesurer les risques et opportunités non financiers qui pèsent sur la valeur","Un ensemble de lois environnementales que toute société cotée doit respecter","Un substitut à l’analyse financière dans les décisions d’investissement"]),a:1,
  w:_("ESG is an analytical tool. You don’t need to believe in sustainability as a cause to find it useful: you only need to accept that risks affect performance.","L’ESG est un outil d’analyse. Inutile d’adhérer à la durabilité comme cause pour le trouver utile : il suffit d’admettre que les risques influencent la performance.")},
 {k:"sort",q:_("Which force is speaking? Drag each sentence to the actor behind it.","Qui parle ? Glissez chaque phrase vers l’acteur qui la prononce."),cats:_(["Government","Investor","Customer","Talent"],["État","Investisseur","Client","Talents"]),
  items:[[_("“Large companies must report and have it verified.”","« Les grandes entreprises doivent publier et faire vérifier. »"),0],[_("“No data means unknown risk, so a higher cost of capital.”","« Pas de données, c’est un risque inconnu, donc un capital plus cher. »"),1],[_("“We must report our supply chain footprint, so we need your figures.”","« Nous devons publier l’empreinte de notre chaîne d’approvisionnement, il nous faut vos chiffres. »"),2],[_("“I compared three employers on their track record before accepting.”","« J’ai comparé trois employeurs sur leur bilan avant d’accepter. »"),3]],
  w:_("Four forces arrive at the same time: law, capital, commercial pressure through supply chains, and hiring.","Quatre forces arrivent en même temps : la loi, le capital, la pression commerciale via les chaînes d’approvisionnement, et le recrutement.")},
 {k:"mcq",q:_("Penrith Capital asks MegaFab to document its material ESG risks. Why can’t MegaFab answer yet?","Penrith Capital demande à MegaFab de documenter ses risques ESG matériels. Pourquoi MegaFab ne peut-elle pas encore répondre ?"),
  o:_(["It has been careless about safety and the environment for decades","Nobody ever asked: its practices exist but were never measured or written down","It is too small for investors to expect ESG risk documentation","ESG questions do not apply to industrial manufacturers"],["Elle a négligé la sécurité et l’environnement pendant des décennies","Personne ne l’a demandé : ses pratiques existent mais n’ont jamais été mesurées ni écrites","Elle est trop petite pour qu’un investisseur exige une analyse ESG","Les questions ESG ne s’appliquent pas aux industriels"]),a:1,
  w:_("MegaFab is not starting from zero. It is starting from undocumented, which is a very different problem.","MegaFab ne part pas de zéro. Elle part du non-documenté, ce qui est un problème très différent.")}
 ]},
/* ---------- 1.2 ---------- */
{id:"c1m1l2",min:9,t:_("ESG, CSR, sustainability, SDGs: four tools, four jobs","ESG, RSE, durabilité, ODD : quatre outils, quatre rôles"),
 goals:_(["Tell the four terms apart","Place each one in time and by audience","Read the same action through four lenses"],["Distinguer les quatre termes","Situer chacun dans le temps et selon son public","Lire une même action à travers quatre prismes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four terms that are not synonyms","Quatre termes qui ne sont pas synonymes"),
  intro:_("They appear side by side in almost every sustainability report. Confusing them means building the wrong programme, for the wrong audience, with the wrong metrics.","Ils se côtoient dans presque tous les rapports de durabilité. Les confondre, c’est construire le mauvais programme, pour le mauvais public, avec les mauvais indicateurs."),
  slides:[
  {l:"timeline",h:_("Where each concept came from","D’où vient chaque notion"),ev:[
    {d:_("1950s–60s","Années 1950-60"),t:_("CSR: companies have responsibilities beyond profit. Voluntary, unmeasured, driven by reputation","RSE : les entreprises ont des responsabilités au-delà du profit. Volontaire, non mesurée, guidée par la réputation")},
    {d:"1987",t:_("Sustainability: the Brundtland Report, “meeting the needs of the present without compromising the ability of future generations to meet their own”. A principle, not a measurement system","Durabilité : le rapport Brundtland, « répondre aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs ». Un principe, pas un système de mesure")},
    {d:"2004",t:_("ESG: analytical, built for investors, measurable and comparable","ESG : analytique, conçu pour les investisseurs, mesurable et comparable")},
    {d:"2015",t:_("SDGs: 17 UN goals. A global political agenda, not a corporate reporting framework","ODD : 17 objectifs de l’ONU. Un agenda politique mondial, pas un cadre de reporting d’entreprise")}]},
  {l:"icons",h:_("The version that sticks","La version à retenir"),items:[
    {ic:"chart",h:_("ESG","ESG"),p:_("How you measure it","Comment on le mesure")},
    {ic:"target",h:_("Sustainability","Durabilité"),p:_("The direction you’re heading","La direction que l’on prend")},
    {ic:"leaf",h:_("CSR","RSE"),p:_("What you do voluntarily","Ce que l’on fait volontairement")},
    {ic:"globe",h:_("SDGs","ODD"),p:_("Why any of it matters globally","Pourquoi tout cela compte à l’échelle mondiale")}]}
 ]},
 {k:"vis",v:"mind",layout:"tree",h:_("Same action, four questions","Même action, quatre questions"),
  intro:_("MegaFab’s facilities manager plants 10,000 trees near the Birmingham factory. Open each lens.","Le responsable des installations de MegaFab plante 10 000 arbres près de l’usine de Birmingham. Ouvrez chaque prisme."),
  center:_("10,000 trees in Birmingham","10 000 arbres à Birmingham"),
  branches:[
   {h:_("CSR lens","Prisme RSE"),ic:"leaf",p:_("A community initiative. It feels good and goes in the annual report.","Une initiative locale. C’est valorisant et cela figure dans le rapport annuel.")},
   {h:_("Sustainability lens","Prisme durabilité"),ic:"target",p:_("Does tree-planting fit our environmental strategy? Does it address our actual material issues?","La plantation d’arbres s’inscrit-elle dans notre stratégie environnementale ? Traite-t-elle nos vrais enjeux matériels ?")},
   {h:_("SDG lens","Prisme ODD"),ic:"globe",p:_("It maps to SDG 15, Life on Land, and possibly SDG 13, Climate Action.","Elle se rattache à l’ODD 15, Vie terrestre, et peut-être à l’ODD 13, Lutte contre le changement climatique.")},
   {h:_("ESG lens","Prisme ESG"),ic:"search",p:_("Are the trees verified? Do they offset real, quantified emissions? Or are we avoiding our biggest issue: factory energy use?","Les arbres sont-ils vérifiés ? Compensent-ils des émissions réelles et chiffrées ? Ou évitons-nous notre plus gros enjeu : la consommation d’énergie de l’usine ?"),
    kids:_(["The uncomfortable question is usually the useful one"],["La question qui dérange est souvent la plus utile"])}
  ]},
 {k:"match",q:_("Match each term to the job it does.","Associez chaque terme à son rôle."),
  pairs:_([["ESG","Measures whether performance is real and financially relevant"],["Sustainability","Sets the long-term direction"],["CSR","Voluntary action a company chooses to take"],["SDGs","The world’s shared destination"]],[["ESG","Mesure si la performance est réelle et pertinente financièrement"],["Durabilité","Fixe la direction à long terme"],["RSE","Action volontaire choisie par l’entreprise"],["ODD","La destination commune du monde"]]),
  w:_("Four tools, four jobs. Use the right one for the right conversation.","Quatre outils, quatre rôles. Le bon outil pour la bonne conversation.")},
 {k:"order",q:_("Put the four concepts in the order they appeared.","Classez les quatre notions dans l’ordre de leur apparition."),
  items:_(["CSR","Sustainability (Brundtland)","ESG (Who Cares Wins)","SDGs"],["RSE","Durabilité (Brundtland)","ESG (Who Cares Wins)","ODD"]),
  w:_("1950s–60s, 1987, 2004, 2015.","Années 1950-60, 1987, 2004, 2015.")},
 {k:"sort",q:_("Which lens is asking? Drag each question to its lens.","Quel prisme pose la question ? Glissez chaque question vers son prisme."),cats:_(["CSR","ESG"],["RSE","ESG"]),
  items:[[_("“Will the local paper cover our planting day?”","« Le journal local couvrira-t-il notre journée de plantation ? »"),0],[_("“How many tonnes of CO₂ do our machines emit each year?”","« Combien de tonnes de CO₂ nos machines émettent-elles chaque année ? »"),1],[_("“Can an auditor verify the carbon these trees absorb?”","« Un auditeur peut-il vérifier le carbone absorbé par ces arbres ? »"),1],[_("“Which charity should we sponsor this year?”","« Quelle association parrainer cette année ? »"),0]],
  w:_("An ESG investor doesn’t ask about your CSR programme. They want performance data and governance.","Un investisseur ESG ne vous interroge pas sur votre programme RSE. Il veut des données de performance et de gouvernance.")}
 ]},
/* ---------- 1.3 ---------- */
{id:"c1m1l3",min:10,t:_("What’s inside E, S and G","Ce que contiennent E, S et G"),
 goals:_(["Name the main categories of each pillar","See why governance is the foundation","Spot risks at the intersections"],["Nommer les grandes catégories de chaque pilier","Comprendre pourquoi la gouvernance est le socle","Repérer les risques aux intersections"]),
 steps:[
 {k:"vis",v:"mind",h:_("The three pillars at MegaFab","Les trois piliers chez MegaFab"),
  center:_("ESG at MegaFab","L’ESG chez MegaFab"),
  branches:[
   {h:_("E · Environmental","E · Environnement"),ic:"leaf",p:_("Climate emissions, energy, water, waste and hazardous substances, nature.","Émissions climatiques, énergie, eau, déchets et substances dangereuses, nature."),
    kids:_(["Energy: a major operating cost in machining","Water: chemical wastewater from surface treatment","Waste: cutting fluids, metalworking chemicals, scrap"],["Énergie : un poste de coût majeur en usinage","Eau : eaux usées chimiques du traitement de surface","Déchets : fluides de coupe, produits chimiques, chutes de métal"])},
   {h:_("S · Social","S · Social"),ic:"target",p:_("Own workforce, supply chain labour, communities, product safety, data privacy.","Effectifs propres, travail dans la chaîne d’approvisionnement, communautés, sécurité des produits, données personnelles."),
    kids:_(["Injury rates in Birmingham and Vietnam: the most critical immediate risk","Subcontractors in Thailand and Vietnam","Components used in vehicles and construction equipment"],["Taux d’accidents à Birmingham et au Vietnam : le risque immédiat le plus critique","Sous-traitants en Thaïlande et au Vietnam","Composants utilisés dans des véhicules et engins de chantier"])},
   {h:_("G · Governance","G · Gouvernance"),ic:"bank",p:_("Board independence, executive pay, anti-corruption, transparency, risk management.","Indépendance du conseil, rémunération des dirigeants, anticorruption, transparence, gestion des risques."),
    kids:_(["Anti-corruption policies that work in the UK, Germany, Vietnam and Thailand","A board that pushes back when something is wrong"],["Des politiques anticorruption efficaces au Royaume-Uni, en Allemagne, au Vietnam et en Thaïlande","Un conseil qui s’oppose quand quelque chose ne va pas"])}
  ]},
 {k:"vis",v:"deck",h:_("Why G decides whether E and S work","Pourquoi le G conditionne le E et le S"),slides:[
  {l:"case",name:_("Three collapses, one root cause","Trois effondrements, une même cause"),meta:_("Real, documented cases","Cas réels et documentés"),
   facts:_(["Enron had an environmental policy and community programmes, but no board willing to challenge management","At Volkswagen, executives knew about the emissions cheating; nobody was positioned to stop it","Rana Plaza had been flagged as unsafe; the brands’ supply chain governance didn’t act on it"],["Enron avait une politique environnementale et des programmes locaux, mais aucun conseil prêt à contredire la direction","Chez Volkswagen, des dirigeants connaissaient la fraude ; personne n’était en position de l’arrêter","Le Rana Plaza avait été signalé comme dangereux ; la gouvernance fournisseurs des marques n’a pas réagi"]),
   lesson:_("Poor governance is how E and S failures happen, grow and eventually explode.","Une gouvernance défaillante est la voie par laquelle les échecs E et S naissent, grandissent puis explosent.")},
  {l:"flow",h:_("The pillars interact","Les piliers interagissent"),steps:[
   {h:_("E → S","E → S"),p:_("An environmental incident affects the communities downstream.","Un incident environnemental touche les communautés en aval.")},
   {h:_("S → G","S → G"),p:_("Social failures continue when governance doesn’t surface or stop them.","Les défaillances sociales perdurent quand la gouvernance ne les fait pas remonter ou ne les arrête pas.")},
   {h:_("G → E","G → E"),p:_("Governance failures let environmental risks go unmanaged: Deepwater Horizon, Volkswagen.","Les failles de gouvernance laissent des risques environnementaux sans gestion : Deepwater Horizon, Volkswagen.")}]},
  {l:"big",kick:_("Remember","À retenir"),big:_("The most dangerous ESG risks live at the intersections.","Les risques ESG les plus dangereux se trouvent aux intersections."),sub:_("Not inside one pillar.","Pas à l’intérieur d’un seul pilier.")}
 ]},
 {k:"sort",q:_("Sort MegaFab’s issues into the right pillar.","Classez les enjeux de MegaFab dans le bon pilier."),cats:_(["E","S","G"],["E","S","G"]),
  items:[[_("Chemical wastewater from surface treatment","Eaux usées chimiques du traitement de surface"),0],[_("Electricity bills for the machining halls","Factures d’électricité des ateliers d’usinage"),0],[_("Injury rate at the Vietnam plant","Taux d’accidents de l’usine vietnamienne"),1],[_("Working hours at Thai subcontractors","Horaires de travail chez les sous-traitants thaïlandais"),1],[_("Only one independent director on the board","Un seul administrateur indépendant au conseil"),2],[_("Gift policy for agents in Vietnam","Politique de cadeaux pour les agents au Vietnam"),2]],
  w:_("Most corporate scandals of the last 20 years were S failures, and most were allowed to grow by G failures.","La plupart des scandales des 20 dernières années étaient des défaillances S, et la plupart ont pu grandir à cause de défaillances G.")},
 {k:"mcq",q:_("Which pillar do most companies underestimate, even though it determines whether the others work?","Quel pilier la plupart des entreprises sous-estiment-elles, alors qu’il conditionne les autres ?"),
  o:_(["Environmental","Social","Governance","None, they are equal"],["Environnement","Social","Gouvernance","Aucun, ils se valent"]),a:2,
  w:_("Governance is the infrastructure that makes E and S function.","La gouvernance est l’infrastructure qui fait fonctionner le E et le S.")}
 ]},
/* ---------- 1.4 ---------- */
{id:"c1m1l4",min:10,t:_("Who is pushing ESG, and why now","Qui pousse l’ESG, et pourquoi maintenant"),
 goals:_(["Name the four actors driving ESG","Follow how investors and customers use ESG data","Separate what MegaFab can’t do yet from what it can do today"],["Nommer les quatre acteurs qui poussent l’ESG","Suivre l’usage des données ESG par les investisseurs et les clients","Distinguer ce que MegaFab ne peut pas encore faire de ce qu’elle peut faire dès aujourd’hui"]),
 steps:[
 {k:"vis",v:"deck",h:_("How the pressure reaches MegaFab","Comment la pression arrive jusqu’à MegaFab"),slides:[
  {l:"flow",h:_("What institutional investors do","Ce que font les investisseurs institutionnels"),steps:[
   {h:_("They ask","Ils demandent"),p:_("Questionnaires, reports, platforms. No disclosure means they assume the worst.","Questionnaires, rapports, plateformes. Sans information, ils supposent le pire.")},
   {h:_("They assess","Ils évaluent"),p:_("Strong management means lower risk. Poor or missing data means higher cost of capital and lower valuation.","Une bonne gestion réduit le risque. Des données faibles ou absentes renchérissent le capital et réduisent la valorisation.")},
   {h:_("They act","Ils agissent"),p:_("Vote against boards, engage management, or sell and explain why.","Voter contre le conseil, dialoguer avec la direction, ou vendre en expliquant pourquoi.")}]},
  {l:"flow",h:_("The supply chain cascade","La cascade de la chaîne d’approvisionnement"),steps:[
   {h:_("A major EU car maker","Un grand constructeur automobile européen"),p:_("Must report its full footprint, including its supply chain.","Doit publier son empreinte complète, chaîne d’approvisionnement comprise.")},
   {h:_("It asks MegaFab","Il interroge MegaFab"),p:_("Greenhouse gas data, labour practices, environmental performance.","Données de gaz à effet de serre, pratiques sociales, performance environnementale.")},
   {h:_("Two outcomes","Deux issues"),p:_("Provide the data and stay a viable supplier, or be flagged “high risk, unverified” and lose business.","Fournir les données et rester un fournisseur crédible, ou être classé « risque élevé, non vérifié » et perdre des contrats.")}]},
  {l:"big",kick:_("How regulation really arrives","Comment la réglementation arrive vraiment"),big:_("MegaFab is not directly in scope of the largest rules. Its biggest customers are.","MegaFab n’est pas directement visée par les plus grandes règles. Ses principaux clients, si."),sub:_("Regulation reaches MegaFab through its supply chain, not through a direct legal obligation.","La réglementation atteint MegaFab par sa chaîne d’approvisionnement, pas par une obligation légale directe.")},
  {l:"compare",h:_("MegaFab’s reality check","L’état des lieux de MegaFab"),
   left:{h:_("Can’t do today","Impossible aujourd’hui"),items:_(["Answer Penrith Capital with documentation","Give customers greenhouse gas data","Show board oversight of ESG"],["Répondre à Penrith Capital avec des preuves","Fournir des données de gaz à effet de serre aux clients","Montrer une supervision de l’ESG par le conseil"])},
   right:{h:_("Can do right now","Possible dès maintenant"),items:_(["Describe real operating practices in plain language","Measure energy at the largest sites from existing utility bills","Document existing health and safety processes","Put ESG on the next board agenda"],["Décrire les pratiques réelles en langage simple","Mesurer l’énergie des plus grands sites à partir des factures existantes","Documenter les processus santé-sécurité existants","Inscrire l’ESG à l’ordre du jour du prochain conseil"])}}
 ]},
 {k:"order",q:_("Put the investor’s steps in order.","Remettez les étapes de l’investisseur dans l’ordre."),
  items:_(["Send an ESG questionnaire","Build the answers into the risk assessment","Price the risk into the cost of capital","Vote, engage or sell"],["Envoyer un questionnaire ESG","Intégrer les réponses à l’évaluation des risques","Intégrer le risque au coût du capital","Voter, dialoguer ou vendre"]),
  w:_("Ask, assess, act. Penrith Capital’s letter to MegaFab is entirely normal investor behaviour.","Demander, évaluer, agir. La lettre de Penrith Capital à MegaFab est un comportement d’investisseur tout à fait normal.")},
 {k:"multi",q:_("Which of these can MegaFab do this month, with what it already has? Select all that apply.","Que peut faire MegaFab ce mois-ci, avec ce dont elle dispose déjà ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Estimate energy use at the largest sites from utility bills","Publish a fully assured sustainability report","Write down its existing health and safety procedures","Add ESG to the next board meeting"],["Estimer la consommation d’énergie des plus grands sites à partir des factures","Publier un rapport de durabilité entièrement vérifié","Formaliser ses procédures santé-sécurité existantes","Inscrire l’ESG au prochain conseil"]),a:[0,2,3],
  w:_("An assured report takes data systems and months of work. The other three start from what already exists.","Un rapport vérifié demande des systèmes de données et des mois de travail. Les trois autres partent de l’existant.")},
 {k:"mcq",q:_("A German customer asks MegaFab for its emissions data. MegaFab is not legally required to report. What happens if it can’t answer?","Un client allemand demande à MegaFab ses données d’émissions. MegaFab n’est pas légalement tenue de publier. Que se passe-t-il si elle ne peut pas répondre ?"),
  o:_(["Nothing: no law applies to MegaFab","It risks being classed as a high-risk supplier and losing contracts","The customer must estimate the data itself, with no consequence","MegaFab is fined by the EU"],["Rien : aucune loi ne s’applique à MegaFab","Elle risque d’être classée fournisseur à risque et de perdre des contrats","Le client doit estimer les données lui-même, sans conséquence","MegaFab reçoit une amende de l’UE"]),a:1,
  w:_("The consequence is commercial, not legal. That is how EU rules reach UK suppliers.","La conséquence est commerciale, pas juridique. C’est ainsi que les règles européennes atteignent les fournisseurs britanniques.")}
 ]}
],
quiz:[
 {q:_("ESG first emerged as a formal investment framework in about which year, and through whom?","En quelle année environ, et par qui, l’ESG est-il apparu comme cadre d’investissement formel ?"),
  o:_(["1987, through the UN Brundtland Report","2004, through the UN Global Compact report “Who Cares Wins”","2015, with the Paris Agreement and the SDGs","2020, through Larry Fink’s letter on climate risk","1997, through the Global Reporting Initiative"],["1987, avec le rapport Brundtland de l’ONU","2004, avec le rapport « Who Cares Wins » du Pacte mondial de l’ONU","2015, avec l’Accord de Paris et les ODD","2020, avec la lettre de Larry Fink sur le risque climatique","1997, avec la Global Reporting Initiative"]),a:1,
  w:_("Brundtland (1987) defined sustainability as a principle; GRI (1997) created reporting standards; the SDGs came in 2015. ESG as an investor framework dates from 2004.","Brundtland (1987) a défini la durabilité comme principe ; la GRI (1997) a créé des normes de reporting ; les ODD datent de 2015. L’ESG comme cadre d’investissement date de 2004.")},
 {q:_("What is the most accurate one-sentence definition of ESG?","Quelle est la définition de l’ESG la plus juste en une phrase ?"),
  o:_(["A CSR programme designed to improve the company’s public image","Environmental, social and governance criteria for non-financial risks and opportunities affecting long-term value","A regulatory compliance framework imposed on listed companies by securities law","A branding exercise run by the communications team","Another name for the seventeen UN Sustainable Development Goals"],["Un programme RSE conçu pour améliorer l’image de l’entreprise","Des critères environnementaux, sociaux et de gouvernance pour les risques et opportunités non financiers liés à la valeur","Un cadre de conformité réglementaire imposé aux sociétés cotées par le droit boursier","Un exercice de communication piloté par le service marketing","Un autre nom pour les dix-sept Objectifs de développement durable de l’ONU"]),a:1,
  w:_("ESG is an analytical and management framework, not PR, not a compliance system, and not the same as CSR or the SDGs.","L’ESG est un cadre d’analyse et de gestion : ni de la communication, ni un système de conformité, ni l’équivalent de la RSE ou des ODD.")},
 {q:_("Which describes the relationship between ESG, CSR, sustainability and the SDGs?","Laquelle décrit la relation entre ESG, RSE, durabilité et ODD ?"),
  o:_(["Four names for the same concept, used by different audiences","ESG measures; sustainability gives direction; CSR is voluntary action; the SDGs are shared global goals","The SDGs replaced CSR in 2015 and made ESG scores compulsory","ESG is the master concept; CSR, sustainability and the SDGs are its subsets","CSR equals sustainability, and ESG is simply the investor name for the SDGs"],["Quatre noms pour une même notion, selon le public visé","L’ESG mesure ; la durabilité oriente ; la RSE est l’action volontaire ; les ODD sont les objectifs communs","Les ODD ont remplacé la RSE en 2015 et rendu les notes ESG obligatoires","L’ESG est la notion maîtresse ; RSE, durabilité et ODD en sont des sous-ensembles","RSE égale durabilité, et l’ESG n’est que le nom des ODD chez les investisseurs"]),a:1,
  w:_("Distinct tools for distinct purposes. Confusing them leads to the wrong programme for the wrong audience.","Des outils distincts pour des usages distincts. Les confondre mène au mauvais programme pour le mauvais public.")},
 {q:_("Which combination lists the three main forces driving ESG adoption today?","Quelle combinaison réunit les trois principales forces qui poussent l’ESG aujourd’hui ?"),
  o:_(["Regulation, investor demand, talent","Consumer boycotts, altruism, regulation","Investor demand, consumer boycotts, altruism","Talent, altruism, consumer boycotts"],["Réglementation, investisseurs, talents","Boycotts, altruisme, réglementation","Investisseurs, boycotts, altruisme","Talents, altruisme, boycotts"]),a:0,
  w:_("Consumer pressure is real but inconsistent, especially for B2B companies like MegaFab. Altruism happens but is rarely the lasting driver.","La pression des consommateurs existe mais reste inégale, surtout pour une entreprise B2B comme MegaFab. L’altruisme existe, mais il est rarement le moteur durable.")},
 {q:_("MegaFab has no formal ESG programme. Does that mean it has no ESG exposure?","MegaFab n’a pas de programme ESG formel. Cela signifie-t-il qu’elle n’a pas d’exposition ESG ?"),
  o:_(["Yes: without a programme there is nothing for investors to assess","No: its energy, worker safety, supply chain labour and governance are ESG exposures, documented or not","Exposure only starts on the day an investor or customer asks the question","Only extractive and heavy-polluting industries face material ESG risk","It should decline ESG questions until it has a formal programme in place"],["Oui : sans programme, il n’y a rien que l’investisseur puisse évaluer","Non : son énergie, la sécurité, le travail dans sa chaîne et sa gouvernance l’exposent, documentés ou non","L’exposition commence le jour où un investisseur ou un client pose la question","Seules les industries extractives et très polluantes ont un risque ESG matériel","Elle devrait refuser les questions ESG tant qu’elle n’a pas de programme formel"]),a:1,
  w:_("Having no programme means the risks are unmanaged and undisclosed, which is itself a risk signal to investors.","Sans programme, les risques ne sont ni gérés ni publiés, ce qui est en soi un signal de risque pour les investisseurs.")}
]};
/* ===================== MODULE 2 — ESG and business value ===================== */
M.modules[1]={id:"c1m2", t:_("ESG and business value","ESG et valeur pour l’entreprise"),
lessons:[
/* ---------- 2.1 ---------- */
{id:"c1m2l1",min:10,t:_("How ESG creates financial value","Comment l’ESG crée de la valeur financière"),
 goals:_(["Name the five channels of ESG value","Apply the materiality principle","Read the evidence honestly"],["Nommer les cinq canaux de valeur de l’ESG","Appliquer le principe de matérialité","Lire les preuves avec honnêteté"]),
 steps:[
 {k:"vis",v:"mind",h:_("Five channels of ESG value","Cinq canaux de valeur ESG"),center:_("Financial value","Valeur financière"),
  branches:[
   {h:_("Cost of capital","Coût du capital"),ic:"bank",p:_("A credible risk profile means cheaper borrowing and higher valuations.","Un profil de risque crédible, c’est un financement moins cher et une meilleure valorisation.")},
   {h:_("Risk management","Gestion des risques"),ic:"alert",p:_("Spot and reduce ESG risks before they become financial events.","Repérer et réduire les risques ESG avant qu’ils deviennent des événements financiers.")},
   {h:_("Operational efficiency","Efficacité opérationnelle"),ic:"factory",p:_("Less energy, water and waste means better margins. It gets the CFO’s attention fastest.","Moins d’énergie, d’eau et de déchets, c’est une meilleure marge. C’est ce qui capte le plus vite l’attention du directeur financier.")},
   {h:_("Revenue growth","Croissance du chiffre d’affaires"),ic:"chart",p:_("New products, markets and customers; procurement criteria open or close doors.","Nouveaux produits, marchés et clients ; les critères d’achat ouvrent ou ferment des portes.")},
   {h:_("Talent","Talents"),ic:"target",p:_("Better recruitment, lower turnover cost, a credible purpose.","Un meilleur recrutement, un turnover moins coûteux, une raison d’être crédible.")}
  ]},
 {k:"vis",v:"deck",h:_("Start with what actually affects the business","Partir de ce qui touche vraiment l’entreprise"),slides:[
  {l:"compare",h:_("Materiality: same checklist, wrong answers","Matérialité : même grille, mauvaises réponses"),
   left:{h:_("Semiconductor maker","Fabricant de semi-conducteurs"),items:_(["Ultrapure water for the fabs","Energy intensity","Conflict minerals","Chemical waste"],["Eau ultrapure pour les usines","Intensité énergétique","Minerais de conflit","Déchets chimiques"])},
   right:{h:_("Professional services firm","Cabinet de services professionnels"),items:_(["Diversity and inclusion","Client data privacy","Professional conduct"],["Diversité et inclusion","Confidentialité des données clients","Déontologie professionnelle"])}},
  {l:"bars",h:_("MegaFab’s first materiality map","La première carte de matérialité de MegaFab"),rows:[
   {lab:_("Energy and greenhouse gases","Énergie et gaz à effet de serre"),v:3,val:_("High","Élevé"),c:"#B5482B"},
   {lab:_("Supply chain labour, Vietnam and Thailand","Travail dans la chaîne, Vietnam et Thaïlande"),v:3,val:_("High","Élevé"),c:"#B5482B"},
   {lab:_("Product safety · board governance","Sécurité des produits · gouvernance du conseil"),v:3,val:_("High","Élevé"),c:"#B5482B"},
   {lab:_("Water · chemical waste · recyclability","Eau · déchets chimiques · recyclabilité"),v:2,val:_("Medium","Moyen"),c:"#B8892B"},
   {lab:_("Biodiversity · data privacy · community","Biodiversité · données · riverains"),v:1,val:_("Lower","Plus faible"),c:"#2F7D5B"}],
   note:_("MegaFab doesn’t need to solve every topic. It needs to solve the right ones.","MegaFab n’a pas à traiter tous les sujets. Elle doit traiter les bons.")},
  {l:"icons",h:_("What the evidence says","Ce que disent les preuves"),items:[
   {ic:"doc",h:_("NYU Stern, 2021","NYU Stern, 2021"),p:_("Review of 1,000+ studies: 58% found a positive link between ESG and financial performance, 8% a negative one.","Revue de plus de 1 000 études : 58 % trouvent un lien positif entre ESG et performance financière, 8 % un lien négatif.")},
   {ic:"chart",h:_("Morgan Stanley, 2020","Morgan Stanley, 2020"),p:_("Sustainable equity funds beat traditional peers by 4.3 percentage points in 2020.","Les fonds actions durables ont battu leurs équivalents classiques de 4,3 points en 2020.")},
   {ic:"search",h:_("The nuance","La nuance"),p:_("The link is strongest for material factors. Generic scores predict much less.","Le lien est le plus fort pour les facteurs matériels. Les scores génériques prédisent bien moins.")}]},
  {l:"big",kick:_("The honest claim","L’affirmation honnête"),big:_("Not that ESG always creates value. That managing material ESG risks well tends to.","Non pas que l’ESG crée toujours de la valeur, mais que bien gérer les risques ESG matériels tend à en créer.")}
 ]},
 {k:"mcq",q:_("Which of these is NOT one of the five channels of ESG value?","Lequel n’est PAS l’un des cinq canaux de valeur ESG ?"),
  o:_(["A lower cost of capital from lenders and investors","Better management of operational and regulatory risk","Automatic government subsidies","Operational efficiency in energy, water and materials"],["Un coût du capital plus bas auprès des prêteurs et investisseurs","Une meilleure gestion des risques opérationnels et réglementaires","Des subventions publiques automatiques","L’efficacité opérationnelle sur l’énergie, l’eau et les matières"]),a:2,
  w:_("Subsidies vary by country, sector and policy. They are not a structural ESG benefit.","Les subventions varient selon le pays, le secteur et la politique. Ce n’est pas un bénéfice structurel de l’ESG.")},
 {k:"sort",q:_("Place MegaFab’s topics on its materiality map.","Placez les sujets de MegaFab sur sa carte de matérialité."),cats:_(["High","Medium","Lower"],["Élevé","Moyen","Plus faible"]),
  items:[[_("Energy use in machining","Énergie de l’usinage"),0],[_("Labour at Vietnamese subcontractors","Travail chez les sous-traitants vietnamiens"),0],[_("Chemical waste","Déchets chimiques"),1],[_("Product recyclability","Recyclabilité des produits"),1],[_("Customer data privacy (B2B)","Données clients (B2B)"),2],[_("Biodiversity near sites","Biodiversité près des sites"),2]],
  w:_("Start with what actually affects the business. Everything else is noise, for now.","Partez de ce qui touche vraiment l’entreprise. Le reste est du bruit, pour l’instant.")}
 ]},
/* ---------- 2.2 ---------- */
{id:"c1m2l2",min:11,t:_("ESG risks with a measurable cost","Les risques ESG au coût mesurable"),
 goals:_(["Name the five ESG risk categories","See how one event triggers several","Map MegaFab’s exposure"],["Nommer les cinq catégories de risques ESG","Voir comment un événement en déclenche plusieurs","Cartographier l’exposition de MegaFab"]),
 steps:[
 {k:"vis",v:"deck",h:_("Five categories of ESG risk","Cinq catégories de risques ESG"),
  intro:_("They are not independent: a single event usually triggers several at once.","Elles ne sont pas indépendantes : un seul événement en déclenche généralement plusieurs."),
  slides:[
  {l:"icons",h:_("The five categories","Les cinq catégories"),items:[
   {ic:"globe",h:_("Physical","Physique"),p:_("Floods, heat, drought damaging assets and operations","Inondations, chaleur, sécheresse qui endommagent actifs et activités")},
   {ic:"factory",h:_("Transition","Transition"),p:_("The low-carbon shift making assets or products obsolete early","La transition bas carbone qui rend des actifs ou produits obsolètes plus tôt que prévu")},
   {ic:"mega",h:_("Reputational","Réputation"),p:_("Loss of trust after an incident, at social media speed","Perte de confiance après un incident, à la vitesse des réseaux sociaux")},
   {ic:"scale",h:_("Regulatory","Réglementaire"),p:_("Carbon pricing, mandatory disclosure, due diligence","Prix du carbone, publication obligatoire, devoir de vigilance")},
   {ic:"tag",h:_("Supply chain","Chaîne d’approvisionnement"),p:_("Supplier failures that disrupt you or reach your name","Des défaillances fournisseurs qui vous perturbent ou atteignent votre nom")}]},
  {l:"case",name:_("Thailand floods, 2011","Inondations en Thaïlande, 2011"),meta:_("Real, documented event · physical risk","Événement réel et documenté · risque physique"),
   facts:_(["Component plants in flood zones were shut","Automotive supply chains were disrupted worldwide","Shortages lasted for months; few companies had mapped the exposure"],["Des usines de composants en zone inondable ont été arrêtées","Les chaînes automobiles ont été perturbées dans le monde entier","Les pénuries ont duré des mois ; peu d’entreprises avaient cartographié l’exposition"]),
   lesson:_("MegaFab’s Vietnamese plant sits in a flood-exposed coastal zone, and its German site faces heat stress. Neither is in its risk register.","L’usine vietnamienne de MegaFab est en zone côtière inondable et son site allemand subit le stress thermique. Aucun des deux ne figure dans son registre des risques.")},
  {l:"compare",h:_("Transition risk doesn’t wait for the law","Le risque de transition n’attend pas la loi"),
   left:{h:_("A coal plant built in 2010","Une centrale à charbon construite en 2010"),items:_(["Planned life: 40 years","Early closure around 2030 from carbon pricing and cheaper renewables","Twenty years of expected returns stranded"],["Durée de vie prévue : 40 ans","Fermeture anticipée vers 2030 face au prix du carbone et aux renouvelables moins chers","Vingt ans de rendements attendus perdus"])},
   right:{h:_("MegaFab’s engine components","Les composants moteur de MegaFab"),items:_(["Valuable today","A major customer goes all-electric by 2032","The market shrinks before the planned wind-down; no regulation required"],["Rentables aujourd’hui","Un grand client passe au tout électrique d’ici 2032","Le marché se contracte avant l’arrêt prévu ; aucune loi n’est nécessaire"])}},
  {l:"case",name:_("Boohoo","Boohoo"),meta:_("Real company · Sunday Times investigation, 5 July 2020","Entreprise réelle · enquête du Sunday Times, 5 juillet 2020"),
   facts:_(["Leicester suppliers reported paying around £3.50 an hour, with COVID safety breaches","Within days, large investors sold publicly and ASOS and Next removed Boohoo brands","Shares roughly halved in three days; about £1bn of market value lost in a week"],["Des fournisseurs de Leicester auraient payé environ 3,50 £ de l’heure, avec des manquements aux règles sanitaires","En quelques jours, de grands investisseurs ont vendu publiquement et ASOS et Next ont retiré les marques Boohoo","L’action a été divisée par deux environ en trois jours ; près d’1 Md£ de valeur perdu en une semaine"]),
   lesson:_("The question is not whether something goes wrong. It is whether governance existed to prevent, detect or respond.","La question n’est pas de savoir si quelque chose tourne mal, mais si une gouvernance existait pour prévenir, détecter ou réagir.")}
 ]},
 {k:"match",q:_("Match each MegaFab exposure to its risk category.","Associez chaque exposition de MegaFab à sa catégorie de risque."),
  pairs:_([["Vietnamese plant in a coastal flood zone","Physical"],["Engine parts as customers go electric","Transition"],["Unaudited subcontractors, one investigation from crisis","Reputational"],["EU due diligence rules reaching it through customers","Regulatory"]],[["Usine vietnamienne en zone côtière inondable","Physique"],["Pièces moteur alors que les clients passent à l’électrique","Transition"],["Sous-traitants non audités, à une enquête de la crise","Réputation"],["Règles européennes de vigilance qui l’atteignent via ses clients","Réglementaire"]]),
  w:_("Real exposure in every category, currently unmanaged and with no early warning system.","Une exposition réelle dans chaque catégorie, aujourd’hui non gérée et sans système d’alerte.")},
 {k:"mcq",q:_("MegaFab’s largest car customer will be all-electric within eight years. Which risk is this?","Le premier client automobile de MegaFab sera tout électrique d’ici huit ans. De quel risque s’agit-il ?"),
  o:_(["Physical","Transition","Reputational","Regulatory"],["Physique","Transition","Réputation","Réglementaire"]),a:1,
  w:_("Transition risk comes from shifts in technology, markets and customer demand, often before any law requires them.","Le risque de transition vient des évolutions de la technologie, des marchés et de la demande, souvent avant toute obligation légale.")},
 {k:"mcq",q:_("What protected Boohoo’s competitors with documented supplier standards in the same city?","Qu’est-ce qui a protégé les concurrents de Boohoo dotés de normes fournisseurs documentées, dans la même ville ?"),
  o:_(["Faster and better-prepared crisis communication teams","Governance: standards and an audit trail that made incidents rarer and easier to explain","Lower prices that kept customers loyal throughout the scandal","Being located in a different, less scrutinised part of the city"],["Des équipes de communication de crise plus rapides et mieux préparées","La gouvernance : des normes et une piste d’audit qui rendaient l’incident rare et explicable","Des prix plus bas qui ont retenu les clients pendant tout le scandale","Le fait d’être installés dans un quartier moins surveillé de la ville"]),a:1,
  w:_("At the speed markets move, crisis communication is no defence. Prevention and early detection are.","À la vitesse des marchés, la communication de crise ne protège pas. La prévention et la détection précoce, si.")}
 ]},
/* ---------- 2.3 ---------- */
{id:"c1m2l3",min:10,t:_("Where the opportunities are","Où sont les opportunités"),
 goals:_(["Name five ESG opportunity categories","See a transition risk turned into an opportunity","Sequence MegaFab’s first moves"],["Nommer cinq catégories d’opportunités ESG","Voir un risque de transition devenir une opportunité","Ordonner les premières actions de MegaFab"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two sides of the same decision","Les deux faces d’une même décision"),slides:[
  {l:"compare",h:_("Electric vehicles: transition risk flipped","Véhicules électriques : le risque de transition retourné"),
   left:{h:_("Risk side","Côté risque"),items:_(["Engine component lines face falling demand"],["Les lignes de composants moteur font face à une demande en baisse"])},
   right:{h:_("Opportunity side","Côté opportunité"),items:_(["EVs need precision-machined aluminium housings, battery enclosures, charging parts","Different specifications, same core competence MegaFab has built for 46 years"],["Les VE ont besoin de carters en aluminium usinés, de boîtiers de batterie, de pièces de recharge","D’autres spécifications, le même savoir-faire que MegaFab construit depuis 46 ans"])}},
  {l:"icons",h:_("Green finance: three products","Finance verte : trois produits"),items:[
   {ic:"coin",h:_("Sustainability-linked loans","Prêts indexés sur la durabilité"),p:_("The interest rate moves with ESG targets met or missed","Le taux varie selon l’atteinte des objectifs ESG")},
   {ic:"bank",h:_("Green bonds","Obligations vertes"),p:_("Debt raised for environmental investments","Une dette levée pour des investissements environnementaux")},
   {ic:"chart",h:_("ESG-screened equity","Actions filtrées ESG"),p:_("Mandates that require ESG documentation; MegaFab is excluded today","Des mandats qui exigent une documentation ESG ; MegaFab en est exclue aujourd’hui")}]},
  {l:"big",kick:_("What pays first","Ce qui rapporte en premier"),big:_("Energy efficiency: the clearest case, with the fewest dependencies.","L’efficacité énergétique : le cas le plus clair, avec le moins de dépendances."),sub:_("MegaFab’s barrier is not ambition. It has never measured energy at site level in enough detail.","L’obstacle de MegaFab n’est pas l’ambition. Elle n’a jamais mesuré son énergie site par site avec assez de précision.")},
  {l:"timeline",h:_("MegaFab’s opportunity roadmap","La feuille de route d’opportunités de MegaFab"),ev:[
   {d:_("0–12 months","0-12 mois"),t:_("Energy baseline; document safety and supplier practices; first ESG disclosure for Penrith and customers","Base de référence énergie ; formaliser sécurité et pratiques fournisseurs ; première publication ESG pour Penrith et les clients")},
   {d:_("1–2 years","1-2 ans"),t:_("Energy efficiency programme; third-party supplier audit; explore a sustainability-linked loan","Programme d’efficacité énergétique ; audit fournisseurs par un tiers ; étude d’un prêt indexé")},
   {d:_("2–5 years","2-5 ans"),t:_("Engage EV manufacturers; green finance for plant investment; investor-grade disclosure","Démarcher les constructeurs de VE ; finance verte pour les investissements ; publication de niveau investisseur")}]}
 ]},
 {k:"order",q:_("Put MegaFab’s moves in a sensible order.","Mettez les actions de MegaFab dans un ordre logique."),
  items:_(["Measure energy at each site","Launch an efficiency programme","Negotiate a sustainability-linked loan with targets","Pitch EV parts with investor-grade data"],["Mesurer l’énergie de chaque site","Lancer un programme d’efficacité","Négocier un prêt indexé avec des objectifs","Proposer des pièces VE avec des données de niveau investisseur"]),
  w:_("MegaFab doesn’t need a five-year strategy before starting. It needs to start measuring.","MegaFab n’a pas besoin d’une stratégie à cinq ans pour commencer. Elle doit commencer à mesurer.")},
 {k:"multi",q:_("Which are genuine ESG opportunities for MegaFab? Select all that apply.","Lesquelles sont de vraies opportunités ESG pour MegaFab ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Green financing at better terms","Components for electric vehicles","Lower energy and material costs","Guaranteed contracts from an ESG certificate","Preferred status with buyers who screen suppliers"],["Un financement vert à de meilleures conditions","Des composants pour véhicules électriques","Des coûts d’énergie et de matières plus bas","Des contrats garantis grâce à un certificat ESG","Un statut privilégié auprès d’acheteurs qui filtrent leurs fournisseurs"]),a:[0,1,2,4],
  w:_("No certificate guarantees contracts. The other four are documented value channels for manufacturers.","Aucun certificat ne garantit de contrats. Les quatre autres sont des canaux de valeur documentés pour les industriels.")}
 ]},
/* ---------- 2.4 ---------- */
{id:"c1m2l4",min:10,t:_("Two case studies: Ørsted and Boohoo","Deux études de cas : Ørsted et Boohoo"),
 goals:_(["Draw three lessons from Ørsted","Draw three lessons from Boohoo","Apply both to MegaFab"],["Tirer trois leçons d’Ørsted","Tirer trois leçons de Boohoo","Les appliquer à MegaFab"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two real companies, two outcomes","Deux entreprises réelles, deux issues"),slides:[
  {l:"timeline",h:_("Ørsted: from coal to offshore wind","Ørsted : du charbon à l’éolien en mer"),ev:[
   {d:"2012",t:_("DONG Energy, one of Europe’s most fossil-intensive utilities, decides to exit fossil fuels and build offshore wind. No regulation forced it.","DONG Energy, l’un des énergéticiens les plus carbonés d’Europe, décide de sortir des fossiles et de miser sur l’éolien en mer. Aucune loi ne l’y obligeait.")},
   {d:"2016",t:_("Stock market listing","Introduction en bourse")},
   {d:"2017",t:_("Renamed Ørsted after selling its oil and gas business","Renommée Ørsted après la cession de ses activités pétrole et gaz")},
   {d:"2021",t:_("Share price roughly triple its listing level at the peak; world’s largest offshore wind developer","Le cours atteint environ le triple de son niveau d’introduction ; premier développeur mondial d’éolien en mer")},
   {d:"2023",t:_("Cancels two US offshore projects and takes large write-downs; shares fall sharply","Annule deux projets en mer aux États-Unis et passe d’importantes dépréciations ; l’action chute fortement")}]},
  {l:"icons",h:_("What Ørsted shows","Ce que montre Ørsted"),items:[
   {ic:"coin",h:_("ESG can be the value creation","L’ESG peut être la création de valeur"),p:_("The strategic decision was the value driver","La décision stratégique a été le moteur de valeur")},
   {ic:"clock",h:_("Timing matters","Le moment compte"),p:_("Moving before being forced captures more value","Agir avant d’y être contraint capte plus de valeur")},
   {ic:"alert",h:_("Execution still matters","L’exécution compte toujours"),p:_("A good strategy does not remove project, cost and interest-rate risk","Une bonne stratégie n’efface pas les risques de projet, de coûts et de taux")}]},
  {l:"icons",h:_("What Boohoo shows","Ce que montre Boohoo"),items:[
   {ic:"clock",h:_("Speed","La vitesse"),p:_("The market moved within 72 hours; only prevention and early detection protect","Le marché a réagi en 72 heures ; seules la prévention et la détection précoce protègent")},
   {ic:"bank",h:_("The governance gap","Le déficit de gouvernance"),p:_("It couldn’t show the problem was an exception, not a pattern","Elle n’a pas pu montrer que le problème était une exception et non un système")},
   {ic:"target",h:_("The MegaFab parallel","Le parallèle avec MegaFab"),p:_("No standards, no audit, no early warning in Vietnam and Thailand","Ni normes, ni audit, ni alerte au Vietnam et en Thaïlande")}]},
  {l:"big",kick:_("The line to remember","La phrase à retenir"),big:_("You don’t need to know there is a problem. You need a system that would tell you if there was.","Inutile de savoir qu’il y a un problème. Il faut un système qui vous le dirait s’il y en avait un.")}
 ]},
 {k:"sort",q:_("Which case does each lesson come from?","De quel cas vient chaque leçon ?"),cats:_(["Ørsted","Boohoo"],["Ørsted","Boohoo"]),
  items:[[_("Moving before regulation forced it","Agir avant d’y être contraint par la loi"),0],[_("Investors sold within days","Les investisseurs ont vendu en quelques jours"),1],[_("Peers that didn’t pivot underperformed","Les concurrents qui n’ont pas pivoté ont sous-performé"),0],[_("No audit trail to prove the problem was isolated","Aucune piste d’audit pour prouver que le problème était isolé"),1]],
  w:_("One case shows ESG strategy creating value, the other governance gaps destroying it.","L’un montre une stratégie ESG qui crée de la valeur, l’autre un déficit de gouvernance qui la détruit.")},
 {k:"mcq",q:_("What is the fairest reading of the Ørsted case today?","Quelle est la lecture la plus juste du cas Ørsted aujourd’hui ?"),
  o:_(["ESG strategy guarantees rising share prices","An early, proactive ESG pivot created large value, but execution and market risks remain","It was only a response to regulation","It proves every company should exit its business and switch to renewables"],["Une stratégie ESG garantit la hausse du cours","Un virage ESG précoce et volontaire a créé beaucoup de valeur, mais les risques d’exécution et de marché demeurent","Ce n’était qu’une réponse à la réglementation","Cela prouve que toute entreprise devrait abandonner son métier pour les renouvelables"]),a:1,
  w:_("The pivot made Ørsted far more valuable than the coal utility it replaced. The 2023 setbacks show that strategy does not remove execution risk.","Le virage a rendu Ørsted bien plus précieuse que l’énergéticien charbonnier qu’elle a remplacé. Les revers de 2023 montrent qu’une stratégie n’efface pas le risque d’exécution.")}
 ]},
/* ---------- 2.5 ---------- */
{id:"c1m2l5",min:9,t:_("Case exercise: MegaFab’s ESG profile","Exercice de cas : le profil ESG de MegaFab"),
 goals:_(["Use the four-step lens","Classify factors as risk, opportunity or both","Choose three first actions"],["Utiliser la grille en quatre étapes","Classer les facteurs en risque, opportunité ou les deux","Choisir trois premières actions"]),
 steps:[
 {k:"vis",v:"deck",h:_("Your mission","Votre mission"),
  c:_("30 days. One page for Penrith Capital: material exposures, risks and opportunities, and three first actions. The information is imperfect on purpose: make your best judgement and defend it.","30 jours. Une page pour Penrith Capital : expositions matérielles, risques et opportunités, et trois premières actions. L’information est volontairement imparfaite : tranchez et défendez votre choix."),
  slides:[
  {l:"flow",h:_("The four-step lens","La grille en quatre étapes"),steps:[
   {h:_("Scan","Recenser"),p:_("List every plausible factor per pillar. No filtering yet.","Lister tous les facteurs plausibles par pilier. Sans filtrer.")},
   {h:_("Materiality","Matérialité"),p:_("Which could materially affect performance, risk or stakeholders?","Lesquels peuvent toucher sensiblement la performance, le risque ou les parties prenantes ?")},
   {h:_("Classify","Classer"),p:_("Risk, opportunity, or both?","Risque, opportunité, ou les deux ?")},
   {h:_("Prioritise","Prioriser"),p:_("Three first actions with real resources.","Trois premières actions avec de vrais moyens.")}]},
  {l:"bars",h:_("Worked example: the E pillar","Exemple : le pilier E"),rows:[
   {lab:_("Energy and greenhouse gases · risk and opportunity","Énergie et GES · risque et opportunité"),v:4,val:_("High","Élevé"),c:"#B5482B"},
   {lab:_("Physical climate risk · risk","Risque climatique physique · risque"),v:3,val:_("Present","Avéré"),c:"#B8892B"},
   {lab:_("Water and chemical waste","Eau et déchets chimiques"),v:2.5,val:_("Medium","Moyen"),c:"#B8892B"},
   {lab:_("Product recyclability · opportunity","Recyclabilité · opportunité"),v:2,val:_("Growing","En hausse"),c:"#2D5BA8"},
   {lab:_("Biodiversity","Biodiversité"),v:1,val:_("Lower","Plus faible"),c:"#2F7D5B"}],
   note:_("Now do the same for S and G.","Faites maintenant de même pour S et G.")}
 ]},
 {k:"order",q:_("Put the four steps of the lens in order.","Remettez les quatre étapes de la grille dans l’ordre."),
  items:_(["Scan","Materiality","Classify","Prioritise"],["Recenser","Matérialité","Classer","Prioriser"]),
  w:_("Scan wide, filter by materiality, classify, then choose.","Recenser large, filtrer par matérialité, classer, puis choisir.")},
 {k:"sort",q:_("Classify each MegaFab factor.","Classez chaque facteur de MegaFab."),cats:_(["Risk","Opportunity","Both"],["Risque","Opportunité","Les deux"]),
  items:[[_("Flood exposure in Vietnam","Exposition aux inondations au Vietnam"),0],[_("Energy use across four plants","Énergie des quatre usines"),2],[_("EV component demand","Demande de composants VE"),1],[_("Unaudited Thai subcontractors","Sous-traitants thaïlandais non audités"),0],[_("Sustainability-linked loan","Prêt indexé sur la durabilité"),1]],
  w:_("Energy is both: a transition risk if ignored, an efficiency gain if managed.","L’énergie est les deux : un risque de transition si on l’ignore, un gain d’efficacité si on la gère.")},
 {k:"multi",q:_("Which three first actions best fit MegaFab’s position paper? Select three.","Quelles trois premières actions conviennent le mieux à la note de MegaFab ? Sélectionnez-en trois."),
  o:_(["Measure an energy baseline at each site","Set up supplier standards and an audit for Vietnam and Thailand","Put ESG oversight on the board agenda","Announce a net zero target for next month","Commission a full assured report before doing anything else"],["Mesurer une base énergétique par site","Définir des normes fournisseurs et un audit au Vietnam et en Thaïlande","Inscrire la supervision ESG à l’ordre du jour du conseil","Annoncer un objectif zéro net pour le mois prochain","Commander un rapport vérifié complet avant toute autre action"]),a:[0,1,2],
  w:_("They address the highest risks with accessible actions. A target without data, or a report without systems, comes later.","Elles traitent les risques les plus élevés avec des actions accessibles. Un objectif sans données ou un rapport sans systèmes viennent plus tard.")}
 ]}
],
quiz:[
 {q:_("Which of these is NOT one of the five channels of ESG value?","Lequel n’est PAS l’un des cinq canaux de valeur ESG ?"),
  o:_(["A lower cost of capital from lenders","Better management of operational risk","Automatic subsidies for certified companies","Operational efficiency","Revenue growth"],["Un coût du capital plus bas","Une meilleure gestion des risques","Des subventions publiques automatiques pour les entreprises certifiées","L’efficacité opérationnelle","La croissance du chiffre d’affaires par de nouveaux produits"]),a:2,
  w:_("The five channels are cost of capital, risk management, operational efficiency, revenue growth and talent.","Les cinq canaux sont le coût du capital, la gestion des risques, l’efficacité opérationnelle, la croissance et les talents.")},
 {q:_("What does materiality mean in ESG, and why does it matter?","Que signifie la matérialité en ESG, et pourquoi est-ce important ?"),
  o:_(["All ESG factors are equally important for every company, whatever its sector","Different factors matter for different companies by sector, geography and model; finding them comes first","A legal concept from accounting with no practical consequence in ESG work","Only environmental factors can be material; social issues are reputational","A factor is material only when a regulator lists it in a reporting standard"],["Tous les facteurs ESG comptent autant pour toutes les entreprises, quel que soit le secteur","Les facteurs importants varient selon le secteur, la géographie et le modèle ; les identifier vient en premier","Une notion comptable et juridique sans conséquence pratique dans le travail ESG","Seuls les facteurs environnementaux sont matériels ; le social relève de la réputation","Un facteur n’est matériel que si un régulateur le cite dans une norme de reporting"]),a:1,
  w:_("A company that manages every factor equally manages none of them well.","Une entreprise qui gère tous les facteurs à égalité n’en gère aucun correctement.")},
 {q:_("MegaFab’s largest car customer will be all-electric within eight years. Which risk category is this?","Le premier client automobile de MegaFab sera tout électrique d’ici huit ans. Quelle catégorie de risque ?"),
  o:_(["Physical","Transition","Reputational","Regulatory","Supply chain"],["Physique","Transition","Réputation","Réglementaire","Chaîne d’approvisionnement"]),a:1,
  w:_("The shift in technology and demand makes some current products obsolete, even before any law requires it.","L’évolution de la technologie et de la demande rend certains produits obsolètes, avant même toute obligation légale.")},
 {q:_("Which list contains only genuine ESG opportunities for MegaFab?","Quelle liste ne contient que de vraies opportunités ESG pour MegaFab ?"),
  o:_(["Green finance, EV components, lower operating costs, preferred-supplier status","Guaranteed contracts with car makers, green finance and EV components","Automatic subsidies, guaranteed market share and tax exemptions","Lower operating costs, guaranteed market share and free certification"],["Finance verte, composants VE, coûts réduits, statut de fournisseur privilégié","Contrats garantis avec les constructeurs, finance verte et composants VE","Subventions automatiques, part de marché garantie et exonérations fiscales","Coûts d’exploitation réduits, part de marché garantie et certification gratuite"]),a:0,
  w:_("Nothing is guaranteed automatically. The four in the first list are documented value channels.","Rien n’est garanti automatiquement. Les quatre de la première liste sont des canaux de valeur documentés.")},
 {q:_("Which statement best describes the ESG dimension of Ørsted’s transformation?","Quelle phrase décrit le mieux la dimension ESG de la transformation d’Ørsted ?"),
  o:_(["Pure regulatory compliance forced on it by the Danish government","It saw fossil transition risk and the offshore wind opportunity early and became worth far more","Proof that ESG creates value only for energy and utility companies","A sign that every company should exit its business model immediately","A success owed mainly to subsidies rather than to strategy"],["De la pure conformité réglementaire imposée par l’État danois","Elle a vu tôt le risque des fossiles et l’opportunité de l’éolien en mer, et vaut bien plus","La preuve que l’ESG ne crée de valeur que pour l’énergie et les services publics","Le signe que toute entreprise doit abandonner son modèle immédiatement","Un succès dû surtout aux subventions plutôt qu’à la stratégie"]),a:1,
  w:_("A proactive decision in 2012, before regulation compelled it. Timing was the critical variable.","Une décision volontaire en 2012, avant toute contrainte réglementaire. Le moment a été décisif.")}
]};

/* ===================== MODULE 3 — Frameworks, ratings and stakeholders ===================== */
M.modules[2]={id:"c1m3", t:_("ESG in practice: frameworks, ratings and stakeholders","L’ESG en pratique : référentiels, notations et parties prenantes"),
lessons:[
/* ---------- 3.1 ---------- */
{id:"c1m3l1",min:10,t:_("The main reporting frameworks","Les principaux référentiels de reporting"),
 goals:_(["Know why there are so many frameworks","Sort them into four types","Know which ones matter for MegaFab now"],["Comprendre pourquoi il existe tant de référentiels","Les classer en quatre familles","Savoir lesquels comptent pour MegaFab aujourd’hui"]),
 steps:[
 {k:"vis",v:"mind",h:_("Four types, not hundreds","Quatre familles, pas des centaines"),
  intro:_("There are hundreds of ESG standards and frameworks. You need to know four types, and a handful of names.","Il existe des centaines de normes et référentiels ESG. Il suffit de connaître quatre familles et quelques noms."),
  center:_("Who is the report for?","À qui s’adresse le rapport ?"),
  branches:[
   {h:_("Impact reporting · GRI","Impact · GRI"),ic:"globe",p:_("For affected stakeholders: what the company does to people and the planet.","Pour les parties prenantes concernées : ce que l’entreprise fait aux personnes et à la planète.")},
   {h:_("Investor risk · ISSB","Risque investisseur · ISSB"),ic:"bank",p:_("For investors: what sustainability issues do to the company’s financial position. Increasingly mandated.","Pour les investisseurs : ce que les enjeux de durabilité font à la situation financière de l’entreprise. De plus en plus obligatoire.")},
   {h:_("Mandatory regulation · CSRD","Réglementation obligatoire · CSRD"),ic:"scale",p:_("For regulators: EU rules based on double materiality. Reaches MegaFab through its customers.","Pour les régulateurs : des règles européennes fondées sur la double matérialité. Elles atteignent MegaFab via ses clients.")},
   {h:_("Thematic questionnaires · CDP","Questionnaires thématiques · CDP"),ic:"doc",p:_("For investor groups: structured data on climate, water and forests. Not responding earns a public F.","Pour des groupes d’investisseurs : des données structurées sur le climat, l’eau et les forêts. Ne pas répondre vaut un F public.")}
  ]},
 {k:"vis",v:"deck",h:_("The frameworks are converging","Les référentiels convergent"),slides:[
  {l:"timeline",h:_("From chaos to convergence","Du chaos à la convergence"),ev:[
   {d:"2012",t:_("GRI, IIRC, CDSB, TCFD, SASB, CDP and dozens more, each working alone","GRI, IIRC, CDSB, TCFD, SASB, CDP et des dizaines d’autres, chacun de son côté")},
   {d:"2021",t:_("The IFRS Foundation creates the ISSB, which absorbs SASB and builds on TCFD","La Fondation IFRS crée l’ISSB, qui absorbe SASB et s’appuie sur la TCFD")},
   {d:"2023",t:_("ISSB publishes its first two standards; several countries announce adoption plans","L’ISSB publie ses deux premières normes ; plusieurs pays annoncent leur adoption")},
   {d:"2024",t:_("CSRD and ISSB publish interoperability guidance","CSRD et ISSB publient des lignes directrices d’interopérabilité")}]},
  {l:"compare",h:_("What matters for MegaFab","Ce qui compte pour MegaFab"),
   left:{h:_("Now","Maintenant"),items:_(["GRI: the structure investors and customers expect in a report","CDP: the questionnaire investors send; silence means a public F"],["GRI : la structure attendue par investisseurs et clients","CDP : le questionnaire envoyé par les investisseurs ; le silence vaut un F public"])},
   right:{h:_("Soon or indirectly","Bientôt ou indirectement"),items:_(["ISSB: the UK is moving towards ISSB-based standards for listed companies","CSRD: through data requests from EU customers"],["ISSB : le Royaume-Uni avance vers des normes fondées sur l’ISSB pour les sociétés cotées","CSRD : via les demandes de données des clients européens"])}},
  {l:"big",kick:_("Bottom line","En résumé"),big:_("Know GRI for impact, ISSB for investor risk, CSRD for EU rules.","Connaître la GRI pour l’impact, l’ISSB pour le risque investisseur, la CSRD pour les règles européennes."),sub:_("Together they cover the material landscape, and they are increasingly aligned.","Ensemble, ils couvrent l’essentiel du paysage, et ils convergent de plus en plus.")}
 ]},
 {k:"match",q:_("Match each framework to its main audience.","Associez chaque référentiel à son public principal."),
  pairs:_([["GRI","Affected stakeholders"],["ISSB","Investors"],["CSRD","EU regulators"],["CDP","Investor signatories requesting data"]],[["GRI","Parties prenantes concernées"],["ISSB","Investisseurs"],["CSRD","Régulateurs européens"],["CDP","Investisseurs signataires qui demandent des données"]]),
  w:_("The question “who is this for?” sorts almost every framework you will meet.","La question « pour qui ? » permet de classer presque tous les référentiels.")},
 {k:"mcq",q:_("MegaFab has limited resources this year. Which two frameworks should it understand first?","MegaFab a peu de moyens cette année. Quels deux référentiels doit-elle comprendre en premier ?"),
  o:_(["GRI and CDP","SASB and national Vietnamese standards","CSRD and TNFD","ISSB and the SDGs"],["GRI et CDP","SASB et les normes nationales vietnamiennes","CSRD et TNFD","ISSB et ODD"]),a:0,
  w:_("GRI gives the report structure; CDP is the investor data channel. The rest is context at MegaFab’s stage.","La GRI donne la structure du rapport ; le CDP est le canal de données des investisseurs. Le reste est du contexte à ce stade.")}
 ]},
/* ---------- 3.2 ---------- */
{id:"c1m3l2",min:10,t:_("ESG ratings: how agencies assess a company","Les notations ESG : comment les agences évaluent une entreprise"),
 goals:_(["Know how ESG ratings are produced","Understand why raters disagree","Know what a company can legitimately do"],["Savoir comment sont produites les notations ESG","Comprendre pourquoi les agences divergent","Savoir ce qu’une entreprise peut légitimement faire"]),
 steps:[
 {k:"vis",v:"deck",h:_("Rated without being asked","Notée sans avoir été consultée"),slides:[
  {l:"flow",h:_("How a rating is made","Comment se fabrique une notation"),steps:[
   {h:_("Collect","Collecter"),p:_("Public information: reports, filings, news.","Informations publiques : rapports, documents réglementaires, presse.")},
   {h:_("Fill the gaps","Combler les vides"),p:_("Estimates or sector penalties where nothing is disclosed.","Estimations ou pénalités sectorielles quand rien n’est publié.")},
   {h:_("Score and sell","Noter et vendre"),p:_("A proprietary method produces a score sold to investors. The company’s permission is not required.","Une méthode propriétaire produit une note vendue aux investisseurs. L’accord de l’entreprise n’est pas requis.")}]},
  {l:"icons",h:_("The main providers","Les principaux acteurs"),items:[
   {ic:"chart",h:_("MSCI","MSCI"),p:_("AAA to CCC, financial materiality focus, mainly larger companies","De AAA à CCC, axé sur la matérialité financière, surtout les grandes entreprises")},
   {ic:"alert",h:_("Sustainalytics","Sustainalytics"),p:_("ESG Risk score from 0 to 100, widely used by European pension funds","Score de risque ESG de 0 à 100, très utilisé par les fonds de pension européens")},
   {ic:"globe",h:_("S&P Global","S&P Global"),p:_("Corporate Sustainability Assessment; feeds the Dow Jones Sustainability Indices","Corporate Sustainability Assessment ; alimente les indices Dow Jones Sustainability")},
   {ic:"doc",h:_("CDP","CDP"),p:_("A to F disclosure scores on climate, water and forests","Notes de transparence de A à F sur le climat, l’eau et les forêts")}]},
  {l:"bars",h:_("How often raters agree (correlation)","À quel point les agences concordent (corrélation)"),rows:[
   {lab:_("Credit ratings: Moody’s vs S&P","Notations de crédit : Moody’s vs S&P"),v:99,val:"0.99",c:"#2F7D5B"},
   {lab:_("ESG ratings: average of major providers","Notations ESG : moyenne des grands acteurs"),v:54,val:"0.54",c:"#B5482B"}],
   note:_("Berg, Kölbel and Rigobon, “Aggregate Confusion”, Review of Finance, 2022. Causes: raters measure different things, measure them differently, and weight them differently.","Berg, Kölbel et Rigobon, « Aggregate Confusion », Review of Finance, 2022. Causes : les agences mesurent des choses différentes, différemment, avec des pondérations différentes.")},
  {l:"flow",h:_("What companies can actually do","Ce que les entreprises peuvent vraiment faire"),steps:[
   {h:_("Find out","Se renseigner"),p:_("Check which agencies cover you and request your profile.","Vérifier quelles agences vous couvrent et demander votre profil.")},
   {h:_("Close the unknowns","Lever les inconnues"),p:_("Basic disclosure removes the unknown-risk penalty. You don’t need to be perfect, just not unknown.","Une publication de base supprime la pénalité pour risque inconnu. Inutile d’être parfait, il suffit de ne pas être inconnu.")},
   {h:_("Correct facts","Corriger les faits"),p:_("Review the data and correct factual errors. That is legitimate; lobbying for a better score is not.","Relire les données et corriger les erreurs factuelles. C’est légitime ; faire pression pour une meilleure note ne l’est pas.")}]}
 ]},
 {k:"mcq",q:_("Two major ESG raters give the same company very different scores. What is the most likely reason?","Deux grandes agences donnent à la même entreprise des notes très différentes. Quelle est la raison la plus probable ?"),
  o:_(["One of the two agencies made a calculation mistake","They measure different things, with different methods and weightings","The company paid one agency for a better rating","ESG data is too unreliable to compare at all"],["L’une des deux agences a fait une erreur de calcul","Elles mesurent des choses différentes, avec d’autres méthodes et pondérations","L’entreprise a payé l’une des agences pour une meilleure note","Les données ESG sont trop peu fiables pour être comparées"]),a:1,
  w:_("You can’t optimise for every rating at once. Know which ones your key investors use and focus there.","Impossible d’optimiser toutes les notes à la fois. Identifiez celles qu’utilisent vos investisseurs clés et concentrez-vous dessus.")},
 {k:"sort",q:_("Legitimate or not? Sort what MegaFab could do about its ratings.","Légitime ou non ? Classez ce que MegaFab pourrait faire au sujet de ses notations."),cats:_(["Legitimate","Not legitimate"],["Légitime","Non légitime"]),
  items:[[_("Ask an agency for its profile of MegaFab","Demander à une agence son profil de MegaFab"),0],[_("Correct a wrong employee count in the data","Corriger un effectif erroné dans les données"),0],[_("Publish basic disclosure to remove the unknown-risk penalty","Publier une information de base pour lever la pénalité de risque inconnu"),0],[_("Offer consulting work to an analyst in exchange for a better score","Proposer une mission de conseil à un analyste contre une meilleure note"),1],[_("Hide an incident until the rating is published","Cacher un incident jusqu’à la publication de la note"),1]],
  w:_("Ratings don’t require your permission. Managing them requires your attention.","Les notations ne demandent pas votre accord. Les gérer demande votre attention.")}
 ]},
/* ---------- 3.3 ---------- */
{id:"c1m3l3",min:10,t:_("What stakeholders expect","Ce qu’attendent les parties prenantes"),
 goals:_(["Map four stakeholder groups","Know what investors and customers ask for","Build MegaFab’s stakeholder matrix"],["Cartographier quatre groupes de parties prenantes","Savoir ce que demandent investisseurs et clients","Construire la matrice des parties prenantes de MegaFab"]),
 steps:[
 {k:"vis",v:"mind",h:_("Four groups, four pressures","Quatre groupes, quatre pressions"),center:_("MegaFab’s stakeholders","Les parties prenantes de MegaFab"),
  branches:[
   {h:_("Investors","Investisseurs"),ic:"bank",p:_("Want numbers, not narrative.","Veulent des chiffres, pas un récit."),
    kids:_(["Comparable data: tCO₂e, injury rate, board independence","Targets with milestones","Honest disclosure of gaps","A company-specific materiality judgement"],["Des données comparables : tCO₂e, taux d’accidents, indépendance du conseil","Des objectifs avec des jalons","Une publication honnête des lacunes","Une analyse de matérialité propre à l’entreprise"])},
   {h:_("Customers","Clients"),ic:"tag",p:_("Set supplier standards and classify supplier risk.","Fixent des normes fournisseurs et classent le risque fournisseur."),
    kids:_(["Written, audited supply chain standards","Scope 1 and 2 data for their own Scope 3","EcoVadis, Sedex or in-house questionnaires"],["Des normes fournisseurs écrites et auditées","Des données scopes 1 et 2 pour leur propre scope 3","Des questionnaires EcoVadis, Sedex ou maison"])},
   {h:_("Employees","Salariés"),ic:"target",p:_("2,200 people: the biggest social exposure and the strongest potential champions.","2 200 personnes : la plus grande exposition sociale et les meilleurs relais potentiels."),
    kids:_(["Values that match daily reality","Visible progress they can talk about","A voice in designing the programme"],["Des valeurs fidèles à la réalité quotidienne","Des progrès visibles dont parler","Une voix dans la conception du programme"])},
   {h:_("Regulators, media, NGOs","Régulateurs, médias, ONG"),ic:"mega",p:_("Honest disclosure and no violations: the licence to operate.","Une information honnête et aucune infraction : le permis d’opérer.")}
  ]},
 {k:"vis",v:"deck",h:_("Signals that build or destroy trust","Les signaux qui créent ou détruisent la confiance"),slides:[
  {l:"compare",h:_("What a sophisticated investor reads","Ce que lit un investisseur averti"),
   left:{h:_("Low credibility","Faible crédibilité"),items:_(["Zero problems reported","A long generic list of topics","Narrative with no numbers"],["Aucun problème signalé","Une longue liste générique de sujets","Un récit sans chiffres"])},
   right:{h:_("High credibility","Forte crédibilité"),items:_(["Gaps acknowledged with a plan","Four material topics, explained","Figures comparable with peers"],["Des lacunes reconnues avec un plan","Quatre sujets matériels, expliqués","Des chiffres comparables aux pairs"])}},
  {l:"big",kick:_("Bottom line","En résumé"),big:_("Answer all four groups with one coherent programme, not the loudest voice this quarter.","Répondre aux quatre groupes avec un programme cohérent, pas à la voix la plus forte du trimestre.")}
 ]},
 {k:"match",q:_("Match each stakeholder to what it will ask MegaFab for first.","Associez chaque partie prenante à sa première demande à MegaFab."),
  pairs:_([["Penrith Capital","Numbers on the four high-materiality topics"],["A German car maker","Scope 1 and 2 data and a questionnaire"],["Vietnam plant staff","Standards they experience in practice"],["A journalist","Honest answers about subcontractors"]],[["Penrith Capital","Des chiffres sur les quatre sujets très matériels"],["Un constructeur allemand","Des données scopes 1 et 2 et un questionnaire"],["Le personnel de l’usine vietnamienne","Des normes vécues au quotidien"],["Un journaliste","Des réponses honnêtes sur les sous-traitants"]]),
  w:_("Different interests, different answers, one programme behind them.","Des intérêts différents, des réponses différentes, un seul programme derrière.")},
 {k:"multi",q:_("Which of these do institutional investors want from ESG disclosure? Select all that apply.","Que veulent les investisseurs institutionnels dans une publication ESG ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Quantitative, comparable data","Forward-looking targets","A complete list of charity activities","Honest disclosure of gaps and misses","A clear view of which topics are material"],["Des données chiffrées et comparables","Des objectifs prospectifs","La liste complète des actions caritatives","Une publication honnête des lacunes et échecs","Une vision claire des sujets matériels"]),a:[0,1,3,4],
  w:_("Charity activities are CSR, not investor information.","Les actions caritatives relèvent de la RSE, pas de l’information investisseur.")}
 ]},
/* ---------- 3.4 ---------- */
{id:"c1m3l4",min:10,t:_("Reading an ESG report: what to trust, what to question","Lire un rapport ESG : à quoi se fier, quoi questionner"),
 goals:_(["Apply a four-part reading framework","Spot green flags","Spot red flags"],["Appliquer une grille de lecture en quatre parties","Repérer les signaux positifs","Repérer les signaux d’alerte"]),
 steps:[
 {k:"vis",v:"deck",h:_("Thirty minutes, any report","Trente minutes, n’importe quel rapport"),slides:[
  {l:"icons",h:_("The four-part framework","La grille en quatre parties"),items:[
   {ic:"doc",h:_("Structure","Structure"),p:_("Is a credible framework used?","Un référentiel crédible est-il utilisé ?")},
   {ic:"chart",h:_("Data quality","Qualité des données"),p:_("Specific, comparable, consistent?","Précises, comparables, cohérentes ?")},
   {ic:"eye",h:_("Honesty","Honnêteté"),p:_("Are problems acknowledged?","Les problèmes sont-ils reconnus ?")},
   {ic:"target",h:_("Commitments","Engagements"),p:_("Targets with baselines and dates?","Des objectifs avec référence et échéances ?")}]},
  {l:"compare",h:_("Green flags and red flags","Signaux positifs et signaux d’alerte"),
   left:{h:_("Red flags","Signaux d’alerte"),items:_(["Only good news","“Committed to reducing impact”, with no baseline or year","Activities instead of outcomes: “12 training sessions”","Every topic treated as equally important","A bold CEO letter next to flat data"],["Uniquement de bonnes nouvelles","« Engagés à réduire notre impact », sans référence ni échéance","Des activités au lieu de résultats : « 12 formations »","Tous les sujets traités à égalité","Une lettre du PDG ambitieuse à côté de données stagnantes"])},
   right:{h:_("Green flags","Signaux positifs"),items:_(["A GRI content index","Independent assurance","Year-on-year data, declines included","Gaps acknowledged with a plan","Named board accountability"],["Un index de contenu GRI","Une vérification indépendante","Des données pluriannuelles, baisses comprises","Des lacunes reconnues avec un plan","Une responsabilité nommée au conseil"])}},
  {l:"big",kick:_("A reading habit","Un réflexe de lecture"),big:_("Read the data section, not the letter.","Lisez les données, pas la lettre."),sub:_("When ambition and numbers disagree, the numbers are the report.","Quand l’ambition et les chiffres divergent, ce sont les chiffres qui font foi.")}
 ]},
 {k:"spot",q:_("Here is an extract from a supplier’s sustainability report. Tap every sentence that is a red flag.","Voici un extrait du rapport de durabilité d’un fournisseur. Touchez chaque phrase qui est un signal d’alerte."),
  sents:_(["We are committed to reducing our environmental impact.","Scope 1 and 2 emissions fell from 12,400 to 11,100 tCO₂e (2024 to 2025), verified by an independent assurer.","We ran 14 wellbeing workshops across our sites.","Our injury rate rose this year at the Vietnam plant; the root causes and actions are set out on page 18.","Every one of our targets was exceeded."],
          ["Nous nous engageons à réduire notre impact environnemental.","Les émissions des scopes 1 et 2 sont passées de 12 400 à 11 100 tCO₂e (2024 à 2025), vérifiées par un auditeur indépendant.","Nous avons organisé 14 ateliers bien-être sur nos sites.","Notre taux d’accidents a augmenté cette année à l’usine vietnamienne ; les causes et actions figurent page 18.","Tous nos objectifs ont été dépassés."]),
  a:[0,2,4],
  w:_("A vague commitment, an activity instead of an outcome, and a perfect record. The verified figures and the honest decline are green flags.","Un engagement vague, une activité au lieu d’un résultat, et un bilan parfait. Les chiffres vérifiés et la baisse assumée sont des signaux positifs.")},
 {k:"sort",q:_("Activity or outcome?","Activité ou résultat ?"),cats:_(["Activity","Outcome"],["Activité","Résultat"]),
  items:[[_("“Ran 12 safety training sessions”","« 12 formations sécurité organisées »"),0],[_("“35% fewer incidents after the training”","« 35 % d’incidents en moins après la formation »"),1],[_("“Installed LED lighting in two halls”","« Éclairage LED installé dans deux ateliers »"),0],[_("“Electricity use down 9% per tonne produced”","« Électricité en baisse de 9 % par tonne produite »"),1]],
  w:_("A report heavy on inputs is measuring the wrong thing.","Un rapport chargé en moyens mesure la mauvaise chose.")}
 ]}
],
quiz:[
 {q:_("What is the primary purpose of the GRI Standards?","Quel est l’objectif principal des normes GRI ?"),
  o:_(["To comply with the European Union’s corporate sustainability reporting law","To report the company’s impacts on the economy, environment and people that stakeholders need to know","To calculate a company’s Scope 1, 2 and 3 greenhouse gas emissions","To rate companies on a scale from AAA to CCC for investors","To replace financial reporting with a broader integrated report"],["Se conformer à la loi européenne sur le reporting de durabilité des entreprises","Publier les impacts de l’entreprise sur l’économie, l’environnement et les personnes, utiles aux parties prenantes","Calculer les émissions de gaz à effet de serre des scopes 1, 2 et 3","Noter les entreprises de AAA à CCC à l’intention des investisseurs","Remplacer le reporting financier par un rapport intégré plus large"]),a:1,
  w:_("GRI is impact reporting: what the company does to the world. ISSB asks what sustainability does to the company.","La GRI porte sur l’impact : ce que l’entreprise fait au monde. L’ISSB porte sur ce que la durabilité fait à l’entreprise.")},
 {q:_("What does research show about agreement between major ESG raters?","Que montrent les recherches sur la concordance entre grandes agences ESG ?"),
  o:_(["Very high, with correlations above 0.9 as for credit ratings","Around 0.5 on average, because raters measure different things in different ways","High, because they all apply the same disclosure-based method","Low only for emerging-market companies with poor disclosure","Low only because some raters are paid by the companies they rate"],["Très forte, avec des corrélations au-dessus de 0,9 comme pour le crédit","Environ 0,5 en moyenne, car les agences mesurent des choses différentes autrement","Forte, car elles appliquent toutes la même méthode fondée sur la publication","Faible seulement pour les entreprises des marchés émergents peu transparentes","Faible seulement parce que certaines agences sont payées par les entreprises notées"]),a:1,
  w:_("The “Aggregate Confusion” study found an average correlation of about 0.54, against about 0.99 for credit ratings.","L’étude « Aggregate Confusion » a trouvé une corrélation moyenne d’environ 0,54, contre environ 0,99 pour les notations de crédit.")},
 {q:_("Which list contains only things investors want from ESG disclosure?","Quelle liste ne contient que ce que les investisseurs attendent d’une publication ESG ?"),
  o:_(["Comparable data, forward targets, honest gaps, material focus","Charity activities, comparable data, forward targets","Honest gaps, charity activities, long topic lists","Long topic lists, CEO letter, photos"],["Données comparables, objectifs prospectifs, lacunes assumées, focus matériel","Actions caritatives, données comparables, objectifs","Lacunes assumées, actions caritatives, longues listes","Longues listes de sujets, lettre du PDG, photos"]),a:0,
  w:_("Investors need numbers for models, direction, credibility and focus.","Les investisseurs ont besoin de chiffres pour leurs modèles, d’une direction, de crédibilité et de focus.")},
 {q:_("What does CDP mean in practice for MegaFab?","Que représente concrètement le CDP pour MegaFab ?"),
  o:_(["A government agency that sends mandatory environmental questionnaires","A non-profit sending questionnaires for investor signatories; no answer earns a public F","A rating agency that replaces MSCI and Sustainalytics for small caps","Irrelevant, because AIM-listed companies are outside its scope","A questionnaire limited to climate that suppliers can safely ignore"],["Une agence publique qui envoie des questionnaires environnementaux obligatoires","Une ONG qui envoie des questionnaires pour des investisseurs signataires ; ne pas répondre vaut un F public","Une agence de notation qui remplace MSCI et Sustainalytics pour les petites capitalisations","Sans objet, car les sociétés cotées sur l’AIM sont hors de son champ","Un questionnaire limité au climat que les fournisseurs peuvent ignorer sans risque"]),a:1,
  w:_("Companies are requested by the investors who hold their shares. CDP also covers water and forests.","Les entreprises sont sollicitées par les investisseurs qui détiennent leurs actions. Le CDP couvre aussi l’eau et les forêts.")},
 {q:_("Which is a red flag in a sustainability report?","Lequel est un signal d’alerte dans un rapport de durabilité ?"),
  o:_(["It follows the GRI framework and includes a content index","It acknowledges data gaps and the targets it missed","It contains only positive stories, with no misses or open problems","It has been independently assured by a third party","It shows some indicators improving and others declining"],["Il suit le référentiel GRI et comporte un index de contenu","Il reconnaît les lacunes de données et les objectifs manqués","Il ne contient que des réussites, sans échec ni problème ouvert","Il a fait l’objet d’une vérification par un tiers indépendant","Il montre des indicateurs en hausse et d’autres en baisse"]),a:2,
  w:_("Real performance includes misses. A report with only good news is almost certainly incomplete.","Une vraie performance comporte des échecs. Un rapport sans mauvaise nouvelle est presque certainement incomplet.")}
]};

/* ===================== MODULE 4 — Making ESG work in your organisation ===================== */
M.modules[3]={id:"c1m4", t:_("Making ESG work in your organisation","Faire fonctionner l’ESG dans votre organisation"),
lessons:[
/* ---------- 4.1 ---------- */
{id:"c1m4l1",min:11,t:_("Building the internal case","Construire l’argumentaire interne"),
 goals:_(["Know the four ways programmes fail internally","Translate ESG into each function’s language","Build a board-ready case"],["Connaître les quatre causes d’échec interne","Traduire l’ESG dans la langue de chaque fonction","Construire un dossier prêt pour le conseil"]),
 steps:[
 {k:"vis",v:"deck",h:_("Killed from the inside","Tués de l’intérieur"),
  intro:_("ESG programmes are rarely killed by external opposition. They are killed by internal misalignment.","Les programmes ESG meurent rarement d’une opposition extérieure. Ils meurent d’un désalignement interne."),
  slides:[
  {l:"icons",h:_("Four ways programmes fail","Quatre façons d’échouer"),items:[
   {ic:"mega",h:_("Wrong language","Mauvais langage"),p:_("“Sustainability strategy” means nothing to a CFO","« Stratégie de durabilité » ne dit rien à un directeur financier")},
   {ic:"coin",h:_("No financial case","Pas d’argument financier"),p:_("“Important for the long term” is not a budget request","« Important à long terme » n’est pas une demande de budget")},
   {ic:"bank",h:_("Sponsor too junior","Sponsor trop junior"),p:_("A mid-level owner can only produce documents","Un porteur intermédiaire ne peut produire que des documents")},
   {ic:"globe",h:_("Scope too wide","Périmètre trop large"),p:_("Everything at once ends in paralysis","Tout à la fois mène à la paralysie")}]},
  {l:"compare",h:_("The cost of inaction","Le coût de l’inaction"),
   left:{h:_("Cost of not building","Coût de ne rien faire"),items:_(["Penrith’s investment at risk","Car maker contracts under review","A Boohoo-type event: £1bn in a week","A public CDP F seen by every investor","Talent lost to credible competitors"],["L’investissement de Penrith menacé","Des contrats automobiles réexaminés","Un événement de type Boohoo : 1 Md£ en une semaine","Un F public au CDP vu de tous les investisseurs","Des talents perdus au profit de concurrents crédibles"])},
   right:{h:_("Cost of building","Coût d’agir"),items:_(["Energy baseline: minimal","Documenting practices: internal time","Penrith response and CDP: weeks of work"],["Base énergétique : minime","Formaliser les pratiques : du temps interne","Réponse à Penrith et CDP : quelques semaines de travail"])}},
  {l:"compare",h:_("The sponsor sets the ceiling","Le sponsor fixe le plafond"),
   left:{h:_("Mid-level sponsor","Sponsor intermédiaire"),items:_(["Reports and policies","No procurement changes","No board governance, no capital"],["Rapports et politiques","Aucun changement des achats","Ni gouvernance du conseil, ni capital"])},
   right:{h:_("Board or C-suite sponsor","Sponsor au conseil ou au comité de direction"),items:_(["Procurement standards change","Board governance added","Capital allocated; ESG in the risk register"],["Les normes d’achat changent","La gouvernance du conseil évolue","Du capital alloué ; l’ESG au registre des risques"])}},
  {l:"flow",h:_("Marcus Chen’s board item 6","Le point 6 de Marcus Chen au conseil"),steps:[
   {h:_("Three events in motion","Trois événements en cours"),p:_("Penrith’s condition; car maker questionnaires; the same supply chain gap as Boohoo.","La condition de Penrith ; les questionnaires automobiles ; la même faille fournisseurs que Boohoo.")},
   {h:_("A four-quarter programme","Un programme sur quatre trimestres"),p:_("Q1 energy baseline and Penrith response; Q2 supplier engagement; Q3 first report and CDP; Q4 board governance review.","T1 base énergétique et réponse à Penrith ; T2 dialogue fournisseurs ; T3 premier rapport et CDP ; T4 revue de la gouvernance.")},
   {h:_("One request","Une demande"),p:_("Sponsorship and a bounded budget.","Un sponsor et un budget limité.")}]}
 ]},
 {k:"match",q:_("Translate the same ESG programme for each audience.","Traduisez le même programme ESG pour chaque public."),
  pairs:_([["CFO","Cost of capital and energy payback"],["HR","Recruitment edge and attrition cost"],["Operations","Where energy is wasted, and supply disruptions"],["Procurement","Undocumented supplier risk with no early warning"],["Board","Three commercial events already in motion"]],[["Directeur financier","Coût du capital et retour sur l’énergie"],["RH","Avantage au recrutement et coût du turnover"],["Opérations","Où l’énergie est gaspillée, et les ruptures d’approvisionnement"],["Achats","Un risque fournisseur non documenté et sans alerte"],["Conseil","Trois événements commerciaux déjà en cours"]]),
  w:_("Nobody says no to ESG when you describe correctly what they already care about.","Personne ne dit non à l’ESG quand on décrit correctement ce qui lui importe déjà.")},
 {k:"mcq",q:_("What should Marcus Chen lead with at the board?","Par quoi Marcus Chen doit-il commencer devant le conseil ?"),
  o:_(["A summary of global ESG trends and investor expectations","Three commercial events already in motion, with a scoped programme and timeline","The UN Sustainable Development Goals MegaFab could support","A request to hire a large sustainability team before anything else"],["Un panorama des tendances ESG mondiales et des attentes des investisseurs","Trois événements commerciaux déjà en cours, avec un programme cadré et un calendrier","Les Objectifs de développement durable que MegaFab pourrait soutenir","Une demande de recruter une grande équipe durabilité avant toute chose"]),a:1,
  w:_("Specific events, specific risks, specific programme, specific timeline.","Des événements précis, des risques précis, un programme précis, un calendrier précis.")}
 ]},
/* ---------- 4.2 ---------- */
{id:"c1m4l2",min:10,t:_("Early actions and common pitfalls","Premières actions et écueils fréquents"),
 goals:_(["Pick four quick wins","Recognise four common traps","Follow the measure, build, report order"],["Choisir quatre gains rapides","Reconnaître quatre pièges courants","Suivre l’ordre mesurer, construire, publier"]),
 steps:[
 {k:"vis",v:"mind",layout:"tree",h:_("Four quick wins, four traps","Quatre gains rapides, quatre pièges"),center:_("MegaFab’s first year","La première année de MegaFab"),
  branches:[
   {h:_("Quick win: energy baseline","Gain rapide : base énergétique"),ic:"chart",p:_("Utility bills, then kWh by site, then a Scope 1 and 2 estimate. Days, not months.","Factures, puis kWh par site, puis une estimation scopes 1 et 2. Des jours, pas des mois.")},
   {h:_("Quick win: document what exists","Gain rapide : formaliser l’existant"),ic:"doc",p:_("46 years of safety, supplier and governance practice, put into ESG language.","46 ans de pratiques de sécurité, de relations fournisseurs et de gouvernance, traduites en langage ESG.")},
   {h:_("Trap: the glossy report","Piège : le beau rapport"),ic:"alert",p:_("A report before measurement collapses at the first follow-up question.","Un rapport avant la mesure s’effondre à la première question de suivi.")},
   {h:_("Trap: the sustainability ghetto","Piège : le ghetto durabilité"),ic:"bank",p:_("The sustainability team coordinates; it cannot own energy, procurement or board governance.","L’équipe durabilité coordonne ; elle ne peut pas porter l’énergie, les achats ou la gouvernance.")},
   {h:_("Trap: boiling the ocean","Piège : vouloir tout faire"),ic:"globe",p:_("Eighteen months of activity with nothing measurable. Materiality is the cure.","Dix-huit mois d’activité sans rien de mesurable. La matérialité est le remède.")},
   {h:_("Trap: the metrics mirage","Piège : le mirage des indicateurs"),ic:"eye",p:_("“10 supplier audits” is activity. “3 critical findings fixed in 90 days” is an outcome.","« 10 audits fournisseurs » est une activité. « 3 non-conformités critiques corrigées en 90 jours » est un résultat.")}
  ]},
 {k:"vis",v:"deck",h:_("The right order","Le bon ordre"),slides:[
  {l:"compare",h:_("Order matters","L’ordre compte"),
   left:{h:_("Wrong order","Mauvais ordre"),items:_(["Report the intent","Build","Measure","Cannot answer follow-up questions"],["Publier l’intention","Construire","Mesurer","Incapable de répondre aux questions de suivi"])},
   right:{h:_("Right order","Bon ordre"),items:_(["Measure what exists","Build on the material gaps","Report what you actually did, with defensible data"],["Mesurer l’existant","Construire sur les lacunes matérielles","Publier ce qui a été fait, avec des données défendables"])}},
  {l:"timeline",h:_("MegaFab’s first 12 months","Les 12 premiers mois de MegaFab"),ev:[
   {d:_("Months 1–2","Mois 1-2"),t:_("Energy baseline; safety documentation; interim reply to Penrith","Base énergétique ; documentation sécurité ; réponse intermédiaire à Penrith")},
   {d:_("Months 3–4","Mois 3-4"),t:_("CDP response; supplier self-assessments sent; board paper for sponsorship","Réponse au CDP ; auto-évaluations fournisseurs envoyées ; note au conseil pour le sponsor")},
   {d:_("Months 5–8","Mois 5-8"),t:_("Efficiency investments scoped; audit partner found; loan talks started","Investissements d’efficacité cadrés ; partenaire d’audit trouvé ; discussions de prêt engagées")},
   {d:_("Months 9–12","Mois 9-12"),t:_("First data-based GRI-aligned report; assurance scoped; year 1 summary to the board","Premier rapport aligné GRI fondé sur des données ; vérification cadrée ; bilan de l’année 1 au conseil")}]}
 ]},
 {k:"order",q:_("Put the three phases in the right order.","Remettez les trois phases dans le bon ordre."),
  items:_(["Measure the baseline","Build targeted actions","Report with defensible data"],["Mesurer la référence","Construire des actions ciblées","Publier avec des données défendables"]),
  w:_("You can’t report honestly on what you haven’t measured. Measure first. Always.","On ne peut pas publier honnêtement ce qu’on n’a pas mesuré. Mesurer d’abord. Toujours.")},
 {k:"sort",q:_("Quick win or trap?","Gain rapide ou piège ?"),cats:_(["Quick win","Trap"],["Gain rapide","Piège"]),
  items:[[_("Reply to the CDP request, even with a D","Répondre au CDP, même avec un D"),0],[_("Email suppliers a basic self-assessment","Envoyer aux fournisseurs une auto-évaluation simple"),0],[_("Commission a 40-page report before any data exists","Commander un rapport de 40 pages avant d’avoir des données"),1],[_("Launch twelve workstreams at once","Lancer douze chantiers à la fois"),1],[_("Report the number of training hours as the main KPI","Faire du nombre d’heures de formation l’indicateur principal"),1]],
  w:_("A D or C at CDP is far better than an F for not responding.","Un D ou un C au CDP vaut bien mieux qu’un F pour absence de réponse.")},
 {k:"mcq",q:_("What is MegaFab’s most valuable first action?","Quelle est la première action la plus utile pour MegaFab ?"),
  o:_(["Hire a Head of Sustainability first","Commission a professional sustainability report","Baseline energy at each site from utility bills","Apply for B Corp certification straight away"],["Recruter d’abord un responsable durabilité","Commander un rapport de durabilité professionnel","Établir la base énergétique de chaque site par les factures","Demander tout de suite la certification B Corp"]),a:2,
  w:_("It uses data that already exists, costs almost nothing, and unlocks the Penrith reply, the loan conversation and every future environmental disclosure.","Elle s’appuie sur des données existantes, ne coûte presque rien et débloque la réponse à Penrith, la discussion de prêt et toute publication environnementale future.")}
 ]},
/* ---------- 4.3 ---------- */
{id:"c1m4l3",min:9,t:_("Building an ESG roadmap","Construire une feuille de route ESG"),
 goals:_(["Use the three-horizon roadmap","Apply it to your own organisation","Know what to do on Monday"],["Utiliser la feuille de route en trois horizons","L’appliquer à votre organisation","Savoir quoi faire lundi"]),
 steps:[
 {k:"vis",v:"deck",h:_("Know it, prove it, use it","Le connaître, le prouver, en tirer parti"),slides:[
  {l:"timeline",h:_("Three horizons for MegaFab","Trois horizons pour MegaFab"),ev:[
   {d:_("0–12 months","0-12 mois"),t:_("Establish the foundation: baseline, documentation, Penrith and CDP responses, supplier dialogue, board sponsor. A company that knows what it measures.","Poser les bases : référence, documentation, réponses à Penrith et au CDP, dialogue fournisseurs, sponsor au conseil. Une entreprise qui sait ce qu’elle mesure.")},
   {d:_("12–36 months","12-36 mois"),t:_("Build credibility: GRI report, efficiency savings, supplier remediation, a sustainability-linked loan, ESG in the risk register.","Construire la crédibilité : rapport GRI, économies d’énergie, remédiation fournisseurs, prêt indexé, ESG au registre des risques.")},
   {d:_("36–60 months","36-60 mois"),t:_("Differentiate: EV components, ESG as a procurement advantage, preferential capital, ESG in executive pay.","Se différencier : composants VE, l’ESG comme avantage commercial, capital à conditions préférentielles, ESG dans la rémunération des dirigeants.")}]},
  {l:"flow",h:_("Apply it to your organisation","L’appliquer à votre organisation"),steps:[
   {h:_("Find your Penrith letter","Trouver votre lettre de Penrith"),p:_("Which investor, customer or regulator can’t you fully answer today?","Quel investisseur, client ou régulateur ne pouvez-vous pas satisfaire aujourd’hui ?")},
   {h:_("Run your materiality scan","Faire votre analyse de matérialité"),p:_("Use the four-step lens. Your context is not MegaFab’s.","Utilisez la grille en quatre étapes. Votre contexte n’est pas celui de MegaFab.")},
   {h:_("Find the sponsor","Trouver le sponsor"),p:_("Use the translation guide and quantify the case.","Utilisez le guide de traduction et chiffrez l’argument.")},
   {h:_("Measure, build, report","Mesurer, construire, publier"),p:_("Start with the highest-priority area.","Commencez par le domaine le plus prioritaire.")}]},
  {l:"icons",h:_("What to do on Monday","Quoi faire lundi"),items:[
   {ic:"search",h:_("Inventory","Inventaire"),p:_("What ESG information already exists: energy data, safety procedures, supplier standards, past questionnaires?","Quelles informations ESG existent déjà : énergie, procédures de sécurité, normes fournisseurs, questionnaires passés ?")},
   {ic:"chart",h:_("Ratings check","Vérifier les notations"),p:_("Look up your CDP score and any public rating data","Consultez votre note CDP et les données de notation publiques")},
   {ic:"target",h:_("One stakeholder","Une partie prenante"),p:_("Read the most pressing ask in detail: that is the scope of your first action","Lisez en détail la demande la plus pressante : c’est le périmètre de votre première action")}]}
 ]},
 {k:"mcq",q:_("A manufacturer like MegaFab receives its first ESG questionnaire from a car maker, with no programme in place. What is the right response?","Un industriel comme MegaFab reçoit son premier questionnaire ESG d’un constructeur, sans programme en place. Quelle est la bonne réponse ?"),
  o:_(["Decline: without a programme in place, any answer creates legal risk","Let a consultancy fill it in from best guesses and industry averages","Answer honestly with existing practices, admit the gaps and give a timeline to close them","Fill it in with the performance the company is targeting in two years"],["Refuser : sans programme en place, toute réponse crée un risque juridique","Laisser un cabinet le remplir au mieux à partir de moyennes sectorielles","Répondre honnêtement avec les pratiques existantes, admettre les lacunes et donner un calendrier","Le remplir avec la performance que l’entreprise vise dans deux ans"]),a:2,
  w:_("The company has real practices to describe, and honest gap disclosure builds more credibility than silence or invention.","L’entreprise a de vraies pratiques à décrire, et reconnaître ses lacunes crée plus de crédibilité que le silence ou l’invention.")},
 {k:"order",q:_("Put the three horizons in order.","Remettez les trois horizons dans l’ordre."),
  items:_(["Know what you have","Make it credible","Make it an advantage"],["Savoir ce que l’on a","Le rendre crédible","En faire un avantage"]),
  w:_("Foundation, credibility, differentiation.","Bases, crédibilité, différenciation.")}
 ]}
],
quiz:[
 {q:_("What is the most common reason ESG programmes fail internally?","Quelle est la cause la plus fréquente d’échec interne des programmes ESG ?"),
  o:_(["Lack of external pressure from investors and customers","ESG is pitched in ESG jargon, not in each function’s language","The programme is too expensive for most budgets","IT systems cannot collect the data required","Most chief executives are opposed to ESG work"],["Le manque de pression des investisseurs et des clients","L’ESG est présenté dans son jargon, pas dans la langue de chaque fonction","Le programme est trop coûteux pour la plupart des budgets","Les systèmes informatiques ne peuvent pas collecter les données","La plupart des dirigeants sont opposés au travail ESG"]),a:1,
  w:_("A CFO cares about cost of capital and documented risk reduction, not “sustainability strategy”.","Un directeur financier s’intéresse au coût du capital et à la réduction documentée des risques, pas à la « stratégie de durabilité ».")},
 {q:_("What is MegaFab’s most valuable first action?","Quelle est la première action la plus utile pour MegaFab ?"),
  o:_(["Hire a Head of Sustainability to lead the work","Commission a professional sustainability report","Baseline energy at each site from existing utility bills","Run a full third-party audit of the supply chain","Apply for B Corp certification as a first signal"],["Recruter un responsable durabilité pour piloter le travail","Commander un rapport de durabilité professionnel","Établir la base énergétique de chaque site par les factures existantes","Faire auditer toute la chaîne d’approvisionnement par un tiers","Demander la certification B Corp comme premier signal"]),a:2,
  w:_("Highest value, lowest cost, fewest dependencies.","La plus forte valeur, le plus faible coût, le moins de dépendances.")},
 {q:_("Why is producing a sustainability report before building the programme a problem?","Pourquoi publier un rapport de durabilité avant de construire le programme pose-t-il problème ?"),
  o:_(["Professional reports are too expensive for a company of this size","The report describes a programme that does not exist and collapses at the first follow-up","The GRI Standards forbid a first report without prior data","A first report must be externally assured before publication","An outside consultancy would not know the business well enough"],["Un rapport professionnel coûte trop cher pour une entreprise de cette taille","Le rapport décrit un programme qui n’existe pas et s’effondre à la première question","Les normes GRI interdisent un premier rapport sans données antérieures","Un premier rapport doit être vérifié par un tiers avant publication","Un cabinet extérieur ne connaîtrait pas assez bien l’entreprise"]),a:1,
  w:_("A report is the output of a measurement and management system, not a substitute for one.","Un rapport est le produit d’un système de mesure et de gestion, pas son substitut.")},
 {q:_("Where must the primary ESG sponsor sit for the programme to succeed?","Où doit se situer le sponsor principal pour que le programme réussisse ?"),
  o:_(["The sustainability team leader","The communications director","Board or C-suite level","Only the CFO","The head of operations"],["Le responsable de l’équipe durabilité","Le directeur de la communication","Au conseil ou au comité de direction","Uniquement le directeur financier","Le directeur des opérations"]),a:2,
  w:_("Procurement policy, board governance and capital allocation can’t be decided below that level.","Les politiques d’achat, la gouvernance du conseil et l’allocation du capital ne se décident pas en dessous.")},
 {q:_("A manufacturer with no programme receives its first customer ESG questionnaire. What is the right immediate response?","Un industriel sans programme reçoit son premier questionnaire ESG client. Quelle est la bonne réponse immédiate ?"),
  o:_(["Decline to respond until a formal programme exists","Have a consultancy answer on its behalf using estimates","Answer honestly with existing practices, admit gaps and give a timeline","Ask for six months to build a programme before answering","Answer with the performance it hopes to reach in two years"],["Ne pas répondre tant qu’aucun programme formel n’existe","Faire répondre un cabinet à sa place à partir d’estimations","Répondre honnêtement avec l’existant, admettre les lacunes et donner un calendrier","Demander six mois pour construire un programme avant de répondre","Répondre avec la performance qu’elle espère atteindre dans deux ans"]),a:2,
  w:_("Real practices exist, and honest gaps with a plan are more credible than silence or aspiration presented as fact.","Les pratiques existent, et des lacunes assumées avec un plan sont plus crédibles que le silence ou l’aspiration présentée comme un fait.")}
]};

})();
