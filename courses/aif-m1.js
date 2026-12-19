/* AI Fundamentals for Professionals (aif), module 1: how language models work. Dec 2026.
   Pilot of the rebuilt AI track (approved by Brahim, 19 Dec 2026). Shared people and helpers live in each module file.
   Token rule of thumb (about 750 English words per 1,000 tokens) from providers' public documentation; context sizes and
   prices are given as examples "as of December 2026" and must be re-checked at each six-monthly review. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIF_P=window.AIF_P||{
 SALMA:{name:_("Salma Benali","Salma Benali"),role:_("Sustainability analyst","Analyste développement durable"),c:"#2E8B6E"},
 JULIEN:{name:_("Julien Moreau","Julien Moreau"),role:_("HR business partner","Partenaire RH"),c:"#7A5BA8"},
 KARIM:{name:_("Karim Tazi","Karim Tazi"),role:_("Finance controller","Contrôleur de gestion"),c:"#B86B3C"},
 INES:{name:_("Inès Laurent","Inès Laurent"),role:_("Chief operating officer","Directrice des opérations"),c:"#A8576A"},
 MEHDI:{name:_("Mehdi Alaoui","Mehdi Alaoui"),role:_("IT security lead","Responsable sécurité informatique"),c:"#3F6FB5"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIF_M=window.AIF_M||[];

M[0]={id:"aifm1",t:_("How language models work","Comment fonctionnent les modèles de langage"),
lessons:[
{id:"aifm1l1",min:9,t:_("Prediction, not knowledge","Prédire n’est pas savoir"),
 goals:_(["Explain how a model produces an answer","Tell a fluent answer from a correct one","Name what a model cannot know on its own"],["Expliquer comment un modèle produit une réponse","Distinguer une réponse fluide d’une réponse juste","Nommer ce qu’un modèle ne peut pas savoir seul"]),
 steps:[
 {k:"vis",v:"deck",h:_("A confident number that does not exist","Un chiffre assuré qui n’existe pas"),
  c:_("Orvella Foods makes biscuits, sauces and frozen meals in Kenitra and Lyon, with 1,800 staff. This quarter its sustainability, HR and finance teams start using AI assistants. You have just been named AI adoption lead.","Orvella Foods fabrique biscuits, sauces et plats surgelés à Kénitra et à Lyon, avec 1 800 salariés. Ce trimestre, ses équipes développement durable, RH et finance commencent à utiliser des assistants IA. Vous venez d’être nommé responsable du déploiement de l’IA."),
  slides:[
  {l:"dialog",scene:_("First week at Orvella Foods","Première semaine chez Orvella Foods"),lines:[
   say(P.SALMA,"I asked for the Kenitra plant’s water use. It said 412,000 m³. Our meters say 268,000.","J’ai demandé la consommation d’eau de Kénitra. Réponse : 412 000 m³. Nos compteurs disent 268 000."),
   say(P.KARIM,"Where did it find that?","Où a-t-il trouvé ça ?"),
   you("Nowhere. It has never seen our meters. It wrote a number that looked likely.","Nulle part. Il n’a jamais vu nos compteurs. Il a écrit un chiffre qui semblait plausible.")]},
  {l:"flow",h:_("How an answer is produced","Comment une réponse est produite"),steps:[
   {h:_("Cut into tokens","Découpage en jetons"),p:_("Your text becomes pieces of words.","Votre texte devient des morceaux de mots.")},
   {h:_("Score the next token","Score du jeton suivant"),p:_("Patterns learnt in training rank every possible next piece.","Les régularités apprises classent chaque suite possible.")},
   {h:_("Pick and add","Choix et ajout"),p:_("One piece is chosen, added, and the loop repeats.","Un morceau est choisi, ajouté, et la boucle recommence.")},
   {h:_("Stop","Arrêt"),p:_("At an end marker or a length limit.","À un marqueur de fin ou une limite de longueur.")}]},
  {l:"big",kick:_("The consequence that matters","La conséquence qui compte"),big:_("A model is trained to produce likely text, not true text. A wrong answer comes out of the same process as a right one, and sounds just as sure.","Un modèle est entraîné à produire un texte probable, pas un texte vrai. Une réponse fausse sort du même processus qu’une juste, avec la même assurance."),sub:_("It knows nothing about your company unless you give it the information or connect it to a source.","Il ne sait rien de votre entreprise tant que vous ne lui donnez pas l’information ou ne le reliez pas à une source.")},
  {l:"compare",h:_("Reliable on its own, or not","Fiable seul, ou non"),
   left:{h:_("Cannot do alone","Ne peut pas faire seul"),items:_(["Know your internal figures","Guarantee that a fact or source is real","Know recent changes unless it searches"],["Connaître vos chiffres internes","Garantir qu’un fait ou une source existe","Connaître les changements récents sans recherche"])},
   right:{h:_("Does well from your prompt","Fait bien à partir de votre demande"),items:_(["Rewriting and summarising text you supply","Drafting from a clear brief","Explaining well-documented concepts"],["Réécrire et résumer un texte fourni","Rédiger à partir d’un brief clair","Expliquer des notions bien documentées"])}}]},
 {k:"sort",q:_("Can the assistant do this reliably from the prompt alone?","L’assistant peut-il faire cela de façon fiable avec la seule demande ?"),cats:_(["Reliable from the prompt","Needs your data or a source"],["Fiable avec la demande","Exige vos données ou une source"]),
  items:[[_("Rewrite Salma’s draft email in plainer French","Réécrire en français plus simple le brouillon de Salma"),0],[_("Give Orvella’s 2025 water consumption","Donner la consommation d’eau 2025 d’Orvella"),1],[_("Explain what Scope 3 emissions are","Expliquer ce que sont les émissions de scope 3"),0],[_("State this year’s CSRD reporting thresholds","Indiquer les seuils CSRD de cette année"),1],[_("Summarise the survey comments Julien pasted","Résumer les commentaires d’enquête collés par Julien"),0]],
  w:_("Anything about Orvella or about rules that changed recently needs your data or a checked source. Rewriting, summarising pasted text and explaining stable concepts work from the prompt.","Tout ce qui concerne Orvella ou des règles récemment modifiées exige vos données ou une source vérifiée. Réécrire, résumer un texte collé et expliquer une notion stable fonctionnent avec la demande seule.")},
 {k:"mcq",q:_("Why did the assistant answer 412,000 m³?","Pourquoi l’assistant a-t-il répondu 412 000 m³ ?"),
  o:_(["It generated a plausible figure, not a looked-up one","It found Orvella’s data in a public database","It mixed up Kenitra with Orvella’s Lyon plant","It rounded the real figure from an old report"],["Il a produit un chiffre plausible, pas un chiffre trouvé","Il a trouvé les données d’Orvella dans une base publique","Il a confondu Kénitra avec l’usine de Lyon","Il a arrondi le vrai chiffre d’un ancien rapport"]),a:0,
  w:_("The model had no access to Orvella’s meters, so it predicted a number that fits the question. The other options assume it looked something up, which it did not.","Le modèle n’avait aucun accès aux compteurs d’Orvella : il a prédit un chiffre cohérent avec la question. Les autres options supposent une recherche qui n’a pas eu lieu.")}
 ]},
{id:"aifm1l2",min:10,t:_("Tokens and context windows","Jetons et fenêtre de contexte"),
 goals:_(["Estimate tokens from a word count","Explain what fills a context window","Recognise when a long chat loses its instructions"],["Estimer les jetons à partir d’un nombre de mots","Expliquer ce qui remplit la fenêtre de contexte","Reconnaître quand une longue conversation perd ses consignes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Why the assistant forgot the rule","Pourquoi l’assistant a oublié la règle"),
  slides:[
  {l:"big",kick:_("Rule of thumb","Ordre de grandeur"),big:_("In English, 1,000 tokens is about 750 words. French, tables and code need more tokens for the same content.","En anglais, 1 000 jetons font environ 750 mots. Le français, les tableaux et le code demandent plus de jetons pour le même contenu."),sub:_("Models read, price and limit everything in tokens, not in pages.","Les modèles lisent, facturent et limitent tout en jetons, pas en pages.")},
  {l:"icons",h:_("What fills the context window","Ce qui remplit la fenêtre de contexte"),items:[
   {ic:"doc",h:_("Instructions and files","Consignes et fichiers"),p:_("Every page you attach counts, relevant or not.","Chaque page jointe compte, utile ou non.")},
   {ic:"search",h:_("The whole conversation","Toute la conversation"),p:_("Earlier turns stay until the window is full.","Les échanges passés restent jusqu’à saturation.")},
   {ic:"target",h:_("The answer being written","La réponse en cours"),p:_("Output takes room too, and costs more.","La réponse prend aussi de la place, et coûte plus.")}]},
  {l:"dialog",scene:_("Turn 40 of a long chat","40e échange d’une longue conversation"),lines:[
   say(P.JULIEN,"I said at the start to anonymise names. Now it quotes people by name.","J’ai demandé au début d’anonymiser. Maintenant il cite les gens par leur nom."),
   you("Early instructions lose weight in a long chat, and some tools trim old turns. Start a fresh chat with the rule at the top.","Les consignes du début pèsent moins dans une longue conversation, et certains outils coupent les anciens échanges. Repartez d’une conversation neuve, la règle en tête.")]},
  {l:"bars",h:_("Typical sizes, as of December 2026","Tailles courantes, en décembre 2026"),rows:[
   {lab:_("A one-page email","Un courriel d’une page"),val:_("≈ 500","≈ 500"),v:500},
   {lab:_("40-page survey report","Rapport d’enquête de 40 pages"),val:_("≈ 27,000","≈ 27 000"),v:27000},
   {lab:_("180-page annual report","Rapport annuel de 180 pages"),val:_("≈ 120,000","≈ 120 000"),v:120000},
   {lab:_("Large context windows","Grandes fenêtres de contexte"),val:_("200,000 to 1 million+","200 000 à 1 million et plus"),v:1000000}],
   note:_("Tokens, at about 500 words a page.","Jetons, à environ 500 mots par page.")}]},
 {k:"num",q:_("Karim wants the assistant to read 60 supplier contracts of 8 pages each, about 500 words a page. With 1,000 tokens for about 750 words, how many tokens is that, roughly?","Karim veut faire lire 60 contrats fournisseurs de 8 pages, environ 500 mots par page. À 1 000 jetons pour environ 750 mots, combien de jetons cela représente-t-il ?"),a:320000,tol:20000,unit:_("tokens","jetons"),
  h:_("Words first: 60 × 8 × 500. Then multiply by 1,000 ÷ 750.","D’abord les mots : 60 × 8 × 500. Puis multipliez par 1 000 ÷ 750."),
  w:_("60 × 8 × 500 = 240,000 words, × 1.33 ≈ 320,000 tokens. That exceeds many context windows: the contracts must be processed in batches or through a document search.","60 × 8 × 500 = 240 000 mots, × 1,33 ≈ 320 000 jetons. C’est au-delà de nombreuses fenêtres : il faut traiter les contrats par lots ou via une recherche documentaire.")},
 {k:"multi",q:_("Which of these take room in the context window?","Lesquels occupent de la place dans la fenêtre de contexte ?"),
  o:_(["Your prompt and the tool’s own instructions","Files you attach to the chat","The answer the model is writing","The data the model was trained on"],["Votre demande et les consignes de l’outil","Les fichiers joints à la conversation","La réponse que le modèle rédige","Les données d’entraînement du modèle"]),a:[0,1,2],
  w:_("Training data shaped the model but is not in the window. Everything in the current exchange is: instructions, files, past turns and the answer being produced.","Les données d’entraînement ont façonné le modèle mais ne sont pas dans la fenêtre. Tout ce qui fait l’échange en cours y est : consignes, fichiers, échanges passés et réponse.")},
 {k:"mcq",q:_("Julien’s two-hour chat now ignores his anonymisation rule. What is the best fix?","La conversation de deux heures de Julien ignore désormais sa règle d’anonymisation. Que faire ?"),
  o:_(["Start a new chat, the rule stated at the top","Repeat the rule in capitals in the same chat","Ask the model to remember the rule forever","Paste the whole survey again in the same chat"],["Ouvrir une conversation neuve, la règle en tête","Répéter la règle en majuscules dans la même conversation","Demander au modèle de retenir la règle à jamais","Recoller toute l’enquête dans la même conversation"]),a:0,
  w:_("A fresh, short context gives the rule full weight. Shouting or re-pasting adds tokens to an already crowded window, and a model does not retain rules between chats unless a memory feature is set up deliberately.","Un contexte neuf et court donne tout son poids à la règle. Crier ou recoller ajoute des jetons à une fenêtre déjà chargée, et un modèle ne garde pas de règle d’une conversation à l’autre sans fonction de mémoire configurée.")}
 ]},
{id:"aifm1l3",min:9,t:_("Model families","Les familles de modèles"),
 goals:_(["Tell chat, reasoning, small and multimodal models apart","Match a model type to a task","Explain why bigger is not always better"],["Distinguer modèles de conversation, de raisonnement, légers et multimodaux","Associer un type de modèle à une tâche","Expliquer pourquoi plus gros n’est pas toujours mieux"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four kinds of model","Quatre sortes de modèles"),
  slides:[
  {l:"icons",h:_("Three common types","Trois types courants"),items:[
   {ic:"mega",h:_("General chat models","Modèles de conversation"),p:_("Fast and fluent: drafting, rewriting, explaining.","Rapides et fluides : rédiger, reformuler, expliquer.")},
   {ic:"target",h:_("Reasoning models","Modèles de raisonnement"),p:_("Work in steps before answering: slower, dearer, stronger on analysis.","Raisonnent par étapes : plus lents, plus chers, meilleurs en analyse.")},
   {ic:"tag",h:_("Small models","Modèles légers"),p:_("Cheap and quick: sorting, short extraction.","Économiques et rapides : classer, extraire court.")}]},
  {l:"big",kick:_("A fourth: multimodal","Un quatrième : le multimodal"),big:_("Many models now read images, scanned PDFs, charts and audio as well as text.","Beaucoup de modèles lisent désormais images, PDF numérisés, graphiques et audio en plus du texte."),sub:_("Useful for invoices and site photos. A misread digit looks perfectly plausible, so check figures read from images.","Utile pour les factures et les photos de site. Un chiffre mal lu paraît tout à fait plausible : vérifiez les chiffres lus sur image.")},
  {l:"dialog",scene:_("Choosing a model for 1,200 energy invoices","Choisir un modèle pour 1 200 factures d’énergie"),lines:[
   say(P.KARIM,"Which model should reconcile the invoices?","Quel modèle pour rapprocher les factures ?"),
   say(P.MEHDI,"A small model can pull the fields. The totals should be checked in code.","Un modèle léger peut extraire les champs. Les totaux se vérifient en code."),
   you("And a reasoning model only for the anomalies the code flags.","Et un modèle de raisonnement seulement pour les anomalies signalées par le code.")]},
  {l:"compare",neutral:true,h:_("Bigger model or right model?","Plus gros modèle ou bon modèle ?"),
   left:{h:_("Worth a larger or reasoning model","Justifie un modèle plus puissant"),items:_(["Analysis with trade-offs","Multi-step calculations to explain","High-stakes drafts"],["Analyse avec arbitrages","Calculs en plusieurs étapes à expliquer","Textes à fort enjeu"])},
   right:{h:_("A small model is enough","Un modèle léger suffit"),items:_(["Sorting comments into themes","Extracting fixed fields from forms","High volumes where cost matters"],["Classer des commentaires par thème","Extraire des champs fixes de formulaires","Gros volumes où le coût compte"])}}]},
 {k:"match",q:_("Match each Orvella task to the model type that fits it best.","Associez chaque tâche d’Orvella au type de modèle le plus adapté."),
  pairs:_([["Group 3,000 survey comments into 8 themes","Small model"],["Compare two decarbonisation options with figures","Reasoning model"],["Read consumption off scanned meter photos","Multimodal model"],["Redraft a supplier letter in a warmer tone","General chat model"]],[["Classer 3 000 commentaires en 8 thèmes","Modèle léger"],["Comparer deux options de décarbonation chiffrées","Modèle de raisonnement"],["Lire des consommations sur des photos de compteurs","Modèle multimodal"],["Réécrire une lettre fournisseur sur un ton plus chaleureux","Modèle de conversation"]]),
  w:_("Volume and simple categories suit a small model; weighing options with numbers suits a reasoning model; images need a multimodal model; tone and drafting are what general chat models do best.","Le volume et des catégories simples conviennent à un modèle léger ; peser des options chiffrées, à un modèle de raisonnement ; les images exigent un modèle multimodal ; le ton et la rédaction sont le point fort des modèles de conversation.")},
 {k:"mcq",q:_("Why should the invoice totals be checked in code rather than by the model?","Pourquoi vérifier les totaux des factures en code plutôt qu’avec le modèle ?"),
  o:_(["Code computes exactly; a model predicts digits","Code is always cheaper than any model","Models cannot read numbers at all","Auditors refuse any use of AI on invoices"],["Le code calcule exactement ; le modèle prédit des chiffres","Le code coûte toujours moins qu’un modèle","Les modèles ne savent pas lire les nombres","Les auditeurs refusent toute IA sur les factures"]),a:0,
  w:_("A model can read numbers well but produces each digit by prediction, so sums over many lines can drift. Code gives an exact, repeatable result an auditor can rerun.","Un modèle lit bien les nombres mais produit chaque chiffre par prédiction : une somme sur de nombreuses lignes peut dériver. Le code donne un résultat exact et reproductible, qu’un auditeur peut relancer.")}
 ]},
{id:"aifm1l4",min:10,t:_("Settings and cost","Réglages et coût"),
 goals:_(["Read a usage price per million tokens","Estimate the monthly cost of a task","Explain temperature and when to lower it"],["Lire un prix d’usage par million de jetons","Estimer le coût mensuel d’une tâche","Expliquer la température et quand la baisser"]),
 steps:[
 {k:"vis",v:"deck",h:_("What a task really costs","Ce que coûte vraiment une tâche"),
  slides:[
  {l:"big",kick:_("How usage is priced","Comment l’usage est facturé"),big:_("Through an API, providers charge per million tokens, and output tokens usually cost several times more than input tokens. Business chat plans charge per seat, with usage limits.","Par API, les fournisseurs facturent au million de jetons, et les jetons de sortie coûtent en général plusieurs fois plus que ceux d’entrée. Les offres de conversation pour entreprises facturent par utilisateur, avec des plafonds."),sub:_("Prices fall often. Check the provider’s current price page and note the date.","Les prix baissent souvent. Consultez la page tarifaire du fournisseur et notez la date.")},
  {l:"sim",h:_("Estimate a monthly bill (example prices)","Estimer une facture mensuelle (prix d’exemple)"),
   inputs:[{k:"n",lab:_("Documents per month","Documents par mois"),min:50,max:2000,step:50,v:400},{k:"i",lab:_("Input tokens per document","Jetons d’entrée par document"),min:500,max:20000,step:500,v:3000},{k:"o",lab:_("Output tokens per document","Jetons de sortie par document"),min:100,max:3000,step:100,v:500},{k:"pi",lab:_("Input price, $ per million","Prix d’entrée, $ par million"),min:0.1,max:15,step:0.1,v:3},{k:"po",lab:_("Output price, $ per million","Prix de sortie, $ par million"),min:0.5,max:75,step:0.5,v:15}],
   outs:[{lab:_("Monthly cost","Coût mensuel"),f:"n*(i*pi+o*po)/1000000",d:2,unit:"$",max:60}]},
  {l:"compare",neutral:true,h:_("Temperature","La température"),
   left:{h:_("Low (about 0 to 0.3)","Basse (environ 0 à 0,3)"),items:_(["More predictable wording","Suits extraction, sorting, figures","Same input, near-identical output"],["Formulation plus prévisible","Convient à l’extraction, au tri, aux chiffres","Même entrée, sortie quasi identique"])},
   right:{h:_("Higher (about 0.7 to 1)","Plus haute (environ 0,7 à 1)"),items:_(["More varied wording","Suits brainstorming angles or titles","More drift and invention"],["Formulation plus variée","Convient au remue-méninges","Plus de dérive et d’invention"])}},
  {l:"flow",h:_("Before you scale a task","Avant de généraliser une tâche"),steps:[
   {h:_("Pilot","Test"),p:_("Run it on 10 real examples.","Lancez-la sur 10 cas réels.")},
   {h:_("Measure","Mesure"),p:_("Read tokens in and out on the usage page.","Relevez les jetons entrants et sortants.")},
   {h:_("Multiply","Calcul"),p:_("By monthly volume and today’s price.","Par le volume mensuel et le prix du jour.")},
   {h:_("Add people","Temps humain"),p:_("Count the time spent checking output.","Comptez le temps de vérification.")}]}]},
 {k:"num",q:_("Salma will summarise 400 supplier replies a month: about 3,000 input tokens and 500 output tokens each. Example prices: $3 per million input tokens and $15 per million output tokens. What is the monthly cost in dollars?","Salma résumera 400 réponses fournisseurs par mois : environ 3 000 jetons d’entrée et 500 de sortie chacune. Prix d’exemple : 3 $ par million de jetons d’entrée et 15 $ par million de sortie. Quel est le coût mensuel en dollars ?"),a:6.6,tol:0.2,unit:_("$","$"),
  h:_("Per document: 3,000 × 3 + 500 × 15, divided by 1,000,000. Then × 400.","Par document : 3 000 × 3 + 500 × 15, divisé par 1 000 000. Puis × 400."),
  w:_("(9,000 + 7,500) ÷ 1,000,000 = $0.0165 per reply, × 400 = $6.60 a month. The token bill is small; the real cost is the analyst time spent checking 400 summaries.","(9 000 + 7 500) ÷ 1 000 000 = 0,0165 $ par réponse, × 400 = 6,60 $ par mois. La facture de jetons est faible ; le vrai coût, c’est le temps passé à vérifier 400 résumés.")},
 {k:"mcq",q:_("Karim extracts amounts from invoices. Which temperature setting fits?","Karim extrait des montants de factures. Quelle température convient ?"),
  o:_(["Low, for consistent and literal output","High, so it tries several readings","Any value: it only changes speed","Medium, to balance length and style"],["Basse, pour une sortie constante et littérale","Haute, pour qu’il essaie plusieurs lectures","Peu importe : elle ne change que la vitesse","Moyenne, pour équilibrer longueur et style"]),a:0,
  w:_("Extraction needs the same answer every time. A high temperature adds variety, which is useful for ideas and harmful for figures; temperature has nothing to do with speed.","L’extraction exige la même réponse à chaque fois. Une température haute ajoute de la variété : utile pour des idées, nuisible pour des chiffres. Elle n’a rien à voir avec la vitesse.")},
 {k:"multi",q:_("Which costs belong in the business case for Salma’s summaries?","Quels coûts entrent dans l’analyse de rentabilité des résumés de Salma ?"),
  o:_(["Token usage at current prices","Analyst time spent checking summaries","Seat licences if a business plan is used","The provider’s cost of training the model"],["Les jetons consommés au prix actuel","Le temps d’analyste passé à vérifier","Les licences si une offre entreprise est utilisée","Le coût d’entraînement du modèle pour le fournisseur"]),a:[0,1,2],
  w:_("Usage, licences and checking time are Orvella’s costs. The provider’s training cost is already built into its prices and is not a separate line for the customer.","Usage, licences et temps de vérification sont des coûts d’Orvella. Le coût d’entraînement du fournisseur est déjà intégré à ses prix et n’est pas une ligne à part pour le client.")}
 ]}
],
quiz:[
 {q:_("A language model writes an answer by…","Un modèle de langage rédige une réponse en…"),o:_(["Predicting the next token again and again","Looking the answer up in a fixed database","Copying the closest web page it stored","Running a search before every sentence"],["Prédisant le jeton suivant, encore et encore","Cherchant la réponse dans une base fixe","Copiant la page web la plus proche","Lançant une recherche avant chaque phrase"]),a:0,w:_("Prediction is the core mechanism; search is an optional tool some products add.","La prédiction est le mécanisme de base ; la recherche est un outil que certains produits ajoutent.")},
 {q:_("About how many English words fit in 4,000 tokens?","Combien de mots anglais tiennent environ dans 4 000 jetons ?"),o:_(["About 3,000","About 4,000","About 1,000","About 6,000"],["Environ 3 000","Environ 4 000","Environ 1 000","Environ 6 000"]),a:0,w:_("4,000 × 0.75 = 3,000 words.","4 000 × 0,75 = 3 000 mots.")},
 {q:_("Which model type suits sorting 5,000 short comments into fixed themes?","Quel type de modèle pour classer 5 000 commentaires courts en thèmes fixes ?"),o:_(["A small model","A reasoning model","An image model","The largest model available"],["Un modèle léger","Un modèle de raisonnement","Un modèle d’image","Le plus gros modèle disponible"]),a:0,w:_("Simple categories at volume: a small model is accurate enough and far cheaper.","Catégories simples en volume : un modèle léger est assez précis et bien moins cher.")},
 {q:_("Output tokens, compared with input tokens, are usually…","Par rapport aux jetons d’entrée, les jetons de sortie sont en général…"),o:_(["Several times more expensive","Free of charge","Exactly the same price","Billed per page instead"],["Plusieurs fois plus chers","Gratuits","Exactement au même prix","Facturés à la page"]),a:0,w:_("Check the current price page: output usually costs three to five times more.","Vérifiez la page tarifaire : la sortie coûte en général trois à cinq fois plus.")},
 {q:_("A long chat starts ignoring an early rule. The most likely cause is…","Une longue conversation ignore une règle donnée au début. La cause la plus probable…"),o:_(["The rule lost weight in a crowded context","The model decided to disobey","The rule was deleted by the provider","Rules expire after one hour"],["La règle pèse moins dans un contexte chargé","Le modèle a décidé de désobéir","Le fournisseur a supprimé la règle","Les règles expirent au bout d’une heure"]),a:0,w:_("Restate the rule in a fresh, shorter context.","Reformulez la règle dans un contexte neuf et plus court.")}
]};
})();
