/* Engraved illustrations (style B1) for course g4, GRI in the reporting landscape. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Three families, three flags */
const flags=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 176 H270" ${sw}/>
${[0,1,2].map(i=>{const x=66+i*84;return `<path d="M${x} 176 V44" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${x} 48 H${x+52} L${x+42} 64 L${x+52} 80 H${x} Z" ${i===1?H:""} stroke="currentColor" stroke-width="1.3"/><text x="${x+22}" y="70" text-anchor="middle" ${T} font-size="9">${t.f[i]}</text>`}).join("")}
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.three}</text></g></svg>`;

/* Nature joins climate */
const nature=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 168 H276" ${sw}/>
<g ${sw}><rect x="52" y="60" width="16" height="86" rx="8"/><circle cx="60" cy="146" r="12" ${H}/><path d="M60 60 V96"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M52 90 h16 M52 106 h16 M52 122 h16"/></g>
<path d="M150 168 v-40" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M150 132 C120 130 108 108 108 88 C134 88 150 106 150 126 M150 136 C180 134 192 112 192 92 C166 92 150 110 150 130" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M150 132 C120 130 108 108 108 88 C134 88 150 106 150 126 Z" ${H} stroke="none" opacity=".55"/>
<g ${sw}><circle cx="232" cy="72" r="20"/><path d="M232 52 v-8 M232 92 v8 M212 72 h-8 M252 72 h8 M218 58 l-6 -6 M246 58 l6 -6"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="60" y="188">${t.climate}</text><text x="150" y="188">${t.nature}</text></g></svg>`;

/* One foundation, two buildings */
const plinth=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 166 H260 V188 H40 Z" ${sw} ${H}/>
<g ${sw}><rect x="66" y="96" width="72" height="70"/><path d="M66 96 l10 -10 h72 l-10 10"/><path d="M126 96 v-16 h10 v16"/><rect x="166" y="106" width="66" height="60"/><path d="M166 106 l8 -8 h66 l-8 8"/></g>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".7"><path d="M78 116 H126 M78 130 H118 M78 144 H126"/><path d="M176 124 H222 M176 138 H212"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="102" y="82">${t.a}</text><text x="199" y="92">${t.b}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="204">${t.base}</text></g></svg>`;

/* Mapping, disclosure by disclosure */
const mapping=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[0,1,2,3,4].map(i=>{const y=40+i*30;return `<rect x="34" y="${y}" width="86" height="20" rx="3" ${i%2?H:""} stroke="currentColor" stroke-width="1.1"/><rect x="180" y="${y}" width="86" height="20" rx="3" ${i%2?"":H} stroke="currentColor" stroke-width="1.1"/>`}).join("")}
<g fill="none" stroke="${G}" stroke-width="1.2"><path d="M120 50 H180"/><path d="M120 80 H180"/><path d="M120 110 H180"/><path d="M120 140 H180"/><path d="M120 170 H180"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="77" y="26">${t.left}</text><text x="223" y="26">${t.right}</text></g></svg>`;

