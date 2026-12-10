/* Engraved illustrations (style B1) and key-figure screens (style A3) for course g2, human rights reporting with the GRI Standards. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* A brand that owns no factory */
const label=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M120 20 l34 26 l-34 26 l-34 -26 Z" ${H}/><circle cx="120" cy="46" r="6"/><path d="M120 52 V74"/></g>
<path d="M120 74 C120 110 96 110 96 138 M120 74 C120 110 150 110 150 138 M120 74 C120 116 210 116 210 138" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="4 3"/>
<g ${sw}><rect x="66" y="138" width="60" height="34"/><path d="M66 138 l8 -8 h60 l-8 8"/><rect x="120" y="138" width="60" height="34"/><path d="M120 138 l8 -8 h60 l-8 8"/><rect x="180" y="138" width="60" height="34"/><path d="M180 138 l8 -8 h60 l-8 8"/></g>
<g ${T} font-size="8" text-anchor="middle"><text x="96" y="160">1</text><text x="150" y="160">2</text><text x="210" y="160">3</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.brand}</text></g></svg>`;

/* Policy, due diligence, remedy */
const cycle=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="100" r="60" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="4 4"/>
${[[150,40],[202,130],[98,130]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="24" ${i===1?H:""} stroke="currentColor" stroke-width="1.3" fill="${i===1?"url(#hatch)":"none"}"/><text x="${p[0]}" y="${p[1]+4}" text-anchor="middle" ${TC} font-size="11">${t.n[i]}</text>`).join("")}
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><path d="M172 52 A52 52 0 0 1 194 112"/><path d="M186 104 l8 12 l-13 1"/><path d="M186 152 A52 52 0 0 1 118 152"/><path d="M126 146 l-8 -12 l14 -1"/><path d="M106 112 A52 52 0 0 1 128 52"/><path d="M134 60 l-14 -1 l8 12"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="204">${t.words}</text></g></svg>`;

/* Risk to people, not to the company */
const people=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="150" y="20" width="96" height="52"/><path d="M150 20 l10 -10 h96 l-10 10"/><path d="M226 10 v-10 h10 v10"/></g>
<g fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"><path d="M150 72 C110 86 96 110 90 136"/><path d="M84 126 l6 14 l12 -8"/></g>
<g ${sw}><circle cx="90" cy="146" r="9"/><path d="M90 155 v22 M76 164 h28 M90 177 l-9 14 M90 177 l9 14"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="198" y="90">${t.firm}</text><text x="90" y="204">${t.person}</text></g></svg>`;

/* Cause, contribute, linked */
const rings=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[[78,""],["56",""],["34",""]].map(([r,i],k)=>`<circle cx="150" cy="104" r="${r}" fill="${k===1?"url(#hatch)":"none"}" stroke="currentColor" stroke-width="1.2" opacity="${k===1?0.5:1}"/>`).join("")}
<circle cx="150" cy="104" r="10" fill="currentColor"/>
<g ${T} font-size="8" text-anchor="middle"><text x="150" y="196">${t.three}</text></g>
<g ${TC} font-size="11"><text x="150" y="60" text-anchor="middle">1</text><text x="212" y="108">2</text><text x="238" y="108">3</text></g></svg>`;

/* Severity: three dimensions on one ruler */
const severity=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 176 H264" ${sw}/>
${[0,1,2].map(i=>{const x=70+i*66;return `<rect x="${x-14}" y="36" width="28" height="140" rx="4" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="${x-14}" y="${36+(2-i)*46}" width="28" height="${140-(2-i)*46}" fill="url(#hatch)" stroke="none" opacity=".6"/><text x="${x}" y="196" text-anchor="middle" ${T} font-size="8">${t.d[i]}</text>`}).join("")}
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="26">${t.total}</text></g></svg>`;

/* The grievance box: a post box on a post, with its eight criteria as rivets */
const box=t=>{let d="";
d+=`<rect x="86" y="46" width="128" height="98" rx="10" ${sw}/><rect x="94" y="54" width="112" height="82" rx="7" fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"/>`;
d+=`<path d="M116 74 h68" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M112 74 h4 M184 74 h4" stroke="currentColor" stroke-width="1.6"/>`;
d+=`<path d="M150 144 V176 M132 176 H168" ${sw}/>`;
d+=`<path d="M96 96 h108" fill="none" stroke="currentColor" stroke-width=".6" opacity=".5"/>`;
for(let i=0;i<8;i++){const x=104+i*13.5;d+=`<circle cx="${x.toFixed(1)}" cy="118" r="3.6" fill="none" stroke="${G}" stroke-width="1.3"/>`;}
d+=`<path d="M150 46 V34" fill="none" stroke="${G}" stroke-width="1.4"/><circle cx="150" cy="30" r="4" fill="${G}"/>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${d}<text x="150" y="200" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.eight}</text></svg>`;};

