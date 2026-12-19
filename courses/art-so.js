/* Engraved illustrations (style B1) for course so, Sourcing and Supplier Relationships. Same style and placement mechanism
   as courses/art-i9.js. Case company: Atlas Foods. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const pt=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
const f1=p=>p.map(v=>v.toFixed(1)).join(" ");

/* Profit leverage: a small saving lifts a large profit */
const lever=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/>
<path d="M200 116 L186 150 H214 Z" ${H}/><path d="M200 116 L186 150 H214 Z" ${sw}/>
<path d="M26 141 L276 104" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
<rect x="30" y="114" width="26" height="22" fill="${G}" stroke="${G}"/>
<g ${sw}><rect x="218" y="56" width="62" height="48" ${P}/></g>
<text x="249" y="88" text-anchor="middle" ${TC} font-size="19">+24 %</text>
<g ${T} font-size="10" text-anchor="middle"><text x="43" y="170" fill="${G}">${t.save}</text><text x="249" y="46">${t.profit}</text></g></svg>`;

/* The spend cube: what, from whom, who buys */
const cube=t=>{const T0=[150,34],T1=[215,66],T2=[150,98],T3=[85,66],B1=[215,140],B2=[150,172],B3=[85,140];
const grid=(o,a,b)=>[1/3,2/3].map(u=>`<path d="M${f1(pt(o,a,u))} L${f1(pt(b,[a[0]+b[0]-o[0],a[1]+b[1]-o[1]],u))}"/><path d="M${f1(pt(o,b,u))} L${f1(pt(a,[a[0]+b[0]-o[0],a[1]+b[1]-o[1]],u))}"/>`).join("");
const c=pt(T3,T2,1/3),c2=pt(T3,T2,2/3),d=pt(T3,T0,1/3),d2=[c[0]+(d[0]-T3[0]),c[1]+(d[1]-T3[1])],d3=[c2[0]+(d[0]-T3[0]),c2[1]+(d[1]-T3[1])];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${f1(T2)} L${f1(T1)} L${f1(B1)} L${f1(B2)} Z" ${H}/>
<path d="M${f1(T3)} L${f1(T2)} L${f1(B2)} L${f1(B3)} Z" ${P}/>
<path d="M${f1(T0)} L${f1(T1)} L${f1(T2)} L${f1(T3)} Z" ${P}/>
<path d="M${f1(c)} L${f1(c2)} L${f1(d3)} L${f1(d2)} Z" fill="${G}" opacity=".85"/>
<g fill="none" stroke="currentColor" stroke-width=".8">${grid(T3,T2,B3)}${grid(T2,T1,B2)}${grid(T3,T2,T0)}</g>
<g ${sw}><path d="M${f1(T0)} L${f1(T1)} L${f1(B1)} L${f1(B2)} L${f1(B3)} L${f1(T3)} Z M${f1(T3)} L${f1(T2)} L${f1(T1)} M${f1(T2)} L${f1(B2)}"/></g>
<g ${T} font-size="10"><text x="104" y="186" text-anchor="middle">${t.what}</text><text x="196" y="186" text-anchor="middle">${t.whom}</text><text x="224" y="106">${t.who}</text></g></svg>`;};

