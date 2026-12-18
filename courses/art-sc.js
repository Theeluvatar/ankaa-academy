/* Engraved illustrations (style B1) for course sc, Responsible Supply Chains. Same style and placement mechanism as
   courses/art-i9.js. Case company: Merova Group. The course is mostly text cards: drawings go into its three slide decks
   (sc11, sc21, sc51). Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Tiers upstream: risk grows while visibility shrinks */
const tiers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M88 64 L286 44 L286 76 Z" fill="${G}" opacity=".85"/>
<path d="M88 182 L88 204 L286 194 Z" ${H}/><path d="M88 182 L88 204 L286 194 Z" ${sw}/>
<path d="M14 150 H286" ${sw}/>
<g ${sw}><rect x="20" y="104" width="42" height="46" ${P}/><path d="M28 114 h8 M44 114 h8 M28 126 h8 M44 126 h8 M36 150 v-12 h10 v12"/></g>
<path d="M56 104 h6 v46 h-6 Z" ${H}/>
<g ${sw}><path d="M94 150 V112 l14 -10 v10 l14 -10 v10 l14 -10 v10 l10 -7 V150 Z" ${P}/><path d="M104 150 v-14 h10 v14"/></g>
<text x="128" y="134" text-anchor="middle" ${TC} font-size="17">60</text>
<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" stroke-linecap="round"><path d="M170 150 V112 h40 V150"/><path d="M196 112 V86 h8 V112"/><path d="M178 124 h10 M192 124 h10"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" stroke-linecap="round">${[236,254,272].map(x=>`<path d="M${x} 150 V126"/><circle cx="${x}" cy="122" r="5"/><circle cx="${x-6}" cy="134" r="3.5"/><circle cx="${x+6}" cy="138" r="3.5"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="41" y="168">Merova</text><text x="120" y="168">${t.t1}</text><text x="190" y="168">${t.t2}</text><text x="254" y="168">${t.t3}</text></g>
<g ${T} font-size="10"><text x="16" y="64" fill="${G}">${t.risk}</text><text x="16" y="197">${t.vis}</text></g></svg>`;

/* CSDDD scope: the customers are in, Merova is out, but the questions still reach it */
const scope=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="150" y="30" width="138" height="126" fill="${G}" opacity=".07"/>
<rect x="150" y="30" width="138" height="126" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="5 3"/>
<text x="219" y="50" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.thr}</text>
<path d="M14 150 H286" ${sw}/>
${[164,226].map(x=>`<g ${sw}><path d="M${x} 150 V96 h46 V150" ${P}/><path d="M${x-4} 96 l6 -12 h38 l6 12 Z" ${P}/><path d="M${x+8} 150 v-22 h12 v22 M${x+28} 106 h12 v14 h-12 Z"/></g><path d="M${x+40} 96 h6 v54 h-6 Z" ${H}/>`).join("")}
<g ${sw}><rect x="28" y="104" width="62" height="46" ${P}/><path d="M38 114 h10 M56 114 h10 M38 128 h10 M56 128 h10 M52 150 v-12 h12 v12"/></g>
<path d="M84 104 h6 v46 h-6 Z" ${H}/>
<path d="M146 76 C126 72 112 82 100 98" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M98 90 l1 9 l8 -4" fill="none" stroke="${G}" stroke-width="1.4"/>
<text x="112" y="62" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.ask}</text>
<g ${T} font-size="10" text-anchor="middle"><text x="59" y="170">${t.mer}</text><text x="219" y="170">${t.cust}</text></g></svg>`;

/* Passports kept "for safety": the dormitory and the locked drawer */
const passport=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 160 H286" ${sw}/>
<g ${sw}><path d="M30 160 V58 M112 160 V58"/><rect x="30" y="80" width="82" height="12" ${P}/><rect x="30" y="126" width="82" height="12" ${P}/><path d="M36 80 q8 -8 16 0 M36 126 q8 -8 16 0"/></g>
<path d="M30 92 h82 v4 h-82 Z M30 138 h82 v4 h-82 Z" ${H}/>
<g ${sw}><rect x="172" y="62" width="88" height="98" ${P}/><path d="M172 94 H260 M172 128 H260"/><rect x="160" y="100" width="100" height="22" ${P}/></g>
<path d="M254 62 h6 v98 h-6 Z" ${H}/>
${[172,192,212].map(x=>`<rect x="${x}" y="88" width="16" height="20" rx="1.5" fill="${G}" stroke="${G}"/><circle cx="${x+8}" cy="96" r="3.5" fill="none" stroke="#FBF6EE" stroke-width=".8"/>`).join("")}
<g ${sw}><rect x="205" y="74" width="12" height="10" ${P}/><path d="M207 74 v-4 a4 4 0 0 1 8 0 v4"/><path d="M206 140 h20"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="71" y="180">${t.dorm}</text><text x="216" y="180">${t.kept}</text></g></svg>`;

