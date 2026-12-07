/* ISO 45001 course, extension (Dec 2026): consultation and participation, risk assessment, legal requirements,
   objectives, support, management of change, procurement and contractors, monitoring and audit,
   management review and an audit simulation. Loaded after i45.js. Requirements are paraphrased. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i45; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

/* ---------- Module 1 additions ---------- */
mod("i45m1").lessons.push(
{id:"i45m1l3",min:12,t:_("Consultation and participation of workers (5.4)","Consultation et participation des travailleurs (5.4)"),
 goals:_(["Tell consultation from participation","Remove obstacles that stop workers speaking up","Know where the standard requires each"],["Distinguer consultation et participation","Lever les obstacles qui empêchent les travailleurs de s’exprimer","Savoir où la norme exige l’une ou l’autre"]),
 steps:[
 {k:"vis",v:"deck",h:_("The clause that makes ISO 45001 different","La clause qui distingue l’ISO 45001"),slides:[
  {l:"compare",neutral:true,h:_("Two levels of involvement","Deux niveaux d’implication"),
   left:{h:_("Consultation","Consultation"),items:_(["Seeking views before a decision","Policy, objectives, legal requirements, contractor controls, what to monitor, the audit programme"],["Recueillir les avis avant une décision","Politique, objectifs, exigences légales, maîtrise des sous-traitants, ce qu’il faut surveiller, programme d’audit"])},
   right:{h:_("Participation","Participation"),items:_(["Involvement in decision-making","Hazard identification, risk assessment, controls, training needs, incident investigation"],["Implication dans la prise de décision","Identification des dangers, évaluation des risques, mesures de maîtrise, besoins de formation, enquêtes sur incidents"])}},
  {l:"icons",h:_("What the organization must provide","Ce que l’organisation doit fournir"),items:[
   {ic:"clock",h:_("Time and training","Temps et formation"),p:_("Paid time for safety committee work and the training to do it.","Du temps rémunéré pour le travail du comité et la formation nécessaire.")},
   {ic:"doc",h:_("Information","Information"),p:_("Timely access to clear information on the system.","Un accès rapide à une information claire sur le système.")},
   {ic:"x",h:_("Removing obstacles","Lever les obstacles"),p:_("Language, literacy, fear of reprisal, policies that discourage reporting.","Langue, illettrisme, peur des représailles, politiques qui découragent le signalement.")}]},
  {l:"big",kick:_("In Mexico","Au Mexique"),big:_("Mexican rules already require a joint safety and hygiene commission in every workplace. ISO 45001 builds on it but asks for more: real influence on decisions.","La réglementation mexicaine impose déjà une commission mixte de sécurité et d’hygiène dans chaque établissement. L’ISO 45001 s’appuie dessus mais demande davantage : une vraie influence sur les décisions."),sub:_("Javier, press operator, is the workers’ representative on Cordova’s commission.","Javier, opérateur presse, représente les travailleurs à la commission de Cordova.")}]},
 {k:"sort",q:_("Consultation or participation?","Consultation ou participation ?"),cats:_(["Consultation","Participation"],["Consultation","Participation"]),
  items:[[_("Workers comment on the draft OH&S objectives","Les travailleurs commentent les objectifs SST en projet"),0],[_("Press operators help assess the risks of the new die","Les opérateurs presse évaluent avec l’équipe les risques du nouvel outil"),1],[_("The commission reviews the internal audit programme","La commission examine le programme d’audit interne"),0],[_("Javier joins the investigation of the hand injury","Javier participe à l’enquête sur la blessure à la main"),1]]},
 {k:"mcq",q:_("Cordova’s safety bonus pays teams for zero recorded injuries. Why is this a problem under 5.4?","La prime sécurité de Cordova récompense les équipes sans blessure enregistrée. Pourquoi est-ce un problème au titre de 5.4 ?"),
  o:_(["It discourages reporting","It costs too much","Bonuses are banned by ISO 45001","It only covers employees"],["Elle décourage le signalement","Elle coûte trop cher","L’ISO 45001 interdit les primes","Elle ne couvre que les salariés"]),a:0,
  w:_("Policies that penalise or discourage reporting are obstacles to participation that the organization must remove. Reward leading indicators instead, such as near misses reported and actions closed.","Les politiques qui pénalisent ou découragent le signalement sont des obstacles à la participation que l’organisation doit lever. Mieux vaut récompenser des indicateurs avancés, comme les presque-accidents signalés et les actions closes.")},
 {k:"multi",q:_("Which obstacles should Cordova remove? Select all that apply.","Quels obstacles Cordova doit-elle lever ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Safety notices only in English for Spanish-speaking workers","Commission meetings held after unpaid hours","Supervisors who shout at workers who report near misses","A suggestion box with an anonymous option"],["Des consignes uniquement en anglais pour des ouvriers hispanophones","Des réunions de commission hors temps rémunéré","Des chefs qui crient sur ceux qui signalent des presque-accidents","Une boîte à idées avec option anonyme"]),a:[0,1,2],
  w:_("Language, lack of time and fear of reprisal are typical obstacles. An anonymous channel helps.","La langue, le manque de temps et la peur des représailles sont des obstacles typiques. Un canal anonyme aide.")}
 ]},
{id:"i45m1l4",min:13,t:_("Risk assessment with a matrix (6.1.2)","L’évaluation des risques avec une matrice (6.1.2)"),
 goals:_(["Identify hazards in routine, non-routine and emergency situations","Score risks before and after controls","Set priorities using the hierarchy of controls"],["Identifier les dangers en situation courante, inhabituelle et d’urgence","Coter les risques avant et après mesures","Fixer les priorités selon la hiérarchie des mesures"]),
 steps:[
 {k:"vis",v:"deck",h:_("Every task, every person, every situation","Chaque tâche, chaque personne, chaque situation"),slides:[
  {l:"icons",h:_("What hazard identification must consider","Ce que doit couvrir l’identification des dangers"),items:[
   {ic:"factory",h:_("Activities","Activités"),p:_("Routine and non-routine work, such as die changes and maintenance at night.","Travail courant et inhabituel, comme les changements d’outil et la maintenance de nuit.")},
   {ic:"mega",h:_("People","Personnes"),p:_("Workers, contractors, visitors, people near the workplace.","Travailleurs, sous-traitants, visiteurs, riverains.")},
   {ic:"alert",h:_("Situations","Situations"),p:_("Emergencies, past incidents, changes, social factors such as workload and harassment.","Urgences, incidents passés, changements, facteurs sociaux comme la charge de travail et le harcèlement.")}]},
  {l:"sim",h:_("Cordova’s risk matrix","La matrice des risques de Cordova"),intro:_("Risk = likelihood (1–5) × severity (1–5). 15 or more: stop or act now. 8 to 14: act within a month.","Risque = probabilité (1–5) × gravité (1–5). 15 ou plus : arrêter ou agir tout de suite. 8 à 14 : agir sous un mois."),
   inputs:[{k:"l",lab:_("Likelihood","Probabilité"),min:1,max:5,step:1,v:4},{k:"s",lab:_("Severity","Gravité"),min:1,max:5,step:1,v:5}],
   outs:[{lab:_("Risk score","Score de risque"),f:"l*s",d:0,max:25}],
   note:_("Press 3 with a guard that can be bypassed: likelihood 4, severity 5 (amputation) = 20.","Presse 3 avec un protecteur contournable : probabilité 4, gravité 5 (amputation) = 20.")},
  {l:"flow",h:_("Hierarchy of controls (8.1.2)","Hiérarchie des mesures (8.1.2)"),steps:[
   {h:_("Eliminate","Éliminer"),p:_("Automatic feed: no hand in the die area.","Alimentation automatique : aucune main dans la zone d’outil.")},
   {h:_("Substitute","Substituer"),p:_("A less hazardous process or material.","Un procédé ou une matière moins dangereux.")},
   {h:_("Engineering","Mesures techniques"),p:_("Interlocked guard, light curtain.","Protecteur verrouillé, barrière immatérielle.")},
   {h:_("Administrative","Mesures organisationnelles"),p:_("Procedures, training, job rotation.","Procédures, formation, rotation des postes.")},
   {h:_("PPE","EPI"),p:_("Cut-resistant gloves: last line, never the main one.","Gants anti-coupure : dernier rempart, jamais le principal.")}]}]},
 {k:"num",q:_("After fitting an interlocked light curtain, likelihood at press 3 drops to 1; severity stays 5. What is the residual risk?","Après pose d’une barrière immatérielle verrouillée, la probabilité à la presse 3 tombe à 1 ; la gravité reste 5. Quel est le risque résiduel ?"),a:5,tol:0,unit:_("/25","/25"),
  w:_("1 × 5 = 5, down from 20. Severity rarely changes: controls mostly reduce likelihood.","1 × 5 = 5, contre 20 auparavant. La gravité change rarement : les mesures réduisent surtout la probabilité.")},
 {k:"sort",q:_("Place each control in the hierarchy.","Placez chaque mesure dans la hiérarchie."),cats:_(["Elimination or substitution","Engineering","Administrative","PPE"],["Élimination ou substitution","Mesure technique","Mesure organisationnelle","EPI"]),
  items:[[_("Water-based paint instead of solvent paint","Peinture à l’eau au lieu de peinture solvantée"),0],[_("Local exhaust ventilation at the paint booth","Aspiration localisée à la cabine de peinture"),1],[_("Lockout procedure for die changes","Procédure de consignation pour les changements d’outil"),2],[_("Hearing protection near the presses","Protections auditives près des presses"),3],[_("Two-hand control on press 2","Commande bimanuelle sur la presse 2"),1]]},
 {k:"mcq",q:_("The maintenance team works on presses at night when supervisors are absent. Is this in scope of hazard identification?","L’équipe de maintenance intervient sur les presses la nuit, en l’absence des chefs. Est-ce dans le champ de l’identification des dangers ?"),
  o:_(["Yes: non-routine activities are included","No: only routine production tasks","Only if an injury has happened","Only for outside contractors"],["Oui : les activités inhabituelles sont incluses","Non : seulement la production","Seulement après une blessure","Seulement pour les sous-traitants"]),a:0,
  w:_("6.1.2.1 covers routine and non-routine activities and situations, including maintenance and work outside normal hours.","6.1.2.1 couvre les activités et situations courantes et inhabituelles, y compris la maintenance et le travail hors horaires normaux.")}
 ]},
{id:"i45m1l5",min:11,t:_("Legal and other requirements (6.1.3)","Exigences légales et autres exigences (6.1.3)"),
 goals:_(["Build a register of legal and other requirements","Link each requirement to the hazards it covers","Keep the register up to date"],["Construire un registre des exigences légales et autres","Relier chaque exigence aux dangers qu’elle couvre","Tenir le registre à jour"]),
 steps:[
 {k:"vis",v:"deck",h:_("Know which rules apply, and to what","Savoir quelles règles s’appliquent, et à quoi"),slides:[
  {l:"icons",h:_("Examples from Cordova’s register","Exemples du registre de Cordova"),items:[
   {ic:"factory",h:_("Machinery safeguarding","Protection des machines"),p:_("Mexican standard on protective systems for machinery: press guarding and maintenance.","Norme mexicaine sur les systèmes de protection des machines : protecteurs des presses et maintenance.")},
   {ic:"check",h:_("Personal protective equipment","Équipements de protection individuelle"),p:_("Selection, provision and training for PPE.","Choix, fourniture et formation aux EPI.")},
   {ic:"mega",h:_("Psychosocial risk","Risques psychosociaux"),p:_("Identify and prevent psychosocial risk factors, such as excessive workload and night work.","Identifier et prévenir les facteurs de risque psychosociaux, comme la surcharge et le travail de nuit.")},
   {ic:"doc",h:_("Other requirements","Autres exigences"),p:_("The customer’s supplier safety code; Cordova’s own commitments.","Le code sécurité fournisseurs du client ; les engagements propres de Cordova.")}]},
  {l:"flow",h:_("What 6.1.3 asks","Ce que demande 6.1.3"),steps:[
   {h:_("Determine and access","Déterminer et accéder"),p:_("Up-to-date requirements for the hazards and risks.","Les exigences à jour applicables aux dangers et risques.")},
   {h:_("Apply","Appliquer"),p:_("How they apply and what must be communicated.","Comment elles s’appliquent et ce qu’il faut communiquer.")},
   {h:_("Use in the system","Utiliser dans le système"),p:_("Taken into account when establishing and improving the system.","Prises en compte pour établir et améliorer le système.")},
   {h:_("Document","Documenter"),p:_("Kept and updated as documented information.","Conservées et mises à jour en information documentée.")}]}]},
 {k:"match",q:_("Match each hazard to the requirement that covers it.","Associez chaque danger à l’exigence qui le couvre."),
  pairs:_([["Hand in the press die area","Machinery safeguarding standard"],["Cuts from sharp blanks","PPE standard"],["Night shifts with high overtime","Psychosocial risk standard"],["Customer audit of supplier safety","Customer’s supplier safety code"]],[["Main dans la zone d’outil de la presse","Norme de protection des machines"],["Coupures sur les ébauches tranchantes","Norme sur les EPI"],["Équipes de nuit avec beaucoup d’heures supplémentaires","Norme sur les risques psychosociaux"],["Audit sécurité fournisseur par le client","Code sécurité fournisseurs du client"]])},
 {k:"mcq",q:_("A new regulation on workplace noise is published. Who should notice, and what happens next?","Un nouveau règlement sur le bruit au travail est publié. Qui doit s’en apercevoir, et que se passe-t-il ensuite ?"),
  o:_(["The register owner, who assesses it and updates the register","The certifier, at the next surveillance audit","Nobody until a labour inspector visits","The workers, who must read the official journal"],["Un responsable désigné du registre ; il l’évalue et met à jour le registre","Le certificateur, au prochain audit","Personne jusqu’à la visite d’un inspecteur","Les travailleurs, qui doivent lire le journal officiel"]),a:0,
  w:_("The register is maintained, which needs a watch process and an owner. The new rule then feeds risk assessment and compliance evaluation.","Le registre est tenu à jour, ce qui suppose une veille et un responsable. La nouvelle règle alimente ensuite l’évaluation des risques et de la conformité.")}
 ]});

