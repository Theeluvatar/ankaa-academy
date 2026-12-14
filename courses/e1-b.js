/* Climate & energy track, course 1, extension (Dec 2026): a problem set per module, and three new modules (sea level, heat and
   rain; models, uncertainty and downscaling; from science to decisions and disclosure), bringing the course to the depth of e2.
   Sources: IPCC AR6 WGI SPM (2021): GMSL rise 0.20 m 1901–2018; 2100 projections vs 1995–2014 of 0.28–0.55 m (SSP1-1.9),
   0.44–0.76 m (SSP2-4.5), 0.63–1.01 m (SSP5-8.5), about 2 m not ruled out under SSP5-8.5 with deep uncertainty in ice sheets;
   extreme sea levels that occurred once a century projected to occur at least annually at more than half of tide gauges by 2100.
   AR6 SPM Figure SPM.6: a 10-year hot extreme becomes 2.8, 4.1, 5.6 and 9.4 times as frequent at 1, 1.5, 2 and 4 °C;
   10-year heavy daily rainfall 1.3, 1.5, 1.7 and 2.7 times as frequent and 6.7, 10.5, 14 and 30 % wetter.
   ECS best estimate 3 °C, likely 2.5–4 °C, very likely 2–5 °C. IPCC calibrated likelihood language (AR6 guidance).
   1 ppm CO2 ≈ 7.8 GtCO2; airborne fraction about 0.45. IGCC 2025: 0.27 °C per decade. NGFS scenario families. Case: Ondra Engineering. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.e1; if(!C) return;
const AMARA={name:_("Dr Amara Okafor","Dr Amara Okafor"),role:_("Principal engineer","Ingénieure principale"),c:"#2E7D8A"};
const LUCIA={name:_("Lucía Varela","Lucía Varela"),role:_("Client, port authority planning director","Cliente, directrice de la planification d’une autorité portuaire"),c:"#B86B3C"};
const say=(p,en,fr)=>({who:"x",name:p.name,role:p.role,c:p.c,say:_(en,fr)});
const you=(en,fr)=>({who:"you",say:_(en,fr)});
const mod=id=>C.modules.find(m=>m.id===id);
const formulas=(h,items)=>({k:"vis",v:"deck",h:_("Before you start","Avant de commencer"),slides:[{l:"icons",h,items}]});
const F=(ic,hen,hfr,pen,pfr)=>({ic,h:_(hen,hfr),p:_(pen,pfr)});
const ps=(goalsEn,goalsFr)=>_(goalsEn,goalsFr);

/* ---------- Problem sets for the three existing modules ---------- */
mod("e1m1").lessons.push({id:"e1m1l3",min:20,t:_("Problem set 1: the physics of warming","Série d’exercices 1 : la physique du réchauffement"),
 goals:ps(["Chain energy balance and forcing calculations","Work without step-by-step prompts","Check results against known values"],["Enchaîner bilan énergétique et forçage","Travailler sans guidage pas à pas","Comparer les résultats aux valeurs connues"]),
 steps:[
 formulas(_("Formulas for this set","Formules de cette série"),[
  F("globe","Absorbed sunlight","Soleil absorbé","S/4 × (1 − albedo), with S = 1361 W/m²","S/4 × (1 − albédo), avec S = 1361 W/m²"),
  F("target","Effective temperature","Température effective","T = (absorbed / σ)^¼, σ = 5.67 × 10⁻⁸ W/m²/K⁴","T = (absorbé / σ)^¼, σ = 5,67 × 10⁻⁸ W/m²/K⁴"),
  F("chart","CO₂ forcing","Forçage du CO₂","ΔF = 5.35 ln(C/C₀), C₀ = 280 ppm","ΔF = 5,35 ln(C/C₀), C₀ = 280 ppm"),
  F("scale","Warming from forcing","Réchauffement et forçage","ΔT = sensitivity × ΔF / 3.7","ΔT = sensibilité × ΔF / 3,7")]),
 {k:"num",q:_("Problem 1. With albedo 0.29, how much sunlight does Earth absorb per square metre on average, in W/m²? (One decimal.)","Problème 1. Avec un albédo de 0,29, combien de soleil la Terre absorbe-t-elle en moyenne par mètre carré, en W/m² ? (Une décimale.)"),a:241.6,tol:0.2,unit:"W/m²",
  w:_("1361/4 = 340.25; × 0.71 = 241.6 W/m².","1361/4 = 340,25 ; × 0,71 = 241,6 W/m².")},
 {k:"num",q:_("Problem 2. What effective temperature does that absorbed flux give, in kelvin? (One decimal.)","Problème 2. Quelle température effective donne ce flux absorbé, en kelvins ? (Une décimale.)"),a:255.5,tol:0.4,unit:"K",
  w:_("241.6 / 5.67×10⁻⁸ = 4.261×10⁹; the fourth root is 255.5 K, about −17.7 °C. One point less of albedo warms the airless planet by under 1 K.","241,6 / 5,67×10⁻⁸ = 4,261×10⁹ ; la racine quatrième vaut 255,5 K, environ −17,7 °C. Un point d’albédo en moins réchauffe la planète sans atmosphère de moins de 1 K.")},
 {k:"num",q:_("Problem 3. What is the forcing from doubling CO₂ from 280 to 560 ppm, in W/m²? (Two decimals.)","Problème 3. Quel est le forçage d’un doublement du CO₂ de 280 à 560 ppm, en W/m² ? (Deux décimales.)"),a:3.71,tol:0.02,unit:"W/m²",
  w:_("5.35 × ln 2 = 5.35 × 0.693 = 3.71 W/m², the 3.7 used in every sensitivity.","5,35 × ln 2 = 5,35 × 0,693 = 3,71 W/m², le 3,7 utilisé dans toute sensibilité.")},
 {k:"num",q:_("Problem 4. With a transient climate response of 1.8 °C per doubling, how much warming does a forcing of 2.21 W/m² cause around the time it is reached, in °C? (Two decimals.)","Problème 4. Avec une réponse climatique transitoire de 1,8 °C par doublement, quel réchauffement cause un forçage de 2,21 W/m² au moment où il est atteint, en °C ? (Deux décimales.)"),a:1.08,tol:0.02,unit:"°C",
  w:_("1.8 × 2.21 / 3.7 = 1.08 °C. The rest of the equilibrium warming (1.8 °C at ECS 3) arrives over decades as the ocean catches up.","1,8 × 2,21 / 3,7 = 1,08 °C. Le reste du réchauffement d’équilibre (1,8 °C pour une ECS de 3) arrive sur des décennies, le temps que l’océan rattrape.")},
 {k:"num",q:_("Problem 5. If albedo fell from 0.30 to 0.29, by how much would absorbed sunlight rise, in W/m²? (One decimal.)","Problème 5. Si l’albédo passait de 0,30 à 0,29, de combien augmenterait le soleil absorbé, en W/m² ? (Une décimale.)"),a:3.4,tol:0.05,unit:"W/m²",
  w:_("340.25 × 0.01 = 3.4 W/m²: almost the forcing of a CO₂ doubling. This is why melting sea ice, which exposes dark ocean, is a strong feedback.","340,25 × 0,01 = 3,4 W/m² : presque le forçage d’un doublement du CO₂. C’est pourquoi la fonte de la banquise, qui découvre un océan sombre, est une rétroaction forte.")}
 ]});

