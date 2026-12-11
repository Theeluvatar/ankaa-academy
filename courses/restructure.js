/* Structure pass (Nov 2026). Loaded after the course files.
   Regroups lessons of Responsible Supply Chains (sc) and Circular Economy (ce) into 4 modules,
   adds a sixth module to Becoming an ESG Consultant (co), and adds lessons to
   Logistics (sl) and Risk & Resilience (sr) where the content was thin.
   The team's script-based courses (c2, c5–c9) are left as written. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES||{};
const byId=(c,id)=>{for(const m of c.modules){const l=m.lessons.find(x=>x.id===id);if(l)return l;}throw new Error("lesson "+id);};
const mod=(c,id)=>c.modules.find(m=>m.id===id);

/* ---------- Responsible Supply Chains: 4 modules ---------- */
if(C.sc){const c=C.sc,m3=mod(c,"sc3"),m5=mod(c,"sc5"),m4=mod(c,"sc4");
 const L=id=>byId(c,id);
 c.modules=[mod(c,"sc1"),mod(c,"sc2"),
  {id:"sc3",t:_("Assessing suppliers and human rights risks","Évaluer les fournisseurs et les risques droits humains"),
   lessons:[L("sc31"),L("sc32"),L("sc33"),L("sc51"),L("sc52")],
   quiz:m3.quiz.slice(0,3).concat(m5.quiz.slice(0,3))},
  {id:"sc4",t:_("Acting on findings","Agir sur les constats"),
   lessons:[L("sc53"),L("sc41"),L("sc42"),L("sc43")],
   quiz:m4.quiz.concat(m5.quiz.slice(3,4))}];
}

/* ---------- Circular Economy: 4 modules + a plant diagnostic lesson ---------- */
if(C.ce){const c=C.ce,L=id=>byId(c,id),q2=mod(c,"ce2").quiz,q5=mod(c,"ce5").quiz;
 const ce44={id:"ce44",min:12,t:_("Running a circularity diagnostic at a plant","Mener un diagnostic de circularité en usine"),
  goals:_(["Build a simple material flow balance","Calculate material losses and recovery rates","Rank improvement options by volume and cost"],["Établir un bilan simple des flux de matières","Calculer pertes et taux de valorisation","Classer les pistes d’amélioration par volume et par coût"]),
  steps:[
  {k:"vis",v:"deck",h:_("Follow the resin through Atlas Pack","Suivre la résine dans l’usine d’Atlas Pack"),
   slides:[
   {l:"flow",h:_("A year of polypropylene at the Tangier plant","Une année de polypropylène à l’usine de Tanger"),steps:[
    {h:_("Input","Entrée"),p:_("10,000 tonnes of virgin resin bought.","10 000 tonnes de résine vierge achetées.")},
    {h:_("Process scrap","Rebuts de production"),p:_("8% of input becomes scrap at start-ups and colour changes: 800 t.","8 % de l’entrée deviennent des rebuts aux démarrages et changements de couleur : 800 t.")},
    {h:_("Regrind","Rebroyage"),p:_("60% of scrap is ground and fed back into the line: 480 t. The other 320 t go to landfill.","60 % des rebuts sont rebroyés et réinjectés : 480 t. Les 320 t restantes partent en décharge.")},
    {h:_("Output","Sortie"),p:_("Saleable packaging: 9,200 t of product leaving the plant.","Emballages vendables : 9 200 t de produits quittent l’usine.")}]},
   {l:"bars",h:_("Where the 320 tonnes of landfilled scrap come from","D’où viennent les 320 tonnes de rebuts mis en décharge"),rows:[
    {lab:_("Colour changes","Changements de couleur"),v:150,val:_("150 t","150 t")},
    {lab:_("Line start-ups","Démarrages de ligne"),v:90,val:_("90 t","90 t")},
    {lab:_("Contaminated regrind","Rebroyé contaminé"),v:50,val:_("50 t","50 t")},
    {lab:_("Other","Autres"),v:30,val:_("30 t","30 t")}],
    note:_("Grouping production by colour attacks the largest block first, and it costs almost nothing.","Regrouper la production par couleur s’attaque d’abord au plus gros bloc, presque sans coût.")}
  ]},
  {k:"num",q:_("Atlas Pack’s resin costs €1,400 per tonne. What is the purchase value of the 320 tonnes of scrap sent to landfill, in euros?","La résine d’Atlas Pack coûte 1 400 € la tonne. Quelle est la valeur d’achat des 320 tonnes de rebuts mis en décharge, en euros ?"),a:448000,tol:0,unit:_("€","€"),w:_("320 × 1,400 = €448,000 a year, before landfill fees.","320 × 1 400 = 448 000 € par an, avant les frais de décharge.")},
  {k:"num",q:_("Colour sequencing cuts colour-change scrap from 150 t to 60 t; the rest of the system stays the same. What is the new share of input lost to landfill, in percent? (One decimal.)","Le séquencement des couleurs fait passer les rebuts de changement de couleur de 150 t à 60 t ; le reste ne change pas. Quelle est la nouvelle part de l’entrée perdue en décharge, en pourcentage ? (Une décimale.)"),a:2.3,tol:0.05,unit:_("%","%"),h:_("Landfilled scrap falls by 90 t: 230 t out of 10,000 t.","Les rebuts en décharge baissent de 90 t : 230 t sur 10 000 t."),w:_("230 ÷ 10,000 = 2.3%, down from 3.2%.","230 ÷ 10 000 = 2,3 %, contre 3,2 %.")},
  {k:"sort",q:_("Classify each improvement idea.","Classez chaque piste d’amélioration."),cats:_(["Quick win (low cost)","Investment needed"],["Gain rapide (peu coûteux)","Investissement nécessaire"]),
   items:[[_("Sequence production from light to dark colours","Séquencer la production du clair au foncé"),0],[_("Buy a washing line to clean contaminated regrind","Acheter une ligne de lavage pour le rebroyé contaminé"),1],[_("Train operators on faster start-up settings","Former les opérateurs à des réglages de démarrage plus rapides"),0],[_("Sell clean scrap to a local recycler instead of landfilling it","Vendre les rebuts propres à un recycleur local au lieu de les mettre en décharge"),0],[_("Redesign moulds to use 10% less material","Reconcevoir les moules pour utiliser 10 % de matière en moins"),1]],
   w:_("Start with the cheap, high-volume actions; they fund and justify the investments.","Commencez par les actions peu coûteuses à gros volume ; elles financent et justifient les investissements.")}
 ]};
 c.modules=[mod(c,"ce1"),
  {id:"ce3",t:_("Measuring circularity","Mesurer la circularité"),lessons:[L("ce31"),L("ce32"),L("ce33")],quiz:mod(c,"ce3").quiz},
  {id:"ce2",t:_("Packaging rules and producer responsibility","Règles sur les emballages et responsabilité élargie du producteur"),lessons:[L("ce21"),L("ce22"),L("ce23"),L("ce51"),L("ce53")],quiz:q2.slice(0,3).concat(q5.slice(0,3))},
  {id:"ce4",t:_("Making it happen","Passer à l’action"),lessons:[L("ce52"),ce44,L("ce41"),L("ce42"),L("ce43")],quiz:mod(c,"ce4").quiz.concat(q5.slice(3,4))}];
}

