/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 7, ESG data, KPIs and performance measurement.
   Same drawing grammar as art-esg.js, art-c2.js, art-c5.js and art-c6.js. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* No single ledger: a book with pages torn out */
const ledger=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M62 56 L146 44 V166 L62 178 Z" ${sw} ${H}/>
<path d="M154 44 L238 56 V178 L154 166 Z" ${sw}/>
<path d="M146 44 L154 44 M146 166 L154 166" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"><path d="M76 76 L134 68 M76 94 L134 86 M76 112 L120 105"/><path d="M168 68 L226 76 M168 86 L226 94 M168 104 L214 111"/></g>
<path d="M154 60 L176 56 L170 72 L188 68 L180 86 L196 82" fill="none" stroke="currentColor" stroke-width="1.1"/>
<g ${sw}><path d="M196 108 l24 -8 l4 20 l-24 8 Z"/><path d="M40 118 l24 4 l-4 20 l-24 -4 Z"/></g>
<g fill="none" stroke="${G}" stroke-width="1"><path d="M200 116 h14 M200 121 h10"/><path d="M46 124 h12 M46 129 h8"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.loose}</text></g></svg>`;

/* Chain of custody: page, folder, seal */
const custody=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="78" width="52" height="62" rx="3"/><path d="M60 78 v14 h16"/><path d="M38 96 h24 M38 106 h24 M38 116 h16"/></g>
<g ${sw}><path d="M124 82 h44 l12 12 v46 h-56 Z" ${H}/><path d="M168 82 v12 h12"/></g>
<g ${sw}><circle cx="248" cy="109" r="28"/><circle cx="248" cy="109" r="20" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M238 109 l7 8 l14 -16" fill="none" stroke="${G}" stroke-width="1.8"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"><path d="M78 109 H120"/><path d="M182 109 H216"/></g>
<g fill="${G}"><path d="M112 104 l8 5 l-8 5 Z"/><path d="M208 104 l8 5 l-8 5 Z"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="50" y="160">${t.a}</text><text x="150" y="160">${t.b}</text><text x="248" y="160">${t.c}</text></g></svg>`;

