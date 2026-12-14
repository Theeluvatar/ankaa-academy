/* Climate & energy track, course 4, extension (Dec 2026): a problem set per module and three new modules (energy efficiency
   and heat recovery; ammonia and aluminium; abatement costs and carbon contracts), bringing the course to the depth of e2.
   Teaching values, stated as such: coal ~0.34 kgCO2/kWh (LHV), natural gas ~0.20, methane LHV ~13.9 kWh/kg; clinker fuel CO2 ~0.3 t/t;
   scrap-based EAF steel ~0.4 tCO2/t vs BF-BOF ~2.0; ammonia N2 + 3 H2 → 2 NH3 (176.5 kg H2 per t NH3); aluminium smelting
   ~14.5 MWh/t, anode reaction 2 Al2O3 + 3 C → 4 Al + 3 CO2; fan affinity law P ∝ speed³. Carbon prices in questions are
   assumptions, not forecasts. Case: Ondra Engineering and the industrial cluster. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.e4; if(!C) return;
const YUKI={name:_("Yuki Tanaka","Yuki Tanaka"),role:_("Process engineer","Ingénieure procédés"),c:"#A8576A"};
const FARAH={name:_("Farah Siddiqui","Farah Siddiqui"),role:_("Client, head of sustainability at a cement group","Cliente, directrice développement durable d’un cimentier"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const mod=id=>C.modules.find(m=>m.id===id);
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const formulas=(items,h)=>({k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:h||_("Formulas for this set","Formules de cette série"),items}]});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});

mod("e4m1").lessons.push({id:"e4m1l3",min:20,t:_("Problem set 1: fuels and emissions","Série d’exercices 1 : combustibles et émissions"),
 goals:_(["Use stoichiometry for any hydrocarbon","Convert between kg, kWh and litres","Compare fuel switches"],["Appliquer la stœchiométrie à tout hydrocarbure","Convertir kg, kWh et litres","Comparer des changements de combustible"]),
 steps:[formulas([
  F("leaf","Stoichiometry","Stœchiométrie","kg CO₂ per kg fuel = (carbon atoms × 44) / molar mass","kg CO₂ par kg = (atomes de carbone × 44) / masse molaire"),
  F("chart","Per kWh","Par kWh","kg CO₂/kg ÷ LHV in kWh/kg","kg CO₂/kg ÷ PCI en kWh/kg"),
  F("factory","Typical factors","Facteurs courants","Gas 0.20, coal 0.34 kg CO₂/kWh; diesel 2.68 kg CO₂/L","Gaz 0,20, charbon 0,34 kg CO₂/kWh ; gazole 2,68 kg CO₂/L")]),
 N(_("Problem 1. Butane, C₄H₁₀ (58 g/mol). kg CO₂ per kg burned? (Two decimals.)","Problème 1. Butane, C₄H₁₀ (58 g/mol). kg de CO₂ par kg brûlé ? (Deux décimales.)"),3.03,0.01,"kg",_("4 × 44 = 176 g CO₂ per 58 g: 3.03 kg/kg.","4 × 44 = 176 g de CO₂ pour 58 g : 3,03 kg/kg.")),
 N(_("Problem 2. Methane gives 2.75 kg CO₂/kg and holds 13.9 kWh/kg. kg CO₂ per kWh? (Two decimals.)","Problème 2. Le méthane donne 2,75 kg CO₂/kg et contient 13,9 kWh/kg. kg de CO₂ par kWh ? (Deux décimales.)"),0.2,0.005,"kg/kWh",_("2.75 / 13.9 = 0.198 ≈ 0.20 kg/kWh: where the usual gas factor comes from.","2,75 / 13,9 = 0,198 ≈ 0,20 kg/kWh : d’où vient le facteur habituel du gaz.")),
 N(_("Problem 3. The airport’s ground fleet burns 500,000 litres of diesel a year. Tonnes of CO₂?","Problème 3. Les engins de piste de l’aéroport brûlent 500 000 litres de gazole par an. Tonnes de CO₂ ?"),1340,1,"t",_("500,000 × 2.68 = 1,340,000 kg = 1,340 t.","500 000 × 2,68 = 1 340 000 kg = 1 340 t.")),
 N(_("Problem 4. A dryer switches 50,000 MWh of fuel from coal to gas. CO₂ saved, in tonnes?","Problème 4. Un séchoir passe 50 000 MWh de combustible du charbon au gaz. CO₂ évité, en tonnes ?"),7000,10,"t",_("(0.34 − 0.20) × 50,000 MWh = 7,000 t: about 40 % less, not zero.","(0,34 − 0,20) × 50 000 MWh = 7 000 t : environ 40 % de moins, pas zéro.")),
 N(_("Problem 5. With an e-kerosene chain at 44.8 %, how much electricity makes 1 MWh of fuel, in MWh? (Two decimals.)","Problème 5. Avec une chaîne e-kérosène à 44,8 %, combien d’électricité pour 1 MWh de carburant, en MWh ? (Deux décimales.)"),2.23,0.01,"MWh",_("1 / 0.448 = 2.23 MWh.","1 / 0,448 = 2,23 MWh."))
 ]});

mod("e4m2").lessons.push({id:"e4m2l3",min:20,t:_("Problem set 2: cement and steel","Série d’exercices 2 : ciment et acier"),
 goals:_(["Split process and fuel emissions","Scale plant-level figures","Compare steel routes"],["Séparer émissions de procédé et de combustion","Passer à l’échelle de l’usine","Comparer les filières de l’acier"]),
 steps:[formulas([
  F("factory","Clinker","Clinker","Process 0.51 + fuel about 0.30 t CO₂ per t clinker","Procédé 0,51 + combustion environ 0,30 t CO₂ par t de clinker"),
  F("chart","Cement","Ciment","t CO₂/t cement = clinker share × t CO₂/t clinker","t CO₂/t ciment = part de clinker × t CO₂/t clinker"),
  F("scale","Steel routes","Filières acier","Blast furnace ~2.0, scrap electric furnace ~0.4 t CO₂/t","Haut fourneau ~2,0, four électrique à ferraille ~0,4 t CO₂/t"),
  F("target","Hydrogen iron","Fer à l’hydrogène","About 55 kg H₂ per t of iron; 52 kWh per kg H₂","Environ 55 kg H₂ par t de fer ; 52 kWh par kg H₂")]),
 N(_("Problem 1. A cement with 70 % clinker. Total CO₂ per t of cement (process + fuel)? (Two decimals.)","Problème 1. Un ciment à 70 % de clinker. CO₂ total par t de ciment (procédé + combustion) ? (Deux décimales.)"),0.57,0.01,"t",_("0.51 + 0.30 = 0.81 t per t clinker; × 0.7 = 0.567 ≈ 0.57 t.","0,51 + 0,30 = 0,81 t par t de clinker ; × 0,7 = 0,567 ≈ 0,57 t.")),
 N(_("Problem 2. The plant makes 2 million t of that cement. Annual CO₂, in million t? (Two decimals.)","Problème 2. L’usine produit 2 millions de t de ce ciment. CO₂ annuel, en millions de t ? (Deux décimales.)"),1.13,0.02,"Mt",_("2 × 0.567 = 1.13 Mt.","2 × 0,567 = 1,13 Mt.")),
 N(_("Problem 3. A capture unit catches 90 % of it. Captured CO₂, in million t? (Two decimals.)","Problème 3. Une unité de captage en prend 90 %. CO₂ capté, en millions de t ? (Deux décimales.)"),1.02,0.02,"Mt",_("1.134 × 0.9 = 1.02 Mt a year to transport and store.","1,134 × 0,9 = 1,02 Mt par an à transporter et stocker.")),
 N(_("Problem 4. Moving 1 million t of steel from blast furnace to scrap electric furnace saves how many million t of CO₂? (One decimal.)","Problème 4. Faire passer 1 million de t d’acier du haut fourneau au four électrique à ferraille évite combien de millions de t de CO₂ ? (Une décimale.)"),1.6,0.05,"Mt",_("(2.0 − 0.4) × 1 = 1.6 Mt. The limit is scrap supply and quality, not the furnace.","(2,0 − 0,4) × 1 = 1,6 Mt. La limite est l’offre et la qualité de la ferraille, pas le four.")),
 N(_("Problem 5. 2 million t of hydrogen-reduced iron needs how much electricity for hydrogen, in TWh? (Two decimals.)","Problème 5. 2 millions de t de fer réduit à l’hydrogène demandent combien d’électricité pour l’hydrogène, en TWh ? (Deux décimales.)"),5.72,0.02,"TWh",_("2×10⁶ × 55 kg = 110,000 t H₂; × 52 kWh/kg = 5.72 TWh.","2×10⁶ × 55 kg = 110 000 t de H₂ ; × 52 kWh/kg = 5,72 TWh."))
 ]});

mod("e4m3").lessons.splice(1,0,{id:"e4m3l3",min:20,t:_("Problem set 3: industrial heat","Série d’exercices 3 : chaleur industrielle"),
 goals:_(["Compute Carnot and real COP","Compare heat options per MWh","Size yearly savings"],["Calculer COP de Carnot et COP réel","Comparer les options de chaleur par MWh","Chiffrer les économies annuelles"]),
 steps:[formulas([
  F("target","Carnot COP","COP de Carnot","T_hot / (T_hot − T_cold), in kelvin","T_chaud / (T_chaud − T_froid), en kelvins"),
  F("recycle","Real COP","COP réel","About half of Carnot","Environ la moitié de Carnot"),
  F("factory","Boiler","Chaudière","t CO₂/MWh heat = fuel factor / efficiency","t CO₂/MWh de chaleur = facteur combustible / rendement")]),
 N(_("Problem 1. Heat from 60 °C lifted to 150 °C. Carnot COP? (One decimal.)","Problème 1. Chaleur de 60 °C portée à 150 °C. COP de Carnot ? (Une décimale.)"),4.7,0.05,"",_("423 / (423 − 333) = 423 / 90 = 4.7.","423 / (423 − 333) = 423 / 90 = 4,7.")),
 N(_("Problem 2. Taking a real COP of half that, how much electricity per MWh of heat, in MWh? (Two decimals.)","Problème 2. Avec un COP réel de la moitié, combien d’électricité par MWh de chaleur, en MWh ? (Deux décimales.)"),0.43,0.01,"MWh",_("COP 2.35; 1 / 2.35 = 0.43 MWh.","COP 2,35 ; 1 / 2,35 = 0,43 MWh.")),
 N(_("Problem 3. A gas boiler at 90 % efficiency. t CO₂ per MWh of heat? (Three decimals.)","Problème 3. Une chaudière au gaz à 90 % de rendement. t de CO₂ par MWh de chaleur ? (Trois décimales.)"),0.222,0.002,"t/MWh",_("0.20 / 0.9 = 0.222 t/MWh.","0,20 / 0,9 = 0,222 t/MWh.")),
 N(_("Problem 4. A heat pump at COP 3 on a 0.25 t/MWh grid. t CO₂ per MWh of heat? (Three decimals.)","Problème 4. Une pompe à chaleur de COP 3 sur un réseau à 0,25 t/MWh. t de CO₂ par MWh de chaleur ? (Trois décimales.)"),0.083,0.002,"t/MWh",_("0.25 / 3 = 0.083 t/MWh, under 40 % of the boiler.","0,25 / 3 = 0,083 t/MWh, moins de 40 % de la chaudière.")),
 N(_("Problem 5. For 50,000 MWh of heat a year, CO₂ saved by the heat pump over the boiler, in tonnes? (Nearest whole number.)","Problème 5. Pour 50 000 MWh de chaleur par an, CO₂ évité par la pompe à chaleur face à la chaudière, en tonnes ? (Arrondi à l’unité.)"),6944,10,"t",_("(0.2222 − 0.0833) × 50,000 = 6,944 t a year.","(0,2222 − 0,0833) × 50 000 = 6 944 t par an."))
 ]});

/* ---------- Module 4: energy efficiency and heat recovery ---------- */
C.modules.push({id:"e4m4",t:_("Energy efficiency and heat recovery","Efficacité énergétique et récupération de chaleur"),
lessons:[
{id:"e4m4l1",min:12,t:_("Waste heat: measure it, then use it","La chaleur perdue : la mesurer, puis l’utiliser"),
 goals:_(["Compute heat in a gas stream","Match recovered heat to a use","Rank recovery options"],["Calculer la chaleur d’un flux gazeux","Associer la chaleur récupérée à un usage","Classer les options de récupération"]),
 steps:[
 {k:"vis",v:"deck",h:_("The cheapest tonne is the one not burned","La tonne la moins chère est celle qu’on ne brûle pas"),slides:[
  {l:"big",kick:_("Sensible heat","Chaleur sensible"),big:_("Q = mass flow × cp × temperature drop","Q = débit massique × cp × baisse de température"),sub:_("Kiln exhaust at 10 kg/s, cp 1.1 kJ/kg·K, cooled from 350 °C to 150 °C, gives 10 × 1.1 × 200 = 2,200 kW of recoverable heat.","Des fumées de four à 10 kg/s, cp 1,1 kJ/kg·K, refroidies de 350 °C à 150 °C, donnent 10 × 1,1 × 200 = 2 200 kW récupérables.")},
  {l:"flow",h:_("Uses, from best to least","Les usages, du meilleur au moins bon"),steps:[
   {h:_("Back into the process","Retour au procédé"),p:_("Preheat raw meal or combustion air.","Préchauffer la farine crue ou l’air de combustion.")},
   {h:_("Another process on site","Un autre procédé du site"),p:_("Drying, washing, space heat.","Séchage, lavage, chauffage.")},
   {h:_("A district heating network","Un réseau de chaleur"),p:_("Sell heat to the town.","Vendre la chaleur à la ville.")},
   {h:_("Make electricity","Produire de l’électricité"),p:_("Organic Rankine cycle, 10–20 % efficient.","Cycle de Rankine organique, 10 à 20 % de rendement.")}]}]},
 N(_("Using the slide, how much heat is recovered over 8,000 hours a year, in MWh?","D’après la diapositive, combien de chaleur est récupérée sur 8 000 heures par an, en MWh ?"),17600,10,"MWh",_("2.2 MW × 8,000 h = 17,600 MWh, about a fifth of the kiln’s gas use.","2,2 MW × 8 000 h = 17 600 MWh, environ un cinquième du gaz du four.")),
 N(_("If that heat displaces gas burned in a 90 % boiler, how much CO₂ is avoided, in tonnes? (Nearest whole number.)","Si cette chaleur remplace du gaz brûlé dans une chaudière à 90 %, combien de CO₂ est évité, en tonnes ? (Arrondi à l’unité.)"),3911,10,"t",_("17,600 × 0.20 / 0.9 = 3,911 t a year.","17 600 × 0,20 / 0,9 = 3 911 t par an.")),
 {k:"mcq",q:_("Why is turning waste heat into electricity usually the last choice?","Pourquoi transformer la chaleur perdue en électricité est-il généralement le dernier choix ?"),
  o:_(["Low-grade heat converts at only 10–20 % into power","Electricity from waste heat is not allowed on the grid","Rankine cycles only run on coal","Heat cannot be measured, only electricity can"],["La chaleur basse température ne donne que 10–20 % d’électricité","L’électricité de chaleur perdue est interdite sur le réseau","Les cycles de Rankine ne tournent qu’au charbon","La chaleur ne se mesure pas, seule l’électricité le peut"]),a:0,
  w:_("Carnot again: a small temperature difference limits conversion to work.","Carnot encore : un faible écart de température limite la conversion en travail.")}
 ]},

{id:"e4m4l2",min:12,t:_("Motors, compressed air and energy management","Moteurs, air comprimé et management de l’énergie"),
 goals:_(["Apply the fan affinity law","Size compressed-air leaks","Describe an ISO 50001 energy review"],["Appliquer la loi de similitude des ventilateurs","Chiffrer les fuites d’air comprimé","Décrire une revue énergétique ISO 50001"]),
 steps:[
 {k:"vis",v:"deck",h:_("Small machines, big bills","Petites machines, grosses factures"),slides:[
  {l:"big",kick:_("Affinity law","Loi de similitude"),big:_("Fan and pump power varies with the cube of speed.","La puissance d’un ventilateur ou d’une pompe varie avec le cube de la vitesse."),sub:_("At 80 % speed, power is 0.8³ = 51 % of full load. A variable-speed drive beats a damper that throttles a fan running flat out.","À 80 % de vitesse, la puissance vaut 0,8³ = 51 % de la pleine charge. Un variateur bat un registre qui freine un ventilateur à plein régime.")},
  {l:"icons",h:_("Compressed air: the most expensive utility","L’air comprimé : l’utilité la plus chère"),items:[
   F("alert","Losses","Pertes","Only about 10–15 % of the electricity ends up as useful work.","Seuls 10 à 15 % de l’électricité deviennent un travail utile."),
   F("search","Leaks","Fuites","Often 20–30 % of output in unmanaged plants.","Souvent 20 à 30 % du débit dans les usines non suivies."),
   F("check","Fixes","Remèdes","Leak surveys, lower pressure, shut off at weekends.","Campagnes de fuites, pression réduite, arrêt le week-end.")]},
  {l:"flow",h:_("ISO 50001 in four moves","L’ISO 50001 en quatre temps"),steps:[
   {h:_("Energy review","Revue énergétique"),p:_("Find the significant energy uses.","Repérer les usages énergétiques significatifs.")},
   {h:_("Baseline","Situation de référence"),p:_("Energy against production and weather.","L’énergie rapportée à la production et à la météo.")},
   {h:_("Indicators and targets","Indicateurs et cibles"),p:_("For example MWh per tonne of clinker.","Par exemple MWh par tonne de clinker.")},
   {h:_("Act and check","Agir et vérifier"),p:_("Projects, then measured savings.","Projets, puis économies mesurées.")}]}]},
 N(_("A 200 kW fan slowed to 70 % speed with a drive draws how many kW? (One decimal.)","Un ventilateur de 200 kW ramené à 70 % de vitesse par un variateur consomme combien de kW ? (Une décimale.)"),68.6,0.2,"kW",_("0.7³ = 0.343; × 200 = 68.6 kW, a 66 % saving.","0,7³ = 0,343 ; × 200 = 68,6 kW, soit 66 % d’économie.")),
 N(_("A 100 kW compressor runs 6,000 hours; 30 % of its output leaks. Electricity wasted, in MWh?","Un compresseur de 100 kW tourne 6 000 heures ; 30 % de son débit fuit. Électricité perdue, en MWh ?"),180,0,"MWh",_("100 × 6,000 = 600 MWh; × 0.3 = 180 MWh.","100 × 6 000 = 600 MWh ; × 0,3 = 180 MWh.")),
 {k:"mcq",q:_("Energy use fell 5 % but production fell 10 %. What does ISO 50001’s baseline tell you?","La consommation a baissé de 5 % mais la production de 10 %. Que dit la situation de référence ISO 50001 ?"),
  o:_(["Energy per tonne got worse, by about 6 %","Energy performance improved by 5 %","Nothing: only absolute energy counts","Savings are 15 %"],["L’énergie par tonne s’est dégradée d’environ 6 %","La performance énergétique s’est améliorée de 5 %","Rien : seule l’énergie absolue compte","Les économies sont de 15 %"]),a:0,
  w:_("0.95 / 0.90 = 1.056: 5.6 % more energy per tonne.","0,95 / 0,90 = 1,056 : 5,6 % d’énergie en plus par tonne.")}
 ]},

{id:"e4m4l3",min:20,t:_("Problem set 4: efficiency","Série d’exercices 4 : efficacité"),
 goals:_(["Size heat recovery","Apply affinity and leak calculations","Normalise performance"],["Dimensionner une récupération de chaleur","Appliquer similitude et calcul de fuites","Normaliser la performance"]),
 steps:[formulas([
  F("leaf","Heat","Chaleur","Q (kW) = ṁ (kg/s) × cp (kJ/kg·K) × ΔT","Q (kW) = ṁ (kg/s) × cp (kJ/kg·K) × ΔT"),
  F("recycle","Affinity","Similitude","P₂ = P₁ × (n₂/n₁)³","P₂ = P₁ × (n₂/n₁)³"),
  F("chart","Intensity","Intensité","energy / production","énergie / production")]),
 N(_("Problem 1. Exhaust at 6 kg/s, cp 1.05, cooled from 280 to 130 °C. Recoverable heat, in kW?","Problème 1. Fumées à 6 kg/s, cp 1,05, refroidies de 280 à 130 °C. Chaleur récupérable, en kW ?"),945,1,"kW",_("6 × 1.05 × 150 = 945 kW.","6 × 1,05 × 150 = 945 kW.")),
 N(_("Problem 2. A 75 kW pump slowed to 85 % speed. New power, in kW? (One decimal.)","Problème 2. Une pompe de 75 kW ramenée à 85 % de vitesse. Nouvelle puissance, en kW ? (Une décimale.)"),46.1,0.2,"kW",_("0.85³ = 0.614; × 75 = 46.1 kW.","0,85³ = 0,614 ; × 75 = 46,1 kW.")),
 N(_("Problem 3. Energy 108 GWh for 1.2 Mt of clinker. Intensity, in kWh per t?","Problème 3. 108 GWh pour 1,2 Mt de clinker. Intensité, en kWh par t ?"),90,0,"kWh/t",_("108×10⁶ / 1.2×10⁶ = 90 kWh/t.","108×10⁶ / 1,2×10⁶ = 90 kWh/t.")),
 N(_("Problem 4. Next year: 104 GWh for 1.1 Mt. Change in intensity, in percent? (One decimal; positive = worse.)","Problème 4. L’an suivant : 104 GWh pour 1,1 Mt. Évolution de l’intensité, en pourcentage ? (Une décimale ; positif = moins bien.)"),5.1,0.1,"%",_("104/1.1 = 94.5 kWh/t; 94.5/90 = 1.051: 5.1 % worse despite lower total energy.","104/1,1 = 94,5 kWh/t ; 94,5/90 = 1,051 : 5,1 % moins bien malgré une énergie totale en baisse.")),
 N(_("Problem 5. Fixing leaks saves 180 MWh at €150/MWh. Yearly saving, in €?","Problème 5. Réparer les fuites économise 180 MWh à 150 €/MWh. Économie annuelle, en € ?"),27000,0,"€",_("180 × 150 = €27,000, often for a few thousand euros of work.","180 × 150 = 27 000 €, souvent pour quelques milliers d’euros de travaux."))
 ]}
],
quiz:[
 {q:_("At 80 % speed a fan draws about…","À 80 % de vitesse, un ventilateur consomme environ…"),o:_(["51 % of full power","80 % of full power","64 % of full power","20 % of full power"],["51 % de la pleine puissance","80 % de la pleine puissance","64 % de la pleine puissance","20 % de la pleine puissance"]),a:0,w:_("0.8³.","0,8³.")},
 {q:_("The best use of recovered heat is usually…","Le meilleur usage de la chaleur récupérée est généralement…"),o:_(["Back into the process","Electricity generation","Venting","Cooling towers"],["Le retour au procédé","La production d’électricité","Le rejet à l’air","Les tours de refroidissement"]),a:0,w:_("Keeps most of its value.","Garde l’essentiel de sa valeur.")},
 {q:_("An ISO 50001 baseline normalises energy for…","Une situation de référence ISO 50001 normalise l’énergie selon…"),o:_(["Production and weather","Share price","Staff numbers only","Fuel colour"],["La production et la météo","Le cours de bourse","Les seuls effectifs","La couleur du combustible"]),a:0,w:_("Relevant variables.","Les variables pertinentes.")},
 {q:_("In unmanaged plants, compressed-air leaks often waste…","Dans les usines non suivies, les fuites d’air comprimé perdent souvent…"),o:_(["20–30 % of output","1 % of output","90 % of output","Nothing"],["20 à 30 % du débit","1 % du débit","90 % du débit","Rien"]),a:0,w:_("A classic quick win.","Un gain rapide classique.")}
]});

