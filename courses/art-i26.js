/* Engraved illustrations (style B1) for course i26, ISO 26000 and ISO 20400. Same style and placement mechanism as
   courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more. */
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

/* A certificate offered for sale, with no standard behind it */
const fake=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M64 40 h150 v120 h-150 Z" ${H} transform="translate(5 5)"/>
<g ${sw}><path d="M64 40 h150 v120 h-150 Z" ${P}/><path d="M72 48 h134 v104 h-134 Z" stroke-width=".8"/></g>
<g ${thin}><path d="M90 78 H188 M96 92 H182 M104 104 H174"/></g>
<text x="139" y="68" text-anchor="middle" ${TC} font-size="15">ISO 26000</text>
<circle cx="182" cy="132" r="14" fill="none" stroke="${G}" stroke-width="1.4"/><path d="M176 145 l-3 12 M188 145 l3 12" stroke="${G}" stroke-width="1.4"/>
<g fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"><path d="M52 30 L226 170 M226 30 L52 170"/></g>
<g ${sw}><path d="M232 96 l30 -10 l14 24 l-30 10 Z" ${P}/><circle cx="268" cy="96" r="3"/></g>
<text x="254" y="110" text-anchor="middle" ${T} font-size="10" transform="rotate(-18 254 106)">$</text>
<g ${T} font-size="8.5" text-anchor="middle"><text x="139" y="186">${t.a}</text><text x="256" y="138">${t.b}</text></g></svg>`;

/* Sphere of influence: rings around the plant */
const sphere=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1"><circle cx="150" cy="104" r="88" stroke-dasharray="3 4"/><circle cx="150" cy="104" r="62"/></g>
<circle cx="150" cy="104" r="62" ${H} opacity=".3"/>
<circle cx="150" cy="104" r="34" ${P} stroke="currentColor" stroke-width="1.3"/>
<g ${sw}><path d="M132 112 V96 l8 -6 v6 l8 -6 v6 l8 -6 V112 Z"/><rect x="160" y="84" width="5" height="28"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M184 104 H206"/><path d="M201 99 l6 5 l-6 5"/><path d="M150 70 V50"/><path d="M145 55 l5 -6 l5 6"/></g>
${[[214,104],[150,44],[96,72],[100,142],[196,148]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" ${P} stroke="currentColor" stroke-width="1.1"/>`).join("")}
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="128">Cordova</text><text x="234" y="66">${t.sup}</text><text x="150" y="20">${t.far}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="62" y="186">${t.inf}</text></g></svg>`;

/* Meaningful engagement: workers heard off site, not a survey sent to managers */
const engage=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 168 H290" ${sw}/>
<path d="M150 34 V176" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><path d="M24 104 C16 78 34 56 58 60 C70 40 102 44 106 66 C126 66 132 92 116 104 Z" ${P}/><path d="M62 168 C64 140 62 118 66 104 M74 168 C72 140 74 118 72 104"/></g>
<path d="M62 168 C64 140 62 118 66 104 L70 104 C68 120 68 140 68 168 Z" ${H}/>
<g ${sw}><rect x="84" y="132" width="44" height="6" rx="1"/><path d="M90 138 V168 M122 138 V168"/><path d="M28 168 V144 h18 V168 M28 144 V126 M132 168 V144 h-12"/></g>
<g ${sw}><rect x="188" y="76" width="80" height="54" ${P}/><path d="M188 76 l40 30 l40 -30"/></g>
<path d="M188 130 l32 -24 M268 130 l-32 -24" ${thin}/>
<path d="M196 138 h64 v8 h-64 Z" ${H} opacity=".6"/>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M254 52 L270 68 M270 52 L254 68"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="74" y="188">${t.a}</text><text x="228" y="188">${t.b}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="74" y="28">${t.ka}</text><text x="228" y="28">${t.kb}</text></g></svg>`;