mod("e1m2").lessons.push({id:"e1m2l3",min:20,t:_("Problem set 2: budgets and scenarios","Série d’exercices 2 : budgets et scénarios"),
 goals:ps(["Turn budgets into years and rates","Convert emissions into concentration","Read scenario outputs critically"],["Traduire les budgets en années et en rythmes","Convertir émissions en concentration","Lire les scénarios d’un œil critique"]),
 steps:[
 formulas(_("Figures for this set","Chiffres de cette série"),[
  F("target","Budget, 50 % chance of 1.5 °C","Budget, 50 % de chances pour 1,5 °C","130 GtCO₂ from the start of 2026","130 GtCO₂ depuis début 2026"),
  F("chart","Emissions and TCRE","Émissions et TCRE","About 42 GtCO₂ a year; 0.45 °C per 1000 GtCO₂","Environ 42 GtCO₂ par an ; 0,45 °C par 1000 GtCO₂"),
  F("globe","Concentration","Concentration","1 ppm CO₂ ≈ 7.8 GtCO₂; about 45 % of emissions stay airborne","1 ppm de CO₂ ≈ 7,8 GtCO₂ ; environ 45 % des émissions restent dans l’air"),
  F("clock","Rate of warming","Rythme du réchauffement","Human-induced 1.37 °C in 2025, rising 0.27 °C per decade","D’origine humaine 1,37 °C en 2025, +0,27 °C par décennie")]),
 {k:"num",q:_("Problem 1. If emissions fell in a straight line from 42 GtCO₂ a year to zero, using exactly the 130 GtCO₂ budget, how many years would the decline take? (One decimal.)","Problème 1. Si les émissions baissaient en ligne droite de 42 GtCO₂ par an à zéro, en consommant tout juste le budget de 130 GtCO₂, combien d’années durerait la baisse ? (Une décimale.)"),a:6.2,tol:0.05,unit:_("years","ans"),
  w:_("A linear decline emits half of 42 per year on average: 130 = 42 × t / 2, so t = 260/42 = 6.2 years. Net zero in the early 2030s: no credible pathway does this.","Une baisse linéaire émet en moyenne la moitié de 42 par an : 130 = 42 × t / 2, donc t = 260/42 = 6,2 ans. Zéro net au début des années 2030 : aucune trajectoire crédible n’y parvient.")},
 {k:"num",q:_("Problem 2. At 0.27 °C per decade from 1.37 °C in 2025, in how many years does human-induced warming reach 1.5 °C? (One decimal.)","Problème 2. À 0,27 °C par décennie depuis 1,37 °C en 2025, dans combien d’années le réchauffement d’origine humaine atteint-il 1,5 °C ? (Une décimale.)"),a:4.8,tol:0.05,unit:_("years","ans"),
  w:_("0.13 / 0.027 = 4.8 years: around 2030, consistent with the budget running out at current emissions.","0,13 / 0,027 = 4,8 ans : vers 2030, cohérent avec l’épuisement du budget au rythme actuel.")},
 {k:"num",q:_("Problem 3. By how many ppm does atmospheric CO₂ rise in a year with 42 GtCO₂ emitted? (Two decimals.)","Problème 3. De combien de ppm le CO₂ atmosphérique monte-t-il en une année avec 42 GtCO₂ émises ? (Deux décimales.)"),a:2.42,tol:0.03,unit:"ppm",
  w:_("42 × 0.45 = 18.9 GtCO₂ stays airborne; / 7.8 = 2.42 ppm. Observed growth is 2 to 3 ppm a year, depending on El Niño.","42 × 0,45 = 18,9 GtCO₂ restent dans l’air ; / 7,8 = 2,42 ppm. La hausse observée est de 2 à 3 ppm par an, selon El Niño.")},
 {k:"num",q:_("Problem 4. World population is about 8.2 billion. What are average CO₂ emissions per person, in tonnes a year? (Two decimals.)","Problème 4. La population mondiale est d’environ 8,2 milliards. Quelles sont les émissions moyennes de CO₂ par personne, en tonnes par an ? (Deux décimales.)"),a:5.12,tol:0.03,unit:_("t/person","t/personne"),
  w:_("42 × 10⁹ / 8.2 × 10⁹ = 5.12 t. The 1.5 °C budget, shared equally, is about 16 t per person in total: three years of today’s average.","42 × 10⁹ / 8,2 × 10⁹ = 5,12 t. Partagé également, le budget 1,5 °C représente environ 16 t par personne au total : trois ans de la moyenne actuelle.")},
 {k:"mcq",q:_("Problem 5. A client wants to use only SSP1-1.9 because “we are committed to 1.5 °C”. What do you advise for a quay that must last to 2085?","Problème 5. Un client veut n’utiliser que SSP1-1.9 car « nous sommes engagés pour 1,5 °C ». Que conseillez-vous pour un quai qui doit durer jusqu’en 2085 ?"),
  o:_(["Test a high scenario too: the asset must survive the world we get","Accept: design values should follow the company’s own climate targets","Use SSP5-8.5 alone, since it is the most likely outcome today","Use no scenario: extrapolate the last 30 years of observed data"],["Tester aussi un scénario haut : l’ouvrage doit survivre au monde réel","Accepter : les valeurs de conception suivent les objectifs climat de l’entreprise","Utiliser SSP5-8.5 seul, l’issue la plus probable aujourd’hui","N’utiliser aucun scénario : extrapoler les 30 dernières années observées"]),a:0,
  w:_("A target is an intention, not a forecast. Current policies point to about 2.5–3 °C; SSP5-8.5 is now seen as unlikely but useful as a stress test.","Un objectif est une intention, pas une prévision. Les politiques actuelles mènent vers 2,5–3 °C ; SSP5-8.5 est jugé peu probable mais utile comme test de résistance.")}
 ]});

mod("e1m3").lessons.splice(1,0,{id:"e1m3l3",min:20,t:_("Problem set 3: return periods","Série d’exercices 3 : périodes de retour"),
 goals:ps(["Move between return period, annual chance and lifetime risk","Size a design event from an accepted risk","Scale rainfall with warming"],["Passer de la période de retour à la probabilité annuelle et au risque sur la durée de vie","Dimensionner un événement à partir d’un risque accepté","Ajuster la pluie au réchauffement"]),
 steps:[
 formulas(_("Formulas for this set","Formules de cette série"),[
  F("clock","Annual chance","Probabilité annuelle","p = 1 / T","p = 1 / T"),
  F("chart","Lifetime risk","Risque sur la durée de vie","R = 1 − (1 − p)ⁿ","R = 1 − (1 − p)ⁿ"),
  F("target","From accepted risk","À partir du risque accepté","p = 1 − (1 − R)^(1/n), then T = 1/p","p = 1 − (1 − R)^(1/n), puis T = 1/p"),
  F("leaf","Rainfall and warming","Pluie et réchauffement","About 7 % more moisture per °C","Environ 7 % d’humidité en plus par °C")]),
 {k:"num",q:_("Problem 1. What is the chance of at least one 50-year flood during a 30-year design life, in percent? (One decimal.)","Problème 1. Quelle est la probabilité d’au moins une crue cinquantennale sur une durée de vie de 30 ans, en pourcentage ? (Une décimale.)"),a:45.5,tol:0.2,unit:"%",
  w:_("1 − 0.98³⁰ = 1 − 0.545 = 45.5 %: close to a coin toss.","1 − 0,98³⁰ = 1 − 0,545 = 45,5 % : presque pile ou face.")},
 {k:"num",q:_("Problem 2. A water level has a 4 % chance of being exceeded each year. What is its return period, in years?","Problème 2. Un niveau d’eau a 4 % de chances d’être dépassé chaque année. Quelle est sa période de retour, en années ?"),a:25,tol:0,unit:_("years","ans"),w:_("T = 1/0.04 = 25 years.","T = 1/0,04 = 25 ans.")},
 {k:"num",q:_("Problem 3. The port accepts a 10 % chance of overtopping over 60 years. Which return period must the design level have, in years? (Nearest 5.)","Problème 3. Le port accepte 10 % de risque de submersion sur 60 ans. Quelle période de retour le niveau de conception doit-il avoir, en années ? (À 5 près.)"),a:570,tol:5,unit:_("years","ans"),
  w:_("p = 1 − 0.9^(1/60) = 1 − 0.99824 = 0.00176, so T ≈ 570 years. A low accepted risk over a long life demands rare design events.","p = 1 − 0,9^(1/60) = 1 − 0,99824 = 0,00176, donc T ≈ 570 ans. Un faible risque accepté sur une longue durée impose des événements rares.")},
 {k:"num",q:_("Problem 4. Today’s 100-year daily rainfall is 80 mm. Using 7 % per °C, what will it be after 1.5 °C of further warming, in mm? (One decimal.)","Problème 4. La pluie journalière centennale vaut aujourd’hui 80 mm. Avec 7 % par °C, que vaudra-t-elle après 1,5 °C de réchauffement supplémentaire, en mm ? (Une décimale.)"),a:88.5,tol:0.3,unit:"mm",
  w:_("80 × 1.07^1.5 = 80 × 1.107 = 88.5 mm. Short, intense storms can rise faster than 7 % per °C, so treat this as a floor.","80 × 1,07^1,5 = 80 × 1,107 = 88,5 mm. Les orages courts et intenses peuvent dépasser 7 % par °C : c’est un plancher.")},
 {k:"num",q:_("Problem 5. What is the chance that a 200-year storm surge occurs at least once in 60 years, in percent? (One decimal.)","Problème 5. Quelle est la probabilité qu’une surcote bicentennale survienne au moins une fois en 60 ans, en pourcentage ? (Une décimale.)"),a:26,tol:0.2,unit:"%",
  w:_("1 − 0.995⁶⁰ = 1 − 0.740 = 26.0 %, before any change in the climate.","1 − 0,995⁶⁰ = 1 − 0,740 = 26,0 %, avant tout changement du climat.")}
 ]});