/* ---------- Module 5: ammonia and aluminium ---------- */
C.modules.push({id:"e4m5",t:_("Ammonia and aluminium","Ammoniac et aluminium"),
lessons:[
{id:"e4m5l1",min:12,t:_("Ammonia: a hydrogen product","L’ammoniac : un produit de l’hydrogène"),
 goals:_(["Compute hydrogen per tonne of ammonia","Estimate the CO₂ of grey ammonia","See where clean hydrogen fits first"],["Calculer l’hydrogène par tonne d’ammoniac","Estimer le CO₂ de l’ammoniac gris","Voir où l’hydrogène propre trouve d’abord sa place"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fertiliser starts with hydrogen","L’engrais commence par l’hydrogène"),slides:[
  {l:"big",kick:_("Haber–Bosch","Haber-Bosch"),big:_("N₂ + 3 H₂ → 2 NH₃","N₂ + 3 H₂ → 2 NH₃"),sub:_("6 g of hydrogen make 34 g of ammonia: 176.5 kg of H₂ per tonne of NH₃. Today that hydrogen comes almost entirely from natural gas or coal.","6 g d’hydrogène donnent 34 g d’ammoniac : 176,5 kg de H₂ par tonne de NH₃. Aujourd’hui, cet hydrogène vient presque entièrement du gaz ou du charbon.")},
  {l:"dialog",scene:_("Where to start","Par où commencer"),lines:[
   say(FARAH,"Should the cluster’s first green hydrogen go to buses?","Le premier hydrogène vert du pôle doit-il aller aux bus ?"),
   say(YUKI,"Start where hydrogen is already used and has no alternative: the ammonia plant. Every kilogram replaces grey hydrogen one for one. Buses can run on batteries.","Commencez là où l’hydrogène est déjà utilisé sans alternative : l’usine d’ammoniac. Chaque kilo remplace un kilo d’hydrogène gris. Les bus peuvent rouler sur batterie.")]}]},
 N(_("How much hydrogen does 400,000 t of ammonia need, in tonnes? (Nearest hundred.)","Combien d’hydrogène faut-il pour 400 000 t d’ammoniac, en tonnes ? (À la centaine près.)"),70600,100,"t",_("400,000 × 0.1765 = 70,600 t.","400 000 × 0,1765 = 70 600 t.")),
 N(_("At 9.5 kg CO₂ per kg of grey hydrogen, what are the hydrogen-related emissions per tonne of ammonia, in t CO₂? (Two decimals.)","À 9,5 kg de CO₂ par kg d’hydrogène gris, quelles émissions liées à l’hydrogène par tonne d’ammoniac, en t CO₂ ? (Deux décimales.)"),1.68,0.01,"t",_("176.5 × 9.5 = 1,677 kg ≈ 1.68 t. Part of the CO₂ is later used to make urea, but it is released again in the field.","176,5 × 9,5 = 1 677 kg ≈ 1,68 t. Une partie du CO₂ sert à fabriquer l’urée, mais elle est relâchée au champ.")),
 {k:"mcq",q:_("Why is ammonia a good first use for clean hydrogen?","Pourquoi l’ammoniac est-il un bon premier usage de l’hydrogène propre ?"),
  o:_(["It already uses hydrogen, with no electric option","Ammonia plants need no energy","Hydrogen is cheaper than gas today","Ammonia emits no CO₂ in any case"],["Il utilise déjà de l’hydrogène et n’a pas d’alternative électrique","Les usines d’ammoniac n’ont pas besoin d’énergie","L’hydrogène est moins cher que le gaz aujourd’hui","L’ammoniac n’émet jamais de CO₂"]),a:0,
  w:_("Direct substitution with no new end-use equipment.","Une substitution directe, sans nouvel équipement d’usage.")}
 ]},

{id:"e4m5l2",min:12,t:_("Aluminium: the electricity is the emission","L’aluminium : l’émission, c’est l’électricité"),
 goals:_(["Compute anode CO₂ from the reaction","Compute electricity-related CO₂","Explain why location dominates"],["Calculer le CO₂ des anodes à partir de la réaction","Calculer le CO₂ lié à l’électricité","Expliquer pourquoi le lieu domine"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two sources, very different sizes","Deux sources, de tailles très différentes"),slides:[
  {l:"big",kick:_("Anode reaction","Réaction aux anodes"),big:_("2 Al₂O₃ + 3 C → 4 Al + 3 CO₂","2 Al₂O₃ + 3 C → 4 Al + 3 CO₂"),sub:_("3 × 44 g of CO₂ for 4 × 27 g of aluminium: 1.22 t CO₂ per t in theory, about 1.5 t in practice. Inert anodes under development would remove it.","3 × 44 g de CO₂ pour 4 × 27 g d’aluminium : 1,22 t de CO₂ par t en théorie, environ 1,5 t en pratique. Les anodes inertes en développement la supprimeraient.")},
  {l:"bars",h:_("CO₂ per tonne of primary aluminium","CO₂ par tonne d’aluminium primaire"),rows:[
   {lab:_("Coal-powered smelter","Électrolyse au charbon"),v:100,val:_("about 11.5 t","environ 11,5 t")},
   {lab:_("Hydro-powered smelter","Électrolyse hydraulique"),v:16,val:_("about 1.8 t","environ 1,8 t")},
   {lab:_("Recycled aluminium","Aluminium recyclé"),v:5,val:_("about 0.6 t","environ 0,6 t")}],
   note:_("Teaching estimates: 14.5 MWh per tonne at 0.70 or 0.02 t CO₂/MWh, plus about 1.5 t from anodes. Recycling needs about 5 % of the energy.","Estimations pédagogiques : 14,5 MWh par tonne à 0,70 ou 0,02 t CO₂/MWh, plus environ 1,5 t des anodes. Le recyclage demande environ 5 % de l’énergie.")}]},
 N(_("Theoretical anode CO₂ per tonne of aluminium, in t? (Two decimals.)","CO₂ théorique des anodes par tonne d’aluminium, en t ? (Deux décimales.)"),1.22,0.01,"t",_("132 / 108 = 1.22 t CO₂ per t Al.","132 / 108 = 1,22 t CO₂ par t d’Al.")),
 N(_("A smelter uses 14.5 MWh/t on a grid at 0.70 t CO₂/MWh. Electricity-related CO₂ per tonne, in t? (Two decimals.)","Une électrolyse consomme 14,5 MWh/t sur un réseau à 0,70 t CO₂/MWh. CO₂ lié à l’électricité par tonne, en t ? (Deux décimales.)"),10.15,0.02,"t",_("14.5 × 0.70 = 10.15 t: seven times the anode emissions.","14,5 × 0,70 = 10,15 t : sept fois les émissions des anodes.")),
 {k:"mcq",q:_("Car makers ask suppliers for aluminium “below 4 t CO₂ per t”. Which source can meet it?","Des constructeurs automobiles exigent un aluminium « sous 4 t de CO₂ par t ». Quelle source peut y répondre ?"),
  o:_(["Hydro-powered primary or recycled metal","Any primary smelter with efficient anodes","Coal-powered smelters with carbon offsets","None, the target is physically impossible"],["Le primaire hydraulique ou le métal recyclé","Toute électrolyse avec des anodes efficaces","L’électrolyse au charbon avec compensation","Aucune, la cible est physiquement impossible"]),a:0,
  w:_("Electricity dominates; offsets do not change the product’s footprint.","L’électricité domine ; la compensation ne change pas l’empreinte du produit.")}
 ]},

{id:"e4m5l3",min:20,t:_("Problem set 5: ammonia and aluminium","Série d’exercices 5 : ammoniac et aluminium"),
 goals:_(["Apply stoichiometry to two industries","Separate process and power emissions","Compare primary and recycled routes"],["Appliquer la stœchiométrie à deux industries","Séparer émissions de procédé et d’électricité","Comparer primaire et recyclé"]),
 steps:[formulas([
  F("leaf","Ammonia","Ammoniac","176.5 kg H₂ per t NH₃","176,5 kg de H₂ par t de NH₃"),
  F("factory","Aluminium","Aluminium","Anodes ~1.5 t CO₂/t; electricity 14.5 MWh/t","Anodes ~1,5 t CO₂/t ; électricité 14,5 MWh/t"),
  F("recycle","Recycling","Recyclage","About 5 % of primary energy","Environ 5 % de l’énergie du primaire")]),
 N(_("Problem 1. Electricity to make the hydrogen for 1 t of ammonia at 52 kWh/kg, in MWh? (Two decimals.)","Problème 1. Électricité pour produire l’hydrogène d’1 t d’ammoniac à 52 kWh/kg, en MWh ? (Deux décimales.)"),9.18,0.02,"MWh",_("176.5 × 52 = 9,178 kWh ≈ 9.18 MWh.","176,5 × 52 = 9 178 kWh ≈ 9,18 MWh.")),
 N(_("Problem 2. Total CO₂ per t of aluminium on a 0.70 grid, with 1.5 t from anodes? (Two decimals.)","Problème 2. CO₂ total par t d’aluminium sur un réseau à 0,70, avec 1,5 t des anodes ? (Deux décimales.)"),11.65,0.02,"t",_("10.15 + 1.5 = 11.65 t.","10,15 + 1,5 = 11,65 t.")),
 N(_("Problem 3. Same smelter on hydro at 0.02 t/MWh. Total per tonne, in t? (Two decimals.)","Problème 3. Même électrolyse en hydraulique à 0,02 t/MWh. Total par tonne, en t ? (Deux décimales.)"),1.79,0.02,"t",_("14.5 × 0.02 = 0.29; + 1.5 = 1.79 t.","14,5 × 0,02 = 0,29 ; + 1,5 = 1,79 t.")),
 N(_("Problem 4. Recycled aluminium needs 5 % of 14.5 MWh/t. Electricity per tonne, in MWh? (Three decimals.)","Problème 4. L’aluminium recyclé demande 5 % de 14,5 MWh/t. Électricité par tonne, en MWh ? (Trois décimales.)"),0.725,0.005,"MWh",_("14.5 × 0.05 = 0.725 MWh.","14,5 × 0,05 = 0,725 MWh.")),
 N(_("Problem 5. A plant buys 20,000 t of aluminium: half coal-based primary (11.65 t/t), half recycled (0.6 t/t). Total CO₂, in t?","Problème 5. Une usine achète 20 000 t d’aluminium : moitié primaire au charbon (11,65 t/t), moitié recyclé (0,6 t/t). CO₂ total, en t ?"),122500,50,"t",_("10,000 × 11.65 + 10,000 × 0.6 = 116,500 + 6,000 = 122,500 t.","10 000 × 11,65 + 10 000 × 0,6 = 116 500 + 6 000 = 122 500 t."))
 ]}
],
quiz:[
 {q:_("Hydrogen per tonne of ammonia is about…","L’hydrogène par tonne d’ammoniac vaut environ…"),o:_(["176 kg","17 kg","500 kg","1,000 kg"],["176 kg","17 kg","500 kg","1 000 kg"]),a:0,w:_("6/34 of the mass.","6/34 de la masse.")},
 {q:_("For coal-powered aluminium, most CO₂ comes from…","Pour l’aluminium au charbon, l’essentiel du CO₂ vient…"),o:_(["Electricity","Anodes","Transport","Packaging"],["De l’électricité","Des anodes","Du transport","De l’emballage"]),a:0,w:_("About 10 of 11.5 t.","Environ 10 sur 11,5 t.")},
 {q:_("Recycled aluminium needs roughly…","L’aluminium recyclé demande environ…"),o:_(["5 % of primary energy","50 % of primary energy","Same as primary energy","Twice primary energy"],["5 % de l’énergie du primaire","50 % de l’énergie du primaire","Autant que le primaire","Le double du primaire"]),a:0,w:_("Remelting, not electrolysis.","Une refonte, pas une électrolyse.")},
 {q:_("The first use for clean hydrogen in the cluster should be…","Le premier usage de l’hydrogène propre du pôle devrait être…"),o:_(["Replacing grey hydrogen","Running the city buses","Heating local homes","Fuelling private cars"],["Remplacer l’hydrogène gris","Faire rouler les bus urbains","Chauffer les logements","Alimenter les voitures"]),a:0,w:_("No-regret substitution.","Une substitution sans regret.")}
]});

