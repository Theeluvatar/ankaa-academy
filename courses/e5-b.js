/* Climate & energy track, course 5, extension (Dec 2026): a problem set per module and three new modules (storage capacity and
   integrity; nature-based and hybrid removal; accounting, certification and removal portfolios), bringing the course to the depth of e2.
   Teaching values, stated as such: storage capacity V = A × h × φ × ρ × E with efficiency 1–4 %; hydrostatic gradient ~10 MPa/km;
   geothermal gradient ~30 °C/km; compression ~100 kWh/t CO2; biochar ~80 % carbon, ~75 % stable over 100 years (varies with
   production temperature); 44/12 CO2/C. EU CCS Directive 2009/31/EC: transfer of responsibility normally no earlier than 20 years
   after closure. EU Carbon Removals and Carbon Farming Regulation (EU) 2024/3012. EU Directive 2024/825 bans offset-based product
   neutrality claims to consumers from 27 September 2026. Prices are illustrative ranges. Case: Ondra Engineering, cement plant and airport. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.e5; if(!C) return;
const INGRID={name:_("Ingrid Solberg","Ingrid Solberg"),role:_("Storage geologist","Géologue du stockage"),c:"#5B7A3A"};
const FARAH={name:_("Farah Siddiqui","Farah Siddiqui"),role:_("Client, head of sustainability at a cement group","Cliente, directrice développement durable d’un cimentier"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const mod=id=>C.modules.find(m=>m.id===id);
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const formulas=(items,h)=>({k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h:h||_("Formulas for this set","Formules de cette série"),items}]});
const N=(q,a,tol,unit,w)=>({k:"num",q,a,tol,unit,w});

mod("e5m1").lessons.push({id:"e5m1l3",min:20,t:_("Problem set 1: capture and transport","Série d’exercices 1 : captage et transport"),
 goals:_(["Size capture, heat and volume","Count the energy penalty","Find the net tonnes avoided"],["Dimensionner captage, chaleur et volume","Compter la pénalité énergétique","Trouver les tonnes nettes évitées"]),
 steps:[formulas([
  F("factory","Captured","Capté","emitted × capture rate","émis × taux de captage"),
  F("alert","Heat","Chaleur","GJ/t × t; 1 GWh = 3,600 GJ","GJ/t × t ; 1 GWh = 3 600 GJ"),
  F("globe","Volume","Volume","t × 1,000 / density (kg/m³)","t × 1 000 / masse volumique (kg/m³)"),
  F("recycle","Compression","Compression","About 100 kWh per tonne","Environ 100 kWh par tonne")]),
 N(_("Problem 1. A kiln emits 1.2 Mt a year; capture rate 85 %. Tonnes captured?","Problème 1. Un four émet 1,2 Mt par an ; taux de captage 85 %. Tonnes captées ?"),1020000,100,"t",_("1,200,000 × 0.85 = 1,020,000 t.","1 200 000 × 0,85 = 1 020 000 t.")),
 N(_("Problem 2. At 2.8 GJ per tonne, yearly regeneration heat, in GWh? (Nearest whole number.)","Problème 2. À 2,8 GJ par tonne, chaleur de régénération annuelle, en GWh ? (Arrondi à l’unité.)"),793,1,"GWh",_("1,020,000 × 2.8 = 2.856 × 10⁶ GJ; / 3,600 = 793 GWh.","1 020 000 × 2,8 = 2,856 × 10⁶ GJ ; / 3 600 = 793 GWh.")),
 N(_("Problem 3. Stored at 650 kg/m³, what volume a year, in thousands of m³? (Nearest whole number.)","Problème 3. Stocké à 650 kg/m³, quel volume par an, en milliers de m³ ? (Arrondi à l’unité.)"),1569,2,_("thousand m³","milliers de m³"),_("1.02 × 10⁹ kg / 650 = 1.569 × 10⁶ m³.","1,02 × 10⁹ kg / 650 = 1,569 × 10⁶ m³.")),
 N(_("Problem 4. Compression at 100 kWh per tonne. Yearly electricity, in GWh?","Problème 4. Compression à 100 kWh par tonne. Électricité annuelle, en GWh ?"),102,0.5,"GWh",_("1,020,000 × 100 kWh = 102 GWh.","1 020 000 × 100 kWh = 102 GWh.")),
 N(_("Problem 5. The 793 GWh of heat comes from a gas boiler at 90 % (0.20 t/MWh fuel), uncaptured. Net CO₂ avoided, in tonnes? (Nearest hundred.)","Problème 5. Les 793 GWh de chaleur viennent d’une chaudière au gaz à 90 % (0,20 t/MWh de combustible), non captée. CO₂ net évité, en tonnes ? (À la centaine près.)"),843700,500,"t",_("793,300 MWh × 0.20 / 0.9 = 176,300 t emitted by the boiler. 1,020,000 − 176,300 = 843,700 t: capture of the boiler too, or waste heat, closes the gap.","793 300 MWh × 0,20 / 0,9 = 176 300 t émises par la chaudière. 1 020 000 − 176 300 = 843 700 t : capter aussi la chaudière, ou utiliser la chaleur perdue, réduit l’écart."))
 ]});

mod("e5m2").lessons.push({id:"e5m2l3",min:20,t:_("Problem set 2: removal arithmetic","Série d’exercices 2 : l’arithmétique des absorptions"),
 goals:_(["Compute net removal","Apply buffers for reversal","Scale removal energy"],["Calculer l’absorption nette","Appliquer une réserve contre l’inversion","Chiffrer l’énergie des absorptions"]),
 steps:[formulas([
  F("leaf","Net removal","Absorption nette","captured − energy × grid factor − other emissions","capté − énergie × facteur réseau − autres émissions"),
  F("alert","Buffer","Réserve","credited = removed × (1 − buffer share)","crédité = absorbé × (1 − part de réserve)"),
  F("target","Break-even grid","Réseau d’équilibre","grid factor where net removal is zero = 1 / (MWh per t)","facteur réseau annulant l’absorption = 1 / (MWh par t)")]),
 N(_("Problem 1. DAC captures 5,000 t at 1.8 MWh/t on a 0.10 t/MWh grid. Net removal, in t?","Problème 1. Un DAC capte 5 000 t à 1,8 MWh/t sur un réseau à 0,10 t/MWh. Absorption nette, en t ?"),4100,0,"t",_("5,000 × 1.8 × 0.10 = 900; 5,000 − 900 = 4,100 t.","5 000 × 1,8 × 0,10 = 900 ; 5 000 − 900 = 4 100 t.")),
 N(_("Problem 2. At 2 MWh/t, above which grid factor does DAC emit more than it captures, in t/MWh? (One decimal.)","Problème 2. À 2 MWh/t, au-dessus de quel facteur réseau le DAC émet-il plus qu’il ne capte, en t/MWh ? (Une décimale.)"),0.5,0,"t/MWh",_("1 / 2 = 0.5 t/MWh: a coal-heavy grid makes DAC a net emitter.","1 / 2 = 0,5 t/MWh : un réseau très charbonné fait du DAC un émetteur net.")),
 N(_("Problem 3. 1,000 ha of new forest absorbs about 8 t CO₂/ha a year. Tonnes a year?","Problème 3. 1 000 ha de nouvelle forêt absorbent environ 8 t de CO₂/ha par an. Tonnes par an ?"),8000,0,"t",_("1,000 × 8 = 8,000 t.","1 000 × 8 = 8 000 t.")),
 N(_("Problem 4. A 20 % buffer is held against fire and pests. Credited tonnes a year?","Problème 4. Une réserve de 20 % est gardée contre le feu et les ravageurs. Tonnes créditées par an ?"),6400,0,"t",_("8,000 × 0.8 = 6,400 t.","8 000 × 0,8 = 6 400 t.")),
 N(_("Problem 5. Removing 1 Mt a year by DAC at 2 MWh/t needs how much energy, in TWh?","Problème 5. Absorber 1 Mt par an par DAC à 2 MWh/t demande combien d’énergie, en TWh ?"),2,0,"TWh",_("10⁶ × 2 MWh = 2 TWh: the output of a large wind farm.","10⁶ × 2 MWh = 2 TWh : la production d’un grand parc éolien."))
 ]});

mod("e5m3").lessons.splice(1,0,{id:"e5m3l3",min:20,t:_("Problem set 3: the cost of capture","Série d’exercices 3 : le coût du captage"),
 goals:_(["Compute cost per tonne captured","Compare with a carbon price","Price the residual"],["Calculer le coût par tonne captée","Comparer au prix du carbone","Chiffrer le résiduel"]),
 steps:[formulas([
  F("coin","Cost per tonne","Coût par tonne","(capital × CRF + operating cost) / t captured","(capital × FRC + exploitation) / t captées"),
  F("chart","Net cost","Coût net","cost per tonne − carbon price","coût par tonne − prix du carbone"),
  F("leaf","Residual","Résiduel","emitted × (1 − capture rate)","émis × (1 − taux de captage)")]),
 N(_("Problem 1. 600,000 t a year, 90 % captured. Residual, in t?","Problème 1. 600 000 t par an, 90 % captées. Résiduel, en t ?"),60000,0,"t",_("600,000 × 0.1 = 60,000 t.","600 000 × 0,1 = 60 000 t.")),
 N(_("Problem 2. Annualised capital €60 m and operating cost €30 m for 0.9 Mt captured. Cost per tonne, in €?","Problème 2. Capital annualisé 60 M€ et exploitation 30 M€ pour 0,9 Mt captées. Coût par tonne, en € ?"),100,0,"€/t",_("90,000,000 / 900,000 = €100/t.","90 000 000 / 900 000 = 100 €/t.")),
 N(_("Problem 3. With a carbon price of €80/t, the yearly net cost, in € million?","Problème 3. Avec un prix du carbone de 80 €/t, le coût net annuel, en M€ ?"),18,0,_("€ m","M€"),_("(100 − 80) × 0.9 Mt = €18 m.","(100 − 80) × 0,9 Mt = 18 M€.")),
 N(_("Problem 4. Neutralising the 60,000 t residual with DAC at €400/t costs how much a year, in € million?","Problème 4. Neutraliser les 60 000 t résiduelles par DAC à 400 €/t coûte combien par an, en M€ ?"),24,0,_("€ m","M€"),_("60,000 × 400 = €24 m, more than the net cost of the whole capture unit.","60 000 × 400 = 24 M€, plus que le coût net de toute l’unité de captage.")),
 N(_("Problem 5. Raising capture from 90 % to 95 % of 600,000 t removes how many more tonnes of residual?","Problème 5. Passer de 90 % à 95 % de captage sur 600 000 t retire combien de tonnes de résiduel en plus ?"),30000,0,"t",_("0.05 × 600,000 = 30,000 t: often cheaper than buying removals for them.","0,05 × 600 000 = 30 000 t : souvent moins cher que d’acheter des absorptions."))
 ]});

/* ---------- Module 4: storage capacity and integrity ---------- */
C.modules.push({id:"e5m4",t:_("Storage capacity and integrity","Capacité et intégrité du stockage"),
lessons:[
{id:"e5m4l1",min:13,t:_("How much can a reservoir hold?","Combien un réservoir peut-il contenir ?"),
 goals:_(["Estimate storage capacity from geology","Check depth for dense-phase CO₂","Compare capacity with project needs"],["Estimer une capacité à partir de la géologie","Vérifier la profondeur pour un CO₂ dense","Comparer capacité et besoins du projet"]),
 steps:[
 {k:"vis",v:"deck",h:_("Rock, pores and pressure","Roche, pores et pression"),slides:[
  {l:"big",kick:_("Volumetric estimate","Estimation volumétrique"),big:_("Capacity = area × thickness × porosity × CO₂ density × efficiency","Capacité = surface × épaisseur × porosité × masse volumique × efficacité"),sub:_("Efficiency is the share of pore space CO₂ actually reaches: often 1–4 % in a saline aquifer. It is the most uncertain term.","L’efficacité est la part des pores réellement atteinte par le CO₂ : souvent 1 à 4 % en aquifère salin. C’est le terme le plus incertain.")},
  {l:"icons",h:_("Depth matters","La profondeur compte"),items:[
   F("chart","Pressure","Pression","About 10 MPa per km of depth, from the weight of water.","Environ 10 MPa par km, du poids de l’eau."),
   F("alert","Temperature","Température","About 15 °C at surface plus 30 °C per km.","Environ 15 °C en surface plus 30 °C par km."),
   F("target","Dense phase","Phase dense","Above 31.1 °C and 7.38 MPa: usually below about 800 m.","Au-dessus de 31,1 °C et 7,38 MPa : en général sous 800 m environ.")]},
  {l:"dialog",scene:_("Site screening","Présélection du site"),lines:[
   say(INGRID,"The aquifer is 100 km² and 50 m thick, 20 % porosity. That sounds huge, but CO₂ will reach only a small fraction of it.","L’aquifère couvre 100 km² sur 50 m d’épaisseur, 20 % de porosité. Cela paraît énorme, mais le CO₂ n’en atteindra qu’une petite part."),
   say(FARAH,"Enough for the plant’s life?","Assez pour la durée de vie de l’usine ?"),
   say(INGRID,"Let’s compute it before we promise anything.","Calculons-le avant de promettre quoi que ce soit.")]}]},
 N(_("Using the dialogue values, CO₂ density 700 kg/m³ and 2 % efficiency, what is the capacity, in Mt?","Avec les valeurs du dialogue, une masse volumique de 700 kg/m³ et 2 % d’efficacité, quelle est la capacité, en Mt ?"),14,0.1,"Mt",_("100 × 10⁶ m² × 50 m = 5 × 10⁹ m³; × 0.2 = 10⁹ m³ of pores; × 700 kg = 7 × 10¹¹ kg = 700 Mt; × 0.02 = 14 Mt.","100 × 10⁶ m² × 50 m = 5 × 10⁹ m³ ; × 0,2 = 10⁹ m³ de pores ; × 700 kg = 7 × 10¹¹ kg = 700 Mt ; × 0,02 = 14 Mt.")),
 N(_("At 1.02 Mt a year, how many years does that capacity last? (One decimal.)","À 1,02 Mt par an, combien d’années dure cette capacité ? (Une décimale.)"),13.7,0.1,_("years","ans"),_("14 / 1.02 = 13.7 years: less than a plant’s life. A second site or a larger structure is needed.","14 / 1,02 = 13,7 ans : moins que la vie de l’usine. Il faut un second site ou une structure plus grande.")),
 N(_("At 10 MPa per km, at what depth does pressure reach CO₂’s critical 7.38 MPa, in metres?","À 10 MPa par km, à quelle profondeur la pression atteint-elle les 7,38 MPa critiques du CO₂, en mètres ?"),738,1,"m",_("7.38 / 10 × 1,000 = 738 m. At 800 m the temperature is about 15 + 24 = 39 °C, above 31.1 °C: CO₂ is dense.","7,38 / 10 × 1 000 = 738 m. À 800 m, la température vaut environ 15 + 24 = 39 °C, au-dessus de 31,1 °C : le CO₂ est dense."))
 ]},

{id:"e5m4l2",min:12,t:_("Keeping it there: leakage, monitoring and liability","Le garder en place : fuites, surveillance et responsabilité"),
 goals:_(["Relate leakage rate to long-term retention","List what a monitoring plan measures","Explain who is liable after closure"],["Relier taux de fuite et rétention à long terme","Lister ce que mesure un plan de surveillance","Expliquer qui est responsable après la fermeture"]),
 steps:[
 {k:"vis",v:"deck",h:_("A thousand-year promise","Une promesse millénaire"),slides:[
  {l:"bars",h:_("Share still stored after 1,000 years","Part encore stockée après 1 000 ans"),rows:[
   {lab:_("Leak 0.001 % a year","Fuite 0,001 % par an"),v:99,val:_("99.0 %","99,0 %")},
   {lab:_("Leak 0.01 % a year","Fuite 0,01 % par an"),v:90.5,val:_("90.5 %","90,5 %")},
   {lab:_("Leak 0.1 % a year","Fuite 0,1 % par an"),v:36.8,val:_("36.8 %","36,8 %")}],
   note:_("Retention = (1 − annual leak rate)^years. Well-chosen sites are expected to retain well over 99 %.","Rétention = (1 − taux de fuite annuel)^années. Les sites bien choisis doivent retenir bien plus de 99 %.")},
  {l:"icons",h:_("What monitoring tracks","Ce que suit la surveillance"),items:[
   F("search","The plume","Le panache","Repeated seismic surveys image where CO₂ has moved.","Des campagnes sismiques répétées montrent où le CO₂ s’est déplacé."),
   F("chart","Pressure","Pression","Downhole gauges, to stay below fracture pressure.","Capteurs de fond, pour rester sous la pression de fracturation."),
   F("alert","Wells","Puits","Old wells are the most likely leak paths.","Les anciens puits sont les chemins de fuite les plus probables."),
   F("leaf","Surface","Surface","Soil gas and seawater checks above the site.","Contrôles des gaz du sol et de l’eau de mer au-dessus du site.")]},
  {l:"big",kick:_("Liability in the EU","Responsabilité dans l’UE"),big:_("The operator stays responsible until the state takes over, normally at least 20 years after closure.","L’exploitant reste responsable jusqu’à la reprise par l’État, en principe au moins 20 ans après la fermeture."),sub:_("Under the EU CCS Directive, the transfer also requires evidence that the CO₂ will stay contained, and a financial contribution for monitoring.","Selon la directive européenne sur le CSC, le transfert exige aussi la preuve que le CO₂ restera confiné, et une contribution financière pour la surveillance.")}]},
 N(_("With a leak rate of 0.01 % a year, what share remains after 1,000 years, in percent? (One decimal.)","Avec une fuite de 0,01 % par an, quelle part reste après 1 000 ans, en pourcentage ? (Une décimale.)"),90.5,0.1,"%",_("0.9999¹⁰⁰⁰ = e^(−0.1) = 0.905: 90.5 %.","0,9999¹⁰⁰⁰ = e^(−0,1) = 0,905 : 90,5 %.")),
 {k:"mcq",q:_("Which feature is the most likely leak path at an old oil field reused for storage?","Quel élément est le chemin de fuite le plus probable dans un ancien champ pétrolier réutilisé ?"),
  o:_(["Abandoned wells","The caprock itself","The CO₂ pipeline","Seawater above"],["Les puits abandonnés","La roche couverture elle-même","La canalisation de CO₂","L’eau de mer au-dessus"]),a:0,
  w:_("Old wells may have degraded cement. They are mapped, inspected and sometimes re-plugged before injection.","Les anciens puits peuvent avoir un ciment dégradé. Ils sont cartographiés, inspectés et parfois rebouchés avant l’injection.")}
 ]},

{id:"e5m4l3",min:20,t:_("Problem set 4: storage","Série d’exercices 4 : stockage"),
 goals:_(["Estimate capacity","Check retention","Size the number of sites"],["Estimer une capacité","Vérifier la rétention","Dimensionner le nombre de sites"]),
 steps:[formulas([
  F("globe","Capacity","Capacité","A × h × φ × ρ × E","A × h × φ × ρ × E"),
  F("alert","Retention","Rétention","(1 − leak)^years","(1 − fuite)^années"),
  F("chart","Depth","Profondeur","10 MPa per km; 15 °C + 30 °C per km","10 MPa par km ; 15 °C + 30 °C par km")]),
 N(_("Problem 1. 50 km², 80 m thick, 25 % porosity, 650 kg/m³, 3 % efficiency. Capacity, in Mt?","Problème 1. 50 km², 80 m d’épaisseur, 25 % de porosité, 650 kg/m³, 3 % d’efficacité. Capacité, en Mt ?"),19.5,0.1,"Mt",_("50×10⁶ × 80 = 4×10⁹ m³; × 0.25 = 10⁹; × 650 = 650 Mt; × 0.03 = 19.5 Mt.","50×10⁶ × 80 = 4×10⁹ m³ ; × 0,25 = 10⁹ ; × 650 = 650 Mt ; × 0,03 = 19,5 Mt.")),
 N(_("Problem 2. The plant must store 1.02 Mt a year for 30 years. Total, in Mt? (One decimal.)","Problème 2. L’usine doit stocker 1,02 Mt par an pendant 30 ans. Total, en Mt ? (Une décimale.)"),30.6,0.1,"Mt",_("1.02 × 30 = 30.6 Mt: more than either site alone.","1,02 × 30 = 30,6 Mt : plus que chaque site seul.")),
 N(_("Problem 3. Temperature at 1,200 m depth, in °C?","Problème 3. Température à 1 200 m de profondeur, en °C ?"),51,0,"°C",_("15 + 30 × 1.2 = 51 °C.","15 + 30 × 1,2 = 51 °C.")),
 N(_("Problem 4. Share retained after 500 years at 0.1 % leakage a year, in percent? (One decimal.)","Problème 4. Part retenue après 500 ans avec 0,1 % de fuite par an, en pourcentage ? (Une décimale.)"),60.6,0.2,"%",_("0.999⁵⁰⁰ = e^(−0.5) ≈ 0.606: such a site would fail any permit.","0,999⁵⁰⁰ = e^(−0,5) ≈ 0,606 : un tel site serait refusé.")),
 {k:"mcq",q:_("Problem 5. A developer quotes capacity using 100 % of pore space. What do you say?","Problème 5. Un développeur annonce une capacité avec 100 % des pores. Que répondez-vous ?"),
  o:_(["Apply a storage efficiency of a few percent","Accept it for a saline aquifer","Double it for safety","Use the oil field’s past output"],["Appliquer une efficacité de quelques pourcents","L’accepter pour un aquifère salin","La doubler par sécurité","Prendre la production passée du champ"]),a:0,w:_("CO₂ reaches only part of the pores; quoting 100 % overstates capacity thirty-fold or more.","Le CO₂ n’atteint qu’une partie des pores ; annoncer 100 % surestime la capacité de trente fois ou plus.")}
 ]}
],
quiz:[
 {q:_("Storage efficiency in a saline aquifer is often…","L’efficacité de stockage d’un aquifère salin est souvent de…"),o:_(["1–4 %","40–60 %","90–100 %","0.001 %"],["1 à 4 %","40 à 60 %","90 à 100 %","0,001 %"]),a:0,w:_("The most uncertain term.","Le terme le plus incertain.")},
 {q:_("Dense-phase CO₂ usually needs a depth below about…","Le CO₂ dense exige généralement une profondeur au-delà d’environ…"),o:_(["800 m","80 m","8 km","8 m"],["800 m","80 m","8 km","8 m"]),a:0,w:_("Pressure and temperature above the critical point.","Pression et température au-delà du point critique.")},
 {q:_("The most likely leak path in a reused oil field is…","Le chemin de fuite le plus probable dans un champ réutilisé est…"),o:_(["Old wells","The caprock","Rainfall","The ocean"],["Les anciens puits","La roche couverture","La pluie","L’océan"]),a:0,w:_("Map and plug them.","Les cartographier et les boucher.")},
 {q:_("Under the EU CCS Directive, transfer to the state happens…","Selon la directive européenne sur le CSC, le transfert à l’État intervient…"),o:_(["20+ years after closure","At the first injection","Never, in any case","One year after closure"],["20 ans ou plus après fermeture","Dès la première injection","Jamais, en aucun cas","Un an après la fermeture"]),a:0,w:_("With proof of containment.","Avec preuve de confinement.")}
]});

