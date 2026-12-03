/* Course 1: interactive exercises added after each lesson's key-idea card */
(function(){
const _=(en,fr)=>({en,fr});
window.C1_EX = {
l11:[
 {k:"mcq", q:_("A board member says: “ESG is our marketing team’s job.” What is the best reply?","Un administrateur affirme : « L’ESG, c’est le travail du marketing. » Quelle est la meilleure réponse ?"),
  o:_(["Agreed, ESG is mainly about communication","ESG is a lens on how environmental, social and governance issues affect our risk and value, so it concerns the whole business","ESG only matters if we are listed","ESG is a legal reporting form"],
      ["D’accord, l’ESG relève surtout de la communication","L’ESG est une grille de lecture de l’effet des enjeux environnementaux, sociaux et de gouvernance sur nos risques et notre valeur : il concerne toute l’entreprise","L’ESG ne compte que si nous sommes cotés","L’ESG est un formulaire de reporting légal"]), a:1,
  w:_("ESG is used by investors, customers, regulators and staff to judge risk and long-term value. That makes it a business question, not a slogan.","Investisseurs, clients, régulateurs et salariés utilisent l’ESG pour juger le risque et la valeur à long terme. C’est donc une question d’entreprise, pas un slogan.")},
 {k:"sort", q:_("Which pillar does each issue belong to?","À quel pilier appartient chaque enjeu ?"), cats:_(["E","S","G"],["E","S","G"]),
  items:[[_("Water use at a factory","Consommation d’eau d’une usine"),0],[_("Health and safety of workers","Santé et sécurité des salariés"),1],[_("Independence of the board","Indépendance du conseil"),2],[_("Executive pay linked to targets","Rémunération des dirigeants liée aux objectifs"),2],[_("Scope 1 emissions","Émissions du scope 1"),0],[_("Labour conditions at suppliers","Conditions de travail chez les fournisseurs"),1]],
  w:_("E covers the planet, S covers people, G covers how the company is directed and controlled.","E concerne la planète, S les personnes, G la manière dont l’entreprise est dirigée et contrôlée.")}
],
l12:[
 {k:"sort", q:_("Is each statement closer to CSR or to ESG?","Chaque phrase relève-t-elle plutôt de la RSE ou de l’ESG ?"), cats:_(["CSR","ESG"],["RSE","ESG"]),
  items:[[_("We sponsored a local school this year","Nous avons parrainé une école locale cette année"),0],[_("Water scarcity could halt our main plant","La pénurie d’eau pourrait arrêter notre usine principale"),1],[_("Staff volunteered for a beach clean-up","Les salariés ont nettoyé une plage bénévolement"),0],[_("Weak controls raise our cost of capital","Des contrôles faibles augmentent notre coût du capital"),1]],
  w:_("CSR describes what a company chooses to give. ESG asks what these issues mean for risk and value.","La RSE décrit ce qu’une entreprise choisit de donner. L’ESG demande ce que ces enjeux signifient pour le risque et la valeur.")},
 {k:"mcq", q:_("MegaFab wants to say it is “SDG-compliant”. What is wrong with that?","MegaFab veut se dire « conforme aux ODD ». Qu’est-ce qui ne va pas ?"),
  o:_(["Nothing, the SDGs are a certification","The SDGs are goals for countries, not a standard a company can comply with","The SDGs only cover climate","The SDGs ended in 2020"],["Rien, les ODD sont une certification","Les ODD sont des objectifs pour les États, pas une norme à laquelle une entreprise peut se conformer","Les ODD ne couvrent que le climat","Les ODD ont pris fin en 2020"]), a:1,
  w:_("Companies can show how they contribute to specific SDGs, but there is no SDG compliance or certificate.","Une entreprise peut montrer sa contribution à certains ODD, mais il n’existe ni conformité ni certificat ODD.")}
],
l13:[
 {k:"mcq", q:_("Why does Penrith Capital care about MegaFab’s ESG profile?","Pourquoi Penrith Capital s’intéresse-t-il au profil ESG de MegaFab ?"),
  o:_(["To decide on its charity budget","Because ESG issues can change the risk and value of its investment","Because it is legally required to give MegaFab a rating","It doesn’t, ESG is irrelevant to investors"],["Pour décider de son budget caritatif","Parce que les enjeux ESG peuvent modifier le risque et la valeur de son investissement","Parce que la loi l’oblige à noter MegaFab","Il ne s’y intéresse pas, l’ESG ne concerne pas les investisseurs"]), a:1,
  w:_("An investor reads ESG as information about future risk and returns.","Un investisseur lit l’ESG comme une information sur les risques et rendements futurs.")},
 {k:"mcq", q:_("What is the main benefit of following one company across the course?","Quel est le principal intérêt de suivre une seule entreprise pendant le cours ?"),
  o:_(["Fewer things to remember","You see how ESG issues connect and build on each other inside a real business","MegaFab paid for it","It avoids talking about real cases"],["Moins de choses à retenir","Voir comment les enjeux ESG s’articulent et s’enchaînent dans une vraie entreprise","MegaFab a payé pour cela","Cela évite de parler de cas réels"]), a:1,
  w:_("Problems in one area (say, a supplier issue) spill into others (reputation, contracts, financing).","Un problème dans un domaine (par exemple un fournisseur) déborde sur d’autres (réputation, contrats, financement).")}
],
l21:[
 {k:"sort", q:_("Value creation or value destruction?","Création ou destruction de valeur ?"), cats:_(["Creates","Destroys"],["Crée","Détruit"]),
  items:[[_("Energy efficiency cuts operating costs","L’efficacité énergétique réduit les coûts"),0],[_("A customer drops you for missing emissions data","Un client vous quitte faute de données d’émissions"),1],[_("Better access to green financing","Meilleur accès au financement vert"),0],[_("A fine for a pollution incident","Une amende pour pollution"),1],[_("Lower staff turnover","Moins de départs de salariés"),0]],
  w:_("The same issues can work both ways: managed well they create value, ignored they destroy it.","Les mêmes enjeux jouent dans les deux sens : bien gérés ils créent de la valeur, ignorés ils en détruisent.")},
 {k:"mcq", q:_("Which argument is most likely to convince MegaFab’s CFO?","Quel argument convaincra le plus le directeur financier de MegaFab ?"),
  o:_(["“It’s the right thing to do”","“Our EU customer will not renew a contract worth 18% of revenue without emissions data”","“Everyone is talking about ESG”","“It will look good on our website”"],["« C’est la bonne chose à faire »","« Notre client européen ne renouvellera pas un contrat de 18 % du CA sans données d’émissions »","« Tout le monde parle d’ESG »","« Cela fera bien sur notre site »"]), a:1,
  w:_("Tie the case to numbers the CFO already tracks: revenue at risk, costs, financing.","Reliez l’argument à des chiffres que le DAF suit déjà : CA à risque, coûts, financement.")}
],
l22:[
 {k:"mcq", q:_("MegaFab publishes no ESG data. How do rating agencies and investors read that?","MegaFab ne publie aucune donnée ESG. Comment agences et investisseurs l’interprètent-ils ?"),
  o:_(["As neutral","As unknown risk, which is treated much like known risk","As a sign of excellence","They ignore it"],["Comme neutre","Comme un risque inconnu, traité presque comme un risque avéré","Comme un signe d’excellence","Ils l’ignorent"]), a:1,
  w:_("Unmanaged or unmeasured risk still gets priced in, often harshly.","Un risque non géré ou non mesuré est quand même intégré dans les prix, souvent durement.")},
 {k:"sort", q:_("Match each event to the type of value destruction.","Associez chaque événement au type de destruction de valeur."), cats:_(["Regulatory","Market","Reputation"],["Réglementaire","Marché","Réputation"]),
  items:[[_("Fine for breaching discharge permits","Amende pour dépassement des rejets autorisés"),0],[_("Key customer switches to a lower-carbon supplier","Un client clé passe à un fournisseur moins carboné"),1],[_("NGO report names your supplier","Un rapport d’ONG cite votre fournisseur"),2]],
  w:_("Different channels, same root cause: an ESG issue left unmanaged.","Canaux différents, même cause : un enjeu ESG non géré.")}
],
l23:[
 {k:"sort", q:_("Which pillar failed or drove value in each case?","Quel pilier a fait défaut ou créé de la valeur dans chaque cas ?"), cats:_(["E","S","G"],["E","S","G"]),
  items:[[_("Enron: accounting fraud and failed oversight","Enron : fraude comptable et défaut de contrôle"),2],[_("Boohoo: supplier factory labour conditions","Boohoo : conditions de travail chez les fournisseurs"),1],[_("Ørsted: shift from fossil fuels to offshore wind","Ørsted : passage des fossiles à l’éolien en mer"),0]],
  w:_("Volkswagen mixes two: a governance failure that hid an environmental breach.","Volkswagen mêle les deux : une défaillance de gouvernance qui cachait une infraction environnementale.")},
 {k:"mcq", q:_("Which lesson from these cases applies most to MegaFab?","Quelle leçon de ces cas s’applique le mieux à MegaFab ?"),
  o:_(["ESG problems only hit giant companies","Hidden issues in governance or suppliers can become sudden, costly crises","Positive ESG news always outweighs problems","Cases from other sectors never apply"],["Les problèmes ESG ne touchent que les géants","Des problèmes cachés de gouvernance ou de fournisseurs peuvent devenir des crises soudaines et coûteuses","Les bonnes nouvelles ESG compensent toujours les problèmes","Les cas d’autres secteurs ne s’appliquent jamais"]), a:1,
  w:_("The pattern repeats across sectors: what is not managed eventually surfaces.","Le schéma se répète dans tous les secteurs : ce qui n’est pas géré finit par ressortir.")}
],
l31:[
 {k:"sort", q:_("Which framework fits each need?","Quel référentiel correspond à chaque besoin ?"), cats:_(["GRI","ISSB","CSRD"],["GRI","ISSB","CSRD"]),
  items:[[_("Report impacts on people and planet to all stakeholders","Rendre compte des impacts sur les personnes et la planète à toutes les parties prenantes"),0],[_("Tell investors how sustainability risks affect value","Expliquer aux investisseurs comment les risques de durabilité affectent la valeur"),1],[_("EU law that reaches MegaFab through its EU customers","Loi européenne qui atteint MegaFab via ses clients européens"),2]],
  w:_("Three frameworks, three jobs, increasingly aligned.","Trois référentiels, trois rôles, de plus en plus alignés.")},
 {k:"mcq", q:_("MegaFab is not in CSRD scope. Why should it still care?","MegaFab n’entre pas dans le champ de la CSRD. Pourquoi s’y intéresser quand même ?"),
  o:_(["It shouldn’t","Its EU customers need supplier data for their own reports and will ask for it","CSRD applies to every company worldwide","Because CSRD replaces GRI"],["Elle ne devrait pas","Ses clients européens ont besoin de données fournisseurs pour leurs propres rapports et les demanderont","La CSRD s’applique à toutes les entreprises du monde","Parce que la CSRD remplace la GRI"]), a:1,
  w:_("Value-chain data requests carry rules well beyond their direct scope.","Les demandes de données dans la chaîne de valeur portent les règles bien au-delà de leur champ direct.")}
],
l32:[
 {k:"order", q:_("Put MegaFab’s ratings response in a sensible order.","Mettez la réponse de MegaFab aux notations dans un ordre logique."),
  items:_(["Find out what the main ratings say about MegaFab","Separate missing-data gaps from real performance gaps","Publish the data that already exists","Send factual corrections to the agencies"],["Découvrir ce que disent les principales notations sur MegaFab","Distinguer les lacunes de données des vrais écarts de performance","Publier les données qui existent déjà","Envoyer des corrections factuelles aux agences"]),
  w:_("Know your position first, then fix what is cheapest and fastest: missing disclosure.","Connaître sa position d’abord, puis corriger ce qui est le moins cher et le plus rapide : les informations manquantes.")},
 {k:"mcq", q:_("Most of MegaFab’s rating gaps come from missing data. What does that mean?","La plupart des lacunes de MegaFab viennent de données manquantes. Qu’est-ce que cela signifie ?"),
  o:_(["MegaFab performs badly","Some of the score can improve quickly by disclosing what it already measures","Ratings can never be changed","MegaFab should stop answering agencies"],["MegaFab est peu performante","Une partie de la note peut vite s’améliorer en publiant ce qu’elle mesure déjà","Les notations ne changent jamais","MegaFab doit cesser de répondre aux agences"]), a:1,
  w:_("Disclosure gaps are often the quickest win, before any change in performance.","Les lacunes de publication sont souvent le gain le plus rapide, avant tout changement de performance.")}
],
l33:[
 {k:"sort", q:_("Who is most likely behind each request?","Qui est le plus probablement à l’origine de chaque demande ?"), cats:_(["Investor","Customer","Regulator","Employees"],["Investisseur","Client","Régulateur","Salariés"]),
  items:[[_("“What are your climate risks and how do they affect value?”","« Quels sont vos risques climatiques et leur effet sur la valeur ? »"),0],[_("“Send your product carbon footprint before contract renewal”","« Envoyez l’empreinte carbone du produit avant le renouvellement »"),1],[_("“File your environmental permit report”","« Déposez votre rapport d’autorisation environnementale »"),2],[_("“What is the company doing about safety and fair pay?”","« Que fait l’entreprise pour la sécurité et une rémunération juste ? »"),3]],
  w:_("Each group asks in its own language, but the answers come from one shared data set.","Chaque groupe s’exprime dans son propre langage, mais les réponses viennent d’un même jeu de données.")},
 {k:"mcq", q:_("Four requests land in the same quarter. What should MegaFab do?","Quatre demandes arrivent le même trimestre. Que doit faire MegaFab ?"),
  o:_(["Answer the loudest one only","Run four separate projects","Build one data set and answer each group from it","Ignore them until regulation forces action"],["Répondre seulement à la plus pressante","Lancer quatre projets séparés","Construire un seul jeu de données et répondre à chacun à partir de lui","Les ignorer jusqu’à ce que la loi l’impose"]), a:2,
  w:_("Collect once, answer many times.","Collecter une fois, répondre plusieurs fois.")}
],
l41:[
 {k:"mcq", q:_("Where should MegaFab’s first ESG action start?","Par où doit commencer la première action ESG de MegaFab ?"),
  o:_(["A full list of every ESG topic","The specific data asked for in a real request, such as the EU customer’s questionnaire","A competitor’s sustainability report","A brand campaign"],["Une liste complète de tous les thèmes ESG","Les données précises demandées dans une vraie requête, comme le questionnaire du client européen","Le rapport RSE d’un concurrent","Une campagne de marque"]), a:1,
  w:_("The scope of the real request is the scope of your first action.","Le périmètre de la vraie demande est le périmètre de votre première action.")},
 {k:"sort", q:_("Strong or weak argument for the internal case?","Argument fort ou faible pour convaincre en interne ?"), cats:_(["Strong","Weak"],["Fort","Faible"]),
  items:[[_("Revenue at risk from a named customer","CA à risque chez un client identifié"),0],[_("“Our competitors have a nice report”","« Nos concurrents ont un beau rapport »"),1],[_("Cost of energy we could save","Coût de l’énergie économisable"),0],[_("“ESG is trendy”","« L’ESG est à la mode »"),1]],
  w:_("Concrete, quantified and tied to an existing decision wins.","Concret, chiffré et lié à une décision existante : c’est ce qui convainc.")}
],
l42:[
 {k:"sort", q:_("Quick win or trap?","Gain rapide ou piège ?"), cats:_(["Quick win","Trap"],["Gain rapide","Piège"]),
  items:[[_("Answer the customer questionnaire with existing energy data","Répondre au questionnaire client avec les données d’énergie existantes"),0],[_("Launch a “100% green” campaign next month","Lancer une campagne « 100 % verte » le mois prochain"),1],[_("Name an owner for each key figure","Nommer un responsable pour chaque chiffre clé"),0],[_("Set a net-zero date before measuring emissions","Fixer une date zéro net avant de mesurer les émissions"),1]],
  w:_("Quick wins use data you have. Traps make promises the data cannot support yet.","Les gains rapides utilisent vos données. Les pièges font des promesses que les données ne soutiennent pas encore.")},
 {k:"mcq", q:_("Marketing wants a “green” campaign for MegaFab next month. Best response?","Le marketing veut une campagne « verte » pour MegaFab le mois prochain. Meilleure réponse ?"),
  o:_(["Approve it, visibility matters","Delay broad claims; communicate only specific facts you can prove","Use offsets to call products carbon neutral","Copy a competitor’s claims"],["L’approuver, la visibilité compte","Reporter les affirmations générales ; ne communiquer que des faits précis et prouvés","Utiliser la compensation pour dire les produits neutres en carbone","Copier les affirmations d’un concurrent"]), a:1,
  w:_("Claims without data are how greenwashing accusations start.","Des affirmations sans données : c’est ainsi que commencent les accusations d’écoblanchiment.")}
],
l43:[
 {k:"order", q:_("Put the programme steps in the right order.","Mettez les étapes du programme dans le bon ordre."),
  items:_(["Understand what matters most","Build reliable data","Set targets","Report publicly"],["Comprendre ce qui compte le plus","Construire des données fiables","Fixer des objectifs","Publier"]),
  w:_("Targets and reports rest on data; data rests on knowing what matters.","Objectifs et rapports reposent sur les données ; les données reposent sur ce qui compte.")},
 {k:"mcq", q:_("What makes MegaFab’s 12-month roadmap credible to Penrith Capital?","Qu’est-ce qui rend crédible la feuille de route à 12 mois de MegaFab aux yeux de Penrith Capital ?"),
  o:_(["Ambitious slogans","Named owners, dates and honest gaps","As many topics as possible","A long glossy report"],["Des slogans ambitieux","Des responsables nommés, des dates et des lacunes assumées","Le plus de thèmes possible","Un long rapport sur papier glacé"]), a:1,
  w:_("Due diligence rewards specifics and honesty over volume.","La due diligence récompense la précision et l’honnêteté plutôt que le volume.")}
]
};
})();
