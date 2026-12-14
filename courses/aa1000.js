/* Reporting standards, course: AA1000 in Practice (Principles, Stakeholder Engagement, Assurance). Dec 2026.
   Independent training; not affiliated with or endorsed by AccountAbility.
   Sources checked Dec 2026: AA1000 AccountAbility Principles (AA1000AP, 2018): Inclusivity, Materiality, Responsiveness, Impact.
   AA1000 Assurance Standard v3 (2020), unchanged; updated application guidance for assurance providers; Type 1 (adherence to the principles)
   and Type 2 (adds reliability of specified performance information); moderate and high levels; can be combined with ISAE 3000 / ISSA 5000.
   AA1000 Stakeholder Engagement Standard v2 (2015) in use; v3 public consultation June 2026 (extended to 26 June), launch planned Q4 2026.
   SES v2 stakeholder identification attributes: dependency, responsibility, tension, influence, diverse perspectives.
   Case: Alvorada Foods (fictional), shared with the ISSB, SASB, CDP and SA8000 courses. */
(function(){
const _=(en,fr)=>({en,fr});
const RAF={name:_("Rafael Lima","Rafael Lima"),role:_("Head of sustainability","Directeur développement durable"),c:"#2E8B6E"};
const JOA={name:_("Joana Ferreira","Joana Ferreira"),role:_("Head of procurement","Directrice des achats"),c:"#7A5BA8"};
const KOF={name:_("Kofi Mensah","Kofi Mensah"),role:_("Cocoa cooperative leader, Ghana","Responsable de coopérative de cacao, Ghana"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});
const M=[];

M[0]={id:"aam1",t:_("The AccountAbility Principles","Les principes AccountAbility"),
lessons:[
{id:"aam1l1",min:10,t:_("The AA1000 series and inclusivity","La série AA1000 et l’inclusivité"),
 goals:_(["Name the three AA1000 standards","Explain why inclusivity comes first","Place AA1000 next to ISSB and GRI"],["Nommer les trois normes AA1000","Expliquer pourquoi l’inclusivité vient d’abord","Situer AA1000 à côté de l’ISSB et de GRI"]),
 steps:[
 {k:"vis",v:"deck",h:_("Accountable to whom?","Rendre des comptes à qui ?"),
  intro:_("A Ghanaian NGO has published a report on child labour in cocoa farms that supply several brands, including Alvorada Foods. Investors ask how Alvorada listens to the people its sourcing affects. Rafael wants a method, not a press release.","Une ONG ghanéenne a publié un rapport sur le travail des enfants dans des fermes de cacao qui fournissent plusieurs marques, dont Alvorada Foods. Les investisseurs demandent comment Alvorada écoute les personnes touchées par ses achats. Rafael veut une méthode, pas un communiqué."),
  slides:[
  {l:"icons",h:_("The AA1000 series","La série AA1000"),items:[
   F("scale","AccountAbility Principles (AA1000AP, 2018)","Principes AccountAbility (AA1000AP, 2018)","Inclusivity, materiality, responsiveness, impact.","Inclusivité, matérialité, réactivité, impact."),
   F("globe","Stakeholder Engagement Standard (AA1000SES)","Norme d’engagement des parties prenantes (AA1000SES)","How to plan, run and improve engagement. v2 (2015) in use; v3 consulted on in 2026.","Comment planifier, mener et améliorer l’engagement. v2 (2015) en vigueur ; v3 en consultation en 2026."),
   F("check","Assurance Standard (AA1000AS v3, 2020)","Norme d’assurance (AA1000AS v3, 2020)","How an assurer tests adherence to the principles.","Comment un vérificateur teste le respect des principes.")]},
  {l:"big",kick:_("Inclusivity","Inclusivité"),big:_("People should have a say in the decisions that affect them.","Les personnes doivent avoir leur mot à dire sur les décisions qui les concernent."),sub:_("It is the foundation: materiality, responsiveness and impact cannot be judged without first knowing who is affected and what they think.","C’est le socle : matérialité, réactivité et impact ne se jugent pas sans savoir d’abord qui est concerné et ce qu’il pense.")}]},
 {k:"mcq",q:_("Why does inclusivity come before the other principles?","Pourquoi l’inclusivité précède-t-elle les autres principes ?"),
  o:_(["The others need stakeholders’ views","It is the easiest one to audit","It is required by IFRS S1","It concerns only the employees"],["Les autres exigent leurs avis","C’est le plus facile à auditer","Il est exigé par IFRS S1","Il ne vise que les salariés"]),a:0,
  w:_("You cannot judge what matters, respond to it or understand impacts without hearing those affected.","On ne peut juger ce qui compte, y répondre ou comprendre les impacts sans entendre les personnes concernées.")},
 {k:"match",q:_("Match each standard to its question.","Associez chaque norme à sa question."),
  pairs:_([["AA1000AP","What principles should guide us?"],["AA1000SES","How do we engage stakeholders well?"],["AA1000AS v3","Did we really apply the principles?"],["IFRS S1","What do investors need to know?"]],[["AA1000AP","Quels principes doivent nous guider ?"],["AA1000SES","Comment bien engager les parties prenantes ?"],["AA1000AS v3","Avons-nous vraiment appliqué les principes ?"],["IFRS S1","Que doivent savoir les investisseurs ?"]]),
  w:_("AA1000 is about how an organisation is accountable; the ISSB is about what investors need. They complement each other.","AA1000 traite de la façon dont une organisation rend des comptes ; l’ISSB de ce dont les investisseurs ont besoin. Ils se complètent.")}
 ]},

{id:"aam1l2",min:11,t:_("Materiality and responsiveness","Matérialité et réactivité"),
 goals:_(["Apply AA1000 materiality","Distinguish it from ISSB materiality","Judge whether a response is adequate"],["Appliquer la matérialité AA1000","La distinguer de la matérialité ISSB","Juger si une réponse est suffisante"]),
 steps:[
 {k:"vis",v:"deck",h:_("What matters, and what you do about it","Ce qui compte, et ce que vous en faites"),slides:[
  {l:"compare",neutral:true,h:_("Two views of materiality","Deux visions de la matérialité"),
   left:{h:_("AA1000","AA1000"),items:_(["Relevant and significant to the organisation and its stakeholders","Covers impacts on people and the environment"],["Pertinent et significatif pour l’organisation et ses parties prenantes","Couvre les impacts sur les personnes et l’environnement"])},
   right:{h:_("IFRS S1","IFRS S1"),items:_(["Could influence investors’ decisions","Covers effects on the company’s prospects"],["Pourrait influencer les décisions des investisseurs","Couvre les effets sur les perspectives de l’entreprise"])}},
  {l:"icons",h:_("A good response is…","Une bonne réponse est…"),items:[
   F("clock","Timely","Opportune","Given while it can still change the outcome.","Donnée tant qu’elle peut encore changer le résultat."),
   F("scale","Proportionate","Proportionnée","Matched to the size of the issue.","À la mesure de l’enjeu."),
   F("doc","Communicated","Communiquée","Explained to the stakeholders who raised it.","Expliquée aux parties prenantes qui l’ont soulevée."),
   F("check","Followed up","Suivie","With actions, owners and dates.","Avec actions, responsables et dates.")]}]},
 {k:"mcq",q:_("Child labour in cocoa farms barely moves Alvorada’s cash flows. Is it material under AA1000?","Le travail des enfants dans le cacao pèse peu sur la trésorerie d’Alvorada. Est-il matériel selon AA1000 ?"),
  o:_(["Yes: it is significant for affected people","No: only financial effects count","No: it happens outside Alvorada","Only if the NGO report goes viral"],["Oui : il est significatif pour les personnes touchées","Non : seuls les effets financiers comptent","Non : cela se passe hors d’Alvorada","Seulement si le rapport de l’ONG fait du bruit"]),a:0,
  w:_("AA1000 materiality includes significance to stakeholders and impacts along the value chain.","La matérialité AA1000 inclut la portée pour les parties prenantes et les impacts sur la chaîne de valeur.")},
 {k:"sort",q:_("Adequate response or not?","Réponse suffisante ou non ?"),cats:_(["Adequate","Not adequate"],["Suffisante","Insuffisante"]),
  items:[[_("A remediation plan agreed with cooperatives, with dates and budget","Un plan de remédiation convenu avec les coopératives, avec dates et budget"),0],[_("A press release saying Alvorada “takes this very seriously”","Un communiqué disant qu’Alvorada « prend cela très au sérieux »"),1],[_("A letter to the NGO explaining what will change, and when","Une lettre à l’ONG expliquant ce qui va changer, et quand"),0],[_("A promise to review the matter next year","La promesse d’examiner le sujet l’an prochain"),1]],
  w:_("Responsiveness is judged by action and communication with those affected, not by statements.","La réactivité se juge sur l’action et le dialogue avec les personnes concernées, pas sur les déclarations.")}
 ]},

{id:"aam1l3",min:11,t:_("Impact: the fourth principle","L’impact : le quatrième principe"),
 goals:_(["Explain the impact principle","Measure impacts, not only activities","Link AA1000 to double materiality"],["Expliquer le principe d’impact","Mesurer les impacts, pas seulement les activités","Relier AA1000 à la double matérialité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Outputs are not impacts","Les actions ne sont pas des impacts"),slides:[
  {l:"big",kick:_("Impact","Impact"),big:_("Monitor, measure and be accountable for how your actions affect the wider ecosystem.","Suivre, mesurer et rendre compte de l’effet de vos actions sur l’écosystème au sens large."),sub:_("Added in 2018, it turns engagement into results that can be checked.","Ajouté en 2018, il transforme l’engagement en résultats vérifiables.")},
  {l:"flow",h:_("From activity to impact","De l’activité à l’impact"),steps:[
   {h:_("Activity","Activité"),p:_("Training sessions in 40 cooperatives.","Formations dans 40 coopératives.")},
   {h:_("Output","Résultat"),p:_("3,200 farmers trained.","3 200 producteurs formés.")},
   {h:_("Outcome","Effet"),p:_("More children enrolled in school.","Plus d’enfants scolarisés.")},
   {h:_("Impact","Impact"),p:_("Fewer cases of child labour found in monitoring.","Moins de cas de travail des enfants relevés.")}]}]},
 {k:"mcq",q:_("Which figure best shows impact?","Quel chiffre montre le mieux un impact ?"),
  o:_(["Cases found fell from 410 to 260","3,200 farmers attended training","R$ 4 m spent on programmes","40 cooperatives signed a charter"],["Les cas relevés passent de 410 à 260","3 200 producteurs ont suivi une formation","4 M R$ dépensés en programmes","40 coopératives ont signé une charte"]),a:0,
  w:_("Money spent and people trained are inputs and outputs. The change in the situation is the impact.","L’argent dépensé et les personnes formées sont des moyens et des résultats. Le changement de situation est l’impact.")},
 N(_("Child labour cases found in monitored farms fell from 410 to 260. Percentage reduction? (One decimal.)","Les cas de travail des enfants relevés dans les fermes suivies passent de 410 à 260. Réduction en pourcentage ? (Une décimale.)"),36.6,0.1,"%",_("(410 − 260) / 410 = 36.6 %. Report it with the monitoring method, so readers know cases were looked for in the same way.","(410 − 260) / 410 = 36,6 %. À publier avec la méthode de suivi, pour montrer que les cas ont été recherchés de la même façon."))
 ]}
],
quiz:[
 {q:_("The four AccountAbility Principles are…","Les quatre principes AccountAbility sont…"),o:_(["Inclusivity, materiality, responsiveness, impact","Plan, do, check, act","Accuracy, balance, clarity, timeliness","Governance, strategy, risk, metrics"],["Inclusivité, matérialité, réactivité, impact","Planifier, faire, vérifier, agir","Exactitude, équilibre, clarté, actualité","Gouvernance, stratégie, risques, indicateurs"]),a:0,w:_("AA1000AP 2018.","AA1000AP 2018.")},
 {q:_("The foundational principle is…","Le principe fondateur est…"),o:_(["Inclusivity","Impact","Materiality","Responsiveness"],["L’inclusivité","L’impact","La matérialité","La réactivité"]),a:0,w:_("The others depend on it.","Les autres en dépendent.")},
 {q:_("“3,200 farmers trained” is…","« 3 200 producteurs formés » est…"),o:_(["An output","An impact","An outcome","A target"],["Un résultat d’activité","Un impact mesuré","Un effet obtenu","Un objectif chiffré"]),a:0,w:_("Not yet a change in the situation.","Pas encore un changement de situation.")},
 {q:_("Which standard was put to consultation in 2026?","Quelle norme a été mise en consultation en 2026 ?"),o:_(["AA1000SES v3","AA1000AS v3","AA1000AP","ISO 26000"],["AA1000SES v3","AA1000AS v3","AA1000AP","ISO 26000"]),a:0,w:_("Launch planned late 2026.","Lancement prévu fin 2026.")}
]};

M[1]={id:"aam2",t:_("Stakeholder engagement","L’engagement des parties prenantes"),
lessons:[
{id:"aam2l1",min:12,t:_("Who are the stakeholders?","Qui sont les parties prenantes ?"),
 goals:_(["Identify stakeholders with five attributes","Include those who cannot easily speak up","Prioritise without excluding"],["Identifier les parties prenantes avec cinq attributs","Inclure ceux qui s’expriment difficilement","Prioriser sans exclure"]),
 steps:[
 {k:"vis",v:"deck",h:_("Five ways to be a stakeholder","Cinq façons d’être partie prenante"),slides:[
  {l:"icons",h:_("Identification attributes (AA1000SES)","Attributs d’identification (AA1000SES)"),items:[
   F("leaf","Dependency","Dépendance","Who depends on the organisation, or on whom it depends.","Qui dépend de l’organisation, ou dont elle dépend."),
   F("scale","Responsibility","Responsabilité","To whom it has legal, financial or operational duties.","Envers qui elle a des obligations juridiques, financières ou opérationnelles."),
   F("alert","Tension","Tension","Who needs urgent attention on an issue.","Qui demande une attention urgente sur un sujet."),
   F("bank","Influence","Influence","Who can affect the organisation’s decisions.","Qui peut peser sur les décisions de l’organisation."),
   F("search","Diverse perspectives","Perspectives diverses","Who brings views that lead to new understanding.","Qui apporte des points de vue nouveaux.")]},
  {l:"dialog",scene:_("Mapping workshop","Atelier de cartographie"),lines:[
   say(JOA,"Our stakeholders for cocoa are our three traders. We don’t buy from farmers directly.","Nos parties prenantes pour le cacao sont nos trois négociants. Nous n’achetons pas directement aux producteurs."),
   you("The traders have influence, yes. But the farmers and their children depend on our prices and standards, and there is tension right now. They belong on the map.","Les négociants ont de l’influence, certes. Mais les producteurs et leurs enfants dépendent de nos prix et exigences, et il y a une tension en ce moment. Ils ont leur place sur la carte.")]}]},
 {k:"sort",q:_("Which attribute fits each stakeholder best?","Quel attribut correspond le mieux à chaque partie prenante ?"),cats:_(["Dependency","Influence","Tension","Diverse perspectives"],["Dépendance","Influence","Tension","Perspectives diverses"]),
  items:[[_("Cocoa farmers selling through cooperatives","Les producteurs de cacao via les coopératives"),0],[_("A European supermarket buyer","Un acheteur de supermarché européen"),1],[_("The NGO that published the report","L’ONG qui a publié le rapport"),2],[_("A university researching farm incomes","Une université étudiant les revenus agricoles"),3]],
  w:_("A stakeholder can have several attributes; the map should show the main one and keep the others in mind.","Une partie prenante peut avoir plusieurs attributs ; la carte montre le principal sans oublier les autres.")},
 {k:"mcq",q:_("Children on cocoa farms cannot attend a workshop. How can inclusivity reach them?","Les enfants des fermes de cacao ne peuvent pas venir à un atelier. Comment l’inclusivité peut-elle les atteindre ?"),
  o:_(["Through legitimate representatives","It cannot, so they are left out","Through the traders’ sales teams","By sending them an email survey"],["Par des représentants légitimes","On ne peut pas : ils sont exclus","Par les commerciaux des négociants","Par un questionnaire envoyé par courriel"]),a:0,
  w:_("Voiceless or vulnerable groups are engaged through credible proxies chosen with care.","Les groupes sans voix ou vulnérables sont engagés par des représentants crédibles choisis avec soin.")}
 ]},

{id:"aam2l2",min:12,t:_("Planning engagement","Planifier l’engagement"),
 goals:_(["Set purpose, scope and owner","Choose a fitting method","Avoid engagement that changes nothing"],["Fixer l’objet, le périmètre et le responsable","Choisir une méthode adaptée","Éviter un engagement qui ne change rien"]),
 steps:[
 {k:"vis",v:"deck",h:_("Engagement is a project","L’engagement est un projet"),slides:[
  {l:"flow",h:_("The SES cycle","Le cycle SES"),steps:[
   {h:_("Plan","Planifier"),p:_("Purpose, scope, owner, stakeholders, method.","Objet, périmètre, responsable, parties prenantes, méthode.")},
   {h:_("Prepare","Préparer"),p:_("Resources, skills, risks, information shared beforehand.","Moyens, compétences, risques, information partagée à l’avance.")},
   {h:_("Implement","Mettre en œuvre"),p:_("Engage, record, agree on follow-up.","Échanger, consigner, convenir des suites.")},
   {h:_("Review and improve","Revoir et améliorer"),p:_("Check results, report back, adjust.","Vérifier les résultats, rendre compte, ajuster.")}]},
  {l:"compare",neutral:true,h:_("Methods for Alvorada’s cocoa issue","Méthodes pour le sujet cacao d’Alvorada"),
   left:{h:_("Less suitable","Moins adaptées"),items:_(["An online survey of farmers","A one-off conference in São Paulo"],["Un sondage en ligne des producteurs","Une conférence unique à São Paulo"])},
   right:{h:_("More suitable","Plus adaptées"),items:_(["Meetings in cooperatives, in local languages","A joint working group with the NGO and traders"],["Des réunions en coopérative, dans les langues locales","Un groupe de travail avec l’ONG et les négociants"])}}]},
 {k:"order",q:_("Put Alvorada’s engagement steps in order.","Ordonnez les étapes d’engagement d’Alvorada."),
  items:_(["Agree the purpose and scope with the board","Map farmers, cooperatives, NGO and traders","Hold meetings in 12 cooperatives","Report back what changed"],["Convenir de l’objet et du périmètre avec le conseil","Cartographier producteurs, coopératives, ONG et négociants","Tenir des réunions dans 12 coopératives","Rendre compte de ce qui a changé"]),
  w:_("Purpose first, then who, then how, then closing the loop.","L’objet d’abord, puis qui, puis comment, puis boucler la boucle.")},
 {k:"mcq",q:_("What is the clearest sign of engagement that changes nothing?","Quel est le signe le plus net d’un engagement qui ne change rien ?"),
  o:_(["Decisions were made before stakeholders were heard","Meetings were held in local languages","Stakeholders received information in advance","Feedback was reported back"],["Les décisions étaient prises avant d’écouter","Les réunions ont eu lieu en langue locale","Les parties prenantes ont reçu l’information avant","Les retours ont été restitués"]),a:0,
  w:_("If input cannot influence decisions, engagement is only consultation for show.","Si les avis ne peuvent pas peser sur les décisions, l’engagement n’est qu’une consultation de façade.")}
 ]},

{id:"aam2l3",min:12,t:_("Running engagement and closing the loop","Mener l’engagement et boucler la boucle"),
 goals:_(["Record and act on what was heard","Report back to stakeholders","Measure the quality of engagement"],["Consigner et agir sur ce qui a été entendu","Rendre compte aux parties prenantes","Mesurer la qualité de l’engagement"]),
 steps:[
 {k:"vis",v:"deck",h:_("What the farmers said","Ce qu’ont dit les producteurs"),slides:[
  {l:"dialog",scene:_("Cooperative meeting, Ashanti region","Réunion de coopérative, région Ashanti"),lines:[
   say(KOF,"Children help on farms because we cannot pay workers at harvest. Training alone will not change that.","Les enfants aident aux champs parce que nous ne pouvons pas payer d’ouvriers à la récolte. La formation seule n’y changera rien."),
   say(RAF,"What would?","Qu’est-ce qui y changerait quelque chose ?"),
   say(KOF,"A price premium we can count on for three years, and help to pay harvest labour.","Une prime de prix garantie sur trois ans, et une aide pour payer la main-d’œuvre de récolte."),
   you("We will take that to the board with costs, and come back to the cooperatives in March with an answer either way.","Nous portons cela au conseil avec les coûts, et revenons vers les coopératives en mars avec une réponse, quelle qu’elle soit.")]},
  {l:"icons",h:_("Closing the loop","Boucler la boucle"),items:[
   F("doc","Record","Consigner","What was said, by whom, and what was agreed.","Ce qui a été dit, par qui, et ce qui a été convenu."),
   F("target","Decide","Décider","Accept, adapt or decline each request, with reasons.","Accepter, adapter ou refuser chaque demande, avec raisons."),
   F("globe","Report back","Restituer","To the same people, in a form they can use.","Aux mêmes personnes, sous une forme utilisable.")]}]},
 N(_("Of 48 requests raised in cooperative meetings, Alvorada accepted 18 and adapted 12, and explained its refusal of the rest. What share received a positive or adapted response?","Sur 48 demandes exprimées en coopérative, Alvorada en a accepté 18, adapté 12, et expliqué son refus pour les autres. Quelle part a reçu une réponse positive ou adaptée ?"),62.5,0.1,"%",_("(18 + 12) / 48 = 62.5 %. Every request got an answer: a reasoned refusal also counts as responsiveness.","(18 + 12) / 48 = 62,5 %. Chaque demande a reçu une réponse : un refus motivé relève aussi de la réactivité.")),
 {k:"mcq",q:_("Alvorada cannot afford the full price premium. What does responsiveness require?","Alvorada ne peut pas financer toute la prime. Qu’exige la réactivité ?"),
  o:_(["Explain the decision and what it can offer","Stay silent until it can pay","Promise the premium anyway","Stop meeting the cooperatives"],["Expliquer sa décision et son offre","Se taire jusqu’à pouvoir payer","Promettre la prime malgré tout","Cesser de voir les coopératives"]),a:0,
  w:_("Responsiveness does not mean saying yes to everything. It means a timely, reasoned answer.","La réactivité ne veut pas dire tout accepter. Elle veut dire une réponse rapide et motivée.")}
 ]}
],
quiz:[
 {q:_("Which is an AA1000SES identification attribute?","Lequel est un attribut d’identification AA1000SES ?"),o:_(["Dependency","Market share","Seniority","Location"],["Dépendance","Part de marché","Ancienneté","Localisation"]),a:0,w:_("With responsibility, tension, influence, diverse perspectives.","Avec responsabilité, tension, influence, perspectives diverses.")},
 {q:_("Vulnerable groups who cannot attend are engaged through…","Les groupes vulnérables absents sont engagés via…"),o:_(["Legitimate representatives","Nobody at all","The sales teams","Adverts posted online"],["Des représentants légitimes","Personne","Les commerciaux","Des publicités en ligne"]),a:0,w:_("Chosen with care.","Choisis avec soin.")},
 {q:_("The last step of the SES cycle is…","La dernière étape du cycle SES est…"),o:_(["Review and improve","Plan the work","Prepare people","Implement it"],["Revoir et améliorer","Planifier","Préparer","Mettre en œuvre"]),a:0,w:_("Then the cycle starts again.","Puis le cycle recommence.")},
 {q:_("A reasoned refusal of a request is…","Un refus motivé d’une demande est…"),o:_(["A form of responsiveness","A breach of AA1000","Never acceptable","Only for small issues"],["Une forme de réactivité","Une violation d’AA1000","Jamais acceptable","Réservé aux petits sujets"]),a:0,w:_("Timely and explained.","Rapide et expliqué.")}
]};

M[2]={id:"aam3",t:_("Assurance with AA1000AS v3","L’assurance avec AA1000AS v3"),
lessons:[
{id:"aam3l1",min:12,t:_("Type 1, Type 2, moderate and high","Type 1, type 2, modérée et élevée"),
 goals:_(["Tell Type 1 from Type 2","Tell moderate from high assurance","Choose the right engagement"],["Distinguer type 1 et type 2","Distinguer assurance modérée et élevée","Choisir la bonne mission"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two types, two levels","Deux types, deux niveaux"),slides:[
  {l:"compare",neutral:true,h:_("Types of engagement","Types de mission"),
   left:{h:_("Type 1","Type 1"),items:_(["Nature and extent of adherence to the four principles","No check of the reliability of figures"],["Nature et degré de respect des quatre principes","Pas de vérification de la fiabilité des chiffres"])},
   right:{h:_("Type 2","Type 2"),items:_(["Everything in Type 1","Plus the reliability of specified performance information"],["Tout le type 1","Plus la fiabilité d’informations de performance précisées"])}},
  {l:"compare",neutral:true,h:_("Levels of assurance","Niveaux d’assurance"),
   left:{h:_("Moderate","Modérée"),items:_(["Limited evidence gathering","Conclusion: nothing came to our attention…"],["Collecte de preuves limitée","Conclusion : rien n’a attiré notre attention…"])},
   right:{h:_("High","Élevée"),items:_(["Extensive evidence gathering","Conclusion stated positively"],["Collecte de preuves étendue","Conclusion formulée positivement"])}}]},
 {k:"mcq",q:_("Investors want comfort on Alvorada’s child labour figures and on how it engages farmers. Which engagement fits?","Les investisseurs veulent être rassurés sur les chiffres de travail des enfants d’Alvorada et sur son engagement avec les producteurs. Quelle mission convient ?"),
  o:_(["Type 2","Type 1","No assurance needed","A financial audit"],["Type 2","Type 1","Aucune assurance","Un audit financier"]),a:0,
  w:_("Type 2 covers adherence to the principles and the reliability of the specified figures.","Le type 2 couvre le respect des principes et la fiabilité des chiffres précisés.")},
 {k:"sort",q:_("Type 1 or Type 2 scope?","Périmètre type 1 ou type 2 ?"),cats:_(["Type 1 is enough","Needs Type 2"],["Le type 1 suffit","Exige le type 2"]),
  items:[[_("How Alvorada identifies its stakeholders","La façon dont Alvorada identifie ses parties prenantes"),0],[_("“Cases found fell from 410 to 260”","« Les cas relevés passent de 410 à 260 »"),1],[_("Whether responses to the NGO were timely","Le caractère opportun des réponses à l’ONG"),0],[_("“45 % of cocoa verified deforestation-free”","« 45 % du cacao vérifié sans déforestation »"),1]],
  w:_("Processes and principles fit Type 1; specific numbers need Type 2.","Processus et principes relèvent du type 1 ; des chiffres précis exigent le type 2.")}
 ]},

{id:"aam3l2",min:11,t:_("AA1000AS alongside ISSA 5000","AA1000AS aux côtés d’ISSA 5000"),
 goals:_(["Explain what each standard tests","Combine them in one engagement","Know who may issue AA1000AS statements"],["Expliquer ce que teste chaque norme","Les combiner dans une mission","Savoir qui peut émettre une déclaration AA1000AS"]),
 steps:[
 {k:"vis",v:"deck",h:_("Different questions","Des questions différentes"),slides:[
  {l:"compare",neutral:true,h:_("What each assurance standard asks","Ce que demande chaque norme"),
   left:{h:_("ISSA 5000 / ISAE 3000","ISSA 5000 / ISAE 3000"),items:_(["Is the reported information free of material misstatement?","Focus on the data"],["L’information publiée est-elle exempte d’anomalie significative ?","Focus sur les données"])},
   right:{h:_("AA1000AS v3","AA1000AS v3"),items:_(["How well does the organisation apply the four principles?","Focus on stakeholder accountability"],["Dans quelle mesure l’organisation applique-t-elle les quatre principes ?","Focus sur la redevabilité envers les parties prenantes"])}},
  {l:"icons",h:_("Practical points","Points pratiques"),items:[
   F("check","Licensed providers","Prestataires agréés","AA1000AS statements are issued by assurance providers licensed by AccountAbility.","Les déclarations AA1000AS sont émises par des prestataires agréés par AccountAbility."),
   F("doc","Updated guidance","Guide mis à jour","AccountAbility updated its application guidance; the standard itself (2020) is unchanged.","AccountAbility a mis à jour son guide d’application ; la norme (2020) est inchangée."),
   F("recycle","Combined use","Usage combiné","One engagement can apply both, an “assurance plus” approach.","Une même mission peut appliquer les deux, une approche « assurance plus ».")]}]},
 {k:"mcq",q:_("Alvorada’s regulator requires limited assurance on emissions under ISSA 5000. Why add AA1000AS?","Le régulateur d’Alvorada exige une assurance limitée des émissions selon ISSA 5000. Pourquoi ajouter AA1000AS ?"),
  o:_(["To test how it listens and responds to stakeholders","To replace the ISSA 5000 engagement","Because ISSA 5000 forbids data checks","To obtain a CDP A automatically"],["Pour tester son écoute des parties prenantes","Pour remplacer la mission ISSA 5000","Car ISSA 5000 interdit de vérifier les données","Pour obtenir un A CDP automatique"]),a:0,
  w:_("They answer different questions. Together they cover both the data and the accountability process.","Elles répondent à des questions différentes. Ensemble, elles couvrent les données et le processus de redevabilité.")}
 ]},

{id:"aam3l3",min:12,t:_("Reading an assurance statement","Lire une déclaration d’assurance"),
 goals:_(["Find type, level and scope","Spot limitations","Use findings to improve"],["Trouver type, niveau et périmètre","Repérer les limites","Utiliser les constats pour progresser"]),
 steps:[
 {k:"vis",v:"deck",h:_("What to look for","Ce qu’il faut regarder"),slides:[
  {l:"case",stamp:_("Case company","Entreprise fil rouge"),name:_("Alvorada’s first AA1000AS statement","La première déclaration AA1000AS d’Alvorada"),meta:_("Type 2, moderate","Type 2, modérée"),
   facts:_(["Scope: cocoa sourcing in Ghana and Côte d’Ivoire; child labour and deforestation figures","Finding: inclusivity good in Ghana; farmers in Côte d’Ivoire not yet engaged","Finding: monitoring covers 52 % of supplying farms","Recommendation: publish the response to cooperative requests"],["Périmètre : cacao au Ghana et en Côte d’Ivoire ; chiffres travail des enfants et déforestation","Constat : bonne inclusivité au Ghana ; producteurs ivoiriens pas encore engagés","Constat : le suivi couvre 52 % des fermes","Recommandation : publier la réponse aux demandes des coopératives"]),
   lesson:_("The findings are a work plan, not a grade to hide.","Les constats sont un plan de travail, pas une note à cacher.")}]},
 {k:"spot",q:_("Tap the claims Alvorada may NOT make from this statement.","Touchez les affirmations qu’Alvorada ne peut PAS tirer de cette déclaration."),
  sents:_(["Our cocoa sourcing disclosures received moderate Type 2 assurance under AA1000AS v3.","All our sustainability data is assured to a high level.","The assurer found that farmers in Côte d’Ivoire are not yet engaged.","Our whole supply chain is free of child labour, as confirmed by the assurer."],["Nos informations sur le cacao ont reçu une assurance modérée de type 2 selon AA1000AS v3.","Toutes nos données de durabilité sont assurées à un niveau élevé.","Le vérificateur a constaté que les producteurs ivoiriens ne sont pas encore engagés.","Toute notre chaîne est exempte de travail des enfants, comme l’a confirmé le vérificateur."]),a:[1,3],
  w:_("Claims must match the type, level and scope. Overstating assurance is a form of greenwashing.","Les affirmations doivent respecter le type, le niveau et le périmètre. Exagérer l’assurance est une forme d’écoblanchiment.")},
 N(_("Monitoring covers 52 % of 6,500 supplying farms. How many farms are monitored?","Le suivi couvre 52 % de 6 500 fermes fournisseuses. Combien de fermes sont suivies ?"),3380,0,_("farms","fermes"),_("6,500 × 0.52 = 3,380. The other 3,120 are the gap the assurer flagged.","6 500 × 0,52 = 3 380. Les 3 120 autres sont l’écart signalé par le vérificateur."))
 ]}
],
quiz:[
 {q:_("Type 2 adds…","Le type 2 ajoute…"),o:_(["Reliability of figures","A financial audit","A CDP score","Board approval"],["La fiabilité des chiffres","Un audit financier","Une notation CDP","L’accord du conseil"]),a:0,w:_("On top of the principles.","En plus des principes.")},
 {q:_("A moderate assurance conclusion usually says…","Une conclusion d’assurance modérée dit en général…"),o:_(["Nothing came to our attention…","We guarantee all data…","The report is excellent…","We could not conclude…"],["Rien n’a attiré notre attention…","Nous garantissons toutes les données…","Le rapport est excellent…","Nous n’avons pu conclure…"]),a:0,w:_("A negative form.","Une forme négative.")},
 {q:_("AA1000AS statements are issued by…","Les déclarations AA1000AS sont émises par…"),o:_(["Licensed assurance providers","Any consultant at all","The company itself","The ISSB board"],["Des prestataires agréés","Tout consultant","L’entreprise elle-même","L’ISSB"]),a:0,w:_("Licensed by AccountAbility.","Agréés par AccountAbility.")},
 {q:_("Claiming high assurance from a moderate engagement is…","Revendiquer une assurance élevée après une mission modérée est…"),o:_(["Misleading","Acceptable","Required","Standard practice"],["Trompeur","Acceptable","Exigé","Une pratique courante"]),a:0,w:_("Match claims to the statement.","Respecter la déclaration.")}
]};