/* Kraljic: profit impact against supply risk */
const kraljic=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="166" y="28" width="114" height="70" fill="${G}" opacity=".12"/>
<g ${sw}><path d="M52 168 H282 M52 168 V24"/><path d="M276 164 l6 4 l-6 4 M48 30 l4 -6 l4 6"/></g>
<path d="M166 28 V168 M52 98 H280" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><path d="M98 48 q-8 0 -8 10 v14 h24 v-14 q0 -10 -8 -10 Z" ${P}/><path d="M98 48 v-4 h8 v4"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6"><ellipse cx="223" cy="60" rx="9" ry="15"/><path d="M223 45 v30 M217 48 q-3 12 0 24 M229 48 q3 12 0 24"/></g>
<g ${sw}><path d="M218 112 h10 M220 112 v8 l-5 18 h20 l-5 -18 v-8" ${P}/><path d="M217 130 h16"/></g>
<g ${sw}><path d="M92 140 l24 -24 l6 6 l-24 24 l-8 2 Z" ${P}/><path d="M112 120 l6 6"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="109" y="92">${t.lev}</text><text x="223" y="92" fill="${G}">${t.str}</text><text x="109" y="162">${t.non}</text><text x="223" y="162">${t.bot}</text><text x="167" y="186">${t.risk}</text></g>
<g ${T} font-size="10" text-anchor="middle" transform="rotate(-90 36 96)"><text x="36" y="96">${t.imp}</text></g></svg>`;

/* Should-cost: index the resin, negotiate conversion and margin */
const should=t=>{const S=[[55,t.resin,1],[10,t.inks,0],[25,t.conv,0],[10,t.marg,0]];let y=176,o="",lab="";
S.forEach(([v,l,g])=>{const h=v*1.4;y-=h;o+=`<rect x="100" y="${y}" width="46" height="${h}" ${g?`fill="${G}" opacity=".85"`:P} stroke="currentColor" stroke-width="1.3"/>`;lab+=`<text x="158" y="${(y+h/2+3.5).toFixed(1)}">${l} ${v} %</text>`;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M140 36 h6 v140 h-6 Z" ${H}/>${o}
<path d="M14 176 H286" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M92 99 h-6 v77 h6" stroke="${G}"/><path d="M92 36 h-6 v49 h6"/></g>
<g ${T} font-size="10">${lab}</g>
<g ${T} font-size="10" text-anchor="end"><text x="80" y="141" fill="${G}">${t.idx}</text><text x="80" y="64">${t.neg}</text></g></svg>`;};

/* Total cost of ownership: the price is the tip */
const ice=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 80 H92 M206 80 H286" fill="none" stroke="${G}" stroke-width="1.4"/>
<path d="M22 88 h20 M60 88 h18 M224 88 h20 M258 88 h18" fill="none" stroke="${G}" stroke-width=".8"/>
<path d="M112 80 L130 54 L144 62 L160 40 L184 80 Z" ${P}/><path d="M112 80 L130 54 L144 62 L160 40 L184 80" ${sw}/>
<path d="M92 80 L58 124 L76 168 L148 196 L222 178 L250 130 L206 80 Z" ${P}/>
<path d="M206 80 L250 130 L222 178 L208 182 L232 132 L196 86 Z" ${H}/>
<path d="M92 80 L58 124 L76 168 L148 196 L222 178 L250 130 L206 80" ${sw}/>
<g ${T} font-size="10" text-anchor="middle"><text x="124" y="112">${t.fr}</text><text x="180" y="112">${t.du}</text><text x="152" y="142">${t.st}</text><text x="150" y="170">${t.de}</text></g>
<text x="190" y="58" ${T} font-size="10" fill="${G}">${t.price}</text></svg>`;

/* ZOPA: the overlap between the two limits */
const zopa=t=>{const X=p=>30+(p-3.5)*480;const n=v=>t.dec==","?v.replace(".",","):v;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="${X(3.8)}" y="111" width="${X(3.95)-X(3.8)}" height="18" fill="${G}"/>
<path d="M20 120 H282" ${sw}/><path d="M276 116 l6 4 l-6 4" ${sw}/>
${[3.55,3.7,3.8,3.95].map(p=>`<path d="M${X(p)} 112 V128" stroke="currentColor" stroke-width="1.6"/>`).join("")}
<text x="${(X(3.8)+X(3.95))/2}" y="124" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="10" fill="#FBF6EE">ZOPA</text>
<g ${T} font-size="10" text-anchor="middle">${[3.55,3.7,3.8,3.95].map(p=>`<text x="${X(p)}" y="146">${n(p.toFixed(2))}</text>`).join("")}
<text x="${X(3.55)}" y="164">${t.open}</text><text x="${X(3.7)}" y="164">${t.target}</text><text x="${X(3.95)}" y="164">${t.max}</text>
<text x="${X(3.8)}" y="98" fill="${G}">${t.min}</text></g>
<path d="M${X(3.8)} 102 V110" stroke="${G}" stroke-width="1"/>
<text x="150" y="190" text-anchor="middle" ${T} font-size="10">${t.unit}</text></svg>`;};

