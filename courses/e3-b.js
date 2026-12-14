/* Climate & energy track, course 3, extension (Dec 2026): a problem set per module and three new modules (batteries in depth;
   flexibility and adequacy; hydrogen economics, storage and safety), bringing the course to the depth of e2.
   Teaching values, stated as such in the lessons: LFP cycle life ~6,000 cycles at 80 % depth of discharge, capacity fade ~2 %/yr;
   capital recovery factors given in each question; GB reliability standard LOLE 3 h/yr; RoCoF ≈ ΔP f / (2 H S);
   hydrogen LHV 33.3 kWh/kg, density ~40 kg/m³ at 700 bar and ~71 kg/m³ liquid; flammability 4–75 % in air; diesel ~10 kWh/L;
   grey hydrogen ~9.5 kgCO2/kg. Case: Ondra Engineering and the island utility (Kenji Mori). */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.e3; if(!C) return;
const HENRIK={name:_("Henrik Dahl","Henrik Dahl"),role:_("Grid and storage lead","Responsable réseaux et stockage"),c:"#3F6FB5"};
const KENJI={name:_("Kenji Mori","Kenji Mori"),role:_("Client, island utility planning manager","Client, responsable de la planification d’un réseau insulaire"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const mod=id=>C.modules.find(m=>m.id===id);
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const formulas=(items,h)=>({k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:h||_("Formulas for this set","Formules de cette série"),items}]});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});

/* ---------- Problem sets for the existing modules ---------- */
mod("e3m1").lessons.push({id:"e3m1l3",min:20,t:_("Problem set 1: balancing and transmission","Série d’exercices 1 : équilibre et transport"),
 goals:_(["Size a ramp","Estimate frequency drop after a trip","Compare line losses at two voltages"],["Dimensionner une rampe","Estimer la chute de fréquence après un déclenchement","Comparer les pertes à deux tensions"]),
 steps:[formulas([
  F("chart","Ramp","Rampe","(net load end − start) / hours","(charge nette fin − début) / heures"),
  F("alert","Rate of change of frequency","Vitesse de variation de fréquence","RoCoF ≈ ΔP × f / (2 × H × S), H in s, S in MVA","RoCoF ≈ ΔP × f / (2 × H × S), H en s, S en MVA"),
  F("target","DC line losses","Pertes d’une ligne CC","I = P/V; losses = I²R","I = P/V ; pertes = I²R")]),
 N(_("Problem 1. Net load rises from 150 MW at 4 p.m. to 330 MW at 7 p.m. Average ramp, in MW per hour?","Problème 1. La charge nette passe de 150 MW à 16 h à 330 MW à 19 h. Rampe moyenne, en MW par heure ?"),60,0,"MW/h",_("180 / 3 = 60 MW/h.","180 / 3 = 60 MW/h.")),
 N(_("Problem 2. A 30 MW unit trips on a 600 MVA system with inertia constant H = 4 s, at 50 Hz. Initial RoCoF, in Hz/s? (Two decimals.)","Problème 2. Une unité de 30 MW déclenche sur un système de 600 MVA avec H = 4 s, à 50 Hz. RoCoF initial, en Hz/s ? (Deux décimales.)"),0.31,0.01,"Hz/s",_("30 × 50 / (2 × 4 × 600) = 1500 / 4800 = 0.31 Hz/s. Halve the inertia by replacing engines with inverters and the RoCoF doubles.","30 × 50 / (2 × 4 × 600) = 1500 / 4800 = 0,31 Hz/s. Divisez l’inertie par deux en remplaçant des moteurs par des onduleurs et le RoCoF double.")),
 N(_("Problem 3. Same trip with H = 2 s. RoCoF, in Hz/s? (Two decimals.)","Problème 3. Même déclenchement avec H = 2 s. RoCoF, en Hz/s ? (Deux décimales.)"),0.63,0.01,"Hz/s",_("1500 / 2400 = 0.625 ≈ 0.63 Hz/s. Many protection relays trip above about 0.5–1 Hz/s: low inertia needs fast frequency response.","1500 / 2400 = 0,625 ≈ 0,63 Hz/s. Beaucoup de relais déclenchent au-delà de 0,5 à 1 Hz/s : une faible inertie exige une réponse rapide en fréquence.")),
 N(_("Problem 4. A DC link carries 600 MW at 400 kV through 8 Ω. Losses, in MW?","Problème 4. Une liaison CC transporte 600 MW sous 400 kV à travers 8 Ω. Pertes, en MW ?"),18,0.1,"MW",_("I = 600/400 = 1.5 kA; 1,500² × 8 = 18 MW, or 3 %.","I = 600/400 = 1,5 kA ; 1 500² × 8 = 18 MW, soit 3 %.")),
 N(_("Problem 5. 2,000 MW at 525 kV through 4 Ω. Losses, in MW? (One decimal.)","Problème 5. 2 000 MW sous 525 kV à travers 4 Ω. Pertes, en MW ? (Une décimale.)"),58,0.2,"MW",_("I = 3.81 kA; 3,810² × 4 = 58.0 MW, 2.9 % of the flow.","I = 3,81 kA ; 3 810² × 4 = 58,0 MW, 2,9 % du flux."))
 ]});

mod("e3m2").lessons.push({id:"e3m2l3",min:20,t:_("Problem set 2: sizing storage","Série d’exercices 2 : dimensionner le stockage"),
 goals:_(["Move between power, energy and duration","Account for efficiency and depth of discharge","Size pumped hydro from head and volume"],["Passer de la puissance à l’énergie et à la durée","Tenir compte du rendement et de la profondeur de décharge","Dimensionner un STEP à partir de la chute et du volume"]),
 steps:[formulas([
  F("clock","Duration","Durée","hours = MWh / MW","heures = MWh / MW"),
  F("recycle","Round trip","Aller-retour","delivered = charged × efficiency","restitué = chargé × rendement"),
  F("target","Pumped hydro","STEP","E = m g h; 1 MWh = 3.6 × 10⁹ J; 1 m³ = 1,000 kg","E = m g h ; 1 MWh = 3,6 × 10⁹ J ; 1 m³ = 1 000 kg")]),
 N(_("Problem 1. A battery charged with 200 MWh at 90 % round-trip efficiency delivers how many MWh?","Problème 1. Une batterie chargée de 200 MWh avec 90 % de rendement aller-retour restitue combien de MWh ?"),180,0,"MWh",_("200 × 0.9 = 180 MWh.","200 × 0,9 = 180 MWh.")),
 N(_("Problem 2. What is the duration of a 50 MW / 200 MWh battery, in hours?","Problème 2. Quelle est la durée d’une batterie de 50 MW / 200 MWh, en heures ?"),4,0,"h",_("200 / 50 = 4 hours.","200 / 50 = 4 heures.")),
 N(_("Problem 3. To deliver 360 MWh at 88 % round-trip efficiency, how much must be charged, in MWh? (One decimal.)","Problème 3. Pour restituer 360 MWh avec 88 % de rendement, combien faut-il charger, en MWh ? (Une décimale.)"),409.1,0.2,"MWh",_("360 / 0.88 = 409.1 MWh: the solar farm must cover the losses too.","360 / 0,88 = 409,1 MWh : le solaire doit aussi couvrir les pertes.")),
 N(_("Problem 4. 2,000,000 m³ of water lifted 350 m. Stored energy, in MWh? (Nearest whole number.)","Problème 4. 2 000 000 m³ d’eau élevés de 350 m. Énergie stockée, en MWh ? (Arrondi à l’unité.)"),1908,2,"MWh",_("2×10⁹ × 9.81 × 350 = 6.87×10¹² J; / 3.6×10⁹ = 1,908 MWh.","2×10⁹ × 9,81 × 350 = 6,87×10¹² J ; / 3,6×10⁹ = 1 908 MWh.")),
 N(_("Problem 5. A 500 MWh nameplate battery may only use 80 % depth of discharge. Usable energy, in MWh?","Problème 5. Une batterie de 500 MWh nominaux ne peut utiliser que 80 % de profondeur de décharge. Énergie utilisable, en MWh ?"),400,0,"MWh",_("500 × 0.8 = 400 MWh. Always ask whether a quoted MWh is nameplate or usable.","500 × 0,8 = 400 MWh. Demandez toujours si les MWh annoncés sont nominaux ou utilisables."))
 ]});

