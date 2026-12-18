/* Engraved illustrations (style B1) for course i53, ISO/UNDP 53001 SDG management systems. Same style and placement
   mechanism as courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more.
   The goal tiles are plain squares, not the UN’s SDG icons. */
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

/* A wall of eleven goal tiles, and an empty evidence folder */
const wall=t=>{const N=[3,4,5,6,7,8,9,11,12,13,17];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
<rect x="16" y="20" width="184" height="136" ${P} stroke="currentColor" stroke-width="1.1"/>
<g ${thin} opacity=".35">${[44,68,92,116,140].map(y=>`<path d="M16 ${y} H200"/>`).join("")}</g>
${N.map((n,i)=>{const x=26+(i%4)*44,y=30+(i/4|0)*42;return `<rect x="${x}" y="${y}" width="34" height="34" rx="2" ${P} stroke="currentColor" stroke-width="1.2"/><path d="M${x+28} ${y} h6 v34 h-6 Z" ${H}/><circle cx="${x+15}" cy="${y+17}" r="8" fill="none" stroke="${G}" stroke-width="1.4"/>`}).join("")}
<g ${sw}><path d="M222 112 h22 l6 6 h32 v58 h-60 Z" ${P}/></g>
<path d="M222 124 h60" ${thin}/>
<text x="252" y="156" text-anchor="middle" ${TC} font-size="18">∅</text>
<g ${T} font-size="10" text-anchor="middle"><text x="108" y="194">${t.tiles}</text><text x="252" y="194">${t.ev}</text></g></svg>`;};

/* The value chain, from mill to end of life */
const chain=t=>{const X=[40,113,186,259],L=[t.a,t.b,t.c,t.d];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 100 H259" stroke="currentColor" stroke-width="6" opacity=".14"/>
<path d="M40 100 H259" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 4"/>
${X.map((x,i)=>`<circle cx="${x}" cy="100" r="28" ${P} stroke="currentColor" stroke-width="${i==1?1.8:1.3}"/><path d="M${x} 100 m-28 0 a28 28 0 0 0 56 0 Z" ${H} opacity=".3"/>`).join("")}
<g ${sw}><path d="M28 112 V92 h8 v-10 h6 v10 h10 V112"/></g>
<g ${sw}><path d="M100 112 V96 l8 -6 v6 l8 -6 v6 l8 -6 V112"/></g>
<g ${sw}><rect x="172" y="92" width="20" height="14"/><path d="M192 96 h8 l4 5 v5 h-12"/><circle cx="178" cy="108" r="3"/><circle cx="198" cy="108" r="3"/></g>
<g ${sw}><path d="M248 90 h22 l-2 22 h-18 Z"/><path d="M252 96 l6 6 l6 -6" stroke-width="1"/></g>
<g ${T} font-size="10" text-anchor="middle">${L.map((l,i)=>`<text x="${X[i]}" y="150">${l}</text>`).join("")}</g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="150" y="186">${t.line}</text></g></svg>`;};

/* Trade-off: saving water costs electricity */
const seesaw=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
<g ${sw}><path d="M130 172 L150 130 L170 172 Z" ${P}/></g><path d="M150 130 L170 172 H150 Z" ${H}/>
<path d="M36 112 L264 148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
<g ${sw}><path d="M70 110 c0 -14 12 -26 14 -40 c2 14 14 26 14 40 a14 14 0 0 1 -28 0 Z" ${P}/></g>
<path d="M76 110 a8 8 0 0 0 16 0" fill="none" stroke="currentColor" stroke-width=".9"/>
<g ${sw}><path d="M220 140 L232 112 h-10 l14 -28 l-4 22 h10 L226 140 Z" fill="${G}" stroke="${G}"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="84" y="150">${t.w}</text><text x="232" y="186">${t.e}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="150" y="30">${t.line}</text></g></svg>`;

/* From money spent to change in people’s lives: four steps */
const stairs=t=>{const S=[[14,t.i,t.i2],[84,t.o,t.o2],[154,t.c,t.c2],[224,t.m,t.m2]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
${S.map(([x,l,l2],i)=>{const h=42+i*28;return `<g ${sw}><rect x="${x}" y="${172-h}" width="68" height="${h}" ${P}/></g><path d="M${x+60} ${172-h} h8 v${h} h-8 Z" ${H}/><text x="${x+30}" y="${172-h+16}" text-anchor="middle" ${T} font-size="10">${l}</text>${(l2.length>11&&l2.includes(" ")?[l2.slice(0,l2.indexOf(" ")),l2.slice(l2.indexOf(" ")+1)]:[l2]).map((w,j)=>`<text x="${x+30}" y="${172-h+30+j*11}" text-anchor="middle" ${T} font-size="10" fill="${G}">${w}</text>`).join("")}`}).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="192">${t.line}</text></g></svg>`;};

