/* Engraved illustrations (style B1) for course e4, Fuels and Low-Carbon Industry. Same style and placement mechanism as
   courses/art-i9.js. Case company: Ondra Engineering (industrial cluster). Inner labels: font size 10 or more, short words,
   inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const PT='font-family="Manrope,sans-serif" font-weight="700" fill="#FBF6EE"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Burning methane: 1 kg in, 2.75 kg of CO2 out */
const methane=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 60 V150" ${sw}/><path d="M138 160 h24 l-12 -10 Z" ${P} stroke="currentColor" stroke-width="1.3"/>
<path d="M60 54 L240 86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
<g ${sw}><circle cx="78" cy="34" r="14" ${P}/></g><g ${sw}>${[[66,22],[90,22],[66,46],[90,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" ${P}/>`).join("")}</g>
<g>${[[196,58],[222,54],[248,58],[210,72],[236,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${G}"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="78" y="38">C</text></g>
<g font-family="Manrope,sans-serif" font-weight="800" fill="${G}" font-size="14" text-anchor="middle"><text x="78" y="88">1 kg</text><text x="222" y="118">2${t.d}75 kg</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="78" y="102">${t.ch4}</text><text x="222" y="132">CO₂</text><text x="150" y="186">${t.why}</text></g></svg>`;

/* Calcination: the CO2 comes out of the rock */
const calc=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 150 L250 110 L254 128 L44 168 Z" ${P}/></g>
<path d="M44 168 L254 128 L256 138 L46 178 Z" ${H}/>
<g ${sw}>${[[60,132],[80,128],[100,124]].map(([x,y])=>`<path d="M${x} ${y} l8 -8 l10 2 l2 9 l-10 5 Z" ${P}/>`).join("")}</g>
<g ${sw}>${[[200,108],[220,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" ${P}/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round">${[130,150,170].map(x=>`<path d="M${x} 110 q-6 -12 0 -24 q6 -12 0 -24"/>`).join("")}</g>
<path d="M150 40 l-6 8 h12 Z" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="80" y="104">${t.lime1}</text><text x="210" y="90">${t.lime2}</text><text x="150" y="26" fill="${G}">${t.co2}</text><text x="150" y="196">${t.k}</text></g>
<g ${TC} font-size="15" text-anchor="middle"><text x="80" y="118">100 g</text><text x="210" y="76">56 g</text><text x="180" y="48">44 g</text></g></svg>`;

/* Hydrogen direct reduction: water, not CO2, out of the top */
const dri=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M120 36 h60 l10 120 h-80 Z" ${P}/></g>
<path d="M174 36 h6 l10 120 h-6 Z" ${H}/>
<g ${sw}>${[[136,60],[156,64],[146,82],[164,90],[134,104]].map(([x,y])=>`<path d="M${x} ${y} l7 -5 l8 3 l-1 8 l-9 2 Z" ${P}/>`).join("")}</g>
<rect x="116" y="156" width="68" height="16" fill="currentColor"/>
<g fill="none" stroke="${G}" stroke-width="2"><path d="M40 140 H112"/><path d="M106 134 l6 6 l-6 6"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${[136,150,164].map(x=>`<path d="M${x} 32 q-4 -6 0 -12 q4 -6 0 -12"/>`).join("")}</g>
<g ${T} font-size="10"><text x="40" y="132" fill="${G}">${t.h2}</text><text x="196" y="22">${t.w}</text><text x="196" y="70">${t.ore}</text><text x="196" y="168">${t.fe}</text></g>
<text x="76" y="166" text-anchor="middle" ${TC} font-size="16">${t.kg}</text>
<text x="76" y="180" text-anchor="middle" ${T} font-size="10">${t.per}</text></svg>`;

/* A heat pump: a little electricity moves a lot of heat */
const hp=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="116" y="70" width="68" height="70" rx="4" ${P}/><circle cx="150" cy="105" r="18"/><path d="M150 87 v36 M132 105 h36"/></g>
<path d="M150 30 V66" stroke="${G}" stroke-width="4"/><path d="M144 58 l6 8 l6 -8" fill="none" stroke="${G}" stroke-width="2"/>
<path d="M30 92 H112 M30 118 H112" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<path d="M188 84 H270 M188 105 H270 M188 126 H270" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="M262 76 l10 8 l-10 8" fill="none" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="22" fill="${G}">${t.el}</text><text x="70" y="146">${t.amb1}</text><text x="70" y="159">${t.amb2}</text><text x="230" y="150" fill="${G}">${t.out}</text><text x="150" y="190">${t.cop}</text></g></svg>`;

/* Waste heat: an exhaust cooled from 350 to 150 °C */
const waste=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 70 H100 M30 110 H100 M200 70 H270 M200 110 H270"/><rect x="100" y="50" width="100" height="80" ${P}/></g>
<path d="M194 50 h6 v80 h-6 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1">${[0,1,2,3,4,5,6].map(i=>`<path d="M${112+i*12} 56 V124"/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="2"><path d="M150 186 V136"/><path d="M144 144 l6 -8 l6 8"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="64" y="96">350 °C</text><text x="236" y="96">150 °C</text><text x="64" y="58">${t.ex}</text><text x="150" y="40">10 kg/s</text></g>
<text x="214" y="176" text-anchor="middle" ${TC} font-size="17">2${t.k}200 kW</text>
<text x="214" y="192" text-anchor="middle" ${T} font-size="10">${t.rec}</text></svg>`;

/* The affinity law: 80 % speed, 51 % power */
const fan=t=>{const X=s=>40+s*220,Y=p=>176-p*140;let d="";for(let s=0;s<=1.001;s+=.05)d+=(d?" L":"M")+X(s).toFixed(1)+" "+Y(s*s*s).toFixed(1);
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 176 H272 M40 182 V26" ${sw}/>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M${X(.8)} 176 V${Y(.512)} H40" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="${X(.8)}" cy="${Y(.512)}" r="5" fill="${G}"/>
<path d="M${X(1)} 176 V${Y(1)} H40" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="3 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(.8)}" y="194" fill="${G}">80 %</text><text x="${X(1)}" y="194">100 %</text><text x="150" y="206">${t.sp}</text></g>
<g ${T} font-size="10" text-anchor="end"><text x="36" y="${Y(.512)+4}" fill="${G}">51 %</text><text x="36" y="${Y(1)+4}">100 %</text></g>
<text x="${X(.8)-10}" y="${Y(.512)-10}" text-anchor="end" ${T} font-size="10">${t.pw}</text></svg>`;};

/* A carbon contract for difference: the state tops up to the strike price */
const ccfd=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="70" y="56" width="60" height="70" fill="${G}" opacity=".85"/>
<g ${sw}><rect x="70" y="126" width="60" height="44" ${P}/></g>
<rect x="190" y="38" width="60" height="18" fill="currentColor" opacity=".35"/>
<g ${sw}><rect x="190" y="56" width="60" height="114" ${P}/></g>
<path d="M50 56 H272" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 3"/>
<path d="M30 170 H280" ${sw}/>
<g ${T} font-size="10"><text x="30" y="46">${t.strike}</text></g>
<g ${PT} font-size="10" text-anchor="middle">${two(100,88,t.st1,t.st2)}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="100" y="152">${t.mk}</text><text x="100" y="188">${t.low}</text><text x="220" y="188">${t.high}</text>${two(220,104,t.pb1,t.pb2)}</g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 e4methane:BI(methane,{alt:"A balance: 1 kg of methane on the light side, 2.75 kg of CO₂ on the heavy side",d:".",ch4:"methane",why:"the oxygen comes from the air"},{alt:"Une balance : 1 kg de méthane du côté léger, 2,75 kg de CO₂ du côté lourd",d:",",ch4:"méthane",why:"l’oxygène vient de l’air"}),
 e4calc:BI(calc,{alt:"A rotating kiln: 100 g of limestone goes in, 56 g of lime comes out, and 44 g of CO₂ rises in gold from the rock itself",lime1:"limestone",lime2:"lime",co2:"CO₂ from the rock",k:"whatever fuel heats the kiln"},{alt:"Un four rotatif : 100 g de calcaire entrent, 56 g de chaux sortent, et 44 g de CO₂ s’élèvent en or de la roche elle-même",lime1:"calcaire",lime2:"chaux",co2:"CO₂ de la roche",k:"quel que soit le combustible du four"}),
 e4dri:BI(dri,{alt:"A shaft furnace: hydrogen blown in at the bottom reduces iron ore to iron; water vapour leaves at the top; about 54 kg of hydrogen per tonne of iron",h2:"hydrogen",w:"water vapour",ore:"iron ore",fe:"iron",kg:"≈ 54 kg",per:"H₂ per t of iron"},{alt:"Un four à cuve : l’hydrogène insufflé en bas réduit le minerai en fer ; la vapeur d’eau sort en haut ; environ 54 kg d’hydrogène par tonne de fer",h2:"hydrogène",w:"vapeur d’eau",ore:"minerai",fe:"fer",kg:"≈ 54 kg",per:"H₂ par t de fer"}),
 e4hp:BI(hp,{alt:"A heat pump: a gold stream of electricity from above and two streams of ambient heat from the left become three gold streams of delivered heat",el:"electricity",amb1:"ambient",amb2:"heat",out:"heat delivered",cop:"COP = heat delivered ÷ electricity"},{alt:"Une pompe à chaleur : un flux doré d’électricité par le haut et deux flux de chaleur ambiante par la gauche deviennent trois flux dorés de chaleur livrée",el:"électricité",amb1:"chaleur",amb2:"ambiante",out:"chaleur livrée",cop:"COP = chaleur livrée ÷ électricité"}),
 e4waste:BI(waste,{alt:"Kiln exhaust at 10 kg/s passes a heat exchanger, cooled from 350 to 150 °C, giving up 2,200 kW of recoverable heat",ex:"kiln exhaust",k:",",rec:"recoverable heat"},{alt:"Les fumées du four à 10 kg/s traversent un échangeur et passent de 350 à 150 °C, cédant 2 200 kW de chaleur récupérable",ex:"fumées du four",k:" ",rec:"chaleur récupérable"}),
 e4fan:BI(fan,{alt:"Fan power against speed rises with the cube: at 80 percent speed, power is 51 percent of full load",sp:"fan speed",pw:"power"},{alt:"La puissance d’un ventilateur selon la vitesse suit le cube : à 80 % de vitesse, la puissance vaut 51 % de la pleine charge",sp:"vitesse du ventilateur",pw:"puissance"}),
 e4ccfd:BI(ccfd,{alt:"A strike price of 150 euros per tonne: when the market pays 80, the state pays the 70 difference in gold; when the market is above the strike, the company pays back",strike:"strike €150 / t",st1:"state pays",st2:"€70",mk:"market €80",low:"market below strike",high:"market above strike",pb1:"company",pb2:"pays back"},{alt:"Un prix d’exercice de 150 euros la tonne : quand le marché paie 80, l’État verse les 70 d’écart, en or ; quand le marché dépasse le prix d’exercice, l’entreprise rembourse",strike:"prix d’exercice 150 € / t",st1:"l’État",st2:"verse 70 €",mk:"marché 80 €",low:"marché sous le prix",high:"marché au-dessus",pb1:"l’entreprise",pb2:"rembourse"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{e4:[
 ["e4m1l1",0,1,{l:"art",art:"e4methane",h:_("Heavier smoke than fuel","Une fumée plus lourde que le combustible"),p:_("Every carbon atom picks up two oxygen atoms from the air. 16 g of methane gives 44 g of CO₂, so 1 kg burned releases 2.75 kg.","Chaque atome de carbone prend deux atomes d’oxygène dans l’air. 16 g de méthane donnent 44 g de CO₂ : 1 kg brûlé en libère 2,75 kg.")}],
 ["e4m2l1",0,1,{l:"art",art:"e4calc",h:_("The rock itself releases CO₂","La roche elle-même libère du CO₂"),p:_("100 g of limestone gives 56 g of lime and 44 g of CO₂. About 0.51 t per tonne of clinker comes from the rock before any fuel is burned: biomass and green power cannot remove it.","100 g de calcaire donnent 56 g de chaux et 44 g de CO₂. Environ 0,51 t par tonne de clinker vient de la roche avant tout combustible : biomasse et électricité verte n’y changent rien.")}],
 ["e4m2l2",0,2,{l:"art",art:"e4dri",h:_("Water instead of CO₂","De l’eau au lieu du CO₂"),p:_("Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O. Hydrogen takes the oxygen out of the ore and leaves as water. A tonne of iron needs about 54 kg of hydrogen in theory, a little more in real plants.","Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O. L’hydrogène retire l’oxygène du minerai et sort sous forme d’eau. Une tonne de fer demande environ 54 kg d’hydrogène en théorie, un peu plus en usine.")}],
 ["e4m3l1",0,1,{l:"art",art:"e4hp",h:_("Moving heat, not making it","Déplacer la chaleur, pas la produire"),p:_("A heat pump uses electricity to lift ambient heat to a useful temperature, so it delivers more heat than the electricity it uses. The smaller the lift, the higher the COP.","Une pompe à chaleur utilise l’électricité pour élever la chaleur ambiante à une température utile : elle livre plus de chaleur qu’elle ne consomme d’électricité. Plus l’écart est faible, plus le COP est élevé.")}],
 ["e4m4l1",0,1,{l:"art",art:"e4waste",h:_("Heat already paid for","Une chaleur déjà payée"),p:_("Kiln exhaust at 10 kg/s, cooled from 350 °C to 150 °C with cp 1.1 kJ/kg·K, gives 2,200 kW. Best used back in the process, then on site, then in town.","Des fumées à 10 kg/s refroidies de 350 °C à 150 °C, cp 1,1 kJ/kg·K, donnent 2 200 kW. À réutiliser d’abord dans le procédé, puis sur le site, puis en ville.")}],
 ["e4m4l2",0,1,{l:"art",art:"e4fan",h:_("Slow down a little, save a lot","Ralentir un peu, économiser beaucoup"),p:_("Fan and pump power varies with the cube of speed: at 80 % speed it takes 51 % of full-load power. A variable-speed drive beats a damper throttling a fan at full speed.","La puissance des ventilateurs et des pompes suit le cube de la vitesse : à 80 % de vitesse, 51 % de la puissance. Un variateur bat un registre qui étrangle un ventilateur à plein régime.")}],
 ["e4m6l2",0,1,{l:"art",art:"e4ccfd",h:_("A price the bank can lend on","Un prix sur lequel la banque peut prêter"),p:_("With a strike price of €150 per tonne avoided and a market at €80, the state pays €70 a tonne. If the market rises above €150, the company pays back the difference.","Avec un prix d’exercice de 150 € par tonne évitée et un marché à 80 €, l’État verse 70 € la tonne. Si le marché dépasse 150 €, l’entreprise rembourse la différence.")}]
]});
})();
