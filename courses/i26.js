/* ISO track: ISO 26000:2010 Guidance on social responsibility and ISO 20400:2017 Sustainable procurement – Guidance. Dec 2026.
   ISO 26000:2010 was last reviewed and confirmed in 2025. Both are guidance standards, not intended for certification.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const RAUL={name:_("Raúl Medina","Raúl Medina"),role:_("Purchasing manager","Responsable achats"),c:"#5B7A3A"};
const SOFIA={name:_("Sofía Garza","Sofía Garza"),role:_("Environment, health and safety coordinator","Coordinatrice environnement, santé et sécurité"),c:"#2E8B6E"};
const MARTA={name:_("Marta Klein","Marta Klein"),role:_("Customer sustainability buyer","Acheteuse durabilité chez le client"),c:"#A8576A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i26m1",t:_("ISO 26000: social responsibility","ISO 26000 : la responsabilité sociétale"),
lessons:[
{id:"i26m1l1",min:10,t:_("Principles and core subjects","Principes et questions centrales"),
 goals:_(["Define social responsibility the ISO 26000 way","Know the seven principles and seven core subjects","Use the standard without claiming certification"],["Définir la responsabilité sociétale selon l’ISO 26000","Connaître les sept principes et les sept questions centrales","Utiliser la norme sans prétendre à une certification"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Are you ISO 26000 certified?”","« Êtes-vous certifiés ISO 26000 ? »"),
  intro:_("A consultant offers Cordova an “ISO 26000 certificate” for 18,000 dollars. Meanwhile the customer’s supplier assessment asks how Cordova manages labour practices, community relations and fair operating practices, including at its own suppliers.","Un consultant propose à Cordova un « certificat ISO 26000 » pour 18 000 dollars. Pendant ce temps, l’évaluation fournisseurs du client demande comment Cordova gère les relations de travail, les relations avec la communauté et la loyauté des pratiques, y compris chez ses propres fournisseurs."),
  slides:[
  {l:"big",kick:_("A guidance standard","Une norme de lignes directrices"),big:_("ISO 26000 gives guidance on social responsibility: an organization’s responsibility for the impacts of its decisions and activities on society and the environment. It is not for certification.","L’ISO 26000 donne des lignes directrices sur la responsabilité sociétale : la responsabilité d’une organisation vis-à-vis des impacts de ses décisions et activités sur la société et l’environnement. Elle ne sert pas à la certification."),sub:_("Published in 2010 and confirmed again in 2025. ISO suggests wording such as “we used ISO 26000 as a guide”.","Publiée en 2010 et confirmée en 2025. L’ISO suggère une formulation du type « nous avons utilisé l’ISO 26000 comme guide ».")},
  {l:"icons",h:_("Seven core subjects","Sept questions centrales"),items:[
   {ic:"bank",h:_("Organizational governance","Gouvernance de l’organisation"),p:_("How decisions are made and implemented.","Comment les décisions sont prises et appliquées.")},
   {ic:"scale",h:_("Human rights","Droits de l’Homme"),p:_("Due diligence, complicity, grievances.","Diligence, complicité, réclamations.")},
   {ic:"factory",h:_("Labour practices","Relations et conditions de travail"),p:_("Employment, conditions, dialogue, health and safety.","Emploi, conditions, dialogue, santé et sécurité.")},
   {ic:"leaf",h:_("The environment","L’environnement"),p:_("Pollution, resources, climate, nature.","Pollution, ressources, climat, nature.")},
   {ic:"check",h:_("Fair operating practices","Loyauté des pratiques"),p:_("Anti-corruption, fair competition, value chain.","Anticorruption, concurrence loyale, chaîne de valeur.")},
   {ic:"cup",h:_("Consumer issues","Questions relatives aux consommateurs"),p:_("Safety, honest information, data protection.","Sécurité, information loyale, protection des données.")},
   {ic:"globe",h:_("Community involvement and development","Communautés et développement local"),p:_("Local jobs, skills, health, investment.","Emplois locaux, compétences, santé, investissement.")}]},
  {l:"dialog",scene:_("The certificate offer","L’offre de certificat"),lines:[
   say(DIEGO,"Eighteen thousand for a certificate the customer will like. Easy.","Dix-huit mille pour un certificat que le client appréciera. Facile."),
   say(MARTA,"We’d treat an “ISO 26000 certificate” as a red flag. The standard isn’t certifiable. We want to see what you actually do on each subject.","Nous verrions un « certificat ISO 26000 » comme un signal d’alerte. La norme n’est pas certifiable. Nous voulons voir ce que vous faites réellement sur chaque sujet."),
   you("Then we use ISO 26000 as a map: check each core subject, find our most relevant issues, and act on them.","Alors on utilise l’ISO 26000 comme une carte : passer en revue chaque question centrale, trouver nos enjeux les plus pertinents, et agir.")]}]},
 {k:"mcq",q:_("What should Cordova say about its use of ISO 26000?","Que doit dire Cordova de son usage de l’ISO 26000 ?"),
  o:_(["We used ISO 26000 as a guide","We are certified to ISO 26000","We are ISO 26000 compliant","ISO approved our social responsibility"],["Nous avons utilisé l’ISO 26000 comme guide","Nous sommes certifiés ISO 26000","Nous sommes conformes à l’ISO 26000","L’ISO a approuvé notre responsabilité sociétale"]),a:0,
  w:_("The standard contains no requirements to comply with or certify against.","La norme ne contient pas d’exigences auxquelles se conformer ou se faire certifier.")},
 {k:"match",q:_("Match each Cordova issue to its ISO 26000 core subject.","Associez chaque enjeu de Cordova à sa question centrale ISO 26000."),
  pairs:_([["Recruitment fees charged to agency workers","Labour practices"],["A customs facilitation payment","Fair operating practices"],["Water drawn from the city’s aquifer","The environment"],["Apprenticeships with local technical schools","Community involvement and development"]],[["Frais de recrutement facturés aux intérimaires","Relations et conditions de travail"],["Un paiement de facilitation en douane","Loyauté des pratiques"],["L’eau prélevée dans la nappe de la ville","L’environnement"],["L’apprentissage avec les lycées techniques locaux","Communautés et développement local"]]),
  w:_("Some issues touch several subjects; recruitment fees are also a human rights issue.","Certains enjeux touchent plusieurs sujets ; les frais de recrutement relèvent aussi des droits de l’Homme.")},
 {k:"multi",q:_("Which are among ISO 26000’s seven principles of social responsibility?","Lesquels font partie des sept principes de la responsabilité sociétale de l’ISO 26000 ?"),
  o:_(["Accountability","Transparency","Respect for stakeholder interests","Maximizing short-term profit"],["Redevabilité","Transparence","Reconnaissance des intérêts des parties prenantes","Maximisation du profit à court terme"]),a:[0,1,2],
  w:_("The others are ethical behaviour, respect for the rule of law, for international norms of behaviour and for human rights.","Les autres : comportement éthique, respect du principe de légalité, de la norme internationale de comportement et des droits de l’Homme.")}
 ]},
{id:"i26m1l2",min:10,t:_("Relevance, significance and sphere of influence","Pertinence, importance et sphère d’influence"),
 goals:_(["Find the relevant and significant issues","Use the sphere of influence","Identify and engage stakeholders"],["Trouver les enjeux pertinents et importants","Utiliser la sphère d’influence","Identifier et dialoguer avec les parties prenantes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where can Cordova make a difference?","Où Cordova peut-elle agir ?"),
  slides:[
  {l:"flow",h:_("From 37 issues to a short list","De 37 domaines d’action à une liste courte"),steps:[
   {h:_("Review all issues","Passer en revue"),p:_("ISO 26000 lists 37 issues under the seven subjects.","L’ISO 26000 liste 37 domaines d’action sous les sept questions.")},
   {h:_("Relevance","Pertinence"),p:_("Which apply to Cordova’s activities and value chain?","Lesquels concernent les activités et la chaîne de valeur de Cordova ?")},
   {h:_("Significance","Importance"),p:_("Severity of impacts, stakeholder concerns, law.","Gravité des impacts, attentes des parties prenantes, loi.")},
   {h:_("Sphere of influence","Sphère d’influence"),p:_("Where Cordova can affect others’ behaviour, such as suppliers.","Là où Cordova peut influencer d’autres acteurs, comme les fournisseurs.")}]},
  {l:"dialog",scene:_("Stakeholder mapping","Cartographie des parties prenantes"),lines:[
   say(SOFIA,"The neighbourhood association complains every summer about paint smell. They’ve never been invited in.","L’association de quartier se plaint chaque été de l’odeur de peinture. Elle n’a jamais été invitée."),
   say(RAUL,"And the agency that supplies 90 of our night workers charges them a fee to get the job.","Et l’agence qui fournit 90 de nos ouvriers de nuit leur fait payer des frais pour obtenir le poste."),
   you("Both are in our sphere of influence. We invite the association for a site visit and require the agency to stop charging workers, with repayment.","Les deux sont dans notre sphère d’influence. On invite l’association à visiter le site et on exige de l’agence qu’elle cesse de facturer les travailleurs, avec remboursement.")]}]},
 {k:"sort",q:_("Inside Cordova’s direct control, or within its sphere of influence?","Sous le contrôle direct de Cordova, ou dans sa sphère d’influence ?"),cats:_(["Direct control","Sphere of influence"],["Contrôle direct","Sphère d’influence"]),
  items:[[_("Overtime rules for Cordova employees","Les règles d’heures sup des salariés de Cordova"),0],[_("Recruitment fees charged by the staffing agency","Les frais facturés par l’agence d’intérim"),1],[_("Solvent emissions from the paint line","Les émissions de solvants de la ligne de peinture"),0],[_("Working hours at the steel mill","Les horaires de travail à l’aciérie"),1]],
  w:_("Responsibility does not stop at the fence line; influence brings a responsibility to use it.","La responsabilité ne s’arrête pas à la clôture ; l’influence implique le devoir de l’exercer.")},
 {k:"mcq",q:_("What makes a stakeholder relevant under ISO 26000?","Qu’est-ce qui rend une partie prenante pertinente selon l’ISO 26000 ?"),
  o:_(["An interest that can be affected by Cordova’s activities","A large following on social media","A contract with Cordova worth over 1 million","Membership of the same industry association"],["Un intérêt susceptible d’être affecté par les activités de Cordova","Une grande audience sur les réseaux sociaux en ligne","Un contrat de plus d’un million avec Cordova","L’appartenance à la même fédération professionnelle"]),a:0,
  w:_("Affected interests matter even when those affected are not organized or vocal.","Les intérêts affectés comptent même quand les personnes concernées ne sont ni organisées ni audibles.")}
 ]}
],
quiz:[
 {q:_("Can an organization be certified to ISO 26000?","Une organisation peut-elle être certifiée ISO 26000 ?"),o:_(["No, it is guidance only","Yes, every three years","Only large companies","Only in Europe"],["Non, ce sont des lignes directrices","Oui, tous les trois ans","Seulement les grandes entreprises","Seulement en Europe"]),a:0,w:_("Not certifiable.","Non certifiable.")},
 {q:_("How many core subjects does ISO 26000 have?","Combien de questions centrales compte l’ISO 26000 ?"),o:_(["Seven","Five","Ten","Seventeen"],["Sept","Cinq","Dix","Dix-sept"]),a:0,w:_("Governance first.","La gouvernance en premier.")},
 {q:_("A bribe to an official falls under…","Un pot-de-vin à un agent public relève de…"),o:_(["Fair operating practices","Consumer issues","The environment","Community involvement"],["La loyauté des pratiques","Les questions consommateurs","L’environnement","Les communautés"]),a:0,w:_("Anti-corruption.","Anticorruption.")},
 {q:_("Agency recruitment fees are within Cordova’s…","Les frais de l’agence d’intérim sont dans la…"),o:_(["Sphere of influence","Direct control only","Marketing scope","Tax obligations"],["Sphère d’influence de Cordova","Seul contrôle direct","Périmètre marketing","Obligation fiscale"]),a:0,w:_("Use the influence.","Exercer l’influence.")}
]};

M[1]={id:"i26m2",t:_("ISO 20400: sustainable procurement","ISO 20400 : les achats responsables"),
lessons:[
{id:"i26m2l1",min:10,t:_("Prioritizing where to act in the supply base","Prioriser l’action dans la base fournisseurs"),
 goals:_(["Know what ISO 20400 covers","Prioritize by risk, opportunity and leverage","Avoid questionnaire fatigue"],["Savoir ce que couvre l’ISO 20400","Prioriser par risque, opportunité et levier","Éviter la lassitude des questionnaires"]),
 steps:[
 {k:"vis",v:"deck",h:_("820 suppliers, one buyer","820 fournisseurs, un acheteur"),
  slides:[
  {l:"big",kick:_("ISO 20400:2017","ISO 20400:2017"),big:_("Guidance on integrating sustainability into procurement: policy, strategy, organization and the procurement process. It applies ISO 26000 thinking to buying.","Des lignes directrices pour intégrer la durabilité aux achats : politique, stratégie, organisation et processus achats. Elle applique la logique de l’ISO 26000 aux achats."),sub:_("Like ISO 26000, it is guidance and not intended for certification.","Comme l’ISO 26000, ce sont des lignes directrices non destinées à la certification.")},
  {l:"dialog",scene:_("Purchasing team","Équipe achats"),lines:[
   say(RAUL,"The customer wants sustainability data from our suppliers. Shall I send a 90-question survey to all 820?","Le client veut des données de durabilité sur nos fournisseurs. J’envoie un questionnaire de 90 questions aux 820 ?"),
   you("Most won’t answer and the rest will tick boxes. We prioritize: which categories carry the highest sustainability risk and where do we have leverage?","La plupart ne répondront pas et les autres cocheront des cases. On priorise : quelles catégories portent le plus de risques de durabilité, et où avons-nous du poids ?")]},
  {l:"bars",h:_("Sustainability risk by spend category (score out of 25)","Risque de durabilité par catégorie d’achat (score sur 25)"),rows:[{lab:_("Staffing agencies","Agences d’intérim"),v:21,val:_("21","21")},{lab:_("Steel coils","Bobines d’acier"),v:19,val:_("19","19")},{lab:_("Paints and solvents","Peintures et solvants"),v:16,val:_("16","16")},{lab:_("Road freight","Transport routier"),v:14,val:_("14","14")},{lab:_("Office supplies","Fournitures de bureau"),v:4,val:_("4","4")}],note:_("Severity of social and environmental risk × likelihood, before considering spend and leverage.","Gravité des risques sociaux et environnementaux × probabilité, avant prise en compte du montant et du levier.")}]},
 {k:"order",q:_("Put a sensible prioritization in order.","Remettez une priorisation sensée dans l’ordre."),
  items:_(["Group the 820 suppliers into spend categories","Score each category’s sustainability risks and opportunities","Weigh Cordova’s spend and leverage in each","Pick priority categories and suppliers","Engage those suppliers with targeted questions and visits"],["Regrouper les 820 fournisseurs par catégorie d’achat","Coter les risques et opportunités de chaque catégorie","Pondérer par le montant et le levier de Cordova","Choisir les catégories et fournisseurs prioritaires","Engager ces fournisseurs avec des questions ciblées et des visites"]),
  w:_("Prioritization puts limited effort where it matters most.","La priorisation place un effort limité là où il compte le plus.")},
 {k:"mcq",q:_("Staffing agencies score highest on risk but are a small share of spend. What should Cordova do?","Les agences d’intérim ont le risque le plus élevé mais une faible part des achats. Que doit faire Cordova ?"),
  o:_(["Keep them a priority because the human impact is severe","Drop them because spend is too small to matter","Wait until spend grows above a set threshold","Ask the customer to manage the agencies instead"],["Les garder prioritaires car l’impact humain est grave","Les écarter car le montant est trop faible","Attendre que le montant dépasse un seuil","Demander au client de gérer les agences"]),a:0,
  w:_("Spend shows leverage, not the severity of impacts on people.","Le montant indique le levier, pas la gravité des impacts sur les personnes.")}
 ]},
{id:"i26m2l2",min:10,t:_("Sustainability in the procurement process","La durabilité dans le processus achats"),
 goals:_(["Put requirements in specifications","Use total cost of ownership","Manage supplier performance and improvement"],["Intégrer les exigences aux cahiers des charges","Utiliser le coût total de possession","Piloter la performance et le progrès fournisseurs"]),
 steps:[
 {k:"vis",v:"deck",h:_("The paint tender","L’appel d’offres peinture"),
  slides:[
  {l:"flow",h:_("Where sustainability enters the process","Où la durabilité entre dans le processus"),steps:[
   {h:_("Plan","Planifier"),p:_("Question the need: could a powder coating remove solvents?","Interroger le besoin : un revêtement poudre supprimerait-il les solvants ?")},
   {h:_("Specify","Spécifier"),p:_("Low-VOC requirement, take-back of containers.","Exigence de faibles COV, reprise des contenants.")},
   {h:_("Select","Sélectionner"),p:_("Weighted criteria, including total cost of ownership.","Critères pondérés, dont coût total de possession.")},
   {h:_("Manage the contract","Gérer le contrat"),p:_("Performance indicators and joint improvement plans.","Indicateurs de performance et plans de progrès communs.")},
   {h:_("Review and learn","Revoir et apprendre"),p:_("Results feed the next tender.","Les résultats nourrissent le prochain appel d’offres.")}]},
  {l:"compare",neutral:true,h:_("Two paint offers over five years","Deux offres de peinture sur cinq ans"),
   left:{h:_("Solvent paint","Peinture solvant"),items:_(["Price 4.10 per kg","Hazardous waste and permits 0.70 per kg","Ventilation energy 0.40 per kg"],["Prix 4,10 par kg","Déchets dangereux et permis 0,70 par kg","Énergie de ventilation 0,40 par kg"])},
   right:{h:_("Powder coating","Peinture poudre"),items:_(["Price 4.80 per kg","Overspray reused; waste 0.15 per kg","Ventilation energy 0.20 per kg"],["Prix 4,80 par kg","Surplus réutilisé ; déchets 0,15 par kg","Énergie de ventilation 0,20 par kg"])}}]},
 {k:"num",q:_("Using the figures shown, how much cheaper per kg is powder coating on total cost of ownership?","Avec les chiffres présentés, de combien la poudre est-elle moins chère par kg en coût total de possession ?"),a:0.05,tol:0.001,
  w:_("Solvent 4.10 + 0.70 + 0.40 = 5.20. Powder 4.80 + 0.15 + 0.20 = 5.15. Powder is 0.05 cheaper per kg, and removes most solvent emissions.","Solvant 4,10 + 0,70 + 0,40 = 5,20. Poudre 4,80 + 0,15 + 0,20 = 5,15. La poudre est moins chère de 0,05 par kg, et supprime l’essentiel des émissions de solvants.")},
 {k:"spot",q:_("Tap the weak practices in Cordova’s current supplier management.","Touchez les pratiques faibles de la gestion fournisseurs actuelle."),
  sents:_(["Suppliers sign the code of conduct once and are never checked again.","The staffing agency contract now bans worker-paid recruitment fees, with audits.","Any supplier with a nonconformity is dropped immediately, without a chance to fix it.","High-risk suppliers get a joint improvement plan with quarterly reviews."],["Les fournisseurs signent le code de conduite une fois et ne sont jamais revérifiés.","Le contrat de l’agence interdit désormais les frais payés par les travailleurs, avec audits.","Tout fournisseur en non-conformité est écarté immédiatement, sans possibilité de corriger.","Les fournisseurs à risque ont un plan de progrès commun revu chaque trimestre."]),a:[0,2],
  w:_("A signature is not assurance, and cutting suppliers at once can harm the workers it was meant to protect. ISO 20400 favours engagement and improvement.","Une signature n’est pas une assurance, et rompre immédiatement peut nuire aux travailleurs qu’on voulait protéger. L’ISO 20400 privilégie l’engagement et le progrès.")}
 ]}
],
quiz:[
 {q:_("ISO 20400 provides…","L’ISO 20400 fournit…"),o:_(["Guidance on sustainable procurement","Certifiable procurement requirements","A supplier rating database","A legal duty for buyers"],["Des lignes directrices d’achats responsables","Des exigences achats certifiables","Une base de notation fournisseurs","Une obligation légale pour les acheteurs"]),a:0,w:_("Guidance.","Lignes directrices.")},
 {q:_("Supplier prioritization should mainly use…","La priorisation fournisseurs doit surtout utiliser…"),o:_(["Risk, opportunity and leverage","Alphabetical order of names","Spend alone, nothing else","The longest relationships"],["Risque, opportunité et levier","L’ordre alphabétique","Le seul montant","Les relations les plus anciennes"]),a:0,w:_("Focus effort.","Concentrer l’effort.")},
 {q:_("Total cost of ownership includes…","Le coût total de possession inclut…"),o:_(["Price, use and disposal costs","The purchase price only","Only transport costs","The supplier’s profit"],["Prix, coûts d’usage et d’élimination","Seulement le prix d’achat","Seulement le transport","La marge du fournisseur"]),a:0,w:_("Whole life.","Toute la vie.")},
 {q:_("When a supplier has a nonconformity, ISO 20400 favours…","Face à une non-conformité fournisseur, l’ISO 20400 privilégie…"),o:_(["Engagement and improvement","Immediate termination","Ignoring it","A public warning"],["L’engagement et le progrès","La rupture immédiate","L’indifférence","Un avertissement public"]),a:0,w:_("Exit as last resort.","Rupture en dernier recours.")}
]};

M[2]={id:"i26m3",t:_("Putting it together","Tout assembler"),
lessons:[
{id:"i26m3l1",min:10,t:_("Due diligence and grievance mechanisms","Diligence raisonnable et mécanismes de réclamation"),
 goals:_(["Run human rights due diligence","Offer a grievance channel","Remedy harm"],["Mener une diligence droits de l’Homme","Offrir un canal de réclamation","Réparer les dommages"]),
 steps:[
 {k:"vis",v:"deck",h:_("The agency workers’ fees","Les frais des intérimaires"),
  slides:[
  {l:"flow",h:_("Due diligence in four steps","La diligence en quatre étapes"),steps:[
   {h:_("Identify","Identifier"),p:_("Interviews show 90 night workers each paid about 3,500 pesos to get hired.","Les entretiens montrent que 90 ouvriers de nuit ont payé chacun environ 3 500 pesos pour être embauchés.")},
   {h:_("Act","Agir"),p:_("Contract ban on fees; the agency repays workers.","Interdiction contractuelle ; l’agence rembourse les travailleurs.")},
   {h:_("Track","Suivre"),p:_("Anonymous worker surveys every quarter.","Enquêtes anonymes auprès des travailleurs chaque trimestre.")},
   {h:_("Communicate","Communiquer"),p:_("Report what was found and fixed.","Rendre compte de ce qui a été trouvé et corrigé.")}]},
  {l:"dialog",scene:_("Remedy meeting","Réunion de réparation"),lines:[
   say(RAUL,"The agency says the fees were for training and uniforms.","L’agence dit que les frais couvraient formation et uniformes."),
   say(SOFIA,"Training was our induction. Uniforms we provide.","La formation, c’était notre accueil. Les uniformes, c’est nous qui les fournissons."),
   you("Then the agency repays all 90 workers within 60 days, and we verify payment with the workers themselves, not only with the agency.","Alors l’agence rembourse les 90 travailleurs sous 60 jours, et on vérifie le paiement auprès des travailleurs eux-mêmes, pas seulement de l’agence.")]}]},
 {k:"num",q:_("90 workers each paid 3,500 pesos. What is the total the agency must repay?","90 travailleurs ont payé chacun 3 500 pesos. Quel est le total à rembourser par l’agence ?"),a:315000,tol:1,unit:"MXN",
  w:_("90 × 3,500 = 315,000 pesos.","90 × 3 500 = 315 000 pesos.")},
 {k:"multi",q:_("What makes a grievance mechanism effective for agency workers?","Qu’est-ce qui rend un mécanisme de réclamation efficace pour les intérimaires ?"),
  o:_(["Available in their language, anonymously","Protection from retaliation by the agency","Clear timelines and feedback","Complaints routed only through the agency"],["Accessible dans leur langue, anonymement","Protection contre les représailles de l’agence","Des délais et retours clairs","Des plaintes transmises seulement via l’agence"]),a:[0,1,2],
  w:_("Workers will not complain about an agency through that same agency.","Les travailleurs ne se plaindront pas d’une agence par cette même agence.")}
 ]},
{id:"i26m3l2",min:9,t:_("Capstone: answering the customer","Projet final : répondre au client"),
 goals:_(["Link ISO 26000 and 20400 to management systems","Report honestly","Avoid overclaiming"],["Relier ISO 26000 et 20400 aux systèmes de management","Rendre compte honnêtement","Éviter les allégations excessives"]),
 steps:[
 {k:"vis",v:"deck",h:_("How the guidance fits the system","Comment les lignes directrices s’articulent au système"),
  slides:[
  {l:"icons",h:_("Guidance and requirements together","Lignes directrices et exigences ensemble"),items:[
   {ic:"search",h:_("ISO 26000","ISO 26000"),p:_("Map of issues and principles; helps find what matters.","Carte des enjeux et principes ; aide à trouver ce qui compte.")},
   {ic:"coin",h:_("ISO 20400","ISO 20400"),p:_("Brings that thinking into purchasing decisions.","Fait entrer cette logique dans les décisions d’achat.")},
   {ic:"target",h:_("ISO/UNDP 53001, 14001, 45001","ISO/UNDP 53001, 14001, 45001"),p:_("Certifiable systems that manage the priorities found.","Systèmes certifiables qui pilotent les priorités identifiées.")},
   {ic:"doc",h:_("GRI or ESRS","GRI ou ESRS"),p:_("How results are reported.","Comment les résultats sont publiés.")}]}]},
 {k:"mcq",q:_("Which answer to the customer’s assessment is best?","Quelle réponse à l’évaluation du client est la meilleure ?"),
  o:_(["We used ISO 26000 and 20400 as guides; here are our priorities and results","We hold an ISO 26000 certificate covering all social issues","All 820 suppliers signed our code, so the supply chain is clean","We plan to look at social responsibility next year"],["Nous avons utilisé l’ISO 26000 et 20400 comme guides ; voici nos priorités et résultats","Nous détenons un certificat ISO 26000 couvrant tous les sujets sociaux","Les 820 fournisseurs ont signé notre code, la chaîne est donc saine","Nous prévoyons d’examiner la responsabilité sociétale l’an prochain"]),a:0,
  w:_("Accurate wording plus evidence: priorities, actions, the agency remedy and the paint switch.","Une formulation exacte plus des preuves : priorités, actions, réparation pour l’agence et changement de peinture.")},
 {k:"fill",q:_("Complete Cordova’s summary.","Complétez la synthèse de Cordova."),
  text:_("We used ISO 26000 to find our most {0} issues, ISO 20400 to {1} suppliers by risk, required the agency to {2} recruitment fees, and chose powder coating on total {3}.","Nous avons utilisé l’ISO 26000 pour trouver nos enjeux les plus {0}, l’ISO 20400 pour {1} les fournisseurs par risque, exigé de l’agence qu’elle {2} les frais de recrutement, et choisi la poudre sur le {3} total de possession."),
  bank:_(["significant","prioritize","repay","cost of ownership","popular","ignore","double","price"],["importants","prioriser","rembourse","coût","populaires","ignorer","double","prix"]),a:[0,1,2,3],
  w:_("Specific, verifiable and honest about what the standards are.","Précis, vérifiable et honnête sur la nature des normes.")}
 ]}
],
quiz:[
 {q:_("The four due diligence steps are…","Les quatre étapes de la diligence sont…"),o:_(["Identify, act, track, communicate","Plan, buy, pay, archive","Audit, certify, sell, repeat","Ask, sign, file, forget"],["Identifier, agir, suivre, communiquer","Planifier, acheter, payer, archiver","Auditer, certifier, vendre, répéter","Demander, signer, classer, oublier"]),a:0,w:_("Continuous.","Continu.")},
 {q:_("Repayment to workers should be verified…","Le remboursement des travailleurs doit être vérifié…"),o:_(["With the workers themselves","Only with the agency","Only by email","Not at all"],["Auprès des travailleurs eux-mêmes","Seulement auprès de l’agence","Seulement par courriel","Pas du tout"]),a:0,w:_("Independent check.","Contrôle indépendant.")},
 {q:_("ISO 26000 and 20400 are best paired with…","L’ISO 26000 et la 20400 s’associent le mieux à…"),o:_(["Certifiable management systems","Nothing else at all","Brand marketing campaigns","Corporate tax planning"],["Des systèmes de management certifiables","Rien d’autre du tout","Des campagnes de marketing","La planification fiscale de l’entreprise"]),a:0,w:_("Guidance plus system.","Guide plus système.")},
 {q:_("A signed code from all suppliers proves…","Un code signé par tous les fournisseurs prouve…"),o:_(["Little on its own","A clean supply chain","Full compliance","ISO certification"],["Peu de chose à lui seul","Une chaîne saine","Une conformité totale","Une certification ISO"]),a:0,w:_("Verify.","Vérifier.")}
]};

const EX=[
{q:_("What does ISO 26000 provide?","Que fournit l’ISO 26000 ?"),o:_(["Guidance on social responsibility","Certifiable social requirements","A labour law for all countries","A rating of companies’ ethics"],["Des lignes directrices sur la responsabilité sociétale","Des exigences sociales certifiables","Un droit du travail pour tous les pays","Une notation éthique des entreprises"]),a:0,w:_("Not for certification.","Pas de certification.")},
{q:_("What is the status of ISO 26000 in December 2026?","Quel est le statut de l’ISO 26000 en décembre 2026 ?"),o:_(["The 2010 edition, confirmed in 2025","A 2026 certifiable edition","Withdrawn and replaced by 53001","A draft not yet published"],["L’édition 2010, confirmée en 2025","Une édition 2026 certifiable","Retirée et remplacée par la 53001","Un projet non encore publié"]),a:0,w:_("Still current.","Toujours en vigueur.")},
{q:_("How should an organization describe its use of ISO 26000?","Comment une organisation doit-elle décrire son usage de l’ISO 26000 ?"),o:_(["We used ISO 26000 as a guide","We are ISO 26000 certified","We comply fully with ISO 26000","ISO endorses our approach"],["Nous avons utilisé l’ISO 26000 comme guide","Nous sommes certifiés ISO 26000","Nous sommes pleinement conformes à l’ISO 26000","L’ISO cautionne notre démarche"]),a:0,w:_("ISO’s suggested wording.","Formulation suggérée par l’ISO.")},
{q:_("Which are ISO 26000 core subjects?","Lesquels sont des questions centrales de l’ISO 26000 ?"),o:_(["Labour practices","Fair operating practices","Consumer issues","Share price performance"],["Relations et conditions de travail","Loyauté des pratiques","Questions relatives aux consommateurs","Performance boursière"]),a:[0,1,2],w:_("Seven in total.","Sept au total.")},
{q:_("Which are ISO 26000 principles?","Lesquels sont des principes de l’ISO 26000 ?"),o:_(["Accountability","Transparency","Respect for human rights","Growth at any cost"],["Redevabilité","Transparence","Respect des droits de l’Homme","Croissance à tout prix"]),a:[0,1,2],w:_("Seven principles.","Sept principes.")},
{q:_("A customs facilitation payment falls under which core subject?","Un paiement de facilitation en douane relève de quelle question centrale ?"),o:_(["Fair operating practices","Consumer issues","The environment","Community involvement"],["La loyauté des pratiques","Les questions consommateurs","L’environnement","Les communautés"]),a:0,w:_("Anti-corruption.","Anticorruption.")},
{q:_("What is the sphere of influence?","Qu’est-ce que la sphère d’influence ?"),o:_(["Relationships where the organization can affect others","The organization’s legal boundary only","Its social media audience","Its market share in a sector"],["Les relations où l’organisation peut influencer d’autres acteurs","Le seul périmètre juridique de l’organisation","Son audience sur les réseaux sociaux","Sa part de marché dans son secteur"]),a:0,w:_("E.g. suppliers.","Par ex. fournisseurs.")},
{q:_("What makes a stakeholder relevant?","Qu’est-ce qui rend une partie prenante pertinente ?"),o:_(["Interests affected by the organization","A large following on social media","A contract of large value","Being a direct competitor"],["Des intérêts affectés par l’organisation","Une grande audience en ligne","Un contrat important","Être un concurrent"]),a:0,w:_("Affected interests.","Intérêts affectés.")},
{q:_("What does ISO 20400 cover?","Que couvre l’ISO 20400 ?"),o:_(["Integrating sustainability into procurement","Certifying suppliers’ products","Customs procedures for imports","Quality inspection of parts"],["L’intégration de la durabilité aux achats","La certification des produits fournisseurs","Les procédures douanières","Le contrôle qualité des pièces"]),a:0,w:_("Guidance, 2017.","Lignes directrices, 2017.")},
{q:_("Why not send a 90-question survey to all 820 suppliers?","Pourquoi ne pas envoyer 90 questions aux 820 fournisseurs ?"),o:_(["Effort should focus on priority categories","Surveys are banned by ISO 20400","Suppliers are not stakeholders","Data is never useful"],["L’effort doit porter sur les catégories prioritaires","L’ISO 20400 interdit les questionnaires","Les fournisseurs ne sont pas parties prenantes","Les données ne servent jamais"]),a:0,w:_("Prioritize.","Prioriser.")},
{q:_("Which factors should drive supplier prioritization?","Quels facteurs doivent guider la priorisation fournisseurs ?"),o:_(["Sustainability risk","Opportunity","Leverage","Alphabetical order"],["Le risque de durabilité","L’opportunité","Le levier","L’ordre alphabétique"]),a:[0,1,2],w:_("Focus effort.","Concentrer l’effort.")},
{q:_("Staffing agencies are high risk but low spend. What should happen?","Les agences d’intérim sont à haut risque mais à faible montant. Que faire ?"),o:_(["Keep them a priority","Drop them from scope","Wait for spend to grow","Let the customer handle it"],["Les garder prioritaires","Les exclure du périmètre","Attendre que le montant augmente","Laisser le client s’en charger"]),a:0,w:_("Severity over spend.","Gravité avant montant.")},
{q:_("Where should sustainability first enter a procurement process?","Où la durabilité doit-elle d’abord entrer dans le processus achats ?"),o:_(["When planning and questioning the need","Only after the contract is signed","Only at invoice payment","Only during audits"],["À la planification, en interrogeant le besoin","Seulement après la signature du contrat","Seulement au paiement des factures","Seulement pendant les audits fournisseurs"]),a:0,w:_("Biggest influence early.","Influence maximale en amont.")},
{q:_("Solvent paint costs 5.20 per kg in total and powder 5.15. Which is cheaper on total cost of ownership?","La peinture solvant coûte 5,20 par kg au total et la poudre 5,15. Laquelle est moins chère en coût total ?"),o:_(["Powder, by 0.05 per kg","Solvent, by 0.70 per kg","They cost exactly the same","Solvent, by 0.05 per kg"],["La poudre, de 0,05 par kg","Le solvant, de 0,70 par kg","Elles coûtent exactement pareil","Le solvant, de 0,05 par kg"]),a:0,w:_("Despite a higher price.","Malgré un prix plus élevé.")},
{q:_("Why is a signed supplier code alone weak?","Pourquoi un code fournisseur signé seul est-il faible ?"),o:_(["A signature is not verification","Codes are illegal","Suppliers cannot read codes","Codes replace contracts"],["Une signature n’est pas une vérification","Les codes sont illégaux","Les fournisseurs ne savent pas lire","Les codes remplacent les contrats"]),a:0,w:_("Verify.","Vérifier.")},
{q:_("What does ISO 20400 favour when a supplier falls short?","Que privilégie l’ISO 20400 quand un fournisseur est en défaut ?"),o:_(["Engagement and an improvement plan","Immediate termination of the contract","Ignoring the issue","Publishing the supplier’s name"],["L’engagement et un plan de progrès","La rupture immédiate du contrat","L’indifférence","La publication du nom"]),a:0,w:_("Exit as last resort.","Rupture en dernier recours.")},
{q:_("What are the four steps of due diligence?","Quelles sont les quatre étapes de la diligence raisonnable ?"),o:_(["Identify, act, track, communicate","Plan, buy, pay, file","Sign, audit, certify, sell","Survey, score, rank, drop"],["Identifier, agir, suivre, communiquer","Planifier, acheter, payer, classer","Signer, auditer, certifier, vendre","Interroger, noter, classer, écarter"]),a:0,w:_("Continuous.","Continu.")},
{q:_("90 workers each paid 3,500 pesos in fees. What is the total to repay?","90 travailleurs ont payé 3 500 pesos chacun. Quel total rembourser ?"),o:_(["315,000 pesos","31,500 pesos","3,500 pesos","350,000 pesos"],["315 000 pesos","31 500 pesos","3 500 pesos","350 000 pesos"]),a:0,w:_("90 × 3,500.","90 × 3 500.")},
{q:_("What makes a grievance channel effective for agency workers?","Qu’est-ce qui rend un canal de réclamation efficace pour les intérimaires ?"),o:_(["Their language and anonymity","Protection from retaliation","Clear timelines","Routing through the agency"],["Leur langue et l’anonymat","Protection contre les représailles","Des délais clairs","Passage par l’agence"]),a:[0,1,2],w:_("Trust.","Confiance.")},
{q:_("How do ISO 26000 and 20400 relate to certifiable systems such as 53001?","Quel lien entre l’ISO 26000, la 20400 et des systèmes certifiables comme la 53001 ?"),o:_(["Guidance helps find priorities the systems manage","They replace the need for any system","They conflict with management systems","They apply only to public bodies"],["Les lignes directrices aident à trouver les priorités que les systèmes pilotent","Elles dispensent de tout système de management","Elles contredisent les systèmes de management certifiables","Elles ne visent que les organismes du secteur public"]),a:0,w:_("Complementary.","Complémentaires.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i26={id:"i26",label:_("ISO TRACK · ISO 26000 & 20400","PARCOURS ISO · ISO 26000 ET 20400"),
 t:_("ISO 26000 Social Responsibility and ISO 20400 Sustainable Procurement","La responsabilité sociétale ISO 26000 et les achats responsables ISO 20400"),
 d:_("Two guidance standards in practice: the seven principles and core subjects of ISO 26000, relevance, significance and sphere of influence, stakeholders, ISO 20400 supplier prioritization by risk and leverage, sustainability in specifications and total cost of ownership, supplier engagement, due diligence, grievance mechanisms and remedy, and honest claims.","Deux normes de lignes directrices en pratique : les sept principes et questions centrales de l’ISO 26000, pertinence, importance et sphère d’influence, parties prenantes, priorisation fournisseurs par risque et levier selon l’ISO 20400, durabilité dans les cahiers des charges et coût total de possession, engagement fournisseurs, diligence raisonnable, mécanismes de réclamation et réparation, et allégations honnêtes."),
 case:{icon:"🤝",name:"Cordova Components",h:_("An “ISO 26000 certificate” for sale","Un « certificat ISO 26000 » à vendre"),p:_("You turn down a fake certificate, map Cordova’s real issues, prioritize 820 suppliers, get recruitment fees repaid to 90 agency workers and switch to a cleaner paint on total cost.","Vous refusez un faux certificat, cartographiez les vrais enjeux de Cordova, priorisez 820 fournisseurs, obtenez le remboursement de 90 intérimaires et passez à une peinture plus propre sur le coût total.")},
 certDisc:_("Ankaa Partners training certificate. ISO 26000 and ISO 20400 are guidance standards and are not certifiable; this is not an ISO certification. Ankaa Partners is not affiliated with ISO or any certification body.","Certificat de formation Ankaa Partners. L’ISO 26000 et l’ISO 20400 sont des lignes directrices non certifiables ; ce certificat n’est pas une certification ISO. Ankaa Partners n’est affilié ni à l’ISO ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i26=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i26");
})();