/* ---------- Module 5: nature-based and hybrid removal ---------- */
C.modules.push({id:"e5m5",t:_("Nature-based and hybrid removal","Absorptions naturelles et hybrides"),
lessons:[
{id:"e5m5l1",min:12,t:_("Forests, soils and bioenergy with capture","Forêts, sols et bioénergie avec captage"),
 goals:_(["Judge permanence and additionality","Compute net removal for bioenergy with capture","Explain buffer pools"],["Juger permanence et additionnalité","Calculer l’absorption nette d’une bioénergie avec captage","Expliquer les réserves tampons"]),
 steps:[
 {k:"vis",v:"deck",h:_("Cheap, but can it last?","Bon marché, mais est-ce durable ?"),slides:[
  {l:"icons",h:_("Three tests for any removal","Trois tests pour toute absorption"),items:[
   F("check","Additional","Additionnelle","Would it have happened anyway?","Aurait-elle eu lieu de toute façon ?"),
   F("clock","Durable","Durable","How long before the carbon could return?","Combien de temps avant que le carbone puisse revenir ?"),
   F("search","Measured","Mesurée","Can the tonnes be verified, not just modelled?","Les tonnes sont-elles vérifiées, pas seulement modélisées ?")]},
  {l:"compare",neutral:true,h:_("Two biological routes","Deux filières biologiques"),
   left:{h:_("Forests and soils","Forêts et sols"),items:_(["Low cost per tonne","Decades of storage, at risk of fire and drought","Buffers of 10–20 % or more held back"],["Faible coût par tonne","Stockage sur des décennies, exposé au feu et à la sécheresse","Réserves de 10 à 20 % ou plus mises de côté"])},
   right:{h:_("Bioenergy with carbon capture","Bioénergie avec captage"),items:_(["Plants absorb CO₂; burning releases it; capture stores it","Geological storage: thousands of years","Net only if the biomass supply chain is low-carbon"],["Les plantes absorbent le CO₂ ; la combustion le libère ; le captage le stocke","Stockage géologique : des milliers d’années","Net seulement si la filière biomasse est peu émettrice"])}}]},
 N(_("A bioenergy plant captures 1.0 Mt of biogenic CO₂; harvesting, transport and drying emit 0.15 Mt. Net removal, in Mt? (Two decimals.)","Une centrale à biomasse capte 1,0 Mt de CO₂ biogénique ; récolte, transport et séchage émettent 0,15 Mt. Absorption nette, en Mt ? (Deux décimales.)"),0.85,0.01,"Mt",_("1.0 − 0.15 = 0.85 Mt, before any land-use effect of the biomass.","1,0 − 0,15 = 0,85 Mt, avant tout effet d’usage des sols de la biomasse.")),
 {k:"mcq",q:_("A forest project protects trees that were never threatened. What fails?","Un projet forestier protège des arbres qui n’ont jamais été menacés. Quel test échoue ?"),
  o:_(["Additionality","Permanence","Measurement","Durability of storage"],["L’additionnalité","La permanence","La mesure","La durabilité du stockage"]),a:0,
  w:_("Credits for what would have happened anyway remove nothing from the air.","Des crédits pour ce qui serait arrivé de toute façon ne retirent rien de l’air.")}
 ]},

{id:"e5m5l2",min:12,t:_("Biochar, rock weathering and durability","Biochar, altération des roches et durabilité"),
 goals:_(["Compute CO₂ locked in biochar","Apply a permanence factor","Rank removals by durability"],["Calculer le CO₂ fixé dans le biochar","Appliquer un facteur de permanence","Classer les absorptions par durabilité"]),
 steps:[
 {k:"vis",v:"deck",h:_("Somewhere between a tree and a rock","Entre l’arbre et la roche"),slides:[
  {l:"big",kick:_("Carbon to CO₂","Du carbone au CO₂"),big:_("1 kg of carbon = 44/12 = 3.67 kg of CO₂","1 kg de carbone = 44/12 = 3,67 kg de CO₂"),sub:_("Biochar of 80 % carbon locks 0.8 × 3.67 = 2.93 t CO₂ per tonne. If about 75 % stays stable for a century, 2.2 t count as durable removal.","Un biochar à 80 % de carbone fixe 0,8 × 3,67 = 2,93 t de CO₂ par tonne. Si environ 75 % restent stables un siècle, 2,2 t comptent comme absorption durable.")},
  {l:"bars",h:_("Typical storage durability","Durabilité typique du stockage"),rows:[
   {lab:_("Soil carbon","Carbone des sols"),v:5,val:_("years to decades","années à décennies")},
   {lab:_("Forests","Forêts"),v:15,val:_("decades","décennies")},
   {lab:_("Biochar","Biochar"),v:40,val:_("centuries","siècles")},
   {lab:_("Rock weathering, DAC or BECCS with storage","Altération, DAC ou BECCS avec stockage"),v:100,val:_("thousands of years","des milliers d’années")}],
   note:_("Durability is not the same as quality: a well-measured forest project can beat a poorly verified mineral claim.","Durabilité n’est pas qualité : un projet forestier bien mesuré peut valoir mieux qu’une allégation minérale mal vérifiée.")}]},
 N(_("A plant makes 5,000 t of biochar at 80 % carbon, 75 % stable over 100 years. Durable removal, in t CO₂? (Nearest hundred.)","Une usine produit 5 000 t de biochar à 80 % de carbone, 75 % stable sur 100 ans. Absorption durable, en t de CO₂ ? (À la centaine près.)"),11000,100,"t",_("5,000 × 0.8 × 3.67 × 0.75 = 11,000 t.","5 000 × 0,8 × 3,67 × 0,75 = 11 000 t.")),
 {k:"order",q:_("Rank these removals from shortest to longest typical storage.","Classez ces absorptions de la durée de stockage la plus courte à la plus longue."),
  items:_(["Soil carbon from cover crops","A new forest","Biochar in fields","Direct air capture with geological storage"],["Carbone du sol par couverts végétaux","Une nouvelle forêt","Biochar dans les champs","Captage dans l’air avec stockage géologique"]),
  w:_("Durability matters most for neutralising residual fossil emissions, which last for millennia.","La durabilité compte surtout pour neutraliser des émissions fossiles résiduelles, qui durent des millénaires.")}
 ]},

{id:"e5m5l3",min:20,t:_("Problem set 5: removal routes","Série d’exercices 5 : filières d’absorption"),
 goals:_(["Compute net and durable removal","Apply buffers and permanence","Compare routes"],["Calculer absorption nette et durable","Appliquer réserves et permanence","Comparer les filières"]),
 steps:[formulas([
  F("leaf","Carbon to CO₂","Carbone en CO₂","× 44/12 = × 3.67","× 44/12 = × 3,67"),
  F("alert","Buffer","Réserve","× (1 − buffer)","× (1 − réserve)"),
  F("recycle","Net","Net","captured − supply-chain emissions","capté − émissions de la filière")]),
 N(_("Problem 1. 2,000 t of biochar at 70 % carbon, 80 % stable. Durable removal, in t CO₂? (Nearest ten.)","Problème 1. 2 000 t de biochar à 70 % de carbone, 80 % stable. Absorption durable, en t de CO₂ ? (À la dizaine près.)"),4110,10,"t",_("2,000 × 0.7 × 3.67 × 0.8 = 4,110 t.","2 000 × 0,7 × 3,67 × 0,8 = 4 110 t.")),
 N(_("Problem 2. A forest removes 12,000 t a year with a 25 % buffer. Credited, in t?","Problème 2. Une forêt absorbe 12 000 t par an avec 25 % de réserve. Crédité, en t ?"),9000,0,"t",_("12,000 × 0.75 = 9,000 t.","12 000 × 0,75 = 9 000 t.")),
 N(_("Problem 3. BECCS captures 500,000 t; the supply chain emits 90,000 t. Net removal, in t?","Problème 3. Un BECCS capte 500 000 t ; la filière émet 90 000 t. Absorption nette, en t ?"),410000,0,"t",_("500,000 − 90,000 = 410,000 t.","500 000 − 90 000 = 410 000 t.")),
 {k:"mcq",q:_("Problem 4. Same BECCS, but part of the biomass would have rotted anyway, slowly releasing its CO₂. What does that change?","Problème 4. Même BECCS, mais une partie de la biomasse aurait pourri en libérant lentement son CO₂. Qu’est-ce que cela change ?"),
  o:_(["Its additionality, not the plant’s balance","The plant’s captured tonnes","The plant’s supply-chain emissions","Nothing in any accounting"],["L’additionnalité, pas le bilan de la centrale","Les tonnes captées par la centrale","Les émissions de la filière","Rien dans aucune comptabilité"]),a:0,
  w:_("The plant’s net removal stays captured minus emitted. The counterfactual matters for what can be claimed as additional.","L’absorption nette de la centrale reste capté moins émis. Le contrefactuel compte pour ce qui peut être revendiqué comme additionnel.")},
 N(_("Problem 5. A seller quotes €140 per tonne of CO₂ locked in biochar, before any permanence discount. If 75 % is durable, what is the price per durable tonne, in €? (Nearest whole number.)","Problème 5. Un vendeur annonce 140 € par tonne de CO₂ fixée dans le biochar, avant décote de permanence. Si 75 % sont durables, quel est le prix par tonne durable, en € ? (Arrondi à l’unité.)"),187,1,"€",_("140 / 0.75 = €187 per durable tonne. Always check what the tonne on the invoice means.","140 / 0,75 = 187 € par tonne durable. Vérifiez toujours ce que désigne la tonne facturée."))
 ]}
],
quiz:[
 {q:_("Additionality asks whether a removal…","L’additionnalité demande si une absorption…"),o:_(["Would have happened anyway","Will last for a century","Was bought at a low price","Takes place in Europe"],["Aurait eu lieu de toute façon","Durera au moins un siècle","A été achetée à bas prix","A lieu en Europe"]),a:0,w:_("Counterfactual test.","Test contrefactuel.")},
 {q:_("1 t of carbon equals how much CO₂?","1 t de carbone équivaut à combien de CO₂ ?"),o:_(["3.67 t","1 t","12 t","0.27 t"],["3,67 t","1 t","12 t","0,27 t"]),a:0,w:_("44/12.","44/12.")},
 {q:_("BECCS is net-negative only if…","Le BECCS n’est négatif que si…"),o:_(["The biomass chain is low-carbon","It burns coal too","It runs on diesel","It stores CO₂ in tanks"],["La filière biomasse émet peu","Il brûle aussi du charbon","Il fonctionne au gazole","Il stocke le CO₂ en cuves"]),a:0,w:_("Net = captured − chain emissions.","Net = capté − émissions de la filière.")},
 {q:_("Which usually stores carbon longest?","Lequel stocke généralement le carbone le plus longtemps ?"),o:_(["Geological storage","Soil carbon","A young forest","Crop residues"],["Le stockage géologique","Le carbone des sols","Une jeune forêt","Les résidus de culture"]),a:0,w:_("Thousands of years.","Des milliers d’années.")}
]});