M[3]={id:"aam4",t:_("Review and exam preparation","Révision et préparation à l’examen"),
lessons:[
{id:"aam4l1",min:14,t:_("Reviewing Alvorada’s stakeholder report","Relire le rapport parties prenantes d’Alvorada"),
 goals:_(["Test a report against the four principles","Spot weak engagement claims","Prepare the assurer’s visit"],["Confronter un rapport aux quatre principes","Repérer les affirmations faibles","Préparer la visite du vérificateur"]),
 steps:[
 {k:"vis",v:"deck",h:_("Four questions, one per principle","Quatre questions, une par principe"),slides:[
  {l:"icons",h:_("The reviewer’s questions","Les questions du relecteur"),items:[
   F("globe","Inclusivity","Inclusivité","Were all affected groups identified and heard, including the vulnerable?","Tous les groupes concernés ont-ils été identifiés et entendus, y compris les vulnérables ?"),
   F("target","Materiality","Matérialité","Do the topics reflect what stakeholders and the company find significant?","Les sujets reflètent-ils ce que parties prenantes et entreprise jugent significatif ?"),
   F("clock","Responsiveness","Réactivité","Did each issue get a timely, reasoned answer?","Chaque sujet a-t-il reçu une réponse rapide et motivée ?"),
   F("chart","Impact","Impact","Are results measured, not just activities?","Les résultats sont-ils mesurés, pas seulement les activités ?")]}]},
 {k:"spot",q:_("Tap the sentences that would worry an AA1000AS assurer.","Touchez les phrases qui inquiéteraient un vérificateur AA1000AS."),
  sents:_(["We mapped stakeholders using dependency, responsibility, tension, influence and diverse perspectives.","Farmers were consulted through our traders’ sales teams.","Each of the 48 requests from cooperatives received an answer, with reasons.","Our success is shown by the R$ 4 m we spent on community programmes.","Results are reported back to cooperatives in local languages every March."],["Nous avons cartographié les parties prenantes selon dépendance, responsabilité, tension, influence et perspectives diverses.","Les producteurs ont été consultés via les équipes commerciales des négociants.","Chacune des 48 demandes des coopératives a reçu une réponse motivée.","Notre succès se mesure aux 4 M R$ dépensés en programmes communautaires.","Les résultats sont restitués aux coopératives en langue locale chaque mois de mars."]),a:[1,3],
  w:_("Engagement through commercial intermediaries weakens inclusivity; spending is an input, not an impact.","Un engagement via des intermédiaires commerciaux affaiblit l’inclusivité ; la dépense est un moyen, pas un impact.")}
 ]},

{id:"aam4l2",min:16,t:_("Problem set: engagement in numbers","Série d’exercices : l’engagement en chiffres"),
 goals:_(["Compute coverage and response rates","Measure change over time","Read numbers with care"],["Calculer taux de couverture et de réponse","Mesurer l’évolution dans le temps","Lire les chiffres avec prudence"]),
 steps:[
 {k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:_("Formulas for this set","Formules de cette série"),items:[
  F("chart","Share","Part","part ÷ total × 100","partie ÷ total × 100"),
  F("scale","Change","Évolution","(new − old) ÷ old × 100","(nouveau − ancien) ÷ ancien × 100")]}]},
 N(_("Problem 1. Alvorada met 31 of the 40 cooperatives that supply it. Coverage, in percent? (One decimal.)","Problème 1. Alvorada a rencontré 31 des 40 coopératives qui la fournissent. Couverture, en pourcentage ? (Une décimale.)"),77.5,0.1,"%",_("31 / 40 = 77.5 %.","31 / 40 = 77,5 %.")),
 N(_("Problem 2. Of 1,240 farmers at meetings, 310 were women. Percentage of women?","Problème 2. Sur 1 240 producteurs présents, 310 étaient des femmes. Pourcentage de femmes ?"),25,0,"%",_("310 / 1,240 = 25 %. Compare with the share of women among farmers to judge inclusivity.","310 / 1 240 = 25 %. À comparer à la part de femmes parmi les producteurs pour juger l’inclusivité.")),
 N(_("Problem 3. Monitored farms rose from 2,600 to 3,380. Increase, in percent?","Problème 3. Les fermes suivies passent de 2 600 à 3 380. Hausse, en pourcentage ?"),30,0,"%",_("780 / 2,600 = 30 %. Note: more monitoring can find more cases. Read case numbers with the coverage.","780 / 2 600 = 30 %. Attention : plus de suivi peut révéler plus de cas. Lire les cas avec la couverture.")),
 N(_("Problem 4. 260 cases were found in 3,380 monitored farms. Cases per 100 farms? (One decimal.)","Problème 4. 260 cas relevés sur 3 380 fermes suivies. Cas pour 100 fermes ? (Une décimale.)"),7.7,0.1,_("per 100","pour 100"),_("260 / 3,380 × 100 = 7.7. A rate is fairer than a count when coverage changes.","260 / 3 380 × 100 = 7,7. Un taux est plus juste qu’un nombre quand la couverture change."))
 ]}
],
quiz:[
 {q:_("Spending figures show…","Les chiffres de dépense montrent…"),o:_(["Inputs, not impact","Impact directly","Assurance level","Materiality"],["Des moyens, pas l’impact","L’impact directement","Le niveau d’assurance","La matérialité"]),a:0,w:_("Measure the change.","Mesurer le changement.")},
 {q:_("Consulting farmers through sales teams weakens…","Consulter les producteurs via les commerciaux affaiblit…"),o:_(["Inclusivity","Materiality","Impact","Nothing"],["L’inclusivité","La matérialité","L’impact","Rien"]),a:0,w:_("Use legitimate channels.","Utiliser des canaux légitimes.")},
 {q:_("When monitoring coverage grows, case counts should be read…","Quand le suivi s’étend, les nombres de cas se lisent…"),o:_(["As rates, with coverage","As final proof","Without any context","As a total only"],["En taux, avec la couverture","Comme preuve finale","Sans contexte","Seulement en total"]),a:0,w:_("More looking finds more.","Chercher plus fait trouver plus.")},
 {q:_("31 of 40 cooperatives met is…","31 coopératives sur 40 rencontrées font…"),o:_(["77.5 %","31 %","40 %","9 %"],["77,5 %","31 %","40 %","9 %"]),a:0,w:_("31 / 40.","31 / 40.")}
]};

