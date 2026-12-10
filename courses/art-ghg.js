/* Engraved illustrations (style B1) and key-figure screens (style A3) for the GHG Protocol course. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Every tonne traced: source, activity, factor, total */
const chain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[0,1,2,3].map(i=>{const x=14+i*70;return `<rect x="${x}" y="76" width="56" height="56" rx="4" ${i===3?H:""} stroke="currentColor" stroke-width="1.2"/><text x="${x+28}" y="108" text-anchor="middle" ${TC} font-size="13">${i+1}</text>`}).join("")}
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M70 104 H82"/><path d="M78 99 l6 5 l-6 5"/><path d="M140 104 H152"/><path d="M148 99 l6 5 l-6 5"/><path d="M210 104 H222"/><path d="M218 99 l6 5 l-6 5"/></g>
<g ${T} font-size="7.5" text-anchor="middle"><text x="42" y="152">${t.a}</text><text x="112" y="152">${t.b}</text><text x="182" y="152">${t.c}</text><text x="252" y="152">${t.d}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="186">${t.one}</text></g></svg>`;

/* Seven gases, one unit */
const gases=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 26 V40 M96 44 H204" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M96 44 V62 M96 62 h34 M130 62 V44"/><path d="M204 44 V62 M204 62 h-34 M170 62 V44"/></g>
<g ${sw}><rect x="78" y="62" width="52" height="40" rx="3" ${H}/><rect x="170" y="62" width="52" height="40" rx="3"/></g>
<g ${TC} font-size="10" text-anchor="middle"><text x="104" y="87">CH₄</text><text x="196" y="87">CO₂e</text></g>
<path d="M150 40 V150" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M132 154 H168" fill="none" stroke="currentColor" stroke-width="2"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="104" y="118">${t.a}</text><text x="196" y="118">${t.b}</text></g>
<g ${TC} font-size="16" text-anchor="middle"><text x="150" y="186">${t.x}</text></g></svg>`;

/* The boundary is a fence */
const fence=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 168 H276" ${sw}/>
<g ${sw}><rect x="44" y="96" width="60" height="52"/><path d="M44 96 l8 -8 h60 l-8 8"/><rect x="118" y="106" width="54" height="42" ${H}/><path d="M118 106 l8 -8 h54 l-8 8"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="5 4"><path d="M30 74 V182 H196 V74"/></g>
<g ${sw}><rect x="214" y="112" width="52" height="36"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="74" y="166">${t.a}</text><text x="145" y="166">${t.b}</text><text x="240" y="166">${t.c}</text></g>
<g ${T} font-size="8" fill="${G}" text-anchor="middle"><text x="112" y="64">${t.line}</text></g></svg>`;

/* A kiln: gas in, carbon out */
const kiln=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 176 H280" ${sw}/>
<g ${sw}><path d="M96 176 V96 a54 54 0 0 1 108 0 V176 Z"/><path d="M96 132 H204"/></g>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M110 96 V176 M138 92 V176 M166 92 V176 M194 96 V176"/></g>
<path d="M204 110 H248" fill="none" stroke="${G}" stroke-width="1.8"/><path d="M240 105 l10 5 l-10 5" fill="${G}"/>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 4"><path d="M150 42 C146 28 154 20 150 8"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="228" y="102">${t.gas}</text><text x="176" y="34">${t.co2}</text><text x="150" y="196">${t.kiln}</text></g></svg>`;