mod("e3m3").lessons.splice(1,0,{id:"e3m3l3",min:20,t:_("Problem set 3: hydrogen chains","Série d’exercices 3 : chaînes hydrogène"),
 goals:_(["Compute electrolyser efficiency and output","Chain efficiencies","Check the carbon intensity of electrolytic hydrogen"],["Calculer rendement et production d’un électrolyseur","Enchaîner les rendements","Vérifier l’intensité carbone de l’hydrogène électrolytique"]),
 steps:[formulas([
  F("target","Efficiency (LHV)","Rendement (PCI)","33.3 kWh/kg ÷ electricity used per kg","33,3 kWh/kg ÷ électricité consommée par kg"),
  F("chart","Output","Production","kg = kWh of electricity ÷ kWh per kg","kg = kWh d’électricité ÷ kWh par kg"),
  F("alert","Carbon intensity","Intensité carbone","kWh per kg × grid factor (kg CO₂/kWh)","kWh par kg × facteur réseau (kg CO₂/kWh)")]),
 N(_("Problem 1. An electrolyser uses 50 kWh per kg. Efficiency on LHV, in percent? (One decimal.)","Problème 1. Un électrolyseur consomme 50 kWh par kg. Rendement sur PCI, en pourcentage ? (Une décimale.)"),66.6,0.1,"%",_("33.3 / 50 = 66.6 %.","33,3 / 50 = 66,6 %.")),
 N(_("Problem 2. A 100 MW electrolyser at 52 kWh/kg runs 4,000 hours a year. Output, in tonnes of H₂? (Nearest whole number.)","Problème 2. Un électrolyseur de 100 MW à 52 kWh/kg fonctionne 4 000 heures par an. Production, en tonnes de H₂ ? (Arrondi à l’unité.)"),7692,3,"t",_("100 MW × 4,000 h = 400 GWh = 4×10⁸ kWh; / 52 = 7.69 × 10⁶ kg = 7,692 t.","100 MW × 4 000 h = 400 GWh = 4×10⁸ kWh ; / 52 = 7,69 × 10⁶ kg = 7 692 t.")),
 N(_("Problem 3. Replacing the refinery’s 8,000 t of grey hydrogen at 52 kWh/kg needs how much electricity, in GWh?","Problème 3. Remplacer les 8 000 t d’hydrogène gris de la raffinerie à 52 kWh/kg exige combien d’électricité, en GWh ?"),416,0.5,"GWh",_("8×10⁶ kg × 52 = 416 × 10⁶ kWh = 416 GWh, about a third of the island’s yearly demand.","8×10⁶ kg × 52 = 416 × 10⁶ kWh = 416 GWh, environ un tiers de la demande annuelle de l’île.")),
 N(_("Problem 4. Electrolysis 65 %, storage 95 %, fuel cell 55 %. Power-to-power efficiency, in percent? (One decimal.)","Problème 4. Électrolyse 65 %, stockage 95 %, pile 55 %. Rendement électricité-électricité, en pourcentage ? (Une décimale.)"),34,0.1,"%",_("0.65 × 0.95 × 0.55 = 0.340, so 34.0 %.","0,65 × 0,95 × 0,55 = 0,340, soit 34,0 %.")),
 N(_("Problem 5. Hydrogen made from grid power at 0.40 kg CO₂/kWh and 52 kWh/kg emits how much CO₂ per kg? (One decimal.)","Problème 5. De l’hydrogène fait avec l’électricité du réseau à 0,40 kg CO₂/kWh et 52 kWh/kg émet combien de CO₂ par kg ? (Une décimale.)"),20.8,0.1,_("kg CO₂/kg","kg CO₂/kg"),_("52 × 0.40 = 20.8 kg: more than twice grey hydrogen (9.5). Electrolysis only helps with clean power.","52 × 0,40 = 20,8 kg : plus du double de l’hydrogène gris (9,5). L’électrolyse n’aide qu’avec une électricité propre."))
 ]});