/* ---------- Module 4: sea level, heat and rain ---------- */
C.modules.push({id:"e1m4",t:_("Sea level, heat and rain","Niveau de la mer, chaleur et pluie"),
lessons:[
{id:"e1m4l1",min:13,t:_("Sea-level rise: components and projections","La hausse du niveau de la mer : composantes et projections"),
 goals:_(["Name the contributions to sea-level rise","Read AR6 projections by scenario","Build a quay crest level from its parts"],["Nommer les contributions à la hausse du niveau de la mer","Lire les projections de l’AR6 par scénario","Construire la cote d’un quai à partir de ses éléments"]),
 steps:[
 {k:"vis",v:"deck",h:_("Water that keeps rising after emissions stop","Une eau qui monte encore après l’arrêt des émissions"),slides:[
  {l:"icons",h:_("Where the rise comes from","D’où vient la hausse"),items:[
   F("chart","Thermal expansion","Dilatation thermique","Warmer water takes more space.","L’eau plus chaude occupe plus de place."),
   F("globe","Glaciers","Glaciers","Mountain ice melting worldwide.","La fonte des glaces de montagne."),
   F("alert","Greenland and Antarctica","Groenland et Antarctique","Slow to start, very hard to stop.","Lents à démarrer, très difficiles à arrêter."),
   F("target","Local land motion","Mouvement du sol local","Subsidence adds to the global rise.","La subsidence s’ajoute à la hausse mondiale.")]},
  {l:"bars",h:_("Global mean rise by 2100, likely range (IPCC AR6)","Hausse moyenne mondiale en 2100, fourchette probable (GIEC AR6)"),rows:[
   {lab:_("SSP1-1.9","SSP1-1.9"),v:55,val:_("0.28–0.55 m","0,28–0,55 m")},
   {lab:_("SSP2-4.5","SSP2-4.5"),v:76,val:_("0.44–0.76 m","0,44–0,76 m")},
   {lab:_("SSP5-8.5","SSP5-8.5"),v:101,val:_("0.63–1.01 m","0,63–1,01 m")}],
   note:_("Relative to 1995–2014. About 2 m by 2100 cannot be ruled out under very high emissions, because of ice-sheet processes.","Par rapport à 1995–2014. Environ 2 m en 2100 ne peuvent être exclus en cas d’émissions très fortes, à cause des calottes.")},
  {l:"big",kick:_("What it means for extremes","Ce que cela signifie pour les extrêmes"),big:_("A water level seen once a century becomes yearly at over half of tide gauges by 2100.","Un niveau vu une fois par siècle devient annuel sur plus de la moitié des marégraphes d’ici 2100."),sub:_("Under every scenario assessed by the IPCC. A small rise in the mean shifts the whole distribution of extremes.","Dans tous les scénarios évalués par le GIEC. Une petite hausse de la moyenne déplace toute la distribution des extrêmes.")}]},
 {k:"num",q:_("Ondra sets the quay crest for 2100: today’s 100-year still-water level is +2.10 m, sea-level allowance 0.76 m (SSP2-4.5 upper), subsidence 2 mm a year for 75 years, freeboard 0.50 m. What is the crest level, in m? (Two decimals.)","Ondra fixe la cote du quai pour 2100 : niveau statique centennal actuel +2,10 m, marge de hausse 0,76 m (haut de SSP2-4.5), subsidence de 2 mm par an sur 75 ans, revanche de 0,50 m. Quelle est la cote, en m ? (Deux décimales.)"),a:3.51,tol:0.01,unit:"m",
  w:_("Subsidence 0.002 × 75 = 0.15 m. 2.10 + 0.76 + 0.15 + 0.50 = 3.51 m.","Subsidence 0,002 × 75 = 0,15 m. 2,10 + 0,76 + 0,15 + 0,50 = 3,51 m.")},
 {k:"mcq",q:_("Why does Ondra leave space to raise the quay again later instead of building for 2 m now?","Pourquoi Ondra prévoit-elle de pouvoir rehausser le quai plus tard au lieu de construire pour 2 m dès maintenant ?"),
  o:_(["The high end is uncertain; adaptability avoids paying for it in advance","The IPCC forbids using high-end values in engineering design","Sea-level rise will stop once emissions reach net zero","Raising a quay later is always cheaper than building it high now"],["Le haut est incertain ; une conception évolutive évite de le payer d’avance","Le GIEC interdit d’utiliser les valeurs hautes en ingénierie","La hausse s’arrêtera dès que les émissions atteindront zéro net","Rehausser plus tard coûte toujours moins cher que construire haut maintenant"]),a:0,
  w:_("Foundations are sized for the high case, the crest for the central one, with a decision point if monitoring shows the faster path. Sea level keeps rising for centuries after net zero.","Les fondations sont dimensionnées pour le cas haut, la cote pour le cas central, avec un point de décision si le suivi montre la trajectoire rapide. La mer continue de monter des siècles après le zéro net.")}
 ]},

{id:"e1m4l2",min:12,t:_("Heat extremes and heavier rain","Extrêmes de chaleur et pluies plus fortes"),
 goals:_(["Use IPCC frequency and intensity factors","Explain the 7 % per °C rule","Apply both to design inputs"],["Utiliser les facteurs de fréquence et d’intensité du GIEC","Expliquer la règle des 7 % par °C","Les appliquer aux données de conception"]),
 steps:[
 {k:"vis",v:"deck",h:_("Small averages, big extremes","Petites moyennes, grands extrêmes"),slides:[
  {l:"bars",h:_("A 10-year hot extreme: times as frequent (IPCC AR6)","Un extrême chaud décennal : fois plus fréquent (GIEC AR6)"),rows:[
   {lab:_("1 °C","1 °C"),v:28,val:_("× 2.8","× 2,8")},{lab:_("1.5 °C","1,5 °C"),v:41,val:_("× 4.1","× 4,1")},{lab:_("2 °C","2 °C"),v:56,val:_("× 5.6","× 5,6")},{lab:_("4 °C","4 °C"),v:94,val:_("× 9.4","× 9,4")}],
   note:_("Global warming levels above 1850–1900. The same event is also 1.9 °C hotter at 1.5 °C of warming and 2.6 °C hotter at 2 °C.","Niveaux de réchauffement mondial par rapport à 1850–1900. Le même événement est aussi 1,9 °C plus chaud à 1,5 °C et 2,6 °C plus chaud à 2 °C.")},
  {l:"big",kick:_("Clausius–Clapeyron","Clausius-Clapeyron"),big:_("Warmer air holds about 7 % more water vapour per degree.","L’air plus chaud contient environ 7 % de vapeur d’eau en plus par degré."),sub:_("So the heaviest rainfall intensifies: a 10-year daily rainfall is about 14 % wetter at 2 °C of warming, and 1.7 times as frequent.","Les pluies les plus fortes s’intensifient donc : une pluie journalière décennale est environ 14 % plus forte à 2 °C, et 1,7 fois plus fréquente.")},
  {l:"dialog",scene:_("Design review","Revue de conception"),lines:[
   say(LUCIA,"The average summer only warms by a couple of degrees. Why redesign the drainage?","L’été moyen ne se réchauffe que de deux degrés. Pourquoi refaire le drainage ?"),
   say(AMARA,"Because drains fail on the extreme day, not the average one. The 10-year storm we size for gets heavier and comes more often.","Parce qu’un drain cède le jour extrême, pas le jour moyen. L’orage décennal pour lequel on dimensionne devient plus fort et plus fréquent.")]}]},
 {k:"num",q:_("Today’s 10-year daily rainfall at the port is 60 mm. At 2 °C of warming it is 14 % wetter. What design value do you use, in mm? (One decimal.)","La pluie journalière décennale au port vaut 60 mm. À 2 °C de réchauffement, elle est 14 % plus forte. Quelle valeur de conception retenez-vous, en mm ? (Une décimale.)"),a:68.4,tol:0.1,unit:"mm",w:_("60 × 1.14 = 68.4 mm.","60 × 1,14 = 68,4 mm.")},
 {k:"num",q:_("A heat event that used to occur once in 10 years becomes 5.6 times as frequent at 2 °C. How many such events should the port expect per decade?","Un épisode de chaleur autrefois décennal devient 5,6 fois plus fréquent à 2 °C. Combien d’épisodes le port doit-il attendre par décennie ?"),a:5.6,tol:0.05,unit:_("events","épisodes"),w:_("One per decade × 5.6 = 5.6 per decade: more than one year in two.","Un par décennie × 5,6 = 5,6 par décennie : plus d’une année sur deux.")},
 {k:"sort",q:_("Which design input does each change affect most?","Quelle donnée de conception chaque changement touche-t-il le plus ?"),cats:_(["Heat","Rain","Sea level"],["Chaleur","Pluie","Niveau de la mer"]),
  items:[[_("Transformer rating in summer","Puissance des transformateurs l’été"),0],[_("Drain pipe diameter","Diamètre des canalisations"),1],[_("Quay crest level","Cote du quai"),2],[_("Workers’ rest breaks on the apron","Pauses des travailleurs sur le terre-plein"),0]],
  w:_("Electrical equipment is derated in heat; drainage follows rainfall intensity; structures follow water level.","Les équipements électriques perdent de la capacité à la chaleur ; le drainage suit l’intensité de la pluie ; les ouvrages suivent le niveau de l’eau.")}
 ]},

{id:"e1m4l3",min:20,t:_("Problem set 4: coastal and heat design values","Série d’exercices 4 : valeurs de conception côtières et thermiques"),
 goals:ps(["Combine sea-level, subsidence and freeboard","Scale extremes by warming level","Compare scenarios on one asset"],["Combiner hausse de la mer, subsidence et revanche","Ajuster les extrêmes au niveau de réchauffement","Comparer les scénarios sur un ouvrage"]),
 steps:[
 formulas(_("Figures for this set","Chiffres de cette série"),[
  F("chart","Sea level by 2100","Mer en 2100","SSP1-1.9 0.28–0.55 m; SSP2-4.5 0.44–0.76 m; SSP5-8.5 0.63–1.01 m","SSP1-1.9 0,28–0,55 m ; SSP2-4.5 0,44–0,76 m ; SSP5-8.5 0,63–1,01 m"),
  F("alert","Hot extremes","Extrêmes chauds","× 4.1 at 1.5 °C, × 5.6 at 2 °C, × 9.4 at 4 °C","× 4,1 à 1,5 °C, × 5,6 à 2 °C, × 9,4 à 4 °C"),
  F("leaf","Heavy rain (10-year)","Pluie forte (décennale)","+10.5 % at 1.5 °C, +14 % at 2 °C, +30 % at 4 °C","+10,5 % à 1,5 °C, +14 % à 2 °C, +30 % à 4 °C"),
  F("target","Crest level","Cote d’arase","Still water + sea-level rise + subsidence + freeboard","Niveau statique + hausse + subsidence + revanche")]),
 {k:"num",q:_("Problem 1. Redo the crest with the SSP5-8.5 upper value (1.01 m), keeping +2.10 m, 0.15 m subsidence and 0.50 m freeboard. Crest level, in m? (Two decimals.)","Problème 1. Refaites la cote avec la valeur haute de SSP5-8.5 (1,01 m), en gardant +2,10 m, 0,15 m de subsidence et 0,50 m de revanche. Cote, en m ? (Deux décimales.)"),a:3.76,tol:0.01,unit:"m",w:_("2.10 + 1.01 + 0.15 + 0.50 = 3.76 m, 25 cm above the SSP2-4.5 design.","2,10 + 1,01 + 0,15 + 0,50 = 3,76 m, 25 cm de plus que la conception SSP2-4.5.")},
 {k:"num",q:_("Problem 2. Subsidence at a second terminal is 6 mm a year. Over 75 years, how much does it add, in m? (Two decimals.)","Problème 2. La subsidence d’un second terminal est de 6 mm par an. Sur 75 ans, combien ajoute-t-elle, en m ? (Deux décimales.)"),a:0.45,tol:0.005,unit:"m",w:_("0.006 × 75 = 0.45 m: as much as the low-emission sea-level rise. Local land motion can dominate.","0,006 × 75 = 0,45 m : autant que la hausse de la mer dans un scénario bas. Le mouvement local du sol peut dominer.")},
 {k:"num",q:_("Problem 3. A 10-year daily rainfall of 72 mm today; what is it at 4 °C of warming, in mm? (One decimal.)","Problème 3. Pluie journalière décennale de 72 mm aujourd’hui ; que vaut-elle à 4 °C de réchauffement, en mm ? (Une décimale.)"),a:93.6,tol:0.2,unit:"mm",w:_("72 × 1.30 = 93.6 mm.","72 × 1,30 = 93,6 mm.")},
 {k:"num",q:_("Problem 4. How many 10-year hot extremes per decade at 1.5 °C, compared with 4 °C? Give the difference.","Problème 4. Combien d’extrêmes chauds décennaux par décennie à 1,5 °C, contre 4 °C ? Donnez l’écart."),a:5.3,tol:0.05,unit:_("events","épisodes"),w:_("9.4 − 4.1 = 5.3 more events per decade at 4 °C. The gap between scenarios is the cost of delay.","9,4 − 4,1 = 5,3 épisodes de plus par décennie à 4 °C. L’écart entre scénarios est le coût du retard.")},
 {k:"mcq",q:_("Problem 5. Which statement on sea level after net zero is correct?","Problème 5. Quelle affirmation sur la mer après le zéro net est juste ?"),
  o:_(["It keeps rising for centuries as the deep ocean warms and ice sheets respond","It falls back within a decade as temperatures stabilise","It stops rising the year emissions reach net zero","It rises only under scenarios above 3 °C of warming"],["Elle continue de monter des siècles, l’océan profond et les calottes réagissant","Elle redescend en une décennie quand les températures se stabilisent","Elle cesse de monter l’année du zéro net","Elle ne monte que dans les scénarios au-delà de 3 °C"]),a:0,w:_("Sea level is a committed change: design must assume it continues.","La hausse de la mer est un changement engagé : la conception doit supposer qu’elle continue.")}
 ]}
],
quiz:[
 {q:_("Which contribution to sea-level rise is the slowest to stop?","Quelle contribution à la hausse de la mer est la plus lente à s’arrêter ?"),o:_(["Ice sheets","Mountain glaciers","Rainfall","Local tides"],["Les calottes","Les glaciers de montagne","La pluie","Les marées locales"]),a:0,w:_("Greenland and Antarctica respond over centuries.","Groenland et Antarctique réagissent sur des siècles.")},
 {q:_("Likely global mean rise by 2100 under SSP2-4.5 (AR6)?","Hausse moyenne probable en 2100 sous SSP2-4.5 (AR6) ?"),o:_(["0.44–0.76 m","0.10–0.20 m","1.5–2.5 m","3–5 m"],["0,44–0,76 m","0,10–0,20 m","1,5–2,5 m","3–5 m"]),a:0,w:_("Relative to 1995–2014.","Par rapport à 1995–2014.")},
 {q:_("Heavy rainfall intensifies by about…","Les fortes pluies s’intensifient d’environ…"),o:_(["7 % per °C","1 % per °C","20 % per °C","50 % per °C"],["7 % par °C","1 % par °C","20 % par °C","50 % par °C"]),a:0,w:_("Clausius–Clapeyron.","Clausius-Clapeyron.")},
 {q:_("At 2 °C, a 10-year hot extreme is…","À 2 °C, un extrême chaud décennal est…"),o:_(["5.6 times as frequent","Equally frequent","Twice as rare","50 times as frequent"],["5,6 fois plus fréquent","Aussi fréquent","Deux fois plus rare","50 fois plus fréquent"]),a:0,w:_("IPCC AR6 SPM.","GIEC AR6, résumé.")}
]});

