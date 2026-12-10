/* Engraved illustrations (style B1) for course i9, quality management ISO 9001:2026. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* The process: coil in, part out, support above */
const process=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 178 H290" ${sw}/>
<g ${sw}><circle cx="40" cy="132" r="26"/><circle cx="40" cy="132" r="17" fill="none" stroke-width=".8"/><circle cx="40" cy="132" r="8" fill="none" stroke-width=".8"/><path d="M14 158 h52 M22 158 v20 M58 158 v20"/></g>
<g ${sw}><path d="M104 178 V88 h16 V70 h34 V88 h16 V178"/><path d="M120 108 h34" stroke-width="3"/><path d="M137 88 v20" stroke-width="2.4"/></g>
<g ${sw}><path d="M204 178 V150 h44 V178"/><path d="M204 150 l22 -12 l22 12"/></g>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M212 156 v14 M222 156 v14 M232 156 v14 M242 156 v14"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M66 132 H102"/><path d="M96 127 l8 5 l-8 5"/><path d="M158 132 H198"/><path d="M192 127 l8 5 l-8 5"/></g>
<g ${sw}><rect x="96" y="24" width="34" height="18" rx="2"/><rect x="140" y="24" width="34" height="18" rx="2"/><rect x="184" y="24" width="34" height="18" rx="2"/></g>
<g fill="none" stroke="${G}" stroke-width="1.1" stroke-dasharray="4 3"><path d="M113 42 V62 M157 42 V62 M201 42 V62"/></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="113" y="36">1</text><text x="157" y="36">2</text><text x="201" y="36">3</text></g>
<g ${T} font-size="8" text-anchor="middle"><text x="40" y="196">${t.a}</text><text x="137" y="196">${t.b}</text><text x="226" y="196">${t.c}</text></g></svg>`;

/* The caliper */
const caliper=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 96 H262 V118 H40 Z"/><path d="M40 96 v-26 h14 v26"/><path d="M262 96 v-26 h-14 v26"/><path d="M120 118 v22 h18 v-22"/><path d="M150 96 v-18 h12 v18"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8">${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<path d="M${56+i*18} ${i%2?100:98} v${i%2?4:8}"/>`).join("")}</g>
<g ${sw}><path d="M108 130 h44 v26 h-44 Z"/><path d="M108 142 h44"/></g>
<circle cx="236" cy="107" r="12" fill="none" stroke="${G}" stroke-width="1.4"/><path d="M236 101 v12" stroke="${G}" stroke-width="1.4"/>
<g ${TC} font-size="11" text-anchor="middle"><text x="76" y="60">34 %</text><text x="224" y="60">9 %</text></g>
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M76 68 V84"/><path d="M224 68 V84"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="130" y="174">${t.part}</text></g></svg>`;

/* The quarantine cage */
const cage=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 178 H276" ${sw}/>
<g ${sw}><path d="M70 60 H230 V178 H70 Z"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.2">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${86+i*18} 60 V178"/>`).join("")}</g>
<g ${sw}><path d="M86 178 v-30 h26 v30"/><path d="M126 178 v-24 h30 v24"/><path d="M170 178 v-34 h26 v34"/></g>
<g ${H}><path d="M70 60 H230 V74 H70 Z" stroke="currentColor" stroke-width="1.2"/></g>
<g transform="rotate(-8 150 96)"><rect x="112" y="84" width="76" height="26" rx="2" fill="none" stroke="${G}" stroke-width="1.8"/><text x="150" y="101" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.tag}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="196">${t.line}</text></g></svg>`;

