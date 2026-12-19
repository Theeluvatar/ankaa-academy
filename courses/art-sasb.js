/* Engraved illustrations (style B1) for course sasb, SASB Standards in Practice. Same style and placement mechanism as
   courses/art-i9.js. Case company: Alvorada Foods. Inner labels: font size 10 or more, short words, inside the frame. */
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

/* Eleven sectors, seventy-seven industries */
const tree=t=>{let br="",lv="";for(let i=0;i<11;i++){const x=24+i*25.2;br+=`<path d="M150 150 C150 120 ${x} 110 ${x} 82"/>`;const n=i==2?5:i%3?7:8;for(let k=0;k<n;k++)lv+=`<circle cx="${(x+(k%2?5:-5)).toFixed(1)}" cy="${76-k*7}" r="3" fill="${i==2?G:"currentColor"}"${i==2?"":' opacity=".55"'}/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.2">${br}</g>${lv}
<path d="M150 150 V184" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M120 184 H180" ${sw}/>
<g ${T} font-size="10"><text x="174" y="164">${t.sec}</text><text x="20" y="18">${t.ind}</text><text x="20" y="152" fill="${G}">${t.fb}</text></g></svg>`;};

/* Reading a metric code */
const code=t=>{const S=[["FB",t.a],["PF",t.b],["140a",t.c],[".1",t.d]];let x=30,o="";const W=[44,44,70,36];
S.forEach(([c,l],i)=>{const w=W[i];o+=`<rect x="${x}" y="60" width="${w}" height="40" ${i==2?`fill="${G}" stroke="${G}"`:P+' stroke="currentColor"'} stroke-width="1.3"/><text x="${x+w/2}" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="${i==2?"#FBF6EE":"currentColor"}">${c}</text><path d="M${x+w/2} 104 V${118+i*14}" stroke="currentColor" stroke-width=".9"/><text x="${x+w/2+4}" y="${122+i*14}" ${T} font-size="10">${l}</text>`;x+=w+(i<3?10:0);});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}<g ${T} font-size="15" text-anchor="middle"><text x="79" y="86">-</text><text x="133" y="86">-</text></g></svg>`;};

/* Water withdrawn by site; high-stress sites in gold */
const water=t=>{const S=[[820,t.a,1],[510,t.b,1],[700,t.c,0],[170,t.d,0]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${S.map(([v,l,g],i)=>{const r=Math.sqrt(v)*1.2,cx=46+i*70,cy=120;return `<path d="M${cx} ${(cy-r*1.6).toFixed(1)} C${(cx+r*.9).toFixed(1)} ${(cy-r*.4).toFixed(1)} ${(cx+r).toFixed(1)} ${cy} ${cx+r} ${cy} A${r} ${r} 0 0 1 ${cx-r} ${cy} C${(cx-r).toFixed(1)} ${cy} ${(cx-r*.9).toFixed(1)} ${(cy-r*.4).toFixed(1)} ${cx} ${(cy-r*1.6).toFixed(1)} Z" ${g?`fill="${G}" stroke="${G}"`:P+' stroke="currentColor"'} stroke-width="1.3"/><text x="${cx}" y="${cy+6}" text-anchor="middle" ${g?PT:T} font-size="10">${v}</text><text x="${cx}" y="180" text-anchor="middle" ${T} font-size="10">${l}</text>`;}).join("")}
<text x="80" y="196" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.hs}</text>
<text x="290" y="28" text-anchor="end" ${T} font-size="10">${t.unit}</text></svg>`;};

/* A recall: undeclared hazelnut traces */
const recall=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="56" width="70" height="96" rx="8" ${P}/><rect x="36" y="42" width="78" height="16" rx="3" ${P}/><rect x="48" y="84" width="54" height="40" fill="none"/></g>
<path d="M104 56 h6 v96 h-6 Z" ${H}/>
<circle cx="75" cy="104" r="10" fill="${G}"/><path d="M75 94 v-4" stroke="${G}" stroke-width="2"/>