/* ---------- Module 6: accounting, certification and portfolios ---------- */
C.modules.push({id:"e5m6",t:_("Accounting, certification and removal portfolios","Comptabilité, certification et portefeuilles d’absorptions"),
lessons:[
{id:"e5m6l1",min:12,t:_("Counting removals honestly","Compter honnêtement les absorptions"),
 goals:_(["Report removals separately from emissions","Know what EU certification covers","Avoid the claims that are now banned"],["Publier les absorptions à part des émissions","Savoir ce que couvre la certification européenne","Éviter les allégations désormais interdites"]),
 steps:[
 {k:"vis",v:"deck",h:_("Gross emissions first, removals beside them","Les émissions brutes d’abord, les absorptions à côté"),slides:[
  {l:"icons",h:_("Rules that keep the numbers honest","Des règles pour des chiffres honnêtes"),items:[
   F("chart","No netting in the inventory","Pas de compensation dans l’inventaire","Scopes 1, 2 and 3 stay gross; removals are reported separately.","Les scopes 1, 2 et 3 restent bruts ; les absorptions sont publiées à part."),
   F("doc","Certification","Certification","The EU’s Carbon Removals and Carbon Farming Regulation (2024) sets a voluntary certification framework.","Le règlement européen de 2024 sur les absorptions de carbone fixe un cadre volontaire de certification."),
   F("x","Consumer claims","Allégations grand public","Since 27 September 2026, “climate-neutral product” claims based on offsets are banned in the EU.","Depuis le 27 septembre 2026, la « neutralité » d’un produit fondée sur la compensation est interdite dans l’UE.")]},
  {l:"dialog",scene:_("The airport’s marketing team","L’équipe marketing de l’aéroport"),lines:[
   say(FARAH,"The airport wants to print “carbon-neutral flights” after buying DAC credits.","L’aéroport veut afficher « vols neutres en carbone » après avoir acheté des crédits DAC."),
   you("That claim is banned for consumers in the EU if it rests on credits. It can say how many tonnes it removed and paid for, next to its gross emissions.","Cette allégation est interdite envers les consommateurs dans l’UE si elle repose sur des crédits. Il peut dire combien de tonnes il a fait absorber et payées, à côté de ses émissions brutes.")]}]},
 {k:"mcq",q:_("The airport emits 120,000 t and buys 20,000 t of DAC removals. How should its report show this?","L’aéroport émet 120 000 t et achète 20 000 t d’absorptions DAC. Comment son rapport doit-il le montrer ?"),
  o:_(["120,000 t gross, with 20,000 t removals apart","100,000 t of emissions, net of removals","Zero emissions for the share covered by removals","Only the 20,000 t, as the positive figure"],["120 000 t brutes, et 20 000 t d’absorptions à part","100 000 t d’émissions, nettes des absorptions","Zéro émission pour la part couverte","Seulement les 20 000 t, chiffre positif"]),a:0,
  w:_("Readers must see both the problem and the response; netting hides the trend of real emissions.","Les lecteurs doivent voir le problème et la réponse ; la compensation masque l’évolution des émissions réelles.")},
 {k:"sort",q:_("Acceptable or not for an EU consumer advertisement?","Acceptable ou non dans une publicité grand public dans l’UE ?"),cats:_(["Acceptable","Not acceptable"],["Acceptable","Non acceptable"]),
  items:[[_("“Carbon-neutral flights thanks to our removal projects”","« Vols neutres en carbone grâce à nos projets d’absorption »"),1],[_("“In 2026 we paid for 20,000 t of verified CO₂ removal”","« En 2026, nous avons financé 20 000 t d’absorption de CO₂ vérifiée »"),0],[_("“Our terminals cut emissions by 18 % since 2022”, with data","« Nos terminaux ont réduit leurs émissions de 18 % depuis 2022 », données à l’appui"),0],[_("“Climate-positive airport”","« Aéroport climatiquement positif »"),1]],
  w:_("Factual, verifiable contributions are fine; neutrality or positivity claims based on credits are not.","Les contributions factuelles et vérifiables sont permises ; la neutralité ou la positivité fondée sur des crédits ne l’est pas.")}
 ]},

{id:"e5m6l2",min:12,t:_("Building a removal portfolio","Construire un portefeuille d’absorptions"),
 goals:_(["Price a mixed portfolio","Balance cost and durability","Plan purchases over time"],["Chiffrer un portefeuille mixte","Équilibrer coût et durabilité","Planifier les achats dans le temps"]),
 steps:[
 {k:"vis",v:"deck",h:_("Mix today, shift towards durability tomorrow","Mélanger aujourd’hui, aller vers la durabilité demain"),slides:[
  {l:"case",stamp:_("Case","Cas"),name:_("The cement plant’s residual","Le résiduel de la cimenterie"),meta:_("60,000 t a year after 90 % capture","60 000 t par an après 90 % de captage"),
   facts:_(["50 % biochar at about €150/t","30 % BECCS at about €250/t","20 % direct air capture at about €500/t","Durable share rises each year as DAC costs fall"],["50 % de biochar à environ 150 €/t","30 % de BECCS à environ 250 €/t","20 % de captage dans l’air à environ 500 €/t","La part durable augmente chaque année avec la baisse du coût du DAC"]),
   lesson:_("Long-term purchase agreements give suppliers the certainty to build, and buyers a lower price.","Des contrats d’achat à long terme donnent aux fournisseurs la visibilité pour investir, et aux acheteurs un meilleur prix.")}]},
 N(_("Using the case shares and prices, what does the portfolio cost a year, in € million?","Avec les parts et prix du cas, combien coûte le portefeuille par an, en M€ ?"),15,0,_("€ m","M€"),_("30,000 × 150 = 4.5; 18,000 × 250 = 4.5; 12,000 × 500 = 6.0. Total €15 m.","30 000 × 150 = 4,5 ; 18 000 × 250 = 4,5 ; 12 000 × 500 = 6,0. Total 15 M€.")),
 N(_("What is the average price per tonne, in €?","Quel est le prix moyen par tonne, en € ?"),250,0,"€/t",_("15,000,000 / 60,000 = €250/t.","15 000 000 / 60 000 = 250 €/t.")),
 {k:"mcq",q:_("Why not buy only the cheapest forest credits at €20/t?","Pourquoi ne pas acheter seulement les crédits forestiers les moins chers à 20 €/t ?"),
  o:_(["Fossil CO₂ lasts millennia; forests do not","Forest credits are illegal in the EU","Cheaper credits always mean more carbon removed","Forests release no CO₂ when they burn"],["Le CO₂ fossile dure des millénaires, pas les forêts","Les crédits forestiers sont illégaux dans l’UE","Moins cher signifie toujours plus de carbone absorbé","Les forêts ne libèrent pas de CO₂ en brûlant"]),a:0,
  w:_("Match durability to what is being neutralised. Forest projects can still be valuable as contributions.","Adaptez la durabilité à ce qui est neutralisé. Les projets forestiers peuvent rester utiles comme contributions.")}
 ]},

{id:"e5m6l3",min:25,t:_("Problem set 6: final review","Série d’exercices 6 : révision finale"),
 goals:_(["Run capture, storage and removal sums together","Check claims against the rules","Advise the cluster in one line"],["Enchaîner calculs de captage, stockage et absorption","Confronter les allégations aux règles","Conseiller le pôle en une ligne"]),
 steps:[formulas([
  F("factory","Capture","Captage","emitted × rate; heat = GJ/t × t","émis × taux ; chaleur = GJ/t × t"),
  F("globe","Storage","Stockage","A × h × φ × ρ × E; retention (1 − leak)^years","A × h × φ × ρ × E ; rétention (1 − fuite)^années"),
  F("leaf","Removal","Absorption","net = captured − energy × factor; C × 3.67","net = capté − énergie × facteur ; C × 3,67")],_("Everything in one place","Tout au même endroit")),
 N(_("Problem 1. 900,000 t captured at 3 GJ/t. Heat, in GWh? (Nearest whole number.)","Problème 1. 900 000 t captées à 3 GJ/t. Chaleur, en GWh ? (Arrondi à l’unité.)"),750,1,"GWh",_("2.7 × 10⁶ GJ / 3,600 = 750 GWh.","2,7 × 10⁶ GJ / 3 600 = 750 GWh.")),
 N(_("Problem 2. 80 km², 40 m, 20 % porosity, 700 kg/m³, 2 % efficiency. Capacity, in Mt? (One decimal.)","Problème 2. 80 km², 40 m, 20 % de porosité, 700 kg/m³, 2 % d’efficacité. Capacité, en Mt ? (Une décimale.)"),9,0.1,"Mt",_("80×10⁶ × 40 = 3.2×10⁹; × 0.2 = 6.4×10⁸; × 700 = 448 Mt; × 0.02 = 9.0 Mt.","80×10⁶ × 40 = 3,2×10⁹ ; × 0,2 = 6,4×10⁸ ; × 700 = 448 Mt ; × 0,02 = 9,0 Mt.")),
 N(_("Problem 3. DAC: 8,000 t at 1.5 MWh/t on a 0.05 t/MWh grid. Net removal, in t?","Problème 3. DAC : 8 000 t à 1,5 MWh/t sur un réseau à 0,05 t/MWh. Absorption nette, en t ?"),7400,0,"t",_("8,000 × 1.5 × 0.05 = 600; 8,000 − 600 = 7,400 t.","8 000 × 1,5 × 0,05 = 600 ; 8 000 − 600 = 7 400 t.")),
 N(_("Problem 4. 1,500 t of biochar at 85 % carbon, 70 % stable. Durable removal, in t CO₂? (Nearest ten.)","Problème 4. 1 500 t de biochar à 85 % de carbone, 70 % stable. Absorption durable, en t de CO₂ ? (À la dizaine près.)"),3280,10,"t",_("1,500 × 0.85 × 3.67 × 0.7 = 3,276 ≈ 3,280 t.","1 500 × 0,85 × 3,67 × 0,7 = 3 276 ≈ 3 280 t.")),
 N(_("Problem 5. Portfolio: 40,000 t, half at €150 and half at €450. Average price, in €/t?","Problème 5. Portefeuille : 40 000 t, moitié à 150 € et moitié à 450 €. Prix moyen, en €/t ?"),300,0,"€/t",_("(20,000 × 150 + 20,000 × 450) / 40,000 = €300/t.","(20 000 × 150 + 20 000 × 450) / 40 000 = 300 €/t.")),
 {k:"spot",q:_("Tap the claims Ingrid would challenge in this briefing.","Touchez les affirmations qu’Ingrid contesterait dans ce point."),
  sents:_(["Capture removes CO₂ from the atmosphere at the cement plant.","The aquifer’s capacity of 14 Mt covers the plant for 13 years, so a second site is being screened.","Old wells across the field were mapped and three will be re-plugged before injection.","The airport will advertise carbon-neutral flights from its DAC purchases.","Removals are reported next to gross emissions, not subtracted from them."],["Le captage retire du CO₂ de l’atmosphère à la cimenterie.","La capacité de 14 Mt de l’aquifère couvre l’usine 13 ans : un second site est en présélection.","Les anciens puits du champ ont été cartographiés et trois seront rebouchés avant l’injection.","L’aéroport annoncera des vols neutres en carbone grâce à ses achats DAC.","Les absorptions sont publiées à côté des émissions brutes, pas soustraites."]),a:[0,3],
  w:_("Capture at a kiln avoids fossil and process CO₂ reaching the air; it does not remove CO₂ already there. Offset-based neutrality claims to consumers are banned in the EU.","Le captage au four évite que du CO₂ atteigne l’air ; il ne retire pas celui qui y est déjà. Les allégations de neutralité fondées sur la compensation sont interdites envers les consommateurs dans l’UE.")}
 ]}
],
quiz:[
 {q:_("In a GHG inventory, removals are…","Dans un inventaire GES, les absorptions sont…"),o:_(["Reported separately","Subtracted from scope 1","Added to scope 3","Ignored"],["Publiées à part","Soustraites du scope 1","Ajoutées au scope 3","Ignorées"]),a:0,w:_("No netting.","Pas de compensation.")},
 {q:_("Since 27 September 2026, EU consumer claims banned are…","Depuis le 27 septembre 2026, les allégations interdites dans l’UE sont…"),o:_(["Offset-based neutrality claims","Any figure on emissions","Reports of verified removal","Reduction targets"],["La neutralité fondée sur la compensation","Tout chiffre d’émissions","Les absorptions vérifiées publiées","Les objectifs de réduction"]),a:0,w:_("Directive 2024/825.","Directive 2024/825.")},
 {q:_("To neutralise residual fossil CO₂, prefer removals that are…","Pour neutraliser du CO₂ fossile résiduel, préférez des absorptions…"),o:_(["Highly durable","The cheapest","Local only","Unverified"],["Très durables","Les moins chères","Uniquement locales","Non vérifiées"]),a:0,w:_("Match durability.","Adapter la durabilité.")},
 {q:_("Long-term purchase agreements mainly help…","Les contrats d’achat à long terme aident surtout…"),o:_(["Suppliers invest, prices fall","Buyers to skip verification","Companies to hide emissions","Sellers to raise their prices"],["Les fournisseurs à investir","Les acheteurs à éviter les contrôles","Les entreprises à cacher leurs émissions","Les vendeurs à monter leurs prix"]),a:0,w:_("Certainty for both sides.","De la visibilité des deux côtés.")}
]});

