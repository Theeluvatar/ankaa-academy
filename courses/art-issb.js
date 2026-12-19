/* Engraved illustrations (style B1) for course issb, IFRS S1 and S2 in Practice. Same style and placement mechanism as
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

/* The building-block approach */
const blocks=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="30" y="128" width="240" height="40" fill="${G}" stroke="${G}"/>
<g ${sw}><rect x="34" y="88" width="128" height="40" ${P}/><rect x="176" y="98" width="88" height="30" ${P}/></g>
<path d="M156 88 h6 v40 h-6 Z M258 98 h6 v30 h-6 Z" ${H}/>
<path d="M14 176 H286" ${sw}/>
<g ${PT} font-size="10" text-anchor="middle"><text x="150" y="146">${t.base1}</text><text x="150" y="159">${t.base2}</text></g>
<g ${T} font-size="10" text-anchor="middle">${two(97,104,t.eu1,t.eu2)}<text x="219" y="117">${t.oth}</text><text x="150" y="60">${t.cap}</text></g></svg>`;

/* Materiality: does it change an investor's decision? */
const filter=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 40 H260 L178 120 V160 H122 V120 Z" ${P}/></g>
<path d="M254 40 h6 l-82 80 v40 h-6 v-40 Z" ${H}/>
${[[70,30],[100,24],[132,30],[166,22],[198,30],[230,26]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="${i==1||i==4?G:"currentColor"}"/>`).join("")}
<circle cx="150" cy="178" r="6" fill="${G}"/><circle cx="136" cy="190" r="6" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="66">${t.q1}</text><text x="150" y="80">${t.q2}</text><text x="150" y="94">${t.q3}</text></g>
<g ${T} font-size="10"><text x="164" y="190" fill="${G}">${t.out}</text></g></svg>`;

/* SASB topics: consider every one, disclose what is material */
const sasb=t=>{const L=[[t.a,0],[t.b,0],[t.c,0],[t.d,0],[t.e,0]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="56" y="12" width="188" height="180" rx="4" ${P}/></g>
<path d="M238 12 h6 v180 h-6 Z" ${H}/><text x="150" y="206" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.f}</text>
<text x="150" y="34" text-anchor="middle" ${T} font-size="10">${t.h}</text>
<path d="M70 42 H230" stroke="currentColor" stroke-width=".8"/>
${L.map(([l,m],i)=>{const y=66+i*26;return `<rect x="72" y="${y-10}" width="13" height="13" fill="${m?G:"none"}" stroke="${m?G:"currentColor"}" stroke-width="1.3"/>${m?`<path d="M75 ${y-3} l3 3 l6 -7" fill="none" stroke="#FBF6EE" stroke-width="1.6"/>`:`<text x="78.5" y="${y+1}" text-anchor="middle" ${T} font-size="10" fill="${G}">?</text>`}<text x="94" y="${y+1}" ${T} font-size="10">${l}</text>`;}).join("")}</svg>`;};