/* ---------- Module 6: abatement costs and carbon contracts ---------- */
C.modules.push({id:"e4m6",t:_("Abatement costs and carbon contracts","Coûts d’abattement et contrats carbone"),
lessons:[
{id:"e4m6l1",min:13,t:_("What does a tonne avoided cost?","Combien coûte une tonne évitée ?"),
 goals:_(["Compute an abatement cost","Build a marginal abatement cost curve","Read it without the usual traps"],["Calculer un coût d’abattement","Construire une courbe de coûts marginaux","La lire sans les pièges habituels"]),
 steps:[
 {k:"vis",v:"deck",h:_("Euros per tonne, not euros","Des euros par tonne, pas des euros"),slides:[
  {l:"big",kick:_("Abatement cost","Coût d’abattement"),big:_("€ per t CO₂ = extra cost ÷ CO₂ avoided","€ par t CO₂ = surcoût ÷ CO₂ évité"),sub:_("A low-clinker cement costing €40 more per tonne and saving 0.3 t CO₂ costs €133 per tonne avoided. Negative values mean the measure saves money.","Un ciment bas clinker qui coûte 40 € de plus par tonne et évite 0,3 t de CO₂ coûte 133 € par tonne évitée. Une valeur négative signifie que la mesure fait gagner de l’argent.")},
  {l:"bars",h:_("The cluster’s measures, € per t CO₂ (teaching values)","Les mesures du pôle, € par t CO₂ (valeurs pédagogiques)"),rows:[
   {lab:_("Compressed-air leaks","Fuites d’air comprimé"),v:5,val:_("−60","−60")},
   {lab:_("Kiln waste heat","Chaleur perdue du four"),v:10,val:_("−20","−20")},
   {lab:_("Heat pumps for drying","Pompes à chaleur au séchage"),v:40,val:_("+45","+45")},
   {lab:_("Low-clinker cement","Ciment bas clinker"),v:75,val:_("+133","+133")},
   {lab:_("Carbon capture on the kiln","Captage sur le four"),v:100,val:_("+150","+150")}],
   note:_("Sorted from cheapest to dearest, with the width of each step equal to its tonnes, these values form a marginal abatement cost curve.","Classées de la moins chère à la plus chère, avec une largeur égale aux tonnes, ces valeurs forment une courbe de coûts marginaux d’abattement.")},
  {l:"icons",h:_("Three traps","Trois pièges"),items:[
   F("x","Overlaps","Recoupements","Two measures saving the same tonne are counted twice.","Deux mesures qui évitent la même tonne sont comptées deux fois."),
   F("x","Static curve","Courbe figée","Costs fall with scale and learning.","Les coûts baissent avec l’échelle et l’apprentissage."),
   F("x","Cheap first, deep never","Le moins cher d’abord, le profond jamais","Doing only cheap measures can lock out the deep ones.","Ne faire que le bon marché peut bloquer les mesures profondes.")]}]},
 N(_("The drying heat pumps cost €312,500 a year more than the gas boilers and save 6,944 t CO₂. Abatement cost, in €/t? (Nearest whole number.)","Les pompes à chaleur du séchage coûtent 312 500 € de plus par an que les chaudières au gaz et évitent 6 944 t de CO₂. Coût d’abattement, en €/t ? (Arrondi à l’unité.)"),45,1,"€/t",_("312,500 / 6,944 = €45/t: the value on the curve.","312 500 / 6 944 = 45 €/t : la valeur de la courbe.")),
 {k:"mcq",q:_("With a carbon price of €80/t, which measures on the slide pay for themselves through avoided carbon cost alone?","Avec un prix du carbone de 80 €/t, quelles mesures de la diapositive se paient par le seul coût carbone évité ?"),
  o:_(["The three cheapest measures","Only carbon capture on the kiln","All five measures on the slide","None of the measures shown"],["Les trois mesures les moins chères","Seulement le captage sur le four","Les cinq mesures de la diapositive","Aucune des mesures présentées"]),a:0,
  w:_("Leaks, waste heat and drying heat pumps are all below €80/t. The other two need support or a higher price.","Fuites, chaleur perdue et pompes à chaleur du séchage sont toutes sous 80 €/t. Les deux autres ont besoin d’un soutien ou d’un prix plus élevé.")}
 ]},

{id:"e4m6l2",min:12,t:_("Carbon contracts for difference","Les contrats carbone pour différence"),
 goals:_(["Explain how a carbon contract works","Compute the support paid","Judge when it is the right tool"],["Expliquer le fonctionnement d’un contrat carbone","Calculer le soutien versé","Juger quand c’est le bon outil"]),
 steps:[
 {k:"vis",v:"deck",h:_("Fixing the carbon price for one project","Fixer le prix du carbone pour un projet"),slides:[
  {l:"flow",h:_("How it works","Le fonctionnement"),steps:[
   {h:_("Agree a strike price","Fixer un prix d’exercice"),p:_("For example €150 per tonne avoided.","Par exemple 150 € par tonne évitée.")},
   {h:_("Compare with the market","Comparer au marché"),p:_("If the carbon price is €80, the state pays €70 per tonne.","Si le prix du carbone est de 80 €, l’État paie 70 € par tonne.")},
   {h:_("Reverse when high","S’inverser au-dessus"),p:_("If the market exceeds the strike, the company pays back.","Si le marché dépasse le prix d’exercice, l’entreprise rembourse.")}]},
  {l:"dialog",scene:_("Board discussion","Discussion au conseil"),lines:[
   say(FARAH,"Capture costs €150 a tonne and the market pays €80. No bank will lend on a price that could halve.","Le captage coûte 150 € la tonne et le marché paie 80 €. Aucune banque ne prêtera sur un prix qui peut diviser par deux."),
   say(YUKI,"A carbon contract locks the €150 for fifteen years. The risk moves from the plant to the state, which is what makes the loan possible.","Un contrat carbone garantit 150 € pendant quinze ans. Le risque passe de l’usine à l’État, et c’est ce qui rend le prêt possible.")]}]},
 N(_("Strike €150/t, market €80/t, 1.02 Mt captured a year. Yearly support paid, in € million? (One decimal.)","Prix d’exercice 150 €/t, marché 80 €/t, 1,02 Mt captées par an. Soutien annuel versé, en M€ ? (Une décimale.)"),71.4,0.1,_("€ m","M€"),_("(150 − 80) × 1.02 Mt = €71.4 m a year.","(150 − 80) × 1,02 Mt = 71,4 M€ par an.")),
 N(_("If the market rises to €170/t, how much does the plant pay back, in € million? (One decimal.)","Si le marché monte à 170 €/t, combien l’usine rembourse-t-elle, en M€ ? (Une décimale.)"),20.4,0.1,_("€ m","M€"),_("(170 − 150) × 1.02 = €20.4 m: the contract protects the public purse too.","(170 − 150) × 1,02 = 20,4 M€ : le contrat protège aussi les finances publiques.")),
 {k:"mcq",q:_("When is a carbon contract the right tool?","Quand un contrat carbone est-il le bon outil ?"),
  o:_(["Deep, costly measures above today’s carbon price","For leak repairs that already save money","For any measure, whatever its cost","Only for renewable power plants"],["Des mesures profondes et coûteuses au-dessus du prix actuel","Pour des réparations de fuites déjà rentables","Pour toute mesure, quel qu’en soit le coût","Seulement pour les centrales renouvelables"]),a:0,
  w:_("Cheap measures need management attention, not subsidy.","Les mesures bon marché demandent de l’attention managériale, pas de subvention.")}
 ]},

{id:"e4m6l3",min:25,t:_("Problem set 6: final review","Série d’exercices 6 : révision finale"),
 goals:_(["Run the whole course in one set","Rank measures by cost","Defend the cluster plan"],["Parcourir tout le cours en une série","Classer les mesures par coût","Défendre le plan du pôle"]),
 steps:[formulas([
  F("leaf","Chemistry","Chimie","kg CO₂/kg = C atoms × 44 / M","kg CO₂/kg = atomes C × 44 / M"),
  F("factory","Cement and heat","Ciment et chaleur","clinker share × 0.81; boiler 0.20/η; heat pump grid/COP","part de clinker × 0,81 ; chaudière 0,20/η ; PAC réseau/COP"),
  F("coin","Costs","Coûts","€/t = extra cost / t avoided; support = (strike − market) × t","€/t = surcoût / t évitée ; soutien = (exercice − marché) × t")],_("Everything in one place","Tout au même endroit")),
 N(_("Problem 1. Pentane, C₅H₁₂ (72 g/mol). kg CO₂ per kg? (Two decimals.)","Problème 1. Pentane, C₅H₁₂ (72 g/mol). kg de CO₂ par kg ? (Deux décimales.)"),3.06,0.01,"kg",_("5 × 44 / 72 = 220/72 = 3.06.","5 × 44 / 72 = 220/72 = 3,06.")),
 N(_("Problem 2. A 60 % clinker cement. CO₂ per t (process + fuel), in t? (Two decimals.)","Problème 2. Un ciment à 60 % de clinker. CO₂ par t (procédé + combustion), en t ? (Deux décimales.)"),0.49,0.01,"t",_("0.81 × 0.6 = 0.486 ≈ 0.49 t.","0,81 × 0,6 = 0,486 ≈ 0,49 t.")),
 N(_("Problem 3. A measure costs €2 m more a year and avoids 25,000 t. Abatement cost, in €/t?","Problème 3. Une mesure coûte 2 M€ de plus par an et évite 25 000 t. Coût d’abattement, en €/t ?"),80,0,"€/t",_("2,000,000 / 25,000 = €80/t.","2 000 000 / 25 000 = 80 €/t.")),
 N(_("Problem 4. Strike €130, market €90, 500,000 t a year. Support paid, in € million?","Problème 4. Exercice 130 €, marché 90 €, 500 000 t par an. Soutien versé, en M€ ?"),20,0,_("€ m","M€"),_("40 × 0.5 Mt = €20 m.","40 × 0,5 Mt = 20 M€.")),
 N(_("Problem 5. Heat pump COP 2.8 on a 0.30 t/MWh grid. t CO₂ per MWh of heat? (Three decimals.)","Problème 5. PAC de COP 2,8 sur un réseau à 0,30 t/MWh. t de CO₂ par MWh de chaleur ? (Trois décimales.)"),0.107,0.002,"t/MWh",_("0.30 / 2.8 = 0.107, half a gas boiler’s 0.222.","0,30 / 2,8 = 0,107, la moitié des 0,222 d’une chaudière au gaz.")),
 {k:"spot",q:_("Tap the claims Yuki would reject in this cluster plan.","Touchez les affirmations que Yuki rejetterait dans ce plan du pôle."),
  sents:_(["Leak repairs and waste heat recovery come first because they save money.","Burning hydrogen in the kiln removes all cement CO₂.","The first clean hydrogen replaces grey hydrogen at the ammonia plant.","Coal-powered aluminium becomes low-carbon by buying offsets.","Carbon capture is backed by a carbon contract for difference."],["Les fuites et la chaleur perdue passent d’abord car elles font gagner de l’argent.","Brûler de l’hydrogène dans le four supprime tout le CO₂ du ciment.","Le premier hydrogène propre remplace l’hydrogène gris de l’usine d’ammoniac.","L’aluminium au charbon devient bas carbone en achetant des compensations.","Le captage est soutenu par un contrat carbone pour différence."]),a:[1,3],
  w:_("Hydrogen does nothing about the 0.51 t of process CO₂ from limestone, and offsets do not change a product’s footprint.","L’hydrogène ne change rien aux 0,51 t de CO₂ de procédé du calcaire, et la compensation ne change pas l’empreinte d’un produit.")}
 ]}
],
quiz:[
 {q:_("A negative abatement cost means the measure…","Un coût d’abattement négatif signifie que la mesure…"),o:_(["Saves money","Increases emissions","Is illegal","Has no effect"],["Fait gagner de l’argent","Augmente les émissions","Est illégale","N’a aucun effet"]),a:0,w:_("Savings exceed costs.","Les économies dépassent les coûts.")},
 {q:_("In a carbon contract, if the market exceeds the strike…","Dans un contrat carbone, si le marché dépasse le prix d’exercice…"),o:_(["The company pays back","The state pays more","Nothing happens","The contract ends"],["L’entreprise rembourse","L’État paie plus","Rien ne se passe","Le contrat s’arrête"]),a:0,w:_("Two-way protection.","Une protection dans les deux sens.")},
 {q:_("A MAC curve sorts measures by…","Une courbe de coûts marginaux classe les mesures par…"),o:_(["€ per tonne avoided","Tonnes only","Capital cost","Date of approval"],["€ par tonne évitée","Tonnes seulement","Coût d’investissement","Date d’approbation"]),a:0,w:_("Width = tonnes, height = cost.","Largeur = tonnes, hauteur = coût.")},
 {q:_("Hydrogen as kiln fuel leaves which emissions untouched?","L’hydrogène comme combustible du four laisse quelles émissions intactes ?"),o:_(["Process CO₂ from limestone","CO₂ from fuel combustion","CO₂ from truck transport","None of these emissions"],["Le CO₂ de procédé du calcaire","Le CO₂ de combustion","Le CO₂ du transport","Aucune"]),a:0,w:_("About 60 % of clinker CO₂.","Environ 60 % du CO₂ du clinker.")}
]});

