/* AI for ESG and Sustainability Work (aie), modules 3 and 4. Dec 2026. Peer figures in 3.3 are illustrative. Sources: see courses/aie.js. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIE_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIE_M=window.AIE_M||[];

M[2]={id:"aiem3",t:_("Analysis","Analyse"),
lessons:[
{id:"aiem3l1",min:11,t:_("Supporting double materiality","Appuyer la double matérialité"),
 goals:_(["Map impacts, risks and opportunities from sources","Keep scores and thresholds as human judgements","Document the evidence behind each topic"],["Relier impacts, risques et opportunités à leurs sources","Garder notes et seuils comme jugements humains","Documenter les preuves derrière chaque sujet"]),
 steps:[
 {k:"vis",v:"deck",h:_("140 topics on the long list","140 sujets sur la liste longue"),
  slides:[
  {l:"big",kick:_("Double materiality","La double matérialité"),big:_("A topic is material if Norvia has a significant impact on people or the environment, or if the topic significantly affects Norvia’s finances. Either side is enough.","Un sujet est matériel si Norvia a un impact important sur les personnes ou l’environnement, ou si le sujet affecte fortement ses finances. Un seul des deux suffit."),sub:_("AI can gather the evidence for both sides. People decide.","L’IA peut rassembler les preuves des deux côtés. Les personnes décident.")},
  {l:"flow",h:_("Where AI helps in the assessment","Où l’IA aide dans l’évaluation"),steps:[
   {h:_("Gather","Rassembler"),p:_("Stakeholder notes, incidents, peer reports.","Notes des parties prenantes, incidents, rapports de pairs.")},
   {h:_("Map","Relier"),p:_("Each item to a topic, with its source.","Chaque élément à un sujet, avec sa source.")},
   {h:_("Score","Noter"),p:_("People rate severity and likelihood.","Les personnes notent gravité et probabilité.")},
   {h:_("Validate","Valider"),p:_("Management and board sign off.","Direction et conseil valident.")}]},
  {l:"dialog",scene:_("The scoring workshop","L’atelier de notation"),lines:[
   say(P.LEILA,"The AI scored quarry biodiversity at 2 out of 5.","L’IA a noté la biodiversité des carrières à 2 sur 5."),
   say(P.NADIA,"On what basis?","Sur quelle base ?"),
   you("None we could show an assurer. The AI lists the evidence; the workshop scores it.","Aucune que l’on puisse montrer à un vérificateur. L’IA liste les preuves ; l’atelier note.")]},
  {l:"compare",h:_("AI in a materiality assessment","L’IA dans l’analyse de matérialité"),
   left:{h:_("Never delegate","Ne jamais déléguer"),items:_(["Scores and thresholds","The final list of material topics","Voices it never heard"],["Notes et seuils","La liste finale des sujets matériels","Des voix qu’elle n’a pas entendues"])},
   right:{h:_("Delegate, then check","Déléguer, puis vérifier"),items:_(["Sorting evidence by topic","Summarising interviews you recorded","Listing peers’ material topics"],["Trier les preuves par sujet","Résumer des entretiens enregistrés","Lister les sujets matériels des pairs"])}}]},
 {k:"sort",q:_("Who does each step?","Qui fait chaque étape ?"),cats:_(["AI, with review","People decide"],["IA, avec relecture","Les personnes décident"]),
  items:[[_("Group 140 stakeholder comments by topic","Regrouper 140 commentaires par sujet"),0],[_("Set the severity threshold","Fixer le seuil de gravité"),1],[_("Summarise 12 recorded interviews","Résumer 12 entretiens enregistrés"),0],[_("Decide quarry biodiversity is material","Décider que la biodiversité des carrières est matérielle"),1],[_("List the topics peers report as material","Lister les sujets matériels publiés par les pairs"),0]],
  w:_("Sorting, summarising and listing can be checked against their sources. Thresholds and conclusions are judgements the company must own and explain.","Trier, résumer et lister se vérifient dans les sources. Seuils et conclusions sont des jugements que l’entreprise doit assumer et expliquer.")},
 {k:"mcq",q:_("Why can the AI’s 2 out of 5 for biodiversity not stand?","Pourquoi le 2 sur 5 de l’IA pour la biodiversité ne peut-il pas tenir ?"),
  o:_(["No evidence or reasoning anyone can defend","Biodiversity is always material for cement","Scores must be out of 10, not out of 5","The ESRS ban any use of AI in materiality"],["Aucune preuve ni raisonnement défendable","La biodiversité est toujours matérielle pour le ciment","Les notes doivent être sur 10, pas sur 5","Les ESRS interdisent toute IA dans la matérialité"]),a:0,
  w:_("A score must rest on evidence and a reasoned judgement that people can explain to an assurer. The ESRS do not ban tools; they require a process the company can stand behind.","Une note doit reposer sur des preuves et un jugement raisonné, explicable à un vérificateur. Les ESRS n’interdisent pas les outils ; elles exigent un processus que l’entreprise peut assumer.")}
 ]},
{id:"aiem3l2",min:10,t:_("Screening suppliers and adverse media","Criblage fournisseurs et presse défavorable"),
 goals:_(["Run an adverse-media screening with evidence","Avoid false matches on similar names","Turn hits into proportionate follow-up"],["Mener un criblage de presse défavorable avec preuves","Éviter les fausses correspondances de noms","Donner aux alertes une suite proportionnée"]),
 steps:[
 {k:"vis",v:"deck",h:_("Six hits for 212 suppliers","Six alertes pour 212 fournisseurs"),
  slides:[
  {l:"flow",h:_("A fair screening","Un criblage équitable"),steps:[
   {h:_("Match","Identifier"),p:_("Legal name, country, registration number.","Raison sociale, pays, numéro d’immatriculation.")},
   {h:_("Collect","Collecter"),p:_("Articles with date and source.","Articles avec date et source.")},
   {h:_("Classify","Qualifier"),p:_("Finding, allegation or rumour.","Constat, allégation ou rumeur.")},
   {h:_("Act","Agir"),p:_("A person decides the follow-up.","Une personne décide de la suite.")}]},
  {l:"dialog",scene:_("A forced-labour hit","Une alerte travail forcé"),lines:[
   say(P.YOUSSEF,"The AI flagged Atlas Transport for forced labour.","L’IA signale Atlas Transport pour travail forcé."),
   you("Which one? Ours is registered in Casablanca. The article is about a firm in another country.","Lequel ? Le nôtre est immatriculé à Casablanca. L’article parle d’une société d’un autre pays."),
   say(P.YOUSSEF,"Different company, same name.","Autre société, même nom.")]},
  {l:"icons",h:_("Three kinds of hit","Trois sortes d’alerte"),items:[
   {ic:"alert",h:_("Finding","Constat"),p:_("Established by a court, regulator or audit.","Établi par un tribunal, un régulateur ou un audit.")},
   {ic:"search",h:_("Allegation","Allégation"),p:_("Credible report, not established: ask the supplier.","Source crédible, non établie : interroger le fournisseur.")},
   {ic:"x",h:_("Rumour","Rumeur"),p:_("No named source: never acted on alone.","Sans source nommée : jamais suivie seule.")}]},
  {l:"big",kick:_("The cost of a false match","Le coût d’une fausse correspondance"),big:_("Wrongly accusing a supplier damages the relationship and can be defamatory. Identity is confirmed before any hit leaves the team.","Accuser à tort un fournisseur abîme la relation et peut être diffamatoire. L’identité est confirmée avant qu’une alerte ne sorte de l’équipe."),sub:_("Name, country and registration number, not name alone.","Nom, pays et numéro d’immatriculation, pas le nom seul.")}]},
 {k:"spot",q:_("Six hits. Tap the ones that are confirmed as Norvia’s own suppliers.","Six alertes. Touchez celles qui concernent bien des fournisseurs de Norvia."),
  sents:_(["Atlas Transport SARL, Casablanca, our registration number: fined for overloaded trucks, 2026.","Atlas Transport Ltd, another country: forced-labour allegations, 2025.","Roches du Nord, our Quebec quarry contractor: provincial permit breach notice, 2026.","Blog post: “cement firms exploit migrants”, no company named.","Ensacor SA, our Valence bag supplier: labour inspection finding, 2026.","Ensacor Inc., Ohio: product recall, 2024."],["Atlas Transport SARL, Casablanca, notre numéro d’immatriculation : amende pour camions surchargés, 2026.","Atlas Transport Ltd, autre pays : allégations de travail forcé, 2025.","Roches du Nord, notre sous-traitant de carrière au Québec : avis d’infraction au permis, 2026.","Billet de blog : « les cimentiers exploitent les migrants », aucune société nommée.","Ensacor SA, notre fournisseur de sacs à Valence : constat d’inspection du travail, 2026.","Ensacor Inc., Ohio : rappel de produit, 2024."]),a:[0,2,4],
  w:_("Only hits matched on name, place and registration concern Norvia’s suppliers. Same names elsewhere are different firms, and an unnamed blog post is not a hit.","Seules les alertes rapprochées par nom, lieu et immatriculation concernent les fournisseurs de Norvia. Les homonymes sont d’autres sociétés, et un billet sans nom n’est pas une alerte.")},
 {k:"mcq",q:_("A credible allegation concerns a confirmed supplier. What is the first step?","Une allégation crédible vise un fournisseur confirmé. Quelle est la première étape ?"),
  o:_(["Ask the supplier for its response and evidence","End the contract the same day","Ignore it until a court has ruled","Publish the allegation in the ESG report"],["Demander au fournisseur sa réponse et ses preuves","Rompre le contrat le jour même","L’ignorer jusqu’à une décision de justice","Publier l’allégation dans le rapport ESG"]),a:0,
  w:_("An allegation calls for engagement and evidence, proportionate to its severity. Cutting ties at once can hurt workers; ignoring it fails due diligence.","Une allégation appelle un dialogue et des preuves, proportionnés à sa gravité. Rompre aussitôt peut nuire aux travailleurs ; l’ignorer manque au devoir de vigilance.")}
 ]},
{id:"aiem3l3",min:9,t:_("Benchmarking peers’ disclosures","Se comparer aux publications des pairs"),
 goals:_(["Compare peers on chosen data points","Quote each figure with report and page","Refuse comparisons across different scopes"],["Comparer les pairs sur des données choisies","Citer chaque chiffre avec rapport et page","Refuser les comparaisons de périmètres différents"]),
 steps:[
 {k:"vis",v:"deck",h:_("How do we compare?","Où en sommes-nous ?"),
  slides:[
  {l:"dialog",scene:_("A question from the board","Une question du conseil"),lines:[
   say(P.CLAIRE,"The board asks whether our CO₂ per tonne is good compared with peers.","Le conseil demande si notre CO₂ par tonne est bon face aux pairs."),
   you("Four peers’ latest reports, the same five data points, each with its page.","Les derniers rapports de quatre pairs, les mêmes cinq données, chacune avec sa page.")]},
  {l:"icons",h:_("Data points worth comparing in cement","Les données utiles à comparer dans le ciment"),items:[
   {ic:"factory",h:_("CO₂ per tonne","CO₂ par tonne"),p:_("The sector’s headline intensity: check scope and year.","L’intensité phare du secteur : vérifier périmètre et année.")},
   {ic:"recycle",h:_("Clinker ratio and alternative fuels","Taux de clinker et combustibles de substitution"),p:_("Share of clinker in cement; waste-derived fuels.","Part de clinker ; combustibles issus de déchets.")},
   {ic:"target",h:_("Targets","Objectifs"),p:_("2030 target, base year, validation status.","Objectif 2030, année de référence, validation.")}]},
  {l:"bars",h:_("CO₂ per tonne of cementitious product, 2025","CO₂ par tonne de produit cimentaire, 2025"),rows:[
   {lab:_("Norvia","Norvia"),val:_("610 kg","610 kg"),v:610},
   {lab:_("Peer A","Pair A"),val:_("575 kg","575 kg"),v:575},
   {lab:_("Peer B (net of credits)","Pair B (net de crédits)"),val:_("520 kg","520 kg"),v:520},
   {lab:_("Peer C","Pair C"),val:_("640 kg","640 kg"),v:640}],
   note:_("Illustrative figures. Peer B is not comparable as reported.","Chiffres d’illustration. Le pair B n’est pas comparable tel que publié.")},
  {l:"big",kick:_("Comparable or not","Comparable ou non"),big:_("The same metric name is not the same metric. Check scope, gross or net, year and method before putting peers side by side.","Un même nom d’indicateur n’est pas le même indicateur. Vérifiez périmètre, brut ou net, année et méthode avant de comparer."),sub:_("Ask the AI to record these four for every figure it extracts.","Demandez à l’IA de noter ces quatre éléments pour chaque chiffre extrait.")}]},
 {k:"mcq",q:_("Peer B reports 520 kg per tonne, net of purchased credits. What do you do?","Le pair B publie 520 kg par tonne, net de crédits achetés. Que faites-vous ?"),
  o:_(["Use its gross figure, or leave it out","Use it as is: it is published","Average it with the other peers","Ask the AI to convert it to gross"],["Prendre son chiffre brut, ou l’écarter","Le prendre tel quel : il est publié","En faire la moyenne avec les autres","Demander à l’IA de le convertir en brut"]),a:0,
  w:_("Netting off credits changes the metric. Only the peer’s own gross figure is comparable; a model cannot reconstruct it without the data.","Déduire des crédits change l’indicateur. Seul le chiffre brut publié par le pair est comparable ; un modèle ne peut pas le reconstituer sans données.")},
 {k:"multi",q:_("What must the AI record with each peer figure?","Que doit noter l’IA avec chaque chiffre de pair ?"),
  o:_(["Report, year and page","Scope and method","Gross or net","The peer’s share price"],["Rapport, année et page","Périmètre et méthode","Brut ou net","Le cours de bourse du pair"]),a:[0,1,2],
  w:_("Source, scope, method and gross or net decide whether figures can sit side by side. The share price is irrelevant to the metric.","Source, périmètre, méthode et brut ou net décident si les chiffres sont comparables. Le cours de bourse n’a rien à voir.")}
 ]},
{id:"aiem3l4",min:10,t:_("Summarising climate scenarios and physical risk","Synthétiser scénarios climatiques et risques physiques"),
 goals:_(["Summarise hazard and scenario data for a site","Keep ranges, scenarios and horizons in the summary","Separate data from interpretation"],["Synthétiser les données d’aléas et de scénarios d’un site","Garder fourchettes, scénarios et horizons","Séparer données et interprétation"]),
 steps:[
 {k:"vis",v:"deck",h:_("Settat in 2050","Settat en 2050"),
  slides:[
  {l:"big",kick:_("What scenario data is","Ce que sont les données de scénario"),big:_("Scenarios are plausible futures, not forecasts. “Settat will face 30 more hot days” turns a range into a prediction.","Les scénarios sont des futurs plausibles, pas des prévisions. « Settat aura 30 jours chauds de plus » transforme une fourchette en prédiction."),sub:_("Keep the scenario, the horizon and the range in every sentence.","Gardez le scénario, l’horizon et la fourchette dans chaque phrase.")},
  {l:"dialog",scene:_("The hazard tool output","Le résultat de l’outil d’aléas"),lines:[
   say(P.THOMAS,"The tool gives Settat 18 to 41 more days above 35 °C by 2050, high-emissions scenario.","L’outil donne à Settat 18 à 41 jours de plus au-dessus de 35 °C d’ici 2050, scénario à fortes émissions."),
   you("The AI summary says “about 30 days”. Put back the range and the scenario.","La synthèse de l’IA dit « environ 30 jours ». Remettez la fourchette et le scénario.")]},
  {l:"compare",h:_("Overstated or faithful","Exagéré ou fidèle"),
   left:{h:_("Overstated","Exagéré"),items:_(["“Settat will face 30 extra hot days”","No scenario, no source"],["« Settat aura 30 jours chauds de plus »","Ni scénario, ni source"])},
   right:{h:_("Faithful","Fidèle"),items:_(["18 to 41 more days above 35 °C by 2050, high-emissions scenario","Dataset named and dated"],["18 à 41 jours de plus au-dessus de 35 °C d’ici 2050, scénario à fortes émissions","Jeu de données nommé et daté"])}},
  {l:"flow",h:_("From hazard data to a disclosure","Des aléas à la publication"),steps:[
   {h:_("Data","Données"),p:_("Range, scenario, horizon, source.","Fourchette, scénario, horizon, source.")},
   {h:_("Effect","Effet"),p:_("Water, heat, workers on site.","Eau, chaleur, travailleurs sur site.")},
   {h:_("Response","Réponse"),p:_("What Norvia does about it.","Ce que fait Norvia.")},
   {h:_("Check","Contrôle"),p:_("Engineer and risk owner review.","Revue par l’ingénieur et le responsable du risque.")}]}]},
 {k:"mcq",q:_("Which sentence can go into the disclosure?","Quelle phrase peut entrer dans la publication ?"),
  o:_(["18 to 41 more days above 35 °C by 2050 (high-emissions scenario)","Settat will have about 30 more hot days by the middle of the century","Heat will become a major operating problem at Settat","Climate change will make the Settat plant unworkable"],["18 à 41 jours de plus au-dessus de 35 °C d’ici 2050 (fortes émissions)","Settat aura environ 30 jours chauds de plus","La chaleur deviendra un problème majeur à Settat","Le changement climatique rendra Settat inexploitable"]),a:0,
  w:_("Only the first keeps the range, the threshold, the horizon and the scenario. The others turn a modelled range into a forecast or an opinion.","Seule la première garde fourchette, seuil, horizon et scénario. Les autres transforment une fourchette modélisée en prévision ou en opinion.")},
 {k:"sort",q:_("Data or interpretation?","Donnée ou interprétation ?"),cats:_(["Data","Interpretation"],["Donnée","Interprétation"]),
  items:[[_("18–41 more days above 35 °C by 2050, high-emissions scenario","18 à 41 jours de plus au-dessus de 35 °C d’ici 2050, fortes émissions"),0],[_("Kiln cooling water demand may rise","Les besoins en eau de refroidissement pourraient augmenter"),1],[_("Source: national hazard dataset, 2026 edition","Source : jeu de données national d’aléas, édition 2026"),0],[_("Night shifts may need longer breaks","Les équipes de nuit pourraient avoir besoin de pauses plus longues"),1]],
  w:_("Data comes from the source and is quoted as is. Interpretation is the company’s reasoning about effects; label it and have the engineers check it.","La donnée vient de la source et se cite telle quelle. L’interprétation est le raisonnement de l’entreprise sur les effets : étiquetez-la et faites-la vérifier par les ingénieurs.")}
 ]}
],
quiz:[
 {q:_("In double materiality, a topic is material if…","En double matérialité, un sujet est matériel si…"),o:_(["Impact or financial materiality applies","Impact and financial both apply at once","Most peers in the sector report it","The AI gives it a score above 3"],["L’une des deux matérialités s’applique","Les deux s’appliquent à la fois","Les pairs le jugent matériel","L’IA le note au-dessus de 3"]),a:0,w:_("Either side is enough.","Un seul côté suffit.")},
 {q:_("A screening hit should be confirmed by…","Une alerte de criblage se confirme par…"),o:_(["Name, country and registration number","The company name on its own","The headline of the article","The confidence score of the AI"],["Nom, pays et numéro d’immatriculation","Le nom de la société, seul","Le titre de l’article de presse","Le score de confiance de l’IA"]),a:0,w:_("Avoid false matches.","Éviter les homonymes.")},
 {q:_("A peer figure net of purchased credits is…","Un chiffre de pair net de crédits achetés est…"),o:_(["Not comparable with gross figures","Directly comparable with the others","Always the better practice","Required by the revised ESRS"],["Non comparable aux chiffres bruts","Directement comparable","Toujours une meilleure pratique","Exigé par les ESRS"]),a:0,w:_("Different metric.","Indicateur différent.")},
 {q:_("Scenario outputs should be reported as…","Les résultats de scénarios se publient comme…"),o:_(["Ranges, with scenario and horizon","A single best estimate","Forecasts of what will happen","Opinions of the analyst"],["Des fourchettes, avec scénario et horizon","Une meilleure estimation unique","Des prévisions de ce qui arrivera","Des opinions de l’analyste"]),a:0,w:_("Plausible futures, not forecasts.","Des futurs plausibles, pas des prévisions.")},
 {q:_("Who sets materiality thresholds?","Qui fixe les seuils de matérialité ?"),o:_(["The company’s accountable people","The AI tool that drafted the list","The rating agencies that score us","The suppliers in the value chain"],["Les responsables de l’entreprise","L’outil d’IA","Les agences de notation","Les fournisseurs"]),a:0,w:_("A judgement the company owns.","Un jugement assumé par l’entreprise.")}
]};

M[3]={id:"aiem4",t:_("Reporting and assurance","Publication et vérification"),
lessons:[
{id:"aiem4l1",min:11,t:_("Drafting disclosures from evidence","Rédiger les publications à partir des preuves"),
 goals:_(["Draft text where every sentence maps to evidence","Keep the AI inside an approved evidence pack","Produce a gap list instead of invented sentences"],["Rédiger un texte où chaque phrase renvoie à une preuve","Garder l’IA dans un dossier de preuves validé","Produire une liste de manques plutôt que des phrases inventées"]),
 steps:[
 {k:"vis",v:"deck",h:_("The climate section","La section climat"),
  slides:[
  {l:"flow",h:_("From evidence pack to draft","Du dossier de preuves au projet"),steps:[
   {h:_("Pack","Dossier"),p:_("Approved figures, policies, minutes, each with an ID.","Chiffres, politiques, procès-verbaux validés, chacun avec un identifiant.")},
   {h:_("Draft","Rédiger"),p:_("Each sentence cites an evidence ID.","Chaque phrase cite un identifiant.")},
   {h:_("Gaps","Manques"),p:_("What the pack cannot support, listed.","Ce que le dossier ne soutient pas, listé.")},
   {h:_("Review","Relire"),p:_("The owner checks every citation.","Le responsable vérifie chaque renvoi.")}]},
  {l:"dialog",scene:_("One word too many","Un mot de trop"),lines:[
   say(P.LEILA,"The draft says our 2030 target is validated.","Le projet dit que notre objectif 2030 est validé."),
   you("Evidence E-14 says “submitted for validation”. One word, and it would be a misstatement.","La preuve E-14 dit « soumis à validation ». Un mot, et ce serait une inexactitude.")]},
  {l:"compare",h:_("A sentence without evidence, a sentence with it","Une phrase sans preuve, une phrase avec"),
   left:{h:_("Without","Sans"),items:_(["“Our kilns run on 40% alternative fuels.”","No source; the figure is from 2023"],["« Nos fours tournent à 40 % de combustibles de substitution. »","Sans source ; le chiffre date de 2023"])},
   right:{h:_("With","Avec"),items:_(["“Alternative fuels supplied 27% of kiln heat in 2026 [E-07].”","Figure, year and evidence ID"],["« Les combustibles de substitution ont fourni 27 % de la chaleur des fours en 2026 [E-07]. »","Chiffre, année et identifiant de preuve"])}},
  {l:"big",kick:_("The gap list is a deliverable","La liste des manques est un livrable"),big:_("When the pack cannot support a statement, the AI lists it instead of writing it. The gap list tells you what to collect before the deadline.","Quand le dossier ne soutient pas une affirmation, l’IA la liste au lieu de l’écrire. Cette liste dit quoi collecter avant l’échéance."),sub:_("An empty gap list on a first draft is a warning sign, not good news.","Une liste vide sur un premier projet est un signal d’alerte, pas une bonne nouvelle.")}]},
 {k:"spot",q:_("Evidence E-14 says the 2030 target was “submitted for validation”. Tap the sentences that cannot be published as written.","La preuve E-14 indique que l’objectif 2030 a été « soumis à validation ». Touchez les phrases impubliables en l’état."),
  sents:_(["Scope 1 emissions were 2.41 Mt CO₂e in 2026 [E-03].","Our 2030 target has been validated [E-14].","Alternative fuels supplied 27% of kiln heat [E-07].","We are the sector leader in decarbonisation.","The board reviews climate risks twice a year [E-21]."],["Les émissions de scope 1 ont été de 2,41 Mt CO₂e en 2026 [E-03].","Notre objectif 2030 a été validé [E-14].","Les combustibles de substitution ont fourni 27 % de la chaleur des fours [E-07].","Nous sommes le leader du secteur en décarbonation.","Le conseil revoit les risques climat deux fois par an [E-21]."]),a:[1,3],
  w:_("The validation sentence contradicts its own evidence; the leadership claim has none. Both go to the gap list or get rewritten.","La phrase sur la validation contredit sa propre preuve ; celle sur le leadership n’en a aucune. Les deux vont dans la liste des manques ou sont réécrites.")},
 {k:"mcq",q:_("The pack has no figure for upstream transport emissions. The AI should…","Le dossier n’a aucun chiffre pour les émissions du transport amont. L’IA doit…"),
  o:_(["List it as a gap for the team to collect","Use a sector average for cement","Leave the topic out without saying so","Reuse last year’s figure as is"],["Le lister comme manque à collecter","Utiliser une moyenne du secteur cimentier","Omettre le sujet sans le dire","Reprendre tel quel le chiffre de l’an dernier"]),a:0,
  w:_("Filling the gap silently, with an average or an old figure, puts unsupported data into a statement that will be assured. The gap list makes it visible.","Combler le trou en silence, par une moyenne ou un ancien chiffre, met une donnée non étayée dans une déclaration vérifiée. La liste des manques le rend visible.")}
 ]},
{id:"aiem4l2",min:11,t:_("Checking claims against greenwashing rules","Vérifier les allégations face aux règles anti-écoblanchiment"),
 goals:_(["Test claims against EU Directive 2024/825 and Canada’s Competition Act","Spot generic claims and neutrality claims based on offsets","Use AI as a first screen and a lawyer as the final one"],["Tester les allégations face à la directive 2024/825 et à la loi canadienne sur la concurrence","Repérer les allégations génériques et la neutralité par compensation","Utiliser l’IA en premier filtre et un juriste en dernier"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Green cement” on the new bags","« Ciment vert » sur les nouveaux sacs"),
  slides:[
  {l:"dialog",scene:_("Packaging review","Revue des emballages"),lines:[
   say(P.CLAIRE,"Marketing wants “Green cement, carbon neutral” on the bags sold in France.","Le marketing veut « Ciment vert, neutre en carbone » sur les sacs vendus en France."),
   you("Since 27 September 2026, that is exactly what the EU rules target. Let us test it.","Depuis le 27 septembre 2026, c’est exactement ce que visent les règles européennes. Testons.")]},
  {l:"icons",h:_("What the EU rules now ban towards consumers","Ce que les règles de l’UE interdisent désormais"),items:[
   {ic:"x",h:_("Generic claims","Allégations génériques"),p:_("“Green”, “eco-friendly” without recognised excellent performance.","« Vert », « écologique » sans performance excellente reconnue.")},
   {ic:"alert",h:_("Neutrality through offsets","Neutralité par compensation"),p:_("A product called neutral because of offsetting.","Un produit dit neutre grâce à la compensation.")},
   {ic:"tag",h:_("Home-made labels","Labels maison"),p:_("Labels not based on a certification scheme or public authority.","Labels sans système de certification ni autorité publique.")}]},
  {l:"compare",neutral:true,h:_("France and Canada","France et Canada"),
   left:{h:_("EU: Directive 2024/825","UE : directive 2024/825"),items:_(["Applies since 27 September 2026","Covers stock already on shelves","Enforced through national consumer law"],["S’applique depuis le 27 septembre 2026","Vise aussi le stock déjà en rayon","Appliquée via le droit national de la consommation"])},
   right:{h:_("Canada: Competition Act","Canada : Loi sur la concurrence"),items:_(["Environmental benefit claims need adequate, proper testing","Company-wide claims need a recognised methodology","Applies to Quebec sales"],["Les bienfaits environnementaux exigent des essais suffisants","Les allégations d’entreprise exigent une méthode reconnue","S’applique aux ventes au Québec"])}},
  {l:"big",kick:_("AI as the first screen","L’IA en premier filtre"),big:_("AI can sort a list of claims against the rules and give its reasons. A lawyer clears anything that goes on packaging or in advertising.","L’IA peut trier une liste d’allégations selon les règles et motiver. Un juriste valide tout ce qui va sur un emballage ou dans une publicité."),sub:_("Each Member State writes the rules into its own law, with its own penalties.","Chaque État membre transpose les règles dans son droit, avec ses propres sanctions.")}]},
 {k:"sort",q:_("Which claims could appear on bags sold to consumers in France?","Quelles allégations peuvent figurer sur des sacs vendus aux consommateurs en France ?"),cats:_(["Possible, with evidence","Not allowed"],["Possible, avec preuves","Interdite"]),
  items:[[_("Green cement","Ciment vert"),1],[_("Carbon neutral thanks to offsets","Neutre en carbone grâce à la compensation"),1],[_("30% less clinker than our standard cement, independently verified","30 % de clinker en moins que notre ciment standard, vérifié par un tiers"),0],[_("Eco-friendly packaging","Emballage écologique"),1],[_("Kiln emissions per tonne down 12% since 2020 at Valence","Émissions du four par tonne en baisse de 12 % depuis 2020 à Valence"),0],[_("Our own “EcoBuild” leaf label","Notre label maison « EcoBuild »"),1]],
  w:_("Specific, measured and verifiable claims can stand with evidence. Generic words, offset-based neutrality and self-made labels are on the banned list.","Les allégations précises, mesurées et vérifiables peuvent tenir avec des preuves. Les termes génériques, la neutralité par compensation et les labels maison figurent sur la liste noire.")},
 {k:"mcq",q:_("Which rewrite of “Green cement” can stand?","Quelle réécriture de « Ciment vert » peut tenir ?"),
  o:_(["30% less clinker than our standard cement, verified","Greener cement for a better planet","Climate-friendly cement for every build","Naturally sustainable cement"],["30 % de clinker en moins que notre ciment standard, vérifié","Un ciment plus vert pour une meilleure planète","Un ciment bon pour le climat sur chaque chantier","Un ciment naturellement durable"]),a:0,
  w:_("A specific, comparative and verified claim says exactly what improved and against what. The others are generic environmental claims.","Une allégation précise, comparative et vérifiée dit exactement ce qui s’améliore et par rapport à quoi. Les autres sont génériques.")}
 ]},
{id:"aiem4l3",min:9,t:_("Answering ratings and customer questionnaires","Répondre aux notations et questionnaires clients"),
 goals:_(["Build an approved answer library","Reuse answers without drift","Keep answers consistent with the published report"],["Construire une bibliothèque de réponses validées","Réutiliser les réponses sans dérive","Rester cohérent avec le rapport publié"]),
 steps:[
 {k:"vis",v:"deck",h:_("600 questions in a month","600 questions en un mois"),
  slides:[
  {l:"dialog",scene:_("Questionnaire season","La saison des questionnaires"),lines:[
   say(P.YOUSSEF,"Four customers sent questionnaires this month, plus CDP. Around 600 questions.","Quatre clients ont envoyé des questionnaires ce mois-ci, plus le CDP. Environ 600 questions."),
   you("Most repeat. We answer from one approved library, and the AI matches questions to it.","La plupart se répètent. On répond depuis une bibliothèque validée, et l’IA y rattache les questions.")]},
  {l:"flow",h:_("Answering from a library","Répondre depuis une bibliothèque"),steps:[
   {h:_("Library","Bibliothèque"),p:_("Approved answers, each with source and date.","Réponses validées, chacune avec source et date.")},
   {h:_("Match","Rattacher"),p:_("AI maps each question to an answer.","L’IA rattache chaque question à une réponse.")},
   {h:_("Adapt","Adapter"),p:_("Wording only, never figures.","La formulation, jamais les chiffres.")},
   {h:_("Approve","Valider"),p:_("Owners sign new or changed answers.","Les responsables signent le nouveau.")}]},
  {l:"big",kick:_("Drift","La dérive"),big:_("Each rephrasing can move a commitment: “aim to” becomes “will”, intensity becomes absolute. Lock figures and commitments; let AI touch only the words around them.","Chaque reformulation peut déplacer un engagement : « vise à » devient « va », l’intensité devient absolue. Verrouillez chiffres et engagements ; l’IA ne touche qu’aux mots autour."),sub:_("A questionnaire answer is a public statement in all but name.","Une réponse de questionnaire est une déclaration publique qui ne dit pas son nom.")},
  {l:"compare",h:_("Unsafe and safe reuse","Réutilisation risquée ou sûre"),
   left:{h:_("Unsafe","Risquée"),items:_(["AI writes answers from scratch","A figure differs from the report","A commitment gets stronger"],["L’IA rédige de zéro","Un chiffre diffère du rapport","Un engagement se renforce"])},
   right:{h:_("Safe","Sûre"),items:_(["Answer taken from the library","Figures identical to the report","New answers approved and added"],["Réponse tirée de la bibliothèque","Chiffres identiques au rapport","Nouvelles réponses validées et ajoutées"])}}]},
 {k:"spot",q:_("Library answer: “We aim to reduce Scope 1 intensity by 25% by 2030 from 2020.” Tap the versions that have drifted.","Réponse de la bibliothèque : « Nous visons une baisse de 25 % de l’intensité de scope 1 d’ici 2030 par rapport à 2020. » Touchez les versions qui ont dérivé."),
  sents:_(["We aim to cut Scope 1 intensity by 25% by 2030 against 2020.","We will cut Scope 1 emissions by 25% by 2030.","Our target: Scope 1 intensity down 25% by 2030, 2020 baseline.","We are committed to net zero by 2030."],["Nous visons à réduire l’intensité de scope 1 de 25 % d’ici 2030 par rapport à 2020.","Nous réduirons les émissions de scope 1 de 25 % d’ici 2030.","Notre objectif : intensité de scope 1 en baisse de 25 % d’ici 2030, base 2020.","Nous nous engageons à la neutralité carbone d’ici 2030."]),a:[1,3],
  w:_("One turns an intensity aim into an absolute promise; the other invents a net-zero commitment. The first and third keep the meaning.","L’une transforme un objectif d’intensité en promesse absolue ; l’autre invente un engagement de neutralité. La première et la troisième gardent le sens.")},
 {k:"mcq",q:_("A customer asks something the library does not cover. The AI should…","Un client pose une question absente de la bibliothèque. L’IA doit…"),
  o:_(["Draft an answer for the owner to approve","Answer from its general knowledge","Copy a peer’s public answer","Skip the question without telling anyone"],["Rédiger une réponse à faire valider","Répondre de ses connaissances générales","Copier la réponse publique d’un pair","Sauter la question sans prévenir"]),a:0,
  w:_("A new answer is a new statement: drafted with sources, approved by its owner, then added to the library for next time.","Une nouvelle réponse est une nouvelle déclaration : rédigée avec sources, validée par son responsable, puis ajoutée à la bibliothèque.")}
 ]},
{id:"aiem4l4",min:10,t:_("Making AI-assisted work assurable","Rendre vérifiable le travail assisté par l’IA"),
 goals:_(["Know what an assurance provider will ask for","Keep proportionate records of AI-assisted steps","Walk an assurer through a figure"],["Savoir ce que demandera un vérificateur","Garder des traces proportionnées des étapes assistées par IA","Guider un vérificateur à travers un chiffre"]),
 steps:[
 {k:"vis",v:"deck",h:_("The first limited assurance","La première vérification limitée"),
  slides:[
  {l:"big",kick:_("Limited assurance","La vérification limitée"),big:_("The assurance provider tests how reported figures were produced, AI-assisted steps included. If a step cannot be shown, the figure is at risk.","Le vérificateur teste comment les chiffres publiés ont été produits, y compris les étapes assistées par IA. Si une étape ne peut être montrée, le chiffre est en risque."),sub:_("ISSA 5000, the IAASB’s sustainability assurance standard, applies to periods from 15 December 2026.","L’ISSA 5000, norme de l’IAASB sur la vérification de durabilité, s’applique aux périodes à partir du 15 décembre 2026.")},
  {l:"icons",h:_("Records to keep for AI-assisted steps","Traces à garder pour les étapes assistées par IA"),items:[
   {ic:"doc",h:_("Sources","Sources"),p:_("The files used, with their versions.","Les fichiers utilisés, avec leurs versions.")},
   {ic:"search",h:_("Prompts and outputs","Requêtes et résultats"),p:_("For steps that produce reported figures or text.","Pour les étapes qui produisent chiffres ou textes publiés.")},
   {ic:"check",h:_("Reviews","Relectures"),p:_("Who checked what, when, and what changed.","Qui a vérifié quoi, quand, et ce qui a changé.")}]},
  {l:"dialog",scene:_("The walk-through","Le cheminement"),lines:[
   say(P.NADIA,"The assurer picked Valence’s electricity. Walk me through it.","Le vérificateur a choisi l’électricité de Valence. Montrez-moi le chemin."),
   you("Bill page 2, extracted by the model, checked by Thomas on 14 January, matched to the meter export. Here is the log.","Facture page 2, extraite par le modèle, vérifiée par Thomas le 14 janvier, rapprochée de l’export compteur. Voici le journal.")]},
  {l:"flow",h:_("A figure, step by step","Un chiffre, étape par étape"),steps:[
   {h:_("Figure","Chiffre"),p:_("As published.","Tel que publié.")},
   {h:_("Source","Source"),p:_("Document, page, version.","Document, page, version.")},
   {h:_("Processing","Traitement"),p:_("Code or AI step, logged.","Étape code ou IA, tracée.")},
   {h:_("Review","Relecture"),p:_("Reviewer, date, sign-off.","Relecteur, date, validation.")}]}]},
 {k:"multi",q:_("Which records will the assurance provider most likely ask for?","Quelles traces le vérificateur demandera-t-il le plus probablement ?"),
  o:_(["The sources used, with versions","Review sign-offs","Prompts for steps that produced reported figures","Every chat the team ever had with the AI"],["Les sources utilisées, avec versions","Les validations de relecture","Les requêtes des étapes ayant produit des chiffres publiés","Toutes les conversations de l’équipe avec l’IA"]),a:[0,1,2],
  w:_("Records follow what was reported. Keeping every chat is neither needed nor useful; keeping the trail of reported figures is.","Les traces suivent ce qui est publié. Garder toutes les conversations n’est ni nécessaire ni utile ; garder la piste des chiffres publiés, si.")},
 {k:"order",q:_("Put the walk-through of a figure in order.","Remettez dans l’ordre le cheminement d’un chiffre."),
  items:_(["The figure as published","The source document, page and version","The processing step, code or AI, with its log","The reviewer, date and sign-off"],["Le chiffre tel que publié","Le document source, la page et la version","L’étape de traitement, code ou IA, avec son journal","Le relecteur, la date et la validation"]),
  w:_("An assurer traces back from the published figure to its source, then checks how it was processed and who reviewed it.","Le vérificateur remonte du chiffre publié à sa source, puis contrôle le traitement et la relecture.")}
 ]},
{id:"aiem4l5",min:9,t:_("One message, several audiences","Un message, plusieurs publics"),
 goals:_(["Adapt approved content for board, staff and investors","Keep facts fixed across versions","Check every version’s figures against the source"],["Adapter un contenu validé au conseil, aux salariés et aux investisseurs","Garder les faits identiques d’une version à l’autre","Vérifier les chiffres de chaque version à la source"]),
 steps:[
 {k:"vis",v:"deck",h:_("The same results, three times","Les mêmes résultats, trois fois"),
  slides:[
  {l:"dialog",scene:_("After the report","Après le rapport"),lines:[
   say(P.CLAIRE,"Same climate results for a board note, the staff newsletter and an investor slide.","Mêmes résultats climat pour une note au conseil, la lettre aux salariés et une diapositive investisseurs."),
   you("Facts locked from the report, tone and length per audience. Then we compare every figure.","Faits verrouillés depuis le rapport, ton et longueur selon le public. Puis on compare chaque chiffre.")]},
  {l:"compare",neutral:true,h:_("Board note or staff newsletter","Note au conseil ou lettre aux salariés"),
   left:{h:_("Board note","Note au conseil"),items:_(["Risks, decisions, money","One page, figures in context","What they are asked to decide"],["Risques, décisions, argent","Une page, chiffres en contexte","Ce qu’on leur demande de décider"])},
   right:{h:_("Staff newsletter","Lettre aux salariés"),items:_(["What changes on site","Plain words, one or two figures","What they can do"],["Ce qui change sur site","Mots simples, un ou deux chiffres","Ce qu’ils peuvent faire"])}},
  {l:"icons",h:_("What each audience needs","Ce qu’attend chaque public"),items:[
   {ic:"bank",h:_("Investors","Investisseurs"),p:_("Targets, capital spending, risk to value.","Objectifs, investissements, risque pour la valeur.")},
   {ic:"factory",h:_("Plant teams","Équipes d’usine"),p:_("Safety, heat, their own site’s figures.","Sécurité, chaleur, chiffres de leur site.")},
   {ic:"scale",h:_("Board","Conseil"),p:_("Decisions, trade-offs, oversight duties.","Décisions, arbitrages, devoir de surveillance.")}]},
  {l:"big",kick:_("The figure check","Le contrôle des chiffres"),big:_("After adapting, ask the AI to list every number in each version, then compare the lists with the report. Any difference is an error until explained.","Après adaptation, demandez à l’IA de lister chaque nombre de chaque version, puis comparez au rapport. Toute différence est une erreur jusqu’à explication."),sub:_("Watch the metric, not only the number: intensity and absolute are not the same.","Surveillez l’indicateur, pas seulement le nombre : intensité et absolu ne sont pas la même chose.")}]},
 {k:"mcq",q:_("The newsletter says “emissions fell 12%”; the report says “intensity fell 12%”. What happened?","La lettre dit « les émissions ont baissé de 12 % » ; le rapport dit « l’intensité a baissé de 12 % ». Que s’est-il passé ?"),
  o:_(["The adaptation changed the metric; fix it","Both are true: they mean the same thing","A newsletter may simplify figures freely","The report should be changed to match"],["L’adaptation a changé l’indicateur ; à corriger","Les deux sont vrais : c’est la même chose","Une lettre interne peut simplifier librement","Le rapport doit être modifié pour concorder"]),a:0,
  w:_("If production grew, absolute emissions may not have fallen at all. Simplifying wording is fine; changing the metric is a misstatement.","Si la production a augmenté, les émissions absolues ont pu ne pas baisser du tout. Simplifier les mots est permis ; changer l’indicateur est une inexactitude.")},
 {k:"sort",q:_("Same in every version, or can change by audience?","Identique partout, ou adaptable selon le public ?"),cats:_(["Same everywhere","Can change"],["Identique partout","Adaptable"]),
  items:[[_("Figures","Les chiffres"),0],[_("Commitments and targets","Engagements et objectifs"),0],[_("Length","La longueur"),1],[_("Tone","Le ton"),1],[_("Examples used","Les exemples choisis"),1],[_("What a metric covers","Ce que couvre un indicateur"),0]],
  w:_("Facts, commitments and metric definitions are locked. Length, tone and examples are what adaptation is for.","Faits, engagements et définitions d’indicateurs sont verrouillés. Longueur, ton et exemples sont l’objet de l’adaptation.")}
 ]}
],
quiz:[
 {q:_("In an evidence-based draft, each sentence…","Dans un projet fondé sur les preuves, chaque phrase…"),o:_(["Cites an evidence ID","Is written by a lawyer","Is shorter than 20 words","Mentions a peer"],["Cite un identifiant de preuve","Est écrite par un juriste","Fait moins de 20 mots","Cite un pair"]),a:0,w:_("Traceable text.","Un texte traçable.")},
 {q:_("Since 27 September 2026, which claim is banned towards EU consumers?","Depuis le 27 septembre 2026, quelle allégation est interdite aux consommateurs de l’UE ?"),o:_(["Product carbon neutral through offsets","30% less clinker, verified","Emissions per tonne down 12%","Made in a plant using 27% alternative fuels"],["Produit neutre en carbone par compensation","30 % de clinker en moins, vérifié","Émissions par tonne en baisse de 12 %","Fabriqué avec 27 % de combustibles de substitution"]),a:0,w:_("Offset-based neutrality claims.","La neutralité par compensation.")},
 {q:_("“Aim to” becoming “will” in a reused answer is…","« Vise à » devenu « va » dans une réponse réutilisée, c’est…"),o:_(["Drift that changes a commitment","An acceptable simplification","Required by CDP","A translation issue only"],["Une dérive qui change un engagement","Une simplification acceptable","Exigé par le CDP","Un simple problème de traduction"]),a:0,w:_("Lock commitments.","Verrouiller les engagements.")},
 {q:_("For AI-assisted steps, assurance most needs…","Pour les étapes assistées par IA, la vérification a surtout besoin…"),o:_(["Sources, logged processing and reviews","The model’s name only","Every chat ever held","A certificate from the AI provider"],["Des sources, du traitement tracé et des relectures","Du seul nom du modèle","De toutes les conversations","D’un certificat du fournisseur d’IA"]),a:0,w:_("The trail of reported figures.","La piste des chiffres publiés.")},
 {q:_("Adapting a message for staff may change…","Adapter un message aux salariés peut changer…"),o:_(["Tone and length","The figures","The metric used","The commitments"],["Le ton et la longueur","Les chiffres","L’indicateur utilisé","Les engagements"]),a:0,w:_("Facts stay fixed.","Les faits restent fixes.")},
 {q:_("An empty gap list on a first draft is…","Une liste de manques vide sur un premier projet est…"),o:_(["A warning sign to check","Proof the pack is complete","The expected result","Required by the ESRS"],["Un signal d’alerte à vérifier","La preuve d’un dossier complet","Le résultat attendu","Exigé par les ESRS"]),a:0,w:_("The model may have filled gaps.","Le modèle a peut-être comblé les trous.")}
]};
})();
