/* Engraved illustrations (style B1) for course ic, carbon standards ISO 14064, 14067 and 14068. Same style and placement
   mechanism as courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const thin='fill="none" stroke="currentColor" stroke-width=".8"';
const cloud=(x,y,s)=>`<path d="M${x} ${y} c-6 -8 4 -14 10 -9 c3 -8 15 -8 17 0 c7 -4 15 2 11 9 Z" transform="translate(${x*(1-s)} ${y*(1-s)}) scale(${s})" fill="none" stroke="currentColor" stroke-width="1"/>`;

/* The inventory: emissions leaving the plant by category */
const inventory=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M96 170 V112 l18 -12 v12 l18 -12 v12 l18 -12 V170"/><rect x="156" y="70" width="12" height="100" ${P}/></g>
<path d="M96 112 l18 -12 v12 l18 -12 v12 l18 -12 v12 Z" ${H}/>
${cloud(152,62,1)}${cloud(166,46,1.2)}
<g ${sw}><path d="M30 170 L44 80 L58 170 M36 130 H52 M33 150 H55 M38 110 H50"/><path d="M26 86 H62 M30 98 H58"/></g>
<path d="M60 110 Q76 104 92 120" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/>
<g ${sw}><rect x="208" y="140" width="40" height="18" ${P}/><path d="M248 144 h12 l6 7 v7 h-18"/><circle cx="218" cy="160" r="5" ${P}/><circle cx="256" cy="160" r="5" ${P}/></g>
<path d="M176 150 Q192 146 204 148" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/>
<g ${TC} font-size="15" text-anchor="middle"><text x="214" y="64">1</text><text x="44" y="70">2</text><text x="232" y="128">3</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="214" y="78">${t.a}</text><text x="44" y="190">${t.b}</text><text x="232" y="190">${t.c}</text><text x="124" y="190">Cordova</text></g></svg>`;

/* Credits sit outside the inventory total */
const ledger=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M24 36 h108 v128 h-108 Z" ${P}/><path d="M32 36 V164"/></g>
<path d="M24 36 h8 v128 h-8 Z" ${H}/>
<g ${thin}>${[60,76,92,108,124].map(y=>`<path d="M40 ${y} H124"/>`).join("")}</g>
<path d="M40 144 H124" stroke="currentColor" stroke-width="1.4"/><text x="120" y="158" text-anchor="end" ${TC} font-size="13">43,300</text>
<path d="M150 24 V176" stroke="currentColor" stroke-width="3"/><path d="M146 24 h8 v152 h-8 Z" ${H}/>
<g ${sw}>${[[178,60],[192,90],[176,120]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="76" height="26" rx="2" ${P} transform="rotate(${[-4,3,-2][i]} ${x+38} ${y+13})"/>`).join("")}</g>
<g fill="${G}" opacity=".85">${[[194,73],[208,103],[192,133]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="78" y="186">${t.inv}</text><text x="216" y="186">${t.cred}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="150" y="16">${t.never}</text></g></svg>`;

/* Materiality: a 5 % slice */
const material=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="110" cy="100" r="64" ${P} stroke="currentColor" stroke-width="1.3"/>
<path d="M110 100 m-64 0 a64 64 0 1 0 128 0 a64 64 0 1 0 -128 0" ${H} opacity=".3"/>
<path d="M110 100 L110 36 A64 64 0 0 1 129.8 39.1 Z" fill="${G}" opacity=".9" transform="translate(4 -6)"/>
<g ${sw}><circle cx="216" cy="70" r="26" ${P}/><path d="M234 89 L262 120" stroke-width="3.2"/></g>
<path d="M136 34 C160 30 176 40 192 56" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
<text x="216" y="76" text-anchor="middle" ${TC} font-size="15">5 %</text>
<g ${T} font-size="10" text-anchor="middle"><text x="110" y="186">${t.stmt}</text><text x="236" y="150">${t.thr}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="236" y="166">${t.thr2}</text></g></svg>`;

/* The 4-inch gate valve, cradle to gate */
const valve=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
<g ${sw}><rect x="18" y="148" width="54" height="28" rx="12" ${P}/><path d="M24 154 H66 M24 162 H66 M24 170 H66" stroke-width=".8"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M80 156 H100"/><path d="M94 151 l7 5 l-7 5"/><path d="M226 156 H246"/><path d="M240 151 l7 5 l-7 5"/></g>
<g ${sw}><rect x="112" y="128" width="20" height="40" ${P}/><rect x="196" y="128" width="20" height="40" ${P}/><path d="M132 136 H196 M132 160 H196"/><path d="M140 136 C140 112 188 112 188 136" ${P}/><path d="M140 160 C140 184 188 184 188 160"/><rect x="152" y="70" width="24" height="44" ${P}/><path d="M164 70 V34"/></g>
<path d="M112 128 h20 v40 h-20 Z M196 128 h20 v40 h-20 Z" ${H}/>
<g ${sw}><ellipse cx="164" cy="32" rx="30" ry="8" ${P}/><path d="M134 32 H194 M164 24 V40"/></g>
<g ${sw}><path d="M254 176 V132 h32 V176"/><path d="M250 132 h40 l-6 -12 h-28 Z" ${P}/></g>
<path d="M250 132 h40 l-6 -12 h-28 Z" ${H}/>
<g ${T} font-size="10" text-anchor="middle"><text x="45" y="194">${t.steel}</text><text x="164" y="194">${t.valve}</text><text x="290" y="194" text-anchor="end">${t.gate}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="184" y="92" text-anchor="start">${t.unit}</text></g></svg>`;

/* One gas meter, two products: allocation by mass */
const alloc=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
<g ${sw}><rect x="124" y="24" width="52" height="44" rx="3" ${P}/><circle cx="150" cy="44" r="12"/><path d="M150 44 l7 -7"/><path d="M150 68 V92 M150 92 H70 V112 M150 92 H230 V112"/></g>
<path d="M124 58 h52 v10 h-52 Z" ${H} opacity=".6"/>
<g ${sw}>${[0,1,2].map(r=>[0,1,2,3,4].slice(0,5-r).map(c=>`<rect x="${34+c*15+r*7}" y="${160-r*16}" width="13" height="14" rx="2" ${P}/>`).join("")).join("")}</g>
<g ${sw}>${[0,1].map(r=>[0,1,2,3].slice(0,4-r).map(c=>`<path d="M${200+c*16+r*8} ${174-r*16} v-12 h12 v4 h-6 v8 Z" ${P}/>`).join("")).join("")}</g>
<g ${TC} font-size="15"><text x="78" y="108">60 %</text><text x="238" y="108">40 %</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="182" y="50" fill="${G}" text-anchor="start">${t.meter}</text><text x="70" y="194">${t.v}</text><text x="230" y="194">${t.b}</text></g></svg>`;

/* Reduce first, remove next, offset what remains */
const order=t=>{const B=[[30,200,t.r],[70,120,t.m],[80,100,t.o]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
${B.map(([x,w,l],i)=>`<g ${sw}><rect x="${x}" y="${140-i*44}" width="${w}" height="36" rx="2" ${P}/></g><path d="M${x+w-10} ${140-i*44} h10 v36 h-10 Z" ${H}/><text x="${x+(w-10)/2}" y="${162-i*44}" text-anchor="middle" ${T} font-size="10">${l}</text><text x="${x-10}" y="${164-i*44}" text-anchor="end" ${TC} font-size="15">${i+1}</text>`).join("")}
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M260 60 V156"/><path d="M255 150 l5 8 l5 -8"/></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="262" y="50">${t.first}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="130" y="196">${t.line}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 icinventory:BI(inventory,{alt:"The plant with a chimney, a power pylon and a truck: direct emissions, imported electricity, transport",a:"direct",b:"electricity",c:"transport"},{alt:"L’usine avec sa cheminée, un pylône et un camion : émissions directes, électricité importée, transport",a:"directes",b:"électricité",c:"transport"}),
 icledger:BI(ledger,{alt:"An inventory ledger totalling 43,300 tonnes, a wall, and carbon credits kept on the other side",inv:"inventory total",cred:"credits bought",never:"never netted"},{alt:"Un registre d’inventaire de 43 300 tonnes, un mur, et des crédits carbone tenus de l’autre côté",inv:"total de l’inventaire",cred:"crédits achetés",never:"jamais déduits"}),
 icmaterial:BI(material,{alt:"A disc with a 5 % slice lifted out, under a magnifying glass",stmt:"GHG statement",thr:"materiality",thr2:"reasonable assurance"},{alt:"Un disque dont une part de 5 % est soulevée, sous une loupe",stmt:"déclaration GES",thr:"seuil de matérialité",thr2:"assurance raisonnable"}),
 icvalve:BI(valve,{alt:"Steel bars, a 4-inch gate valve and the factory gate, joined by arrows",steel:"steel",valve:"gate valve",gate:"factory gate",unit:"one 4-inch valve"},{alt:"Des barres d’acier, un robinet-vanne de 4 pouces et la porte de l’usine, reliés par des flèches",steel:"acier",valve:"robinet-vanne",gate:"sortie d’usine",unit:"un robinet 4 pouces"}),
 icalloc:BI(alloc,{alt:"One gas meter feeding two piles: valves 60 %, brackets 40 %",meter:"one gas meter",v:"valves, 1,800 t",b:"brackets, 1,200 t"},{alt:"Un seul compteur de gaz pour deux tas : robinets 60 %, supports 40 %",meter:"un compteur gaz",v:"robinets, 1 800 t",b:"supports, 1 200 t"}),
 icorder:BI(order,{alt:"Three stacked blocks, widest at the bottom: reduce, remove, offset",r:"reduce",m:"remove",o:"offset",first:"in this order",line:"credits only for what remains"},{alt:"Trois blocs empilés, le plus large en bas : réduire, absorber, compenser",r:"réduire",m:"absorber",o:"compenser",first:"dans cet ordre",line:"des crédits pour le reste seulement"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ic:[
 ["icm1l1",0,1,{l:"art",art:"icinventory",h:_("Every source, sorted by category","Chaque source, rangée par catégorie"),p:_("The furnaces and forklifts are direct emissions; the electricity Cordova buys is imported energy; trucks bringing steel and taking parts away are transport. The inventory counts each in its own category.","Fours et chariots sont des émissions directes ; l’électricité achetée est de l’énergie importée ; les camions qui apportent l’acier et livrent les pièces relèvent du transport. L’inventaire compte chacun dans sa catégorie.")}],
 ["icm1l1c",0,1,{l:"art",art:"icledger",h:_("Credits never shrink the total","Les crédits ne réduisent jamais le total"),p:_("Carbon credits bought are reported, but on their own line. Subtracting them from the inventory would show a cut in emissions that did not happen at Cordova.","Les crédits carbone achetés sont publiés, mais sur une ligne à part. Les soustraire de l’inventaire montrerait une baisse d’émissions qui n’a pas eu lieu chez Cordova.")}],
 ["icm1l1d",0,2,{l:"hero",kick:_("Cordova’s inventory in category 4","L’inventaire de Cordova en catégorie 4"),big:_("72 %","72 %"),sub:_("31,000 of the 43,300 tCO₂e come from products Cordova buys, such as steel. The plant’s own furnaces and electricity are the smaller part of the story.","31 000 des 43 300 tCO₂e viennent des produits achetés, comme l’acier. Les fours et l’électricité de l’usine sont la plus petite partie de l’histoire.")}],
 ["icm4l1",0,2,{l:"art",art:"icmaterial",h:_("Big enough to change a decision","Assez gros pour changer une décision"),p:_("For reasonable assurance, verifiers often treat 5 % of the total as material. A deliberate omission can be material at any size, because it changes what users can trust.","Pour une assurance raisonnable, les vérificateurs retiennent souvent 5 % du total comme seuil. Une omission délibérée peut être significative à toute taille, car elle change ce que les lecteurs peuvent croire.")}],
 ["icm2l1",0,2,{l:"art",art:"icvalve",h:_("From the steel to the factory gate","De l’acier à la sortie d’usine"),p:_("The footprint covers one 4-inch gate valve, cradle to gate: materials, transport to Cordova, machining, assembly, painting and testing. Use by the customer is outside this boundary.","L’empreinte porte sur un robinet-vanne de 4 pouces, du berceau à la sortie d’usine : matières, transport jusqu’à Cordova, usinage, assemblage, peinture et essais. L’usage chez le client est hors de ce périmètre.")}],
 ["icm2l3",0,2,{l:"art",art:"icalloc",h:_("One meter, two products","Un compteur, deux produits"),p:_("The paint oven emitted 900 tCO₂e with one shared gas meter. Separate meters would avoid allocating at all; failing that, mass is a fair key here: 1,800 tonnes of valves, 1,200 of brackets.","Le four de peinture a émis 900 tCO₂e avec un seul compteur de gaz. Des compteurs séparés éviteraient toute allocation ; à défaut, la masse est ici une clé juste : 1 800 tonnes de robinets, 1 200 de supports.")}],
 ["icm2l4",0,2,{l:"hero",kick:_("Footprint of one 4-inch gate valve","Empreinte d’un robinet-vanne de 4 pouces"),big:_("46 kg","46 kg"),sub:_("kgCO₂e per valve, cradle to gate, ISO 14067, 2026 data, 82 % from steel. Each detail tells the customer what the number covers; “lowest on the market” tells them nothing.","kgCO₂e par robinet, du berceau à la sortie d’usine, ISO 14067, données 2026, 82 % dus à l’acier. Chaque précision dit au client ce que couvre le chiffre ; « le plus bas du marché » ne lui dit rien.")}],
 ["icm3l1",0,2,{l:"art",art:"icorder",h:_("Buying credits is the last step","Acheter des crédits est la dernière étape"),p:_("ISO 14068-1 puts reductions and removals first. Only the emissions left after them can be offset, which is why the plant manager cannot buy his way to “carbon neutral”.","L’ISO 14068-1 place d’abord les réductions et les absorptions. Seules les émissions restantes peuvent être compensées : le directeur d’usine ne peut pas acheter la « neutralité carbone ».")}]
]});
})();
