/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 9, sustainable finance and ESG investment. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Five channels from ESG factors to value */
const channels=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="16" y="82" width="46" height="46" rx="4" ${sw} ${H}/><text x="39" y="110" text-anchor="middle" ${T} font-size="9">ESG</text>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M64 96 C110 96 110 40 168 40"/><path d="M64 100 C112 100 112 68 168 68"/><path d="M64 105 H168"/><path d="M64 110 C112 110 112 142 168 142"/><path d="M64 114 C110 114 110 170 168 170"/></g>
<g fill="${G}"><path d="M160 36 l10 4 l-10 4 Z"/><path d="M160 64 l10 4 l-10 4 Z"/><path d="M160 101 l10 4 l-10 4 Z"/><path d="M160 138 l10 4 l-10 4 Z"/><path d="M160 166 l10 4 l-10 4 Z"/></g>
<circle cx="222" cy="105" r="34" ${sw}/><circle cx="222" cy="105" r="24" fill="none" stroke="${G}" stroke-width="1.2"/>
<g ${TC} font-size="12" text-anchor="middle"><text x="222" y="110">${t.value}</text></g>
<g ${T} font-size="8" text-anchor="middle"><text x="150" y="196">${t.five}</text></g></svg>`;

/* From exclusion to integration */
const spectrum=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 118 H280" ${sw}/>
<g fill="currentColor">${[0,1,2,3].map(i=>`<circle cx="${50+i*66}" cy="118" r="7"/>`).join("")}</g>
<g fill="${G}">${[0,1,2,3].map(i=>`<circle cx="${50+i*66}" cy="118" r="12" fill="none" stroke="${G}" stroke-width="1.2"/>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="50" y="152">${t.a}</text><text x="116" y="152">${t.b}</text><text x="182" y="152">${t.c}</text><text x="248" y="152">${t.d}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="96">${t.arrow}</text></g>
<path d="M120 88 H180" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M174 84 l8 4 l-8 4 Z" fill="${G}"/></svg>`;

/* The sieve: what screening removes */
const sieve=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M60 84 H240 L214 128 H86 Z" ${sw} ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M78 96 H222 M86 108 H214 M94 120 H206"/></g>
<g fill="currentColor">${[0,1,2,3,4,5].map(i=>`<circle cx="${86+i*26}" cy="58" r="5"/>`).join("")}</g>
<g fill="${G}">${[0,1,2].map(i=>`<circle cx="${112+i*38}" cy="164" r="5"/>`).join("")}</g>
<path d="M46 184 H254" ${sw}/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="200">${t.left}</text></g></svg>`;

/* A green bond: the money goes into a fenced project */
const bond=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><circle cx="52" cy="70" r="18"/><circle cx="52" cy="70" r="10" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M52 62 v16" fill="none" stroke="${G}" stroke-width="1.2"/></g>
<path d="M74 76 C110 84 120 96 142 104" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M136 98 l10 6 l-11 3 Z" fill="${G}"/>
<g ${sw}><rect x="150" y="70" width="120" height="76" rx="3"/><path d="M150 92 H270"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.2">${[0,1,2,3,4].map(i=>`<path d="M${156+i*24} 70 v-10 M${156+i*24} 146 v10"/>`).join("")}</g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="210" y="118">${t.project}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="186">${t.ring}</text></g></svg>`;

/* A sustainability-linked bond: the penalty sits on the coupon */
const coupon=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 160 V30 M40 160 H270" ${sw}/>
<path d="M40 110 H150" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
<path d="M150 110 H182 L182 66 H262" fill="none" stroke="${G}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<g fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="4 4"><path d="M182 160 V66"/></g>
<circle cx="182" cy="110" r="4" fill="currentColor"/>
<g ${T} font-size="8.5"><text x="196" y="58" fill="${G}">${t.step}</text><text x="60" y="102">${t.flat}</text></g>
<g ${T} font-size="8" fill="${G}" text-anchor="middle"><text x="182" y="178">${t.miss}</text></g></svg>`;

/* Three classifications */
const three=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="60" width="76" height="96" rx="4"/><rect x="112" y="60" width="76" height="96" rx="4" ${H}/><rect x="200" y="60" width="76" height="96" rx="4"/></g>
<g ${TC} font-size="22" text-anchor="middle"><text x="62" y="112">6</text><text x="150" y="112">8</text><text x="238" y="112">9</text></g>
<g ${T} font-size="8" text-anchor="middle"><text x="62" y="136">${t.a}</text><text x="150" y="136">${t.b}</text><text x="238" y="136">${t.c}</text></g>
<path d="M16 176 H284" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 4"/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.scale}</text></g></svg>`;