/* Relationship tiers: many transactional, a handful of partners */
const tiers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 182 H286" ${sw}/>
<g ${sw}><path d="M30 182 L58 142 H242 L270 182 Z" ${P}/><path d="M64 136 L86 104 H214 L236 136 Z" ${P}/></g>
<path d="M92 98 L112 66 H188 L208 98 Z" fill="${G}" stroke="${G}" stroke-width="1.3" stroke-linejoin="round"/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="167">${t.tr}</text><text x="150" y="124">${t.man}</text><text x="150" y="86" fill="#FBF6EE">${t.str}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 solever:BI(lever,{alt:"A lever: a small 2 % purchasing saving on the long arm lifts a block marked +24 % net profit",save:"2 % saving",profit:"net profit"},{alt:"Un levier : une petite économie d’achat de 2 % sur le grand bras soulève un bloc marqué +24 % de résultat net",save:"2 % d’économie",profit:"résultat net"}),
 socube:BI(cube,{alt:"A spend cube with three axes: category, supplier and site; one cell picked out in gold",what:"category",whom:"supplier",who:"site"},{alt:"Un cube de dépenses à trois axes : famille, fournisseur et site ; une case dorée",what:"famille",whom:"fournisseur",who:"site"}),
 sokraljic:BI(kraljic,{alt:"The Kraljic matrix: profit impact up, supply risk across; leverage, strategic, non-critical and bottleneck quadrants, each with an item",lev:"leverage",str:"strategic",non:"non-critical",bot:"bottleneck",risk:"supply risk",imp:"profit impact"},{alt:"La matrice de Kraljic : impact sur le résultat en hauteur, risque d’approvisionnement en largeur ; quadrants levier, stratégique, non critique et goulot",lev:"levier",str:"stratégique",non:"non critique",bot:"goulot",risk:"risque d’approvisionnement",imp:"impact sur le résultat"}),
 soshould:BI(should,{alt:"The price of printed film split into resin 55 %, inks 10 %, conversion 25 % and margin 10 %; resin bracketed as index, conversion and margin as negotiate",resin:"resin",inks:"inks",conv:"conversion",marg:"margin",idx:"index",neg:"negotiate"},{alt:"Le prix du film imprimé décomposé : résine 55 %, encres 10 %, transformation 25 %, marge 10 % ; la résine à indexer, transformation et marge à négocier",resin:"résine",inks:"encres",conv:"transformation",marg:"marge",idx:"indexer",neg:"négocier"}),
 soice:BI(ice,{alt:"An iceberg: the price above the water; freight, duties, safety stock and defects below",price:"price",fr:"freight",du:"duties",st:"safety stock",de:"defects"},{alt:"Un iceberg : le prix au-dessus de l’eau ; transport, droits, stock de sécurité et défauts en dessous",price:"prix",fr:"transport",du:"droits",st:"stock de sécurité",de:"défauts"}),
 sozopa:BI(zopa,{alt:"A price line from 3.55 to 3.95 euros per kilo: opening, target, supplier minimum 3.80, your limit 3.95; the gold band between is the ZOPA",dec:".",open:"opening",target:"target",max:"your limit",min:"supplier minimum",unit:"€ per kg of film"},{alt:"Une ligne de prix de 3,55 à 3,95 euros le kilo : ouverture, cible, plancher fournisseur 3,80, votre plafond 3,95 ; la bande dorée entre les deux est la ZOPA",dec:",",open:"ouverture",target:"cible",max:"votre plafond",min:"plancher fournisseur",unit:"€ par kg de film"}),
 sotiers:BI(tiers,{alt:"A three-step pyramid: transactional suppliers at the wide base, managed in the middle, a few strategic partners at the top in gold",tr:"transactional",man:"managed",str:"strategic"},{alt:"Une pyramide à trois niveaux : fournisseurs transactionnels à la large base, gérés au milieu, quelques partenaires stratégiques en haut, en or",tr:"transactionnel",man:"géré",str:"stratégique"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{so:[
 ["som1l1",0,1,{l:"art",art:"solever",h:_("A small saving, a large lever","Une petite économie, un grand levier"),p:_("With purchases at 60 % of revenue and a 5 % margin, cutting purchase costs by 2 % lifts net profit by 24 %. Sales would have to grow 24 % to do the same.","Avec des achats à 60 % du chiffre d’affaires et 5 % de marge, réduire les coûts d’achat de 2 % augmente le résultat net de 24 %. Il faudrait 24 % de ventes en plus pour en faire autant.")}],
 ["som2l1",0,1,{l:"art",art:"socube",h:_("Every euro on three axes","Chaque euro sur trois axes"),p:_("What was bought, from whom, and by which site. Most of the work is cleaning: merging a supplier spelled five ways, classifying invoices that carry no category.","Ce qui a été acheté, à qui, et par quel site. L’essentiel du travail est le nettoyage : fusionner un fournisseur écrit de cinq façons, classer des factures sans famille.")}],
 ["som2l2",0,1,{l:"art",art:"sokraljic",h:_("Four quadrants, four strategies","Quatre quadrants, quatre stratégies"),p:_("Flour sits in leverage, cocoa in strategic, a single-source flavouring in bottleneck, office supplies in non-critical. Each quadrant calls for a different way of buying.","La farine est en levier, le cacao en stratégique, un arôme à source unique en goulot, les fournitures de bureau en non critique. Chaque quadrant appelle une autre façon d’acheter.")}],
 ["som2l3",0,2,{l:"art",art:"soshould",h:_("Index the resin, negotiate the rest","Indexer la résine, négocier le reste"),p:_("Resin is about 55 % of the price of printed film and follows the market: tie it to an index. Conversion and margin, about 35 % together, are where negotiation pays.","La résine représente environ 55 % du prix du film imprimé et suit le marché : on l’indexe. Transformation et marge, environ 35 % à elles deux, sont là où la négociation rapporte.")}],
 ["som3l3",0,1,{l:"art",art:"soice",h:_("The price is only the tip","Le prix n’est que la pointe"),p:_("Below the waterline sit freight, duties, the extra safety stock a long lead time needs, and defects. Imported cocoa is 12.5 % cheaper on price and 2 % dearer in total.","Sous la ligne de flottaison : transport, droits, stock de sécurité supplémentaire pour un long délai, et défauts. Le cacao importé est 12,5 % moins cher en prix et 2 % plus cher au total.")}],
 ["som4l1",0,2,{l:"art",art:"sozopa",h:_("Where a deal can land","Là où un accord est possible"),p:_("Atlas opens at €3.55 and aims for €3.70; its limit is €3.95, the second supplier’s price. The supplier will not go below €3.80. Any deal falls in the €0.15 between.","Atlas ouvre à 3,55 € et vise 3,70 € ; son plafond est 3,95 €, le prix du second fournisseur. Le fournisseur ne descendra pas sous 3,80 €. Tout accord tombe dans les 0,15 € entre les deux.")}],
 ["som5l2",0,1,{l:"art",art:"sotiers",h:_("A handful at the top","Une poignée au sommet"),p:_("Most suppliers need a contract and a periodic check. Important ones get a quarterly scorecard. Only a few earn a partnership: joint planning, shared forecasts, an executive sponsor.","La plupart des fournisseurs demandent un contrat et un contrôle périodique. Les importants ont un tableau de bord trimestriel. Seuls quelques-uns méritent un partenariat : planification conjointe, prévisions partagées, sponsor dirigeant.")}]
]});
})();