/* ---------- Module 4: batteries in depth ---------- */
C.modules.push({id:"e3m4",t:_("Batteries in depth","Les batteries en profondeur"),
lessons:[
{id:"e3m4l1",min:13,t:_("Chemistry, ageing and the cost of stored energy","Chimie, vieillissement et coût de l’énergie stockée"),
 goals:_(["Compare LFP and NMC cells","Estimate lifetime throughput and fade","Compute a levelised cost of storage"],["Comparer les cellules LFP et NMC","Estimer le débit sur la durée de vie et la perte de capacité","Calculer un coût actualisé du stockage"]),
 steps:[
 {k:"vis",v:"deck",h:_("What wears a battery out","Ce qui use une batterie"),slides:[
  {l:"compare",neutral:true,h:_("Two lithium-ion families","Deux familles lithium-ion"),
   left:{h:_("LFP (iron phosphate)","LFP (phosphate de fer)"),items:_(["Long cycle life, several thousand cycles","Lower fire risk","Lower energy density: fine for a fixed site"],["Grande durée de vie, plusieurs milliers de cycles","Risque d’incendie plus faible","Densité plus faible : sans gêne sur un site fixe"])},
   right:{h:_("NMC (nickel manganese cobalt)","NMC (nickel manganèse cobalt)"),items:_(["Higher energy density","Shorter cycle life","Used where weight matters, like cars"],["Densité énergétique plus élevée","Durée de vie plus courte","Choisie quand le poids compte, comme en automobile"])}},
  {l:"icons",h:_("Three things that age a cell","Trois facteurs de vieillissement"),items:[
   F("recycle","Cycles and depth","Cycles et profondeur","Deep daily cycles wear faster than shallow ones.","Les cycles profonds quotidiens usent plus vite."),
   F("alert","Heat","Chaleur","Every 10 °C above 25 °C speeds ageing markedly.","Chaque 10 °C au-delà de 25 °C accélère nettement le vieillissement."),
   F("clock","Calendar time","Le temps","Cells fade even when idle, about 1–2 % a year.","Les cellules s’usent même au repos, environ 1 à 2 % par an.")]},
  {l:"big",kick:_("Levelised cost of storage","Coût actualisé du stockage"),big:_("LCOS = (capital × CRF + yearly O&M) ÷ MWh delivered per year","LCOS = (capital × FRC + exploitation annuelle) ÷ MWh restitués par an"),sub:_("CRF is the capital recovery factor that turns an investment into equal yearly payments. Charging electricity is counted separately.","Le FRC est le facteur de récupération du capital qui transforme un investissement en annuités égales. L’électricité de charge est comptée à part.")}]},
 N(_("An LFP battery of 100 MWh is rated 6,000 cycles at 80 % depth of discharge. Lifetime energy throughput, in MWh?","Une batterie LFP de 100 MWh est donnée pour 6 000 cycles à 80 % de profondeur. Débit d’énergie sur la durée de vie, en MWh ?"),480000,10,"MWh",_("6,000 × 0.8 × 100 = 480,000 MWh. At one cycle a day, about 16 years.","6 000 × 0,8 × 100 = 480 000 MWh. À un cycle par jour, environ 16 ans.")),
 N(_("Capital €30 m, CRF 0.11, O&M €0.6 m a year, 25,500 MWh delivered a year. LCOS, in €/MWh? (Nearest whole number.)","Capital 30 M€, FRC 0,11, exploitation 0,6 M€ par an, 25 500 MWh restitués par an. LCOS, en €/MWh ? (Arrondi à l’unité.)"),153,1,"€/MWh",_("30 × 0.11 = 3.3; + 0.6 = €3.9 m; / 25,500 = €153/MWh, before the cost of charging.","30 × 0,11 = 3,3 ; + 0,6 = 3,9 M€ ; / 25 500 = 153 €/MWh, hors coût de la charge.")),
 {k:"mcq",q:_("The island wants a battery on a hot site that cycles twice a day. Which choice makes most sense?","L’île veut une batterie sur un site chaud qui cycle deux fois par jour. Quel choix est le plus sensé ?"),
  o:_(["LFP with active cooling and a plan to add cells as capacity fades","NMC without cooling, as density matters most on a fixed site","Any chemistry, as heat does not affect lithium-ion ageing","The largest battery that fits, so that cycles stay shallow at all costs"],["Du LFP refroidi, avec un plan d’ajout de cellules quand la capacité baisse","Du NMC sans refroidissement, la densité primant sur un site fixe","N’importe quelle chimie, la chaleur n’affectant pas le lithium-ion","La plus grosse batterie possible, pour des cycles toujours peu profonds"]),a:0,
  w:_("Heavy cycling and heat favour LFP and cooling. Adding cells later (augmentation) keeps usable capacity on contract.","Cycles intenses et chaleur plaident pour le LFP et le refroidissement. Ajouter des cellules plus tard (augmentation) maintient la capacité contractuelle.")}
 ]},

{id:"e3m4l2",min:12,t:_("Earning money: arbitrage and services","Gagner de l’argent : arbitrage et services"),
 goals:_(["Compute arbitrage margin with losses","Name the services a battery can stack","Spot double-counted revenue"],["Calculer la marge d’arbitrage avec les pertes","Nommer les services qu’une batterie peut cumuler","Repérer un revenu compté deux fois"]),
 steps:[
 {k:"vis",v:"deck",h:_("Buy low, sell high, and be paid to wait","Acheter bas, vendre haut, et être payé pour attendre"),slides:[
  {l:"flow",h:_("Arbitrage, with losses","L’arbitrage, avec les pertes"),steps:[
   {h:_("Buy at midday","Acheter à midi"),p:_("Charge 113.6 MWh at €30.","Charger 113,6 MWh à 30 €.")},
   {h:_("Lose 12 %","Perdre 12 %"),p:_("88 % round trip leaves 100 MWh.","88 % aller-retour laissent 100 MWh.")},
   {h:_("Sell in the evening","Vendre le soir"),p:_("Discharge 100 MWh at €120.","Restituer 100 MWh à 120 €.")}]},
  {l:"icons",h:_("Revenue that can be stacked","Les revenus cumulables"),items:[
   F("coin","Energy arbitrage","Arbitrage","Price spread between hours.","Écart de prix entre heures."),
   F("alert","Frequency response","Réponse en fréquence","Paid to stay ready; uses headroom.","Payée pour rester prête ; réserve une marge."),
   F("target","Capacity","Capacité","Paid to be available at peak.","Payée pour être disponible à la pointe."),
   F("factory","Network deferral","Report d’investissement réseau","Avoids a line or transformer upgrade.","Évite un renforcement de ligne ou de transformateur.")]},
  {l:"dialog",scene:_("The vendor’s spreadsheet","Le tableur du fournisseur"),lines:[
   say(KENJI,"The vendor adds full arbitrage revenue and full frequency response revenue. Is that right?","Le fournisseur additionne tout l’arbitrage et toute la réponse en fréquence. Est-ce juste ?"),
   say(HENRIK,"Only if the battery can do both at once. Energy held back for frequency response cannot also be sold in the evening.","Seulement si la batterie peut faire les deux à la fois. L’énergie gardée pour la fréquence ne peut pas être vendue le soir.")]}]},
 N(_("Using the slide: what is the margin per cycle, in €? (Nearest whole number.)","D’après la diapositive : quelle est la marge par cycle, en € ? (Arrondi à l’unité.)"),8591,5,"€",_("Bought 100/0.88 = 113.64 MWh × €30 = €3,409. Sold 100 × €120 = €12,000. Margin €8,591.","Achat 100/0,88 = 113,64 MWh × 30 € = 3 409 €. Vente 100 × 120 € = 12 000 €. Marge 8 591 €.")),
 N(_("At 300 cycles a year, what is the yearly arbitrage margin, in € million? (Two decimals.)","À 300 cycles par an, quelle est la marge d’arbitrage annuelle, en M€ ? (Deux décimales.)"),2.58,0.01,_("€ m","M€"),_("8,591 × 300 = €2.58 m. Against the €3.9 m yearly cost of the last lesson, arbitrage alone does not pay: services must fill the gap.","8 591 × 300 = 2,58 M€. Face au coût annuel de 3,9 M€ de la leçon précédente, l’arbitrage seul ne suffit pas : les services doivent combler l’écart.")),
 {k:"mcq",q:_("Why can the vendor not simply add frequency response and arbitrage revenue?","Pourquoi le fournisseur ne peut-il pas simplement additionner réponse en fréquence et arbitrage ?"),
  o:_(["Both draw on the same MW and MWh","Frequency response is illegal for batteries","Arbitrage revenue is always zero on islands","The two are taxed together"],["Les deux puisent dans les mêmes MW et MWh","La réponse en fréquence est interdite aux batteries","L’arbitrage rapporte toujours zéro sur une île","Les deux sont imposés ensemble"]),a:0,
  w:_("A credible model allocates power and energy hour by hour across services.","Un modèle crédible répartit puissance et énergie heure par heure entre services.")}
 ]},

{id:"e3m4l3",min:20,t:_("Problem set 4: batteries","Série d’exercices 4 : batteries"),
 goals:_(["Combine ageing, cost and revenue","Check a business case","Decide between options"],["Combiner vieillissement, coût et revenu","Vérifier un plan d’affaires","Choisir entre options"]),
 steps:[formulas([
  F("recycle","Throughput","Débit","cycles × depth × MWh","cycles × profondeur × MWh"),
  F("coin","LCOS","LCOS","(capital × CRF + O&M) / MWh delivered","(capital × FRC + exploitation) / MWh restitués"),
  F("chart","Arbitrage","Arbitrage","sold × price − (sold / efficiency) × buy price","vendu × prix − (vendu / rendement) × prix d’achat")]),
 N(_("Problem 1. Capacity fades 2 % a year from 100 %. Remaining capacity after 8 years, in percent? (Linear.)","Problème 1. La capacité baisse de 2 % par an depuis 100 %. Capacité restante après 8 ans, en pourcentage ? (Linéaire.)"),84,0,"%",_("100 − 8 × 2 = 84 %.","100 − 8 × 2 = 84 %.")),
 N(_("Problem 2. Capital €45 m, CRF 0.10, O&M €0.9 m, 40,000 MWh delivered a year. LCOS, in €/MWh? (One decimal.)","Problème 2. Capital 45 M€, FRC 0,10, exploitation 0,9 M€, 40 000 MWh restitués par an. LCOS, en €/MWh ? (Une décimale.)"),135,0.1,"€/MWh",_("4.5 + 0.9 = €5.4 m; / 40,000 = €135.0/MWh.","4,5 + 0,9 = 5,4 M€ ; / 40 000 = 135,0 €/MWh.")),
 N(_("Problem 3. Buy at €20, sell at €95, 90 % efficiency, 50 MWh sold. Margin per cycle, in €? (Nearest whole number.)","Problème 3. Achat à 20 €, vente à 95 €, rendement 90 %, 50 MWh vendus. Marge par cycle, en € ? (Arrondi à l’unité.)"),3639,2,"€",_("Bought 55.56 MWh × 20 = €1,111; sold 50 × 95 = €4,750; margin €3,639.","Achat 55,56 MWh × 20 = 1 111 € ; vente 50 × 95 = 4 750 € ; marge 3 639 €.")),
 N(_("Problem 4. At what buy price does the margin of problem 3 fall to zero, in €/MWh? (One decimal.)","Problème 4. À quel prix d’achat la marge du problème 3 tombe-t-elle à zéro, en €/MWh ? (Une décimale.)"),85.5,0.1,"€/MWh",_("50 × 95 = (50/0.9) × p, so p = 95 × 0.9 = €85.5/MWh. The spread must beat the losses.","50 × 95 = (50/0,9) × p, donc p = 95 × 0,9 = 85,5 €/MWh. L’écart doit dépasser les pertes.")),
 {k:"mcq",q:_("Problem 5. A battery’s LCOS is €150/MWh and its average spread after losses is €70/MWh. What follows?","Problème 5. Le LCOS d’une batterie est de 150 €/MWh et son écart moyen après pertes de 70 €/MWh. Qu’en déduire ?"),
  o:_(["Arbitrage alone loses money; it needs services","The project is very profitable","LCOS already includes the spread","Spreads never change, so cancel the project"],["L’arbitrage seul perd de l’argent ; il faut des services","Le projet est très rentable","Le LCOS inclut déjà l’écart","Les écarts ne changent jamais : annulez le projet"]),a:0,w:_("Most grid batteries pay their way through stacked services.","La plupart des batteries réseau se financent par des services cumulés.")}
 ]}
],
quiz:[
 {q:_("Which chemistry suits a fixed, hot, heavily cycled site?","Quelle chimie convient à un site fixe, chaud, très cyclé ?"),o:_(["LFP","NMC","Lead-acid","Sodium-sulphur at room temperature"],["LFP","NMC","Plomb-acide","Sodium-soufre à température ambiante"]),a:0,w:_("Cycle life and safety.","Durée de vie et sécurité.")},
 {q:_("LCOS excludes…","Le LCOS exclut…"),o:_(["The cost of charging energy","Capital","Operation and maintenance","Delivered energy"],["Le coût de la charge","Le capital investi","Les frais d’exploitation","L’énergie restituée"]),a:0,w:_("Counted separately in the business case.","Compté à part dans le plan d’affaires.")},
 {q:_("At 90 % efficiency, break-even buy price for a €95 sell price is…","À 90 % de rendement, le prix d’achat d’équilibre pour une vente à 95 € est…"),o:_(["€85.5","€95","€105.6","€9.5"],["85,5 €","95 €","105,6 €","9,5 €"]),a:0,w:_("95 × 0.9.","95 × 0,9.")},
 {q:_("Stacking revenues requires…","Cumuler les revenus suppose…"),o:_(["Splitting MW and MWh","Adding every price","Ignoring all losses","A second grid line"],["Répartir MW et MWh entre services","Additionner tous les prix","Ignorer les pertes","Un second réseau"]),a:0,w:_("No double counting.","Pas de double comptage.")}
]});

