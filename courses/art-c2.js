/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 2, ESG standards and reporting frameworks.
   Same drawing grammar as art-esg.js: navy line work, fine hatching, gold accents.
   Labels that are words are given in both languages ({en,fr}); acronyms are language-neutral.
   ACAD_ART holds the drawings; ACAD_ART_PLACE says where each new screen goes (lesson, visual step, index in the original deck). */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const node=(x,y,l)=>`<rect x="${x-26}" y="${y-8}" width="58" height="24" rx="4" ${H} stroke="currentColor" stroke-width="1.1"/><rect x="${x-29}" y="${y-12}" width="58" height="24" rx="4" fill="#FBF6EE" stroke="currentColor" stroke-width="1.3"/><text x="${x}" y="${y+4}" text-anchor="middle" ${T} font-size="10">${l}</text>`;

/* A crowded landscape: signposts pointing in every direction */
const landscape=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><path d="M12 190 H288" ${sw}/><path d="M26 190 l4 -8 M36 190 l3 -5 M196 190 l4 -8 M206 190 l3 -5 M272 190 l4 -8 M282 190 l3 -5" fill="none" stroke="currentColor" stroke-width=".8"/>
<g ${sw}><path d="M44 190 V70"/><path d="M44 70 H96 L104 78 L96 86 H44 Z"/><path d="M104 190 V44"/><path d="M104 44 H56 L48 52 L56 60 H104 Z" ${H}/><path d="M164 190 V92"/><path d="M164 92 H216 L224 100 L216 108 H164 Z"/><path d="M224 190 V62"/><path d="M224 62 H176 L168 70 L176 78 H224 Z" ${H}/><path d="M262 190 V124"/><path d="M262 124 H296 L300 131 L296 138 H262 Z"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="72" y="82">GRI</text><text x="78" y="56">ISSB</text><text x="192" y="104">ESRS</text><text x="198" y="74">SASB</text><text x="280" y="135">CDP</text></g></svg>`;

/* Who feeds whom: the investor family, the impact family, and the bridge */
const network=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M150 56 V90"/><path d="M145 84 l5 8 l5 -8"/>
<path d="M89 104 H119"/><path d="M113 99 l7 5 l-7 5"/>
<path d="M211 104 H181"/><path d="M187 99 l-7 5 l7 5"/>
<path d="M150 116 V150"/><path d="M145 122 l5 -8 l5 8"/><path d="M145 144 l5 8 l5 -8"/>
<path d="M89 164 H119"/><path d="M95 159 l-7 5 l7 5"/><path d="M113 159 l7 5 l-7 5"/></g>
${node(150,44,"TCFD")}${node(60,104,"SASB")}${node(150,104,"ISSB")}${node(240,104,"CDP")}${node(60,164,"GRI")}${node(150,164,"ESRS")}</svg>`;

/* Four gates, each carrying its own label */
const gates=t=>{const X=[47,101,155,209],W=44;const plaque=(cx,l)=>`<g ${sw}><path d="M${cx-24} 46 H${cx+24} V76 L${cx} 84 L${cx-24} 76 Z" fill="url(#hatch)"/></g><text x="${cx}" y="${l.length>1?62:68}" text-anchor="middle" ${T} font-size="7.5">${l.map((x,i)=>`<tspan x="${cx}" dy="${i?9:0}">${x}</tspan>`).join("")}</text>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 166 H292" ${sw}/>
${X.map((x,i)=>`<g ${sw}><path d="M${x} 166 V104 H${x+W} V166"/></g><text x="${x+W/2}" y="122" text-anchor="middle" ${TC} font-size="13">${i+1}</text>${plaque(x+W/2,t.l[i])}`).join("")}
<path d="M8 174 H292" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 4"/></svg>`;};

