/* AI track, course 1: Working professionally with LLMs. Dec 2026.
   Case: Brightwater Advisory, a 120-person sustainability and supply chain consultancy in Amsterdam. The learner is its new AI lead.
   Vendor-neutral; tool features change fast, so the course teaches durable practice. */
(function(){
const _=(en,fr)=>({en,fr});
const NOOR={name:_("Noor Haddad","Noor Haddad"),role:_("Managing partner","Associée gérante"),c:"#8A4FA8"};
const TOMAS={name:_("Tomás Reyes","Tomás Reyes"),role:_("IT and security lead","Responsable informatique et sécurité"),c:"#3F6FB5"};
const PRIYA={name:_("Priya Nair","Priya Nair"),role:_("Senior consultant","Consultante senior"),c:"#2E8B6E"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"ai1m1",t:_("The right tool, used safely","Le bon outil, utilisé en sécurité"),
lessons:[
{id:"ai1m1l1",min:9,t:_("What a professional AI setup looks like","À quoi ressemble un usage professionnel de l’IA"),
 goals:_(["Tell consumer from business AI plans","Classify information before pasting it","Know the EU AI literacy duty"],["Distinguer offres grand public et professionnelles","Classer l’information avant de la coller","Connaître l’obligation européenne de maîtrise de l’IA"]),
 steps:[
 {k:"vis",v:"deck",h:_("Monday at Brightwater","Lundi chez Brightwater"),
  intro:_("Brightwater Advisory has 120 consultants in Amsterdam. Half of them already use AI assistants, each with a personal account. A consultant pasted a client’s draft annual report into a free chatbot last week. You have just been named AI lead.","Brightwater Advisory compte 120 consultants à Amsterdam. La moitié utilisent déjà des assistants IA, chacun avec un compte personnel. La semaine dernière, un consultant a collé le projet de rapport annuel d’un client dans un chatbot gratuit. Vous venez d’être nommé responsable IA."),
  slides:[
  {l:"dialog",scene:_("Partners’ meeting","Réunion des associés"),lines:[
   say(NOOR,"Should we just ban AI until we understand it?","Faut-il simplement interdire l’IA jusqu’à ce qu’on la comprenne ?"),
   say(TOMAS,"A ban pushes people to their phones. I would rather give them a company account with the right settings.","Une interdiction pousse les gens vers leur téléphone. Je préfère leur donner un compte entreprise bien paramétré."),
   you("And a one-page rule on what can go in, plus training. The EU AI Act already expects staff who use AI to have enough AI literacy.","Et une règle d’une page sur ce qu’on peut y mettre, plus une formation. Le règlement européen sur l’IA attend déjà des salariés qui l’utilisent une maîtrise suffisante de l’IA.")]},
  {l:"compare",neutral:true,h:_("Personal accounts versus a business plan","Comptes personnels contre offre professionnelle"),
   left:{h:_("Personal or free accounts","Comptes personnels ou gratuits"),items:_(["Data use depends on each person’s settings","No central control or audit trail","Nobody knows what was shared"],["L’usage des données dépend des réglages de chacun","Aucun contrôle central ni traçabilité","Personne ne sait ce qui a été partagé"])},
   right:{h:_("Business or enterprise plans","Offres professionnelles ou entreprise"),items:_(["Contract terms: data typically not used for training","Single sign-on, admin controls, retention settings","Check the terms of each provider"],["Clauses contractuelles : données en général non utilisées pour l’entraînement","Authentification unique, contrôles d’administration, durée de conservation","Vérifier les conditions de chaque fournisseur"])}},
  {l:"big",kick:_("Already in force","Déjà en vigueur"),big:_("Since 2 February 2025, the EU AI Act asks providers and deployers of AI systems to ensure a sufficient level of AI literacy among the staff who use them.","Depuis le 2 février 2025, le règlement européen sur l’IA demande aux fournisseurs et utilisateurs professionnels de systèmes d’IA d’assurer une maîtrise suffisante de l’IA chez le personnel qui s’en sert."),sub:_("Training like this course is one way to show it.","Une formation comme ce cours est une façon de le démontrer.")}]},
 {k:"sort",q:_("Brightwater’s draft rule. Where does each item go?","Le projet de règle de Brightwater. Où va chaque élément ?"),cats:_(["Fine in the company AI tool","Never without approval"],["Possible dans l’outil IA de l’entreprise","Jamais sans accord"]),
  items:[[_("A public sustainability report you are analysing","Un rapport de durabilité public que vous analysez"),0],[_("A client’s unpublished financial results","Les résultats financiers non publiés d’un client"),1],[_("Your own draft of a training slide","Votre propre projet de diapositive de formation"),0],[_("Employee health records from a client audit","Des données de santé de salariés issues d’un audit client"),1]],
  w:_("Classify first: public, internal, confidential, personal or special category data. The more sensitive, the stricter the conditions.","Classez d’abord : public, interne, confidentiel, personnel ou données sensibles. Plus c’est sensible, plus les conditions sont strictes.")},
 {k:"mcq",q:_("What is the best first move for Brightwater?","Quelle est la meilleure première décision pour Brightwater ?"),
  o:_(["A company account, a clear rule and training","A total ban on AI tools","Letting everyone use what they like","Waiting for perfect regulation"],["Un compte entreprise, une règle claire et une formation","Une interdiction totale des outils d’IA","Laisser chacun utiliser ce qu’il veut","Attendre une réglementation parfaite"]),a:0,
  w:_("Bans tend to drive “shadow AI”. A sanctioned tool with clear limits is safer and more productive.","Les interdictions favorisent l’« IA de l’ombre ». Un outil autorisé avec des limites claires est plus sûr et plus productif.")}
 ]},
{id:"ai1m1l2",min:9,t:_("Picking the right capability for the job","Choisir la bonne capacité pour la tâche"),
 goals:_(["Know what context windows and knowledge cutoffs mean","Use tools like search, files and code","Match the model to the task"],["Comprendre fenêtre de contexte et date de coupure","Utiliser recherche, fichiers et code","Adapter le modèle à la tâche"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four things that change the answer","Quatre éléments qui changent la réponse"),
  slides:[
  {l:"icons",h:_("Before you type","Avant d’écrire"),items:[
   {ic:"clock",h:_("Knowledge cutoff","Date de coupure"),p:_("The model’s training stops at a date. Recent facts need web search or your documents.","L’entraînement du modèle s’arrête à une date. Les faits récents demandent la recherche web ou vos documents.")},
   {ic:"doc",h:_("Context window","Fenêtre de contexte"),p:_("How much text it can consider at once: long reports may fit, whole archives do not.","La quantité de texte prise en compte d’un coup : un long rapport peut tenir, des archives entières non.")},
   {ic:"search",h:_("Tools","Outils"),p:_("Web search, file reading, code execution and connectors to your apps.","Recherche web, lecture de fichiers, exécution de code et connecteurs vers vos applications.")},
   {ic:"scale",h:_("Model size and mode","Taille et mode du modèle"),p:_("Fast models for simple drafting; deeper reasoning modes for analysis and hard problems.","Modèles rapides pour la rédaction simple ; modes de raisonnement approfondi pour l’analyse et les problèmes difficiles.")}]}]},
 {k:"match",q:_("Match each task to the capability it needs most.","Associez chaque tâche à la capacité dont elle a le plus besoin."),
  pairs:_([["Summarize news on a regulation passed last week","Web search"],["Compute the average emission intensity from a 4,000-row spreadsheet","Code execution"],["Compare two 80-page client reports","A large context window"],["Rewrite a short email more politely","A fast, lighter model"]],[["Résumer l’actualité d’un règlement adopté la semaine dernière","Recherche web"],["Calculer l’intensité moyenne d’émissions d’un tableur de 4 000 lignes","Exécution de code"],["Comparer deux rapports clients de 80 pages","Une grande fenêtre de contexte"],["Reformuler poliment un court courriel","Un modèle rapide et léger"]]),
  w:_("Language models are weak at exact arithmetic on large data. Letting them write and run code gives exact, checkable results.","Les modèles de langage calculent mal sur de grands volumes. Leur faire écrire et exécuter du code donne des résultats exacts et vérifiables.")},
 {k:"mcq",q:_("Priya asks the assistant, with no tools, for “the latest CSRD thresholds”. What is the risk?","Priya demande à l’assistant, sans outils, « les derniers seuils de la CSRD ». Quel est le risque ?"),
  o:_(["An outdated answer stated with confidence","None, models always know current law","It will refuse to answer the question","It will ask her to log in again first"],["Une réponse périmée, donnée avec assurance","Aucun, les modèles connaissent toujours le droit","Il refusera de répondre à la question","Il lui demandera d’abord de se reconnecter"]),a:0,
  w:_("Rules like the CSRD changed after many models were trained. Turn on search or give it the official text, then check the source.","Des règles comme la CSRD ont changé après l’entraînement de nombreux modèles. Activez la recherche ou fournissez le texte officiel, puis vérifiez la source.")}
 ]}
],
quiz:[
 {q:_("Since when has the EU AI literacy duty applied?","Depuis quand l’obligation européenne de maîtrise de l’IA s’applique-t-elle ?"),o:_(["2 February 2025","2 August 2027","1 January 2024","It does not exist"],["2 février 2025","2 août 2027","1er janvier 2024","Elle n’existe pas"]),a:0,w:_("Article 4 of the AI Act.","Article 4 du règlement.")},
 {q:_("Exact maths on a big spreadsheet is best done by…","Un calcul exact sur un grand tableur se fait mieux par…"),o:_(["Letting the AI run code","Asking for a quick estimate","A lighter model","Copying numbers into chat"],["Laisser l’IA exécuter du code","Demander une estimation rapide","Un modèle plus léger","Copier les chiffres dans le chat"]),a:0,w:_("Exact and checkable.","Exact et vérifiable.")},
 {q:_("A knowledge cutoff means…","Une date de coupure signifie…"),o:_(["The model may not know recent facts","The chat closes at a fixed time","The account expires on that date","Uploaded files are deleted then"],["Le modèle peut ignorer les faits récents","Le chat s’arrête à une heure","Le compte expire","Les fichiers sont effacés"]),a:0,w:_("Use search or documents.","Utiliser la recherche ou des documents.")},
 {q:_("Unpublished client results should go…","Des résultats clients non publiés doivent aller…"),o:_(["Nowhere without approval","Into any free chatbot","Into a public forum","Into a personal account"],["Nulle part sans accord","Dans n’importe quel chatbot gratuit","Sur un forum public","Dans un compte personnel"]),a:0,w:_("Confidential data.","Données confidentielles.")}
]};

M[1]={id:"ai1m2",t:_("Prompts that work","Des requêtes qui fonctionnent"),
lessons:[
{id:"ai1m2l1",min:10,t:_("The anatomy of a good prompt","L’anatomie d’une bonne requête"),
 goals:_(["Structure a prompt","Give context and examples","Specify the output"],["Structurer une requête","Donner contexte et exemples","Préciser le format attendu"]),
 steps:[
 {k:"vis",v:"deck",h:_("Write it like a brief to a smart new colleague","Rédigez-la comme un brief à un collègue brillant qui arrive"),
  slides:[
  {l:"flow",h:_("Six parts of a strong prompt","Six parties d’une requête solide"),steps:[
   {h:_("Goal","Objectif"),p:_("What you want and why: “a memo to help the client decide…”","Ce que vous voulez et pourquoi : « une note pour aider le client à décider… »")},
   {h:_("Context","Contexte"),p:_("Audience, situation, what is already known; attach the documents.","Public, situation, ce qui est déjà connu ; joindre les documents.")},
   {h:_("Constraints","Contraintes"),p:_("Length, tone, what to avoid, which sources count.","Longueur, ton, ce qu’il faut éviter, quelles sources comptent.")},
   {h:_("Format","Format"),p:_("Headings, a table, bullet limits, language.","Titres, tableau, limites de puces, langue.")},
   {h:_("Examples","Exemples"),p:_("One good example beats three adjectives.","Un bon exemple vaut mieux que trois adjectifs.")},
   {h:_("Check","Vérification"),p:_("Ask it to flag uncertainty and list its sources.","Lui demander de signaler ses doutes et de citer ses sources.")}]},
  {l:"compare",neutral:true,h:_("Before and after","Avant et après"),
   left:{h:_("Weak","Faible"),items:_(["“Write about ESG risks for my client.”"],["« Écris sur les risques ESG de mon client. »"])},
   right:{h:_("Strong","Solide"),items:_(["“You are advising the CFO of a Dutch food retailer with 900 stores. Using the attached materiality assessment, write a one-page memo on the three ESG risks most likely to affect costs in the next two years. Plain English, no jargon, a table of risk, likely cost effect and action. Flag anything you are unsure about.”"],["« Vous conseillez le directeur financier d’un distributeur alimentaire néerlandais de 900 magasins. À partir de l’analyse de matérialité jointe, rédigez une note d’une page sur les trois risques ESG les plus susceptibles d’affecter les coûts dans les deux ans. Langage simple, sans jargon, un tableau risque, effet probable sur les coûts et action. Signalez tout point incertain. »"])}}]},
 {k:"order",q:_("Put the parts of Priya’s prompt in a logical order.","Remettez les parties de la requête de Priya dans un ordre logique."),
  items:_(["Goal: a memo to help the CFO prioritize ESG risks","Context: food retailer, 900 stores, materiality assessment attached","Constraints: one page, plain English","Format: a table of risk, cost effect and action","Check: flag uncertainty and cite the source page"],["Objectif : une note pour aider le directeur financier à prioriser les risques ESG","Contexte : distributeur alimentaire, 900 magasins, analyse de matérialité jointe","Contraintes : une page, langage simple","Format : un tableau risque, effet sur les coûts, action","Vérification : signaler les doutes et citer la page source"]),
  w:_("Order matters less than completeness, but this sequence is easy to reuse as a team template.","L’ordre compte moins que l’exhaustivité, mais cette séquence se réutilise facilement comme modèle d’équipe.")},
 {k:"spot",q:_("Tap the prompts that are likely to give weak results.","Touchez les requêtes susceptibles de donner de mauvais résultats."),
  sents:_(["Make this better.","Shorten this 900-word supplier email to under 150 words for a busy procurement director, keeping the two deadlines.","Tell me everything about sustainability.","Using the three attached audit reports, list each nonconformity with its site and date in a table."],["Améliore ça.","Raccourcis ce courriel fournisseur de 900 mots à moins de 150 mots pour une directrice achats pressée, en gardant les deux échéances.","Dis-moi tout sur la durabilité.","À partir des trois rapports d’audit joints, liste chaque non-conformité avec son site et sa date dans un tableau."]),a:[0,2],
  w:_("Vague goals give generic answers. The strong prompts state audience, limits and format.","Des objectifs vagues donnent des réponses génériques. Les bonnes requêtes précisent public, limites et format.")}
 ]},
{id:"ai1m2l2",min:9,t:_("Working in steps","Travailler par étapes"),
 goals:_(["Break big tasks into steps","Iterate instead of starting over","Save prompts as templates"],["Découper les grandes tâches","Itérer plutôt que recommencer","Enregistrer les requêtes comme modèles"]),
 steps:[
 {k:"vis",v:"deck",h:_("A conversation, not a vending machine","Une conversation, pas un distributeur"),
  slides:[
  {l:"dialog",scene:_("Priya’s desk","Bureau de Priya"),lines:[
   say(PRIYA,"I asked for a full 20-page tender response in one go. It’s generic and half the numbers are invented.","J’ai demandé une réponse d’appel d’offres de 20 pages d’un coup. C’est générique et la moitié des chiffres sont inventés."),
   you("Try it in steps: first an outline from the tender requirements, then each section with our case studies attached, then a compliance check against the requirements.","Faites-le par étapes : d’abord un plan à partir des exigences de l’appel d’offres, puis chaque section avec nos références jointes, puis une vérification de conformité aux exigences."),
   say(PRIYA,"And I review between each step.","Et je relis entre chaque étape.")]}]},
 {k:"order",q:_("Put Priya’s tender workflow in order.","Remettez le processus d’appel d’offres de Priya dans l’ordre."),
  items:_(["Extract every requirement from the tender into a checklist","Draft an outline mapped to the checklist","Write each section with relevant case studies attached","Check the draft against every requirement","Final human edit and sign-off"],["Extraire chaque exigence de l’appel d’offres dans une liste","Rédiger un plan aligné sur la liste","Rédiger chaque section avec les références pertinentes jointes","Vérifier le projet au regard de chaque exigence","Relecture humaine finale et validation"]),
  w:_("Each step is small enough to check. Errors are caught early instead of buried in 20 pages.","Chaque étape est assez petite pour être vérifiée. Les erreurs sont repérées tôt au lieu d’être noyées dans 20 pages.")},
 {k:"mcq",q:_("The first draft is close but too formal. What is the most efficient next step?","Le premier jet est proche mais trop formel. Quelle est la suite la plus efficace ?"),
  o:_(["Ask for that change in the same chat","Start a new chat from scratch","Rewrite it all by hand","Accept it as it is"],["Demander cette correction dans le même chat","Recommencer dans un nouveau chat vierge","Tout réécrire soi-même à la main","L’accepter tel quel et l’envoyer"]),a:0,
  w:_("Specific feedback on a draft (“less formal, shorter paragraphs, keep the table”) is faster than starting over.","Un retour précis sur un brouillon (« moins formel, paragraphes plus courts, garder le tableau ») est plus rapide que de recommencer.")}
 ]}
],
quiz:[
 {q:_("Which part makes a prompt most specific?","Quelle partie rend une requête la plus précise ?"),o:_(["Context with audience and documents","A polite greeting at the start","Capital letters on key words","Repeating the request twice"],["Le contexte avec public et documents","Une formule de politesse au début","Des majuscules sur les mots clés","Répéter deux fois la demande"]),a:0,w:_("Context drives quality.","Le contexte fait la qualité.")},
 {q:_("“Make this better” is weak because…","« Améliore ça » est faible car…"),o:_(["It gives no goal or criteria","It is far too long to read","It sounds a little impolite","It is written in English"],["Il ne donne ni objectif ni critère","Il est bien trop long à lire","Il paraît un peu impoli","Il est rédigé en anglais"]),a:0,w:_("Better for whom, how?","Mieux pour qui, comment ?")},
 {q:_("Big documents are best produced…","Les gros documents se produisent mieux…"),o:_(["In checked steps","In one single prompt","Without any review","By copying a competitor"],["Par étapes vérifiées","En une seule requête","Sans relecture","En copiant un concurrent"]),a:0,w:_("Outline, sections, check.","Plan, sections, vérification.")},
 {q:_("One good example in a prompt…","Un bon exemple dans une requête…"),o:_(["Often beats several adjectives","Usually confuses the model","Is never useful in practice","Breaks most providers’ rules"],["Vaut souvent mieux que plusieurs adjectifs","Embrouille en général le modèle","N’est jamais utile en pratique","Enfreint les règles des fournisseurs"]),a:0,w:_("Show, don’t tell.","Montrer plutôt que dire.")}
]};

M[2]={id:"ai1m3",t:_("Trust, but verify","Faire confiance, mais vérifier"),
lessons:[
{id:"ai1m3l1",min:10,t:_("Catching hallucinations","Repérer les hallucinations"),
 goals:_(["Recognize typical errors","Check facts, numbers and citations","Stay accountable for the output"],["Reconnaître les erreurs typiques","Vérifier faits, chiffres et citations","Rester responsable du résultat"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fluent is not the same as right","Fluide ne veut pas dire juste"),
  slides:[
  {l:"icons",h:_("Typical errors","Erreurs typiques"),items:[
   {ic:"x",h:_("Invented sources","Sources inventées"),p:_("Plausible titles, authors or links that do not exist.","Titres, auteurs ou liens plausibles qui n’existent pas.")},
   {ic:"chart",h:_("Wrong numbers","Chiffres faux"),p:_("Rounded, mixed up or calculated wrongly.","Arrondis, mélangés ou mal calculés.")},
   {ic:"clock",h:_("Outdated facts","Faits périmés"),p:_("Rules, roles or prices that have changed.","Règles, fonctions ou prix qui ont changé.")},
   {ic:"alert",h:_("Overconfidence","Excès d’assurance"),p:_("Same confident tone whether right or wrong.","Le même ton assuré, juste ou faux.")}]},
  {l:"dialog",scene:_("Before sending a client memo","Avant d’envoyer une note client"),lines:[
   say(NOOR,"The memo cites a 2025 EU study saying 63% of companies missed their targets. Can you send me the link?","La note cite une étude européenne de 2025 selon laquelle 63 % des entreprises ont manqué leurs objectifs. Vous m’envoyez le lien ?"),
   say(PRIYA,"I searched. The study doesn’t exist.","J’ai cherché. L’étude n’existe pas."),
   you("Then it comes out, and we add a rule: no figure goes to a client unless someone has opened the source.","Alors on la retire, et on ajoute une règle : aucun chiffre ne part chez un client sans que quelqu’un ait ouvert la source.")]}]},
 {k:"multi",q:_("Which checks should happen before an AI-assisted memo goes to a client?","Quels contrôles faire avant qu’une note préparée avec l’IA parte chez un client ?"),
  o:_(["Open every cited source","Recalculate key numbers","Check dates of rules and figures","Trust it if the tone is confident"],["Ouvrir chaque source citée","Recalculer les chiffres clés","Vérifier la date des règles et chiffres","Lui faire confiance si le ton est assuré"]),a:[0,1,2],
  w:_("The consultant who sends the memo is accountable, not the tool.","Le consultant qui envoie la note est responsable, pas l’outil.")},
 {k:"spot",q:_("A draft paragraph from the assistant. Tap the sentences you must verify before use.","Un paragraphe rédigé par l’assistant. Touchez les phrases à vérifier avant usage."),
  sents:_(["According to a 2025 McKinsey study, 71% of retailers have set net zero targets.","Scope 3 emissions often make up the largest share of a retailer’s footprint.","The CSRD requires all companies with over 250 employees to report from 2026.","Engaging suppliers early tends to make data collection easier."],["Selon une étude McKinsey de 2025, 71 % des distributeurs ont fixé des objectifs net zéro.","Les émissions du scope 3 représentent souvent la plus grande part de l’empreinte d’un distributeur.","La CSRD impose à toutes les entreprises de plus de 250 salariés de publier dès 2026.","Associer les fournisseurs tôt facilite en général la collecte de données."]),a:[0,2],
  w:_("Specific statistics with a named source, and specific legal thresholds, are exactly what models get wrong. The CSRD scope was in fact cut back sharply by the 2026 Omnibus.","Les statistiques précises attribuées à une source, et les seuils légaux, sont précisément ce que les modèles se trompent. Le champ de la CSRD a d’ailleurs été fortement réduit par l’Omnibus de 2026.")}
 ]},
{id:"ai1m3l2",min:10,t:_("Capstone: a client memo you can sign","Projet final : une note client que vous pouvez signer"),
 goals:_(["Run the full workflow","Document what AI did","Decide what to disclose"],["Mener tout le processus","Documenter le rôle de l’IA","Décider de ce qu’il faut divulguer"]),
 steps:[
 {k:"vis",v:"deck",h:_("From request to signed memo","De la demande à la note signée"),
  slides:[
  {l:"flow",h:_("Brightwater’s standard workflow","Le processus standard de Brightwater"),steps:[
   {h:_("Classify","Classer"),p:_("Can this information go into the company tool?","Ces informations peuvent-elles aller dans l’outil de l’entreprise ?")},
   {h:_("Brief","Briefer"),p:_("Goal, context, constraints, format, documents attached.","Objectif, contexte, contraintes, format, documents joints.")},
   {h:_("Draft in steps","Rédiger par étapes"),p:_("Outline, sections, revisions.","Plan, sections, révisions.")},
   {h:_("Verify","Vérifier"),p:_("Sources opened, numbers recalculated, dates checked.","Sources ouvertes, chiffres recalculés, dates vérifiées.")},
   {h:_("Own it","Assumer"),p:_("A consultant edits, signs and is accountable.","Un consultant relit, signe et en répond.")}]}]},
 {k:"mcq",q:_("A client contract says Brightwater must disclose any use of AI on deliverables. What should the memo include?","Le contrat d’un client impose de signaler tout usage de l’IA dans les livrables. Que doit contenir la note ?"),
  o:_(["A short note on how AI was used","Nothing, since a human signed it","A claim that no AI was used","The full chat history"],["Une courte mention de l’usage de l’IA","Rien, puisqu’un humain l’a signée","Une affirmation qu’aucune IA n’a servi","Tout l’historique du chat"]),a:0,
  w:_("Follow the contract. Even without one, a brief, honest note builds trust, for example “drafted with AI assistance, reviewed and verified by the team”.","Respectez le contrat. Même sans clause, une mention brève et honnête crée la confiance, par exemple « rédigé avec l’aide de l’IA, relu et vérifié par l’équipe ».")},
 {k:"fill",q:_("Complete Brightwater’s one-line AI rule.","Complétez la règle IA d’une ligne de Brightwater."),
  text:_("Use only the {0} AI tool, never paste {1} data without approval, {2} every fact and figure, and remember that the {3} is accountable.","N’utiliser que l’outil IA de l’{0}, ne jamais coller de données {1} sans accord, {2} chaque fait et chiffre, et se rappeler que le {3} est responsable."),
  bank:_(["company","confidential","verify","consultant","personal","public","guess","tool"],["entreprise","confidentielles","vérifier","consultant","personnel","publiques","deviner","outil"]),a:[0,1,2,3],
  w:_("A rule people can remember is a rule people follow.","Une règle qu’on retient est une règle qu’on applique.")}
 ]}
],
quiz:[
 {q:_("An AI-cited study you cannot find should be…","Une étude citée par l’IA que vous ne trouvez pas doit être…"),o:_(["Removed","Kept if plausible","Rounded","Moved to a footnote"],["Retirée","Gardée si plausible","Arrondie","Mise en note de bas de page"]),a:0,w:_("Likely invented.","Probablement inventée.")},
 {q:_("Who is accountable for an AI-assisted memo?","Qui est responsable d’une note préparée avec l’IA ?"),o:_(["The person who sends it","The AI model’s provider","Nobody, it is automatic","The client who receives it"],["La personne qui l’envoie","Le fournisseur d’IA","Personne","Le client"]),a:0,w:_("Human accountability.","Responsabilité humaine.")},
 {q:_("Which output is most likely to be wrong?","Quel résultat est le plus susceptible d’être faux ?"),o:_(["A precise statistic with a named source","A general explanation of a concept","A sentence rewritten for clarity","A summary of a text you supplied"],["Une statistique précise attribuée à une source","Une explication générale d’un concept","Une phrase reformulée pour plus de clarté","Le résumé d’un texte que vous avez fourni"]),a:0,w:_("Check specifics.","Vérifier le précis.")},
 {q:_("Confident tone means…","Un ton assuré signifie…"),o:_(["Nothing about accuracy","The answer is right","The model checked it","It used search"],["Rien quant à l’exactitude","Que la réponse est juste","Que le modèle a vérifié","Qu’il a fait une recherche"]),a:0,w:_("Same tone, right or wrong.","Même ton, juste ou faux.")}
]};

const EX=[
{q:_("What is the main risk of staff using personal AI accounts for client work?","Quel est le principal risque si le personnel utilise des comptes IA personnels pour le travail client ?"),o:_(["No control over what data is shared","Staff type more slowly","Higher electricity bills for the firm","Fewer internal emails"],["Aucun contrôle sur les données partagées","Une frappe plus lente","Une facture d’électricité plus élevée","Moins de courriels"]),a:0,w:_("Shadow AI.","IA de l’ombre.")},
{q:_("Since 2 February 2025, what does the EU AI Act expect of organizations using AI?","Depuis le 2 février 2025, qu’attend le règlement européen sur l’IA des organisations qui l’utilisent ?"),o:_(["Sufficient AI literacy among staff","A ban on chatbots","Registering every prompt","Using EU models only"],["Une maîtrise suffisante de l’IA chez le personnel","L’interdiction des chatbots","L’enregistrement de chaque requête","L’usage exclusif de modèles européens"]),a:0,w:_("Article 4.","Article 4.")},
{q:_("Which information should never go into an AI tool without approval?","Quelles informations ne doivent jamais aller dans un outil d’IA sans accord ?"),o:_(["Unpublished client financials","Employee health data","Client trade secrets","A public annual report"],["Des résultats clients non publiés","Des données de santé de salariés","Des secrets d’affaires clients","Un rapport annuel public"]),a:[0,1,2],w:_("Public reports are fine.","Les rapports publics conviennent.")},
{q:_("What does a model’s knowledge cutoff mean?","Que signifie la date de coupure d’un modèle ?"),o:_(["It may not know recent events","It stops working at a set time","It forgets your chat","It deletes files"],["Il peut ignorer les événements récents","Il s’arrête à une heure fixe","Il oublie votre conversation","Il efface les fichiers joints"]),a:0,w:_("Use search or documents.","Recherche ou documents.")},
{q:_("Which capability suits exact calculations on a large dataset?","Quelle capacité convient aux calculs exacts sur un grand jeu de données ?"),o:_(["Code execution","A short prompt","Image generation","Voice mode"],["L’exécution de code","Une requête courte","La génération d’images","Le mode vocal"]),a:0,w:_("Exact and checkable.","Exact et vérifiable.")},
{q:_("Comparing two 80-page reports needs mainly…","Comparer deux rapports de 80 pages demande surtout…"),o:_(["A large context window","Image tools","A faster keyboard","A new account"],["Une grande fenêtre de contexte","Des outils d’image","Un clavier plus rapide","Un nouveau compte"]),a:0,w:_("Enough room for both.","Assez de place pour les deux.")},
{q:_("Which elements make a strong prompt?","Quels éléments font une requête solide ?"),o:_(["A clear goal","Context and documents","The output format","Capital letters for emphasis"],["Un objectif clair","Contexte et documents","Le format attendu","Des majuscules pour insister"]),a:[0,1,2],w:_("Plus constraints and examples.","Plus contraintes et exemples.")},
{q:_("Why is “Write about ESG risks” a weak prompt?","Pourquoi « Écris sur les risques ESG » est-elle une requête faible ?"),o:_(["No audience, goal or format","It is too detailed","It uses the word ESG","It is too polite"],["Ni public, ni objectif, ni format","Elle est trop détaillée","Elle utilise le mot ESG","Elle est trop polie"]),a:0,w:_("Generic in, generic out.","Générique à l’entrée, générique à la sortie.")},
{q:_("How should a 20-page tender response be produced with AI?","Comment produire une réponse d’appel d’offres de 20 pages avec l’IA ?"),o:_(["In steps, with checks between them","In one prompt","Without reading the tender","By copying last year’s text"],["Par étapes, avec des contrôles","En une seule requête","Sans lire l’appel d’offres","En copiant le texte de l’an dernier"]),a:0,w:_("Requirements, outline, sections, check.","Exigences, plan, sections, contrôle.")},
{q:_("A draft is nearly right but too long. What is most efficient?","Un brouillon est presque bon mais trop long. Que faire le plus efficacement ?"),o:_(["Ask for a shorter version in the same chat","Start again in a brand-new chat","Stop using AI for this kind of task","Send it as it is anyway"],["Demander une version plus courte dans le même chat","Recommencer dans un tout nouveau chat","Renoncer à l’IA pour ce type de tâche","L’envoyer quand même tel quel"]),a:0,w:_("Iterate.","Itérer.")},
{q:_("Which is a typical AI error?","Laquelle est une erreur typique de l’IA ?"),o:_(["Invented sources","Refusing all requests","Typing too slowly","Deleting the chat"],["Des sources inventées","Refuser toutes les demandes","Écrire trop lentement","Effacer le chat"]),a:0,w:_("Plausible but fake.","Plausibles mais fausses.")},
{q:_("An AI-cited study cannot be found. What do you do?","Une étude citée par l’IA est introuvable. Que faites-vous ?"),o:_(["Remove the claim","Keep it, it sounds right","Ask the AI to confirm","Round the figure"],["Retirer l’affirmation","La garder, elle sonne juste","Demander confirmation à l’IA","Arrondir le chiffre"]),a:0,w:_("The model may confirm its own error.","Le modèle peut confirmer sa propre erreur.")},
{q:_("Which statements most need checking?","Quelles affirmations faut-il le plus vérifier ?"),o:_(["Statistics with named sources","Legal thresholds and dates","Quotes attributed to people","General advice on clarity"],["Les statistiques attribuées à une source","Les seuils légaux et dates","Les citations attribuées à des personnes","Les conseils généraux de clarté"]),a:[0,1,2],w:_("Specifics fail most.","Le précis échoue le plus.")},
{q:_("Who is accountable for a deliverable drafted with AI?","Qui est responsable d’un livrable rédigé avec l’IA ?"),o:_(["The professional who signs it","The AI model’s provider","The IT department","No one in particular"],["Le professionnel qui le signe","Le fournisseur d’IA","Le service informatique","Personne"]),a:0,w:_("Human accountability.","Responsabilité humaine.")},
{q:_("What does a confident tone in an AI answer tell you?","Que vous dit un ton assuré dans une réponse d’IA ?"),o:_(["Nothing about accuracy","That it is verified","That it used search","That it is recent"],["Rien sur l’exactitude","Qu’elle est vérifiée","Qu’il a cherché","Qu’elle est récente"]),a:0,w:_("Check anyway.","Vérifier quand même.")},
{q:_("A contract requires disclosure of AI use. What should a deliverable include?","Un contrat impose de signaler l’usage de l’IA. Que doit contenir un livrable ?"),o:_(["A short note on how AI was used","Nothing at all is needed","A statement that no AI was used","The complete chat log"],["Une courte mention de l’usage de l’IA","Rien","Une déclaration d’absence d’IA","Tout le journal du chat"]),a:0,w:_("Honest and brief.","Honnête et brève.")},
{q:_("Why do bans on AI tools often fail?","Pourquoi les interdictions d’outils d’IA échouent-elles souvent ?"),o:_(["People use them anyway on personal devices","AI cannot be blocked on a network","Bans are illegal under EU law","Bans cost far too much to enforce"],["Les gens les utilisent quand même sur leurs appareils","L’IA ne peut pas être bloquée sur un réseau","Les interdictions sont illégales en droit européen","Elles coûtent bien trop cher à faire respecter"]),a:0,w:_("Shadow AI grows.","L’IA de l’ombre se développe.")},
{q:_("What do business AI plans typically offer?","Qu’offrent en général les offres IA professionnelles ?"),o:_(["Admin controls and data terms","Unlimited free use for staff families","Guaranteed correct answers","No need for training"],["Contrôles d’administration et clauses sur les données","Un usage gratuit pour les familles des salariés","Des réponses dont l’exactitude est garantie","La fin de tout besoin de formation"]),a:0,w:_("Check each provider’s terms.","Vérifier les conditions de chaque fournisseur.")},
{q:_("What should a team do with prompts that work well?","Que doit faire une équipe des requêtes qui fonctionnent bien ?"),o:_(["Save them as shared templates","Delete them after use","Keep them to yourself","Use each one only once"],["Les enregistrer comme modèles partagés","Les supprimer","Les garder secrètes","Ne les utiliser qu’une fois"]),a:0,w:_("Reuse saves time.","La réutilisation fait gagner du temps.")},
{q:_("What is the first step of Brightwater’s workflow?","Quelle est la première étape du processus de Brightwater ?"),o:_(["Classify the information","Write the prompt","Send the memo to the client","Pick the memo’s font"],["Classer l’information","Rédiger la requête","Envoyer la note","Choisir une police"]),a:0,w:_("Can it go into the tool?","Peut-elle aller dans l’outil ?")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.ai1={id:"ai1",label:_("AI TRACK · COURSE 1","PARCOURS IA · COURS 1"),
 t:_("Working Professionally with LLMs","Travailler de façon professionnelle avec les LLM"),
 d:_("A sanctioned tool and a one-page rule, the EU AI literacy duty, choosing capabilities (search, code, context), prompts with goal, context, constraints and format, working in steps, catching hallucinations and owning the result. Played as the new AI lead of an Amsterdam consultancy.","Un outil autorisé et une règle d’une page, l’obligation européenne de maîtrise de l’IA, le choix des capacités (recherche, code, contexte), des requêtes avec objectif, contexte, contraintes et format, le travail par étapes, la détection des hallucinations et la responsabilité du résultat. Joué en tant que nouveau responsable IA d’un cabinet de conseil d’Amsterdam."),
 case:{icon:"💬",name:"Brightwater Advisory",h:_("120 consultants, 60 personal chatbots","120 consultants, 60 chatbots personnels"),p:_("A client report ended up in a free chatbot. You set up a safe company tool, teach the team to brief it well, and stop an invented statistic from reaching a client.","Un rapport client s’est retrouvé dans un chatbot gratuit. Vous mettez en place un outil d’entreprise sûr, apprenez à l’équipe à bien le briefer, et empêchez une statistique inventée d’arriver chez un client.")},
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).ai1=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("ai1");
})();