/* ---------- Module 5: flexibility and adequacy ---------- */
C.modules.push({id:"e3m5",t:_("Flexibility and adequacy","Flexibilité et adéquation"),
lessons:[
{id:"e3m5l1",min:13,t:_("Is there enough at the peak? Firm capacity and N-1","Y a-t-il assez à la pointe ? Capacité ferme et N-1"),
 goals:_(["Assign capacity credits","Compute a reserve margin","Test the loss of the largest unit"],["Attribuer des crédits de capacité","Calculer une marge de réserve","Tester la perte de la plus grosse unité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Installed is not available","Installé n’est pas disponible"),slides:[
  {l:"bars",h:_("Island resources at the 7 p.m. peak","Ressources de l’île à la pointe de 19 h"),rows:[
   {lab:_("Engines, 4 × 60 MW","Moteurs, 4 × 60 MW"),v:240,val:_("240 MW firm","240 MW fermes")},
   {lab:_("Battery 100 MW / 400 MWh","Batterie 100 MW / 400 MWh"),v:100,val:_("100 MW","100 MW")},
   {lab:_("Wind 80 MW, credit 15 %","Éolien 80 MW, crédit 15 %"),v:12,val:_("12 MW","12 MW")},
   {lab:_("Solar 200 MW at sunset","Solaire 200 MW au couchant"),v:0,val:_("0 MW","0 MW")}],
   note:_("Capacity credit: the share of a resource that can be counted on at peak. Teaching values for this island.","Crédit de capacité : la part d’une ressource sur laquelle on peut compter à la pointe. Valeurs pédagogiques pour cette île.")},
  {l:"icons",h:_("Two tests","Deux tests"),items:[
   F("chart","Reserve margin","Marge de réserve","(firm capacity − peak) / peak","(capacité ferme − pointe) / pointe"),
   F("alert","N-1","N-1","Peak still met if the largest unit is lost.","La pointe reste couverte si la plus grosse unité tombe."),
   F("clock","Loss of load expectation","Espérance de défaillance","Great Britain’s standard: 3 hours a year.","Norme britannique : 3 heures par an.")]}]},
 N(_("Peak demand is 300 MW. Firm capacity is 240 + 100 + 12 MW. Reserve margin, in percent? (One decimal.)","La pointe est de 300 MW. La capacité ferme vaut 240 + 100 + 12 MW. Marge de réserve, en pourcentage ? (Une décimale.)"),17.3,0.1,"%",_("352 − 300 = 52; / 300 = 17.3 %.","352 − 300 = 52 ; / 300 = 17,3 %.")),
 N(_("If one 60 MW engine trips at the peak, what is the surplus or shortfall, in MW? (Negative for a shortfall.)","Si un moteur de 60 MW déclenche à la pointe, quel est l’excédent ou le déficit, en MW ? (Négatif pour un déficit.)"),-8,0,"MW",_("352 − 60 = 292 MW against 300 MW: 8 MW short. The 17 % margin hides an N-1 failure.","352 − 60 = 292 MW pour 300 MW : 8 MW manquent. La marge de 17 % cache un échec N-1.")),
 {k:"mcq",q:_("Why is solar’s capacity credit almost zero for this island?","Pourquoi le crédit de capacité du solaire est-il presque nul pour cette île ?"),
  o:_(["The peak comes after sunset","Solar panels fail in heat","Solar output is too variable at noon","Inverters cannot export at night"],["La pointe arrive après le coucher du soleil","Les panneaux cèdent à la chaleur","La production est trop variable à midi","Les onduleurs ne peuvent exporter la nuit"]),a:0,
  w:_("Credit depends on output at the hour of need. Paired with storage, solar’s energy moves to the peak.","Le crédit dépend de la production à l’heure du besoin. Avec un stockage, l’énergie solaire se déplace vers la pointe.")}
 ]},

{id:"e3m5l2",min:12,t:_("Demand response, interconnection and curtailment","Effacement, interconnexion et écrêtement"),
 goals:_(["Compute a curtailment rate","Compare flexibility options","Decide what to build first"],["Calculer un taux d’écrêtement","Comparer les options de flexibilité","Décider quoi construire d’abord"]),
 steps:[
 {k:"vis",v:"deck",h:_("Cheaper flexibility first","La flexibilité la moins chère d’abord"),slides:[
  {l:"icons",h:_("Four sources of flexibility","Quatre sources de flexibilité"),items:[
   F("clock","Demand response","Effacement","Shift water pumping, cooling and EV charging to midday.","Décaler pompage, froid et recharge des VE vers midi."),
   F("globe","Interconnection","Interconnexion","Share surpluses with a neighbour.","Partager les excédents avec un voisin."),
   F("recycle","Storage","Stockage","Move energy across hours.","Déplacer l’énergie d’une heure à l’autre."),
   F("x","Curtailment","Écrêtement","Spill some output: cheap up to a point.","Perdre une partie de la production : bon marché jusqu’à un certain point.")]},
  {l:"big",kick:_("A useful rule","Une règle utile"),big:_("Some curtailment is cheaper than storage for every last megawatt-hour.","Un peu d’écrêtement coûte moins cher que de stocker le dernier mégawattheure."),sub:_("Systems designed for zero curtailment overbuild storage. Planners usually accept a few percent.","Les systèmes conçus sans aucun écrêtement surdimensionnent le stockage. Les planificateurs acceptent généralement quelques pourcents.")}]},
 N(_("Solar could produce 120 GWh a year; 18 GWh is curtailed. Curtailment rate, in percent?","Le solaire pourrait produire 120 GWh par an ; 18 GWh sont écrêtés. Taux d’écrêtement, en pourcentage ?"),15,0,"%",_("18 / 120 = 15 %: high enough to justify more flexibility.","18 / 120 = 15 % : assez pour justifier plus de flexibilité.")),
 N(_("Moving 20 MW of EV charging from 7 p.m. to noon changes the evening ramp of 60 MW/h over 2 hours to what, in MW/h?","Déplacer 20 MW de recharge de VE de 19 h à midi change la rampe du soir de 60 MW/h sur 2 heures en quoi, en MW/h ?"),50,0,"MW/h",_("120 MW over 2 h becomes 100 MW: 50 MW/h. A tariff can be cheaper than a battery.","120 MW sur 2 h deviennent 100 MW : 50 MW/h. Un tarif peut coûter moins qu’une batterie.")),
 {k:"order",q:_("Rank the island’s options from usually cheapest to most expensive per MWh of flexibility.","Classez les options de l’île de la moins chère à la plus chère par MWh de flexibilité."),
  items:_(["Time-of-use tariffs for EV charging","Accept a few percent of curtailment","Four-hour batteries","Hydrogen power-to-power"],["Tarifs horaires pour la recharge des VE","Accepter quelques pourcents d’écrêtement","Batteries de quatre heures","Hydrogène électricité-électricité"]),
  w:_("A typical order; local costs can change it, but hydrogen power-to-power is nearly always last.","Un ordre typique ; les coûts locaux peuvent le changer, mais l’hydrogène électricité-électricité est presque toujours dernier.")}
 ]},

{id:"e3m5l3",min:20,t:_("Problem set 5: adequacy and flexibility","Série d’exercices 5 : adéquation et flexibilité"),
 goals:_(["Test a system against N-1","Value flexibility in MW and MWh","Find the binding constraint"],["Tester un système au N-1","Valoriser la flexibilité en MW et MWh","Trouver la contrainte limitante"]),
 steps:[formulas([
  F("chart","Reserve margin","Marge de réserve","(firm − peak) / peak","(ferme − pointe) / pointe"),
  F("alert","N-1","N-1","firm − largest unit ≥ peak","ferme − plus grosse unité ≥ pointe"),
  F("x","Curtailment rate","Taux d’écrêtement","curtailed / available","écrêté / disponible")]),
 N(_("Problem 1. Firm 410 MW, peak 350 MW. Reserve margin, in percent? (One decimal.)","Problème 1. Capacité ferme 410 MW, pointe 350 MW. Marge, en pourcentage ? (Une décimale.)"),17.1,0.1,"%",_("60 / 350 = 17.1 %.","60 / 350 = 17,1 %.")),
 N(_("Problem 2. Same system, largest unit 80 MW. N-1 surplus or shortfall, in MW?","Problème 2. Même système, plus grosse unité 80 MW. Excédent ou déficit N-1, en MW ?"),-20,0,"MW",_("410 − 80 = 330 MW against 350 MW: 20 MW short.","410 − 80 = 330 MW pour 350 MW : 20 MW manquent.")),
 N(_("Problem 3. A 4-hour evening peak needs 40 MW above firm supply. Minimum battery energy, in MWh, at 90 % efficiency counted on charging? (Nearest whole number.)","Problème 3. Une pointe de 4 heures demande 40 MW au-delà de l’offre ferme. Énergie minimale de batterie, en MWh, le rendement de 90 % pesant sur la charge ? (Arrondi à l’unité.)"),160,0,"MWh",_("40 × 4 = 160 MWh delivered. The 90 % affects how much solar must charge it (178 MWh), not the delivered capacity.","40 × 4 = 160 MWh restitués. Les 90 % jouent sur la charge solaire nécessaire (178 MWh), pas sur la capacité restituée.")),
 N(_("Problem 4. Wind 150 MW with a 15 % credit. Firm contribution, in MW? (One decimal.)","Problème 4. Éolien 150 MW avec un crédit de 15 %. Contribution ferme, en MW ? (Une décimale.)"),22.5,0.1,"MW",_("150 × 0.15 = 22.5 MW.","150 × 0,15 = 22,5 MW.")),
 N(_("Problem 5. Available wind and solar 300 GWh; 21 GWh curtailed. Curtailment, in percent?","Problème 5. Éolien et solaire disponibles 300 GWh ; 21 GWh écrêtés. Écrêtement, en pourcentage ?"),7,0,"%",_("21 / 300 = 7 %.","21 / 300 = 7 %."))
 ]}
],
quiz:[
 {q:_("A capacity credit is…","Un crédit de capacité est…"),o:_(["The share available at peak","The installed megawatts","The energy over a year","The grid connection fee"],["La part sûre à la pointe","Les mégawatts installés","L’énergie sur une année","Le coût de raccordement"]),a:0,w:_("It depends on timing.","Il dépend du moment.")},
 {q:_("N-1 means the system copes with…","N-1 signifie que le système supporte…"),o:_(["Losing its largest unit","One hour of blackout","One percent of losses","One new connection"],["La perte de sa plus grosse unité","Une heure de coupure","Un pourcent de pertes","Un nouveau raccordement"]),a:0,w:_("A standard security test.","Un test de sécurité standard.")},
 {q:_("Great Britain’s reliability standard is a LOLE of…","La norme de fiabilité britannique est une espérance de défaillance de…"),o:_(["3 hours a year","3 days a year","30 minutes a decade","Zero"],["3 heures par an","3 jours par an","30 minutes par décennie","Zéro"]),a:0,w:_("Loss of load expectation.","Espérance de défaillance.")},
 {q:_("Zero curtailment usually leads to…","Zéro écrêtement conduit généralement à…"),o:_(["Overbuilt storage","Lower costs","More inertia","Fewer lines"],["Un stockage surdimensionné","Des coûts plus bas","Plus d’inertie","Moins de lignes"]),a:0,w:_("The last MWh is the most expensive to keep.","Le dernier MWh est le plus cher à conserver.")}
]});