/* ---------- Ten more exam questions ---------- */
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e5&&window.ACAD_EXAMS.e5.push(
 {q:_("1.02 Mt stored at 650 kg/m³ occupies about…","1,02 Mt stockées à 650 kg/m³ occupent environ…"),o:_(["1.57 million m³","0.66 million m³","15.7 million m³","157,000 m³"],["1,57 million de m³","0,66 million de m³","15,7 millions de m³","157 000 m³"]),a:0,w:_("1.02 × 10⁹ / 650.","1,02 × 10⁹ / 650.")},
 {q:_("Above which grid factor is a 2 MWh/t DAC plant a net emitter?","Au-dessus de quel facteur réseau un DAC à 2 MWh/t est-il émetteur net ?"),o:_(["0.5 t/MWh","2 t/MWh","0.05 t/MWh","0.2 t/MWh"],["0,5 t/MWh","2 t/MWh","0,05 t/MWh","0,2 t/MWh"]),a:0,w:_("1 / 2.","1 / 2.")},
 {q:_("€60 m capital charge plus €30 m operating, 0.9 Mt captured: cost per tonne?","60 M€ de capital annualisé plus 30 M€ d’exploitation, 0,9 Mt captées : coût par tonne ?"),o:_(["€100","€67","€33","€150"],["100 €","67 €","33 €","150 €"]),a:0,w:_("90 m / 0.9 m.","90 M / 0,9 M.")},
 {q:_("100 km², 50 m, 20 %, 700 kg/m³, 2 % efficiency: capacity?","100 km², 50 m, 20 %, 700 kg/m³, 2 % : capacité ?"),o:_(["14 Mt","700 Mt","1.4 Mt","140 Mt"],["14 Mt","700 Mt","1,4 Mt","140 Mt"]),a:0,w:_("700 Mt × 0.02.","700 Mt × 0,02.")},
 {q:_("At 10 MPa per km, CO₂’s critical pressure is reached at about…","À 10 MPa par km, la pression critique du CO₂ est atteinte vers…"),o:_(["740 m","74 m","7.4 km","2 km"],["740 m","74 m","7,4 km","2 km"]),a:0,w:_("7.38 MPa.","7,38 MPa.")},
 {q:_("Retention after 1,000 years at 0.01 % leakage a year?","Rétention après 1 000 ans avec 0,01 % de fuite par an ?"),o:_(["About 90 %","About 99.99 %","About 37 %","About 10 %"],["Environ 90 %","Environ 99,99 %","Environ 37 %","Environ 10 %"]),a:0,w:_("e^(−0.1).","e^(−0,1).")},
 {q:_("BECCS capturing 1.0 Mt with 0.15 Mt chain emissions removes net…","Un BECCS captant 1,0 Mt avec 0,15 Mt d’émissions de filière absorbe net…"),o:_(["0.85 Mt","1.15 Mt","0.15 Mt","1.0 Mt"],["0,85 Mt","1,15 Mt","0,15 Mt","1,0 Mt"]),a:0,w:_("Captured minus chain.","Capté moins filière.")},
 {q:_("5,000 t of biochar, 80 % carbon, 75 % stable: durable removal?","5 000 t de biochar, 80 % de carbone, 75 % stable : absorption durable ?"),o:_(["About 11,000 t CO₂","About 3,000 t CO₂","About 14,700 t CO₂","About 4,000 t CO₂"],["Environ 11 000 t de CO₂","Environ 3 000 t de CO₂","Environ 14 700 t de CO₂","Environ 4 000 t de CO₂"]),a:0,w:_("5,000 × 0.8 × 3.67 × 0.75.","5 000 × 0,8 × 3,67 × 0,75.")},
 {q:_("An airport emitting 120,000 t and buying 20,000 t of removals should report…","Un aéroport émettant 120 000 t et achetant 20 000 t d’absorptions doit publier…"),o:_(["120,000 t gross, removals apart","100,000 t net of removals","Zero emissions for the year","Only the 20,000 t removed"],["120 000 t brutes, absorptions à part","100 000 t nettes d’absorptions","Zéro émission pour l’année","Seulement les 20 000 t absorbées"]),a:0,w:_("No netting.","Pas de compensation.")},
 {q:_("Portfolio: 30,000 t at €150, 18,000 t at €250, 12,000 t at €500. Total?","Portefeuille : 30 000 t à 150 €, 18 000 t à 250 €, 12 000 t à 500 €. Total ?"),o:_(["€15 m","€9 m","€30 m","€6 m"],["15 M€","9 M€","30 M€","6 M€"]),a:0,w:_("4.5 + 4.5 + 6.","4,5 + 4,5 + 6.")}
);
})();
