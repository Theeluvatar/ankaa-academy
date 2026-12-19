/* Engraved illustrations (style B1) for course ly, Lean Six Sigma Yellow Belt. Same style and placement mechanism as
   courses/art-i9.js. Case company: Harbourline Distribution. Inner labels: font size 10 or more, short words, inside the frame. */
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

/* Swimlanes: every arrow that crosses a lane is a handoff */
const lanes=t=>{const L=[t.a,t.b,t.c];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${L.map((l,i)=>`<rect x="14" y="${24+i*54}" width="272" height="54" fill="none" stroke="currentColor" stroke-width="1"/><path d="M90 ${24+i*54} V${78+i*54}" stroke="currentColor" stroke-width="1"/><text x="52" y="${55+i*54}" text-anchor="middle" ${T} font-size="10">${l}</text>`).join("")}
<g ${sw}><rect x="104" y="40" width="36" height="22" ${P}/><rect x="160" y="94" width="36" height="22" ${P}/><rect x="216" y="94" width="36" height="22" ${P}/><rect x="216" y="148" width="36" height="22" ${P}/></g>
<path d="M196 105 H216" stroke="currentColor" stroke-width="1.3"/><path d="M210 100 l6 5 l-6 5" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="${G}" stroke-width="2"><path d="M140 51 H178 V94 M234 116 V148"/><path d="M173 88 l5 6 l5 -6 M229 142 l5 6 l5 -6"/></g>
<circle cx="178" cy="78" r="5" fill="${G}"/><circle cx="234" cy="132" r="5" fill="${G}"/></svg>`;};

/* Centre and spread: five daily counts */
const stats=t=>{const V=[34,38,41,42,45],X=v=>30+(v-30)*12;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 120 H284" ${sw}/>${[30,35,40,45,50].map(v=>`<path d="M${X(v)} 116 V124" stroke="currentColor" stroke-width="1"/><text x="${X(v)}" y="140" text-anchor="middle" ${T} font-size="10">${v}</text>`).join("")}
${V.map(v=>`<circle cx="${X(v)}" cy="106" r="6" fill="currentColor"/>`).join("")}
<path d="M${X(40)} 60 V120" stroke="${G}" stroke-width="2"/><path d="M${X(41)} 76 V120" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M${X(34)} 162 v-6 M${X(34)} 159 H${X(45)} M${X(45)} 162 v-6" fill="none" stroke="currentColor" stroke-width="1.1"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(40)-4}" y="52" fill="${G}">${t.mean}</text><text x="${X(41)+30}" y="74">${t.med}</text><text x="${(X(34)+X(45))/2}" y="180">${t.range}</text></g></svg>`;};

