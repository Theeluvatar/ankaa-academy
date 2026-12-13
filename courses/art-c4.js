/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 4, social responsibility and supply chain due diligence.
   Same drawing grammar as art-c5.js: navy line work, fine hatching, gold accents, labels in both languages. Figures match the Cascade case. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const person=(x,y,s=1,h=false)=>`<g ${sw}><circle cx="${x}" cy="${y}" r="${4*s}" ${h?H:""}/><path d="M${x-6*s} ${y+16*s} q${6*s} -${12*s} ${12*s} 0"/></g>`;

/* Three rings of people: the few Cascade employs, the many its suppliers employ, the communities around both */
const rings=t=>{let p="";[[150,76,1,1],[132,88,1,1],[168,88,1,1]].forEach(a=>p+=person(...a));
 for(let i=0;i<10;i++){const a=i*Math.PI/5+.3;p+=person(150+70*Math.cos(a),84+38*Math.sin(a),.8);}
 for(let i=0;i<14;i++){const a=i*Math.PI/7+.1;p+=person(150+122*Math.cos(a),84+62*Math.sin(a),.65);}
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.1"><ellipse cx="150" cy="84" rx="40" ry="24"/><ellipse cx="150" cy="84" rx="96" ry="52" stroke-dasharray="4 3"/><ellipse cx="150" cy="84" rx="144" ry="78" stroke-dasharray="2 4"/></g>${p}
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M14 192 h18"/><path d="M110 192 h18" stroke-dasharray="4 3"/><path d="M216 192 h18" stroke-dasharray="2 4"/></g>
<g ${T} font-size="8.5"><text x="36" y="195">${t.own}</text><text x="132" y="195">${t.chain}</text><text x="238" y="195">${t.comm}</text></g></svg>`;};

/* Protect, respect, remedy: three columns under one pediment */
const temple=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 56 L150 20 L260 56 Z"/><rect x="36" y="56" width="228" height="12"/><rect x="28" y="170" width="244" height="10"/><rect x="20" y="180" width="260" height="10"/></g>
<g ${sw}>${[70,150,230].map(x=>`<rect x="${x-18}" y="68" width="36" height="8"/><path d="M${x-14} 76 V162 M${x+14} 76 V162 M${x-5} 80 V160 M${x+5} 80 V160"/><rect x="${x-20}" y="162" width="40" height="8"/>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="70" y="124" transform="rotate(-90 70 124)">${t.a}</text><text x="150" y="124" transform="rotate(-90 150 124)">${t.b}</text><text x="230" y="124" transform="rotate(-90 230 124)">${t.c}</text></g>
<text x="150" y="48" ${TC} font-size="13" text-anchor="middle">${t.top}</text></svg>`;

/* A passport in a locked drawer: the most common sign of forced labour */
const passport=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 110 H260 V184 H40 Z"/><path d="M40 110 L66 86 H234 L260 110"/><path d="M60 128 H240 V170 H60 Z" ${H}/></g>
<g ${sw}><rect x="112" y="40" width="76" height="98" rx="5" fill="var(--engpaper,#1A2747)"/><circle cx="150" cy="78" r="16"/><path d="M134 78 H166 M150 62 C142 70 142 86 150 94 C158 86 158 70 150 62"/><path d="M126 112 H174 M132 122 H168"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><rect x="138" y="146" width="24" height="18" rx="3"/><path d="M143 146 v-6 a7 7 0 0 1 14 0 v6"/><circle cx="150" cy="155" r="2" fill="${G}"/></g>
<g ${T} font-size="9.5" text-anchor="middle"><text x="150" y="30">${t.top}</text><text x="150" y="202">${t.bottom}</text></g></svg>`;

/* A tiered chain that fades into fog: visibility drops with each tier */
const tiers=t=>{const X=[[60,1],[150,.6],[240,.25]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${X.map(([x,o],i)=>`<g opacity="${o}"><g ${sw}><path d="M${x-30} 150 V112 L${x-14} 102 V112 L${x+2} 102 V112 L${x+18} 102 V150 Z" ${i===0?H:""}/><rect x="${x-24}" y="80" width="8" height="26"/></g>${i<2?`<path d="M${x+26} 130 H${x+60}" stroke="${G}" stroke-width="1.3" stroke-dasharray="3 3"/><path d="M${x+54} 125 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.3"/>`:""}</g>`).join("")}
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".55">${[60,74,88,102,116,130,144,158].map((y,i)=>`<path d="M${196+i%2*8} ${y} q10 -4 20 0 t20 0 t20 0 t20 0"/>`).join("")}</g>
<path d="M20 162 H280" ${sw}/>
<g ${T} font-size="9.5" text-anchor="middle"><text x="48" y="184">${t.t1}</text><text x="146" y="184">${t.t2}</text><text x="240" y="184">${t.t3}</text></g>
<g ${T} font-size="8.5" text-anchor="middle" fill="${G}"><text x="48" y="198">${t.v1}</text><text x="146" y="198">${t.v2}</text><text x="240" y="198">${t.v3}</text></g></svg>`;};

/* An auditor's lens over one window of the factory */
const lens=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 170 V90 L70 66 V90 L110 66 V90 L150 66 V90 L190 66 V170 Z"/>${[46,86,126,166].map(x=>`<rect x="${x-10}" y="${104}" width="20" height="18" ${x===86?"":H}/><rect x="${x-10}" y="${136}" width="20" height="18" ${H}/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="2"><circle cx="86" cy="112" r="24"/><path d="M104 130 L148 176" stroke-width="5" stroke-linecap="round"/></g>
<g ${sw}><path d="M222 60 h52 v70 h-52z"/><path d="M230 76 h36 M230 88 h36 M230 100 h26"/><path d="M232 116 l6 6 l12 -12" stroke="${G}"/></g>
<g ${T} font-size="9.5" text-anchor="middle"><text x="86" y="40">${t.seen}</text><text x="248" y="150">${t.report}</text></g>
<text x="248" y="164" ${T} font-size="8.5" text-anchor="middle" fill="${G}">${t.day}</text></svg>`;

/* A ladder with its first rung broken */
const ladder=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M110 196 L130 20 M190 196 L170 20"/><path d="M128 40 H172 M126 64 H174 M123 88 H177 M120 112 H180 M117 136 H183"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><path d="M114 160 H140 L146 154"/><path d="M158 168 L164 162 H186"/></g>
<g ${sw}>${person(62,148,1.3)}${person(236,30,1.3,true)}</g>
<g ${T} font-size="9" text-anchor="middle"><text x="62" y="184">${t.entry}</text><text x="62" y="197" fill="${G}">${t.e2}</text><text x="236" y="70">${t.top}</text><text x="236" y="83" fill="${G}">${t.t2}</text></g>
<text x="196" y="178" ${T} font-size="9" fill="${G}">${t.broken}</text></svg>`;

/* A village and an open gate: consent given through the community's own process */
const gate=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[[40,120],[80,110],[120,124]].map(([x,y])=>`<path d="M${x-18} ${y+30} V${y} L${x} ${y-16} L${x+18} ${y} V${y+30} Z" ${H}/><rect x="${x-5}" y="${y+12}" width="10" height="18"/>`).join("")}</g>
<path d="M14 156 H286" ${sw}/>
<g ${sw}><path d="M180 156 V70 M250 156 V70"/><path d="M180 82 L206 100 V156 M180 82 H206"/><path d="M250 82 L224 100 V156 M250 82 H224"/></g>
<g ${sw}><path d="M196 34 h38 v28 h-38z"/><path d="M202 42 h26 M202 50 h18"/></g><path d="M222 56 q6 -6 10 0" fill="none" stroke="${G}" stroke-width="1.5"/>
<g ${T} font-size="9.5" text-anchor="middle"><text x="80" y="76">${t.village}</text><text x="215" y="24">${t.terms}</text></g>
<g ${T} font-size="8.5" text-anchor="middle" fill="${G}"><text x="150" y="182">${t.f1}</text><text x="150" y="198">${t.f2}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c4rings:BI(rings,{alt:"Three rings of people",own:"Own staff",chain:"Supplier workers",comm:"Communities"},{alt:"Trois cercles de personnes",own:"Salariés",chain:"Fournisseurs",comm:"Communautés"}),
 c4temple:BI(temple,{alt:"Three columns under one pediment",a:"Protect",b:"Respect",c:"Remedy",top:"UNGPs 2011"},{alt:"Trois colonnes sous un fronton",a:"Protéger",b:"Respecter",c:"Réparer",top:"Principes 2011"}),
 c4passport:BI(passport,{alt:"A passport above a locked drawer",top:"“Kept for safekeeping”",bottom:"Retained documents: an ILO indicator"},{alt:"Un passeport au-dessus d’un tiroir verrouillé",top:"« Gardé pour sa sécurité »",bottom:"Papiers confisqués : un indicateur de l’OIT"}),
 c4tiers:BI(tiers,{alt:"Three tiers of factories fading into fog",t1:"Tier 1",t2:"Tier 2",t3:"Tier 3+",v1:"known",v2:"partly known",v3:"opaque"},{alt:"Trois rangs d’usines qui s’effacent dans le brouillard",t1:"Rang 1",t2:"Rang 2",t3:"Rang 3+",v1:"connu",v2:"en partie",v3:"opaque"}),
 c4lens:BI(lens,{alt:"A magnifying glass over one factory window",seen:"What the audit sees",report:"Audit report",day:"one day, announced"},{alt:"Une loupe sur une fenêtre d’usine",seen:"Ce que voit l’audit",report:"Rapport d’audit",day:"un jour, annoncé"}),
 c4ladder:BI(ladder,{alt:"A ladder with a broken first rung",entry:"Workforce",e2:"43% women",top:"Senior leaders",t2:"22% women",broken:"First promotion"},{alt:"Une échelle au premier barreau cassé",entry:"Effectif",e2:"43 % de femmes",top:"Direction",t2:"22 % de femmes",broken:"Première promotion"}),
 c4gate:BI(gate,{alt:"A village beside an open gate",village:"Orang Asli villages",terms:"Conditions",f1:"Free · Prior · Informed",f2:"Consent, with the option to refuse"},{alt:"Un village près d’une porte ouverte",village:"Villages orang asli",terms:"Conditions",f1:"Libre · Préalable · Éclairé",f2:"Consentement, avec la possibilité de refuser"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c4:[
 ["c4m1l1",0,1,{l:"art",art:"c4rings",h:_("Who Cascade affects","Qui Cascade affecte"),p:_("5,000 employees, about 18,000 people at its suppliers, and the communities around both. Most of the people in scope never appear on its payroll.","5 000 salariés, environ 18 000 personnes chez ses fournisseurs, et les communautés autour. La plupart des personnes concernées n’apparaissent jamais sur sa paie.")}],
 ["c4m1l2",0,2,{l:"art",art:"c4temple",h:_("Three pillars, three duty-holders","Trois piliers, trois titulaires"),p:_("States protect, companies respect, and victims must have somewhere to go. A company cannot point to a weak state to excuse its own pillar.","Les États protègent, les entreprises respectent, et les victimes doivent avoir un recours. Une entreprise ne peut pas invoquer un État faible pour excuser son propre pilier.")}],
 ["c4m1l3",0,3,{l:"hero",kick:_("Children in child labour worldwide, 2024","Enfants au travail dans le monde, 2024"),big:_("138 million","138 millions"),sub:_("Of whom 54 million in hazardous work. About six in ten work in agriculture, where palm oil, cotton and cocoa supply chains begin. Source: ILO and UNICEF, 2025.","Dont 54 millions dans des travaux dangereux. Environ six sur dix travaillent dans l’agriculture, là où commencent les chaînes de l’huile de palme, du coton et du cacao. Source : OIT et UNICEF, 2025.")}],
 ["c4m2l1",0,2,{l:"art",art:"c4passport",h:_("The drawer nobody opens","Le tiroir que personne n’ouvre"),p:_("A passport held “for safekeeping” stops a worker from leaving. Combined with recruitment debt, it is how forced labour looks on an ordinary plantation.","Un passeport gardé « pour sa sécurité » empêche un travailleur de partir. Ajouté à une dette de recrutement, c’est à cela que ressemble le travail forcé dans une plantation ordinaire.")}],
 ["c4m3l3",0,2,{l:"art",art:"c4lens",h:_("One window, one day","Une fenêtre, un jour"),p:_("An audit looks closely at what it is shown on the day it is expected. Worker voice and outside sources cover the windows it never sees.","Un audit examine de près ce qu’on lui montre le jour où on l’attend. La voix des travailleurs et les sources extérieures couvrent les fenêtres qu’il ne voit jamais.")}],
 ["c4m3l4",0,1,{l:"art",art:"c4tiers",h:_("Visibility fades with distance","La visibilité s’efface avec la distance"),p:_("Cascade knows its Tier 1 plants by name. Beyond them sit the mills, farms and labour brokers where the most serious abuses are found.","Cascade connaît ses usines de rang 1 par leur nom. Au-delà se trouvent les huileries, les fermes et les recruteurs, là où l’on trouve les atteintes les plus graves.")}],
 ["c4m4l1",0,1,{l:"art",art:"c4ladder",h:_("The broken rung","Le premier échelon cassé"),p:_("Women are 43% of Cascade’s workforce and 22% of its senior leaders. The loss happens at the first promotion and compounds at every rung above it.","Les femmes font 43 % de l’effectif de Cascade et 22 % de sa direction. La perte se produit à la première promotion et se cumule à chaque barreau au-dessus.")}],
 ["c4m4l2",0,2,{l:"hero",kick:_("Cascade’s promotion parity ratio","Le ratio de parité des promotions de Cascade"),big:_("0.57","0,57"),sub:_("Women are promoted at 8% a year, men at 14%. Held for a decade, that one gap explains most of the difference at the top.","Les femmes sont promues à 8 % par an, les hommes à 14 %. Maintenu dix ans, ce seul écart explique l’essentiel de la différence au sommet.")}],
 ["c4m5l1",0,3,{l:"art",art:"c4gate",h:_("The gate opens from the inside","La porte s’ouvre de l’intérieur"),p:_("After eight months of meetings, the villages agreed on conditions about boundaries and water. Consent that could not have been refused would not have been consent.","Après huit mois de réunions, les villages ont accepté sous conditions sur les limites et l’eau. Un consentement qu’on ne pouvait pas refuser n’en aurait pas été un.")}]
]});
})();
