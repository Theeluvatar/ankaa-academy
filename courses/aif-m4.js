/* AI Fundamentals for Professionals (aif), modules 4 and 5: verifying output; confidentiality and data protection. Dec 2026.
   Legal points checked 19 Dec 2026, see courses/aif.js. GDPR articles cited by number only; texts paraphrased. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIF_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIF_M=window.AIF_M||[];

M[3]={id:"aifm4",t:_("Verifying output","Vérifier les résultats"),
lessons:[
{id:"aifm4l1",min:9,t:_("Why models make things up","Pourquoi les modèles inventent"),
 goals:_(["Name what models invent most often","Spot warning signs in an AI draft","Explain why confident wording is no evidence"],["Nommer ce que les modèles inventent le plus souvent","Repérer les signaux d’alerte dans un brouillon IA","Expliquer pourquoi l’assurance du ton ne prouve rien"]),
 steps:[
 {k:"vis",v:"deck",h:_("A study that does not exist","Une étude qui n’existe pas"),
  slides:[
  {l:"dialog",scene:_("Drafting the board memo","La note au conseil"),lines:[
   say(P.INES,"The draft says a 2025 study found 38% of food firms cut water use with AI. Can we quote it?","Le brouillon cite une étude de 2025 : 38 % des industriels de l’agroalimentaire auraient réduit leur eau grâce à l’IA. On peut citer ?"),
   say(P.SALMA,"I searched. No study with that title exists.","J’ai cherché. Aucune étude de ce titre n’existe."),
   you("Then neither the study nor the number goes in.","Alors ni l’étude ni le chiffre n’y entrent.")]},
  {l:"icons",h:_("What models invent most often","Ce que les modèles inventent le plus"),items:[
   {ic:"doc",h:_("Sources","Sources"),p:_("Titles, authors, links and article numbers that look real.","Titres, auteurs, liens et numéros d’article crédibles.")},
   {ic:"chart",h:_("Figures","Chiffres"),p:_("Round or oddly precise numbers with no origin.","Chiffres ronds ou curieusement précis, sans origine.")},
   {ic:"clock",h:_("Outdated rules","Règles périmées"),p:_("A regulation as it stood before recent changes.","Une réglementation telle qu’avant ses dernières modifications.")}]},
  {l:"big",kick:_("Why it happens","Pourquoi cela arrive"),big:_("When the model lacks a fact, the most likely continuation is still a sentence shaped like a fact. Nothing in the process says “I don’t know” unless you ask for it.","Quand un fait manque, la suite la plus probable reste une phrase qui a la forme d’un fait. Rien dans le processus ne dit « je ne sais pas » si vous ne le demandez pas."),sub:_("Confidence is a property of fluent text, not evidence of truth.","L’assurance est une propriété du texte fluide, pas une preuve de vérité.")},
  {l:"compare",h:_("Warning signs and reassuring signs","Signaux d’alerte et signaux rassurants"),
   left:{h:_("Warning signs","Signaux d’alerte"),items:_(["A source you cannot open","A figure with no stated origin","A rule with no date"],["Une source impossible à ouvrir","Un chiffre sans origine","Une règle sans date"])},
   right:{h:_("Reassuring signs","Signaux rassurants"),items:_(["A link that opens on the quoted passage","A figure you can recompute","A date and an official source"],["Un lien qui ouvre sur le passage cité","Un chiffre que l’on peut recalculer","Une date et une source officielle"])}}]},
 {k:"spot",q:_("Tap the sentences in this AI draft that must be checked before use.","Touchez les phrases de ce brouillon IA à vérifier avant usage."),
  sents:_(["Kenitra used 268,000 m³ of water in 2025, according to the site meters.","A 2025 industry study found 38% of food firms cut water use with AI.","The EU adopted its water resilience strategy in June 2025.","Drip irrigation usually uses less water than flood irrigation.","Regulation (EU) 2026/412 requires food plants to report water per tonne."],["Kénitra a consommé 268 000 m³ d’eau en 2025, selon les compteurs du site.","Une étude sectorielle de 2025 indique que 38 % des industriels ont réduit leur eau grâce à l’IA.","L’UE a adopté sa stratégie de résilience hydrique en juin 2025.","Le goutte-à-goutte consomme en général moins d’eau que l’irrigation par submersion.","Le règlement (UE) 2026/412 impose aux usines agroalimentaires de déclarer l’eau par tonne."]),a:[1,2,4],
  w:_("An unnamed study with a precise figure, a dated policy and a regulation number all need their source opened; the regulation number may well be invented. The meter figure comes from Orvella’s own data, and the irrigation point is stable general knowledge.","Une étude sans auteur avec un chiffre précis, une politique datée et un numéro de règlement exigent tous d’ouvrir la source ; le numéro de règlement peut très bien être inventé. Le chiffre des compteurs vient des données d’Orvella, et le point sur l’irrigation est une connaissance générale stable.")},
 {k:"mcq",q:_("Why does a model state an invented study with full confidence?","Pourquoi un modèle cite-t-il une étude inventée avec une totale assurance ?"),
  o:_(["Fluent wording comes from prediction, not certainty","It was trained to mislead its users","It found the study on a paywalled site","The study existed but was later withdrawn"],["Le ton assuré vient de la prédiction, pas d’une certitude","Il a été entraîné à tromper ses utilisateurs","Il a trouvé l’étude sur un site payant","L’étude existait mais a été retirée"]),a:0,
  w:_("The model has no inner sense of being sure. It writes the most likely sentence, and a confident citation is a very likely sentence.","Le modèle n’a pas de sentiment intérieur de certitude. Il écrit la phrase la plus probable, et une citation assurée est une phrase très probable.")}
 ]},
{id:"aifm4l2",min:10,t:_("Checking facts and figures","Vérifier faits et chiffres"),
 goals:_(["Trace a claim to its primary source","Recompute a figure and check its scope","Go past summaries to the official text"],["Remonter une affirmation à sa source primaire","Recalculer un chiffre et vérifier son périmètre","Dépasser les résumés pour aller au texte officiel"]),
 steps:[
 {k:"vis",v:"deck",h:_("A 91% rise that was not one","Une hausse de 91 % qui n’en était pas une"),
  slides:[
  {l:"flow",h:_("Tracing a claim","Remonter une affirmation"),steps:[
   {h:_("Locate","Localiser"),p:_("The exact sentence or table in the source.","La phrase ou le tableau exact dans la source.")},
   {h:_("Compare","Comparer"),p:_("Same figure, unit, year and scope?","Même chiffre, unité, année et périmètre ?")},
   {h:_("Recompute","Recalculer"),p:_("Rebuild totals and percentages yourself.","Refaites totaux et pourcentages vous-même.")},
   {h:_("Record","Consigner"),p:_("Source, page and date checked.","Source, page et date du contrôle.")}]},
  {l:"dialog",scene:_("Karim checks the summary","Karim vérifie la synthèse"),lines:[
   say(P.KARIM,"The summary says energy cost jumped 91%, to €2.31m.","La synthèse dit que le coût de l’énergie a bondi de 91 %, à 2,31 M€."),
   you("Recompute it, then check both years cover the same sites.","Recalculez, puis vérifiez que les deux années couvrent les mêmes sites."),
   say(P.KARIM,"The 2024 figure is Kenitra only. Both plants: plus 13.8%.","Le chiffre 2024 ne couvre que Kénitra. Les deux usines : plus 13,8 %.")]},
  {l:"bars",h:_("Same label, different scope","Même intitulé, périmètre différent"),rows:[
   {lab:_("Energy cost 2024, Kenitra only","Énergie 2024, Kénitra seul"),val:_("€1.21m","1,21 M€"),v:1.21},
   {lab:_("Energy cost 2024, both plants","Énergie 2024, deux usines"),val:_("€2.03m","2,03 M€"),v:2.03},
   {lab:_("Energy cost 2025, both plants","Énergie 2025, deux usines"),val:_("€2.31m","2,31 M€"),v:2.31}],
   note:_("Year, unit and scope must match before any comparison.","Année, unité et périmètre doivent concorder avant toute comparaison.")},
  {l:"big",kick:_("Summaries of summaries","Les résumés de résumés"),big:_("An article or a blog quoting a regulation is not the regulation. Open the official text, or the regulator’s own page, before repeating a threshold or a date.","Un article ou un blog qui cite une réglementation n’est pas la réglementation. Ouvrez le texte officiel, ou la page du régulateur, avant de reprendre un seuil ou une date."),sub:_("Thresholds change; secondary pages are often not updated.","Les seuils changent ; les pages secondaires ne sont souvent pas mises à jour.")}]},
 {k:"num",q:_("Both plants spent €2.03m on energy in 2024 and €2.31m in 2025. What is the real increase, in percent?","Les deux usines ont dépensé 2,03 M€ d’énergie en 2024 et 2,31 M€ en 2025. Quelle est la hausse réelle, en pourcentage ?"),a:13.8,tol:0.2,unit:_("%","%"),
  h:_("(2.31 − 2.03) ÷ 2.03 × 100","(2,31 − 2,03) ÷ 2,03 × 100"),
  w:_("0.28 ÷ 2.03 = 13.8%. The 91% came from comparing one plant in 2024 with two plants in 2025: right arithmetic, wrong scope.","0,28 ÷ 2,03 = 13,8 %. Les 91 % venaient d’une comparaison entre une usine en 2024 et deux en 2025 : bon calcul, mauvais périmètre.")},
 {k:"multi",q:_("Before quoting a figure from an AI answer, what must match the source?","Avant de reprendre un chiffre d’une réponse IA, qu’est-ce qui doit concorder avec la source ?"),
  o:_(["The year","The scope: sites, entities","The unit","The wording of the sentence"],["L’année","Le périmètre : sites, entités","L’unité","La formulation de la phrase"]),a:[0,1,2],
  w:_("Year, scope and unit decide what a number means. The sentence can be reworded freely as long as those three hold.","Année, périmètre et unité donnent son sens au chiffre. La phrase peut être reformulée librement tant que ces trois éléments tiennent.")},
 {k:"mcq",q:_("The assistant cites an ESG blog for a CSRD threshold. What should Salma do?","L’assistant cite un blog ESG pour un seuil CSRD. Que doit faire Salma ?"),
  o:_(["Check the threshold in the official text","Accept it: the blog is well known","Ask the assistant whether the blog is reliable","Quote it with the blog named as the source"],["Vérifier le seuil dans le texte officiel","L’accepter : le blog est connu","Demander à l’assistant si le blog est fiable","Le citer en nommant le blog comme source"]),a:0,
  w:_("CSRD thresholds were changed in 2025 and 2026; a blog may predate the change. Asking the model to judge its own source adds another prediction, not a check.","Les seuils CSRD ont changé en 2025 et 2026 ; un blog peut dater d’avant. Demander au modèle de juger sa propre source ajoute une prédiction, pas un contrôle.")}
 ]},
{id:"aifm4l3",min:10,t:_("A review routine","Une routine de relecture"),
 goals:_(["Match the depth of review to the risk","Apply a review routine in the right order","Know when not to use AI at all"],["Proportionner la relecture au risque","Appliquer une routine de relecture dans le bon ordre","Savoir quand ne pas utiliser l’IA du tout"]),
 steps:[
 {k:"vis",v:"deck",h:_("How much checking is enough","Combien de vérification suffit"),
  slides:[
  {l:"icons",h:_("Three levels of review","Trois niveaux de relecture"),items:[
   {ic:"eye",h:_("Light","Légère"),p:_("Own notes and first drafts: read once, check names and numbers.","Notes perso et premiers jets : une lecture, noms et chiffres.")},
   {ic:"search",h:_("Standard","Normale"),p:_("Anything leaving the team: trace every figure and source.","Tout ce qui sort de l’équipe : chaque chiffre et source.")},
   {ic:"alert",h:_("Full","Complète"),p:_("Published, legal or about people: second reader, sign-off.","Publié, juridique ou sur des personnes : second relecteur, validation.")}]},
  {l:"dialog",scene:_("Who answers for it","Qui en répond"),lines:[
   say(P.JULIEN,"If the assistant wrote the works council summary, is it still my document?","Si l’assistant a écrit la synthèse pour le CSE, est-ce encore mon document ?"),
   you("Yes. You sign it, so you answer for every line, whoever drafted it.","Oui. Vous la signez, donc vous répondez de chaque ligne, quel qu’en soit le rédacteur.")]},
  {l:"flow",h:_("The standard routine","La routine normale"),steps:[
   {h:_("Read as the recipient","Lire comme le destinataire"),p:_("Is it clear, complete, fair?","Est-ce clair, complet, juste ?")},
   {h:_("Trace","Tracer"),p:_("Each figure and source opened.","Chaque chiffre et source ouverts.")},
   {h:_("Test the limits","Tester les limites"),p:_("Promises, names, personal data.","Promesses, noms, données personnelles.")},
   {h:_("Sign and record","Signer et consigner"),p:_("Who checked what, and when.","Qui a vérifié quoi, et quand.")}]},
  {l:"big",kick:_("When not to use AI","Quand ne pas utiliser l’IA"),big:_("Not when nobody can check the output, not when the decision is about a person, and not when the data must stay in its system.","Pas quand personne ne peut vérifier le résultat, pas quand la décision porte sur une personne, et pas quand les données doivent rester dans leur système."),sub:_("Speed is no argument when the cost of an error falls on someone else.","La vitesse n’est pas un argument quand le coût d’une erreur retombe sur quelqu’un d’autre.")}]},
 {k:"sort",q:_("Which level of review does each document need?","Quel niveau de relecture pour chaque document ?"),cats:_(["Light","Standard","Full"],["Légère","Normale","Complète"]),
  items:[[_("Karim’s own preparation notes","Les notes de préparation de Karim"),0],[_("The monthly energy note to plant managers","La note énergie mensuelle aux directeurs d’usine"),1],[_("The water figure in the annual report","Le chiffre eau du rapport annuel"),2],[_("A draft agenda for a team meeting","Un projet d’ordre du jour d’équipe"),0],[_("The summary sent to the works council","La synthèse envoyée au CSE"),2],[_("An email asking suppliers for data","Un courriel demandant des données aux fournisseurs"),1]],
  w:_("Review grows with who reads it and what depends on it. Published figures and documents for an employee body get a second reader; internal notes do not.","La relecture croît avec le lecteur et l’enjeu. Les chiffres publiés et les documents pour une instance du personnel ont un second relecteur ; les notes internes, non.")},
 {k:"mcq",q:_("Julien’s AI-drafted summary misquotes an employee. Who is accountable?","La synthèse rédigée par IA de Julien déforme les propos d’un salarié. Qui en répond ?"),
  o:_(["Julien, who signed and sent it","The company that provides the AI tool","The AI adoption lead who chose the tool","Nobody: AI errors are no one’s fault"],["Julien, qui l’a signée et envoyée","L’entreprise qui fournit l’outil d’IA","Le responsable IA qui a choisi l’outil","Personne : une erreur d’IA n’est la faute de personne"]),a:0,
  w:_("The tool drafts; the person who sends the document owns it. That is why the routine ends with a signature and a record.","L’outil rédige ; la personne qui envoie le document en répond. C’est pourquoi la routine finit par une signature et une trace.")},
 {k:"multi",q:_("When should Orvella not use AI at all?","Quand Orvella ne doit-elle pas utiliser l’IA du tout ?"),
  o:_(["Deciding which employee gets a bonus","When nobody can check the output","When contract data must stay in its system","Drafting a first version of a public report"],["Décider quel salarié reçoit une prime","Quand personne ne peut vérifier le résultat","Quand des données contractuelles doivent rester dans leur système","Rédiger une première version d’un rapport public"]),a:[0,1,2],
  w:_("A decision about a person, an output nobody can verify and data that must not leave its system are hard stops. A first draft of a public report is fine, with full review before publication.","Une décision sur une personne, un résultat invérifiable et des données qui ne doivent pas sortir sont des arrêts nets. Un premier jet de rapport public convient, avec relecture complète avant publication.")}
 ]}
],
quiz:[
 {q:_("Which AI output most needs its source opened?","Quel résultat d’IA exige le plus d’ouvrir la source ?"),o:_(["A regulation number with a threshold","A reworded internal paragraph","A list of meeting topics you gave","A translation of your own email"],["Un numéro de règlement avec un seuil","Un paragraphe interne reformulé","Une liste de sujets que vous avez fournie","La traduction de votre propre courriel"]),a:0,w:_("Specific legal claims are often invented or outdated.","Les affirmations juridiques précises sont souvent inventées ou périmées.")},
 {q:_("Right arithmetic but different sites in each year is an error of…","Bon calcul mais sites différents selon l’année : c’est une erreur de…"),o:_(["Scope","Unit","Rounding","Tone"],["Périmètre","Unité","Arrondi","Ton"]),a:0,w:_("Compare like with like.","Comparer ce qui est comparable.")},
 {q:_("Who owns a document drafted with AI?","Qui répond d’un document rédigé avec l’IA ?"),o:_(["The person who signs and sends it","The AI provider","The IT department","Whoever wrote the prompt template"],["La personne qui le signe et l’envoie","Le fournisseur d’IA","Le service informatique","L’auteur du modèle de requête"]),a:0,w:_("Accountability does not move to the tool.","La responsabilité ne passe pas à l’outil.")},
 {q:_("A first internal draft of meeting notes needs…","Un premier jet interne de compte rendu demande…"),o:_(["A light review","A second reviewer","Legal sign-off","No review at all"],["Une relecture légère","Un second relecteur","Une validation juridique","Aucune relecture"]),a:0,w:_("Proportionate to the risk.","Proportionnée au risque.")},
 {q:_("Asking the assistant whether its own source is reliable is…","Demander à l’assistant si sa propre source est fiable, c’est…"),o:_(["Another prediction, not a check","A sufficient verification","Required by the EU AI Act","The fastest form of audit"],["Une prédiction de plus, pas un contrôle","Une vérification suffisante","Exigé par le règlement européen sur l’IA","La forme d’audit la plus rapide"]),a:0,w:_("Open the source yourself.","Ouvrez la source vous-même.")}
]};

M[4]={id:"aifm5",t:_("Confidentiality and data protection","Confidentialité et protection des données"),
lessons:[
{id:"aifm5l1",min:9,t:_("Classify before you paste","Classer avant de coller"),
 goals:_(["Sort information into four classes","Apply the right rule to each class","Reduce data before using AI"],["Classer l’information en quatre catégories","Appliquer la bonne règle à chaque catégorie","Réduire les données avant d’utiliser l’IA"]),
 steps:[
 {k:"vis",v:"deck",h:_("What may go into the tool","Ce qui peut entrer dans l’outil"),
  slides:[
  {l:"dialog",scene:_("Mehdi’s incident report","Le rapport d’incident de Mehdi"),lines:[
   say(P.MEHDI,"Last week a supplier contract, prices included, went into a personal chatbot.","La semaine dernière, un contrat fournisseur, prix compris, est passé dans un chatbot personnel."),
   say(P.SALMA,"It was only to find the ESG clauses.","C’était juste pour trouver les clauses ESG."),
   you("The purpose was fine. The tool was wrong for that class of data.","L’objectif était bon. L’outil ne convenait pas à cette catégorie de données.")]},
  {l:"compare",neutral:true,h:_("Four classes, four rules","Quatre catégories, quatre règles"),
   left:{h:_("Public and internal","Publiques et internes"),items:_(["Public: any approved tool","Internal: the company tool only","E.g. published reports, procedures"],["Publiques : tout outil autorisé","Internes : l’outil de l’entreprise","Ex. rapports publiés, procédures"])},
   right:{h:_("Confidential and personal","Confidentielles et personnelles"),items:_(["Confidential: company tool, owner’s approval","Personal: reduce first, legal basis","E.g. contract prices, pay, health"],["Confidentielles : outil d’entreprise, accord du propriétaire","Personnelles : réduire, base légale","Ex. prix contractuels, salaires, santé"])}},
  {l:"icons",h:_("Reduce before you paste","Réduire avant de coller"),items:[
   {ic:"x",h:_("Remove","Retirer"),p:_("Names, IDs and details the task does not need.","Noms, identifiants et détails inutiles à la tâche.")},
   {ic:"tag",h:_("Replace","Remplacer"),p:_("Real names with roles or codes: Supplier A.","Les noms par des rôles ou codes : Fournisseur A.")},
   {ic:"chart",h:_("Aggregate","Agréger"),p:_("Totals and ranges instead of individual rows.","Totaux et fourchettes plutôt que lignes individuelles.")}]},
  {l:"big",kick:_("Anonymised or pseudonymised","Anonymisé ou pseudonymisé"),big:_("Codes you can reverse are pseudonymisation: under the GDPR the data is still personal. Data is anonymous only if no one can be identified any more.","Des codes réversibles, c’est de la pseudonymisation : au sens du RGPD, la donnée reste personnelle. Elle n’est anonyme que si plus personne n’est identifiable."),sub:_("Small groups give people away: “the only woman on the night shift” is not anonymous.","Les petits groupes trahissent les personnes : « la seule femme de l’équipe de nuit » n’est pas anonyme.")}]},
 {k:"sort",q:_("Which class does each item belong to?","À quelle catégorie appartient chaque élément ?"),cats:_(["Public","Internal","Confidential","Personal"],["Publique","Interne","Confidentielle","Personnelle"]),
  items:[[_("Orvella’s published 2025 sustainability report","Le rapport de durabilité 2025 publié d’Orvella"),0],[_("The cleaning procedure for line 3","La procédure de nettoyage de la ligne 3"),1],[_("Prices in the packaging supplier contract","Les prix du contrat fournisseur d’emballages"),2],[_("Survey answers with employee IDs","Réponses d’enquête avec identifiants salariés"),3],[_("Unpublished half-year results","Les résultats semestriels non publiés"),2],[_("The list of staff on sick leave","La liste des salariés en arrêt maladie"),3]],
  w:_("Anything that identifies an employee is personal, whatever else it is. Prices and unpublished results are confidential; procedures are internal; the published report is public.","Tout ce qui identifie un salarié est personnel, quoi que ce soit d’autre. Prix et résultats non publiés sont confidentiels ; les procédures sont internes ; le rapport publié est public.")},
 {k:"mcq",q:_("Julien replaced names with employee numbers he can look up. Is the data anonymous?","Julien a remplacé les noms par des matricules qu’il peut retrouver. Les données sont-elles anonymes ?"),
  o:_(["No: it is pseudonymised and still personal","Yes: no names appear in the file any more","Yes, provided the file stays in France","Only if fewer than 50 people are included"],["Non : elles sont pseudonymisées, donc personnelles","Oui : aucun nom n’apparaît plus","Oui, si le fichier reste en France","Seulement s’il concerne moins de 50 personnes"]),a:0,
  w:_("As long as someone can link the number back to a person, the GDPR treats the data as personal. Location and group size do not change that.","Tant qu’on peut relier le matricule à une personne, le RGPD traite la donnée comme personnelle. Le lieu et la taille du groupe n’y changent rien.")},
 {k:"multi",q:_("Which steps reduce the supplier contract before asking for its ESG clauses?","Quelles étapes réduisent le contrat fournisseur avant de demander ses clauses ESG ?"),
  o:_(["Remove the prices and bank details","Replace the supplier’s name with “Supplier A”","Keep only the clauses section","Translate it into English first"],["Retirer les prix et coordonnées bancaires","Remplacer le nom par « Fournisseur A »","Ne garder que la partie clauses","Le traduire d’abord en anglais"]),a:[0,1,2],
  w:_("Removing, replacing and cutting to the relevant section reduce what leaves the company. Translation changes the language, not the sensitivity.","Retirer, remplacer et ne garder que la partie utile réduisent ce qui sort de l’entreprise. La traduction change la langue, pas la sensibilité.")}
 ]},
{id:"aifm5l2",min:11,t:_("Data protection rules and AI","Protection des données et IA"),
 goals:_(["Apply the GDPR principles that matter first","Know what Morocco’s Law 09-08 and Canadian law require","Recognise when an AI use needs the data protection officer"],["Appliquer les principes du RGPD qui comptent d’abord","Savoir ce qu’exigent la loi marocaine 09-08 et le droit canadien","Reconnaître quand un usage de l’IA exige le délégué à la protection des données"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two years of absence records","Deux ans d’absences"),
  slides:[
  {l:"dialog",scene:_("A request from HR","Une demande des RH"),lines:[
   say(P.JULIEN,"Can I upload two years of absence records and ask for patterns by team?","Puis-je charger deux ans d’absences et demander des tendances par équipe ?"),
   you("Not yet. Absences can reveal health data. We need the purpose, a legal basis and the data protection officer’s view first.","Pas encore. Les absences peuvent révéler des données de santé. Il faut d’abord la finalité, une base légale et l’avis du délégué à la protection des données.")]},
  {l:"icons",h:_("GDPR points that apply first","Les points du RGPD qui s’appliquent d’abord"),items:[
   {ic:"target",h:_("Purpose and minimisation","Finalité et minimisation"),p:_("Only the data the stated purpose needs (Art. 5).","Seulement les données utiles à la finalité (art. 5).")},
   {ic:"scale",h:_("Lawful basis","Base légale"),p:_("An Article 6 basis; health data also an Article 9 condition.","Une base de l’article 6 ; pour la santé, une condition de l’article 9.")},
   {ic:"bank",h:_("Provider and transfers","Prestataire et transferts"),p:_("A processor contract (Art. 28); safeguards outside the EU.","Contrat de sous-traitance (art. 28) ; garanties hors UE.")}]},
  {l:"compare",neutral:true,h:_("Morocco and Canada","Maroc et Canada"),
   left:{h:_("Morocco: Law 09-08","Maroc : loi 09-08"),items:_(["Supervised by the CNDP","Processing declared or authorised first","Reform discussed, not enacted"],["Contrôlée par la CNDP","Traitement déclaré ou autorisé avant","Réforme discutée, non adoptée"])},
   right:{h:_("Canada: PIPEDA","Canada : LPRPDE"),items:_(["Consent and reasonable purposes","Accountable for data sent to providers","Bill C-36 tabled in June 2026 to replace it"],["Consentement et fins raisonnables","Responsable des données confiées","Projet C-36 déposé en juin 2026"])}},
  {l:"big",kick:_("Decisions about people","Les décisions sur les personnes"),big:_("Under Article 22 of the GDPR, people have the right not to be subject to a decision based solely on automated processing that significantly affects them, save narrow exceptions with safeguards.","Selon l’article 22 du RGPD, une personne a le droit de ne pas faire l’objet d’une décision fondée exclusivement sur un traitement automatisé qui l’affecte sensiblement, sauf exceptions encadrées."),sub:_("Ranking candidates or flagging “absence risk” by AI alone falls squarely here.","Classer des candidats ou signaler un « risque d’absence » par la seule IA tombe en plein dedans.")}]},
 {k:"mcq",q:_("Why can’t Julien simply upload the absence records?","Pourquoi Julien ne peut-il pas simplement charger les absences ?"),
  o:_(["They can reveal health data, which needs extra conditions","Absence data is public information in France","The file is too large for any context window","Absence records may be kept for one month only"],["Elles peuvent révéler des données de santé, très encadrées","Les absences sont des informations publiques en France","Le fichier dépasse toute fenêtre de contexte","Les absences ne se conservent qu’un mois"]),a:0,
  w:_("Health data is a special category under Article 9: it needs a specific condition on top of a lawful basis, and usually an impact assessment. Size and retention are not the issue here.","Les données de santé sont une catégorie particulière (article 9) : il faut une condition spécifique en plus de la base légale, et souvent une analyse d’impact. Ni la taille ni la conservation ne sont le sujet.")},
 {k:"sort",q:_("Fine as planned, or the data protection officer first?","Possible tel quel, ou d’abord le délégué à la protection des données ?"),cats:_(["Fine as planned","Data protection officer first"],["Possible tel quel","D’abord le délégué"]),
  items:[[_("Summarising a competitor’s public report","Résumer le rapport public d’un concurrent"),0],[_("Analysing absences by named employee","Analyser les absences par salarié nommé"),1],[_("Rewriting an internal procedure","Réécrire une procédure interne"),0],[_("Screening job applications with AI","Trier des candidatures avec l’IA"),1],[_("Translating anonymised survey comments","Traduire des commentaires anonymisés"),0]],
  w:_("Personal data about employees or candidates, and decisions about them, need the data protection officer before anything starts. Public, internal and truly anonymised material does not.","Les données personnelles de salariés ou de candidats, et les décisions qui les concernent, passent d’abord par le délégué. Le contenu public, interne ou vraiment anonymisé, non.")},
 {k:"multi",q:_("Under Law 09-08, what must Orvella do before a new processing of Kenitra employees’ data?","Selon la loi 09-08, que doit faire Orvella avant un nouveau traitement des données des salariés de Kénitra ?"),
  o:_(["Declare it to the CNDP or obtain its authorisation","Inform the employees concerned","Secure the data appropriately","Register the tool with the EU AI Office"],["Le déclarer à la CNDP ou obtenir son autorisation","Informer les salariés concernés","Sécuriser les données de façon appropriée","Enregistrer l’outil auprès du Bureau européen de l’IA"]),a:[0,1,2],
  w:_("Prior declaration or authorisation, informing the people concerned and security are core duties of Law 09-08. The EU AI Office has no role in Moroccan data protection.","Déclaration ou autorisation préalable, information des personnes et sécurité sont des obligations centrales de la loi 09-08. Le Bureau européen de l’IA n’a aucun rôle dans la protection des données au Maroc.")}
 ]},
{id:"aifm5l3",min:9,t:_("Your duty of AI literacy","Votre devoir de maîtrise de l’IA"),
 goals:_(["Explain the EU AI literacy duty as amended in 2026","Show what counts as a reasonable measure","Write a one-page personal rulebook"],["Expliquer l’obligation européenne de maîtrise de l’IA telle que modifiée en 2026","Montrer ce qui compte comme mesure raisonnable","Rédiger une règle personnelle d’une page"]),
 steps:[
 {k:"vis",v:"deck",h:_("What Orvella owes its staff","Ce qu’Orvella doit à ses salariés"),
  slides:[
  {l:"big",kick:_("Article 4 of the EU AI Act","L’article 4 du règlement européen sur l’IA"),big:_("Companies that provide or deploy AI systems must take measures to support the AI literacy of the staff who use them. Since the 2026 Digital Omnibus, no set level is required.","Les entreprises qui fournissent ou déploient des systèmes d’IA doivent prendre des mesures pour favoriser la maîtrise de l’IA de leurs utilisateurs. Depuis l’Omnibus numérique de 2026, aucun niveau n’est imposé."),sub:_("Orvella deploys AI in Lyon, so the duty applies to its EU operations.","Orvella déploie l’IA à Lyon : l’obligation s’applique à ses activités dans l’UE.")},
  {l:"timeline",h:_("How the duty changed","Comment l’obligation a évolué"),ev:[
   {d:_("Feb 2025","Févr. 2025"),t:_("Article 4 applies: a “sufficient level” of AI literacy.","L’article 4 s’applique : un « niveau suffisant » de maîtrise.")},
   {d:_("Jul 2026","Juil. 2026"),t:_("Digital Omnibus in force: supporting measures, no set level.","Omnibus numérique en vigueur : mesures d’appui, sans niveau fixé.")},
   {d:_("Aug 2026","Août 2026"),t:_("National authorities begin supervising it.","Les autorités nationales commencent à la contrôler.")}]},
  {l:"dialog",scene:_("Inès asks the question","Inès pose la question"),lines:[
   say(P.INES,"Is this course enough to comply?","Ce cours suffit-il pour être en règle ?"),
   you("It is a measure we can show: who trained, on what, and when. The duty is to act and keep the record, not to certify each person.","C’est une mesure que l’on peut montrer : qui a été formé, sur quoi, et quand. L’obligation est d’agir et d’en garder la trace, pas de certifier chacun.")]},
  {l:"icons",h:_("Your one-page rulebook","Votre règle d’une page"),items:[
   {ic:"check",h:_("What I use it for","Pour quoi je l’utilise"),p:_("Drafting, summarising, structuring, in the company tool.","Rédiger, résumer, structurer, dans l’outil de l’entreprise.")},
   {ic:"x",h:_("What I never paste","Ce que je ne colle jamais"),p:_("Personal, confidential or third-party data without approval.","Données personnelles, confidentielles ou de tiers sans accord.")},
   {ic:"eye",h:_("How I check","Comment je vérifie"),p:_("Sources opened, figures recomputed; I sign what I send.","Sources ouvertes, chiffres recalculés ; je signe ce que j’envoie.")}]}]},
 {k:"mcq",q:_("Since the 2026 Digital Omnibus, what does Article 4 require of Orvella?","Depuis l’Omnibus numérique de 2026, qu’exige l’article 4 d’Orvella ?"),
  o:_(["Measures supporting staff AI literacy","A certified literacy level for each employee","Nothing: Article 4 was repealed","An AI officer registered with a regulator"],["Des mesures favorisant la maîtrise de l’IA","Un niveau certifié pour chaque salarié","Rien : l’article 4 a été abrogé","Un responsable IA enregistré auprès d’un régulateur"]),a:0,
  w:_("The duty remains, but as an obligation to take supporting measures, without a mandated level. It was never a certification requirement and it was not repealed.","L’obligation demeure, sous forme de mesures d’appui, sans niveau imposé. Ce n’a jamais été une exigence de certification, et elle n’a pas été abrogée.")},
 {k:"order",q:_("Put these events in date order.","Remettez ces événements dans l’ordre chronologique."),
  items:_(["Article 4 starts to apply","The Commission proposes the Digital Omnibus","The Digital Omnibus enters into force","National supervision of Article 4 begins"],["L’article 4 commence à s’appliquer","La Commission propose l’Omnibus numérique","L’Omnibus numérique entre en vigueur","Le contrôle national de l’article 4 commence"]),
  w:_("February 2025, November 2025, mid-July 2026, 2 August 2026.","Février 2025, novembre 2025, mi-juillet 2026, 2 août 2026.")},
 {k:"multi",q:_("What belongs in Orvella’s record of AI literacy measures?","Que doit contenir le registre des mesures de maîtrise de l’IA d’Orvella ?"),
  o:_(["Who completed which training, and when","The one-page rule and its updates","Role-specific guidance for HR and finance","A public ranking of employees’ test scores"],["Qui a suivi quelle formation, et quand","La règle d’une page et ses mises à jour","Des consignes par métier pour RH et finance","Un classement public des scores des salariés"]),a:[0,1,2],
  w:_("Training records, the rule and role-specific guidance show the measures taken. Ranking individuals publicly adds nothing to compliance and raises its own data protection issue.","Registres de formation, règle et consignes par métier montrent les mesures prises. Classer publiquement les personnes n’apporte rien à la conformité et pose son propre problème de protection des données.")}
 ]}
],
quiz:[
 {q:_("Data with names replaced by reversible codes is…","Des données dont les noms sont remplacés par des codes réversibles sont…"),o:_(["Pseudonymised, still personal","Anonymous, so outside the GDPR","Public once the codes are set","Exempt if kept internal"],["Pseudonymisées, donc personnelles","Anonymes, donc hors du RGPD","Publiques une fois codées","Exemptées si gardées en interne"]),a:0,w:_("Reversible means identifiable.","Réversible signifie identifiable.")},
 {q:_("Health data under the GDPR needs…","Les données de santé, au sens du RGPD, exigent…"),o:_(["An Article 9 condition as well","Only the employee’s verbal agreement","Nothing more than other data","A Moroccan authorisation"],["Une condition de l’article 9 en plus","Le seul accord oral du salarié","Rien de plus que les autres données","Une autorisation marocaine"]),a:0,w:_("A special category.","Une catégorie particulière.")},
 {q:_("Which authority supervises Law 09-08?","Quelle autorité contrôle la loi 09-08 ?"),o:_(["The CNDP","The EU AI Office","The CNIL","The Bank of Morocco"],["La CNDP","Le Bureau européen de l’IA","La CNIL","Bank Al-Maghrib"]),a:0,w:_("Morocco’s data protection authority.","L’autorité marocaine de protection des données.")},
 {q:_("Rejecting candidates by AI alone, with no human review, raises an issue under…","Écarter des candidats par la seule IA, sans revue humaine, pose problème au regard de…"),o:_(["Article 22 of the GDPR","Article 4 of the AI Act","Law 05-20 on cybersecurity","No rule at all"],["L’article 22 du RGPD","L’article 4 du règlement IA","La loi 05-20 sur la cybersécurité","Aucune règle"]),a:0,w:_("Solely automated decisions.","Décisions exclusivement automatisées.")},
 {q:_("After the Digital Omnibus, the AI literacy duty…","Après l’Omnibus numérique, l’obligation de maîtrise de l’IA…"),o:_(["Remains, without a set level","Was repealed","Requires certification","Applies only to providers"],["Demeure, sans niveau imposé","A été abrogée","Exige une certification","Ne vise que les fournisseurs"]),a:0,w:_("Providers and deployers take supporting measures.","Fournisseurs et déployeurs prennent des mesures d’appui.")}
]};
})();
