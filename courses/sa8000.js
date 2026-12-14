/* Reporting standards, course: SA8000:2026 in Practice. Dec 2026.
   Independent training; not affiliated with or endorsed by Social Accountability International (SAI) or SAAS.
   Sources checked Dec 2026: SA8000 created by SAI in 1997, based on the UDHR and ILO conventions; SA8000:2026 published 1 January 2026,
   replacing SA8000:2014. Structure: Management Systems M1–M10 placed first (Annex SL and OECD due diligence alignment), Decent Work D1–D7:
   D1 children and young workers; D2 freedom of association and collective bargaining; D3 free and fair recruitment, employment and termination;
   D4 decent hours, wages and benefits (merges 2014 clauses 7 and 8; D4.13 alternative employment models replace the labour-only contracting ban);
   D5 freedom from discrimination; D6 health and safety; D7 privacy (new). Scope covers all personnel whose rights the organisation may affect
   through operations or business relationships; risk-based; UNGP cause / contribute / directly linked.
   Transition: SA8000:2026 self-assessment by 31 Dec 2026 for certified organisations; from 1 Jan 2027 all new certifications and
   recertifications to 2026; all certified to 2026 by 31 May 2029. Certification bodies accredited by SAAS.
   Case: Alvorada Foods (fictional), shared with the ISSB, SASB, CDP and AA1000 courses. */