/* ---------- Module 5: models, uncertainty and downscaling ---------- */
C.modules.push({id:"e1m5",t:_("Models, uncertainty and local data","Modèles, incertitude et données locales"),
lessons:[
{id:"e1m5l1",min:12,t:_("Climate models and how much to trust them","Les modèles climatiques et la confiance à leur accorder"),
 goals:_(["Describe what a climate model ensemble is","Name the three sources of uncertainty","Use IPCC likelihood language correctly"],["Décrire ce qu’est un ensemble de modèles","Nommer les trois sources d’incertitude","Employer correctement le vocabulaire de probabilité du GIEC"]),
 steps:[
 {k:"vis",v:"deck",h:_("Many models, one assessment","Beaucoup de modèles, une évaluation"),slides:[
  {l:"icons",h:_("Three sources of uncertainty","Trois sources d’incertitude"),items:[
   F("chart","Scenario","Scénario","What humanity emits. Dominates after 2050.","Ce que l’humanité émettra. Domine après 2050."),
   F("search","Model response","Réponse des modèles","How strongly the climate reacts: ECS likely 2.5–4 °C.","L’intensité de la réaction : ECS probablement entre 2,5 et 4 °C."),
   F("recycle","Natural variability","Variabilité naturelle","El Niño, ocean cycles. Dominates the next decade.","El Niño, cycles océaniques. Domine la décennie qui vient.")]},
  {l:"big",kick:_("“Hot models”","Les « modèles chauds »"),big:_("Some CMIP6 models warm too much. The IPCC did not simply average them.","Certains modèles CMIP6 se réchauffent trop. Le GIEC ne s’est pas contenté d’en faire la moyenne."),sub:_("AR6 combined models with observed warming and other evidence. Engineers should use the assessed ranges, or a model subset that matches them, not a raw multi-model mean.","L’AR6 a combiné modèles, réchauffement observé et autres sources. Les ingénieurs doivent utiliser les fourchettes évaluées, ou un sous-ensemble cohérent, pas une moyenne brute.")},
  {l:"icons",h:_("Reading IPCC words","Lire les mots du GIEC"),items:[
   F("check","Virtually certain","Quasi certain","99–100 %","99–100 %"),F("check","Very likely","Très probable","90–100 %","90–100 %"),F("target","Likely","Probable","66–100 %","66–100 %"),F("scale","About as likely as not","Aussi probable qu’improbable","33–66 %","33–66 %")]}]},
 {k:"match",q:_("Match each IPCC term with its probability.","Associez chaque terme du GIEC à sa probabilité."),
  pairs:_([["Very likely","90–100 %"],["Likely","66–100 %"],["About as likely as not","33–66 %"],["Unlikely","0–33 %"]],[["Très probable","90–100 %"],["Probable","66–100 %"],["Aussi probable qu’improbable","33–66 %"],["Improbable","0–33 %"]]),
  w:_("“Likely” leaves up to a one-in-three chance of being outside the range: not enough for a safety-critical design value.","« Probable » laisse jusqu’à une chance sur trois d’être hors fourchette : insuffisant pour une valeur de sûreté.")},
 {k:"mcq",q:_("For the port’s design to 2035, which uncertainty matters most?","Pour la conception du port à l’horizon 2035, quelle incertitude compte le plus ?"),
  o:_(["Natural variability, such as El Niño cycles","The choice of emissions scenario","The number of models in the ensemble","The base period used to define pre-industrial"],["La variabilité naturelle, comme El Niño","Le choix du scénario d’émissions","Le nombre de modèles de l’ensemble","La période de référence préindustrielle"]),a:0,
  w:_("Scenarios barely diverge before 2040. By 2080 the scenario choice dominates.","Les scénarios divergent peu avant 2040. En 2080, le choix du scénario domine.")}
 ]},

{id:"e1m5l2",min:13,t:_("From global models to a local design value","Des modèles mondiaux à une valeur locale de conception"),
 goals:_(["Explain why raw model output is biased locally","Apply the delta-change method","Apply a ratio correction for rainfall"],["Expliquer pourquoi les sorties brutes sont biaisées localement","Appliquer la méthode des écarts","Appliquer une correction en ratio pour la pluie"]),
 steps:[
 {k:"vis",v:"deck",h:_("Models get the change better than the level","Les modèles saisissent mieux le changement que le niveau"),slides:[
  {l:"compare",neutral:true,h:_("Two ways to localise","Deux façons de localiser"),
   left:{h:_("Dynamical downscaling","Descente d’échelle dynamique"),items:_(["A regional model at a few km","Captures coasts and mountains","Expensive, few runs"],["Un modèle régional à quelques km","Restitue côtes et reliefs","Coûteux, peu de simulations"])},
   right:{h:_("Statistical correction","Correction statistique"),items:_(["Observed data + model change","Cheap, many scenarios","Assumes the bias stays constant"],["Observations + changement modélisé","Peu coûteux, nombreux scénarios","Suppose un biais constant"])}},
  {l:"flow",h:_("The delta-change method","La méthode des écarts"),steps:[
   {h:_("Observed today","Observé aujourd’hui"),p:_("Station record, e.g. hottest days.","Relevés de station, par ex. jours les plus chauds.")},
   {h:_("Model change","Changement modélisé"),p:_("Model future minus model historical.","Futur modélisé moins historique modélisé.")},
   {h:_("Add, or multiply","Ajouter, ou multiplier"),p:_("Add for temperature; multiply by the ratio for rainfall.","Ajouter pour la température ; multiplier par le ratio pour la pluie.")}]}]},
 {k:"num",q:_("The station’s mean annual hottest day is 34.0 °C. The model gives 31.5 °C historically and 33.8 °C for 2050. What design value does the delta method give, in °C? (One decimal.)","Le jour le plus chaud moyen de la station vaut 34,0 °C. Le modèle donne 31,5 °C en historique et 33,8 °C en 2050. Quelle valeur donne la méthode des écarts, en °C ? (Une décimale.)"),a:36.3,tol:0.05,unit:"°C",
  w:_("Change = 33.8 − 31.5 = 2.3 °C; 34.0 + 2.3 = 36.3 °C. Using the raw 33.8 °C would have under-designed by 2.5 °C.","Écart = 33,8 − 31,5 = 2,3 °C ; 34,0 + 2,3 = 36,3 °C. Prendre 33,8 °C brut aurait sous-dimensionné de 2,5 °C.")},
 {k:"num",q:_("Observed 100-year rainfall is 80 mm. The model gives 85 mm historically and 95 mm in 2070. With a ratio correction, what is the design value, in mm? (One decimal.)","La pluie centennale observée vaut 80 mm. Le modèle donne 85 mm en historique et 95 mm en 2070. Avec une correction en ratio, quelle est la valeur de conception, en mm ? (Une décimale.)"),a:89.4,tol:0.1,unit:"mm",
  w:_("95/85 = 1.118; 80 × 1.118 = 89.4 mm. Rainfall uses ratios because it cannot go negative.","95/85 = 1,118 ; 80 × 1,118 = 89,4 mm. La pluie utilise des ratios car elle ne peut pas être négative.")},
 {k:"mcq",q:_("Why not use the model’s raw 33.8 °C directly?","Pourquoi ne pas utiliser directement les 33,8 °C bruts du modèle ?"),
  o:_(["Its local level is biased; its change is reliable","Models always overestimate local temperatures","Station data is always less accurate than models","Raw output is only valid for SSP5-8.5"],["Le modèle porte un biais local ; son changement est plus fiable que son niveau","Les modèles surestiment toujours les températures locales","Les relevés de station sont toujours moins précis","Les sorties brutes ne valent que pour SSP5-8.5"]),a:0,
  w:_("Here the model is 2.5 °C too cool today. Corrections assume the bias stays similar in the future: state that assumption.","Ici le modèle est trop froid de 2,5 °C aujourd’hui. Les corrections supposent un biais stable : dites-le.")}
 ]},

{id:"e1m5l3",min:20,t:_("Problem set 5: uncertainty and local values","Série d’exercices 5 : incertitude et valeurs locales"),
 goals:ps(["Correct model output for local bias","Carry a range, not a point","Choose the right percentile"],["Corriger les sorties de modèles du biais local","Porter une fourchette, pas un point","Choisir le bon centile"]),
 steps:[
 formulas(_("Formulas for this set","Formules de cette série"),[
  F("target","Temperature","Température","Future = observed + (model future − model historical)","Futur = observé + (futur modélisé − historique modélisé)"),
  F("leaf","Rainfall","Pluie","Future = observed × (model future / model historical)","Futur = observé × (futur modélisé / historique modélisé)"),
  F("scale","Equilibrium warming","Réchauffement d’équilibre","ΔT = ECS × ΔF / 3.7","ΔT = ECS × ΔF / 3,7")]),
 {k:"num",q:_("Problem 1. Observed heatwave peak 38.2 °C; model historical 36.0 °C, model 2060 39.1 °C. Design value, in °C? (One decimal.)","Problème 1. Pic de canicule observé 38,2 °C ; modèle historique 36,0 °C, modèle 2060 39,1 °C. Valeur de conception, en °C ? (Une décimale.)"),a:41.3,tol:0.05,unit:"°C",w:_("39.1 − 36.0 = 3.1; 38.2 + 3.1 = 41.3 °C.","39,1 − 36,0 = 3,1 ; 38,2 + 3,1 = 41,3 °C.")},
 {k:"num",q:_("Problem 2. Observed 10-year rainfall 55 mm; model 50 mm then 58 mm. Design value, in mm? (One decimal.)","Problème 2. Pluie décennale observée 55 mm ; modèle 50 mm puis 58 mm. Valeur de conception, en mm ? (Une décimale.)"),a:63.8,tol:0.1,unit:"mm",w:_("58/50 = 1.16; 55 × 1.16 = 63.8 mm.","58/50 = 1,16 ; 55 × 1,16 = 63,8 mm.")},
 {k:"num",q:_("Problem 3. With CO₂ forcing of 2.21 W/m², what equilibrium warming does the upper end of the likely ECS range (4 °C) imply, in °C? (Two decimals.)","Problème 3. Avec un forçage du CO₂ de 2,21 W/m², quel réchauffement d’équilibre implique le haut de la fourchette probable de l’ECS (4 °C), en °C ? (Deux décimales.)"),a:2.39,tol:0.02,unit:"°C",w:_("4 × 2.21 / 3.7 = 2.39 °C, against 1.49 °C at the lower end (2.5 °C). The range matters more than the best estimate.","4 × 2,21 / 3,7 = 2,39 °C, contre 1,49 °C en bas de fourchette (2,5 °C). La fourchette compte plus que la meilleure estimation.")},
 {k:"mcq",q:_("Problem 4. Five corrected models give 2060 heat peaks of 40.6, 41.0, 41.3, 41.9 and 43.5 °C. Which value suits the design of a hospital cooling system?","Problème 4. Cinq modèles corrigés donnent des pics 2060 de 40,6, 41,0, 41,3, 41,9 et 43,5 °C. Quelle valeur convient au refroidissement d’un hôpital ?"),
  o:_(["An upper value such as 41.9–43.5 °C, as failure is critical","The lowest, 40.6 °C, to limit equipment cost","The median, 41.3 °C, as for any asset","An average of 40.6 and 43.5 °C"],["Une valeur haute, 41,9 à 43,5 °C, la défaillance étant critique","La plus basse, 40,6 °C, pour limiter le coût","La médiane, 41,3 °C, comme pour tout ouvrage","La moyenne de 40,6 et 43,5 °C"]),a:0,w:_("The percentile follows the consequence of failure: median for a car park, upper end for a hospital.","Le centile suit la conséquence de la défaillance : médiane pour un parking, haut de fourchette pour un hôpital.")}
 ]}
],
quiz:[
 {q:_("Which uncertainty dominates by 2080?","Quelle incertitude domine en 2080 ?"),o:_(["The emissions scenario","Natural variability","Station accuracy","Rounding"],["Le scénario d’émissions","La variabilité naturelle","La précision des stations","Les arrondis"]),a:0,w:_("Scenarios diverge after mid-century.","Les scénarios divergent après le milieu du siècle.")},
 {q:_("“Likely” in IPCC terms means…","« Probable » au sens du GIEC signifie…"),o:_(["66–100 %","90–100 %","33–66 %","50 % exactly"],["66–100 %","90–100 %","33–66 %","50 % exactement"]),a:0,w:_("Calibrated language.","Vocabulaire calibré.")},
 {q:_("The delta method adds to observations…","La méthode des écarts ajoute aux observations…"),o:_(["The modelled change","The model’s raw level","The global average","The SSP number"],["Le changement modélisé","Le niveau brut du modèle","La moyenne mondiale","Le numéro du SSP"]),a:0,w:_("Future minus historical, from the same model.","Futur moins historique, du même modèle.")},
 {q:_("Rainfall corrections use ratios because rainfall…","Les corrections de pluie utilisent des ratios car la pluie…"),o:_(["Cannot go below zero","Is always overestimated","Has no trend","Is measured in °C"],["Ne peut pas être négative","Est toujours surestimée","N’a pas de tendance","Se mesure en °C"]),a:0,w:_("Adding a negative change could give negative rain.","Ajouter un écart négatif pourrait donner une pluie négative.")}
]});

