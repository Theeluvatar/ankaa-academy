/* Greenwashing: visual teaching for modules 3, 4 and 5 (replaces the text cards) */
(function(){
const _=(en,fr)=>({en,fr});
const V = {
gw31:[
 [{k:"vis",v:"deck",h:_("Five questions before anything is published","Cinq questions avant toute publication"),
   intro:_("Regulators in the EU, the UK and Canada apply versions of the same tests. If a claim survives these five, it will usually survive a complaint.","Les régulateurs de l’UE, du Royaume-Uni et du Canada appliquent des variantes des mêmes tests. Une allégation qui passe ces cinq questions résiste en général à une plainte."),
   c:_("Brisa’s marketing team wants to print “Eco bottle” on the new Brisa Nature range.","L’équipe marketing de Brisa veut imprimer « Bouteille éco » sur la nouvelle gamme Brisa Nature."),
   slides:[
   {l:"icons",h:_("The claim test","Le test de l’allégation"),items:[
     {ic:"target",h:_("Specific","Précise"),p:_("What exactly is better, and by how much?","Qu’est-ce qui est mieux, exactement, et de combien ?")},
     {ic:"check",h:_("True today","Vraie aujourd’hui"),p:_("Accurate now, not planned for next year.","Exacte maintenant, pas prévue pour l’an prochain.")},
     {ic:"doc",h:_("Proven","Prouvée"),p:_("Evidence on file before printing, ready to send.","Preuves au dossier avant impression, prêtes à être envoyées.")},
     {ic:"globe",h:_("Whole picture","Vue d’ensemble"),p:_("No bigger impact hidden elsewhere in the life cycle.","Aucun impact plus grand caché ailleurs dans le cycle de vie.")},
     {ic:"scale",h:_("Fair comparison","Comparaison loyale"),p:_("The basis is stated and like for like.","La base est indiquée et équivalente.")}]},
   {l:"claim",h:_("Round 1","Version 1"),claim:_("Eco bottle","Bouteille éco"),small:_("Brisa Nature · 750 ml","Brisa Nature · 750 ml"),ok:false,
    verdict:_("Fails “specific”. “Eco” is a generic claim, banned towards EU consumers since 27 September 2026 unless the company can show recognised excellent environmental performance.","Échoue sur « précise ». « Éco » est une allégation générique, interdite envers les consommateurs de l’UE depuis le 27 septembre 2026 sauf performance environnementale excellente reconnue.")},
   {l:"claim",h:_("Round 2","Version 2"),claim:_("Bottle made with 50% recycled plastic","Bouteille avec 50 % de plastique recyclé"),small:_("Brisa Nature · 750 ml","Brisa Nature · 750 ml"),ok:false,
    verdict:_("Specific, but is the cap included? And where is the proof? A regulator will ask for both.","Précise, mais le bouchon est-il inclus ? Et où est la preuve ? Un régulateur demandera les deux.")},
   {l:"claim",h:_("Round 3","Version 3"),claim:_("Bottle (cap excluded) made with 50% recycled plastic","Bouteille (hors bouchon) avec 50 % de plastique recyclé"),small:_("Recycled content verified by an independent auditor","Contenu recyclé vérifié par un auditeur indépendant"),ok:true,
    verdict:_("Passes all five: specific, true, scoped, proven, no hidden comparison.","Passe les cinq : précise, vraie, délimitée, prouvée, sans comparaison cachée.")}
 ]}]
],
gw32:[
 [{k:"vis",v:"deck",h:_("Why offsetting is not reducing","Pourquoi compenser n’est pas réduire"),
   c:_("Brisa’s parent group buys forestry credits and wants a “carbon neutral” badge on the detergent.","Le groupe de Brisa achète des crédits forestiers et veut un badge « neutre en carbone » sur la lessive."),
   slides:[
   {l:"big",kick:_("The core idea","L’idée centrale"),big:_("A credit pays for a tonne avoided elsewhere. Your own tonne is still emitted.","Un crédit paie une tonne évitée ailleurs. Votre propre tonne est toujours émise."),sub:_("That is why a neutrality claim based on credits creates a false impression about the product.","C’est pourquoi une allégation de neutralité fondée sur des crédits crée une fausse impression sur le produit.")},
   {l:"compare",h:_("Two different things","Deux choses différentes"),
    left:{h:_("Reduction","Réduction"),items:_(["Happens in your own operations or value chain","Measured against your own baseline","Can be claimed as a reduction"],["A lieu dans vos activités ou votre chaîne de valeur","Mesurée par rapport à votre propre référence","Peut être présentée comme une réduction"])},
    right:{h:_("Contribution","Contribution"),items:_(["Funds a project outside your footprint","Quality varies from credit to credit","Can be described as support, never as cancelling your emissions"],["Finance un projet hors de votre empreinte","La qualité varie d’un crédit à l’autre","Peut être décrite comme un soutien, jamais comme l’effacement de vos émissions"])}},
   {l:"case",name:_("KLM, “Fly Responsibly”","KLM, « Fly Responsibly »"),meta:_("Amsterdam District Court · 20 March 2024","Tribunal d’Amsterdam · 20 mars 2024"),
    facts:_(["15 of 19 statements challenged were ruled misleading","Offering offsets suggested flying could be made sustainable","Vague words such as “sustainable” and “responsible” were not backed by facts"],["15 des 19 déclarations contestées jugées trompeuses","Proposer de la compensation laissait croire que voler pouvait devenir durable","Des mots vagues comme « durable » et « responsable » n’étaient pas étayés"]),
    lesson:_("Selling offsets alongside a green message can itself be the misleading act.","Vendre de la compensation avec un message vert peut constituer en soi l’acte trompeur.")},
   {l:"flow",h:_("How Brisa can talk about it","Comment Brisa peut en parler"),steps:[
     {h:_("Report reductions first","Présenter d’abord les réductions"),p:_("“Factory emissions down 12% since 2024.”","« Émissions de l’usine en baisse de 12 % depuis 2024. »")},
     {h:_("Name the project separately","Nommer le projet à part"),p:_("“We also fund reforestation in the Atlas.”","« Nous finançons aussi un reboisement dans l’Atlas. »")},
     {h:_("Never add them up","Ne jamais les additionner"),p:_("No “neutral”, “net zero product” or “climate positive” on the pack.","Pas de « neutre », « produit net zéro » ou « positif pour le climat » sur l’emballage.")}]}
 ]}]
],
gw33:[
 [{k:"vis",v:"deck",h:_("When a true number tells the wrong story","Quand un chiffre vrai raconte une fausse histoire"),
   c:_("Brisa’s annual report headline: “Emissions per litre down 10%.” Sales doubled the same year.","Titre du rapport annuel de Brisa : « Émissions par litre en baisse de 10 % ». Les ventes ont doublé la même année."),
   slides:[
   {l:"bars",h:_("Brisa’s emissions, indexed to last year = 100","Émissions de Brisa, indice année précédente = 100"),ref:100,rows:[
     {lab:_("Per litre","Par litre"),v:90,val:_("90 · down 10%","90 · −10 %"),c:"#2F7D5B"},
     {lab:_("Litres sold","Litres vendus"),v:200,val:_("200 · doubled","200 · doublés"),c:"#2D5BA8"},
     {lab:_("Total emissions","Émissions totales"),v:180,val:_("180 · up 80%","180 · +80 %"),c:"#B5482B"}],
    note:_("2 × 0.9 = 1.8. The marker shows last year’s level. Publish the absolute figure next to any intensity figure.","2 × 0,9 = 1,8. Le repère montre le niveau de l’an dernier. Publiez le chiffre absolu à côté de tout chiffre d’intensité.")},
   {l:"icons",h:_("Four other traps","Quatre autres pièges"),items:[
     {ic:"search",h:_("Percent of what?","Pourcentage de quoi ?"),p:_("“50% less” needs a stated base.","« 50 % de moins » exige une base indiquée.")},
     {ic:"clock",h:_("Baseline year","Année de référence"),p:_("A bad year makes later progress look large.","Une mauvaise année grossit les progrès suivants.")},
     {ic:"factory",h:_("Boundary","Périmètre"),p:_("One site is not the company.","Un site n’est pas l’entreprise.")},
     {ic:"chart",h:_("Denominator","Dénominateur"),p:_("Change the divisor and the ratio moves.","Changez le diviseur et le ratio bouge.")}]},
   {l:"big",kick:_("A habit to adopt","Un réflexe à prendre"),big:_("Every ratio travels with its absolute number, its base year and its boundary.","Chaque ratio s’accompagne de son chiffre absolu, de son année de référence et de son périmètre."),sub:_("Analysts and regulators read these three first.","Analystes et régulateurs lisent ces trois éléments en premier.")}
 ]}]
],
gw41:[
 [{k:"vis",v:"mind",h:_("What a claims register holds","Ce que contient un registre des allégations"),
   intro:_("One line per claim, per market. When a regulator or journalist asks “how do you know?”, the answer is already filed.","Une ligne par allégation et par marché. Quand un régulateur ou un journaliste demande « comment le savez-vous ? », la réponse est déjà classée."),
   center:_("One claim, one record","Une allégation, une fiche"),
   c:_("Brisa has 14 green claims across packs, its website and two ad campaigns. Nobody has the full list.","Brisa a 14 allégations vertes sur ses emballages, son site et deux campagnes. Personne n’en a la liste complète."),
   branches:[
    {h:_("Wording and location","Formulation et emplacement"),ic:"doc",p:_("The exact words, and every place they appear.","Les mots exacts, et chaque endroit où ils apparaissent."),
     kids:_(["French and Arabic packs, website, social posts","One line per market if wording differs"],["Emballages français et arabe, site, réseaux sociaux","Une ligne par marché si la formulation diffère"])},
    {h:_("Evidence","Preuves"),ic:"search",p:_("What proves it, and how recent it is.","Ce qui la prouve, et de quand date la preuve."),
     kids:_(["Supplier certificate, test report, life-cycle study","Date and expiry of each document"],["Certificat fournisseur, rapport d’essai, analyse de cycle de vie","Date et expiration de chaque document"])},
    {h:_("Owner","Responsable"),ic:"target",p:_("A named person keeps the claim true.","Une personne nommée maintient l’allégation vraie.")},
    {h:_("Review and triggers","Revue et déclencheurs"),ic:"clock",p:_("A review date, plus events that force an early re-check.","Une date de revue, et les événements qui imposent un contrôle anticipé."),
     kids:_(["New formula or new supplier","New market or new rule"],["Nouvelle formule ou nouveau fournisseur","Nouveau marché ou nouvelle règle"])}
   ]}]
],
gw42:[
 [{k:"vis",v:"deck",h:_("Three sets of eyes before print","Trois regards avant impression"),
   c:_("Brisa’s EU launch is in two weeks. The pack says “planet-friendly refill”.","Le lancement européen de Brisa est dans deux semaines. L’emballage dit « recharge respectueuse de la planète »."),
   slides:[
   {l:"flow",h:_("The sign-off route","Le circuit de validation"),steps:[
     {h:_("Marketing drafts","Le marketing rédige"),p:_("Writes the message and lists where it will appear.","Écrit le message et liste où il apparaîtra.")},
     {h:_("Sustainability checks the evidence","La durabilité vérifie les preuves"),p:_("Runs the five-question test against the file.","Applique le test en cinq questions au dossier.")},
     {h:_("Legal checks each market","Le juridique vérifie chaque marché"),p:_("EU, UK, Morocco and Canada rules differ.","Les règles UE, Royaume-Uni, Maroc et Canada diffèrent.")},
     {h:_("One named approver signs","Un valideur nommé signe"),p:_("A person, not a group email.","Une personne, pas un e-mail collectif.")},
     {h:_("Register updated","Registre mis à jour"),p:_("Wording, evidence and review date filed.","Formulation, preuves et date de revue classées.")}]},
   {l:"compare",h:_("Launch pressure: two choices","Pression du lancement : deux choix"),
    left:{h:_("Print now, fix later","Imprimer, corriger après"),items:_(["Stock may have to be relabelled or withdrawn","In the UK, fines can reach 10% of global turnover since April 2025","The claim stays online in screenshots"],["Le stock devra peut-être être réétiqueté ou retiré","Au Royaume-Uni, les amendes peuvent atteindre 10 % du chiffre d’affaires mondial depuis avril 2025","L’allégation reste en ligne en captures d’écran"])},
    right:{h:_("Hold the claim","Suspendre l’allégation"),items:_(["Launch with the factual claim only","Add the green claim at the next print run","Nothing to withdraw"],["Lancer avec l’allégation factuelle seulement","Ajouter l’allégation verte au prochain tirage","Rien à retirer"])}}
 ]}]
],
gw43:[
 [{k:"vis",v:"mind",h:_("What an honest claim sounds like","À quoi ressemble une allégation honnête"),
   center:_("An honest claim","Une allégation honnête"),
   c:_("Brisa’s refill pouch uses far less plastic than the bottle, but the pouch itself cannot yet be recycled.","La recharge de Brisa utilise bien moins de plastique que la bouteille, mais la recharge elle-même n’est pas encore recyclable."),
   branches:[
    {h:_("Specific","Précise"),ic:"target",p:_("Says what improved and by how much, against what.","Dit ce qui s’est amélioré, de combien, et par rapport à quoi."),
     kids:_(["“70% less plastic than our 750 ml bottle”"],["« 70 % de plastique en moins que notre bouteille de 750 ml »"])},
    {h:_("Balanced","Équilibrée"),ic:"scale",p:_("Names what is not solved yet.","Nomme ce qui n’est pas encore résolu."),
     kids:_(["“The pouch is not yet recyclable. Our goal is a recyclable pouch by 2028.”"],["« La recharge n’est pas encore recyclable. Notre objectif : une recharge recyclable d’ici 2028. »"])},
    {h:_("Plain","Simple"),ic:"eye",p:_("Words a shopper understands without a glossary.","Des mots qu’un client comprend sans glossaire.")}
   ]},
  {k:"vis",v:"deck",h:_("The two ways to get it wrong","Les deux façons de se tromper"),slides:[
   {l:"case",name:_("HSBC","HSBC"),meta:_("UK Advertising Standards Authority · ruling of 19 October 2022","Autorité britannique de la publicité (ASA) · décision du 19 octobre 2022"),
    facts:_(["Bus-stop ads highlighted HSBC’s climate finance and tree-planting","They left out the bank’s continued financing of high-emission industries","The ads were banned in their current form"],["Des affiches mettaient en avant la finance climat et les plantations d’arbres d’HSBC","Elles taisaient le financement continu d’industries très émettrices","Les publicités ont été interdites sous cette forme"]),
    lesson:_("True facts presented without the bigger picture can still mislead.","Des faits vrais présentés sans la vue d’ensemble peuvent tout de même tromper.")},
   {l:"big",kick:_("The opposite mistake","L’erreur inverse"),big:_("Greenhushing: saying nothing about real progress out of fear.","Greenhushing : taire des progrès réels par peur."),sub:_("Customers, buyers and investors then lack the information they need, and competitors with weaker records fill the silence.","Clients, acheteurs et investisseurs manquent alors d’informations, et des concurrents moins vertueux occupent le terrain.")}
 ]}]
],
gw51:[
 [{k:"vis",v:"deck",h:_("Three families of environmental labels","Trois familles de labels environnementaux"),
   c:_("Brisa is choosing between applying for the EU Ecolabel and printing its own leaf badge.","Brisa hésite entre demander l’Écolabel européen et imprimer son propre badge feuille."),
   slides:[
   {l:"icons",h:_("The ISO classification","La classification ISO"),items:[
     {ic:"leaf",h:_("Type I · ISO 14024","Type I · ISO 14024"),p:_("Ecolabel awarded by an independent body against public, multi-criteria standards. Example: the EU Ecolabel.","Écolabel attribué par un organisme indépendant selon des critères publics et multiples. Exemple : l’Écolabel européen.")},
     {ic:"tag",h:_("Type II · ISO 14021","Type II · ISO 14021"),p:_("Claims the company makes itself, such as “30% recycled content”. Must be accurate and verifiable.","Allégations faites par l’entreprise elle-même, comme « 30 % de contenu recyclé ». Doivent être exactes et vérifiables.")},
     {ic:"chart",h:_("Type III · ISO 14025","Type III · ISO 14025"),p:_("Quantified life-cycle data, such as an Environmental Product Declaration, verified by a third party.","Données de cycle de vie chiffrées, comme une déclaration environnementale de produit, vérifiées par un tiers.")}]},
   {l:"claim",h:_("Brisa’s own badge","Le badge maison de Brisa"),claim:_("Brisa Green Choice","Brisa Choix Vert"),small:_("A leaf logo designed in-house","Un logo feuille conçu en interne"),ok:false,
    verdict:_("Since 27 September 2026, a sustainability label shown to EU consumers must rest on a certification scheme or be set up by a public authority. A home-made badge does not qualify.","Depuis le 27 septembre 2026, un label de durabilité montré aux consommateurs de l’UE doit reposer sur un système de certification ou être établi par une autorité publique. Un badge maison ne remplit pas ces conditions.")},
   {l:"big",kick:_("Brisa’s options","Les options de Brisa"),big:_("Apply for a recognised ecolabel, or drop the badge and state specific, verifiable facts.","Demander un écolabel reconnu, ou abandonner le badge et énoncer des faits précis et vérifiables.")}
 ]}]
],
gw52:[
 [{k:"vis",v:"mind",h:_("Five questions for any label","Cinq questions pour tout label"),
   intro:_("Hundreds of labels exist. These five questions sort the credible ones from logos.","Il existe des centaines de labels. Ces cinq questions séparent les labels crédibles des simples logos."),
   center:_("Can I trust this label?","Puis-je me fier à ce label ?"),
   c:_("A supplier offers Brisa palm oil carrying a sustainability label. Only 10% of the oil in Brisa’s soap is covered.","Un fournisseur propose à Brisa une huile de palme labellisée. Seuls 10 % de l’huile du savon de Brisa sont couverts."),
   branches:[
    {h:_("Who owns it?","Qui le détient ?"),ic:"bank",p:_("An independent body, an industry group, or the company itself.","Un organisme indépendant, un groupement professionnel, ou l’entreprise elle-même.")},
    {h:_("Are the criteria public?","Les critères sont-ils publics ?"),ic:"doc",p:_("Published, and stricter than the legal minimum.","Publiés, et plus stricts que le minimum légal.")},
    {h:_("Who checks?","Qui contrôle ?"),ic:"search",p:_("Independent third-party audits, or self-assessment.","Audits indépendants par un tiers, ou autoévaluation.")},
    {h:_("What does it cover?","Que couvre-t-il ?"),ic:"target",p:_("The whole product, one ingredient, or a share of it.","Le produit entier, un ingrédient, ou une part de celui-ci."),
     kids:_(["Brisa’s case: 10% of the palm oil, so “made with certified palm oil” would mislead","Accurate: “10% of our palm oil is certified”"],["Cas de Brisa : 10 % de l’huile de palme, donc « fabriqué avec de l’huile de palme certifiée » tromperait","Exact : « 10 % de notre huile de palme est certifiée »"])},
    {h:_("Is it current?","Est-il à jour ?"),ic:"clock",p:_("Valid certificate, regular renewal, a complaints route.","Certificat valide, renouvellement régulier, procédure de réclamation.")}
   ]}]
],
gw53:[
 [{k:"vis",v:"mind",layout:"tree",h:_("Where green claims hide","Où se cachent les allégations vertes"),
   intro:_("A regulator reads everything a consumer sees, not only the pack.","Un régulateur lit tout ce que voit le consommateur, pas seulement l’emballage."),
   center:_("Everything the shopper sees","Tout ce que voit le client"),
   c:_("Brisa is launching “Brisa Pure Planet” with an influencer campaign and an “eco” filter on its web shop.","Brisa lance « Brisa Pure Planet » avec une campagne d’influence et un filtre « éco » sur sa boutique en ligne."),
   branches:[
    {h:_("What you write","Ce que vous écrivez"),ic:"doc",p:_("Pack copy, web pages, reports, ads.","Textes d’emballage, pages web, rapports, publicités.")},
    {h:_("What you name","Ce que vous nommez"),ic:"tag",p:_("A product or brand name can itself be the claim.","Un nom de produit ou de marque peut être en soi l’allégation."),
     kids:_(["“Pure Planet” implies an environmental benefit that must be backed"],["« Pure Planet » suggère un bénéfice environnemental qui doit être étayé"])},
    {h:_("What you show","Ce que vous montrez"),ic:"eye",p:_("Leaves, globes, green colours and nature scenes add to the overall impression.","Feuilles, globes, couleurs vertes et paysages s’ajoutent à l’impression d’ensemble.")},
    {h:_("Who speaks for you","Qui parle pour vous"),ic:"mega",p:_("Influencers you pay and filters on your web shop.","Les influenceurs que vous payez et les filtres de votre boutique en ligne."),
     kids:_(["Paid posts are your advertising and must be identified as ads","An “eco” filter is a claim about every product in it"],["Les publications payées sont votre publicité et doivent être identifiées comme telles","Un filtre « éco » est une allégation sur chaque produit qu’il contient"])}
   ]}]
]
};
const GOALS={
 gw31:_(["Run any claim through the five-question test","Rewrite a vague claim into a defensible one","Spot the missing comparison base"],["Passer toute allégation au test en cinq questions","Réécrire une allégation vague en allégation défendable","Repérer la base de comparaison manquante"]),
 gw32:_(["Tell a reduction from a contribution","Understand what the KLM court objected to","Word climate projects without a neutrality claim"],["Distinguer réduction et contribution","Comprendre ce que le tribunal a reproché à KLM","Présenter des projets climat sans allégation de neutralité"]),
 gw33:_(["See how intensity figures can hide growth","Name the four other number traps","Pair every ratio with its absolute figure"],["Voir comment l’intensité peut masquer une hausse","Nommer les quatre autres pièges chiffrés","Associer chaque ratio à son chiffre absolu"]),
 gw41:_(["Know the four fields of a claims register","Decide what triggers a re-check","Answer “how do you know?” in minutes"],["Connaître les quatre rubriques d’un registre","Savoir ce qui déclenche une revérification","Répondre à « comment le savez-vous ? » en quelques minutes"]),
 gw42:_(["Set up a five-step sign-off route","Weigh launch pressure against withdrawal risk","Know who approves and who records"],["Mettre en place un circuit de validation en cinq étapes","Arbitrer entre pression du lancement et risque de retrait","Savoir qui valide et qui enregistre"]),
 gw43:_(["Write claims that are specific, balanced and plain","Learn from the HSBC ad ruling","Avoid greenhushing as well as greenwashing"],["Rédiger des allégations précises, équilibrées et simples","Tirer les leçons de la décision sur les publicités HSBC","Éviter le greenhushing autant que l’écoblanchiment"]),
 gw51:_(["Tell Type I, II and III labels apart","Know the EU rule on sustainability labels","Choose between an ecolabel and specific claims"],["Distinguer les labels de type I, II et III","Connaître la règle européenne sur les labels de durabilité","Choisir entre écolabel et allégations précises"]),
 gw52:_(["Judge any label with five questions","Match a claim to a label’s real scope","Rank labels by credibility"],["Juger un label en cinq questions","Aligner l’allégation sur le périmètre réel du label","Classer les labels par crédibilité"]),
 gw53:_(["Find green claims beyond the pack","Treat names, images and filters as claims","Brief influencers like any advertiser"],["Repérer les allégations au-delà de l’emballage","Traiter noms, images et filtres comme des allégations","Briefer les influenceurs comme tout annonceur"])
};
const gw=(window.ACAD_COURSES||{}).gw; if(!gw) return;
gw.modules.forEach(m=>m.lessons.forEach(l=>{ if(GOALS[l.id]) l.goals=GOALS[l.id]; }));
gw.modules.forEach(m=>m.lessons.forEach(l=>{
  const rep=V[l.id]; if(!rep) return;
  let li=0; const out=[];
  l.steps.forEach(s=>{ if(s.k==="learn"&&rep[li]){ out.push(...rep[li]); li++; } else out.push(s); });
  l.steps=out;
}));
})();