(function(){
const _=(en,fr)=>({en,fr});
const RAF={name:_("Rafael Lima","Rafael Lima"),role:_("Head of sustainability","Directeur développement durable"),c:"#2E8B6E"};
const CAR={name:_("Carla Souza","Carla Souza"),role:_("Plant manager, Campinas","Directrice d’usine, Campinas"),c:"#7A5BA8"};
const ZE={name:_("Zé Ribeiro","Zé Ribeiro"),role:_("Line operator, workers’ representative","Opérateur de ligne, représentant des salariés"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});
const M=[];

M[0]={id:"sam1",t:_("SA8000 and the 2026 edition","SA8000 et l’édition 2026"),
lessons:[
{id:"sam1l1",min:10,t:_("What SA8000 is","Ce qu’est SA8000"),
 goals:_(["Explain what SA8000 certifies","Place it among reporting standards","Know who certifies"],["Expliquer ce que certifie SA8000","Le situer parmi les normes de reporting","Savoir qui certifie"]),
 steps:[
 {k:"vis",v:"deck",h:_("A standard you are audited against","Une norme sur laquelle on est audité"),
  intro:_("A German retailer will only renew Alvorada Foods’ private-label biscuit contract if the Campinas factory is SA8000-certified within 18 months. Carla, the plant manager, asks you what that really involves.","Un distributeur allemand ne renouvellera le contrat de biscuits sous marque propre d’Alvorada Foods que si l’usine de Campinas est certifiée SA8000 sous 18 mois. Carla, la directrice d’usine, vous demande ce que cela implique vraiment."),
  slides:[
  {l:"icons",h:_("SA8000 in brief","SA8000 en bref"),items:[
   F("bank","Owner","Propriétaire","Social Accountability International (SAI), since 1997.","Social Accountability International (SAI), depuis 1997."),
   F("doc","Basis","Fondements","The Universal Declaration of Human Rights and ILO conventions.","La Déclaration universelle des droits de l’homme et les conventions de l’OIT."),
   F("check","Certification","Certification","By certification bodies accredited by SAAS, at site level.","Par des organismes accrédités par SAAS, au niveau du site."),
   F("recycle","Management system","Système de management","Decent work kept in place by a system that improves continually.","Un travail décent maintenu par un système en amélioration continue.")]},
  {l:"compare",neutral:true,h:_("Different from the other four courses","Différent des quatre autres cours"),
   left:{h:_("ISSB, SASB, CDP","ISSB, SASB, CDP"),items:_(["Say what to disclose","Read by investors and customers"],["Disent quoi publier","Lus par investisseurs et clients"])},
   right:{h:_("SA8000","SA8000"),items:_(["Says how to treat workers","Checked on site by auditors, with workers interviewed"],["Dit comment traiter les travailleurs","Vérifié sur site par des auditeurs, avec entretiens des salariés"])}}]},
 {k:"mcq",q:_("What does SA8000 certification prove?","Que prouve la certification SA8000 ?"),
  o:_(["A site meets decent work criteria","The company’s report is accurate","Products are safe to eat","Emissions are verified"],["Un site respecte des critères de travail décent","Le rapport de l’entreprise est exact","Les produits sont sûrs","Les émissions sont vérifiées"]),a:0,
  w:_("It certifies how a workplace treats people, backed by a management system, not what a report says.","Elle certifie la façon dont un lieu de travail traite les personnes, avec un système de management, pas le contenu d’un rapport.")}
 ]},

{id:"sam1l2",min:11,t:_("The structure of SA8000:2026","La structure de SA8000:2026"),
 goals:_(["Name the D1–D7 criteria","Explain why management systems come first","Spot what is new"],["Nommer les critères D1 à D7","Expliquer pourquoi le système de management passe en premier","Repérer les nouveautés"]),
 steps:[
 {k:"vis",v:"deck",h:_("Management first, then decent work","Le management d’abord, puis le travail décent"),slides:[
  {l:"icons",h:_("Decent Work criteria","Critères de travail décent"),items:[
   F("leaf","D1 · Children and young workers","D1 · Enfants et jeunes travailleurs","",""),
   F("globe","D2 · Freedom of association","D2 · Liberté syndicale","And collective bargaining.","Et négociation collective."),
   F("doc","D3 · Fair recruitment and employment","D3 · Recrutement et emploi équitables","Through to termination.","Jusqu’à la fin du contrat."),
   F("coin","D4 · Hours, wages, benefits","D4 · Horaires, salaires, avantages","",""),
   F("scale","D5 · Non-discrimination","D5 · Non-discrimination","",""),
   F("alert","D6 · Health and safety","D6 · Santé et sécurité","",""),
   F("search","D7 · Privacy","D7 · Vie privée","New in 2026.","Nouveau en 2026.")]},
  {l:"icons",h:_("What changed from 2014","Ce qui a changé depuis 2014"),items:[
   F("recycle","Management system first","Management en premier","Ten clauses, M1–M10, aligned with ISO Annex SL and OECD due diligence.","Dix clauses, M1–M10, alignées sur l’Annexe SL de l’ISO et le devoir de vigilance OCDE."),
   F("globe","Wider scope","Périmètre élargi","All personnel whose rights the organisation may affect, including through business relationships.","Tout le personnel dont l’organisation peut affecter les droits, y compris via ses relations d’affaires."),
   F("coin","Hours and pay merged","Horaires et salaires réunis","Into D4, with outcome criteria for alternative employment models.","Dans D4, avec des critères de résultat pour les modèles d’emploi alternatifs.")]}]},
 {k:"sort",q:_("Which criterion covers each Campinas issue?","Quel critère couvre chaque sujet de Campinas ?"),cats:_(["D3 Recruitment and employment","D4 Hours, wages, benefits","D6 Health and safety","D7 Privacy"],["D3 Recrutement et emploi","D4 Horaires, salaires, avantages","D6 Santé et sécurité","D7 Vie privée"]),
  items:[[_("Agency workers charged a fee to get the job","Des intérimaires payant des frais pour être embauchés"),0],[_("Overtime every weekend in peak season","Des heures supplémentaires chaque week-end en haute saison"),1],[_("Burns at the biscuit ovens","Des brûlures aux fours à biscuits"),2],[_("Cameras in the changing rooms","Des caméras dans les vestiaires"),3]],
  w:_("Privacy is new as a stand-alone criterion; surveillance of workers now has its own requirements.","La vie privée devient un critère à part ; la surveillance des salariés a désormais ses propres exigences.")},
 {k:"mcq",q:_("Why do the M1–M10 clauses now come first?","Pourquoi les clauses M1 à M10 passent-elles désormais en premier ?"),
  o:_(["Decent work lasts only if a system sustains it","They are the shortest clauses","Auditors read them last","They replace the decent work criteria"],["Le travail décent ne dure que si un système le soutient","Ce sont les clauses les plus courtes","Les auditeurs les lisent en dernier","Elles remplacent les critères de travail décent"]),a:0,
  w:_("A good audit day proves little. The system is what keeps conditions right between audits.","Une bonne journée d’audit prouve peu. C’est le système qui maintient les conditions entre les audits.")}
 ]},

{id:"sam1l3",min:10,t:_("Transition and certification timeline","Transition et calendrier de certification"),
 goals:_(["Know the transition dates","Plan Alvorada’s first certification","Understand the audit cycle"],["Connaître les dates de transition","Planifier la première certification d’Alvorada","Comprendre le cycle d’audit"]),
 steps:[
 {k:"vis",v:"deck",h:_("Dates that matter","Les dates qui comptent"),slides:[
  {l:"timeline",h:_("From 2014 to 2026","De 2014 à 2026"),ev:[
   {d:"1 Jan 2026",t:_("SA8000:2026 published, replacing SA8000:2014.","Publication de SA8000:2026, qui remplace SA8000:2014.")},
   {d:"31 Dec 2026",t:_("Certified organisations complete the 2026 self-assessment.","Les organisations certifiées remplissent l’auto-évaluation 2026.")},
   {d:"1 Jan 2027",t:_("All new certifications and recertifications are to the 2026 edition.","Toutes les nouvelles certifications et recertifications se font selon l’édition 2026.")},
   {d:"31 May 2029",t:_("Every certified organisation must hold a 2026 certificate.","Toute organisation certifiée doit détenir un certificat 2026.")}]}]},
 {k:"mcq",q:_("Campinas plans its first certification audit for mid-2027. Which edition applies?","Campinas prévoit son premier audit de certification mi-2027. Quelle édition s’applique ?"),
  o:_(["SA8000:2026","SA8000:2014","Either, by choice","Neither until 2029"],["SA8000:2026","SA8000:2014","L’une ou l’autre, au choix","Aucune avant 2029"]),a:0,
  w:_("From 1 January 2027, all new certifications are to SA8000:2026.","À partir du 1er janvier 2027, toutes les nouvelles certifications se font selon SA8000:2026.")}
 ]}
],
quiz:[
 {q:_("SA8000 is owned by…","SA8000 appartient à…"),o:_(["SAI","ILO","ISO","GRI"],["SAI","L’OIT","L’ISO","GRI"]),a:0,w:_("Since 1997.","Depuis 1997.")},
 {q:_("SA8000:2026 was published on…","SA8000:2026 a été publiée le…"),o:_(["1 January 2026","1 January 2014","31 May 2029","1 January 2027"],["1er janvier 2026","1er janvier 2014","31 mai 2029","1er janvier 2027"]),a:0,w:_("Replacing the 2014 edition.","Remplaçant l’édition 2014.")},
 {q:_("Which criterion is new in 2026?","Quel critère est nouveau en 2026 ?"),o:_(["D7 Privacy","D1 Children","D6 Health and safety","D5 Non-discrimination"],["D7 Vie privée","D1 Enfants","D6 Santé et sécurité","D5 Non-discrimination"]),a:0,w:_("Stand-alone criterion.","Critère à part entière.")},
 {q:_("SA8000 certifies…","SA8000 certifie…"),o:_(["A workplace","A report","A product","A share"],["Un lieu de travail","Un rapport annuel","Un produit vendu","Une action cotée"]),a:0,w:_("At site level.","Au niveau du site.")}
]};

M[1]={id:"sam2",t:_("The decent work criteria at Campinas","Les critères de travail décent à Campinas"),
lessons:[
{id:"sam2l1",min:12,t:_("Young workers and fair recruitment","Jeunes travailleurs et recrutement équitable"),
 goals:_(["Protect young workers properly","Find recruitment risks in agencies","Plan remediation, not dismissal"],["Protéger correctement les jeunes travailleurs","Repérer les risques de recrutement par les agences","Prévoir une remédiation, pas un renvoi"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who is on the line, and how they got there","Qui est sur la ligne, et comment il y est arrivé"),slides:[
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Campinas gap assessment","Diagnostic de Campinas"),meta:_("1,140 workers, 30 % via two agencies in peak season","1 140 salariés, 30 % via deux agences en haute saison"),
   facts:_(["Two 17-year-old apprentices working night shifts","Agency workers paid a “registration fee” of R$ 350","Agency contracts renewed every 89 days, for years","Identity documents kept by one agency “for safekeeping”"],["Deux apprentis de 17 ans en équipe de nuit","Des intérimaires ayant payé des « frais d’inscription » de 350 R$","Des contrats d’agence renouvelés tous les 89 jours, pendant des années","Des pièces d’identité gardées par une agence « par sécurité »"]),
   lesson:_("Each of these is a finding. The kept documents are the most serious: they can signal forced labour.","Chacun est un constat. Les documents conservés sont le plus grave : ils peuvent signaler du travail forcé.")},
  {l:"icons",h:_("Principles that apply","Principes applicables"),items:[
   F("leaf","Young workers","Jeunes travailleurs","Allowed above the legal minimum age, but never on night work or hazardous tasks.","Autorisés au-dessus de l’âge minimum légal, mais jamais de nuit ni sur des tâches dangereuses."),
   F("coin","No fees for jobs","Pas de frais pour un emploi","Workers should not pay to be recruited.","Les travailleurs ne doivent pas payer pour être recrutés."),
   F("doc","Documents stay with workers","Les documents restent aux salariés","Keeping identity papers restricts freedom to leave.","Garder les papiers d’identité entrave la liberté de partir.")]}]},
 {k:"mcq",q:_("What should Alvorada do about the two 17-year-old apprentices?","Que doit faire Alvorada pour les deux apprentis de 17 ans ?"),
  o:_(["Move them to day shifts on safe tasks","Dismiss them at once","Keep them on nights until 18","Ask the agency to employ them"],["Les passer en journée sur des tâches sûres","Les licencier immédiatement","Les garder de nuit jusqu’à 18 ans","Les faire employer par l’agence"]),a:0,
  w:_("Dismissal would harm the young people the standard protects. Fix the conditions, keep the job.","Licencier nuirait aux jeunes que la norme protège. Corriger les conditions, garder l’emploi.")},
 N(_("312 agency workers each paid a R$ 350 fee. How much should be reimbursed in total, in R$?","312 intérimaires ont chacun payé 350 R$ de frais. Combien rembourser au total, en R$ ?"),109200,0,"R$",_("312 × 350 = R$ 109,200. Alvorada can recover it from the agency, but the workers should be repaid first.","312 × 350 = 109 200 R$. Alvorada peut le récupérer auprès de l’agence, mais les travailleurs doivent être remboursés d’abord."))
 ]},

{id:"sam2l2",min:12,t:_("Hours, wages and agency work","Horaires, salaires et intérim"),
 goals:_(["Check working hours and overtime","Compare wages with a living wage","Apply the D4 rules on alternative employment models"],["Contrôler horaires et heures supplémentaires","Comparer les salaires au salaire décent","Appliquer les règles D4 sur les modèles d’emploi alternatifs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Time and money","Le temps et l’argent"),slides:[
  {l:"bars",h:_("Monthly pay at Campinas vs a living wage estimate (R$)","Salaire mensuel à Campinas face à une estimation de salaire décent (R$)"),rows:[
   {lab:_("Legal minimum wage","Salaire minimum légal"),v:62,val:"1,620"},
   {lab:_("Entry-level line operator","Opérateur de ligne débutant"),v:73,val:"1,900"},
   {lab:_("Agency worker, same job","Intérimaire, même poste"),v:66,val:"1,720"},
   {lab:_("Living wage estimate, Campinas","Estimation du salaire décent, Campinas"),v:100,val:"2,600"}],
   note:_("Illustrative figures. A living wage covers a decent standard of living for a worker and family.","Chiffres illustratifs. Un salaire décent couvre un niveau de vie digne pour le travailleur et sa famille.")},
  {l:"dialog",scene:_("Line meeting","Réunion de ligne"),lines:[
   say(ZE,"In peak season we work six days, ten hours, for three months. People accept it for the money, but accidents go up.","En haute saison, on travaille six jours, dix heures, pendant trois mois. Les gens acceptent pour l’argent, mais les accidents augmentent."),
   say(CAR,"We can’t meet orders otherwise.","Sinon, on ne tient pas les commandes."),
   you("Then we plan peak capacity: more permanent staff, a second shift, and overtime that stays voluntary and within limits.","Alors planifions la pointe : plus de permanents, une deuxième équipe, et des heures supplémentaires volontaires et plafonnées.")]}]},
 N(_("Six days of ten hours is how many hours a week?","Six jours de dix heures font combien d’heures par semaine ?"),60,0,"h",_("60 hours. Compare with the legal limit and the ILO norms the standard draws on: overtime must be voluntary, limited and paid at a premium.","60 heures. À comparer à la limite légale et aux normes OIT dont s’inspire la norme : les heures supplémentaires doivent être volontaires, limitées et majorées.")),
 N(_("What is the gap between the entry-level wage and the living wage estimate, in R$ per month?","Quel est l’écart entre le salaire débutant et l’estimation du salaire décent, en R$ par mois ?"),700,0,"R$",_("2,600 − 1,900 = R$ 700. Closing the gap is a plan over time, with workers involved.","2 600 − 1 900 = 700 R$. Combler l’écart se planifie dans le temps, avec les salariés.")),
 {k:"mcq",q:_("Agency workers do the same job for less, on 89-day contracts for years. Under SA8000:2026, what is the issue?","Les intérimaires font le même travail pour moins cher, en contrats de 89 jours pendant des années. Selon SA8000:2026, quel est le problème ?"),
  o:_(["The model avoids obligations to workers","Agency work is always banned","Contracts should last 90 days","There is no issue"],["Le modèle contourne les obligations envers eux","L’intérim est toujours interdit","Les contrats devraient durer 90 jours","Il n’y a pas de problème"]),a:0,
  w:_("SA8000:2026 replaced the old labour-only contracting ban with outcome criteria: alternative models must support a decent standard of living, with evidence.","SA8000:2026 a remplacé l’ancienne interdiction par des critères de résultat : les modèles alternatifs doivent assurer un niveau de vie décent, preuves à l’appui.")}
 ]},

{id:"sam2l3",min:12,t:_("Association, discrimination, safety and privacy","Liberté syndicale, discrimination, sécurité et vie privée"),
 goals:_(["Respect freedom of association in practice","Find hidden discrimination","Apply the new privacy criterion"],["Respecter la liberté syndicale en pratique","Repérer une discrimination cachée","Appliquer le nouveau critère vie privée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four criteria, one factory","Quatre critères, une usine"),slides:[
  {l:"icons",h:_("What auditors look for","Ce que regardent les auditeurs"),items:[
   F("globe","D2 Freedom of association","D2 Liberté syndicale","No pressure on union members; access for representatives; good-faith bargaining.","Aucune pression sur les syndiqués ; accès des représentants ; négociation de bonne foi."),
   F("scale","D5 Non-discrimination","D5 Non-discrimination","Hiring, pay and promotion; pregnancy tests and similar practices.","Embauche, salaire, promotion ; tests de grossesse et pratiques similaires."),
   F("alert","D6 Health and safety","D6 Santé et sécurité","Risk assessment, training, equipment, incident records.","Évaluation des risques, formation, équipements, registre des incidents."),
   F("search","D7 Privacy","D7 Vie privée","Personal data, monitoring and searches limited and proportionate.","Données personnelles, surveillance et fouilles limitées et proportionnées.")]}]},
 {k:"spot",q:_("Tap the practices at Campinas that breach the decent work criteria.","Touchez les pratiques de Campinas contraires aux critères de travail décent."),
  sents:_(["Union representatives may meet workers in the canteen during breaks.","Women applying for oven jobs are asked whether they plan to have children.","Workers wear heat-resistant gloves issued free of charge.","Cameras film the changing rooms to prevent theft.","Accidents are recorded and reviewed each month with workers."],["Les représentants syndicaux peuvent rencontrer les salariés à la cantine pendant les pauses.","Les femmes candidates aux postes des fours doivent dire si elles prévoient des enfants.","Les salariés portent des gants anti-chaleur fournis gratuitement.","Des caméras filment les vestiaires pour éviter les vols.","Les accidents sont consignés et examinés chaque mois avec les salariés."]),a:[1,3],
  w:_("Questions about family plans discriminate; filming changing rooms breaches privacy and is never proportionate.","Les questions sur les projets familiaux discriminent ; filmer les vestiaires porte atteinte à la vie privée et n’est jamais proportionné.")},
 N(_("Campinas had 23 lost-time injuries in 2.3 million hours worked. Rate per 1 million hours?","Campinas a compté 23 accidents avec arrêt pour 2,3 millions d’heures travaillées. Taux par million d’heures ?"),10,0,_("per million h","par million d’h"),_("23 / 2.3 = 10 per million hours. Track it by shift and season: peak overtime is where the risk sits.","23 / 2,3 = 10 par million d’heures. À suivre par équipe et par saison : le risque se concentre sur les pointes."))
 ]}
],
quiz:[
 {q:_("Young workers under 18 must never…","Les jeunes de moins de 18 ans ne doivent jamais…"),o:_(["Work nights or risky tasks","Be hired at all","Attend any training","Join a trade union"],["Travailler de nuit ou à risque","Être embauchés du tout","Suivre une formation","Adhérer à un syndicat"]),a:0,w:_("Above legal minimum age they may work.","Au-dessus de l’âge légal, ils peuvent travailler.")},
 {q:_("An agency keeping workers’ ID documents can signal…","Une agence gardant les papiers des salariés peut signaler…"),o:_(["Forced labour","Good security","Normal practice","Data protection"],["Du travail forcé","Une bonne sécurité","Une pratique normale","La protection des données"]),a:0,w:_("It restricts freedom to leave.","Cela entrave la liberté de partir.")},
 {q:_("Hours and pay are combined in…","Horaires et salaires sont réunis dans…"),o:_(["D4","D2","D6","M5"],["D4","D2","D6","M5"]),a:0,w:_("Decent hours, wages and benefits.","Horaires, salaires et avantages décents.")},
 {q:_("Filming changing rooms breaches…","Filmer les vestiaires enfreint…"),o:_(["D7 Privacy","D2 Association","D4 Wages","M1 Leadership"],["D7 Vie privée","D2 Liberté syndicale","D4 Salaires","M1 Leadership"]),a:0,w:_("Never proportionate.","Jamais proportionné.")}
]};

