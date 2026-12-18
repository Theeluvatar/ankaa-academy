/* Engraved illustrations (style B1) for course i31, ISO 31000 risk management. Same style and placement mechanism
   as courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more. */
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
const arrow=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),l=7;return `<path d="M${x1} ${y1} L${x2} ${y2} M${(x2-l*Math.cos(a-.45)).toFixed(1)} ${(y2-l*Math.sin(a-.45)).toFixed(1)} L${x2} ${y2} L${(x2-l*Math.cos(a+.45)).toFixed(1)} ${(y2-l*Math.sin(a+.45)).toFixed(1)}" fill="none" stroke="${c||"currentColor"}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;};

/* Risk: uncertainty pushing the result off the objective, either way */
const target=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="190" cy="100" r="62"/><circle cx="190" cy="100" r="44"/><circle cx="190" cy="100" r="26"/></g>
<path d="M190 100 m-62 0 a62 62 0 1 0 124 0 a62 62 0 1 0 -124 0 M190 100 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" fill="url(#hatch)" fill-rule="evenodd" opacity=".5"/>
<circle cx="190" cy="100" r="9" fill="${G}"/>
<g ${sw}><path d="M24 100 H120"/><path d="M24 92 l-8 -6 M24 108 l-8 6 M30 92 l-8 -6 M30 108 l-8 6"/></g>
${arrow(120,100,176,100,"currentColor")}
${arrow(120,100,212,58,G)}${arrow(120,100,214,150,G)}
<path d="M120 100 C126 92 132 92 136 100 C140 108 146 108 152 100" fill="none" stroke="currentColor" stroke-width=".9" opacity=".7"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="190" y="184">${t.obj}</text><text x="70" y="88">${t.unc}</text></g>
<g ${T} font-size="8.5" fill="${G}"><text x="218" y="48">${t.up}</text><text x="220" y="164">${t.down}</text></g></svg>`;