/* Three layers: universal, sector, topic */
const strata=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M22 56 H278 V196 H22 Z" ${sw}/><path d="M22 56 H278" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M22 90 H278 M22 136 H278" ${sw}/>
<g ${H}><path d="M22 90 H278 V136 H22 Z" opacity=".45"/><path d="M22 136 H278 V196 H22 Z"/></g>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".55"><path d="M40 104 h10 M120 116 h14 M196 100 h9 M244 124 h12 M70 128 h8 M160 130 h11"/><path d="M52 158 h12 M96 176 h10 M150 152 h9 M206 184 h13 M250 160 h10 M64 188 h9 M178 168 h8"/></g>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".7"><circle cx="118" cy="112" r="2.6"/><circle cx="222" cy="118" r="2"/><circle cx="76" cy="168" r="3"/><circle cx="190" cy="180" r="2.4"/><circle cx="132" cy="186" r="2"/></g>
<path d="M36 56 l4 -10 M46 56 l3 -7 M262 56 l4 -9 M272 56 l3 -6" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M150 56 v-16 M150 48 c-7 -3 -11 -9 -11 -13 c6 0 9 4 11 9 M150 50 c7 -3 11 -9 11 -13 c-6 0 -9 4 -11 9" ${sw}/>
<g ${T} font-size="10"><text x="36" y="77" fill="${G}">GRI 101–418</text><text x="36" y="118">GRI 11+</text><text x="36" y="172">GRI 1 · 2 · 3</text></g></svg>`;

/* TCFD: four directions, one reading (option A chosen by Brahim, 10 Dec 2026) */
const compass=t=>{const plaque=(cx,cy,w,lines)=>`<rect x="${cx-w/2}" y="${cy-10}" width="${w}" height="${lines.length>1?26:20}" rx="4" ${H} stroke="currentColor" stroke-width="1.2"/><text x="${cx}" y="${cy-(lines.length>1?2:-3)}" text-anchor="middle" ${T} font-size="9">${lines.map((l,i)=>`<tspan x="${cx}" dy="${i?11:0}">${l}</tspan>`).join("")}</text>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="104" r="42" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="150" cy="104" r="30" fill="none" stroke="currentColor" stroke-width=".7" opacity=".55"/>
<g fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round"><path d="M150 78 V54"/><path d="M176 104 H200"/><path d="M150 130 V154"/><path d="M124 104 H100"/></g>
<g fill="${G}"><path d="M150 46 l7 11 h-14 Z"/><path d="M208 104 l-11 7 v-14 Z"/><path d="M150 162 l7 -11 h-14 Z"/><path d="M92 104 l11 7 v-14 Z"/></g>
<circle cx="150" cy="104" r="14" ${H} stroke="currentColor" stroke-width="1.2"/><circle cx="150" cy="104" r="6.5" fill="none" stroke="${G}" stroke-width="1.2"/>
${plaque(150,18,96,[t.n])}${plaque(254,104,80,[t.e])}${plaque(150,192,116,[t.s])}${plaque(42,104,76,t.w)}</svg>`;};

/* The CSRD funnel after the Omnibus */
const funnel=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<text x="150" y="24" text-anchor="middle" ${TC} font-size="16">${t.top}</text>
<path d="M56 34 H244 L176 116 V134 H124 V116 Z" ${sw} ${H}/>
<g fill="currentColor"><circle cx="88" cy="50" r="2.6"/><circle cx="112" cy="44" r="2.6"/><circle cx="136" cy="52" r="2.6"/><circle cx="162" cy="46" r="2.6"/><circle cx="188" cy="52" r="2.6"/><circle cx="212" cy="46" r="2.6"/><circle cx="102" cy="66" r="2.6"/><circle cx="128" cy="62" r="2.6"/><circle cx="154" cy="68" r="2.6"/><circle cx="180" cy="62" r="2.6"/><circle cx="204" cy="68" r="2.6"/><circle cx="118" cy="84" r="2.6"/><circle cx="146" cy="80" r="2.6"/><circle cx="172" cy="86" r="2.6"/><circle cx="192" cy="80" r="2.6"/><circle cx="136" cy="100" r="2.6"/><circle cx="164" cy="98" r="2.6"/><circle cx="150" cy="112" r="2.6"/></g>
<g fill="${G}"><circle cx="138" cy="152" r="3.4"/><circle cx="160" cy="160" r="3.4"/><circle cx="148" cy="172" r="3.4"/></g>
<text x="150" y="198" text-anchor="middle" ${T} font-size="10">${t.bottom}</text></svg>`;

