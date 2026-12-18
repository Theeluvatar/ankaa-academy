/* Engraved illustrations (style B1) for course sl, Logistics, Networks and Distribution. Same style and placement mechanism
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

/* A plant, two warehouses, many customers: inbound legs and outbound legs */
const network=t=>{const W=[[150,52],[150,136]],C=[[[236,28],[270,48],[250,80]],[[244,118],[274,140],[246,172]]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round"><path d="M70 104 L128 58 M70 112 L128 136"/></g>
<g fill="none" stroke="currentColor" stroke-width="1">${W.map(([x,y],i)=>C[i].map(([cx,cy])=>`<path d="M${x+22} ${y} L${cx} ${cy}"/>`).join("")).join("")}</g>
<g ${sw}><path d="M22 140 V96 l14 -10 v10 l14 -10 v10 l14 -10 V140 Z" ${P}/><path d="M28 140 v-16 h10 v16"/></g>
<g ${sw}>${W.map(([x,y])=>`<path d="M${x-22} ${y+14} V${y-4} l22 -12 l22 12 V${y+14} Z" ${P}/>`).join("")}</g>
${C.flat().map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="43" y="160">${t.plant}</text><text x="150" y="98">${t.wh}</text><text x="76" y="64" fill="${G}">${t.inb}</text><text x="214" y="98">${t.outb}</text><text x="150" y="182">${t.cust}</text></g></svg>`;};

/* Centre of gravity on a grid of customer zones */
const cog=t=>{const X=u=>40+u*24,Y=v=>180-v*18;const Z=[[2,6,500,t.ca,0,26],[4,8,300,"Rabat",0,-16],[1,2,200,"Marrakech",0,22],[8,8,200,"Fès",0,-16]];
let g="";for(let u=0;u<=9;u++)g+=`<path d="M${X(u)} ${Y(0)} V${Y(9)}"/>`;for(let v=0;v<=9;v++)g+=`<path d="M${X(0)} ${Y(v)} H${X(9)}"/>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width=".5" opacity=".35">${g}</g>
${Z.map(([u,v,V])=>`<g ${sw}><circle cx="${X(u)}" cy="${Y(v)}" r="${(Math.sqrt(V)*.62).toFixed(1)}" ${P}/></g>`).join("")}
<path d="M120 59 l3 7 h7 l-6 4.5 l2.5 7.5 l-6.5 -4.5 l-6.5 4.5 l2.5 -7.5 l-6 -4.5 h7 Z" fill="${G}" stroke="${G}" stroke-linejoin="round"/>
<g ${T} font-size="10" text-anchor="middle">${Z.map(([u,v,V,n,dx,dy])=>`<text x="${X(u)+dx}" y="${Y(v)+dy}">${n}</text>`).join("")}</g>
<text x="136" y="80" ${T} font-size="10" fill="${G}">${t.c}</text></svg>`;};

/* Biscuits cube out: the trailer is full long before its weight limit */
const cube=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="62" width="214" height="64" ${P}/><path d="M238 82 h26 l14 18 v26 h-40 Z" ${P}/><path d="M246 88 h16 l8 12 h-24 Z"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8">${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<rect x="${28+i*19}" y="66" width="16" height="27"/><rect x="${28+i*19}" y="95" width="16" height="27"/>`).join("")}</g>
<g ${sw}><circle cx="56" cy="134" r="8" ${P}/><circle cx="80" cy="134" r="8" ${P}/><circle cx="214" cy="134" r="8" ${P}/><circle cx="262" cy="134" r="8" ${P}/></g>
<rect x="60" y="160" width="180" height="10" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="60" y="160" width="${(8.25/24*180).toFixed(1)}" height="10" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="131" y="52">${t.full}</text><text x="150" y="188">${t.wt}</text></g></svg>`;

/* Clarke-Wright: two trips become one */
const savings=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"><path d="M62 146 L136 62 M68 150 L142 66 M64 152 L246 124 M66 158 L248 130"/></g>
<path d="M60 150 L140 60 L250 122 Z" fill="none" stroke="${G}" stroke-width="2.4" stroke-linejoin="round"/>
<g ${sw}><rect x="44" y="140" width="32" height="24" ${P}/><circle cx="140" cy="60" r="9" ${P}/><circle cx="250" cy="122" r="9" ${P}/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="140" y="64">A</text><text x="250" y="126">B</text><text x="60" y="182">${t.dep}</text>
<text x="88" y="98">40</text><text x="204" y="80">30</text><text x="162" y="156">50</text></g>
<text x="190" y="190" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.sav}</text></svg>`;

/* FEFO: the pallet that expires sooner leaves first */
const fefo=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 160 H286" ${sw}/>
<g ${sw}><path d="M26 160 V30 M160 160 V30 M26 96 H160"/></g>
<g ${sw}><rect x="48" y="58" width="90" height="34" ${P}/><rect x="48" y="122" width="90" height="34" ${P}/></g>
<path d="M60 136 h66 v6 h-66 Z" fill="${G}"/><path d="M60 72 h66 v6 h-66 Z" fill="currentColor" opacity=".5"/>
<g ${sw}><path d="M210 160 V118 h50 V160" ${P}/><path d="M260 128 h14 l8 12 v20 h-22 Z" ${P}/></g>
<path d="M142 140 H200" stroke="${G}" stroke-width="2"/><path d="M194 134 l7 6 l-7 6" fill="none" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="93" y="50">${t.later}</text><text x="93" y="178" fill="${G}">${t.sooner}</text><text x="236" y="106" fill="${G}">${t.first}</text></g></svg>`;

/* Containers: 20-foot and 40-foot */
const boxes=t=>{const box=(x,w)=>`<g ${sw}><rect x="${x}" y="76" width="${w}" height="56" ${P}/></g><g fill="none" stroke="currentColor" stroke-width=".7">${Array.from({length:Math.floor(w/8)-1},(_,i)=>`<path d="M${x+8+i*8} 80 V128"/>`).join("")}</g><path d="M${x+w-6} 76 h6 v56 h-6 Z" ${H}/>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 140 H286" ${sw}/>${box(22,82)}${box(122,164)}
<g ${T} font-size="10" text-anchor="middle">${two(63,160,t.a1,t.a2)}${two(204,160,t.b1,t.b2)}</g>
<g ${TC} font-size="15" text-anchor="middle"><text x="63" y="66">1 ${t.u}</text><text x="204" y="66">2 ${t.u}</text></g></svg>`;};

/* Customs value: what is counted up to the EU border, then the duty on top */
const customs=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 170 H286" ${sw}/>
<g ${sw}><rect x="64" y="80" width="62" height="90" ${P}/><rect x="64" y="64" width="62" height="16" ${P}/><rect x="64" y="56" width="62" height="8" ${P}/></g>
<path d="M120 56 h6 v114 h-6 Z" ${H}/>
<rect x="190" y="150" width="56" height="20" fill="${G}" stroke="${G}"/>
<path d="M54 56 h-6 v114 h6" fill="none" stroke="${G}" stroke-width="1.2"/>
<g ${T} font-size="10"><text x="95" y="128" text-anchor="middle">FOB</text><text x="95" y="142" text-anchor="middle">${t.fob}</text><text x="134" y="76">${t.fr}</text><text x="134" y="62">${t.ins}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="95" y="42" fill="${G}">${t.cv}</text><text x="218" y="140">${t.duty}</text><text x="218" y="188" fill="${G}">${t.dv}</text></g></svg>`;

/* Reusable crates against one-way cartons */
const crates=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 30 V170" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><path d="M34 70 h40 v30 h-40 Z" ${P}/><path d="M34 70 l8 -10 h40 l-8 10 M74 100 l8 -10 V60"/></g>
<path d="M88 86 H104" stroke="currentColor" stroke-width="1.3"/><path d="M99 81 l6 5 l-6 5" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g ${sw}><path d="M110 72 h28 l-4 40 h-20 Z" ${P}/><path d="M106 72 h36"/></g>
<g ${sw}><rect x="204" y="78" width="40" height="26" ${P}/><path d="M210 86 h28 M210 94 h28"/></g>
<path d="M224 56 C262 56 270 96 252 116" fill="none" stroke="${G}" stroke-width="1.8"/><path d="M256 108 l-4 9 l-8 -5" fill="none" stroke="${G}" stroke-width="1.6"/>
<path d="M224 126 C186 126 178 86 196 66" fill="none" stroke="${G}" stroke-width="1.8"/><path d="M192 74 l4 -9 l8 5" fill="none" stroke="${G}" stroke-width="1.6"/>
<g ${T} font-size="10" text-anchor="middle"><text x="80" y="140">${t.one}</text><text x="224" y="146">${t.crate}</text><text x="224" y="160">${t.trips}</text></g>
<g ${TC} font-size="18" text-anchor="middle"><text x="80" y="170">${t.p1}</text><text x="224" y="186">${t.p2}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 slnetwork:BI(network,{alt:"A plant feeding two warehouses through thick gold inbound legs; thin outbound legs fan out from each warehouse to customers",plant:"plant",wh:"warehouses",inb:"inbound",outb:"outbound",cust:"customers"},{alt:"Une usine qui alimente deux entrepôts par d’épais trajets amont dorés ; de fins trajets aval partent de chaque entrepôt vers les clients",plant:"usine",wh:"entrepôts",inb:"amont",outb:"aval",cust:"clients"}),
 slcog:BI(cog,{alt:"A grid with four customer zones sized by volume: Casablanca 500 t, Rabat 300 t, Marrakech and Fès 200 t each; a gold star marks the centre of gravity near Casablanca",ca:"Casablanca",c:"centre of gravity"},{alt:"Une grille avec quatre zones clients à la taille de leur volume : Casablanca 500 t, Rabat 300 t, Marrakech et Fès 200 t chacune ; une étoile dorée marque le centre de gravité près de Casablanca",ca:"Casablanca",c:"centre de gravité"}),
 slcube:BI(cube,{alt:"A trailer filled with 33 pallets of biscuits; below, a gauge shows only 8.25 of its 24 tonnes of payload used",full:"33 pallets: trailer full",wt:"8.25 t of 24 t payload"},{alt:"Une remorque remplie de 33 palettes de biscuits ; en dessous, une jauge montre 8,25 de ses 24 tonnes de charge utile",full:"33 palettes : remorque pleine",wt:"8,25 t sur 24 t de charge utile"}),
 slsavings:BI(savings,{alt:"A depot and two customers: two separate return trips dashed, one combined gold route depot to A to B and back; distances 40, 30 and 50 km",dep:"depot",sav:"saving: 60 km"},{alt:"Un dépôt et deux clients : deux allers-retours séparés en pointillés, une tournée dorée dépôt, A, B et retour ; distances 40, 30 et 50 km",dep:"dépôt",sav:"économie : 60 km"}),
 slfefo:BI(fefo,{alt:"A rack with two pallets: the one that expires later stays, the one that expires sooner goes to the truck first",later:"expires later",sooner:"expires sooner",first:"ships first"},{alt:"Un rack avec deux palettes : celle qui périme plus tard reste, celle qui périme plus tôt part la première vers le camion",later:"périme plus tard",sooner:"périme plus tôt",first:"part d’abord"}),
 slboxes:BI(boxes,{alt:"A 20-foot container, 1 TEU, about 11 pallets, beside a 40-foot container, 2 TEU, about 23 to 24 pallets",u:"TEU",a1:"20-foot",a2:"about 11 pallets",b1:"40-foot",b2:"about 23–24 pallets"},{alt:"Un conteneur de 20 pieds, 1 EVP, environ 11 palettes, à côté d’un 40 pieds, 2 EVP, environ 23 à 24 palettes",u:"EVP",a1:"20 pieds",a2:"environ 11 palettes",b1:"40 pieds",b2:"environ 23 à 24 palettes"}),
 slcustoms:BI(customs,{alt:"A column of FOB value 50,000 euros, freight 3,000 and insurance 200 makes the customs value of 53,200; beside it, a gold block of duty at 8 percent, 4,256 euros",fob:"€50,000",fr:"freight €3,000",ins:"insurance €200",cv:"customs value €53,200",duty:"duty at 8 %",dv:"€4,256"},{alt:"Une colonne valeur FOB 50 000 euros, fret 3 000 et assurance 200 fait la valeur en douane de 53 200 ; à côté, un bloc doré de droits à 8 %, 4 256 euros",fob:"50 000 €",fr:"fret 3 000 €",ins:"assurance 200 €",cv:"valeur en douane 53 200 €",duty:"droits à 8 %",dv:"4 256 €"}),
 slcrates:BI(crates,{alt:"A one-way carton thrown away after one trip, at 0.45 euros, against a reusable crate looping 40 times, at 0.23 euros a trip",one:"one-way carton",crate:"reusable crate",trips:"40 trips",p1:"€0.45",p2:"€0.23"},{alt:"Un carton jeté après un seul trajet, à 0,45 euro, face à une caisse réutilisable qui tourne 40 fois, à 0,23 euro par rotation",one:"carton perdu",crate:"caisse réutilisable",trips:"40 rotations",p1:"0,45 €",p2:"0,23 €"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sl:[
 ["slm1l1",0,1,{l:"art",art:"slnetwork",h:_("Closer to customers, further from the plant","Plus près des clients, plus loin de l’usine"),p:_("Each warehouse added shortens the outbound legs to customers, but lengthens and splits the inbound legs from the plant, and adds its own stock and fixed costs.","Chaque entrepôt ajouté raccourcit les trajets aval vers les clients, mais allonge et fragmente les trajets amont depuis l’usine, et ajoute son propre stock et ses coûts fixes.")}],
 ["slm1l2",0,2,{l:"art",art:"slcog",h:_("Where the tonnes pull","Là où tirent les tonnes"),p:_("Weighting each zone by the tonnes shipped puts the centre of gravity at about (3.33, 6.17), just east of Casablanca. A starting point, then checked against roads, land and labour.","Pondérer chaque zone par les tonnes expédiées place le centre de gravité vers (3,33 ; 6,17), juste à l’est de Casablanca. Un point de départ, ensuite confronté aux routes, au foncier et à la main-d’œuvre.")}],
 ["slm2l2",0,1,{l:"art",art:"slcube",h:_("Full by volume, light by weight","Plein en volume, léger en poids"),p:_("33 pallets of biscuits fill a 13.6 m trailer at 8.25 tonnes, a third of its payload. Couscous is the opposite: at 900 kg a pallet, the weight limit comes first.","33 palettes de biscuits remplissent une remorque de 13,6 m à 8,25 tonnes, un tiers de sa charge utile. Le couscous est l’inverse : à 900 kg la palette, c’est le poids qui limite.")}],
 ["slm2l2",0,3,{l:"art",art:"slsavings",h:_("One route instead of two trips","Une tournée au lieu de deux trajets"),p:_("Separate trips to A and B cover 180 km. Serving both on one route covers 120 km. The saving, 40 + 50 − 30 = 60 km, is what Clarke–Wright ranks.","Des trajets séparés vers A et B font 180 km. Les servir en une tournée en fait 120. L’économie, 40 + 50 − 30 = 60 km, est ce que Clarke–Wright classe.")}],
 ["slm3l1",0,3,{l:"art",art:"slfefo",h:_("The date decides, not the arrival","La date décide, pas l’arrivée"),p:_("For food the rule is first expired, first out: a batch that arrived later but expires sooner ships first, so retailers do not refuse it for short shelf life.","En alimentaire, la règle est premier périmé, premier sorti : un lot arrivé plus tard mais qui périme plus tôt part d’abord, pour que les distributeurs ne le refusent pas.")}],
 ["slm4l1",0,3,{l:"art",art:"slboxes",h:_("Twenty feet, forty feet","Vingt pieds, quarante pieds"),p:_("A 20-foot container counts as one TEU and takes about 11 Euro pallets on the floor; a 40-foot counts as two and takes about 23 to 24.","Un conteneur de 20 pieds compte pour un EVP et prend environ 11 palettes Europe au sol ; un 40 pieds compte pour deux et en prend environ 23 à 24.")}],
 ["slm4l2",0,2,{l:"art",art:"slcustoms",h:_("Everything up to the border counts","Tout ce qui précède la frontière compte"),p:_("FOB Casablanca €50,000, plus sea freight €3,000 and insurance €200 to Marseille: a customs value of €53,200. Duty at an illustrative 8 % adds €4,256.","FOB Casablanca 50 000 €, plus fret maritime 3 000 € et assurance 200 € jusqu’à Marseille : une valeur en douane de 53 200 €. Des droits à 8 %, taux illustratif, ajoutent 4 256 €.")}],
 ["slm5l2",0,1,{l:"art",art:"slcrates",h:_("A crate that comes back","Une caisse qui revient"),p:_("A €4.00 crate lasting 40 trips costs €0.10 a trip, plus €0.13 for return and washing: €0.23 against €0.45 for a carton. It pays on short, dense loops like Casablanca–Rabat.","Une caisse à 4,00 € qui dure 40 rotations coûte 0,10 € par rotation, plus 0,13 € de retour et lavage : 0,23 € contre 0,45 € pour un carton. Rentable sur des boucles courtes et denses comme Casablanca–Rabat.")}]
]});
})();