/* The 400 series on a shelf */
const shelf=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M28 40 H272 V170 H28 Z" ${sw}/><path d="M28 96 H272 M28 148 H272" ${sw}/>
${[0,1,2,3].map(i=>{const x=40+i*16;return `<rect x="${x}" y="52" width="11" height="42" fill="url(#hatch)" stroke="currentColor" stroke-width="1"/>`}).join("")}
${[0,1,2,3].map(i=>{const x=120+i*16;return `<rect x="${x}" y="52" width="11" height="42" stroke="currentColor" stroke-width="1" fill="none"/>`}).join("")}
${[0,1,2,3,4].map(i=>{const x=40+i*16;return `<rect x="${x}" y="104" width="11" height="42" fill="url(#hatch)" stroke="currentColor" stroke-width="1"/>`}).join("")}
${[0,1,2,3].map(i=>{const x=160+i*16;return `<rect x="${x}" y="104" width="11" height="42" stroke="currentColor" stroke-width="1" fill="none"/>`}).join("")}
<g ${TC} font-size="10"><text x="222" y="78">4xx</text><text x="222" y="130">4xx</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="192">${t.series}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g2label:BI(label,{alt:"A brand label above three factories",brand:"a label, three tiers of suppliers"},{alt:"Une étiquette au-dessus de trois usines",brand:"une étiquette, trois rangs de fournisseurs"}),
 g2cycle:BI(cycle,{alt:"Three steps in a circle",n:["1","2","3"],words:"policy · due diligence · remedy"},{alt:"Trois étapes en cercle",n:["1","2","3"],words:"politique · diligence · réparation"}),
 g2people:BI(people,{alt:"An arrow from the firm to a person",firm:"the firm",person:"the person"},{alt:"Une flèche de l’entreprise vers une personne",firm:"l’entreprise",person:"la personne"}),
 g2rings:BI(rings,{alt:"Three rings around the company",three:"cause · contribute · linked"},{alt:"Trois anneaux autour de l’entreprise",three:"causer · contribuer · être lié"}),
 g2severity:BI(severity,{alt:"Three gauges for severity",d:["scale","scope","irremediable"],total:"severity"},{alt:"Trois jauges pour la gravité",d:["ampleur","portée","irrémédiable"],total:"gravité"}),
 g2box:BI(box,{alt:"A grievance box with eight checks",eight:"eight criteria for a mechanism people use"},{alt:"Une boîte de réclamation à huit contrôles",eight:"huit critères pour un mécanisme utilisé"}),
 g2shelf:BI(shelf,{alt:"A shelf of numbered volumes",series:"the 400 series"},{alt:"Une étagère de volumes numérotés",series:"la série 400"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{g2:[
 ["g2m1l1",0,0,{l:"art",art:"g2label",h:_("A label, three tiers of suppliers","Une étiquette, trois rangs de fournisseurs"),p:_("Lumen owns no factory, and that changes nothing about its responsibility. The brand is the point at which the impact becomes visible, and the point at which the remedy is expected.","Lumen ne possède aucune usine, et cela ne change rien à sa responsabilité. La marque est le point où l’impact devient visible, et celui où l’on attend la réparation.")}],
 ["g2m1l2",0,0,{l:"art",art:"g2cycle",h:_("Three steps, and they repeat","Trois étapes, et elles se répètent"),p:_("A policy without due diligence is a sentence. Due diligence without remedy is a report. The three form a cycle, and GRI asks about all three.","Une politique sans diligence est une phrase. Une diligence sans réparation est un rapport. Les trois forment un cycle, et la GRI interroge les trois.")}],
 ["g2m2l1",0,2,{l:"hero",kick:_("Lumen’s most severe risk","Le risque le plus grave de Lumen"),big:_("9.5/10","9,5/10"),sub:_("for forced labour through recruitment fees in Penang. Severity is measured on the people affected, not on the company’s exposure.","pour le travail forcé via les frais de recrutement à Penang. La gravité se mesure sur les personnes touchées, pas sur l’exposition de l’entreprise.")}],
 ["g2m2l2",0,0,{l:"art",art:"g2rings",h:_("How far the responsibility reaches","Jusqu’où va la responsabilité"),p:_("Cause it, contribute to it, or be linked to it through a business relationship. Each level carries a different duty: prevent, mitigate, or use leverage.","En être la cause, y contribuer, ou y être lié par une relation d’affaires. Chaque niveau porte un devoir différent : prévenir, atténuer, ou user de son influence.")}],
 ["g2m2l3",0,0,{l:"art",art:"g2severity",h:_("Severity, not likelihood","La gravité, pas la probabilité"),p:_("Scale, scope and irremediable character, scored on the person who suffers the impact. Likelihood weighs only for potential impacts, never for actual harm.","L’ampleur, la portée et le caractère irrémédiable, notés du point de vue de la personne touchée. La probabilité ne pèse que pour les impacts potentiels, jamais pour un dommage réel.")}],
 ["g2m3l1",0,0,{l:"art",art:"g2box",h:_("A mechanism people use","Un mécanisme que les gens utilisent"),p:_("Legitimate, accessible, predictable, equitable, transparent, rights-compatible, a source of learning and based on dialogue: eight criteria, and a hotline that nobody calls meets none of them.","Légitime, accessible, prévisible, équitable, transparent, compatible avec les droits, source d’apprentissage et fondé sur le dialogue : huit critères, et une ligne que personne n’appelle n’en remplit aucun.")}],
 ["g2m3l3",0,4,{l:"hero",kick:_("Lumen’s hotline this year","La ligne d’alerte de Lumen cette année"),big:_("61 / 86","61 / 86"),sub:_("cases resolved within 60 days, and three reports of retaliation. The second number is the one a reader should look at first.","dossiers clos en 60 jours, et trois signalements de représailles. C’est le second chiffre qu’un lecteur doit regarder en premier.")}],
 ["g2m4l1",0,0,{l:"art",art:"g2shelf",h:_("The 400 series","La série 400"),p:_("Employment, labour relations, health and safety, training, diversity, non-discrimination, freedom of association, child labour, forced labour, security practices and indigenous rights. In 2026 the GSSB began renewing them.","Emploi, relations sociales, santé et sécurité, formation, diversité, non-discrimination, liberté d’association, travail des enfants, travail forcé, pratiques de sécurité et droits des peuples autochtones. En 2026, le GSSB a commencé à les renouveler.")}]
]});
})();