/* Greenwashing: a coat of paint over the same wall */
const paint=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="60" y="34" width="180" height="140" ${sw}/>
<path d="M60 34 H240 V96 L214 88 L188 100 L162 86 L136 100 L110 88 L84 98 L60 90 Z" fill="url(#hatch)" stroke="currentColor" stroke-width="1.2"/>
<path d="M60 90 L84 98 L110 88 L136 100 L162 86 L188 100 L214 88 L240 96" fill="none" stroke="${G}" stroke-width="1.6"/>
<g fill="none" stroke="currentColor" stroke-width="1">${[0,1,2].map(i=>`<path d="M74 ${118+i*18} H226"/>`).join("")}</g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.peel}</text></g></svg>`;

/* A coalition is not a shareholder */
const coalition=t=>{let d="";for(let i=0;i<18;i++){const a=i*2*Math.PI/18,x=150+78*Math.cos(a),y=100+64*Math.sin(a);d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><g fill="currentColor">${d}</g>
<path d="M150 36 A64 64 0 0 1 214 100" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
<g ${T} font-size="9" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.thirty}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c9channels:BI(channels,{alt:"Five channels from ESG to value",value:"value",five:"five channels, one valuation"},{alt:"Cinq canaux de l’ESG vers la valeur",value:"valeur",five:"cinq canaux, une même valeur"}),
 c9spectrum:BI(spectrum,{alt:"A line from exclusion to impact",a:"exclusion",b:"best in class",c:"integration",d:"impact",arrow:"more control"},{alt:"Une ligne de l’exclusion à l’impact",a:"exclusion",b:"best in class",c:"intégration",d:"impact",arrow:"plus de maîtrise"}),
 c9sieve:BI(sieve,{alt:"A sieve that keeps some sectors out",left:"what the screen removes"},{alt:"Un tamis qui écarte certains secteurs",left:"ce que le filtre retire"}),
 c9bond:BI(bond,{alt:"Money into a fenced project",project:"project",ring:"proceeds ring-fenced"},{alt:"De l’argent vers un projet clôturé",project:"projet",ring:"produit affecté"}),
 c9coupon:BI(coupon,{alt:"A coupon that steps up when a target is missed",step:"+0.25%",flat:"coupon",miss:"target missed"},{alt:"Un coupon qui monte si la cible est manquée",step:"+0,25 %",flat:"coupon",miss:"cible manquée"}),
 c9three:BI(three,{alt:"Three classifications in a row",a:"other",b:"promotes",c:"sustainable",scale:"the more you promise, the more you must prove"},{alt:"Trois classifications à la suite",a:"autre",b:"promeut",c:"durable",scale:"plus on promet, plus il faut prouver"}),
 c9paint:BI(paint,{alt:"A wall with a coat of paint",peel:"the paint does not change the wall"},{alt:"Un mur recouvert d’une couche de peinture",peel:"la peinture ne change pas le mur"}),
 c9coalition:BI(coalition,{alt:"Many small holders forming a ring",thirty:"0.5% is a voice · 30% is a conversation"},{alt:"Beaucoup de petits porteurs formant un anneau",thirty:"0,5 % est une voix · 30 % est une négociation"}),
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c9:[
 ["c9m1l1",0,0,{l:"art",art:"c9channels",h:_("Five channels, one valuation","Cinq canaux, une même valeur"),p:_("Cash flows, cost of capital, tail risk, franchise value and the multiple an investor is willing to pay. ESG factors reach the valuation through these channels or they do not reach it at all.","Flux de trésorerie, coût du capital, risque extrême, valeur de la franchise et multiple accepté par l’investisseur. Les facteurs ESG atteignent la valorisation par ces canaux, ou pas du tout.")}],
 ["c9m1l2",0,0,{l:"art",art:"c9spectrum",h:_("From values to value","Des valeurs à la valeur"),p:_("Exclusion removes what you refuse. Best-in-class and integration try to own better companies. Impact tries to change them. Each step buys more influence and costs more evidence.","L’exclusion retire ce que l’on refuse. Le best-in-class et l’intégration cherchent à détenir de meilleures entreprises. L’impact cherche à les changer. Chaque étape achète plus d’influence et exige plus de preuves.")}],
 ["c9m1l3",0,2,{l:"hero",kick:_("How far ESG ratings agree","À quel point les notations ESG concordent"),big:_("0.4–0.7","0,4–0,7"),sub:_("The correlation between major ESG raters, against above 0.9 for credit ratings. An investor who treats a score as a fact is reading one method, not the company.","La corrélation entre les grandes agences ESG, contre plus de 0,9 pour les notations de crédit. Un investisseur qui prend une note pour un fait lit une méthode, pas l’entreprise.")}],
 ["c9m2l1",0,3,{l:"hero",kick:_("What an oil and gas exclusion removes from a global index","Ce qu’une exclusion du pétrole et du gaz retire d’un indice mondial"),big:_("≈ 4%","≈ 4 %"),sub:_("of the MSCI World is the energy sector (MSCI factsheets, 2025–2026); tobacco weighs about 1%. Small weights, concentrated in a few large stocks: a screen is a choice about how far you accept to deviate from the index.","du MSCI World, c’est le secteur de l’énergie (fiches MSCI, 2025-2026) ; le tabac pèse environ 1 %. Des poids faibles, concentrés sur quelques grandes valeurs : un filtre est un choix sur l’écart que l’on accepte avec l’indice.")}],
 ["c9m3l1",0,0,{l:"art",art:"c9bond",h:_("The proceeds are ring-fenced","Le produit est affecté"),p:_("A green bond is not a better company. It is a bond whose money is committed to defined projects, tracked and reported until they are built.","Une obligation verte n’est pas une meilleure entreprise. C’est une obligation dont l’argent est engagé sur des projets définis, suivis et documentés jusqu’à leur réalisation.")}],
 ["c9m3l2",0,0,{l:"art",art:"c9coupon",h:_("A penalty, not a ring-fence","Une pénalité, pas un cloisonnement"),p:_("A sustainability-linked bond leaves the money free and puts the consequence on the coupon: miss the target and you pay more. The promise is the instrument.","Une obligation liée à la durabilité laisse l’argent libre et place la conséquence sur le coupon : manquez la cible et vous payez plus. La promesse est l’instrument.")}],
 ["c9m4l1",0,0,{l:"art",art:"c9three",h:_("The more you promise, the more you must prove","Plus on promet, plus il faut prouver"),p:_("Article 6, 8 and 9 funds make increasingly specific claims, and the disclosure duties rise with each step. The label is a promise, not a rating.","Les fonds article 6, 8 et 9 font des promesses de plus en plus précises, et les obligations de publication montent à chaque marche. Le label est une promesse, pas une note.")}],
 ["c9m4l3",0,0,{l:"art",art:"c9paint",h:_("The paint does not change the wall","La peinture ne change pas le mur"),p:_("Most fund greenwashing is not a lie. It is a flattering selection presented without the context that would make it fair.","L’essentiel de l’écoblanchiment des fonds n’est pas un mensonge. C’est une sélection flatteuse présentée sans le contexte qui la rendrait honnête.")}],
 ["c9m5l1",0,0,{l:"art",art:"c9coalition",h:_("Ownership is a conversation","La détention est une conversation"),p:_("One investor with 0.5% is heard politely. A coalition holding 30% of the register changes what management is willing to put on the agenda.","Un investisseur à 0,5 % est écouté poliment. Une coalition qui détient 30 % du capital change ce que la direction accepte de mettre à l’ordre du jour.")}]
]});
})();