/* Pareto: two types of error make 70 % */
const pareto=t=>{const V=[342,190,114,76,38],C=[45,70,85,95,100],X=i=>44+i*46,Y=p=>168-p*1.3;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${V.map((v,i)=>`<g ${sw}><rect x="${X(i)}" y="${168-v*.36}" width="34" height="${v*.36}" ${i<2?`fill="${G}" fill-opacity=".85"`:P}/></g>`).join("")}
<path d="M30 168 H282 M36 168 V30" ${sw}/>
<polyline points="${C.map((c,i)=>`${X(i)+17} ${Y(c)}`).join(" ")}" fill="none" stroke="currentColor" stroke-width="1.6"/>
${C.map((c,i)=>`<circle cx="${X(i)+17}" cy="${Y(c)}" r="3" fill="currentColor"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="${X(1)+17}" y="${Y(70)-8}">70 %</text><text x="${X(2)+17}" y="${Y(85)-8}">85 %</text><text x="${(X(0)+X(1))/2+17}" y="188" fill="${G}">${t.few}</text></g></svg>`;};

/* Fishbone: six families of possible causes */
const fish=t=>{const B=[[70,t.a],[140,t.b],[210,t.c]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 105 H226" ${sw}/>
<path d="M226 80 h64 v50 h-64 Z" fill="${G}" stroke="${G}" stroke-linejoin="round"/>
<g ${sw}>${[76,148,214].map(x=>`<path d="M${x} 105 L${x-30} 48 M${x} 105 L${x-30} 162"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="46" y="40">${t.a}</text><text x="118" y="40">${t.b}</text><text x="184" y="40">${t.c}</text><text x="46" y="178">${t.d}</text><text x="110" y="178">${t.e}</text><text x="198" y="178">${t.f}</text></g>
<g ${PT} font-size="10" text-anchor="middle">${two(258,102,t.h1,t.h2)}</g></svg>`;};

/* Impact and effort */
const matrix=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="62" y="28" width="104" height="66" fill="${G}" fill-opacity=".85"/>
<g ${sw}><path d="M62 160 H278 M62 160 V24"/></g>
<path d="M170 28 V160 M62 94 H278" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${PT} font-size="10" text-anchor="middle">${two(114,56,t.q1,t.q2)}</g>
<g ${T} font-size="10" text-anchor="middle">${two(224,56,t.m1,t.m2)}${two(114,124,t.p1,t.p2)}<text x="170" y="180">${t.eff}</text></g>
<g ${T} font-size="10" text-anchor="middle" transform="rotate(-90 44 92)"><text x="44" y="92">${t.imp}</text></g></svg>`;

/* Poka-yoke: the scanner will not confirm the wrong item */
const poka=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 160 H286" ${sw}/>
<g ${sw}><rect x="40" y="92" width="70" height="68" ${P}/><rect x="50" y="104" width="44" height="22" fill="none"/></g>
<path d="M104 92 h6 v68 h-6 Z" ${H}/>
<g stroke="currentColor" stroke-width="1.6">${[54,58,61,66,70,73,78,82,85,89].map(x=>`<path d="M${x} 108 V122"/>`).join("")}</g>
<g ${sw}><path d="M172 70 l40 -16 l18 42 l-40 16 Z" ${P}/><path d="M196 104 l10 34 h-16 l-6 -28"/><rect x="186" y="70" width="22" height="16" transform="rotate(-22 197 78)" fill="none"/></g>
<path d="M172 80 L112 112" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/>
<circle cx="240" cy="54" r="14" fill="${G}"/><path d="M233 47 l14 14 M247 47 l-14 14" stroke="#FBF6EE" stroke-width="2.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="75" y="178">${t.item}</text><text x="210" y="178" fill="${G}">${t.no1}</text><text x="210" y="191" fill="${G}">${t.no2}</text></g></svg>`;

/* Individuals chart: common cause inside the limits, special cause outside */
const chart=t=>{const V=[52,48,55,50,46,53,49,51,47,54,72,50],X=i=>40+i*19,Y=v=>200-v*2.4;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M34 ${Y(66)} H262 M34 ${Y(34)} H262" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="6 3"/>
<path d="M34 ${Y(50)} H262" stroke="currentColor" stroke-width="1"/>
<polyline points="${V.map((v,i)=>`${X(i)} ${Y(v)}`).join(" ")}" fill="none" stroke="currentColor" stroke-width="1.3"/>
${V.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="${v>66?5:3}" fill="${v>66?G:"currentColor"}"/>`).join("")}
<g ${T} font-size="10"><text x="266" y="${Y(66)+4}">${t.u}</text><text x="266" y="${Y(50)+4}">X̄</text><text x="266" y="${Y(34)+4}">${t.l}</text></g>
<text x="${X(10)}" y="${Y(72)-10}" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.sp}</text></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 lylanes:BI(lanes,{alt:"Three swimlanes, replenishment, picker and packer; the two arrows that cross from one lane to another are marked in gold as handoffs",a:"replenish",b:"picker",c:"packer"},{alt:"Trois couloirs, réapprovisionnement, préparateur et emballeur ; les deux flèches qui changent de couloir sont marquées en or : des transferts",a:"réappro",b:"préparateur",c:"emballeur"}),
 lystats:BI(stats,{alt:"Five daily error counts, 34, 38, 41, 42 and 45, as dots on a line; the mean, 40, in gold, the median, 41, dashed, and the range of 11 bracketed below",mean:"mean 40",med:"median 41",range:"range 11"},{alt:"Cinq comptages d’erreurs, 34, 38, 41, 42 et 45, en points sur une ligne ; la moyenne, 40, en or, la médiane, 41, en pointillés, et l’étendue de 11 en dessous",mean:"moyenne 40",med:"médiane 41",range:"étendue 11"}),
 lypareto:BI(pareto,{alt:"A Pareto chart of 760 wrong picks: look-alike items 342 and wrong quantity 190 in gold make 70 percent; the cumulative line reaches 85, 95 and 100 percent",few:"the vital few"},{alt:"Un Pareto de 760 erreurs : articles semblables 342 et mauvaise quantité 190, en or, font 70 % ; la courbe cumulée atteint 85, 95 et 100 %",few:"les causes clés"}),
 lyfish:BI(fish,{alt:"A fishbone with six bones, people, machine, method, material, measurement and environment, pointing to a gold head: look-alike picks",a:"people",b:"machine",c:"method",d:"material",e:"measurement",f:"environment",h1:"look-alike",h2:"picks"},{alt:"Un diagramme en arête avec six arêtes, main-d’œuvre, machine, méthode, matière, mesure et milieu, vers une tête dorée : erreurs sur articles semblables",a:"main-d’œuvre",b:"machine",c:"méthode",d:"matière",e:"mesure",f:"milieu",h1:"articles",h2:"semblables"}),
 lymatrix:BI(matrix,{alt:"An impact-effort matrix: re-slotting look-alike sizes is the gold quick win; item-level scanning is a major project; posters are low impact",q1:"quick win:",q2:"re-slot",m1:"major project:",m2:"item scanning",p1:"low impact:",p2:"posters",eff:"effort",imp:"impact"},{alt:"Une matrice impact-effort : éloigner les tailles semblables est le gain rapide doré ; le scan de l’article est un grand projet ; les affiches ont peu d’impact",q1:"gain rapide :",q2:"réimplanter",m1:"grand projet :",m2:"scan article",p1:"faible impact :",p2:"affiches",eff:"effort",imp:"impact"}),
 lypoka:BI(poka,{alt:"A scanner aimed at a box’s item barcode, with a gold cross: no match, no confirmation",item:"item barcode",no1:"no match,",no2:"no confirm"},{alt:"Un scanner pointé sur le code-barres de l’article, avec une croix dorée : pas de correspondance, pas de validation",item:"code article",no1:"pas de match,",no2:"pas de validation"}),
 lychart:BI(chart,{alt:"An individuals chart: points wander between the upper and lower control limits around the mean; one gold point above the upper limit is a special cause",u:"UCL",l:"LCL",sp:"special cause"},{alt:"Une carte des valeurs individuelles : les points oscillent entre les limites de contrôle autour de la moyenne ; un point doré au-dessus de la limite haute est une cause spéciale",u:"LSC",l:"LIC",sp:"cause spéciale"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ly:[
 ["lym2l1",0,1,{l:"art",art:"lylanes",h:_("Errors hide at the handoffs","Les erreurs se cachent aux transferts"),p:_("One lane per role. Replenishment fills a bin at night, the picker takes from it by day, the packer finds the error hours later: each crossing is a chance to lose information.","Un couloir par rôle. Le réappro remplit un emplacement la nuit, le préparateur y prend le jour, l’emballeur trouve l’erreur des heures plus tard : chaque passage est une occasion de perdre l’information.")}],
 ["lym2l3",0,1,{l:"art",art:"lystats",h:_("Where the counts sit, and how far apart","Où sont les valeurs, et à quel écart"),p:_("Five days: 34, 38, 41, 42 and 45 errors. The mean is 40, the median 41, the range 11. With no extreme value, mean and median stay close.","Cinq jours : 34, 38, 41, 42 et 45 erreurs. La moyenne est 40, la médiane 41, l’étendue 11. Sans valeur extrême, moyenne et médiane restent proches.")}],
 ["lym3l1",0,1,{l:"art",art:"lypareto",h:_("Two bars, most of the problem","Deux barres, l’essentiel du problème"),p:_("Look-alike items and wrong quantities account for 532 of the 760 wrong picks: 70 %. That is where Analyse looks first.","Articles semblables et mauvaises quantités font 532 des 760 erreurs : 70 %. C’est là qu’Analyser regarde d’abord.")}],
 ["lym3l2",0,2,{l:"art",art:"lyfish",h:_("Six places to look","Six endroits où chercher"),p:_("New pickers not shown the pairs, scanners that read the bin, sizes slotted side by side, identical boxes, errors found hours later, poor light in the back aisles.","Nouveaux préparateurs non formés aux paires, scanners qui lisent l’emplacement, tailles côte à côte, cartons identiques, erreurs trouvées des heures après, mauvais éclairage au fond.")}],
 ["lym4l1",0,2,{l:"art",art:"lymatrix",h:_("Start with the quick win","Commencer par le gain rapide"),p:_("Re-slotting look-alike sizes apart is high impact and low effort. Item-level scanning is high impact too, but a major project. Posters cost little and change little.","Éloigner les tailles semblables a un fort impact pour un faible effort. Le scan de l’article a aussi un fort impact, mais c’est un grand projet. Les affiches coûtent peu et changent peu.")}],
 ["lym4l2",0,1,{l:"art",art:"lypoka",h:_("The error cannot pass","L’erreur ne peut pas passer"),p:_("When the scanner refuses to confirm until the item barcode matches, a wrong item in the right bin is stopped at the shelf, not found at packing.","Quand le scanner refuse de valider tant que le code-barres de l’article ne correspond pas, un mauvais article dans le bon emplacement est arrêté au rayon, pas trouvé à l’emballage.")}],
 ["lym5l2",0,3,{l:"art",art:"lychart",h:_("Inside the limits, leave it alone","Entre les limites, n’y touchez pas"),p:_("Points wandering between the limits are common-cause variation: change the process, not your reaction to each point. A point outside is a special cause: find out what happened.","Des points qui oscillent entre les limites relèvent de causes communes : changez le processus, pas votre réaction à chaque point. Un point hors limites est une cause spéciale : cherchez ce qui s’est passé.")}],
 ["lym5l3",0,1,{l:"hero",kick:_("Wrong-pick rate six months later, down from 0.9 %","Taux d’erreurs six mois plus tard, contre 0,9 %"),big:_("0.3 %","0,3 %"),sub:_("The rate fell to the target in the charter. Returns cost about €110,000 a year less, and the two people on rework moved to value-added work.","Le taux est tombé à l’objectif de la charte. Les retours coûtent environ 110 000 € de moins par an, et les deux personnes de la reprise sont passées à un travail à valeur ajoutée.")}]
]});
})();