M[2]={id:"sam3",t:_("The management system","Le système de management"),
lessons:[
{id:"sam3l1",min:12,t:_("Leadership and worker involvement","Leadership et implication des salariés"),
 goals:_(["Describe M1 and M2","Set up worker representation that works","Avoid a committee on paper only"],["Décrire M1 et M2","Mettre en place une représentation qui fonctionne","Éviter un comité de façade"]),
 steps:[
 {k:"vis",v:"deck",h:_("Workers inside the system","Les salariés au cœur du système"),slides:[
  {l:"icons",h:_("The first two clauses","Les deux premières clauses"),items:[
   F("bank","M1 Leadership","M1 Leadership","Top management commits, takes part and integrates decent work into decisions.","La direction s’engage, participe et intègre le travail décent dans ses décisions."),
   F("globe","M2 Worker involvement","M2 Implication des salariés","Workers take part in the system, through representatives they choose.","Les salariés participent au système, via des représentants qu’ils choisissent.")]},
  {l:"dialog",scene:_("Setting up worker representation","Mise en place de la représentation"),lines:[
   say(CAR,"HR has picked three reliable people to represent the workers.","Les RH ont choisi trois personnes fiables pour représenter les salariés."),
   say(ZE,"Reliable for whom? Nobody voted for them.","Fiables pour qui ? Personne n’a voté pour eux."),
   you("Zé is right. Workers elect their own representatives, including agency workers, and they meet without managers before each joint meeting.","Zé a raison. Les salariés élisent leurs représentants, intérimaires compris, et se réunissent sans encadrement avant chaque réunion commune.")]}]},
 {k:"mcq",q:_("Which detail best shows worker involvement is real?","Quel détail montre le mieux une implication réelle des salariés ?"),
  o:_(["Representatives are elected by workers","HR chairs every meeting","Minutes are kept by managers","The committee meets once a year"],["Les représentants sont élus par les salariés","Les RH président chaque réunion","L’encadrement rédige les comptes rendus","Le comité se réunit une fois par an"]),a:0,
  w:_("Auditors interview workers. If they don’t know or trust their representatives, the system fails.","Les auditeurs interrogent les salariés. S’ils ne connaissent pas leurs représentants ou s’en méfient, le système échoue.")}
 ]},

{id:"sam3l2",min:12,t:_("Context, risks and due diligence","Contexte, risques et vigilance"),
 goals:_(["Assess risks to workers, not only to the company","Use cause, contribute and directly linked","Extend the system to business relationships"],["Évaluer les risques pour les travailleurs, pas seulement pour l’entreprise","Utiliser causer, contribuer et être directement lié","Étendre le système aux relations d’affaires"]),
 steps:[
 {k:"vis",v:"deck",h:_("Beyond the factory gate","Au-delà de la grille de l’usine"),slides:[
  {l:"big",kick:_("Scope in 2026","Le périmètre en 2026"),big:_("All personnel whose rights the organisation may affect, through its operations or its business relationships.","Tout le personnel dont l’organisation peut affecter les droits, par ses opérations ou ses relations d’affaires."),sub:_("A risk-based approach, aligned with OECD due diligence and the UN Guiding Principles.","Une approche par les risques, alignée sur le devoir de vigilance OCDE et les Principes directeurs de l’ONU.")},
  {l:"compare",neutral:true,h:_("Alvorada’s link to each risk","Le lien d’Alvorada avec chaque risque"),
   left:{h:_("Cause or contribute","Causer ou contribuer"),items:_(["Peak overtime set by its own planning","Agency fees encouraged by low agency rates"],["Heures supplémentaires dues à sa propre planification","Frais d’agence favorisés par des tarifs trop bas"])},
   right:{h:_("Directly linked","Directement lié"),items:_(["Unsafe work at a packaging supplier","Child labour at cocoa farms"],["Travail dangereux chez un fournisseur d’emballages","Travail des enfants dans le cacao"])}}]},
 {k:"sort",q:_("Cause, contribute, or directly linked?","Causer, contribuer ou directement lié ?"),cats:_(["Cause","Contribute","Directly linked"],["Causer","Contribuer","Directement lié"]),
  items:[[_("Campinas management schedules 60-hour weeks","La direction de Campinas planifie des semaines de 60 heures"),0],[_("Alvorada’s last-minute orders push an agency to cut corners","Les commandes de dernière minute d’Alvorada poussent une agence à rogner"),1],[_("A carton supplier, unknown to Alvorada, blocks exits","Un fournisseur de cartons, à l’insu d’Alvorada, bloque les sorties"),2]],
  w:_("Cause: stop it. Contribute: stop your part and use leverage. Directly linked: use leverage to get it fixed.","Causer : arrêter. Contribuer : arrêter sa part et peser. Directement lié : user de son influence pour faire corriger.")},
 {k:"mcq",q:_("What should Alvorada do about its last-minute ordering?","Que doit faire Alvorada de ses commandes de dernière minute ?"),
  o:_(["Change its own buying practices","Only audit the agency","Switch agencies quietly","Nothing: it is the agency’s problem"],["Changer ses propres pratiques d’achat","Seulement auditer l’agence","Changer d’agence discrètement","Rien : c’est le problème de l’agence"]),a:0,
  w:_("When you contribute, you must address your own part first.","Quand on contribue, on traite d’abord sa propre part.")}
 ]},

{id:"sam3l3",min:12,t:_("Monitoring, grievances and improvement","Suivi, réclamations et amélioration"),
 goals:_(["Build a grievance mechanism workers trust","Monitor with indicators","Close the improvement loop"],["Construire un mécanisme de réclamation de confiance","Suivre avec des indicateurs","Boucler la boucle d’amélioration"]),
 steps:[
 {k:"vis",v:"deck",h:_("A system that learns","Un système qui apprend"),slides:[
  {l:"icons",h:_("A grievance mechanism that works","Un mécanisme de réclamation qui fonctionne"),items:[
   F("search","Accessible","Accessible","Several channels, anonymous option, local language, agency workers included.","Plusieurs canaux, option anonyme, langue locale, intérimaires inclus."),
   F("scale","Safe","Sans risque","No retaliation, and workers know it.","Pas de représailles, et les salariés le savent."),
   F("clock","Timely","Rapide","Clear deadlines for answers.","Des délais de réponse clairs."),
   F("chart","Used to learn","Source d’apprentissage","Trends feed the management review (M10).","Les tendances alimentent la revue de direction (M10).")]},
  {l:"bars",h:_("Grievances at Campinas, by quarter","Réclamations à Campinas, par trimestre"),rows:[
   {lab:_("Q1 (before relaunch)","T1 (avant relance)"),v:10,val:"2"},
   {lab:_("Q2 (anonymous line added)","T2 (ligne anonyme ajoutée)"),v:70,val:"14"},
   {lab:_("Q3","T3"),v:100,val:"20"},
   {lab:_("Q4","T4"),v:60,val:"12"}],
   note:_("More grievances after the relaunch is a sign of trust, not of worse conditions.","Plus de réclamations après la relance est un signe de confiance, pas de conditions dégradées.")}]},
 {k:"mcq",q:_("Grievances rose from 2 to 20 a quarter after the relaunch. How should Alvorada read this?","Les réclamations passent de 2 à 20 par trimestre après la relance. Comment Alvorada doit-elle le lire ?"),
  o:_(["Workers now trust the channel","Conditions got much worse","The line should be closed","Workers are abusing it"],["Les salariés font désormais confiance au canal","Les conditions se sont nettement dégradées","Il faut fermer la ligne","Les salariés en abusent"]),a:0,
  w:_("Very few grievances usually mean fear or distrust. Read the trend with the content and the resolution times.","Très peu de réclamations traduisent souvent peur ou méfiance. Lire la tendance avec le contenu et les délais de traitement.")},
 N(_("Of 48 grievances in the year, 42 were closed within 30 days. Percentage closed on time?","Sur 48 réclamations dans l’année, 42 ont été closes en 30 jours. Pourcentage traité à temps ?"),87.5,0.1,"%",_("42 / 48 = 87.5 %.","42 / 48 = 87,5 %."))
 ]}
],
quiz:[
 {q:_("Worker representatives should be…","Les représentants des salariés doivent être…"),o:_(["Elected by workers","Chosen by HR","Managers","External consultants"],["Élus par les salariés","Choisis par les RH","Des cadres","Des consultants externes"]),a:0,w:_("M2 worker involvement.","M2 implication des salariés.")},
 {q:_("“Directly linked” means the harm is…","« Directement lié » signifie que le dommage est…"),o:_(["Tied to a business partner","Caused by the company","Unrelated to the company","Always legal"],["Lié via une relation d’affaires","Causé par l’entreprise","Sans rapport","Légal"]),a:0,w:_("Use leverage.","User de son influence.")},
 {q:_("A sharp rise in grievances after a relaunch often signals…","Une forte hausse des réclamations après une relance signale souvent…"),o:_(["Trust in the channel","Worse conditions","Abuse","Failure"],["La confiance dans le canal","Des conditions pires","Des abus","Un échec"]),a:0,w:_("Read with content and timing.","À lire avec le contenu et les délais.")},
 {q:_("Grievance trends feed…","Les tendances des réclamations alimentent…"),o:_(["The management review","The marketing plan","The tax return","Nothing"],["La revue de direction","Le plan marketing","La déclaration fiscale","Rien"]),a:0,w:_("M10.","M10.")}
]};

