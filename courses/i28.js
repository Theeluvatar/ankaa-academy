/* ISO track: ISO 28000:2022 Security management systems, including the supply chain. Dec 2026.
   ISO 28000:2022 (second edition, March 2022) with Amendment 1:2024 (climate action). Harmonized Structure; applies to the whole organization, not only the supply chain.
   Related: ISO 28001 (supply chain security assessments and plans); ISO 28018 guidance in development. Customs programmes such as AEO and CTPAT are separate schemes.
   Case: Cordova Components (Monterrey, Mexico). Independent training; not affiliated with ISO, customs authorities or any certification body. */
(function(){
const _=(en,fr)=>({en,fr});
const LENA={name:_("Lena Hoffmann","Lena Hoffmann"),role:_("Lead auditor","Auditrice principale"),c:"#7A5BA8"};
const DIEGO={name:_("Diego Ramírez","Diego Ramírez"),role:_("Plant manager","Directeur d’usine"),c:"#B86B3C"};
const LUIS={name:_("Luis Peña","Luis Peña"),role:_("Logistics and security manager","Responsable logistique et sûreté"),c:"#3F6FB5"};
const MARTA={name:_("Marta Klein","Marta Klein"),role:_("Customer sustainability buyer","Acheteuse durabilité chez le client"),c:"#A8576A"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"i28m1",t:_("Security as a management system","La sûreté comme système de management"),
lessons:[
{id:"i28m1l1",min:10,t:_("What ISO 28000 covers","Ce que couvre l’ISO 28000"),
 goals:_(["Know the scope of ISO 28000:2022","Tell safety from security","Place it beside customs programmes"],["Connaître le champ de l’ISO 28000:2022","Distinguer sécurité et sûreté","La situer face aux programmes douaniers"]),
 steps:[
 {k:"vis",v:"deck",h:_("A trailer stopped on Highway 57","Une remorque arrêtée sur l’autoroute 57"),
  intro:_("Last month a Cordova trailer bound for Texas was stopped by armed men on a highway and emptied. In the same quarter, US customs found an unknown package hidden in the roof of another Cordova trailer at the border. The customer now wants evidence of a security management system.","Le mois dernier, une remorque de Cordova en route vers le Texas a été arrêtée par des hommes armés sur l’autoroute et vidée. Le même trimestre, la douane américaine a trouvé un colis inconnu caché dans le toit d’une autre remorque à la frontière. Le client veut maintenant la preuve d’un système de management de la sûreté."),
  slides:[
  {l:"compare",neutral:true,h:_("Safety and security","Sécurité et sûreté"),
   left:{h:_("Safety (ISO 45001)","Sécurité (ISO 45001)"),items:_(["Unintended harm","Hazards such as machines, heat, chemicals","Protects workers from accidents"],["Dommages non intentionnels","Dangers : machines, chaleur, produits chimiques","Protège les travailleurs des accidents"])},
   right:{h:_("Security (ISO 28000)","Sûreté (ISO 28000)"),items:_(["Intentional harm","Threats such as theft, smuggling, sabotage, cyber attack","Protects people, assets, cargo and information"],["Dommages intentionnels","Menaces : vol, contrebande, sabotage, cyberattaque","Protège personnes, biens, marchandises et informations"])}},
  {l:"big",kick:_("ISO 28000:2022","ISO 28000:2022"),big:_("Requirements for a security management system, including aspects relevant to the supply chain. Since 2022 it applies to the whole organization, not only to logistics.","Des exigences pour un système de management de la sûreté, y compris les aspects liés à la chaîne d’approvisionnement. Depuis 2022, elle s’applique à toute l’organisation, pas seulement à la logistique."),sub:_("It follows the Harmonized Structure and was amended in 2024 for climate change.","Elle suit la structure harmonisée et a été amendée en 2024 pour le changement climatique.")},
  {l:"dialog",scene:_("Security review","Revue sûreté"),lines:[
   say(DIEGO,"We’re already in the customs trusted-trader programme. Isn’t that enough?","On est déjà dans le programme douanier d’opérateur de confiance. Ça ne suffit pas ?"),
   say(LUIS,"That programme sets minimum security criteria for border crossings. It doesn’t make us manage risks across the plant, IT and suppliers.","Ce programme fixe des critères minimaux pour le passage de la frontière. Il ne nous oblige pas à gérer les risques dans l’usine, l’informatique et chez les fournisseurs."),
   you("ISO 28000 gives the management system around it: risk assessment, objectives, controls, audits and improvement. The two support each other.","L’ISO 28000 apporte le système de management autour : appréciation des risques, objectifs, mesures, audits et amélioration. Les deux se renforcent.")]}]},
 {k:"sort",q:_("Safety or security?","Sécurité ou sûreté ?"),cats:_(["Safety","Security"],["Sécurité","Sûreté"]),
  items:[[_("A forklift hits a pedestrian in the dock","Un chariot heurte un piéton sur le quai"),0],[_("Drugs hidden in a trailer roof","De la drogue cachée dans un toit de remorque"),1],[_("An employee leaks shipment schedules to criminals","Un salarié transmet les horaires d’expédition à des criminels"),1],[_("A worker inhales solvent fumes","Un ouvrier inhale des vapeurs de solvant"),0]],
  w:_("Intent is the difference. Many controls overlap, so security and safety systems integrate well.","L’intention fait la différence. Beaucoup de mesures se recoupent, d’où une bonne intégration.")},
 {k:"mcq",q:_("How does ISO 28000 relate to customs trusted-trader programmes such as AEO or CTPAT?","Quel lien entre l’ISO 28000 et les programmes douaniers d’opérateur de confiance comme AEO ou CTPAT ?"),
  o:_(["They are separate schemes that complement each other","ISO 28000 certification grants trusted-trader status","Customs programmes replace the need for ISO 28000","ISO 28000 applies only to customs brokers"],["Ce sont des dispositifs distincts et complémentaires","La certification ISO 28000 vaut statut d’opérateur de confiance","Les programmes douaniers dispensent de l’ISO 28000","L’ISO 28000 ne vise que les transitaires"]),a:0,
  w:_("Customs authorities run their own programmes and validations. A sound ISO 28000 system can make meeting their criteria easier.","Les douanes gèrent leurs propres programmes et validations. Un bon système ISO 28000 peut faciliter le respect de leurs critères.")}
 ]},
{id:"i28m1l2",min:10,t:_("Security risk assessment","L’appréciation des risques de sûreté"),
 goals:_(["Assess threat, vulnerability and consequence","Cover the whole chain","Prioritize treatment"],["Apprécier menace, vulnérabilité et conséquence","Couvrir toute la chaîne","Prioriser le traitement"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where Cordova is exposed","Là où Cordova est exposée"),
  slides:[
  {l:"flow",h:_("Map the chain","Cartographier la chaîne"),steps:[
   {h:_("Inbound","Amont"),p:_("Steel and paint from suppliers.","Acier et peinture des fournisseurs.")},
   {h:_("Plant","Usine"),p:_("Access, finished goods store, loading dock, IT.","Accès, magasin produits finis, quai, informatique.")},
   {h:_("Road","Route"),p:_("Contract carriers, rest stops, the highway to the border.","Transporteurs, aires de repos, autoroute vers la frontière.")},
   {h:_("Border","Frontière"),p:_("Yards, inspection, handover to the US carrier.","Parcs, inspection, transfert au transporteur américain.")}]},
  {l:"sim",h:_("Score a security risk","Coter un risque de sûreté"),intro:_("Risk = threat × vulnerability × consequence, each from 1 to 5.","Risque = menace × vulnérabilité × conséquence, chacune de 1 à 5."),
   inputs:[{k:"t",lab:_("Threat (intent and capability)","Menace (intention et capacité)"),min:1,max:5,step:1,v:4},{k:"v",lab:_("Vulnerability","Vulnérabilité"),min:1,max:5,step:1,v:4},{k:"c",lab:_("Consequence","Conséquence"),min:1,max:5,step:1,v:4}],
   outs:[{lab:_("Risk score (out of 125)","Score de risque (sur 125)"),f:"t*v*c",d:0,max:125}],
   note:_("Cordova’s controls mostly reduce vulnerability; the threat itself is largely outside its control.","Les mesures de Cordova réduisent surtout la vulnérabilité ; la menace échappe en grande partie à son contrôle.")}]},
 {k:"num",q:_("Highway cargo theft: threat 4, vulnerability 4, consequence 4. After GPS tracking, convoy rules and no stops in high-risk zones, vulnerability drops to 2. What is the new score?","Vol sur autoroute : menace 4, vulnérabilité 4, conséquence 4. Après suivi GPS, règles de convoi et aucun arrêt en zone à risque, la vulnérabilité tombe à 2. Quel est le nouveau score ?"),a:32,tol:0,
  w:_("4 × 2 × 4 = 32, down from 64.","4 × 2 × 4 = 32, contre 64.")},
 {k:"multi",q:_("Which threats belong in Cordova’s security risk assessment?","Quelles menaces doivent figurer dans l’appréciation des risques de Cordova ?"),
  o:_(["Cargo theft on the highway","Contraband hidden in trailers","Insiders leaking shipment data","Machine guarding failures"],["Le vol de marchandises sur l’autoroute","La contrebande cachée dans les remorques","Des salariés divulguant les données d’expédition","Les défauts de protection des machines"]),a:[0,1,2],
  w:_("Guarding failures are a safety hazard, handled in ISO 45001.","Les défauts de protection relèvent de la sécurité, traitée dans l’ISO 45001.")}
 ]}
],
quiz:[
 {q:_("Security differs from safety because it concerns…","La sûreté diffère de la sécurité car elle concerne…"),o:_(["Intentional harm","Accidental harm","Product quality","Energy use"],["Les dommages intentionnels","Les dommages accidentels","La qualité des produits","L’énergie"]),a:0,w:_("Threats, not hazards.","Menaces, pas dangers.")},
 {q:_("Since 2022, ISO 28000 applies to…","Depuis 2022, l’ISO 28000 s’applique à…"),o:_(["The whole organization","Only ports and airports","Only customs brokers","Only trucking firms"],["Toute l’organisation","Seulement ports et aéroports","Seulement les transitaires","Seulement les transporteurs"]),a:0,w:_("Including supply chain aspects.","Y compris la chaîne.")},
 {q:_("Most of Cordova’s controls reduce…","La plupart des mesures de Cordova réduisent…"),o:_(["Vulnerability","The threat itself","Consequences only","Customs duties"],["La vulnérabilité","La menace elle-même","Seulement les conséquences","Les droits de douane"]),a:0,w:_("Threat is external.","La menace est externe.")},
 {q:_("Threat 4, vulnerability 2, consequence 4 scores…","Menace 4, vulnérabilité 2, conséquence 4 donnent…"),o:_(["32","10","64","16"],["32","10","64","16"]),a:0,w:_("4 × 2 × 4.","4 × 2 × 4.")}
]};

M[1]={id:"i28m2",t:_("Controls across the chain","Mesures sur toute la chaîne"),
lessons:[
{id:"i28m2l1",min:10,t:_("Trailers, seals and the loading dock","Remorques, scellés et quai de chargement"),
 goals:_(["Inspect conveyances","Control seals","Secure the dock"],["Inspecter les véhicules","Maîtriser les scellés","Sécuriser le quai"]),
 steps:[
 {k:"vis",v:"deck",h:_("The package in the roof","Le colis dans le toit"),
  slides:[
  {l:"dialog",scene:_("Investigation","Enquête"),lines:[
   say(LUIS,"The trailer was sealed at our dock. The seal number on the paperwork matches. But the roof panel had been drilled and resealed with rivets.","La remorque a été scellée à notre quai. Le numéro du scellé correspond aux papiers. Mais le panneau de toit avait été percé et refermé avec des rivets."),
   say(DIEGO,"So someone loaded it before it reached us?","Donc quelqu’un l’a chargée avant qu’elle arrive chez nous ?"),
   you("Or at a rest stop between the carrier’s yard and our dock. That’s why we inspect every trailer before loading, including the roof, and record it.","Ou sur une aire entre le dépôt du transporteur et notre quai. C’est pourquoi on inspecte chaque remorque avant chargement, toit compris, et on l’enregistre.")]},
  {l:"icons",h:_("Dock controls","Mesures au quai"),items:[
   {ic:"search",h:_("Conveyance inspection","Inspection du véhicule"),p:_("Walls, floor, roof, doors and undercarriage checked and recorded before loading.","Parois, plancher, toit, portes et châssis vérifiés et consignés avant chargement.")},
   {ic:"tag",h:_("High-security seals","Scellés haute sécurité"),p:_("Stored locked, issued by log, applied and verified by a second person.","Stockés sous clé, distribués sur registre, posés et vérifiés par une seconde personne.")},
   {ic:"eye",h:_("CCTV and access","Vidéo et accès"),p:_("Cameras on the dock; only authorized staff in the loading area.","Caméras au quai ; seules les personnes autorisées en zone de chargement.")},
   {ic:"doc",h:_("Paperwork match","Concordance des documents"),p:_("Seal number, trailer and load checked against documents.","Numéro de scellé, remorque et chargement vérifiés au regard des documents.")}]}]},
 {k:"order",q:_("Put the dock procedure in order.","Remettez la procédure de quai dans l’ordre."),
  items:_(["Check driver identity and the booking","Inspect the empty trailer, roof included, and record it","Load under CCTV with only authorized staff","Apply a logged high-security seal, verified by a second person","Record seal number on documents and notify the receiver"],["Vérifier l’identité du chauffeur et la réservation","Inspecter la remorque vide, toit compris, et consigner","Charger sous vidéo avec le seul personnel autorisé","Poser un scellé haute sécurité enregistré, vérifié par une seconde personne","Inscrire le numéro sur les documents et prévenir le destinataire"]),
  w:_("Each step leaves a record, so a breach can be traced to where it happened.","Chaque étape laisse une trace, pour situer une éventuelle brèche.")},
 {k:"spot",q:_("Tap the weaknesses in the night shift’s seal practice.","Touchez les faiblesses de la gestion des scellés de nuit."),
  sents:_(["Seals are kept in an unlocked drawer at the dock office.","Each seal issued is written in a log with time and trailer number.","The driver applies the seal alone, after the dock staff leave.","Seal numbers are checked against the bill of lading before departure."],["Les scellés sont rangés dans un tiroir non verrouillé au bureau du quai.","Chaque scellé distribué est noté dans un registre avec heure et numéro de remorque.","Le chauffeur pose seul le scellé, après le départ du personnel du quai.","Les numéros de scellés sont vérifiés au regard du connaissement avant départ."]),a:[0,2],
  w:_("Unsecured seal stock and unwitnessed sealing defeat the purpose of seals.","Un stock de scellés non sécurisé et une pose sans témoin annulent leur intérêt.")}
 ]},
{id:"i28m2l2",min:10,t:_("Partners, people and information","Partenaires, personnes et informations"),
 goals:_(["Set security requirements for carriers","Screen and train people","Protect shipment data"],["Fixer des exigences de sûreté aux transporteurs","Filtrer et former le personnel","Protéger les données d’expédition"]),
 steps:[
 {k:"vis",v:"deck",h:_("Who knew the route?","Qui connaissait l’itinéraire ?"),
  slides:[
  {l:"dialog",scene:_("After the highway theft","Après le vol sur l’autoroute"),lines:[
   say(LUIS,"The thieves knew the trailer, the time and the stop. Only our dispatch, the carrier and the driver had that.","Les voleurs connaissaient la remorque, l’heure et l’arrêt. Seuls notre répartition, le transporteur et le chauffeur avaient ces informations."),
   say(MARTA,"Do your carriers have to meet any security requirements?","Vos transporteurs doivent-ils respecter des exigences de sûreté ?"),
   you("Not yet in writing. We’ll add them to contracts: vetted drivers, GPS with geofence alerts, no stops in listed zones, and schedules shared only on a need-to-know basis.","Pas encore par écrit. On les ajoute aux contrats : chauffeurs contrôlés, GPS avec alertes de géorepérage, aucun arrêt dans les zones listées, et horaires communiqués au strict besoin.")]},
  {l:"icons",h:_("Three control areas","Trois domaines de mesures"),items:[
   {ic:"factory",h:_("Business partners","Partenaires"),p:_("Security requirements in contracts, assessments and audits of carriers and suppliers.","Exigences de sûreté dans les contrats, évaluations et audits des transporteurs et fournisseurs.")},
   {ic:"check",h:_("People","Personnel"),p:_("Lawful background checks for sensitive roles, training, reporting of suspicious activity.","Contrôles légaux pour les postes sensibles, formation, signalement des activités suspectes.")},
   {ic:"doc",h:_("Information","Informations"),p:_("Shipment schedules and routes restricted; access logged; IT security.","Horaires et itinéraires restreints ; accès journalisés ; sécurité informatique.")}]}]},
 {k:"multi",q:_("What should Cordova require of its carriers in writing?","Qu’est-ce que Cordova doit exiger par écrit de ses transporteurs ?"),
  o:_(["GPS tracking with alerts","No stops in listed high-risk zones","Vetted and trained drivers","The cheapest rate in the market"],["Un suivi GPS avec alertes","Aucun arrêt dans les zones à risque listées","Des chauffeurs contrôlés et formés","Le tarif le plus bas du marché"]),a:[0,1,2],
  w:_("Requirements must be in contracts and verified, not assumed.","Les exigences doivent figurer aux contrats et être vérifiées, pas supposées.")},
 {k:"mcq",q:_("Shipment schedules are emailed to a 40-person distribution list. What is the best response?","Les horaires d’expédition sont envoyés à une liste de 40 personnes. Quelle est la meilleure réponse ?"),
  o:_(["Restrict them to those who need them and log access","Keep the list, since everyone signed a contract","Send schedules by text message instead","Stop recording schedules anywhere at all"],["Les limiter aux personnes concernées et journaliser l’accès","Garder la liste, tous ont signé un contrat","Envoyer les horaires par SMS à la place","Ne plus consigner les horaires nulle part"]),a:0,
  w:_("Need-to-know limits who can leak, deliberately or not.","Le principe du besoin d’en connaître limite les fuites, volontaires ou non.")}
 ]}
],
quiz:[
 {q:_("Trailers should be inspected…","Les remorques doivent être inspectées…"),o:_(["Before loading, roof included","Only at the border","Only if they look damaged","Once a year"],["Avant chargement, toit compris","Seulement à la frontière","Seulement si elles semblent abîmées","Une fois par an"]),a:0,w:_("And recorded.","Et consigné.")},
 {q:_("Seals should be…","Les scellés doivent être…"),o:_(["Stored locked and logged","Left with drivers","Kept in an open drawer","Reused when possible"],["Stockés sous clé et enregistrés","Laissés aux chauffeurs","Rangés dans un tiroir ouvert","Réutilisés si possible"]),a:0,w:_("Controlled stock.","Stock maîtrisé.")},
 {q:_("Carrier security requirements belong in…","Les exigences de sûreté des transporteurs vont dans…"),o:_(["Written contracts","Verbal agreements","Marketing material","Annual reports"],["Les contrats écrits","Des accords oraux","Les supports marketing","Les rapports annuels"]),a:0,w:_("And are verified.","Et sont vérifiées.")},
 {q:_("Shipment data should be shared…","Les données d’expédition se partagent…"),o:_(["On a need-to-know basis","With everyone in logistics","Publicly for transparency","Only by fax"],["Au strict besoin","Avec toute la logistique","Publiquement par transparence","Seulement par fax"]),a:0,w:_("Limit leaks.","Limiter les fuites.")}
]};

M[2]={id:"i28m3",t:_("Incidents, resilience and audit","Incidents, résilience et audit"),
lessons:[
{id:"i28m3l1",min:10,t:_("Responding to security incidents","Répondre aux incidents de sûreté"),
 goals:_(["Plan incident response","Work with authorities","Learn and recover"],["Planifier la réponse aux incidents","Travailler avec les autorités","Apprendre et se rétablir"]),
 steps:[
 {k:"vis",v:"deck",h:_("The GPS goes dark","Le GPS s’éteint"),
  slides:[
  {l:"flow",h:_("Security incident response","Réponse aux incidents de sûreté"),steps:[
   {h:_("Detect","Détecter"),p:_("GPS signal lost or geofence breached: alert within minutes.","Signal GPS perdu ou zone franchie : alerte en quelques minutes.")},
   {h:_("Protect people","Protéger les personnes"),p:_("Driver safety first; never resist armed thieves.","Sécurité du chauffeur d’abord ; ne jamais résister à des voleurs armés.")},
   {h:_("Notify","Prévenir"),p:_("Authorities, customer, insurer, as the plan says.","Autorités, client, assureur, selon le plan.")},
   {h:_("Investigate","Enquêter"),p:_("Who knew what; which control failed.","Qui savait quoi ; quelle mesure a échoué.")},
   {h:_("Recover and improve","Rétablir et améliorer"),p:_("Replace stock, update the risk assessment.","Remplacer le stock, mettre à jour l’appréciation des risques.")}]}]},
 {k:"mcq",q:_("The trailer’s GPS signal drops at 2 a.m. near a known theft zone. What comes first?","Le signal GPS de la remorque disparaît à 2 h près d’une zone de vols connue. Que faire d’abord ?"),
  o:_(["Contact the driver and alert authorities per the plan","Wait until morning to see if it reconnects","Email the customer about a possible delay","Update the risk register with the event"],["Contacter le chauffeur et alerter les autorités selon le plan","Attendre le matin pour voir s’il revient","Écrire au client au sujet d’un retard possible","Mettre à jour le registre des risques"]),a:0,
  w:_("Speed and people’s safety come first; paperwork follows.","La rapidité et la sécurité des personnes d’abord ; les formalités ensuite.")},
 {k:"sort",q:_("Preventive control or response control?","Mesure préventive ou mesure de réponse ?"),cats:_(["Preventive","Response"],["Préventive","De réponse"]),
  items:[[_("No stops in listed high-risk zones","Aucun arrêt dans les zones à risque listées"),0],[_("A 24/7 monitoring desk that calls the driver","Un poste de surveillance 24 h/24 qui appelle le chauffeur"),1],[_("Trailer inspection before loading","Inspection de la remorque avant chargement"),0],[_("Pre-agreed contacts with highway police","Des contacts convenus avec la police routière"),1]],
  w:_("A good system has both: fewer incidents, and smaller ones when they happen.","Un bon système a les deux : moins d’incidents, et moins graves quand ils surviennent.")}
 ]},
{id:"i28m3l2",min:10,t:_("The certification audit","L’audit de certification"),
 goals:_(["Show security controls working","Grade findings","Integrate with other ISO systems"],["Montrer des mesures qui fonctionnent","Classer les constats","Intégrer aux autres systèmes ISO"]),
 steps:[
 {k:"vis",v:"deck",h:_("Lena walks the dock at night","Lena visite le quai de nuit"),
  slides:[
  {l:"dialog",scene:_("Night audit visit","Visite d’audit de nuit"),lines:[
   say(LENA,"The procedure says two people verify every seal. Tonight one loader did it alone, and the CCTV monitor was switched off.","La procédure dit que deux personnes vérifient chaque scellé. Ce soir, un seul cariste l’a fait, et l’écran vidéo était éteint."),
   say(LUIS,"Night staffing is short this week.","L’effectif de nuit est réduit cette semaine."),
   say(LENA,"And your security risk assessment hasn’t been updated since the highway theft two months ago.","Et votre appréciation des risques n’a pas été mise à jour depuis le vol sur l’autoroute il y a deux mois.")]}]},
 {k:"sort",q:_("Grade Lena’s findings.","Classez les constats de Lena."),cats:_(["Major nonconformity","Minor nonconformity","Opportunity for improvement"],["Non-conformité majeure","Non-conformité mineure","Piste d’amélioration"]),
  items:[[_("Seal and CCTV controls routinely not applied on night shift","Scellés et vidéo non appliqués de façon habituelle la nuit"),0],[_("Risk assessment not updated after a major theft","Appréciation des risques non mise à jour après un vol majeur"),1],[_("Carriers could share live GPS with the customer","Les transporteurs pourraient partager le GPS en direct avec le client"),2],[_("One driver training record is missing","Un dossier de formation chauffeur manque"),1]],
  w:_("Controls that exist on paper but fail in practice on a whole shift are systemic.","Des mesures qui existent sur le papier mais échouent sur tout un poste sont systémiques.")},
 {k:"fill",q:_("Complete the integration note.","Complétez la note d’intégration."),
  text:_("ISO 28000 shares the Harmonized {0} with 9001, 14001 and 45001, so we run one internal {1} programme, one management {2}, and link security {3} to the OH&S register where they overlap.","L’ISO 28000 partage la {0} harmonisée avec les 9001, 14001 et 45001 : nous gérons un seul programme d’{1} interne, une seule {2} de direction, et relions les {3} de sûreté au registre SST là où ils se recoupent."),
  bank:_(["Structure","audit","review","risks","Brochure","party","holiday","prices"],["structure","audit","revue","risques","brochure","fête","vacances","prix"]),a:[0,1,2,3],
  w:_("Integration avoids parallel bureaucracies.","L’intégration évite des bureaucraties parallèles.")}
 ]}
],
quiz:[
 {q:_("In an armed theft, the first priority is…","Lors d’un vol armé, la première priorité est…"),o:_(["The driver’s safety","Saving the cargo","Calling the customer","Updating records"],["La sécurité du chauffeur","Sauver la marchandise","Appeler le client","Mettre à jour les registres"]),a:0,w:_("People first.","Les personnes d’abord.")},
 {q:_("A 24/7 monitoring desk is…","Un poste de surveillance 24 h/24 est…"),o:_(["A response control","A preventive control","A safety hazard","Not needed"],["Une mesure de réponse","Une mesure préventive","Un danger","Inutile"]),a:0,w:_("Limits impact.","Limite l’impact.")},
 {q:_("Seal checks routinely skipped at night are…","Des contrôles de scellés habituellement omis la nuit sont…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Acceptable"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Acceptables"]),a:0,w:_("Systemic failure.","Défaillance systémique.")},
 {q:_("After a major theft, the risk assessment should be…","Après un vol majeur, l’appréciation des risques doit être…"),o:_(["Updated","Left until next year","Deleted","Sent to customs"],["Mise à jour","Laissée à l’an prochain","Supprimée","Envoyée à la douane"]),a:0,w:_("Learn and improve.","Apprendre et améliorer.")}
]};

const EX=[
{q:_("What does ISO 28000:2022 specify?","Que spécifie l’ISO 28000:2022 ?"),o:_(["Requirements for a security management system","Requirements for food safety systems","Guidance on corporate governance","Requirements for road vehicles"],["Des exigences pour un système de management de la sûreté","Des exigences pour la sécurité des denrées alimentaires","Des lignes directrices de gouvernance d’entreprise","Des exigences techniques pour les véhicules routiers"]),a:0,w:_("Including supply chain aspects.","Y compris la chaîne.")},
{q:_("What is the key difference between safety and security?","Quelle est la différence clé entre sécurité et sûreté ?"),o:_(["Security concerns intentional harm","Safety concerns only buildings","Security concerns only IT","They mean the same thing"],["La sûreté concerne les dommages intentionnels","La sécurité ne concerne que les bâtiments","La sûreté ne concerne que l’informatique","Elles signifient la même chose"]),a:0,w:_("Intent.","L’intention.")},
{q:_("What changed in the 2022 edition of ISO 28000?","Qu’est-ce qui a changé avec l’édition 2022 de l’ISO 28000 ?"),o:_(["It applies to the whole organization","It became a guidance document","It now covers only ports","It dropped risk assessment"],["Elle s’applique à toute l’organisation","Elle est devenue un guide","Elle ne couvre plus que les ports","Elle a abandonné l’appréciation des risques"]),a:0,w:_("Plus the Harmonized Structure.","Plus la structure harmonisée.")},
{q:_("How does ISO 28000 relate to customs trusted-trader programmes?","Quel lien entre l’ISO 28000 et les programmes douaniers d’opérateur de confiance ?"),o:_(["Separate schemes that complement each other","ISO 28000 grants trusted-trader status","Customs programmes replace ISO 28000","They are run by the same body"],["Des dispositifs distincts et complémentaires","L’ISO 28000 vaut statut d’opérateur de confiance","Les programmes douaniers remplacent l’ISO 28000","Le même organisme les gère"]),a:0,w:_("Each has its own validation.","Chacun a sa validation.")},
{q:_("Which are security threats for Cordova?","Lesquelles sont des menaces de sûreté pour Cordova ?"),o:_(["Cargo theft","Contraband in trailers","Insider data leaks","A slippery floor"],["Le vol de marchandises","La contrebande dans les remorques","Les fuites de données internes","Un sol glissant"]),a:[0,1,2],w:_("Intentional acts.","Actes intentionnels.")},
{q:_("In threat × vulnerability × consequence, which factor do site controls mostly reduce?","Dans menace × vulnérabilité × conséquence, quel facteur les mesures du site réduisent-elles surtout ?"),o:_(["Vulnerability","Threat","None of them","All equally"],["La vulnérabilité","La menace","Aucun","Tous également"]),a:0,w:_("Threat is external.","La menace est externe.")},
{q:_("Threat 4, vulnerability 2, consequence 4 gives…","Menace 4, vulnérabilité 2, conséquence 4 donnent…"),o:_(["32","10","64","24"],["32","10","64","24"]),a:0,w:_("4 × 2 × 4.","4 × 2 × 4.")},
{q:_("Which parts of the chain should the risk assessment cover?","Quelles parties de la chaîne l’appréciation doit-elle couvrir ?"),o:_(["Inbound supply","The plant and dock","Road and border","Only the head office"],["L’approvisionnement amont","L’usine et le quai","La route et la frontière","Seulement le siège"]),a:[0,1,2],w:_("End to end.","De bout en bout.")},
{q:_("When should a trailer be inspected?","Quand inspecter une remorque ?"),o:_(["Before loading, roof included","Only on arrival at the border","Only when it looks damaged","Only once a year"],["Avant chargement, toit compris","Seulement à l’arrivée à la frontière","Seulement si elle paraît abîmée","Seulement une fois par an"]),a:0,w:_("And recorded.","Et consigné.")},
{q:_("How should high-security seals be managed?","Comment gérer les scellés haute sécurité ?"),o:_(["Locked stock, log, two-person verification","Left in the cab for drivers to use","Kept in an open drawer at the dock","Reused on later trailers to save money"],["Stock sous clé, registre, vérification à deux","Laissés en cabine aux chauffeurs","Rangés dans un tiroir ouvert","Réutilisés par économie"]),a:0,w:_("Controlled.","Maîtrisés.")},
{q:_("The roof panel was drilled and riveted shut. What does it show?","Le panneau de toit a été percé et riveté. Que montre cet indice ?"),o:_(["Tampering a seal check alone misses","A normal repair by the carrier","A safety defect only","Nothing of concern"],["Une manipulation qu’un contrôle du scellé seul ne voit pas","Une réparation tout à fait normale du transporteur","Un simple défaut de sécurité du véhicule","Rien d’inquiétant pour la sûreté"]),a:0,w:_("Inspect the whole trailer.","Inspecter toute la remorque.")},
{q:_("What should carrier contracts require?","Qu’est-ce que les contrats transporteurs doivent exiger ?"),o:_(["GPS tracking with alerts","No stops in high-risk zones","Vetted drivers","The lowest price"],["Suivi GPS avec alertes","Aucun arrêt en zone à risque","Chauffeurs contrôlés","Le prix le plus bas"]),a:[0,1,2],w:_("Written and verified.","Écrit et vérifié.")},
{q:_("How should shipment schedules be shared?","Comment partager les horaires d’expédition ?"),o:_(["Need-to-know, with access logged","With a 40-person mailing list","Publicly on the website","By open radio channel"],["Au strict besoin, accès journalisé","Avec une liste de 40 personnes","Publiquement sur le site","Par radio ouverte"]),a:0,w:_("Limit leaks.","Limiter les fuites.")},
{q:_("Background checks for sensitive roles must be…","Les contrôles d’antécédents pour les postes sensibles doivent être…"),o:_(["Lawful and proportionate","Applied to all visitors","Done by the customer","Secret from candidates"],["Légaux et proportionnés","Appliqués à tous les visiteurs","Faits par le client","Cachés aux candidats"]),a:0,w:_("Respect local law.","Respecter le droit local.")},
{q:_("In an armed hijacking, what does the plan tell drivers?","Lors d’un détournement armé, que dit le plan aux chauffeurs ?"),o:_(["Never resist; personal safety first","Protect the cargo at all costs","Drive away at high speed","Negotiate with the thieves"],["Ne jamais résister ; sécurité personnelle d’abord","Protéger la marchandise à tout prix","Fuir à grande vitesse","Négocier avec les voleurs"]),a:0,w:_("People first.","Les personnes d’abord.")},
{q:_("Which is a response control?","Laquelle est une mesure de réponse ?"),o:_(["A 24/7 monitoring desk","Trailer inspection before loading","No stops in risk zones","Vetted drivers"],["Un poste de surveillance 24 h/24","L’inspection avant chargement","Aucun arrêt en zone à risque","Des chauffeurs contrôlés"]),a:0,w:_("Limits impact.","Limite l’impact.")},
{q:_("After a major theft, what must happen to the security risk assessment?","Après un vol majeur, que doit-il advenir de l’appréciation des risques ?"),o:_(["It is reviewed and updated","It waits for the annual review","It is sent to the insurer only","Nothing changes"],["Elle est revue et mise à jour","Elle attend la revue annuelle","Elle est envoyée à l’assureur seulement","Rien ne change"]),a:0,w:_("Learn.","Apprendre.")},
{q:_("Seal and CCTV controls routinely skipped on night shift are…","Scellés et vidéo habituellement omis la nuit, c’est…"),o:_(["A major nonconformity","A minor nonconformity","An improvement idea","Not a finding"],["Une non-conformité majeure","Une non-conformité mineure","Une piste d’amélioration","Pas un constat"]),a:0,w:_("Systemic.","Systémique.")},
{q:_("What did the 2024 amendment add to ISO 28000?","Qu’a ajouté l’amendement 2024 à l’ISO 28000 ?"),o:_(["Climate change in the context clauses","New technical seal specifications","Rules on customs trusted-trader status","A product label for secure goods"],["Le changement climatique dans les articles de contexte","De nouvelles spécifications de scellés","Des règles de statut douanier","Un label produit"]),a:0,w:_("Common to all MSS.","Commun à toutes les normes.")},
{q:_("Why does ISO 28000 integrate easily with ISO 45001?","Pourquoi l’ISO 28000 s’intègre-t-elle facilement à l’ISO 45001 ?"),o:_(["Shared structure and overlapping controls","They have identical requirements","One certificate covers both by default","45001 requires 28000 by law"],["Structure commune et mesures qui se recoupent","Leurs exigences sont identiques","Un certificat couvre les deux d’office","La loi impose la 28000 avec la 45001"]),a:0,w:_("Harmonized Structure.","Structure harmonisée.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.i28={id:"i28",label:_("ISO TRACK · ISO 28000","PARCOURS ISO · ISO 28000"),
 t:_("ISO 28000 Supply Chain Security","La sûreté de la chaîne d’approvisionnement ISO 28000"),
 d:_("ISO 28000:2022 in practice: safety versus security, the link with customs trusted-trader programmes, threat, vulnerability and consequence scoring across the chain, trailer inspection and seal control, carrier requirements, people and information security, incident response and the certification audit.","L’ISO 28000:2022 en pratique : sécurité et sûreté, lien avec les programmes douaniers d’opérateur de confiance, cotation menace, vulnérabilité et conséquence sur toute la chaîne, inspection des remorques et maîtrise des scellés, exigences envers les transporteurs, sûreté du personnel et des informations, réponse aux incidents et audit de certification."),
 case:{icon:"🛡️",name:"Cordova Components",h:_("A hijacked trailer and a package in the roof","Une remorque détournée et un colis dans le toit"),p:_("You assess threats from the steel mill to the Texas border, fix the dock and seal procedures, put security into carrier contracts and handle a 2 a.m. GPS alert.","Vous évaluez les menaces de l’aciérie à la frontière texane, corrigez les procédures de quai et de scellés, intégrez la sûreté aux contrats transporteurs et gérez une alerte GPS à 2 h du matin.")},
 certDisc:_("Ankaa Partners training certificate. Not an ISO 28000 certification, not an auditor qualification and not a customs status. ISO does not certify people. Ankaa Partners is not affiliated with ISO, any customs authority or any certification body.","Certificat de formation Ankaa Partners. Ce n’est ni une certification ISO 28000, ni une qualification d’auditeur, ni un statut douanier. L’ISO ne certifie pas les personnes. Ankaa Partners n’est affilié ni à l’ISO, ni à une autorité douanière, ni à aucun organisme certificateur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i28=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("i28");
})();