/* ---------- Module 6: from science to decisions and disclosure ---------- */
C.modules.push({id:"e1m6",t:_("From science to decisions and disclosure","De la science aux décisions et à la publication"),
lessons:[
{id:"e1m6l1",min:12,t:_("Scenarios for strategy and disclosure","Les scénarios pour la stratégie et la publication"),
 goals:_(["Tell IPCC physical scenarios from NGFS transition scenarios","Pair them for an IFRS S2 analysis","Avoid the common mismatches"],["Distinguer scénarios physiques du GIEC et scénarios de transition du NGFS","Les associer pour une analyse IFRS S2","Éviter les incohérences courantes"]),
 steps:[
 {k:"vis",v:"deck",h:_("Two families of scenarios","Deux familles de scénarios"),slides:[
  {l:"compare",neutral:true,h:_("Who uses what","Qui utilise quoi"),
   left:{h:_("IPCC SSPs","SSP du GIEC"),items:_(["Physical climate: temperature, sea level, extremes","Used for asset design and physical risk","Horizon to 2100 and beyond"],["Climat physique : température, mer, extrêmes","Pour la conception et le risque physique","Horizon 2100 et au-delà"])},
   right:{h:_("NGFS scenarios","Scénarios NGFS"),items:_(["Policy and economy: carbon prices, energy mix, GDP","Used for transition risk by banks and companies","Orderly, disorderly, hot house world"],["Politiques et économie : prix du carbone, mix, PIB","Pour le risque de transition, banques et entreprises","Ordonné, désordonné, monde réchauffé"])}},
  {l:"icons",h:_("Pairing them consistently","Les associer avec cohérence"),items:[
   F("leaf","Net Zero 2050","Net Zero 2050","High carbon prices, low physical risk: pair with SSP1-1.9 or SSP1-2.6.","Prix du carbone élevés, faible risque physique : avec SSP1-1.9 ou SSP1-2.6."),
   F("alert","Delayed transition","Transition retardée","Late, abrupt policy: pair with SSP2-4.5.","Politique tardive et brutale : avec SSP2-4.5."),
   F("factory","Current policies","Politiques actuelles","Little transition cost, high physical risk: pair with SSP3-7.0 or SSP5-8.5.","Peu de coût de transition, fort risque physique : avec SSP3-7.0 ou SSP5-8.5.")]}]},
 {k:"mcq",q:_("A client’s IFRS S2 draft combines the NGFS Net Zero 2050 carbon price with SSP5-8.5 flood maps. What is wrong?","Le projet IFRS S2 d’un client combine le prix du carbone Net Zero 2050 du NGFS avec des cartes d’inondation SSP5-8.5. Quel est le problème ?"),
  o:_(["The two worlds contradict each other","Nothing: combining the worst of both is prudent","NGFS scenarios cannot be used in IFRS S2","SSP5-8.5 has no flood data"],["Les deux mondes se contredisent","Rien : cumuler le pire des deux est prudent","Les scénarios NGFS sont interdits dans IFRS S2","SSP5-8.5 n’a pas de données d’inondation"]),a:0,
  w:_("A stress test can combine extremes deliberately, but then it must say so. As a central analysis, it double-counts.","Un test de résistance peut cumuler les extrêmes à dessein, mais doit l’annoncer. Comme analyse centrale, c’est un double comptage.")},
 {k:"sort",q:_("Physical or transition input?","Donnée physique ou de transition ?"),cats:_(["Physical (SSP)","Transition (NGFS)"],["Physique (SSP)","Transition (NGFS)"]),
  items:[[_("Carbon price in 2035","Prix du carbone en 2035"),1],[_("100-year flood depth at a warehouse","Hauteur de crue centennale sur un entrepôt"),0],[_("Share of electric trucks in 2040","Part des camions électriques en 2040"),1],[_("Number of days above 35 °C","Nombre de jours au-dessus de 35 °C"),0]],
  w:_("Each family answers its own question; the analysis states which pair it uses.","Chaque famille répond à sa question ; l’analyse indique la paire utilisée.")}
 ]},

{id:"e1m6l2",min:13,t:_("Deciding under uncertainty: adaptive pathways","Décider dans l’incertitude : les trajectoires adaptatives"),
 goals:_(["Compute an expected annual damage","Set a decision point instead of a single design","Explain the value of keeping options open"],["Calculer un dommage annuel attendu","Fixer un point de décision plutôt qu’une conception unique","Expliquer la valeur de garder des options"]),
 steps:[
 {k:"vis",v:"deck",h:_("Build for today, prepare for tomorrow","Construire pour aujourd’hui, préparer demain"),slides:[
  {l:"big",kick:_("Expected annual damage","Dommage annuel attendu"),big:_("EAD = annual probability × damage","DAA = probabilité annuelle × dommage"),sub:_("A €20 m flood with a 1 % annual chance costs €0.2 m a year on average. If warming makes it a 4 % chance, the average cost becomes €0.8 m a year.","Une crue à 20 M€ avec 1 % de chances par an coûte en moyenne 0,2 M€ par an. Si le réchauffement porte la probabilité à 4 %, ce coût moyen passe à 0,8 M€ par an.")},
  {l:"flow",h:_("An adaptive pathway for the quay","Une trajectoire adaptative pour le quai"),steps:[
   {h:_("Now","Aujourd’hui"),p:_("Crest for SSP2-4.5; foundations for 1 m more.","Cote pour SSP2-4.5 ; fondations pour 1 m de plus.")},
   {h:_("Monitor","Suivre"),p:_("Tide gauge trend and IPCC updates every 5 years.","Tendance du marégraphe et mises à jour du GIEC tous les 5 ans.")},
   {h:_("Trigger","Déclencheur"),p:_("If the rise exceeds 6 mm a year for 10 years, start the upgrade.","Si la hausse dépasse 6 mm par an pendant 10 ans, lancer la surélévation.")},
   {h:_("Upgrade","Surélever"),p:_("Add a wall on the existing foundations.","Ajouter un mur sur les fondations existantes.")}]},
  {l:"dialog",scene:_("The board meeting","Le conseil d’administration"),lines:[
   say(LUCIA,"Why not build for the worst case now and be done with it?","Pourquoi ne pas construire pour le pire tout de suite et en finir ?"),
   you("Because it costs 40 % more today for a risk that may come in 2080, or never. Strong foundations keep that option for a fraction of the price.","Parce que cela coûte 40 % de plus aujourd’hui pour un risque qui peut venir en 2080, ou jamais. Des fondations renforcées gardent cette option pour une fraction du prix.")]}]},
 {k:"num",q:_("A substation flood would cost €20 m. Its annual chance rises from 1 % to 4 %. By how much does the expected annual damage rise, in € million? (One decimal.)","Une inondation du poste électrique coûterait 20 M€. Sa probabilité annuelle passe de 1 % à 4 %. De combien le dommage annuel attendu augmente-t-il, en M€ ? (Une décimale.)"),a:0.6,tol:0.01,unit:_("€ m/yr","M€/an"),w:_("(0.04 − 0.01) × 20 = €0.6 m a year: the most the port should spend each year, in annualised terms, to remove that extra risk.","(0,04 − 0,01) × 20 = 0,6 M€ par an : ce que le port devrait dépenser au plus chaque année, en annuité, pour supprimer ce surcroît de risque.")},
 {k:"mcq",q:_("What makes a pathway “adaptive”?","Qu’est-ce qui rend une trajectoire « adaptative » ?"),
  o:_(["Monitored triggers that decide when to take the next, prepared step","Designing for the median scenario and never revisiting it","Building for the highest scenario from day one","Waiting for scientific certainty before acting"],["Des déclencheurs suivis qui décident quand passer à l’étape suivante, préparée","Concevoir pour le scénario médian sans jamais y revenir","Construire pour le scénario le plus haut dès le premier jour","Attendre la certitude scientifique pour agir"]),a:0,
  w:_("The Thames Estuary 2100 plan is the reference example: thresholds, monitoring and options prepared in advance.","Le plan Thames Estuary 2100 en est l’exemple de référence : seuils, suivi et options préparées d’avance.")}
 ]},

{id:"e1m6l3",min:25,t:_("Problem set 6: final review","Série d’exercices 6 : révision finale"),
 goals:ps(["Run the whole chain from forcing to design value","Mix every formula of the course","Defend the answer in one sentence"],["Dérouler toute la chaîne du forçage à la valeur de conception","Mobiliser toutes les formules du cours","Défendre la réponse en une phrase"]),
 steps:[
 formulas(_("Everything in one place","Tout au même endroit"),[
  F("chart","Forcing and warming","Forçage et réchauffement","ΔF = 5.35 ln(C/280); ΔT = ECS × ΔF / 3.7","ΔF = 5,35 ln(C/280) ; ΔT = ECS × ΔF / 3,7"),
  F("target","Budgets","Budgets","TCRE 0.45 °C per 1000 GtCO₂","TCRE 0,45 °C par 1000 GtCO₂"),
  F("clock","Risk","Risque","R = 1 − (1 − 1/T)ⁿ; EAD = p × damage","R = 1 − (1 − 1/T)ⁿ ; DAA = p × dommage"),
  F("leaf","Local values","Valeurs locales","Add the change (temperature), multiply the ratio (rain)","Ajouter l’écart (température), multiplier le ratio (pluie)")]),
 {k:"num",q:_("Problem 1. CO₂ reaches 450 ppm. Forcing, in W/m²? (Two decimals.)","Problème 1. Le CO₂ atteint 450 ppm. Forçage, en W/m² ? (Deux décimales.)"),a:2.54,tol:0.02,unit:"W/m²",w:_("5.35 × ln(450/280) = 5.35 × 0.4745 = 2.54 W/m².","5,35 × ln(450/280) = 5,35 × 0,4745 = 2,54 W/m².")},
 {k:"num",q:_("Problem 2. Equilibrium warming from that forcing with ECS 3 °C, in °C? (Two decimals.)","Problème 2. Réchauffement d’équilibre de ce forçage avec une ECS de 3 °C, en °C ? (Deux décimales.)"),a:2.06,tol:0.02,unit:"°C",w:_("3 × 2.54 / 3.7 = 2.06 °C from CO₂ alone.","3 × 2,54 / 3,7 = 2,06 °C pour le seul CO₂.")},
 {k:"num",q:_("Problem 3. From 1.37 °C in 2025, what human-induced warming follows 300 GtCO₂ of further emissions, in °C? (Two decimals.)","Problème 3. Depuis 1,37 °C en 2025, quel réchauffement d’origine humaine suit 300 GtCO₂ d’émissions supplémentaires, en °C ? (Deux décimales.)"),a:1.505,tol:0.01,unit:"°C",w:_("0.45 × 0.3 = 0.135; 1.37 + 0.135 = 1.50–1.51 °C: about seven years of current emissions.","0,45 × 0,3 = 0,135 ; 1,37 + 0,135 = 1,50–1,51 °C : environ sept ans d’émissions actuelles.")},
 {k:"num",q:_("Problem 4. Chance of at least one 50-year event in a 75-year life, in percent? (One decimal.)","Problème 4. Probabilité d’au moins un événement cinquantennal sur 75 ans, en pourcentage ? (Une décimale.)"),a:78,tol:0.3,unit:"%",w:_("1 − 0.98⁷⁵ = 1 − 0.220 = 78.0 %.","1 − 0,98⁷⁵ = 1 − 0,220 = 78,0 %.")},
 {k:"num",q:_("Problem 5. A €35 m terminal flood moves from a 2 % to a 5 % annual chance. Rise in expected annual damage, in € million? (Two decimals.)","Problème 5. Une inondation de terminal à 35 M€ passe de 2 % à 5 % de probabilité annuelle. Hausse du dommage annuel attendu, en M€ ? (Deux décimales.)"),a:1.05,tol:0.01,unit:_("€ m/yr","M€/an"),w:_("0.03 × 35 = €1.05 m a year.","0,03 × 35 = 1,05 M€ par an.")},
 {k:"spot",q:_("Tap the sentences in this climate note that an expert reviewer would reject.","Touchez les phrases de cette note climat qu’un relecteur expert rejetterait."),
  sents:_(["Design values use observed station data corrected with the modelled change.","We used SSP1-1.9 only, because the client is committed to 1.5 °C.","Sea-level allowance follows the SSP2-4.5 upper value, with foundations sized for one more metre.","The multi-model mean of all CMIP6 models was used without screening.","Rainfall intensity was increased by 14 % for 2 °C of warming."],["Les valeurs de conception utilisent les relevés corrigés du changement modélisé.","Nous n’avons utilisé que SSP1-1.9, le client étant engagé pour 1,5 °C.","La marge de hausse suit la valeur haute de SSP2-4.5, avec des fondations pour un mètre de plus.","La moyenne de tous les modèles CMIP6 a été utilisée sans tri.","L’intensité des pluies a été augmentée de 14 % pour 2 °C de réchauffement."]),a:[1,3],
  w:_("A target is not a design scenario, and the raw CMIP6 mean includes models that warm too much. The other three lines are sound practice.","Un objectif n’est pas un scénario de conception, et la moyenne brute de CMIP6 inclut des modèles trop chauds. Les trois autres lignes sont de bonne pratique.")}
 ]}
],
quiz:[
 {q:_("NGFS scenarios mainly describe…","Les scénarios NGFS décrivent surtout…"),o:_(["Transition: policy, prices, economy","Sea-level rise by tide gauge","Ocean heat content","Volcanic eruptions"],["La transition et ses prix","La mer par marégraphe","La chaleur océanique","Les éruptions volcaniques"]),a:0,w:_("Physical detail comes from the IPCC.","Le détail physique vient du GIEC.")},
 {q:_("Net Zero 2050 pairs best with…","Net Zero 2050 s’associe le mieux à…"),o:_(["SSP1-1.9 or SSP1-2.6","SSP5-8.5","SSP3-7.0","No physical scenario"],["SSP1-1.9 ou SSP1-2.6","SSP5-8.5","SSP3-7.0","Aucun scénario physique"]),a:0,w:_("Low emissions, low physical risk.","Faibles émissions, faible risque physique.")},
 {q:_("Expected annual damage equals…","Le dommage annuel attendu vaut…"),o:_(["Annual probability × damage","Damage ÷ design life","Return period × damage","Damage − insurance"],["Probabilité annuelle × dommage","Dommage ÷ durée de vie","Période de retour × dommage","Dommage − assurance"]),a:0,w:_("The average yearly cost of the risk.","Le coût annuel moyen du risque.")},
 {q:_("An adaptive pathway relies on…","Une trajectoire adaptative repose sur…"),o:_(["Triggers and prepared options","A single worst-case design","Waiting for certainty","Ignoring updates"],["Des déclencheurs et des options","Une conception unique au pire","L’attente de la certitude","L’oubli des mises à jour"]),a:0,w:_("Decide in steps, prepared in advance.","Décider par étapes, préparées d’avance.")}
]});