/* Data quality: a meter read versus an average estimated */
const data=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 26 V178" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><path d="M20 120 H48 M104 120 H132"/><circle cx="76" cy="110" r="28" ${P}/><circle cx="76" cy="110" r="21" stroke-width=".8"/></g>
<path d="M20 116 h28 v8 h-28 Z M104 116 h28 v8 h-28 Z" ${H}/>
<g ${thin}>${Array.from({length:9},(_,i)=>{const a=Math.PI*(.9+i*.15);return `<path d="M${(76+17*Math.cos(a)).toFixed(1)} ${(110+17*Math.sin(a)).toFixed(1)} L${(76+21*Math.cos(a)).toFixed(1)} ${(110+21*Math.sin(a)).toFixed(1)}"/>`}).join("")}</g>
<path d="M76 110 L90 96" stroke="${G}" stroke-width="2" stroke-linecap="round"/><circle cx="76" cy="110" r="3" fill="currentColor"/>
<g ${sw}><path d="M186 140 h80 M226 140 V70 M194 76 h64"/><path d="M196 76 l-12 28 h24 Z M256 76 l-12 28 h24 Z"/></g>
<path d="M184 104 h24 l-3 6 h-18 Z M244 104 h24 l-3 6 h-18 Z" ${H}/>
<text x="226" y="60" text-anchor="middle" ${TC} font-size="18">≈</text>
<g ${T} font-size="10" text-anchor="middle"><text x="76" y="172">${t.m}</text><text x="226" y="172">${t.e}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="76" y="188">${t.m2}</text><text x="226" y="188">${t.e2}</text></g></svg>`;

/* How the pieces fit: manage, disclose, assure */
const fit=t=>{const X=[52,150,248];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 146 H286" ${sw}/><path d="M14 146 H286 V154 H14 Z" ${H}/>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M84 104 H112"/><path d="M106 99 l7 5 l-7 5"/><path d="M182 104 H210"/><path d="M204 99 l7 5 l-7 5"/></g>
<g ${sw}><circle cx="46" cy="110" r="16" ${P}/><circle cx="46" cy="110" r="5"/><circle cx="66" cy="88" r="11" ${P}/><circle cx="66" cy="88" r="3"/></g>
${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(46+16*Math.cos(a)).toFixed(1)} ${(110+16*Math.sin(a)).toFixed(1)} L${(46+21*Math.cos(a)).toFixed(1)} ${(110+21*Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="3"/>`}).join("")}
<g ${sw}><path d="M128 70 h34 l10 10 v54 h-44 Z" ${P}/><path d="M162 70 v10 h10"/></g>
<g ${thin}><path d="M136 92 H164 M136 102 H160 M136 112 H164 M136 122 H156"/></g>
<g ${sw}><circle cx="242" cy="98" r="18" ${P}/><path d="M255 111 L272 132" stroke-width="3"/></g>
<path d="M234 98 l6 6 l10 -12" fill="none" stroke="${G}" stroke-width="1.6"/>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c].map((l,i)=>`<text x="${X[i]}" y="172">${l}</text>`).join("")}</g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle">${[t.a2,t.b2,t.c2].map((l,i)=>`<text x="${X[i]}" y="188">${l}</text>`).join("")}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i53wall:BI(wall,{alt:"A wall of eleven goal tiles beside an empty evidence folder",tiles:"eleven goals claimed",ev:"evidence"},{alt:"Un mur de onze carreaux d’objectifs à côté d’un dossier de preuves vide",tiles:"onze objectifs affichés",ev:"preuves"}),
 i53chain:BI(chain,{alt:"Four circles along a line: steel mill, Cordova, truck makers, end of life",a:"steel, paint",b:"Cordova",c:"truck makers",d:"end of life",line:"impacts along the whole chain"},{alt:"Quatre cercles sur une ligne : aciérie, Cordova, constructeurs de camions, fin de vie",a:"acier, peinture",b:"Cordova",c:"constructeurs",d:"fin de vie",line:"des impacts sur toute la chaîne"}),
 i53seesaw:BI(seesaw,{alt:"A seesaw with a water drop on one side and a lightning bolt weighing down the other",w:"water saved",e:"+30 % electricity",line:"an air-dry washer"},{alt:"Une balançoire avec une goutte d’eau d’un côté et un éclair qui pèse de l’autre",w:"eau économisée",e:"+30 % d’électricité",line:"un lavage à séchage à l’air"}),
 i53stairs:BI(stairs,{alt:"Four rising steps: input, output, outcome, impact",i:"input",i2:"120,000",o:"output",o2:"40 trained",c:"outcome",c2:"31 hired",m:"impact",m2:"local incomes",line:"count each step, claim only what you can show"},{alt:"Quatre marches montantes : moyens, réalisations, résultats, impact",i:"moyens",i2:"120 000",o:"réalisations",o2:"40 formés",c:"résultats",c2:"31 recrutés",m:"impact",m2:"revenus",line:"mesurez chaque marche, n’affirmez que le démontré"}),
 i53data:BI(data,{alt:"A water meter read directly, and a balance with an approximate sign",m:"water per part",m2:"measured",e:"steel emissions",e2:"estimated"},{alt:"Un compteur d’eau lu directement, et une balance avec un signe approximatif",m:"eau par pièce",m2:"mesurée",e:"émissions de l’acier",e2:"estimées"}),
 i53fit:BI(fit,{alt:"Gears, a report and a magnifying glass: manage, disclose, assure",a:"ISO/UNDP 53001",b:"GRI or ESRS",c:"assurance",a2:"manage",b2:"disclose",c2:"check"},{alt:"Des engrenages, un rapport et une loupe : piloter, publier, vérifier",a:"ISO/UNDP 53001",b:"GRI ou ESRS",c:"assurance",a2:"piloter",b2:"publier",c2:"vérifier"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i53:[
 ["i53m1l1",0,2,{l:"art",art:"i53wall",h:_("Eleven logos, no evidence","Onze logos, aucune preuve"),p:_("Cordova’s report showed eleven goals on a wall. ISO/UNDP 53001 asks for the opposite: a few priorities chosen from a real impact assessment, with objectives and evidence behind each.","Le rapport de Cordova affichait onze objectifs sur un mur. L’ISO/PNUD 53001 demande l’inverse : quelques priorités issues d’une vraie évaluation des impacts, avec des objectifs et des preuves derrière chacune.")}],
 ["i53m1l2",0,1,{l:"art",art:"i53chain",h:_("Start from the chain, not the logos","Partir de la chaîne, pas des logos"),p:_("Impacts are found along the value chain, from steel and paint suppliers to truck makers and end of life, and scored at target level, such as 6.4 for water efficiency.","Les impacts se trouvent le long de la chaîne de valeur, des fournisseurs d’acier et de peinture aux constructeurs de camions et à la fin de vie, et se cotent au niveau des cibles, comme la 6.4 pour l’efficacité de l’eau.")}],
 ["i53m1l4",0,2,{l:"art",art:"i53seesaw",h:_("A gain here, a cost there","Un gain ici, un coût là"),p:_("An air-dry washer saves water but uses 30 % more electricity. The standard asks Cordova to see the trade-off and decide on purpose, not to report the water saving alone.","Un lavage à séchage à l’air économise l’eau mais consomme 30 % d’électricité en plus. La norme demande à Cordova de voir l’arbitrage et de trancher en connaissance de cause, pas de publier l’économie d’eau seule.")}],
 ["i53m2l2",0,1,{l:"art",art:"i53stairs",h:_("Spending is not impact","Dépenser n’est pas un impact"),p:_("120,000 spent trained 40 apprentices; 31 were hired into skilled jobs within six months. Each step is evidence of the next only if it is measured, not assumed.","120 000 dépensés ont formé 40 apprentis ; 31 ont été embauchés à des postes qualifiés en six mois. Chaque marche ne prouve la suivante que si elle est mesurée, pas supposée.")}],
 ["i53m2l4",0,2,{l:"art",art:"i53data",h:_("Say which numbers are measured","Dire quels chiffres sont mesurés"),p:_("Water per part comes from meters; steel emissions from a supplier average. Both can be reported, as long as the reader knows which is which.","L’eau par pièce vient des compteurs ; les émissions de l’acier d’une moyenne fournisseur. Les deux peuvent être publiées, à condition que le lecteur sache lequel est lequel.")}],
 ["i53m2l5",0,1,{l:"hero",kick:_("Water per part at Monterrey, since 2024","Eau par pièce à Monterrey, depuis 2024"),big:_("−18 %","−18 %"),sub:_("A claim that holds names the place, the period and the SDG target, 6.4, and reports what went the wrong way too: purchased steel emissions rose 4 % with volumes.","Une affirmation qui tient nomme le lieu, la période et la cible ODD, 6.4, et dit aussi ce qui a mal tourné : les émissions de l’acier acheté ont augmenté de 4 % avec les volumes.")}],
 ["i53m3l2",0,1,{l:"art",art:"i53fit",h:_("Manage, disclose, check","Piloter, publier, vérifier"),p:_("ISO/UNDP 53001 manages what Cordova does about its priorities; GRI or ESRS disclose the results; an assurance provider checks what is disclosed. One feeds the next.","L’ISO/PNUD 53001 pilote ce que fait Cordova sur ses priorités ; la GRI ou les ESRS publient les résultats ; un vérificateur contrôle ce qui est publié. L’un alimente l’autre.")}]
]});
})();