/* Double materiality: two directions */
const doubleMat=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="100" r="46" ${sw}/>
<g ${sw}><path d="M124 124 V94 H176 V124"/><path d="M124 94 L138 82 L152 94 L166 82 L176 90"/><path d="M162 82 V64"/><path d="M157 64 h10"/></g>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M98 100 H30"/><path d="M40 93 l-10 7 l10 7"/><path d="M202 100 H270"/><path d="M260 93 l10 7 l-10 7"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="64" y="84">${t.left}</text><text x="236" y="84">${t.right}</text></g>
<g ${sw}><path d="M50 172 v-24"/><path d="M50 158 c-10 -2 -17 -9 -17 -16 c9 0 15 5 17 12 M50 160 c10 -2 17 -9 17 -16 c-9 0 -15 5 -17 12"/><circle cx="50" cy="146" r="13" ${H}/><circle cx="50" cy="146" r="13" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="92" cy="154" r="5.5"/><path d="M92 160 v15 M83 166 h18 M85 176 l7 -9 M99 176 l-7 -9"/><circle cx="114" cy="159" r="4.5"/><path d="M114 164 v12 M107 169 h14 M108 177 l6 -8 M120 177 l-6 -8"/></g>
<g ${sw}><circle cx="236" cy="158" r="16"/><circle cx="236" cy="158" r="10" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M236 148 v20" fill="none" stroke="${G}" stroke-width="1.2"/></g></svg>`;

