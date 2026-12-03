/* Climate & energy track, course 3: Storage, grids and hydrogen. Dec 2026.
   Level: introductory engineering school; hand calculations. Values are typical teaching values:
   Li-ion round trip ~85–90%, pumped hydro ~70–80%, hydrogen power-to-power ~30–40%; H2 LHV 33.3 kWh/kg; electrolysis ~50–55 kWh/kg; grey H2 ~9–10 kgCO2/kgH2.
   Case: Ondra Engineering advises an island utility moving to high shares of solar and wind. */
(function(){
const _=(en,fr)=>({en,fr});
const AMARA={name:_("Dr Amara Okafor","Dr Amara Okafor"),role:_("Principal engineer","Ingénieure principale"),c:"#2E7D8A"};
const HENRIK={name:_("Henrik Dahl","Henrik Dahl"),role:_("Grid and storage lead","Responsable réseaux et stockage"),c:"#3F6FB5"};
const KENJI={name:_("Kenji Mori","Kenji Mori"),role:_("Client, island utility planning manager","Client, responsable de la planification d’un réseau insulaire"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"e3m1",t:_("How a power grid stays balanced","Comment un réseau électrique reste équilibré"),
lessons:[
{id:"e3m1l1",min:12,t:_("Frequency, inertia and the duck curve","Fréquence, inertie et courbe en canard"),
 goals:_(["Explain why supply must match demand every second","Understand inertia and frequency response","Read a net-load curve"],["Expliquer pourquoi l’offre doit égaler la demande à chaque seconde","Comprendre inertie et réglage de fréquence","Lire une courbe de charge nette"]),
 steps:[
 {k:"vis",v:"deck",h:_("An island with too much sun at noon","Une île avec trop de soleil à midi"),
  intro:_("An island utility serves 400,000 people with diesel and gas engines, 180 MW of solar and a small wind farm. On sunny afternoons it now curtails solar; at 7 p.m. it scrambles to start engines. It has asked Ondra how far it can go towards 80% renewable electricity.","Un réseau insulaire alimente 400 000 personnes avec des moteurs diesel et gaz, 180 MW de solaire et un petit parc éolien. Les après-midi ensoleillés, il écrête le solaire ; à 19 h, il doit démarrer des moteurs en urgence. Il demande à Ondra jusqu’où il peut aller vers 80 % d’électricité renouvelable."),
  slides:[
  {l:"big",kick:_("The basic rule","La règle de base"),big:_("Electricity is not stored in the wires. Every second, generation must equal demand plus losses. Any mismatch shows up as a change in frequency, 50 or 60 Hz depending on the grid.","L’électricité ne se stocke pas dans les câbles. À chaque seconde, la production doit égaler la demande plus les pertes. Tout écart se traduit par une variation de fréquence, 50 ou 60 Hz selon le réseau."),sub:_("Too little generation: frequency falls. Too much: it rises. Protection relays disconnect load or generators if it moves too far.","Pas assez de production : la fréquence baisse. Trop : elle monte. Des protections déconnectent charges ou centrales si elle s’écarte trop.")},
  {l:"flow",h:_("What happens when a 30 MW engine trips","Ce qui se passe quand un moteur de 30 MW déclenche"),steps:[
   {h:_("0–2 seconds","0–2 secondes"),p:_("Inertia: spinning machines slow down and release kinetic energy, limiting how fast frequency falls.","Inertie : les machines tournantes ralentissent et libèrent leur énergie cinétique, ce qui freine la chute de fréquence.")},
   {h:_("2–30 seconds","2–30 secondes"),p:_("Primary response: governors and batteries add power automatically.","Réglage primaire : régulateurs et batteries ajoutent de la puissance automatiquement.")},
   {h:_("Minutes","Minutes"),p:_("Secondary reserves restore frequency to 50 Hz.","Les réserves secondaires ramènent la fréquence à 50 Hz.")},
   {h:_("Tens of minutes","Dizaines de minutes"),p:_("Operators reschedule units to rebuild reserves.","Les opérateurs reprogramment les unités pour reconstituer les réserves.")}]},
  {l:"bars",h:_("A sunny weekday on the island: net load (demand minus solar)","Un jour ensoleillé sur l’île : charge nette (demande moins solaire)"),rows:[{lab:_("6 a.m.","6 h"),v:210,val:_("210 MW","210 MW")},{lab:_("10 a.m.","10 h"),v:120,val:_("120 MW","120 MW")},{lab:_("1 p.m.","13 h"),v:70,val:_("70 MW","70 MW")},{lab:_("5 p.m.","17 h"),v:170,val:_("170 MW","170 MW")},{lab:_("7 p.m.","19 h"),v:290,val:_("290 MW","290 MW")}],note:_("The midday dip and evening ramp give the famous “duck curve” shape.","Le creux de midi et la rampe du soir donnent la fameuse forme de « canard ».")}]},
 {k:"num",q:_("Net load rises from 170 MW at 5 p.m. to 290 MW at 7 p.m. What average ramp must the other resources deliver, in MW per hour?","La charge nette passe de 170 MW à 17 h à 290 MW à 19 h. Quelle rampe moyenne les autres moyens doivent-ils fournir, en MW par heure ?"),a:60,tol:0.5,unit:"MW/h",
  w:_("(290 − 170) / 2 h = 60 MW/h, on a system peaking near 290 MW. Fast, flexible resources are needed.","(290 − 170) / 2 h = 60 MW/h, sur un système dont la pointe est proche de 290 MW. Il faut des moyens rapides et flexibles.")},
 {k:"mcq",q:_("Why does replacing engines with solar and wind make frequency control harder on a small grid?","Pourquoi remplacer des moteurs par du solaire et de l’éolien complique-t-il le réglage de fréquence sur un petit réseau ?"),
  o:_(["Inverter-based plants provide little natural inertia","Solar panels raise the grid frequency at noon","Wind turbines draw power from the grid at night","Renewables cannot be connected to AC grids"],["Les centrales à onduleurs apportent peu d’inertie naturelle","Les panneaux solaires font monter la fréquence à midi","Les éoliennes consomment de l’électricité la nuit","Les renouvelables ne peuvent se raccorder en alternatif"]),a:0,
  w:_("Grid-forming inverters and batteries can supply fast synthetic response, but they must be specified for it.","Des onduleurs grid-forming et des batteries peuvent fournir une réponse synthétique rapide, à condition de l’exiger dans le cahier des charges.")},
 {k:"sort",q:_("Does each option help absorb the midday surplus or cover the evening ramp?","Chaque option aide-t-elle à absorber le surplus de midi ou à couvrir la rampe du soir ?"),cats:_(["Absorb midday surplus","Cover evening ramp"],["Absorber le surplus de midi","Couvrir la rampe du soir"]),
  items:[[_("Charging batteries from solar","Charger les batteries avec le solaire"),0],[_("Discharging batteries","Décharger les batteries"),1],[_("Shifting water heating and desalination to noon","Décaler chauffe-eau et dessalement à midi"),0],[_("Fast-starting gas engines","Moteurs à gaz à démarrage rapide"),1]],
  w:_("Storage does both: it moves energy from the dip to the ramp. Demand flexibility moves load into the dip.","Le stockage fait les deux : il déplace l’énergie du creux vers la rampe. La flexibilité de la demande déplace la consommation vers le creux.")}
 ]},
{id:"e3m1l2",min:12,t:_("Transmission and losses","Transport d’électricité et pertes"),
 goals:_(["Compute resistive losses","See why high voltage matters","Know when HVDC is used"],["Calculer les pertes résistives","Comprendre l’intérêt de la haute tension","Savoir quand on utilise le CCHT"]),
 steps:[
 {k:"vis",v:"deck",h:_("A cable to the neighbouring island","Un câble vers l’île voisine"),
  slides:[
  {l:"big",kick:_("Resistive losses","Pertes résistives"),big:_("For a simplified DC line, current I = P / V and losses = I²R. Doubling the voltage halves the current and divides losses by four.","Pour une ligne continue simplifiée, le courant I = P / V et les pertes = I²R. Doubler la tension divise le courant par deux et les pertes par quatre."),sub:_("That is why bulk power travels at hundreds of kilovolts.","C’est pourquoi l’énergie en masse circule à des centaines de kilovolts.")},
  {l:"compare",neutral:true,h:_("AC or DC for long links","Alternatif ou continu pour les grandes liaisons"),
   left:{h:_("HVAC","CAHT"),items:_(["Simple, cheap substations","Cable charging current limits subsea length to roughly 50–100 km","Most grids are built this way"],["Postes simples et bon marché","Le courant capacitif limite les câbles sous-marins à environ 50–100 km","La majorité des réseaux"])},
   right:{h:_("HVDC","CCHT"),items:_(["Costly converter stations","Lower losses over long distances and subsea","Links grids with different frequencies"],["Stations de conversion coûteuses","Moins de pertes sur longue distance et sous la mer","Relie des réseaux de fréquences différentes"])}}]},
 {k:"num",q:_("A simplified DC link carries 1,000 MW at 500 kV through a total resistance of 5 Ω. What are the losses, in MW?","Une liaison continue simplifiée transporte 1 000 MW sous 500 kV, résistance totale 5 Ω. Quelles sont les pertes, en MW ?"),a:20,tol:0.2,unit:"MW",
  w:_("I = 1,000×10⁶ / 500×10³ = 2,000 A. I²R = 4×10⁶ × 5 = 20×10⁶ W = 20 MW, or 2%.","I = 1 000×10⁶ / 500×10³ = 2 000 A. I²R = 4×10⁶ × 5 = 20×10⁶ W = 20 MW, soit 2 %.")},
 {k:"num",q:_("Same power and resistance, but at 250 kV. What are the losses now, in MW?","Même puissance et même résistance, mais sous 250 kV. Quelles sont les pertes, en MW ?"),a:80,tol:0.5,unit:"MW",
  w:_("I = 4,000 A; I²R = 16×10⁶ × 5 = 80 MW, four times more, 8% of the power.","I = 4 000 A ; I²R = 16×10⁶ × 5 = 80 MW, quatre fois plus, 8 % de la puissance.")},
 {k:"mcq",q:_("The islands are 140 km apart across deep water. Which link would you study first?","Les îles sont à 140 km l’une de l’autre, par grands fonds. Quelle liaison étudier en premier ?"),
  o:_(["HVDC subsea cable","HVAC overhead line","Low-voltage AC cable","No link: grids cannot connect"],["Un câble sous-marin CCHT","Une ligne aérienne CAHT","Un câble alternatif basse tension","Aucune : les réseaux ne se relient pas"]),a:0,
  w:_("Long subsea AC cables lose too much capacity to charging current; HVDC avoids this.","Les longs câbles sous-marins en alternatif perdent trop de capacité en courant capacitif ; le CCHT évite ce problème.")}
 ]}
],
quiz:[
 {q:_("When generation falls short of demand, frequency…","Quand la production est inférieure à la demande, la fréquence…"),o:_(["Falls","Rises","Stays fixed","Doubles"],["Baisse","Monte","Reste fixe","Double"]),a:0,w:_("Machines slow down.","Les machines ralentissent.")},
 {q:_("Inertia comes mainly from…","L’inertie vient surtout…"),o:_(["Spinning synchronous machines","Rooftop solar panels","High-voltage transmission towers","Household smart meters"],["Des machines synchrones tournantes","Des panneaux solaires","Des pylônes","Des compteurs intelligents"]),a:0,w:_("Kinetic energy.","Énergie cinétique.")},
 {q:_("Doubling line voltage at the same power divides losses by…","Doubler la tension à puissance égale divise les pertes par…"),o:_(["4","2","8","1"],["4","2","8","1"]),a:0,w:_("I²R.","I²R.")},
 {q:_("The duck curve’s evening ramp comes from…","La rampe du soir de la courbe en canard vient…"),o:_(["Solar fading as demand rises","Wind stopping at sunset","Higher losses at night","Meters resetting"],["Du solaire qui faiblit quand la demande monte","Du vent qui cesse au coucher du soleil","De pertes bien plus fortes la nuit","De compteurs remis à zéro chaque soir"]),a:0,w:_("Net load jumps.","La charge nette bondit.")}
]};

M[1]={id:"e3m2",t:_("Energy storage","Le stockage de l’énergie"),
lessons:[
{id:"e3m2l1",min:13,t:_("Power, energy, duration and efficiency","Puissance, énergie, durée et rendement"),
 goals:_(["Separate MW from MWh","Compute round-trip losses","Size a battery for the evening peak"],["Distinguer MW et MWh","Calculer les pertes aller-retour","Dimensionner une batterie pour la pointe du soir"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two numbers on every battery","Deux chiffres sur chaque batterie"),
  slides:[
  {l:"icons",h:_("Storage metrics","Les métriques du stockage"),items:[
   {ic:"chart",h:_("Power (MW)","Puissance (MW)"),p:_("How fast it can charge or discharge.","À quelle vitesse il charge ou décharge.")},
   {ic:"doc",h:_("Energy (MWh)","Énergie (MWh)"),p:_("How much it can store.","Combien il peut stocker.")},
   {ic:"clock",h:_("Duration (h)","Durée (h)"),p:_("Energy ÷ power: a 100 MW / 400 MWh battery is a 4-hour system.","Énergie ÷ puissance : une batterie 100 MW / 400 MWh est un système de 4 heures.")},
   {ic:"recycle",h:_("Round-trip efficiency","Rendement aller-retour"),p:_("Energy out ÷ energy in. Li-ion about 85–90%.","Énergie restituée ÷ énergie absorbée. Li-ion environ 85–90 %.")}]},
  {l:"bars",h:_("Typical round-trip efficiency","Rendement aller-retour typique"),rows:[{lab:_("Lithium-ion battery","Batterie lithium-ion"),v:88,val:_("85–90%","85–90 %")},{lab:_("Pumped hydro","STEP (hydraulique pompée)"),v:75,val:_("70–80%","70–80 %")},{lab:_("Molten-salt thermal (heat to heat)","Thermique au sel fondu (chaleur à chaleur)"),v:95,val:_("> 90% of heat","> 90 % de la chaleur")},{lab:_("Hydrogen, power to power","Hydrogène, électricité à électricité"),v:35,val:_("30–40%","30–40 %")}],note:_("Thermal storage keeps heat well, but turning solar heat into electricity has its own steam-cycle efficiency.","Le stockage thermique conserve bien la chaleur, mais la transformer en électricité a son propre rendement de cycle vapeur.")}]},
 {k:"num",q:_("A battery with 88% round-trip efficiency is charged with 400 MWh of midday solar. How much energy can it deliver in the evening, in MWh?","Une batterie de rendement aller-retour 88 % est chargée avec 400 MWh de solaire de midi. Combien d’énergie peut-elle restituer le soir, en MWh ?"),a:352,tol:0.5,unit:"MWh",
  w:_("400 × 0.88 = 352 MWh. The 48 MWh lost becomes heat in cells and converters.","400 × 0,88 = 352 MWh. Les 48 MWh perdus deviennent de la chaleur dans les cellules et convertisseurs.")},
 {k:"num",q:_("The evening ramp needs 120 MW for 3 hours above what engines can provide. What battery energy capacity is needed, in MWh, before allowing for losses?","La rampe du soir exige 120 MW pendant 3 heures au-delà des moteurs. Quelle capacité énergétique de batterie faut-il, en MWh, avant pertes ?"),a:360,tol:0.5,unit:"MWh",
  w:_("120 MW × 3 h = 360 MWh of discharge, so a 120 MW / 360 MWh system, plus a margin for ageing and minimum state of charge.","120 MW × 3 h = 360 MWh de décharge, soit un système 120 MW / 360 MWh, plus une marge pour le vieillissement et l’état de charge minimal.")},
 {k:"mcq",q:_("Kenji’s team proposes a 300 MW / 300 MWh battery to cover a 4-hour evening peak of 75 MW. What is wrong?","L’équipe de Kenji propose une batterie 300 MW / 300 MWh pour couvrir une pointe de 75 MW pendant 4 heures. Qu’est-ce qui cloche ?"),
  o:_(["Too much power and too little duration","The energy figure is far too large","Batteries cannot discharge for 4 hours","Nothing: it matches the need exactly"],["Trop de puissance et pas assez de durée","L’énergie prévue est bien trop grande","Une batterie ne décharge pas 4 heures","Rien : elle correspond exactement"]),a:0,
  w:_("The need is 75 MW × 4 h = 300 MWh, so a 75 MW / 300 MWh, 4-hour system. Power costs money too.","Le besoin est 75 MW × 4 h = 300 MWh, donc un système 75 MW / 300 MWh de 4 heures. La puissance a aussi un coût.")}
 ]},
{id:"e3m2l2",min:12,t:_("Pumped hydro and long-duration storage","STEP et stockage de longue durée"),
 goals:_(["Compute pumped-hydro energy","Match storage type to duration","Know the long-duration options"],["Calculer l’énergie d’une STEP","Associer type de stockage et durée","Connaître les options de longue durée"]),
 steps:[
 {k:"vis",v:"deck",h:_("A reservoir on the volcano","Un réservoir sur le volcan"),
  slides:[
  {l:"big",kick:_("Worked example","Exemple résolu"),big:_("Pumped hydro stores E = m g h. One million cubic metres of water (10⁹ kg) lifted 300 m holds 10⁹ × 9.81 × 300 = 2.94×10¹² J, or about 817 MWh. With 90% turbine efficiency, about 736 MWh comes back as electricity.","Une STEP stocke E = m g h. Un million de mètres cubes d’eau (10⁹ kg) élevés de 300 m contiennent 10⁹ × 9,81 × 300 = 2,94×10¹² J, soit environ 817 MWh. Avec un rendement turbine de 90 %, environ 736 MWh reviennent en électricité."),sub:_("1 MWh = 3.6×10⁹ J. Pumped hydro is most of the world’s installed storage energy.","1 MWh = 3,6×10⁹ J. Les STEP représentent l’essentiel de l’énergie de stockage installée dans le monde.")},
  {l:"compare",neutral:true,h:_("Matching storage to the job","Associer stockage et usage"),
   left:{h:_("Hours (daily cycling)","Heures (cycle quotidien)"),items:_(["Lithium-ion batteries","Pumped hydro","Molten-salt heat in CSP plants"],["Batteries lithium-ion","STEP","Chaleur au sel fondu des centrales CSP"])},
   right:{h:_("Days to seasons","Jours à saisons"),items:_(["Large pumped-hydro reservoirs","Hydrogen in salt caverns","Emerging: iron-air, compressed air"],["Grands réservoirs de STEP","Hydrogène en cavités salines","Émergents : fer-air, air comprimé"])}}]},
 {k:"num",q:_("An upper reservoir holds 500,000 m³ with a 200 m head. What is the stored potential energy, in MWh? (E = m g h; 1 MWh = 3.6×10⁹ J. Nearest whole number.)","Un réservoir supérieur contient 500 000 m³ avec 200 m de chute. Quelle énergie potentielle stocke-t-il, en MWh ? (E = m g h ; 1 MWh = 3,6×10⁹ J. Arrondi à l’unité.)"),a:273,tol:1,unit:"MWh",
  w:_("5×10⁸ kg × 9.81 × 200 = 9.81×10¹¹ J ÷ 3.6×10⁹ = 272.5 ≈ 273 MWh.","5×10⁸ kg × 9,81 × 200 = 9,81×10¹¹ J ÷ 3,6×10⁹ = 272,5 ≈ 273 MWh.")},
 {k:"match",q:_("Match each need to the most suitable storage.","Associez chaque besoin au stockage le plus adapté."),
  pairs:_([["Frequency response within a second","Lithium-ion battery"],["Moving solar to the evening every day","Battery or pumped hydro"],["A week of low wind in winter","Hydrogen or large reservoirs"],["Evening power from a CSP plant","Molten-salt thermal storage"]],[["Réglage de fréquence en moins d’une seconde","Batterie lithium-ion"],["Déplacer le solaire vers le soir chaque jour","Batterie ou STEP"],["Une semaine de vent faible en hiver","Hydrogène ou grands réservoirs"],["Électricité du soir d’une centrale CSP","Stockage thermique au sel fondu"]]),
  w:_("Duration drives the choice: cost per kW favours batteries for short tasks, cost per kWh favours bulk storage for long ones.","La durée guide le choix : le coût par kW favorise les batteries pour les tâches courtes, le coût par kWh favorise le stockage massif pour les longues.")}
 ]}
],
quiz:[
 {q:_("A 100 MW / 400 MWh battery has a duration of…","Une batterie 100 MW / 400 MWh a une durée de…"),o:_(["4 hours","40 hours","0.25 hours","400 hours"],["4 heures","40 heures","0,25 heure","400 heures"]),a:0,w:_("MWh ÷ MW.","MWh ÷ MW.")},
 {q:_("Li-ion round-trip efficiency is about…","Le rendement aller-retour du Li-ion est d’environ…"),o:_(["85–90%","30–40%","50%","99.9%"],["85–90 %","30–40 %","50 %","99,9 %"]),a:0,w:_("Typical value.","Valeur typique.")},
 {q:_("Pumped-hydro energy depends on…","L’énergie d’une STEP dépend…"),o:_(["Water mass and head","Wind speed","Battery chemistry","Grid frequency"],["De la masse d’eau et de la chute","Du vent","De la chimie des batteries","De la fréquence"]),a:0,w:_("mgh.","mgh.")},
 {q:_("For a week of low wind, consider…","Pour une semaine de vent faible, envisager…"),o:_(["Hydrogen or big reservoirs","Only 1-hour batteries","Supercapacitors","More solar panels only"],["Hydrogène ou grands réservoirs","Seulement des batteries d’1 heure","Des supercondensateurs","Seulement plus de solaire"]),a:0,w:_("Long duration.","Longue durée.")}
]};

M[2]={id:"e3m3",t:_("Hydrogen: where it fits","L’hydrogène : où il a sa place"),
lessons:[
{id:"e3m3l1",min:13,t:_("Producing hydrogen and its efficiency chain","Produire de l’hydrogène et sa chaîne de rendement"),
 goals:_(["Compute electrolysis energy use","Compare hydrogen by carbon intensity","Compute power-to-power efficiency"],["Calculer l’énergie de l’électrolyse","Comparer l’hydrogène par intensité carbone","Calculer le rendement électricité-électricité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Hydrogen for the island?","De l’hydrogène pour l’île ?"),
  slides:[
  {l:"dialog",scene:_("Board presentation","Présentation au conseil"),lines:[
   say(KENJI,"A vendor says we should turn all surplus solar into hydrogen and burn it at night.","Un fournisseur dit qu’il faudrait transformer tout le surplus solaire en hydrogène et le brûler la nuit."),
   say(HENRIK,"Each kWh of solar would give back about a third of a kWh. Batteries give back almost nine-tenths.","Chaque kWh solaire rendrait environ un tiers de kWh. Les batteries en rendent près de neuf dixièmes."),
   you("Let’s put the numbers on the table, then see where hydrogen really earns its place.","Mettons les chiffres sur la table, puis voyons où l’hydrogène se justifie vraiment.")]},
  {l:"flow",h:_("Power to hydrogen to power","Électricité, hydrogène, électricité"),steps:[
   {h:_("Electrolysis","Électrolyse"),p:_("About 50–55 kWh of electricity per kg of H₂.","Environ 50 à 55 kWh d’électricité par kg d’H₂.")},
   {h:_("Energy content","Contenu énergétique"),p:_("1 kg of H₂ holds 33.3 kWh (lower heating value).","1 kg d’H₂ contient 33,3 kWh (pouvoir calorifique inférieur).")},
   {h:_("Compression and storage","Compression et stockage"),p:_("Several percent more is lost.","Quelques pour cent supplémentaires perdus.")},
   {h:_("Fuel cell or turbine","Pile à combustible ou turbine"),p:_("About 50–60% back to electricity.","Environ 50 à 60 % reconvertis en électricité.")}]},
  {l:"compare",neutral:true,h:_("Judge hydrogen by its carbon intensity, not its colour","Juger l’hydrogène par son intensité carbone, pas sa couleur"),
   left:{h:_("From natural gas (SMR)","Du gaz naturel (vaporeformage)"),items:_(["About 9–10 kg CO₂ per kg H₂ without capture","Most hydrogen made today","With CO₂ capture: lower, depends on capture rate and methane leaks"],["Environ 9 à 10 kg de CO₂ par kg d’H₂ sans captage","L’essentiel de l’hydrogène produit aujourd’hui","Avec captage : moins, selon le taux de captage et les fuites de méthane"])},
   right:{h:_("From electrolysis","Par électrolyse"),items:_(["Emissions depend on the electricity used","Near zero with dedicated renewables","High if powered by a coal-heavy grid"],["Émissions selon l’électricité utilisée","Quasi nulles avec des renouvelables dédiées","Élevées avec un réseau très charbonné"])}}]},
 {k:"num",q:_("An electrolyser uses 52 kWh per kg of H₂. What is its efficiency on a lower-heating-value basis (33.3 kWh/kg), in percent? (One decimal.)","Un électrolyseur consomme 52 kWh par kg d’H₂. Quel est son rendement sur PCI (33,3 kWh/kg), en pourcentage ? (Une décimale.)"),a:64.0,tol:0.2,unit:"%",
  w:_("33.3 / 52 = 0.640, so 64.0%.","33,3 / 52 = 0,640, soit 64,0 %.")},
 {k:"num",q:_("Electrolysis 64%, compression and storage 95%, fuel cell 55%. What is the power-to-power efficiency, in percent? (One decimal.)","Électrolyse 64 %, compression et stockage 95 %, pile à combustible 55 %. Quel est le rendement électricité-électricité, en pourcentage ? (Une décimale.)"),a:33.4,tol:0.2,unit:"%",
  w:_("0.64 × 0.95 × 0.55 = 0.334, about a third, against roughly 88% for a battery.","0,64 × 0,95 × 0,55 = 0,334, environ un tiers, contre près de 88 % pour une batterie.")},
 {k:"num",q:_("The island’s refinery uses 8,000 t of grey hydrogen a year at 9.5 kg CO₂ per kg. How many tonnes of CO₂ a year is that?","La raffinerie de l’île consomme 8 000 t d’hydrogène gris par an à 9,5 kg de CO₂ par kg. Combien de tonnes de CO₂ par an cela représente-t-il ?"),a:76000,tol:10,unit:"t",
  w:_("8,000 t × 9.5 = 76,000 t CO₂ a year: replacing existing grey hydrogen is a clear first use for clean hydrogen.","8 000 t × 9,5 = 76 000 t de CO₂ par an : remplacer l’hydrogène gris existant est un premier usage évident de l’hydrogène propre.")}
 ]},
{id:"e3m3l2",min:12,t:_("Capstone: an 80% renewable plan for the island","Projet final : un plan à 80 % renouvelable pour l’île"),
 goals:_(["Rank hydrogen uses","Combine storage, grid and flexibility","Present a plan with its limits"],["Hiérarchiser les usages de l’hydrogène","Combiner stockage, réseau et flexibilité","Présenter un plan avec ses limites"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where hydrogen earns its place","Là où l’hydrogène se justifie"),
  slides:[
  {l:"icons",h:_("A rough ranking of uses","Une hiérarchie approximative des usages"),items:[
   {ic:"check",h:_("Strong case","Usage pertinent"),p:_("Replacing grey hydrogen in refining and fertilizer; steelmaking by direct reduction.","Remplacer l’hydrogène gris en raffinage et engrais ; sidérurgie par réduction directe.")},
   {ic:"scale",h:_("Possible","Possible"),p:_("Shipping fuels such as ammonia or methanol; seasonal power backup.","Carburants maritimes comme l’ammoniac ou le méthanol ; secours saisonnier du réseau.")},
   {ic:"x",h:_("Weak case","Usage peu pertinent"),p:_("Cars and home heating, where batteries and heat pumps are far more efficient.","Voitures et chauffage domestique, où batteries et pompes à chaleur sont bien plus efficaces.")}]},
  {l:"flow",h:_("The plan Ondra presents","Le plan présenté par Ondra"),steps:[
   {h:_("More solar and wind","Plus de solaire et d’éolien"),p:_("Sized to reach 80% of annual energy.","Dimensionnés pour atteindre 80 % de l’énergie annuelle.")},
   {h:_("4-hour batteries","Batteries de 4 heures"),p:_("Grid-forming, for the evening ramp and fast frequency response.","Grid-forming, pour la rampe du soir et le réglage rapide de fréquence.")},
   {h:_("Flexible demand","Demande flexible"),p:_("Desalination and water heating shifted to midday.","Dessalement et chauffe-eau décalés à midi.")},
   {h:_("Engines kept as backup","Moteurs gardés en secours"),p:_("Running rarely, for long low-wind spells.","Fonctionnant rarement, pour les longues périodes sans vent.")},
   {h:_("Clean hydrogen for the refinery","Hydrogène propre pour la raffinerie"),p:_("Replacing grey hydrogen, not burning it for power.","En remplacement de l’hydrogène gris, pas pour produire de l’électricité.")}]}]},
 {k:"spot",q:_("Tap the weak claims in the vendor’s brochure.","Touchez les affirmations faibles de la brochure du fournisseur."),
  sents:_(["Hydrogen is the most efficient way to store solar power for the evening.","Electrolysers can run on surplus renewable power that would otherwise be curtailed.","Hydrogen cars will be cheaper to run than electric cars on the island.","Replacing grey hydrogen at the refinery would cut about 76,000 t of CO₂ a year."],["L’hydrogène est le moyen le plus efficace de stocker le solaire pour le soir.","Les électrolyseurs peuvent utiliser le surplus renouvelable qui serait sinon écrêté.","Les voitures à hydrogène coûteront moins cher à l’usage que les voitures électriques sur l’île.","Remplacer l’hydrogène gris de la raffinerie réduirait d’environ 76 000 t de CO₂ par an."]),a:[0,2],
  w:_("At about a third round-trip efficiency, hydrogen is a poor daily store, and three times the energy per km makes hydrogen cars costly to run.","Avec un rendement aller-retour d’environ un tiers, l’hydrogène est un mauvais stockage quotidien, et trois fois plus d’énergie par km rend la voiture à hydrogène coûteuse à l’usage.")},
 {k:"fill",q:_("Complete the board summary.","Complétez la synthèse pour le conseil."),
  text:_("We cover the evening ramp with {0}, keep frequency stable with {1} inverters, shift {2} to midday, and use clean hydrogen to replace {3} hydrogen at the refinery.","Nous couvrons la rampe du soir avec des {0}, stabilisons la fréquence grâce à des onduleurs {1}, décalons la {2} vers midi, et utilisons l’hydrogène propre pour remplacer l’hydrogène {3} de la raffinerie."),
  bank:_(["4-hour batteries","grid-forming","flexible demand","grey","hydrogen cars","decorative","street lighting","green"],["batteries de 4 heures","grid-forming","demande flexible","gris","voitures à hydrogène","décoratifs","éclairage public","vert"]),a:[0,1,2,3],
  w:_("Each tool goes where it is most efficient.","Chaque outil va là où il est le plus efficace.")}
 ]}
],
quiz:[
 {q:_("Electrolysis uses roughly…","L’électrolyse consomme environ…"),o:_(["50–55 kWh per kg H₂","5 kWh per kg H₂","500 kWh per kg H₂","33 kWh per tonne H₂"],["50–55 kWh par kg d’H₂","5 kWh par kg d’H₂","500 kWh par kg d’H₂","33 kWh par tonne d’H₂"]),a:0,w:_("Typical value.","Valeur typique.")},
 {q:_("Hydrogen power-to-power efficiency is about…","Le rendement électricité-électricité de l’hydrogène est d’environ…"),o:_(["30–40%","85–90%","60–70%","5–10%"],["30–40 %","85–90 %","60–70 %","5–10 %"]),a:0,w:_("0.64 × 0.95 × 0.55.","0,64 × 0,95 × 0,55.")},
 {q:_("Grey hydrogen from SMR emits about…","L’hydrogène gris par vaporeformage émet environ…"),o:_(["9–10 kg CO₂ per kg","0.1 kg CO₂ per kg","50 kg CO₂ per kg","1 kg CO₂ per tonne"],["9–10 kg de CO₂ par kg","0,1 kg de CO₂ par kg","50 kg de CO₂ par kg","1 kg de CO₂ par tonne"]),a:0,w:_("Without capture.","Sans captage.")},
 {q:_("A strong first use of clean hydrogen is…","Un usage pertinent de l’hydrogène propre est…"),o:_(["Replacing grey hydrogen in refining","Heating individual family homes","Powering small city cars","Daily storage for the evening peak"],["Remplacer l’hydrogène gris en raffinage","Chauffer des maisons individuelles","Alimenter des voitures urbaines","Le stockage quotidien du soir"]),a:0,w:_("Existing demand.","Demande existante.")}
]};

const EX=[
{q:_("What happens to grid frequency when demand exceeds generation?","Que devient la fréquence quand la demande dépasse la production ?"),o:_(["It falls","It rises","It stays exactly constant","It switches to DC"],["Elle baisse","Elle monte","Elle reste parfaitement constante","Elle passe en continu"]),a:0,w:_("Machines slow down.","Les machines ralentissent.")},
{q:_("What provides inertia in a power system?","Qu’est-ce qui apporte l’inertie à un système électrique ?"),o:_(["Spinning synchronous generators","Rooftop solar panels","Distribution transformers","Electricity meters"],["Les alternateurs synchrones tournants","Les panneaux solaires en toiture","Les transformateurs de distribution","Les compteurs électriques"]),a:0,w:_("Stored kinetic energy.","Énergie cinétique stockée.")},
{q:_("What causes the evening ramp in a duck curve?","Qu’est-ce qui provoque la rampe du soir de la courbe en canard ?"),o:_(["Solar output falls as demand rises","Wind always stops at night","Losses jump after sunset","Batteries discharge automatically"],["La production solaire baisse quand la demande monte","Le vent s’arrête toujours pendant la nuit","Les pertes bondissent au coucher du soleil","Les batteries se déchargent toutes seules"]),a:0,w:_("Net load rises.","La charge nette monte.")},
{q:_("Net load rises 120 MW in 2 hours. What is the average ramp?","La charge nette monte de 120 MW en 2 heures. Quelle rampe moyenne ?"),o:_(["60 MW/h","240 MW/h","120 MW/h","30 MW/h"],["60 MW/h","240 MW/h","120 MW/h","30 MW/h"]),a:0,w:_("120 ÷ 2.","120 ÷ 2.")},
{q:_("Which options help absorb a midday solar surplus?","Quelles options aident à absorber un surplus solaire de midi ?"),o:_(["Charging batteries","Shifting desalination to noon","Shifting water heating to noon","Starting more gas engines"],["Charger les batteries","Décaler le dessalement à midi","Décaler les chauffe-eau à midi","Démarrer plus de moteurs à gaz"]),a:[0,1,2],w:_("Engines add supply.","Les moteurs ajoutent de l’offre.")},
{q:_("1,000 MW at 500 kV through 5 Ω gives losses of…","1 000 MW sous 500 kV à travers 5 Ω donnent des pertes de…"),o:_(["20 MW","2 MW","200 MW","10 MW"],["20 MW","2 MW","200 MW","10 MW"]),a:0,w:_("I = 2,000 A; I²R.","I = 2 000 A ; I²R.")},
{q:_("Halving the voltage at the same power multiplies losses by…","Diviser la tension par deux à puissance égale multiplie les pertes par…"),o:_(["4","2","0.5","8"],["4","2","0,5","8"]),a:0,w:_("I doubles; I² quadruples.","I double ; I² quadruple.")},
{q:_("Why is HVDC preferred for a 140 km subsea link?","Pourquoi préférer le CCHT pour une liaison sous-marine de 140 km ?"),o:_(["AC cables lose too much to charging current","DC cables need no insulation","AC cannot cross water by law","HVDC needs no converter stations"],["Les câbles alternatifs perdent trop en courant capacitif","Les câbles continus n’ont pas besoin d’isolant","La loi interdit l’alternatif sous l’eau","Le CCHT n’a pas besoin de stations de conversion"]),a:0,w:_("Long subsea cables.","Longs câbles sous-marins.")},
{q:_("What is the duration of a 100 MW / 400 MWh battery?","Quelle est la durée d’une batterie 100 MW / 400 MWh ?"),o:_(["4 hours","40 hours","0.25 hours","1 hour"],["4 heures","40 heures","0,25 heure","1 heure"]),a:0,w:_("400 ÷ 100.","400 ÷ 100.")},
{q:_("400 MWh charged at 88% round-trip efficiency returns…","400 MWh chargés avec 88 % de rendement aller-retour restituent…"),o:_(["352 MWh","400 MWh","312 MWh","88 MWh"],["352 MWh","400 MWh","312 MWh","88 MWh"]),a:0,w:_("400 × 0.88.","400 × 0,88.")},
{q:_("A 75 MW evening peak lasting 4 hours needs which battery?","Une pointe de 75 MW pendant 4 heures demande quelle batterie ?"),o:_(["75 MW / 300 MWh","300 MW / 300 MWh","75 MW / 75 MWh","300 MW / 75 MWh"],["75 MW / 300 MWh","300 MW / 300 MWh","75 MW / 75 MWh","300 MW / 75 MWh"]),a:0,w:_("Power × duration.","Puissance × durée.")},
{q:_("Which storage has the lowest power-to-power efficiency?","Quel stockage a le rendement électricité-électricité le plus bas ?"),o:_(["Hydrogen","Lithium-ion","Pumped hydro","Flywheel"],["L’hydrogène","Le lithium-ion","La STEP","Le volant d’inertie"]),a:0,w:_("About 30–40%.","Environ 30–40 %.")},
{q:_("One million m³ of water lifted 300 m stores about…","Un million de m³ d’eau élevés de 300 m stockent environ…"),o:_(["817 MWh","8.2 MWh","81,700 MWh","300 MWh"],["817 MWh","8,2 MWh","81 700 MWh","300 MWh"]),a:0,w:_("mgh ÷ 3.6×10⁹.","mgh ÷ 3,6×10⁹.")},
{q:_("Which suit long-duration or seasonal storage?","Lesquels conviennent au stockage de longue durée ou saisonnier ?"),o:_(["Hydrogen in salt caverns","Large pumped-hydro reservoirs","Iron-air batteries","Supercapacitors"],["L’hydrogène en cavités salines","Les grands réservoirs de STEP","Les batteries fer-air","Les supercondensateurs"]),a:[0,1,2],w:_("Supercapacitors: seconds.","Supercondensateurs : secondes.")},
{q:_("What is the energy content (LHV) of 1 kg of hydrogen?","Quel est le contenu énergétique (PCI) d’1 kg d’hydrogène ?"),o:_(["33.3 kWh","3.3 kWh","333 kWh","52 kWh"],["33,3 kWh","3,3 kWh","333 kWh","52 kWh"]),a:0,w:_("Lower heating value.","Pouvoir calorifique inférieur.")},
{q:_("An electrolyser using 52 kWh/kg has an LHV efficiency of about…","Un électrolyseur à 52 kWh/kg a un rendement PCI d’environ…"),o:_(["64%","33%","88%","52%"],["64 %","33 %","88 %","52 %"]),a:0,w:_("33.3 ÷ 52.","33,3 ÷ 52.")},
{q:_("64% × 95% × 55% gives a power-to-power efficiency of about…","64 % × 95 % × 55 % donnent un rendement électricité-électricité d’environ…"),o:_(["33%","55%","64%","20%"],["33 %","55 %","64 %","20 %"]),a:0,w:_("Product of stages.","Produit des étapes.")},
{q:_("What sets the carbon intensity of electrolytic hydrogen?","Qu’est-ce qui fixe l’intensité carbone de l’hydrogène électrolytique ?"),o:_(["The electricity used","The colour label chosen","The tank material","The pipeline length only"],["L’électricité utilisée","L’étiquette de couleur choisie","Le matériau du réservoir","La seule longueur du pipeline"]),a:0,w:_("Grid or dedicated renewables.","Réseau ou renouvelables dédiées.")},
{q:_("8,000 t of grey hydrogen at 9.5 kg CO₂/kg emits…","8 000 t d’hydrogène gris à 9,5 kg de CO₂/kg émettent…"),o:_(["76,000 t CO₂","7,600 t CO₂","760,000 t CO₂","8,000 t CO₂"],["76 000 t de CO₂","7 600 t de CO₂","760 000 t de CO₂","8 000 t de CO₂"]),a:0,w:_("8,000 × 9.5.","8 000 × 9,5.")},
{q:_("Which is a weak use of hydrogen?","Lequel est un usage peu pertinent de l’hydrogène ?"),o:_(["Heating individual homes","Fertilizer production","Steel by direct reduction","Replacing grey hydrogen in refining"],["Chauffer des maisons individuelles","Produire des engrais","L’acier par réduction directe","Remplacer l’hydrogène gris en raffinage"]),a:0,w:_("Heat pumps do better.","Les pompes à chaleur font mieux.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.e3={id:"e3",label:_("CLIMATE & ENERGY · COURSE 3","CLIMAT ET ÉNERGIE · COURS 3"),
 t:_("Storage, Grids and Hydrogen","Stockage, réseaux et hydrogène"),
 d:_("How a grid with high shares of solar and wind stays stable, by hand calculation: frequency, inertia and the duck curve, ramp rates, resistive losses and HVDC, storage power, energy, duration and round-trip efficiency, pumped hydro, long-duration options, electrolysis and the hydrogen efficiency chain, carbon intensity, and where hydrogen really fits.","Comment un réseau avec beaucoup de solaire et d’éolien reste stable, par le calcul : fréquence, inertie et courbe en canard, rampes, pertes résistives et CCHT, puissance, énergie, durée et rendement du stockage, STEP, options de longue durée, électrolyse et chaîne de rendement de l’hydrogène, intensité carbone, et où l’hydrogène a vraiment sa place."),
 case:{icon:"🔋",name:"Ondra Engineering",h:_("An island grid heading for 80% renewables","Un réseau insulaire en route vers 80 % de renouvelables"),p:_("You size batteries for a steep evening ramp, compare AC and DC for a subsea link, test a vendor’s hydrogen pitch against the numbers and present a plan the utility can build.","Vous dimensionnez des batteries pour une forte rampe du soir, comparez alternatif et continu pour un câble sous-marin, confrontez l’offre hydrogène d’un fournisseur aux chiffres et présentez un plan réalisable.")},
 certDisc:_("Ankaa Partners training certificate. Not an academic degree or a professional engineering qualification.","Certificat de formation Ankaa Partners. Ce n’est ni un diplôme universitaire ni une qualification professionnelle d’ingénieur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e3=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("e3");
})();