/* ---------- New module: planning and support ---------- */
const ps={id:"i45m4",t:_("Objectives and support","Objectifs et support"),lessons:[
{id:"i45m4l1",min:11,t:_("OH&S objectives and indicators (6.2)","Objectifs et indicateurs SST (6.2)"),
 goals:_(["Set objectives that reduce risk rather than hide injuries","Combine leading and lagging indicators","Calculate frequency rates"],["Fixer des objectifs qui réduisent le risque au lieu de masquer les blessures","Combiner indicateurs avancés et retardés","Calculer des taux de fréquence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Good objectives change behaviour","De bons objectifs changent les comportements"),slides:[
  {l:"compare",neutral:true,h:_("Old and new objectives at Cordova","Anciens et nouveaux objectifs chez Cordova"),
   left:{h:_("Old","Anciens"),items:_(["Zero injuries","A bonus tied to the injury count"],["Zéro blessure","Une prime liée au nombre de blessures"])},
   right:{h:_("New","Nouveaux"),items:_(["All 14 presses fitted with interlocked guards by June","Near-miss reports up 50%, with 90% of actions closed within 30 days"],["Les 14 presses équipées de protecteurs verrouillés d’ici juin","Signalements de presque-accidents en hausse de 50 %, avec 90 % des actions closes sous 30 jours"])}},
  {l:"bars",h:_("Cordova this year","Cordova cette année"),rows:[
   {lab:_("Lost-time injuries","Accidents avec arrêt"),v:6,val:_("6","6")},
   {lab:_("Hours worked (thousands)","Heures travaillées (milliers)"),v:820,val:_("820","820")},
   {lab:_("Near misses reported","Presque-accidents signalés"),v:140,val:_("140","140")},
   {lab:_("Actions closed within 30 days","Actions closes sous 30 jours"),v:112,val:_("112","112")}]}]},
 {k:"num",q:_("Cordova had 6 lost-time injuries over 820,000 hours worked. What is the lost-time injury frequency rate per 1,000,000 hours?","Cordova a eu 6 accidents avec arrêt pour 820 000 heures travaillées. Quel est le taux de fréquence pour 1 000 000 d’heures ?"),a:7.3,tol:0.05,unit:_("per million h","par million d’h"),
  w:_("6 ÷ 820,000 × 1,000,000 = 7.3.","6 ÷ 820 000 × 1 000 000 = 7,3.")},
 {k:"num",q:_("112 of 140 near-miss actions were closed within 30 days. What share is that?","112 des 140 actions issues des presque-accidents ont été closes sous 30 jours. Quelle part cela représente-t-il ?"),a:80,tol:0.1,unit:_("%","%"),
  w:_("112 ÷ 140 = 80%, below the 90% objective.","112 ÷ 140 = 80 %, sous l’objectif de 90 %.")},
 {k:"sort",q:_("Leading or lagging?","Avancé ou retardé ?"),cats:_(["Leading","Lagging"],["Avancé","Retardé"]),
  items:[[_("Near misses reported","Presque-accidents signalés"),0],[_("Lost-time injury rate","Taux d’accidents avec arrêt"),1],[_("Safety walks by managers","Visites sécurité des managers"),0],[_("Days lost to occupational illness","Jours perdus pour maladie professionnelle"),1],[_("Guards inspected on schedule","Protecteurs inspectés dans les délais"),0]]}
 ]},
{id:"i45m4l2",min:11,t:_("Competence, awareness and communication (7.2 to 7.4)","Compétences, sensibilisation et communication (7.2 à 7.4)"),
 goals:_(["Define competence including hazard identification","Make workers aware of their right to remove themselves from danger","Plan communication with workers and contractors"],["Définir les compétences, y compris l’identification des dangers","Informer les travailleurs de leur droit de se retirer d’un danger","Planifier la communication avec travailleurs et sous-traitants"]),
 steps:[
 {k:"vis",v:"deck",h:_("What every worker must know","Ce que chaque travailleur doit savoir"),slides:[
  {l:"icons",h:_("Awareness under 7.3","La sensibilisation selon 7.3"),items:[
   {ic:"doc",h:_("Policy and objectives","Politique et objectifs"),p:_("What Cordova committed to.","Ce à quoi Cordova s’est engagée.")},
   {ic:"alert",h:_("Hazards and incidents","Dangers et incidents"),p:_("The hazards of their work and lessons from investigations.","Les dangers de leur poste et les enseignements des enquêtes.")},
   {ic:"x",h:_("The right to stop","Le droit de se retirer"),p:_("They can remove themselves from work they believe presents an imminent and serious danger, without undue consequences.","Ils peuvent se retirer d’un travail qu’ils estiment présenter un danger grave et imminent, sans conséquences injustifiées.")}]},
  {l:"big",kick:_("Contractors too","Les sous-traitants aussi"),big:_("Communication covers contractors and visitors: induction before entering the shop floor, in a language they understand.","La communication couvre sous-traitants et visiteurs : accueil sécurité avant l’accès à l’atelier, dans une langue qu’ils comprennent."),sub:_("Clause 7.4 takes into account language, culture, literacy and disability.","La clause 7.4 tient compte de la langue, de la culture, de l’illettrisme et du handicap.")}]},
 {k:"mcq",q:_("An operator stops press 5 because the light curtain flickers. His supervisor writes him up for lost output. What is breached?","Un opérateur arrête la presse 5 car la barrière immatérielle clignote. Son chef le sanctionne pour perte de production. Qu’est-ce qui est enfreint ?"),
  o:_(["Protection of workers who withdraw from danger","Nothing: output targets come first","Only the press maintenance plan","The customer’s delivery terms and dates"],["La protection des travailleurs qui se retirent d’un danger","Rien : les objectifs de production priment","Seulement le plan de maintenance","Les conditions de livraison du client"]),a:0,
  w:_("Workers must be protected from reprisals when they report hazards or remove themselves from danger (5.1 and 7.3).","Les travailleurs doivent être protégés des représailles quand ils signalent un danger ou s’en retirent (5.1 et 7.3).")},
 {k:"multi",q:_("Which belong in a contractor induction at Cordova? Select all that apply.","Qu’est-ce qui doit figurer dans l’accueil sécurité des sous-traitants ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Site hazards and no-go zones","Lockout rules before touching any machine","Emergency alarms and assembly points","Cordova’s sales figures"],["Dangers du site et zones interdites","Règles de consignation avant toute intervention","Alarmes d’urgence et points de rassemblement","Le chiffre d’affaires de Cordova"]),a:[0,1,2],
  w:_("Contractors need the hazards, the rules and the emergency arrangements before they start.","Les sous-traitants doivent connaître dangers, règles et dispositions d’urgence avant de commencer.")}
 ]}
]};
const i1=C.modules.findIndex(m=>m.id==="i45m1"); C.modules.splice(i1+1,0,ps);

