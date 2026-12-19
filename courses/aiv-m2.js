/* AI Visual Content (aiv), modules 3 and 4. Dec 2026. Sources: see courses/aiv.js. */
(function(){
const _=(en,fr)=>({en,fr});
const P=window.AIV_P;
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=window.AIV_M=window.AIV_M||[];

M[2]={id:"aivm3",t:_("Honest and lawful","Honnête et conforme"),
lessons:[
{id:"aivm3l1",min:10,t:_("Labelling AI-made content","Signaler les contenus faits par IA"),
 goals:_(["Know the EU disclosure duty for deepfakes","Decide when a label is needed","Use content credentials where tools support them"],["Connaître l’obligation européenne de signaler les hypertrucages","Décider quand une mention est nécessaire","Utiliser les identifiants de contenu quand les outils le permettent"]),
 steps:[
 {k:"vis",v:"deck",h:_("“Made with AI” or not?","« Fait avec l’IA » ou non ?"),
  slides:[
  {l:"big",kick:_("EU AI Act, Article 50","AI Act, article 50"),big:_("Since 2 August 2026, those who publish realistic AI-made images, audio or video of people, places or events that could pass as real must disclose that they are artificial.","Depuis le 2 août 2026, ceux qui publient des images, sons ou vidéos IA réalistes de personnes, lieux ou événements pouvant passer pour vrais doivent indiquer qu’ils sont artificiels."),sub:_("Clearly artistic or fictional works need only a light, non-intrusive mention.","Les œuvres manifestement artistiques ou fictives demandent une mention légère.")},
  {l:"dialog",scene:_("The installer video","La vidéo de l’installateur"),lines:[
   say(P.INES,"Our ad shows a realistic installer, “Youssef”, talking about our panels. He is fully AI-made.","Notre pub montre un installateur réaliste, « Youssef », qui parle de nos panneaux. Il est entièrement fait par IA."),
   you("Viewers will take him for a real employee. It needs a clear “AI-generated presenter” label, and he must not claim personal experience.","Les spectateurs le prendront pour un vrai salarié. Il faut une mention claire « présentateur généré par IA », et il ne doit pas revendiquer d’expérience vécue.")]},
  {l:"icons",h:_("Ways to disclose","Façons de signaler"),items:[
   {ic:"tag",h:_("Visible label","Mention visible"),p:_("On the image or at the start of the video.","Sur l’image ou au début de la vidéo.")},
   {ic:"doc",h:_("Caption","Légende"),p:_("“Illustration created with AI.”","« Illustration créée avec l’IA. »")},
   {ic:"check",h:_("Content credentials","Identifiants de contenu"),p:_("Embedded provenance data (C2PA), when tools add it.","Données de provenance intégrées (C2PA), si l’outil les ajoute.")}]},
  {l:"compare",h:_("Label needed or not","Mention nécessaire ou non"),
   left:{h:_("Label it","Signaler"),items:_(["Realistic AI person in an ad","Generated photo of a “client site”","Cloned voice reading a message"],["Personne IA réaliste dans une pub","Photo générée d’un « site client »","Voix clonée lisant un message"])},
   right:{h:_("Light or no label","Mention légère ou aucune"),items:_(["Abstract background","Obvious cartoon icons","Photo only retouched for colour"],["Fond abstrait","Icônes manifestement dessinées","Photo seulement retouchée en couleur"])}}]},
 {k:"sort",q:_("Does it need a clear AI label?","Faut-il une mention IA claire ?"),cats:_(["Clear label","Light or none"],["Mention claire","Légère ou aucune"]),
  items:[[_("A realistic AI “installer” speaking in an ad","Un « installateur » IA réaliste qui parle dans une pub"),0],[_("An abstract gradient behind a title","Un dégradé abstrait derrière un titre"),1],[_("A realistic generated photo of a rooftop, shown as a client project","Une photo générée réaliste d’un toit, présentée comme projet client"),0],[_("Obvious line-drawn icons","Des icônes manifestement dessinées au trait"),1],[_("A cloned voice of the CEO reading the newsletter","La voix clonée du DG lisant la lettre"),0]],
  w:_("Realistic people, places, events and voices that could pass as real need a clear label. Obvious drawings and abstract backgrounds do not deceive anyone.","Personnes, lieux, événements et voix réalistes pouvant passer pour vrais exigent une mention claire. Dessins évidents et fonds abstraits ne trompent personne.")},
 {k:"mcq",q:_("What else is wrong with the AI “installer Youssef”?","Quel autre problème pose l’« installateur Youssef » généré ?"),
  o:_(["He presents personal experience that no one had","His voice is too calm for an advert","Avatars cannot speak Arabic and French","He wears the wrong colour of helmet"],["Il raconte une expérience que personne n’a vécue","Sa voix est trop calme pour une publicité","Les avatars ne parlent pas arabe et français","Il porte un casque de la mauvaise couleur"]),a:0,
  w:_("A fictional person giving a first-hand account works like a fake testimonial. Labelling helps, but invented experience remains misleading.","Une personne fictive qui témoigne fonctionne comme un faux témoignage. La mention aide, mais l’expérience inventée reste trompeuse.")}
 ]},
{id:"aivm3l2",min:10,t:_("Rights in and rights out","Les droits en entrée et en sortie"),
 goals:_(["Avoid using others’ works, brands and faces in prompts","Know that purely AI-made outputs may not be protected","Read a tool’s licence for commercial use"],["Éviter d’utiliser œuvres, marques et visages d’autrui dans les requêtes","Savoir que les productions purement IA peuvent ne pas être protégées","Lire la licence d’un outil pour l’usage commercial"]),
 steps:[
 {k:"vis",v:"deck",h:_("“In the style of…”","« Dans le style de… »"),
  slides:[
  {l:"icons",h:_("What not to feed in","Ce qu’il ne faut pas fournir"),items:[
   {ic:"x",h:_("Others’ artworks and photos","Œuvres et photos d’autrui"),p:_("Uploading a competitor’s brochure to copy it.","Charger la brochure d’un concurrent pour la copier.")},
   {ic:"tag",h:_("Brands and characters","Marques et personnages"),p:_("Logos, products or mascots you do not own.","Logos, produits ou mascottes qui ne sont pas à vous.")},
   {ic:"eye",h:_("Real people","Personnes réelles"),p:_("Faces of clients, staff or celebrities without consent.","Visages de clients, salariés ou célébrités sans accord.")}]},
  {l:"dialog",scene:_("Who owns the images?","À qui sont les images ?"),lines:[
   say(P.OMAR,"Do we own the images we generate? Can a competitor reuse them?","Les images générées sont-elles à nous ? Un concurrent peut-il les reprendre ?"),
   say(P.AICHA,"Purely AI-generated images may not be protected by copyright. The US Copyright Office says prompts alone are not enough.","Les images purement générées peuvent ne pas être protégées. Le Copyright Office américain dit que les requêtes seules ne suffisent pas."),
   you("So our signature visuals keep real human design work: layout, drawing, edits.","Donc nos visuels phares gardent un vrai travail de création humain : mise en page, dessin, retouches.")]},
  {l:"compare",neutral:true,h:_("Protection of the result","Protection du résultat"),
   left:{h:_("Weaker","Plus faible"),items:_(["Image straight from one prompt","Little human choice in the result"],["Image directement issue d’une requête","Peu de choix humains dans le résultat"])},
   right:{h:_("Stronger","Plus forte"),items:_(["Human selection, arrangement and edits","AI parts inside a larger human-made work"],["Sélection, agencement et retouches humains","Parties IA dans une œuvre humaine plus large"])}},
  {l:"big",kick:_("Read the licence","Lire la licence"),big:_("Tools differ: some allow commercial use only on paid plans, some keep rights to reuse your uploads. Check before a campaign, not after.","Les outils diffèrent : certains n’autorisent l’usage commercial qu’en offre payante, d’autres se réservent vos fichiers chargés. Vérifiez avant une campagne, pas après."),sub:_("Not legal advice: ask counsel for high-stakes uses.","Pas un conseil juridique : consultez un juriste pour les usages sensibles.")}]},
 {k:"spot",q:_("Tap the prompts that create a rights problem.","Touchez les requêtes qui posent un problème de droits."),
  sents:_(["Flat navy-and-gold illustration of a rooftop solar array.","Recreate this competitor brochure cover with our name instead.","Our installers in front of a famous footballer’s house, with him waving.","Abstract sunrise background, no text.","A van in the colours of a well-known energy brand."],["Illustration à plat bleu marine et or d’un toit solaire.","Refais la couverture de cette brochure concurrente avec notre nom.","Nos installateurs devant la maison d’un footballeur célèbre, qui fait signe.","Fond abstrait de lever de soleil, sans texte.","Une camionnette aux couleurs d’une marque d’énergie connue."]),a:[1,2,4],
  w:_("Copying a competitor’s design, using a real person’s likeness and borrowing another brand’s identity all raise rights issues. Original generic scenes do not.","Copier un concurrent, utiliser l’image d’une personne réelle et emprunter l’identité d’une marque posent des problèmes de droits. Des scènes génériques originales, non.")},
 {k:"mcq",q:_("How can Soltana strengthen its claim to a signature visual?","Comment Soltana peut-elle renforcer ses droits sur un visuel phare ?"),
  o:_(["Add real human design work: selection, layout, edits","Write a longer and more detailed prompt","Generate it with the most expensive tool","Add a copyright symbol to the raw output"],["Y ajouter un vrai travail humain : sélection, mise en page, retouches","Écrire une requête plus longue et détaillée","Le générer avec l’outil le plus cher","Ajouter un symbole de copyright au résultat brut"]),a:0,
  w:_("Human creative choices in the final work are what copyright protects. Prompts alone, price or a symbol do not create authorship.","Ce sont les choix créatifs humains dans l’œuvre finale que protège le droit d’auteur. Requêtes seules, prix ou symbole ne créent pas d’auteur.")}
 ]},
{id:"aivm3l3",min:9,t:_("Green imagery and greenwashing","Images vertes et écoblanchiment"),
 goals:_(["Recognise images that make environmental claims","Match visuals to verified facts","Apply the 2026 EU claims rules to pictures too"],["Reconnaître les images qui font des allégations environnementales","Accorder les visuels aux faits vérifiés","Appliquer aussi aux images les règles européennes de 2026"]),
 steps:[
 {k:"vis",v:"deck",h:_("Leaves, rainbows and a coal plant","Des feuilles, des arcs-en-ciel et une centrale à charbon"),
  slides:[
  {l:"dialog",scene:_("The campaign visual","Le visuel de campagne"),lines:[
   say(P.LUCAS,"The generator added a forest, birds and a rainbow around the panels. Very green.","Le générateur a ajouté une forêt, des oiseaux et un arc-en-ciel autour des panneaux. Très vert."),
   you("The headline says “zero-impact energy”. With that picture, the whole ad promises something we cannot prove.","Le titre dit « énergie zéro impact ». Avec cette image, toute la pub promet ce que nous ne pouvons prouver.")]},
  {l:"big",kick:_("Pictures are claims too","Les images sont aussi des allégations"),big:_("Consumer law judges the overall impression of an ad: words, images and colours together. Under the EU rules applying since 27 September 2026, generic environmental claims are banned towards consumers.","Le droit de la consommation juge l’impression d’ensemble d’une publicité : mots, images et couleurs ensemble. Selon les règles européennes applicables depuis le 27 septembre 2026, les allégations environnementales génériques sont interdites envers les consommateurs."),sub:_("A lush forest around a product can say “harmless to nature” without a word.","Une forêt luxuriante autour d’un produit peut dire « sans danger pour la nature » sans un mot.")},
  {l:"compare",h:_("Misleading or fair visual","Visuel trompeur ou loyal"),
   left:{h:_("Misleading","Trompeur"),items:_(["Untouched nature around an industrial site","“Zero impact” with a rainbow"],["Nature intacte autour d’un site industriel","« Zéro impact » avec un arc-en-ciel"])},
   right:{h:_("Fair","Loyal"),items:_(["The real site, as it is","“Each MW avoids about X t CO₂ a year (method in report)”"],["Le vrai site, tel qu’il est","« Chaque MW évite environ X t de CO₂ par an (méthode dans le rapport) »"])}},
  {l:"icons",h:_("Checks before publishing","Contrôles avant publication"),items:[
   {ic:"leaf",h:_("What does the picture imply?","Que suggère l’image ?"),p:_("Write it in one sentence.","L’écrire en une phrase.")},
   {ic:"search",h:_("Can we prove it?","Peut-on le prouver ?"),p:_("Is there evidence for that sentence?","Existe-t-il une preuve ?")},
   {ic:"scale",h:_("Who reviews?","Qui relit ?"),p:_("Sustainability and legal, for campaigns.","Durabilité et juridique, pour les campagnes.")}]}]},
 {k:"mcq",q:_("Which visual fits a fair claim about Soltana’s panels?","Quel visuel convient à une allégation loyale sur les panneaux de Soltana ?"),
  o:_(["A real photo of an installation with a sourced CO₂ figure","Panels in a pristine forest with a “zero impact” line","A rainbow over panels and the word “eco”","Birds and leaves framing the product with no figures"],["Une vraie photo d’installation avec un chiffre de CO₂ sourcé","Des panneaux dans une forêt intacte, « zéro impact »","Un arc-en-ciel sur des panneaux et le mot « éco »","Oiseaux et feuilles autour du produit, sans chiffre"]),a:0,
  w:_("A real image with a specific, sourced figure supports a verifiable claim. Idyllic nature and generic words imply benefits that cannot be shown.","Une vraie image avec un chiffre précis et sourcé soutient une allégation vérifiable. Nature idyllique et mots génériques suggèrent des bénéfices indémontrables.")},
 {k:"multi",q:_("What should be checked before a campaign visual goes out?","Que vérifier avant de diffuser un visuel de campagne ?"),
  o:_(["What the image implies, written in one sentence","Evidence for that implied claim","Review by sustainability and legal","How many likes similar posts received"],["Ce que l’image suggère, en une phrase","La preuve de cette allégation implicite","La relecture par durabilité et juridique","Combien de mentions j’aime ont eu des posts similaires"]),a:[0,1,2],
  w:_("Name the implied claim, check the evidence, and have the right people review. Engagement figures say nothing about whether a claim holds.","Nommer l’allégation implicite, vérifier la preuve, faire relire par les bonnes personnes. Les statistiques d’engagement ne disent rien de la solidité d’une allégation.")}
 ]}
],
quiz:[
 {q:_("Since 2 August 2026 in the EU, realistic AI images of people that could pass as real must be…","Depuis le 2 août 2026 dans l’UE, les images IA réalistes de personnes pouvant passer pour vraies doivent être…"),o:_(["Disclosed as artificial","Deleted after a year","Approved by a regulator","Printed only"],["Signalées comme artificielles","Supprimées au bout d’un an","Approuvées par un régulateur","Seulement imprimées"]),a:0,w:_("Article 50.","Article 50.")},
 {q:_("Purely prompt-generated images may…","Les images issues d’une simple requête peuvent…"),o:_(["Not be protected by copyright","Belong to the tool’s users worldwide","Always be protected","Belong to the regulator"],["Ne pas être protégées par le droit d’auteur","Appartenir à tous les utilisateurs","Être toujours protégées","Appartenir au régulateur"]),a:0,w:_("Prompts alone are not authorship.","Les requêtes seules ne font pas un auteur.")},
 {q:_("A lush forest around an industrial product can be…","Une forêt luxuriante autour d’un produit industriel peut être…"),o:_(["An implied environmental claim","Purely decorative in law","Always allowed","Required by the EU"],["Une allégation environnementale implicite","Purement décorative au sens du droit","Toujours permise dans la publicité","Exigée par les règles de l’UE"]),a:0,w:_("Overall impression counts.","L’impression d’ensemble compte.")},
 {q:_("Before using a tool for a campaign, check…","Avant d’utiliser un outil pour une campagne, vérifiez…"),o:_(["Its licence for commercial use", "The colour of its logo", "Its number of users", "Nothing, if it is popular"],["Sa licence d’usage commercial", "La couleur de son logo", "Son nombre d’utilisateurs", "Rien, s’il est populaire"]),a:0,w:_("Terms differ.","Les conditions diffèrent.")}
]};

M[3]={id:"aivm4",t:_("A production workflow","Un circuit de production"),
lessons:[
{id:"aivm4l1",min:9,t:_("From brief to published asset","Du brief au visuel publié"),
 goals:_(["Run visuals through a short, repeatable workflow","Keep an approved asset library","Record how each asset was made"],["Faire passer les visuels par un circuit court et répétable","Tenir une bibliothèque de visuels validés","Noter comment chaque visuel a été fait"]),
 steps:[
 {k:"vis",v:"deck",h:_("Forty visuals a month","Quarante visuels par mois"),
  slides:[
  {l:"flow",h:_("The Soltana visual workflow","Le circuit visuel de Soltana"),steps:[
   {h:_("Brief","Brief"),p:_("Message, audience, claim, format.","Message, public, allégation, format.")},
   {h:_("Make","Produire"),p:_("Style sheet prompts; human edits.","Requêtes de la fiche ; retouches humaines.")},
   {h:_("Check","Contrôler"),p:_("Facts, technical details, rights, label.","Faits, détails techniques, droits, mention.")},
   {h:_("Publish and file","Publier et classer"),p:_("Into the library with its record.","Dans la bibliothèque avec sa fiche.")}]},
  {l:"icons",h:_("Each asset’s record","La fiche de chaque visuel"),items:[
   {ic:"doc",h:_("How it was made","Comment il a été fait"),p:_("Tool, prompt, human edits, date.","Outil, requête, retouches, date.")},
   {ic:"check",h:_("Who approved","Qui a validé"),p:_("Names and what each checked.","Noms et ce que chacun a vérifié.")},
   {ic:"tag",h:_("Use limits","Limites d’usage"),p:_("Channels, label, consent expiry.","Canaux, mention, fin de consentement.")}]},
  {l:"dialog",scene:_("A question from a journalist","Une question de journaliste"),lines:[
   say(P.INES,"A journalist asks whether the photo in our annual report is real.","Une journaliste demande si la photo du rapport annuel est réelle."),
   you("The record shows: real photo, Ouarzazate, March 2026, colour-corrected only. We can answer in a minute.","La fiche le montre : vraie photo, Ouarzazate, mars 2026, couleur seulement corrigée. On répond en une minute.")]},
  {l:"big",kick:_("Reuse beats regenerate","Réutiliser plutôt que régénérer"),big:_("Approved visuals in a library save time and keep the brand consistent. Regenerating each time means re-checking each time.","Des visuels validés en bibliothèque font gagner du temps et gardent la marque cohérente. Régénérer à chaque fois, c’est tout revérifier à chaque fois."),sub:_("Remove assets when consent ends or facts change.","Retirez les visuels quand un consentement expire ou que les faits changent.")}]},
 {k:"order",q:_("Put the visual workflow in order.","Remettez le circuit visuel dans l’ordre."),
  items:_(["Write the brief: message, audience, claim, format","Generate with the style sheet and edit by hand","Check facts, technical details, rights and label","Publish and file it with its record"],["Rédiger le brief : message, public, allégation, format","Générer avec la fiche de style et retoucher","Vérifier faits, détails techniques, droits et mention","Publier et classer avec sa fiche"]),
  w:_("A clear brief prevents most problems; checks catch the rest; the record answers questions later.","Un brief clair évite la plupart des problèmes ; les contrôles attrapent le reste ; la fiche répond aux questions plus tard.")},
 {k:"multi",q:_("What should each asset’s record contain?","Que doit contenir la fiche de chaque visuel ?"),
  o:_(["Tool, prompt and human edits","Who approved it and what they checked","Use limits such as consent expiry","The designer’s home address"],["Outil, requête et retouches humaines","Qui l’a validé et ce qui a été vérifié","Les limites d’usage comme la fin du consentement","L’adresse personnelle du graphiste"]),a:[0,1,2],
  w:_("How it was made, who approved it and where it may be used are what auditors, journalists and lawyers ask for.","Comment il a été fait, qui l’a validé et où il peut servir : c’est ce que demandent auditeurs, journalistes et juristes.")}
 ]},
{id:"aivm4l2",min:9,t:_("Choosing tools and measuring results","Choisir les outils et mesurer les résultats"),
 goals:_(["Compare tools on licence, data use and quality","Count real costs, review time included","Keep a short list of approved tools"],["Comparer les outils : licence, usage des données, qualité","Compter les coûts réels, relecture comprise","Tenir une courte liste d’outils validés"]),
 steps:[
 {k:"vis",v:"deck",h:_("Six tools, one budget","Six outils, un budget"),
  slides:[
  {l:"icons",h:_("Questions for any visual AI tool","Questions à tout outil visuel d’IA"),items:[
   {ic:"doc",h:_("Licence","Licence"),p:_("Commercial use allowed on our plan?","Usage commercial permis sur notre offre ?")},
   {ic:"eye",h:_("Our uploads","Nos fichiers"),p:_("Used to train their models? Kept how long?","Servent-ils à entraîner leurs modèles ? Gardés combien de temps ?")},
   {ic:"tag",h:_("Provenance","Provenance"),p:_("Does it add content credentials?","Ajoute-t-il des identifiants de contenu ?")}]},
  {l:"bars",h:_("Real time per published visual","Temps réel par visuel publié"),rows:[
   {lab:_("Stock photo search and edit","Recherche et retouche photo de banque"),val:_("50 min","50 min"),v:50},
   {lab:_("AI image, generation and edits","Image IA, génération et retouches"),val:_("25 min","25 min"),v:25},
   {lab:_("AI image, checks and record","Image IA, contrôles et fiche"),val:_("15 min","15 min"),v:15}],
   note:_("Illustrative. Checks are part of the cost, not an extra.","Illustratif. Les contrôles font partie du coût, ce n’est pas un supplément.")},
  {l:"dialog",scene:_("Tool sprawl","La multiplication des outils"),lines:[
   say(P.OMAR,"The team pays for six different image and video tools.","L’équipe paie six outils différents d’image et de vidéo."),
   you("Two approved tools, checked for licence and data use, cover our needs. Fewer tools, one style sheet, one record format.","Deux outils validés, vérifiés pour la licence et les données, couvrent nos besoins. Moins d’outils, une fiche de style, un format de fiche.")]},
  {l:"big",kick:_("Measure what matters","Mesurer ce qui compte"),big:_("Time per published visual, error rate found in checks, and any complaints or corrections after publication. Speed without accuracy is not a gain.","Temps par visuel publié, erreurs trouvées aux contrôles, plaintes ou corrections après publication. La vitesse sans exactitude n’est pas un gain."),sub:_("Review the approved list every six months: tools and terms change fast.","Revoyez la liste tous les six mois : outils et conditions changent vite.")}]},
 {k:"num",q:_("A stock-photo visual takes 50 minutes. An AI visual takes 25 minutes to make plus 15 minutes of checks. Minutes saved per visual?","Un visuel de banque d’images prend 50 minutes. Un visuel IA prend 25 minutes plus 15 minutes de contrôles. Minutes gagnées par visuel ?"),a:10,tol:0.1,unit:_("minutes","minutes"),
  h:_("50 − (25 + 15).","50 − (25 + 15).")
  ,w:_("10 minutes per visual once checks are counted, less than the 25 a quick comparison suggests. Still a gain, honestly measured.","10 minutes par visuel une fois les contrôles comptés, moins que les 25 d’une comparaison rapide. Un gain quand même, mesuré honnêtement.")},
 {k:"mcq",q:_("A tool’s terms say uploads may be used to improve its models. For client site photos, you…","Les conditions d’un outil disent que les fichiers chargés peuvent améliorer ses modèles. Pour des photos de sites clients, vous…"),
  o:_(["Choose a tool or plan that excludes training on uploads","Upload them anyway, since the tool is popular","Blur the client’s logo and then upload them","Ask the client after the campaign is live"],["Choisissez un outil ou une offre excluant l’entraînement","Les chargez quand même, l’outil est populaire","Floutez le logo du client puis chargez","Demandez au client après le lancement"]),a:0,
  w:_("Client images are confidential material. Use tools whose terms keep them out of training, or do not upload them.","Les images clients sont confidentielles. Utilisez des outils qui les excluent de l’entraînement, ou ne les chargez pas.")}
 ]}
],
quiz:[
 {q:_("A visual’s record should show…","La fiche d’un visuel doit montrer…"),o:_(["How it was made and who approved it", "Only the file name and its size", "Only the date it was published", "Nothing once it is online"],["Comment il a été fait et qui l’a validé", "Seulement le nom et le poids du fichier", "Seulement sa date de publication", "Rien une fois en ligne"]),a:0,w:_("Answer questions fast.","Répondre vite aux questions.")},
 {q:_("Reusing approved visuals…","Réutiliser des visuels validés…"),o:_(["Saves checks and keeps the brand consistent","Is always forbidden","Weakens the brand","Requires new consent each time"],["Évite de revérifier et garde la marque cohérente","Est toujours interdit","Affaiblit la marque","Exige un nouveau consentement à chaque fois"]),a:0,w:_("Reuse beats regenerate.","Réutiliser plutôt que régénérer.")},
 {q:_("Time saved should include…","Le temps gagné doit inclure…"),o:_(["The time spent on checks","Only generation time","The vendor’s estimate","Nothing else"],["Le temps passé aux contrôles","Seulement la génération","L’estimation du fournisseur","Rien d’autre"]),a:0,w:_("Checks are part of the cost.","Les contrôles font partie du coût.")},
 {q:_("Client photos should go only into tools that…","Les photos clients ne vont que dans des outils qui…"),o:_(["Exclude uploads from training","Are the cheapest","Are the most popular","Have the best logo"],["Excluent les fichiers de l’entraînement","Sont les moins chers du marché","Sont les plus populaires en ligne","Ont le plus beau logo du secteur"]),a:0,w:_("Confidential material.","Matériel confidentiel.")}
]};
})();
