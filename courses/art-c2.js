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
const node=(x,y,l)=>`<rect x="${x-29}" y="${y-12}" width="58" height="24" rx="4" ${sw}/><text x="${x}" y="${y+4}" text-anchor="middle" ${T} font-size="10">${l}</text>`;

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

/* Four gates, in order */
const gates=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 194 H286" ${sw}/>
<path d="M26 66 H274 V192 H26 Z" ${sw}/><path d="M26 66 H274" fill="none" stroke="currentColor" stroke-width="2.2"/>
<g ${H}><path d="M26 66 H45 V192 H26 Z"/><path d="M79 66 H103 V192 H79 Z"/><path d="M137 66 H161 V192 H137 Z"/><path d="M195 66 H219 V192 H195 Z"/><path d="M253 66 H274 V192 H253 Z"/></g>
<g ${sw}><path d="M45 192 V143 a17 17 0 0 1 34 0 V192"/><path d="M103 192 V143 a17 17 0 0 1 34 0 V192"/><path d="M161 192 V143 a17 17 0 0 1 34 0 V192"/><path d="M219 192 V143 a17 17 0 0 1 34 0 V192"/></g>
<g ${TC} font-size="14" text-anchor="middle"><text x="62" y="58">1</text><text x="120" y="58">2</text><text x="178" y="58">3</text><text x="236" y="58">4</text></g>
<path d="M14 200 H286" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 4"/></svg>`;

/* Three layers: universal, sector, topic */
const strata=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M22 56 H278 V196 H22 Z" ${sw}/><path d="M22 56 H278" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M22 90 H278 M22 136 H278" ${sw}/>
<g ${H}><path d="M22 90 H278 V136 H22 Z" opacity=".45"/><path d="M22 136 H278 V196 H22 Z"/></g>
<path d="M36 56 l4 -10 M46 56 l3 -7 M262 56 l4 -9 M272 56 l3 -6" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M150 56 v-16 M150 48 c-7 -3 -11 -9 -11 -13 c6 0 9 4 11 9 M150 50 c7 -3 11 -9 11 -13 c-6 0 -9 4 -11 9" ${sw}/>
<g ${T} font-size="10"><text x="36" y="77" fill="${G}">GRI 101–418</text><text x="36" y="118">GRI 11+</text><text x="36" y="172">GRI 1 · 2 · 3</text></g></svg>`;

/* TCFD: four directions */
const compass=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="104" r="62" ${sw}/><circle cx="150" cy="104" r="48" fill="none" stroke="currentColor" stroke-width=".8"/>
<path d="M150 42 V166 M88 104 H212" fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"/>
<g fill="${G}"><path d="M150 28 l6 12 h-12 Z"/><path d="M150 180 l6 -12 h-12 Z"/><path d="M226 104 l-12 6 v-12 Z"/><path d="M74 104 l12 6 v-12 Z"/></g>
<path d="M150 104 L182 76 L168 108 Z" fill="${G}" stroke="currentColor" stroke-width="1"/><circle cx="150" cy="104" r="5" fill="currentColor"/>
<g ${T} font-size="9.5" text-anchor="middle"><text x="150" y="20">${t.n}</text><text x="150" y="198">${t.s}</text></g>
<text x="232" y="101" ${T} font-size="9.5" text-anchor="start">${t.e}</text>
<text x="68" y="101" ${T} font-size="9.5" text-anchor="end">${t.w}</text></svg>`;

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

/* One source, several outlets */
const aqueduct=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 158 C36 158 42 126 60 96 L70 96 L70 158 Z" ${sw} ${H}/><path d="M14 158 H70" ${sw}/>
<path d="M24 140 c5 -5 10 -5 15 0 c5 5 10 5 15 0" fill="none" stroke="${G}" stroke-width="1.2"/><circle cx="40" cy="128" r="2.4" fill="${G}"/>
<path d="M70 74 H272 V86 H70 Z" ${sw}/><path d="M74 80 H268" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/>
<g ${sw}><path d="M64 86 V158 M64 158 H56 M64 158 H72"/><path d="M248 86 V158 M248 158 H240 M248 158 H256"/></g>
<g fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 3"><path d="M84 86 V114"/><path d="M134 86 V114"/><path d="M184 86 V114"/><path d="M232 86 V114"/></g>
<g ${sw}><path d="M66 114 H102 V130 H66 Z"/><path d="M116 114 H152 V130 H116 Z"/><path d="M166 114 H202 V130 H166 Z"/><path d="M214 114 H250 V130 H214 Z"/></g>
<g fill="none" stroke="${G}" stroke-width="1"><path d="M68 124 H100"/><path d="M118 124 H150"/><path d="M168 124 H200"/><path d="M216 124 H248"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="84" y="148">GRI</text><text x="134" y="148">S2</text><text x="184" y="148">CDP</text><text x="232" y="148">ESRS</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c2landscape:BI(landscape,{alt:"A crowded landscape"},{alt:"Un paysage encombré"}),
 c2network:BI(network,{alt:"Five systems and their links"},{alt:"Cinq systèmes et leurs liens"}),
 c2gates:BI(gates,{alt:"Four gates in a wall"},{alt:"Quatre portes dans un mur"}),
 c2strata:BI(strata,{alt:"Three layers of ground"},{alt:"Trois couches de sol"}),
 c2compass:BI(compass,{alt:"A compass with four directions",n:"Governance",e:"Strategy",s:"Risk management",w:"Metrics and targets"},{alt:"Une boussole à quatre directions",n:"Gouvernance",e:"Stratégie",s:"Gestion des risques",w:"Indicateurs et objectifs"}),
 c2funnel:BI(funnel,{alt:"A funnel",top:"≈ 50,000",bottom:"1,000 employees · €450m"},{alt:"Un entonnoir",top:"≈ 50 000",bottom:"1 000 salariés · 450 M€"}),
 c2double:BI(doubleMat,{alt:"Two directions between company and world",left:"Impact",right:"Financial"},{alt:"Deux sens entre l’entreprise et le monde",left:"Impact",right:"Financier"}),
 c2aqueduct:BI(aqueduct,{alt:"An aqueduct with four outlets"},{alt:"Un aqueduc à quatre sorties"})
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