/* ---------- ESG Consultant: a sixth module on delivering a first diagnostic ---------- */
if(C.co){const c=C.co;
 const co6={id:"co6",t:_("Delivering a first ESG diagnostic","Réaliser un premier diagnostic ESG"),
 lessons:[
 {id:"co61",min:11,t:_("Scoping and pricing the diagnostic","Cadrer et chiffrer le diagnostic"),
  goals:_(["Define the questions a diagnostic must answer","Estimate days and price a fixed-fee engagement","Write scope exclusions that protect both sides"],["Définir les questions auxquelles le diagnostic doit répondre","Estimer les jours et chiffrer une mission au forfait","Rédiger des exclusions qui protègent les deux parties"]),
  steps:[
  {k:"vis",v:"deck",h:_("Yasmine’s first client","Le premier client de Yasmine"),
   intro:_("Dar Zitoun, an olive oil producer near Meknès with 220 employees, exports 60% of its volume to Spain and France. Its largest customer has sent an ESG questionnaire it cannot answer.","Dar Zitoun, un producteur d’huile d’olive près de Meknès de 220 salariés, exporte 60 % de ses volumes vers l’Espagne et la France. Son plus gros client lui a envoyé un questionnaire ESG auquel il ne sait pas répondre."),
   slides:[
   {l:"flow",h:_("Four questions the diagnostic answers","Quatre questions auxquelles répond le diagnostic"),steps:[
    {h:_("Where do we stand?","Où en sommes-nous ?"),p:_("Current practices and data on the topics that matter.","Pratiques et données actuelles sur les sujets qui comptent.")},
    {h:_("What do customers and rules require?","Qu’exigent les clients et les règles ?"),p:_("The questionnaire, EU buyer codes, Moroccan law.","Le questionnaire, les codes des acheteurs européens, le droit marocain.")},
    {h:_("Where are the gaps?","Où sont les écarts ?"),p:_("Ranked by risk to the business.","Classés selon le risque pour l’entreprise.")},
    {h:_("What do we do first?","Par quoi commencer ?"),p:_("A 12-month roadmap with owners and costs.","Une feuille de route sur 12 mois avec responsables et coûts.")}]},
   {l:"flow",h:_("Pricing it, worked","Le chiffrage, exemple résolu"),steps:[
    {h:_("Days","Jours"),p:_("Kick-off and data request 1, interviews and site visit 3, analysis 2, report and presentation 2: 8 days.","Lancement et demande de données 1, entretiens et visite de site 3, analyse 2, rapport et restitution 2 : 8 jours.")},
    {h:_("Rate","Taux"),p:_("€650 per day: 8 × 650 = €5,200.","650 € par jour : 8 × 650 = 5 200 €.")},
    {h:_("Contingency","Marge d’aléa"),p:_("First engagement, unknown data quality: add 15%, €780.","Première mission, qualité des données inconnue : ajouter 15 %, 780 €.")},
    {h:_("Fixed fee","Forfait"),p:_("€5,980, quoted as a fixed price with two review rounds included.","5 980 €, proposé au forfait avec deux tours de relecture inclus.")}]}
  ]},
  {k:"num",q:_("A second client needs 11 days at €600 a day, with a 10% contingency. What fixed fee should Yasmine quote, in euros?","Un second client demande 11 jours à 600 € par jour, avec 10 % de marge d’aléa. Quel forfait Yasmine doit-elle proposer, en euros ?"),a:7260,tol:0,unit:_("€","€"),w:_("11 × 600 = €6,600; + 10% = €7,260.","11 × 600 = 6 600 € ; + 10 % = 7 260 €.")},
  {k:"multi",q:_("Which exclusions belong in the scope section? Select all that apply.","Quelles exclusions ont leur place dans le périmètre ? Sélectionnez toutes les bonnes réponses."),o:_(["No carbon footprint calculation (offered separately)","No legal opinion on compliance","No assurance or certification of the data","The client will receive a report","Implementation of the roadmap is not included"],["Pas de calcul d’empreinte carbone (proposé séparément)","Pas d’avis juridique sur la conformité","Pas d’assurance ni de certification des données","Le client recevra un rapport","La mise en œuvre de la feuille de route n’est pas incluse"]),a:[0,1,2,4],w:_("Exclusions stop scope creep and make clear what a diagnostic is not: an audit or a legal opinion.","Les exclusions évitent la dérive du périmètre et précisent ce qu’un diagnostic n’est pas : un audit ou un avis juridique.")}
 ]},
 {id:"co62",min:10,t:_("Collecting evidence without drowning","Collecter les preuves sans s’y noyer"),
  goals:_(["Write a focused data request","Plan interviews and a site visit","Judge the reliability of evidence"],["Rédiger une demande de données ciblée","Planifier entretiens et visite de site","Juger la fiabilité des preuves"]),
  steps:[
  {k:"vis",v:"deck",h:_("Ask for less, verify more","Demander moins, vérifier plus"),
   slides:[
   {l:"icons",h:_("Three sources of evidence","Trois sources de preuves"),items:[
    {ic:"doc",h:_("Documents","Documents"),p:_("Policies, permits, energy and water bills, payroll summary, accident register.","Politiques, autorisations, factures d’énergie et d’eau, synthèse de paie, registre des accidents.")},
    {ic:"cup",h:_("Interviews","Entretiens"),p:_("Managing director, production, HR, quality, a few workers without managers present.","Directeur général, production, RH, qualité, quelques ouvriers hors présence de l’encadrement.")},
    {ic:"eye",h:_("Site visit","Visite de site"),p:_("What you see: safety equipment, waste storage, wastewater, dormitories if any.","Ce que vous voyez : équipements de sécurité, stockage des déchets, eaux usées, logements s’il y en a.")}]},
   {l:"compare",neutral:true,h:_("Strong and weak evidence","Preuves solides et preuves faibles"),
    left:{h:_("Strong","Solides"),items:_(["Invoices and meter readings","Signed registers, dated records","What you observe yourself"],["Factures et relevés de compteurs","Registres signés, enregistrements datés","Ce que vous observez vous-même"])},
    right:{h:_("Weak","Faibles"),items:_(["“We have always done it this way”","A policy nobody has read","Estimates with no source"],["« On a toujours fait comme ça »","Une politique que personne n’a lue","Des estimations sans source"])}}
  ]},
  {k:"sort",q:_("Which data does Dar Zitoun’s first diagnostic really need?","Quelles données le premier diagnostic de Dar Zitoun exige-t-il vraiment ?"),cats:_(["Ask now","Later, if relevant"],["À demander maintenant","Plus tard, si pertinent"]),
   items:[[_("Electricity and fuel bills for 12 months","Factures d’électricité et de carburant sur 12 mois"),0],[_("Accident register","Registre des accidents"),0],[_("Full life cycle assessment of a bottle","Analyse de cycle de vie complète d’une bouteille"),1],[_("Water consumption and olive mill wastewater handling","Consommation d’eau et traitement des margines"),0],[_("Scope 3 category 11 estimate","Estimation du Scope 3 catégorie 11"),1]],
   w:_("For an olive mill, energy, safety and wastewater (margines) are the material basics. Detailed carbon work comes later.","Pour une huilerie, l’énergie, la sécurité et les margines sont les bases matérielles. Le travail carbone détaillé vient plus tard.")},
  {k:"mcq",q:_("The HR manager says “we never employ anyone under 18”, but there is no age check in the hiring files. How should Yasmine record it?","La responsable RH affirme « nous n’employons jamais de moins de 18 ans », mais les dossiers d’embauche ne contiennent aucune vérification d’âge. Comment Yasmine doit-elle le consigner ?"),o:_(["Compliant, based on the HR manager’s word alone","A gap: the claim is unverified; recommend ID checks at hiring, copies kept","Not relevant to an environmental and social audit","A confirmed legal breach to report to the authorities at once"],["Conforme, sur la seule parole de la responsable des ressources humaines","Un écart : affirmation non vérifiée ; recommander un contrôle d’identité à l’embauche","Sans objet pour un audit d’usine agroalimentaire","Une infraction avérée à signaler immédiatement"]),a:1,w:_("A diagnostic records evidence, not intentions. Calling it a legal breach would go beyond what the evidence shows.","Un diagnostic consigne des preuves, pas des intentions. Parler d’infraction dépasserait ce que montrent les preuves.")}
 ]},
 {id:"co63",min:11,t:_("Quick materiality and gap analysis","Matérialité rapide et analyse des écarts"),
  goals:_(["Score topics quickly but defensibly","Compare practice with requirements","Rank gaps by business risk"],["Noter les sujets rapidement mais de façon défendable","Comparer pratiques et exigences","Classer les écarts selon le risque business"]),
  steps:[
  {k:"vis",v:"deck",h:_("Not a full double materiality: a first ranking","Pas une double matérialité complète : un premier classement"),
   slides:[
   {l:"bars",h:_("Dar Zitoun: topic scores (severity × likelihood, out of 25)","Dar Zitoun : notes des sujets (gravité × probabilité, sur 25)"),rows:[
    {lab:_("Olive mill wastewater","Margines"),v:20,val:_("20","20"),c:"#C2782A"},{lab:_("Seasonal worker conditions","Conditions des saisonniers"),v:16,val:_("16","16")},{lab:_("Energy and emissions","Énergie et émissions"),v:12,val:_("12","12")},{lab:_("Water use","Consommation d’eau"),v:12,val:_("12","12")},{lab:_("Packaging","Emballages"),v:8,val:_("8","8")}],
    note:_("Scores come from evidence and interviews, and the reasoning for each is written down so the client can challenge it.","Les notes viennent des preuves et des entretiens, et le raisonnement de chacune est écrit pour que le client puisse le discuter.")},
   {l:"flow",h:_("From topic to gap","Du sujet à l’écart"),steps:[
    {h:_("Requirement","Exigence"),p:_("Customer code: wastewater treated before discharge, with records.","Code client : eaux usées traitées avant rejet, avec enregistrements.")},
    {h:_("Practice","Pratique"),p:_("Margines stored in an unlined pond, no records.","Margines stockées dans un bassin non étanche, sans enregistrements.")},
    {h:_("Gap and risk","Écart et risque"),p:_("High: soil and water pollution, permit risk, possible delisting.","Élevé : pollution des sols et de l’eau, risque sur l’autorisation, déréférencement possible.")}]}
  ]},
  {k:"num",q:_("Seasonal worker conditions: severity 4, likelihood 4. What is the score?","Conditions des saisonniers : gravité 4, probabilité 4. Quelle est la note ?"),a:16,tol:0,w:_("4 × 4 = 16, the second priority.","4 × 4 = 16, la deuxième priorité.")},
  {k:"match",q:_("Match each finding to its gap level.","Associez chaque constat à son niveau d’écart."),pairs:_([["Margines in an unlined pond, no records","High"],["Energy bills kept, but no consumption tracking","Medium"],["Packaging supplier already offers recycled glass","Low: an opportunity"]],[["Margines dans un bassin non étanche, sans enregistrements","Élevé"],["Factures d’énergie conservées, mais aucun suivi des consommations","Moyen"],["Le fournisseur d’emballages propose déjà du verre recyclé","Faible : une opportunité"]]),w:_("Rank gaps by the harm and business risk they carry, not by how easy they are to fix.","Classez les écarts selon le dommage et le risque business, pas selon la facilité de correction.")}
 ]},
 {id:"co64",min:10,t:_("The findings report and roadmap","Le rapport de constats et la feuille de route"),
  goals:_(["Structure a findings report leaders read","Separate quick wins from projects","Present without overselling"],["Structurer un rapport de constats que la direction lit","Séparer gains rapides et projets","Présenter sans survendre"]),
  steps:[
  {k:"vis",v:"deck",h:_("Ten pages that lead to decisions","Dix pages qui mènent à des décisions"),
   slides:[
   {l:"flow",h:_("Report structure","Structure du rapport"),steps:[
    {h:_("One-page summary","Synthèse d’une page"),p:_("Three main risks, three quick wins, the cost of the roadmap.","Trois risques majeurs, trois gains rapides, le coût de la feuille de route.")},
    {h:_("Findings by topic","Constats par sujet"),p:_("Requirement, practice, evidence, gap level.","Exigence, pratique, preuve, niveau d’écart.")},
    {h:_("Roadmap","Feuille de route"),p:_("0–3 months, 3–6 months, 6–12 months, with owners and budgets.","0–3 mois, 3–6 mois, 6–12 mois, avec responsables et budgets.")},
    {h:_("Annexes","Annexes"),p:_("Evidence list, interview list, scoring method.","Liste des preuves, des entretiens, méthode de notation.")}]}
  ]},
  {k:"fill",q:_("Complete Yasmine’s summary line.","Complétez la phrase de synthèse de Yasmine."),text:_("The most urgent risk is {0}. A {1} can start within a month at low cost: a consumption log for energy and water. The main project is {2}, to be scoped with an engineering firm.","Le risque le plus urgent concerne {0}. Un {1} peut démarrer sous un mois à faible coût : un suivi des consommations d’énergie et d’eau. Le projet principal est {2}, à cadrer avec un bureau d’études."),
   bank:_(["wastewater handling","quick win","a margines treatment solution","packaging","long project","new branding"],["le traitement des margines","gain rapide","une solution de traitement des margines","les emballages","projet long","une nouvelle identité visuelle"]),a:[0,1,2],
   w:_("Lead with the risk, show a quick win to build momentum, then the project that needs budget.","Commencez par le risque, montrez un gain rapide pour créer la dynamique, puis le projet qui demande un budget.")},
  {k:"spot",q:_("Which sentence in the draft report should Yasmine remove?","Quelle phrase du projet de rapport Yasmine doit-elle supprimer ?"),sents:_(["Wastewater is stored in an unlined pond with no discharge records.","Seasonal workers receive written contracts in Arabic.","Once the roadmap is complete, Dar Zitoun will be fully ESG compliant.","Energy use is not yet tracked, so no reduction target can be set."],["Les margines sont stockées dans un bassin non étanche sans enregistrement des rejets.","Les saisonniers reçoivent des contrats écrits en arabe.","Une fois la feuille de route achevée, Dar Zitoun sera pleinement conforme ESG.","La consommation d’énergie n’est pas encore suivie, donc aucun objectif de réduction ne peut être fixé."]),a:[2],
   w:_("“Fully ESG compliant” has no defined meaning and promises an outcome no consultant can guarantee.","« Pleinement conforme ESG » n’a pas de sens défini et promet un résultat qu’aucun consultant ne peut garantir.")}
 ]}],
 quiz:[
  {q:_("8 days at €700 plus 15% contingency. Fee?","8 jours à 700 € plus 15 % d’aléa. Forfait ?"),o:_(["€5,600","€6,440","€6,160","€5,950"],["5 600 €","6 440 €","6 160 €","5 950 €"]),a:1,w:_("5,600 × 1.15.","5 600 × 1,15.")},
  {q:_("Which is the strongest evidence?","Quelle preuve est la plus solide ?"),o:_(["A manager’s statement","A dated meter reading","A draft policy","An estimate"],["La déclaration d’un responsable","Un relevé de compteur daté","Un projet de politique","Une estimation"]),a:1,w:_("Verifiable records beat statements.","Les enregistrements vérifiables priment sur les déclarations.")},
  {q:_("Severity 5, likelihood 3. Score?","Gravité 5, probabilité 3. Note ?"),o:_(["8","15","2","25"],["8","15","2","25"]),a:1,w:_("5 × 3.","5 × 3.")},
  {q:_("Why write scope exclusions?","Pourquoi rédiger des exclusions de périmètre ?"),o:_(["To make the proposal look more professional","To prevent scope creep and say what the work is not","To justify a higher price","They are optional decoration for the proposal"],["Pour que la proposition fasse plus professionnelle","Pour éviter la dérive et dire ce que la mission n’est pas","Pour justifier un prix plus élevé","C’est une décoration facultative de la proposition"]),a:1,w:_("A diagnostic is not an audit or legal opinion.","Un diagnostic n’est ni un audit ni un avis juridique.")},
  {q:_("What opens a findings report?","Qu’est-ce qui ouvre un rapport de constats ?"),o:_(["The methodology used for the visit","A one-page summary of risks, quick wins, cost","The annexes and raw data tables","The company’s history"],["La méthodologie utilisée pour la visite","Une synthèse d’une page : risques, gains rapides, coût","Les annexes et tableaux de données","L’historique de l’entreprise"]),a:1,w:_("Leaders read the first page.","La direction lit la première page.")}
 ]};
 const i=c.modules.findIndex(m=>m.id==="co4");
 c.modules.splice(i<0?c.modules.length:i,0,co6);
}

