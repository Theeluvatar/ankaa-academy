/* AI for ESG and Sustainability Work (aie), modules 1 and 2. Dec 2026. Rebuilt AI track, course 2 (Brahim: "Approved! Do all remaining courses", 19 Dec 2026).
   Sources: see courses/aie.js. Case company and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIE_P=window.AIE_P||{
 LEILA:{name:_("Leïla Haddad","Leïla Haddad"),role:_("Head of sustainability","Directrice développement durable"),c:"#2E8B6E"},
 THOMAS:{name:_("Thomas Girard","Thomas Girard"),role:_("ESG data analyst","Analyste données ESG"),c:"#3F6FB5"},
 YOUSSEF:{name:_("Youssef Amrani","Youssef Amrani"),role:_("Procurement lead","Responsable achats"),c:"#B86B3C"},
 CLAIRE:{name:_("Claire Dumont","Claire Dumont"),role:_("Communications director","Directrice de la communication"),c:"#A8576A"},
 NADIA:{name:_("Nadia Berrada","Nadia Berrada"),role:_("Internal audit manager","Responsable audit interne"),c:"#7A5BA8"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIE_M=window.AIE_M||[];

M[0]={id:"aiem1",t:_("Regulatory watch and research","Veille réglementaire et recherche"),
lessons:[
{id:"aiem1l1",min:10,t:_("Watching for regulatory change","Surveiller les évolutions réglementaires"),
 goals:_(["Set up a watch on the rules that apply to a group","Make every alert link to the official text","Sort changes by what they require and when"],["Mettre en place une veille sur les règles applicables à un groupe","Faire pointer chaque alerte vers le texte officiel","Trier les changements selon ce qu’ils exigent et quand"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three countries, three regimes","Trois pays, trois régimes"),
  c:_("Norvia Building Materials is a listed cement and aggregates group with 6,400 staff and plants in Morocco, France and Canada. It reports under the ESRS in France, follows Canada’s voluntary sustainability standards and publishes the ESG report required of Moroccan issuers. You are its new ESG reporting lead.","Norvia Building Materials est un groupe coté de ciment et granulats, 6 400 salariés, avec des usines au Maroc, en France et au Canada. Il publie selon les ESRS en France, suit les normes canadiennes volontaires et publie le rapport ESG exigé des émetteurs marocains. Vous êtes son nouveau responsable du reporting ESG."),
  slides:[
  {l:"dialog",scene:_("Monday at Norvia Building Materials","Lundi chez Norvia Building Materials"),lines:[
   say(P.LEILA,"A chatbot told me the ESRS cut 80% of datapoints and apply next year. Is that right?","Un chatbot m’a dit que les ESRS ont supprimé 80 % des points de données et s’appliquent l’an prochain. C’est juste ?"),
   you("Half right. Let us read the Commission’s own page before we plan anything on it.","À moitié. Lisons la page de la Commission avant de planifier quoi que ce soit.")]},
  {l:"compare",neutral:true,h:_("What applies to Norvia, December 2026","Ce qui s’applique à Norvia, décembre 2026"),
   left:{h:_("France: revised ESRS","France : ESRS révisées"),items:_(["Adopted 3 July 2026, in the Official Journal 21 September","Mandatory for financial years from 2027, optional for 2026","Over 60% fewer mandatory datapoints"],["Adoptées le 3 juillet 2026, au Journal officiel le 21 septembre","Obligatoires dès l’exercice 2027, facultatives en 2026","Plus de 60 % de points obligatoires en moins"])},
   right:{h:_("Canada and Morocco","Canada et Maroc"),items:_(["Canada: CSDS 1 and 2 voluntary; the securities rule paused since April 2025","Morocco: annual ESG report under AMMC circular 03/19"],["Canada : CSDS 1 et 2 volontaires ; règle boursière suspendue depuis avril 2025","Maroc : rapport ESG annuel selon la circulaire AMMC 03/19"])}},
  {l:"flow",h:_("A watch that holds up","Une veille qui tient"),steps:[
   {h:_("Sources","Sources"),p:_("Regulators’ and standard setters’ own pages.","Les pages des régulateurs et normalisateurs.")},
   {h:_("Collect","Collecter"),p:_("AI summarises each new item weekly.","L’IA résume chaque nouveauté chaque semaine.")},
   {h:_("Link","Relier"),p:_("Every summary links the official text.","Chaque résumé renvoie au texte officiel.")},
   {h:_("Decide","Décider"),p:_("A person rates impact and deadline.","Une personne évalue impact et échéance.")}]},
  {l:"big",kick:_("Why the chatbot was half right","Pourquoi le chatbot avait à moitié raison"),big:_("It blended two true figures and one wrong date. A summary without a link cannot be checked, so it should never reach a plan.","Il a mélangé deux chiffres vrais et une date fausse. Un résumé sans lien est invérifiable : il ne doit jamais entrer dans un plan."),sub:_("The Commission states over 60% fewer mandatory and over 70% fewer total datapoints.","La Commission annonce plus de 60 % de points obligatoires en moins et plus de 70 % au total.")}]},
 {k:"sort",q:_("Which sources should feed Norvia’s regulatory watch?","Quelles sources doivent alimenter la veille réglementaire de Norvia ?"),cats:_(["Primary source","Secondary: only as a pointer"],["Source primaire","Secondaire : seulement comme piste"]),
  items:[[_("The European Commission’s news page on the ESRS","La page d’actualité de la Commission sur les ESRS"),0],[_("A consultancy blog summarising the ESRS","Le blog d’un cabinet résumant les ESRS"),1],[_("The AMMC’s circulars and guides","Les circulaires et guides de l’AMMC"),0],[_("A chatbot’s answer about deadlines","La réponse d’un chatbot sur les échéances"),1],[_("The Canadian Securities Administrators’ notices","Les avis des Autorités canadiennes en valeurs mobilières"),0]],
  w:_("Regulators and standard setters are primary sources. Blogs and AI answers can point you to a change, but the date or threshold you act on comes from the official text.","Régulateurs et normalisateurs sont des sources primaires. Blogs et réponses d’IA peuvent signaler un changement, mais la date ou le seuil sur lesquels on agit viennent du texte officiel.")},
 {k:"mcq",q:_("When must Norvia’s French entity apply the revised ESRS?","Quand l’entité française de Norvia doit-elle appliquer les ESRS révisées ?"),
  o:_(["For financial years from 2027, optional for 2026","From 2026, with no option to wait","From 2028, after a two-year delay","Never: they are voluntary standards"],["Dès l’exercice 2027, facultatif en 2026","Dès 2026, sans possibilité d’attendre","Dès 2028, après deux ans de report","Jamais : ce sont des normes volontaires"]),a:0,
  w:_("The revised ESRS apply to financial years beginning on or after 1 January 2027, and companies may choose to use them for 2026. The voluntary standard is a separate one, for smaller companies.","Les ESRS révisées s’appliquent aux exercices ouverts à compter du 1er janvier 2027, avec option pour 2026. La norme volontaire est une autre norme, pour les plus petites entreprises.")}
 ]},
{id:"aiem1l2",min:10,t:_("Reading a standard with AI","Lire une norme avec l’IA"),
 goals:_(["Extract the requirements of a standard with paragraph references","Spot a requirement the AI invented","Keep the reading tied to the official version"],["Extraire les exigences d’une norme avec leurs paragraphes","Repérer une exigence inventée par l’IA","Rester lié à la version officielle"]),
 steps:[
 {k:"vis",v:"deck",h:_("IFRS S2 for the Canadian plant","IFRS S2 pour l’usine canadienne"),
  slides:[
  {l:"big",kick:_("The method","La méthode"),big:_("Attach the official text, ask for each requirement as one line with its paragraph number, and ask for “not found” rather than a guess.","Joignez le texte officiel, demandez chaque exigence sur une ligne avec son numéro de paragraphe, et « introuvable » plutôt qu’une supposition."),sub:_("A requirement without a paragraph reference is not usable.","Une exigence sans référence de paragraphe est inutilisable.")},
  {l:"dialog",scene:_("Thomas reads CSDS 2","Thomas lit la CSDS 2"),lines:[
   say(P.THOMAS,"CSDS 2 mirrors IFRS S2. The AI listed 14 requirements, one of them a carbon price per tonne we must disclose.","La CSDS 2 reprend IFRS S2. L’IA a listé 14 exigences, dont un prix du carbone par tonne à publier."),
   you("Find that paragraph. If it is not in the text, the line goes.","Retrouvez ce paragraphe. S’il n’est pas dans le texte, la ligne saute.")]},
  {l:"icons",h:_("Where IFRS S2 asks for what","Où IFRS S2 demande quoi"),items:[
   {ic:"target",h:_("Strategy","Stratégie"),p:_("Risks, opportunities, transition plan, resilience.","Risques, opportunités, plan de transition, résilience.")},
   {ic:"alert",h:_("Risk management","Gestion des risques"),p:_("How climate risks are found, assessed and managed.","Comment les risques climat sont identifiés et gérés.")},
   {ic:"chart",h:_("Metrics and targets","Indicateurs et cibles"),p:_("Scope 1, 2 and 3 emissions, cross-industry metrics, targets.","Scopes 1, 2 et 3, indicateurs transversaux, cibles.")}]},
  {l:"compare",h:_("A usable extraction","Une extraction exploitable"),
   left:{h:_("Unusable","Inexploitable"),items:_(["“Disclose climate risks”","No paragraph number","Paraphrase that adds a duty"],["« Publier les risques climat »","Aucun numéro de paragraphe","Une reformulation qui ajoute une obligation"])},
   right:{h:_("Usable","Exploitable"),items:_(["One requirement per line","Paragraph number and quoted words","“Not found” when absent"],["Une exigence par ligne","Paragraphe et mots cités","« Introuvable » si absent"])}}]},
 {k:"spot",q:_("Here are five lines of the AI’s extraction. Tap the one that IFRS S2 does not actually require.","Voici cinq lignes de l’extraction de l’IA. Touchez celle qu’IFRS S2 n’exige pas réellement."),
  sents:_(["Disclose gross Scope 1, 2 and 3 greenhouse gas emissions.","Describe the climate resilience of the strategy, using scenario analysis.","Disclose the company’s internal carbon price per tonne, if it uses one.","Publish a carbon price of at least $65 a tonne for all decisions.","Describe the processes used to identify climate-related risks."],["Publier les émissions brutes de scopes 1, 2 et 3.","Décrire la résilience climatique de la stratégie, par analyse de scénarios.","Publier le prix interne du carbone par tonne, s’il en utilise un.","Appliquer un prix du carbone d’au moins 65 $ la tonne à toutes les décisions.","Décrire les processus d’identification des risques climat."]),a:[3],
  w:_("IFRS S2 asks how an internal carbon price is used, if there is one; it never sets a minimum price. A precise figure like $65 is the kind of detail a model adds when it blends sources.","IFRS S2 demande comment un prix interne du carbone est utilisé, s’il existe ; elle ne fixe jamais de prix minimum. Un chiffre précis comme 65 $ est le genre de détail qu’un modèle ajoute en mélangeant des sources.")},
 {k:"mcq",q:_("What makes an extracted requirement usable?","Qu’est-ce qui rend une exigence extraite exploitable ?"),
  o:_(["One line, a paragraph number and the quoted words","A short paraphrase in plain language","A confidence score given by the model","A summary of what peers disclose"],["Une ligne, un paragraphe et les mots cités","Une courte reformulation en langage simple","Un score de confiance donné par le modèle","Un résumé de ce que publient les pairs"]),a:0,
  w:_("The paragraph and the quoted words let anyone check the requirement in seconds. A paraphrase can quietly change a duty; a model’s confidence score is another prediction.","Le paragraphe et les mots cités permettent de vérifier en quelques secondes. Une reformulation peut changer une obligation sans bruit ; le score de confiance du modèle est une prédiction de plus.")}
 ]},
{id:"aiem1l3",min:9,t:_("Building a requirements register","Construire un registre des exigences"),
 goals:_(["Turn extracted requirements into a register","Give each line an owner, a data point and a status","Keep the register in step with new versions"],["Transformer les exigences extraites en registre","Donner à chaque ligne un responsable, une donnée et un statut","Tenir le registre à jour des nouvelles versions"]),
 steps:[
 {k:"vis",v:"deck",h:_("From 14 lines to a working register","De 14 lignes à un registre vivant"),
  slides:[
  {l:"icons",h:_("Columns that make it work","Les colonnes qui le font vivre"),items:[
   {ic:"doc",h:_("Requirement and reference","Exigence et référence"),p:_("Quoted words, standard, paragraph, version date.","Mots cités, norme, paragraphe, date de version.")},
   {ic:"target",h:_("Owner and data","Responsable et donnée"),p:_("Who answers, from which system.","Qui répond, à partir de quel système.")},
   {ic:"check",h:_("Status","Statut"),p:_("Available, partial, missing, not material.","Disponible, partiel, manquant, non matériel.")}]},
  {l:"dialog",scene:_("The register review","La revue du registre"),lines:[
   say(P.NADIA,"Who decided that water withdrawal is not material for Settat?","Qui a décidé que les prélèvements d’eau ne sont pas matériels à Settat ?"),
   you("Nobody yet. The AI filled that column. It goes back to “to assess”.","Personne encore. L’IA a rempli cette colonne. Elle repasse à « à évaluer ».")]},
  {l:"big",kick:_("What AI may fill, and what it may not","Ce que l’IA peut remplir, et ce qu’elle ne peut pas"),big:_("AI can draft the requirement, the reference and a suggested data source. Materiality, ownership and status are decisions people make and sign.","L’IA peut rédiger l’exigence, la référence et une source de données suggérée. Matérialité, responsable et statut sont des décisions humaines, signées."),sub:_("Mark every AI-filled cell until someone confirms it.","Marquez chaque cellule remplie par l’IA jusqu’à confirmation.")},
  {l:"flow",h:_("Keeping it current","Le tenir à jour"),steps:[
   {h:_("New version","Nouvelle version"),p:_("The watch flags a changed standard.","La veille signale une norme modifiée.")},
   {h:_("Compare","Comparer"),p:_("AI lists added, removed and changed lines.","L’IA liste ajouts, retraits et modifications.")},
   {h:_("Check","Vérifier"),p:_("Each change against the new text.","Chaque changement dans le nouveau texte.")},
   {h:_("Update","Mettre à jour"),p:_("Owners confirm; the version date changes.","Les responsables confirment ; la date change.")}]}]},
 {k:"sort",q:_("Who may fill each column of the register?","Qui peut remplir chaque colonne du registre ?"),cats:_(["AI may draft it","A person must decide it"],["L’IA peut la rédiger","Une personne doit décider"]),
  items:[[_("The quoted requirement","L’exigence citée"),0],[_("Whether the topic is material","La matérialité du sujet"),1],[_("A suggested source system","Un système source suggéré"),0],[_("The owner who answers for it","Le responsable qui en répond"),1],[_("The paragraph reference","La référence du paragraphe"),0],[_("The status sent to the audit committee","Le statut transmis au comité d’audit"),1]],
  w:_("Text that can be checked against a source may be drafted by AI. Judgements and accountability belong to named people.","Le texte vérifiable dans une source peut être rédigé par l’IA. Les jugements et la responsabilité reviennent à des personnes nommées.")},
 {k:"order",q:_("A standard changes. Put the update steps in order.","Une norme change. Remettez les étapes de mise à jour dans l’ordre."),
  items:_(["The watch flags the new version","AI lists added, removed and changed requirements","Each change is checked in the new text","Owners confirm and the version date is updated"],["La veille signale la nouvelle version","L’IA liste les exigences ajoutées, retirées et modifiées","Chaque changement est vérifié dans le nouveau texte","Les responsables confirment et la date de version change"]),
  w:_("AI speeds up the comparison; the check against the text and the owners’ confirmation keep the register reliable.","L’IA accélère la comparaison ; la vérification dans le texte et la confirmation des responsables gardent le registre fiable.")}
 ]}
],
quiz:[
 {q:_("Which is a primary source for Morocco’s ESG reporting duty?","Quelle est une source primaire pour l’obligation de reporting ESG au Maroc ?"),o:_(["The AMMC circular","A consultancy summary","A chatbot answer","A peer’s ESG report"],["La circulaire de l’AMMC","Un résumé de cabinet","Une réponse de chatbot","Le rapport ESG d’un pair"]),a:0,w:_("The regulator’s own text.","Le texte du régulateur lui-même.")},
 {q:_("Canada’s CSDS 1 and 2 are, as of December 2026,…","Les CSDS 1 et 2 canadiennes sont, en décembre 2026,…"),o:_(["Voluntary for listed companies","Mandatory for every company","Withdrawn by the standard setter","Replaced by the European ESRS"],["Volontaires pour les sociétés cotées","Obligatoires pour toutes les sociétés","Retirées par leur normalisateur","Remplacées par les ESRS européennes"]),a:0,w:_("The securities rule has been paused since April 2025.","La règle boursière est suspendue depuis avril 2025.")},
 {q:_("An extracted requirement with no paragraph number should be…","Une exigence extraite sans numéro de paragraphe doit être…"),o:_(["Traced to the text or removed","Kept if it sounds plausible","Rated by the model’s confidence","Moved to the appendix"],["Retrouvée dans le texte ou supprimée","Gardée si elle paraît plausible","Notée selon la confiance du modèle","Reléguée en annexe"]),a:0,w:_("No reference, no requirement.","Pas de référence, pas d’exigence.")},
 {q:_("Who decides that a topic is not material?","Qui décide qu’un sujet n’est pas matériel ?"),o:_(["The people accountable, on evidence","The AI that drafted the register","The software vendor","Whoever edits the file last"],["Les responsables, sur preuves","L’IA qui a rédigé le registre","L’éditeur du logiciel","Le dernier à modifier le fichier"]),a:0,w:_("A judgement, signed by people.","Un jugement, signé par des personnes.")},
 {q:_("The revised ESRS reduce mandatory datapoints by…","Les ESRS révisées réduisent les points de données obligatoires de…"),o:_(["Over 60%","About 10%","Exactly 80%","Nothing: they add datapoints"],["Plus de 60 %","Environ 10 %","Exactement 80 %","Rien : elles en ajoutent"]),a:0,w:_("And over 70% of all datapoints.","Et plus de 70 % de l’ensemble.")}
]};

M[1]={id:"aiem2",t:_("ESG data: collection and quality","Données ESG : collecte et qualité"),
lessons:[
{id:"aiem2l1",min:9,t:_("Supplier data requests","Les demandes de données fournisseurs"),
 goals:_(["Draft a supplier request that gets usable answers","Adapt it to languages and supplier sizes","Avoid asking for data you will not use"],["Rédiger une demande fournisseur qui obtient des réponses utiles","L’adapter aux langues et aux tailles de fournisseurs","Éviter de demander des données inutiles"]),
 steps:[
 {k:"vis",v:"deck",h:_("212 suppliers, 31 answers","212 fournisseurs, 31 réponses"),
  slides:[
  {l:"dialog",scene:_("Last year’s questionnaire","Le questionnaire de l’an dernier"),lines:[
   say(P.YOUSSEF,"We sent 212 suppliers a 60-question form. Thirty-one answered, half of them wrongly.","On a envoyé un formulaire de 60 questions à 212 fournisseurs. Trente et un ont répondu, la moitié de travers."),
   you("This year: only what feeds a disclosure, in their language, with an example answer.","Cette année : seulement ce qui nourrit une publication, dans leur langue, avec un exemple de réponse.")]},
  {l:"flow",h:_("Drafting the request with AI","Rédiger la demande avec l’IA"),steps:[
   {h:_("Start from the register","Partir du registre"),p:_("Keep only data points you will report.","Ne garder que les données publiées.")},
   {h:_("Draft","Rédiger"),p:_("Plain questions, units fixed, an example each.","Questions simples, unités fixées, un exemple chacune.")},
   {h:_("Adapt","Adapter"),p:_("French, Arabic, English; short form for small firms.","Français, arabe, anglais ; version courte pour les petits.")},
   {h:_("Test","Tester"),p:_("Three friendly suppliers answer first.","Trois fournisseurs proches répondent d’abord.")}]},
  {l:"compare",h:_("A question that fails, a question that works","Une question qui échoue, une qui marche"),
   left:{h:_("Fails","Échoue"),items:_(["“What is your carbon footprint?”","No unit, no period, no scope"],["« Quelle est votre empreinte carbone ? »","Ni unité, ni période, ni périmètre"])},
   right:{h:_("Works","Marche"),items:_(["“Electricity bought for the site supplying Norvia in 2026, in kWh”","Example: 1,240,000 kWh, from 12 bills"],["« Électricité achetée en 2026 par le site qui livre Norvia, en kWh »","Exemple : 1 240 000 kWh, sur 12 factures"])}},
  {l:"big",kick:_("Translation is not adaptation","Traduire n’est pas adapter"),big:_("A model translates well, but a question must also fit how a small quarry operator keeps records: bills, not meters.","Un modèle traduit bien, mais une question doit aussi coller à la façon dont un petit exploitant de carrière tient ses comptes : des factures, pas des compteurs."),sub:_("Have a native speaker in procurement read each version before it goes out.","Faites relire chaque version par un locuteur natif aux achats avant envoi.")}]},
 {k:"multi",q:_("Which choices will raise the response rate?","Quels choix augmenteront le taux de réponse ?"),
  o:_(["Only questions that feed a disclosure","A worked example for each question","A short form for small suppliers","Adding every topic a rating agency asks about"],["Seulement les questions utiles à une publication","Un exemple rédigé pour chaque question","Une version courte pour les petits fournisseurs","Ajouter tous les sujets des agences de notation"]),a:[0,1,2],
  w:_("Fewer, clearer, worked questions get answers. Piling on every possible topic is what produced 31 replies last year.","Moins de questions, plus claires et illustrées, obtiennent des réponses. Empiler tous les sujets a produit 31 réponses l’an dernier.")},
 {k:"mcq",q:_("Which question will give Norvia usable data?","Quelle question donnera à Norvia des données exploitables ?"),
  o:_(["Diesel bought in 2026 for Norvia deliveries, in litres","What is your company’s carbon footprint?","Are you committed to sustainability?","Please describe your environmental policy"],["Gazole acheté en 2026 pour les livraisons Norvia, en litres","Quelle est l’empreinte carbone de votre entreprise ?","Êtes-vous engagé en faveur du développement durable ?","Décrivez votre politique environnementale"]),a:0,
  w:_("A quantity, a unit, a period and a scope. The others invite text that cannot be added up or checked.","Une quantité, une unité, une période et un périmètre. Les autres appellent du texte impossible à additionner ou à vérifier.")}
 ]},
{id:"aiem2l2",min:10,t:_("Extracting data from bills and PDFs","Extraire des données de factures et PDF"),
 goals:_(["Extract figures from bills, scans and reports","Trace each value to its page","Catch misreads before they enter the dataset"],["Extraire des chiffres de factures, scans et rapports","Rattacher chaque valeur à sa page","Attraper les erreurs de lecture avant le jeu de données"]),
 steps:[
 {k:"vis",v:"deck",h:_("1,900 fuel and power bills","1 900 factures de combustible et d’électricité"),
  slides:[
  {l:"icons",h:_("Three kinds of document","Trois sortes de documents"),items:[
   {ic:"doc",h:_("Digital bills","Factures numériques"),p:_("Text inside the PDF: reliable extraction.","Texte dans le PDF : extraction fiable.")},
   {ic:"eye",h:_("Scans and photos","Scans et photos"),p:_("Read by a multimodal model: misreads likely.","Lus par un modèle multimodal : erreurs probables.")},
   {ic:"chart",h:_("Supplier reports","Rapports fournisseurs"),p:_("Figures in tables, often with other scopes mixed in.","Chiffres en tableaux, souvent avec d’autres périmètres.")}]},
  {l:"dialog",scene:_("A kiln fuel bill from Settat","Une facture de combustible du four de Settat"),lines:[
   say(P.THOMAS,"The scan reads 18,400 tonnes of petcoke. The plant manager says 1,840.","Le scan lit 18 400 tonnes de coke de pétrole. Le directeur d’usine dit 1 840."),
   you("A decimal misread. Check it against the delivery notes, and send every scan above the usual range to a person.","Une virgule mal lue. Vérifiez sur les bons de livraison, et envoyez à une personne tout scan hors de la plage habituelle.")]},
  {l:"bars",h:_("Settat petcoke, last four months","Coke de pétrole à Settat, quatre derniers mois"),rows:[
   {lab:_("August","Août"),val:_("1,790 t","1 790 t"),v:1790},
   {lab:_("September","Septembre"),val:_("1,860 t","1 860 t"),v:1860},
   {lab:_("October","Octobre"),val:_("1,810 t","1 810 t"),v:1810},
   {lab:_("November, as read","Novembre, tel que lu"),val:_("18,400 t","18 400 t"),v:18400}],
   note:_("A tenfold jump is a reading error until proven otherwise.","Un saut d’un facteur dix est une erreur de lecture jusqu’à preuve du contraire.")},
  {l:"big",kick:_("Every value keeps its trail","Chaque valeur garde sa trace"),big:_("For each figure, keep the file name, the page and the words as printed. An auditor will pick a figure and ask you to show it on the bill.","Pour chaque chiffre, gardez le nom du fichier, la page et les mots imprimés. Un auditeur choisira un chiffre et vous demandera de le montrer sur la facture."),sub:_("Extraction without a trail saves a day now and costs a week at the audit.","Une extraction sans trace fait gagner un jour et coûte une semaine à l’audit.")}]},
 {k:"mcq",q:_("What should happen to the 18,400 t reading?","Que faire de la lecture 18 400 t ?"),
  o:_(["Check it against delivery notes before use","Keep it: the model read the bill directly","Average it with the previous three months","Delete November from the dataset"],["La vérifier sur les bons de livraison avant usage","La garder : le modèle a lu la facture","En faire la moyenne avec les trois mois précédents","Supprimer novembre du jeu de données"]),a:0,
  w:_("A tenfold jump against a stable series is a red flag. The fix is to check the source, not to smooth the number or drop the month.","Un saut d’un facteur dix dans une série stable est un signal d’alerte. Il faut vérifier la source, pas lisser le chiffre ni supprimer le mois.")},
 {k:"multi",q:_("What must be kept for each extracted figure?","Que faut-il garder pour chaque chiffre extrait ?"),
  o:_(["The file name","The page number","The value as printed, with its unit","The model’s explanation of the bill"],["Le nom du fichier","Le numéro de page","La valeur imprimée, avec son unité","L’explication de la facture par le modèle"]),a:[0,1,2],
  w:_("File, page and printed value let anyone find the figure again. The model’s commentary is not evidence.","Fichier, page et valeur imprimée permettent de retrouver le chiffre. Le commentaire du modèle n’est pas une preuve.")}
 ]},
{id:"aiem2l3",min:10,t:_("Finding gaps and outliers","Trouver les trous et les valeurs aberrantes"),
 goals:_(["Use code to flag missing values, jumps and unit errors","Let AI explain likely causes, not fix the data","Log every correction with its evidence"],["Signaler en code valeurs manquantes, sauts et erreurs d’unité","Laisser l’IA expliquer les causes probables, pas corriger","Consigner chaque correction avec sa preuve"]),
 steps:[
 {k:"vis",v:"deck",h:_("Twelve months of kiln fuel","Douze mois de combustible de four"),
  slides:[
  {l:"flow",h:_("A quality check in four passes","Un contrôle qualité en quatre passages"),steps:[
   {h:_("Completeness","Complétude"),p:_("Every site, every month present?","Chaque site, chaque mois présents ?")},
   {h:_("Units","Unités"),p:_("One unit per column, conversions logged.","Une unité par colonne, conversions tracées.")},
   {h:_("Jumps","Sauts"),p:_("Change over 25% month on month flagged.","Variation de plus de 25 % d’un mois à l’autre signalée.")},
   {h:_("Duplicates","Doublons"),p:_("Same bill counted twice.","Même facture comptée deux fois.")}]},
  {l:"dialog",scene:_("Thomas runs the checks","Thomas lance les contrôles"),lines:[
   say(P.THOMAS,"Code flagged three things: Valence missing in March, Quebec in MWh in June, and July entered twice for Settat.","Le code a signalé trois choses : Valence absent en mars, le Québec en MWh en juin, et juillet saisi deux fois à Settat."),
   you("Good. Ask the AI for likely causes, then confirm each with the site before you change a cell.","Bien. Demandez à l’IA les causes probables, puis confirmez chacune avec le site avant de toucher une cellule.")]},
  {l:"compare",h:_("Who does what","Qui fait quoi"),
   left:{h:_("Never let the AI","Ne jamais laisser l’IA"),items:_(["Fill a missing month","Overwrite a figure it finds odd","Delete a row it thinks is a duplicate"],["Combler un mois manquant","Écraser un chiffre qui lui paraît bizarre","Supprimer une ligne qu’elle croit en double"])},
   right:{h:_("Let code and AI","Laisser code et IA"),items:_(["Flag gaps, jumps and duplicates","Suggest likely causes to check","Draft the query to the site"],["Signaler trous, sauts et doublons","Suggérer des causes à vérifier","Rédiger la question au site"])}},
  {l:"big",kick:_("The correction log","Le journal des corrections"),big:_("Each change records the old value, the new value, who confirmed it and the evidence. Without it, the dataset cannot be assured.","Chaque modification note l’ancienne valeur, la nouvelle, qui l’a confirmée et la preuve. Sans lui, le jeu de données n’est pas vérifiable."),sub:_("Nadia will sample this log, not the spreadsheet.","Nadia échantillonnera ce journal, pas le tableur.")}]},
 {k:"spot",q:_("Here is Settat’s fuel table. Tap the three rows the checks should flag.","Voici le tableau de combustible de Settat. Touchez les trois lignes que les contrôles doivent signaler."),
  sents:_(["May: 1,820 t petcoke","June: 1,790 t petcoke","July: 1,850 t petcoke","July: 1,850 t petcoke","August: 1.79 kt petcoke","September: no entry","October: 1,810 t petcoke"],["Mai : 1 820 t de coke","Juin : 1 790 t de coke","Juillet : 1 850 t de coke","Juillet : 1 850 t de coke","Août : 1,79 kt de coke","Septembre : aucune saisie","Octobre : 1 810 t de coke"]),a:[3,4,5],
  w:_("The second July row is a duplicate, August is in kilotonnes instead of tonnes, and September is missing. The figures themselves are consistent; the structure is not.","La seconde ligne de juillet est un doublon, août est en kilotonnes au lieu de tonnes, et septembre manque. Les chiffres sont cohérents ; la structure, non.")},
 {k:"mcq",q:_("The AI proposes filling Valence’s missing March with February’s value. What do you do?","L’IA propose de combler le mois de mars manquant à Valence avec la valeur de février. Que faites-vous ?"),
  o:_(["Ask the site for March; estimate only by a stated method","Accept it: February is the closest month we have","Accept it, and mention it in the final report","Remove Valence from the total for the year"],["Demander mars au site ; n’estimer que par une méthode écrite","Accepter : février est le mois le plus proche","Accepter, et le mentionner dans le rapport final","Retirer Valence du total de l’année"]),a:0,
  w:_("The real figure usually exists at the site. If it truly cannot be found, the next lesson shows how to estimate it honestly and label it.","Le vrai chiffre existe souvent au site. S’il est vraiment introuvable, la leçon suivante montre comment l’estimer honnêtement et l’étiqueter.")}
 ]},
{id:"aiem2l4",min:11,t:_("Estimating missing data honestly","Estimer honnêtement les données manquantes"),
 goals:_(["Choose a defensible estimation method","Calculate and label an estimate","Disclose what share of a figure is estimated"],["Choisir une méthode d’estimation défendable","Calculer et étiqueter une estimation","Indiquer la part estimée d’un chiffre"]),
 steps:[
 {k:"vis",v:"deck",h:_("When the figure cannot be found","Quand le chiffre est introuvable"),
  slides:[
  {l:"timeline",h:_("The data quality ladder","L’échelle de qualité des données"),ev:[
   {d:_("Best","Le mieux"),t:_("Measured: meters, bills, supplier-specific data.","Mesuré : compteurs, factures, données propres au fournisseur.")},
   {d:_("Good","Bien"),t:_("Calculated from activity: tonnes produced × a site’s own rate.","Calculé à partir de l’activité : tonnes produites × taux propre au site.")},
   {d:_("Last resort","En dernier recours"),t:_("Estimated from averages or spend, clearly labelled.","Estimé par moyennes ou dépenses, clairement étiqueté.")}]},
  {l:"dialog",scene:_("A quarry with two missing months","Une carrière avec deux mois manquants"),lines:[
   say(P.THOMAS,"The Quebec quarry lost its diesel records for October and November.","La carrière du Québec a perdu ses relevés de gazole d’octobre et novembre."),
   you("We use its own average per tonne of aggregate for the other ten months, times the tonnes it shipped. Labelled as estimated.","On prend sa propre moyenne par tonne de granulats sur les dix autres mois, multipliée par les tonnes expédiées. Étiqueté estimé.")]},
  {l:"sim",h:_("Estimate the two missing months","Estimer les deux mois manquants"),
   inputs:[{k:"l",lab:_("Diesel in the other 10 months, litres","Gazole des 10 autres mois, litres"),min:100000,max:600000,step:10000,v:410000},{k:"t",lab:_("Tonnes shipped in those 10 months","Tonnes expédiées sur ces 10 mois"),min:200000,max:1500000,step:10000,v:820000},{k:"m",lab:_("Tonnes shipped Oct and Nov","Tonnes expédiées oct. et nov."),min:20000,max:400000,step:5000,v:150000}],
   outs:[{lab:_("Estimated diesel, litres","Gazole estimé, litres"),f:"l/t*m",d:0,max:150000}]},
  {l:"big",kick:_("What the AI must never do","Ce que l’IA ne doit jamais faire"),big:_("Produce a missing figure without a method. Ask it to propose methods and do the arithmetic in code; you choose the method and sign the label.","Produire un chiffre manquant sans méthode. Demandez-lui des méthodes et faites le calcul en code ; vous choisissez la méthode et signez l’étiquette."),sub:_("Report the share of each total that is estimated.","Indiquez la part estimée de chaque total.")}]},
 {k:"num",q:_("The quarry used 410,000 litres for 820,000 tonnes in ten months. It shipped 150,000 tonnes in October and November. How many litres do you estimate for those two months?","La carrière a utilisé 410 000 litres pour 820 000 tonnes en dix mois. Elle a expédié 150 000 tonnes en octobre et novembre. Combien de litres estimez-vous pour ces deux mois ?"),a:75000,tol:500,unit:_("litres","litres"),
  h:_("Litres per tonne first: 410,000 ÷ 820,000.","D’abord les litres par tonne : 410 000 ÷ 820 000."),
  w:_("0.5 litres per tonne × 150,000 tonnes = 75,000 litres, labelled as estimated from the site’s own rate.","0,5 litre par tonne × 150 000 tonnes = 75 000 litres, étiqueté estimé à partir du taux propre au site.")},
 {k:"sort",q:_("Rank each method for the missing diesel.","Classez chaque méthode pour le gazole manquant."),cats:_(["Defensible","Weak or not acceptable"],["Défendable","Faible ou inacceptable"]),
  items:[[_("The site’s own litres per tonne × tonnes shipped","Litres par tonne du site × tonnes expédiées"),0],[_("A figure the AI suggests with no method","Un chiffre proposé par l’IA sans méthode"),1],[_("Fuel cards from the transport subcontractor","Les cartes carburant du sous-traitant transport"),0],[_("Zero, since no record exists","Zéro, puisqu’aucun relevé n’existe"),1]],
  w:_("Real records from another source and the site’s own rate are defensible. A number with no method, or a zero that hides real use, misstates the total.","Des relevés réels d’une autre source et le taux propre au site sont défendables. Un chiffre sans méthode, ou un zéro qui masque une consommation réelle, fausse le total.")},
 {k:"mcq",q:_("What must the published figure say about the estimate?","Que doit dire le chiffre publié sur l’estimation ?"),
  o:_(["That part is estimated, how, and what share","Nothing, if the estimate is small","Only that AI was used","That the data is provisional for ever"],["Qu’une partie est estimée, comment, et quelle part","Rien, si l’estimation est faible","Seulement que l’IA a été utilisée","Que la donnée est provisoire pour toujours"]),a:0,
  w:_("Readers and assurers need to know the method and the share estimated. Whether AI helped is secondary to the method itself.","Lecteurs et vérificateurs doivent connaître la méthode et la part estimée. Que l’IA ait aidé passe après la méthode.")}
 ]}
],
quiz:[
 {q:_("A good supplier data question includes…","Une bonne question de données fournisseur comprend…"),o:_(["A quantity, unit, period and scope","An open invitation to describe policy","Every topic a rating agency asks","A score for the supplier’s ambition"],["Une quantité, une unité, une période, un périmètre","Une invitation ouverte à décrire sa politique","Tous les sujets des agences de notation","Une note de l’ambition du fournisseur"]),a:0,w:_("Answers you can add up and check.","Des réponses à additionner et vérifier.")},
 {q:_("Which documents are most prone to misreads?","Quels documents sont les plus sujets aux erreurs de lecture ?"),o:_(["Scans and photos","Digital PDFs with text","Spreadsheets exported from systems","Emails with typed figures"],["Les scans et photos","Les PDF numériques avec texte","Les tableurs exportés de systèmes","Les courriels avec chiffres saisis"]),a:0,w:_("Image reading predicts digits.","La lecture d’image prédit les chiffres.")},
 {q:_("Code flags a month entered twice. Who removes the row?","Le code signale un mois saisi deux fois. Qui supprime la ligne ?"),o:_(["A person, once confirmed, with a log entry","The AI, automatically, as soon as it sees it","Nobody: duplicates cancel out over a year","The external auditor, at the year end"],["Une personne, après confirmation, avec trace","L’IA, automatiquement","Personne : les doublons s’équilibrent","L’auditeur, en fin d’année"]),a:0,w:_("Corrections are confirmed and logged.","Les corrections sont confirmées et tracées.")},
 {q:_("The best estimate for missing site data usually uses…","La meilleure estimation d’une donnée de site manquante utilise en général…"),o:_(["The site’s own rate × its activity","A sector average from the internet","The previous year’s total","The AI’s best guess"],["Le taux propre au site × son activité","Une moyenne sectorielle trouvée en ligne","Le total de l’année précédente","La meilleure supposition de l’IA"]),a:0,w:_("Closest to the real operation.","Au plus près de l’activité réelle.")},
 {q:_("Publishing an estimated figure requires disclosing…","Publier un chiffre estimé exige d’indiquer…"),o:_(["The method and the share estimated","Nothing if it is under 5%","Only the software used","The names of the analysts"],["La méthode et la part estimée","Rien en dessous de 5 %","Seulement le logiciel utilisé","Le nom des analystes"]),a:0,w:_("Transparency on method.","La transparence sur la méthode.")}
]};
})();
