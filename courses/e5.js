/* Climate & energy track, course 5: Carbon capture, storage and removal. Dec 2026.
   Level: introductory engineering school; hand calculations.
   Figures: Global CCS Institute, Global Status of CCS 2026: 113 commercial CCS facilities operating, 68 Mtpa capture capacity, 56 Mtpa under construction. Global CO2 emissions ~42 Gt/yr (IGCC).
   Typical teaching values: amine capture 2.5–4 GJ heat per t CO2; CO2 critical point 31.1 °C, 73.8 bar; dense-phase CO2 density ~600–800 kg/m3; DAC energy illustrative 2 MWh/t.
   Case: Ondra Engineering studies capture at the cluster’s cement plant and a removal purchase for the airport. */
(function(){
const _=(en,fr)=>({en,fr});
const AMARA={name:_("Dr Amara Okafor","Dr Amara Okafor"),role:_("Principal engineer","Ingénieure principale"),c:"#2E7D8A"};
const YUKI={name:_("Yuki Tanaka","Yuki Tanaka"),role:_("Process engineer","Ingénieure procédés"),c:"#A8576A"};
const INGRID={name:_("Ingrid Solberg","Ingrid Solberg"),role:_("Storage geologist","Géologue du stockage"),c:"#5B7A3A"};
const FARAH={name:_("Farah Siddiqui","Farah Siddiqui"),role:_("Client, head of sustainability at a cement group","Cliente, directrice développement durable d’un cimentier"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"e5m1",t:_("Capturing CO₂","Capter le CO₂"),
lessons:[
{id:"e5m1l1",min:13,t:_("Capture routes and their energy cost","Les voies de captage et leur coût énergétique"),
 goals:_(["Compare post-, pre- and oxy-combustion capture","Compute captured tonnes","Estimate the energy penalty"],["Comparer postcombustion, précombustion et oxycombustion","Calculer les tonnes captées","Estimer la pénalité énergétique"]),
 steps:[
 {k:"vis",v:"deck",h:_("The CO₂ that biomass cannot remove","Le CO₂ que la biomasse ne supprime pas"),
  intro:_("The cluster’s cement plant emits about 810,000 t of CO₂ a year: 510,000 t from limestone and 300,000 t from fuel. Even with lower-clinker cement and alternative fuels, a large share remains. Farah asks whether capture and storage is realistic, and what it would cost in energy.","La cimenterie du pôle émet environ 810 000 t de CO₂ par an : 510 000 t issues du calcaire et 300 000 t du combustible. Même avec un ciment bas clinker et des combustibles alternatifs, une large part demeure. Farah demande si le captage et le stockage sont réalistes, et ce qu’ils coûteraient en énergie."),
  slides:[
  {l:"icons",h:_("Three capture routes","Trois voies de captage"),items:[
   {ic:"factory",h:_("Post-combustion","Postcombustion"),p:_("A solvent such as an amine absorbs CO₂ from flue gas; heat releases it. Can retrofit existing plants.","Un solvant comme une amine absorbe le CO₂ des fumées ; la chaleur le libère. Adaptable aux usines existantes.")},
   {ic:"recycle",h:_("Pre-combustion","Précombustion"),p:_("Fuel is turned into hydrogen and CO₂ before burning; CO₂ is separated at high pressure.","Le combustible est transformé en hydrogène et CO₂ avant combustion ; le CO₂ est séparé sous pression.")},
   {ic:"leaf",h:_("Oxy-fuel","Oxycombustion"),p:_("Burning in pure oxygen gives flue gas of mostly CO₂ and water; needs an oxygen plant.","Brûler dans l’oxygène pur donne des fumées surtout faites de CO₂ et d’eau ; exige une unité d’oxygène.")}]},
  {l:"flow",h:_("An amine capture unit","Une unité de captage aux amines"),steps:[
   {h:_("Absorber","Absorbeur"),p:_("Cooled flue gas meets the solvent; CO₂ binds to it.","Les fumées refroidies rencontrent le solvant ; le CO₂ s’y fixe.")},
   {h:_("Stripper","Régénérateur"),p:_("Steam heats the rich solvent to about 120 °C; pure CO₂ is released.","La vapeur chauffe le solvant chargé vers 120 °C ; le CO₂ pur se libère.")},
   {h:_("Compression","Compression"),p:_("CO₂ is dried and compressed to a dense phase for transport.","Le CO₂ est séché et comprimé en phase dense pour le transport.")},
   {h:_("Lean solvent returns","Retour du solvant"),p:_("The regenerated solvent goes back to the absorber.","Le solvant régénéré retourne à l’absorbeur.")}]}]},
 {k:"num",q:_("The plant emits 810,000 t of CO₂ a year and the capture unit treats all flue gas at a 90% capture rate. How many tonnes are captured each year?","L’usine émet 810 000 t de CO₂ par an et l’unité traite toutes les fumées avec un taux de captage de 90 %. Combien de tonnes sont captées chaque année ?"),a:729000,tol:100,unit:"t",
  w:_("810,000 × 0.90 = 729,000 t captured; 81,000 t still reach the air.","810 000 × 0,90 = 729 000 t captées ; 81 000 t partent encore dans l’air.")},
 {k:"num",q:_("Regenerating the solvent needs 3 GJ of heat per tonne of CO₂. How much heat is that a year for 729,000 t, in GWh? (1 GWh = 3,600 GJ. Nearest whole number.)","Régénérer le solvant demande 3 GJ de chaleur par tonne de CO₂. Quelle chaleur par an pour 729 000 t, en GWh ? (1 GWh = 3 600 GJ. Arrondi à l’unité.)"),a:608,tol:2,unit:"GWh",
  w:_("729,000 × 3 = 2,187,000 GJ ÷ 3,600 = 607.5 ≈ 608 GWh of heat a year. If that heat comes from burning gas, it creates new emissions to capture.","729 000 × 3 = 2 187 000 GJ ÷ 3 600 = 607,5 ≈ 608 GWh de chaleur par an. Si cette chaleur vient du gaz, elle crée de nouvelles émissions à capter.")},
 {k:"mcq",q:_("Why is capture usually easier at a cement kiln than at a gas power plant, per tonne of CO₂?","Pourquoi le captage est-il en général plus facile, par tonne, sur un four à ciment que sur une centrale au gaz ?"),
  o:_(["Kiln flue gas is far richer in CO₂","Cement plants need no heat for capture","Gas plants emit no CO₂ at all","Cement CO₂ is already liquid"],["Les fumées du four sont bien plus riches en CO₂","Les cimenteries n’ont pas besoin de chaleur","Les centrales au gaz n’émettent pas de CO₂","Le CO₂ du ciment est déjà liquide"]),a:0,
  w:_("Kiln gas holds roughly 20–30% CO₂ against about 4% for a gas turbine. Higher concentration means less energy per tonne separated.","Les fumées de four contiennent environ 20 à 30 % de CO₂, contre environ 4 % pour une turbine à gaz. Plus c’est concentré, moins il faut d’énergie par tonne séparée.")}
 ]},
{id:"e5m1l2",min:12,t:_("Transport and storage underground","Transport et stockage souterrain"),
 goals:_(["Explain dense-phase CO₂","Name the trapping mechanisms","Compute the yearly storage volume"],["Expliquer le CO₂ en phase dense","Nommer les mécanismes de piégeage","Calculer le volume stocké chaque année"]),
 steps:[
 {k:"vis",v:"deck",h:_("Where does the CO₂ go?","Où va le CO₂ ?"),
  slides:[
  {l:"dialog",scene:_("Storage meeting","Réunion stockage"),lines:[
   say(FARAH,"People worry the CO₂ will leak back out. How do we know it stays down?","Les gens craignent que le CO₂ ressorte. Comment savoir qu’il reste en profondeur ?"),
   say(INGRID,"We inject it more than 800 metres down, under a sealing caprock. Over time more of it gets trapped in pore spaces, dissolves in brine and slowly turns into minerals.","On l’injecte à plus de 800 mètres, sous une roche couverture étanche. Avec le temps, une part croissante est piégée dans les pores, se dissout dans la saumure et se minéralise lentement."),
   you("And we monitor it: seismic surveys, pressure gauges and wells, with a plan if anything moves outside the expected zone.","Et on le surveille : sismique, capteurs de pression et puits, avec un plan si quelque chose sort de la zone prévue.")]},
  {l:"flow",h:_("Trapping mechanisms, growing more secure over time","Mécanismes de piégeage, de plus en plus sûrs avec le temps"),steps:[
   {h:_("Structural","Structurel"),p:_("Caprock above stops the buoyant CO₂ rising.","La roche couverture empêche le CO₂ de remonter.")},
   {h:_("Residual","Résiduel"),p:_("Droplets get stuck in pore spaces.","Des gouttelettes restent coincées dans les pores.")},
   {h:_("Solubility","Dissolution"),p:_("CO₂ dissolves into the salty water.","Le CO₂ se dissout dans l’eau salée.")},
   {h:_("Mineral","Minéralisation"),p:_("Over centuries it reacts to form carbonate rock.","En quelques siècles, il réagit pour former des carbonates.")}]},
  {l:"big",kick:_("Dense phase","Phase dense"),big:_("Above 31.1 °C and 73.8 bar, CO₂ becomes supercritical: as dense as a liquid, flowing like a gas. Pipelines and wells keep it dense, around 600–800 kg/m³.","Au-delà de 31,1 °C et 73,8 bar, le CO₂ devient supercritique : dense comme un liquide, fluide comme un gaz. Pipelines et puits le maintiennent dense, vers 600 à 800 kg/m³."),sub:_("Norway’s Sleipner field has stored around a million tonnes a year in a saline aquifer since 1996.","Le champ norvégien de Sleipner stocke environ un million de tonnes par an dans un aquifère salin depuis 1996.")}]},
 {k:"num",q:_("729,000 t of CO₂ is injected each year at a reservoir density of 700 kg/m³. What volume does it occupy each year, in thousands of m³? (Nearest whole number.)","729 000 t de CO₂ sont injectées chaque année à une densité de 700 kg/m³ dans le réservoir. Quel volume occupent-elles chaque année, en milliers de m³ ? (Arrondi à l’unité.)"),a:1041,tol:3,unit:_("thousand m³","milliers de m³"),
  w:_("7.29×10⁸ kg ÷ 700 = 1.041×10⁶ m³, about 1,041 thousand m³ of pore space a year.","7,29×10⁸ kg ÷ 700 = 1,041×10⁶ m³, soit environ 1 041 milliers de m³ de pores par an.")},
 {k:"order",q:_("Order the trapping mechanisms from first to act to most permanent.","Ordonnez les mécanismes de piégeage du premier à agir au plus permanent."),
  items:_(["Structural trapping under the caprock","Residual trapping in pore spaces","Solubility trapping in brine","Mineral trapping as carbonate rock"],["Piégeage structurel sous la roche couverture","Piégeage résiduel dans les pores","Piégeage par dissolution dans la saumure","Piégeage minéral sous forme de carbonates"]),
  w:_("Security increases with time; the first decades rely most on the caprock and monitoring.","La sécurité augmente avec le temps ; les premières décennies reposent surtout sur la couverture et la surveillance.")},
 {k:"multi",q:_("Which belong in a storage site monitoring plan?","Qu’est-ce qui doit figurer dans le plan de surveillance d’un site de stockage ?"),
  o:_(["Repeat seismic surveys of the plume","Pressure monitoring in wells","A plan for corrective action","Annual press releases only"],["Des campagnes sismiques répétées du panache","La surveillance de la pression dans les puits","Un plan d’actions correctives","Seulement des communiqués annuels"]),a:[0,1,2],
  w:_("Regulators typically require monitoring during injection and for years after closure.","Les régulateurs exigent en général une surveillance pendant l’injection et des années après la fermeture.")}
 ]}
],
quiz:[
 {q:_("Post-combustion capture typically uses…","Le captage en postcombustion utilise en général…"),o:_(["An amine solvent","Pure oxygen burning","Hydrogen reforming","Seawater spraying"],["Un solvant aux amines","La combustion à l’oxygène pur","Le reformage en hydrogène","Une pulvérisation d’eau de mer"]),a:0,w:_("Absorb, then strip.","Absorber puis régénérer.")},
 {q:_("90% capture on 810,000 t captures…","90 % de captage sur 810 000 t captent…"),o:_(["729,000 t","81,000 t","810,000 t","72,900 t"],["729 000 t","81 000 t","810 000 t","72 900 t"]),a:0,w:_("810,000 × 0.9.","810 000 × 0,9.")},
 {q:_("Supercritical CO₂ exists above…","Le CO₂ supercritique existe au-delà de…"),o:_(["31.1 °C and 73.8 bar","0 °C and 1 bar","100 °C and 1 bar","−78 °C and 5 bar"],["31,1 °C et 73,8 bar","0 °C et 1 bar","100 °C et 1 bar","−78 °C et 5 bar"]),a:0,w:_("Critical point.","Point critique.")},
 {q:_("The most permanent trapping mechanism is…","Le mécanisme de piégeage le plus permanent est…"),o:_(["Mineral trapping","Structural trapping","Residual trapping","Pipeline storage"],["Le piégeage minéral","Le piégeage structurel","Le piégeage résiduel","Le stockage en pipeline"]),a:0,w:_("Carbonate rock.","Carbonates.")}
]};

M[1]={id:"e5m2",t:_("Carbon dioxide removal","L’élimination du dioxyde de carbone"),
lessons:[
{id:"e5m2l1",min:13,t:_("Capture is not removal","Capter n’est pas éliminer"),
 goals:_(["Tell emission reduction from removal","Compare removal methods by durability","Know where CDR fits in net zero"],["Distinguer réduction des émissions et élimination","Comparer les méthodes par durabilité","Situer l’élimination dans le net zéro"]),
 steps:[
 {k:"vis",v:"deck",h:_("The airport wants to be “net zero”","L’aéroport veut être « net zéro »"),
  slides:[
  {l:"compare",neutral:true,h:_("Two different things","Deux choses différentes"),
   left:{h:_("CCS on fossil or process CO₂","CCS sur du CO₂ fossile ou de procédé"),items:_(["Stops new CO₂ reaching the air","Reduces emissions, never below zero","Example: cement plant capture"],["Empêche du nouveau CO₂ d’atteindre l’air","Réduit les émissions, jamais en dessous de zéro","Exemple : captage en cimenterie"])},
   right:{h:_("Carbon dioxide removal (CDR)","Élimination du CO₂ (EDC)"),items:_(["Takes CO₂ already in the air and stores it","Can make net emissions negative","Needs atmospheric or biogenic CO₂ plus durable storage"],["Retire du CO₂ déjà dans l’air et le stocke","Peut rendre les émissions nettes négatives","Exige du CO₂ atmosphérique ou biogénique et un stockage durable"])}},
  {l:"icons",h:_("Removal methods and how long they last","Méthodes d’élimination et leur durabilité"),items:[
   {ic:"leaf",h:_("Forests and soils","Forêts et sols"),p:_("Cheap and with co-benefits, but reversible: fire, drought, land-use change.","Peu coûteux, avec des co-bénéfices, mais réversibles : feux, sécheresse, changement d’usage.")},
   {ic:"recycle",h:_("Biochar","Biochar"),p:_("Biomass heated without oxygen; stable carbon for centuries in soils.","Biomasse chauffée sans oxygène ; carbone stable pendant des siècles dans les sols.")},
   {ic:"globe",h:_("Enhanced weathering","Altération forcée"),p:_("Crushed rock spread on fields reacts with CO₂; hard to measure.","Roche broyée épandue sur les champs, qui réagit avec le CO₂ ; difficile à mesurer.")},
   {ic:"factory",h:_("BECCS and DACCS","BECCS et DACCS"),p:_("Biomass energy or direct air capture with geological storage: thousands of years, but costly and energy-hungry.","Bioénergie ou captage direct dans l’air avec stockage géologique : des millénaires, mais coûteux et énergivores.")}]},
  {l:"bars",h:_("Scale check: CCS today against global CO₂ emissions","Ordre de grandeur : le CCS actuel face aux émissions mondiales"),rows:[{lab:_("Operating CCS capture capacity, 2026","Capacité de captage CCS en service, 2026"),v:68,val:_("68 Mt/yr","68 Mt/an")},{lab:_("Under construction","En construction"),v:56,val:_("56 Mt/yr","56 Mt/an")},{lab:_("Global CO₂ emissions","Émissions mondiales de CO₂"),v:42000,val:_("≈ 42,000 Mt/yr","≈ 42 000 Mt/an")}],note:_("Source: Global CCS Institute 2026 (113 operating facilities); emissions from the IGCC 2025 update.","Source : Global CCS Institute 2026 (113 installations en service) ; émissions selon la mise à jour IGCC 2025.")}]},
 {k:"num",q:_("Operating CCS capacity is 68 Mt a year against about 42,000 Mt of CO₂ emitted. What share is that, in percent? (Two decimals.)","La capacité CCS en service est de 68 Mt par an, pour environ 42 000 Mt de CO₂ émises. Quelle part cela représente-t-il, en pourcentage ? (Deux décimales.)"),a:0.16,tol:0.005,unit:"%",
  w:_("68 / 42,000 = 0.0016, so 0.16%. Capture matters for hard-to-abate sectors, but it cannot replace cutting emissions.","68 / 42 000 = 0,0016, soit 0,16 %. Le captage compte pour les secteurs difficiles, mais il ne remplace pas la baisse des émissions.")},
 {k:"sort",q:_("Emission reduction or carbon dioxide removal?","Réduction des émissions ou élimination du CO₂ ?"),cats:_(["Reduction","Removal"],["Réduction","Élimination"]),
  items:[[_("Capturing CO₂ from a cement kiln and storing it","Capter le CO₂ d’un four à ciment et le stocker"),0],[_("Direct air capture with geological storage","Captage direct dans l’air avec stockage géologique"),1],[_("Switching a boiler from coal to biomass","Passer une chaudière du charbon à la biomasse"),0],[_("Biochar buried in agricultural soil","Du biochar enfoui dans un sol agricole"),1]],
  w:_("Only taking CO₂ that is already in the air, or captured from biomass that took it from the air, and storing it durably counts as removal.","Seul le fait de retirer du CO₂ déjà présent dans l’air, ou capté sur une biomasse qui l’a pris dans l’air, et de le stocker durablement compte comme élimination.")},
 {k:"mcq",q:_("What role does removal play in credible net-zero plans?","Quel rôle l’élimination joue-t-elle dans un plan net zéro crédible ?"),
  o:_(["Balancing residual emissions after deep cuts","Replacing emission cuts in all sectors","Offsetting growth in fossil fuel use","Nothing, removal is not a real thing"],["Compenser les émissions résiduelles après de fortes baisses","Remplacer les baisses d’émissions partout","Compenser la hausse des combustibles fossiles","Rien, l’élimination n’existe pas vraiment"]),a:0,
  w:_("Standards such as the SBTi Corporate Net-Zero Standard require deep reductions first, with removals for what truly cannot be eliminated.","Des référentiels comme le Corporate Net-Zero Standard de la SBTi exigent d’abord de fortes réductions, avec des éliminations pour ce qui ne peut vraiment pas l’être.")}
 ]},
{id:"e5m2l2",min:13,t:_("Direct air capture: the net removal test","Captage direct dans l’air : le test de l’élimination nette"),
 goals:_(["Compute net removal after energy emissions","See why DAC needs clean energy","Judge durability and MRV"],["Calculer l’élimination nette après émissions énergétiques","Comprendre pourquoi le DAC exige une énergie propre","Juger durabilité et MRV"]),
 steps:[
 {k:"vis",v:"deck",h:_("Pulling 0.04% out of the air","Extraire 0,04 % de l’air"),
  slides:[
  {l:"big",kick:_("Why DAC is energy-hungry","Pourquoi le DAC consomme tant d’énergie"),big:_("Air holds only about 0.04% CO₂, against 20–30% in kiln flue gas. Moving huge volumes of air and releasing the CO₂ from a sorbent takes megawatt-hours of energy per tonne.","L’air ne contient qu’environ 0,04 % de CO₂, contre 20 à 30 % dans les fumées d’un four. Brasser d’énormes volumes d’air et libérer le CO₂ d’un sorbant demande des mégawattheures d’énergie par tonne."),sub:_("This course uses an illustrative 2 MWh per tonne for calculations; real figures vary by technology.","Ce cours utilise une valeur indicative de 2 MWh par tonne pour les calculs ; les valeurs réelles varient selon les technologies.")},
  {l:"sim",h:_("Net removal of a DAC plant","Élimination nette d’une usine de DAC"),intro:_("Net removal = CO₂ captured − CO₂ from the energy used (and other life-cycle emissions, ignored here).","Élimination nette = CO₂ capté − CO₂ de l’énergie utilisée (autres émissions du cycle de vie ignorées ici)."),
   inputs:[{k:"t",lab:_("CO₂ captured a year","CO₂ capté par an"),min:1000,max:50000,step:1000,v:10000,unit:"t"},{k:"e",lab:_("Energy per tonne","Énergie par tonne"),min:1,max:4,step:0.1,v:2,unit:"MWh"},{k:"g",lab:_("Energy carbon intensity","Intensité carbone de l’énergie"),min:0,max:0.8,step:0.02,v:0.4,unit:"t/MWh"}],
   outs:[{lab:_("Net removal","Élimination nette"),f:"t-t*e*g",d:0,unit:"t"},{lab:_("Removal efficiency","Efficacité d’élimination"),f:"100*(1-e*g)",d:0,unit:"%",max:100}]}]},
 {k:"num",q:_("A DAC plant captures 10,000 t of CO₂ a year using 2 MWh per tonne from a grid at 0.40 t CO₂/MWh. What is the net removal, in tonnes?","Une usine de DAC capte 10 000 t de CO₂ par an avec 2 MWh par tonne d’un réseau à 0,40 t de CO₂/MWh. Quelle est l’élimination nette, en tonnes ?"),a:2000,tol:5,unit:"t",
  w:_("Energy: 20,000 MWh × 0.40 = 8,000 t emitted. Net removal 10,000 − 8,000 = 2,000 t, only 20% of the headline.","Énergie : 20 000 MWh × 0,40 = 8 000 t émises. Élimination nette 10 000 − 8 000 = 2 000 t, seulement 20 % du chiffre affiché.")},
 {k:"num",q:_("Same plant powered by renewables and geothermal heat at 0.02 t CO₂/MWh. What is the net removal now, in tonnes?","Même usine alimentée par du renouvelable et de la géothermie à 0,02 t de CO₂/MWh. Quelle est maintenant l’élimination nette, en tonnes ?"),a:9600,tol:5,unit:"t",
  w:_("20,000 × 0.02 = 400 t; 10,000 − 400 = 9,600 t net. DAC only makes sense with very clean energy.","20 000 × 0,02 = 400 t ; 10 000 − 400 = 9 600 t nettes. Le DAC n’a de sens qu’avec une énergie très propre.")},
 {k:"multi",q:_("What should the airport check before buying removal credits?","Que doit vérifier l’aéroport avant d’acheter des crédits d’élimination ?"),
  o:_(["Durability of storage and who bears reversal risk","Net removal after life-cycle emissions","Independent measurement, reporting and verification","How many photos the project has published"],["La durabilité du stockage et qui porte le risque de réversion","L’élimination nette après émissions du cycle de vie","Une mesure, déclaration et vérification indépendantes","Le nombre de photos publiées par le projet"]),a:[0,1,2],
  w:_("A tonne of removal must be real, net, durable and verified, or it is not a tonne.","Une tonne éliminée doit être réelle, nette, durable et vérifiée, sinon ce n’est pas une tonne.")}
 ]}
],
quiz:[
 {q:_("CCS on a cement plant is…","Le CCS sur une cimenterie est…"),o:_(["Emission reduction","Carbon removal","Net negative","An offset"],["Une réduction des émissions","Une élimination du carbone","Négatif net","Une compensation"]),a:0,w:_("Stops new CO₂.","Empêche du nouveau CO₂.")},
 {q:_("Operating CCS covers about what share of global CO₂?","Le CCS en service couvre environ quelle part du CO₂ mondial ?"),o:_(["0.16%","16%","1.6%","60%"],["0,16 %","16 %","1,6 %","60 %"]),a:0,w:_("68 / 42,000.","68 / 42 000.")},
 {q:_("The least durable removal method is usually…","La méthode d’élimination la moins durable est en général…"),o:_(["Forests and soils","Direct air capture with storage","BECCS","Mineral trapping"],["Forêts et sols","Captage direct avec stockage","BECCS","Piégeage minéral"]),a:0,w:_("Fire and land-use risk.","Risque de feu et d’usage des sols.")},
 {q:_("DAC on a 0.40 t/MWh grid at 2 MWh/t removes net…","Un DAC sur un réseau à 0,40 t/MWh à 2 MWh/t élimine net…"),o:_(["20% of what it captures","100% of what it captures","80% of what it captures","Nothing at all"],["20 % de ce qu’il capte","100 % de ce qu’il capte","80 % de ce qu’il capte","Rien du tout"]),a:0,w:_("1 − 2 × 0.4.","1 − 2 × 0,4.")}
]};

M[2]={id:"e5m3",t:_("Decisions and claims","Décisions et allégations"),
lessons:[
{id:"e5m3l1",min:12,t:_("When capture makes sense","Quand le captage a du sens"),
 goals:_(["Rank sectors for CCS","Spot misuse of capture","Link to the earlier courses"],["Hiérarchiser les secteurs pour le CCS","Repérer les mauvais usages du captage","Relier aux cours précédents"]),
 steps:[
 {k:"vis",v:"deck",h:_("Prevent first, capture what remains","Éviter d’abord, capter le reste"),
  slides:[
  {l:"dialog",scene:_("Strategy workshop","Atelier stratégique"),lines:[
   say(FARAH,"An oil company says capture lets it keep expanding production. Is that what we are doing too?","Une pétrolière dit que le captage lui permet d’augmenter sa production. C’est ce qu’on fait aussi ?"),
   say(AMARA,"No. Your limestone CO₂ has no alternative. Theirs comes from fuel that renewables can replace, and most of their emissions happen when customers burn the oil.","Non. Le CO₂ de votre calcaire n’a pas d’alternative. Le leur vient d’un combustible que les renouvelables peuvent remplacer, et l’essentiel de leurs émissions survient quand les clients brûlent le pétrole."),
   you("So capture belongs where emissions are unavoidable: cement process CO₂, some chemicals, waste incineration. Not as a reason to burn more.","Donc le captage a sa place là où les émissions sont inévitables : CO₂ de procédé du ciment, certaines chimies, l’incinération des déchets. Pas comme prétexte pour brûler davantage.")]},
  {l:"compare",neutral:true,h:_("Where CCS fits","Où le CCS a sa place"),
   left:{h:_("Strong case","Cas solide"),items:_(["Cement and lime process CO₂","Waste-to-energy plants","Hydrogen or ammonia made from gas, as a bridge"],["CO₂ de procédé du ciment et de la chaux","Usines d’incinération avec valorisation","Hydrogène ou ammoniac issus du gaz, en transition"])},
   right:{h:_("Weak case","Cas faible"),items:_(["New coal power where renewables are cheaper","Enhanced oil recovery used to raise output","Promises of future capture to delay cuts today"],["Nouvelles centrales à charbon là où le renouvelable est moins cher","Récupération assistée de pétrole pour accroître la production","Promesses de captage futur pour retarder les baisses"])}}]},
 {k:"sort",q:_("Strong or weak case for carbon capture?","Cas solide ou faible pour le captage ?"),cats:_(["Strong","Weak"],["Solide","Faible"]),
  items:[[_("Process CO₂ at a lime kiln","CO₂ de procédé d’un four à chaux"),0],[_("A new coal plant where solar is cheaper","Une nouvelle centrale à charbon là où le solaire est moins cher"),1],[_("A waste incinerator serving a city","Un incinérateur de déchets desservant une ville"),0],[_("Promising capture “by 2045” to avoid cuts now","Promettre un captage « d’ici 2045 » pour éviter de réduire maintenant"),1]],
  w:_("Capture is expensive and energy-hungry; spend it where nothing else works.","Le captage est cher et énergivore ; il faut le réserver aux cas où rien d’autre ne marche.")},
 {k:"mcq",q:_("After lower-clinker cement and alternative fuels, the plant emits 600,000 t a year. With 90% capture, what remains?","Après ciment bas clinker et combustibles alternatifs, l’usine émet 600 000 t par an. Avec 90 % de captage, que reste-t-il ?"),
  o:_(["60,000 t, to cut further or balance with removals","Zero, so the cement is carbon neutral","540,000 t, since capture barely works","600,000 t, capture only moves the problem"],["60 000 t, à réduire encore ou compenser par des éliminations","Zéro, le ciment est donc neutre en carbone","540 000 t, le captage marchant à peine","600 000 t, le captage déplace le problème"]),a:0,
  w:_("600,000 × 0.10 = 60,000 t residual. Honest claims state it, plus the energy used for capture.","600 000 × 0,10 = 60 000 t résiduelles. Une allégation honnête l’indique, ainsi que l’énergie du captage.")}
 ]},
{id:"e5m3l2",min:12,t:_("Capstone: the cluster’s carbon balance","Projet final : le bilan carbone du pôle"),
 goals:_(["Combine reduction, capture and removal","Write honest claims","Close the track with a full picture"],["Combiner réduction, captage et élimination","Rédiger des allégations honnêtes","Clore le parcours avec une vue d’ensemble"]),
 steps:[
 {k:"vis",v:"deck",h:_("Putting the five courses together","Assembler les cinq cours"),
  slides:[
  {l:"flow",h:_("From physics to plan","De la physique au plan"),steps:[
   {h:_("Budget","Budget"),p:_("Warming tracks cumulative CO₂; the remaining budget is small.","Le réchauffement suit le CO₂ cumulé ; le budget restant est faible.")},
   {h:_("Clean power","Électricité propre"),p:_("Solar, wind and hydro, now most new capacity worldwide.","Solaire, éolien et hydraulique, désormais l’essentiel des nouvelles capacités.")},
   {h:_("Flexibility","Flexibilité"),p:_("Grids, storage and demand shift keep supply and demand matched.","Réseaux, stockage et flexibilité de la demande maintiennent l’équilibre.")},
   {h:_("Industry","Industrie"),p:_("Materials, efficiency, electrified heat, hydrogen where it fits.","Matériaux, efficacité, chaleur électrifiée, hydrogène là où il a sa place.")},
   {h:_("Capture and removal","Captage et élimination"),p:_("For unavoidable and residual emissions, measured honestly.","Pour les émissions inévitables et résiduelles, mesurées honnêtement.")}]}]},
 {k:"spot",q:_("Tap the claims that would not survive review.","Touchez les allégations qui ne résisteraient pas à une revue."),
  sents:_(["Our cement plant captures 90% of its CO₂ and stores it in a monitored saline aquifer.","With capture, our cement is carbon negative.","The airport bought 9,600 t of verified net DAC removals stored geologically.","Planting trees makes our flights permanently net zero."],["Notre cimenterie capte 90 % de son CO₂ et le stocke dans un aquifère salin surveillé.","Grâce au captage, notre ciment est à bilan carbone négatif.","L’aéroport a acheté 9 600 t d’éliminations nettes par DAC, vérifiées et stockées en géologie.","Planter des arbres rend nos vols définitivement neutres en carbone."]),a:[1,3],
  w:_("Capture on fossil or process CO₂ cannot go below zero, and tree planting is neither permanent nor guaranteed.","Le captage sur du CO₂ fossile ou de procédé ne peut passer sous zéro, et la plantation d’arbres n’est ni permanente ni garantie.")},
 {k:"fill",q:_("Complete the final briefing.","Complétez la note finale."),
  text:_("We cut emissions first, use {0} for unavoidable process CO₂, buy {1} only for residual emissions, check that removals are net, durable and {2}, and never present capture as making a product carbon {3}.","Nous réduisons d’abord, utilisons le {0} pour le CO₂ de procédé inévitable, n’achetons des {1} que pour les émissions résiduelles, vérifions que les éliminations sont nettes, durables et {2}, et ne présentons jamais le captage comme rendant un produit {3}."),
  bank:_(["capture and storage","removals","verified","negative","tree slogans","offsets for growth","secret","fashionable"],["captage-stockage","éliminations","vérifiées","négatif en carbone","slogans verts","compensations de croissance","secrètes","tendance"]),a:[0,1,2,3],
  w:_("That is the hierarchy the whole track has built: physics, power, flexibility, industry, then capture and removal.","C’est la hiérarchie que tout le parcours a construite : physique, électricité, flexibilité, industrie, puis captage et élimination.")}
 ]}
],
quiz:[
 {q:_("CCS makes the strongest sense for…","Le CCS a le plus de sens pour…"),o:_(["Cement process CO₂","New coal power plants","Raising oil output","Small city cars"],["Le CO₂ de procédé du ciment","Les nouvelles centrales à charbon","Accroître la production de pétrole","Les petites voitures urbaines"]),a:0,w:_("Unavoidable emissions.","Émissions inévitables.")},
 {q:_("600,000 t with 90% capture leaves…","600 000 t avec 90 % de captage laissent…"),o:_(["60,000 t","0 t","540,000 t","6,000 t"],["60 000 t","0 t","540 000 t","6 000 t"]),a:0,w:_("10% residual.","10 % résiduel.")},
 {q:_("Can CCS on cement make it carbon negative?","Le CCS sur du ciment peut-il le rendre négatif en carbone ?"),o:_(["No, it only reduces emissions","Yes, always at 90% capture","Yes, if trees are planted","Only in the EU"],["Non, il ne fait que réduire","Oui, toujours à 90 %","Oui, si l’on plante des arbres","Seulement dans l’UE"]),a:0,w:_("Not removal.","Pas une élimination.")},
 {q:_("A credible removal tonne must be…","Une tonne éliminée crédible doit être…"),o:_(["Net, durable and verified","Cheap above everything else","Planted during this year","Declared by the seller"],["Nette, durable et vérifiée","Surtout bon marché","Plantée cette année","Autodéclarée"]),a:0,w:_("MRV.","MRV.")}
]};

const EX=[
{q:_("Which capture route can be retrofitted to an existing plant’s flue gas?","Quelle voie de captage peut s’adapter aux fumées d’une usine existante ?"),o:_(["Post-combustion amine capture","Pre-combustion reforming","Oxy-fuel firing","Direct air capture"],["Le captage postcombustion aux amines","Le reformage en précombustion","L’oxycombustion","Le captage direct dans l’air"]),a:0,w:_("Absorber and stripper.","Absorbeur et régénérateur.")},
{q:_("810,000 t at 90% capture leaves how much in the air?","810 000 t avec 90 % de captage laissent combien dans l’air ?"),o:_(["81,000 t","729,000 t","8,100 t","0 t"],["81 000 t","729 000 t","8 100 t","0 t"]),a:0,w:_("10% residual.","10 % résiduel.")},
{q:_("729,000 t at 3 GJ/t needs about how much heat a year?","729 000 t à 3 GJ/t demandent environ combien de chaleur par an ?"),o:_(["608 GWh","61 GWh","6,080 GWh","2,187 GWh"],["608 GWh","61 GWh","6 080 GWh","2 187 GWh"]),a:0,w:_("2.187 PJ ÷ 3,600.","2,187 PJ ÷ 3 600.")},
{q:_("Why is capture cheaper per tonne at a cement kiln than at a gas turbine?","Pourquoi le captage coûte-t-il moins par tonne sur un four à ciment que sur une turbine à gaz ?"),o:_(["Higher CO₂ concentration in the flue gas","Cement capture needs no compression at all","Gas turbines emit almost pure CO₂","Kiln gas is already stored underground"],["Une concentration en CO₂ plus élevée","Le ciment n’exige pas de compression","Les turbines émettent du CO₂ pur","Les fumées du four sont déjà stockées"]),a:0,w:_("20–30% vs ~4%.","20–30 % contre ~4 %.")},
{q:_("Above which conditions does CO₂ become supercritical?","Au-delà de quelles conditions le CO₂ devient-il supercritique ?"),o:_(["31.1 °C and 73.8 bar","0 °C and 1 bar","100 °C and 1 bar","−78 °C and 1 bar"],["31,1 °C et 73,8 bar","0 °C et 1 bar","100 °C et 1 bar","−78 °C et 1 bar"]),a:0,w:_("Critical point.","Point critique.")},
{q:_("Which are CO₂ trapping mechanisms underground?","Quels sont les mécanismes de piégeage du CO₂ en sous-sol ?"),o:_(["Structural","Residual","Solubility","Evaporation"],["Structurel","Résiduel","Dissolution","Évaporation"]),a:[0,1,2],w:_("Plus mineral.","Plus minéral.")},
{q:_("729,000 t at 700 kg/m³ occupies about…","729 000 t à 700 kg/m³ occupent environ…"),o:_(["1.04 million m³","104,000 m³","10.4 million m³","729 m³"],["1,04 million de m³","104 000 m³","10,4 millions de m³","729 m³"]),a:0,w:_("Mass ÷ density.","Masse ÷ densité.")},
{q:_("Which storage project has injected CO₂ into a saline aquifer since 1996?","Quel projet injecte du CO₂ dans un aquifère salin depuis 1996 ?"),o:_(["Sleipner, Norway","Noor Ouarzazate","Three Gorges","Hornsea"],["Sleipner, en Norvège","Noor Ouarzazate","Les Trois-Gorges","Hornsea"]),a:0,w:_("About 1 Mt a year.","Environ 1 Mt par an.")},
{q:_("How many commercial CCS facilities were operating in 2026, per the Global CCS Institute?","Combien d’installations commerciales de CCS étaient en service en 2026, selon le Global CCS Institute ?"),o:_(["113","13","1,130","50"],["113","13","1 130","50"]),a:0,w:_("68 Mtpa capacity.","68 Mt/an de capacité.")},
{q:_("68 Mt a year of CCS compared with 42,000 Mt of emissions is about…","68 Mt par an de CCS face à 42 000 Mt d’émissions, c’est environ…"),o:_(["0.16%","1.6%","16%","0.016%"],["0,16 %","1,6 %","16 %","0,016 %"]),a:0,w:_("68 ÷ 42,000.","68 ÷ 42 000.")},
{q:_("What is the difference between CCS on fossil CO₂ and carbon removal?","Quelle différence entre le CCS sur du CO₂ fossile et l’élimination du carbone ?"),o:_(["Removal takes CO₂ already in the air","CCS stores CO₂ for longer","Removal never uses geology","There is no difference"],["L’élimination retire du CO₂ déjà dans l’air","Le CCS stocke plus longtemps","L’élimination n’utilise jamais la géologie","Il n’y a aucune différence"]),a:0,w:_("Can go net negative.","Peut devenir négatif net.")},
{q:_("Which count as carbon dioxide removal?","Lesquels comptent comme élimination du CO₂ ?"),o:_(["Direct air capture with storage","Biochar in soils","BECCS","Coal-to-gas switching"],["Le captage direct dans l’air avec stockage","Le biochar dans les sols","Le BECCS","Le passage du charbon au gaz"]),a:[0,1,2],w:_("Switching only reduces.","Le changement ne fait que réduire.")},
{q:_("Which removal method is least durable?","Quelle méthode d’élimination est la moins durable ?"),o:_(["Forests and soils","Mineral trapping","DACCS","BECCS with geological storage"],["Forêts et sols","Piégeage minéral","DACCS","BECCS avec stockage géologique"]),a:0,w:_("Reversal risk.","Risque de réversion.")},
{q:_("What role should removals play in a net-zero plan?","Quel rôle les éliminations doivent-elles jouer dans un plan net zéro ?"),o:_(["Balance residual emissions after deep cuts","Replace all emission reductions","Offset new fossil growth","Only for marketing claims"],["Compenser les émissions résiduelles après de fortes baisses","Remplacer toutes les réductions d’émissions","Compenser une hausse des combustibles fossiles","Servir seulement aux allégations marketing"]),a:0,w:_("Reductions first.","Réductions d’abord.")},
{q:_("Why does direct air capture need so much energy?","Pourquoi le captage direct dans l’air consomme-t-il autant d’énergie ?"),o:_(["Air holds only about 0.04% CO₂","CO₂ in air is already liquid","Air contains no nitrogen","Sorbents work only at −100 °C"],["L’air ne contient qu’environ 0,04 % de CO₂","Le CO₂ de l’air est déjà liquide","L’air ne contient pas d’azote","Les sorbants ne marchent qu’à −100 °C"]),a:0,w:_("Very dilute.","Très dilué.")},
{q:_("10,000 t captured with 2 MWh/t at 0.40 t/MWh gives a net removal of…","10 000 t captées avec 2 MWh/t à 0,40 t/MWh donnent une élimination nette de…"),o:_(["2,000 t","10,000 t","8,000 t","4,000 t"],["2 000 t","10 000 t","8 000 t","4 000 t"]),a:0,w:_("10,000 − 8,000.","10 000 − 8 000.")},
{q:_("Same plant at 0.02 t/MWh gives a net removal of…","Même usine à 0,02 t/MWh : l’élimination nette est de…"),o:_(["9,600 t","2,000 t","10,000 t","400 t"],["9 600 t","2 000 t","10 000 t","400 t"]),a:0,w:_("10,000 − 400.","10 000 − 400.")},
{q:_("What must a credible removal credit show?","Que doit démontrer un crédit d’élimination crédible ?"),o:_(["Durable storage","Net removal after life-cycle emissions","Independent verification","A celebrity endorsement"],["Un stockage durable","Une élimination nette après cycle de vie","Une vérification indépendante","La caution d’une célébrité"]),a:[0,1,2],w:_("Real, net, durable, verified.","Réelle, nette, durable, vérifiée.")},
{q:_("Where does CCS have the strongest case?","Où le CCS est-il le plus justifié ?"),o:_(["Cement and lime process CO₂","New coal power plants","Raising oil production","Home heating boilers"],["Le CO₂ de procédé du ciment et de la chaux","Les nouvelles centrales à charbon","L’augmentation de la production de pétrole","Les chaudières domestiques"]),a:0,w:_("Unavoidable emissions.","Émissions inévitables.")},
{q:_("Which claim about a cement plant with 90% capture is accurate?","Quelle allégation sur une cimenterie avec 90 % de captage est exacte ?"),o:_(["It captures 90% and still emits the rest","Its cement is now carbon negative","Its cement is fully carbon neutral","Capture removes CO₂ from the air"],["Elle capte 90 % et émet encore le reste","Son ciment est désormais négatif","Son ciment est totalement neutre","Le captage retire du CO₂ de l’air"]),a:0,w:_("Reduction, not removal.","Réduction, pas élimination.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.e5={id:"e5",label:_("CLIMATE & ENERGY · COURSE 5","CLIMAT ET ÉNERGIE · COURS 5"),
 t:_("Carbon Capture, Storage and Removal","Captage, stockage et élimination du carbone"),
 d:_("Capture and removal by hand calculation: post-, pre- and oxy-combustion routes, captured tonnes and the energy penalty, dense-phase transport, geological trapping and storage volumes, monitoring, the scale of CCS today, the difference between reduction and removal, direct air capture and the net removal test, where capture belongs and how to make honest claims.","Captage et élimination par le calcul : voies postcombustion, précombustion et oxycombustion, tonnes captées et pénalité énergétique, transport en phase dense, piégeage géologique et volumes stockés, surveillance, échelle actuelle du CCS, différence entre réduction et élimination, captage direct dans l’air et test de l’élimination nette, où le captage a sa place et comment formuler des allégations honnêtes."),
 case:{icon:"🪨",name:"Ondra Engineering",h:_("Capture at the kiln, removals for the airport","Captage au four, éliminations pour l’aéroport"),p:_("You size a capture unit for the cement plant, check where the CO₂ will be stored, test a direct air capture offer against its energy use and write claims that survive review.","Vous dimensionnez une unité de captage pour la cimenterie, vérifiez où le CO₂ sera stocké, confrontez une offre de captage direct dans l’air à sa consommation d’énergie et rédigez des allégations qui résistent à la revue.")},
 certDisc:_("Ankaa Partners training certificate. Not an academic degree or a professional engineering qualification.","Certificat de formation Ankaa Partners. Ce n’est ni un diplôme universitaire ni une qualification professionnelle d’ingénieur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e5=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("e5");
})();