/* Appetite set per objective: two dials */
const dials=t=>{const D=(cx,ang,lab,lab2)=>{const a=Math.PI*(1-ang),x=(cx+42*Math.cos(a)).toFixed(1),y=(118-42*Math.sin(a)).toFixed(1);return `<g ${sw}><path d="M${cx-54} 118 A54 54 0 0 1 ${cx+54} 118" ${P}/><path d="M${cx-54} 118 H${cx+54}"/></g>
<path d="M${cx-54} 118 A54 54 0 0 1 ${cx-38.2} 79.8 L${cx} 118 Z" fill="${G}" opacity=".25"/>
<g ${thin}>${Array.from({length:9},(_,i)=>{const b=Math.PI*(1-i/8);return `<path d="M${(cx+46*Math.cos(b)).toFixed(1)} ${(118-46*Math.sin(b)).toFixed(1)} L${(cx+54*Math.cos(b)).toFixed(1)} ${(118-54*Math.sin(b)).toFixed(1)}"/>`}).join("")}</g>
<path d="M${cx} 118 L${x} ${y}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="${cx}" cy="118" r="4" fill="currentColor"/>
<text x="${cx}" y="146" text-anchor="middle" ${T} font-size="8.5">${lab}</text><text x="${cx}" y="162" text-anchor="middle" ${T} font-size="8.5" fill="${G}">${lab2}</text>`;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${D(80,.08,t.a,t.a2)}${D(220,.62,t.b,t.b2)}
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="194">${t.line}</text></g></svg>`;};

/* Bow-tie: causes, the event, consequences */
const bowtie=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 40 L150 100 L20 160 Z M280 40 L150 100 L280 160 Z" ${H} opacity=".35"/>
<g ${sw}><path d="M20 40 L150 100 L20 160 M280 40 L150 100 L280 160"/></g>
<g fill="none" stroke="currentColor" stroke-width="1">${[60,100,140].map(y=>`<path d="M26 ${y} L132 100"/><path d="M168 100 L274 ${y}"/>`).join("")}</g>
${[[70,76],[70,124],[230,76],[230,124]].map(([x,y])=>`<rect x="${x-4}" y="${y-14}" width="8" height="28" rx="1" fill="${G}"/>`).join("")}
<circle cx="150" cy="100" r="22" ${P} stroke="currentColor" stroke-width="1.6"/>
<g ${sw}><path d="M140 108 V96 l6 -5 v5 l6 -5 v5 l6 -5 V108 Z"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="44" y="30">${t.c}</text><text x="256" y="30">${t.q}</text><text x="150" y="140">${t.ev}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="70" y="186">${t.pr}</text><text x="230" y="186">${t.rec}</text></g></svg>`;

/* Workshops: the loudest voice versus scores written first */
const bias=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 26 V180" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><ellipse cx="76" cy="130" rx="56" ry="14" ${P}/><path d="M26 136 V160 M126 136 V160"/></g>
<path d="M20 130 a56 14 0 0 0 112 0 v6 a56 14 0 0 1 -112 0 Z" ${H}/>
<g ${sw}><circle cx="44" cy="96" r="8"/><path d="M34 118 q10 -12 20 0"/><circle cx="108" cy="96" r="8"/><path d="M98 118 q10 -12 20 0"/><circle cx="76" cy="62" r="10"/><path d="M62 92 q14 -18 28 0"/></g>
<g ${sw}><path d="M86 58 l18 -8 v24 l-18 -8 Z"/></g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M110 50 q6 12 0 24 M118 44 q9 18 0 36"/></g>
<g ${sw}>${[[176,64],[214,58],[252,66],[190,110],[232,108]].map(([x,y],i)=>`<g transform="rotate(${[-6,4,-3,5,-4][i]} ${x+14} ${y+18})"><path d="M${x} ${y} h28 v36 h-28 Z" ${P}/><path d="M${x+6} ${y+12} h16 M${x+6} ${y+20} h12" stroke-width=".8"/></g>`).join("")}</g>
<g ${TC} font-size="13">${[[183,96,"3"],[221,90,"4"],[259,98,"3"],[197,142,"2"],[239,140,"4"]].map(([x,y,n])=>`<text x="${x}" y="${y}">${n}</text>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="76" y="182">${t.loud}</text><text x="226" y="182">${t.anon}</text></g></svg>`;

/* Physical climate risks at Cordova: heat, drought, flood */
const climate=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 160 H290" ${sw}/>
<g ${sw}><path d="M44 140 V44 a10 10 0 0 1 20 0 V140"/><circle cx="54" cy="148" r="14" ${P}/></g>
<path d="M50 140 V56 h8 V140 Z" fill="${G}"/><circle cx="54" cy="148" r="9" fill="${G}"/>
<g ${thin}>${[60,76,92,108,124].map(y=>`<path d="M64 ${y} h6"/>`).join("")}</g>
<g ${sw}><rect x="120" y="62" width="62" height="52" rx="3"/><path d="M126 160 L134 114 M176 160 L168 114"/></g>
<rect x="122" y="104" width="58" height="8" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"><path d="M112 168 l12 6 l10 -4 l12 8 M150 166 l8 10 l16 -2 M184 170 l12 4"/></g>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M210 134 C230 128 250 140 288 132"/><path d="M210 146 C230 140 252 152 288 144"/></g>
<path d="M210 134 C230 128 250 140 288 132 V160 H210 Z" ${H} opacity=".5"/>
<g ${sw}><rect x="230" y="112" width="26" height="14" ${P}/><path d="M256 116 h8 l5 6 v4 h-13"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="56" y="184">${t.heat}</text><text x="151" y="184">${t.dry}</text><text x="249" y="184">${t.flood}</text></g></svg>`;

/* Three registers become one */
const registers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[[22,32,t.q],[22,82,t.e],[22,132,t.s]].map(([x,y,l])=>`<g ${sw}><rect x="${x}" y="${y}" width="76" height="40" rx="2" ${P}/><path d="M${x+8} ${y} V${y+40}" stroke-width=".9"/></g><path d="M${x} ${y} h8 v40 h-8 Z" ${H}/><text x="${x+43}" y="${y+24}" text-anchor="middle" ${T} font-size="8.5">${l}</text>`).join("")}
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M100 52 C140 52 150 100 176 100 M100 102 H176 M100 152 C140 152 150 100 176 100"/></g>
${arrow(168,100,184,100,G)}
<g ${sw}><path d="M190 46 h88 v108 h-88 Z" ${P}/><path d="M198 46 V154"/></g>
<path d="M190 46 h8 v108 h-8 Z" ${H}/>
<g ${thin}>${[70,86,102,118,134].map(y=>`<path d="M206 ${y} H270"/>`).join("")}</g>
<path d="M232 108 l7 -10 l7 10" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="234" y="36">${t.one}</text><text x="234" y="176">${t.obj}</text></g></svg>`;

/* The three lines under the governing body */
const lines=t=>{const W=[[38,t.l1],[118,t.l2],[198,t.l3]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M60 50 H240 l-8 -14 H68 Z" ${P}/></g><path d="M60 50 H240 l-8 -14 H68 Z" ${H} opacity=".6"/>
<text x="150" y="28" text-anchor="middle" ${T} font-size="8.5">${t.board}</text>
${W.map(([x,l],i)=>`<g ${sw}><rect x="${x}" y="${78+i*10}" width="64" height="${92-i*10}" ${P}/></g><g ${thin} opacity=".7">${Array.from({length:Math.floor((92-i*10)/12)},(_,k)=>`<path d="M${x} ${90+i*10+k*12} H${x+64}"/>`).join("")}</g><path d="M${x+52} ${78+i*10} h12 v${92-i*10} h-12 Z" ${H}/><text x="${x+32}" y="${70+i*10}" text-anchor="middle" ${TC} font-size="15">${i+1}</text><text x="${x+32}" y="188" text-anchor="middle" ${T} font-size="8.5">${l}</text>`).join("")}
<g fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"><path d="M70 56 V60 M150 56 V66 M230 56 V76"/></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i31target:BI(target,{alt:"An arrow of uncertainty pushed off the centre of a target, above or below",obj:"objective",unc:"uncertainty",up:"upside",down:"downside"},{alt:"Une flèche d’incertitude déviée du centre de la cible, vers le haut ou le bas",obj:"objectif",unc:"incertitude",up:"opportunité",down:"menace"}),
 i31dials:BI(dials,{alt:"Two dials: worker safety set near zero, new markets set higher",a:"worker safety",a2:"near zero",b:"new markets",b2:"some loss accepted",line:"one appetite per objective"},{alt:"Deux cadrans : sécurité des salariés presque à zéro, nouveaux marchés plus haut",a:"sécurité des salariés",a2:"presque nulle",b:"nouveaux marchés",b2:"pertes acceptées",line:"un appétit par objectif"}),
 i31bowtie:BI(bowtie,{alt:"A bow-tie: causes on the left, the mill outage in the middle, consequences on the right",c:"causes",q:"consequences",ev:"mill outage",pr:"prevent",rec:"recover"},{alt:"Un nœud papillon : causes à gauche, arrêt de l’aciérie au centre, conséquences à droite",c:"causes",q:"conséquences",ev:"arrêt de l’aciérie",pr:"prévenir",rec:"rétablir"}),
 i31bias:BI(bias,{alt:"A workshop led by a megaphone, and scores written alone on slips",loud:"loudest voice",anon:"scored alone first"},{alt:"Un atelier dominé par un porte-voix, et des notes écrites seul sur des fiches",loud:"la voix la plus forte",anon:"noté seul d’abord"}),
 i31climate:BI(climate,{alt:"A thermometer, a nearly empty water tank, a truck in a flooded road",heat:"over 42 °C",dry:"water rationing",flood:"flooded highway"},{alt:"Un thermomètre, un réservoir presque vide, un camion sur une route inondée",heat:"plus de 42 °C",dry:"eau rationnée",flood:"route inondée"}),
 i31registers:BI(registers,{alt:"Three separate registers merging into one, ranked against the objectives",q:"quality",e:"environment",s:"safety",one:"one register",obj:"against objectives"},{alt:"Trois registres séparés fondus en un seul, classé selon les objectifs",q:"qualité",e:"environnement",s:"sécurité",one:"un registre",obj:"selon les objectifs"}),
 i31lines:BI(lines,{alt:"Three walls side by side under a roof, the governing body",board:"governing body",l1:"managers",l2:"risk, HSE",l3:"internal audit"},{alt:"Trois murs de hauteur croissante sous un toit, l’organe de gouvernance",board:"organe de gouvernance",l1:"managers",l2:"risques, HSE",l3:"audit interne"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i31:[
 ["i31m1l1",0,1,{l:"art",art:"i31target",h:_("Off the target, either way","Hors de la cible, dans un sens ou l’autre"),p:_("Without an objective there is no risk to speak of. Uncertainty moves the result away from it: down, as a mill outage would, or up, as a new customer might.","Sans objectif, il n’y a pas de risque à mesurer. L’incertitude éloigne le résultat de la cible : vers le bas, comme un arrêt de l’aciérie, ou vers le haut, comme un nouveau client.")}],
 ["i31m1l4",0,2,{l:"art",art:"i31dials",h:_("One appetite per objective","Un appétit par objectif"),p:_("Cordova accepts no risk of a fatality and no knowing legal breach, yet it accepts some losses to win customers in new sectors. A single company-wide appetite would be wrong for both.","Cordova n’accepte aucun risque de décès ni aucune infraction connue, mais accepte des pertes pour gagner des clients dans de nouveaux secteurs. Un appétit unique pour toute l’entreprise serait faux pour les deux.")}],
 ["i31m2l1",0,2,{l:"art",art:"i31bowtie",h:_("Barriers on both sides of the knot","Des barrières des deux côtés du nœud"),p:_("Supplier audits and contract clauses make a mill outage less likely; stock and a second source limit what it does to Cordova once it happens. A register that lists only one side is half a picture.","Audits fournisseurs et clauses contractuelles rendent l’arrêt de l’aciérie moins probable ; stock et second fournisseur limitent ses effets une fois survenu. Un registre qui ne montre qu’un côté est une moitié d’image.")}],
 ["i31m2l3",0,2,{l:"art",art:"i31bias",h:_("Score alone, then discuss","Notez seul, puis discutez"),p:_("In a workshop, the loudest voice, the last incident and optimism pull every score the same way. Writing scores alone before the discussion keeps each person’s judgment on the table.","En atelier, la voix la plus forte, le dernier incident et l’optimisme tirent toutes les notes dans le même sens. Noter seul avant la discussion garde le jugement de chacun sur la table.")}],
 ["i31m2l4",0,1,{l:"hero",kick:_("Expected loss from steel supply, per year","Perte attendue liée à l’acier, par an"),big:_("66 k","66 k"),sub:_("One-week outage: 10 % × 300 thousand = 30. One-month outage: 3 % × 1,200 thousand = 36. A second mill is worth it only if it avoids more of this than it costs each year.","Arrêt d’une semaine : 10 % × 300 milliers = 30. Arrêt d’un mois : 3 % × 1 200 milliers = 36. Un second fournisseur ne vaut que s’il évite plus de cette perte qu’il ne coûte chaque année.")}],
 ["i31m3l1",0,1,{l:"art",art:"i31climate",h:_("Climate risk already has a date","Le risque climatique a déjà une date"),p:_("Heat waves over 42 °C in the paint shop, water rationing during droughts, floods on the highway to the border. These are physical risks to production and delivery objectives, scored like any other.","Canicules à plus de 42 °C dans l’atelier peinture, eau rationnée en sécheresse, crues sur l’autoroute vers la frontière : des risques physiques pour la production et les livraisons, cotés comme les autres.")}],
 ["i31m3l1b",0,1,{l:"art",art:"i31registers",h:_("Three registers, one picture","Trois registres, une image"),p:_("Quality, environment and safety each kept a list, and the water crisis was on none. One register with common criteria, each risk tagged to its system, shows the board what threatens the objectives.","Qualité, environnement et sécurité tenaient chacun leur liste, et la crise de l’eau ne figurait sur aucune. Un registre unique aux critères communs, chaque risque rattaché à son système, montre au conseil ce qui menace les objectifs.")}],
 ["i31m3l1c",0,2,{l:"art",art:"i31lines",h:_("Who owns, who challenges, who checks","Qui porte, qui challenge, qui vérifie"),p:_("Managers in production and purchasing own their risks. Risk, compliance and HSE support and challenge them. Internal audit gives independent assurance to the governing body.","Les managers de la production et des achats portent leurs risques. Risques, conformité et HSE les appuient et les challengent. L’audit interne donne une assurance indépendante à l’organe de gouvernance.")}]
]});
})();
