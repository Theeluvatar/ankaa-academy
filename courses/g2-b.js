/* GRI track, course 2 extension (Dec 2026): severity scoring, grievance effectiveness, data for GRI 405,
   406, 408, 409 and 414, and a review series on report extracts. Loaded after g2.js. Case: Lumen Devices. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.g2; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("g2m2").lessons.push(
{id:"g2m2l3",min:12,t:_("Scoring severity and choosing salient issues","Coter la gravité et choisir les enjeux saillants"),
 goals:_(["Score an impact on scale, scope and irremediability","Prioritise by severity, then likelihood","Explain the result in the report"],["Coter un impact selon l’ampleur, l’étendue et l’irrémédiabilité","Prioriser par la gravité, puis la probabilité","Expliquer le résultat dans le rapport"]),
 steps:[
 {k:"vis",v:"deck",h:_("Severity comes first","La gravité d’abord"),slides:[
  {l:"icons",h:_("Three dimensions of severity","Trois dimensions de la gravité"),items:[
   {ic:"alert",h:_("Scale","Ampleur"),p:_("How grave the harm is for each person.","La gravité du préjudice pour chaque personne.")},
   {ic:"mega",h:_("Scope","Étendue"),p:_("How many people are or could be affected.","Combien de personnes sont ou pourraient être touchées.")},
   {ic:"x",h:_("Irremediability","Irrémédiabilité"),p:_("How hard it is to restore people to their situation before the harm.","La difficulté à rétablir les personnes dans leur situation antérieure.")}]},
  {l:"bars",h:_("Lumen’s scores (each dimension 1–3, total out of 9)","Les scores de Lumen (chaque dimension de 1 à 3, total sur 9)"),rows:[
   {lab:_("Debt bondage from recruitment fees, Penang","Servitude pour dettes liée aux frais de recrutement, Penang"),v:8,val:_("8","8")},
   {lab:_("Child labour at cobalt mines, upstream","Travail des enfants dans les mines de cobalt, en amont"),v:9,val:_("9","9")},
   {lab:_("Excessive overtime at the assembler","Heures supplémentaires excessives chez l’assembleur"),v:6,val:_("6","6")},
   {lab:_("Data privacy of app users","Protection des données des utilisateurs de l’application"),v:5,val:_("5","5")}]},
  {l:"big",kick:_("A rule from the UN Guiding Principles","Une règle des Principes directeurs de l’ONU"),big:_("When not every risk can be addressed at once, start with the most severe, or those where a delay would make harm irremediable.","Quand tous les risques ne peuvent être traités à la fois, commencer par les plus graves, ou ceux où un retard rendrait le préjudice irrémédiable."),sub:_("Likelihood still matters, but a severe, uncertain risk outranks a mild, certain one.","La probabilité compte, mais un risque grave et incertain passe avant un risque léger et certain.")}]},
 {k:"num",q:_("An audit found 1,240 of the assembler’s 4,000 workers had paid fees. What share of the workforce is affected?","Un audit a établi que 1 240 des 4 000 ouvriers de l’assembleur ont payé des frais. Quelle part de l’effectif est touchée ?"),a:31,tol:0.1,unit:_("%","%"),
  w:_("1,240 ÷ 4,000 = 31%. This drives the scope score.","1 240 ÷ 4 000 = 31 %. C’est ce qui détermine le score d’étendue.")},
 {k:"num",q:_("Excessive overtime: scale 2, scope 3, irremediability 1. What is the total score?","Heures supplémentaires excessives : ampleur 2, étendue 3, irrémédiabilité 1. Quel est le score total ?"),a:6,tol:0,unit:_("/9","/9"),
  w:_("2 + 3 + 1 = 6. Serious and widespread, but largely remediable.","2 + 3 + 1 = 6. Grave et répandu, mais largement réparable.")},
 {k:"mcq",q:_("Data privacy is very likely to cause complaints but scores 5 on severity. Child labour upstream scores 9 but is less certain. Which comes first?","La protection des données suscitera très probablement des plaintes mais obtient 5 en gravité. Le travail des enfants en amont obtient 9 mais est moins certain. Lequel passe en premier ?"),
  o:_(["Child labour, the more severe","Data privacy, the more likely","Both equally, in any order","Neither, until confirmed"],["Le travail des enfants, plus grave","La protection des données, plus probable","Les deux à égalité, dans n’importe quel ordre","Aucun, tant que rien n’est confirmé"]),a:0,
  w:_("Salience puts severity first. Likelihood refines the order among similarly severe risks.","La saillance place la gravité en premier. La probabilité affine l’ordre entre risques de gravité comparable.")}
 ]});

mod("g2m3").lessons.push(
{id:"g2m3l3",min:12,t:_("Is the grievance mechanism effective?","Le mécanisme de réclamation est-il efficace ?"),
 goals:_(["Apply the UN effectiveness criteria for grievance mechanisms","Track indicators that show real use and trust","Report effectiveness under GRI 2-25"],["Appliquer les critères d’efficacité de l’ONU pour les mécanismes de réclamation","Suivre des indicateurs qui montrent l’usage réel et la confiance","Rendre compte de l’efficacité au titre de GRI 2-25"]),
 steps:[
 {k:"vis",v:"deck",h:_("Eight criteria from UN Guiding Principle 31","Huit critères du Principe directeur 31 de l’ONU"),slides:[
  {l:"icons",h:_("A mechanism should be…","Un mécanisme doit être…"),items:[
   {ic:"scale",h:_("Legitimate and equitable","Légitime et équitable"),p:_("Trusted by users; fair access to information and advice.","Digne de confiance ; accès équitable à l’information et aux conseils.")},
   {ic:"globe",h:_("Accessible and predictable","Accessible et prévisible"),p:_("Known to all intended users, with clear steps and timelines.","Connu de tous les usagers visés, avec des étapes et délais clairs.")},
   {ic:"search",h:_("Transparent and rights-compatible","Transparent et compatible avec les droits"),p:_("Users kept informed; outcomes consistent with human rights.","Usagers informés ; issues conformes aux droits humains.")},
   {ic:"mega",h:_("Learning and dialogue","Apprentissage et dialogue"),p:_("Lessons feed prevention; designed and run with the people it serves.","Les enseignements nourrissent la prévention ; conçu et géré avec les personnes concernées.")}]},
  {l:"bars",h:_("Lumen’s worker hotline at the assembler this year","La ligne d’alerte des ouvriers de l’assembleur cette année"),rows:[
   {lab:_("Cases received","Signalements reçus"),v:86,val:_("86","86")},
   {lab:_("Resolved within 60 days","Résolus sous 60 jours"),v:61,val:_("61","61")},
   {lab:_("Filed in Nepali or Bengali","Déposés en népalais ou en bengali"),v:52,val:_("52","52")},
   {lab:_("Reports of retaliation","Signalements de représailles"),v:3,val:_("3","3")}]}]},
 {k:"num",q:_("What share of cases was resolved within 60 days?","Quelle part des signalements a été résolue sous 60 jours ?"),a:70.9,tol:0.1,unit:_("%","%"),
  w:_("61 ÷ 86 = 70.9%.","61 ÷ 86 = 70,9 %.")},
 {k:"mcq",q:_("52 of 86 cases came in workers’ own languages. What does that suggest?","52 des 86 signalements sont arrivés dans la langue des ouvriers. Qu’est-ce que cela suggère ?"),
  o:_(["It is accessible to migrant workers","Workers prefer to use email","Translation is no longer needed","Most of the cases are invalid"],["Le mécanisme est accessible aux migrants","Les ouvriers préfèrent passer par e-mail","La traduction n’est plus nécessaire","La plupart des cas sont non fondés"]),a:0,
  w:_("Accessibility means removing language and literacy barriers. Use in workers’ languages is evidence it works for them.","L’accessibilité suppose de lever les barrières de langue et d’alphabétisation. L’usage dans leurs langues prouve que le mécanisme leur sert.")},
 {k:"sort",q:_("Which criterion does each feature support?","Quel critère chaque caractéristique sert-elle ?"),cats:_(["Accessible","Predictable","Source of continuous learning"],["Accessible","Prévisible","Source d’apprentissage continu"]),
  items:[[_("A free hotline in Nepali, Bengali and Malay","Une ligne gratuite en népalais, bengali et malais"),0],[_("Published steps: reply in 7 days, decision in 60","Étapes publiées : réponse sous 7 jours, décision sous 60"),1],[_("Quarterly analysis of cases feeds the risk assessment","Analyse trimestrielle des cas qui alimente l’évaluation des risques"),2],[_("Posters at the dormitories, not only in the office","Affiches dans les dortoirs, pas seulement au bureau"),0]]}
 ]});

mod("g2m4").lessons.push(
{id:"g2m4l3",min:12,t:_("Discrimination and equal pay: GRI 405 and 406","Discrimination et égalité salariale : GRI 405 et 406"),
 goals:_(["Calculate pay ratios by category","Report incidents of discrimination and their status","Link the data to the salient issues"],["Calculer des ratios de rémunération par catégorie","Déclarer les incidents de discrimination et leur statut","Relier les données aux enjeux saillants"]),
 steps:[
 {k:"vis",v:"deck",h:_("Inside Lumen’s own workforce","Dans l’effectif propre de Lumen"),slides:[
  {l:"bars",h:_("Average monthly basic salary, engineers in Eindhoven","Salaire de base mensuel moyen, ingénieurs à Eindhoven"),rows:[
   {lab:_("Women","Femmes"),v:4180,val:_("€4,180","4 180 €")},
   {lab:_("Men","Hommes"),v:4520,val:_("€4,520","4 520 €")}]},
  {l:"flow",h:_("406-1: each incident is reported with its status","406-1 : chaque incident est déclaré avec son statut"),steps:[
   {h:_("Reviewed","Examiné"),p:_("The incident has been reviewed by the organization.","L’incident a été examiné par l’organisation.")},
   {h:_("Plan in progress","Plan en cours"),p:_("Remediation plans are being implemented.","Des plans de réparation sont en cours de mise en œuvre.")},
   {h:_("Results reviewed","Résultats examinés"),p:_("Plans implemented and results reviewed through management processes.","Plans mis en œuvre et résultats examinés par les processus de gestion.")},
   {h:_("Closed","Clos"),p:_("No longer subject to action.","Ne fait plus l’objet d’actions.")}]}]},
 {k:"num",q:_("What is the women-to-men ratio of basic salary for engineers?","Quel est le ratio femmes / hommes du salaire de base des ingénieurs ?"),a:0.92,tol:0.01,unit:_("","" ),
  w:_("4,180 ÷ 4,520 = 0.92.","4 180 ÷ 4 520 = 0,92.")},
 {k:"num",q:_("Lumen recorded 5 discrimination incidents; 3 have remediation implemented and results reviewed. What share is that?","Lumen a enregistré 5 incidents de discrimination ; 3 ont des mesures mises en œuvre et des résultats examinés. Quelle part cela représente-t-il ?"),a:60,tol:0.1,unit:_("%","%"),
  w:_("3 ÷ 5 = 60%.","3 ÷ 5 = 60 %.")},
 {k:"mcq",q:_("At the assembler, pregnancy tests are required at hiring. Is this relevant to Lumen’s report?","Chez l’assembleur, un test de grossesse est exigé à l’embauche. Est-ce pertinent pour le rapport de Lumen ?"),
  o:_(["Yes: it is a discrimination impact in its chain","No: 406-1 covers employees only","Only if Malaysian law explicitly bans it","Only if a worker files a complaint"],["Oui : c’est une discrimination dans sa chaîne de valeur","Non : 406-1 ne couvre que les salariés","Seulement si la loi malaisienne l’interdit","Seulement si une ouvrière dépose une plainte"]),a:0,
  w:_("Impacts in business relationships belong in due diligence and 3-3 for the topic, even if 406-1 counts incidents in the organization’s own operations.","Les impacts dans les relations d’affaires relèvent de la diligence raisonnable et de 3-3 pour l’enjeu, même si 406-1 compte les incidents dans les activités propres.")}
 ]},
{id:"g2m4l4",min:13,t:_("Forced and child labour data: GRI 408 and 409","Données sur le travail forcé et le travail des enfants : GRI 408 et 409"),
 goals:_(["Identify operations and suppliers at significant risk","Track remediation such as fee repayment","Use smelter data for minerals risk"],["Identifier les activités et fournisseurs à risque significatif","Suivre la réparation comme le remboursement des frais","Utiliser les données des fonderies pour le risque minerais"]),
 steps:[
 {k:"vis",v:"deck",h:_("Risk, measures and progress","Risque, mesures et progrès"),slides:[
  {l:"icons",h:_("What 408-1 and 409-1 ask","Ce que demandent 408-1 et 409-1"),items:[
   {ic:"globe",h:_("Where","Où"),p:_("Operations and suppliers at significant risk, by type of operation and by country or region.","Activités et fournisseurs à risque significatif, par type d’activité et par pays ou région.")},
   {ic:"check",h:_("Measures","Mesures"),p:_("What was done to eliminate forced labour and abolish child labour.","Ce qui a été fait pour éliminer le travail forcé et abolir le travail des enfants.")},
   {ic:"alert",h:_("Types of risk","Types de risque"),p:_("Young workers on hazardous work; debt bondage, retained passports.","Jeunes travailleurs exposés à des travaux dangereux ; servitude pour dettes, passeports confisqués.")}]},
  {l:"bars",h:_("Lumen’s progress this year","Les progrès de Lumen cette année"),rows:[
   {lab:_("Fees to repay ($ thousand)","Frais à rembourser (milliers de $)"),v:4712,val:_("4,712","4 712")},
   {lab:_("Repaid by year end ($ thousand)","Remboursés en fin d’année (milliers de $)"),v:2950,val:_("2,950","2 950")},
   {lab:_("Smelters in Lumen’s supply chain","Fonderies dans la chaîne de Lumen"),v:212,val:_("212","212")},
   {lab:_("Of which conformant with an audit programme","Dont conformes à un programme d’audit"),v:186,val:_("186","186")}]},
  {l:"big",kick:_("Report the gap, not just the effort","Publier l’écart, pas seulement l’effort"),big:_("“We repaid $2.95 million of $4.71 million owed; the rest is due by June” is stronger than “we take forced labour seriously”.","« Nous avons remboursé 2,95 millions de dollars sur 4,71 millions dus ; le solde est dû d’ici juin » est plus solide que « nous prenons le travail forcé au sérieux »."),sub:_("Numbers with a deadline show remedy is real.","Des chiffres avec une échéance montrent que la réparation est réelle.")}]},
 {k:"num",q:_("What share of the $4,712,000 in fees had been repaid by year end?","Quelle part des 4 712 000 $ de frais avait été remboursée en fin d’année ?"),a:62.6,tol:0.1,unit:_("%","%"),
  w:_("2,950,000 ÷ 4,712,000 = 62.6%.","2 950 000 ÷ 4 712 000 = 62,6 %.")},
 {k:"num",q:_("186 of 212 smelters are conformant with an audit programme. What share is that?","186 des 212 fonderies sont conformes à un programme d’audit. Quelle part cela représente-t-il ?"),a:87.7,tol:0.1,unit:_("%","%"),
  w:_("186 ÷ 212 = 87.7%. The 26 others are where Lumen’s leverage efforts go.","186 ÷ 212 = 87,7 %. Les 26 autres sont la cible des efforts de levier de Lumen.")},
 {k:"match",q:_("Match each finding to the disclosure.","Associez chaque constat à son information."),
  pairs:_([["Passports held by the dormitory manager","409-1"],["A 16-year-old on the night shift","408-1"],["Cobalt from artisanal mines with children","408-1"],["Wages withheld until the end of the contract","409-1"]],[["Passeports gardés par le gérant du dortoir","409-1"],["Un jeune de 16 ans en équipe de nuit","408-1"],["Cobalt de mines artisanales où travaillent des enfants","408-1"],["Salaires retenus jusqu’à la fin du contrat","409-1"]])},
 {k:"mcq",q:_("The assembler wants to send the fee-paying migrants home early to end the issue. What is the right response?","L’assembleur veut renvoyer plus tôt les migrants qui ont payé des frais pour clore le sujet. Quelle est la bonne réponse ?"),
  o:_(["Refuse: repay fees and keep jobs safe","Accept, as it ends the risk","Accept, if tickets are paid","Let the agencies decide"],["Refuser : rembourser et protéger les emplois","Accepter, cela met fin au risque","Accepter, si les billets sont payés","Laisser décider les agences"]),a:0,
  w:_("Dismissing victims punishes them twice. Remedy means repayment without retaliation or loss of employment.","Renvoyer les victimes les pénalise deux fois. Réparer signifie rembourser sans représailles ni perte d’emploi.")}
 ]},
{id:"g2m4l5",min:11,t:_("Supplier social assessment: GRI 414","Évaluation sociale des fournisseurs : GRI 414"),
 goals:_(["Calculate screening and assessment rates","Report impacts found, improvements and terminations","Explain responsible disengagement"],["Calculer les taux d’évaluation","Déclarer les impacts constatés, les améliorations et les ruptures","Expliquer un désengagement responsable"]),
 steps:[
 {k:"vis",v:"deck",h:_("From screening to action","De l’évaluation à l’action"),slides:[
  {l:"bars",h:_("Lumen’s suppliers this year","Les fournisseurs de Lumen cette année"),rows:[
   {lab:_("New suppliers","Nouveaux fournisseurs"),v:18,val:_("18","18")},
   {lab:_("New suppliers screened on social criteria","Nouveaux fournisseurs évalués sur critères sociaux"),v:18,val:_("18","18")},
   {lab:_("Suppliers assessed for impacts","Fournisseurs évalués sur les impacts"),v:64,val:_("64","64")},
   {lab:_("With significant negative impacts","Avec impacts négatifs significatifs"),v:9,val:_("9","9")},
   {lab:_("Improvements agreed","Améliorations convenues"),v:7,val:_("7","7")},
   {lab:_("Relationship terminated","Relation rompue"),v:1,val:_("1","1")}]},
  {l:"big",kick:_("Responsible disengagement","Désengagement responsable"),big:_("If Lumen leaves a supplier, it should plan the exit to limit harm to workers: notice, payment of wages owed, help with transition.","Si Lumen quitte un fournisseur, elle doit planifier la sortie pour limiter les préjudices aux travailleurs : préavis, paiement des salaires dus, aide à la transition."),sub:_("414-2 reports terminations and why.","414-2 publie les ruptures et leurs raisons.")}]},
 {k:"num",q:_("Of the 9 suppliers with significant impacts, 7 agreed improvements. What percentage goes in 414-2?","Sur les 9 fournisseurs avec impacts significatifs, 7 ont accepté des améliorations. Quel pourcentage figure en 414-2 ?"),a:77.8,tol:0.1,unit:_("%","%"),
  w:_("7 ÷ 9 = 77.8%.","7 ÷ 9 = 77,8 %.")},
 {k:"num",q:_("What percentage of those 9 suppliers saw the relationship terminated?","Quel pourcentage de ces 9 fournisseurs a vu la relation rompue ?"),a:11.1,tol:0.1,unit:_("%","%"),
  w:_("1 ÷ 9 = 11.1%.","1 ÷ 9 = 11,1 %.")},
 {k:"mcq",q:_("All 18 new suppliers were screened, giving 100% in 414-1. Does that show the supply chain is clean?","Les 18 nouveaux fournisseurs ont été évalués, soit 100 % en 414-1. Cela prouve-t-il que la chaîne est saine ?"),
  o:_(["No: screening shows process, not outcomes","Yes: 100% means no risk","Yes, if audits were announced","No, the target is 50%"],["Non : cela montre un processus, pas des résultats","Oui : 100 % signifie aucun risque","Oui, si les audits étaient annoncés à l’avance","Non, la cible réglementaire est de 50 %"]),a:0,
  w:_("414-1 measures coverage of screening. 414-2 and the 3-3 tracking show what was actually found and fixed.","414-1 mesure la couverture de l’évaluation. 414-2 et le suivi en 3-3 montrent ce qui a réellement été trouvé et corrigé.")}
 ]});

mod("g2m5").lessons.push(
{id:"g2m5l2",min:14,t:_("Review series: human rights extracts","Série de relecture : extraits sur les droits humains"),
 goals:_(["Judge human rights disclosures against GRI and the UN Guiding Principles","Spot claims without evidence","Propose corrections"],["Juger des informations sur les droits humains selon GRI et les Principes directeurs","Repérer les affirmations sans preuve","Proposer des corrections"]),
 steps:[
 {k:"vis",v:"deck",h:_("What assurers and NGOs check","Ce que vérifient assureurs et ONG"),slides:[
  {l:"flow",h:_("The test for each paragraph","Le test pour chaque paragraphe"),steps:[
   {h:_("Specific","Précis"),p:_("Who, where, how many.","Qui, où, combien.")},
   {h:_("Evidenced","Étayé"),p:_("Audits, cases, payments, dates.","Audits, signalements, paiements, dates.")},
   {h:_("Balanced","Équilibré"),p:_("Failures as visible as successes.","Échecs aussi visibles que réussites.")},
   {h:_("Linked to remedy","Relié à la réparation"),p:_("What changed for the people affected.","Ce qui a changé pour les personnes touchées.")}]}]},
 {k:"spot",q:_("Extract 1, policy and due diligence. Tap the weak statements.","Extrait 1, politique et diligence. Touchez les phrases faibles.") ,
  sents:_(["Our human rights policy, approved by the board in March, references the UN Guiding Principles and the ILO core conventions.","We have zero tolerance for forced labour, so none exists in our supply chain.","Debt bondage and child labour in mineral supply chains were assessed as our most severe risks.","We work with suppliers on many initiatives."],["Notre politique droits humains, approuvée par le conseil en mars, se réfère aux Principes directeurs de l’ONU et aux conventions fondamentales de l’OIT.","Nous avons une tolérance zéro pour le travail forcé, il n’en existe donc pas dans notre chaîne.","La servitude pour dettes et le travail des enfants dans les chaînes de minerais ont été jugés nos risques les plus graves.","Nous travaillons avec les fournisseurs sur de nombreuses initiatives."]),a:[1,3],
  w:_("A zero-tolerance policy does not prove absence, and the NGO findings contradict it. Vague claims without what, where and results add nothing.","Une politique de tolérance zéro ne prouve pas l’absence, et les constats de l’ONG la contredisent. Les affirmations vagues sans quoi, où et résultats n’apportent rien.")},
 {k:"spot",q:_("Extract 2, remedy. Tap what an assurer would challenge.","Extrait 2, réparation. Touchez ce qu’un assureur contesterait.") ,
  sents:_(["1,240 workers were identified as having paid recruitment fees averaging $3,800.","By year end, $2.95 million of $4.71 million had been repaid; the balance is due by June.","All affected workers are satisfied with the outcome.","An independent organization verified the repayment list against payroll."],["1 240 ouvriers ont été identifiés comme ayant payé des frais de recrutement de 3 800 $ en moyenne.","En fin d’année, 2,95 millions de dollars sur 4,71 millions avaient été remboursés ; le solde est dû d’ici juin.","Tous les ouvriers concernés sont satisfaits du résultat.","Une organisation indépendante a vérifié la liste des remboursements par rapport à la paie."]),a:[2],
  w:_("A claim about all workers’ satisfaction needs evidence, such as an independent survey. The others are specific and verifiable.","Une affirmation sur la satisfaction de tous les ouvriers exige une preuve, comme une enquête indépendante. Les autres sont précises et vérifiables.")},
 {k:"mcq",q:_("The draft puts the fee repayment in a sidebar titled “Our commitment to workers”, without the 31% figure. What principle is at risk?","Le projet place le remboursement dans un encadré intitulé « Notre engagement envers les travailleurs », sans le chiffre de 31 %. Quel principe est menacé ?"),
  o:_(["Balance","Timeliness","Comparability","Clarity"],["L’équilibre","La ponctualité","La comparabilité","La clarté"]),a:0,
  w:_("Presenting a severe impact as a commitment story, without its scale, tilts the picture. Balance requires negative aspects to be reported fairly.","Présenter un impact grave comme un récit d’engagement, sans son ampleur, fausse l’image. L’équilibre exige une présentation loyale des aspects négatifs.")}
 ]});

/* ---------- Exam additions ---------- */
const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).g2; if(X) X.push(
{q:_("The three dimensions of severity are…","Les trois dimensions de la gravité sont…"),o:_(["Scale, scope, irremediability","Cost, time, reputation","Likelihood, impact, cost","Size, sector, country"],["Ampleur, étendue, irrémédiabilité","Coût, délai, réputation","Probabilité, impact, coût","Taille, secteur, pays"]),a:0,w:_("UN Guiding Principle 14.","Principe directeur 14.")},
{q:_("Salient issues are prioritised first by…","Les enjeux saillants sont d’abord priorisés par…"),o:_(["Severity","Likelihood","Media attention","Cost"],["La gravité","La probabilité","L’attention médiatique","Le coût"]),a:0,w:_("Then likelihood.","Puis la probabilité.")},
{q:_("Which is an effectiveness criterion for grievance mechanisms?","Lequel est un critère d’efficacité d’un mécanisme de réclamation ?"),o:_(["Accessible","Profitable","Confidential to the CEO","Run by the buyer"],["Accessible","Rentable","Confidentiel au dirigeant","Géré par l’acheteur"]),a:0,w:_("UN Guiding Principle 31.","Principe directeur 31.")},
{q:_("406-1 reports discrimination incidents with…","406-1 déclare les incidents de discrimination avec…"),o:_(["Their status and actions","Names of those involved","Only the total cost","Nothing else"],["Leur statut et les actions","Le nom des personnes","Seulement le coût total","Rien d’autre"]),a:0,w:_("Reviewed, plan in progress, results reviewed, closed.","Examiné, plan en cours, résultats examinés, clos.")},
{q:_("408-1 and 409-1 report operations and suppliers…","408-1 et 409-1 déclarent les activités et fournisseurs…"),o:_(["At significant risk","With confirmed cases only","In the EU only","With audits overdue"],["À risque significatif","Avec cas avérés seulement","Dans l’UE seulement","Aux audits en retard"]),a:0,w:_("By type and country.","Par type et pays.")},
{q:_("Under the employer pays principle, recruitment fees are paid by…","Selon le principe employeur-payeur, les frais de recrutement sont payés par…"),o:_(["The employer","The worker","The government","The agent"],["L’employeur","Le travailleur","L’État","L’agent"]),a:0,w:_("Workers never pay for a job.","Les travailleurs ne paient jamais pour un emploi.")},
{q:_("414-1 measures…","414-1 mesure…"),o:_(["New suppliers screened on social criteria","Suppliers terminated this year","Negative impacts found in audits","Wages paid by suppliers"],["Les nouveaux fournisseurs évalués sur critères sociaux","Les fournisseurs écartés dans l’année","Les impacts négatifs constatés en audit","Les salaires versés par les fournisseurs"]),a:0,w:_("A percentage.","Un pourcentage.")},
{q:_("Responsible disengagement means…","Le désengagement responsable signifie…"),o:_(["Planning an exit to limit harm to workers","Leaving without any notice","Never leaving any supplier","Leaving at the very first finding"],["Planifier la sortie pour limiter le tort aux ouvriers","Partir sans aucun préavis aux ouvriers","Ne jamais quitter aucun fournisseur","Partir dès le tout premier constat d’audit"]),a:0,w:_("Last resort, planned.","Dernier recours, planifié.")},
{q:_("“Zero tolerance, so none exists” fails because…","« Tolérance zéro, donc il n’y en a pas » échoue car…"),o:_(["A policy does not prove absence","Zero tolerance is banned","It is too short","GRI forbids policies"],["Une politique ne prouve pas l’absence","La tolérance zéro est interdite","C’est trop court","GRI interdit les politiques"]),a:0,w:_("Evidence is needed.","Il faut des preuves.")},
{q:_("Sending fee-paying migrants home to close the issue is…","Renvoyer les migrants qui ont payé des frais pour clore le sujet est…"),o:_(["Not remedy","Good remedy","Required by GRI","Neutral"],["Pas une réparation","Une bonne réparation","Exigé par GRI","Neutre"]),a:0,w:_("It punishes victims.","Cela pénalise les victimes.")}
);
})();
