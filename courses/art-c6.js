/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 6, materiality and ESG strategy.
   Same drawing grammar as art-esg.js, art-c2.js and art-c5.js. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* The threshold: what stays above the line gets disclosed */
const threshold=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M66 12 H234 V198 H66 Z" ${sw}/><path d="M66 12 H234 V198 H66 Z" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".5"><path d="M82 34 H218 M82 50 H190 M82 66 H206 M82 82 H176"/></g>
<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M82 122 H196 M82 140 H170 M82 158 H186"/></g>
<path d="M52 100 H248" fill="none" stroke="${G}" stroke-width="1.8" stroke-dasharray="6 4"/>
<g ${T} font-size="8" fill="${G}"><text x="250" y="97" text-anchor="end">${t.above}</text><text x="250" y="118" text-anchor="end">${t.below}</text></g>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M60 34 h-6 M60 50 h-6 M60 66 h-6 M60 82 h-6 M60 122 h-6 M60 140 h-6 M60 158 h-6"/></g></svg>`;

/* One assessment, two locks */
const keylocks=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="86" cy="44" r="13"/><circle cx="86" cy="44" r="5" stroke-width="1.2"/><path d="M99 44 H198"/><path d="M164 44 v16 h10 v-10 h10 v10 h14"/></g>
<path d="M120 56 C110 76 100 88 100 96" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
<path d="M180 56 C190 76 200 88 200 96" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
${[100,200].map((x,i)=>`<g ${sw}><rect x="${x-34}" y="104" width="68" height="56" rx="6" ${H}/><path d="M${x-18} 104 v-12 a18 18 0 0 1 36 0 v12"/><circle cx="${x}" cy="128" r="6"/><path d="M${x} 134 v12"/></g><text x="${x}" y="184" text-anchor="middle" ${T} font-size="11">${t.locks[i]}</text>`).join("")}
<text x="150" y="26" text-anchor="middle" ${TC} font-size="13">${t.one}</text></svg>`;

/* Materiality drives everything after it: the first domino */
const dominoes=t=>{let d="";for(let i=0;i<5;i++){const x=58+i*46,sk=8+i*9;d+=`<g transform="translate(${x},150) rotate(${sk})"><rect x="-11" y="-58" width="22" height="58" rx="3" ${i===0?H:""} stroke="currentColor" stroke-width="1.2"/><circle cx="0" cy="-42" r="2" fill="currentColor"/><circle cx="0" cy="-22" r="2" fill="currentColor"/></g>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><path d="M22 152 H278" ${sw}/>${d}
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="47" y="176">${t.first}</text></g></svg>`;};

/* Reach against depth */
const balance=t=>{const pan=(x,inner)=>`<path d="M${x-30} 74 V60 M${x-30} 74 L${x-20} 96 H${x+20} L${x+30} 74 V60" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>${inner}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 36 V154 M124 156 H176" ${sw}/><circle cx="150" cy="36" r="5" fill="currentColor"/>
<path d="M56 60 H244" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
${pan(92,`<g fill="currentColor">${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${76+(i%4)*11}" cy="${82+Math.floor(i/4)*9}" r="3"/>`).join("")}</g>`)}
${pan(208,`<rect x="196" y="78" width="24" height="16" rx="2" ${H} stroke="currentColor" stroke-width="1.2"/>`)}
<g ${T} font-size="9" text-anchor="middle"><text x="92" y="116">${t.reach}</text><text x="208" y="116">${t.depth}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="92" y="132">${t.survey}</text><text x="208" y="132">${t.interview}</text></g></svg>`;};

/* Three levels: vision, goals, targets */
const staircase=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 176 H96 V136 H160 V96 H224 V56 H286 V176 Z"/></g>
<g ${H}><path d="M30 176 H96 V136 H30 Z"/><path d="M96 136 H160 V96 H96 Z"/><path d="M160 96 H224 V56 H160 Z"/></g>
<path d="M40 168 C90 160 120 130 160 104 C196 80 220 62 244 48" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="5 4"/>
<path d="M236 52 l10 -8 l-3 12" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>
<g ${T} font-size="9" text-anchor="middle"><text x="63" y="196">${t.a}</text><text x="128" y="196">${t.b}</text><text x="192" y="196">${t.c}</text></g>
</svg>`;

/* One strategy, three countries: the prism */
const prism=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M132 60 L188 158 H76 Z" ${sw} ${H}/>
<path d="M20 108 H92" fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/>
<g fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"><path d="M182 118 L270 76"/><path d="M184 124 L274 124"/><path d="M182 130 L270 170"/></g><g fill="${G}"><path d="M0 -4 L8 0 L0 4 Z" transform="translate(266,75) rotate(-24)"/><path d="M0 -4 L8 0 L0 4 Z" transform="translate(270,124)"/><path d="M0 -4 L8 0 L0 4 Z" transform="translate(266,169) rotate(24)"/></g>
<g ${T} font-size="9" text-anchor="start"><text x="212" y="66">${t.c1}</text><text x="212" y="120">${t.c2}</text><text x="212" y="186">${t.c3}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="start"><text x="22" y="100">${t.one}</text></g></svg>`;

