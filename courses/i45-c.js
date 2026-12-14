/* ISO 45001 course, second extension (Dec 2026): context and the 2024 climate amendment, psychosocial risk (ISO 45003 and Mexico's
   NOM-035-STPS-2018), heat stress (NOM-015-STPS-2001), return to work and worker health, and preparing for the 2027 edition.
   Loaded after i45-b.js. Case: Cordova Components, Monterrey. Requirements are paraphrased.
   Sources checked Dec 2026: ISO 45001:2018/Amd 1:2024 adds to 4.1 that the organization shall determine whether climate change is a
   relevant issue, and a note to 4.2. ISO 45003:2021 gives guidelines on psychosocial risks. NOM-035-STPS-2018 applies to every workplace
   in Mexico; reference guide I (severe traumatic events) for all, guide II for 16 to 50 workers, guide III for more than 50.
   ISO 45001 revision: DIS released June 2026, publication expected second half of 2027; main changes reported by certification bodies
   include alignment with the Harmonized Structure, promotion of work-related well-being, diversity of workers, climate change in 4.1
   and 4.2, a return-to-work process and externally provided processes. The draft can still change. Acclimatization rule of thumb from
   NIOSH: about 20% of full exposure on day 1 for new workers, increasing by about 20% a day. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i45; if(!C) return;
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});

C.modules.push({id:"i45m5",t:_("Health beyond injuries, and the next edition","La santé au-delà des blessures, et la prochaine édition"),
lessons:[
{id:"i45m5l1",min:11,t:_("Context, scope and the 2024 climate amendment (4.1 to 4.4)","Contexte, domaine d’application et amendement climat de 2024 (4.1 à 4.4)"),
 goals:_(["Determine the issues that shape the OH&S system","Decide whether climate change is relevant, as the amendment requires","Write a scope an auditor can verify"],["Déterminer les enjeux qui façonnent le système SST","Décider si le changement climatique est pertinent, comme l’exige l’amendement","Rédiger un domaine d’application vérifiable par un auditeur"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before hazards: the situation the system lives in","Avant les dangers : la situation dans laquelle vit le système"),slides:[
  {l:"icons",h:_("What clause 4 asks","Ce que demande la clause 4"),items:[
   {ic:"globe",h:_("4.1 Issues","4.1 Enjeux"),p:_("Internal and external issues that affect OH&S outcomes: labour market, regulation, technology, climate.","Enjeux internes et externes qui pèsent sur les résultats SST : marché du travail, réglementation, technologie, climat.")},
   {ic:"mega",h:_("4.2 Workers and others","4.2 Travailleurs et autres"),p:_("Their needs and expectations, and which become legal or other requirements.","Leurs besoins et attentes, et ceux qui deviennent des exigences légales ou autres.")},
   {ic:"target",h:_("4.3 Scope","4.3 Domaine d’application"),p:_("Which sites, activities and workers the system covers.","Quels sites, activités et travailleurs le système couvre.")},
   {ic:"recycle",h:_("4.4 The system","4.4 Le système"),p:_("Processes and how they interact.","Les processus et leurs interactions.")}]},
  {l:"big",kick:_("Amendment 1, 2024","Amendement 1, 2024"),big:_("“The organization shall determine whether climate change is a relevant issue.”","« L’organisme doit déterminer si le changement climatique est un enjeu pertinent. »"),sub:_("The same sentence was added to every management system standard. A note to 4.2 adds that interested parties can have climate-related requirements. Answering “no” is allowed, but it must be a decision, not a silence.","La même phrase a été ajoutée à toutes les normes de systèmes de management. Une note au 4.2 précise que les parties intéressées peuvent avoir des exigences liées au climat. Répondre « non » est permis, mais ce doit être une décision, pas un silence.")},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Cordova’s climate answer","La réponse climat de Cordova"),meta:_("Monterrey, summer peaks near 40 °C","Monterrey, pointes estivales près de 40 °C"),
   facts:_(["Relevant: yes","Hotter summers raise heat stress near the furnaces and in the warehouse","Heavier storms flood the access road and delay shift changes","Two customers now ask about heat-related absence in supplier audits"],["Pertinent : oui","Des étés plus chauds aggravent le stress thermique près des fours et dans l’entrepôt","Des orages plus violents inondent la route d’accès et retardent les relèves","Deux clients interrogent désormais les fournisseurs sur l’absentéisme lié à la chaleur"]),
   lesson:_("Each finding becomes an input to hazard identification, not a paragraph in a sustainability report.","Chaque constat alimente l’identification des dangers, pas un paragraphe de rapport de durabilité.")}
 ]},
 {k:"mcq",q:_("Cordova’s scope reads: “All activities at the Monterrey site, except the warehouse run by agency workers.” What would Lena question?","Le domaine de Cordova indique : « Toutes les activités du site de Monterrey, sauf l’entrepôt tenu par des intérimaires. » Que questionnerait Lena ?"),
  o:_(["Excluding work under Cordova’s control, where its workers face real hazards","Naming a single site, when the standard requires the whole company","Mentioning agency workers, who fall outside ISO 45001 entirely","Nothing: the organization is free to set any scope it likes"],["L’exclusion d’un travail sous son contrôle, où ses travailleurs courent de vrais risques","La mention d’un seul site, la norme exigeant toute l’entreprise","La mention d’intérimaires, qui échappent entièrement à l’ISO 45001","Rien : l’organisme fixe librement son domaine"]),a:0,
  w:_("The scope may be limited, but it cannot leave out activities the organization controls when that would mislead. Workers include those who are not employees.","Le domaine peut être restreint, mais il ne peut écarter des activités sous contrôle quand cela tromperait. Les travailleurs incluent ceux qui ne sont pas salariés.")},
 {k:"sort",q:_("Internal or external issue for Cordova?","Enjeu interne ou externe pour Cordova ?"),cats:_(["Internal","External"],["Interne","Externe"]),
  items:[[_("High turnover of new press operators","Fort turnover des nouveaux opérateurs presse"),0],[_("Hotter summers in Nuevo León","Des étés plus chauds au Nuevo León"),1],[_("A new robot cell installed next year","Une nouvelle cellule robotisée l’an prochain"),0],[_("Stricter enforcement of NOM-035 inspections","Un contrôle plus strict de la NOM-035"),1]],
  w:_("Both kinds feed 6.1: they create hazards, risks and opportunities to plan for.","Les deux nourrissent le 6.1 : ils créent dangers, risques et opportunités à planifier.")}
 ]},

{id:"i45m5l2",min:12,t:_("Psychosocial risk: ISO 45003 and NOM-035","Les risques psychosociaux : ISO 45003 et NOM-035"),
 goals:_(["Name the three groups of psychosocial hazards","Apply the hierarchy of controls to workload and harassment","Know what Mexican law already requires"],["Citer les trois groupes de dangers psychosociaux","Appliquer la hiérarchie des mesures à la charge et au harcèlement","Savoir ce que la loi mexicaine exige déjà"]),
 steps:[
 {k:"vis",v:"deck",h:_("Hazards you cannot see on a walkthrough","Des dangers invisibles lors d’une visite"),slides:[
  {l:"icons",h:_("Three groups of psychosocial hazards (ISO 45003)","Trois groupes de dangers psychosociaux (ISO 45003)"),items:[
   {ic:"clock",h:_("How work is organized","L’organisation du travail"),p:_("Workload, pace, unclear roles, shift patterns, little control over the job.","Charge, cadence, rôles flous, horaires postés, peu de maîtrise sur le travail.")},
   {ic:"mega",h:_("Social factors","Facteurs sociaux"),p:_("Leadership, relationships, harassment, violence, lack of recognition.","Encadrement, relations, harcèlement, violence, manque de reconnaissance.")},
   {ic:"factory",h:_("Work environment","Environnement de travail"),p:_("Noise, heat, isolation, hazardous tasks done alone.","Bruit, chaleur, isolement, tâches dangereuses effectuées seul.")}]},
  {l:"compare",neutral:true,h:_("Two references for Cordova","Deux références pour Cordova"),
   left:{h:_("ISO 45003:2021","ISO 45003:2021"),items:_(["Guidance, not certifiable","Plugs into the ISO 45001 clauses","Treats psychosocial hazards like any other hazard"],["Lignes directrices, non certifiables","S’intègre aux clauses de l’ISO 45001","Traite les dangers psychosociaux comme les autres"])},
   right:{h:_("NOM-035-STPS-2018","NOM-035-STPS-2018"),items:_(["Mandatory in every Mexican workplace","Policy, identification, prevention, follow-up","Guide III questionnaire for sites above 50 workers"],["Obligatoire dans tout lieu de travail mexicain","Politique, identification, prévention, suivi","Questionnaire du guide III au-delà de 50 travailleurs"])}},
  {l:"flow",h:_("The hierarchy still applies","La hiérarchie s’applique toujours"),steps:[
   {h:_("Eliminate","Éliminer"),p:_("Remove the 12-hour weekend shift that drives fatigue.","Supprimer le poste de 12 heures du week-end, source de fatigue.")},
   {h:_("Redesign","Repenser"),p:_("Staff to the real order book; rotate the hardest press.","Dimensionner les équipes au carnet réel ; faire tourner la presse la plus dure.")},
   {h:_("Organize","Organiser"),p:_("Clear escalation for harassment, trained supervisors.","Circuit clair pour le harcèlement, encadrants formés.")},
   {h:_("Support","Soutenir"),p:_("Counselling access. Useful, but the last line, like PPE.","Accès à un soutien psychologique. Utile, mais en dernier recours, comme les EPI.")}]}
 ]},
 {k:"mcq",q:_("Cordova’s NOM-035 survey shows night-shift operators scoring high on workload and low on control. Diego proposes a resilience workshop. What should Sofía say?","L’enquête NOM-035 de Cordova montre une charge élevée et peu de maîtrise chez les opérateurs de nuit. Diego propose un atelier de résilience. Que doit dire Sofía ?"),
  o:_(["Fix the source first: staffing, pace and schedules; training comes after","Agree: resilience training is the main control ISO 45003 recommends","Repeat the survey in a year to confirm the result before acting","Treat it as a personal matter for each operator and their doctor"],["Traiter d’abord la source : effectifs, cadence et horaires ; la formation vient après","Accepter : la formation à la résilience est la mesure phare de l’ISO 45003","Refaire l’enquête dans un an pour confirmer avant d’agir","Le traiter comme une affaire personnelle entre chaque opérateur et son médecin"]),a:0,
  w:_("Training individuals to cope with a badly designed job is the psychosocial equivalent of PPE: the last line, not the first.","Former les personnes à supporter un poste mal conçu est l’équivalent psychosocial des EPI : le dernier rempart, pas le premier.")},
 {k:"sort",q:_("Which group of psychosocial hazards does each finding belong to?","À quel groupe de dangers psychosociaux appartient chaque constat ?"),cats:_(["How work is organized","Social factors","Work environment"],["Organisation du travail","Facteurs sociaux","Environnement de travail"]),
  items:[[_("Overtime imposed at short notice to meet a rush order","Heures supplémentaires imposées au dernier moment pour une commande urgente"),0],[_("A supervisor who mocks operators in front of the team","Un chef qui humilie les opérateurs devant l’équipe"),1],[_("Maintenance done alone at night in the furnace area","Maintenance seule de nuit dans la zone des fours"),2],[_("No one knows who approves a stop of the line","Personne ne sait qui autorise l’arrêt de la ligne"),0]],
  w:_("Classifying matters because each group points to different owners and controls: planning, leadership, engineering.","Classer compte, car chaque groupe renvoie à des responsables et mesures différents : planification, encadrement, ingénierie.")}
 ]},

{id:"i45m5l3",min:11,t:_("Heat on the shop floor","La chaleur en atelier"),
 goals:_(["Recognise heat stress as a growing hazard","Apply the hierarchy of controls to heat","Plan acclimatization for new workers"],["Reconnaître le stress thermique comme un danger croissant","Appliquer la hiérarchie des mesures à la chaleur","Planifier l’acclimatation des nouveaux travailleurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where the climate amendment meets the furnace","Là où l’amendement climat rencontre le four"),slides:[
  {l:"compare",neutral:true,h:_("Why heat is easy to miss","Pourquoi la chaleur passe inaperçue"),
   left:{h:_("What the records show","Ce que montrent les registres"),items:_(["A faint in July, logged as “illness”","More errors on the afternoon shift","Higher absence in summer"],["Un malaise en juillet, noté « maladie »","Plus d’erreurs l’après-midi","Plus d’absences l’été"])},
   right:{h:_("What is really happening","Ce qui se passe vraiment"),items:_(["Heat strain near furnaces above 35 °C","Fatigue that raises press injury risk","New hires without acclimatization"],["Contrainte thermique près des fours au-delà de 35 °C","Fatigue qui accroît le risque d’accident sur presse","Nouveaux embauchés non acclimatés"])}},
  {l:"flow",h:_("Controls, most effective first","Mesures, de la plus efficace à la moins efficace"),steps:[
   {h:_("Engineering","Ingénierie"),p:_("Insulate furnace walls, extract hot air, shade the loading dock.","Isoler les parois des fours, extraire l’air chaud, ombrager le quai.")},
   {h:_("Organization","Organisation"),p:_("Heaviest tasks in the cool hours; work-rest cycles; acclimatization.","Tâches lourdes aux heures fraîches ; cycles travail-repos ; acclimatation.")},
   {h:_("Monitoring","Surveillance"),p:_("Measure WBGT, as NOM-015 requires for high temperatures.","Mesurer le WBGT, comme l’exige la NOM-015 pour les fortes chaleurs.")},
   {h:_("PPE and water","EPI et eau"),p:_("Cooling vests, cool water within reach.","Gilets rafraîchissants, eau fraîche à portée.")}]},
  {l:"big",kick:_("Acclimatization","Acclimatation"),big:_("Most heat deaths happen in the first days on the job.","La plupart des décès dus à la chaleur surviennent dans les premiers jours de travail."),sub:_("A common rule for new workers: about 20% of a full exposure on day one, adding about 20% a day. Returning workers after an absence need it too.","Règle courante pour les nouveaux : environ 20 % de l’exposition complète le premier jour, puis environ 20 % de plus chaque jour. Ceux qui reviennent d’une absence aussi.")}
 ]},
 {k:"num",q:_("A new furnace helper works an 8-hour shift. Using the 20% rule, how many hours of furnace-area exposure on day 3?","Un nouvel aide-fondeur travaille 8 heures. Avec la règle des 20 %, combien d’heures d’exposition près des fours le jour 3 ?"),a:4.8,tol:0.05,unit:_("hours","heures"),h:_("Day 1 is 20%, day 2 is 40%, day 3 is…","Le jour 1 vaut 20 %, le jour 2 40 %, le jour 3…"),
  w:_("Day 3 is 60% of 8 hours = 4.8 hours. The rest of the shift goes to cooler tasks, which Sofía has to plan before the person starts.","Le jour 3 vaut 60 % de 8 heures = 4,8 heures. Le reste du poste va à des tâches plus fraîches, que Sofía doit prévoir avant l’arrivée de la personne.")},
 {k:"order",q:_("Rank Cordova’s heat measures from most to least effective.","Classez les mesures chaleur de Cordova de la plus à la moins efficace."),
  items:_(["Insulate the furnace walls","Extract hot air above the casting line","Move heavy loading to the early morning","Issue cooling vests"],["Isoler les parois des fours","Extraire l’air chaud au-dessus de la ligne de coulée","Déplacer le chargement lourd au petit matin","Fournir des gilets rafraîchissants"]),
  w:_("Removing heat at the source protects everyone, every shift. Vests rely on each person wearing them correctly.","Supprimer la chaleur à la source protège tout le monde, à chaque poste. Les gilets dépendent de chacun.")}
 ]},

{id:"i45m5l4",min:10,t:_("Return to work and worker health","Retour au travail et santé des travailleurs"),
 goals:_(["Plan a safe return after injury or illness","Keep health information confidential","Link health surveillance to hazards"],["Organiser un retour sûr après accident ou maladie","Garder confidentielles les informations de santé","Relier la surveillance de santé aux dangers"]),
 steps:[
 {k:"vis",v:"deck",h:_("Javier comes back","Javier revient"),slides:[
  {l:"dialog",scene:_("Three weeks after the press injury","Trois semaines après l’accident sur presse"),lines:[
   say(DIEGO,"Javier’s doctor says light duties. Can he go straight back to press 4? We’re short.","Le médecin de Javier parle de travaux légers. Peut-il revenir direct sur la presse 4 ? On manque de monde."),
   say(SOFIA,"Not press 4. His hand still lacks grip strength, and the two-hand control needs it.","Pas la presse 4. Sa main manque encore de force, et la commande bimanuelle en demande."),
   you("Let’s agree a plan with him: quality inspection for two weeks, then press 4 with a check after the first shift.","Fixons un plan avec lui : contrôle qualité deux semaines, puis la presse 4 avec un point après le premier poste."),
   say(SOFIA,"And his medical file stays with the clinic. Supervisors only get the restrictions.","Et son dossier médical reste au service de santé. Les chefs n’ont que les restrictions.")]},
  {l:"icons",h:_("A return-to-work process","Un processus de retour au travail"),items:[
   {ic:"doc",h:_("Restrictions, not diagnosis","Restrictions, pas diagnostic"),p:_("Managers need to know what the person can do, not why.","Les chefs doivent savoir ce que la personne peut faire, pas pourquoi.")},
   {ic:"target",h:_("Adapted tasks","Tâches adaptées"),p:_("Meaningful work, agreed with the worker.","Un travail utile, convenu avec la personne.")},
   {ic:"clock",h:_("Review dates","Dates de revue"),p:_("Check progress before each step back to full duties.","Vérifier les progrès avant chaque étape vers le plein poste.")},
   {ic:"search",h:_("Learn","Apprendre"),p:_("Feed what the return revealed into the risk assessment.","Réinjecter ce que le retour a révélé dans l’évaluation des risques.")}]}
 ]},
 {k:"mcq",q:_("A supervisor asks Sofía for Javier’s medical report “to plan the shifts”. What should she share?","Un chef demande à Sofía le rapport médical de Javier « pour organiser les postes ». Que doit-elle transmettre ?"),
  o:_(["The work restrictions and review date, not the medical details","The full report, since the supervisor is responsible for his safety","Nothing at all, not even the restrictions, until he is fully fit","The diagnosis only, so the supervisor understands the situation"],["Les restrictions et la date de revue, pas le détail médical","Le rapport complet, le chef étant responsable de sa sécurité","Rien du tout, pas même les restrictions, jusqu’à guérison","Le seul diagnostic, pour que le chef comprenne la situation"]),a:0,
  w:_("Workers stop reporting health problems when they fear the information will travel. Confidentiality is part of participation.","Les travailleurs cessent de signaler leurs problèmes de santé s’ils craignent que l’information circule. La confidentialité fait partie de la participation.")},
 {k:"sort",q:_("Which hazard does each health check follow?","Quel danger suit chaque examen de santé ?"),cats:_(["Noise","Heat","Repetitive work"],["Bruit","Chaleur","Travail répétitif"]),
  items:[[_("Annual hearing test for press operators","Audiométrie annuelle des opérateurs presse"),0],[_("Fitness check before summer furnace work","Visite d’aptitude avant le travail estival aux fours"),1],[_("Wrist and shoulder review on the trimming line","Bilan poignets et épaules sur la ligne d’ébavurage"),2]],
  w:_("Surveillance should follow the risk assessment. Testing everyone for everything costs a lot and protects no one in particular.","La surveillance doit suivre l’évaluation des risques. Tout tester chez tout le monde coûte cher et ne protège personne en particulier.")}
 ]},

{id:"i45m5l5",min:11,t:_("Getting ready for ISO 45001:2027","Se préparer à l’ISO 45001:2027"),
 goals:_(["Summarise the changes in the draft","Plan a calm transition","Avoid rebuilding what already works"],["Résumer les changements du projet","Planifier une transition sereine","Éviter de reconstruire ce qui marche déjà"]),
 steps:[
 {k:"vis",v:"deck",h:_("A revision, not a new standard","Une révision, pas une nouvelle norme"),slides:[
  {l:"timeline",h:_("Where the revision stands","Où en est la révision"),ev:[
   {d:"2024",t:_("Revision starts; the climate amendment is published.","Début de la révision ; publication de l’amendement climat.")},
   {d:"2026",t:_("Draft International Standard released in June for a 12-week ballot.","Projet de norme internationale publié en juin pour un vote de 12 semaines.")},
   {d:"2027",t:_("Publication expected in the second half; a transition period for certificates follows.","Publication attendue au second semestre ; une période de transition des certificats suivra.")}]},
  {l:"icons",h:_("Changes reported in the draft","Changements signalés dans le projet"),items:[
   {ic:"recycle",h:_("Harmonized Structure","Structure harmonisée"),p:_("Same core text as the new ISO 9001 and 14001.","Même texte commun que les nouvelles ISO 9001 et 14001.")},
   {ic:"leaf",h:_("Well-being","Bien-être"),p:_("Promoting health at work, not only preventing harm.","Promouvoir la santé au travail, pas seulement prévenir.")},
   {ic:"globe",h:_("Diversity of workers","Diversité des travailleurs"),p:_("Controls that fit everyone: age, disability, language, gender.","Des mesures adaptées à tous : âge, handicap, langue, genre.")},
   {ic:"check",h:_("Return to work","Retour au travail"),p:_("A defined process after injury or ill health.","Un processus défini après accident ou maladie.")}]},
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Cordova’s gap check","L’analyse d’écarts de Cordova"),meta:_("Against the draft, done by Sofía","Face au projet, menée par Sofía"),
   facts:_(["Already in place: climate in 4.1, heat plan, return-to-work steps, NOM-035 survey","To formalise: the return-to-work process in writing","To extend: controls checked for older and disabled workers","Wait for the final text before rewriting procedures"],["Déjà en place : climat au 4.1, plan chaleur, étapes de retour, enquête NOM-035","À formaliser : le processus de retour au travail par écrit","À étendre : mesures vérifiées pour les travailleurs âgés et handicapés","Attendre le texte final avant de réécrire les procédures"]),
   lesson:_("Work done for this course already covers most of the draft. The rest is small and can wait for the published text.","Le travail fait dans ce cours couvre déjà l’essentiel du projet. Le reste est modeste et peut attendre le texte publié.")}
 ]},
 {k:"mcq",q:_("Diego wants to rewrite every procedure now to match the draft. What do you advise?","Diego veut réécrire toutes les procédures maintenant selon le projet. Que conseillez-vous ?"),
  o:_(["Run a gap check now, act on clear gaps, and wait for the final text to rewrite","Rewrite everything now, since the draft text will not change before publication","Ignore the revision until the certification body sets the transition deadline","Drop certification until the 2027 edition is published, to avoid double work"],["Faire une analyse d’écarts, traiter les écarts nets, et attendre le texte final pour réécrire","Tout réécrire maintenant, le projet ne changeant plus avant publication","Ignorer la révision jusqu’à ce que l’organisme fixe l’échéance","Suspendre la certification jusqu’à l’édition 2027, pour éviter le double travail"]),a:0,
  w:_("A draft can still change after the ballot. Certificates to the 2018 edition stay valid during the transition period.","Un projet peut encore changer après le vote. Les certificats selon l’édition 2018 restent valides pendant la transition.")},
 {k:"sort",q:_("Already covered at Cordova, or still to do?","Déjà couvert chez Cordova, ou encore à faire ?"),cats:_(["Already covered","Still to do"],["Déjà couvert","Encore à faire"]),
  items:[[_("Climate change considered in 4.1","Changement climatique pris en compte au 4.1"),0],[_("A written return-to-work process","Un processus écrit de retour au travail"),1],[_("Psychosocial hazards in the risk register","Dangers psychosociaux au registre des risques"),0],[_("Controls checked for workers with disabilities","Mesures vérifiées pour les travailleurs handicapés"),1]],
  w:_("The gap list is short because the system was built on good practice, which is what the revision writes down.","La liste d’écarts est courte parce que le système repose sur de bonnes pratiques, celles que la révision met par écrit.")}
 ]}
],
quiz:[
 {q:_("The 2024 amendment requires the organization to…","L’amendement de 2024 exige de l’organisme…"),o:_(["Decide if climate change is relevant","Cut its greenhouse gas emissions","Publish a climate transition plan","Certify against ISO 14001 too"],["Décider si le climat est pertinent","Réduire ses émissions de GES","Publier un plan de transition","Se certifier aussi ISO 14001"]),a:0,w:_("Clause 4.1, with a note in 4.2.","Clause 4.1, avec une note au 4.2.")},
 {q:_("ISO 45003 is…","L’ISO 45003 est…"),o:_(["Guidance on psychosocial risk","A certifiable standard","Mexican labour law","A list of mental illnesses"],["Un guide sur les risques psychosociaux","Une norme certifiable","Le droit du travail mexicain","Une liste de troubles mentaux"]),a:0,w:_("It plugs into ISO 45001.","Il s’intègre à l’ISO 45001.")},
 {q:_("For heat, the first control to consider is…","Pour la chaleur, la première mesure à envisager est…"),o:_(["Removing heat at the source","Cooling vests for all","Extra water breaks","A heat awareness poster"],["Supprimer la chaleur à la source","Des gilets pour tous","Plus de pauses eau","Une affiche de prévention"]),a:0,w:_("Engineering before PPE.","L’ingénierie avant les EPI.")},
 {q:_("After an injury, supervisors should receive…","Après un accident, les chefs doivent recevoir…"),o:_(["The work restrictions","The full medical file","The diagnosis","Nothing at all"],["Les restrictions de travail","Le dossier médical complet","Le diagnostic","Rien du tout"]),a:0,w:_("What the person can do, not why.","Ce que la personne peut faire, pas pourquoi.")}
]});

/* Final exam: six questions on module 5 (context and climate, psychosocial risk, heat, return to work, 2027 edition). */
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i45&&window.ACAD_EXAMS.i45.push(
 {q:_("What did Amendment 1:2024 add to clause 4.1?","Qu’a ajouté l’amendement 1:2024 à la clause 4.1 ?"),o:_(["Decide whether climate change is relevant","Set a climate reduction target","Publish a carbon footprint","Appoint a climate officer"],["Décider si le climat est pertinent","Fixer un objectif climat","Publier une empreinte carbone","Nommer un responsable climat"]),a:0,w:_("A decision, recorded; “no” is allowed if reasoned.","Une décision, tracée ; « non » est permis s’il est motivé.")},
 {q:_("A scope excludes a warehouse run by agency workers under the site’s control. The main issue?","Un domaine exclut un entrepôt tenu par des intérimaires, sous contrôle du site. Le problème principal ?"),o:_(["It leaves out controlled work and its hazards","Agency workers are outside ISO 45001","A scope must cover the whole group","Warehouses need a separate certificate"],["Il écarte un travail contrôlé et ses dangers","Les intérimaires sont hors ISO 45001","Le domaine doit couvrir tout le groupe","Les entrepôts exigent un certificat à part"]),a:0,w:_("Workers include non-employees; controlled activities cannot be cut out to mislead.","Les travailleurs incluent les non-salariés ; on n’écarte pas une activité contrôlée pour tromper.")},
 {q:_("Night-shift operators report high workload and low control. The first response under ISO 45003?","Les opérateurs de nuit signalent une forte charge et peu de maîtrise. Première réponse selon l’ISO 45003 ?"),o:_(["Change staffing, pace and schedules","A resilience training workshop","Repeat the survey next year","Refer each operator to a doctor"],["Revoir effectifs, cadence et horaires","Un atelier de résilience","Refaire l’enquête l’an prochain","Orienter chacun vers un médecin"]),a:0,w:_("Treat the source first; individual coping support comes last.","Traiter d’abord la source ; le soutien individuel vient en dernier.")},
 {q:_("Which Mexican standard requires psychosocial risk identification in every workplace?","Quelle norme mexicaine impose l’identification des risques psychosociaux partout ?"),o:_(["NOM-035-STPS-2018","NOM-015-STPS-2001","NOM-030-STPS-2009","ISO 45003:2021"],["NOM-035-STPS-2018","NOM-015-STPS-2001","NOM-030-STPS-2009","ISO 45003:2021"]),a:0,w:_("NOM-015 covers thermal conditions; ISO 45003 is guidance.","La NOM-015 vise les conditions thermiques ; l’ISO 45003 est un guide.")},
 {q:_("With the 20 % acclimatization rule, how much furnace exposure on day 2 of an 8-hour shift?","Avec la règle des 20 %, combien d’exposition aux fours le jour 2 d’un poste de 8 heures ?"),o:_(["3.2 hours","1.6 hours","4.8 hours","8 hours"],["3,2 heures","1,6 heure","4,8 heures","8 heures"]),a:0,w:_("Day 2 is 40 % of 8 hours.","Le jour 2 vaut 40 % de 8 heures.")},
 {q:_("After an injury, what should a supervisor receive to plan shifts?","Après un accident, que doit recevoir le chef pour organiser les postes ?"),o:_(["The work restrictions and review date","The full medical report","The diagnosis only","Nothing until full recovery"],["Les restrictions et la date de revue","Le rapport médical complet","Le seul diagnostic","Rien avant guérison complète"]),a:0,w:_("What the person can do, not why; confidentiality keeps reporting alive.","Ce que la personne peut faire, pas pourquoi ; la confidentialité entretient les signalements.")}
);
})();