M[3]={id:"sam4",t:_("Review and exam preparation","Révision et préparation à l’examen"),
lessons:[
{id:"sam4l1",min:14,t:_("Getting Campinas audit-ready","Préparer Campinas à l’audit"),
 goals:_(["Prioritise findings","Plan corrective actions","Prepare for worker interviews"],["Hiérarchiser les constats","Planifier les actions correctives","Préparer les entretiens avec les salariés"]),
 steps:[
 {k:"vis",v:"deck",h:_("Twelve months to certification","Douze mois avant la certification"),slides:[
  {l:"flow",h:_("Alvorada’s plan","Le plan d’Alvorada"),steps:[
   {h:_("Month 1","Mois 1"),p:_("Return ID documents; stop recruitment fees; reimburse workers.","Rendre les papiers ; arrêter les frais de recrutement ; rembourser.")},
   {h:_("Months 2–4","Mois 2 à 4"),p:_("Elect worker representatives; relaunch grievances; move apprentices to day shifts.","Élire les représentants ; relancer les réclamations ; passer les apprentis en journée.")},
   {h:_("Months 5–9","Mois 5 à 9"),p:_("Plan peak capacity; agency contract terms; wage gap plan.","Planifier la pointe ; conditions des agences ; plan d’écart salarial.")},
   {h:_("Months 10–12","Mois 10 à 12"),p:_("Internal audit, management review, certification audit.","Audit interne, revue de direction, audit de certification.")}]}]},
 {k:"order",q:_("Order these actions by urgency.","Ordonnez ces actions par urgence."),
  items:_(["Return identity documents to workers","Stop and reimburse recruitment fees","Elect worker representatives","Close the living wage gap over three years"],["Rendre les papiers d’identité aux salariés","Arrêter et rembourser les frais de recrutement","Élire les représentants des salariés","Combler l’écart de salaire décent sur trois ans"]),
  w:_("Forced labour indicators come first, then recruitment fees, then the system, then longer-term pay.","Les indicateurs de travail forcé d’abord, puis les frais de recrutement, puis le système, puis les salaires à plus long terme.")},
 {k:"spot",q:_("Tap the preparations that would undermine the audit.","Touchez les préparatifs qui saperaient l’audit."),
  sents:_(["Workers are briefed on what the audit is and that interviews are confidential.","Supervisors tell workers which answers to give.","Agency workers are included in interviews.","Overtime records for peak season are kept separately and not shown.","The grievance log is available to the auditor."],["Les salariés sont informés de l’objet de l’audit et de la confidentialité des entretiens.","Les chefs d’équipe dictent les réponses aux salariés.","Les intérimaires participent aux entretiens.","Les relevés d’heures de haute saison sont gardés à part et pas montrés.","Le registre des réclamations est accessible à l’auditeur."]),a:[1,3],
  w:_("Coaching answers and hiding records are serious breaches of integrity (M8) and usually discovered.","Dicter les réponses et cacher des relevés sont des manquements graves à l’intégrité (M8), et en général découverts.")}
 ]},

{id:"sam4l2",min:16,t:_("Problem set: decent work numbers","Série d’exercices : les chiffres du travail décent"),
 goals:_(["Compute hours, gaps and rates","Size remediation","Read trends with care"],["Calculer heures, écarts et taux","Chiffrer la remédiation","Lire les tendances avec prudence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:_("Formulas for this set","Formules de cette série"),items:[
  F("chart","Share","Part","part ÷ total × 100","partie ÷ total × 100"),
  F("alert","Injury rate","Taux d’accidents","injuries ÷ hours × 1,000,000","accidents ÷ heures × 1 000 000"),
  F("coin","Annual cost","Coût annuel","monthly gap × 12 × workers","écart mensuel × 12 × salariés")]}]},
 N(_("Problem 1. 342 agency workers out of 1,140 in peak season. Share of agency workers, in percent?","Problème 1. 342 intérimaires sur 1 140 salariés en haute saison. Part d’intérimaires, en pourcentage ?"),30,0,"%",_("342 / 1,140 = 30 %.","342 / 1 140 = 30 %.")),
 N(_("Problem 2. Raising 400 entry-level workers by R$ 700 a month costs how much a year, in R$ million? (One decimal.)","Problème 2. Augmenter 400 salariés débutants de 700 R$ par mois coûte combien par an, en M R$ ? (Une décimale.)"),3.4,0.05,_("R$ m","M R$"),_("700 × 12 × 400 = R$ 3.36 m, about 3.4. Phased over three years, about R$ 1.1 m a year more each year.","700 × 12 × 400 = 3,36 M R$, environ 3,4. Étalé sur trois ans, environ 1,1 M R$ de plus chaque année.")),
 N(_("Problem 3. After the plan, lost-time injuries fell to 14 in 2.0 million hours. Rate per million hours?","Problème 3. Après le plan, 14 accidents avec arrêt pour 2,0 millions d’heures. Taux par million d’heures ?"),7,0,_("per million h","par million d’h"),_("14 / 2.0 = 7, down from 10.","14 / 2,0 = 7, contre 10 auparavant.")),
 N(_("Problem 4. Peak weeks fell from 60 to 52 hours. Reduction, in percent? (One decimal.)","Problème 4. Les semaines de pointe passent de 60 à 52 heures. Baisse en pourcentage ? (Une décimale.)"),13.3,0.1,"%",_("8 / 60 = 13.3 %.","8 / 60 = 13,3 %."))
 ]}
],
quiz:[
 {q:_("The most urgent finding at Campinas was…","Le constat le plus urgent à Campinas était…"),o:_(["Kept identity documents","The wage gap","Meeting frequency","Canteen menus"],["Les papiers d’identité conservés","L’écart salarial","La fréquence des réunions","Les menus de la cantine"]),a:0,w:_("A forced labour indicator.","Un indicateur de travail forcé.")},
 {q:_("Coaching workers before interviews breaches…","Dicter les réponses avant les entretiens enfreint…"),o:_(["Integrity and transparency","The privacy criterion only","No clause at all","Health and safety"],["L’intégrité et la transparence","La seule vie privée","Aucune clause","La santé et la sécurité"]),a:0,w:_("M8.","M8.")},
 {q:_("14 injuries in 2.0 million hours is a rate of…","14 accidents pour 2,0 millions d’heures font un taux de…"),o:_(["7","14","2.8","70"],["7","14","2,8","70"]),a:0,w:_("Per million hours.","Par million d’heures.")},
 {q:_("Closing a wage gap is best done…","Combler un écart salarial se fait au mieux…"),o:_(["Through a plan with workers","Overnight, without data","By ignoring it","Only for managers"],["Par un plan avec les salariés","Du jour au lendemain, sans données","En l’ignorant","Pour les seuls cadres"]),a:0,w:_("Over time, with evidence.","Dans le temps, avec des preuves.")}
]};