/* A small leak, a heavy weight */
const leak=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 96 H180 V120 H24 Z" ${sw}/><path d="M180 96 a14 14 0 0 1 0 24" fill="none" stroke="currentColor" stroke-width="1.3"/>
<circle cx="96" cy="108" r="5" fill="${G}"/><path d="M96 113 c-6 10 6 12 0 22" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 3"/>
<path d="M150 160 C186 150 196 130 206 118" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M200 112 l10 4 l-8 8" fill="${G}"/>
<g ${sw}><rect x="212" y="112" width="60" height="52" rx="4" ${H}/></g>
<g ${TC} font-size="11" text-anchor="middle"><text x="242" y="144">${t.big}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="100" y="184">${t.small}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ghgchain:BI(chain,{alt:"Four steps from a source to a total",a:"source",b:"activity",c:"factor",d:"total",one:"every tonne, traced"},{alt:"Quatre étapes d’une source à un total",a:"source",b:"activité",c:"facteur",d:"total",one:"chaque tonne, tracée"}),
 ghggases:BI(gases,{alt:"A balance between gases and CO2e",a:"29.8",b:"1",x:"× GWP"},{alt:"Une balance entre gaz et CO₂e",a:"29,8",b:"1",x:"× PRG"}),
 ghgfence:BI(fence,{alt:"A fence around the assets that count",a:"100%",b:"60%",c:"outside",line:"who runs it"},{alt:"Une clôture autour des actifs qui comptent",a:"100 %",b:"60 %",c:"dehors",line:"qui l’exploite"}),
 ghgkiln:BI(kiln,{alt:"A kiln with gas in and carbon out",gas:"gas",co2:"CO₂",kiln:"the kiln"},{alt:"Un four, du gaz à l’entrée, du carbone à la sortie",gas:"gaz",co2:"CO₂",kiln:"le four"}),
 ghgleak:BI(leak,{alt:"A small leak and a large figure",big:"56 t",small:"25 kg"},{alt:"Une petite fuite et un grand chiffre",big:"56 t",small:"25 kg"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{
 ghg:[
 ["ghgm1l1",0,0,{l:"art",art:"ghgchain",h:_("A set of accounts, not an estimate","Des comptes, pas une estimation"),p:_("Every tonne is traced from a source, through an activity figure and an emission factor, to a total someone can audit. A number without the three steps behind it is an opinion.","Chaque tonne est tracée depuis une source, via une donnée d’activité et un facteur d’émission, jusqu’à un total vérifiable. Un chiffre sans ces trois étapes est une opinion.")}],
 ["ghgm1l1",1,0,{l:"art",art:"ghggases",h:_("Seven gases, one unit","Sept gaz, une unité"),p:_("A kilogram of methane counts 29.8 times a kilogram of CO₂ over a century; a kilogram of R-410A counts 2,256 times. The GWP is what makes the inventory addable.","Un kilogramme de méthane compte 29,8 fois un kilogramme de CO₂ sur un siècle ; un kilogramme de R-410A compte 2 256 fois. C’est le PRG qui rend l’inventaire additionnable.")}],
 ["ghgm1l3",0,0,{l:"art",art:"ghgfence",h:_("The boundary is about control","La frontière, c’est le contrôle"),p:_("Ask who decides how the asset is run, not who holds the title. A plant owned at 60% and operated by the group is in the inventory at 100%; a 25% stake without control is not.","Demandez qui décide de l’exploitation de l’actif, pas qui détient le titre. Une usine détenue à 60 % et exploitée par le groupe entre à 100 % ; une participation de 25 % sans contrôle, non.")}],
 ["ghgm2l1",0,0,{l:"art",art:"ghgkiln",h:_("The biggest line in the inventory","La plus grosse ligne de l’inventaire"),p:_("A million cubic metres of gas, 36 MJ each, a factor of 56.1 g per megajoule: 2,019.6 tonnes. The kiln is where the arithmetic and the bill meet.","Un million de mètres cubes de gaz, 36 MJ chacun, un facteur de 56,1 g par mégajoule : 2 019,6 tonnes. C’est au four que le calcul et la facture se rejoignent.")}],
 ["ghgm2l1",0,4,{l:"hero",kick:_("Stationary combustion, one line","Combustion fixe, une ligne"),big:_("2,019.6 t","2 019,6 t"),sub:_("from 1,000,000 m³ of natural gas. Show the activity figure, the factor and the product, and an assurer can follow you line by line.","pour 1 000 000 m³ de gaz naturel. Montrez la donnée d’activité, le facteur et le produit, et un auditeur peut vous suivre ligne à ligne.")}],
 ["ghgm2l3",0,0,{l:"art",art:"ghgleak",h:_("Kilograms that weigh tonnes","Des kilos qui pèsent des tonnes"),p:_("Twenty-five kilograms of refrigerant leaking from a plant is 56 tonnes of CO₂e. Fugitive emissions are small on the maintenance sheet and heavy in the inventory.","Vingt-cinq kilogrammes de fluide frigorigène qui fuient, c’est 56 tonnes de CO₂e. Les émissions fugitives sont petites sur la fiche d’entretien et lourdes dans l’inventaire.")}],
 ["ghgm2l3",0,4,{l:"hero",kick:_("25 kg of R-410A","25 kg de R-410A"),big:_("56.4 t","56,4 t"),sub:_("of CO₂e, at a GWP of 2,256. One leaking valve, one large line in the report.","de CO₂e, avec un PRG de 2 256. Une vanne qui fuit, une grosse ligne dans le rapport.")}]
]});
})();