/* One source, several outlets: an arcade carrying one channel to four taps */
const aqueduct=t=>{const P=[16,84,152,220,288],A=[50,118,186,254];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 190 H292" ${sw}/>
<path d="M8 36 H292 V52 H8 Z" ${sw}/><path d="M12 44 H288" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">${A.map(x=>`<path d="M${x-34} 150 V116 a34 34 0 0 1 68 0 V150"/>`).join("")}</g>
<g fill="url(#hatch)" stroke="currentColor" stroke-width="1.3">${P.map(x=>`<path d="M${x} 52 V150 h-10 v40 h20 v-40 h-10"/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="3 3">${A.map(x=>`<path d="M${x} 52 V96"/>`).join("")}</g>
<g fill="none" stroke="currentColor" stroke-width="1.3">${A.map(x=>`<path d="M${x-22} 158 h44 v16 h-44 Z"/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1">${A.map(x=>`<path d="M${x-19} 166 h38"/>`).join("")}</g>
<g ${T} font-size="9" text-anchor="middle">${A.map((x,i)=>`<text x="${x}" y="188">${t.out[i]}</text>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M12 40 c4 3 8 3 12 0 c4 -3 8 -3 12 0"/><path d="M12 47 c4 3 8 3 12 0 c4 -3 8 -3 12 0" opacity=".65"/></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c2landscape:BI(landscape,{alt:"A crowded landscape"},{alt:"Un paysage encombré"}),
 c2network:BI(network,{alt:"Five systems and their links"},{alt:"Cinq systèmes et leurs liens"}),
 c2gates:BI(gates,{alt:"Four gates, each labelled",l:[["Listing"],["Size"],["Location"],["Who","asks"]]},{alt:"Quatre portes, chacune étiquetée",l:[["Cotation"],["Taille"],["Lieu"],["Qui","demande"]]}),
 c2strata:BI(strata,{alt:"Three layers of ground"},{alt:"Trois couches de sol"}),
 c2compass:BI(compass,{alt:"A compass with four directions",n:"Governance",e:"Strategy",s:"Risk management",w:["Metrics and","targets"]},{alt:"Une boussole à quatre directions",n:"Gouvernance",e:"Stratégie",s:"Gestion des risques",w:["Indicateurs","et objectifs"]}),
 c2funnel:BI(funnel,{alt:"A funnel",top:"≈ 50,000",bottom:"1,000 employees · €450m"},{alt:"Un entonnoir",top:"≈ 50 000",bottom:"1 000 salariés · 450 M€"}),
 c2double:BI(doubleMat,{alt:"Two directions between company and world",left:"Impact",right:"Financial"},{alt:"Deux sens entre l’entreprise et le monde",left:"Impact",right:"Financier"}),
 c2aqueduct:BI(aqueduct,{alt:"An aqueduct feeding four outlets",out:["GRI","S2","CDP","ESRS"]},{alt:"Un aqueduc alimentant quatre sorties",out:["GRI","S2","CDP","ESRS"]})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c2:[
 ["c2m1l1",0,1,{l:"art",art:"c2landscape",h:_("A crowded landscape","Un paysage encombré"),p:_("A group like Denmore meets a law, a voluntary standard and two regional codes at once, written by different bodies for different readers.","Un groupe comme Denmore rencontre à la fois une loi, une norme volontaire et deux codes régionaux, rédigés par des organismes différents pour des lecteurs différents.")}],
 ["c2m1l2",3,0,{l:"art",art:"c2network",h:_("Five systems, five links","Cinq systèmes, cinq liens"),p:_("TCFD became IFRS S2; SASB sits inside IFRS S1; CDP’s questionnaire is built on S2; GRI and ESRS share their impact definitions. That is why one dataset can serve several reports.","La TCFD est devenue IFRS S2 ; le SASB vit dans IFRS S1 ; le questionnaire du CDP est bâti sur S2 ; la GRI et les ESRS partagent leurs définitions d’impact. C’est pourquoi un même jeu de données peut alimenter plusieurs rapports.")}],
 ["c2m1l3",0,0,{l:"art",art:"c2gates",h:_("Four gates, in order","Quatre portes, dans l’ordre"),p:_("Listing, size, place of operation, who is asking. The first gate that stops you decides what you owe, and the fourth still reaches companies no law covers.","Cotation, taille, lieu d’activité, qui demande. La première porte qui vous arrête décide de ce que vous devez, et la quatrième atteint encore des entreprises qu’aucune loi ne couvre.")}],
 ["c2m2l1",0,0,{l:"art",art:"c2strata",h:_("Three layers of ground","Trois couches de sol"),p:_("Universal Standards for every reporter, Sector Standards where they exist, Topic Standards only for what your materiality assessment selects. The top layer is the thinnest, and it is the one people overfill.","Normes universelles pour toute entreprise, normes sectorielles là où elles existent, normes thématiques seulement pour ce que retient votre analyse de matérialité. La couche du haut est la plus fine, et c’est celle que l’on surcharge.")}],
 ["c2m3l1",0,0,{l:"art",art:"c2compass",h:_("Four directions, one reading","Quatre directions, une même lecture"),p:_("What the board decided, what the risks do to the business, how they are managed, and the figures that prove it. A disclosure that covers only one direction reads as generic, and investors say so.","Ce que le conseil a décidé, ce que les risques font à l’activité, comment ils sont gérés, et les chiffres qui le prouvent. Une publication qui ne couvre qu’une direction paraît générique, et les investisseurs le disent.")}],
 ["c2m3l3",0,2,{l:"hero",kick:_("Denmore’s first Scope 3 estimate","La première estimation du scope 3 de Denmore"),big:_("130,000 t","130 000 t"),sub:_("Spend-based Category 1, about three times its Scope 1 and 2. Rough, but it shows where supplier work matters most.","Catégorie 1 estimée par les dépenses, environ trois fois ses scopes 1 et 2. Approximatif, mais cela montre où le travail fournisseurs compte le plus.")}],
 ["c2m4l1",0,0,{l:"art",art:"c2funnel",h:_("The field narrows","Le champ se resserre"),p:_("The Omnibus kept only companies above 1,000 employees and €450m net turnover in mandatory scope. Most of the original population left, but their customers and investors did not.","L’Omnibus n’a gardé dans le champ obligatoire que les entreprises de plus de 1 000 salariés et 450 M€ de chiffre d’affaires net. L’essentiel de la population d’origine en est sorti, mais ses clients et ses investisseurs, non.")}],
 ["c2m4l2",0,2,{l:"hero",kick:_("The July 2026 simplification","La simplification de juillet 2026"),big:_("61 %","61 %"),sub:_("Mandatory ESRS data points cut by about 61%, and all voluntary ones removed. The architecture is unchanged; the volume is not.","Près de 61 % des données obligatoires des ESRS supprimées, et toutes les données volontaires retirées. L’architecture ne change pas ; le volume, si.")}],
 ["c2m4l3",0,0,{l:"art",art:"c2double",h:_("One assessment, two directions","Une analyse, deux sens"),p:_("Left: what the company does to people and the planet. Right: what sustainability does to the value of the company. Neither is a check on the other.","À gauche : ce que l’entreprise fait aux personnes et à la planète. À droite : ce que la durabilité fait à la valeur de l’entreprise. Ni l’un ni l’autre ne contrôle l’autre.")}],
 ["c2m5l1",0,1,{l:"hero",kick:_("SASB industry standards","Normes sectorielles SASB"),big:_("77","77"),sub:_("Each lists the few topics likely to move value in that industry, with the metrics to measure them. Denmore falls under two of them.","Chacune liste les quelques sujets susceptibles de faire bouger la valeur du secteur, avec les indicateurs pour les mesurer. Denmore relève de deux d’entre elles.")}],
 ["c2m5l3",0,0,{l:"art",art:"c2aqueduct",h:_("Collected once, framed four ways","Collecté une fois, présenté quatre fois"),p:_("The same emissions figure answers UK SRS S2, GRI 102, CDP and a customer’s ESRS request. Only the framing changes.","Le même chiffre d’émissions répond aux UK SRS S2, à la GRI 102, au CDP et à une demande ESRS d’un client. Seule la présentation change.")}]
]});
})();
