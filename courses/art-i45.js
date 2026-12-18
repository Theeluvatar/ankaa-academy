/* Engraved illustrations (style B1) for course i45, ISO 45001 occupational health and safety. Same style and
   placement mechanism as courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more. */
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
/* a stamping press, front view */
const press=(x)=>`<g ${sw}><path d="M${x} 176 V40 h96 V176" ${P}/><path d="M${x+14} 176 V112 M${x+82} 176 V112"/><rect x="${x+16}" y="60" width="64" height="30" ${P}/><rect x="${x+24}" y="90" width="48" height="12"/><path d="M${x+14} 128 h68 v10 h-68 Z"/></g>
<path d="M${x} 40 h96 v12 h-${96} Z M${x+16} 60 h64 v8 h-64 Z" ${H}/><path d="M${x+14} 128 h68 v10 h-68 Z" ${H} opacity=".7"/>`;

/* Press 4: the light curtain taped over */
const curtain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
${press(70)}
<g ${sw}><rect x="74" y="92" width="8" height="46" ${P}/><rect x="158" y="92" width="8" height="46" ${P}/></g>
<g stroke="${G}" stroke-width=".9" opacity=".75">${[98,106,114,122,130].map(y=>`<path d="M82 ${y} H158" stroke-dasharray="2 3"/>`).join("")}</g>
<g transform="rotate(-12 78 112)"><rect x="66" y="104" width="26" height="12" fill="${G}" opacity=".9"/></g>
<g transform="rotate(10 162 116)"><rect x="150" y="110" width="26" height="12" fill="${G}" opacity=".9"/></g>
<g transform="translate(136 120) rotate(-90)"><path d="M-12 40 V14 c0 -4 6 -4 6 0 V2 c0 -4 6 -4 6 0 V0 c0 -4 6 -4 6 0 V4 c0 -4 6 -4 6 0 V28 c0 8 -6 12 -12 12 Z" style="fill:var(--engpaper,#FBF6EE)" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></g>
<g ${sw}><path d="M176 108 h30 v24 h-30"/></g><path d="M176 108 h30 v24 h-30 Z" ${H} opacity=".6"/>
<g ${T} font-size="10" text-anchor="middle"><text x="118" y="194">${t.press}</text>${t.cur.split(" ").map((w,i)=>`<text x="36" y="${62+i*12}">${w}</text>`).join("")}<text x="246" y="152">${t.hand}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="36" y="${62+t.cur.split(" ").length*12}">${t.tape}</text></g></svg>`;

/* A purchasing decision that ends in an injury */
const chain=t=>{const X=[50,150,250];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="5" opacity=".2"><path d="M80 100 H120 M180 100 H220"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M80 100 H116"/><path d="M110 95 l7 5 l-7 5"/><path d="M180 100 H216"/><path d="M210 95 l7 5 l-7 5"/></g>
${X.map(x=>`<circle cx="${x}" cy="100" r="34" ${P} stroke="currentColor" stroke-width="1.3"/><path d="M${x} 100 m-34 0 a34 34 0 0 0 68 0 Z" ${H} opacity=".35"/>`).join("")}
<g ${sw}><path d="M32 96 l18 -12 l20 6 l-18 12 Z" ${P}/><circle cx="62" cy="90" r="2.5"/></g>
<text x="50" y="98" text-anchor="middle" ${T} font-size="10" transform="rotate(-14 50 95)">$</text>
<g ${sw}><rect x="128" y="80" width="30" height="40" rx="2" ${P} transform="rotate(-18 143 100)"/><path d="M160 112 l8 -6 M164 118 l8 -4" stroke-width="1"/></g>
<g ${sw}><path d="M236 122 V96 c0 -4 6 -4 6 0 V84 c0 -4 6 -4 6 0 V82 c0 -4 6 -4 6 0 V86 c0 -4 6 -4 6 0 V110 c0 8 -6 12 -12 12 Z" ${P}/></g>
<rect x="241" y="80" width="7" height="12" rx="2" fill="${G}"/>
<g ${TC} font-size="15" text-anchor="middle">${X.map((x,i)=>`<text x="${x}" y="52">${i+1}</text>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c].map((l,i)=>`<text x="${X[i]}" y="156">${l}</text>`).join("")}</g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="150" y="190">${t.line}</text></g></svg>`;};

/* Lagging and leading: footprints behind, a lantern ahead */
const lantern=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 160 H290" ${sw}/>
<g fill="currentColor" opacity=".55">${[[24,150],[44,144],[64,152],[84,146],[104,154]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3.2" transform="rotate(${i%2?-8:8} ${x} ${y})"/>`).join("")}</g>
<g ${sw}><path d="M150 160 V50"/><path d="M150 54 H196 V66"/></g>
<g ${sw}><path d="M184 66 h24 l-4 8 h-16 Z" ${P}/><path d="M186 74 h20 v34 h-20 Z" ${P}/><path d="M184 108 h24 l-3 6 h-18 Z" ${P}/></g>
<path d="M190 80 c4 6 8 6 12 0 c0 10 -12 14 -12 0" fill="${G}" opacity=".9"/>
<path d="M208 80 L290 52 V150 L208 106 Z" fill="${G}" opacity=".1"/>
<g fill="none" stroke="${G}" stroke-width=".9" opacity=".7"><path d="M212 84 L286 60 M212 94 L288 100 M212 102 L286 140"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="64" y="186">${t.lag}</text><text x="246" y="186">${t.lead}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="64" y="130">${t.lag2}</text><text x="246" y="172">${t.lead2}</text></g></svg>`;

/* The zero-injury board, and the hand hidden under the bench */
const board=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 178 H290" ${sw}/>
<g ${sw}><rect x="40" y="26" width="140" height="74" ${P}/><path d="M60 100 V178 M160 100 V178"/></g>
<path d="M40 26 h140 v10 h-140 Z" ${H}/>
<text x="110" y="72" text-anchor="middle" ${TC} font-size="34">0</text>
<text x="110" y="90" text-anchor="middle" ${T} font-size="10">${t.days}</text>
<g ${sw}><path d="M190 130 h90 M196 130 V178 M274 130 V178"/></g>
<path d="M190 130 h90 v6 h-90 Z" ${H}/>
<g ${sw}><path d="M218 156 c-6 0 -10 4 -10 8 h26 c0 -4 -4 -8 -10 -8 Z" ${P}/></g>
<rect x="216" y="152" width="14" height="8" rx="2" fill="${G}"/>
<g ${sw}><path d="M248 98 h28 l-4 30 h-20 Z" ${P}/><path d="M256 98 v-8 h12 v8"/></g>
<text x="262" y="118" text-anchor="middle" ${T} font-size="10">$</text>
<g ${T} font-size="10" text-anchor="middle"><text x="110" y="196">${t.sign}</text><text x="236" y="196">${t.hid}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="262" y="86">${t.bonus}</text></g></svg>`;

