/* Engraved illustrations (style B1) for course i37, ISO 37001 anti-bribery and ISO 37301 compliance. Same style and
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
const env=(x,y,w,h,extra)=>`<g ${sw}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" ${P} ${extra||""}/><path d="M${x} ${y} l${w/2} ${h*.55} l${w/2} ${-h*.55}"/></g>`;

/* The border booth: an envelope offered through the window, refused */
const booth=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
<g ${sw}><path d="M150 172 V54 H284 V172"/><path d="M142 54 H292 l-10 -18 H152 Z" ${P}/><rect x="176" y="76" width="82" height="52" ${P}/><path d="M168 128 H266 V138 H168 Z"/></g>
<path d="M142 54 H292 l-10 -18 H152 Z" ${H}/><path d="M168 128 H266 V138 H168 Z" ${H}/>
<g ${sw}><path d="M217 76 V128"/></g>
<text x="217" y="50" text-anchor="middle" ${T} font-size="10">${t.cust}</text>
<g ${sw}><path d="M20 120 h60 l14 -10 h30 l6 10 h12 v36 h-122 Z" ${P}/><circle cx="44" cy="158" r="10" ${P}/><circle cx="112" cy="158" r="10" ${P}/></g>
<path d="M20 120 h60 v36 h-60 Z" ${H} opacity=".6"/>
${env(178,100,30,20,'transform="rotate(-10 193 110)"')}
<path d="M208 104 C214 100 222 102 228 108" fill="none" stroke="currentColor" stroke-width="1.1"/>
<g fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"><circle cx="193" cy="110" r="22"/><path d="M178 95 L208 125"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="193" y="160">${t.fee}</text><text x="70" y="190">${t.load}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="193" y="190">${t.no}</text></g></svg>`;

/* Independence: the compliance function reports straight to the board */
const chart=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[[100,24,100,t.board],[100,82,100,t.ceo],[22,146,76,t.buy],[112,146,76,t.prod],[202,146,76,t.comp]].map(([x,y,w,l],i)=>`<g ${sw}><rect x="${x}" y="${y}" width="${w}" height="30" rx="2" ${P} ${i==4?`stroke="${G}" stroke-width="1.8"`:""}/></g><path d="M${x} ${y+24} h${w} v6 h-${w} Z" ${H} opacity=".6"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" ${T} font-size="10">${l}</text>`).join("")}
<g ${sw}><path d="M150 54 V82 M150 112 V128 H60 V146 M150 128 V146 M150 128 H240 V146"/></g>
<path d="M260 146 V40 H200" fill="none" stroke="${G}" stroke-width="1.8" stroke-dasharray="6 4"/>
<path d="M206 35 l-7 5 l7 5" fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"/>
<g ${T} font-size="10" fill="${G}"><text x="252" y="72" text-anchor="end">${t.direct}</text></g></svg>`;

/* Gifts: a value limit and a register */
const gifts=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 168 H290" ${sw}/>
<g ${sw}><rect x="34" y="96" width="84" height="72" ${P}/><rect x="28" y="80" width="96" height="18" ${P}/><path d="M76 80 V168"/><path d="M76 80 C60 60 44 66 54 78 M76 80 C92 60 108 66 98 78"/></g>
<path d="M28 80 h96 v6 h-96 Z M34 98 h84 v10 h-84 Z" ${H} opacity=".6"/>
<g ${sw}><path d="M118 112 l22 -10 l14 12 l-22 10 Z" ${P}/><circle cx="146" cy="113" r="2.5"/></g>
<path d="M118 112 C110 110 104 104 108 98" fill="none" stroke="currentColor" stroke-width=".9"/>
<text x="134" y="118" text-anchor="middle" ${T} font-size="10" transform="rotate(-22 134 115)">$</text>
<g ${sw}><path d="M180 70 h90 v98 h-90 Z" ${P}/><path d="M188 70 V168"/></g>
<path d="M180 70 h8 v98 h-8 Z" ${H}/>
<g ${thin}>${[90,104,118,132,146].map(y=>`<path d="M196 ${y} H262"/>`).join("")}</g>
<path d="M240 102 l4 4 l8 -9 M240 130 l4 4 l8 -9" fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"/>
<g ${T} font-size="10" text-anchor="middle"><text x="76" y="188">${t.gift}</text><text x="225" y="188">${t.reg}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="140" y="44">${t.lim}</text></g></svg>`;

