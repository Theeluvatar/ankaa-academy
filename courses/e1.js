/* Climate & energy track, course 1: Climate science and scenarios. Dec 2026.
   Level: introductory engineering school. Hand calculations with worked examples.
   Figures: IGCC 2025 update (June 2026): human-induced warming 1.37 °C in 2025, 0.27 °C per decade; remaining budget 130 GtCO2 from start of 2026 for 50% chance of 1.5 °C; CO2 emissions about 42 GtCO2/yr.
   WMO: 2025 about 1.44 °C above 1850–1900 (observed). IPCC AR6 for ECS, TCRE and SSP warming.
   Case: Ondra Engineering, an international engineering consultancy based in Lisbon. */
(function(){
const _=(en,fr)=>({en,fr});
const AMARA={name:_("Dr Amara Okafor","Dr Amara Okafor"),role:_("Principal engineer","Ingénieure principale"),c:"#2E7D8A"};
const HENRIK={name:_("Henrik Dahl","Henrik Dahl"),role:_("Grid and storage lead","Responsable réseaux et stockage"),c:"#3F6FB5"};
const LUCIA={name:_("Lucía Varela","Lucía Varela"),role:_("Client, port authority planning director","Cliente, directrice de la planification d’une autorité portuaire"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const M=[];

M[0]={id:"e1m1",t:_("The physics of warming","La physique du réchauffement"),
lessons:[
{id:"e1m1l1",min:12,t:_("Earth’s energy balance and the greenhouse effect","Le bilan énergétique de la Terre et l’effet de serre"),
 goals:_(["Explain the energy balance with numbers","Compute an effective temperature","Explain why CO₂ traps heat"],["Expliquer le bilan énergétique avec des chiffres","Calculer une température effective","Expliquer pourquoi le CO₂ retient la chaleur"]),
 steps:[
 {k:"vis",v:"deck",h:_("Your first week at Ondra","Votre première semaine chez Ondra"),
  intro:_("Ondra Engineering designs energy and infrastructure projects on four continents. You have joined as a junior engineer. Your first file: a port authority wants a quay wall and substations that still work in 2080. Before any design value, you need to understand where the warming comes from and how large it will be.","Ondra Engineering conçoit des projets d’énergie et d’infrastructure sur quatre continents. Vous venez d’arriver comme ingénieur junior. Premier dossier : une autorité portuaire veut un quai et des postes électriques encore fonctionnels en 2080. Avant toute valeur de dimensionnement, il faut comprendre d’où vient le réchauffement et quelle sera son ampleur."),
  slides:[
  {l:"dialog",scene:_("Kick-off","Lancement"),lines:[
   say(LUCIA,"Our old design guide uses temperatures and sea levels from the 1990s. Is that still fine?","Notre ancien guide de conception utilise des températures et niveaux de mer des années 1990. Est-ce encore valable ?"),
   say(AMARA,"No. The climate those numbers describe no longer exists. We start from the physics, then the scenarios, then the design values.","Non. Le climat que décrivent ces chiffres n’existe plus. On part de la physique, puis des scénarios, puis des valeurs de dimensionnement."),
   you("So step one is the energy balance: what comes in from the Sun, what goes out, and what changed.","Donc première étape, le bilan énergétique : ce qui arrive du Soleil, ce qui repart, et ce qui a changé.")]},
  {l:"flow",h:_("The global energy balance, per square metre of Earth","Le bilan énergétique global, par mètre carré de Terre"),steps:[
   {h:_("Incoming sunlight","Rayonnement solaire entrant"),p:_("Solar constant S ≈ 1361 W/m², spread over a sphere: S/4 ≈ 340 W/m².","Constante solaire S ≈ 1361 W/m², répartie sur une sphère : S/4 ≈ 340 W/m².")},
   {h:_("Reflected","Réfléchi"),p:_("Albedo α ≈ 0.30, so about 100 W/m² goes straight back.","Albédo α ≈ 0,30 : environ 100 W/m² repartent directement.")},
   {h:_("Absorbed","Absorbé"),p:_("About 240 W/m² heats the surface and atmosphere.","Environ 240 W/m² chauffent la surface et l’atmosphère.")},
   {h:_("Emitted to space","Émis vers l’espace"),p:_("At equilibrium Earth radiates the same 240 W/m² as infrared.","À l’équilibre la Terre émet ces mêmes 240 W/m² en infrarouge.")}]},
  {l:"big",kick:_("Worked example","Exemple résolu"),big:_("Without an atmosphere, σT⁴ = 240 W/m² gives T = (240 / 5.67×10⁻⁸)^¼ ≈ 255 K, or −18 °C. The real average surface is about 15 °C. The 33 °C difference is the natural greenhouse effect.","Sans atmosphère, σT⁴ = 240 W/m² donne T = (240 / 5,67×10⁻⁸)^¼ ≈ 255 K, soit −18 °C. La surface réelle est en moyenne à 15 °C environ. Les 33 °C d’écart sont l’effet de serre naturel."),sub:_("σ is the Stefan–Boltzmann constant. Greenhouse gases absorb outgoing infrared and re-emit part of it downwards.","σ est la constante de Stefan-Boltzmann. Les gaz à effet de serre absorbent l’infrarouge sortant et en réémettent une partie vers le bas.")}]},
 {k:"num",q:_("Using S = 1361 W/m² and albedo 0.30, how much solar power is absorbed per square metre of Earth’s surface on average, in W/m²? (Absorbed = S/4 × (1 − α).)","Avec S = 1361 W/m² et un albédo de 0,30, quelle puissance solaire est absorbée en moyenne par mètre carré de surface terrestre, en W/m² ? (Absorbé = S/4 × (1 − α).)"),a:238.2,tol:1.5,unit:"W/m²",
  w:_("1361 / 4 = 340.25; × 0.70 = 238.2 W/m².","1361 / 4 = 340,25 ; × 0,70 = 238,2 W/m².")},
 {k:"mcq",q:_("Why do CO₂ and water vapour warm the surface while N₂ and O₂ do not?","Pourquoi le CO₂ et la vapeur d’eau réchauffent-ils la surface, et pas N₂ ni O₂ ?"),
  o:_(["Their molecules absorb and emit infrared radiation","They are far more abundant than nitrogen","They reflect incoming sunlight back to space","They release heat through chemical reactions"],["Leurs molécules absorbent et émettent l’infrarouge","Elles sont bien plus abondantes que l’azote","Elles réfléchissent la lumière solaire vers l’espace","Elles libèrent de la chaleur par réaction chimique"]),a:0,
  w:_("Molecules with three or more atoms, or with uneven charge, have vibration modes that interact with infrared. N₂ and O₂ are almost transparent to it.","Les molécules d’au moins trois atomes, ou à charge inégale, ont des modes de vibration qui interagissent avec l’infrarouge. N₂ et O₂ y sont presque transparents.")},
 {k:"sort",q:_("Does each change warm or cool the planet?","Chaque changement réchauffe-t-il ou refroidit-il la planète ?"),cats:_(["Warming","Cooling"],["Réchauffement","Refroidissement"]),
  items:[[_("More CO₂ in the atmosphere","Plus de CO₂ dans l’atmosphère"),0],[_("More sulphate aerosols from ships and coal plants","Plus d’aérosols sulfatés des navires et centrales à charbon"),1],[_("Arctic sea ice replaced by dark ocean","Banquise arctique remplacée par un océan sombre"),0],[_("A large volcanic eruption reaching the stratosphere","Une grande éruption volcanique atteignant la stratosphère"),1]],
  w:_("Aerosols reflect sunlight and have masked part of the warming; cleaning up ship fuel since 2020 has removed some of that mask.","Les aérosols réfléchissent la lumière et ont masqué une partie du réchauffement ; le nettoyage des carburants maritimes depuis 2020 a retiré une partie de ce masque.")}
 ]},
{id:"e1m1l2",min:12,t:_("Radiative forcing and climate sensitivity","Forçage radiatif et sensibilité climatique"),
 goals:_(["Compute CO₂ forcing","Use climate sensitivity","Tell ECS from TCR"],["Calculer le forçage du CO₂","Utiliser la sensibilité climatique","Distinguer ECS et TCR"]),
 steps:[
 {k:"vis",v:"deck",h:_("From ppm to degrees","Des ppm aux degrés"),
  slides:[
  {l:"big",kick:_("Forcing from CO₂","Forçage du CO₂"),big:_("ΔF = 5.35 × ln(C / C₀) W/m². Pre-industrial C₀ ≈ 280 ppm. Doubling CO₂ gives about 3.7 W/m².","ΔF = 5,35 × ln(C / C₀) W/m². Préindustriel C₀ ≈ 280 ppm. Un doublement du CO₂ donne environ 3,7 W/m²."),sub:_("The logarithm means each extra ppm adds a little less forcing than the last, but emissions keep adding ppm.","Le logarithme signifie que chaque ppm supplémentaire ajoute un peu moins que le précédent, mais les émissions continuent d’ajouter des ppm.")},
  {l:"sim",h:_("CO₂ concentration and warming at equilibrium","Concentration de CO₂ et réchauffement à l’équilibre"),intro:_("ΔT = ECS × ΔF / 3.7. IPCC AR6 best estimate for ECS is 3 °C per doubling, likely range 2.5–4 °C.","ΔT = ECS × ΔF / 3,7. Meilleure estimation du GIEC AR6 : ECS de 3 °C par doublement, fourchette probable 2,5–4 °C."),
   inputs:[{k:"c",lab:_("CO₂ concentration","Concentration de CO₂"),min:280,max:840,step:10,v:420,unit:"ppm"},{k:"e",lab:_("ECS","ECS"),min:2,max:5,step:0.5,v:3,unit:"°C"}],
   outs:[{lab:_("Forcing from CO₂","Forçage du CO₂"),f:"5.35*Math.log(c/280)",d:2,unit:"W/m²"},{lab:_("Equilibrium warming from CO₂ alone","Réchauffement d’équilibre dû au seul CO₂"),f:"e*5.35*Math.log(c/280)/3.7",d:1,unit:"°C",max:6}],
   note:_("Equilibrium takes centuries because the ocean absorbs heat slowly. Other gases add forcing; aerosols subtract some.","L’équilibre prend des siècles car l’océan absorbe lentement la chaleur. Les autres gaz ajoutent du forçage ; les aérosols en retirent.")},
  {l:"compare",neutral:true,h:_("Two sensitivities","Deux sensibilités"),
   left:{h:_("ECS (equilibrium)","ECS (équilibre)"),items:_(["Warming after CO₂ doubles and the system settles","Best estimate 3 °C, likely 2.5–4 °C","Long-term commitment"],["Réchauffement après doublement du CO₂, système stabilisé","Meilleure estimation 3 °C, probable 2,5–4 °C","Engagement de long terme"])},
   right:{h:_("TCR (transient)","TCR (transitoire)"),items:_(["Warming at the moment CO₂ doubles at 1% a year","Best estimate 1.8 °C, likely 1.4–2.2 °C","Closer to what we feel this century"],["Réchauffement au moment du doublement à +1 %/an","Meilleure estimation 1,8 °C, probable 1,4–2,2 °C","Plus proche de ce qu’on vit ce siècle"])}}]},
 {k:"num",q:_("CO₂ was about 423 ppm in 2024. Using ΔF = 5.35 ln(C/280), what is the CO₂ forcing in W/m²? (Two decimals.)","Le CO₂ était d’environ 423 ppm en 2024. Avec ΔF = 5,35 ln(C/280), quel est le forçage du CO₂ en W/m² ? (Deux décimales.)"),a:2.21,tol:0.03,unit:"W/m²",
  w:_("423 / 280 = 1.511; ln(1.511) = 0.4125; × 5.35 = 2.21 W/m².","423 / 280 = 1,511 ; ln(1,511) = 0,4125 ; × 5,35 = 2,21 W/m².")},
 {k:"num",q:_("With ECS = 3 °C per 3.7 W/m², what equilibrium warming would a forcing of 2.21 W/m² eventually cause, in °C? (One decimal.)","Avec ECS = 3 °C pour 3,7 W/m², quel réchauffement d’équilibre causerait à terme un forçage de 2,21 W/m², en °C ? (Une décimale.)"),a:1.8,tol:0.05,unit:"°C",
  w:_("3 × 2.21 / 3.7 = 1.79 ≈ 1.8 °C, from CO₂ alone, once the ocean catches up.","3 × 2,21 / 3,7 = 1,79 ≈ 1,8 °C, pour le seul CO₂, une fois l’océan rattrapé.")},
 {k:"mcq",q:_("Observed human-induced warming in 2025 was 1.37 °C, less than the 1.8 °C just computed for CO₂ at equilibrium. Why?","Le réchauffement d’origine humaine en 2025 était de 1,37 °C, moins que les 1,8 °C calculés pour le CO₂ à l’équilibre. Pourquoi ?"),
  o:_(["The ocean lags and aerosols mask part of it","The forcing formula is wrong by a factor of two","CO₂ has stopped rising since the 2010s","Most warming comes from the Sun’s output"],["L’océan retarde et les aérosols en masquent une part","La formule de forçage se trompe d’un facteur deux","Le CO₂ ne monte plus depuis les années 2010","L’essentiel vient de l’activité solaire"]),a:0,
  w:_("Other greenhouse gases add forcing too, so the net picture is: more forcing, partly masked, not yet in equilibrium. More warming is already committed.","Les autres gaz ajoutent aussi du forçage ; au total : plus de forçage, partiellement masqué, pas encore à l’équilibre. Un réchauffement supplémentaire est déjà engagé.")}
 ]}
],
quiz:[
 {q:_("Earth’s average absorbed solar flux is about…","Le flux solaire moyen absorbé par la Terre est d’environ…"),o:_(["240 W/m²","1361 W/m²","340 W/m²","100 W/m²"],["240 W/m²","1361 W/m²","340 W/m²","100 W/m²"]),a:0,w:_("S/4 × 0.7.","S/4 × 0,7.")},
 {q:_("Without greenhouse gases, Earth’s surface would average about…","Sans gaz à effet de serre, la surface serait en moyenne à environ…"),o:_(["−18 °C","+15 °C","−50 °C","0 °C"],["−18 °C","+15 °C","−50 °C","0 °C"]),a:0,w:_("255 K.","255 K.")},
 {q:_("Doubling CO₂ gives a forcing of about…","Doubler le CO₂ donne un forçage d’environ…"),o:_(["3.7 W/m²","37 W/m²","0.37 W/m²","1.0 W/m²"],["3,7 W/m²","37 W/m²","0,37 W/m²","1,0 W/m²"]),a:0,w:_("5.35 × ln 2.","5,35 × ln 2.")},
 {q:_("The AR6 best estimate of ECS is…","La meilleure estimation de l’ECS dans l’AR6 est…"),o:_(["3 °C","1.5 °C","6 °C","0.5 °C"],["3 °C","1,5 °C","6 °C","0,5 °C"]),a:0,w:_("Likely 2.5–4 °C.","Probable 2,5–4 °C.")}
]};

M[1]={id:"e1m2",t:_("Carbon budgets and scenarios","Budgets carbone et scénarios"),
lessons:[
{id:"e1m2l1",min:12,t:_("Where we are and the remaining budget","Où nous en sommes et le budget restant"),
 goals:_(["State current warming correctly","Use TCRE","Compute years of budget left"],["Énoncer correctement le réchauffement actuel","Utiliser le TCRE","Calculer les années de budget restantes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two numbers people mix up","Deux chiffres que l’on confond"),
  slides:[
  {l:"compare",neutral:true,h:_("Observed versus human-induced","Observé et d’origine humaine"),
   left:{h:_("Observed in one year","Observé sur une année"),items:_(["2025: about 1.44 °C above 1850–1900 (WMO)","Includes natural swings such as El Niño","2024 was the record year"],["2025 : environ 1,44 °C au-dessus de 1850–1900 (OMM)","Inclut les variations naturelles comme El Niño","2024 a été l’année record"])},
   right:{h:_("Human-induced level","Niveau d’origine humaine"),items:_(["2025: 1.37 °C (Indicators of Global Climate Change)","Rising about 0.27 °C per decade","This is what the 1.5 °C goal refers to"],["2025 : 1,37 °C (Indicators of Global Climate Change)","En hausse d’environ 0,27 °C par décennie","C’est à ce niveau que renvoie l’objectif de 1,5 °C"])}},
  {l:"big",kick:_("TCRE","TCRE"),big:_("Warming is roughly proportional to cumulative CO₂ emissions: about 0.45 °C per 1000 GtCO₂ (IPCC AR6 best estimate).","Le réchauffement est à peu près proportionnel aux émissions cumulées de CO₂ : environ 0,45 °C par 1000 GtCO₂ (meilleure estimation du GIEC AR6)."),sub:_("That is why a fixed remaining budget exists for each temperature limit.","C’est pourquoi il existe un budget restant fixe pour chaque limite de température.")},
  {l:"bars",h:_("Remaining CO₂ budget from the start of 2026, 50% chance","Budget de CO₂ restant au début de 2026, probabilité de 50 %"),rows:[{lab:_("1.5 °C","1,5 °C"),v:130,val:_("130 GtCO₂","130 GtCO₂")},{lab:_("Annual CO₂ emissions","Émissions annuelles de CO₂"),v:42,val:_("≈ 42 GtCO₂/yr","≈ 42 GtCO₂/an")}],note:_("Source: Indicators of Global Climate Change 2025 update, published June 2026.","Source : mise à jour 2025 des Indicators of Global Climate Change, publiée en juin 2026.")}]},
 {k:"num",q:_("The 1.5 °C budget is 130 GtCO₂ from the start of 2026 and emissions are about 42 GtCO₂ a year. At constant emissions, how many years until it is used up? (One decimal.)","Le budget 1,5 °C est de 130 GtCO₂ au début de 2026 et les émissions d’environ 42 GtCO₂ par an. À émissions constantes, en combien d’années est-il épuisé ? (Une décimale.)"),a:3.1,tol:0.05,unit:_("years","ans"),
  w:_("130 / 42 = 3.1 years, so around 2029. This is why overshoot of 1.5 °C is now widely expected.","130 / 42 = 3,1 ans, donc vers 2029. C’est pourquoi un dépassement de 1,5 °C est désormais largement attendu.")},
 {k:"num",q:_("Using TCRE = 0.45 °C per 1000 GtCO₂, how much extra warming would 400 GtCO₂ of further emissions cause, in °C? (Two decimals.)","Avec TCRE = 0,45 °C par 1000 GtCO₂, quel réchauffement supplémentaire causeraient 400 GtCO₂ d’émissions de plus, en °C ? (Deux décimales.)"),a:0.18,tol:0.005,unit:"°C",
  w:_("0.45 × 400 / 1000 = 0.18 °C.","0,45 × 400 / 1000 = 0,18 °C.")},
 {k:"mcq",q:_("A client’s report says “the world passed 1.5 °C in 2024, so the Paris goal is lost.” What is the precise correction?","Un rapport client dit : « le monde a dépassé 1,5 °C en 2024, l’objectif de Paris est perdu. » Quelle correction précise ?"),
  o:_(["One year above 1.5 °C is not the long-term level","2024 was in fact cooler than pre-industrial","The Paris goal refers to sea level, not heat","Single years are always the right measure"],["Une année au-dessus de 1,5 °C n’est pas le niveau de long terme","2024 était en fait plus froide qu’avant l’ère industrielle","L’objectif de Paris porte sur la mer, pas la chaleur","Une année isolée est toujours la bonne mesure"]),a:0,
  w:_("Paris refers to long-term warming, usually a 20-year average or the human-induced level. That level is close to 1.5 °C but not yet there.","Paris renvoie au réchauffement de long terme, en général une moyenne sur 20 ans ou le niveau d’origine humaine. Ce niveau approche 1,5 °C sans l’avoir encore atteint.")}
 ]},
{id:"e1m2l2",min:12,t:_("Shared Socioeconomic Pathways","Les trajectoires socio-économiques partagées (SSP)"),
 goals:_(["Read SSP names","Know end-of-century warming per scenario","Choose scenarios for engineering design"],["Lire les noms des SSP","Connaître le réchauffement de fin de siècle par scénario","Choisir les scénarios pour le dimensionnement"]),
 steps:[
 {k:"vis",v:"deck",h:_("What “SSP2-4.5” means","Ce que signifie « SSP2-4.5 »"),
  slides:[
  {l:"flow",h:_("Reading a scenario name","Lire le nom d’un scénario"),steps:[
   {h:_("SSP1 to SSP5","SSP1 à SSP5"),p:_("The socio-economic story: sustainability, middle of the road, regional rivalry, inequality, fossil-fuelled development.","Le récit socio-économique : durabilité, voie médiane, rivalités régionales, inégalités, développement fondé sur les fossiles.")},
   {h:_("1.9 to 8.5","1.9 à 8.5"),p:_("Approximate radiative forcing in 2100, in W/m².","Forçage radiatif approximatif en 2100, en W/m².")},
   {h:_("Together","Ensemble"),p:_("SSP2-4.5: middle-of-the-road world reaching about 4.5 W/m².","SSP2-4.5 : monde médian atteignant environ 4,5 W/m².")}]},
  {l:"bars",h:_("Best-estimate warming 2081–2100 vs 1850–1900 (IPCC AR6)","Réchauffement 2081–2100 vs 1850–1900, meilleure estimation (GIEC AR6)"),rows:[{lab:_("SSP1-1.9","SSP1-1.9"),v:1.4,val:_("1.4 °C","1,4 °C")},{lab:_("SSP1-2.6","SSP1-2.6"),v:1.8,val:_("1.8 °C","1,8 °C")},{lab:_("SSP2-4.5","SSP2-4.5"),v:2.7,val:_("2.7 °C","2,7 °C")},{lab:_("SSP3-7.0","SSP3-7.0"),v:3.6,val:_("3.6 °C","3,6 °C")},{lab:_("SSP5-8.5","SSP5-8.5"),v:4.4,val:_("4.4 °C","4,4 °C")}]},
  {l:"dialog",scene:_("Design review","Revue de conception"),lines:[
   say(LUCIA,"Which scenario should the quay wall use? I want the most likely one.","Quel scénario pour le quai ? Je veux le plus probable."),
   say(AMARA,"Scenarios have no probabilities attached. For a 60-year asset we test a central one and a high one, and design so it can be upgraded.","Les scénarios n’ont pas de probabilité. Pour un ouvrage de 60 ans, on teste un scénario central et un scénario haut, et on conçoit de quoi le rehausser."),
   you("So SSP2-4.5 for the base design, SSP3-7.0 as a stress test, and foundations sized for a later extra metre of wall.","Donc SSP2-4.5 pour la base, SSP3-7.0 comme test de résistance, et des fondations dimensionnées pour un mètre de mur supplémentaire plus tard.")]}]},
 {k:"match",q:_("Match each scenario to its storyline.","Associez chaque scénario à son récit."),
  pairs:_([["SSP1-2.6","Strong cooperation, rapid emission cuts"],["SSP2-4.5","Middle of the road, current trends roughly continue"],["SSP3-7.0","Regional rivalry, weak climate policy"],["SSP5-8.5","Fossil-fuelled rapid growth"]],[["SSP1-2.6","Forte coopération, baisse rapide des émissions"],["SSP2-4.5","Voie médiane, tendances actuelles à peu près maintenues"],["SSP3-7.0","Rivalités régionales, politique climatique faible"],["SSP5-8.5","Croissance rapide fondée sur les fossiles"]]),
  w:_("Many analysts see SSP5-8.5 as less plausible today, but it remains useful as a high-end stress test.","Beaucoup d’analystes jugent SSP5-8.5 moins plausible aujourd’hui, mais il reste utile comme test haut.")},
 {k:"mcq",q:_("Why use more than one scenario for a 60-year quay wall?","Pourquoi utiliser plus d’un scénario pour un quai de 60 ans ?"),
  o:_(["Future emissions are a choice, not a forecast","Engineers must use all five by law","The highest scenario is always the most likely","Using one scenario is forbidden by the IPCC"],["Les émissions futures sont un choix, pas une prévision","La loi impose les cinq scénarios","Le scénario le plus haut est toujours le plus probable","Le GIEC interdit d’en utiliser un seul"]),a:0,
  w:_("Robust design works acceptably across plausible futures and can be adapted later.","Une conception robuste fonctionne correctement dans plusieurs futurs plausibles et reste adaptable.")}
 ]}
],
quiz:[
 {q:_("Human-induced warming in 2025 was about…","Le réchauffement d’origine humaine en 2025 était d’environ…"),o:_(["1.37 °C","2.0 °C","0.9 °C","1.8 °C"],["1,37 °C","2,0 °C","0,9 °C","1,8 °C"]),a:0,w:_("IGCC 2025 update.","Mise à jour IGCC 2025.")},
 {q:_("TCRE links warming to…","Le TCRE relie le réchauffement…"),o:_(["Cumulative CO₂ emissions","Annual methane leaks","Population growth","Solar cycles"],["Aux émissions cumulées de CO₂","Aux fuites annuelles de méthane","À la croissance démographique","Aux cycles solaires"]),a:0,w:_("≈ 0.45 °C/1000 GtCO₂.","≈ 0,45 °C/1000 GtCO₂.")},
 {q:_("In “SSP2-4.5”, the 4.5 refers to…","Dans « SSP2-4.5 », le 4.5 désigne…"),o:_(["Forcing in 2100 in W/m²","Warming in 2100 in °C","Sea-level rise in metres","CO₂ in thousands of ppm"],["Le forçage en 2100 en W/m²","Le réchauffement en 2100 en °C","La hausse de la mer en mètres","Le CO₂ en milliers de ppm"]),a:0,w:_("Approximate forcing.","Forçage approximatif.")},
 {q:_("AR6 best-estimate warming by 2081–2100 under SSP2-4.5 is…","Le réchauffement 2081–2100 sous SSP2-4.5 (AR6) est…"),o:_(["2.7 °C","1.4 °C","4.4 °C","1.8 °C"],["2,7 °C","1,4 °C","4,4 °C","1,8 °C"]),a:0,w:_("Middle of the road.","Voie médiane.")}
]};

M[2]={id:"e1m3",t:_("From scenarios to design values","Des scénarios aux valeurs de dimensionnement"),
lessons:[
{id:"e1m3l1",min:12,t:_("Return periods and changing extremes","Périodes de retour et extrêmes qui changent"),
 goals:_(["Compute the chance of an event over an asset’s life","See how warming shifts return periods","Avoid the stationarity trap"],["Calculer la probabilité d’un événement sur la durée de vie","Voir comment le réchauffement décale les périodes de retour","Éviter le piège de la stationnarité"]),
 steps:[
 {k:"vis",v:"deck",h:_("The 100-year storm that comes every 20 years","La tempête centennale qui revient tous les 20 ans"),
  slides:[
  {l:"big",kick:_("Worked example","Exemple résolu"),big:_("A “100-year” event has a 1% chance each year. Over 50 years, the chance of at least one is 1 − (1 − 0.01)⁵⁰ = 1 − 0.605 = 39.5%.","Un événement « centennal » a 1 % de chance chaque année. Sur 50 ans, la probabilité d’au moins une occurrence est 1 − (1 − 0,01)⁵⁰ = 1 − 0,605 = 39,5 %."),sub:_("Return period is not a schedule: a 100-year storm can happen twice in a decade.","La période de retour n’est pas un calendrier : une tempête centennale peut survenir deux fois en dix ans.")},
  {l:"sim",h:_("Chance of at least one event during the asset’s life","Probabilité d’au moins un événement sur la durée de vie"),intro:_("P = 1 − (1 − 1/T)ⁿ, with T the return period and n the years of service.","P = 1 − (1 − 1/T)ⁿ, T étant la période de retour et n les années de service."),
   inputs:[{k:"t",lab:_("Return period T","Période de retour T"),min:10,max:500,step:10,v:100,unit:_("yr","ans")},{k:"n",lab:_("Years of service n","Années de service n"),min:10,max:100,step:5,v:60,unit:_("yr","ans")}],
   outs:[{lab:_("Probability","Probabilité"),f:"100*(1-Math.pow(1-1/t,n))",d:1,unit:"%",max:100}]},
  {l:"dialog",scene:_("Hydraulic study","Étude hydraulique"),lines:[
   say(HENRIK,"The 1990 study puts the 100-year storm surge at 2.1 m. With today’s sea level and the 2080 projection, that water level becomes roughly a 15-year event.","L’étude de 1990 place la surcote centennale à 2,1 m. Avec le niveau de la mer actuel et la projection 2080, ce niveau devient un événement d’environ 15 ans."),
   you("Then the old design value is wrong twice: the baseline moved, and it keeps moving during the asset’s life.","Alors l’ancienne valeur est fausse deux fois : la référence a bougé, et elle continue de bouger pendant la vie de l’ouvrage.")]}]},
 {k:"num",q:_("What is the probability, in percent, of at least one 100-year event during a 60-year design life? (One decimal.)","Quelle est la probabilité, en pourcentage, d’au moins un événement centennal sur une durée de vie de 60 ans ? (Une décimale.)"),a:45.3,tol:0.3,unit:"%",
  w:_("0.99⁶⁰ = 0.547; 1 − 0.547 = 45.3%.","0,99⁶⁰ = 0,547 ; 1 − 0,547 = 45,3 %.")},
 {k:"num",q:_("If warming turns that water level into a 15-year event, what is the probability of at least one occurrence in 60 years, in percent? (One decimal.)","Si le réchauffement en fait un événement de 15 ans, quelle est la probabilité d’au moins une occurrence en 60 ans, en pourcentage ? (Une décimale.)"),a:98.4,tol:0.3,unit:"%",
  w:_("(14/15)⁶⁰ = 0.0158; 1 − 0.0158 = 98.4%. Almost certain.","(14/15)⁶⁰ = 0,0158 ; 1 − 0,0158 = 98,4 %. Quasi certain.")},
 {k:"mcq",q:_("What is “stationarity” in design, and why is it now a trap?","Qu’est-ce que la « stationnarité » en conception, et pourquoi est-ce un piège ?"),
  o:_(["Assuming past statistics describe the future climate","Assuming structures never move under load","Assuming electricity prices never change","Assuming sea level falls each year"],["Supposer que les statistiques passées décrivent le climat futur","Supposer que les ouvrages ne bougent jamais","Supposer que le prix de l’électricité ne change pas","Supposer que la mer baisse chaque année"]),a:0,
  w:_("Design codes are being updated with climate-adjusted values; until then, engineers adjust using scenario projections.","Les codes de conception intègrent peu à peu des valeurs ajustées au climat ; en attendant, l’ingénieur ajuste avec les projections.")}
 ]},
{id:"e1m3l2",min:12,t:_("Capstone: a climate design brief","Projet final : une note climat de conception"),
 goals:_(["Combine budget, scenarios and extremes","Write design values with assumptions","Plan for adaptation over time"],["Combiner budget, scénarios et extrêmes","Rédiger des valeurs de dimensionnement avec hypothèses","Prévoir l’adaptation dans le temps"]),
 steps:[
 {k:"vis",v:"deck",h:_("The brief for the port","La note pour le port"),
  slides:[
  {l:"flow",h:_("A defensible climate brief","Une note climat défendable"),steps:[
   {h:_("Design life","Durée de vie"),p:_("Quay 60 years, substations 40 years.","Quai 60 ans, postes électriques 40 ans.")},
   {h:_("Scenarios","Scénarios"),p:_("SSP2-4.5 base, SSP3-7.0 stress test.","SSP2-4.5 de base, SSP3-7.0 en test.")},
   {h:_("Hazards","Aléas"),p:_("Sea level and surge, peak heat for transformers, rainfall intensity.","Niveau marin et surcote, chaleur de pointe pour les transformateurs, intensité des pluies.")},
   {h:_("Design values","Valeurs"),p:_("Stated with source, year and scenario.","Énoncées avec source, année et scénario.")},
   {h:_("Adaptation path","Trajectoire d’adaptation"),p:_("What to add, and the trigger to add it.","Ce qu’il faudra ajouter, et le déclencheur.")}]}]},
 {k:"spot",q:_("Tap the weak lines in this draft brief.","Touchez les lignes faibles de ce projet de note."),
  sents:_(["Design water level taken from the 1990 study without adjustment.","Sea-level rise for 2085 taken from IPCC AR6 under SSP2-4.5 and SSP3-7.0, with source tables cited.","Climate change is uncertain, so no allowance is included.","Foundations sized for a 1 m wall raise, triggered when mean sea level rises 0.3 m above 2026."],["Niveau d’eau de projet repris de l’étude de 1990 sans ajustement.","Hausse du niveau marin en 2085 tirée du GIEC AR6 sous SSP2-4.5 et SSP3-7.0, tableaux sources cités.","Le changement climatique est incertain, aucune marge n’est donc prévue.","Fondations dimensionnées pour un rehaussement de 1 m, déclenché quand le niveau moyen monte de 0,3 m par rapport à 2026."]),a:[0,2],
  w:_("Uncertainty is a reason to plan for a range, not to ignore change.","L’incertitude est une raison de prévoir une fourchette, pas d’ignorer le changement.")},
 {k:"fill",q:_("Complete the summary for the client.","Complétez la synthèse pour la cliente."),
  text:_("Warming is driven by {0} emissions. We design for {1} scenarios, adjust return periods because the past is not {2}, and build in an {3} path for later upgrades.","Le réchauffement dépend des émissions {0}. Nous concevons pour {1} scénarios, ajustons les périodes de retour car le passé n’est pas {2}, et prévoyons une trajectoire d’{3} pour les rehaussements."),
  bank:_(["cumulative CO₂","two","stationary","adaptation","annual","one","guaranteed","advertising"],["cumulées de CO₂","deux","stationnaire","adaptation","annuelles","un seul","garanti","publicité"]),a:[0,1,2,3],
  w:_("That is the chain from physics to design.","C’est la chaîne de la physique au dimensionnement.")}
 ]}
],
quiz:[
 {q:_("The chance of a 100-year event in a given year is…","La probabilité d’un événement centennal une année donnée est…"),o:_(["1%","10%","0.1%","100%"],["1 %","10 %","0,1 %","100 %"]),a:0,w:_("1/T.","1/T.")},
 {q:_("Over 50 years, a 100-year event has about…","Sur 50 ans, un événement centennal a environ…"),o:_(["A 39% chance","A 50% chance","A 1% chance","A 100% chance"],["39 % de chance","50 % de chance","1 % de chance","100 % de chance"]),a:0,w:_("1 − 0.99⁵⁰.","1 − 0,99⁵⁰.")},
 {q:_("Stationarity assumes…","La stationnarité suppose…"),o:_(["The past climate predicts the future","Assets never move or settle","Energy prices stay fixed","Sea level keeps falling"],["Que le climat passé prédit le futur","Que les ouvrages ne bougent pas","Que les prix sont fixes","Que la mer baisse"]),a:0,w:_("No longer valid.","N’est plus valable.")},
 {q:_("A good adaptation path states…","Une bonne trajectoire d’adaptation précise…"),o:_(["What to add and its trigger","Only today’s design","A single forecast","No assumptions"],["Quoi ajouter et le déclencheur","Seulement la conception actuelle","Une prévision unique","Aucune hypothèse"]),a:0,w:_("Plan for change.","Prévoir le changement.")}
]};

const EX=[
{q:_("What is the average solar flux reaching the top of the atmosphere per square metre of Earth’s surface?","Quel est le flux solaire moyen au sommet de l’atmosphère par mètre carré de surface terrestre ?"),o:_(["About 340 W/m²","About 1361 W/m²","About 240 W/m²","About 100 W/m²"],["Environ 340 W/m²","Environ 1361 W/m²","Environ 240 W/m²","Environ 100 W/m²"]),a:0,w:_("S/4.","S/4.")},
{q:_("With albedo 0.30, how much of the incoming solar flux is reflected?","Avec un albédo de 0,30, quelle part du flux entrant est réfléchie ?"),o:_(["About 100 W/m²","About 240 W/m²","About 340 W/m²","About 30 W/m²"],["Environ 100 W/m²","Environ 240 W/m²","Environ 340 W/m²","Environ 30 W/m²"]),a:0,w:_("0.30 × 340.","0,30 × 340.")},
{q:_("What effective temperature does σT⁴ = 240 W/m² give?","Quelle température effective donne σT⁴ = 240 W/m² ?"),o:_(["About 255 K","About 288 K","About 273 K","About 300 K"],["Environ 255 K","Environ 288 K","Environ 273 K","Environ 300 K"]),a:0,w:_("−18 °C.","−18 °C.")},
{q:_("Which gases absorb infrared strongly?","Quels gaz absorbent fortement l’infrarouge ?"),o:_(["CO₂","Water vapour","Methane","Nitrogen (N₂)"],["CO₂","Vapeur d’eau","Méthane","Azote (N₂)"]),a:[0,1,2],w:_("Polyatomic molecules.","Molécules polyatomiques.")},
{q:_("What is the CO₂ forcing at 423 ppm using 5.35 ln(C/280)?","Quel est le forçage du CO₂ à 423 ppm avec 5,35 ln(C/280) ?"),o:_(["About 2.2 W/m²","About 3.7 W/m²","About 0.8 W/m²","About 5.4 W/m²"],["Environ 2,2 W/m²","Environ 3,7 W/m²","Environ 0,8 W/m²","Environ 5,4 W/m²"]),a:0,w:_("5.35 × 0.4125.","5,35 × 0,4125.")},
{q:_("What does equilibrium climate sensitivity (ECS) measure?","Que mesure la sensibilité climatique à l’équilibre (ECS) ?"),o:_(["Long-term warming for doubled CO₂","Warming in a single hot year","Warming per tonne of methane","Sea-level rise per degree"],["Le réchauffement de long terme pour un CO₂ doublé","Le réchauffement d’une année chaude","Le réchauffement par tonne de méthane","La hausse de la mer par degré"]),a:0,w:_("Best estimate 3 °C.","Meilleure estimation 3 °C.")},
{q:_("Why is transient warming smaller than equilibrium warming?","Pourquoi le réchauffement transitoire est-il inférieur à celui d’équilibre ?"),o:_(["The ocean takes up heat slowly","CO₂ stops absorbing over time","The Sun dims as CO₂ rises","Ice reflects more as it melts"],["L’océan absorbe la chaleur lentement","Le CO₂ cesse d’absorber avec le temps","Le Soleil faiblit quand le CO₂ monte","La glace réfléchit plus en fondant"]),a:0,w:_("Thermal inertia.","Inertie thermique.")},
{q:_("Which effects have masked part of the warming?","Quels effets ont masqué une partie du réchauffement ?"),o:_(["Sulphate aerosols","Volcanic eruptions","Air pollution from coal plants","Melting Arctic sea ice"],["Les aérosols sulfatés","Les éruptions volcaniques","La pollution des centrales à charbon","La fonte de la banquise arctique"]),a:[0,1,2],w:_("Sea-ice loss warms.","La fonte réchauffe.")},
{q:_("What was human-induced warming in 2025 according to the Indicators of Global Climate Change?","Quel était le réchauffement d’origine humaine en 2025 selon les Indicators of Global Climate Change ?"),o:_(["1.37 °C","1.55 °C","1.10 °C","2.00 °C"],["1,37 °C","1,55 °C","1,10 °C","2,00 °C"]),a:0,w:_("0.27 °C per decade.","0,27 °C par décennie.")},
{q:_("What does TCRE state?","Qu’énonce le TCRE ?"),o:_(["Warming is roughly proportional to cumulative CO₂","Warming depends only on methane","Warming stops when emissions halve","Warming is set by population"],["Le réchauffement est à peu près proportionnel au CO₂ cumulé","Le réchauffement ne dépend que du méthane","Le réchauffement cesse si les émissions baissent de moitié","Le réchauffement dépend de la population"]),a:0,w:_("≈ 0.45 °C/1000 GtCO₂.","≈ 0,45 °C/1000 GtCO₂.")},
{q:_("A budget of 130 GtCO₂ at 42 GtCO₂ a year lasts about…","Un budget de 130 GtCO₂ à 42 GtCO₂ par an dure environ…"),o:_(["3 years","13 years","30 years","1 year"],["3 ans","13 ans","30 ans","1 an"]),a:0,w:_("130 / 42.","130 / 42.")},
{q:_("What does the 1.5 °C Paris goal refer to?","À quoi renvoie l’objectif de 1,5 °C de Paris ?"),o:_(["Long-term warming, not a single year","The hottest month on record","Ocean surface temperature only","Warming in Europe only"],["Le réchauffement de long terme, pas une année isolée","Le mois le plus chaud jamais mesuré","La seule température de surface des océans","Le réchauffement en Europe seulement"]),a:0,w:_("E.g. 20-year average.","Par ex. moyenne sur 20 ans.")},
{q:_("What does the “4.5” in SSP2-4.5 stand for?","Que signifie le « 4.5 » de SSP2-4.5 ?"),o:_(["About 4.5 W/m² of forcing in 2100","4.5 °C of warming in 2100","4.5 billion people in 2100","4.5 m of sea-level rise"],["Environ 4,5 W/m² de forçage en 2100","4,5 °C de réchauffement en 2100","4,5 milliards d’habitants en 2100","4,5 m de hausse de la mer"]),a:0,w:_("Forcing level.","Niveau de forçage.")},
{q:_("Which SSP has the lowest end-of-century warming?","Quel SSP a le plus faible réchauffement en fin de siècle ?"),o:_(["SSP1-1.9","SSP2-4.5","SSP3-7.0","SSP5-8.5"],["SSP1-1.9","SSP2-4.5","SSP3-7.0","SSP5-8.5"]),a:0,w:_("About 1.4 °C.","Environ 1,4 °C.")},
{q:_("Why should a long-lived asset be tested against several scenarios?","Pourquoi tester un ouvrage durable sur plusieurs scénarios ?"),o:_(["Future emissions are uncertain choices","The law requires exactly five","Scenarios carry fixed probabilities","Only the highest one matters"],["Les émissions futures sont des choix incertains","La loi en impose exactement cinq","Les scénarios ont des probabilités fixes","Seul le plus haut compte"]),a:0,w:_("Robust design.","Conception robuste.")},
{q:_("What is the chance of at least one 100-year event in 60 years?","Quelle est la probabilité d’au moins un événement centennal en 60 ans ?"),o:_(["About 45%","About 60%","About 1%","About 99%"],["Environ 45 %","Environ 60 %","Environ 1 %","Environ 99 %"]),a:0,w:_("1 − 0.99⁶⁰.","1 − 0,99⁶⁰.")},
{q:_("A level that was a 100-year event becomes a 15-year event. Over 60 years it is…","Un niveau centennal devient un événement de 15 ans. Sur 60 ans, il est…"),o:_(["Almost certain to occur","Still a 45% chance","Less likely than before","Impossible to estimate"],["Presque certain de se produire","Toujours à 45 % de chance","Moins probable qu’avant","Impossible à estimer"]),a:0,w:_("≈ 98%.","≈ 98 %.")},
{q:_("What is the stationarity trap?","Qu’est-ce que le piège de la stationnarité ?"),o:_(["Designing with past climate statistics only","Ignoring the loads acting on a structure","Using too many scenarios in one study","Updating design codes too often"],["Concevoir avec les seules statistiques passées","Ignorer les charges sur un ouvrage","Utiliser trop de scénarios","Mettre à jour les codes trop souvent"]),a:0,w:_("The climate is shifting.","Le climat se décale.")},
{q:_("What should a climate design brief state for each value?","Que doit préciser une note climat pour chaque valeur ?"),o:_(["Source","Scenario","Target year","The designer’s opinion only"],["La source","Le scénario","L’année visée","Seulement l’avis du concepteur"]),a:[0,1,2],w:_("Traceable.","Traçable.")},
{q:_("What is an adaptation pathway?","Qu’est-ce qu’une trajectoire d’adaptation ?"),o:_(["Planned upgrades with triggers","A single fixed design forever","A carbon offset scheme","An insurance policy only"],["Des rehaussements prévus avec déclencheurs","Une conception figée pour toujours","Un dispositif de compensation carbone","Une simple police d’assurance"]),a:0,w:_("E.g. raise wall at +0.3 m.","Par ex. rehausser à +0,3 m.")}
];

window.ACAD_COURSES=window.ACAD_COURSES||{};
window.ACAD_COURSES.e1={id:"e1",label:_("CLIMATE & ENERGY · COURSE 1","CLIMAT ET ÉNERGIE · COURS 1"),
 t:_("Climate Science and Scenarios","Science du climat et scénarios"),
 d:_("The physics behind warming with hand calculations: the energy balance and effective temperature, radiative forcing of CO₂, equilibrium and transient sensitivity, the latest observed and human-induced warming, carbon budgets and TCRE, the SSP scenarios, return periods under a changing climate and a climate design brief for a 60-year asset.","La physique du réchauffement avec calculs à la main : bilan énergétique et température effective, forçage radiatif du CO₂, sensibilités d’équilibre et transitoire, réchauffement observé et d’origine humaine les plus récents, budgets carbone et TCRE, scénarios SSP, périodes de retour dans un climat qui change et note climat pour un ouvrage de 60 ans."),
 case:{icon:"🌡️",name:"Ondra Engineering",h:_("A port that must work in 2080","Un port qui doit fonctionner en 2080"),p:_("As a junior engineer you rebuild a port’s design values from first principles: energy balance, forcing, budgets, scenarios and the storm surge that is no longer a 100-year event.","Ingénieur junior, vous reconstruisez les valeurs de dimensionnement d’un port à partir des principes : bilan énergétique, forçage, budgets, scénarios et une surcote qui n’est plus centennale.")},
 certDisc:_("Ankaa Partners training certificate. Not an academic degree or a professional engineering qualification.","Certificat de formation Ankaa Partners. Ce n’est ni un diplôme universitaire ni une qualification professionnelle d’ingénieur."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e1=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("e1");
})();
