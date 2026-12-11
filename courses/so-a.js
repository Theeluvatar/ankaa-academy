/* Supply chain course 3 — Sourcing and Supplier Relationships. Modules 1–3. */
(function(){
const _=(en,fr)=>({en,fr});
const M = window.SOM = window.SOM || [];

M[0] = {id:"som1", t:_("The role of purchasing","Le rôle des achats"),
lessons:[
{id:"som1l1",min:11,t:_("Why purchasing moves profit","Pourquoi les achats font bouger le résultat"),
 goals:_(["Calculate the profit leverage of a purchasing saving","Describe purchasing’s strategic role","Tell price from total cost"],["Calculer l’effet de levier d’une économie d’achat sur le résultat","Décrire le rôle stratégique des achats","Distinguer prix et coût total"]),
 steps:[
 {k:"vis",v:"deck",h:_("Every euro saved goes straight to profit","Chaque euro économisé va directement au résultat"),
  intro:_("Atlas Foods buys about 60% of its revenue in flour, oil, sugar, cocoa, packaging, transport and services. You have just been appointed category buyer.","Atlas Foods achète environ 60 % de son chiffre d’affaires en farine, huile, sucre, cacao, emballages, transport et services. Vous venez d’être nommé acheteur famille."),
  slides:[
  {l:"flow",h:_("The profit leverage effect, worked","L’effet de levier sur le résultat, exemple résolu"),steps:[
    {h:_("Starting point","Point de départ"),p:_("Revenue €100m, purchases €60m, net profit €5m (5% margin).","Chiffre d’affaires 100 M€, achats 60 M€, résultat net 5 M€ (marge 5 %).")},
    {h:_("A 2% purchasing saving","Une économie d’achat de 2 %"),p:_("2% × €60m = €1.2m. Profit rises to €6.2m: +24%.","2 % × 60 M€ = 1,2 M€. Le résultat passe à 6,2 M€ : +24 %.")},
    {h:_("The sales equivalent","L’équivalent en ventes"),p:_("At a 5% margin, earning €1.2m more needs €24m more sales: +24% revenue.","Avec 5 % de marge, gagner 1,2 M€ de plus demande 24 M€ de ventes en plus : +24 % de chiffre d’affaires.")}]},
  {l:"icons",h:_("Four things purchasing manages, not only price","Quatre choses que gèrent les achats, pas seulement le prix"),items:[
    {ic:"coin",h:_("Total cost","Coût total"),p:_("Price plus freight, duties, quality, stock and risk.","Prix plus transport, droits, qualité, stock et risque.")},
    {ic:"alert",h:_("Supply risk","Risque d’approvisionnement"),p:_("Single sources, fragile regions, capacity shortages.","Sources uniques, régions fragiles, pénuries de capacité.")},
    {ic:"search",h:_("Innovation","Innovation"),p:_("Suppliers bring new packaging, recipes, processes.","Les fournisseurs apportent emballages, recettes, procédés nouveaux.")},
    {ic:"leaf",h:_("Responsibility","Responsabilité"),p:_("Labour, emissions and deforestation in the supply chain are Atlas’s risks too.","Le travail, les émissions et la déforestation chez les fournisseurs sont aussi les risques d’Atlas.")}]},
  {l:"big",kick:_("Make or buy","Faire ou acheter"),big:_("Break-even volume = fixed cost of making ÷ (purchase price − variable cost of making)","Volume d’équilibre = coût fixe de fabrication ÷ (prix d’achat − coût variable de fabrication)"),sub:_("Above that volume, making is cheaper on cost alone. The decision also weighs core competence, control, capacity and risk.","Au-delà de ce volume, fabriquer coûte moins cher sur le seul critère du coût. La décision pèse aussi le cœur de métier, le contrôle, la capacité et le risque.")}
 ]},
 {k:"num",q:_("Revenue €80m, purchases €48m, net profit €4m. Purchasing cuts costs by 3%. By what percentage does profit rise?","Chiffre d’affaires 80 M€, achats 48 M€, résultat net 4 M€. Les achats réduisent les coûts de 3 %. De combien de pourcents le résultat augmente-t-il ?"),a:36,tol:0.1,unit:_("%","%"),h:_("3% of €48m, then compare with €4m.","3 % de 48 M€, puis comparez à 4 M€."),w:_("€1.44m ÷ €4m = +36%.","1,44 M€ ÷ 4 M€ = +36 %.")},
 {k:"num",q:_("Same company. How much extra revenue would deliver the same profit increase at a 5% margin, in € millions? (One decimal.)","Même entreprise. Quel chiffre d’affaires supplémentaire donnerait la même hausse de résultat avec une marge de 5 %, en millions d’euros ? (Une décimale.)"),a:28.8,tol:0.05,unit:_("€m","M€"),w:_("€1.44m ÷ 0.05 = €28.8m, or 36% more sales.","1,44 M€ ÷ 0,05 = 28,8 M€, soit 36 % de ventes en plus.")},
 {k:"num",q:_("Atlas buys printed sleeves at €0.08 each. Printing in-house would cost €40,000 a year in fixed costs plus €0.06 per sleeve. Above what annual volume is making cheaper?","Atlas achète des fourreaux imprimés à 0,08 € pièce. Les imprimer en interne coûterait 40 000 € de frais fixes par an plus 0,06 € par fourreau. Au-delà de quel volume annuel fabriquer est-il moins cher ?"),a:2000000,tol:0,unit:_("sleeves","fourreaux"),w:_("40,000 ÷ 0.02 = 2,000,000 sleeves. Atlas uses 1.2 million a year, so buying stays cheaper.","40 000 ÷ 0,02 = 2 000 000 de fourreaux. Atlas en utilise 1,2 million par an : acheter reste moins cher.")}
 ]},

{id:"som1l2",min:10,t:_("The procure-to-pay cycle","Le cycle procure-to-pay"),
 goals:_(["Describe the steps from need to payment","Explain the three-way match","Spot the control failures that cause fraud and losses"],["Décrire les étapes du besoin au paiement","Expliquer le rapprochement à trois voies","Repérer les défauts de contrôle qui causent fraude et pertes"]),
 steps:[
 {k:"vis",v:"deck",h:_("From a need to a paid invoice","D’un besoin à une facture payée"),
  slides:[
  {l:"flow",h:_("Seven steps","Sept étapes"),steps:[
    {h:_("Need","Besoin"),p:_("A purchase requisition, or an MRP planned order.","Une demande d’achat, ou un ordre planifié du MRP.")},
    {h:_("Sourcing","Sourcing"),p:_("Choose the supplier, or use an existing contract.","Choisir le fournisseur, ou utiliser un contrat existant.")},
    {h:_("Purchase order","Bon de commande"),p:_("The legal commitment: item, quantity, price, date, terms.","L’engagement juridique : article, quantité, prix, date, conditions.")},
    {h:_("Receipt","Réception"),p:_("Goods received note; quality check.","Bon de réception ; contrôle qualité.")},
    {h:_("Invoice","Facture"),p:_("The supplier bills.","Le fournisseur facture.")},
    {h:_("Three-way match","Rapprochement à trois voies"),p:_("Order, receipt and invoice must agree on quantity and price.","Commande, réception et facture doivent concorder en quantité et en prix.")},
    {h:_("Payment","Paiement"),p:_("On the agreed terms, such as 60 days.","Aux conditions convenues, par exemple 60 jours.")}]},
  {l:"icons",h:_("Where control fails","Où le contrôle échoue"),items:[
    {ic:"x",h:_("Maverick buying","Achats sauvages"),p:_("Buying outside contracts: higher prices, no checks.","Acheter hors contrat : prix plus élevés, aucun contrôle.")},
    {ic:"doc",h:_("Order after invoice","Commande après facture"),p:_("The commitment was made before anyone approved it.","L’engagement a été pris avant toute approbation.")},
    {ic:"eye",h:_("No segregation of duties","Pas de séparation des tâches"),p:_("The same person creates the supplier, orders and approves payment.","La même personne crée le fournisseur, commande et valide le paiement.")},
    {ic:"bank",h:_("Unchecked bank changes","Changements de RIB non vérifiés"),p:_("The classic fraud: a fake email asks to change the supplier’s bank account.","La fraude classique : un faux e-mail demande de changer le compte bancaire du fournisseur.")}]}
 ]},
 {k:"order",q:_("Put the procure-to-pay steps in order.","Remettez les étapes du procure-to-pay dans l’ordre."),items:_(["Purchase requisition approved","Purchase order sent","Goods received and checked","Invoice received","Three-way match","Payment"],["Demande d’achat approuvée","Bon de commande envoyé","Marchandises reçues et contrôlées","Facture reçue","Rapprochement à trois voies","Paiement"]),w:_("The order must exist before the supplier delivers. An invoice with no order behind it is a red flag.","La commande doit exister avant la livraison. Une facture sans commande est un signal d’alerte.")},
 {k:"num",q:_("Order: 1,000 kg of sugar at €0.90. Receipt: 960 kg. Invoice: 1,000 kg at €0.92. How much should Atlas pay, in euros?","Commande : 1 000 kg de sucre à 0,90 €. Réception : 960 kg. Facture : 1 000 kg à 0,92 €. Combien Atlas doit-il payer, en euros ?"),a:864,tol:0,unit:_("€","€"),h:_("Pay what was received, at the price that was ordered.","Payez ce qui a été reçu, au prix commandé.")
  ,w:_("960 × €0.90 = €864. The invoice of €920 is blocked until the supplier issues a credit note for €56.","960 × 0,90 € = 864 €. La facture de 920 € est bloquée jusqu’à un avoir de 56 € du fournisseur.")},
 {k:"spot",q:_("Which line of this audit note reveals the most serious control weakness?","Quelle ligne de cette note d’audit révèle la faiblesse de contrôle la plus grave ?"),
  sents:_(["Average payment time is 58 days against 60 agreed.","Twelve invoices last quarter had no purchase order.","The same buyer created two new suppliers and approved their first payments.","Three deliveries arrived a day late."],["Le délai moyen de paiement est de 58 jours pour 60 convenus.","Douze factures du dernier trimestre n’avaient pas de bon de commande.","Le même acheteur a créé deux nouveaux fournisseurs et validé leurs premiers paiements.","Trois livraisons sont arrivées avec un jour de retard."]),a:[2],
  w:_("Creating a supplier and approving its payments is the textbook set-up for fictitious-vendor fraud. Missing orders are a problem too, but less dangerous.","Créer un fournisseur et valider ses paiements est le schéma classique de la fraude au faux fournisseur. Les commandes manquantes posent aussi problème, mais sont moins dangereuses.")}
 ]}
],
quiz:[
 {q:_("Purchases 50% of revenue, margin 4%. A 1% purchasing saving raises profit by…","Achats 50 % du CA, marge 4 %. Une économie d’achat de 1 % augmente le résultat de…"),o:_(["1%","4%","12.5%","50%"],["1 %","4 %","12,5 %","50 %"]),a:2,w:_("0.5% of revenue ÷ 4% = 12.5%.","0,5 % du CA ÷ 4 % = 12,5 %.")},
 {q:_("Buy at €5; make at €20,000 fixed + €3 per unit. Break-even?","Acheter à 5 € ; fabriquer à 20 000 € de fixe + 3 € par unité. Équilibre ?"),o:_(["4,000","10,000","6,667","2,500"],["4 000","10 000","6 667","2 500"]),a:1,w:_("20,000 ÷ 2 = 10,000.","20 000 ÷ 2 = 10 000.")},
 {q:_("The three-way match compares…","Le rapprochement à trois voies compare…"),o:_(["Three quotes","Order, receipt and invoice","Budget, forecast and actual","Three suppliers"],["Trois devis","Commande, réception et facture","Budget, prévision et réel","Trois fournisseurs"]),a:1,w:_("Quantity and price must agree.","Quantités et prix doivent concorder.")},
 {q:_("“Maverick buying” means…","Les « achats sauvages » désignent…"),o:_(["Aggressive negotiation with suppliers","Buying outside agreed contracts and processes","Buying abroad to get lower prices","Spot buying of commodities"],["Une négociation agressive avec les fournisseurs","Acheter hors des contrats et processus convenus","Acheter à l’étranger pour payer moins cher","L’achat spot de matières premières"]),a:1,w:_("It loses negotiated prices and controls.","On perd prix négociés et contrôles.")},
 {q:_("Best defence against bank-detail fraud?","Meilleure défense contre la fraude au changement de RIB ?"),o:_(["Pay suppliers faster to reduce disputes","Confirm any change by calling a known contact on a known line","Accept changes by email if the logo matches","Pay by cheque instead of bank transfer"],["Payer plus vite pour réduire les litiges","Confirmer tout changement en appelant un contact connu au numéro connu","Accepter les changements par e-mail si le logo correspond","Payer par chèque plutôt que par virement"]),a:1,w:_("Never use contact details from the request itself.","Jamais les coordonnées fournies dans la demande elle-même.")}
]};

M[1] = {id:"som2", t:_("Spend analysis, Kraljic and category strategy","Analyse des dépenses, Kraljic et stratégie par famille"),
lessons:[
{id:"som2l1",min:11,t:_("Spend analysis","L’analyse des dépenses"),
 goals:_(["Build a spend cube","Find consolidation opportunities","Read a spend Pareto"],["Construire un cube de dépenses","Trouver des pistes de consolidation","Lire un Pareto des dépenses"]),
 steps:[
 {k:"vis",v:"deck",h:_("You cannot manage what you have not mapped","On ne gère pas ce qu’on n’a pas cartographié"),
  slides:[
  {l:"flow",h:_("The spend cube","Le cube de dépenses"),steps:[
    {h:_("What","Quoi"),p:_("Spend by category: flour, oil, packaging, transport, IT, services.","Dépenses par famille : farine, huile, emballages, transport, informatique, services.")},
    {h:_("From whom","À qui"),p:_("By supplier, with duplicates and subsidiaries merged.","Par fournisseur, doublons et filiales regroupés.")},
    {h:_("Who buys","Qui achète"),p:_("By site or department.","Par site ou service.")},
    {h:_("Clean, classify, analyse","Nettoyer, classer, analyser"),p:_("Most of the work is cleaning: the same supplier spelled five ways, invoices with no category.","L’essentiel du travail est le nettoyage : un même fournisseur écrit de cinq façons, des factures sans famille.")}]},
  {l:"bars",h:_("Atlas packaging spend by supplier (k€)","Dépenses d’emballage d’Atlas par fournisseur (k€)"),rows:[
    {lab:_("Supplier A (film)","Fournisseur A (film)"),v:1450,val:_("1,450","1 450")},{lab:_("Supplier B (film)","Fournisseur B (film)"),v:620,val:_("620","620")},{lab:_("Supplier C (cartons)","Fournisseur C (cartons)"),v:540,val:_("540","540")},{lab:_("Supplier D (film)","Fournisseur D (film)"),v:210,val:_("210","210")},{lab:_("11 other suppliers","11 autres fournisseurs"),v:380,val:_("380","380")}],
   note:_("Total €3.2m across 15 suppliers. Three film suppliers buy the same type of film at prices that differ by up to 11%.","Total 3,2 M€ auprès de 15 fournisseurs. Trois fournisseurs de film vendent le même type de film à des prix qui varient jusqu’à 11 %.")}
 ]},
 {k:"num",q:_("Film spend with suppliers B and D (€830k) is moved to supplier A at a price 6% lower than they charged. What is the annual saving, in euros?","Les achats de film chez B et D (830 k€) passent chez A à un prix inférieur de 6 % au leur. Quelle est l’économie annuelle, en euros ?"),a:49800,tol:0,unit:_("€","€"),w:_("6% × €830,000 = €49,800. The trade-off is a heavier dependence on supplier A, which module 5 deals with.","6 % × 830 000 € = 49 800 €. La contrepartie est une dépendance plus forte envers A, traitée au module 5.")},
 {k:"num",q:_("What share of packaging spend goes to the top three suppliers, in percent? (One decimal.)","Quelle part des dépenses d’emballage va aux trois premiers fournisseurs, en pourcentage ? (Une décimale.)"),a:81.6,tol:0.1,unit:_("%","%"),w:_("(1,450 + 620 + 540) ÷ 3,200 = 81.6%.","(1 450 + 620 + 540) ÷ 3 200 = 81,6 %.")},
 {k:"mcq",q:_("Invoices from “Emballages Atlantique SARL”, “Emb. Atlantique” and “EMBALLAGE ATLANTIQUE” appear as three suppliers. What is the first step?","Les factures de « Emballages Atlantique SARL », « Emb. Atlantique » et « EMBALLAGE ATLANTIQUE » apparaissent comme trois fournisseurs. Quelle est la première étape ?"),o:_(["Negotiate with each of them separately","Cleanse and merge them into one supplier record first","Delete two of the records at random","Ignore them, as the amounts are small"],["Négocier avec chacun séparément","Les nettoyer et les fusionner en une fiche unique d’abord","Supprimer deux des fiches au hasard","Les ignorer, car les montants concernés sont faibles"]),a:1,w:_("Unmerged suppliers hide your real weight with them, and your negotiating power.","Des fournisseurs non fusionnés masquent votre poids réel chez eux, et votre pouvoir de négociation.")}
 ]},

{id:"som2l2",min:12,t:_("The Kraljic matrix","La matrice de Kraljic"),
 goals:_(["Position categories on profit impact and supply risk","Choose a strategy for each quadrant","Recognise the supplier’s view"],["Positionner les familles selon l’impact sur le résultat et le risque d’approvisionnement","Choisir une stratégie par quadrant","Prendre en compte le point de vue du fournisseur"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two questions per category","Deux questions par famille"),
  slides:[
  {l:"compare",neutral:true,h:_("The two axes","Les deux axes"),
   left:{h:_("Profit impact","Impact sur le résultat"),items:_(["Spend volume and share of product cost","Effect on quality and growth"],["Volume de dépenses et part du coût du produit","Effet sur la qualité et la croissance"])},
   right:{h:_("Supply risk","Risque d’approvisionnement"),items:_(["Number of qualified suppliers, switching cost","Scarcity, geography, regulation"],["Nombre de fournisseurs qualifiés, coût de changement","Rareté, géographie, réglementation"])}},
  {l:"icons",h:_("Four quadrants","Quatre quadrants"),items:[
    {ic:"scale",h:_("Leverage: high impact, low risk","Levier : impact fort, risque faible"),p:_("Flour, cartons. Compete suppliers, tender, consolidate volume.","Farine, cartons. Mettre en concurrence, appel d’offres, consolider.")},
    {ic:"target",h:_("Strategic: high impact, high risk","Stratégique : impact fort, risque fort"),p:_("Cocoa, printed film with Atlas branding. Long-term partnership, joint planning.","Cacao, film imprimé à la marque Atlas. Partenariat long terme, planification conjointe.")},
    {ic:"alert",h:_("Bottleneck: low impact, high risk","Goulot : impact faible, risque fort"),p:_("A specific flavouring from one producer. Secure supply: stock, second source, redesign.","Un arôme spécifique d’un seul producteur. Sécuriser : stock, seconde source, reformulation.")},
    {ic:"check",h:_("Non-critical: low impact, low risk","Non critique : impact faible, risque faible"),p:_("Office supplies, cleaning products. Simplify: catalogues, purchasing cards.","Fournitures de bureau, produits de nettoyage. Simplifier : catalogues, cartes d’achat.")}]},
  {l:"big",kick:_("The other side of the table","L’autre côté de la table"),big:_("A category you see as leverage may be a nuisance account for the supplier.","Une famille que vous voyez comme levier peut être un client négligeable pour le fournisseur."),sub:_("Supplier preferencing asks how attractive your account is to them. If Atlas is tiny for a global cocoa trader, a “leverage” strategy will not work.","L’analyse des préférences fournisseur demande à quel point votre compte les intéresse. Si Atlas est minuscule pour un négociant mondial de cacao, une stratégie « levier » ne marchera pas.")}
 ]},
 {k:"sort",q:_("Place each Atlas category in its Kraljic quadrant.","Placez chaque famille d’Atlas dans son quadrant de Kraljic."),cats:_(["Leverage","Strategic","Bottleneck","Non-critical"],["Levier","Stratégique","Goulot","Non critique"]),
  items:[[_("Wheat flour, €12m, eight mills qualified","Farine de blé, 12 M€, huit minoteries qualifiées"),0],[_("Cocoa, €3m, prices volatile, few certified sources","Cacao, 3 M€, prix volatils, peu de sources certifiées"),1],[_("A patented date flavouring from one producer, €40k","Un arôme de datte breveté d’un seul producteur, 40 k€"),2],[_("Office stationery, €25k","Fournitures de bureau, 25 k€"),3],[_("Road transport in Morocco, €4m, many carriers","Transport routier au Maroc, 4 M€, nombreux transporteurs"),0]],
  w:_("The quadrant drives the effort: tenders for leverage, partnerships for strategic, security for bottleneck, automation for non-critical.","Le quadrant oriente l’effort : appels d’offres pour le levier, partenariats pour le stratégique, sécurisation pour le goulot, automatisation pour le non critique.")},
 {k:"mcq",q:_("Atlas’s new biscuit uses a speciality oil available from two producers, both in one region exposed to drought. Spend is €300k. Which strategy fits?","Le nouveau biscuit d’Atlas utilise une huile spéciale disponible chez deux producteurs, tous deux dans une région exposée à la sécheresse. Dépense : 300 k€. Quelle stratégie convient ?"),
  o:_(["Run an aggressive tender to cut the price","Bottleneck item: secure stock and qualify an alternative oil or recipe","Ignore it, as €300k is a small share of spend","Buy it through a purchasing card to save processing time"],["Lancer un appel d’offres agressif pour baisser le prix","Un goulot : sécuriser du stock et qualifier une huile ou recette alternative","L’ignorer, 300 k€ est une faible part des achats","L’acheter par carte d’achat pour gagner du temps"]),a:1,
  w:_("Low spend, high risk. Pushing price could make the supplier deprioritise Atlas when supply is short.","Dépense faible, risque élevé. Pousser le prix pourrait amener le fournisseur à déprioriser Atlas en cas de pénurie.")}
 ]},

{id:"som2l3",min:11,t:_("Building a category strategy","Construire une stratégie par famille"),
 goals:_(["Follow the steps of a category plan","Analyse the supply market","Write the strategy for Atlas’s printed film"],["Suivre les étapes d’un plan par famille","Analyser le marché fournisseur","Rédiger la stratégie du film imprimé d’Atlas"]),
 steps:[
 {k:"vis",v:"deck",h:_("From analysis to a three-year plan","De l’analyse à un plan sur trois ans"),
  slides:[
  {l:"flow",h:_("Six steps","Six étapes"),steps:[
    {h:_("1. Profile the category","1. Profiler la famille"),p:_("Spend, specifications, users, current contracts, pain points.","Dépenses, spécifications, utilisateurs, contrats actuels, irritants.")},
    {h:_("2. Analyse the market","2. Analyser le marché"),p:_("Suppliers, capacity, cost drivers, price trends, power balance.","Fournisseurs, capacités, facteurs de coût, tendances de prix, rapport de force.")},
    {h:_("3. Position","3. Positionner"),p:_("Kraljic quadrant and supplier preferencing.","Quadrant de Kraljic et préférences fournisseur.")},
    {h:_("4. Choose the strategy","4. Choisir la stratégie"),p:_("Number of suppliers, contract length, sourcing region, specification changes.","Nombre de fournisseurs, durée des contrats, région d’achat, évolution des spécifications.")},
    {h:_("5. Implement","5. Mettre en œuvre"),p:_("Tender, negotiate, contract, transition.","Appel d’offres, négociation, contrat, transition.")},
    {h:_("6. Manage and review","6. Piloter et revoir"),p:_("KPIs, supplier reviews, annual refresh.","Indicateurs, revues fournisseurs, mise à jour annuelle.")}]},
  {l:"flow",h:_("Cost breakdown of printed film (should-cost)","Décomposition du coût du film imprimé (coût cible)"),steps:[
    {h:_("Polymer resin","Résine polymère"),p:_("About 55% of price. Follows oil and polymer indices.","Environ 55 % du prix. Suit les indices pétrole et polymère.")},
    {h:_("Inks and adhesives","Encres et adhésifs"),p:_("About 10%.","Environ 10 %.")},
    {h:_("Conversion","Transformation"),p:_("Energy, labour, machine time: about 25%.","Énergie, main-d’œuvre, temps machine : environ 25 %.")},
    {h:_("Supplier margin and logistics","Marge fournisseur et logistique"),p:_("About 10%.","Environ 10 %.")}]},
  {l:"big",kick:_("Why break down the cost","Pourquoi décomposer le coût"),big:_("You negotiate the parts you can influence and index the parts you cannot.","On négocie ce qu’on peut influencer et on indexe ce qu’on ne peut pas."),sub:_("Resin price is set by the market: tie it to an index. Conversion cost and margin are where negotiation and process improvement pay off.","Le prix de la résine est fixé par le marché : on l’indexe. Le coût de transformation et la marge sont là où négociation et amélioration de procédé rapportent.")}
 ]},
 {k:"num",q:_("Film costs €4.00 per kg and resin is 55% of it. Resin prices fall 10%. If the price is fully indexed on the resin share, what is the new film price per kg?","Le film coûte 4,00 € le kg et la résine en représente 55 %. Le prix de la résine baisse de 10 %. Si le prix est indexé sur la part résine, quel est le nouveau prix du film au kg ?"),a:3.78,tol:0.005,unit:_("€/kg","€/kg"),w:_("Resin share €2.20 falls by €0.22: €4.00 − 0.22 = €3.78.","La part résine de 2,20 € baisse de 0,22 € : 4,00 − 0,22 = 3,78 €.")},
 {k:"fill",q:_("Complete the strategy summary for Atlas’s printed film.","Complétez la synthèse de stratégie du film imprimé d’Atlas."),
  text:_("Position: {0} (high spend, branded film needs printing cylinders and quality approval). Strategy: reduce from three suppliers to {1}, with a {2}-year contract, resin price {3}, and a joint target to cut conversion cost.","Positionnement : {0} (dépense forte, le film à la marque exige des cylindres d’impression et une homologation qualité). Stratégie : passer de trois fournisseurs à {1}, avec un contrat de {2} ans, un prix de résine {3}, et un objectif commun de baisse du coût de transformation."),
  bank:_(["strategic","two","three","indexed","non-critical","one","fixed for three years"],["stratégique","deux","trois","indexé","non critique","un","fixe sur trois ans"]),a:[0,1,2,3],
  w:_("Two suppliers keep competition and a fallback; one would maximise volume discount but create a single point of failure.","Deux fournisseurs gardent la concurrence et une solution de repli ; un seul maximiserait la remise mais créerait un point de défaillance unique.")}
 ]}
],
quiz:[
 {q:_("Kraljic’s two axes are…","Les deux axes de Kraljic sont…"),o:_(["Price and quality","Profit impact and supply risk","Volume and frequency","Cost and lead time"],["Prix et qualité","Impact sur le résultat et risque d’appro.","Volume et fréquence d’achat","Coût total et délai de livraison"]),a:1,w:_("Importance and complexity of supply.","Importance et complexité de l’approvisionnement.")},
 {q:_("Typical strategy for leverage items?","Stratégie type pour les articles levier ?"),o:_(["Long-term partnership","Tendering and volume consolidation","Securing buffer stock","Automating the purchase orders"],["Un partenariat de long terme","Mise en concurrence et regroupement des volumes","Sécuriser un stock tampon","Automatiser entièrement les commandes"]),a:1,w:_("Many suppliers, high spend.","Beaucoup de fournisseurs, dépense forte.")},
 {q:_("A cheap, single-source item that can stop production is…","Un article bon marché, en source unique, qui peut arrêter la production est…"),o:_(["Leverage","Strategic","Bottleneck","Non-critical"],["Levier","Stratégique","Goulot","Non critique"]),a:2,w:_("Low impact, high risk.","Impact faible, risque fort.")},
 {q:_("Why do a should-cost breakdown?","Pourquoi décomposer le coût cible ?"),o:_(["To accuse the supplier of overpricing","To negotiate controllable costs and index market-driven ones","To satisfy the external auditors","To justify a change of supplier to management"],["Pour accuser le fournisseur de surfacturer","Pour négocier les coûts maîtrisables et indexer ceux du marché","Pour satisfaire les auditeurs externes","Pour justifier un changement de fournisseur"]),a:1,w:_("Focus effort where it pays.","Concentrer l’effort là où il rapporte.")},
 {q:_("First step in spend analysis?","Première étape d’une analyse des dépenses ?"),o:_(["Negotiate with suppliers","Collect and cleanse the data","Launch a tender","Sign framework contracts"],["Négocier avec les fournisseurs","Collecter et nettoyer les données","Lancer un appel d’offres","Signer des contrats-cadres"]),a:1,w:_("Bad data, bad decisions.","Mauvaises données, mauvaises décisions.")}
]};

M[2] = {id:"som3", t:_("Selecting suppliers","Sélectionner les fournisseurs"),
lessons:[
{id:"som3l1",min:11,t:_("Specifications and tenders","Spécifications et appels d’offres"),
 goals:_(["Tell functional from technical specifications","Choose between RFI, RFQ and RFP","Run a fair tender"],["Distinguer spécifications fonctionnelles et techniques","Choisir entre RFI, RFQ et RFP","Mener un appel d’offres équitable"]),
 steps:[
 {k:"vis",v:"deck",h:_("Ask the right question to the right suppliers","Poser la bonne question aux bons fournisseurs"),
  slides:[
  {l:"compare",neutral:true,h:_("Two ways to specify","Deux façons de spécifier"),
   left:{h:_("Technical (conformance)","Technique (conformité)"),items:_(["Describes exactly what to supply: 30-micron BOPP film, this ink, this print","Easy to compare quotes; no room for supplier ideas"],["Décrit exactement quoi fournir : film BOPP de 30 microns, cette encre, cette impression","Devis faciles à comparer ; aucune place pour les idées du fournisseur"])},
   right:{h:_("Functional (performance)","Fonctionnelle (performance)"),items:_(["Describes what it must do: keep biscuits crisp 9 months, run at 120 packs a minute, be recyclable","Invites innovation; quotes are harder to compare"],["Décrit ce que cela doit faire : garder les biscuits croustillants 9 mois, passer à 120 paquets par minute, être recyclable","Ouvre à l’innovation ; devis plus difficiles à comparer"])}},
  {l:"flow",h:_("Three documents","Trois documents"),steps:[
    {h:_("RFI","RFI"),p:_("Request for information: who can do this, with what capacity and certifications?","Demande d’information : qui peut le faire, avec quelle capacité et quelles certifications ?")},
    {h:_("RFQ","RFQ"),p:_("Request for quotation: a price for a clearly specified item.","Demande de prix : un prix pour un article clairement spécifié.")},
    {h:_("RFP","RFP"),p:_("Request for proposal: a solution and a price for a need, such as outsourced warehousing.","Demande de proposition : une solution et un prix pour un besoin, comme l’externalisation d’un entrepôt.")}]},
  {l:"icons",h:_("Rules of a fair tender","Règles d’un appel d’offres équitable"),items:[
    {ic:"doc",h:_("Same information","Même information"),p:_("Every bidder gets the same specification and answers to questions.","Chaque soumissionnaire reçoit la même spécification et les mêmes réponses.")},
    {ic:"scale",h:_("Criteria set first","Critères fixés d’avance"),p:_("Weights decided before bids are opened.","Pondérations décidées avant l’ouverture des offres.")},
    {ic:"clock",h:_("Same deadline","Même échéance"),p:_("No late bids, no private extensions.","Pas d’offres tardives, pas de délais accordés en privé.")},
    {ic:"eye",h:_("Conflicts declared","Conflits déclarés"),p:_("Anyone with a link to a bidder steps out of the evaluation.","Toute personne liée à un soumissionnaire se retire de l’évaluation.")}]}
 ]},
 {k:"match",q:_("Match each need to the right document.","Associez chaque besoin au bon document."),pairs:_([["Atlas wants to know which Moroccan printers can make compostable film","RFI"],["Atlas needs a price for 200 tonnes of a defined wheat flour","RFQ"],["Atlas wants a provider to design and run its Spanish distribution","RFP"]],[["Atlas veut savoir quels imprimeurs marocains peuvent produire un film compostable","RFI"],["Atlas veut un prix pour 200 tonnes d’une farine de blé définie","RFQ"],["Atlas veut un prestataire pour concevoir et gérer sa distribution en Espagne","RFP"]]),w:_("RFI to discover, RFQ to price, RFP to compare solutions.","RFI pour découvrir, RFQ pour chiffrer, RFP pour comparer des solutions.")},
 {k:"mcq",q:_("After bids are opened, the plant manager asks to add “local supplier” as a criterion worth 20%. What do you do?","Après l’ouverture des offres, le directeur d’usine demande d’ajouter le critère « fournisseur local » pondéré à 20 %. Que faites-vous ?"),o:_(["Add it, since he is the senior stakeholder","Refuse here: criteria cannot change once bids are seen; consider it next time","Add it at a reduced weight of 10% as a compromise","Let him score all the bids alone on that new criterion"],["L’ajouter, puisqu’il est le décideur le plus haut placé","Refuser ici : les critères ne changent pas après les offres ; l’envisager ensuite","L’ajouter avec un poids réduit de 10 % en compromis","Le laisser noter seul toutes les offres sur ce nouveau critère"]),a:1,w:_("Changing criteria after seeing bids lets anyone steer the result and exposes Atlas to challenges.","Changer les critères après avoir vu les offres permet d’orienter le résultat et expose Atlas à des contestations.")}
 ]},

{id:"som3l2",min:12,t:_("Weighted scoring","La notation pondérée"),
 goals:_(["Build a weighted scoring model","Score and rank bids by hand","Test the sensitivity of the result"],["Construire une grille de notation pondérée","Noter et classer des offres à la main","Tester la sensibilité du résultat"]),
 steps:[
 {k:"vis",v:"deck",h:_("Turn judgement into a traceable decision","Transformer un jugement en décision traçable"),
  slides:[
  {l:"bars",h:_("Criteria weights for the film tender","Pondérations de l’appel d’offres film"),rows:[
    {lab:_("Price","Prix"),v:40,val:_("40%","40 %")},{lab:_("Quality","Qualité"),v:30,val:_("30%","30 %")},{lab:_("Delivery","Livraison"),v:20,val:_("20%","20 %")},{lab:_("Sustainability","Durabilité"),v:10,val:_("10%","10 %")}],
   note:_("Each bid is scored 1 to 10 per criterion. Weighted score = Σ weight × score.","Chaque offre est notée de 1 à 10 par critère. Score pondéré = Σ pondération × note.")},
  {l:"flow",h:_("Worked example","Exemple résolu"),steps:[
    {h:_("Supplier A","Fournisseur A"),p:_("Scores 8, 7, 9, 6. 0.4×8 + 0.3×7 + 0.2×9 + 0.1×6 = 3.2 + 2.1 + 1.8 + 0.6 = 7.7.","Notes 8, 7, 9, 6. 0,4×8 + 0,3×7 + 0,2×9 + 0,1×6 = 3,2 + 2,1 + 1,8 + 0,6 = 7,7.")},
    {h:_("Supplier B","Fournisseur B"),p:_("Scores 9, 6, 7, 8. 3.6 + 1.8 + 1.4 + 0.8 = 7.6.","Notes 9, 6, 7, 8. 3,6 + 1,8 + 1,4 + 0,8 = 7,6.")},
    {h:_("Reading","Lecture"),p:_("A wins by 0.1: within the margin of judgement. Check sensitivity before deciding.","A gagne de 0,1 : dans la marge d’appréciation. Vérifier la sensibilité avant de décider.")}]},
  {l:"sim",h:_("Try it: does the winner change with the weights?","Essayez : le gagnant change-t-il avec les pondérations ?"),intro:_("Supplier A scores 8, 7, 9, 6; B scores 9, 6, 7, 8. Sustainability takes whatever weight is left.","A obtient 8, 7, 9, 6 ; B 9, 6, 7, 8. La durabilité prend le poids restant."),
   inputs:[{k:"p",lab:_("Price weight (%)","Poids du prix (%)"),min:10,max:60,step:5,v:40},{k:"q",lab:_("Quality weight (%)","Poids de la qualité (%)"),min:10,max:50,step:5,v:30},{k:"d",lab:_("Delivery weight (%)","Poids de la livraison (%)"),min:0,max:40,step:5,v:20}],
   outs:[{lab:_("Sustainability weight","Poids de la durabilité"),f:"max(0,100-p-q-d)",d:0,unit:_("%","%")},{lab:_("Supplier A","Fournisseur A"),f:"(8*p+7*q+9*d+6*max(0,100-p-q-d))/100",d:2},{lab:_("Supplier B","Fournisseur B"),f:"(9*p+6*q+7*d+8*max(0,100-p-q-d))/100",d:2}],
   note:_("Keep the weights summing to 100. A close result that flips with a 5-point change in weights is a judgement call, and the file should say so.","Gardez une somme de 100. Un résultat serré qui bascule avec 5 points de pondération relève du jugement, et le dossier doit le dire.")}
 ]},
 {k:"num",q:_("Weights: price 50%, quality 30%, delivery 20%. Supplier C scores 6, 9, 8. What is its weighted score? (One decimal.)","Pondérations : prix 50 %, qualité 30 %, livraison 20 %. Le fournisseur C obtient 6, 9, 8. Quel est son score pondéré ? (Une décimale.)"),a:7.3,tol:0.01,w:_("3.0 + 2.7 + 1.6 = 7.3.","3,0 + 2,7 + 1,6 = 7,3.")},
 {k:"num",q:_("Price scoring rule: lowest price gets 10, others get 10 × lowest ÷ their price. Lowest bid is €3.60/kg. What score does a bid of €4.00/kg get?","Règle de notation du prix : le moins cher obtient 10, les autres 10 × prix le plus bas ÷ leur prix. L’offre la plus basse est à 3,60 €/kg. Quelle note obtient une offre à 4,00 €/kg ?"),a:9,tol:0.01,w:_("10 × 3.60 ÷ 4.00 = 9.0.","10 × 3,60 ÷ 4,00 = 9,0.")},
 {k:"mcq",q:_("Supplier B scores higher overall but fails the food-safety certification. What should happen?","Le fournisseur B a le meilleur score global mais n’a pas la certification de sécurité alimentaire. Que faire ?"),o:_(["Award to B anyway, as it scores highest overall","Exclude B: certification is a pass/fail gate checked before scoring","Lower B’s quality score by 2 points and re-rank","Ask B to promise to obtain it within a year"],["Attribuer quand même à B, qui a la meilleure note","Exclure B : la certification est éliminatoire, vérifiée avant notation","Baisser la note qualité de B de 2 points et reclasser","Demander à B de promettre de l’obtenir dans l’année"]),a:1,w:_("Must-haves are gates, not points. No score can compensate for an unsafe supplier.","Les exigences impératives sont des seuils, pas des points. Aucun score ne compense un fournisseur dangereux.")}
 ]},

{id:"som3l3",min:12,t:_("Total cost of ownership","Le coût total de possession"),
 goals:_(["List the cost elements beyond price","Calculate landed cost and TCO by hand","Compare a local and an imported offer"],["Lister les éléments de coût au-delà du prix","Calculer à la main coût rendu et coût total","Comparer une offre locale et une offre importée"]),
 steps:[
 {k:"vis",v:"deck",h:_("The cheapest price is often not the cheapest supplier","Le prix le plus bas n’est souvent pas le fournisseur le moins cher"),
  slides:[
  {l:"flow",h:_("Three layers of cost","Trois couches de coût"),steps:[
    {h:_("Acquisition","Acquisition"),p:_("Price, freight, insurance, duties, customs fees.","Prix, transport, assurance, droits, frais de douane.")},
    {h:_("Ownership","Possession"),p:_("Extra safety stock for long lead times, quality inspection, defects, payment terms.","Stock de sécurité supplémentaire pour les longs délais, inspection, défauts, conditions de paiement.")},
    {h:_("Post-ownership","Après usage"),p:_("Disposal, recycling, returns. Large for equipment, smaller for ingredients.","Élimination, recyclage, retours. Important pour les équipements, moindre pour les ingrédients.")}]},
  {l:"compare",neutral:true,h:_("Cocoa powder: local against imported (per kg)","Cacao en poudre : local contre importé (au kg)"),
   left:{h:_("Local distributor","Distributeur local"),items:_(["Price €2.40","Delivery €0.05","Defects and inspection €0.03","Total €2.48"],["Prix 2,40 €","Livraison 0,05 €","Défauts et inspection 0,03 €","Total 2,48 €"])},
   right:{h:_("Direct import","Import direct"),items:_(["Price €2.10, sea freight €0.15, duties €0.18","Extra safety stock for an 8-week lead time €0.06","Defects and inspection €0.04","Total €2.53"],["Prix 2,10 €, fret maritime 0,15 €, droits 0,18 €","Stock de sécurité supplémentaire pour un délai de 8 semaines 0,06 €","Défauts et inspection 0,04 €","Total 2,53 €"])}},
  {l:"big",kick:_("The result","Le résultat"),big:_("12.5% cheaper on price, 2% dearer in total.","12,5 % moins cher en prix, 2 % plus cher au total."),sub:_("On 40,000 kg a year, the local offer saves €2,000, before counting the risk of an 8-week supply line. A free-trade agreement that removed duties would flip the answer: that is why TCO models must be updated.","Sur 40 000 kg par an, l’offre locale économise 2 000 €, avant même de compter le risque d’une chaîne de 8 semaines. Un accord de libre-échange supprimant les droits inverserait la réponse : c’est pourquoi les modèles de coût total doivent être tenus à jour.")}
 ]},
 {k:"num",q:_("Recalculate the imported cocoa TCO per kg if duties fall to zero.","Recalculez le coût total du cacao importé au kg si les droits tombent à zéro."),a:2.35,tol:0.001,unit:_("€/kg","€/kg"),w:_("2.53 − 0.18 = €2.35, now €0.13 below local: €5,200 a year on 40,000 kg.","2,53 − 0,18 = 2,35 €, soit 0,13 € sous le local : 5 200 € par an sur 40 000 kg.")},
 {k:"num",q:_("Two oven offers. Oven X: price €400,000, energy €60,000 a year. Oven Y: €460,000, energy €42,000 a year. Over 8 years, ignoring discounting, how much cheaper is Y in total, in euros?","Deux offres de four. Four X : 400 000 €, énergie 60 000 € par an. Four Y : 460 000 €, énergie 42 000 € par an. Sur 8 ans, sans actualisation, de combien Y est-il moins cher au total, en euros ?"),a:84000,tol:0,unit:_("€","€"),h:_("X: 400,000 + 8 × 60,000. Y: 460,000 + 8 × 42,000.","X : 400 000 + 8 × 60 000. Y : 460 000 + 8 × 42 000.")
  ,w:_("X €880,000, Y €796,000: Y saves €84,000. It also cuts emissions, which matters for the Scope 1 and 2 targets.","X 880 000 €, Y 796 000 € : Y économise 84 000 €. Il réduit aussi les émissions, ce qui compte pour les objectifs Scopes 1 et 2.")},
 {k:"multi",q:_("Which costs belong in a TCO for imported packaging film? Select all that apply.","Quels coûts entrent dans le coût total d’un film d’emballage importé ? Sélectionnez toutes les bonnes réponses."),o:_(["Sea freight and insurance","Customs duties and broker fees","Extra stock to cover the longer lead time","Cost of line stoppages due to film defects","The supplier’s profit margin, separately from price"],["Fret maritime et assurance","Droits de douane et frais de transitaire","Stock supplémentaire pour couvrir le délai plus long","Coût des arrêts de ligne dus aux défauts du film","La marge du fournisseur, en plus du prix"]),a:[0,1,2,3],w:_("The supplier’s margin is already inside the price; counting it again would double-count.","La marge du fournisseur est déjà dans le prix ; la compter à nouveau ferait double emploi.")}
 ]}
],
quiz:[
 {q:_("Weights 60/40, scores 7 and 9. Weighted score?","Pondérations 60/40, notes 7 et 9. Score pondéré ?"),o:_(["7.8","8.0","8.2","7.4"],["7,8","8,0","8,2","7,4"]),a:0,w:_("4.2 + 3.6 = 7.8.","4,2 + 3,6 = 7,8.")},
 {q:_("Which document asks for a solution to a need?","Quel document demande une solution à un besoin ?"),o:_(["RFI","RFQ","RFP","PO"],["RFI","RFQ","RFP","Bon de commande"]),a:2,w:_("Request for proposal.","Demande de proposition.")},
 {q:_("A certification every supplier must hold should be…","Une certification obligatoire pour tout fournisseur doit être…"),o:_(["Worth 30% of the score","A pass/fail gate before scoring","Ignored in the evaluation","Negotiated with each bidder"],["Pondérée à 30 % de la note","Un seuil éliminatoire avant notation","Ignorée dans l’évaluation","Négociée avec chaque candidat"]),a:1,w:_("Knockout criterion.","Critère éliminatoire.")},
 {q:_("Price €5, freight €0.40, duty €0.30, quality €0.10. Landed plus quality cost?","Prix 5 €, transport 0,40 €, droits 0,30 €, qualité 0,10 €. Coût rendu plus qualité ?"),o:_(["€5.40","€5.70","€5.80","€6.00"],["5,40 €","5,70 €","5,80 €","6,00 €"]),a:2,w:_("5 + 0.4 + 0.3 + 0.1 = 5.80.","5 + 0,4 + 0,3 + 0,1 = 5,80.")},
 {q:_("Why might a longer lead time raise TCO?","Pourquoi un délai plus long peut-il augmenter le coût total ?"),o:_(["The unit price is usually higher","It needs more safety and transit stock","Quality tends to be lower","It does not raise TCO"],["Le prix unitaire est souvent plus élevé","Il faut plus de stock de sécurité et en transit","La qualité tend à être moindre","Il n’augmente pas le TCO"]),a:1,w:_("Safety stock grows with √LT; transit stock with LT.","Le stock de sécurité croît comme √délai ; le stock en transit comme le délai.")}
]};
})();