/* Two pillars on one base */
const pillars=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M46 174 H254 V194 H46 Z" ${sw} ${H}/>
<g ${sw}><rect x="86" y="54" width="34" height="120"/><rect x="180" y="54" width="34" height="120"/><path d="M78 54 H128 M172 54 H222"/></g>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".6">${[0,1,2,3].map(i=>`<path d="M92 ${70+i*26} V${88+i*26} M100 ${70+i*26} V${88+i*26} M108 ${70+i*26} V${88+i*26}"/><path d="M186 ${70+i*26} V${88+i*26} M194 ${70+i*26} V${88+i*26} M202 ${70+i*26} V${88+i*26}"/>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="103" y="40">${t.a}</text><text x="197" y="40">${t.b}</text><text x="150" y="208">${t.base}</text></g></svg>`;

/* Two pieces that fit */
const jigsaw=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M50 60 H140 V90 a12 12 0 0 1 0 24 V170 H50 Z" ${sw} ${H}/>
<path d="M160 60 H250 V170 H160 V144 a12 12 0 0 0 0 -24 Z" ${sw}/>
<g ${T} font-size="10" text-anchor="middle"><text x="95" y="120">${t.a}</text><text x="205" y="120">${t.b}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.fit}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g4flags:BI(flags,{alt:"Three flags for three families of standards",f:["GRI","ISSB","ESRS"],three:"impact · investors · European law"},{alt:"Trois drapeaux pour trois familles",f:["GRI","ISSB","ESRS"],three:"impact · investisseurs · droit européen"}),
 g4nature:BI(nature,{alt:"A thermometer and a leaf",climate:"climate",nature:"nature"},{alt:"Un thermomètre et une feuille",climate:"climat",nature:"nature"}),
 g4plinth:BI(plinth,{alt:"Two buildings on one foundation",a:"GRI",b:"ESRS",base:"one set of impact definitions"},{alt:"Deux bâtiments sur une même fondation",a:"GRI",b:"ESRS",base:"un seul jeu de définitions d’impact"}),
 g4mapping:BI(mapping,{alt:"Two columns linked line by line",left:"GRI",right:"ESRS E1"},{alt:"Deux colonnes reliées ligne à ligne",left:"GRI",right:"ESRS E1"}),
 g4pillars:BI(pillars,{alt:"Two pillars on one base",a:"impacts",b:"investors",base:"one dataset"},{alt:"Deux piliers sur une même base",a:"impacts",b:"investisseurs",base:"un seul jeu de données"}),
 g4jigsaw:BI(jigsaw,{alt:"Two pieces that fit",a:"GRI",b:"IFRS S2",fit:"the same climate data, two framings"},{alt:"Deux pièces qui s’emboîtent",a:"GRI",b:"IFRS S2",fit:"les mêmes données climat, deux présentations"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{g4:[
 ["g4m1l1",0,0,{l:"art",art:"g4flags",h:_("Three families, three audiences","Trois familles, trois publics"),p:_("GRI writes for every stakeholder, the ISSB for investors, the ESRS for both under European law. A group like Lumen answers to all three with one dataset.","La GRI écrit pour toutes les parties prenantes, l’ISSB pour les investisseurs, les ESRS pour les deux sous le droit européen. Un groupe comme Lumen répond aux trois avec un seul jeu de données.")}],
 ["g4m1l2",0,0,{l:"art",art:"g4nature",h:_("Nature joins climate","La nature rejoint le climat"),p:_("GRI 101 covers impacts on biodiversity, site by site and along the supply chain. The TNFD adds the financial side: what the company depends on, and what it would lose.","La GRI 101 couvre les impacts sur la biodiversité, site par site et le long de la chaîne d’approvisionnement. La TNFD ajoute le volet financier : ce dont l’entreprise dépend, et ce qu’elle perdrait.")}],
 ["g4m2l1",0,0,{l:"art",art:"g4plinth",h:_("One foundation, two buildings","Une fondation, deux bâtiments"),p:_("GRI and EFRAG agreed on the impact definitions, so an ESRS reporter can be treated as reporting with reference to GRI. The European building stands on the same stone.","La GRI et l’EFRAG ont aligné les définitions d’impact : une entreprise qui publie selon les ESRS peut être considérée comme publiant en référence à la GRI. Le bâtiment européen repose sur la même pierre.")}],
 ["g4m2l3",0,0,{l:"art",art:"g4mapping",h:_("Most of the work is reusable","L’essentiel du travail se réutilise"),p:_("Mapping GRI to ESRS E1, disclosure by disclosure, usually shows that the climate figures, the targets and the governance narrative cross over unchanged.","Le rapprochement GRI–ESRS E1, publication par publication, montre en général que les chiffres climat, les objectifs et le récit de gouvernance passent sans changement.")}],
 ["g4m3l1",0,0,{l:"art",art:"g4pillars",h:_("Two pillars, one dataset","Deux piliers, un jeu de données"),p:_("Impacts for society, effects for investors: two framings of the same facts. Collected once to the highest standard, they answer both without a second exercise.","Impacts pour la société, effets pour les investisseurs : deux lectures des mêmes faits. Collectées une fois au niveau le plus exigeant, elles répondent aux deux sans second exercice.")}],
 ["g4m3l3",0,0,{l:"art",art:"g4jigsaw",h:_("The same data, two framings","Les mêmes données, deux présentations"),p:_("GRI 102 and IFRS S2 ask different questions about the same emissions. The figures do not change; the sentences around them do.","La GRI 102 et IFRS S2 posent des questions différentes sur les mêmes émissions. Les chiffres ne changent pas ; les phrases autour, si.")}]
]});
})();