const EX=[
 {q:_("SA8000 was created by SAI in…","SA8000 a été créée par SAI en…"),o:_(["1997","2014","2026","1919"],["1997","2014","2026","1919"]),a:0,w:_("A multi-stakeholder initiative.","Une initiative multipartite.")},
 {q:_("SA8000 draws on…","SA8000 s’appuie sur…"),o:_(["UDHR and ILO conventions","The IFRS S1 standard","The GHG Protocol","The ISO 14001 standard"],["DUDH et conventions de l’OIT","La norme IFRS S1","Le protocole GHG Protocol","La norme ISO 14001"]),a:0,w:_("Human and labour rights.","Droits humains et du travail.")},
 {q:_("SA8000 certification bodies are accredited by…","Les organismes de certification SA8000 sont accrédités par…"),o:_(["SAAS","ISSB","CDP","GRI"],["SAAS","L’ISSB","CDP","GRI"]),a:0,w:_("Social Accountability Accreditation Services.","Social Accountability Accreditation Services.")},
 {q:_("SA8000:2026 replaced…","SA8000:2026 a remplacé…"),o:_(["SA8000:2014","SA8000:2008","ISO 26000","AA1000"],["SA8000:2014","SA8000:2008","ISO 26000","AA1000"]),a:0,w:_("Published 1 January 2026.","Publiée le 1er janvier 2026.")},
 {q:_("In SA8000:2026 the management system clauses are…","Dans SA8000:2026, les clauses de management sont…"),o:_(["M1–M10, placed first","D1–D7, placed last","Removed","Optional"],["M1 à M10, placées en premier","D1 à D7, placées en dernier","Supprimées","Facultatives"]),a:0,w:_("Aligned with Annex SL and OECD.","Alignées sur l’Annexe SL et l’OCDE.")},
 {q:_("Which criterion is new in SA8000:2026?","Quel critère est nouveau dans SA8000:2026 ?"),o:_(["Privacy","Health and safety","Non-discrimination","Child labour"],["La vie privée","La santé et sécurité","La non-discrimination","Le travail des enfants"]),a:0,w:_("D7.","D7.")},
 {q:_("Working hours and pay are combined in…","Horaires et salaires sont réunis dans…"),o:_(["D4","D1","D7","M10"],["D4","D1","D7","M10"]),a:0,w:_("Decent hours, wages and benefits.","Horaires, salaires et avantages décents.")},
 {q:_("From 1 January 2027, new certifications are to…","À partir du 1er janvier 2027, les nouvelles certifications se font selon…"),o:_(["SA8000:2026","SA8000:2014","Either edition","No edition"],["SA8000:2026","SA8000:2014","L’une ou l’autre","Aucune"]),a:0,w:_("Recertifications too.","Les recertifications aussi.")},
 {q:_("By when must all certified organisations hold a 2026 certificate?","Quand toutes les organisations certifiées doivent-elles détenir un certificat 2026 ?"),o:_(["31 May 2029","31 Dec 2026","1 Jan 2027","2035"],["31 mai 2029","31 déc. 2026","1er janv. 2027","2035"]),a:0,w:_("End of transition.","Fin de la transition.")},
 {q:_("The 2026 scope covers personnel affected through…","Le périmètre 2026 couvre le personnel affecté via…"),o:_(["Operations and business partners","Its own employees only","The head office only","Managers and executives only"],["Opérations et relations d’affaires","Les seuls salariés propres","Le seul personnel du siège","Les seuls cadres dirigeants"]),a:0,w:_("Risk-based.","Approche par les risques.")},
 {q:_("Young workers above the legal minimum age may work but not…","Les jeunes au-dessus de l’âge légal peuvent travailler mais pas…"),o:_(["At night or on risky tasks","In a training course","During the daytime","Under a written contract"],["De nuit ni à des tâches à risque","Dans une formation","Pendant la journée","Avec un contrat de travail écrit"]),a:0,w:_("Protection, not exclusion.","Protéger, pas exclure.")},
 {q:_("The right response to young workers on night shifts is…","La bonne réponse face à des jeunes en équipe de nuit est…"),o:_(["Move them to safe day work","Dismiss them","Ignore it","Hide them during audits"],["Les passer en journée, tâches sûres","Les licencier tout de suite","Ne rien faire du tout","Les cacher pendant l’audit"]),a:0,w:_("Remediate, don’t punish.","Remédier, pas punir.")},
 {q:_("Workers paying a fee to get a job is a…","Des salariés payant des frais pour être embauchés, c’est…"),o:_(["Recruitment breach","Normal hiring cost","Payroll tax","Signing bonus"],["Un manquement au recrutement","Un coût d’embauche normal","Une taxe sur les salaires","Une prime d’arrivée"]),a:0,w:_("Reimburse them.","Les rembourser.")},
 {q:_("Keeping workers’ ID documents is an indicator of…","Garder les papiers des salariés est un indicateur de…"),o:_(["Forced labour","Good HR","Data security","Efficiency"],["Travail forcé","Bonne gestion RH","Sécurité des données","Efficacité"]),a:0,w:_("Restricts freedom to leave.","Entrave la liberté de partir.")},
 {q:_("312 workers × R$ 350 to reimburse is…","312 salariés × 350 R$ à rembourser font…"),o:_(["R$ 109,200","R$ 35,000","R$ 312,000","R$ 10,920"],["109 200 R$","35 000 R$","312 000 R$","10 920 R$"]),a:0,w:_("312 × 350.","312 × 350.")},
 {q:_("SA8000:2026 replaced the labour-only contracting ban with…","SA8000:2026 a remplacé l’interdiction de la sous-traitance de main-d’œuvre par…"),o:_(["Outcome criteria","A total ban on agencies","Nothing","A fee"],["Des critères de résultat","Une interdiction totale des agences","Rien","Une redevance"]),a:0,w:_("D4.13, with evidence.","D4.13, preuves à l’appui.")},
 {q:_("Six ten-hour days make…","Six journées de dix heures font…"),o:_(["60 hours","48 hours","16 hours","72 hours"],["60 heures","48 heures","16 heures","72 heures"]),a:0,w:_("Overtime must be voluntary and limited.","Heures sup. volontaires et limitées.")},
 {q:_("Asking applicants about plans to have children breaches…","Demander aux candidates si elles prévoient des enfants enfreint…"),o:_(["Non-discrimination","Privacy only","Health and safety","Nothing"],["La non-discrimination","La seule vie privée","La santé et sécurité","Rien"]),a:0,w:_("D5.","D5.")},
 {q:_("23 injuries in 2.3 million hours is a rate of…","23 accidents pour 2,3 millions d’heures font un taux de…"),o:_(["10 per million hours","23 per million hours","1 per million hours","2.3 per million hours"],["10 par million d’heures","23 par million d’heures","1 par million d’heures","2,3 par million d’heures"]),a:0,w:_("23 / 2.3.","23 / 2,3.")},
 {q:_("Worker representatives should be…","Les représentants des salariés doivent être…"),o:_(["Elected by workers","Picked by HR","Line managers","External auditors"],["Élus par les salariés","Choisis par les RH","Des cadres","Des auditeurs"]),a:0,w:_("M2.","M2.")},
 {q:_("Alvorada’s last-minute orders pushing an agency to cut corners is…","Les commandes tardives d’Alvorada poussant une agence à rogner, c’est…"),o:_(["Contributing","Causing","Directly linked","Unrelated"],["Contribuer","Causer","Être directement lié","Sans rapport"]),a:0,w:_("Fix your own part first.","Corriger d’abord sa part.")},
 {q:_("Few grievances usually indicate…","Peu de réclamations indiquent souvent…"),o:_(["Fear or distrust","Perfect conditions","Good pay","Efficiency"],["Peur ou méfiance","Des conditions parfaites","De bons salaires","De l’efficacité"]),a:0,w:_("Read with content and timing.","À lire avec contenu et délais.")},
 {q:_("42 of 48 grievances closed on time is…","42 réclamations sur 48 closes à temps font…"),o:_(["87.5 %","42 %","48 %","12.5 %"],["87,5 %","42 %","48 %","12,5 %"]),a:0,w:_("42 / 48.","42 / 48.")},
 {q:_("Coaching workers’ answers before an audit breaches…","Dicter les réponses des salariés avant l’audit enfreint…"),o:_(["Integrity (M8)","Privacy (D7)","Wages (D4)","Nothing"],["L’intégrité (M8)","La vie privée (D7)","Les salaires (D4)","Rien"]),a:0,w:_("And is usually found out.","Et se découvre en général.")},
 {q:_("Raising 400 workers by R$ 700 a month costs a year about…","Augmenter 400 salariés de 700 R$ par mois coûte par an environ…"),o:_(["R$ 3.4 m","R$ 0.3 m","R$ 34 m","R$ 280,000"],["3,4 M R$","0,3 M R$","34 M R$","280 000 R$"]),a:0,w:_("700 × 12 × 400.","700 × 12 × 400.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.sa8000={id:"sa8000",label:_("REPORTING STANDARDS · SA8000","NORMES DE REPORTING · SA8000"),
 t:_("SA8000:2026 in Practice","SA8000:2026 en pratique"),
 d:_("The decent work standard in its new 2026 edition: the M1–M10 management system and the D1–D7 criteria, including the new privacy criterion, the transition timeline, and due diligence beyond the factory gate. Applied to a food factory preparing its first certification, from gap assessment to audit day.","La norme de travail décent dans sa nouvelle édition 2026 : le système de management M1 à M10 et les critères D1 à D7, dont le nouveau critère vie privée, le calendrier de transition et la vigilance au-delà de l’usine. Appliqué à une usine alimentaire qui prépare sa première certification, du diagnostic au jour de l’audit."),
 case:{icon:"☕",name:"Alvorada Foods",h:_("Certified in 18 months, or no contract","Certifiée en 18 mois, ou pas de contrat"),p:_("A German retailer requires SA8000 certification of Alvorada Foods’ Campinas biscuit factory. You run the gap assessment, fix what workers are exposed to, build the management system and prepare the audit.","Un distributeur allemand exige la certification SA8000 de l’usine de biscuits d’Alvorada Foods à Campinas. Vous menez le diagnostic, corrigez ce à quoi les salariés sont exposés, bâtissez le système de management et préparez l’audit.")},
 certDisc:_("Independent training by Ankaa Partners. Not affiliated with or endorsed by Social Accountability International (SAI) or SAAS, and not an SA8000 auditor qualification.","Formation indépendante d’Ankaa Partners. Sans lien avec Social Accountability International (SAI) ou SAAS, ni approuvée par eux, et sans valeur de qualification d’auditeur SA8000."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).sa8000=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("sa8000");
})();