/* Four pillars carry every topic */
const pillars=t=>{const C=[t.g,t.s,t.r,t.m];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 52 L150 22 L276 52 Z" fill="${G}" stroke="${G}" stroke-linejoin="round"/>
<g ${sw}><rect x="20" y="52" width="260" height="12" ${P}/><rect x="14" y="160" width="272" height="12" ${P}/></g>
<g ${sw}>${[0,1,2,3].map(i=>`<rect x="${40+i*64}" y="64" width="28" height="96" ${P}/>`).join("")}</g>
${[0,1,2,3].map(i=>`<path d="M${62+i*64} 64 h6 v96 h-6 Z" ${H}/>`).join("")}
<g ${T} font-size="10" text-anchor="middle">${C.map((c,i)=>{const p=c.split("|");return two(54+i*64,188,p[0],p[1]);}).join("")}</g></svg>`;};

/* Connected information: one set of assumptions */
const connect=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="28" y="40" width="78" height="118" ${P}/><rect x="194" y="40" width="78" height="118" ${P}/></g>
<path d="M100 40 h6 v118 h-6 Z M266 40 h6 v118 h-6 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".8">${[64,76,88,124,136].map(y=>`<path d="M36 ${y} H94 M202 ${y} H260"/>`).join("")}</g>
<rect x="36" y="98" width="58" height="14" fill="${G}"/><rect x="202" y="98" width="58" height="14" fill="${G}"/>
<path d="M110 105 H190" stroke="${G}" stroke-width="2"/><path d="M184 100 l6 5 l-6 5 M116 100 l-6 5 l6 5" fill="none" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle">${two(67,176,t.fs1,t.fs2)}${two(233,176,t.sr1,t.sr2)}${two(150,80,t.sa1,t.sa2,` fill="${G}"`)}<text x="150" y="28">${t.cap}</text></g></svg>`;

/* Alvorada's emissions as a hundred squares */
const waffle=t=>{let o="";for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10,x=60+c*18,y=40+r*15;const k=i<7?0:i<9?1:2;o+=`<rect x="${x}" y="${y}" width="15" height="12" ${k==2?`fill="${G}"`:k==1?H+' stroke="currentColor" stroke-width=".8"':'fill="currentColor"'}/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<g ${T} font-size="10" text-anchor="middle"><text x="123" y="32">${t.s1}</text><text x="204" y="32">${t.s2}</text></g><text x="246" y="120" ${T} font-size="10" fill="${G}">${t.s3}</text>
<text x="150" y="204" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* The value chain the materiality process maps */
const chain=t=>{const S=[t.a,t.b,t.c,t.d,t.e],X=i=>38+i*53;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${X(0)} 110 H${X(4)}" stroke="currentColor" stroke-width="1.6"/>
<g ${sw}>${S.map((s,i)=>`<circle cx="${X(i)}" cy="110" r="18" ${i<2?`fill="${G}" stroke="${G}"`:P}/>`).join("")}</g>
<g fill="none" stroke="#FBF6EE" stroke-width="1.4" stroke-linecap="round"><path d="M${X(0)-8} 116 q8 -16 16 0 M${X(0)} 102 v14"/><path d="M${X(1)-10} 118 v-12 l10 -6 l10 6 v12"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M${X(2)-10} 120 v-12 l7 -5 v5 l7 -5 v5 l6 -4 v16 Z"/><path d="M${X(3)-10} 120 v-14 h20 v14 M${X(3)-14} 106 l14 -7 l14 7"/><circle cx="${X(4)}" cy="104" r="4"/><path d="M${X(4)-8} 122 q8 -12 16 0"/></g>
<g ${T} font-size="10" text-anchor="middle">${S.map((s,i)=>`<text x="${X(i)}" y="${i%2?82:146}"${i<2?` fill="${G}"`:""}>${s}</text>`).join("")}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 issbblocks:BI(blocks,{alt:"A gold base slab, the ISSB global baseline for investors, with jurisdiction blocks on top such as the EU’s ESRS adding impact materiality",base1:"ISSB: global baseline",base2:"for investors",eu1:"EU ESRS: +",eu2:"impact materiality",oth:"local rules",cap:"jurisdictions build on top"},{alt:"Un socle doré, la base mondiale ISSB pour les investisseurs, avec des blocs nationaux par-dessus, comme les ESRS européennes qui ajoutent la matérialité d’impact",base1:"ISSB : base mondiale",base2:"pour les investisseurs",eu1:"ESRS UE : +",eu2:"matérialité d’impact",oth:"règles locales",cap:"les juridictions construisent dessus"}),
 issbfilter:BI(filter,{alt:"A funnel: many sustainability issues go in; only those that could affect cash flows, access to finance or cost of capital come out in gold as material",q1:"cash flows?",q2:"access to finance?",q3:"cost of capital?",out:"material"},{alt:"Un entonnoir : beaucoup d’enjeux entrent ; seuls ceux qui peuvent toucher les flux de trésorerie, l’accès au financement ou le coût du capital sortent, en or, comme significatifs",q1:"flux de trésorerie ?",q2:"accès au financement ?",q3:"coût du capital ?",out:"significatif"}),
 issbsasb:BI(sasb,{alt:"A SASB Processed Foods topic list, each topic marked with a gold question mark: considered, then judged one by one",f:"material? judged topic by topic",h:"SASB Processed Foods",a:"energy",b:"water",c:"food safety",d:"ingredient sourcing",e:"packaging"},{alt:"La liste des thèmes SASB Processed Foods, chacun marqué d’un point d’interrogation doré : examiné, puis jugé un par un",f:"significatif ? jugé thème par thème",h:"SASB Processed Foods",a:"énergie",b:"eau",c:"sécurité des aliments",d:"approvisionnement",e:"emballages"}),
 issbpillars:BI(pillars,{alt:"A temple whose gold pediment rests on four columns: governance, strategy, risk management, metrics and targets",g:"governance|",s:"strategy|",r:"risk|management",m:"metrics|and targets"},{alt:"Un temple dont le fronton doré repose sur quatre colonnes : gouvernance, stratégie, gestion des risques, indicateurs et objectifs",g:"gouvernance|",s:"stratégie|",r:"gestion des|risques",m:"indicateurs|et objectifs"}),
 issbconnect:BI(connect,{alt:"The financial statements and the sustainability report side by side, the same gold line in each joined by a two-way arrow: the same coffee-price assumption",fs1:"financial",fs2:"statements",sr1:"sustainability",sr2:"report",sa1:"same",sa2:"assumption",cap:"same entity, same period"},{alt:"Les états financiers et le rapport de durabilité côte à côte, la même ligne dorée dans chacun reliée par une double flèche : la même hypothèse de prix du café",fs1:"états",fs2:"financiers",sr1:"rapport de",sr2:"durabilité",sa1:"même",sa2:"hypothèse",cap:"même entité, même période"}),
 issbwaffle:BI(waffle,{alt:"A grid of 100 squares for Alvorada’s 2025 emissions: about 7 dark for scope 1, 2 hatched for scope 2, and 91 gold for scope 3",s1:"scope 1",s2:"scope 2",s3:"scope 3",cap:"Alvorada 2025: each square ≈ 1 % of tCO₂e"},{alt:"Une grille de 100 carrés pour les émissions 2025 d’Alvorada : environ 7 sombres pour le scope 1, 2 hachurés pour le scope 2, et 91 dorés pour le scope 3",s1:"scope 1",s2:"scope 2",s3:"scope 3",cap:"Alvorada 2025 : chaque carré ≈ 1 % des tCO₂e"}),
 issbchain:BI(chain,{alt:"Alvorada’s value chain on one line: farms and mills in gold, then factories, retailers and consumers",a:"farms",b:"mills",c:"factories",d:"retailers",e:"consumers" },{alt:"La chaîne de valeur d’Alvorada sur une ligne : exploitations et moulins en or, puis usines, distributeurs et consommateurs",a:"exploitations",b:"moulins",c:"usines",d:"distributeurs",e:"consommateurs" })
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{issb:[
 ["issbm1l1",0,2,{l:"art",art:"issbblocks",h:_("One base, local floors on top","Un socle, des étages locaux"),p:_("The ISSB Standards are a global baseline for investors. Jurisdictions add their own requirements on top: the EU’s ESRS add impact materiality; others adopt the baseline as it is.","Les normes ISSB sont une base mondiale pour les investisseurs. Les juridictions y ajoutent leurs exigences : les ESRS européennes ajoutent la matérialité d’impact ; d’autres adoptent la base telle quelle.")}],
 ["issbm1l2",0,2,{l:"art",art:"issbfilter",h:_("The investor’s question","La question de l’investisseur"),p:_("Only issues that could reasonably affect cash flows, access to finance or cost of capital pass the filter. Deforestation in soy and cocoa does, through EU market access and customer contracts.","Seuls passent le filtre les enjeux qui peuvent raisonnablement toucher les flux de trésorerie, l’accès au financement ou le coût du capital. La déforestation dans le soja et le cacao en fait partie, via l’accès au marché européen et les contrats clients.")}],
 ["issbm1l3",0,2,{l:"art",art:"issbsasb",h:_("Consider every topic, copy none blindly","Examiner chaque thème, ne rien copier à l’aveugle"),p:_("Alvorada shall consider each SASB Processed Foods topic, then decide, topic by topic, whether it is material. Considering is not copying every metric.","Alvorada doit examiner chaque thème SASB Processed Foods, puis décider, thème par thème, s’il est significatif. Examiner n’est pas reprendre chaque indicateur.")}],
 ["issbm2l1",0,1,{l:"art",art:"issbpillars",h:_("Same four pillars for every topic","Les mêmes quatre piliers pour chaque thème"),p:_("Governance, strategy, risk management, metrics and targets: the TCFD structure, now applied to every material sustainability topic. Where oversight is the same, describe it once.","Gouvernance, stratégie, gestion des risques, indicateurs et objectifs : la structure TCFD, appliquée à chaque thème significatif. Si la supervision est la même, décrivez-la une seule fois.")}],
 ["issbm2l2",0,2,{l:"art",art:"issbconnect",h:_("Two documents, one set of numbers","Deux documents, un seul jeu de chiffres"),p:_("If the financial statements assume coffee prices fall and the sustainability draft says drought will push them up, one of them is wrong. S1 asks for connected, consistent information.","Si les états financiers supposent une baisse du café et que le projet de rapport annonce une hausse due à la sécheresse, l’un des deux se trompe. S1 demande une information reliée et cohérente.")}],
 ["issbm4l1",0,2,{l:"art",art:"issbwaffle",h:_("Almost everything is upstream","Presque tout est en amont"),p:_("Alvorada’s 2025 footprint: 180,000 t in scope 1, 60,000 in scope 2, 2,400,000 in scope 3. Scope 3, mostly purchased agricultural goods, is 91 % of the total.","Empreinte 2025 d’Alvorada : 180 000 t en scope 1, 60 000 en scope 2, 2 400 000 en scope 3. Le scope 3, surtout des achats agricoles, fait 91 % du total.")}],
 ["issbm5l1",0,2,{l:"art",art:"issbchain",h:_("Start with the map","Commencer par la carte"),p:_("The first step of Alvorada’s materiality process maps the whole value chain: farms, mills, factories, retailers, consumers. Risks are then listed from SASB, peers, the risk register and investors.","La première étape de l’analyse de matérialité d’Alvorada cartographie toute la chaîne de valeur : exploitations, moulins, usines, distributeurs, consommateurs. Les risques sont ensuite listés à partir de SASB, des pairs, du registre des risques et des investisseurs.")}]
]});
})();