/* Speaking up: an unsigned letter, protected */
const speak=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 30 h90 l14 14 v120 h-104 Z" ${P}/><path d="M130 30 v14 h14"/></g>
<g ${thin}>${[60,72,84,96,108,120].map(y=>`<path d="M52 ${y} H${y%24?128:120}"/>`).join("")}</g>
<path d="M52 146 H128" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 3"/>
<text x="90" y="140" text-anchor="middle" ${TC} font-size="14">?</text>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M154 100 H178"/><path d="M172 95 l7 5 l-7 5"/></g>
<g ${sw}><path d="M196 54 h68 v26 c0 38 -20 58 -34 66 c-14 -8 -34 -28 -34 -66 Z" ${P}/></g>
<path d="M196 54 h34 v92 c-14 -8 -34 -28 -34 -66 Z" ${H} opacity=".6"/>
<g ${sw}><rect x="218" y="88" width="24" height="18" rx="2"/><path d="M222 88 v-6 a8 8 0 0 1 16 0 v6"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="92" y="186">${t.rep}</text><text x="230" y="174">${t.prot}</text></g></svg>`;

/* Separation of duties: order, approve, pay at three desks */
const duties=t=>{const X=[52,150,248];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 158 H290" ${sw}/>
${[101,199].map(x=>`<g ${sw}><path d="M${x-4} 158 V46 h8 V158"/></g><path d="M${x-4} 46 h8 v112 h-8 Z" ${H}/>`).join("")}
${X.map((x,i)=>`<g ${sw}><path d="M${x-34} 120 h68 M${x-30} 120 V158 M${x+30} 120 V158"/></g>`).join("")}
<g ${sw}><path d="M36 92 h32 v28 h-32 Z" ${P}/></g><g ${thin}><path d="M42 102 H62 M42 110 H58"/></g>
<g ${sw}><path d="M132 112 l26 -26" stroke-width="2"/><path d="M134 120 h34"/></g><circle cx="162" cy="96" r="9" fill="none" stroke="${G}" stroke-width="1.5"/><path d="M157 96 l4 4 l7 -8" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${sw}><rect x="226" y="94" width="44" height="26" rx="2" ${P}/><circle cx="248" cy="107" r="7"/></g>
<path d="M226 94 h44 v6 h-44 Z" ${H} opacity=".6"/>
<g ${TC} font-size="15" text-anchor="middle">${X.map((x,i)=>`<text x="${x}" y="70">${i+1}</text>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${[t.o,t.a,t.p].map((l,i)=>`<text x="${X[i]}" y="178">${l}</text>`).join("")}</g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="150" y="198">${t.line}</text></g></svg>`;};

/* A sealed tender with one bid tied to the buyer’s desk */
const tender=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M180 130 h100 M186 130 V170 M274 130 V170"/></g>
<path d="M180 130 h100 v6 h-100 Z" ${H}/>
<g ${sw}><circle cx="230" cy="92" r="10"/><path d="M212 130 q18 -26 36 0"/></g>
${env(28,60,52,34)}${env(28,104,52,34)}${env(96,82,52,34,`stroke="${G}" stroke-width="1.8"`)}
${[54,54].map((x,i)=>`<circle cx="${x}" cy="${[84,128][i]}" r="4" fill="${G}" opacity=".85"/>`).join("")}<circle cx="122" cy="106" r="4" fill="${G}" opacity=".85"/>
<path d="M148 100 C170 94 186 110 212 120" fill="none" stroke="${G}" stroke-width="1.5" stroke-dasharray="4 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="80" y="160">${t.bids}</text><text x="230" y="190">${t.buyer}</text></g>
<g ${T} font-size="10" fill="${G}" text-anchor="middle"><text x="180" y="78">${t.tie}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i37booth:BI(booth,{alt:"A customs booth at the border; an envelope offered through the window, struck through",cust:"customs",fee:"facilitation fee",load:"truck waiting",no:"refused"},{alt:"Une guérite de douane ; une enveloppe tendue par la fenêtre, barrée",cust:"douane",fee:"« facilitation »",load:"camion en attente",no:"refusé"}),
 i37chart:BI(chart,{alt:"An organization chart: the compliance function has its own line to the board",board:"board",ceo:"top management",buy:"purchasing",prod:"production",comp:"compliance",direct:"direct access"},{alt:"Un organigramme : la fonction conformité a sa propre ligne vers le conseil",board:"conseil",ceo:"direction",buy:"achats",prod:"production",comp:"conformité",direct:"accès direct"}),
 i37gifts:BI(gifts,{alt:"A wrapped gift with a price tag, and an open gifts register",gift:"gift",reg:"gifts register",lim:"value limit"},{alt:"Un cadeau emballé avec une étiquette de prix, et un registre ouvert",gift:"cadeau",reg:"registre des cadeaux",lim:"plafond de valeur"}),
 i37speak:BI(speak,{alt:"An unsigned report and a shield with a padlock",rep:"unsigned report",prot:"reporter protected"},{alt:"Un signalement non signé et un bouclier fermé d’un cadenas",rep:"signalement anonyme",prot:"lanceur protégé"}),
 i37duties:BI(duties,{alt:"Three desks separated by walls: order, approve, pay",o:"order",a:"approve",p:"pay",line:"three different people"},{alt:"Trois bureaux séparés par des cloisons : commander, approuver, payer",o:"commander",a:"approuver",p:"payer",line:"trois personnes différentes"}),
 i37tender:BI(tender,{alt:"Three sealed bids; one is tied by a thread to the buyer’s desk",bids:"sealed bids",buyer:"buyer",tie:"undeclared tie"},{alt:"Trois offres scellées ; l’une est reliée par un fil au bureau de l’acheteur",bids:"offres scellées",buyer:"acheteur",tie:"lien non déclaré"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i37:[
 ["i37m1l1",0,1,{l:"art",art:"i37booth",h:_("A small payment is still a bribe","Un petit paiement reste un pot-de-vin"),p:_("The truck waits, the agent asks for a “facilitation fee” to clear it faster. ISO 37001 treats it as bribery whatever the amount, and Cordova’s policy says no, even if the load is late.","Le camion attend, l’agent demande un « paiement de facilitation » pour aller plus vite. L’ISO 37001 le traite comme de la corruption quel que soit le montant, et la politique de Cordova dit non, même si le chargement est en retard.")}],
 ["i37m1l3",0,2,{l:"art",art:"i37chart",h:_("A line that bypasses the managers","Une ligne qui contourne les managers"),p:_("The compliance function must be able to challenge the plant manager and purchasing. That works only if it does not report to them and can go straight to the board.","La fonction conformité doit pouvoir challenger le directeur d’usine et les achats. Cela ne fonctionne que si elle ne leur rend pas compte et peut s’adresser directement au conseil.")}],
 ["i37m2l1",0,2,{l:"art",art:"i37gifts",h:_("Every gift leaves a trace","Chaque cadeau laisse une trace"),p:_("A value limit, a register, and no gifts during tenders or inspections. The register protects honest staff as much as it deters the others: what is declared cannot be used against them.","Un plafond de valeur, un registre, et aucun cadeau pendant les appels d’offres ou les inspections. Le registre protège les salariés honnêtes autant qu’il dissuade les autres : ce qui est déclaré ne peut pas être retenu contre eux.")}],
 ["i37m2l2",0,1,{l:"art",art:"i37speak",h:_("No name needed, no harm done","Pas de nom exigé, aucun préjudice")
,p:_("A report can arrive unsigned and still be investigated. Whoever reports in good faith is protected from retaliation; if reporters are moved or ignored, the next report never comes.","Un signalement peut arriver sans signature et être instruit. Qui signale de bonne foi est protégé des représailles ; si les lanceurs d’alerte sont mutés ou ignorés, le signalement suivant ne viendra jamais.")}],
 ["i37m2l3",0,1,{l:"art",art:"i37duties",h:_("No one orders, approves and pays","Personne ne commande, approuve et paie"),p:_("The person who orders cannot approve and pay. Above $5,000, two signatures. Bribery usually needs one person to control the whole chain; splitting it makes collusion necessary, and harder.","Celui qui commande ne peut ni approuver ni payer. Au-dessus de 5 000 $, deux signatures. La corruption suppose souvent qu’une seule personne tienne toute la chaîne ; la scinder oblige à la collusion, plus difficile.")}],
 ["i37m2l4",0,2,{l:"hero",kick:_("High-risk business associates checked","Partenaires à haut risque vérifiés"),big:_("39 / 46","39 / 46"),sub:_("Out of 820 business associates, 46 are rated high risk; due diligence is complete for 39. The seven others are the first gap the auditor will ask about.","Sur 820 partenaires, 46 sont classés à haut risque ; la due diligence est terminée pour 39. Les sept autres sont le premier écart sur lequel l’auditeur posera des questions.")}],
 ["i37m3l1c",0,1,{l:"art",art:"i37tender",h:_("Declare the tie before the tender","Déclarez le lien avant l’appel d’offres"),p:_("A conflict of interest is not a fault in itself. Hidden, in a scrap tender, it is: the bids look sealed and fair while one of them is linked to the person evaluating them.","Un conflit d’intérêts n’est pas une faute en soi. Caché, dans un appel d’offres de ferraille, il le devient : les offres paraissent scellées et équitables alors que l’une est liée à celui qui les évalue.")}]
]});
})();