/* ---------- Logistics: two more lessons ---------- */
if(C.sl){const c=C.sl;
 mod(c,"slm2").lessons.push({id:"slm2l3",min:11,t:_("Freight costs and carrier management","Coûts de transport et gestion des transporteurs"),
  goals:_(["Read a freight rate with fuel surcharge","Compare carrier offers on total cost","Build a carrier scorecard"],["Lire un tarif de transport avec surcharge carburant","Comparer des offres de transporteurs sur le coût total","Construire un tableau de bord transporteurs"]),
  steps:[
  {k:"vis",v:"deck",h:_("What a freight invoice is made of","De quoi se compose une facture de transport"),
   slides:[
   {l:"flow",h:_("A Casablanca–Fès full truck, worked","Un camion complet Casablanca–Fès, exemple résolu"),steps:[
    {h:_("Base rate","Tarif de base"),p:_("€1.20 per km × 340 km = €408.","1,20 € le km × 340 km = 408 €.")},
    {h:_("Fuel surcharge","Surcharge carburant"),p:_("Indexed on diesel: 12% this month, €48.96.","Indexée sur le gazole : 12 % ce mois-ci, 48,96 €.")},
    {h:_("Extras","Frais annexes"),p:_("Waiting time beyond 2 hours at €25 an hour; tail-lift; weekend delivery.","Attente au-delà de 2 heures à 25 € l’heure ; hayon ; livraison le week-end.")},
    {h:_("Total","Total"),p:_("€456.96 before extras. Extras are where invoices drift: audit them monthly.","456,96 € hors frais annexes. C’est là que les factures dérivent : contrôlez-les chaque mois.")}]},
   {l:"icons",h:_("A carrier scorecard","Un tableau de bord transporteurs"),items:[
    {ic:"clock",h:_("On-time pickup and delivery","Enlèvement et livraison à l’heure"),p:_("The plant and the customer feel these first.","L’usine et le client les ressentent en premier.")},
    {ic:"check",h:_("Damage and claims","Casse et litiges"),p:_("Claims per 1,000 deliveries, time to settle.","Litiges pour 1 000 livraisons, délai de règlement.")},
    {ic:"doc",h:_("Invoice accuracy","Exactitude des factures"),p:_("Share of invoices matching the agreed rate.","Part des factures conformes au tarif convenu.")},
    {ic:"leaf",h:_("Emissions data","Données d’émissions"),p:_("Fuel or tonne-km data for Scope 3 category 4 and 9.","Données carburant ou tonnes-km pour le Scope 3 catégories 4 et 9.")}]}
  ]},
  {k:"num",q:_("Casablanca–Marrakech is 240 km at €1.30 per km, with a 15% fuel surcharge. What is the trip cost before extras, in euros? (Two decimals.)","Casablanca–Marrakech fait 240 km à 1,30 € le km, avec une surcharge carburant de 15 %. Quel est le coût du trajet hors frais annexes, en euros ? (Deux décimales.)"),a:358.8,tol:0.01,unit:_("€","€"),w:_("240 × 1.30 = €312; × 1.15 = €358.80.","240 × 1,30 = 312 € ; × 1,15 = 358,80 €.")},
  {k:"num",q:_("Carrier A quotes €1.10/km with a 3-hour free waiting time; carrier B €1.00/km with 1 hour free and €30 per extra hour. Trucks usually wait 3 hours. On a 300 km trip, how much cheaper is B, in euros?","Le transporteur A propose 1,10 €/km avec 3 heures d’attente gratuites ; B 1,00 €/km avec 1 heure gratuite et 30 € par heure supplémentaire. Les camions attendent en général 3 heures. Sur un trajet de 300 km, de combien B est-il moins cher, en euros ?"),a:-30,tol:0,unit:_("€","€"),h:_("A: 330. B: 300 + 2 × 30. Enter a negative number if B is dearer.","A : 330. B : 300 + 2 × 30. Entrez un nombre négatif si B est plus cher."),w:_("A €330, B €360: B is €30 dearer. The cheaper rate loses once real waiting time is counted.","A 330 €, B 360 € : B est plus cher de 30 €. Le tarif le plus bas perd quand on compte l’attente réelle.")},
  {k:"mcq",q:_("A carrier’s invoices exceed the agreed rate on 9% of shipments. What is the right first step?","Les factures d’un transporteur dépassent le tarif convenu sur 9 % des envois. Quelle est la bonne première étape ?"),o:_(["Change carrier immediately to stop the losses","Audit invoices monthly against the rate card, recover overcharges, score accuracy","Stop paying all of the carrier’s invoices until fixed","Accept it as normal, since 9% is within the usual industry range"],["Changer de transporteur immédiatement pour stopper les pertes sur les factures","Contrôler chaque mois les factures selon la grille, récupérer les trop-perçus, suivre l’exactitude","Ne plus payer aucune facture du transporteur jusqu’à correction","L’accepter comme normal, car 9 % reste dans la norme du secteur"]),a:1,w:_("Facts first, then a conversation; a switch is the last step, not the first.","D’abord les faits, puis la discussion ; changer de transporteur vient en dernier.")}
 ]});
 mod(c,"slm3").lessons.push({id:"slm3l3",min:10,t:_("Warehouse systems and automation","Systèmes d’entrepôt et automatisation"),
  goals:_(["Explain what a WMS does","Calculate the payback of an automation project","Know when automation does not pay"],["Expliquer ce que fait un WMS","Calculer le retour sur investissement d’un projet d’automatisation","Savoir quand l’automatisation n’est pas rentable"]),
  steps:[
  {k:"vis",v:"deck",h:_("Systems first, robots later","D’abord les systèmes, ensuite les robots"),
   slides:[
   {l:"icons",h:_("What a warehouse management system does","Ce que fait un système de gestion d’entrepôt (WMS)"),items:[
    {ic:"search",h:_("Locations","Emplacements"),p:_("Knows where every pallet is, by lot and expiry date.","Sait où se trouve chaque palette, par lot et date de péremption.")},
    {ic:"target",h:_("Tasks","Tâches"),p:_("Directs put-away and picking routes, enforces FEFO.","Dirige rangements et parcours de préparation, impose le FEFO.")},
    {ic:"check",h:_("Accuracy","Exactitude"),p:_("Scanning at each step cuts picking errors and enables recalls by lot.","Le scan à chaque étape réduit les erreurs et permet les rappels par lot.")},
    {ic:"chart",h:_("Data","Données"),p:_("Productivity, stock accuracy and dock times measured automatically.","Productivité, exactitude des stocks et temps de quai mesurés automatiquement.")}]},
   {l:"big",kick:_("Simple payback","Retour sur investissement simple"),big:_("Payback (years) = investment ÷ annual savings","Retour (années) = investissement ÷ économies annuelles"),sub:_("A pick-to-light system costs €180,000 and saves 4 pickers at €9,000 a year each: €36,000 a year, a 5-year payback. Automation pays when volumes are high and stable; seasonal peaks and frequent product changes weaken the case.","Un système de prélèvement guidé par la lumière coûte 180 000 € et économise 4 préparateurs à 9 000 € par an chacun : 36 000 € par an, retour en 5 ans. L’automatisation paie quand les volumes sont élevés et stables ; les pics saisonniers et les changements fréquents de produits affaiblissent le dossier.")}
  ]},
  {k:"num",q:_("A WMS costs €60,000 plus €8,000 a year in licences. It saves €22,000 a year in errors and labour. What is the simple payback, in years? (One decimal.)","Un WMS coûte 60 000 € plus 8 000 € par an de licences. Il économise 22 000 € par an en erreurs et main-d’œuvre. Quel est le retour sur investissement simple, en années ? (Une décimale.)"),a:4.3,tol:0.05,unit:_("years","ans"),h:_("Net annual saving = 22,000 − 8,000.","Économie annuelle nette = 22 000 − 8 000.")
   ,w:_("60,000 ÷ 14,000 ≈ 4.3 years. Forgetting the licence fee would show 2.7 years.","60 000 ÷ 14 000 ≈ 4,3 ans. Oublier les licences afficherait 2,7 ans.")},
  {k:"order",q:_("Put Atlas’s warehouse modernisation steps in a sensible order.","Remettez dans un ordre logique les étapes de modernisation de l’entrepôt d’Atlas."),items:_(["Clean master data: product dimensions, locations, lots","Implement a WMS with barcode scanning","Re-slot fast movers using WMS pick data","Measure productivity for six months","Only then evaluate automation for the busiest flows"],["Fiabiliser les données de base : dimensions, emplacements, lots","Déployer un WMS avec scan des codes-barres","Réimplanter les références rapides grâce aux données du WMS","Mesurer la productivité pendant six mois","Seulement ensuite étudier l’automatisation des flux les plus chargés"]),w:_("Automating a disorganised warehouse makes the disorder faster and more expensive.","Automatiser un entrepôt désorganisé rend le désordre plus rapide et plus coûteux.")}
 ]});
}

