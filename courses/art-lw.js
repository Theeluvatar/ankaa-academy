/* Engraved illustrations (style B1) for course lw, Lean Six Sigma White Belt. Same style and placement mechanism as
   courses/art-i9.js. Case company: Harbourline Distribution. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const PT='font-family="Manrope,sans-serif" font-weight="700" fill="#FBF6EE"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Waste and variation: a wandering path, a scattered target */
const two_=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V172" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><rect x="22" y="112" width="18" height="18" ${P}/><rect x="112" y="40" width="18" height="18" ${P}/></g>
<path d="M40 121 C66 150 96 146 92 120 C88 96 56 100 62 78 C68 58 98 74 112 52" fill="none" stroke="${G}" stroke-width="2"/>
<path d="M40 121 L112 49" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<g ${sw}><circle cx="222" cy="94" r="44" ${P}/><circle cx="222" cy="94" r="29"/><circle cx="222" cy="94" r="14"/></g>
${[[196,70],[248,82],[214,128],[238,60],[188,104],[256,116],[226,98]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${G}"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle">${two(76,180,t.l1,t.l2)}${two(222,166,t.s1,t.s2)}</g></svg>`;

/* One order, five opportunities */
const dpmo=t=>{const L=[[t.a,40,46],[t.b,40,90],[t.c,40,134],[t.d,260,62],[t.e,260,118]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M110 70 l40 -18 l40 18 v62 l-40 18 l-40 -18 Z" ${P}/><path d="M110 70 l40 18 l40 -18 M150 88 v62"/></g>
<path d="M150 88 l40 -18 v62 l-40 18 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".9">${L.map(([,x,y])=>`<path d="M${x<150?x+34:x-34} ${y} L${x<150?118:182} ${Math.min(Math.max(y,80),138)}"/>`).join("")}</g>
${L.map(([l,x,y],i)=>`<text x="${x}" y="${y+4}" text-anchor="middle" ${T} font-size="10" ${i==2?`fill="${G}"`:""}>${l}</text>`).join("")}
<text x="150" y="184" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* Process cycle efficiency: 12 minutes in 26 hours */
const pce=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="90" width="252" height="26" ${P}/></g>
<path d="M270 90 h6 v26 h-6 Z" ${H}/>
<rect x="132" y="90" width="2.6" height="26" fill="${G}"/>
<path d="M133 86 V62" stroke="${G}" stroke-width="1.2"/>
<path d="M24 128 v6 H276 v-6" fill="none" stroke="currentColor" stroke-width="1.1"/>
<g ${T} font-size="10" text-anchor="middle"><text x="133" y="54" fill="${G}">${t.va}</text><text x="150" y="152">${t.lt}</text></g>
<text x="150" y="184" text-anchor="middle" ${TC} font-size="18">${t.r}</text></svg>`;

/* The hidden factory: a rework corner that is on no map */
const hidden=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.1"><rect x="18" y="30" width="34" height="18" rx="9"/><rect x="72" y="30" width="40" height="18"/><rect x="132" y="30" width="40" height="18"/><rect x="192" y="30" width="40" height="18"/><rect x="250" y="30" width="34" height="18" rx="9"/><path d="M52 39 h20 M112 39 h20 M172 39 h20 M232 39 h18"/></g>
<path d="M14 166 H286" ${sw}/>
<g ${sw}><path d="M60 166 V96 M140 166 V96 M60 120 H140 M60 144 H140"/><rect x="66" y="104" width="22" height="16" ${P}/><rect x="96" y="128" width="22" height="16" ${P}/></g>
<g ${sw}><rect x="170" y="126" width="80" height="8" ${P}/><path d="M178 134 V166 M242 134 V166"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><circle cx="190" cy="94" r="7"/><path d="M190 101 V122 M190 108 l-10 14 M190 108 l10 18"/><circle cx="230" cy="94" r="7"/><path d="M230 101 V122 M230 108 l-10 18 M230 108 l10 14"/></g>
<rect x="198" y="118" width="22" height="8" fill="${G}"/>
<path d="M150 60 V84" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="74" fill="currentColor"></text><text x="100" y="184">${t.aisle}</text><text x="210" y="184" fill="${G}">${t.rw}</text><text x="150" y="20">${t.map}</text></g>
<text x="162" y="80" ${T} font-size="10">${t.nomap}</text></svg>`;

/* CTQ tree: from a need in the customer's words to a measurable requirement */
const ctq=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M86 100 H104 M104 64 V136 M104 64 H128 M104 136 H128 M216 64 H234"/></g>
<g ${sw}><rect x="14" y="80" width="72" height="40" rx="20" ${P}/><rect x="128" y="46" width="88" height="36" ${P}/><rect x="128" y="118" width="88" height="36" ${P}/></g>
<rect x="234" y="36" width="56" height="56" fill="${G}" stroke="${G}"/>
<g ${T} font-size="10" text-anchor="middle">${two(50,98,t.n1,t.n2)}${two(172,62,t.d1,t.d2)}${two(172,134,t.e1,t.e2)}</g>
<g ${PT} font-size="10" text-anchor="middle">${two(262,58,t.c1,t.c2)}<text x="262" y="84">${t.c3}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="50" y="186">${t.h1}</text><text x="172" y="186">${t.h2}</text><text x="262" y="186" fill="${G}">CTQ</text></g></svg>`;

/* Takt: the beat demand sets, and the step that cannot keep it */
const takt=t=>{const C=[44,52,78,48,40];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 160 H276" ${sw}/>
${C.map((v,i)=>{const x=40+i*48;return `<g ${sw}><rect x="${x}" y="${160-v*1.4}" width="30" height="${v*1.4}" ${i==2?`fill="${G}" fill-opacity=".85"`:P}/></g>`;}).join("")}
<path d="M24 ${160-60*1.4} H276" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 3"/>
<g ${sw}>${[[118,150],[108,150],[113,141]].map(([x,y])=>`<rect x="${x}" y="${y}" width="9" height="9" ${P}/>`).join("")}</g>
<g ${T} font-size="10"><text x="28" y="${160-60*1.4-6}">${t.takt}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="151" y="178" fill="${G}">${t.slow}</text><text x="114" y="132"></text></g>
${two(100,190,"","")}</svg>`;};

/* DMAIC: five stones, and the jump that skips two of them */
const dmaic=t=>{const L=["D","M","A","I","C"];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 4"/>
<g ${sw}>${L.map((l,i)=>`<ellipse cx="${40+i*55}" cy="140" rx="22" ry="12" ${P}/>`).join("")}</g>
<g ${TC} font-size="20" text-anchor="middle">${L.map((l,i)=>`<text x="${40+i*55}" y="146">${l}</text>`).join("")}</g>
<path d="M44 124 C80 50 170 50 200 120" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M193 112 l8 9 l2 -12" fill="none" stroke="${G}" stroke-width="1.6"/>
<path d="M112 60 l16 16 M128 60 l-16 16" stroke="currentColor" stroke-width="2.4"/>
<g ${T} font-size="10" text-anchor="middle"><text x="120" y="48">${t.skip}</text><text x="150" y="180">${t.path}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 lwtwo:BI(two_,{alt:"Left, a gold path wandering between two points instead of the dashed straight line: waste. Right, gold shots scattered across a target: variation",l1:"Lean:",l2:"waste",s1:"Six Sigma:",s2:"variation"},{alt:"À gauche, un chemin doré qui serpente entre deux points au lieu de la ligne droite : le gaspillage. À droite, des impacts dorés dispersés sur une cible : la variation",l1:"Lean :",l2:"gaspillage",s1:"Six Sigma :",s2:"variation"}),
 lwdpmo:BI(dpmo,{alt:"One parcel with five opportunities for a defect: item, quantity, address, label and packaging",a:"item",b:"quantity",c:"address",d:"label",e:"packing",cap:"one order, five opportunities"},{alt:"Un colis avec cinq occasions de défaut : article, quantité, adresse, étiquette et emballage",a:"article",b:"quantité",c:"adresse",d:"étiquette",e:"emballage",cap:"une commande, cinq opportunités"}),
 lwpce:BI(pce,{alt:"A long bar for 26 hours of lead time, with a gold sliver for the 12 minutes of value-added work: under 1 percent",va:"12 minutes of value",lt:"26 hours of lead time",r:"under 1 %"},{alt:"Une longue barre pour 26 heures de délai, avec un trait doré pour les 12 minutes de travail à valeur ajoutée : moins de 1 %",va:"12 minutes de valeur",lt:"26 heures de délai",r:"moins de 1 %"}),
 lwhidden:BI(hidden,{alt:"The process map runs across the top; below, in aisle 14, two people in gold correct wrong picks at a table that appears on no map",aisle:"aisle 14",rw:"rework, full time",map:"the official process map",nomap:"not on the map"},{alt:"La carte du processus court en haut ; en dessous, allée 14, deux personnes en or corrigent les erreurs de préparation à une table qui ne figure sur aucune carte",aisle:"allée 14",rw:"retouche, plein temps",map:"la carte officielle du processus",nomap:"absent de la carte"}),
 lwctq:BI(ctq,{alt:"A CTQ tree: the need, orders on time, splits into two drivers, same-day dispatch and complete delivery, and ends in a gold measurable requirement: received by 16:00, on that evening’s truck",n1:"orders",n2:"on time",d1:"dispatched",d2:"same day",e1:"delivered",e2:"complete",c1:"by 16:00,",c2:"evening",c3:"truck",h1:"need",h2:"drivers"},{alt:"Un arbre CTQ : le besoin, des commandes à l’heure, se divise en deux moteurs, expédition le jour même et livraison complète, et aboutit à une exigence mesurable dorée : reçue avant 16 h, dans le camion du soir",n1:"commandes",n2:"à l’heure",d1:"expédiées",d2:"le jour même",e1:"livrées",e2:"complètes",c1:"avant 16 h,",c2:"camion",c3:"du soir",h1:"besoin",h2:"moteurs"}),
 lwtakt:BI(takt,{alt:"Five process steps as columns against a dashed takt line; the gold step is taller than takt and work piles up in front of it",takt:"takt",slow:"slower than takt"},{alt:"Cinq étapes en colonnes face à une ligne de takt en pointillés ; l’étape dorée dépasse le takt et le travail s’entasse devant elle",takt:"takt",slow:"plus lente que le takt"}),
 lwdmaic:BI(dmaic,{alt:"Five stepping stones D, M, A, I, C; a dashed gold leap from Define straight to Improve is crossed out",skip:"straight to a solution",path:"one phase at a time"},{alt:"Cinq pierres D, M, A, I, C ; un saut doré en pointillés de Définir directement à Innover est barré",skip:"directement à la solution",path:"une phase après l’autre"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{lw:[
 ["lwm1l1",0,1,{l:"art",art:"lwtwo",h:_("Two different problems","Deux problèmes différents"),p:_("Waste is work that wanders: waiting, moving, piling up. Variation is results that scatter from one time to the next. Lean targets the first, Six Sigma the second.","Le gaspillage, c’est du travail qui serpente : attendre, déplacer, empiler. La variation, ce sont des résultats qui s’éparpillent d’une fois à l’autre. Le Lean vise le premier, le Six Sigma la seconde.")}],
 ["lwm1l2",0,2,{l:"art",art:"lwdpmo",h:_("Count the chances to fail","Compter les occasions d’échouer"),p:_("One Harbourline order can go wrong in five places. DPMO divides the defects by units × opportunities, then scales to a million, so simple and complex work can be compared.","Une commande Harbourline peut échouer à cinq endroits. Le DPMO divise les défauts par unités × opportunités, puis ramène au million, pour comparer un travail simple et un travail complexe.")}],
 ["lwm2l2",0,2,{l:"art",art:"lwpce",h:_("A sliver of value","Un mince filet de valeur"),p:_("At Harbourline, an order spends 26 hours in the process and receives 12 minutes of work the customer would pay for. The rest is waiting, moving and checking.","Chez Harbourline, une commande passe 26 heures dans le processus et reçoit 12 minutes de travail que le client paierait. Le reste, c’est de l’attente, du déplacement et des contrôles.")}],
 ["lwm2l3",0,3,{l:"art",art:"lwhidden",h:_("The factory nobody planned","L’usine que personne n’a prévue"),p:_("Two people correct wrong picks full time before the trucks leave. The team grew over the years and appears on no process map: every defect is paid for twice.","Deux personnes corrigent à plein temps les erreurs de préparation avant le départ des camions. L’équipe a grandi au fil des ans et ne figure sur aucune carte : chaque défaut est payé deux fois.")}],
 ["lwm3l1",0,1,{l:"art",art:"lwctq",h:_("From a wish to a number","D’un souhait à un chiffre"),p:_("“I want my orders on time” becomes two drivers, then one measurable requirement: orders received by 16:00 leave on that evening’s truck, for at least 98 % of them every day.","« Je veux mes commandes à l’heure » devient deux moteurs, puis une exigence mesurable : les commandes reçues avant 16 h partent par le camion du soir, pour au moins 98 % d’entre elles chaque jour.")}],
 ["lwm3l3",0,1,{l:"art",art:"lwtakt",h:_("The step that misses the beat","L’étape qui rate la mesure"),p:_("Takt is the pace demand sets. Any step slower than takt cannot keep up: work piles up in front of it, and every step after it waits.","Le takt est le rythme imposé par la demande. Une étape plus lente que le takt ne suit pas : le travail s’entasse devant elle, et toutes les étapes suivantes attendent.")}],
 ["lwm4l1",0,1,{l:"art",art:"lwdmaic",h:_("No leap to the answer","Pas de saut vers la réponse"),p:_("“We need a new conveyor” jumps from Define to Improve. If the real cause is late wave release, the conveyor fixes nothing and costs a fortune.","« Il nous faut un nouveau convoyeur » saute de Définir à Innover. Si la vraie cause est un lancement de vagues tardif, le convoyeur ne règle rien et coûte une fortune.")}]
]});
})();
