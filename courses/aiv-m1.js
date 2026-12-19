/* AI Visual Content (aiv), modules 1 and 2. Dec 2026. Rebuilt AI track, course 7 (replaces ai5 on approval).
   Sources: see courses/aiv.js. Case company and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIV_P=window.AIV_P||{
 INES:{name:_("Inès Fadili","Inès Fadili"),role:_("Communications director","Directrice de la communication"),c:"#A8576A"},
 LUCAS:{name:_("Lucas Morel","Lucas Morel"),role:_("Graphic designer","Graphiste"),c:"#3F6FB5"},
 AICHA:{name:_("Aïcha Benjelloun","Aïcha Benjelloun"),role:_("Legal counsel","Juriste"),c:"#7A5BA8"},
 OMAR:{name:_("Omar Sefrioui","Omar Sefrioui"),role:_("Chief executive","Directeur général"),c:"#B86B3C"},
 JULIE:{name:_("Julie Gagnon","Julie Gagnon"),role:_("Sales manager, Ottawa","Responsable commerciale, Ottawa"),c:"#2E8B6E"}};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIV_M=window.AIV_M||[];

M[0]={id:"aivm1",t:_("Images that serve the message","Des images au service du message"),
lessons:[
{id:"aivm1l1",min:10,t:_("When an AI image helps, and when it misleads","Quand une image IA aide, et quand elle trompe"),
 goals:_(["Decide when a generated image is appropriate","Never present a generated image as a real place, person or result","Choose real photos for evidence"],["Décider quand une image générée convient","Ne jamais présenter une image générée comme un lieu, une personne ou un résultat réels","Choisir de vraies photos pour la preuve"]),
 steps:[
 {k:"vis",v:"deck",h:_("The solar farm that does not exist","La centrale solaire qui n’existe pas"),
  c:_("Soltana Solar designs and installs solar plants for businesses from Ouarzazate, Montpellier and Ottawa, with 600 staff. Its small communications team produces posts, brochures, training videos and reports in three languages. You lead its move to AI-made visuals, without losing trust.","Soltana Solar conçoit et installe des centrales solaires pour les entreprises depuis Ouarzazate, Montpellier et Ottawa, avec 600 salariés. Sa petite équipe communication produit posts, brochures, vidéos de formation et rapports en trois langues. Vous pilotez son passage aux visuels faits par IA, sans perdre la confiance."),
  slides:[
  {l:"dialog",scene:_("A draft brochure at Soltana","Un projet de brochure chez Soltana"),lines:[
   say(P.INES,"The brochure cover shows a huge solar farm in the desert, made with AI. It looks great.","La couverture montre une immense centrale dans le désert, faite par IA. Elle est superbe."),
   you("The caption says “our Ouarzazate site”. Our site is a third of that size. Clients will visit it.","La légende dit « notre site de Ouarzazate ». Notre site fait un tiers de cette taille. Des clients le visiteront.")]},
  {l:"compare",h:_("Where AI images fit","Où les images IA ont leur place"),
   left:{h:_("Misleading","Trompeur"),items:_(["Presented as our real site or project","A “client” or “employee” who does not exist","Before-and-after results we did not achieve"],["Présentée comme notre site ou projet réel","Un « client » ou « salarié » qui n’existe pas","Des résultats avant-après non obtenus"])},
   right:{h:_("Appropriate","Approprié"),items:_(["Illustrating an idea or a concept","Backgrounds and decorative elements","Clearly fictional training scenes"],["Illustrer une idée ou un concept","Fonds et éléments décoratifs","Scènes de formation clairement fictives"])}},
  {l:"icons",h:_("Use real photos for evidence","Les vraies photos pour la preuve"),items:[
   {ic:"factory",h:_("Our sites and projects","Nos sites et projets"),p:_("Photographed, dated, located.","Photographiés, datés, localisés.")},
   {ic:"check",h:_("People who work here","Les personnes qui travaillent ici"),p:_("With their consent.","Avec leur consentement.")},
   {ic:"chart",h:_("Results","Résultats"),p:_("Shown from data, not imagined.","Montrés à partir des données, pas imaginés.")}]},
  {l:"big",kick:_("The test","Le test"),big:_("Would a reader feel deceived if they learned the image was generated? If yes, use a real photo or say clearly that it is an illustration.","Un lecteur se sentirait-il trompé en apprenant que l’image est générée ? Si oui, prenez une vraie photo ou indiquez clairement que c’est une illustration."),sub:_("Trust lost on one brochure costs more than a photo shoot.","La confiance perdue sur une brochure coûte plus qu’une séance photo.")}]},
 {k:"sort",q:_("AI image appropriate, or real photo needed?","Image IA appropriée, ou vraie photo nécessaire ?"),cats:_(["AI image is fine","Real photo needed"],["Image IA acceptable","Vraie photo nécessaire"]),
  items:[[_("Cover of a guide on “how solar panels work”","Couverture d’un guide « comment marchent les panneaux »"),0],[_("“Our new plant in Montpellier, commissioned in May”","« Notre nouvelle centrale de Montpellier, mise en service en mai »"),1],[_("Abstract background for a webinar slide","Fond abstrait pour une diapositive de webinaire"),0],[_("“Meet our installation team in Ottawa”","« Rencontrez notre équipe d’installation à Ottawa »"),1],[_("Before-and-after roof for a client case study","Toiture avant-après pour un cas client"),1]],
  w:_("Ideas and decoration can be illustrated. Claims about real sites, people and results need real images.","Les idées et la décoration peuvent être illustrées. Les affirmations sur des sites, personnes et résultats réels exigent de vraies images.")},
 {k:"mcq",q:_("What should happen to the brochure cover?","Que faire de la couverture de la brochure ?"),
  o:_(["Use a real photo of the site, or drop “our Ouarzazate site”","Keep it: brochures are always a little idealised","Shrink the image so the size looks right","Add more panels so it matches future plans"],["Prendre une vraie photo du site, ou retirer « notre site de Ouarzazate »","La garder : les brochures idéalisent toujours un peu","Réduire l’image pour que la taille semble juste","Ajouter des panneaux pour coller aux projets futurs"]),a:0,
  w:_("Presenting a generated image as a real site is a false claim. Either show the real site or present the image as an illustration of an idea.","Présenter une image générée comme un site réel est une fausse affirmation. Montrez le vrai site, ou présentez l’image comme l’illustration d’une idée.")}
 ]},
{id:"aivm1l2",min:10,t:_("Prompting for images","Rédiger des requêtes pour l’image"),
 goals:_(["Write prompts with subject, style, composition and format","Use reference images and iterate","Avoid text inside generated images"],["Rédiger des requêtes avec sujet, style, composition et format","Utiliser des images de référence et itérer","Éviter le texte dans les images générées"]),
 steps:[
 {k:"vis",v:"deck",h:_("From “a solar panel” to a usable image","De « un panneau solaire » à une image utilisable"),
  slides:[
  {l:"icons",h:_("What a good image prompt says","Ce que dit une bonne requête d’image"),items:[
   {ic:"target",h:_("Subject and scene","Sujet et scène"),p:_("Who or what, where, doing what.","Qui ou quoi, où, en train de faire quoi.")},
   {ic:"eye",h:_("Style and light","Style et lumière"),p:_("Flat illustration, line drawing, soft morning light.","Illustration à plat, dessin au trait, lumière douce du matin.")},
   {ic:"doc",h:_("Composition and format","Composition et format"),p:_("Space for a title on the left, 1200 × 1500.","Espace pour un titre à gauche, 1200 × 1500.")}]},
  {l:"compare",h:_("Two prompts","Deux requêtes"),
   left:{h:_("Thin","Pauvre"),items:_(["“A solar panel, nice.”"],["« Un panneau solaire, joli. »"])},
   right:{h:_("Useful","Utile"),items:_(["“Flat navy-and-gold illustration of a rooftop solar array on a warehouse, morning light, empty sky on the left for a title, portrait.”"],["« Illustration à plat bleu marine et or d’un toit d’entrepôt couvert de panneaux, lumière du matin, ciel vide à gauche pour un titre, portrait. »"])}},
  {l:"dialog",scene:_("The spelling problem","Le problème d’orthographe"),lines:[
   say(P.LUCAS,"The generator wrote “SOLTNA SOLR” on the van.","Le générateur a écrit « SOLTNA SOLR » sur la camionnette."),
   you("Ask for no text in the image, and add the logo and words afterwards in the design tool.","Demande une image sans texte, et ajoute logo et mots ensuite dans l’outil de mise en page.")]},
  {l:"flow",h:_("Iterate in small changes","Itérer par petites modifications"),steps:[
   {h:_("Generate","Générer"),p:_("Four variants of one prompt.","Quatre variantes d’une requête.")},
   {h:_("Pick","Choisir"),p:_("The closest; note what is wrong.","La plus proche ; noter ce qui cloche.")},
   {h:_("Adjust","Ajuster"),p:_("Change one thing in the prompt.","Changer une seule chose.")},
   {h:_("Finish","Finaliser"),p:_("Text, logo and checks in the design tool.","Texte, logo et contrôles dans l’outil de mise en page.")}]}]},
 {k:"spot",q:_("Tap the prompt parts that will most likely cause problems.","Touchez les parties de requête qui poseront le plus probablement problème."),
  sents:_(["Flat illustration of a rooftop solar array.","Write “Soltana Solar – 25 years of guarantee” on the roof.","Soft morning light, navy and gold colours.","Show the real Ouarzazate plant exactly as it is.","Empty sky on the left for a title."],["Illustration à plat d’un toit couvert de panneaux.","Écrire « Soltana Solar – garantie 25 ans » sur le toit.","Lumière douce du matin, couleurs bleu marine et or.","Montrer la vraie centrale de Ouarzazate exactement telle qu’elle est.","Ciel vide à gauche pour un titre."]),a:[1,3],
  w:_("Generators often misspell text, and they cannot reproduce a real site faithfully. Add text afterwards; photograph real sites.","Les générateurs écrivent souvent mal le texte et ne reproduisent pas fidèlement un site réel. Ajoutez le texte ensuite ; photographiez les sites réels.")},
 {k:"mcq",q:_("The image is good except the sky is too dark. Next step?","L’image est bonne sauf le ciel trop sombre. Étape suivante ?"),
  o:_(["Change only the light in the prompt and regenerate","Write a completely new prompt from scratch","Accept it and darken the whole brochure","Add ten more style words to the prompt"],["Changer seulement la lumière dans la requête et régénérer","Écrire une toute nouvelle requête","L’accepter et assombrir toute la brochure","Ajouter dix mots de style à la requête"]),a:0,
  w:_("One change at a time shows what each word does and keeps what already works.","Une modification à la fois montre l’effet de chaque mot et garde ce qui marche déjà.")}
 ]},
{id:"aivm1l3",min:9,t:_("Brand consistency and editing","Cohérence de marque et retouche"),
 goals:_(["Keep a visual style across many AI images","Build a short style sheet for prompts","Edit generated images with care"],["Garder un style visuel sur de nombreuses images IA","Construire une courte fiche de style pour les requêtes","Retoucher les images générées avec soin"]),
 steps:[
 {k:"vis",v:"deck",h:_("Twelve posts, twelve styles","Douze posts, douze styles"),
  slides:[
  {l:"dialog",scene:_("The LinkedIn feed","Le fil LinkedIn"),lines:[
   say(P.INES,"Our last twelve posts look like twelve different companies.","Nos douze derniers posts ressemblent à douze entreprises différentes."),
   you("Each person writes their own prompt. We need one style sheet everyone pastes in.","Chacun écrit sa requête. Il nous faut une fiche de style que tout le monde colle.")]},
  {l:"icons",h:_("A prompt style sheet","Une fiche de style pour les requêtes"),items:[
   {ic:"eye",h:_("Style words","Mots de style"),p:_("“Flat engraved illustration, navy and gold, white panel.”","« Illustration gravée à plat, bleu marine et or, fond blanc. »")},
   {ic:"x",h:_("Exclusions","Exclusions"),p:_("“No text, no people’s faces, no logos.”","« Pas de texte, pas de visages, pas de logos. »")},
   {ic:"doc",h:_("References","Références"),p:_("Three approved images to show the tool.","Trois images validées à montrer à l’outil.")}]},
  {l:"compare",h:_("Careless or careful editing","Retouche négligée ou soignée"),
   left:{h:_("Careless","Négligée"),items:_(["Six fingers left in a hand","Panels that float off the roof"],["Six doigts restés sur une main","Des panneaux qui flottent hors du toit"])},
   right:{h:_("Careful","Soignée"),items:_(["Zoomed check of hands, edges, objects","Technical details checked by an engineer"],["Contrôle zoomé des mains, bords, objets","Détails techniques vérifiés par un ingénieur"])}},
  {l:"big",kick:_("Experts notice","Les experts remarquent"),big:_("Clients are engineers and facility managers. Panels mounted the wrong way or cables in the air ruin credibility faster than any font.","Les clients sont ingénieurs et responsables d’exploitation. Des panneaux montés à l’envers ou des câbles en l’air ruinent la crédibilité plus vite que toute police."),sub:_("Have a technical person glance at every image of equipment.","Faites jeter un œil technique à chaque image d’équipement.")}]},
 {k:"multi",q:_("What belongs in Soltana’s prompt style sheet?","Qu’est-ce qui a sa place dans la fiche de style de Soltana ?"),
  o:_(["Fixed style and colour words","Exclusions such as “no text”","Approved reference images","Each designer’s favourite colours"],["Des mots de style et de couleur fixes","Des exclusions comme « pas de texte »","Des images de référence validées","Les couleurs préférées de chacun"]),a:[0,1,2],
  w:_("Shared words, exclusions and references make images from different people look like one brand.","Mots communs, exclusions et références font que des images de personnes différentes ressemblent à une seule marque.")},
 {k:"mcq",q:_("Who should check an AI image of a solar installation?","Qui doit vérifier une image IA d’installation solaire ?"),
  o:_(["Someone technical, as well as the designer","Only the designer who made it","Only the person who wrote the prompt","Nobody: the generator knows solar panels"],["Une personne technique, en plus du graphiste","Seulement le graphiste qui l’a faite","Seulement l’auteur de la requête","Personne : le générateur connaît le solaire"]),a:0,
  w:_("Generators produce plausible-looking but technically wrong equipment. Clients will notice what a designer may not.","Les générateurs produisent du matériel plausible mais techniquement faux. Les clients verront ce qu’un graphiste peut manquer.")}
 ]},
{id:"aivm1l4",min:10,t:_("Charts and infographics","Graphiques et infographies"),
 goals:_(["Build charts from data, never from an image generator","Use AI for layout ideas, not for numbers","Check every figure against its source"],["Construire les graphiques à partir des données, jamais d’un générateur d’images","Utiliser l’IA pour la mise en page, pas pour les chiffres","Vérifier chaque chiffre à sa source"]),
 steps:[
 {k:"vis",v:"deck",h:_("The infographic with wrong bars","L’infographie aux barres fausses"),
  slides:[
  {l:"dialog",scene:_("A sharp-eyed client","Un client attentif"),lines:[
   say(P.JULIE,"A client says our infographic shows 2025 bigger than 2026, but the numbers say the opposite.","Un client dit que notre infographie montre 2025 plus grand que 2026, alors que les chiffres disent l’inverse."),
   say(P.LUCAS,"I asked the image generator for “a bar chart of our growth”. It drew bars that look nice.","J’ai demandé au générateur « un graphique de notre croissance ». Il a dessiné de jolies barres."),
   you("Image generators draw shapes, not data. Charts come from the numbers.","Les générateurs dessinent des formes, pas des données. Les graphiques viennent des chiffres.")]},
  {l:"bars",h:_("Megawatts installed, from the data","Mégawatts installés, d’après les données"),rows:[
   {lab:_("2024","2024"),val:_("38 MW","38 MW"),v:38},
   {lab:_("2025","2025"),val:_("52 MW","52 MW"),v:52},
   {lab:_("2026","2026"),val:_("71 MW","71 MW"),v:71}],
   note:_("Illustrative figures. Built from the table, so bar lengths match.","Chiffres d’illustration. Construit depuis le tableau : les longueurs concordent.")},
  {l:"flow",h:_("An honest infographic","Une infographie honnête"),steps:[
   {h:_("Data","Données"),p:_("Approved table with sources.","Tableau validé, avec sources.")},
   {h:_("Chart","Graphique"),p:_("Made by a chart tool or code from the table.","Fait par un outil ou du code depuis le tableau.")},
   {h:_("Design","Mise en page"),p:_("AI can suggest layout, icons, backgrounds.","L’IA peut suggérer mise en page, icônes, fonds.")},
   {h:_("Check","Contrôle"),p:_("Every figure against the table.","Chaque chiffre face au tableau.")}]},
  {l:"big",kick:_("Numbers are claims","Les chiffres sont des affirmations"),big:_("A wrong bar in an ESG infographic is a misstatement, whatever tool drew it. Charts in reports follow the same evidence rules as the text.","Une barre fausse dans une infographie ESG est une inexactitude, quel que soit l’outil. Les graphiques des rapports suivent les mêmes règles de preuve que le texte."),sub:_("Start the axis at zero for bars, and label the units.","Axe à zéro pour les barres, et unités indiquées.")}]},
 {k:"order",q:_("Put the infographic steps in order.","Remettez les étapes de l’infographie dans l’ordre."),
  items:_(["Approve the data table with its sources","Build the chart from the table with a chart tool","Use AI for layout ideas and decoration","Check every figure against the table"],["Valider le tableau de données et ses sources","Construire le graphique depuis le tableau","Utiliser l’IA pour la mise en page et la décoration","Vérifier chaque chiffre face au tableau"]),
  w:_("Data first, then the chart from the data, then design, then the check. The image generator never touches the numbers.","Les données d’abord, puis le graphique depuis les données, puis la mise en page, puis le contrôle. Le générateur d’images ne touche jamais aux chiffres.")},
 {k:"mcq",q:_("Where can an image generator help on an ESG infographic?","Où un générateur d’images peut-il aider sur une infographie ESG ?"),
  o:_(["Background, icons and layout ideas","Drawing the bars for each year","Choosing which figures to show","Estimating missing values"],["Fond, icônes et idées de mise en page","Dessiner les barres de chaque année","Choisir quels chiffres montrer","Estimer les valeurs manquantes"]),a:0,
  w:_("Decoration and layout are safe uses. Bars, choices of figures and estimates are claims that come from data and people.","Décoration et mise en page sont des usages sûrs. Barres, choix des chiffres et estimations sont des affirmations issues des données et des personnes.")}
 ]}
],
quiz:[
 {q:_("An AI image presented as “our site” when it is not is…","Une image IA présentée comme « notre site » alors qu’elle ne l’est pas, c’est…"),o:_(["A false claim","Normal marketing","A style choice","Fine if pretty"],["Une fausse affirmation","Du marketing normal","Un choix de style","Acceptable si c’est beau"]),a:0,w:_("Use a real photo.","Prenez une vraie photo.")},
 {q:_("Text such as a logo should be added…","Le texte comme un logo s’ajoute…"),o:_(["Afterwards, in the design tool", "Inside the image prompt itself", "Never: logos are not allowed", "By the client after delivery"],["Ensuite, dans l’outil de mise en page", "Directement dans la requête d’image", "Jamais : les logos sont interdits", "Par le client après livraison"]),a:0,w:_("Generators misspell.","Les générateurs écrivent mal.")},
 {q:_("Consistency across posts comes from…","La cohérence entre posts vient…"),o:_(["A shared prompt style sheet","Each person’s taste","Random variety","A new tool each week"],["D’une fiche de style commune","Du goût de chacun","D’une variété au hasard","D’un nouvel outil chaque semaine"]),a:0,w:_("Shared words and references.","Mots et références communs.")},
 {q:_("Bars in an ESG chart should come from…","Les barres d’un graphique ESG doivent venir…"),o:_(["The approved data table","An image generator","Memory","The designer’s eye"],["Du tableau de données validé","D’un générateur d’images","De la mémoire","De l’œil du graphiste"]),a:0,w:_("Numbers are claims.","Les chiffres sont des affirmations.")}
]};

M[1]={id:"aivm2",t:_("Avatars, voices and video","Avatars, voix et vidéo"),
lessons:[
{id:"aivm2l1",min:10,t:_("Avatar videos for training","Les vidéos d’avatar pour la formation"),
 goals:_(["Know where avatar videos work well","Write scripts for a presenter, not a page","Keep humans on camera where trust matters"],["Savoir où les vidéos d’avatar fonctionnent","Écrire pour un présentateur, pas pour une page","Garder des humains à l’écran là où la confiance compte"]),
 steps:[
 {k:"vis",v:"deck",h:_("Safety training in three languages","La formation sécurité en trois langues"),
  slides:[
  {l:"dialog",scene:_("A training backlog","Un retard de formation"),lines:[
   say(P.INES,"We need 14 short safety videos for installers, in Arabic, French and English.","Il nous faut 14 courtes vidéos sécurité pour les installateurs, en arabe, français et anglais."),
   you("An avatar presenter can deliver the same script in three languages. The ladder demonstration stays filmed with our real team.","Un présentateur avatar peut dire le même script en trois langues. La démonstration d’échelle reste filmée avec notre vraie équipe.")]},
  {l:"compare",neutral:true,h:_("Avatar or real people","Avatar ou vraies personnes"),
   left:{h:_("Avatar works","L’avatar convient"),items:_(["Explaining rules and concepts","Many languages, frequent updates","Internal training"],["Expliquer règles et notions","Plusieurs langues, mises à jour fréquentes","Formation interne"])},
   right:{h:_("Real people needed","Vraies personnes nécessaires"),items:_(["Showing a physical technique","The CEO’s message to staff","A client testimonial"],["Montrer un geste technique","Le message du directeur au personnel","Un témoignage client"])}},
  {l:"icons",h:_("Writing for an avatar","Écrire pour un avatar"),items:[
   {ic:"clock",h:_("Short","Court"),p:_("Two to three minutes per video.","Deux à trois minutes par vidéo.")},
   {ic:"mega",h:_("Spoken","Parlé"),p:_("Short sentences, read aloud before recording.","Phrases courtes, lues à voix haute avant.")},
   {ic:"check",h:_("Checked","Vérifié"),p:_("Safety lead approves each language version.","Le responsable sécurité valide chaque langue.")}]},
  {l:"big",kick:_("Translation is not the end","La traduction n’est pas la fin"),big:_("A native speaker on the team watches each language version. Mispronounced technical words or a wrong safety term can do real harm.","Un locuteur natif de l’équipe regarde chaque version. Un terme technique mal prononcé ou un mauvais terme de sécurité peut causer un vrai dommage."),sub:_("Label the video as AI-presented at the start.","Indiquez au début que la vidéo est présentée par une IA.")}]},
 {k:"sort",q:_("Avatar video, or real people on camera?","Vidéo d’avatar, ou vraies personnes à l’écran ?"),cats:_(["Avatar fits","Real people"],["L’avatar convient","Vraies personnes"]),
  items:[[_("Explaining the rules on working at height","Expliquer les règles du travail en hauteur"),0],[_("Demonstrating how to fit a harness","Montrer comment ajuster un harnais"),1],[_("The CEO’s new-year message to staff","Les vœux du directeur au personnel"),1],[_("A module on reading a site safety plan, in three languages","Un module sur la lecture d’un plan de prévention, en trois langues"),0],[_("A client explaining why they chose Soltana","Un client expliquant pourquoi il a choisi Soltana"),1]],
  w:_("Avatars handle explanations at scale. Physical techniques, leadership messages and testimonials depend on real people.","Les avatars gèrent les explications à grande échelle. Gestes techniques, messages de direction et témoignages exigent de vraies personnes.")},
 {k:"mcq",q:_("Who must approve the Arabic version of a safety video?","Qui doit valider la version arabe d’une vidéo sécurité ?"),
  o:_(["A native speaker and the safety lead","The avatar tool’s automatic check","Nobody, since the French version was approved","The designer who assembled the video"],["Un locuteur natif et le responsable sécurité","Le contrôle automatique de l’outil d’avatar","Personne, la version française étant validée","Le graphiste qui a monté la vidéo"]),a:0,
  w:_("Translation and voice can both go wrong. Safety content needs language and subject checks in every version.","Traduction et voix peuvent dérailler. Un contenu de sécurité exige un contrôle de langue et de fond dans chaque version.")}
 ]},
{id:"aivm2l2",min:10,t:_("Consent and likeness","Consentement et image des personnes"),
 goals:_(["Get written consent before creating anyone’s digital likeness","Set scope, duration and withdrawal","Never create a likeness of someone without permission"],["Obtenir un consentement écrit avant de créer le double numérique de quelqu’un","Fixer portée, durée et retrait","Ne jamais créer le double de quelqu’un sans permission"]),
 steps:[
 {k:"vis",v:"deck",h:_("An avatar of the CEO","Un avatar du directeur général"),
  slides:[
  {l:"dialog",scene:_("A tempting shortcut","Un raccourci tentant"),lines:[
   say(P.LUCAS,"From the CEO’s conference video, I could make an avatar of Omar for all our videos.","Avec la vidéo de conférence du DG, je pourrais faire un avatar d’Omar pour toutes nos vidéos."),
   say(P.AICHA,"Not without his written consent, saying what it may be used for and for how long.","Pas sans son consentement écrit, précisant les usages et la durée.")]},
  {l:"icons",h:_("What consent must cover","Ce que doit couvrir le consentement"),items:[
   {ic:"target",h:_("Scope","Portée"),p:_("Which videos, channels and audiences.","Quelles vidéos, quels canaux et publics.")},
   {ic:"clock",h:_("Duration","Durée"),p:_("Until when, and what happens after.","Jusqu’à quand, et ce qui se passe après.")},
   {ic:"x",h:_("Withdrawal","Retrait"),p:_("How to withdraw and what is then deleted.","Comment se retirer et ce qui est alors effacé.")}]},
  {l:"compare",h:_("Leaving the company","Quitter l’entreprise"),
   left:{h:_("Without a plan","Sans plan"),items:_(["Her avatar keeps presenting training after she leaves","Nobody knows where the voice model is stored"],["Son avatar continue de former après son départ","Personne ne sait où est le modèle de voix"])},
   right:{h:_("With a plan","Avec un plan"),items:_(["Videos replaced within a set period","Likeness and voice data deleted at the vendor"],["Vidéos remplacées dans un délai fixé","Image et voix supprimées chez le fournisseur"])}},
  {l:"big",kick:_("Likeness is personal data","L’image est une donnée personnelle"),big:_("A face and a voice identify a person. Data protection law applies (GDPR, Law 09-08, Law 25), and in many places so do image rights.","Un visage et une voix identifient une personne. Le droit des données s’applique (RGPD, loi 09-08, Loi 25), et souvent le droit à l’image."),sub:_("Never create a likeness of a client, competitor or public figure.","Ne créez jamais le double d’un client, d’un concurrent ou d’une personnalité.")}]},
 {k:"multi",q:_("What must Omar’s consent specify?","Que doit préciser le consentement d’Omar ?"),
  o:_(["Which videos and channels may use the avatar","How long it may be used","How he can withdraw and what is deleted","Which camera filmed the original video"],["Quelles vidéos et canaux peuvent utiliser l’avatar","Combien de temps il peut servir","Comment se retirer et ce qui est effacé","Quelle caméra a filmé la vidéo d’origine"]),a:[0,1,2],
  w:_("Scope, duration and withdrawal make consent meaningful and manageable.","Portée, durée et retrait rendent le consentement réel et gérable.")},
 {k:"mcq",q:_("A trainer whose avatar presents 30 videos leaves Soltana. What happens?","Une formatrice dont l’avatar présente 30 vidéos quitte Soltana. Que se passe-t-il ?"),
  o:_(["Apply the consent terms: replace videos, delete her data","Keep using her avatar: the videos were paid for","Keep her avatar but change its name in the credits","Ask the vendor to decide what to do"],["Appliquer le consentement : remplacer les vidéos, effacer ses données","Garder son avatar : les vidéos ont été payées","Garder l’avatar mais changer son nom au générique","Laisser le fournisseur décider"]),a:0,
  w:_("Her likeness remains hers. The consent agreed in advance says how long use continues and what is deleted.","Son image lui appartient. Le consentement convenu à l’avance dit combien de temps l’usage continue et ce qui est effacé.")}
 ]},
{id:"aivm2l3",min:9,t:_("Voice cloning and fraud","Clonage de voix et fraude"),
 goals:_(["Recognise the fraud risk of cloned voices","Protect staff voices and videos","Set verification rules for payment requests"],["Reconnaître le risque de fraude par voix clonée","Protéger voix et vidéos du personnel","Fixer des règles de vérification des demandes de paiement"]),
 steps:[
 {k:"vis",v:"deck",h:_("“It sounded exactly like Omar”","« C’était exactement la voix d’Omar »"),
  slides:[
  {l:"dialog",scene:_("A Friday call","Un appel du vendredi"),lines:[
   say(P.JULIE,"The accounts team got a voice message from “Omar” asking for an urgent transfer to a new supplier.","La comptabilité a reçu un message vocal d’« Omar » demandant un virement urgent à un nouveau fournisseur."),
   say(P.AICHA,"Omar was on a plane. His voice is all over our webinars.","Omar était dans l’avion. Sa voix est partout dans nos webinaires.")]},
  {l:"icons",h:_("Warning signs","Signaux d’alerte"),items:[
   {ic:"clock",h:_("Urgency","Urgence"),p:_("“Today, before the bank closes.”","« Aujourd’hui, avant la fermeture de la banque. »")},
   {ic:"x",h:_("Secrecy","Secret"),p:_("“Don’t tell anyone yet.”","« N’en parlez à personne pour l’instant. »")},
   {ic:"coin",h:_("New account","Nouveau compte"),p:_("Bank details never used before.","Des coordonnées jamais utilisées.")}]},
  {l:"flow",h:_("A rule that stops the fraud","Une règle qui arrête la fraude"),steps:[
   {h:_("Request","Demande"),p:_("By voice, video or email.","Par voix, vidéo ou courriel.")},
   {h:_("Call back","Rappeler"),p:_("On a known number, not the one given.","Sur un numéro connu, pas celui donné.")},
   {h:_("Second approver","Second valideur"),p:_("For new bank details, always.","Pour toute nouvelle coordonnée, toujours.")},
   {h:_("Pay","Payer"),p:_("Only after both checks.","Seulement après les deux contrôles.")}]},
  {l:"big",kick:_("A voice is no longer proof","Une voix n’est plus une preuve"),big:_("A few minutes of public audio can be enough to clone a voice. Payment rules must not rely on recognising someone’s voice or face.","Quelques minutes d’audio public peuvent suffire à cloner une voix. Les règles de paiement ne doivent pas reposer sur la reconnaissance d’une voix ou d’un visage."),sub:_("Train finance and assistants first: they are the targets.","Formez d’abord la finance et les assistants : ce sont les cibles.")}]},
 {k:"order",q:_("Put the payment checks in order.","Remettez les contrôles de paiement dans l’ordre."),
  items:_(["Receive the request, by any channel","Call back on a number already on file","Get a second approver for new bank details","Pay only after both checks pass"],["Recevoir la demande, par tout canal","Rappeler sur un numéro déjà connu","Obtenir un second valideur pour de nouvelles coordonnées","Payer seulement après les deux contrôles"]),
  w:_("The callback and the second approver do not depend on how convincing the voice was.","Le rappel et le second valideur ne dépendent pas de la crédibilité de la voix.")},
 {k:"mcq",q:_("The voice message sounds exactly like Omar. The accountant should…","Le message ressemble exactement à la voix d’Omar. Le comptable doit…"),
  o:_(["Call Omar back on his known number before anything","Pay, since the voice is clearly Omar’s","Reply to the message to confirm the details","Wait until Monday and then pay"],["Rappeler Omar sur son numéro connu avant tout","Payer, la voix est clairement celle d’Omar","Répondre au message pour confirmer","Attendre lundi puis payer"]),a:0,
  w:_("Replying goes back to the fraudster. Only a callback on a number already on file, plus a second approver, protects the company.","Répondre revient au fraudeur. Seul un rappel sur un numéro connu, plus un second valideur, protège l’entreprise.")}
 ]}
],
quiz:[
 {q:_("Demonstrating a harness fitting is best done with…","Montrer l’ajustement d’un harnais se fait au mieux avec…"),o:_(["Real people filmed","An avatar","A generated image","A slide only"],["De vraies personnes filmées","Un avatar","Une image générée","Une seule diapositive"]),a:0,w:_("Physical technique.","Geste technique.")},
 {q:_("Creating a staff member’s avatar requires…","Créer l’avatar d’un salarié exige…"),o:_(["Written consent: scope, duration, withdrawal", "Only a good-quality video of the person", "The approval of the person’s manager", "Nothing, if the person is an employee"],["Accord écrit : portée, durée, retrait", "Seulement une bonne vidéo de la personne", "L’accord du manager de la personne", "Rien, si la personne est salariée"]),a:0,w:_("Likeness is personal data.","L’image est une donnée personnelle.")},
 {q:_("A voice message asks for an urgent transfer. You…","Un message vocal demande un virement urgent. Vous…"),o:_(["Call back on a known number","Pay if the voice matches","Reply to the message","Pay half"],["Rappelez sur un numéro connu","Payez si la voix correspond","Répondez au message","Payez la moitié"]),a:0,w:_("A voice is no longer proof.","Une voix n’est plus une preuve.")},
 {q:_("Each language version of a safety video needs…","Chaque version linguistique d’une vidéo sécurité exige…"),o:_(["A native speaker’s and the safety lead’s check", "No check once the French version is approved", "Only the avatar tool’s automatic check", "A different avatar for each language"],["Le contrôle d’un natif et du responsable sécurité", "Aucun contrôle une fois le français validé", "Seulement le contrôle automatique de l’outil", "Un avatar différent pour chaque langue"]),a:0,w:_("Errors can harm.","Les erreurs peuvent nuire.")}
]};
})();