/* Data readiness: three drawers */
const drawers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="84" y="26" width="132" height="164" rx="4" ${sw}/>
${[0,1,2].map(i=>`<rect x="96" y="${38+i*52}" width="108" height="44" rx="3" ${i===0?H:""} stroke="currentColor" stroke-width="1.3"/><text x="150" y="${38+i*52+29}" text-anchor="middle" ${TC} font-size="15">${t.abc[i]}</text>`).join("")}
<g ${sw}><path d="M150 26 V8"/><path d="M132 8 h36 v10 h-36 Z"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="150" y="206">${t.now}</text></g></svg>`;

/* One label, three realities */
const columns=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M62 22 H238 V44 H62 Z" ${sw} ${H}/>
<g ${sw}><rect x="70" y="64" width="40" height="112"/><rect x="130" y="104" width="40" height="72"/><rect x="190" y="134" width="40" height="42"/></g>
<g ${H}><rect x="70" y="64" width="40" height="20"/><rect x="130" y="104" width="40" height="14"/><rect x="190" y="134" width="40" height="9"/></g>
<path d="M52 176 H248" ${sw}/>
<g ${T} font-size="10" text-anchor="middle"><text x="90" y="194">BD</text><text x="150" y="194">TR</text><text x="210" y="194">PT</text></g>
</svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c6threshold:BI(threshold,{alt:"A threshold across a page",above:"disclosed",below:"left out"},{alt:"Un seuil sur une page",above:"publié",below:"laissé de côté"}),
 c6key:BI(keylocks,{alt:"One key and two locks",one:"one assessment",locks:["ESRS","ISSB"]},{alt:"Une clé et deux serrures",one:"une seule analyse",locks:["ESRS","ISSB"]}),
 c6dominoes:BI(dominoes,{alt:"A row of falling dominoes",first:"materiality"},{alt:"Une rangée de dominos qui tombent",first:"matérialité"}),
 c6balance:BI(balance,{alt:"A balance between reach and depth",reach:"Reach",depth:"Depth",survey:"survey",interview:"interviews"},{alt:"Une balance entre portée et profondeur",reach:"Portée",depth:"Profondeur",survey:"enquête",interview:"entretiens"}),
 c6stairs:BI(staircase,{alt:"Three ascending steps",a:"10 years",b:"3–5 years",c:"1–3 years"},{alt:"Trois marches montantes",a:"10 ans",b:"3 à 5 ans",c:"1 à 3 ans"}),
 c6prism:BI(prism,{alt:"One beam through a prism",one:"one strategy",c1:"Bangladesh",c2:"Türkiye",c3:"Portugal"},{alt:"Un faisceau à travers un prisme",one:"une stratégie",c1:"Bangladesh",c2:"Turquie",c3:"Portugal"}),
 c6drawers:BI(drawers,{alt:"Three drawers labelled A, B and C",abc:["A","B","C"],now:"report now · with caveats · build first"},{alt:"Trois tiroirs A, B et C",abc:["A","B","C"],now:"publier · avec réserves · construire d’abord"}),
 c6columns:BI(columns,{alt:"One banner over three columns of different heights"},{alt:"Une bannière sur trois colonnes de hauteurs différentes"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c6:[
 ["c6m1l1",0,1,{l:"art",art:"c6threshold",h:_("The line that decides what gets published","La ligne qui décide de ce qui se publie"),p:_("Materiality is a threshold, not a topic. What sits above it changes a reader’s decision and must be disclosed; what sits below it can be left out, and saying why is part of the work.","La matérialité est un seuil, pas un sujet. Ce qui le dépasse change la décision d’un lecteur et doit être publié ; ce qui reste en dessous peut être omis, et expliquer pourquoi fait partie du travail.")}],
 ["c6m1l2",0,3,{l:"hero",kick:_("One supplier, or four hundred","Un fournisseur, ou quatre cents"),big:_("400","400"),sub:_("The packaging waste of one supplier is immaterial. The waste of 400 suppliers, scored together, can become a material topic.","Le déchet d’emballage d’un fournisseur n’est pas matériel. Celui de 400 fournisseurs, notés ensemble, peut devenir un enjeu matériel.")}],
 ["c6m1l3",0,0,{l:"art",art:"c6key",h:_("Run the assessment once","Une seule analyse, deux serrures"),p:_("One documented process opens both the ESRS and the ISSB requirement, because the financial assessment sits inside the impact work. Doing it twice is a choice, not a necessity.","Un seul processus documenté ouvre à la fois l’exigence ESRS et celle de l’ISSB, car l’analyse financière s’imbrique dans le travail sur les impacts. Le faire deux fois est un choix, pas une nécessité.")}],
 ["c6m1l4",0,0,{l:"art",art:"c6dominoes",h:_("Everything after it depends on it","Tout ce qui suit en dépend"),p:_("Materiality decides the topics, the targets, the KPIs, the data you collect and what the report says. Get the first piece wrong and the whole row falls the wrong way.","La matérialité décide des enjeux, des objectifs, des indicateurs, des données collectées et de ce que dit le rapport. Une première pièce mal posée et toute la rangée tombe du mauvais côté.")}],
 ["c6m2l1",0,0,{l:"art",art:"c6balance",h:_("Reach and depth pull against each other","Portée et profondeur se font contrepoids"),p:_("A survey reaches many people and asks little. An interview reaches few and asks much. A serious assessment uses both, and knows which group each method is for.","Une enquête touche beaucoup de monde et demande peu. Un entretien touche peu de gens et demande beaucoup. Une analyse sérieuse utilise les deux, et sait à quel groupe chaque méthode s’adresse.")}],
 ["c6m2l3",0,1,{l:"hero",kick:_("Pay in Bangladesh’s garment sector","La paie dans le textile au Bangladesh"),big:_("23,000","23 000"),sub:_("BDT a month is the estimated living wage in Dhaka, against a legal minimum of 12,500. The same job, scored very differently once local context is in.","BDT par mois : c’est le salaire vital estimé à Dacca, contre 12 500 de minimum légal. Le même poste, noté très différemment dès que le contexte local entre dans l’analyse.")}],
 ["c6m2l4",0,3,{l:"hero",kick:_("The long-list before the shortlist","La liste longue avant la liste courte"),big:_("60","60"),sub:_("Candidate topics gathered from five sources, then scored against one rubric and one documented threshold. The list you can defend is smaller than the list you can find.","Enjeux candidats issus de cinq sources, puis notés selon une seule grille et un seuil documenté. La liste que l’on peut défendre est plus courte que celle que l’on peut trouver.")}],
 ["c6m3l1",0,0,{l:"art",art:"c6stairs",h:_("Three levels, three clocks","Trois niveaux, trois horloges"),p:_("A vision at ten years, strategic goals at three to five, operational targets at one to three. Each level answers to a different meeting, and the short one must serve the long one.","Une vision à dix ans, des objectifs stratégiques à trois ou cinq ans, des cibles opérationnelles à un ou trois ans. Chaque niveau répond à une réunion différente, et le court doit servir le long.")}],
 ["c6m3l3",0,0,{l:"art",art:"c6prism",h:_("One strategy, three countries","Une stratégie, trois pays"),p:_("The same social target splits into different measures as it crosses Bangladesh, Türkiye and Portugal. One ambition, three ways of proving it.","Le même objectif social se divise en mesures différentes en traversant le Bangladesh, la Turquie et le Portugal. Une ambition, trois façons de la prouver.")}],
 ["c6m3l4",0,0,{l:"art",art:"c6drawers",h:_("Sort the data before you promise it","Trier les données avant de les promettre"),p:_("Available and reliable is reported now. Available with quality issues is reported with caveats and a plan. Not available is not reported; it is built first.","Disponible et fiable se publie tout de suite. Disponible avec des réserves se publie avec des réserves et un plan. Indisponible ne se publie pas : on le construit d’abord.")}],
 ["c6m5l1",0,0,{l:"art",art:"c6columns",h:_("One label, three realities","Une étiquette, trois réalités"),p:_("Freedom of association scores very differently in Bangladesh, Türkiye and Portugal. A single group-wide number would hide exactly what the reader needs to see.","La liberté d’association se note très différemment au Bangladesh, en Turquie et au Portugal. Un seul chiffre pour tout le groupe cacherait précisément ce que le lecteur doit voir.")}]
]});
})();