/* ---------- Ten more exam questions ---------- */
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).e1&&window.ACAD_EXAMS.e1.push(
 {q:_("With albedo 0.29, absorbed sunlight is about…","Avec un albédo de 0,29, le soleil absorbé vaut environ…"),o:_(["242 W/m²","340 W/m²","1361 W/m²","120 W/m²"],["242 W/m²","340 W/m²","1361 W/m²","120 W/m²"]),a:0,w:_("1361/4 × 0.71.","1361/4 × 0,71.")},
 {q:_("Roughly how much does atmospheric CO₂ rise per year at 42 GtCO₂ of emissions?","De combien le CO₂ atmosphérique monte-t-il par an avec 42 GtCO₂ émises ?"),o:_(["About 2.4 ppm","About 0.2 ppm","About 24 ppm","About 42 ppm"],["Environ 2,4 ppm","Environ 0,2 ppm","Environ 24 ppm","Environ 42 ppm"]),a:0,w:_("42 × 0.45 / 7.8.","42 × 0,45 / 7,8.")},
 {q:_("A 10 % accepted risk over 60 years needs a design return period of about…","Un risque accepté de 10 % sur 60 ans exige une période de retour d’environ…"),o:_(["570 years","60 years","100 years","6,000 years"],["570 ans","60 ans","100 ans","6 000 ans"]),a:0,w:_("p = 1 − 0.9^(1/60).","p = 1 − 0,9^(1/60).")},
 {q:_("Likely global mean sea-level rise by 2100 under SSP5-8.5?","Hausse moyenne probable de la mer en 2100 sous SSP5-8.5 ?"),o:_(["0.63–1.01 m","0.05–0.15 m","2–3 m","5–7 m"],["0,63–1,01 m","0,05–0,15 m","2–3 m","5–7 m"]),a:0,w:_("IPCC AR6, relative to 1995–2014.","GIEC AR6, par rapport à 1995–2014.")},
 {q:_("Why can local sea-level rise exceed the global figure?","Pourquoi la hausse locale peut-elle dépasser le chiffre mondial ?"),o:_(["Land subsidence adds to it","Tides grow every year","Rain raises the sea","Models ignore oceans"],["La subsidence s’y ajoute","Les marées grandissent chaque année","La pluie élève la mer","Les modèles ignorent les océans"]),a:0,w:_("Relative sea level = global rise + local land motion and ocean dynamics.","Niveau relatif = hausse mondiale + mouvement du sol et dynamique océanique.")},
 {q:_("At 4 °C of warming, a 10-year hot extreme becomes…","À 4 °C, un extrême chaud décennal devient…"),o:_(["9.4 times as frequent","Twice as frequent","No more frequent","100 times as frequent"],["9,4 fois plus fréquent","Deux fois plus fréquent","Pas plus fréquent","100 fois plus fréquent"]),a:0,w:_("IPCC AR6 SPM.6.","GIEC AR6 SPM.6.")},
 {q:_("Observed 34.0 °C; model 31.5 °C then 33.8 °C. Delta-method design value?","Observé 34,0 °C ; modèle 31,5 °C puis 33,8 °C. Valeur par la méthode des écarts ?"),o:_(["36.3 °C","33.8 °C","31.5 °C","67.8 °C"],["36,3 °C","33,8 °C","31,5 °C","67,8 °C"]),a:0,w:_("34.0 + 2.3.","34,0 + 2,3.")},
 {q:_("Which uncertainty dominates projections for the next decade?","Quelle incertitude domine les projections de la prochaine décennie ?"),o:_(["Natural variability","Scenario choice","Ice-sheet collapse","Population growth"],["La variabilité naturelle","Le choix du scénario","L’effondrement des calottes","La démographie"]),a:0,w:_("Scenarios diverge later.","Les scénarios divergent plus tard.")},
 {q:_("Combining NGFS Net Zero 2050 prices with SSP5-8.5 hazards as a central case is…","Combiner les prix Net Zero 2050 et les aléas SSP5-8.5 comme cas central est…"),o:_(["Internally inconsistent","Required by IFRS S2","Best practice","Neutral"],["Incohérent","Exigé par IFRS S2","La meilleure pratique","Neutre"]),a:0,w:_("Max transition and max physical risk cannot coexist.","Transition maximale et risque physique maximal ne coexistent pas.")},
 {q:_("A flood’s chance rises from 1 % to 4 % a year on a €20 m asset. Extra expected annual damage?","La probabilité d’une crue passe de 1 % à 4 % par an sur un actif de 20 M€. Dommage annuel attendu en plus ?"),o:_(["€0.6 m","€0.2 m","€6 m","€20 m"],["0,6 M€","0,2 M€","6 M€","20 M€"]),a:0,w:_("0.03 × 20.","0,03 × 20.")}
);
})();
