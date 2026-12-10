/* Engraved illustrations (style B1) and key-figure screens (style A3) for course gw, spotting and avoiding greenwashing. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* One word, one price */
const cup=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M104 40 H196 L186 132 H114 Z" ${sw} ${H}/>
<path d="M196 56 C222 56 226 96 196 98" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M100 40 H200" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M112 146 H188" fill="none" stroke="currentColor" stroke-width="1.4"/>
<g ${T} font-size="9" text-anchor="middle"><text x="150" y="84">${t.word}</text></g>
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M150 100 V126"/><circle cx="150" cy="132" r="2.4"/></g>
<g transform="rotate(-10 226 150)"><rect x="200" y="132" width="66" height="34" rx="3" fill="none" stroke="${G}" stroke-width="1.6"/><text x="233" y="147" text-anchor="middle" ${TC} font-size="9">${t.price}</text><text x="233" y="159" text-anchor="middle" ${T} font-size="7.5" fill="${G}">${t.case}</text></g>
<path d="M56 186 H244" ${sw}/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="202">${t.one}</text></g></svg>`;

/* Intensity down, emissions up */
const twolines=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M46 26 V170 H276" ${sw}/>
<path d="M66 150 L124 132 L182 118 L240 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M66 96 L124 74 L182 62 L240 46" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="${G}">${[[66,96],[124,74],[182,62],[240,46]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3"/>`).join("")}</g>
<g ${T} font-size="8.5"><text x="248" y="42" fill="${G}">${t.up}</text><text x="248" y="100">${t.down}</text></g>
<g ${T} font-size="8" fill="${G}"><text x="46" y="190">${t.years}</text></g></svg>`;

/* Offsets: a tree on one pan, a chimney on the other */
const offsets=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 26 V148 M124 150 H176" ${sw}/><path d="M60 44 H240" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M60 44 V58 M60 58 H104 M104 58 V44"/><path d="M196 44 V58 M196 58 H240 M240 58 V44"/></g>
<g ${sw}><rect x="72" y="58" width="20" height="34"/><path d="M72 58 v-10 h8 v10"/></g>
<path d="M128 62 c-8 -2 -12 -8 -12 -14 c8 0 12 4 12 10 M128 64 c8 -2 12 -8 12 -14 c-8 0 -12 4 -12 10 M128 76 v-16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="82" y="110">${t.chimney}</text><text x="128" y="100">${t.tree}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="176">${t.offset}</text></g></svg>`;

/* The rule and the gavel */
const gavel=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 150 H150 V186 H40 Z" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".7"><path d="M52 162 H138 M52 172 H120"/></g>
<g ${sw}><rect x="168" y="46" width="58" height="26" rx="3" transform="rotate(24 197 59)"/><path d="M200 76 L160 132" stroke-width="3"/></g>
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M132 128 q18 -12 36 0"/><path d="M126 138 q24 -14 48 0"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="202">${t.enforce}</text></g></svg>`;

/* Marketing and practice, in a mirror */
const mirror=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="24" width="106" height="140" rx="52"/><rect x="52" y="36" width="82" height="116" rx="41" fill="none" stroke="${G}" stroke-width="1.1"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.1" opacity=".7"><path d="M62 132 q20 -30 40 -6 q14 16 26 -2"/></g>
<path d="M158 46 H266 V164 H158 Z" ${sw} ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M170 60 H254 M170 72 H236 M170 84 H250"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M170 148 q16 -26 32 -6 q14 14 26 -6"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="92" y="186">${t.marketing}</text><text x="212" y="186">${t.practice}</text></g></svg>`;

/* Three families of labels */
const badges=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[0,1,2].map(i=>{const x=62+i*88;return `<g ${sw}><circle cx="${x}" cy="86" r="30" ${i===1?H:""}/><path d="M${x-16} 110 L${x-22} 156 L${x} 144 L${x+22} 156 L${x+16} 110"/></g><text x="${x}" y="92" text-anchor="middle" ${TC} font-size="13">${t.rom[i]}</text><text x="${x}" y="176" text-anchor="middle" ${T} font-size="8">${t.fam[i]}</text>`}).join("")}
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="198">${t.who}</text></g></svg>`;