/* ---------- Module 2 additions ---------- */
mod("i45m2").lessons.push(
{id:"i45m2l3",min:12,t:_("Management of change (8.1.3)","Gestion du changement (8.1.3)"),
 goals:_(["Recognise changes that need a risk review","Run a management-of-change check before start-up","Cover temporary as well as permanent changes"],["Reconnaître les changements qui exigent une revue des risques","Mener une vérification de gestion du changement avant démarrage","Couvrir les changements temporaires comme permanents"]),
 steps:[
 {k:"vis",v:"deck",h:_("Most serious accidents follow a change","La plupart des accidents graves suivent un changement"),slides:[
  {l:"icons",h:_("Changes that trigger 8.1.3","Changements qui déclenchent 8.1.3"),items:[
   {ic:"factory",h:_("Equipment and layout","Équipements et implantation"),p:_("A new press, a moved line, a new forklift route.","Une nouvelle presse, une ligne déplacée, un nouveau circuit de chariots.")},
   {ic:"mega",h:_("Work organisation","Organisation du travail"),p:_("A new shift pattern, fewer people per line.","Un nouveau rythme d’équipes, moins de personnes par ligne.")},
   {ic:"doc",h:_("Requirements and knowledge","Exigences et connaissances"),p:_("New legal requirements, new information about hazards.","Nouvelles exigences légales, nouvelles connaissances sur les dangers.")}]},
  {l:"flow",h:_("Cordova’s change check","La vérification de changement de Cordova"),steps:[
   {h:_("Describe","Décrire"),p:_("What changes, temporary or permanent.","Ce qui change, temporaire ou permanent.")},
   {h:_("Assess","Évaluer"),p:_("New hazards and risks, with the workers concerned.","Nouveaux dangers et risques, avec les travailleurs concernés.")},
   {h:_("Control","Maîtriser"),p:_("Controls, training and documents ready before start.","Mesures, formation et documents prêts avant démarrage.")},
   {h:_("Review","Réexaminer"),p:_("Check after start-up that controls work.","Vérifier après démarrage que les mesures fonctionnent.")}]}]},
 {k:"mcq",q:_("To meet a rush order, Cordova will run press 3 with one operator instead of two for three weeks. Is a change review needed?","Pour une commande urgente, Cordova fera tourner la presse 3 avec un opérateur au lieu de deux pendant trois semaines. Une revue de changement est-elle nécessaire ?"),
  o:_(["Yes: temporary changes are covered","No: it is only for three weeks","Only if the customer asks","Only for new machines"],["Oui : les changements temporaires sont couverts","Non : cela ne dure que trois semaines","Seulement si le client le demande","Seulement pour les nouvelles machines"]),a:0,
  w:_("8.1.3 covers temporary and permanent changes. One operator may have to reach into areas the second used to cover.","8.1.3 couvre les changements temporaires et permanents. Un opérateur seul peut devoir intervenir dans des zones que couvrait le second.")},
 {k:"order",q:_("Order the management of change for a new automated press.","Ordonnez la gestion du changement pour une nouvelle presse automatisée."),
  items:_(["Describe the change and the people affected","Assess new hazards with operators and maintenance","Fit guarding and lockout points before start-up","Train operators and update work instructions","Start up under supervision","Review controls after one month"],["Décrire le changement et les personnes concernées","Évaluer les nouveaux dangers avec opérateurs et maintenance","Installer protecteurs et points de consignation avant démarrage","Former les opérateurs et mettre à jour les instructions","Démarrer sous supervision","Réexaminer les mesures après un mois"])}
 ]},
{id:"i45m2l4",min:12,t:_("Procurement, contractors and outsourcing (8.1.4)","Achats, sous-traitants et externalisation (8.1.4)"),
 goals:_(["Build safety into purchasing decisions","Coordinate with contractors on hazards and controls","Control outsourced functions"],["Intégrer la sécurité aux décisions d’achat","Coordonner avec les sous-traitants sur dangers et mesures","Maîtriser les fonctions externalisées"]),
 steps:[
 {k:"vis",v:"deck",h:_("The press injury started in purchasing","La blessure à la presse a commencé aux achats"),slides:[
  {l:"flow",h:_("How it happened","Comment c’est arrivé"),steps:[
   {h:_("Purchase","Achat"),p:_("A used press bought on price, with a fixed guard only.","Une presse d’occasion achetée sur le prix, avec un simple protecteur fixe.")},
   {h:_("Workaround","Contournement"),p:_("Operators removed the guard to clear jams faster.","Les opérateurs retiraient le protecteur pour dégager plus vite les bourrages.")},
   {h:_("Injury","Blessure"),p:_("A crushed finger during a jam clearance.","Un doigt écrasé en dégageant un bourrage.")}]},
  {l:"icons",h:_("Three parts of 8.1.4","Trois volets de 8.1.4"),items:[
   {ic:"coin",h:_("Procurement","Achats"),p:_("Products and services meet OH&S requirements before purchase: guarding specs, safety data sheets.","Produits et services conformes aux exigences SST avant l’achat : spécifications de protecteurs, fiches de données de sécurité.")},
   {ic:"mega",h:_("Contractors","Sous-traitants"),p:_("Coordinate hazards in both directions; selection criteria include safety performance.","Coordonner les dangers dans les deux sens ; critères de sélection incluant la performance sécurité.")},
   {ic:"check",h:_("Outsourcing","Externalisation"),p:_("Outsourced functions and processes are controlled.","Les fonctions et processus externalisés sont maîtrisés.")}]}]},
 {k:"multi",q:_("Which should be in Cordova’s purchasing specification for presses from now on? Select all that apply.","Que doit contenir désormais la spécification d’achat des presses ? Sélectionnez toutes les bonnes réponses."),
  o:_(["Interlocked guarding or light curtains","Safe jam-clearing method without reaching into the die","Compliance with the machinery safeguarding standard","Lowest price as the only criterion"],["Protecteurs verrouillés ou barrières immatérielles","Méthode de dégagement des bourrages sans main dans l’outil","Conformité à la norme de protection des machines","Le prix le plus bas comme seul critère"]),a:[0,1,2],
  w:_("Designing hazards out at purchase is the cheapest control. Price alone bought the injury.","Éliminer les dangers dès l’achat est la mesure la moins chère. Le prix seul a acheté la blessure.")},
 {k:"mcq",q:_("A roofing contractor will work above the stamping area. What does coordination mean here?","Un couvreur va travailler au-dessus de la zone d’emboutissage. Que signifie ici la coordination ?"),
  o:_(["Both sides share hazards and agree controls","The contractor handles its own risks","Cordova stops all production","Only the contractor’s insurance is checked"],["Les deux parties partagent dangers et mesures","Le sous-traitant gère seul ses risques","Cordova arrête toute production","On vérifie seulement l’assurance du sous-traitant"]),a:0,
  w:_("Falling objects threaten Cordova’s workers; moving presses and forklifts threaten the roofers. Hazards are coordinated both ways.","Les chutes d’objets menacent les ouvriers de Cordova ; presses et chariots menacent les couvreurs. Les dangers se coordonnent dans les deux sens.")}
 ]});

