/* Engraved illustrations (style B1) for course cdp, CDP Disclosure in Practice. Same style and placement mechanism as
   courses/art-i9.js. Case company: Alvorada Foods. Inner labels: font size 10 or more, short words, inside the frame. */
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

/* Requested, not answered: an F */
const fscore=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="44" width="96" height="70" ${P}/><path d="M24 44 l48 36 l48 -36"/></g>
<path d="M114 44 h6 v70 h-6 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M130 80 H168"/><path d="M162 75 l6 5 l-6 5"/></g>
<g ${sw}><rect x="180" y="34" width="90" height="110" rx="4" ${P}/></g>
<text x="225" y="112" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="64" fill="${G}">F</text>
<g ${T} font-size="10" text-anchor="middle">${two(72,134,t.r1,t.r2)}${two(149,58,t.n1,t.n2)}<text x="225" y="164">${t.cost1}</text><text x="225" y="177">${t.cost2}</text></g></svg>`;

/* One figure, one boundary */
const bound=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="30" y="34" width="100" height="120" ${P}/><rect x="170" y="34" width="100" height="120" ${P}/></g>
<path d="M124 34 h6 v120 h-6 Z M264 34 h6 v120 h-6 Z" ${H}/>
<g ${T} font-size="10" text-anchor="middle"><text x="80" y="56">${t.issb}</text><text x="220" y="56">CDP</text><text x="80" y="100">${t.s1}</text><text x="220" y="100">${t.s1}</text></g>
<g ${TC} font-size="18" text-anchor="middle"><text x="80" y="124">180${t.k}000 t</text></g>
<text x="220" y="124" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="18" fill="currentColor">172${t.k}000 t</text>

<g ${sw}><path d="M152 190 v-18 l8 -6 l8 6 v18 Z" ${P}/></g>
<path d="M146 166 l28 26 M174 166 l-28 26" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10">${two(184,178,t.p1,t.p2,` fill="${G}"`)}<text x="150" y="22" text-anchor="middle">${t.same}</text></g></svg>`;