const EX=[
 {q:_("Which document sets out the four AccountAbility Principles?","Quel document fixe les quatre principes AccountAbility ?"),o:_(["AA1000AP (2018)","AA1000AS v3","IFRS S1","ISO 26000"],["AA1000AP (2018)","AA1000AS v3","IFRS S1","ISO 26000"]),a:0,w:_("Inclusivity, materiality, responsiveness, impact.","Inclusivité, matérialité, réactivité, impact.")},
 {q:_("Which principle is foundational?","Quel principe est fondateur ?"),o:_(["Inclusivity","Impact","Materiality","Responsiveness"],["L’inclusivité","L’impact","La matérialité","La réactivité"]),a:0,w:_("The others build on it.","Les autres s’appuient dessus.")},
 {q:_("Which principle was added in 2018?","Quel principe a été ajouté en 2018 ?"),o:_(["Impact","Inclusivity","Materiality","Responsiveness"],["L’impact","L’inclusivité","La matérialité","La réactivité"]),a:0,w:_("Focus on results.","Accent sur les résultats.")},
 {q:_("AA1000 materiality differs from IFRS S1 because it…","La matérialité AA1000 diffère d’IFRS S1 car elle…"),o:_(["Counts what matters to stakeholders","Leaves out all impacts","Covers only financial effects","Is set by the investors"],["Inclut la portée pour les parties prenantes","Ignore les impacts","Ne couvre que la finance","Est fixée par les investisseurs"]),a:0,w:_("Wider than investor focus.","Plus large que le seul investisseur.")},
 {q:_("A good response to a stakeholder issue is…","Une bonne réponse à un sujet soulevé est…"),o:_(["Timely and reasoned","Always a yes","A press release","Delayed a year"],["Rapide et motivée","Toujours un oui","Un communiqué","Reportée d’un an"]),a:0,w:_("A reasoned no also counts.","Un non motivé compte aussi.")},
 {q:_("“Cases fell from 410 to 260” is an example of…","« Les cas passent de 410 à 260 » est un exemple…"),o:_(["Impact","An input","An output","A target"],["D’impact","De moyen","De résultat d’activité","D’objectif"]),a:0,w:_("A change in the situation.","Un changement de situation.")},
 {q:_("The AA1000SES edition in use in 2026 was…","L’édition AA1000SES en vigueur en 2026 était…"),o:_(["v2 (2015); v3 consulted on","v1 (2005) only","v4, issued in 2025","No edition at all"],["v2 (2015) ; v3 en consultation","La seule v1, de 2005","Une v4, publiée en 2025","Aucune édition du tout"]),a:0,w:_("v3 launch planned late 2026.","Lancement v3 prévu fin 2026.")},
 {q:_("Which is NOT an AA1000SES identification attribute?","Lequel n’est PAS un attribut d’identification AA1000SES ?"),o:_(["Market share","Dependency","Tension","Influence"],["Part de marché","Dépendance","Tension","Influence"]),a:0,w:_("Also responsibility, diverse perspectives.","Aussi responsabilité, perspectives diverses.")},
 {q:_("An NGO that just published a critical report mainly shows…","Une ONG qui vient de publier un rapport critique relève surtout…"),o:_(["Tension","Dependency","Responsibility","Nothing"],["De la tension","De la dépendance","De la responsabilité","De rien"]),a:0,w:_("Urgent attention needed.","Attention urgente requise.")},
 {q:_("Cocoa farmers mainly show…","Les producteurs de cacao relèvent surtout…"),o:_(["Dependency","Influence","Diverse perspectives","None"],["De la dépendance","De l’influence","Des perspectives diverses","D’aucun attribut"]),a:0,w:_("They depend on prices and standards.","Ils dépendent des prix et exigences.")},
 {q:_("Children on farms are best engaged through…","Les enfants des fermes s’engagent au mieux via…"),o:_(["Legitimate representatives","The traders’ sales teams","Surveys sent by email","No one, they are left out"],["Des représentants légitimes","Les commerciaux","Des sondages par courriel","Personne du tout"]),a:0,w:_("Teachers, child-rights groups.","Enseignants, associations.")},
 {q:_("The SES cycle is…","Le cycle SES est…"),o:_(["Plan, prepare, implement, review","Map, rate, rank, publish","Audit, fine, close","Survey, sort, store"],["Planifier, préparer, mettre en œuvre, revoir","Cartographier, noter, classer, publier","Auditer, sanctionner, clore","Sonder, trier, stocker"]),a:0,w:_("Then improve.","Puis améliorer.")},
 {q:_("Engagement that changes nothing usually means…","Un engagement qui ne change rien signifie souvent…"),o:_(["Decisions were already made","Meetings were local","Info was shared early","Feedback was given"],["Décisions déjà prises","Réunions locales","Infos partagées tôt","Retours restitués"]),a:0,w:_("Input must be able to influence.","Les avis doivent pouvoir peser.")},
 {q:_("18 accepted and 12 adapted of 48 requests is…","18 acceptées et 12 adaptées sur 48 demandes font…"),o:_(["62.5 %","37.5 %","25 %","30 %"],["62,5 %","37,5 %","25 %","30 %"]),a:0,w:_("30 / 48.","30 / 48.")},
 {q:_("A Type 1 AA1000AS engagement covers…","Une mission AA1000AS de type 1 couvre…"),o:_(["Adherence to the principles","Data reliability only","Financial statements","CDP scores"],["Le respect des principes","La seule fiabilité des données","Les états financiers","Les notes CDP"]),a:0,w:_("No check of figures.","Sans vérification des chiffres.")},
 {q:_("A Type 2 engagement adds…","Une mission de type 2 ajoute…"),o:_(["Reliability of figures","A financial audit","A sector rating","Legal advice"],["La fiabilité des chiffres","Un audit financier","Une notation","Un conseil juridique"]),a:0,w:_("On top of Type 1.","En plus du type 1.")},
 {q:_("The two AA1000AS assurance levels are…","Les deux niveaux d’assurance AA1000AS sont…"),o:_(["Moderate and high","Basic and premium","Bronze and gold","Partial and total"],["Modéré et élevé","Basique et premium","Bronze et or","Partiel et total"]),a:0,w:_("Different evidence depth.","Profondeur de preuve différente.")},
 {q:_("AA1000AS v3 was issued in…","AA1000AS v3 a été publiée en…"),o:_(["2020","2008","2018","2026"],["2020","2008","2018","2026"]),a:0,w:_("Unchanged; guidance updated.","Inchangée ; guide mis à jour.")},
 {q:_("Who may issue AA1000AS statements?","Qui peut émettre une déclaration AA1000AS ?"),o:_(["Licensed providers","Any consultant","The company","The ISSB"],["Des prestataires agréés","N’importe quel consultant","L’entreprise elle-même","Le conseil de l’ISSB"]),a:0,w:_("Licensed by AccountAbility.","Agréés par AccountAbility.")},
 {q:_("ISSA 5000 mainly tests…","ISSA 5000 teste surtout…"),o:_(["Whether reported data is reliable","Stakeholder inclusivity","Brand value","Board pay"],["La fiabilité des données","L’inclusivité du processus","La valeur de la marque","La rémunération du conseil"]),a:0,w:_("AA1000AS tests the principles.","AA1000AS teste les principes.")},
 {q:_("Combining ISSA 5000 and AA1000AS gives…","Combiner ISSA 5000 et AA1000AS donne…"),o:_(["Data and process assurance","Double the same check","A CDP A","No benefit"],["Une assurance données et processus","Deux fois le même contrôle","Un A CDP","Aucun intérêt"]),a:0,w:_("An “assurance plus” approach.","Une approche « assurance plus ».")},
 {q:_("Claiming “all data assured to a high level” after a moderate engagement is…","Affirmer « toutes les données assurées à un niveau élevé » après une mission modérée est…"),o:_(["Misleading","Fine","Required","Encouraged"],["Trompeur","Acceptable","Exigé","Encouragé"]),a:0,w:_("Claims must match the statement.","Les affirmations doivent suivre la déclaration.")},
 {q:_("6,500 farms × 52 % monitored is…","6 500 fermes × 52 % suivies font…"),o:_(["3,380","3,120","5,200","650"],["3 380","3 120","5 200","650"]),a:0,w:_("6,500 × 0.52.","6 500 × 0,52.")},
 {q:_("260 cases in 3,380 farms is per 100 farms…","260 cas sur 3 380 fermes font pour 100 fermes…"),o:_(["7.7","2.6","13","0.77"],["7,7","2,6","13","0,77"]),a:0,w:_("260 / 3,380 × 100.","260 / 3 380 × 100.")},
 {q:_("Why report rates rather than counts here?","Pourquoi publier des taux plutôt que des nombres ici ?"),o:_(["Coverage changed","Counts are secret","Rates are smaller","AA1000 bans counts"],["La couverture a changé","Les nombres sont secrets","Les taux sont plus petits","AA1000 interdit les nombres"]),a:0,w:_("More monitoring finds more cases.","Plus de suivi révèle plus de cas.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.aa1000={id:"aa1000",label:_("REPORTING STANDARDS · AA1000","NORMES DE REPORTING · AA1000"),
 t:_("AA1000 in Practice: Principles, Engagement, Assurance","AA1000 en pratique : principes, engagement, assurance"),
 d:_("The AccountAbility Principles of inclusivity, materiality, responsiveness and impact; stakeholder engagement with AA1000SES, from mapping to closing the loop; and AA1000AS v3 assurance, Type 1 and Type 2, alongside ISSA 5000. Applied to child labour and deforestation risk in a food company’s cocoa supply chain.","Les principes AccountAbility d’inclusivité, matérialité, réactivité et impact ; l’engagement des parties prenantes avec AA1000SES, de la cartographie au retour d’information ; et l’assurance AA1000AS v3, types 1 et 2, aux côtés d’ISSA 5000. Appliqué au travail des enfants et à la déforestation dans la chaîne cacao d’une entreprise alimentaire."),
 case:{icon:"☕",name:"Alvorada Foods",h:_("Listening to the cocoa farms","Écouter les fermes de cacao"),p:_("An NGO report links Alvorada Foods’ cocoa supply to child labour. You build a stakeholder engagement process that reaches farmers, act on what they say, and prepare the company’s first AA1000AS assurance.","Un rapport d’ONG relie le cacao d’Alvorada Foods au travail des enfants. Vous bâtissez un processus d’engagement qui atteint les producteurs, agissez sur ce qu’ils disent et préparez la première assurance AA1000AS de l’entreprise.")},
 certDisc:_("Independent training by Ankaa Partners. Not affiliated with or endorsed by AccountAbility, and not an AccountAbility certification.","Formation indépendante d’Ankaa Partners. Sans lien avec AccountAbility ni approuvée par elle, et sans valeur de certification AccountAbility."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aa1000=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aa1000");
})();
