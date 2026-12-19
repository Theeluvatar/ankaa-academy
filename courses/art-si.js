/* Engraved illustrations (style B1) for course si, Inventory and Operations Planning. Same style and placement mechanism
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
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Three forms of stock along the flow */
const forms=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 140 H286" ${sw}/>
<g ${sw}>${[[30,112],[56,112],[43,88]].map(([x,y])=>`<path d="M${x} ${y+28} v-20 q0 -8 6 -10 h12 q6 2 6 10 v20 Z" ${P}/>`).join("")}</g>
<g ${sw}><rect x="120" y="112" width="60" height="10" ${P}/><path d="M126 140 V122 M174 140 V122"/></g>
${[132,150,168].map(x=>`<ellipse cx="${x}" cy="107" rx="7" ry="4" fill="${G}" stroke="${G}"/>`).join("")}
<g ${sw}>${[[222,114],[248,114],[235,88]].map(([x,y])=>`<rect x="${x}" y="${y}" width="26" height="26" ${P}/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1.5"><path d="M88 124 H110 M104 119 l6 5 l-6 5 M190 124 H212 M206 119 l6 5 l-6 5"/></g>
<g ${T} font-size="10" text-anchor="middle">${two(56,162,t.a1,t.a2)}${two(150,162,t.b1,t.b2)}${two(248,162,t.c1,t.c2)}</g></svg>`;

/* ABC: the cumulative curve of usage value */
const abc=t=>{const V=[400,250,120,80,60,40,25,15,6,4];let c=0;const X=i=>40+i*23,Y=p=>170-p*1.3;const pts=[[X(0),Y(0)]];V.forEach((v,i)=>{c+=v/10;pts.push([X(i+1),Y(c)]);});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="${X(0)}" y="${Y(100)}" width="${X(2)-X(0)}" height="${Y(0)-Y(100)}" fill="${G}" opacity=".16"/>
<rect x="${X(2)}" y="${Y(100)}" width="${X(5)-X(2)}" height="${Y(0)-Y(100)}" fill="${G}" opacity=".07"/>
<path d="M${X(2)} ${Y(100)} V170 M${X(5)} ${Y(100)} V170" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<path d="M30 170 H282 M40 170 V36" ${sw}/>
<polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join(" ")}" fill="none" stroke="${G}" stroke-width="2"/>
${pts.slice(1).map(([x,y])=>`<circle cx="${x}" cy="${y.toFixed(1)}" r="2.6" fill="${G}"/>`).join("")}
<g ${TC} font-size="18" text-anchor="middle"><text x="${(X(0)+X(2))/2}" y="160">A</text><text x="${(X(2)+X(5))/2}" y="160">B</text><text x="${(X(5)+X(10))/2}" y="160">C</text></g>
<g ${T} font-size="10"><text x="${X(2)+5}" y="${Y(65)+12}">65 %</text><text x="${X(5)+5}" y="${Y(91)+14}">91 %</text></g>
<text x="160" y="188" text-anchor="middle" ${T} font-size="10">${t.items}</text></svg>`;};

/* EOQ: ordering cost falls, holding cost rises, the total bottoms out */
const eoq=t=>{const X=q=>40+(q-100)*.164,Y=c=>170-c*.035;const path=f=>{let d="";for(let q=200;q<=1200;q+=20)d+=(d?" L":"M")+X(q).toFixed(1)+" "+Y(f(q)).toFixed(1);return d;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 170 H282 M40 170 V30" ${sw}/>
<path d="${path(q=>2*q)}" fill="none" stroke="currentColor" stroke-width="1.4"/>
<path d="${path(q=>720000/q)}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3"/>
<path d="${path(q=>2*q+720000/q)}" fill="none" stroke="${G}" stroke-width="2.2"/>
<path d="M${X(600)} ${Y(2400)} V170" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${X(600)}" cy="${Y(2400)}" r="4" fill="${G}"/>
<g ${T} font-size="10"><text x="226" y="68" fill="${G}">${t.tot}</text><text x="226" y="90">${t.hold}</text><text x="226" y="153">${t.ord}</text></g>
<text x="${X(600)}" y="188" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.q}</text></svg>`;};

/* Reorder point and safety stock: the sawtooth */
const saw=t=>{const teeth=[22,78,134].map(x0=>`M${x0} 54 L${x0+56} 152 V54`).join(" ");
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="20" y="152" width="176" height="18" fill="${G}" opacity=".2"/>
<path d="M20 152 H196" stroke="${G}" stroke-width="1.2"/>
<path d="M20 104 H196" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="5 3"/>
<path d="${teeth}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M20 170 H200 M20 170 V40" ${sw}/>
<path d="M50.6 178 v6 H78 v-6" fill="none" stroke="${G}" stroke-width="1.2"/>
<g ${T} font-size="10">${two(206,101,t.r1,t.r2)}${two(206,150,t.s1,t.s2,` fill="${G}"`)}<text x="64" y="198" text-anchor="middle" fill="${G}">${t.lt}</text></g></svg>`;};

/* The decoupling point: forecast upstream, orders downstream */
const decouple=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M140 26 V96 M140 158 V172" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5 3"/>
<g ${sw}><path d="M24 118 H118"/><path d="M112 113 l6 5 l-6 5"/>${[34,62].map(x=>`<path d="M${x} 118 v-20 q0 -8 6 -10 h12 q6 2 6 10 v20 Z" ${P}/>`).join("")}</g>
<path d="M124 132 L140 100 L156 132 Z" fill="${G}" stroke="${G}" stroke-linejoin="round"/>
<g ${sw}><path d="M160 116 C190 116 196 66 224 66 M160 116 H224 M160 116 C190 116 196 166 224 166"/></g>
<g ${sw}>${[56,106,156].map(y=>`<rect x="226" y="${y}" width="16" height="20" ${P}/>`).join("")}</g>
<g ${T} font-size="10"><text x="248" y="70">${t.m}</text><text x="248" y="120">France</text><text x="248" y="170">${t.s}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="70" y="160">${t.fc}</text><text x="140" y="150" fill="${G}">${t.bulk}</text><text x="70" y="40">${t.up}</text><text x="196" y="40">${t.down}</text></g></svg>`;

/* Kanban: full containers go one way, cards come back */
const kanban=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="18" y="64" width="62" height="76" ${P}/><rect x="220" y="64" width="62" height="76" ${P}/><path d="M30 76 h38 v24 h-38 Z"/></g>
<path d="M74 64 h6 v76 h-6 Z M276 64 h6 v76 h-6 Z" ${H}/>
<g ${sw}><path d="M88 80 H212"/><path d="M206 75 l6 5 l-6 5"/><path d="M212 126 H88"/><path d="M94 121 l-6 5 l6 5"/></g>
<g ${sw}>${[100,134,168].map(x=>`<rect x="${x}" y="62" width="26" height="14" ${P}/>`).join("")}</g>
${[108,144,180].map(x=>`<rect x="${x}" y="132" width="16" height="20" rx="1" fill="${G}" stroke="${G}"/><path d="M${x+3} 138 h10 M${x+3} 143 h7" stroke="#FBF6EE" stroke-width="1"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="49" y="158">${t.oven}</text><text x="251" y="158">${t.pack}</text><text x="150" y="178" fill="${G}">${t.cards}</text><text x="150" y="50">${t.trays}</text></g></svg>`;

/* Bill of materials: one gift box, two trays, three packs per tray */
const bom=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M150 52 V74 M90 74 H210 M90 74 V96 M210 74 V96 M90 124 V140 M210 124 V140 M54 140 H126 M174 140 H246 M54 140 V152 M90 140 V152 M126 140 V152 M174 140 V152 M210 140 V152 M246 140 V152"/></g>
<rect x="118" y="24" width="64" height="28" fill="${G}" stroke="${G}" rx="2"/>
<g ${sw}><rect x="62" y="96" width="56" height="28" ${P}/><rect x="182" y="96" width="56" height="28" ${P}/></g>
<g ${sw}>${[54,90,126,174,210,246].map(x=>`<rect x="${x-13}" y="152" width="26" height="18" ${P}/>`).join("")}</g>
<text x="150" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="10" fill="#FBF6EE">${t.box}</text>
<g ${T} font-size="10" text-anchor="middle"><text x="90" y="114">${t.tray}</text><text x="210" y="114">${t.tray}</text><text x="90" y="188">${t.pack}</text><text x="210" y="188">${t.pack}</text></g></svg>`;

/* Drum, buffer, rope: the oven sets the pace */
const dbr=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/>
<g ${sw}><rect x="22" y="112" width="40" height="38" ${P}/><rect x="176" y="96" width="70" height="54" ${P}/><path d="M188 110 h46 v24 h-46 Z"/></g>
<path d="M240 96 h6 v54 h-6 Z" ${H}/>
<g ${sw}><ellipse cx="211" cy="80" rx="18" ry="6" ${P}/><path d="M193 80 v12 a18 6 0 0 0 36 0 v-12"/><path d="M226 60 l-10 16 M232 64 l-14 14"/></g>
<g ${sw}>${[[112,140],[128,140],[144,140],[120,128],[136,128],[128,116]].map(([x,y])=>`<rect x="${x}" y="${y}" width="14" height="10" ${P}/>`).join("")}</g>
<path d="M199 84 C170 30 70 30 44 108" fill="none" stroke="${G}" stroke-width="1.8" stroke-dasharray="1 0"/><path d="M40 100 l4 9 l7 -7" fill="none" stroke="${G}" stroke-width="1.6"/>
<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M66 140 H106 M100 135 l6 5 l-6 5 M162 140 H172 M166 135 l6 5 l-6 5"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="42" y="168">${t.rel}</text><text x="135" y="168">${t.buf}</text><text x="211" y="168">${t.drum}</text><text x="120" y="34" fill="${G}">${t.rope}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 siforms:BI(forms,{alt:"Three forms of stock along the flow: sacks of raw materials, dough on a tray as work in progress, cartons of finished goods",a1:"raw",a2:"materials",b1:"work in",b2:"progress",c1:"finished",c2:"goods"},{alt:"Trois formes de stock le long du flux : sacs de matières premières, pâte sur un plateau en en-cours, cartons de produits finis",a1:"matières",a2:"premières",b1:"en-cours",b2:"",c1:"produits",c2:"finis"}),
 siabc:BI(abc,{alt:"The cumulative usage value of ten raw materials: two A items reach 65 %, three B items bring it to 91 %, five C items make the rest",items:"ten raw materials, by value"},{alt:"La valeur cumulée de dix matières premières : deux articles A atteignent 65 %, trois articles B portent à 91 %, cinq articles C font le reste",items:"dix matières premières, par valeur"}),
 sieoq:BI(eoq,{alt:"Holding cost rising, ordering cost falling, and the gold total cost curve lowest at 600 rolls",tot:"total",hold:"holding",ord:"ordering",q:"EOQ 600 rolls"},{alt:"Le coût de possession qui monte, le coût de commande qui baisse, et la courbe dorée du coût total au plus bas à 600 rouleaux",tot:"total",hold:"possession",ord:"commande",q:"optimum 600 rouleaux"}),
 sisaw:BI(saw,{alt:"Stock falling in a sawtooth; an order is placed at the reorder point, 549 sacks, and arrives 9 days later as stock reaches the safety stock of 99",r1:"reorder",r2:"point 549",s1:"safety",s2:"stock 99",lt:"9 days"},{alt:"Le stock baisse en dents de scie ; la commande part au point de commande, 549 sacs, et arrive 9 jours plus tard quand le stock atteint le stock de sécurité de 99",r1:"point de",r2:"commande 549",s1:"stock de",s2:"sécurité 99",lt:"9 jours"}),
 sidecouple:BI(decouple,{alt:"Sacks flow to a gold stock triangle of bulk couscous at the decoupling point; after it, three branches to packs for Morocco, France and Spain",m:"Morocco",s:"Spain",fc:"to forecast",bulk:"bulk couscous",up:"forecast",down:"customer orders"},{alt:"Les sacs vont vers un triangle doré de couscous en vrac au point de découplage ; après lui, trois branches vers des paquets pour le Maroc, la France et l’Espagne",m:"Maroc",s:"Espagne",fc:"sur prévision",bulk:"couscous en vrac",up:"prévision",down:"commandes clients"}),
 sikanban:BI(kanban,{alt:"Full containers of trays travel from the oven to packing; gold kanban cards travel back to authorise the next refill",oven:"oven",pack:"packing",cards:"5 kanbans",trays:"25 trays each"},{alt:"Les conteneurs pleins de plateaux vont du four à l’emballage ; les cartes kanban dorées reviennent autoriser le remplissage suivant",oven:"four",pack:"emballage",cards:"5 kanbans",trays:"25 plateaux chacun"}),
 sibom:BI(bom,{alt:"A bill of materials: one gift box in gold, two trays below it, three biscuit packs under each tray",box:"gift box",tray:"tray × 2",pack:"pack × 3"},{alt:"Une nomenclature : un coffret doré, deux plateaux en dessous, trois paquets de biscuits sous chaque plateau",box:"coffret",tray:"plateau × 2",pack:"paquet × 3"}),
 sidbr:BI(dbr,{alt:"The oven as a drum setting the beat, a buffer of work in front of it, and a gold rope back to the release of materials",rel:"release",buf:"buffer",drum:"drum: oven",rope:"rope"},{alt:"Le four en tambour qui donne le rythme, un tampon de travail devant lui, et une corde dorée qui revient au lancement des matières",rel:"lancement",buf:"tampon",drum:"tambour : four",rope:"corde"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{si:[
 ["sim1l1",0,1,{l:"art",art:"siforms",h:_("Stock at every stage","Du stock à chaque étape"),p:_("Flour and film waiting to be used, dough and biscuits cooling before packing, cartons in the plant store and the four regional warehouses. Each is money tied up.","Farine et film en attente, pâte et biscuits qui refroidissent avant l’emballage, cartons au magasin de l’usine et dans les quatre entrepôts régionaux. Chacun immobilise de l’argent.")}],
 ["sim1l3",0,1,{l:"art",art:"siabc",h:_("Two items, two thirds of the value","Deux articles, deux tiers de la valeur"),p:_("Flour and oil, 20 % of the items, carry 65 % of the usage value. Sugar, cocoa and film take the total to 91 %. The other five share the last 9 %.","Farine et huile, 20 % des articles, pèsent 65 % de la valeur consommée. Sucre, cacao et film portent le total à 91 %. Les cinq autres se partagent les 9 % restants.")}],
 ["sim2l1",0,2,{l:"art",art:"sieoq",h:_("The bottom of the curve","Le bas de la courbe"),p:_("Big lots cut ordering cost and raise holding cost; small lots do the opposite. For printed film the total is lowest at 600 rolls, where both costs are €1,200 a year.","Les gros lots réduisent le coût de commande et gonflent le coût de possession ; les petits font l’inverse. Pour le film imprimé, le total est au plus bas à 600 rouleaux, où les deux coûts valent 1 200 € par an.")}],
 ["sim2l2",0,3,{l:"art",art:"sisaw",h:_("Order at 549, land on 99","Commander à 549, arriver à 99"),p:_("Flour is reordered when stock reaches 549 sacks: 450 for the 9-day lead time plus 99 of safety stock. When demand runs above average, the safety stock is what keeps the oven fed.","La farine est recommandée quand le stock atteint 549 sacs : 450 pour les 9 jours de délai plus 99 de stock de sécurité. Quand la demande dépasse la moyenne, c’est le stock de sécurité qui nourrit le four.")}],
 ["sim3l1",0,2,{l:"art",art:"sidecouple",h:_("Pack late, pack right","Emballer tard, emballer juste"),p:_("Atlas keeps couscous in bulk at the decoupling point and packs it for Morocco, France or Spain only when orders arrive. No more French packs left over while Spain runs short.","Atlas garde le couscous en vrac au point de découplage et ne l’emballe pour le Maroc, la France ou l’Espagne qu’à l’arrivée des commandes. Fini les paquets français en trop pendant que l’Espagne manque.")}],
 ["sim3l2",0,3,{l:"art",art:"sikanban",h:_("A card is permission to make","Une carte, c’est l’autorisation de produire"),p:_("Packing uses 200 trays an hour; a container holds 25. Five kanbans circulate, so at most 125 trays wait between oven and packing. No card back, no refill.","L’emballage consomme 200 plateaux par heure ; un conteneur en contient 25. Cinq kanbans circulent : au plus 125 plateaux attendent entre four et emballage. Pas de carte retour, pas de remplissage.")}],
 ["sim4l2",1,1,{l:"art",art:"sibom",h:_("Requirements flow down the tree","Les besoins descendent l’arbre"),p:_("Each gift box needs two trays, and each tray three packs. MRP multiplies the box releases down the tree, then offsets each level by its own lead time.","Chaque coffret demande deux plateaux, et chaque plateau trois paquets. Le MRP multiplie les lancements du coffret en descendant l’arbre, puis décale chaque niveau de son propre délai.")}],
 ["sim5l3",0,1,{l:"art",art:"sidbr",h:_("The oven beats the time","Le four bat la mesure"),p:_("The oven’s schedule is the drum. A buffer of work in front of it means upstream hiccups never starve it. The rope releases flour and sugar only as fast as the oven can use them.","Le programme du four est le tambour. Un tampon de travail devant lui évite qu’un aléa amont ne l’affame. La corde ne lance farine et sucre qu’au rythme où le four peut les utiliser.")}]
]});
})();