/* ---------- Module 6: hydrogen economics, storage and safety ---------- */
C.modules.push({id:"e3m6",t:_("Hydrogen: cost, storage and safety","Hydrogène : coût, stockage et sécurité"),
lessons:[
{id:"e3m6l1",min:13,t:_("The levelised cost of hydrogen","Le coût actualisé de l’hydrogène"),
 goals:_(["Split LCOH into capital and electricity","See why running hours matter","Compare with grey hydrogen and a carbon price"],["Décomposer le coût en capital et électricité","Voir pourquoi les heures de fonctionnement comptent","Comparer avec l’hydrogène gris et un prix du carbone"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two big costs: the machine and the power","Deux grands coûts : la machine et l’électricité"),slides:[
  {l:"big",kick:_("LCOH","Coût actualisé de l’hydrogène"),big:_("€/kg = (capital × CRF + O&M) / kg a year + electricity price × kWh per kg","€/kg = (capital × FRC + exploitation) / kg par an + prix de l’électricité × kWh par kg"),sub:_("Running more hours spreads the machine’s cost over more kilograms, but those extra hours may need more expensive power.","Plus d’heures de marche répartissent le coût de la machine sur plus de kilos, mais ces heures supplémentaires peuvent exiger une électricité plus chère.")},
  {l:"case",stamp:_("Island case","Cas de l’île"),name:_("A 100 MW electrolyser","Un électrolyseur de 100 MW"),meta:_("Teaching figures","Chiffres pédagogiques"),
   facts:_(["Capital €150 m, CRF 0.10, O&M €3 m a year","4,000 hours a year at 52 kWh/kg: 7,692 t","Electricity €50/MWh from surplus solar and wind","Grey hydrogen today: about €2/kg plus carbon cost"],["Capital 150 M€, FRC 0,10, exploitation 3 M€ par an","4 000 heures par an à 52 kWh/kg : 7 692 t","Électricité à 50 €/MWh issue des surplus solaires et éoliens","Hydrogène gris aujourd’hui : environ 2 €/kg plus le coût carbone"]),
   lesson:_("Electrolytic hydrogen stays dearer than grey unless carbon is priced and the electrolyser runs many cheap hours.","L’hydrogène électrolytique reste plus cher que le gris tant que le carbone n’est pas tarifé et que l’électrolyseur ne tourne pas de nombreuses heures bon marché.")}]},
 N(_("Using the case figures, what is the LCOH, in €/kg? (Two decimals.)","Avec les chiffres du cas, quel est le coût actualisé, en €/kg ? (Deux décimales.)"),4.94,0.03,"€/kg",_("Capital and O&M: (15 + 3) / 7.692 × 10⁶ kg = €2.34/kg. Electricity: 0.05 €/kWh × 52 = €2.60/kg. Total €4.94/kg.","Capital et exploitation : (15 + 3) / 7,692 × 10⁶ kg = 2,34 €/kg. Électricité : 0,05 €/kWh × 52 = 2,60 €/kg. Total 4,94 €/kg.")),
 N(_("If the electrolyser runs only 2,000 hours on the same cheap power, what is the LCOH, in €/kg? (Two decimals.)","Si l’électrolyseur ne tourne que 2 000 heures avec la même électricité, quel est le coût, en €/kg ? (Deux décimales.)"),7.28,0.03,"€/kg",_("Output halves to 3,846 t, so capital and O&M double to €4.68/kg; + 2.60 = €7.28/kg.","La production tombe à 3 846 t : capital et exploitation doublent à 4,68 €/kg ; + 2,60 = 7,28 €/kg.")),
 N(_("A carbon price of €80/t on grey hydrogen at 9.5 kg CO₂/kg adds how much per kg, in €? (Two decimals.)","Un prix du carbone de 80 €/t sur l’hydrogène gris à 9,5 kg CO₂/kg ajoute combien par kg, en € ? (Deux décimales.)"),0.76,0.01,"€/kg",_("9.5 kg × €0.08/kg = €0.76: grey moves to about €2.76/kg, still below €4.94.","9,5 kg × 0,08 €/kg = 0,76 € : le gris passe à environ 2,76 €/kg, encore sous 4,94 €."))
 ]},

{id:"e3m6l2",min:12,t:_("Storing, moving and handling hydrogen safely","Stocker, transporter et manipuler l’hydrogène en sécurité"),
 goals:_(["Compare energy per litre of carriers","Name the specific hazards of hydrogen","Choose a carrier for a use"],["Comparer l’énergie par litre des vecteurs","Nommer les dangers propres à l’hydrogène","Choisir un vecteur selon l’usage"]),
 steps:[
 {k:"vis",v:"deck",h:_("Light per kilogram, bulky per litre","Léger au kilo, encombrant au litre"),slides:[
  {l:"bars",h:_("Energy per litre (approximate)","Énergie par litre (approximative)"),rows:[
   {lab:_("Diesel","Gazole"),v:100,val:_("10 kWh/L","10 kWh/L")},
   {lab:_("Liquid hydrogen, −253 °C","Hydrogène liquide, −253 °C"),v:24,val:_("2.4 kWh/L","2,4 kWh/L")},
   {lab:_("Hydrogen at 700 bar","Hydrogène à 700 bar"),v:13,val:_("1.3 kWh/L","1,3 kWh/L")}],
   note:_("Hydrogen holds 33.3 kWh per kg, three times diesel, but very little per litre. Ammonia (NH₃) is another carrier: easier to ship, toxic, and energy is lost cracking it back.","L’hydrogène contient 33,3 kWh par kg, trois fois le gazole, mais très peu par litre. L’ammoniac (NH₃) est un autre vecteur : plus facile à transporter, toxique, et sa reconversion coûte de l’énergie.")},
  {l:"icons",h:_("Hazards specific to hydrogen","Dangers propres à l’hydrogène"),items:[
   F("alert","Wide flammable range","Large plage d’inflammabilité","4–75 % in air; very low ignition energy.","4 à 75 % dans l’air ; énergie d’allumage très faible."),
   F("eye","Invisible flame","Flamme invisible","Needs flame detectors, not eyes.","Exige des détecteurs, pas des yeux."),
   F("factory","Leaks and embrittlement","Fuites et fragilisation","Small molecule; some steels crack.","Petite molécule ; certains aciers se fissurent."),
   F("globe","Indirect warming","Effet indirect","Leaked H₂ extends methane’s lifetime.","L’H₂ qui fuit prolonge la durée de vie du méthane.")]}]},
 N(_("At 40 kg/m³ (700 bar), how many cubic metres hold 1 MWh of hydrogen (LHV)? (Two decimals.)","À 40 kg/m³ (700 bar), combien de mètres cubes contiennent 1 MWh d’hydrogène (PCI) ? (Deux décimales.)"),0.75,0.01,"m³",_("1 m³ holds 40 × 33.3 = 1,332 kWh; 1,000 / 1,332 = 0.75 m³, against 0.10 m³ of diesel.","1 m³ contient 40 × 33,3 = 1 332 kWh ; 1 000 / 1 332 = 0,75 m³, contre 0,10 m³ de gazole.")),
 {k:"sort",q:_("Which carrier fits each use best?","Quel vecteur convient le mieux à chaque usage ?"),cats:_(["Hydrogen by pipeline","Ammonia","Direct electricity"],["Hydrogène par canalisation","Ammoniac","Électricité directe"]),
  items:[[_("Refinery next to the electrolyser","Raffinerie à côté de l’électrolyseur"),0],[_("Exporting energy by ship to another continent","Exporter de l’énergie par bateau vers un autre continent"),1],[_("Heating homes on the island","Chauffer les logements de l’île"),2],[_("Fertiliser plant","Usine d’engrais"),1]],
  w:_("Where electricity can do the job directly, it wins on efficiency; hydrogen and ammonia serve molecules and long distances.","Quand l’électricité peut agir directement, elle gagne en rendement ; hydrogène et ammoniac servent les molécules et les longues distances.")}
 ]},

{id:"e3m6l3",min:25,t:_("Problem set 6: final review","Série d’exercices 6 : révision finale"),
 goals:_(["Run calculations across grids, storage and hydrogen","Choose between options with numbers","State the decision in one line"],["Calculer à travers réseaux, stockage et hydrogène","Choisir entre options chiffres à l’appui","Énoncer la décision en une ligne"]),
 steps:[formulas([
  F("alert","Grid","Réseau","RoCoF ≈ ΔP f / (2 H S); losses = (P/V)² R","RoCoF ≈ ΔP f / (2 H S) ; pertes = (P/V)² R"),
  F("recycle","Storage","Stockage","LCOS = (capital × CRF + O&M) / MWh","LCOS = (capital × FRC + exploitation) / MWh"),
  F("target","Hydrogen","Hydrogène","LCOH = fixed €/kg + €/kWh × kWh/kg","Coût = € fixes/kg + €/kWh × kWh/kg")],_("Everything in one place","Tout au même endroit")),
 N(_("Problem 1. A 45 MW unit trips on a 900 MVA system, H = 3 s, 50 Hz. RoCoF, in Hz/s? (Two decimals.)","Problème 1. Une unité de 45 MW déclenche sur un système de 900 MVA, H = 3 s, 50 Hz. RoCoF, en Hz/s ? (Deux décimales.)"),0.42,0.01,"Hz/s",_("45 × 50 / (2 × 3 × 900) = 2250 / 5400 = 0.42 Hz/s.","45 × 50 / (2 × 3 × 900) = 2250 / 5400 = 0,42 Hz/s.")),
 N(_("Problem 2. A 120 MWh battery at 85 % efficiency is charged full. Delivered energy, in MWh?","Problème 2. Une batterie de 120 MWh à 85 % de rendement est chargée pleine. Énergie restituée, en MWh ?"),102,0,"MWh",_("120 × 0.85 = 102 MWh.","120 × 0,85 = 102 MWh.")),
 N(_("Problem 3. Electricity at €30/MWh, 52 kWh/kg, fixed costs €2.00/kg. LCOH, in €/kg? (Two decimals.)","Problème 3. Électricité à 30 €/MWh, 52 kWh/kg, coûts fixes 2,00 €/kg. Coût, en €/kg ? (Deux décimales.)"),3.56,0.01,"€/kg",_("0.03 × 52 = 1.56; + 2.00 = €3.56/kg.","0,03 × 52 = 1,56 ; + 2,00 = 3,56 €/kg.")),
 N(_("Problem 4. Firm 280 MW, peak 250 MW, largest unit 40 MW. N-1 surplus or shortfall, in MW?","Problème 4. Ferme 280 MW, pointe 250 MW, plus grosse unité 40 MW. Excédent ou déficit N-1, en MW ?"),-10,0,"MW",_("280 − 40 = 240 against 250: 10 MW short.","280 − 40 = 240 pour 250 : 10 MW manquent.")),
 N(_("Problem 5. Hydrogen power-to-power at 34 % returns how many MWh from 300 MWh of surplus solar?","Problème 5. L’hydrogène électricité-électricité à 34 % restitue combien de MWh à partir de 300 MWh de surplus solaire ?"),102,0,"MWh",_("300 × 0.34 = 102 MWh, against 255 MWh from an 85 % battery. Hydrogen fits seasonal storage, not daily shifting.","300 × 0,34 = 102 MWh, contre 255 MWh pour une batterie à 85 %. L’hydrogène convient au stockage saisonnier, pas au déplacement quotidien.")),
 {k:"spot",q:_("Tap the claims Henrik would challenge in this proposal.","Touchez les affirmations que Henrik contesterait dans cette proposition."),
  sents:_(["A 4-hour LFP battery covers the evening ramp and earns arbitrage plus frequency response.","Full arbitrage and full frequency response revenues are added together.","Solar’s 200 MW counts fully towards evening peak capacity.","Time-of-use tariffs shift part of EV charging to midday.","Hydrogen from grid power cuts emissions whatever the grid mix."],["Une batterie LFP de 4 heures couvre la rampe du soir et cumule arbitrage et réponse en fréquence.","Les revenus complets d’arbitrage et de réponse en fréquence sont additionnés.","Les 200 MW solaires comptent pleinement dans la capacité à la pointe du soir.","Des tarifs horaires décalent une partie de la recharge des VE vers midi.","L’hydrogène fait avec l’électricité du réseau réduit les émissions quel que soit le mix."]),a:[1,2,4],
  w:_("Double-counted revenue, a capacity credit ignoring sunset, and electrolysis on a carbon-heavy grid. The other two are sound.","Revenus comptés deux fois, crédit de capacité qui oublie le coucher du soleil, et électrolyse sur un réseau carboné. Les deux autres tiennent.")}
 ]}
],
quiz:[
 {q:_("Running an electrolyser fewer hours mainly raises…","Faire tourner un électrolyseur moins d’heures augmente surtout…"),o:_(["Capital cost per kg","Electricity per kg","Hydrogen’s LHV","Water use per kg"],["Le capital par kg","L’électricité par kg","Le PCI de l’hydrogène","L’eau par kg"]),a:0,w:_("Fixed costs spread over fewer kilograms.","Les coûts fixes portent sur moins de kilos.")},
 {q:_("Hydrogen’s flammable range in air is about…","La plage d’inflammabilité de l’hydrogène dans l’air est d’environ…"),o:_(["4–75 %","10–12 %","0.5–1 %","90–100 %"],["4–75 %","10–12 %","0,5–1 %","90–100 %"]),a:0,w:_("Much wider than natural gas.","Bien plus large que le gaz naturel.")},
 {q:_("Per litre, hydrogen at 700 bar holds roughly…","Par litre, l’hydrogène à 700 bar contient environ…"),o:_(["One eighth of diesel’s energy","The same as diesel","Twice diesel","One thousandth of diesel"],["Un huitième du gazole","Autant que le gazole","Le double du gazole","Un millième du gazole"]),a:0,w:_("1.3 against 10 kWh/L.","1,3 contre 10 kWh/L.")},
 {q:_("For heating island homes, the efficient choice is usually…","Pour chauffer les logements de l’île, le choix efficace est généralement…"),o:_(["Electric heat pumps","Hydrogen boilers","Ammonia stoves","Diesel heaters"],["Des pompes à chaleur électriques","Des chaudières à hydrogène","Des poêles à ammoniac","Le gazole"]),a:0,w:_("Several times more efficient than burning hydrogen.","Plusieurs fois plus efficace que brûler de l’hydrogène.")}
]});