/* ---------- Module 3 additions ---------- */
mod("i45m3").lessons.splice(1,0,
{id:"i45m3l1b",min:12,t:_("Monitoring, compliance and internal audit (9.1 and 9.2)","Surveillance, conformité et audit interne (9.1 et 9.2)"),
 goals:_(["Decide what to monitor and how often","Evaluate compliance with legal requirements","Plan internal audits that involve workers"],["Décider quoi surveiller et à quelle fréquence","Évaluer la conformité aux exigences légales","Planifier des audits internes associant les travailleurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("Proof that controls work","La preuve que les mesures fonctionnent"),slides:[
  {l:"icons",h:_("What Cordova monitors","Ce que surveille Cordova"),items:[
   {ic:"check",h:_("Controls","Mesures"),p:_("Guard interlocks tested weekly; noise measured yearly.","Verrouillages testés chaque semaine ; bruit mesuré chaque année.")},
   {ic:"chart",h:_("Objectives","Objectifs"),p:_("Monthly progress on guarding and near-miss actions.","Avancement mensuel des protecteurs et des actions de presque-accidents.")},
   {ic:"doc",h:_("Compliance","Conformité"),p:_("Yearly evaluation of each legal requirement in the register.","Évaluation annuelle de chaque exigence légale du registre.")},
   {ic:"mega",h:_("Workers’ health","Santé des travailleurs"),p:_("Hearing tests for press operators.","Audiogrammes des opérateurs presse.")}]},
  {l:"big",kick:_("Workers in the audit","Les travailleurs dans l’audit"),big:_("Workers are consulted on the audit programme and audit results are reported to workers and their representatives.","Les travailleurs sont consultés sur le programme d’audit, et les résultats sont communiqués aux travailleurs et à leurs représentants."),sub:_("A trained operator from painting can audit stamping, and the reverse.","Un opérateur formé de la peinture peut auditer l’emboutissage, et inversement.")}]},
 {k:"num",q:_("Cordova’s register lists 32 legal requirements. The compliance evaluation found 29 fully met. What share is that?","Le registre de Cordova compte 32 exigences légales. L’évaluation en a trouvé 29 pleinement satisfaites. Quelle part cela représente-t-il ?"),a:90.6,tol:0.1,unit:_("%","%"),
  w:_("29 ÷ 32 = 90.6%. The three gaps need actions and go to management review.","29 ÷ 32 = 90,6 %. Les trois écarts appellent des actions et vont en revue de direction.")},
 {k:"mcq",q:_("Guard interlocks are tested weekly, but the test tool itself has never been checked. What applies?","Les verrouillages sont testés chaque semaine, mais l’outil de test n’a jamais été vérifié. Que s’applique-t-il ?"),
  o:_(["Monitoring tools must be calibrated or verified","Nothing: weekly testing is enough","Only the press itself needs checking","It is a design issue for the supplier"],["Les outils de surveillance doivent être étalonnés ou vérifiés","Rien : le test hebdomadaire suffit amplement","Seule la presse elle-même doit être vérifiée","C’est un problème de conception du fournisseur"]),a:0,
  w:_("9.1.1 requires monitoring and measuring equipment to be calibrated or verified as applicable.","9.1.1 exige que les équipements de surveillance et de mesure soient étalonnés ou vérifiés selon le cas.")}
 ]},
{id:"i45m3l1c",min:11,t:_("Management review and continual improvement (9.3 and 10.3)","Revue de direction et amélioration continue (9.3 et 10.3)"),
 goals:_(["Bring the right inputs, including consultation results","Decide on resources and actions","Show improvement in OH&S performance"],["Apporter les bons éléments d’entrée, dont les résultats de la consultation","Décider des ressources et des actions","Montrer l’amélioration de la performance SST"]),
 steps:[
 {k:"vis",v:"deck",h:_("The review that rethinks the bonus","La revue qui revoit la prime"),slides:[
  {l:"flow",h:_("Inputs specific to ISO 45001","Éléments d’entrée propres à l’ISO 45001"),steps:[
   {h:_("Risks and opportunities","Risques et opportunités"),p:_("Including changes in legal requirements.","Y compris les changements d’exigences légales.")},
   {h:_("Performance","Performance"),p:_("Incidents, nonconformities, monitoring, compliance, audits.","Incidents, non-conformités, surveillance, conformité, audits.")},
   {h:_("Consultation and participation","Consultation et participation"),p:_("What workers raised and what was done.","Ce que les travailleurs ont soulevé et la suite donnée.")},
   {h:_("Communication","Communication"),p:_("Relevant communications with interested parties.","Communications pertinentes avec les parties intéressées.")}]},
  {l:"big",kick:_("Decision taken","Décision prise"),big:_("Replace the zero-injury bonus with a bonus on near misses reported and guards fitted. Budget MXN 3.5 million for interlocks on all presses.","Remplacer la prime zéro blessure par une prime sur les presque-accidents signalés et les protecteurs posés. Budget de 3,5 millions MXN pour verrouiller toutes les presses."),sub:_("Recorded with owners and dates, then communicated to workers.","Enregistrée avec responsables et dates, puis communiquée aux travailleurs.")}]},
 {k:"sort",q:_("Input or output of the management review?","Élément d’entrée ou de sortie de la revue de direction ?"),cats:_(["Input","Output"],["Entrée","Sortie"]),
  items:[[_("Results of consultation with the commission","Résultats de la consultation de la commission"),0],[_("Budget for interlocked guards","Budget pour les protecteurs verrouillés"),1],[_("Incident trends","Tendances des incidents"),0],[_("New bonus scheme","Nouveau système de prime"),1]]},
 {k:"num",q:_("Near-miss reports rose from 90 to 140 after the bonus change. What is the increase?","Les signalements de presque-accidents sont passés de 90 à 140 après le changement de prime. Quelle est la hausse ?"),a:55.6,tol:0.1,unit:_("%","%"),
  w:_("(140 − 90) ÷ 90 = 55.6%. More reports usually signal more trust, not more danger.","(140 − 90) ÷ 90 = 55,6 %. Plus de signalements traduit en général plus de confiance, pas plus de danger.")}
 ]});
