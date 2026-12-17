/* Engraved illustrations (style B1) for course i28, ISO 28000 supply chain security. Same style and placement mechanism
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
/* trailer seen from the side */
const trailer=(x,y,w,h)=>`<g ${sw}><rect x="${x}" y="${y}" width="${w}" height="${h}" ${P}/><path d="M${x} ${y+h} h${w}"/><circle cx="${x+w-34}" cy="${y+h+9}" r="9" ${P}/><circle cx="${x+w-14}" cy="${y+h+9}" r="9" ${P}/></g><g ${thin} opacity=".6">${Array.from({length:Math.floor(w/14)},(_,i)=>`<path d="M${x+7+i*14} ${y+4} V${y+h-4}"/>`).join("")}</g>`;

/* Safety and security: an accident versus an intent */
const twoharms=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 166 H290" ${sw}/>
<path d="M150 30 V178" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><path d="M40 166 V112 H116 V166"/><rect x="52" y="74" width="52" height="38" ${P}/><circle cx="78" cy="93" r="12"/></g>
<path d="M40 112 H116 V120 H40 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1">${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<path d="M78 93 L${(78+12*Math.cos(a)).toFixed(1)} ${(93+12*Math.sin(a)).toFixed(1)}"/>`}).join("")}</g>
<g ${sw}><path d="M78 38 L94 64 H62 Z" ${P}/></g><path d="M78 47 V56" stroke="${G}" stroke-width="2" stroke-linecap="round"/><circle cx="78" cy="60" r="1.3" fill="${G}"/>
<g ${sw}><path d="M196 166 V96 H266 V166"/><path d="M196 96 H266 V104 H196 Z"/><rect x="214" y="118" width="20" height="16" rx="2" ${P}/><path d="M218 118 v-6 a6 6 0 0 1 12 0 v6"/></g>
<path d="M196 96 H266 V104 H196 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M176 70 L224 120"/><path d="M176 70 q-6 -8 2 -12"/></g>
<g fill="none" stroke="${G}" stroke-width="1.2"><path d="M228 112 l10 -6 M230 120 l12 0 M228 128 l10 6"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="78" y="186">${t.a}</text><text x="231" y="186">${t.b}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="78" y="200">${t.a2}</text><text x="231" y="200">${t.b2}</text></g></svg>`;

/* The chain from the mill to the border */
const route=t=>{const S=[[40,t.mill],[112,t.plant],[194,t.road],[262,t.border]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M12 120 C60 100 90 140 140 118 S230 96 288 116" fill="none" stroke="currentColor" stroke-width="5" opacity=".18"/>
<path d="M12 120 C60 100 90 140 140 118 S230 96 288 116" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="6 4"/>
<g ${sw}><path d="M24 108 V78 h12 v-18 h8 v18 h12 V108" ${P}/><path d="M98 112 V90 l10 -8 v8 l10 -8 v8 l10 -8 V112" ${P}/></g>
<path d="M24 78 h32 v6 h-32 Z M98 90 l10 -8 v8 l10 -8 v8 l10 -8 v8 Z" ${H}/>
${trailer(172,70,44,20)}
<g ${sw}><path d="M248 100 V64 h28 V100"/><path d="M244 64 h36 l-4 -8 h-28 Z" ${P}/><path d="M254 100 V80 h16 V100"/></g>
<path d="M244 64 h36 l-4 -8 h-28 Z" ${H}/>
<g ${T} font-size="8.5" text-anchor="middle">${S.map(([x,l])=>`<text x="${x}" y="152">${l}</text>`).join("")}</g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="186">${t.line}</text></g></svg>`;};

/* The roof panel drilled and riveted back */
const roof=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 176 H290" ${sw}/>
${trailer(30,78,236,74)}
<path d="M30 78 h236 v8 h-236 Z" ${H}/>
<g ${sw}><rect x="116" y="70" width="64" height="16" ${P}/></g>
<g fill="${G}">${[122,132,142,152,162,172].map(x=>`<circle cx="${x}" cy="74" r="1.6"/><circle cx="${x}" cy="82" r="1.6"/>`).join("")}</g>
<g ${sw}><rect x="128" y="88" width="40" height="18" rx="1" stroke="${G}"/></g>
<path d="M128 88 h40 v18 h-40 Z" ${H} opacity=".6"/>
<g ${sw}><path d="M266 92 v44 M262 102 h8 M262 126 h8"/></g>
<circle cx="270" cy="114" r="4" fill="${G}"/>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M148 40 V64"/><path d="M143 58 l5 7 l5 -7"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="148" y="32">${t.roof}</text><text x="270" y="72">${t.seal}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="148" y="198">${t.line}</text></g></svg>`;

/* VVTT: the seal checked four ways */
const seal=t=>{const L=[[56,t.v1],[122,t.v2],[188,t.v3],[254,t.v4]];return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="36" y="20" width="96" height="120" ${P}/><rect x="168" y="20" width="96" height="120" ${P}/></g>
<path d="M132 20 h36 v120 h-36 Z" fill="none" stroke="currentColor" stroke-width=".6"/>
<g ${thin} opacity=".6">${[48,62,76,90,104,118,180,194,208,222,236,250].map(x=>`<path d="M${x} 24 V136"/>`).join("")}</g>
<g ${sw}><path d="M120 40 V120 M180 40 V120"/><rect x="112" y="72" width="16" height="10" rx="2" ${P}/><rect x="172" y="72" width="16" height="10" rx="2" ${P}/><path d="M128 77 H172"/></g>
<g stroke="${G}" stroke-width="1.6" fill="none"><path d="M140 70 V96"/><rect x="134" y="96" width="12" height="18" rx="2" fill="${G}" opacity=".9"/></g>
<text x="150" y="128" text-anchor="middle" ${T} font-size="8.5">${t.num}</text>
<g fill="none" stroke="${G}" stroke-width="1" opacity=".8"><path d="M118 108 q-10 10 -4 22 M182 108 q10 10 4 22"/></g>
<g ${TC} font-size="15" text-anchor="middle">${L.map(([x],i)=>`<text x="${x}" y="168">${i+1}</text>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle">${L.map(([x,l])=>`<text x="${x}" y="186">${l}</text>`).join("")}</g></svg>`;};

/* Information: when, what, where, kept to those who need it */
const info=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 40 h96 l12 12 v112 h-108 Z" ${P}/><path d="M136 40 v12 h12"/></g>
<path d="M40 40 h96 l12 12 v112 h-108 Z" ${H} opacity=".25"/>
<g ${T} font-size="8.5"><text x="52" y="72">${t.when}</text><text x="52" y="104">${t.what}</text><text x="52" y="136">${t.where}</text></g>
<g ${thin}><path d="M90 70 H138 M90 102 H138 M90 134 H138"/></g>
<g ${sw}><rect x="196" y="86" width="56" height="44" rx="4" ${P}/><path d="M206 86 v-14 a18 18 0 0 1 36 0 v14"/><circle cx="224" cy="104" r="5"/><path d="M224 109 v10"/></g>
<path d="M196 112 h56 v18 h-56 Z" ${H} opacity=".5"/>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M158 106 H186"/><path d="M180 101 l7 5 l-7 5"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="224" y="150">${t.need}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="94" y="186">${t.sched}</text></g></svg>`;

/* 2 a.m.: the truck leaves the geofence */
const fence=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="14" y="16" width="200" height="170" rx="3" ${P} stroke="currentColor" stroke-width="1.2"/>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".5"><path d="M14 60 C60 50 120 70 214 56 M14 128 C70 140 130 116 214 132 M70 16 C66 70 80 130 72 186 M160 16 C150 80 170 120 158 186"/></g>
<path d="M30 170 C70 140 90 110 120 98 S180 70 200 36" fill="none" stroke="currentColor" stroke-width="3" opacity=".25"/>
<path d="M30 170 C70 140 90 110 120 98 S180 70 200 36" fill="none" stroke="currentColor" stroke-width="1.1"/>
<path d="M20 186 C60 150 84 104 118 86 S176 52 196 16 L214 30 C190 72 150 100 128 112 S78 156 44 186 Z" fill="${G}" opacity=".08"/>
<path d="M20 186 C60 150 84 104 118 86 S176 52 196 16 M44 186 C78 156 106 124 128 112 S190 72 214 30" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="5 3"/>
<g ${sw}><rect x="150" y="128" width="24" height="12" ${P}/><path d="M174 132 h8 l4 5 v3 h-12"/></g>
<circle cx="162" cy="134" r="18" fill="none" stroke="${G}" stroke-width="1.6"/>
<g ${sw}><circle cx="254" cy="74" r="28" ${P}/><circle cx="254" cy="74" r="2"/><path d="M254 74 V54 M254 74 L264 68"/></g>
<g ${thin}>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${(254+23*Math.cos(a)).toFixed(1)} ${(74+23*Math.sin(a)).toFixed(1)} L${(254+27*Math.cos(a)).toFixed(1)} ${(74+27*Math.sin(a)).toFixed(1)}"/>`}).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="254" y="122">2 a.m.</text><text x="184" y="164">${t.off}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="96" y="204">${t.fence}</text></g></svg>`;

/* Night audit: one loader, the camera monitor dark */
const night=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.2"><path d="M262 22 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24 Z"/></g>
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M20 170 V62 H180 V170"/><rect x="40" y="82" width="120" height="88" ${P}/></g>
<path d="M20 62 H180 V72 H20 Z" ${H}/>
<g ${thin} opacity=".7">${[52,64,76,88,100,112,124,136,148].map(y=>`<path d="M40 ${y} H160"/>`).join("")}</g>
<g ${sw}><path d="M60 170 V136 a10 10 0 0 1 20 0 V170"/><circle cx="70" cy="114" r="8"/></g>
<g ${sw}><path d="M98 170 V140 h44 V170" stroke-dasharray="4 3"/></g>
<g ${sw}><rect x="208" y="96" width="64" height="44" rx="3"/><path d="M232 140 v12 h16 v-12 M224 152 h32"/></g>
<rect x="214" y="102" width="52" height="32" ${H}/>
<path d="M28 44 l20 -8 l4 8 l-20 8 Z" ${sw}/>
<g fill="none" stroke="${G}" stroke-width="1.6"><path d="M216 104 L264 132 M264 104 L216 132"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="62" y="188">${t.one}</text><text x="128" y="188">${t.two}</text><text x="240" y="188">${t.cam}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i28twoharms:BI(twoharms,{alt:"A machine with a warning sign, and a padlock being forced with a crowbar",a:"safety",b:"security",a2:"unintended harm",b2:"intended harm"},{alt:"Une machine avec un panneau de danger, et un cadenas forcé au pied-de-biche",a:"sûreté au travail",b:"sécurité",a2:"dommage accidentel",b2:"dommage voulu"}),
 i28route:BI(route,{alt:"A road from the steel mill through the plant and the highway to the border post",mill:"steel mill",plant:"plant",road:"highway",border:"Laredo",line:"every link is in scope"},{alt:"Une route de l’aciérie à la frontière, en passant par l’usine et l’autoroute",mill:"aciérie",plant:"usine",road:"autoroute",border:"Laredo",line:"chaque maillon compte"}),
 i28roof:BI(roof,{alt:"A trailer whose roof panel was drilled and riveted back over a hidden package",roof:"drilled roof panel",seal:"seal intact",line:"inspect before loading"},{alt:"Une remorque dont le panneau de toit a été percé puis riveté sur un colis caché",roof:"toit percé",seal:"scellé intact",line:"inspecter avant chargement"}),
 i28seal:BI(seal,{alt:"Trailer doors locked with a numbered bolt seal, checked in four steps",num:"no. 448 217",v1:"view",v2:"verify",v3:"tug",v4:"twist, turn"},{alt:"Des portes de remorque fermées par un scellé numéroté, contrôlé en quatre gestes",num:"n° 448 217",v1:"regarder",v2:"vérifier",v3:"tirer",v4:"tourner"}),
 i28info:BI(info,{alt:"A shipment schedule locked away, shared only with those who need it",when:"when",what:"what",where:"where",need:"need to know",sched:"shipment schedule"},{alt:"Un planning d’expédition sous clé, partagé seulement avec qui en a besoin",when:"quand",what:"quoi",where:"où",need:"besoin d’en connaître",sched:"planning d’expédition"}),
 i28fence:BI(fence,{alt:"A map with a route corridor; at 2 a.m. the truck is outside it",off:"off route",fence:"geofence corridor"},{alt:"Une carte avec un couloir d’itinéraire ; à 2 h le camion en est sorti",off:"hors itinéraire",fence:"couloir géorepéré"}),
 i28night:BI(night,{alt:"A loading dock at night: one loader alone, the camera monitor switched off",one:"one loader",two:"no second",cam:"monitor off"},{alt:"Un quai la nuit : un seul chargeur, l’écran des caméras éteint",one:"un chargeur",two:"pas de second",cam:"écran éteint"})
});
/* French 2 a.m. */
window.ACAD_ART.i28fence.fr=window.ACAD_ART.i28fence.fr.replace(">2 a.m.<",">2 h<");

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i28:[
 ["i28m1l1",0,1,{l:"art",art:"i28twoharms",h:_("An accident, or someone meant it","Un accident, ou quelqu’un l’a voulu"),p:_("Safety deals with harm nobody intended: a machine, heat, a chemical. Security deals with people who mean harm: theft, smuggling, sabotage. ISO 28000 is about the second.","La sûreté au travail traite des dommages que personne n’a voulus : une machine, la chaleur, un produit. La sécurité traite des personnes qui veulent nuire : vol, contrebande, sabotage. L’ISO 28000 porte sur la seconde.")}],
 ["i28m1l3",0,1,{l:"art",art:"i28route",h:_("From the mill to the border","De l’aciérie à la frontière"),p:_("Cordova’s carriers are independent firms, yet the road to Laredo is in scope: Cordova cannot run the trucks, but it can set requirements for those who do.","Les transporteurs de Cordova sont des entreprises indépendantes, mais la route vers Laredo entre dans le périmètre : Cordova ne conduit pas les camions, elle peut fixer des exigences à ceux qui le font.")}],
 ["i28m2l1",0,2,{l:"art",art:"i28roof",h:_("The seal was intact, the roof was not","Le scellé était intact, le toit non")
,p:_("The seal number matched the papers. The roof panel had been drilled and riveted back. A seal proves only that the doors stayed shut: the trailer itself must be inspected before loading, roof included.","Le numéro du scellé correspondait aux documents. Le panneau de toit avait été percé puis riveté. Un scellé prouve seulement que les portes sont restées fermées : la remorque doit être inspectée avant chargement, toit compris.")}],
 ["i28m2l3",0,1,{l:"art",art:"i28seal",h:_("Four gestures at every seal","Quatre gestes à chaque scellé"),p:_("View the seal for damage, verify the number against the documents, tug it, then twist and turn it to find a seal cut and glued back. Done by a second person, not the one who applied it.","Regarder le scellé, vérifier le numéro sur les documents, tirer dessus, puis le tourner pour déceler un scellé coupé et recollé. Par une deuxième personne, pas celle qui l’a posé.")}],
 ["i28m2l5",0,1,{l:"art",art:"i28info",h:_("The thieves knew the time and the stop","Les voleurs connaissaient l’heure et l’arrêt"),p:_("Pickup times, loads and live positions are what criminals look for. Shared with a 40-person mailing list, the schedule is no longer a secret; shared only with planners and security, it can be traced if it leaks.","Heures d’enlèvement, chargements et positions en direct : c’est ce que cherchent les criminels. Envoyé à une liste de 40 personnes, le planning n’est plus un secret ; limité aux planificateurs et à la sûreté, une fuite peut être retracée.")}],
 ["i28m3l1",0,1,{l:"art",art:"i28fence",h:_("The alarm comes from the map","L’alerte vient de la carte"),p:_("At 2 a.m. the truck leaves its corridor near a known theft zone. People come first: call the driver, never ask anyone to resist, then alert the carrier and the authorities.","À 2 h du matin, le camion sort de son couloir près d’une zone de vols connue. Les personnes d’abord : appeler le chauffeur, ne jamais demander de résister, puis alerter le transporteur et les autorités.")}],
 ["i28m3l1b",0,2,{l:"hero",kick:_("Last exercise: customer informed after","Dernier exercice : client informé après"),big:_("55 min","55 min"),sub:_("Against a 30-minute target. The control room saw the alert in 6 minutes and called the carrier and authorities in 19; the night control room did not have the customer’s emergency number.","Pour un objectif de 30 minutes. La salle de contrôle a vu l’alerte en 6 minutes et prévenu transporteur et autorités en 19 ; la salle de contrôle de nuit n’avait pas le numéro d’urgence du client.")}],
 ["i28m3l2",0,1,{l:"art",art:"i28night",h:_("What the auditor sees at night","Ce que l’auditrice voit la nuit"),p:_("The procedure says two people verify every seal. At night one loader worked alone and the camera monitor was off. The written system and the night shift had drifted apart.","La procédure prévoit deux personnes pour chaque scellé. La nuit, un chargeur travaillait seul et l’écran des caméras était éteint. Le système écrit et l’équipe de nuit s’étaient éloignés.")}]
]});
})();