/* ---------- Ten more exam questions ---------- */
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e3&&window.ACAD_EXAMS.e3.push(
 {q:_("Halving system inertia does what to the initial RoCoF after a trip?","Diviser l’inertie par deux fait quoi au RoCoF initial après un déclenchement ?"),o:_(["Doubles it","Halves it","No change","Squares it"],["Le double","Le divise par deux","Rien","L’élève au carré"]),a:0,w:_("RoCoF is inversely proportional to H.","Le RoCoF est inversement proportionnel à H.")},
 {q:_("A 50 MW / 200 MWh battery has a duration of…","Une batterie de 50 MW / 200 MWh a une durée de…"),o:_(["4 hours","0.25 hours","250 hours","10 hours"],["4 heures","0,25 heure","250 heures","10 heures"]),a:0,w:_("MWh / MW.","MWh / MW.")},
 {q:_("Hydrogen from grid power at 0.40 kg CO₂/kWh (52 kWh/kg) emits about…","L’hydrogène du réseau à 0,40 kg CO₂/kWh (52 kWh/kg) émet environ…"),o:_(["20.8 kg CO₂/kg","9.5 kg CO₂/kg","0.4 kg CO₂/kg","2.1 kg CO₂/kg"],["20,8 kg CO₂/kg","9,5 kg CO₂/kg","0,4 kg CO₂/kg","2,1 kg CO₂/kg"]),a:0,w:_("Worse than grey.","Pire que le gris.")},
 {q:_("Lifetime throughput of 100 MWh, 6,000 cycles at 80 % depth?","Débit sur la durée de vie de 100 MWh, 6 000 cycles à 80 % ?"),o:_(["480,000 MWh","600,000 MWh","4,800 MWh","48,000 MWh"],["480 000 MWh","600 000 MWh","4 800 MWh","48 000 MWh"]),a:0,w:_("6,000 × 0.8 × 100.","6 000 × 0,8 × 100.")},
 {q:_("At 88 % efficiency, buying at €30 and selling at €120, margin for 100 MWh sold?","À 88 % de rendement, achat à 30 € et vente à 120 €, marge pour 100 MWh vendus ?"),o:_(["About €8,600","About €9,000","About €12,000","About €3,400"],["Environ 8 600 €","Environ 9 000 €","Environ 12 000 €","Environ 3 400 €"]),a:0,w:_("12,000 − 113.6 × 30.","12 000 − 113,6 × 30.")},
 {q:_("Firm 352 MW, peak 300 MW, largest unit 60 MW. N-1 result?","Ferme 352 MW, pointe 300 MW, plus grosse unité 60 MW. Résultat N-1 ?"),o:_(["8 MW short","52 MW spare","60 MW spare","Exactly balanced"],["8 MW manquent","52 MW d’excédent","60 MW d’excédent","Équilibre exact"]),a:0,w:_("292 against 300.","292 pour 300.")},
 {q:_("Why is solar’s capacity credit low for an evening peak?","Pourquoi le crédit de capacité solaire est-il faible pour une pointe du soir ?"),o:_(["The sun has set","Panels degrade","Inverters trip","Clouds at noon"],["Le soleil est couché","Les panneaux s’usent","Les onduleurs déclenchent","Les nuages à midi"]),a:0,w:_("Output at the hour of need.","La production à l’heure du besoin.")},
 {q:_("LCOH with €2.34/kg fixed costs and €50/MWh power at 52 kWh/kg?","Coût avec 2,34 €/kg de coûts fixes et une électricité à 50 €/MWh à 52 kWh/kg ?"),o:_(["€4.94/kg","€2.60/kg","€52/kg","€2.34/kg"],["4,94 €/kg","2,60 €/kg","52 €/kg","2,34 €/kg"]),a:0,w:_("2.34 + 2.60.","2,34 + 2,60.")},
 {q:_("Which hazard is specific to hydrogen flames?","Quel danger est propre aux flammes d’hydrogène ?"),o:_(["They are nearly invisible","They are black","They need oxygen-free air","They only burn below 0 °C"],["Elles sont presque invisibles","Elles sont noires","Elles exigent un air sans oxygène","Elles ne brûlent que sous 0 °C"]),a:0,w:_("Use flame detectors.","Utiliser des détecteurs.")},
 {q:_("For daily shifting of solar to the evening, which storage is usually best?","Pour déplacer chaque jour le solaire vers le soir, quel stockage est généralement le meilleur ?"),o:_(["Batteries","Hydrogen power-to-power","Seasonal gas storage","Ammonia"],["Les batteries","L’hydrogène électricité-électricité","Le stockage saisonnier de gaz","L’ammoniac"]),a:0,w:_("85 % against about 34 %.","85 % contre environ 34 %.")}
);
})();
