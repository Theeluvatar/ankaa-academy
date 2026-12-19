/* AI for ESG and Sustainability Work (aie), module 5: AI's own footprint. Dec 2026.
   Per-prompt figures: Google (Aug 2025) median Gemini Apps text prompt 0.24 Wh comprehensive, 0.10 Wh active-chip only; EcoLogits small-prompt range
   1.83 to 6.95 Wh as reported in Google's paper (arXiv 2508.15734). Ranges, not single values, are taught on purpose. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIE_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIE_M=window.AIE_M||[];

M[4]={id:"aiem5",t:_("AI’s own footprint","L’empreinte propre de l’IA"),
lessons:[
{id:"aiem5l1",min:10,t:_("Estimating the footprint of AI use","Estimer l’empreinte de l’usage de l’IA"),
 goals:_(["Estimate the energy of a team’s AI use","Use published ranges rather than one figure","State the uncertainty in any statement"],["Estimer l’énergie de l’usage de l’IA d’une équipe","Utiliser des fourchettes publiées plutôt qu’un chiffre","Indiquer l’incertitude dans toute déclaration"]),
 steps:[
 {k:"vis",v:"deck",h:_("A journalist’s question","La question d’une journaliste"),
  slides:[
  {l:"dialog",scene:_("A press enquiry","Une demande de la presse"),lines:[
   say(P.LEILA,"A journalist asks about the footprint of our AI use. Do we know it?","Une journaliste demande l’empreinte de notre usage de l’IA. La connaît-on ?"),
   you("Not yet. We can estimate it from our usage and published figures per prompt, as a range.","Pas encore. On peut l’estimer à partir de notre usage et des chiffres publiés par requête, en fourchette.")]},
  {l:"bars",h:_("Published energy per text prompt","Énergie publiée par requête texte"),rows:[
   {lab:_("Google, median text prompt, full method (2025)","Google, requête texte médiane, méthode complète (2025)"),val:_("0.24 Wh","0,24 Wh"),v:0.24},
   {lab:_("Same, active chips only","Idem, puces actives seulement"),val:_("0.10 Wh","0,10 Wh"),v:0.10},
   {lab:_("Independent calculator, small prompt, low","Calculateur indépendant, petite requête, bas"),val:_("1.83 Wh","1,83 Wh"),v:1.83},
   {lab:_("Same calculator, high","Même calculateur, haut"),val:_("6.95 Wh","6,95 Wh"),v:6.95}],
   note:_("Methods differ widely. Images, video and long agent runs use far more.","Les méthodes diffèrent beaucoup. Images, vidéo et longues tâches d’agents consomment bien plus.")},
  {l:"sim",h:_("Estimate a team’s yearly AI energy","Estimer l’énergie annuelle d’une équipe"),
   inputs:[{k:"n",lab:_("People using AI","Utilisateurs de l’IA"),min:5,max:500,step:5,v:40},{k:"p",lab:_("Prompts per person per day","Requêtes par personne et par jour"),min:5,max:300,step:5,v:60},{k:"d",lab:_("Working days a year","Jours travaillés par an"),min:100,max:260,step:10,v:220},{k:"w",lab:_("Wh per prompt","Wh par requête"),min:0.1,max:7,step:0.01,v:0.24}],
   outs:[{lab:_("Energy per year","Énergie par an"),f:"n*p*d*w/1000",d:0,unit:"kWh",max:3000}]},
  {l:"big",kick:_("Keep it in proportion","Garder les proportions"),big:_("Norvia’s kilns emit around 610 kg of CO₂ per tonne of cement. A team’s text prompts are real but small next to that: report them honestly, and do not let them distract from the kilns.","Les fours de Norvia émettent environ 610 kg de CO₂ par tonne de ciment. Les requêtes texte d’une équipe sont réelles mais petites à côté : publiez-les honnêtement, sans détourner l’attention des fours."),sub:_("Heavy image, video or agent use can change that picture.","Un usage intensif d’images, de vidéo ou d’agents peut changer ce tableau.")}]},
 {k:"num",q:_("40 analysts each send 60 prompts a day, 220 days a year. At 0.24 Wh per prompt, how many kWh is that a year?","40 analystes envoient chacun 60 requêtes par jour, 220 jours par an. À 0,24 Wh par requête, combien de kWh par an ?"),a:126.7,tol:1.5,unit:_("kWh","kWh"),
  h:_("Prompts: 40 × 60 × 220. Then × 0.24 Wh, ÷ 1,000.","Requêtes : 40 × 60 × 220. Puis × 0,24 Wh, ÷ 1 000."),
  w:_("528,000 prompts × 0.24 Wh = 126,720 Wh, about 127 kWh. At 3 Wh per prompt it would be about 1,600 kWh: hence a range, not a single figure.","528 000 requêtes × 0,24 Wh = 126 720 Wh, environ 127 kWh. À 3 Wh par requête, ce serait environ 1 600 kWh : d’où une fourchette, pas un chiffre unique.")},
 {k:"mcq",q:_("Which statement can Norvia give the journalist?","Quelle déclaration Norvia peut-elle faire à la journaliste ?"),
  o:_(["About 130 to 1,600 kWh a year, depending on the per-prompt estimate","Our AI use is carbon neutral and has no real impact on the planet","Our AI use consumed exactly 126.72 kWh of electricity last year","AI has no measurable footprint for a company of our size"],["Environ 130 à 1 600 kWh par an, selon l’estimation par requête","Notre usage de l’IA est neutre en carbone et sans impact réel","Notre usage de l’IA a consommé exactement 126,72 kWh l’an dernier","L’IA n’a pas d’empreinte mesurable pour une entreprise comme la nôtre"]),a:0,
  w:_("A range with its basis is honest. Exact figures overstate precision, neutrality is an unsupported claim, and “no footprint” is false.","Une fourchette avec sa base est honnête. Un chiffre exact surestime la précision, la neutralité n’est pas étayée, et « aucune empreinte » est faux.")}
 ]},
{id:"aiem5l2",min:9,t:_("Reducing and reporting it","Réduire et publier"),
 goals:_(["Choose lighter models and habits","Place AI use correctly in the emissions inventory","Report it in proportion to its materiality"],["Choisir des modèles et des habitudes plus légers","Placer l’usage de l’IA dans l’inventaire d’émissions","Le publier en proportion de sa matérialité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Less energy, honest words","Moins d’énergie, des mots justes"),
  slides:[
  {l:"icons",h:_("Habits that cut AI energy","Les habitudes qui réduisent l’énergie de l’IA"),items:[
   {ic:"tag",h:_("Small models for simple tasks","Modèles légers pour tâches simples"),p:_("Sorting and extraction rarely need the largest model.","Trier et extraire exigent rarement le plus gros modèle.")},
   {ic:"recycle",h:_("Fewer regenerations","Moins de régénérations"),p:_("One good brief beats five retries.","Un bon brief vaut mieux que cinq essais.")},
   {ic:"clock",h:_("Batch the big jobs","Regrouper les gros traitements"),p:_("Planned runs, not documents one by one.","Des traitements planifiés, pas document par document.")}]},
  {l:"compare",neutral:true,h:_("Where it sits in the inventory","Où cela se place dans l’inventaire"),
   left:{h:_("Cloud AI services","Services d’IA en nuage"),items:_(["Provider’s electricity: Scope 3, purchased services","Ask providers for usage-based data"],["Électricité du fournisseur : scope 3, achats de services","Demander des données selon l’usage"])},
   right:{h:_("Own servers","Serveurs propres"),items:_(["Electricity bought: Scope 2","Hardware: Scope 3, capital goods"],["Électricité achetée : scope 2","Matériel : scope 3, biens d’équipement"])}},
  {l:"dialog",scene:_("Does AI need its own disclosure?","Faut-il une publication dédiée à l’IA ?"),lines:[
   say(P.NADIA,"Do we need a separate disclosure for AI?","Faut-il une publication séparée sur l’IA ?"),
   you("Only if it is material. For a cement group it sits inside the Scope 2 and 3 totals, with a line on method if we mention it.","Seulement si c’est matériel. Pour un cimentier, c’est inclus dans les totaux de scopes 2 et 3, avec une ligne de méthode si on en parle.")]},
  {l:"big",kick:_("Honest communication","Une communication honnête"),big:_("No “green AI” or “carbon-neutral AI use”. Say what you measured, how, and what you changed.","Pas d’« IA verte » ni d’« usage neutre en carbone ». Dites ce que vous avez mesuré, comment, et ce que vous avez changé."),sub:_("The claims rules from module 4 apply to statements about AI too.","Les règles sur les allégations du module 4 s’appliquent aussi à l’IA.")}]},
 {k:"sort",q:_("Does each habit cut the footprint of AI use?","Chaque habitude réduit-elle l’empreinte de l’usage de l’IA ?"),cats:_(["Cuts it","Does not"],["La réduit","Non"]),
  items:[[_("A small model to sort survey comments","Un modèle léger pour trier des commentaires"),0],[_("Regenerating answers until one sounds right","Régénérer jusqu’à ce qu’une réponse sonne bien"),1],[_("Monthly batches of document extraction","Des lots mensuels d’extraction de documents"),0],[_("A generated video for every internal update","Une vidéo générée pour chaque information interne"),1],[_("A complete brief the first time","Un brief complet du premier coup"),0]],
  w:_("Lighter models, planned batches and good briefs cut repeated computing. Endless regeneration and video for routine updates multiply it.","Modèles légers, lots planifiés et bons briefs réduisent les calculs répétés. Les régénérations sans fin et la vidéo pour l’ordinaire les multiplient.")},
 {k:"mcq",q:_("Norvia uses a cloud AI service. The provider’s electricity falls in…","Norvia utilise un service d’IA en nuage. L’électricité du fournisseur relève…"),
  o:_(["Scope 3, as a purchased service","Scope 1, as Norvia’s own combustion","Scope 2, as electricity Norvia buys","No scope: digital services are excluded"],["Du scope 3, comme service acheté","Du scope 1, comme combustion propre","Du scope 2, comme électricité achetée","D’aucun scope : le numérique est exclu"]),a:0,
  w:_("Norvia does not buy that electricity itself; it buys a service. The emissions sit in its Scope 3. They would be Scope 2 only for servers Norvia powers itself.","Norvia n’achète pas cette électricité elle-même ; elle achète un service. Les émissions vont en scope 3. Elles ne seraient en scope 2 que pour des serveurs alimentés par Norvia.")}
 ]}
],
quiz:[
 {q:_("The best way to state a team’s AI energy use is…","La meilleure façon d’indiquer l’énergie IA d’une équipe est…"),o:_(["A range with its basis","An exact figure to two decimals","Zero, as it is negligible","Carbon neutral, after offsets"],["Une fourchette avec sa base","Un chiffre exact à deux décimales","Zéro, car négligeable","Neutre en carbone, après compensation"]),a:0,w:_("Published estimates vary widely.","Les estimations publiées varient beaucoup.")},
 {q:_("Which use multiplies AI energy most?","Quel usage multiplie le plus l’énergie de l’IA ?"),o:_(["Generating video routinely","Sorting short comments","A single well-briefed prompt","Extracting fields in batches"],["Générer régulièrement des vidéos","Trier de courts commentaires","Une seule requête bien briefée","Extraire des champs par lots"]),a:0,w:_("Video is far heavier than text.","La vidéo est bien plus lourde que le texte.")},
 {q:_("Electricity of servers Norvia runs itself falls in…","L’électricité de serveurs exploités par Norvia relève…"),o:_(["Scope 2","Scope 1","Scope 3, category 1","No scope"],["Du scope 2","Du scope 1","Du scope 3, catégorie 1","D’aucun scope"]),a:0,w:_("Purchased electricity it consumes.","Électricité achetée et consommée.")},
 {q:_("“Green AI” as a company claim is…","« IA verte » comme allégation d’entreprise, c’est…"),o:_(["A generic claim to avoid","Required by the ESRS","Allowed after one audit","A recognised label"],["Une allégation générique à éviter","Exigé par les ESRS révisées","Permis après un seul audit","Un label officiel reconnu"]),a:0,w:_("Say what you measured instead.","Dites plutôt ce que vous avez mesuré.")}
]};
})();
