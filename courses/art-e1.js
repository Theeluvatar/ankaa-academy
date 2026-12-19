/* Engraved illustrations (style B1) for course e1, Climate Science and Scenarios. Same style and placement mechanism as
   courses/art-i9.js. Case company: Ondra Engineering (port design brief). Inner labels: font size 10 or more, short words,
   inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;
const bell=(cx,s,base,h)=>{let d=`M${(cx-3.2*s).toFixed(1)} ${base}`;for(let x=-3.2;x<=3.21;x+=.2)d+=` L${(cx+x*s).toFixed(1)} ${(base-h*Math.exp(-x*x/2)).toFixed(1)}`;return d;};

/* The energy balance: 340 in, 100 reflected, 240 absorbed and emitted */
const balance=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="40" cy="40" r="16" fill="${G}"/>
<g ${sw}><circle cx="196" cy="140" r="46" ${P}/><path d="M152 128 q44 14 88 0"/></g>
<path d="M158 158 a46 46 0 0 0 76 0 a46 18 0 0 1 -76 0 Z" ${H}/>
<path d="M58 50 L156 108" stroke="${G}" stroke-width="5"/><path d="M148 100 l10 9 l-13 2" fill="none" stroke="${G}" stroke-width="2"/>
<path d="M162 102 L120 34" stroke="currentColor" stroke-width="2"/><path d="M118 46 l1 -13 l11 6" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M226 96 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16 q-6 -8 0 -16" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M220 38 l6 -8 l6 8" fill="none" stroke="currentColor" stroke-width="1.8"/>
<g ${TC} font-size="16"><text x="70" y="100" text-anchor="middle">340</text><text x="110" y="48" text-anchor="end">100</text><text x="238" y="52">240</text></g>
<g ${T} font-size="10"><text x="70" y="114" text-anchor="middle">${t.inn}</text><text x="110" y="62" text-anchor="end">${t.ref}</text>${two(238,66,t.o1,t.o2)}</g><g ${T} font-size="10" text-anchor="middle">${two(84,156,t.e1,t.e2)}</g></svg>`;

/* CO2 forcing is logarithmic: each doubling adds the same 3.7 W/m² */
const forcing=t=>{const X=c=>40+(c-200)*.24,Y=f=>170-f*16;let d="";for(let c=220;c<=1140;c+=20)d+=(d?" L":"M")+X(c).toFixed(1)+" "+Y(5.35*Math.log(c/280)).toFixed(1);
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 170 H282 M40 178 V30" ${sw}/>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M${X(560)} 170 V${Y(3.7)} H40 M${X(1120)} 170 V${Y(7.4)} H40" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="3 3"/>
<circle cx="${X(280)}" cy="170" r="4" fill="currentColor"/><circle cx="${X(560)}" cy="${Y(3.7)}" r="5" fill="${G}"/><circle cx="${X(1120)}" cy="${Y(7.4)}" r="4" fill="currentColor"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(280)}" y="190">280</text><text x="${X(560)}" y="190">560</text><text x="${X(1120)}" y="190">1120</text><text x="200" y="204">${t.x}</text></g>
<g ${T} font-size="10" text-anchor="end"><text x="36" y="${Y(3.7)+4}">3${t.d}7</text><text x="36" y="${Y(7.4)+4}">7${t.d}4</text></g>
<text x="${X(560)+8}" y="${Y(3.7)+18}" ${T} font-size="10" fill="${G}">${t.dbl}</text></svg>`;};