/* Selective disclosure: a spotlight on one fact */
const spotlight=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 12 V44" fill="none" stroke="currentColor" stroke-width="1.4"/>
<path d="M118 44 H182 L214 92 H86 Z" ${sw} ${H}/>
<path d="M92 94 L44 172 M208 94 L256 172" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 5"/>
<path d="M44 172 H256" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 5"/>
<g ${sw}><rect x="126" y="150" width="48" height="34" rx="3" fill="#FBF6EE"/></g>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".45"><path d="M52 150 h44 M212 150 h40 M60 162 h30 M220 162 h24"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="200">${t.one}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 gwcup:BI(cup,{alt:"A cup with a claim and a price tag",word:"100% recyclable",price:"CA$3.9m",case:"penalty",one:"one word, one price"},{alt:"Un gobelet avec une allégation et une étiquette de prix",word:"100 % recyclable",price:"3,9 M$ CA",case:"sanction",one:"un mot, un prix"}),
 gwlines:BI(twolines,{alt:"Two lines, one falling and one rising",up:"absolute emissions",down:"intensity",years:"2022 → 2025"},{alt:"Deux courbes, une qui baisse et une qui monte",up:"émissions absolues",down:"intensité",years:"2022 → 2025"}),
 gwoffset:BI(offsets,{alt:"A tree on one pan, a chimney on the other",chimney:"emissions",tree:"offset",offset:"a balance that does not balance"},{alt:"Un arbre d’un côté, une cheminée de l’autre",chimney:"émissions",tree:"compensation",offset:"une balance qui ne s’équilibre pas"}),
 gwgavel:BI(gavel,{alt:"A gavel above a document",enforce:"the rule, then the sanction"},{alt:"Un marteau au-dessus d’un document",enforce:"la règle, puis la sanction"}),
 gwmirror:BI(mirror,{alt:"A mirror and a plain wall",marketing:"marketing",practice:"practice"},{alt:"Un miroir et un mur nu",marketing:"le discours",practice:"la pratique"}),
 gwbadges:BI(badges,{alt:"Three label families",rom:["I","II","III"],fam:["certified","self-declared","verified data"],who:"who checks the claim"},{alt:"Trois familles de labels",rom:["I","II","III"],fam:["certifié","auto-déclaré","données vérifiées"],who:"qui vérifie l’allégation"}),
 gwspot:BI(spotlight,{alt:"A spotlight on one fact among many",one:"the fact you show, the facts you hide"},{alt:"Un projecteur sur un fait parmi d’autres",one:"le fait montré, les faits cachés"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{gw:[
 ["gw11",4,0,{l:"art",art:"gwcup",h:_("One word, one price","Un mot, un prix"),p:_("Keurig called a plastic pod recyclable. Most recycling programmes could not process it, and the word cost CA$3.9m.","Keurig a qualifié une capsule plastique de recyclable. La plupart des filières ne pouvaient pas la traiter, et le mot a coûté 3,9 M$ CA.")}],
 ["gw12",2,0,{l:"art",art:"gwspot",h:_("The fact you show, the facts you hide","Le fait montré, les faits cachés"),p:_("Selective disclosure is rarely false. It puts a real fact under a spotlight and leaves the rest of the room in the dark.","La divulgation sélective est rarement fausse. Elle met un fait réel sous le projecteur et laisse le reste de la pièce dans l’ombre.")}],
 ["gw13",0,0,{l:"art",art:"gwlines",h:_("Two lines that tell opposite stories","Deux courbes qui racontent l’inverse"),p:_("Intensity per tonne fell 10% while absolute emissions rose 35%, because production grew 50%. One line is the story; the other is the world.","L’intensité par tonne a baissé de 10 % pendant que les émissions absolues montaient de 35 %, parce que la production a augmenté de 50 %. Une courbe raconte l’histoire, l’autre le monde.")}],
 ["gw21",3,0,{l:"art",art:"gwoffset",h:_("A balance that does not balance","Une balance qui ne s’équilibre pas"),p:_("A tree planted somewhere else does not remove the tonne emitted here. Offsetting is a last resort on what cannot be cut, never a licence to emit.","Un arbre planté ailleurs ne retire pas la tonne émise ici. La compensation est un dernier recours sur ce qui ne peut être évité, jamais un droit d’émettre.")}],
 ["gw23",0,0,{l:"art",art:"gwgavel",h:_("The rule, then the sanction","La règle, puis la sanction"),p:_("In the UK the CMA writes the guidance and the ASA pulls the advertising. Between them, a claim that cannot be substantiated can cost up to 10% of global turnover.","Au Royaume-Uni, la CMA écrit le guide et l’ASA retire la publicité. Entre les deux, une allégation non étayée peut coûter jusqu’à 10 % du chiffre d’affaires mondial.")}],
 ["gw24",1,0,{l:"art",art:"gwmirror",h:_("Marketing must match practice","Le discours doit ressembler à la pratique"),p:_("DWS advertised ESG integration across its funds while its own sustainability teams documented how little of it existed. The gap, not the ambition, was the offence.","DWS vantait une intégration ESG dans ses fonds alors que ses propres équipes documentaient son absence. C’est l’écart, pas l’ambition, qui a été sanctionné.")}],
 ["gw51",0,0,{l:"art",art:"gwbadges",h:_("Who checks the claim","Qui vérifie l’allégation"),p:_("A Type I label is certified by an independent body against criteria. Type II is self-declared. Type III publishes verified data without a verdict. They are not interchangeable.","Un label de type I est certifié par un organisme indépendant selon un référentiel. Le type II est auto-déclaré. Le type III publie des données vérifiées sans verdict. Ils ne sont pas interchangeables.")}]
]});
})();
