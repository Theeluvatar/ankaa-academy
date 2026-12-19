/* Engraved illustrations (style B1) for course sr, Risk, Resilience and Sustainability. Same style and placement mechanism
   as courses/art-i9.js. Case company: Atlas Foods. Inner labels: font size 10 or more, short words, inside the frame. */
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

/* Three traders, one port: a hidden single point of failure */
const diamond=t=>{const Y=[46,100,154];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.1">${Y.map(y=>`<path d="M62 100 L96 ${y} M120 ${y} H164 M188 ${y} L238 100"/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="2">${Y.map(y=>`<path d="M188 ${y} L238 100"/>`).join("")}</g>
<g ${sw}><path d="M20 120 V88 l16 -10 l16 10 V120 Z" ${P}/>${Y.map(y=>`<rect x="96" y="${y-11}" width="24" height="22" ${P}/><circle cx="176" cy="${y}" r="12" ${P}/><path d="M170 ${y} h12 M176 ${y-6} v12"/>`).join("")}</g>
<circle cx="252" cy="100" r="16" fill="${G}" stroke="${G}"/>
<g fill="none" stroke="#FBF6EE" stroke-width="1.6" stroke-linecap="round"><path d="M252 90 V110 M245 96 h14 M244 104 q8 10 16 0"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="36" y="186">Atlas</text><text x="108" y="186">${t.t1}</text><text x="176" y="186">${t.t2}</text><text x="252" y="186" fill="${G}">${t.port}</text></g></svg>`;};

/* HHI: square each share, then add */
const hhi=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 160 H286" ${sw}/>
<rect x="30" y="64" width="96" height="96" fill="${G}" fill-opacity=".85" stroke="${G}" stroke-width="1.3"/>
<g ${sw}><rect x="146" y="112" width="48" height="48" ${P}/><rect x="236" y="144" width="16" height="16" ${P}/></g>
<g ${PT} font-size="10" text-anchor="middle"><text x="78" y="110">60 %</text><text x="78" y="124">60² = 3${t.k}600</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="170" y="178">30² = 900</text><text x="244" y="178">10² = 100</text><text x="170" y="104">30 %</text><text x="244" y="136">10 %</text></g>
<text x="196" y="66" text-anchor="middle" ${TC} font-size="18">HHI 4${t.k}600</text></svg>`;

/* The heat map: a rare disaster scores like a frequent nuisance */
const matrix=t=>{let c="";for(let p=1;p<=5;p++)for(let i=1;i<=5;i++){const x=60+(p-1)*26,y=160-i*26;c+=`<rect x="${x}" y="${y}" width="26" height="26" fill="${G}" fill-opacity="${(p*i/25*.75).toFixed(2)}" stroke="currentColor" stroke-width=".6"/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${c}
<g ${sw}><path d="M60 160 H196 M60 160 V24"/></g>
<circle cx="73" cy="43" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="177" cy="147" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>
<g ${T} font-size="10" text-anchor="middle"><text x="73" y="47">5</text><text x="177" y="151">5</text><text x="128" y="180">${t.p}</text></g>
<g ${T} font-size="10" text-anchor="middle" transform="rotate(-90 44 94)"><text x="44" y="94">${t.i}</text></g>
<g ${T} font-size="10">${two(204,40,t.rare1,t.rare2)}${two(204,138,t.nuis1,t.nuis2)}</g>
<path d="M84 43 H198 M188 147 H198" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="3 3"/></svg>`;};

/* Time to recover against time to survive */
const ttr=t=>{const X=w=>40+w*28;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="${X(0)}" y="60" width="${X(3)-X(0)}" height="22" ${P}/><rect x="${X(0)}" y="98" width="${X(8)-X(0)}" height="22" ${P}/></g>
<rect x="${X(3)}" y="134" width="${X(8)-X(3)}" height="22" fill="${G}" stroke="${G}"/>
<path d="M${X(3)} 52 V160" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M30 170 H${X(8)+6}" ${sw}/>${[0,1,2,3,4,5,6,7,8].map(w=>`<path d="M${X(w)} 166 V174" stroke="currentColor" stroke-width="1"/>`).join("")}
<g ${T} font-size="10"><text x="${X(3)+8}" y="75">${t.tts}</text><text x="${(X(0)+X(8))/2}" y="113" text-anchor="middle">${t.ttr}</text><text x="${(X(3)+X(8))/2}" y="149" text-anchor="middle" fill="#FBF6EE">${t.gap}</text>
<text x="${X(0)}" y="190" text-anchor="middle">0</text><text x="${X(8)}" y="190" text-anchor="middle">${t.w8}</text></g>
<path d="M28 44 q-6 -10 2 -18 q0 8 6 10 q2 -6 -1 -12 q10 6 6 20 Z" fill="${G}" stroke="${G}" stroke-linejoin="round"/></svg>`;};

/* Dual sourcing: 70 / 30 with a second printer qualified */
const dual=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="38" width="64" height="42" ${P}/><rect x="24" y="124" width="64" height="42" ${P}/><path d="M34 50 h28 v18 h-28 Z M34 136 h28 v18 h-28 Z"/>
<path d="M214 128 V88 l26 -14 l26 14 V128 Z" ${P}/></g>
<path d="M94 64 C150 64 170 96 208 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
<path d="M94 146 C150 146 170 116 208 112" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
<g ${T} font-size="10" text-anchor="middle"><text x="56" y="28">${t.p1}</text><text x="56" y="184">${t.p2}</text><text x="240" y="146">Atlas</text><text x="150" y="52">70 %</text><text x="150" y="160" fill="${G}">30 %</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle">${two(240,172,t.c1,t.c2)}</g></svg>`;

/* Stress test: Tanger Med closed, containers rerouted through Casablanca */
const port=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 44 C70 60 80 96 96 120 C110 142 130 170 150 190" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M40 44 C70 60 80 96 96 120 C110 142 130 170 150 190 L14 190 L14 44 Z" ${H} opacity=".55"/>
<g ${sw}><rect x="44" y="28" width="22" height="16" ${P}/></g>
<path d="M40 22 l30 26 M70 22 l-30 26" stroke="currentColor" stroke-width="2.4"/>
<g ${sw}><rect x="84" y="112" width="22" height="16" ${P}/></g>
<path d="M66 40 C140 30 200 32 252 44" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="5 4"/>
<path d="M108 118 C170 104 220 70 252 50" fill="none" stroke="${G}" stroke-width="2"/><path d="M243 48 l10 1 l-5 9" fill="none" stroke="${G}" stroke-width="1.8"/>
<g ${sw}><path d="M252 36 h30 v24 h-30 Z" ${P}/></g>
<g ${T} font-size="10">${two(76,62,t.tm1,t.tm2)}<text x="118" y="140">Casablanca</text><text x="267" y="76" text-anchor="middle">${t.sp}</text><text x="174" y="108" fill="${G}">${t.reb}</text></g></svg>`;

/* Chain of custody, from weakest to strongest */
const custody=t=>{const bean=(x,y,g)=>`<ellipse cx="${x}" cy="${y}" rx="4.5" ry="3" fill="${g?G:"currentColor"}" ${g?"":'opacity=".55"'}/>`;
const bin=x=>`<g ${sw}><path d="M${x} 80 h50 l-5 52 h-40 Z" ${P}/></g>`;
const fill=(x,mode)=>[[12,124],[24,124],[36,124],[18,114],[30,114],[24,104]].map(([dx,y],i)=>bean(x+dx+1,y,mode==="all"?1:mode==="mix"?i%2:0)).join("");
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[18,88,158,228].map(bin).join("")}${fill(18,"none")}${fill(88,"mix")}${fill(158,"all")}${fill(228,"all")}
<g ${sw}><rect x="30" y="36" width="26" height="30" ${P}/><path d="M35 46 h16 M35 54 h12"/></g>
<g ${sw}><rect x="112" y="46" width="22" height="26" ${P}/><path d="M116 54 h14 M116 60 h14 M116 66 h10"/></g>
<path d="M253 64 a9 9 0 1 1 0.1 0 M253 73 V90" fill="none" stroke="${G}" stroke-width="2"/><circle cx="253" cy="55" r="3" fill="${G}"/>
<path d="M30 194 H270" stroke="${G}" stroke-width="1.4"/><path d="M264 189 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10" text-anchor="middle">${two(43,152,t.a1,t.a2)}${two(113,152,t.b1,t.b2)}${two(183,152,t.c1,t.c2)}${two(253,152,t.d1,t.d2)}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 srdiamond:BI(diamond,{alt:"Atlas buys from three cocoa traders, each with its own grinder, but all three grinders are supplied through the same gold port",t1:"tier 1",t2:"tier 2",port:"same port"},{alt:"Atlas achète à trois négociants de cacao, chacun avec son broyeur, mais les trois broyeurs passent par le même port doré",t1:"rang 1",t2:"rang 2",port:"même port"}),
 srhhi:BI(hhi,{alt:"Three squares for cocoa origins at 60, 30 and 10 percent; their areas, 3,600, 900 and 100, add up to an HHI of 4,600",k:","},{alt:"Trois carrés pour les origines du cacao à 60, 30 et 10 % ; leurs surfaces, 3 600, 900 et 100, font un HHI de 4 600",k:" "}),
 srmatrix:BI(matrix,{alt:"A five by five heat map: a rare disaster at probability 1, impact 5, and a frequent nuisance at probability 5, impact 1, both score 5",p:"probability",i:"impact",rare1:"rare",rare2:"disaster: 5",nuis1:"frequent",nuis2:"nuisance: 5"},{alt:"Une matrice cinq sur cinq : un désastre rare, probabilité 1, impact 5, et une gêne fréquente, probabilité 5, impact 1, valent tous deux 5",p:"probabilité",i:"impact",rare1:"désastre",rare2:"rare : 5",nuis1:"gêne",nuis2:"fréquente : 5"}),
 srttr:BI(ttr,{alt:"A fire at the film supplier: Atlas can survive 3 weeks on stock, the supplier needs 8 weeks to recover; the 5-week gap in gold costs 750,000 euros",tts:"survive: 3 weeks",ttr:"recover: 8 weeks",gap:"5 weeks: €750,000",w8:"week 8"},{alt:"Un incendie chez le fournisseur de film : Atlas tient 3 semaines sur stock, le fournisseur met 8 semaines à repartir ; l’écart de 5 semaines, en or, coûte 750 000 euros",tts:"survie : 3 semaines",ttr:"reprise : 8 semaines",gap:"5 semaines : 750 000 €",w8:"semaine 8"}),
 srdual:BI(dual,{alt:"Two printers feed Atlas: a thick line for 70 percent of the film, a gold line for 30 percent from the second printer, at 40,000 euros a year",p1:"printer 1",p2:"printer 2",c1:"€40,000",c2:"a year"},{alt:"Deux imprimeurs alimentent Atlas : un trait épais pour 70 % du film, un trait doré pour 30 % chez le second, pour 40 000 euros par an",p1:"imprimeur 1",p2:"imprimeur 2",c1:"40 000 €",c2:"par an"}),
 srport:BI(port,{alt:"A coastline: Tanger Med crossed out for ten days; the usual route to Spain dashed; a gold route from Casablanca instead, with four days to rebook",tm1:"Tanger Med",tm2:"closed 10 days",sp:"Spain",reb:"rebook: 4 days"},{alt:"Un littoral : Tanger Med barré pour dix jours ; la route habituelle vers l’Espagne en pointillés ; une route dorée depuis Casablanca à la place, avec quatre jours pour changer les réservations",tm1:"Tanger Med",tm2:"fermé 10 jours",sp:"Espagne",reb:"réserver : 4 jours"}),
 srcustody:BI(custody,{alt:"Four bins from weakest to strongest: a certificate apart from uncertified beans, mixed beans with a ledger, only certified beans, and certified beans pinned to one plot",a1:"book and",a2:"claim",b1:"mass",b2:"balance",c1:"segregated",c2:"",d1:"identity",d2:"preserved"},{alt:"Quatre bacs du plus faible au plus fort : un certificat à part de fèves non certifiées, des fèves mélangées avec un registre, des fèves certifiées seules, et des fèves certifiées rattachées à une parcelle",a1:"certificats",a2:"dissociés",b1:"bilan",b2:"massique",c1:"ségrégué",c2:"",d1:"identité",d2:"préservée"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sr:[
 ["srm1l1",0,1,{l:"art",art:"srdiamond",h:_("Three suppliers, one point of failure","Trois fournisseurs, un seul point de rupture"),p:_("Atlas thought it had three cocoa sources. Mapping one tier further showed that all three traders bought from grinders supplied through the same port.","Atlas pensait avoir trois sources de cacao. En cartographiant un rang plus loin, elle a vu que les trois négociants achetaient à des broyeurs approvisionnés par le même port.")}],
 ["srm1l2",0,2,{l:"art",art:"srhhi",h:_("Square the shares, then add","Élever les parts au carré, puis additionner"),p:_("Cocoa comes 60 % from one country, 30 % from a second, 10 % from a third. The squares add up to 4,600, far above the 2,500 that marks high concentration.","Le cacao vient à 60 % d’un pays, 30 % d’un deuxième, 10 % d’un troisième. Les carrés font 4 600, bien au-dessus des 2 500 qui marquent une forte concentration.")}],
 ["srm2l1",0,1,{l:"art",art:"srmatrix",h:_("Same score, different danger","Même score, autre danger"),p:_("Probability 1 × impact 5 gives 5; so does probability 5 × impact 1. The heat map ranks a rare disaster level with a frequent nuisance, so look at impact on its own too.","Probabilité 1 × impact 5 donne 5 ; probabilité 5 × impact 1 aussi. La matrice met un désastre rare au niveau d’une gêne fréquente : regardez aussi l’impact seul.")}],
 ["srm2l2",0,2,{l:"art",art:"srttr",h:_("When recovery outlasts the stock","Quand la reprise dure plus que le stock")
  ,p:_("The film supplier needs 8 weeks after its fire; Atlas holds 3 weeks of film. Five weeks without biscuit packaging, at €150,000 of margin a week, is €750,000.","Le fournisseur de film a besoin de 8 semaines après son incendie ; Atlas a 3 semaines de film. Cinq semaines sans emballage de biscuits, à 150 000 € de marge par semaine, font 750 000 €.")}],
 ["srm3l1",0,2,{l:"art",art:"srdual",h:_("Paying for a second door","Payer pour une seconde porte"),p:_("Moving 30 % of the film to a second printer costs €40,000 a year in lost discounts and cylinders. Against a €75,000 expected loss, and with survival time up to about 8 weeks, it pays.","Confier 30 % du film à un second imprimeur coûte 40 000 € par an en remises et cylindres perdus. Face à une perte attendue de 75 000 €, et avec un temps de survie porté à environ 8 semaines, c’est rentable.")}],
 ["srm3l2",0,2,{l:"art",art:"srport",h:_("Ten days without Tanger Med","Dix jours sans Tanger Med"),p:_("Containers can go through Casablanca, but changing bookings takes four days. The exercise also found that nobody had the forwarder’s night contact: the point of a test is the gaps it finds.","Les conteneurs peuvent passer par Casablanca, mais changer les réservations prend quatre jours. L’exercice a aussi montré que personne n’avait le contact de nuit du transitaire : un test vaut par les failles qu’il révèle.")}],
 ["srm5l2",0,1,{l:"art",art:"srcustody",h:_("How close the claim sits to the bean","À quelle distance la preuve est de la fève"),p:_("Certificates bought apart from the product, certified and uncertified volumes mixed but counted, certified material only, and finally a single origin or plot: the level EUDR geolocation needs.","Certificats achetés à part du produit, volumes certifiés et non certifiés mélangés mais comptés, matière certifiée seule, et enfin une origine ou une parcelle unique : le niveau qu’exige la géolocalisation EUDR.")}]
]});
})();