mod("i45m3").lessons.push(
{id:"i45m3l3",min:15,t:_("Audit simulation at Cordova","Simulation d’audit chez Cordova"),
 goals:_(["Audit the press area from risk assessment to records","Write findings with requirement and evidence","Grade findings and recommend a decision"],["Auditer la zone presses de l’évaluation des risques aux enregistrements","Rédiger des constats avec exigence et preuve","Classer les constats et recommander une décision"]),
 steps:[
 {k:"vis",v:"deck",h:_("You audit the press area","Vous auditez la zone presses"),slides:[
  {l:"flow",h:_("The trail","La piste"),steps:[
   {h:_("Risk assessment","Évaluation des risques"),p:_("Press hazards scored, workers involved.","Dangers des presses cotés, travailleurs associés.")},
   {h:_("Controls","Mesures"),p:_("Guards, lockout, training, PPE.","Protecteurs, consignation, formation, EPI.")},
   {h:_("Records","Enregistrements"),p:_("Interlock tests, training, incident investigations.","Tests de verrouillage, formations, enquêtes.")},
   {h:_("People","Personnes"),p:_("Interviews with operators, maintenance and contractors.","Entretiens avec opérateurs, maintenance et sous-traitants.")}]}]},
 {k:"spot",q:_("Your notes from the press area. Tap the nonconformities.","Vos notes de la zone presses. Touchez les non-conformités.") ,
  sents:_(["Interlock tests are recorded weekly and the last three showed no faults.","The risk assessment for die changes was written by the engineer alone; no operator was involved.","A contractor electrician was working on press 7 without a lockout padlock.","Javier explains clearly how he would stop work if a guard failed."],["Les tests de verrouillage sont enregistrés chaque semaine et les trois derniers sont sans défaut.","L’évaluation des risques des changements d’outil a été rédigée par l’ingénieur seul, sans aucun opérateur.","Un électricien sous-traitant intervenait sur la presse 7 sans cadenas de consignation.","Javier explique clairement comment il arrêterait le travail si un protecteur défaillait."]),a:[1,2],
  w:_("Workers must participate in hazard identification and risk assessment (5.4). Working without lockout breaches operational control and contractor coordination (8.1.2, 8.1.4.2).","Les travailleurs doivent participer à l’identification des dangers et à l’évaluation des risques (5.4). Travailler sans consignation enfreint la maîtrise opérationnelle et la coordination des sous-traitants (8.1.2, 8.1.4.2).")},
 {k:"sort",q:_("Grade each finding.","Classez chaque constat."),cats:_(["Major","Minor","Opportunity for improvement"],["Majeure","Mineure","Piste de progrès"]),
  items:[[_("No worker has ever taken part in any risk assessment","Aucun travailleur n’a jamais participé à une évaluation des risques"),0],[_("One contractor working without lockout, stopped on the spot","Un sous-traitant sans consignation, arrêté sur-le-champ"),1],[_("Near-miss trends could be shown on the shop-floor board","Les tendances des presque-accidents pourraient être affichées en atelier"),2]]},
 {k:"mcq",q:_("You find one major and one minor nonconformity. What is your recommendation?","Vous relevez une non-conformité majeure et une mineure. Quelle est votre recommandation ?"),
  o:_(["Certify once the major is closed and verified","Certify now with a written warning","Restart the audit from stage 1","Certify and ignore the minor"],["Certifier une fois la majeure levée et vérifiée","Certifier maintenant avec un avertissement","Repartir de l’étape 1","Ignorer la mineure"]),a:0,
  w:_("The major needs verified correction and corrective action before the certification decision; the minor needs an accepted action plan.","La majeure exige correction et action corrective vérifiées avant la décision ; la mineure exige un plan d’action accepté.")}
 ]});