/* Debt bondage: a recruitment fee becomes a chain */
const debt=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 160 H286" ${sw}/>
<g ${sw}>${[0,1,2].map(i=>`<rect x="${34-i*3}" y="${134-i*12}" width="58" height="24" rx="2" ${P}/>`).join("")}<circle cx="57" cy="122" r="6"/></g>
<text x="57" y="126" text-anchor="middle" ${TC} font-size="11">$</text>
<g fill="none" stroke="${G}" stroke-width="2.2">${[0,1,2,3,4].map(i=>`<ellipse cx="${108+i*22}" cy="134" rx="13" ry="${i%2?4:8}"/>`).join("")}</g>
<g ${sw}><circle cx="240" cy="72" r="11" ${P}/><path d="M240 84 V124 M240 98 l-16 14 M240 98 l16 14 M240 124 l-12 34 M240 124 l12 34"/><path d="M220 152 h12"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="57" y="178">${t.fee1}</text><text x="57" y="191">${t.fee2}</text><text x="152" y="178" fill="${G}">${t.debt1}</text><text x="152" y="191" fill="${G}">${t.debt2}</text><text x="240" y="178">${t.worker}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 sctiers:BI(tiers,{alt:"Merova, its 60 tier 1 garment factories, then tier 2 mills and cotton farms drawn in dotted lines; risk widens upstream while visibility narrows",t1:"tier 1",t2:"tier 2",t3:"cotton",risk:"risk",vis:"visibility"},{alt:"Merova, ses 60 ateliers de rang 1, puis les filatures de rang 2 et les champs de coton en pointillés ; le risque s’élargit en amont pendant que la visibilité se réduit",t1:"rang 1",t2:"rang 2",t3:"coton",risk:"risque",vis:"visibilité"}),
 scscope:BI(scope,{alt:"Two EU retailers inside the CSDDD scope, above 5,000 staff; Merova, 3,200 staff, outside, still receives their requests",thr:"> 5,000 staff",ask:"requests",mer:"Merova, 3,200",cust:"EU retailers"},{alt:"Deux distributeurs européens dans le champ de la CSDDD, au-delà de 5 000 salariés ; Merova, 3 200 salariés, hors champ, reçoit quand même leurs demandes",thr:"> 5 000 salariés",ask:"demandes",mer:"Merova, 3 200",cust:"distributeurs UE"}),
 scpassport:BI(passport,{alt:"Bunk beds in a dormitory, and a locked drawer holding the workers’ passports",dorm:"dormitory",kept:"passports kept"},{alt:"Des lits superposés dans un dortoir, et un tiroir fermé à clé qui contient les passeports des ouvriers",dorm:"dortoir",kept:"passeports retenus"}),
 scdebt:BI(debt,{alt:"A recruitment fee turned into a gold chain that ends at a worker",fee1:"recruitment",fee2:"fee",debt1:"debt",debt2:"bondage",worker:"worker"},{alt:"Des frais de recrutement transformés en chaîne dorée qui aboutit à un ouvrier",fee1:"frais de",fee2:"recrutement",debt1:"servitude",debt2:"pour dettes",worker:"ouvrier"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sc:[
 ["sc11",0,1,{l:"hero",kick:_("Garment factories Merova knows well","Ateliers de confection que Merova connaît bien"),big:_("60","60"),sub:_("Tier 1 is in plain sight. About the mills that weave and dye the fabric, one tier further up, Merova knows almost nothing.","Le rang 1 est bien visible. Des usines qui tissent et teignent le tissu, un rang plus loin, Merova ne sait presque rien.")}],
 ["sc11",0,1,{l:"art",art:"sctiers",h:_("Risk grows where you see least","Le risque croît là où l’on voit le moins"),p:_("Merova buys directly from its garment factories, tier 1. Behind them sit the mills, dye houses and cotton farms, tier 2 and beyond: further from view, and usually where the worst impacts are.","Merova achète directement à ses ateliers de confection, le rang 1. Derrière eux se trouvent filatures, teintureries et champs de coton, le rang 2 et au-delà : moins visibles, et c’est souvent là que sont les pires impacts.")}],
 ["sc21",1,1,{l:"hero",kick:_("Companies apply the CSDDD from 26 July","Application de la CSDDD dès le 26 juillet"),big:_("2029","2029"),sub:_("Member States transpose it by 26 July 2028. The Omnibus also removed the climate transition plan obligation and the EU-wide civil liability regime, and capped penalties at 3 % of worldwide turnover.","Les États membres la transposent d’ici le 26 juillet 2028. L’Omnibus a aussi supprimé l’obligation de plan de transition climatique et le régime de responsabilité civile harmonisé, et plafonné les sanctions à 3 % du chiffre d’affaires mondial.")}],
 ["sc21",1,1,{l:"art",art:"scscope",h:_("Out of scope, still asked","Hors champ, mais sollicitée"),p:_("After the Omnibus, the CSDDD covers companies above 5,000 employees and €1.5 billion turnover. Merova, with 3,200, is outside; two of its EU retail customers are inside, and they will ask Merova for information.","Après l’Omnibus, la CSDDD vise les entreprises de plus de 5 000 salariés et 1,5 milliard d’euros de chiffre d’affaires. Merova, 3 200 salariés, est hors champ ; deux de ses clients distributeurs européens y sont, et lui demanderont des informations.")}],
 ["sc51",1,1,{l:"art",art:"scdebt",h:_("A fee that becomes a chain","Des frais qui deviennent une chaîne"),p:_("Migrant workers who paid recruitment fees start their job in debt. That is why they are especially exposed to debt bondage, another of the ILO indicators.","Les travailleurs migrants qui ont payé des frais de recrutement commencent leur emploi endettés. C’est pourquoi ils sont particulièrement exposés à la servitude pour dettes, autre indicateur de l’OIT.")}],
 ["sc51",1,1,{l:"art",art:"scpassport",h:_("Kept “for safety” is still kept","Gardés « par sécurité », ils restent confisqués"),p:_("At a Merova supplier, the dormitory manager holds the workers’ passports. Whatever the reason given, retaining identity documents is one of the ILO indicators of forced labour.","Chez un fournisseur de Merova, le gérant du dortoir garde les passeports des ouvriers. Quelle que soit la raison invoquée, confisquer les papiers d’identité est un indicateur OIT du travail forcé.")}],
]});
})();