/* ---------- Risk & Resilience: two more lessons ---------- */
if(C.sr){const c=C.sr;
 mod(c,"srm3").lessons.push({id:"srm3l3",min:10,t:_("Early warning: watching the signals","Alerte précoce : surveiller les signaux"),
  goals:_(["Choose leading indicators of supplier trouble","Set alert thresholds","Turn an alert into an action"],["Choisir des indicateurs avancés de difficultés fournisseurs","Fixer des seuils d’alerte","Transformer une alerte en action"]),
  steps:[
  {k:"vis",v:"deck",h:_("Most disruptions send signals first","La plupart des ruptures envoient d’abord des signaux"),
   slides:[
   {l:"icons",h:_("Leading indicators","Indicateurs avancés"),items:[
    {ic:"chart",h:_("Falling OTIF","OTIF en baisse"),p:_("Three months of decline often precedes a failure.","Trois mois de baisse précèdent souvent une défaillance.")},
    {ic:"clock",h:_("Longer quoted lead times","Délais annoncés plus longs"),p:_("The supplier is losing capacity or raw materials.","Le fournisseur perd de la capacité ou des matières.")},
    {ic:"alert",h:_("News and weather","Actualité et météo"),p:_("Strikes, floods, export bans, sanctions in a supplier’s region.","Grèves, inondations, interdictions d’export, sanctions dans la région du fournisseur.")},
    {ic:"bank",h:_("Payment behaviour","Comportement de paiement"),p:_("Requests for earlier payment or prepayment.","Demandes de paiement anticipé ou d’acompte.")}]},
   {l:"flow",h:_("From signal to action","Du signal à l’action"),steps:[
    {h:_("Threshold","Seuil"),p:_("OTIF below 85% two months running, or lead time up 30%.","OTIF sous 85 % deux mois de suite, ou délai en hausse de 30 %.")},
    {h:_("Owner alerted","Responsable alerté"),p:_("The category buyer, within a day.","L’acheteur de la famille, sous un jour.")},
    {h:_("Pre-agreed response","Réponse convenue d’avance"),p:_("Call the supplier, raise safety stock, warm up the second source.","Appeler le fournisseur, relever le stock de sécurité, activer la seconde source.")}]}
  ]},
  {k:"num",q:_("The film printer’s OTIF was 96%, 91%, 86% and 81% over four months. If the decline continues at the same pace, what will it be next month, in percent?","L’OTIF de l’imprimeur de film a été de 96 %, 91 %, 86 % et 81 % sur quatre mois. Si la baisse continue au même rythme, quel sera-t-il le mois prochain, en pourcentage ?"),a:76,tol:0,unit:_("%","%"),w:_("Down 5 points a month: 76%. The 85% threshold was crossed at 81%; action should already have started.","Moins 5 points par mois : 76 %. Le seuil de 85 % a été franchi à 81 % ; l’action aurait déjà dû commencer.")},
  {k:"sort",q:_("Signal or noise?","Signal ou bruit ?"),cats:_(["Act on it","Watch only"],["Agir","Surveiller seulement"]),
   items:[[_("A supplier’s quoted lead time jumps from 4 to 7 weeks","Le délai annoncé d’un fournisseur passe de 4 à 7 semaines"),0],[_("One late delivery after a public holiday","Une livraison en retard après un jour férié"),1],[_("The cocoa-exporting port announces an indefinite strike","Le port exportateur de cacao annonce une grève illimitée"),0],[_("A supplier changes its logo","Un fournisseur change de logo"),1],[_("A sole supplier asks for 50% prepayment","Un fournisseur unique demande 50 % d’acompte"),0]],
   w:_("Act when a signal touches a critical item and has a plausible link to supply failure.","Agissez quand un signal touche un article critique et a un lien plausible avec une défaillance.")}
 ]});
 mod(c,"srm4").lessons.push({id:"srm4l3",min:11,t:_("Answering customer due diligence requests","Répondre aux demandes de vigilance des clients"),
  goals:_(["Recognise what EU customers typically ask for","Build a reusable response pack","Avoid answers that create liability"],["Reconnaître ce que demandent en général les clients européens","Constituer un dossier de réponse réutilisable","Éviter les réponses qui engagent la responsabilité"]),
  steps:[
  {k:"vis",v:"deck",h:_("One pack, many questionnaires","Un dossier, de nombreux questionnaires"),
   slides:[
   {l:"icons",h:_("What Atlas’s French and Spanish customers ask for","Ce que demandent les clients français et espagnols d’Atlas"),items:[
    {ic:"doc",h:_("Policies","Politiques"),p:_("Code of conduct signed, human rights and environmental policy.","Code de conduite signé, politique droits humains et environnement.")},
    {ic:"search",h:_("Self-assessment questionnaire","Questionnaire d’auto-évaluation"),p:_("Often on a shared platform, refreshed every year.","Souvent sur une plateforme partagée, renouvelé chaque année.")},
    {ic:"check",h:_("Social audit","Audit social"),p:_("A recognised audit scheme, with a corrective action plan.","Un référentiel d’audit reconnu, avec plan d’actions correctives.")},
    {ic:"globe",h:_("Traceability data","Données de traçabilité"),p:_("Origins of cocoa and palm oil, plot geolocation where the EUDR applies.","Origines du cacao et de l’huile de palme, géolocalisation des parcelles quand l’EUDR s’applique.")}]},
   {l:"flow",h:_("Building the response pack","Constituer le dossier de réponse"),steps:[
    {h:_("Collect","Rassembler"),p:_("Policies, certificates, latest audit, key figures, supplier map.","Politiques, certificats, dernier audit, chiffres clés, carte fournisseurs.")},
    {h:_("Assign owners","Désigner les responsables"),p:_("HR, quality, purchasing and HSE each own their answers and evidence.","RH, qualité, achats et HSE sont chacun responsables de leurs réponses et preuves.")},
    {h:_("Review before sending","Relire avant d’envoyer"),p:_("One person checks every answer against the evidence.","Une personne vérifie chaque réponse au regard des preuves.")},
    {h:_("Refresh","Actualiser"),p:_("Every year, and after any incident or audit.","Chaque année, et après tout incident ou audit.")}]}
  ]},
  {k:"order",q:_("Put the steps of answering a new customer questionnaire in order.","Remettez dans l’ordre les étapes de réponse à un nouveau questionnaire client."),items:_(["Log the request and its deadline","Map each question to an owner and existing evidence","Draft answers, flagging gaps honestly","Review answers against the evidence","Submit and file a copy in the response pack"],["Enregistrer la demande et son échéance","Associer chaque question à un responsable et à une preuve existante","Rédiger les réponses en signalant honnêtement les écarts","Relire les réponses au regard des preuves","Envoyer et archiver une copie dans le dossier de réponse"]),w:_("The filed copy makes the next questionnaire much faster and keeps answers consistent across customers.","La copie archivée accélère beaucoup le questionnaire suivant et garde des réponses cohérentes d’un client à l’autre.")},
  {k:"mcq",q:_("A question asks: “Is there any child labour in your supply chain?” Atlas has mapped Tier 1 only. What is the best answer?","Une question demande : « Y a-t-il du travail des enfants dans votre chaîne d’approvisionnement ? » Atlas n’a cartographié que le rang 1. Quelle est la meilleure réponse ?"),o:_(["“No, none at all in our supply chain”","“None found at Tier 1 in audits; cocoa mapping beyond Tier 1 is due in June”","Leave the question blank until the mapping work is complete","“Not applicable to our business”"],["« Non, aucun dans notre chaîne d’approvisionnement »","« Aucun cas au rang 1 selon les audits ; cartographie du cacao au-delà, prévue en juin »","Laisser la question vide jusqu’à la fin des travaux de cartographie","« Sans objet pour notre activité »"]),a:1,w:_("An absolute “no” cannot be supported and creates liability if a case surfaces. State what you know, how you know it, and what you are doing next.","Un « non » absolu n’est pas étayé et engage la responsabilité si un cas apparaît. Dites ce que vous savez, comment vous le savez, et ce que vous faites ensuite.")}
 ]});
}
})();