/* Four quadrants: leading or lagging, numbers or words */
const quadrants=t=>{const cell=(x,y,quant)=>`<rect x="${x-40}" y="${y-24}" width="80" height="48" rx="3" ${quant?"":H} stroke="currentColor" stroke-width="1.2"/>${quant?`<g fill="currentColor"><rect x="${x-16}" y="${y+10}" width="7" height="12"/><rect x="${x-6}" y="${y+2}" width="7" height="20"/><rect x="${x+4}" y="${y+7}" width="7" height="15"/></g>`:`<g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M${x-20} ${y-8} H${x+20} M${x-20} ${y} H${x+16} M${x-20} ${y+8} H${x+8}"/></g>`}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${T} font-size="9" text-anchor="middle"><text x="132" y="26">${t.quant}</text><text x="228" y="26">${t.qual}</text></g>
<g ${T} font-size="9" text-anchor="end"><text x="80" y="72">${t.lead}</text><text x="80" y="146">${t.lag}</text></g>
${cell(132,64,true)}${cell(228,64,false)}${cell(132,138,true)}${cell(228,138,false)}</svg>`;};

/* A living register */
const register=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M70 66 L150 56 V170 L70 180 Z" ${sw} ${H}/><path d="M158 56 L238 66 V180 L158 170 Z" ${sw}/>
<path d="M150 56 L158 56 M150 170 L158 170" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".75"><path d="M84 84 L136 77 M84 100 L136 93 M84 116 L124 110 M84 132 L136 125"/><path d="M172 77 L224 84 M172 93 L224 100 M172 109 L212 115 M172 125 L224 132"/></g>
<path d="M154 56 V30" fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"/><path d="M154 40 C144 38 138 30 138 24 C148 24 154 30 154 38 M154 44 C164 42 170 34 170 28 C160 28 154 34 154 42" fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* The bridge between a definition and the data */
const bridge=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 96 H92 V186 H8 Z" ${sw} ${H}/><path d="M208 96 H292 V186 H208 Z" ${sw} ${H}/>
<path d="M92 112 H208" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M92 112 V186 M208 112 V186" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M96 186 C96 138 204 138 204 186" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M116 152 C116 132 184 132 184 152" fill="none" stroke="currentColor" stroke-width="1"/>
<g ${T} font-size="9" text-anchor="middle"><text x="50" y="140">${t.a}</text><text x="250" y="140">${t.b}</text></g></svg>`;

/* A watermill on an empty channel */
const mill=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 184 H292" ${sw}/>
<path d="M8 148 H118 M8 172 H118" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="${G}" stroke-width="1.1" stroke-dasharray="4 4"><path d="M14 158 H96"/><path d="M20 164 H88"/></g>
<path d="M170 84 H262 V184 H170 Z" ${sw}/><path d="M164 84 L216 48 L268 84" ${sw}/>
<g ${sw}><rect x="196" y="130" width="26" height="32"/><rect x="230" y="112" width="20" height="20"/></g>
<circle cx="120" cy="122" r="46" ${sw}/><circle cx="120" cy="122" r="9" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width="1.2">${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;const x1=120+12*Math.cos(a),y1=122+12*Math.sin(a),x2=120+44*Math.cos(a),y2=122+44*Math.sin(a);const px=Math.cos(a+Math.PI/2),py=Math.sin(a+Math.PI/2);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/><path d="M${(x2-4*px).toFixed(1)} ${(y2-4*py).toFixed(1)} L${(x2+4*px).toFixed(1)} ${(y2+4*py).toFixed(1)}"/>`}).join("")}</g>
<path d="M166 122 H120" fill="none" stroke="currentColor" stroke-width="2.2"/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="60" y="140">${t.dry}</text></g></svg>`;

/* The axis that flatters */
const chart=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M56 24 V178 H272" ${sw}/>
<path d="M50 84 l8 -6 l-8 -6 M50 120 l8 -6 l-8 -6" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".5"><path d="M56 60 H272 M56 100 H272 M56 140 H272"/></g>
<path d="M72 52 L120 62 L168 96 L216 112 L264 150" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="${G}"><circle cx="72" cy="52" r="3"/><circle cx="120" cy="62" r="3"/><circle cx="168" cy="96" r="3"/><circle cx="216" cy="112" r="3"/><circle cx="264" cy="150" r="3"/></g>
<g ${T} font-size="8.5" fill="${G}"><text x="270" y="70" text-anchor="end">${t.cut}</text></g></svg>`;

/* Two dashboards, two audiences */
const dashboards=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="18" y="34" width="120" height="140" rx="4" ${sw}/>
<rect x="162" y="34" width="120" height="140" rx="4" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width="1.3">${[0,1,2].map(i=>{const x=48+i*30;return `<path d="M${x-12} 108 A12 12 0 0 1 ${x+12} 108"/><path d="M${x} 108 L${x+7} 99"/>`}).join("")}</g>
<g ${TC} font-size="11" text-anchor="middle"><text x="48" y="132">${t.n1}</text><text x="78" y="132">${t.n2}</text><text x="108" y="132">${t.n3}</text></g>
<g fill="none" stroke="currentColor" stroke-width="1.1">${[0,1,2,3,4,5].map(i=>`<path d="M176 ${58+i*20} H${206+i*6}"/><rect x="176" y="${54+i*20}" width="${20+i*8}" height="8" fill="url(#hatch)" stroke="currentColor" stroke-width=".7"/>`).join("")}</g>
<g ${T} font-size="9" text-anchor="middle"><text x="78" y="192">${t.board}</text><text x="222" y="192">${t.ops}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c7ledger:BI(ledger,{alt:"A book with pages torn out",loose:"loose pages, no single book"},{alt:"Un livre aux pages arrachées",loose:"des feuilles volantes, aucun livre unique"}),
 c7custody:BI(custody,{alt:"A chain of custody from page to seal",a:"the figure",b:"the file",c:"the proof"},{alt:"Une chaîne de preuve, de la fiche au sceau",a:"le chiffre",b:"le dossier",c:"la preuve"}),
 c7quad:BI(quadrants,{alt:"Four quadrants of indicators",quant:"figures",qual:"words",lead:"leading",lag:"lagging"},{alt:"Quatre quadrants d’indicateurs",quant:"chiffres",qual:"mots",lead:"avancé",lag:"retardé"}),
 c7register:BI(register,{alt:"A register that grows",alive:""},{alt:"Un registre qui vit",alive:""}),
 c7bridge:BI(bridge,{alt:"A bridge between two banks",a:"the definition",b:"the data"},{alt:"Un pont entre deux rives",a:"la définition",b:"la donnée"}),
 c7mill:BI(mill,{alt:"A watermill on a dry channel",dry:"no water, no turning"},{alt:"Un moulin à eau sur un canal à sec",dry:"pas d’eau, pas de rotation"}),
 c7chart:BI(chart,{alt:"A line chart with a cut axis",cut:"the axis that flatters"},{alt:"Une courbe à l’axe tronqué",cut:"l’axe qui flatte"}),
 c7dash:BI(dashboards,{alt:"Two dashboards side by side",board:"board",ops:"operations",n1:"CO₂",n2:"%",n3:"SST"},{alt:"Deux tableaux de bord côte à côte",board:"conseil",ops:"opérations",n1:"CO₂",n2:"%",n3:"SST"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c7:[
 ["c7m1l1",0,0,{l:"art",art:"c7ledger",h:_("There is no single ledger","Il n’y a pas de livre unique"),p:_("Financial data lives in one controlled system. ESG data lives in invoices, meters, HR files, supplier spreadsheets and emails, held by people who do not report to you.","La donnée financière vit dans un système unique et contrôlé. La donnée ESG vit dans des factures, des compteurs, des fichiers RH, des tableurs fournisseurs et des courriels, tenus par des personnes qui ne dépendent pas de vous.")}],
 ["c7m1l3",0,0,{l:"art",art:"c7custody",h:_("From the figure to the proof","Du chiffre à la preuve"),p:_("Investment-grade data survives three questions: what exactly is disclosed, can someone challenge it, and has anyone assured it. The answer is a file, not a number.","Une donnée de qualité tient à trois questions : qu’est-ce qui est publié exactement, quelqu’un peut-il le contester, et est-ce vérifié. La réponse est un dossier, pas un chiffre.")}],
 ["c7m2l2",0,0,{l:"art",art:"c7quad",h:_("A set, not a list","Un jeu d’indicateurs, pas une liste"),p:_("Numbers and words, leading and lagging. A register that only counts what already happened tells the board where it has been, never where it is going.","Des chiffres et des mots, des indicateurs avancés et retardés. Un registre qui ne compte que le passé dit au conseil d’où il vient, jamais où il va.")}],
 ["c7m2l3",0,0,{l:"art",art:"c7register",h:_("A register is a living document","Un registre est un document vivant"),p:_("It changes when a topic becomes material, when a method improves or when a target moves. Written once and filed, it is already out of date.","Il change quand un enjeu devient matériel, quand une méthode s’améliore ou qu’un objectif bouge. Rédigé une fois puis classé, il est déjà périmé.")}],
 ["c7m3l1",0,0,{l:"art",art:"c7bridge",h:_("The template is the bridge","Le modèle est le pont"),p:_("A definition on one bank, a site’s reality on the other. The template is what lets a plant fill in a figure that means the same thing in Stuttgart and in Mexico.","Une définition sur une rive, la réalité d’un site sur l’autre. Le modèle est ce qui permet à une usine de remplir un chiffre qui veut dire la même chose à Stuttgart et au Mexique.")}],
 ["c7m3l3",0,0,{l:"art",art:"c7mill",h:_("Software turns a wheel. It does not bring the water.","Le logiciel fait tourner la roue. Il n’amène pas l’eau."),p:_("A platform collects, aggregates and traces what already exists. Buy it before the process exists and you have automated an empty channel.","Une plateforme collecte, agrège et trace ce qui existe déjà. L’acheter avant que le processus existe, c’est automatiser un canal vide.")}],
 ["c7m4l1",0,2,{l:"hero",kick:_("GHG intensity, sector median","Intensité GES, médiane du secteur"),big:_("34.5","34,5"),sub:_("tCO₂e per €m for industrial manufacturing (CDP). Volta Germany sits at 28.4, Mexico at 42.1: one group figure hides both.","tCO₂e par million d’euros pour l’industrie (CDP). Volta Allemagne est à 28,4, le Mexique à 42,1 : un chiffre de groupe cache les deux.")}],
 ["c7m4l2",0,0,{l:"art",art:"c7chart",h:_("Read the axis before the trend","Lisez l’axe avant la tendance"),p:_("A cut axis makes a small movement look like a collapse, and a real improvement look flat. Before celebrating or worrying, check where zero is.","Un axe tronqué transforme un petit mouvement en effondrement, et une vraie amélioration en plat. Avant de se réjouir ou de s’inquiéter, vérifiez où se trouve le zéro.")}],
 ["c7m2l3",0,2,{l:"hero",kick:_("Volta’s KPI register","Le registre d’indicateurs de Volta"),big:_("35","35"),sub:_("indicators across the three pillars, of which only seven are leading. The board sees the past thirty-five times and the future seven.","indicateurs sur les trois piliers, dont sept seulement sont avancés. Le conseil voit le passé trente-cinq fois et l’avenir sept fois.")}],
 ["c7m4l3",0,0,{l:"art",art:"c7dash",h:_("Two audiences, two dashboards","Deux publics, deux tableaux de bord"),p:_("The board needs three figures and the decision they support. Operations need the detail that tells them what to fix this week. One screen for both serves neither.","Le conseil a besoin de trois chiffres et de la décision qu’ils éclairent. Les opérations ont besoin du détail qui dit quoi corriger cette semaine. Un seul écran pour les deux ne sert ni l’un ni l’autre.")}]
]});
})();