<g ${TC} font-size="18" text-anchor="start"><text x="140" y="74">410 t</text><text x="140" y="130">R$ 18 m</text></g>
<g ${T} font-size="10"><text x="140" y="90">${t.w}</text><text x="140" y="146">${t.c}</text><text x="140" y="176">${t.d1}</text><text x="140" y="189">${t.d2}</text></g>
<text x="75" y="176" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.h}</text></svg>`;

/* Totals or intensities */
const intensity=t=>{const D=[[t.a,2.75,1],[t.b,4.0,0],[t.c,2.2,0]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 160 H284" ${sw}/>
${D.map(([l,v,g],i)=>{const x=50+i*84,h=v*26;return `<g ${sw}><rect x="${x}" y="${160-h}" width="48" height="${h}" ${g?`fill="${G}" stroke="${G}"`:P}/></g><text x="${x+24}" y="${160-h-8}" text-anchor="middle" ${TC} font-size="16">${t.f(v)}</text><g ${T} font-size="10" text-anchor="middle">${two(x+24,176,l.split("|")[0],l.split("|")[1]||"")}</g>`;}).join("")}
<text x="150" y="204" text-anchor="middle" ${T} font-size="10">${t.u}</text></svg>`;};

/* A SASB index that is easy to use */
const index=t=>{const R=[["FB-PF-250a.2",t.v1,0],["FB-PF-140a.1",t.v2,0],["FB-PF-260a.1",t.v3,1]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="20" y="34" width="260" height="140" ${P}/><path d="M20 62 H280 M124 34 V174"/></g>
<path d="M274 34 h6 v140 h-6 Z" ${H}/>
<g ${T} font-size="10"><text x="30" y="52">${t.h1}</text><text x="134" y="52">${t.h2}</text></g>
${R.map(([c,v,g],i)=>{const y=88+i*32;return `<path d="M20 ${y+12} H280" stroke="currentColor" stroke-width=".6"/><text x="30" y="${y+4}" ${T} font-size="10">${c}</text><text x="134" y="${y+4}" ${T} font-size="10"${g?` fill="${G}"`:""}>${v}</text>`;}).join("")}
<text x="150" y="194" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;};

const fmtEn=v=>v.toFixed(v==4?1:2).replace(/0$/,"").replace(/\.$/,".0"),fmtFr=v=>fmtEn(v).replace(".",",");
window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 sasbtree:BI(tree,{alt:"A tree with eleven branches for the eleven SICS sectors and 77 leaves for the industry standards; the Food & Beverage branch in gold",sec:"11 sectors",ind:"77 industry standards",fb:"Food & Beverage"},{alt:"Un arbre à onze branches pour les onze secteurs SICS et 77 feuilles pour les normes sectorielles ; la branche Food & Beverage en or",sec:"11 secteurs",ind:"77 normes sectorielles",fb:"Food & Beverage"}),
 sasbcode:BI(code,{alt:"The metric code FB-PF-140a.1 split into its parts: sector Food & Beverage, industry Processed Foods, topic water management in gold, first metric",a:"sector",b:"industry",c:"topic: water",d:"metric 1"},{alt:"Le code FB-PF-140a.1 découpé : secteur Food & Beverage, industrie Processed Foods, thème gestion de l’eau en or, premier indicateur",a:"secteur",b:"industrie",c:"thème : eau",d:"indicateur 1"}),
 sasbwater:BI(water,{alt:"Water drops sized by water withdrawn: Campinas 820 and Recife 510 thousand m³ in gold as high water stress, seven other sites 700, Portugal 170",a:"Campinas",b:"Recife",c:"7 other sites",d:"Portugal",hs:"high water stress",unit:"thousand m³"},{alt:"Des gouttes à la taille de l’eau prélevée : Campinas 820 et Recife 510 milliers de m³ en or, en stress hydrique élevé, sept autres sites 700, Portugal 170",a:"Campinas",b:"Recife",c:"7 autres sites",d:"Portugal",hs:"stress hydrique élevé",unit:"milliers de m³"}),
 sasbrecall:BI(recall,{alt:"A jar of peanut spread with a gold warning mark for undeclared hazelnut traces; beside it, 410 tonnes withdrawn and a direct cost of R$ 18 million",w:"withdrawn in two recalls",c:"direct cost",d1:"one retailer delisted",d2:"the brand for six months",h:"undeclared hazelnut"},{alt:"Un pot de pâte d’arachide avec un repère doré pour des traces de noisette non déclarées ; à côté, 410 tonnes retirées et un coût direct de 18 millions de réaux",w:"retirées en deux rappels",c:"coût direct",d1:"un distributeur a retiré",d2:"la marque six mois",h:"noisette non déclarée"}),
 sasbintensity:BI(intensity,{alt:"Water per tonne of product: Alvorada 2.75 in gold, larger peer A 4.0, smaller peer B 2.2 cubic metres per tonne",a:"Alvorada",b:"peer A|(larger)",c:"peer B|(smaller)",u:"water per tonne of product (m³/t)",f:fmtEn},{alt:"Eau par tonne de produit : Alvorada 2,75 en or, le pair A plus grand 4,0, le pair B plus petit 2,2 mètres cubes par tonne",a:"Alvorada",b:"pair A|(plus grand)",c:"pair B|(plus petit)",u:"eau par tonne de produit (m³/t)",f:fmtFr}),
 sasbindex:BI(index,{alt:"A SASB index table: each row a SASB code with its value or exact page; one row shows an omission with its reason in gold",h1:"SASB code",h2:"value or page",v1:"figure, or page",v2:"exact page",v3:"omitted: reason given",cap:"one row per metric, omissions explained"},{alt:"Un index SASB : chaque ligne un code SASB avec sa valeur ou la page exacte ; une ligne montre une omission avec sa raison, en or",h1:"code SASB",h2:"valeur ou page",v1:"chiffre, ou page",v2:"page exacte",v3:"omis : raison donnée",cap:"une ligne par indicateur, omissions expliquées"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sasb:[
 ["sasbm1l1",0,2,{l:"art",art:"sasbtree",h:_("Find your branch first","Trouver d’abord sa branche"),p:_("SICS groups 77 industry standards into 11 sectors. Biscuits, spreads and roasted coffee all sit in Processed Foods, within Food & Beverage: Alvorada’s primary industry.","Le SICS regroupe 77 normes sectorielles en 11 secteurs. Biscuits, pâtes à tartiner et café torréfié relèvent tous de Processed Foods, dans Food & Beverage : l’industrie principale d’Alvorada.")}],
 ["sasbm1l2",0,2,{l:"art",art:"sasbcode",h:_("Every code tells you where you are","Chaque code dit où l’on est"),p:_("FB is the sector, PF the industry, 140a the topic, water management, and .1 the first metric under it. The code lets an investor find the same metric across companies.","FB est le secteur, PF l’industrie, 140a le thème, la gestion de l’eau, et .1 le premier indicateur. Le code permet à un investisseur de retrouver le même indicateur d’une entreprise à l’autre.")}],
 ["sasbm2l1",0,2,{l:"art",art:"sasbwater",h:_("Where the water is scarce","Là où l’eau est rare"),p:_("Of 2,200 thousand m³ withdrawn, Campinas and Recife take 1,330 in areas of high water stress, defined with the WRI Aqueduct tool. That is the share SASB asks companies to show.","Sur 2 200 milliers de m³ prélevés, Campinas et Recife en prennent 1 330 en zones de stress hydrique élevé, définies avec l’outil Aqueduct du WRI. C’est la part que SASB demande de montrer.")}],
 ["sasbm2l2",0,2,{l:"art",art:"sasbrecall",h:_("One trace, three costs","Une trace, trois coûts"),p:_("Undeclared hazelnut traces in a peanut spread led to two recalls and 410 tonnes withdrawn, R$ 18 million of direct cost, and a six-month delisting by one retailer.","Des traces de noisette non déclarées dans une pâte d’arachide ont entraîné deux rappels et 410 tonnes retirées, 18 millions de réaux de coût direct, et un déréférencement de six mois chez un distributeur.")}],
 ["sasbm3l2",0,2,{l:"art",art:"sasbintensity",h:_("Per tonne, not in total","Par tonne, pas en total"),p:_("In totals, the larger peer looks worst simply because it is larger. Per tonne of product, Alvorada uses 2.75 m³, peer A 4.0 and peer B 2.2: the comparison investors need.","En total, le plus grand pair paraît le pire simplement parce qu’il est plus grand. Par tonne de produit, Alvorada utilise 2,75 m³, le pair A 4,0 et le pair B 2,2 : la comparaison dont les investisseurs ont besoin.")}],
 ["sasbm3l3",0,1,{l:"art",art:"sasbindex",h:_("A table an analyst can use","Un tableau qu’un analyste peut utiliser"),p:_("One row per metric, with its SASB code, the figure or the exact page, and a reason for anything left out: not material, not yet available, or confidential.","Une ligne par indicateur, avec son code SASB, le chiffre ou la page exacte, et une raison pour toute omission : non significatif, pas encore disponible, ou confidentiel.")}]
]});
})();