/* Seven principles around one page */
const principles=t=>{let d="";for(let i=0;i<7;i++){const a=-Math.PI/2+i*2*Math.PI/7,x=150+72*Math.cos(a),y=104+66*Math.sin(a);d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" ${i%2?H:""} stroke="currentColor" stroke-width="1.2"/><text x="${x.toFixed(1)}" y="${(y+3.5).toFixed(1)}" text-anchor="middle" ${TC} font-size="10">${i+1}</text>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><rect x="124" y="78" width="52" height="52" rx="3" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".9"><path d="M134 92 H166 M134 102 H156 M134 112 H166"/></g>${d}</svg>`;};

/* The PDCA wheel */
const pdca=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="104" r="64" fill="none" stroke="currentColor" stroke-width="1.2"/>
<path d="M150 40 A64 64 0 0 1 214 104 L150 104 Z" ${H} stroke="currentColor" stroke-width="1.1"/>
<path d="M150 40 V104 M214 104 H150 M150 168 L150 104 M86 104 H150" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/>
<g fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"><path d="M158 40 A64 64 0 0 1 212 96"/><path d="M206 88 l6 12 l-13 1"/><path d="M212 112 A64 64 0 0 1 158 168"/><path d="M166 174 l-10 -4 l4 -12"/><path d="M142 168 A64 64 0 0 1 88 112"/><path d="M94 120 l-6 -12 l13 -1"/><path d="M88 96 A64 64 0 0 1 142 40"/><path d="M134 34 l10 4 l-4 12"/></g>
<g ${TC} font-size="12" text-anchor="middle"><text x="150" y="72">P</text><text x="186" y="108">D</text><text x="150" y="146">C</text><text x="114" y="108">A</text></g></svg>`;

/* Objectives: target and actual */
const objectives=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M36 176 H268" ${sw}/>
${[[64,120,86],[148,140,96],[232,86,100]].map(([x,tgt,act],i)=>`<g ${sw}><rect x="${x-20}" y="${176-tgt}" width="18" height="${tgt}" fill="none"/><rect x="${x+2}" y="${176-act}" width="18" height="${act}" ${H}/></g>`).join("")}
<g fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"><path d="M44 56 H64 M44 36 H148 M44 76 H232"/></g>
<g ${T} font-size="8" text-anchor="middle"><text x="64" y="194">${t.a}</text><text x="148" y="194">${t.b}</text><text x="232" y="194">${t.c}</text></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="272" y="60">${t.tgt}</text></g></svg>`;

/* The receiving dock */
const dock=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 172 H280" ${sw}/>
<g ${sw}><rect x="150" y="86" width="120" height="86"/><path d="M150 86 H270 V104 H150 Z" ${H}/><path d="M170 130 H250 V172 H170 Z"/></g>
<g ${sw}><path d="M40 128 H140 V172 H40 Z"/><path d="M40 128 V116 H64 V128"/><circle cx="66" cy="164" r="10"/><circle cx="118" cy="164" r="10"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M140 150 H168"/><path d="M162 145 l8 5 l-8 5"/></g>
<g ${sw}><path d="M196 120 h16 v-10 h-16 Z"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="90" y="196">${t.truck}</text><text x="210" y="196">${t.dock}</text></g></svg>`;

/* The process audit: follow the part */
const audit=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 168 H276" ${sw}/>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="6 4"><path d="M40 140 H260"/></g>
${[0,1,2,3,4].map(i=>{const x=56+i*48;return `<circle cx="${x}" cy="140" r="7" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="${x}" y="144" text-anchor="middle" ${T} font-size="7">${i+1}</text>`}).join("")}
<g ${sw}><rect x="196" y="60" width="60" height="44" rx="2"/><path d="M206 72 H246 M206 82 H238 M206 92 H244"/></g>
<g fill="none" stroke="${G}" stroke-width="1.2"><path d="M226 104 V128"/><path d="M220 122 l6 8 l6 -8"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="226" y="52">${t.check}</text><text x="150" y="190">${t.follow}</text></g></svg>`;

/* Management review: the table and the dashboard */
const review=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 176 H280" ${sw}/>
<ellipse cx="150" cy="132" rx="96" ry="30" ${sw} ${H}/>
${[[70,110],[120,98],[180,98],[230,110]].map(([x,y])=>`<rect x="${x-12}" y="${y-16}" width="24" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M${x-8} ${y-6} l4 -6 l4 6" fill="none" stroke="${G}" stroke-width="1"/>`).join("")}
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M120 176 v-14 M180 176 v-14"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="196">${t.review}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i9process:BI(process,{alt:"A process from coil to part",a:"coil",b:"press",c:"parts"},{alt:"Un processus de la bobine à la pièce",a:"bobine",b:"presse",c:"pièces"}),
 i9caliper:BI(caliper,{alt:"A caliper measuring a part",part:"part B-12"},{alt:"Un pied à coulisse mesurant une pièce",part:"pièce B-12"}),
 i9cage:BI(cage,{alt:"A quarantine cage",tag:"NON CONFORMING",line:"isolated, tagged, decided"},{alt:"Une cage de quarantaine",tag:"NON CONFORME",line:"isolée, étiquetée, décidée"}),
 i9principles:BI(principles,{alt:"Seven principles around one page"},{alt:"Sept principes autour d’une page"}),
 i9pdca:BI(pdca,{alt:"The PDCA wheel"},{alt:"La roue PDCA"}),
 i9objectives:BI(objectives,{alt:"Targets and actual results",a:"PPM",b:"delivery",c:"yield",tgt:"target"},{alt:"Objectifs et résultats",a:"PPM",b:"livraison",c:"rendement",tgt:"cible"}),
 i9dock:BI(dock,{alt:"A truck at the receiving dock",truck:"delivery",dock:"inspection"},{alt:"Un camion au quai de réception",truck:"livraison",dock:"contrôle"}),
 i9audit:BI(audit,{alt:"An auditor following a part through the process",check:"clauses",follow:"follow the part, not the clause"},{alt:"Un auditeur qui suit une pièce",check:"clauses",follow:"suivre la pièce, pas la clause"}),
 i9review:BI(review,{alt:"A management review table",review:"management review"},{alt:"Une revue de direction",review:"revue de direction"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i9:[
 ["i9m1l1",0,0,{l:"art",art:"i9principles",h:_("Seven principles, one page","Sept principes, une page"),p:_("Customer focus, leadership, engagement of people, process approach, improvement, evidence-based decisions and relationship management. They are not slogans: each one leaves a trace an auditor can follow.","Écoute du client, leadership, engagement des personnes, approche processus, amélioration, décisions fondées sur des preuves et gestion des relations. Ce ne sont pas des slogans : chacun laisse une trace qu’un auditeur peut suivre.")}],
 ["i9m1l2",0,0,{l:"art",art:"i9pdca",h:_("The wheel that never stops","La roue qui ne s’arrête pas"),p:_("Plan, do, check, act. The 2026 edition keeps the cycle and adds quality culture and ethical behaviour to what the check step must look at.","Planifier, faire, vérifier, agir. L’édition 2026 conserve le cycle et ajoute la culture qualité et le comportement éthique à ce que l’étape de vérification doit regarder.")}],
 ["i9m2l0",0,0,{l:"art",art:"i9process",h:_("A system is a set of processes","Un système, ce sont des processus"),p:_("The coil enters, the part comes out: every step has an input, an output and an owner. People, measurement and documents feed the process without being part of it.","La bobine entre, la pièce sort : chaque étape a une entrée, une sortie et un responsable. Les personnes, la mesure et les documents alimentent le processus sans en faire partie.")}],
 ["i9m2l1",0,0,{l:"art",art:"i9review",h:_("Who decides, and on what","Qui décide, et sur quoi"),p:_("The management review is where the system is judged: objectives, nonconformities, audit results and customer feedback, in front of the people who can change the resources.","La revue de direction est le moment où le système est jugé : objectifs, non-conformités, résultats d’audit et retours clients, devant ceux qui peuvent changer les ressources.")}],
 ["i9m2l3",0,0,{l:"art",art:"i9objectives",h:_("A target without a number is a wish","Une cible sans chiffre est un vœu"),p:_("85 ppm against a target of 50, 95% on-time against 98, 97.5% first-pass yield against 97. The objective is measurable, owned and reviewed; the gap is the agenda.","85 ppm pour une cible de 50, 95 % de livraisons à l’heure pour 98, 97,5 % de rendement au premier passage pour 97. L’objectif est mesurable, porté et revu ; l’écart fait l’ordre du jour.")}],
 ["i9m3l2",0,0,{l:"art",art:"i9dock",h:_("Control starts at the gate","Le contrôle commence à la porte"),p:_("Incoming goods are checked against the purchase requirement before they enter the flow. A supplier that is never inspected is a supplier whose failures are found by the customer.","La marchandise entrante est contrôlée au regard de l’exigence d’achat avant d’entrer dans le flux. Un fournisseur jamais contrôlé est un fournisseur dont les défauts sont découverts par le client.")}],
 ["i9m3l2",0,1,{l:"art",art:"i9cage",h:_("What is not conforming is isolated","Ce qui n’est pas conforme s’isole"),p:_("A doubtful part does not stay in the flow. It is isolated, identified, traced, then decided: rework, scrap or a documented concession.","Une pièce douteuse ne reste pas dans le flux. Elle est isolée, identifiée, tracée, puis décidée : retouche, rebut ou dérogation documentée.")}],
 ["i9m3l3",0,0,{l:"art",art:"i9caliper",h:_("If the instrument is wrong, everything is wrong","Si l’instrument se trompe, tout se trompe"),p:_("34% measurement error before training, 9% after. A control that measures badly protects nobody: it produces wrong figures with confidence.","34 % d’écart de mesure avant formation, 9 % après. Un contrôle qui mesure mal ne protège personne : il produit des chiffres faux avec assurance.")}],
 ["i9m6l1",0,0,{l:"art",art:"i9audit",h:_("Follow the part, not the clause","Suivez la pièce, pas la clause"),p:_("Auditors no longer walk the standard clause by clause. They take one part from the input to the output and check each requirement where it is actually applied.","Les auditeurs ne parcourent plus la norme clause par clause. Ils prennent une pièce de l’entrée à la sortie et vérifient chaque exigence là où elle s’applique vraiment.")}]
]});
})();
