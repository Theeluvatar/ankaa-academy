/* Course 8 — Practical ESG Reporting and Disclosure. Modules 1–3. As at November 2026. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.C8M = window.C8M || [];

M[0] = {id:"c8m1", t:_("Planning the report","Préparer le rapport"),
lessons:[
{id:"c8m1l1",min:10,t:_("What Alderton has to report, and why","Ce qu’Alderton doit publier, et pourquoi"),
 goals:_(["Sort obligations into mandatory, comply-or-explain and expected","Map obligations entity by entity","Name what inadequate reporting costs"],["Classer les obligations en obligatoires, « se conformer ou expliquer » et attendues","Cartographier les obligations entité par entité","Dire ce que coûte un reporting insuffisant"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three tiers of obligation","Trois niveaux d’obligation"),
  c:_("Alderton Group plc: a London-listed specialty chemicals group with about £1.2bn revenue and plants in the UK, Wolfsburg in Germany and Selangor in Malaysia. It is preparing its first standalone sustainability report, on FY2026, for publication in June 2027.","Alderton Group plc : un groupe de chimie de spécialité coté à Londres, environ 1,2 Md£ de chiffre d’affaires, avec des usines au Royaume-Uni, à Wolfsburg en Allemagne et à Selangor en Malaisie. Il prépare son premier rapport de durabilité autonome, sur l’exercice 2026, à publier en juin 2027."),
  slides:[
  {l:"compare",neutral:true,h:_("From law to expectation","De la loi à l’attente"),
   left:{h:_("Required","Exigé"),items:_(["UK listing rules: TCFD-aligned climate reporting, replaced by UK SRS for years from January 2027","UK SECR: energy and carbon in the directors’ report","CSRD for companies above the 2026 thresholds"],["Règles de cotation britanniques : publication climat alignée sur la TCFD, remplacée par les UK SRS pour les exercices ouverts dès janvier 2027","SECR britannique : énergie et carbone dans le rapport de gestion","La CSRD pour les entreprises au-dessus des seuils de 2026"])},
   right:{h:_("Expected","Attendu"),items:_(["GRI, asked for by stewardship investors such as LGIM and Norges Bank","CDP, requested by hundreds of institutional investors","SASB Chemicals metrics for investor comparability"],["La GRI, demandée par des investisseurs engagés comme LGIM et Norges Bank","Le CDP, demandé par des centaines d’investisseurs institutionnels","Les indicateurs SASB Chimie pour la comparabilité entre investisseurs"])}},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Alderton’s obligations, entity by entity","Les obligations d’Alderton, entité par entité"),meta:_("FY2026 reporting cycle","Cycle de reporting 2026"),
   facts:_(["Alderton Group plc: TCFD-aligned climate reporting in the annual report now; UK SRS from FY2027","Alderton Germany GmbH: turnover of about €320m, below the CSRD’s €450m threshold after the Omnibus, so out of mandatory scope","Group: GRI and CDP expected by investors; CDP not yet answered","Group: SASB Chemicals table planned for investor comparability"],["Alderton Group plc : publication climat alignée sur la TCFD dans le rapport annuel dès maintenant ; UK SRS à partir de 2027","Alderton Germany GmbH : environ 320 M€ de chiffre d’affaires, sous le seuil de 450 M€ de la CSRD après l’Omnibus, donc hors du champ obligatoire","Groupe : GRI et CDP attendus par les investisseurs ; le CDP n’a encore jamais été rempli","Groupe : un tableau SASB Chimie prévu pour la comparabilité"]),
   lesson:_("The obligations sit at different levels of the group. Mapping them by entity before writing anything avoids both gaps and duplicated effort.","Les obligations se situent à différents niveaux du groupe. Les cartographier par entité avant d’écrire évite à la fois les trous et les doublons.")},
  {l:"icons",h:_("What poor reporting costs","Ce que coûte un mauvais reporting"),items:[
    {ic:"bank",h:_("Regulatory","Réglementaire"),p:_("Restatements, FCA scrutiny, liability for misleading statements.","Retraitements, examen de la FCA, responsabilité pour déclarations trompeuses.")},
    {ic:"chart",h:_("Investors","Investisseurs"),p:_("Rating agencies fill gaps with sector estimates, which often understate performance.","Les agences comblent les trous avec des estimations sectorielles, souvent défavorables.")},
    {ic:"alert",h:_("Reputation","Réputation"),p:_("NGOs and journalists compare stated targets with published data.","ONG et journalistes comparent les objectifs affichés aux données publiées.")}]}
 ]},
 {k:"sort",q:_("Is each item required for Alderton, or expected?","Chaque élément est-il exigé pour Alderton, ou attendu ?"),cats:_(["Required","Expected"],["Exigé","Attendu"]),
  items:[[_("Climate disclosure in the annual report","La publication climat dans le rapport annuel"),0],[_("A CDP response","Une réponse au CDP"),1],[_("Energy and carbon reporting under SECR","Le reporting énergie et carbone au titre du SECR"),0],[_("A GRI content index","Un index de contenu GRI"),1],[_("A SASB Chemicals metrics table","Un tableau d’indicateurs SASB Chimie"),1]],
  w:_("Expected is not optional in practice: missing CDP gives an F score and draws attention from stewardship investors.","Attendu ne veut pas dire facultatif en pratique : ne pas répondre au CDP donne un F et attire l’attention des investisseurs engagés.")},
 {k:"mcq",q:_("Does Alderton’s German subsidiary have to publish a CSRD sustainability statement?","La filiale allemande d’Alderton doit-elle publier un état de durabilité CSRD ?"),
  o:_(["Yes, because it has more than 250 employees","No: after the 2026 Omnibus, an EU company needs more than 1,000 employees and €450m turnover, and Alderton Germany has about €320m","Yes, because the parent is listed","Only if it chooses GRI"],["Oui, car elle compte plus de 250 salariés","Non : depuis l’Omnibus de 2026, une entreprise européenne doit dépasser 1 000 salariés et 450 M€ de chiffre d’affaires, et Alderton Germany réalise environ 320 M€","Oui, car la société mère est cotée","Seulement si elle choisit la GRI"]),a:1,
  w:_("The 250-employee test belongs to the original CSRD. The group should still check each year whether its EU turnover brings it in as a non-EU parent.","Le seuil de 250 salariés appartient à la CSRD d’origine. Le groupe doit tout de même vérifier chaque année si son chiffre d’affaires européen le fait entrer en tant que société mère non européenne.")}
 ]},

{id:"c8m1l2",min:10,t:_("Fitting the frameworks together","Faire tenir les référentiels ensemble"),
 goals:_(["Give each framework its role in one report","Lay out a report that serves several frameworks","Decide Alderton’s framework set"],["Donner à chaque référentiel son rôle dans un même rapport","Structurer un rapport qui serve plusieurs référentiels","Décider du jeu de référentiels d’Alderton"]),
 steps:[
 {k:"vis",v:"deck",h:_("One report, several frameworks","Un rapport, plusieurs référentiels"),
  slides:[
  {l:"icons",h:_("Each framework’s job","Le rôle de chaque référentiel"),items:[
    {ic:"globe",h:_("GRI","GRI"),p:_("The backbone: impacts on people and the environment, for all stakeholders.","La colonne vertébrale : les impacts sur les personnes et l’environnement, pour toutes les parties prenantes.")},
    {ic:"bank",h:_("TCFD, then UK SRS","TCFD, puis UK SRS"),p:_("Climate risks and opportunities for investors, in the annual report.","Risques et opportunités climatiques pour les investisseurs, dans le rapport annuel.")},
    {ic:"factory",h:_("SASB Chemicals","SASB Chimie"),p:_("Sector metrics: hazardous waste, emissions, water, product safety.","Indicateurs sectoriels : déchets dangereux, émissions, eau, sécurité des produits.")},
    {ic:"doc",h:_("CDP","CDP"),p:_("A questionnaire answered from the same data.","Un questionnaire rempli à partir des mêmes données.")}]},
  {l:"flow",h:_("How the report is organised","Comment le rapport s’organise"),steps:[
    {h:_("Governance","Gouvernance"),p:_("TCFD governance pillar and GRI 2 governance disclosures together.","Le pilier gouvernance de la TCFD et les informations de gouvernance de GRI 2 ensemble.")},
    {h:_("Strategy and materiality","Stratégie et matérialité"),p:_("TCFD strategy with GRI 3 material topics.","La stratégie TCFD avec les enjeux matériels de GRI 3.")},
    {h:_("Environment","Environnement"),p:_("GRI 300 series, climate metrics and SASB chemicals metrics.","La série GRI 300, les indicateurs climat et les indicateurs SASB chimie.")},
    {h:_("Social","Social"),p:_("GRI 400 series.","La série GRI 400.")},
    {h:_("Appendices","Annexes"),p:_("GRI content index, TCFD index, SASB table, assurance report.","Index GRI, index TCFD, tableau SASB, rapport d’assurance.")}]}
 ]},
 {k:"match",q:_("Match each framework to the question it answers for Alderton.","Associez chaque référentiel à la question qu’il traite pour Alderton."),
  pairs:_([["GRI","What are our impacts on people and the environment?"],["TCFD and UK SRS","How does climate affect our enterprise value?"],["SASB Chemicals","Which metrics let investors compare us with other chemical companies?"],["CDP","How do we answer the questionnaire investors send each year?"]],[["GRI","Quels sont nos impacts sur les personnes et l’environnement ?"],["TCFD et UK SRS","Comment le climat affecte-t-il notre valeur ?"],["SASB Chimie","Quels indicateurs permettent aux investisseurs de nous comparer aux autres chimistes ?"],["CDP","Comment répondre au questionnaire que les investisseurs envoient chaque année ?"]]),
  w:_("They complement each other. The same emissions figure appears in all four, framed differently.","Ils se complètent. Le même chiffre d’émissions apparaît dans les quatre, présenté différemment.")},
 {k:"mcq",q:_("The Head of Finance wants the external auditors to review all ESG data as part of the financial audit. The Head of Sustainability disagrees. Who is right?","Le directeur financier veut que les commissaires aux comptes revoient toutes les données ESG dans le cadre de l’audit financier. La directrice durabilité n’est pas d’accord. Qui a raison ?"),
  o:_(["Finance: one audit is cheaper","Sustainability: ESG assurance uses its own standards, such as ISAE 3000 and 3410, now moving to ISSA 5000, and needs specific expertise","Neither: ESG data needs no review","Finance, because the FCA requires it"],["La finance : un seul audit coûte moins cher","La durabilité : l’assurance ESG suit ses propres normes, comme ISAE 3000 et 3410, en transition vers ISSA 5000, et exige une expertise spécifique","Aucun : les données ESG n’ont pas besoin de revue","La finance, car la FCA l’exige"]),a:1,
  w:_("The audit firm may provide both, but as a separate engagement under different standards, with people who understand GHG methods.","Le même cabinet peut fournir les deux, mais dans une mission distincte, selon d’autres normes, avec des personnes qui comprennent les méthodes GES.")}
 ]},

{id:"c8m1l3",min:10,t:_("The reporting calendar","Le calendrier de reporting"),
 goals:_(["Plan around fast and slow data","Build a calendar that protects review time","Avoid the four classic calendar failures"],["Planifier selon les données rapides et lentes","Construire un calendrier qui protège le temps de revue","Éviter les quatre échecs classiques de calendrier"]),
 steps:[
 {k:"vis",v:"deck",h:_("The calendar decides data quality","Le calendrier décide de la qualité des données"),
  slides:[
  {l:"bars",h:_("How long data takes to close after year-end","Le temps de clôture des données après la fin d’exercice"),rows:[
    {lab:_("Headcount, safety, energy bills, Scope 1 fuel","Effectifs, sécurité, factures d’énergie, combustibles scope 1"),v:30,val:_("About 4 weeks","Environ 4 semaines")},
    {lab:_("Scope 3 purchased goods, water, waste, Scope 2 market-based","Scope 3 achats, eau, déchets, scope 2 fondé sur le marché"),v:70,val:_("6 to 12 weeks","6 à 12 semaines")},
    {lab:_("Use of sold products, value chain social data","Utilisation des produits vendus, données sociales de la chaîne de valeur"),v:100,val:_("12 weeks or a prior-year estimate","12 semaines ou une estimation N-1")}],
   note:_("If data cannot be collected and checked within the calendar, either extend the calendar or disclose the limitation. Never publish unverified figures.","Si une donnée ne peut être collectée et vérifiée dans le calendrier, il faut soit allonger le calendrier, soit publier la limite. Jamais de chiffres non vérifiés.")},
  {l:"timeline",h:_("Alderton’s FY2026 calendar","Le calendrier 2026 d’Alderton"),ev:[
    {d:_("January","Janvier"),t:_("Kick-off, templates out, method frozen, prior-year restatement check. Hard close on 31 January for fast data.","Lancement, envoi des modèles, méthode figée, vérification des retraitements. Clôture ferme le 31 janvier pour les données rapides.")},
    {d:_("February","Février"),t:_("Extended close on 28 February for Scope 3, water, waste and supply chain data.","Clôture prolongée le 28 février pour le scope 3, l’eau, les déchets et la chaîne d’approvisionnement.")},
    {d:_("March","Mars"),t:_("Verification, data owner sign-off, comparison with prior year and budget. Data package to the assurer.","Vérification, validation par les responsables, comparaison avec N-1 et le budget. Dossier transmis à l’auditeur.")},
    {d:_("April–May","Avril-mai"),t:_("Narrative drafting, assurance review, legal and audit committee review, layout.","Rédaction, revue d’assurance, revue juridique et du comité d’audit, mise en page.")},
    {d:_("June","Juin"),t:_("Publication.","Publication.")}]}
 ]},
 {k:"match",q:_("Match each calendar failure to its prevention.","Associez chaque échec de calendrier à sa prévention."),
  pairs:_([["Malaysian data arrives three weeks late","A stated deadline with an escalation route"],["An emission factor source changes after collection","Freeze the method at kick-off"],["The assurer’s scope grows mid-cycle","Agree the assurance scope before finalising the calendar"],["Legal review is cut to meet the publication date","Protect review time with fixed buffers"]],[["Les données malaisiennes arrivent avec trois semaines de retard","Une échéance annoncée avec une voie d’escalade"],["La source d’un facteur d’émission change après la collecte","Figer la méthode au lancement"],["Le périmètre de l’auditeur s’élargit en cours de cycle","Arrêter le périmètre d’assurance avant de finaliser le calendrier"],["La revue juridique est raccourcie pour tenir la date","Protéger le temps de revue par des marges fixes"]]),
  w:_("For a first standalone report, add about three weeks in January for structural decisions: there is no previous report to copy.","Pour un premier rapport autonome, ajouter environ trois semaines en janvier pour les décisions de structure : il n’y a pas de rapport précédent à reprendre.")},
 {k:"mcq",q:_("A calendar closes ESG data on 15 January for a 31 December year-end. What is the main risk?","Un calendrier clôt les données ESG le 15 janvier pour une fin d’exercice au 31 décembre. Quel est le risque principal ?"),
  o:_(["The report will be too short","Two weeks is too little to collect and check slow data across three countries, so figures will be estimated or wrong","It is too late","None"],["Le rapport sera trop court","Deux semaines ne suffisent pas pour collecter et vérifier les données lentes dans trois pays : les chiffres seront estimés ou faux","C’est trop tard","Aucun"]),a:1,
  w:_("Data quality is set by the calendar long before anyone starts writing.","La qualité des données est fixée par le calendrier bien avant que quiconque commence à écrire.")}
 ]}
],
quiz:[
 {q:_("Where must Alderton’s climate disclosure appear?","Où doit figurer la publication climat d’Alderton ?"),o:_(["Only in the standalone report","In the annual report, under the listing rules","On LinkedIn","Only in CDP"],["Seulement dans le rapport autonome","Dans le rapport annuel, selon les règles de cotation","Sur LinkedIn","Seulement au CDP"]),a:1,w:_("A standalone report alone does not meet the obligation.","Un rapport autonome seul ne satisfait pas l’obligation.")},
 {q:_("What is the fundamental difference between GRI and ISSB?","Quelle est la différence fondamentale entre la GRI et l’ISSB ?"),o:_(["GRI is newer","GRI covers impacts for all stakeholders; ISSB covers effects on enterprise value for investors","ISSB is voluntary everywhere","There is none"],["La GRI est plus récente","La GRI couvre les impacts pour toutes les parties prenantes ; l’ISSB les effets sur la valeur pour les investisseurs","L’ISSB est volontaire partout","Aucune"]),a:1,w:_("Impact materiality versus financial materiality.","Matérialité d’impact contre matérialité financière.")},
 {q:_("Is Alderton Germany in CSRD scope after the Omnibus?","Alderton Germany est-elle dans le champ de la CSRD après l’Omnibus ?"),o:_(["Yes","No, below €450m turnover","Only for water","Only from 2035"],["Oui","Non, sous 450 M€ de chiffre d’affaires","Seulement pour l’eau","Seulement à partir de 2035"]),a:1,w:_("Both 1,000 employees and €450m are needed.","Il faut à la fois 1 000 salariés et 450 M€.")},
 {q:_("How does SASB relate to GRI?","Quel est le lien entre le SASB et la GRI ?"),o:_(["They compete","They complement: SASB adds sector metrics for investors to GRI’s broad impact disclosure","SASB replaced GRI","GRI replaced SASB"],["Ils sont concurrents","Ils se complètent : le SASB ajoute des indicateurs sectoriels pour les investisseurs à la publication large de la GRI","Le SASB a remplacé la GRI","La GRI a remplacé le SASB"]),a:1,w:_("Often shown as a table next to the GRI index.","Souvent présenté en tableau à côté de l’index GRI.")},
 {q:_("Data cannot be checked in time. What should the team do?","Une donnée ne peut être vérifiée à temps. Que doit faire l’équipe ?"),o:_(["Publish it anyway","Extend the calendar or disclose the limitation","Remove the topic","Use last year’s figure without saying so"],["La publier quand même","Allonger le calendrier ou publier la limite","Retirer le sujet","Reprendre le chiffre de l’an dernier sans le dire"]),a:1,w:_("Never publish unverified data.","Ne jamais publier de données non vérifiées.")}
]};

M[1] = {id:"c8m2", t:_("GRI in practice","La GRI en pratique"),
lessons:[
{id:"c8m2l1",min:10,t:_("GRI 2: describing how things work","GRI 2 : décrire comment les choses fonctionnent"),
 goals:_(["Know what the governance disclosures really ask","Avoid the five most common GRI 2 failures","Write compliant disclosures for Alderton"],["Savoir ce que demandent vraiment les informations de gouvernance","Éviter les cinq défaillances les plus fréquentes de GRI 2","Rédiger des informations conformes pour Alderton"]),
 steps:[
 {k:"vis",v:"deck",h:_("Function, not existence","Le fonctionnement, pas l’existence"),
  slides:[
  {l:"compare",h:_("Five common failures","Cinq défaillances fréquentes"),
   left:{h:_("As often written","Tel que souvent écrit"),items:_(["2-12: “The board oversees ESG.”","2-14: no mention of who approved the report","2-22: a generic CEO statement","2-25: a description of the grievance channel","2-29: a list of stakeholder groups"],["2-12 : « Le conseil supervise l’ESG. »","2-14 : aucune mention de qui a approuvé le rapport","2-22 : un message du PDG générique","2-25 : une description du canal de réclamation","2-29 : une liste de groupes de parties prenantes"])},
   right:{h:_("What is missing","Ce qui manque"),items:_(["Frequency, information reviewed, decisions taken","Who approved it and when","The link to material impacts and the challenges","What happens once a harm is confirmed","What each group raised and how Alderton responded"],["La fréquence, les informations examinées, les décisions prises","Qui l’a approuvé et quand","Le lien avec les impacts matériels et les difficultés","Ce qui se passe une fois un préjudice confirmé","Ce que chaque groupe a soulevé et comment Alderton a répondu"])}},
  {l:"big",kick:_("A distinction to keep","Une distinction à garder"),big:_("Having a policy, applying it, and repairing harm when it fails are three different disclosures.","Avoir une politique, l’appliquer, et réparer le préjudice quand elle échoue sont trois informations différentes.")}
 ]},
 {k:"spot",q:_("Draft GRI 2 text from Alderton. Tap the sentences a reviewer would mark as non-compliant.","Projet de texte GRI 2 d’Alderton. Touchez les phrases qu’un relecteur jugerait non conformes."),
  sents:_(["The board oversees our sustainability performance.","The Sustainability Committee met four times in FY2026 and approved revised interim emission targets in September.","This report was approved by the board on 14 May 2027.","We engage regularly with investors, employees, customers and communities.","When a grievance is upheld, the site manager agrees remediation with the complainant within 30 days and the outcome is reviewed by the Sustainability Committee."],
          ["Le conseil supervise notre performance de durabilité.","Le comité durabilité s’est réuni quatre fois en 2026 et a approuvé en septembre des objectifs intermédiaires révisés.","Ce rapport a été approuvé par le conseil le 14 mai 2027.","Nous dialoguons régulièrement avec les investisseurs, les salariés, les clients et les communautés.","Quand une réclamation est fondée, le directeur de site convient d’une réparation avec le plaignant sous 30 jours et le résultat est examiné par le comité durabilité."]),
  a:[0,3],
  w:_("Oversight without frequency or decisions, and engagement without topics or responses, describe existence, not function.","Une supervision sans fréquence ni décisions, et un dialogue sans sujets ni réponses, décrivent l’existence, pas le fonctionnement.")},
 {k:"match",q:_("Match each GRI 2 disclosure to what it must say.","Associez chaque information GRI 2 à ce qu’elle doit dire."),
  pairs:_([["2-12 Oversight of impacts","How often the board reviews impacts and what it decided"],["2-14 Role in reporting","Who reviewed and approved the report, and when"],["2-21 Pay ratio","Highest paid against median pay, with the method"],["2-23 Policy commitments","Each commitment with the instrument it refers to, such as the UNGPs"]],[["2-12 Supervision des impacts","À quelle fréquence le conseil examine les impacts et ce qu’il a décidé"],["2-14 Rôle dans le reporting","Qui a revu et approuvé le rapport, et quand"],["2-21 Ratio de rémunération","La plus haute rémunération face à la médiane, avec la méthode"],["2-23 Engagements","Chaque engagement avec l’instrument auquel il se réfère, comme les Principes directeurs de l’ONU"]]),
  w:_("Every one of these can be answered in a few precise sentences. Length is not the test; specificity is.","Chacune se traite en quelques phrases précises. La longueur n’est pas le critère ; la précision, si.")}
 ]},

{id:"c8m2l2",min:11,t:_("GRI 3 and the topic standards","GRI 3 et les normes thématiques"),
 goals:_(["Write the three parts of a GRI 3-3 disclosure","Know what the main topic standards require","Recognise five markers of credible disclosure"],["Rédiger les trois parties d’une information GRI 3-3","Savoir ce qu’exigent les principales normes thématiques","Reconnaître cinq marqueurs d’une publication crédible"]),
 steps:[
 {k:"vis",v:"deck",h:_("From material topic to published figure","Du sujet matériel au chiffre publié"),
  slides:[
  {l:"flow",h:_("The three parts of GRI 3-3","Les trois parties de GRI 3-3"),steps:[
    {h:_("Impacts","Impacts"),p:_("Actual and potential, negative and positive. “Our Selangor plant draws water in a stressed basin used by farmers.”","Réels et potentiels, négatifs et positifs. « Notre usine de Selangor prélève de l’eau dans un bassin en stress utilisé par des agriculteurs. »")},
    {h:_("Management","Gestion"),p:_("Policies, programmes, resources and responsible functions: what is done, not what is intended.","Politiques, programmes, moyens et fonctions responsables : ce qui est fait, pas ce qui est prévu.")},
    {h:_("Effectiveness","Efficacité"),p:_("Goals, progress, and what was changed as a result. The part most often missing.","Objectifs, progrès, et ce qui a été modifié en conséquence. La partie la plus souvent absente.")}]},
  {l:"bars",h:_("Alderton’s FY2026 emissions (GRI 305)","Les émissions 2026 d’Alderton (GRI 305)"),rows:[
    {lab:_("Scope 1","Scope 1"),v:20,val:_("8,240 tCO₂e: gas, process emissions, refrigerant leaks","8 240 tCO₂e : gaz, émissions de procédé, fuites de fluides frigorigènes")},
    {lab:_("Scope 2 location-based","Scope 2 localisation"),v:9,val:_("3,680 tCO₂e","3 680 tCO₂e")},
    {lab:_("Scope 2 market-based","Scope 2 marché"),v:4,val:_("1,420 tCO₂e: German renewable tariff and UK certificates","1 420 tCO₂e : tarif renouvelable allemand et certificats britanniques")},
    {lab:_("Scope 3 purchased goods","Scope 3 achats"),v:100,val:_("42,300 tCO₂e, covering 73% of spend","42 300 tCO₂e, couvrant 73 % des dépenses")}],
   note:_("Scope 3 Category 11, use of sold products, is not yet calculated; the method is due in FY2027. GRI 102 Climate Change replaces GRI 305 for reports from 2027.","Le scope 3 catégorie 11, utilisation des produits vendus, n’est pas encore calculé ; la méthode est prévue pour 2027. GRI 102 Changement climatique remplace GRI 305 pour les rapports à partir de 2027.")},
  {l:"icons",h:_("Five markers of credible disclosure","Cinq marqueurs d’une publication crédible"),items:[
    {ic:"target",h:_("Specific impacts","Des impacts précis"),p:_("Named process, named place, quantified where possible.","Un procédé nommé, un lieu nommé, chiffré si possible.")},
    {ic:"chart",h:_("Outcomes","Des résultats"),p:_("Not “a programme exists”, but what changed.","Pas « un programme existe », mais ce qui a changé.")},
    {ic:"clock",h:_("Targets with baselines","Des objectifs avec référence"),p:_("42% by 2030 against 2022, validated.","42 % d’ici 2030 par rapport à 2022, validé.")},
    {ic:"alert",h:_("Honest gaps","Des lacunes assumées"),p:_("What is missing, and when it will come.","Ce qui manque, et quand cela viendra.")},
    {ic:"scale",h:_("Comparability","Comparabilité"),p:_("Restate the prior year when the method changes.","Retraiter l’année précédente quand la méthode change.")}]}
 ]},
 {k:"mcq",q:_("Alderton’s draft for health and safety: “Alderton is committed to a safe workplace. We have a safety policy and track LTIFR.” What is missing?","Le projet d’Alderton pour la santé et la sécurité : « Alderton s’engage pour un lieu de travail sûr. Nous avons une politique sécurité et suivons le LTIFR. » Que manque-t-il ?"),
  o:_(["Nothing","The specific impacts, what is actually done to manage them, and whether it is working","A photo","The CEO’s signature"],["Rien","Les impacts précis, ce qui est réellement fait pour les gérer, et si cela fonctionne","Une photo","La signature du PDG"]),a:1,
  w:_("It names a policy and a metric. GRI 3-3 needs impacts, management and effectiveness.","Il cite une politique et un indicateur. GRI 3-3 exige impacts, gestion et efficacité.")},
 {k:"sort",q:_("Which part of GRI 3-3 does each sentence belong to?","À quelle partie de GRI 3-3 appartient chaque phrase ?"),cats:_(["Impacts","Management","Effectiveness"],["Impacts","Gestion","Efficacité"]),
  items:[[_("Solvent handling at Wolfsburg exposes about 300 workers to chemical risk","La manipulation de solvants à Wolfsburg expose environ 300 salariés au risque chimique"),0],[_("A chemical safety module was rolled out in Q2, with 96% completion","Un module de sécurité chimique a été déployé au T2, suivi à 96 %"),1],[_("Employee LTIFR fell to 1.4, ahead of the 2027 milestone","Le LTIFR des salariés est passé à 1,4, en avance sur le jalon 2027"),2],[_("Contractor LTIFR of 2.1 is above target, so contractor inductions are being redesigned","Le LTIFR des sous-traitants, à 2,1, dépasse l’objectif : leur accueil sécurité est en cours de refonte"),2]],
  w:_("The last sentence is the strongest: it reports a miss and says what changes because of it.","La dernière phrase est la plus forte : elle publie un écart et dit ce qui change en conséquence.")}
 ]},

{id:"c8m2l3",min:9,t:_("The GRI content index","L’index de contenu GRI"),
 goals:_(["Build an index that a reader can verify","Use the four valid omission reasons correctly","Avoid the four common index failures"],["Construire un index vérifiable par un lecteur","Utiliser correctement les quatre motifs d’omission valables","Éviter les quatre défaillances fréquentes de l’index"]),
 steps:[
 {k:"vis",v:"deck",h:_("An address book, not a quality stamp","Un carnet d’adresses, pas un label qualité"),
  slides:[
  {l:"icons",h:_("Valid reasons to omit","Motifs d’omission valables"),items:[
    {ic:"x",h:_("Not applicable","Sans objet"),p:_("Explain specifically why.","Expliquer précisément pourquoi.")},
    {ic:"bank",h:_("Legal prohibition","Interdiction légale"),p:_("Name the provision.","Citer la disposition.")},
    {ic:"eye",h:_("Confidentiality","Confidentialité"),p:_("Describe the constraint.","Décrire la contrainte.")},
    {ic:"clock",h:_("Information unavailable or incomplete","Information indisponible ou incomplète"),p:_("Say what is missing, the steps being taken, and when it will be available.","Dire ce qui manque, les mesures prises, et quand elle sera disponible.")}]},
  {l:"compare",neutral:true,h:_("Four index failures","Quatre défaillances d’index"),
   left:{h:_("Failure","Défaillance"),items:_(["Listed as complete but not compliant","“N/A” with no explanation","One page cited for six disclosures","Non-material topic standards listed as padding"],["Indiqué complet mais non conforme","« N/A » sans explication","Une même page citée pour six informations","Des normes non matérielles listées pour faire du volume"])},
   right:{h:_("Root cause","Cause"),items:_(["Built as the last step of drafting, not maintained throughout"],["Construit à la dernière étape de rédaction au lieu d’être tenu tout au long"])}}
 ]},
 {k:"mcq",q:_("Malaysia had no water meters until Q3. How should GRI 303-5 be handled?","La Malaisie n’avait pas de compteurs d’eau avant le T3. Comment traiter GRI 303-5 ?"),
  o:_(["Mark it “N/A”","Report UK and Germany, and for Malaysia use the “information incomplete” reason with the cause, any estimate and its method, and full coverage from FY2027","Leave water out of the report","Report a group figure without mentioning Malaysia"],["Indiquer « N/A »","Publier le Royaume-Uni et l’Allemagne, et pour la Malaisie utiliser le motif « information incomplète » avec la cause, une éventuelle estimation et sa méthode, et une couverture complète dès 2027","Retirer l’eau du rapport","Publier un chiffre groupe sans mentionner la Malaisie"]),a:1,
  w:_("GRI allows this omission reason as long as it is specific and comes with a plan. A silent group total would breach completeness.","La GRI admet ce motif d’omission s’il est précis et assorti d’un plan. Un total groupe silencieux enfreindrait l’exhaustivité.")},
 {k:"spot",q:_("Lines from Alderton’s draft index. Tap the ones that would fail review.","Lignes du projet d’index d’Alderton. Touchez celles qui échoueraient à la revue."),
  sents:_(["GRI 305-1 Direct emissions · Climate performance, p. 34, table 1; method note p. 35","GRI 304 Biodiversity · p. 50 (topic not material)","GRI 2-12 Oversight of impacts · p. 22, second paragraph","GRI 303-3 Water withdrawal · N/A","GRI 2-9 to 2-21 · p. 18"],
          ["GRI 305-1 Émissions directes · Performance climat, p. 34, tableau 1 ; note de méthode p. 35","GRI 304 Biodiversité · p. 50 (sujet non matériel)","GRI 2-12 Supervision des impacts · p. 22, deuxième paragraphe","GRI 303-3 Prélèvements d’eau · N/A","GRI 2-9 à 2-21 · p. 18"]),
  a:[1,3,4],
  w:_("Padding with a non-material standard, an unexplained N/A, and one page for thirteen disclosures. The other two are precise enough to verify.","Du remplissage avec une norme non matérielle, un N/A inexpliqué, et une page pour treize informations. Les deux autres sont assez précises pour être vérifiées.")}
 ]}
],
quiz:[
 {q:_("What must a GRI 3-3 disclosure include?","Que doit contenir une information GRI 3-3 ?"),o:_(["A policy statement only","Impacts, management actions and effectiveness","Only targets","The CEO statement"],["Seulement une déclaration de politique","Les impacts, les actions de gestion et l’efficacité","Seulement des objectifs","Le message du PDG"]),a:1,w:_("Effectiveness is the part most often missing.","L’efficacité est la partie la plus souvent absente.")},
 {q:_("Which is a valid GRI omission reason?","Lequel est un motif d’omission GRI valable ?"),o:_(["Not enough time","Information unavailable, with the steps taken and a date","Not interesting","Too expensive"],["Pas assez de temps","Information indisponible, avec les mesures prises et une date","Pas intéressant","Trop cher"]),a:1,w:_("With not applicable, legal prohibition and confidentiality.","Avec sans objet, interdiction légale et confidentialité.")},
 {q:_("What does GRI 2-14 require?","Qu’exige GRI 2-14 ?"),o:_(["A list of directors","Who reviewed and approved the report, and when","The pay ratio","The materiality matrix"],["Une liste d’administrateurs","Qui a revu et approuvé le rapport, et quand","Le ratio de rémunération","La matrice de matérialité"]),a:1,w:_("Short, but often forgotten.","Court, mais souvent oublié.")},
 {q:_("Why is a content index often non-compliant?","Pourquoi un index de contenu est-il souvent non conforme ?"),o:_(["It is too long","It is built at the end instead of maintained throughout drafting","It uses page numbers","It is in an appendix"],["Il est trop long","Il est construit à la fin au lieu d’être tenu tout au long de la rédaction","Il utilise des numéros de page","Il est en annexe"]),a:1,w:_("Built early, it finds gaps in time.","Construit tôt, il révèle les lacunes à temps.")},
 {q:_("Which marker signals credible disclosure?","Quel marqueur signale une publication crédible ?"),o:_(["Many photos","Honest gaps with a timeline","Only good news","Long policy lists"],["Beaucoup de photos","Des lacunes assumées avec un calendrier","Seulement de bonnes nouvelles","De longues listes de politiques"]),a:1,w:_("Readers trust reports that admit what is missing.","Les lecteurs font confiance aux rapports qui admettent ce qui manque.")}
]};

M[2] = {id:"c8m3", t:_("Writing climate disclosure","Rédiger la publication climat"),
lessons:[
{id:"c8m3l1",min:10,t:_("Governance and strategy pillars","Les piliers gouvernance et stratégie"),
 goals:_(["Apply the specificity test to governance text","Write a transition-risk narrative in four steps","Separate strategy from risk management"],["Appliquer le test de précision à un texte de gouvernance","Rédiger un récit de risque de transition en quatre étapes","Distinguer stratégie et gestion des risques"]),
 steps:[
 {k:"vis",v:"deck",h:_("Nine facts, or none","Neuf faits, ou aucun"),
  slides:[
  {l:"compare",h:_("Two governance paragraphs","Deux paragraphes de gouvernance"),
   left:{h:_("Fails","Échoue"),items:_(["“The Board takes climate change seriously and regularly considers climate risks. Management is responsible for managing them.”","No body, no frequency, no decision"],["« Le conseil prend le changement climatique au sérieux et examine régulièrement les risques climatiques. La direction est chargée de les gérer. »","Aucun organe, aucune fréquence, aucune décision"])},
   right:{h:_("Meets","Satisfait"),items:_(["Named committee of four independent directors, meeting quarterly","A specific decision in the year: revised interim targets","Reporting line to the full board","The CSO’s climate committee, monthly"],["Un comité nommé de quatre administrateurs indépendants, trimestriel","Une décision précise dans l’année : des objectifs intermédiaires révisés","Une ligne de reporting vers le conseil plénier","Le comité climat de la directrice durabilité, mensuel"])}},
  {l:"flow",h:_("A transition-risk narrative in four steps","Un récit de risque de transition en quatre étapes"),steps:[
    {h:_("Mechanism","Mécanisme"),p:_("The move to electric vehicles cuts demand for conventional solvent-based automotive coatings, Wolfsburg’s main product line.","Le passage aux véhicules électriques réduit la demande de revêtements automobiles à solvant classiques, principale production de Wolfsburg.")},
    {h:_("Size","Ampleur"),p:_("German automotive coatings are 23% of group revenue, about £276m. A 30% volume fall by 2030 puts roughly £83m at risk.","Les revêtements automobiles allemands font 23 % du chiffre d’affaires, environ 276 M£. Une baisse de 30 % des volumes d’ici 2030 met environ 83 M£ en jeu.")},
    {h:_("Response","Réponse"),p:_("R&D in coatings for EV platforms, growth in electronics substrates in Malaysia, non-automotive revenue to 45% by 2029.","R&D sur les revêtements pour plateformes électriques, croissance des substrats électroniques en Malaisie, 45 % de chiffre d’affaires hors automobile d’ici 2029.")},
    {h:_("Residual risk","Risque résiduel"),p:_("The pace of EV adoption and of new product uptake are both uncertain.","Le rythme d’adoption des véhicules électriques et celui des nouveaux produits sont incertains.")}]}
 ]},
 {k:"multi",q:_("Alderton’s draft: “Our German coatings business faces transition risk from electric vehicles. We are monitoring this.” What does a compliant strategy disclosure also need? Select all that apply.","Projet d’Alderton : « Notre activité allemande de revêtements est exposée au risque de transition lié aux véhicules électriques. Nous suivons ce sujet. » Que faut-il de plus pour une publication stratégique conforme ? Sélectionnez toutes les bonnes réponses."),
  o:_(["How electric vehicles affect demand for Alderton’s products","The potential financial effect under different scenarios","How the strategy responds","When the risk is expected to materialise","A photo of the Wolfsburg plant"],["Comment les véhicules électriques affectent la demande des produits d’Alderton","L’effet financier potentiel selon différents scénarios","Comment la stratégie y répond","Quand le risque devrait se matérialiser","Une photo de l’usine de Wolfsburg"]),a:[0,1,2,3],
  w:_("Mechanism, size, response and timing. “We are monitoring this” tells an investor nothing they can use.","Mécanisme, ampleur, réponse et calendrier. « Nous suivons ce sujet » ne dit rien d’utilisable à un investisseur.")},
 {k:"num",q:_("German automotive coatings bring in £276m. If volumes fall 30% by 2030, how much revenue is at risk, in £ million? (Round to the nearest whole number.)","Les revêtements automobiles allemands rapportent 276 M£. Si les volumes baissent de 30 % d’ici 2030, quel chiffre d’affaires est en jeu, en millions de livres ? (Arrondissez à l’unité.)"),
  a:83, tol:1, unit:_("£ million","M£"),
  w:_("About £83m. A figure like this, with its assumptions stated, is what turns a risk statement into something an investor can price.","Environ 83 M£. Un chiffre comme celui-ci, avec ses hypothèses, transforme une déclaration de risque en information qu’un investisseur peut évaluer.")}
 ]},

{id:"c8m3l2",min:10,t:_("Risk management, metrics and targets","Gestion des risques, indicateurs et objectifs"),
 goals:_(["Show that climate risk is integrated into enterprise risk management","Disclose the cross-industry metrics","Write a target disclosure with all five elements"],["Montrer que le risque climatique est intégré à la gestion globale des risques","Publier les indicateurs transversaux","Rédiger un objectif avec ses cinq éléments"]),
 steps:[
 {k:"vis",v:"deck",h:_("Integration you can trace","Une intégration traçable"),
  slides:[
  {l:"big",kick:_("The integration test","Le test d’intégration"),big:_("Is climate on the group risk register, scored on the same scale, overseen by the same committee?","Le climat est-il au registre des risques du groupe, noté sur la même échelle, supervisé par le même comité ?"),sub:_("If the answer to any of these is no, the risk management disclosure cannot claim integration.","Si l’une de ces réponses est non, la publication sur la gestion des risques ne peut pas revendiquer l’intégration.")},
  {l:"icons",h:_("Metrics Alderton discloses","Les indicateurs publiés par Alderton"),items:[
    {ic:"factory",h:_("Emissions","Émissions"),p:_("Scope 1, Scope 2 both ways, Scope 3 by category.","Scope 1, scope 2 selon les deux méthodes, scope 3 par catégorie.")},
    {ic:"alert",h:_("Transition exposure","Exposition à la transition"),p:_("Share of revenue from German automotive coatings.","La part du chiffre d’affaires issue des revêtements automobiles allemands.")},
    {ic:"globe",h:_("Physical exposure","Exposition physique"),p:_("Assets in flood-prone or water-stressed locations.","Les actifs en zone inondable ou en stress hydrique.")},
    {ic:"leaf",h:_("Opportunities","Opportunités"),p:_("Revenue from EV-compatible coatings.","Le chiffre d’affaires des revêtements compatibles avec les véhicules électriques.")},
    {ic:"tag",h:_("Internal carbon price","Prix interne du carbone"),p:_("£75 per tonne in appraisal of projects over five years.","75 £ la tonne pour évaluer les projets de plus de cinq ans.")}]}
 ]},
 {k:"order",q:_("Build Alderton’s target disclosure in a logical order.","Construisez dans un ordre logique la publication de l’objectif d’Alderton."),
  items:_(["Scope: combined Scope 1 and 2","Base year: 2022, 12,400 tCO₂e","Target and milestone: 42% by 2030, 20% by end 2025","Validation: SBTi, consistent with 1.5°C","Progress: FY2026 at 9,660 tCO₂e, 22% below base"],["Périmètre : scopes 1 et 2 combinés","Année de référence : 2022, 12 400 tCO₂e","Objectif et jalon : 42 % d’ici 2030, 20 % fin 2025","Validation : SBTi, cohérent avec 1,5 °C","Progrès : 9 660 tCO₂e en 2026, 22 % sous la référence"]),
  w:_("All five, internally consistent. A reader can check 9,660 against 12,400 and see the 22% for themselves.","Les cinq, cohérents entre eux. Un lecteur peut rapprocher 9 660 de 12 400 et retrouver lui-même les 22 %.")},
 {k:"multi",q:_("A company writes: “We aim to reach net zero by 2050.” What else must the disclosure contain? Select all that apply.","Une entreprise écrit : « Nous visons la neutralité carbone en 2050. » Que doit contenir de plus la publication ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Which scopes are covered","The base year and its emissions","Whether the target is independently validated","Interim milestones","The CEO’s personal views on climate"],["Les scopes couverts","L’année de référence et ses émissions","Si l’objectif est validé de façon indépendante","Des jalons intermédiaires","L’opinion personnelle du PDG sur le climat"]),a:[0,1,2,3],
  w:_("Without these, a 2050 target cannot be tracked or tested.","Sans eux, un objectif 2050 ne peut être ni suivi ni vérifié.")}
 ]},

{id:"c8m3l3",min:10,t:_("Scenario analysis for annual report readers","L’analyse de scénarios pour les lecteurs du rapport annuel"),
 goals:_(["Choose scenarios and explain why","Translate a scenario into a business narrative","Quantify with ranges and stated assumptions"],["Choisir des scénarios et expliquer pourquoi","Traduire un scénario en récit d’entreprise","Chiffrer avec des fourchettes et des hypothèses explicites"]),
 steps:[
 {k:"vis",v:"deck",h:_("From scenario to business","Du scénario à l’entreprise"),
  slides:[
  {l:"compare",neutral:true,h:_("Alderton’s scenario choice","Le choix de scénarios d’Alderton"),
   left:{h:_("Transition","Transition"),items:_(["IEA Net Zero Emissions by 2050: about 1.5°C","IEA Stated Policies: about 2.5°C, slow transition"],["AIE Net Zero Emissions by 2050 : environ 1,5 °C","AIE Stated Policies : environ 2,5 °C, transition lente"])},
   right:{h:_("Physical","Physique"),items:_(["Low-emission pathway (SSP1-2.6, formerly RCP 2.6)","High-emission stress test (SSP5-8.5, formerly RCP 8.5)"],["Trajectoire à faibles émissions (SSP1-2.6, ex-RCP 2.6)","Test de résistance à fortes émissions (SSP5-8.5, ex-RCP 8.5)"])}},
  {l:"big",kick:_("What IFRS S2 actually asks","Ce que demande vraiment IFRS S2"),big:_("Scenario analysis proportionate to the company’s circumstances, and a statement of whether a Paris-aligned scenario was used.","Une analyse de scénarios proportionnée à la situation de l’entreprise, et l’indication qu’un scénario aligné sur Paris a été utilisé ou non."),sub:_("Using at least two contrasting scenarios is good practice, not a rule. What matters is that the reader learns how resilient the strategy is.","Utiliser au moins deux scénarios contrastés est une bonne pratique, pas une règle. Ce qui compte, c’est que le lecteur apprenne à quel point la stratégie résiste.")},
  {l:"bars",h:_("Alderton under the net-zero scenario","Alderton dans le scénario de neutralité carbone"),rows:[
    {lab:_("Revenue at risk by 2030","Chiffre d’affaires en jeu d’ici 2030"),v:100,val:_("£75–95m a year","75 à 95 M£ par an")},
    {lab:_("Wolfsburg asset replacement after a major flood","Remplacement des actifs de Wolfsburg après une crue majeure"),v:20,val:_("About £18m","Environ 18 M£")},
    {lab:_("Revenue disruption per flood event","Perte de chiffre d’affaires par crue"),v:13,val:_("About £12m","Environ 12 M£")},
    {lab:_("EU carbon cost at €100 per tonne","Coût du carbone européen à 100 € la tonne"),v:1,val:_("About £0.8m a year","Environ 0,8 M£ par an")}],
   note:_("Ranges, not single points, with assumptions stated. Heat stress on the Malaysian supply chain stays qualitative until it can be estimated reliably.","Des fourchettes, pas des points, avec les hypothèses. Le stress thermique sur la chaîne d’approvisionnement malaisienne reste qualitatif tant qu’il ne peut être estimé de façon fiable.")}
 ]},
 {k:"order",q:_("Put the translation steps in order.","Remettez les étapes de traduction dans l’ordre."),
  items:_(["What does the scenario assume? Carbon at €100 by 2030, near-total EV sales by 2035","What does it mean for Alderton? Conventional coating volumes fall 30–40%","What is the financial effect? £75–95m of revenue a year by 2030","What is the response? Waterborne EV coatings and electronics growth"],["Que suppose le scénario ? Un carbone à 100 € en 2030, des ventes quasi totalement électriques en 2035","Que signifie-t-il pour Alderton ? Une baisse de 30 à 40 % des volumes de revêtements classiques","Quel est l’effet financier ? 75 à 95 M£ de chiffre d’affaires par an d’ici 2030","Quelle est la réponse ? Des revêtements aqueux pour véhicules électriques et la croissance dans l’électronique"]),
  w:_("A board member with no climate science background should be able to follow every step.","Un administrateur sans formation en climatologie doit pouvoir suivre chaque étape.")},
 {k:"mcq",q:_("What does IFRS S2 require on Scope 3?","Qu’exige IFRS S2 sur le scope 3 ?"),
  o:_(["Nothing","Disclosure of Scope 3 emissions, with relief in the first year","Only if the company has a Scope 3 target","Only for financial companies"],["Rien","La publication des émissions de scope 3, avec un allègement la première année","Seulement si l’entreprise a un objectif scope 3","Seulement pour les entreprises financières"]),a:1,
  w:_("Scope 3 is required under IFRS S2 and UK SRS, which is why Alderton’s Category 11 method is on the FY2027 plan.","Le scope 3 est exigé par IFRS S2 et les UK SRS, d’où la méthode de la catégorie 11 au plan 2027 d’Alderton.")}
 ]}
],
quiz:[
 {q:_("What does a governance disclosure need beyond saying oversight exists?","Que doit contenir une publication de gouvernance au-delà de l’existence d’une supervision ?"),o:_(["A mission statement","Named body, frequency, topics reviewed and decisions taken","The board’s CVs","A diagram only"],["Une déclaration de mission","L’organe nommé, la fréquence, les sujets examinés et les décisions prises","Les CV des administrateurs","Seulement un schéma"]),a:1,w:_("Process, not commitment.","Le processus, pas l’engagement.")},
 {q:_("What does IFRS S2 require on scenarios?","Qu’exige IFRS S2 sur les scénarios ?"),o:_(["Exactly two scenarios","Analysis proportionate to circumstances, and whether a Paris-aligned scenario was used","A 4°C scenario only","No scenarios"],["Exactement deux scénarios","Une analyse proportionnée à la situation, et l’indication d’un scénario aligné sur Paris","Seulement un scénario à 4 °C","Aucun scénario"]),a:1,w:_("Two contrasting scenarios are good practice.","Deux scénarios contrastés sont une bonne pratique.")},
 {q:_("Is Scope 3 required under IFRS S2?","Le scope 3 est-il exigé par IFRS S2 ?"),o:_(["No","Yes, with first-year relief","Only with a target","Only in the EU"],["Non","Oui, avec un allègement la première année","Seulement avec un objectif","Seulement dans l’UE"]),a:1,w:_("Also under UK SRS.","Aussi selon les UK SRS.")},
 {q:_("Which element is missing from “net zero by 2050”?","Quel élément manque à « neutralité carbone en 2050 » ?"),o:_(["Nothing","Scope, base year, validation and milestones","A logo","A press release"],["Rien","Le périmètre, la référence, la validation et les jalons","Un logo","Un communiqué"]),a:1,w:_("All four are needed.","Les quatre sont nécessaires.")},
 {q:_("How should financial effects of climate risks be shown?","Comment présenter les effets financiers des risques climatiques ?"),o:_(["Single precise figures","Ranges with stated assumptions","Not at all","Only in words"],["Des chiffres uniques et précis","Des fourchettes avec des hypothèses explicites","Pas du tout","Seulement en mots"]),a:1,w:_("Avoid false precision and over-qualification.","Éviter la fausse précision comme l’excès de réserves.")}
]};
})();