/* ---------- Quizzes, description, exam ---------- */
ps.quiz=[
{q:_("A good OH&S objective…","Un bon objectif SST…"),o:_(["Reduces risk","Rewards zero reports","Is set by the customer","Is never measured"],["Réduit le risque","Récompense zéro signalement","Est fixé par le client","N’est jamais mesuré"]),a:0,w:_("Clause 6.2.","Clause 6.2.")},
{q:_("Near misses reported is a…","Les presque-accidents signalés sont un indicateur…"),o:_(["Leading indicator","Lagging indicator","Financial indicator","Legal requirement"],["Avancé","Retardé","Financier","Légal"]),a:0,w:_("It shows activity before harm.","Il montre l’activité avant le dommage.")},
{q:_("Workers may remove themselves from…","Les travailleurs peuvent se retirer…"),o:_(["Imminent and serious danger","Any task they find boring","Overtime they dislike","Mandatory training"],["D’un danger grave et imminent","De toute tâche ennuyeuse","Des heures supplémentaires","Des formations"]),a:0,w:_("Without undue consequences.","Sans conséquences injustifiées.")},
{q:_("Contractor induction should be…","L’accueil des sous-traitants doit être…"),o:_(["In a language they understand","In English only, for everyone","Optional for short jobs","Given after the work is done"],["Dans une langue qu’ils comprennent","En anglais seulement, pour tous","Facultatif pour les travaux courts","Donné après les travaux"]),a:0,w:_("Clause 7.4.","Clause 7.4.")}];
C.d=_("ISO 45001 clause by clause on one Mexican auto-parts plant: leadership, consultation and participation of workers, hazard identification and risk assessment with a matrix, the hierarchy of controls, legal requirements, objectives and indicators, competence and communication, management of change, procurement and contractors, emergencies, incident investigation, monitoring and internal audit, management review and the certification audit, ending with an audit simulation.","L’ISO 45001 clause par clause sur une usine mexicaine de pièces automobiles : leadership, consultation et participation des travailleurs, identification des dangers et évaluation des risques avec une matrice, hiérarchie des mesures, exigences légales, objectifs et indicateurs, compétences et communication, gestion du changement, achats et sous-traitants, urgences, enquêtes sur incidents, surveillance et audit interne, revue de direction et audit de certification, avec une simulation d’audit.");
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i45; if(X) X.push(
{q:_("Participation means workers are involved in…","La participation signifie que les travailleurs sont impliqués dans…"),o:_(["Decision-making","Nothing beyond surveys","Only accident counts","Payroll"],["La prise de décision","Rien au-delà des enquêtes","Seulement le comptage des accidents","La paie"]),a:0,w:_("Clause 5.4.","Clause 5.4.")},
{q:_("Which is an obstacle to participation?","Lequel est un obstacle à la participation ?"),o:_(["A bonus for zero recorded injuries","An anonymous reporting channel","Paid time for committee work","Training for representatives"],["Une prime pour zéro blessure enregistrée","Un canal de signalement anonyme","Du temps rémunéré pour la commission","La formation des représentants"]),a:0,w:_("It discourages reporting.","Elle décourage le signalement.")},
{q:_("The first choice in the hierarchy of controls is…","Le premier choix de la hiérarchie des mesures est…"),o:_(["Elimination","PPE","Training","Warning signs"],["L’élimination","Les EPI","La formation","La signalisation"]),a:0,w:_("PPE comes last.","Les EPI viennent en dernier.")},
{q:_("Risk 4 × 5 falls to 1 × 5 after a light curtain. The residual risk is…","Un risque 4 × 5 tombe à 1 × 5 après une barrière immatérielle. Le risque résiduel est…"),o:_(["5","20","1","25"],["5","20","1","25"]),a:0,w:_("Severity unchanged.","Gravité inchangée.")},
{q:_("Legal and other requirements must be…","Les exigences légales et autres doivent être…"),o:_(["Kept up to date as documented information","Read once at certification time","Held only by the company lawyer","Posted outside the plant gates"],["Tenues à jour en information documentée","Lues une fois à la certification","Détenues par le seul juriste","Affichées hors de l’usine"]),a:0,w:_("Clause 6.1.3.","Clause 6.1.3.")},
{q:_("Management of change covers…","La gestion du changement couvre…"),o:_(["Temporary and permanent changes","Only new buildings","Only permanent changes","Only legal changes"],["Les changements temporaires et permanents","Seulement les nouveaux bâtiments","Seulement les changements permanents","Seulement les changements légaux"]),a:0,w:_("Clause 8.1.3.","Clause 8.1.3.")},
{q:_("Coordination with contractors means…","La coordination avec les sous-traitants signifie…"),o:_(["Sharing hazards both ways","Letting them manage alone","Checking insurance only","Stopping all work"],["Partager les dangers dans les deux sens","Les laisser gérer seuls","Vérifier seulement l’assurance","Arrêter tout travail"]),a:0,w:_("Clause 8.1.4.2.","Clause 8.1.4.2.")},
{q:_("6 lost-time injuries over 820,000 hours is a rate per million hours of about…","6 accidents avec arrêt pour 820 000 heures donnent un taux par million d’heures d’environ…"),o:_(["7.3","0.73","73","4.9"],["7,3","0,73","73","4,9"]),a:0,w:_("6 ÷ 820,000 × 1,000,000.","6 ÷ 820 000 × 1 000 000.")},
{q:_("Internal audit results must be reported to…","Les résultats d’audit interne doivent être communiqués…"),o:_(["Workers and their representatives too","Top management only","The main customer only","Nobody outside the audit team"],["Aussi aux travailleurs et à leurs représentants","À la direction générale seulement","Au client principal seulement","À personne hors de l’équipe d’audit"]),a:0,w:_("Clause 9.2.","Clause 9.2.")},
{q:_("A rise in near-miss reports after a culture change usually shows…","Une hausse des presque-accidents signalés après un changement de culture montre souvent…"),o:_(["More trust","More danger","Bad data","Weaker controls"],["Plus de confiance","Plus de danger","Des données fausses","Des mesures affaiblies"]),a:0,w:_("Reporting rises before harm falls.","Le signalement monte avant que les dommages baissent.")}
);
})();