/* Contractors: permit to work and the lockout padlock */
const permit=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M44 30 h84 v130 h-84 Z" ${P}/></g>
<path d="M44 30 h84 v16 h-84 Z" ${H}/>
<g ${thin}>${[62,76,90,104,118].map(y=>`<path d="M54 ${y} H118"/>`).join("")}</g>
${[62,76,90,104].map(y=>`<path d="M104 ${y-4} l3 3 l6 -7" fill="none" stroke="${G}" stroke-width="1.4"/>`).join("")}
<g ${sw}><path d="M56 140 c8 -10 14 4 22 -4 s12 -6 20 2"/></g>
<g ${sw}><rect x="176" y="40" width="80" height="64" rx="3" ${P}/><path d="M188 104 V160 M244 104 V160"/></g>
<path d="M176 40 h80 v10 h-80 Z" ${H}/>
<g ${sw}><path d="M206 66 h20 v20 h-20 Z"/><path d="M216 66 V56"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6"><path d="M210 112 v-10 a10 10 0 0 1 20 0 v10"/></g>
<rect x="204" y="112" width="32" height="26" rx="3" fill="${G}" opacity=".9"/>
<circle cx="220" cy="124" r="3" fill="#FBF6EE"/>
<g ${sw}><path d="M220 138 V152"/><rect x="206" y="152" width="28" height="16" rx="1" ${P}/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="86" y="180">${t.p}</text><text x="220" y="186">${t.l}</text></g></svg>`;

/* Heat near the furnace: insulation, extraction, shade */
const heat=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M30 170 V70 h80 V170" ${P}/><path d="M30 70 h80 l-10 -16 h-60 Z"/><rect x="52" y="112" width="36" height="30" rx="14"/></g>
<path d="M30 70 h80 l-10 -16 h-60 Z" ${H}/><path d="M30 70 h10 v100 h-10 Z M100 70 h10 v100 h-10 Z" ${H}/>
<path d="M58 140 c4 -12 10 -12 12 -20 c4 8 10 10 12 20 Z" fill="${G}" opacity=".85"/>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M60 50 c-6 -8 6 -12 0 -20 M80 50 c-6 -8 6 -12 0 -20"/></g>
<g ${sw}><path d="M126 40 h30 v14 h-30 Z M141 54 V40"/><path d="M156 47 H186"/></g>
<g ${sw}><path d="M196 170 V110"/><path d="M178 110 h88 l-10 -16 h-68 Z" ${P}/><path d="M266 110 V170"/></g>
<path d="M178 110 h88 l-10 -16 h-68 Z" ${H}/>
<path d="M196 110 L176 170 H286 L266 110 Z" fill="${G}" opacity=".08"/>
<g ${sw}><rect x="214" y="132" width="20" height="30" rx="2" ${P}/><circle cx="224" cy="128" r="5" fill="currentColor" opacity=".35"/></g>
<text x="224" y="152" text-anchor="middle" ${T} font-size="10" fill="${G}">°C</text>
<g ${T} font-size="10" text-anchor="middle"><text x="70" y="188">${t.ins}</text><text x="156" y="72">${t.ext}</text><text x="231" y="188">${t.shade}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="224" y="86">${t.wbgt}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i45curtain:BI(curtain,{alt:"A stamping press whose light curtain is taped over, a hand reaching into the die area",press:"press 4",cur:"light curtain",tape:"taped over",hand:"hand in die"},{alt:"Une presse dont le rideau lumineux est neutralisé au ruban, une main dans la zone de l’outil",press:"presse 4",cur:"rideau lumineux",tape:"scotché",hand:"main dans l’outil"}),
 i45chain:BI(chain,{alt:"Three rings: a price tag, a guard taken off, an injured finger",a:"bought on price",b:"guard removed",c:"crushed finger",line:"the cause started in purchasing"},{alt:"Trois cercles : une étiquette de prix, une protection retirée, un doigt blessé",a:"acheté au prix",b:"protection retirée",c:"doigt écrasé",line:"la cause est née aux achats"}),
 i45lantern:BI(lantern,{alt:"Footprints left behind, and a lantern lighting the way ahead",lag:"lagging",lead:"leading",lag2:"after harm",lead2:"before harm"},{alt:"Des traces de pas derrière, et une lanterne qui éclaire le chemin devant",lag:"a posteriori",lead:"a priori",lag2:"après le dommage",lead2:"avant le dommage"}),
 i45board:BI(board,{alt:"A board showing zero injuries, while a bandaged hand rests under a bench near a bonus envelope",days:"injuries this month",sign:"the board",hid:"injury kept quiet",bonus:"bonus"},{alt:"Un tableau affichant zéro blessure, pendant qu’une main bandée reste sous l’établi près d’une prime",days:"blessures ce mois",sign:"le tableau",hid:"blessure tue",bonus:"prime"}),
 i45permit:BI(permit,{alt:"A signed permit to work and a padlock locking out an isolation switch",p:"permit to work",l:"lockout"},{alt:"Un permis de travail signé et un cadenas de consignation sur un sectionneur",p:"permis de travail",l:"consignation"}),
 i45heat:BI(heat,{alt:"An insulated furnace, a hot-air extractor and a shaded loading dock with a heat meter",ins:"insulated furnace",ext:"extraction",shade:"shaded dock",wbgt:"WBGT"},{alt:"Un four isolé, un extracteur d’air chaud et un quai ombragé avec un thermomètre WBGT",ins:"four isolé",ext:"extraction",shade:"quai ombragé",wbgt:"WBGT"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i45:[
 ["i45m4l1",0,1,{l:"art",art:"i45board",h:_("A target that hides injuries","Un objectif qui cache les blessures"),p:_("When the bonus depends on the injury count, the injury still happens; it just stops being reported. Cordova’s new objectives reward what prevents harm: guards fitted, near misses reported, actions closed.","Quand la prime dépend du nombre de blessures, la blessure arrive quand même ; elle cesse seulement d’être déclarée. Les nouveaux objectifs de Cordova récompensent ce qui prévient : protections posées, presqu’accidents signalés, actions closes.")}],
 ["i45m4l1",0,2,{l:"hero",kick:_("Near-miss actions closed within 30 days","Actions sur presqu’accidents closes en 30 jours"),big:_("80 %","80 %"),sub:_("112 of the 140 near misses reported this year. Against the target of 90 %, the gap is 14 actions: a leading indicator that shows where prevention stalls before anyone is hurt.","112 des 140 presqu’accidents signalés cette année. Pour un objectif de 90 %, l’écart est de 14 actions : un indicateur avancé qui montre où la prévention cale avant qu’il y ait un blessé.")}],
 ["i45m2l1",0,2,{l:"art",art:"i45permit",h:_("Nobody works on a live machine","Personne n’intervient sur une machine sous tension"),p:_("A contractor’s maintenance job starts with a permit to work that names the hazards, and a padlock on the isolation switch that only its owner can remove.","L’intervention d’un sous-traitant commence par un permis de travail qui nomme les dangers, et par un cadenas sur le sectionneur que seul son propriétaire peut retirer.")}],
 ["i45m2l2",0,1,{l:"art",art:"i45lantern",h:_("Look behind, and look ahead","Regarder derrière, et devant"),p:_("Lost-time injuries count harm that has already happened. Near misses reported and guards fitted light the road ahead: they move before anyone is hurt.","Les accidents avec arrêt comptent un dommage déjà survenu. Les presqu’accidents signalés et les protections posées éclairent la route : ils bougent avant qu’il y ait un blessé.")}],
 ["i45m2l4",0,1,{l:"art",art:"i45chain",h:_("The injury began at the purchase","La blessure a commencé à l’achat"),p:_("A used press bought on price came with a fixed guard only. Operators took it off to clear jams faster, and a finger was crushed. Under 8.1.4, OH&S requirements are set before buying, not after the injury.","Une presse d’occasion achetée au prix n’avait qu’une protection fixe. Les opérateurs l’ont retirée pour dégager les bourrages plus vite, et un doigt a été écrasé. Au titre de 8.1.4, les exigences SST se fixent avant l’achat, pas après la blessure.")}],
 ["i45m3l1",0,1,{l:"art",art:"i45curtain",h:_("Why the tape was there","Pourquoi le ruban était là"),p:_("Operators cleared jams ten times a shift and each reset of the light curtain took two minutes. Blaming the operator stops at the tape; the five whys go on to the cheaper coil and to purchasing.","Les opérateurs dégageaient dix bourrages par poste et chaque réarmement du rideau prenait deux minutes. Blâmer l’opérateur s’arrête au ruban ; les cinq pourquoi remontent à la bobine moins chère et aux achats.")}],
 ["i45m5l3",0,1,{l:"art",art:"i45heat",h:_("Cool the place before the people","Rafraîchir le lieu avant les personnes"),p:_("Insulating the furnace walls, extracting hot air and shading the loading dock come first. Work-rest cycles and water help, but they ask more of each worker on every hot afternoon.","Isoler les parois du four, extraire l’air chaud et ombrager le quai passent d’abord. Les cycles travail-repos et l’eau aident, mais demandent plus à chaque salarié à chaque après-midi chaud.")}]
]});
})();
