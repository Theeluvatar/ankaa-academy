/* AI Fundamentals for Professionals (aif), module 3: prompting that works. Dec 2026. See courses/aif.js for sources. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIF_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIF_M=window.AIF_M||[];

M[2]={id:"aifm3",t:_("Prompting that works","Des requêtes qui fonctionnent"),
lessons:[
{id:"aifm3l1",min:10,t:_("Anatomy of a prompt","L’anatomie d’une requête"),
 goals:_(["Name the four parts of a professional prompt","Rebuild a vague request into a complete brief","Tell the model what to do when a fact is missing"],["Nommer les quatre parties d’une requête professionnelle","Transformer une demande vague en brief complet","Dire au modèle quoi faire quand un fait manque"]),
 steps:[
 {k:"vis",v:"deck",h:_("Salma’s supplier email","Le courriel fournisseurs de Salma"),
  slides:[
  {l:"dialog",scene:_("Salma’s first attempt","Le premier essai de Salma"),lines:[
   say(P.SALMA,"I typed: write the supplier email about our CSRD data request. It is generic, and it promises payment terms we never agreed.","J’ai tapé : écris le courriel fournisseurs sur notre demande de données CSRD. C’est générique, et il promet des délais de paiement jamais convenus."),
   you("It had nothing else to work from. Who reads it, what must they send, by when, and in what form?","Il n’avait rien d’autre. Qui le lit, que doivent-ils envoyer, pour quand, et sous quelle forme ?")]},
  {l:"flow",h:_("The four parts of a brief","Les quatre parties d’un brief"),steps:[
   {h:_("Goal and audience","Objectif et lecteur"),p:_("What you want, for whom.","Ce que vous voulez, pour qui.")},
   {h:_("Context and sources","Contexte et sources"),p:_("The facts and files it must use.","Les faits et fichiers à utiliser.")},
   {h:_("Format","Format"),p:_("Length, structure, language, tone.","Longueur, structure, langue, ton.")},
   {h:_("Limits","Limites"),p:_("What it must not do or promise.","Ce qu’il ne doit pas faire ni promettre.")}]},
  {l:"compare",h:_("Vague or briefed","Vague ou briefé"),
   left:{h:_("Vague","Vague"),items:_(["“Write the supplier email about the CSRD data request.”"],["« Écris le courriel fournisseurs sur la demande CSRD. »"])},
   right:{h:_("Briefed","Briefé"),items:_(["To 40 packaging suppliers, not ESG experts","2025 electricity and fuel data in the attached template, by 31 March","150 words, French and English, courteous","No payment terms; write [TO CHECK] when unsure"],["À 40 fournisseurs d’emballages, non spécialistes","Données 2025 d’électricité et de combustibles, modèle joint, avant le 31 mars","150 mots, français et anglais, courtois","Aucun délai de paiement ; [À VÉRIFIER] en cas de doute"])}},
  {l:"big",kick:_("The missing-fact rule","La règle du fait manquant"),big:_("Tell the model what to do when it lacks a fact: write [TO CHECK] or ask a question, never fill the gap.","Dites au modèle quoi faire quand un fait lui manque : écrire [À VÉRIFIER] ou poser une question, jamais combler le vide."),sub:_("This single line removes most invented details from drafts.","Cette seule ligne supprime la plupart des détails inventés.")}]},
 {k:"fill",q:_("Complete Salma’s rebuilt prompt.","Complétez la requête refaite par Salma."),
  text:_("{0}: 40 packaging suppliers who are not ESG specialists. {1}: ask for 2025 electricity and fuel data using the attached template. {2}: an email of 150 words, in French and English. {3}: do not promise payment terms; write [TO CHECK] when unsure.","{0} : 40 fournisseurs d’emballages non spécialistes de l’ESG. {1} : demander les données 2025 d’électricité et de combustibles avec le modèle joint. {2} : un courriel de 150 mots, en français et en anglais. {3} : ne promettre aucun délai de paiement ; écrire [À VÉRIFIER] en cas de doute."),
  bank:_(["Audience","Task","Format","Limits","Temperature","Model"],["Lecteurs","Tâche","Format","Limites","Température","Modèle"]),a:[0,1,2,3],
  w:_("Audience, task, format and limits are what the model cannot guess. Temperature and model choice are settings, not parts of the brief.","Lecteurs, tâche, format et limites sont ce que le modèle ne peut pas deviner. Température et choix du modèle sont des réglages, pas des parties du brief.")},
 {k:"multi",q:_("Which lines would improve Salma’s prompt?","Quelles lignes amélioreraient la requête de Salma ?"),
  o:_(["Attach the data template and state the deadline","Say the readers are not ESG specialists","Ask for [TO CHECK] when a fact is missing","Add “you are the world’s best email writer”"],["Joindre le modèle de données et préciser l’échéance","Dire que les lecteurs ne sont pas spécialistes","Demander [À VÉRIFIER] quand un fait manque","Ajouter « tu es le meilleur rédacteur du monde »"]),a:[0,1,2],
  w:_("Facts, audience and a rule for gaps change the result. Flattering the model adds no information it can use.","Les faits, le lecteur et une règle pour les trous changent le résultat. Flatter le modèle n’apporte aucune information exploitable.")},
 {k:"mcq",q:_("The draft promised suppliers 60-day payment terms nobody agreed. Which line would have prevented it?","Le brouillon promettait aux fournisseurs des paiements à 60 jours jamais convenus. Quelle ligne l’aurait évité ?"),
  o:_(["Do not commit Orvella to any terms; flag them","Write in a more formal and precise tone","Keep the email under 150 words","Use bullet points so it reads clearly"],["N’engage Orvella sur aucune condition ; signale-les","Écris sur un ton plus formel et précis","Limite le courriel à 150 mots","Utilise des puces pour plus de clarté"]),a:0,
  w:_("The invented promise is a limits problem. Tone, length and layout shape how the email reads, not what it commits the company to.","La promesse inventée est un problème de limites. Ton, longueur et mise en forme changent la lecture, pas ce qui engage l’entreprise.")}
 ]},
{id:"aifm3l2",min:9,t:_("Giving examples and sources","Donner des exemples et des sources"),
 goals:_(["Keep an answer inside the documents you provide","Show the output you want with a good example","Avoid examples the model copies too literally"],["Garder une réponse dans les documents fournis","Montrer le résultat voulu par un bon exemple","Éviter les exemples que le modèle recopie trop"]),
 steps:[
 {k:"vis",v:"deck",h:_("Julien’s survey summary","La synthèse d’enquête de Julien"),
  slides:[
  {l:"big",kick:_("Grounding","L’ancrage dans les sources"),big:_("When the answer must come from a document, attach it and say: use only this document, quote the passage behind each point, and write “not in the document” when it is absent.","Quand la réponse doit venir d’un document, joignez-le et dites : utilise seulement ce document, cite le passage derrière chaque point, écris « absent du document » sinon."),sub:_("“Not in the document” is a good answer: it shows you where the gap is.","« Absent du document » est une bonne réponse : elle montre où est le manque.")},
  {l:"dialog",scene:_("900 survey comments","900 commentaires d’enquête"),lines:[
   say(P.JULIEN,"I need the top five concerns for the works council, from 900 comments.","Il me faut les cinq préoccupations principales pour le CSE, sur 900 commentaires."),
   you("Paste the anonymised comments and one finished point, so it copies the format, not the content.","Collez les commentaires anonymisés et un point rédigé, pour qu’il reprenne le format, pas le fond.")]},
  {l:"compare",h:_("Examples that help, examples that mislead","Exemples utiles, exemples trompeurs"),
   left:{h:_("A misleading example","Un exemple trompeur"),items:_(["Uses real content it then copies","Is the only one, so all output looks alike","Contradicts the instructions"],["Reprend du vrai contenu, qu’il recopie","Est unique : tout se ressemble","Contredit les consignes"])},
   right:{h:_("A useful example","Un exemple utile"),items:_(["Shows the format and length","Uses content on another topic","Is one of two or three varied ones"],["Montre format et longueur","Porte sur un autre sujet","Fait partie de deux ou trois exemples variés"])}},
  {l:"flow",h:_("A grounded summary in four moves","Une synthèse ancrée en quatre gestes"),steps:[
   {h:_("Attach","Joindre"),p:_("Only the anonymised comments.","Seulement les commentaires anonymisés.")},
   {h:_("Instruct","Demander"),p:_("Top five concerns, two quotes each.","Cinq préoccupations, deux citations chacune.")},
   {h:_("Constrain","Encadrer"),p:_("Only from the file; say “not found”.","Uniquement le fichier ; dire « introuvable ».")},
   {h:_("Check","Vérifier"),p:_("Find each quote back in the file.","Retrouver chaque citation dans le fichier.")}]}]},
 {k:"spot",q:_("Here is the assistant’s summary. Tap the points that cannot be traced to the comments.","Voici la synthèse de l’assistant. Touchez les points impossibles à rattacher aux commentaires."),
  sents:_(["Workload on the Lyon frozen line: “we are three where we used to be five”.","Pay transparency: staff want salary bands published.","Late rotas: “schedules arrive on Friday for Monday”.","Leadership: employees praise the new chief executive’s town halls."],["Charge de travail sur la ligne surgelés de Lyon : « on est trois là où on était cinq ».","Transparence salariale : les salariés veulent des grilles publiées.","Plannings tardifs : « les horaires arrivent le vendredi pour le lundi ».","Direction : les salariés saluent les réunions du nouveau directeur général."]),a:[1,3],
  w:_("Both flagged points come without a quote, against the instruction. They may be plausible themes the model added. Each needs a quote found in the file, or it goes.","Les deux points signalés n’ont pas de citation, contrairement à la consigne. Ce sont peut-être des thèmes plausibles ajoutés par le modèle. Chacun doit trouver sa citation dans le fichier, ou disparaître.")},
 {k:"sort",q:_("Useful example or misleading example?","Exemple utile ou exemple trompeur ?"),cats:_(["Useful","Misleading"],["Utile","Trompeur"]),
  items:[[_("A sample point on another topic, in the target format","Un point d’exemple sur un autre sujet, au bon format"),0],[_("A real comment copied from this survey","Un vrai commentaire copié de cette enquête"),1],[_("Three varied samples of the expected length","Trois exemples variés de la longueur voulue"),0],[_("A sample that ignores the two-quotes rule","Un exemple qui ignore la règle des deux citations"),1]],
  w:_("Examples teach form. Real content from the same file gets copied into the answer, and an example that breaks your rule teaches the model to break it too.","Les exemples enseignent la forme. Du vrai contenu du même fichier finit recopié dans la réponse, et un exemple qui enfreint la règle apprend au modèle à l’enfreindre.")},
 {k:"mcq",q:_("Why did “pay transparency” appear with no quote?","Pourquoi « transparence salariale » apparaît-il sans citation ?"),
  o:_(["The model added a likely theme absent from the file","It is the most common concern in European surveys","Anonymisation removed the comments that raised it","The file was too short for a proper analysis"],["Le modèle a ajouté un thème probable absent du fichier","C’est la préoccupation la plus courante en Europe","L’anonymisation a supprimé les commentaires concernés","Le fichier était trop court pour une vraie analyse"]),a:0,
  w:_("A theme that is common elsewhere is exactly what a model predicts when the file does not settle it. The quote rule exists to catch this.","Un thème courant ailleurs est exactement ce qu’un modèle prédit quand le fichier ne tranche pas. La règle de citation sert à le détecter.")}
 ]},
{id:"aifm3l3",min:10,t:_("Working in steps","Travailler par étapes"),
 goals:_(["Break a large task into checkable steps","Review each step before the next","Know when one prompt is enough"],["Découper une grande tâche en étapes vérifiables","Contrôler chaque étape avant la suivante","Savoir quand une seule requête suffit"]),
 steps:[
 {k:"vis",v:"deck",h:_("Karim’s monthly energy note","La note énergie mensuelle de Karim"),
  slides:[
  {l:"compare",neutral:true,h:_("One large prompt or a chain","Une grande requête ou une chaîne"),
   left:{h:_("One prompt","Une requête"),items:_(["Fine for short, simple tasks","Errors hide in a long answer","Hard to see where it went wrong"],["Bien pour les tâches courtes","Les erreurs se cachent dans la longueur","Difficile de voir où ça a dérapé"])},
   right:{h:_("A chain of steps","Une chaîne d’étapes"),items:_(["Each step small and checkable","An error is fixed where it starts","Outputs become the next inputs"],["Chaque étape courte et vérifiable","L’erreur se corrige à sa source","Chaque sortie nourrit l’étape suivante"])}},
  {l:"flow",h:_("The energy note in four steps","La note énergie en quatre étapes"),steps:[
   {h:_("Extract","Extraire"),p:_("Site, month, kWh and cost from each invoice.","Site, mois, kWh et coût de chaque facture.")},
   {h:_("Reconcile","Rapprocher"),p:_("Code compares with the ledger; gaps over 2% flagged.","Le code compare au grand livre ; écarts de plus de 2 % signalés.")},
   {h:_("Explain","Expliquer"),p:_("Possible causes for flagged sites only.","Causes possibles des seuls sites signalés.")},
   {h:_("Draft","Rédiger"),p:_("A 200-word note from the checked table.","Une note de 200 mots tirée du tableau vérifié.")}]},
  {l:"dialog",scene:_("Step 2 finds a gap","L’étape 2 trouve un écart"),lines:[
   say(P.KARIM,"Lyon shows 9% more kWh than the ledger for October.","Lyon affiche 9 % de kWh de plus que le grand livre en octobre."),
   you("Stop there. We find out why before any text is drafted.","On s’arrête. On comprend pourquoi avant de rédiger quoi que ce soit."),
   say(P.KARIM,"A meter was replaced mid-month. Two invoices overlap.","Un compteur a été changé en milieu de mois. Deux factures se chevauchent.")]},
  {l:"big",kick:_("When one prompt is enough","Quand une requête suffit"),big:_("If you can check the whole result in a minute, one well-briefed prompt is fine. Chain steps when a hidden error would be costly or hard to find.","Si vous pouvez vérifier tout le résultat en une minute, une requête bien briefée suffit. Enchaînez des étapes quand une erreur cachée coûterait cher ou serait difficile à trouver."),sub:_("The overlap in Lyon would have gone straight into the note.","Le chevauchement de Lyon serait passé directement dans la note.")}]},
 {k:"order",q:_("Put Karim’s chain in order.","Remettez la chaîne de Karim dans l’ordre."),
  items:_(["Extract the fields from each invoice into a table","Reconcile the totals with the ledger in code","Investigate the flagged gaps","Draft the note from the checked table"],["Extraire les champs de chaque facture dans un tableau","Rapprocher les totaux du grand livre en code","Examiner les écarts signalés","Rédiger la note à partir du tableau vérifié"]),
  w:_("Each step depends on the one before being right. Drafting comes last, from data already checked.","Chaque étape suppose la précédente juste. La rédaction vient en dernier, à partir de données déjà vérifiées.")},
 {k:"mcq",q:_("Why stop the chain at step 2 when Lyon shows a 9% gap?","Pourquoi arrêter la chaîne à l’étape 2 quand Lyon montre 9 % d’écart ?"),
  o:_(["An error carried forward reaches the note unseen","The model needs a pause between two steps","Chains must always run without interruption","A 9% gap is below the usual audit threshold"],["Une erreur reportée arrive dans la note sans être vue","Le modèle a besoin d’une pause entre deux étapes","Une chaîne doit toujours tourner sans interruption","Un écart de 9 % est sous le seuil d’audit habituel"]),a:0,
  w:_("The point of steps is to catch an error where it starts. Once the figure is woven into a fluent note, nobody will look for it.","Les étapes servent à attraper l’erreur à sa source. Une fois le chiffre fondu dans une note fluide, personne ne le cherchera.")},
 {k:"sort",q:_("One prompt or a chain of steps?","Une requête ou une chaîne d’étapes ?"),cats:_(["One prompt","A chain of steps"],["Une requête","Une chaîne d’étapes"]),
  items:[[_("Make a paragraph more formal","Rendre un paragraphe plus formel"),0],[_("Build the annual water report from 12 sites","Bâtir le rapport eau annuel à partir de 12 sites"),1],[_("Translate a short email","Traduire un court courriel"),0],[_("Rank suppliers by risk from three data sources","Classer les fournisseurs par risque à partir de trois sources"),1]],
  w:_("Short outputs you can check at a glance need one prompt. Multi-source, multi-site work hides errors and deserves checkable steps.","Un résultat court vérifiable d’un coup d’œil se fait en une requête. Un travail multi-sources et multi-sites cache des erreurs et mérite des étapes vérifiables.")}
 ]},
{id:"aifm3l4",min:9,t:_("Structured outputs","Des sorties structurées"),
 goals:_(["Ask for tables, fixed fields and templates","Keep output consistent across many documents","Use structure to make checking faster"],["Demander tableaux, champs fixes et modèles","Garder des sorties homogènes sur de nombreux documents","Se servir de la structure pour vérifier plus vite"]),
 steps:[
 {k:"vis",v:"deck",h:_("Forty supplier replies, one table","Quarante réponses fournisseurs, un tableau"),
  slides:[
  {l:"big",kick:_("Structure saves checking time","La structure fait gagner du temps de contrôle"),big:_("Ask for the same fields in the same order every time. A table you can sort is checked in minutes; forty free-text summaries take an afternoon.","Demandez les mêmes champs dans le même ordre à chaque fois. Un tableau que l’on peut trier se vérifie en minutes ; quarante résumés libres prennent un après-midi."),sub:_("Structure also stops the model from hiding a missing figure inside a sentence.","La structure empêche aussi le modèle de noyer un chiffre manquant dans une phrase.")},
  {l:"icons",h:_("Structures worth asking for","Les structures à demander"),items:[
   {ic:"chart",h:_("A table with fixed columns","Un tableau à colonnes fixes"),p:_("Supplier, country, kWh, source file, page.","Fournisseur, pays, kWh, fichier source, page.")},
   {ic:"doc",h:_("A filled template","Un modèle rempli"),p:_("Your headings, your order, “not provided” allowed.","Vos rubriques, votre ordre, « non fourni » admis.")},
   {ic:"check",h:_("A checklist verdict","Un verdict par critère"),p:_("Met, not met or unclear, with the evidence.","Atteint, non atteint ou incertain, avec la preuve.")}]},
  {l:"dialog",scene:_("The replies come in","Les réponses arrivent"),lines:[
   say(P.SALMA,"Some send kWh, some MWh, some just a scanned bill.","Certains envoient des kWh, d’autres des MWh, d’autres une facture scannée."),
   you("One column for the unit as written, one for kWh converted by code. Nothing gets converted silently.","Une colonne pour l’unité telle qu’écrite, une pour les kWh convertis par code. Rien n’est converti en silence.")]},
  {l:"flow",h:_("From replies to a checked table","Des réponses au tableau vérifié"),steps:[
   {h:_("Define","Définir"),p:_("Columns and allowed values.","Colonnes et valeurs admises.")},
   {h:_("Extract","Extraire"),p:_("“Not provided” instead of a guess.","« Non fourni » plutôt qu’une supposition.")},
   {h:_("Convert","Convertir"),p:_("Units in code, not in the prompt.","Les unités en code, pas dans la requête.")},
   {h:_("Spot-check","Contrôler"),p:_("One reply in ten against the source.","Une réponse sur dix face à la source.")}]}]},
 {k:"mcq",q:_("Why keep a column for the unit as the supplier wrote it?","Pourquoi garder une colonne pour l’unité telle qu’écrite par le fournisseur ?"),
  o:_(["So each conversion can be traced and checked","Because models cannot convert MWh into kWh","To make the table look more complete","Because suppliers must all use one unit"],["Pour que chaque conversion soit traçable et vérifiable","Parce que les modèles ne savent pas convertir les MWh","Pour que le tableau paraisse plus complet","Parce que les fournisseurs doivent tous utiliser une unité"]),a:0,
  w:_("Models can convert units, but a silent conversion cannot be checked. Keeping the original next to the converted value lets anyone verify it.","Les modèles savent convertir, mais une conversion silencieuse est invérifiable. Garder l’original à côté de la valeur convertie permet à chacun de contrôler.")},
 {k:"multi",q:_("Which column rules make Salma’s table easier to check?","Quelles règles de colonnes rendent le tableau de Salma plus facile à vérifier ?"),
  o:_(["A source file and page for each figure","“Not provided” allowed instead of a guess","Units fixed in the column header","A free field for the model’s opinion"],["Un fichier source et une page pour chaque chiffre","« Non fourni » admis à la place d’une supposition","Des unités fixées dans l’en-tête","Un champ libre pour l’avis du modèle"]),a:[0,1,2],
  w:_("Traceability, honest gaps and fixed units make each cell checkable. A free opinion field adds text nobody can verify.","Traçabilité, trous assumés et unités fixes rendent chaque cellule vérifiable. Un champ d’avis libre ajoute du texte invérifiable.")},
 {k:"num",q:_("Salma spot-checks one reply in ten. With 40 replies and 6 figures per reply, how many figures does she check against the source?","Salma contrôle une réponse sur dix. Avec 40 réponses et 6 chiffres par réponse, combien de chiffres vérifie-t-elle à la source ?"),a:24,tol:0,unit:_("figures","chiffres"),
  h:_("Replies checked first: 40 ÷ 10.","D’abord les réponses contrôlées : 40 ÷ 10."),
  w:_("4 replies × 6 figures = 24 checks, about twenty minutes. If any is wrong, she widens the sample before trusting the rest.","4 réponses × 6 chiffres = 24 contrôles, une vingtaine de minutes. Si l’un est faux, elle élargit l’échantillon avant de se fier au reste.")}
 ]}
],
quiz:[
 {q:_("Which part of a brief tells the model what not to do?","Quelle partie d’un brief dit au modèle ce qu’il ne doit pas faire ?"),o:_(["Limits","Format","Audience","Context"],["Les limites","Le format","Le lecteur","Le contexte"]),a:0,w:_("Limits stop unwanted promises and inventions.","Les limites empêchent promesses et inventions.")},
 {q:_("“Not in the document” in a grounded answer is…","« Absent du document » dans une réponse ancrée, c’est…"),o:_(["A useful answer that shows a gap","A failure of the model","A sign the file is corrupted","A reason to remove the rule"],["Une réponse utile qui montre un manque","Un échec du modèle","Le signe d’un fichier corrompu","Une raison de retirer la règle"]),a:0,w:_("Better than an invented answer.","Mieux qu’une réponse inventée.")},
 {q:_("A good example in a prompt mainly teaches the model…","Un bon exemple dans une requête apprend surtout au modèle…"),o:_(["The format you expect","The facts to use","The temperature to apply","Which model to choose"],["Le format attendu","Les faits à utiliser","La température à appliquer","Le modèle à choisir"]),a:0,w:_("Facts come from sources, not examples.","Les faits viennent des sources, pas des exemples.")},
 {q:_("When is a chain of steps worth the effort?","Quand une chaîne d’étapes vaut-elle l’effort ?"),o:_(["When a hidden error would be costly","For any task longer than one line","Only when using a reasoning model","Never: one prompt is always better"],["Quand une erreur cachée coûterait cher","Pour toute tâche de plus d’une ligne","Seulement avec un modèle de raisonnement","Jamais : une requête suffit toujours"]),a:0,w:_("Steps pay off where errors hide.","Les étapes paient là où les erreurs se cachent.")},
 {q:_("Asking for a fixed table rather than free text mainly…","Demander un tableau fixe plutôt qu’un texte libre sert surtout à…"),o:_(["Makes checking faster and gaps visible","Makes the model more creative","Lowers the price per token","Removes the need for sources"],["Vérifier plus vite et voir les trous","Rendre le modèle plus créatif","Baisser le prix par jeton","Se passer de sources"]),a:0,w:_("Structure serves the reviewer.","La structure sert le relecteur.")},
 {q:_("Where should unit conversions be done?","Où faire les conversions d’unités ?"),o:_(["In code, with the original kept","In the prompt, by the model","By the supplier, after the fact","Nowhere: units can be mixed"],["En code, en gardant l’original","Dans la requête, par le modèle","Par le fournisseur, après coup","Nulle part : on peut mélanger"]),a:0,w:_("Exact and traceable.","Exact et traçable.")}
]};
})();