/* 820 suppliers sorted into a few that matter */
const funnel=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="currentColor" opacity=".75">${Array.from({length:90},(_,i)=>{const x=30+(i%30)*8+((i/30|0)%2)*4,y=20+(i/30|0)*8;return `<circle cx="${x}" cy="${y}" r="1.8"/>`}).join("")}</g>
<g ${sw}><path d="M24 50 H276 L182 128 V160 H118 V128 Z" ${P}/></g>
<path d="M24 50 H276 L268 57 H32 Z" ${H}/><path d="M182 128 V160 H168 V130 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"><path d="M70 70 H230 M108 96 H192"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="68">${t.all}</text><text x="150" y="92">${t.score}</text></g>
${[136,150,164].map(x=>`<circle cx="${x}" cy="176" r="5" fill="${G}"/>`).join("")}
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="198">${t.top}</text></g></svg>`;

/* Weighted tender: a balance carrying cost, sustainability and quality */
const scale=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 182 H290" ${sw}/>
<g ${sw}><path d="M130 182 h40 l-8 -10 h-24 Z" ${P}/><path d="M150 172 V40"/><circle cx="150" cy="38" r="5" ${P}/><path d="M40 56 H260"/></g>
<path d="M130 182 h40 l-8 -10 h-24 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M60 56 L40 110 M60 56 L80 110 M240 56 L220 110 M240 56 L260 110"/></g>
<g ${sw}><path d="M34 110 H86 Q60 124 34 110 Z" ${P}/><path d="M214 110 H266 Q240 124 214 110 Z" ${P}/></g>
<g ${sw}><path d="M40 110 v-40 h40 v40" ${P}/><path d="M216 110 v-30 h24 v30" ${P}/><path d="M242 110 v-22 h20 v22" ${P}/></g>
<path d="M40 70 h40 v7 h-40 Z M216 80 h24 v6 h-24 Z M242 88 h20 v5 h-20 Z" ${H}/>
<g ${TC} font-size="18" text-anchor="middle"><text x="60" y="102">50</text><text x="228" y="104">30</text><text x="252" y="106">20</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="60" y="142">${t.c}</text><text x="227" y="142">${t.s}</text><text x="252" y="156">${t.q}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="22">${t.top}</text></g></svg>`;