/* The remaining budget drains fast */
const budget=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M66 40 h120 l-10 120 h-100 Z" ${P}/></g>
<path d="M75 110 h102 l-4 50 h-94 Z" fill="${G}" opacity=".85"/>
<path d="M180 40 h6 l-10 120 h-6 Z" ${H}/>
<g ${sw}><path d="M150 160 v12 h28 v8"/><path d="M170 172 h16"/></g>
${[190,200,192].map((y,i)=>`<path d="M178 ${y-6+i*0} q3 5 0 8 q-3 -3 0 -8 Z" fill="${G}"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="126" y="132" fill="#FBF6EE">${t.left1}</text><text x="126" y="146" fill="#FBF6EE">${t.left2}</text>${two(240,176,t.d1,t.d2)}<text x="126" y="30">${t.cap}</text></g></svg>`;

/* A small shift in the mean, many more extremes */
const shift=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="${bell(120,30,160,100)}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3"/>
<path d="M224 160 L224 ${(160-100*Math.exp(-Math.pow((224-150)/30,2)/2)).toFixed(1)} ${(()=>{let d="";for(let x=224;x<=246;x+=2)d+=` L${x} ${(160-100*Math.exp(-Math.pow((x-150)/30,2)/2)).toFixed(1)}`;return d;})()} L246 160 Z" fill="${G}"/>
<path d="${bell(150,30,160,100)}" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M14 160 H286" ${sw}/>
<path d="M224 40 V160" stroke="currentColor" stroke-width="1.4"/>
<path d="M120 52 H150" stroke="${G}" stroke-width="1.6"/><path d="M144 47 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.6"/>
<g ${T} font-size="10"><text x="135" y="42" text-anchor="middle">${t.sh}</text><text x="230" y="52">${t.lv1}</text><text x="230" y="65">${t.lv2}</text><text x="252" y="148" fill="${G}">${t.ext}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="180">${t.x}</text></g></svg>`;

/* Clausius-Clapeyron: warmer air holds more water */
const rain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M96 98 a24 24 0 0 1 30 -32 a32 32 0 0 1 60 6 a22 22 0 0 1 8 42 h-92 a18 18 0 0 1 -6 -16 Z" ${P}/></g>
<path d="M102 114 h92 a22 22 0 0 0 6 -8 h-100 Z" ${H}/>
${[[116,136],[140,146],[164,136],[188,146],[128,166],[152,174],[176,166]].map(([x,y])=>`<path d="M${x} ${y-8} q5 8 0 12 q-5 -4 0 -12 Z" fill="${G}"/>`).join("")}
<g ${sw}><rect x="34" y="54" width="14" height="96" rx="7" ${P}/><circle cx="41" cy="156" r="12" ${P}/></g>
<path d="M41 150 V78" stroke="${G}" stroke-width="5" stroke-linecap="round"/><circle cx="41" cy="156" r="8" fill="${G}"/>
<g ${TC} font-size="18" text-anchor="middle"><text x="250" y="96">+7 %</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="250" y="112">${t.per}</text>${two(250,150,t.r1,t.r2)}</g></svg>`;

/* Three sources of uncertainty, with the scenario widening after 2050 */
const plume=t=>{const X=y=>40+(y-2025)*2.6;const fan=(w0,w1,y0)=>`M${X(2025)} ${y0-w0} C${X(2050)} ${y0-w0-w1*.3} ${X(2080)} ${y0-w1*.7-30} ${X(2100)} ${y0-w1-34} L${X(2100)} ${y0+w1-34} C${X(2080)} ${y0+w1*.7-30} ${X(2050)} ${y0+w0+w1*.3} ${X(2025)} ${y0+w0} Z`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="${fan(6,58,140)}" fill="${G}" opacity=".85"/>
<path d="${fan(6,26,140)}" ${P}/><path d="${fan(6,26,140)}" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="${fan(5,8,140)}" ${H}/><path d="${fan(5,8,140)}" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M30 180 H${X(2100)+8} M40 184 V24" ${sw}/>
<path d="M${X(2050)} 176 V184" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(2025)}" y="198">2025</text><text x="${X(2050)}" y="198">2050</text><text x="${X(2100)}" y="198">2100</text></g>
<g ${T} font-size="10"><text x="${X(2100)-6}" y="36" text-anchor="end" fill="${G}">${t.sc}</text></g></svg>`;};

/* An adaptive quay: build for today, prepare the foundations */
const quay=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 120 C40 114 60 126 86 120 C112 114 120 122 140 120" fill="none" stroke="${G}" stroke-width="1.6"/>
<path d="M14 124 H140 V186 H14 Z" ${H} opacity=".5"/>
<g ${sw}><path d="M140 94 V186 H236 V94 Z" ${P}/><path d="M140 186 V200 H236 V186"/></g>
<path d="M140 62 V94 H236 V62" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3"/>
<path d="M140 186 h96 v14 h-96 Z" fill="${G}" opacity=".6"/>
<g ${sw}><path d="M272 186 V100 M264 112 h16 M264 128 h16 M264 144 h16"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="188" y="82">${t.up}</text><text x="188" y="146">${t.now1}</text><text x="188" y="159">${t.now2}</text><text x="60" y="108">${t.sea}</text></g>
<g ${T} font-size="10" text-anchor="end">${two(288,40,t.tr1,t.tr2,` fill="${G}"`)}</g>
<text x="188" y="197" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="10" fill="#FBF6EE">${t.fd}</text></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 e1balance:BI(balance,{alt:"The Sun sends 340 W/m² to Earth; 100 is reflected, 240 absorbed and radiated back to space as infrared",inn:"in, W/m²",ref:"reflected",o1:"emitted as",o2:"infrared",e1:"−18 °C without",e2:"greenhouse; 15 °C real"},{alt:"Le Soleil envoie 340 W/m² à la Terre ; 100 sont réfléchis, 240 absorbés puis réémis vers l’espace en infrarouge",inn:"entrant, W/m²",ref:"réfléchi",o1:"émis en",o2:"infrarouge",e1:"−18 °C sans effet",e2:"de serre ; 15 °C réels"}),
 e1forcing:BI(forcing,{alt:"Forcing against CO₂ concentration: a curve that flattens; 280 to 560 ppm adds 3.7 W/m², 560 to 1120 adds another 3.7",x:"CO₂ (ppm)",d:".",dbl:"each doubling: +3.7 W/m²"},{alt:"Le forçage en fonction du CO₂ : une courbe qui s’aplatit ; de 280 à 560 ppm, +3,7 W/m², de 560 à 1120, encore +3,7",x:"CO₂ (ppm)",d:",",dbl:"chaque doublement : +3,7 W/m²"}),
 e1budget:BI(budget,{alt:"A bucket holding the remaining CO₂ budget for 1.5 °C at 50 % chance, 130 GtCO₂ from the start of 2026, draining at about 42 GtCO₂ a year",left1:"130 GtCO₂",left2:"left",d1:"≈ 42 GtCO₂",d2:"a year out",cap:"1.5 °C, 50 % chance, from 2026"},{alt:"Un seau qui contient le budget CO₂ restant pour 1,5 °C à 50 % de chances, 130 GtCO₂ depuis début 2026, qui se vide d’environ 42 GtCO₂ par an",left1:"130 GtCO₂",left2:"restants",d1:"≈ 42 GtCO₂",d2:"par an",cap:"1,5 °C, 50 % de chances, depuis 2026"}),
 e1shift:BI(shift,{alt:"Two bell curves of water level: the new one shifted slightly right of the old; the gold area beyond the old 100-year level grows much larger",sh:"small shift",lv1:"old 100-",lv2:"year level",ext:"more",x:"water level →"},{alt:"Deux courbes en cloche du niveau d’eau : la nouvelle légèrement décalée à droite de l’ancienne ; la surface dorée au-delà de l’ancien niveau centennal grandit fortement",sh:"petit décalage",lv1:"ancien niveau",lv2:"centennal",ext:"plus",x:"niveau d’eau →"}),
 e1rain:BI(rain,{alt:"A thermometer beside a cloud heavy with gold raindrops: about 7 % more water vapour per degree of warming",per:"water vapour per °C",r1:"10-year rain:",r2:"+14 % at 2 °C"},{alt:"Un thermomètre à côté d’un nuage chargé de gouttes dorées : environ 7 % de vapeur d’eau en plus par degré",per:"de vapeur par °C",r1:"pluie décennale :",r2:"+14 % à 2 °C"}),
 e1plume:BI(plume,{alt:"A fan of possible warming from 2025 to 2100: a narrow hatched band for natural variability, a wider band for model response, and a widest gold band for the scenario, which dominates after 2050",sc:"scenario"},{alt:"Un éventail de réchauffements possibles de 2025 à 2100 : une bande étroite hachurée pour la variabilité naturelle, une plus large pour la réponse des modèles, et la plus large, dorée, pour le scénario, qui domine après 2050",sc:"scénario"}),
 e1quay:BI(quay,{alt:"A quay wall built to the SSP2-4.5 crest, with a dashed outline of a later raise and gold foundations sized for 1 m more; a tide gauge beside it",up:"later raise",now1:"crest for",now2:"SSP2-4.5",sea:"sea",tr1:"trigger: >6 mm",tr2:"a year, 10 years",fd:"foundations: +1 m"},{alt:"Un mur de quai construit à la cote SSP2-4.5, avec le contour en pointillés d’une surélévation future et des fondations dorées dimensionnées pour 1 m de plus ; un marégraphe à côté",up:"surélévation",now1:"cote pour",now2:"SSP2-4.5",sea:"mer",tr1:"seuil : >6 mm",tr2:"par an, 10 ans",fd:"fondations : +1 m"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{e1:[
 ["e1m1l1",0,2,{l:"art",art:"e1balance",h:_("What comes in must go out","Ce qui entre doit ressortir"),p:_("Of 340 W/m² of sunlight, about 100 is reflected and 240 absorbed. At equilibrium Earth radiates the same 240 as infrared. Without greenhouse gases that balance would sit at −18 °C; the real average is 15 °C.","Sur 340 W/m² de soleil, environ 100 sont réfléchis et 240 absorbés. À l’équilibre, la Terre réémet ces 240 en infrarouge. Sans gaz à effet de serre, l’équilibre serait à −18 °C ; la moyenne réelle est de 15 °C.")}],
 ["e1m1l2",0,1,{l:"art",art:"e1forcing",h:_("Each doubling adds the same","Chaque doublement ajoute autant"),p:_("ΔF = 5.35 ln(C/280). Going from 280 to 560 ppm adds 3.7 W/m²; going on to 1120 ppm adds another 3.7. Each ppm counts a little less, but emissions keep adding up.","ΔF = 5,35 ln(C/280). Passer de 280 à 560 ppm ajoute 3,7 W/m² ; aller jusqu’à 1120 ppm en ajoute encore 3,7. Chaque ppm compte un peu moins, mais les émissions s’additionnent.")}],
 ["e1m2l1",0,3,{l:"art",art:"e1budget",h:_("A small budget, a big outflow","Un petit budget, un gros débit"),p:_("From the start of 2026, about 130 GtCO₂ remain for a 50 % chance of 1.5 °C. The world emits about 42 GtCO₂ a year.","Depuis début 2026, il reste environ 130 GtCO₂ pour 50 % de chances de rester à 1,5 °C. Le monde émet environ 42 GtCO₂ par an.")}],
 ["e1m4l1",0,2,{l:"art",art:"e1shift",h:_("The tail moves more than the middle","La queue bouge plus que le centre"),p:_("A small rise in mean sea level shifts the whole distribution. The water level that was a once-a-century extreme is crossed far more often, and the port’s design value moves with it.","Une petite hausse du niveau moyen décale toute la distribution. Le niveau d’eau qui était un extrême centennal est dépassé bien plus souvent, et la valeur de calcul du port bouge avec lui.")}],
 ["e1m4l2",0,2,{l:"art",art:"e1rain",h:_("Warmer air, heavier downpours","Air plus chaud, averses plus fortes"),p:_("Air holds about 7 % more water vapour per degree. At 2 °C of warming, a 10-year daily rainfall is about 14 % wetter and 1.7 times as frequent: the drainage has to follow.","L’air contient environ 7 % de vapeur d’eau en plus par degré. À 2 °C de réchauffement, une pluie journalière décennale est environ 14 % plus forte et 1,7 fois plus fréquente : le drainage doit suivre.")}],
 ["e1m5l1",0,1,{l:"art",art:"e1plume",h:_("Which uncertainty matters when","Quelle incertitude compte, et quand"),p:_("Natural variability dominates the next few years, model response the middle decades, and after 2050 the biggest unknown is what humanity emits.","La variabilité naturelle domine les prochaines années, la réponse des modèles les décennies du milieu, et après 2050 la grande inconnue est ce que l’humanité émettra.")}],
 ["e1m6l2",0,2,{l:"art",art:"e1quay",h:_("Build now, prepare for later","Construire maintenant, préparer la suite"),p:_("The crest is built for SSP2-4.5 and the foundations for 1 m more. If the tide gauge shows a rise above 6 mm a year for 10 years, the upgrade starts.","La cote est construite pour SSP2-4.5 et les fondations pour 1 m de plus. Si le marégraphe montre une hausse de plus de 6 mm par an pendant 10 ans, la surélévation démarre.")}]
]});
})();