/* ---------- Ten more exam questions ---------- */
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e4&&window.ACAD_EXAMS.e4.push(
 {q:_("kg CO₂ per kg of butane (C₄H₁₀, 58 g/mol)?","kg de CO₂ par kg de butane (C₄H₁₀, 58 g/mol) ?"),o:_(["3.03","2.75","1.00","4.40"],["3,03","2,75","1,00","4,40"]),a:0,w:_("176/58.","176/58.")},
 {q:_("Switching 50,000 MWh of fuel from coal (0.34) to gas (0.20) saves…","Passer 50 000 MWh de combustible du charbon (0,34) au gaz (0,20) évite…"),o:_(["7,000 t CO₂","17,000 t CO₂","700 t CO₂","50,000 t CO₂"],["7 000 t de CO₂","17 000 t de CO₂","700 t de CO₂","50 000 t de CO₂"]),a:0,w:_("0.14 × 50,000.","0,14 × 50 000.")},
 {q:_("Total CO₂ of a 70 % clinker cement (0.81 t per t clinker)?","CO₂ total d’un ciment à 70 % de clinker (0,81 t par t de clinker) ?"),o:_(["About 0.57 t/t","About 0.81 t/t","About 0.35 t/t","About 1.16 t/t"],["Environ 0,57 t/t","Environ 0,81 t/t","Environ 0,35 t/t","Environ 1,16 t/t"]),a:0,w:_("0.81 × 0.7.","0,81 × 0,7.")},
 {q:_("Carnot COP lifting heat from 60 °C to 150 °C?","COP de Carnot de 60 °C à 150 °C ?"),o:_(["4.7","2.5","1.7","9.4"],["4,7","2,5","1,7","9,4"]),a:0,w:_("423/90.","423/90.")},
 {q:_("Recoverable heat: 10 kg/s, cp 1.1, from 350 to 150 °C?","Chaleur récupérable : 10 kg/s, cp 1,1, de 350 à 150 °C ?"),o:_(["2,200 kW","220 kW","3,850 kW","1,100 kW"],["2 200 kW","220 kW","3 850 kW","1 100 kW"]),a:0,w:_("10 × 1.1 × 200.","10 × 1,1 × 200.")},
 {q:_("A 200 kW fan at 70 % speed draws about…","Un ventilateur de 200 kW à 70 % de vitesse consomme environ…"),o:_(["69 kW","140 kW","98 kW","20 kW"],["69 kW","140 kW","98 kW","20 kW"]),a:0,w:_("0.343 × 200.","0,343 × 200.")},
 {q:_("Hydrogen-related CO₂ of grey ammonia, per tonne?","CO₂ lié à l’hydrogène de l’ammoniac gris, par tonne ?"),o:_(["About 1.7 t","About 0.2 t","About 9.5 t","About 4.4 t"],["Environ 1,7 t","Environ 0,2 t","Environ 9,5 t","Environ 4,4 t"]),a:0,w:_("176.5 kg × 9.5.","176,5 kg × 9,5.")},
 {q:_("Coal-powered primary aluminium emits roughly…","L’aluminium primaire au charbon émet environ…"),o:_(["11–12 t CO₂/t","1–2 t CO₂/t","0.5 t CO₂/t","30 t CO₂/t"],["11 à 12 t CO₂/t","1 à 2 t CO₂/t","0,5 t CO₂/t","30 t CO₂/t"]),a:0,w:_("14.5 MWh × 0.70 + anodes.","14,5 MWh × 0,70 + anodes.")},
 {q:_("€1.25 m extra a year for 6,944 t avoided costs about…","1,25 M€ de plus par an pour 6 944 t évitées coûte environ…"),o:_(["€180/t","€18/t","€1,800/t","€80/t"],["180 €/t","18 €/t","1 800 €/t","80 €/t"]),a:0,w:_("1,250,000 / 6,944.","1 250 000 / 6 944.")},
 {q:_("Strike €150, market €80, 1.02 Mt a year: support paid?","Exercice 150 €, marché 80 €, 1,02 Mt par an : soutien versé ?"),o:_(["About €71 m","About €153 m","About €82 m","About €7 m"],["Environ 71 M€","Environ 153 M€","Environ 82 M€","Environ 7 M€"]),a:0,w:_("70 × 1.02.","70 × 1,02.")}
);
})();