/* Four tools that work together */
const kit=t=>{const X=[45,115,185,255];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/><path d="M14 150 H286 V158 H14 Z" ${H}/>
<g ${sw}><circle cx="45" cy="104" r="26" ${P}/><circle cx="45" cy="104" r="20" stroke-width=".8"/></g>
<path d="M45 86 L51 104 L45 122 L39 104 Z" fill="${G}" opacity=".9"/><path d="M45 86 L39 104 L45 122" ${H}/>
<g ${sw}><ellipse cx="115" cy="118" rx="22" ry="7" ${P}/><path d="M93 118 V108 M137 118 V108"/><ellipse cx="115" cy="108" rx="22" ry="7" ${P}/><path d="M93 108 V98 M137 108 V98"/><ellipse cx="115" cy="98" rx="22" ry="7" ${P}/></g>
<path d="M93 118 V108 a22 7 0 0 0 44 0 V118 a22 7 0 0 1 -44 0 Z" ${H} opacity=".6"/>
<g ${sw}><circle cx="178" cy="110" r="15" ${P}/><circle cx="178" cy="110" r="5"/><circle cx="198" cy="92" r="10" ${P}/><circle cx="198" cy="92" r="3"/></g>
${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(178+15*Math.cos(a)).toFixed(1)} ${(110+15*Math.sin(a)).toFixed(1)} L${(178+20*Math.cos(a)).toFixed(1)} ${(110+20*Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="3"/>`}).join("")}
<g ${sw}><path d="M236 76 h32 l8 8 v44 h-40 Z" ${P}/><path d="M268 76 v8 h8"/></g>
<g ${thin}><path d="M242 94 H268 M242 104 H264 M242 114 H268"/></g>
<g ${T} font-size="8.5" text-anchor="middle">${[t.a,t.b,t.c,t.d].map((l,i)=>`<text x="${X[i]}" y="176">${l}</text>`).join("")}</g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle">${[t.a2,t.b2,t.c2,t.d2].map((l,i)=>`<text x="${X[i]}" y="192">${l}</text>`).join("")}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i26fake:BI(fake,{alt:"An ISO 26000 certificate struck through, a price tag beside it",a:"no such certificate",b:"for sale"},{alt:"Un certificat ISO 26000 barré, une étiquette de prix à côté",a:"ce certificat n’existe pas",b:"à vendre"}),
 i26sphere:BI(sphere,{alt:"Rings around the Cordova plant: suppliers and others it can influence",sup:"suppliers",far:"wider society",inf:"sphere of influence"},{alt:"Des cercles autour de l’usine Cordova : fournisseurs et autres acteurs qu’elle peut influencer",sup:"fournisseurs",far:"société",inf:"sphère d’influence"}),
 i26engage:BI(engage,{alt:"A table under a tree off site, and an email survey struck through",a:"workers, off site",b:"email to managers",ka:"meaningful",kb:"cosmetic"},{alt:"Une table sous un arbre hors du site, et une enquête par courriel barrée",a:"salariés, hors site",b:"courriel aux chefs",ka:"réel",kb:"de façade"}),
 i26funnel:BI(funnel,{alt:"Hundreds of suppliers poured into a funnel, three come out",all:"820 suppliers",score:"risk × spend",top:"where to act first"},{alt:"Des centaines de fournisseurs versés dans un entonnoir, trois en sortent",all:"820 fournisseurs",score:"risque × achats",top:"où agir d’abord"}),
 i26scale:BI(scale,{alt:"A balance with weights 50, 30 and 20",c:"cost",s:"sustainability",q:"quality",top:"weights set before bids"},{alt:"Une balance avec des poids de 50, 30 et 20",c:"coût",s:"durabilité",q:"qualité",top:"poids fixés avant les offres"}),
 i26kit:BI(kit,{alt:"A compass, coins, gears and a report standing side by side",a:"ISO 26000",b:"ISO 20400",c:"systems",d:"GRI, ESRS",a2:"find",b2:"buy",c2:"manage",d2:"report"},{alt:"Une boussole, des pièces, des engrenages et un rapport côte à côte",a:"ISO 26000",b:"ISO 20400",c:"systèmes",d:"GRI, ESRS",a2:"trouver",b2:"acheter",c2:"piloter",d2:"rendre compte"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i26:[
 ["i26m1l1",0,1,{l:"art",art:"i26fake",h:_("A certificate that cannot exist","Un certificat qui ne peut pas exister"),p:_("ISO 26000 is guidance, so no one can be certified to it. A consultant selling an “ISO 26000 certificate” is selling paper: the honest wording is that Cordova used ISO 26000 as a guide.","L’ISO 26000 est un guide : personne ne peut être certifié. Un consultant qui vend un « certificat ISO 26000 » vend du papier ; la formule honnête, c’est que Cordova s’est appuyée sur l’ISO 26000.")}],
 ["i26m1l2",0,1,{l:"art",art:"i26sphere",h:_("Responsibility reaches past the fence","La responsabilité va au-delà de la clôture"),p:_("Cordova answers for its own impacts, and it can also change what its suppliers and agencies do. The further out, the less control, but the influence is still real.","Cordova répond de ses propres impacts, et elle peut aussi changer ce que font ses fournisseurs et ses agences. Plus on s’éloigne, moins on contrôle, mais l’influence reste réelle.")}],
 ["i26m1l4",0,1,{l:"art",art:"i26engage",h:_("Hear the people who are affected","Entendre ceux qui sont touchés"),p:_("Agency workers interviewed off site, in Spanish, by an independent organization told Cordova what a survey sent to the agency’s managers never would. What was heard changed the contract.","Interrogés hors du site, en espagnol, par un organisme indépendant, les intérimaires ont dit à Cordova ce qu’aucune enquête envoyée aux chefs d’agence n’aurait révélé. Ce qui a été entendu a changé le contrat.")}],
 ["i26m2l1",0,2,{l:"art",art:"i26funnel",h:_("820 suppliers, a few priorities","820 fournisseurs, quelques priorités"),p:_("Cordova cannot audit everyone. Scoring each spend category for social and environmental risk puts staffing agencies, steel and paints at the top, and office supplies at the bottom.","Cordova ne peut pas tout auditer. Coter chaque catégorie d’achat selon son risque social et environnemental place les agences d’intérim, l’acier et les peintures en tête, les fournitures de bureau en bas.")}],
 ["i26m2l2",0,2,{l:"hero",kick:_("Total cost per kg of paint, five years","Coût total par kg de peinture, cinq ans"),big:_("5.20 vs 5.15","5,20 / 5,15"),sub:_("The solvent paint is cheaper to buy, 4.10 against 4.80, until hazardous waste, permits and ventilation are added. On total cost the powder coating wins.","La peinture au solvant coûte moins cher à l’achat, 4,10 contre 4,80, jusqu’à ce qu’on ajoute déchets dangereux, permis et ventilation. En coût total, la peinture poudre l’emporte.")}],
 ["i26m2l4",0,1,{l:"art",art:"i26scale",h:_("Fix the weights before the bids arrive","Fixez les poids avant les offres"),p:_("Cost 50 %, sustainability 30 %, quality and service 20 %, announced in the tender. Set afterwards, the weights could be bent to favour a bidder; set before, they protect the buyer and the supplier.","Coût 50 %, durabilité 30 %, qualité et service 20 %, annoncés dans l’appel d’offres. Fixés après, ils pourraient être ajustés pour favoriser un candidat ; fixés avant, ils protègent l’acheteur comme le fournisseur.")}],
 ["i26m3l1",0,1,{l:"hero",kick:_("Recruitment fees repaid","Frais de recrutement remboursés"),big:_("90 × 3,500","90 × 3 500"),sub:_("Ninety night-shift workers had each paid about 3,500 pesos to be hired: some 315,000 pesos in all. The agency repays them, and the contract now bans the fees.","Quatre-vingt-dix travailleurs de nuit avaient payé chacun environ 3 500 pesos pour être embauchés, soit quelque 315 000 pesos. L’agence les rembourse, et le contrat interdit désormais ces frais.")}],
 ["i26m3l2",0,1,{l:"art",art:"i26kit",h:_("Four tools, four jobs","Quatre outils, quatre usages"),p:_("ISO 26000 finds what matters, ISO 20400 carries it into buying, certifiable systems such as ISO 14001 and 45001 manage it, and GRI or ESRS report it. None replaces the others.","L’ISO 26000 trouve ce qui compte, l’ISO 20400 le porte dans les achats, des systèmes certifiables comme l’ISO 14001 et 45001 le pilotent, et la GRI ou les ESRS en rendent compte. Aucun ne remplace les autres.")}]
]});
})();