/* Four levels, climbed in order */
const ladder=t=>{const L=[["D",t.d],["C",t.c],["B",t.b],["A",t.a]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${L.map(([g,l],i)=>{const x=24+i*64,y=144-i*30;return `<g ${sw}><rect x="${x}" y="${y}" width="64" height="${170-y}" ${i==3?`fill="${G}" stroke="${G}"`:P}/></g><text x="${x+32}" y="${y+26}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="22" fill="${i==3?"#FBF6EE":G}">${g}</text><text x="${x+32}" y="${i%2?200:186}" text-anchor="middle" ${T} font-size="10">${l}</text>`;}).join("")}
<path d="M14 170 H286" ${sw}/></svg>`;};

/* Essential criteria: three keys to the top level */
const locks=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="196" y="40" width="80" height="120" rx="4" ${P}/></g>
<text x="236" y="112" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="44" fill="${G}">A</text>
${[60,100,140].map((y,i)=>`<g ${sw}><rect x="170" y="${y-8}" width="16" height="14" ${P}/><path d="M173 ${y-8} v-4 a5 5 0 0 1 10 0 v4"/></g><path d="M150 ${y} H168" stroke="${G}" stroke-width="1.6"/><circle cx="140" cy="${y}" r="5" fill="${G}"/>`).join("")}
<g ${T} font-size="10" text-anchor="end"><text x="130" y="64">${t.a}</text><text x="130" y="104">${t.b}</text><text x="130" y="144">${t.c}</text></g>
<text x="150" y="188" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;

/* Cocoa: traceable is not the same as deforestation-free */
const cocoa=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="20" y="40" width="260" height="120" ${P}/></g>
<rect x="20" y="40" width="182" height="120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3"/>
<rect x="20" y="40" width="117" height="120" fill="${G}" opacity=".9"/>
<rect x="202" y="40" width="78" height="120" ${H}/>
<g ${PT} font-size="10" text-anchor="middle">${two(78,94,t.v1,t.v2)}</g>
<g ${T} font-size="10" text-anchor="middle">${two(170,94,t.t1,t.t2)}${two(241,94,t.u1,t.u2)}<text x="150" y="30">${t.tot}</text><text x="111" y="178">${t.tr}</text></g>
<path d="M20 166 v6 H202 v-6" fill="none" stroke="currentColor" stroke-width="1"/></svg>`;

/* Campinas: water is local */
const camp=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/>
<g ${sw}><path d="M30 150 V100 l16 -12 v12 l16 -12 v12 l16 -12 V150 Z" ${P}/><path d="M86 150 V70 h12 V150"/></g>
<path d="M140 60 C152 80 160 92 160 104 a20 20 0 0 1 -40 0 C120 92 128 80 140 60 Z" fill="${G}" stroke="${G}"/>
<g fill="none" stroke="currentColor" stroke-width="1.8"><path d="M212 96 a30 30 0 1 1 -2 32"/><path d="M204 124 l6 6 l6 -8"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="62" y="168">Campinas</text><text x="140" y="140">${t.w}</text><text x="234" y="170">${t.rec}</text></g>
<g ${PT} font-size="10" text-anchor="middle"><text x="140" y="108">37 %</text></g>
<text x="234" y="118" text-anchor="middle" ${TC} font-size="17">−30 %</text>
<g ${T} font-size="10">${two(20,186,t.ra1,t.ra2)}</g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 cdpf:BI(fscore,{alt:"A request envelope with no answer leads to a score card with a large gold F",r1:"investors and",r2:"customers ask",n1:"no",n2:"answer",cost1:"can cost",cost2:"contracts"},{alt:"Une demande restée sans réponse mène à une fiche de notation avec un grand F doré",r1:"investisseurs et",r2:"clients demandent",n1:"pas de",n2:"réponse",cost1:"peut coûter",cost2:"des contrats"}),
 cdpbound:BI(bound,{alt:"The ISSB report shows 180,000 t of scope 1 in gold, the CDP draft 172,000 t; the difference is the Portuguese plant, crossed out of the CDP boundary",issb:"ISSB report",s1:"scope 1",k:",",p1:"Portugal plant",p2:"left out",same:"same boundary, same year"},{alt:"Le rapport ISSB affiche 180 000 t de scope 1 en or, le projet CDP 172 000 t ; l’écart est l’usine portugaise, barrée du périmètre CDP",issb:"rapport ISSB",s1:"scope 1",k:" ",p1:"usine du Portugal",p2:"oubliée",same:"même périmètre, même année"}),
 cdpladder:BI(ladder,{alt:"Four steps from D to A: disclosure, awareness, management and, in gold, leadership",d:"disclosure",c:"awareness",b:"management",a:"leadership"},{alt:"Quatre marches de D à A : publication, sensibilisation, gestion et, en or, leadership",d:"publication",c:"sensibilisation",b:"gestion",a:"leadership"}),
 cdplocks:BI(locks,{alt:"A gold A behind three padlocks: verified emissions, a credible target and a transition plan; missing one caps the score below A",a:"verified emissions",b:"credible target",c:"transition plan",cap:"miss one, and A is out of reach"},{alt:"Un A doré derrière trois cadenas : émissions vérifiées, objectif crédible et plan de transition ; il suffit d’en manquer un pour rester sous A",a:"émissions vérifiées",b:"objectif crédible",c:"plan de transition",cap:"un seul manque, et A est hors d’atteinte"}),
 cdpcocoa:BI(cocoa,{alt:"Alvorada’s 60,000 t of cocoa: 42,000 t traceable to farm, of which 27,000 t verified deforestation-free in gold; 18,000 t of unknown origin hatched",v1:"27,000 t",v2:"verified free",t1:"15,000 t",t2:"unverified",u1:"18,000 t",u2:"unknown",tot:"cocoa, 60,000 t",tr:"traceable to farm: 42,000 t"},{alt:"Les 60 000 t de cacao d’Alvorada : 42 000 t traçables jusqu’à l’exploitation, dont 27 000 t vérifiées sans déforestation en or ; 18 000 t d’origine inconnue hachurées",v1:"27 000 t",v2:"vérifiées",t1:"15 000 t",t2:"non vérifiées",u1:"18 000 t",u2:"inconnues",tot:"cacao, 60 000 t",tr:"traçable jusqu’à l’exploitation : 42 000 t"}),
 cdpcamp:BI(camp,{alt:"The Campinas plant, a gold water drop for its 37 percent of group withdrawals, and a recycling loop that would save 30 percent",w:"of group water",rec:"recycling unit",ra1:"rationing 2024:",ra2:"11 days lost"},{alt:"L’usine de Campinas, une goutte dorée pour ses 37 % des prélèvements du groupe, et une boucle de recyclage qui économiserait 30 %",w:"de l’eau du groupe",rec:"unité de recyclage",ra1:"rationnement 2024 :",ra2:"11 jours perdus"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{cdp:[
 ["cdpm1l1",0,2,{l:"art",art:"cdpf",h:_("Silence gets a grade too","Le silence aussi est noté"),p:_("Last year investors and two European supermarkets asked Alvorada to disclose, and it did not answer. It received an F, visible to every customer who uses CDP scores to choose suppliers.","L’an dernier, des investisseurs et deux supermarchés européens ont demandé à Alvorada de répondre, sans réponse. Elle a reçu un F, visible de tout client qui choisit ses fournisseurs avec les notes CDP.")}],
 ["cdpm1l3",0,2,{l:"art",art:"cdpbound",h:_("One company, one number","Une entreprise, un chiffre"),p:_("The ISSB report says scope 1 is 180,000 t; the CDP draft said 172,000 t because it left out the Portuguese plant. Same boundary, same year, same number, or investors will ask which is true.","Le rapport ISSB indique 180 000 t de scope 1 ; le projet CDP en indiquait 172 000 parce qu’il oubliait l’usine portugaise. Même périmètre, même année, même chiffre, sinon les investisseurs demanderont lequel est vrai.")}],
 ["cdpm2l1",0,1,{l:"art",art:"cdpladder",h:_("Climb in order","Monter dans l’ordre"),p:_("Points at a level count only once the threshold of the level below is reached. A score measures how complete and mature the disclosure and management are, not how big the footprint is.","Les points d’un niveau ne comptent qu’une fois le seuil du niveau inférieur atteint. Une note mesure la complétude et la maturité de la publication et de la gestion, pas la taille de l’empreinte.")}],
 ["cdpm2l2",0,1,{l:"art",art:"cdplocks",h:_("Conditions, not just points","Des conditions, pas seulement des points"),p:_("Leadership requires a set of essential criteria, whatever the other points: for climate, typically verified emissions, a credible target and a transition plan. Missing one caps the score below A.","Le niveau Leadership exige des critères essentiels, quels que soient les autres points : pour le climat, en général des émissions vérifiées, un objectif crédible et un plan de transition. Il suffit d’en manquer un pour rester sous A.")}],
 ["cdpm3l2",0,2,{l:"art",art:"cdpcocoa",h:_("Traceable is not deforestation-free","Traçable ne veut pas dire sans déforestation"),p:_("Of 60,000 t of cocoa, 42,000 t can be traced to the farm, but only 27,000 t are verified deforestation-free. 15,000 t are traced but unverified, and 18,000 t are of unknown origin.","Sur 60 000 t de cacao, 42 000 t sont traçables jusqu’à l’exploitation, mais seules 27 000 t sont vérifiées sans déforestation. 15 000 t sont tracées sans vérification, et 18 000 t d’origine inconnue.")}],
 ["cdpm3l3",0,1,{l:"art",art:"cdpcamp",h:_("Water risk has an address","Le risque eau a une adresse"),p:_("Campinas withdraws 820 thousand m³, 37 % of the group, in the Piracicaba basin. Rationing in 2024 cut output for 11 days; a recycling unit would save 30 %.","Campinas prélève 820 milliers de m³, 37 % du groupe, dans le bassin du Piracicaba. Le rationnement de 2024 a arrêté la production 11 jours ; une unité de recyclage économiserait 30 %.")}]
]});
})();
