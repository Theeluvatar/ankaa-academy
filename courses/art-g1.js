/* Engraved illustrations (style B1) and key-figure screens (style A3) for course g1, sustainability reporting with the GRI Standards. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Inside-out: what the company does to the world */
const insideout=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="34" y="104" width="76" height="56"/><path d="M34 104 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12"/><path d="M88 92 V70 h12 v22"/></g>
<g fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"><path d="M112 116 C160 112 172 84 216 76"/><path d="M208 70 l12 4 l-8 10"/></g>
<path d="M30 176 q14 -7 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g ${sw}><path d="M236 162 v-18 M236 150 c-6 -2 -9 -8 -9 -12 c5 0 8 4 9 8 M236 152 c6 -2 9 -8 9 -12 c-5 0 -8 4 -9 8"/><path d="M264 162 v-13 M264 154 c-5 -2 -7 -6 -7 -10 c4 0 6 3 7 7"/></g>
<g ${T} font-size="8.5" fill="${G}"><text x="212" y="60" text-anchor="middle">${t.out}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="72" y="136">${t.firm}</text><text x="150" y="196">${t.world}</text></g></svg>`;

/* Eight principles around one page */
const eight=t=>{let d="";for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,x=150+72*Math.cos(a),y=104+66*Math.sin(a);d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" ${i%2?H:""} stroke="currentColor" stroke-width="1.2"/><text x="${x.toFixed(1)}" y="${(y+3.5).toFixed(1)}" text-anchor="middle" ${TC} font-size="10">${i+1}</text>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><rect x="122" y="76" width="56" height="56" rx="3" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".9"><path d="M132 88 H168 M132 98 H160 M132 108 H168 M132 118 H150"/></g>${d}</svg>`;};

/* Two claims, two stamps */
const stamps=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 26 H270 V186 H30 Z" ${sw}/>
<g transform="rotate(-6 104 84)"><rect x="56" y="52" width="96" height="64" rx="4" fill="none" stroke="${G}" stroke-width="2"/><text x="104" y="80" text-anchor="middle" ${TC} font-size="11">${t.a}</text><text x="104" y="98" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.a2}</text></g>
<g transform="rotate(5 204 138)"><rect x="156" y="110" width="96" height="60" rx="4" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="5 4"/><text x="204" y="134" text-anchor="middle" ${TC} font-size="10">${t.b}</text><text x="204" y="150" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.b2}</text></g></svg>`;

/* Four reasons for omission */
const reasons=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M54 18 H246 V192 H54 Z" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"><path d="M70 36 H230 M70 50 H198"/></g>
${[0,1,2,3].map(i=>{const x=70+(i%2)*90,y=72+Math.floor(i/2)*56;return `<rect x="${x}" y="${y}" width="76" height="40" rx="2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><text x="${x+38}" y="${y+25}" text-anchor="middle" ${TC} font-size="11">${t.r[i]}</text>`}).join("")}</svg>`;

/* Thirty disclosures in five sections: a ruled ledger */
const blocks=t=>{const rows=[["5",16],["3",11],["13",35],["6",18],["3",11]];let y=30,d="";
d+=`<rect x="52" y="18" width="196" height="168" rx="2" ${sw}/><rect x="60" y="26" width="180" height="152" fill="none" stroke="currentColor" stroke-width=".7"/>`;
rows.forEach(([n,h],i)=>{d+=`<rect x="72" y="${y}" width="140" height="${h}" ${i%2?H:""} stroke="currentColor" stroke-width="1.1"/><path d="M72 ${y} H212" stroke="currentColor" stroke-width=".8"/><text x="196" y="${y+h/2+4}" text-anchor="end" ${TC} font-size="11">${n}</text>`;y+=h+7;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${d}
<path d="M56 196 H244" fill="none" stroke="${G}" stroke-width="1.2"/>
<text x="150" y="207" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.total} ${t.disc}</text></svg>`;};

/* Counting people */
const crowd=t=>{let d="";for(let i=0;i<24;i++){const x=44+(i%12)*19,y=74+Math.floor(i/12)*26;d+=`<circle cx="${x}" cy="${y}" r="3.4" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M${x} ${y+3.4} v7 M${x-3.4} ${y+6} h6.8" fill="none" stroke="currentColor" stroke-width="1.1"/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><g>${d}</g>
<path d="M30 62 H270 M30 108 H270" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="4 4"/>
<g ${T} font-size="8" fill="${G}"><text x="150" y="56" text-anchor="middle">${t.a}</text><text x="150" y="126" text-anchor="middle">${t.b}</text></g></svg>`;};

/* From a long list to a short one */
const shortlist=t=>{let d="";
d+=`<rect x="46" y="16" width="208" height="180" rx="2" ${sw}/><path d="M58 26 V186 M242 26 V186" stroke="currentColor" stroke-width=".6" opacity=".6"/>`;
for(let i=0;i<10;i++){const y=40+i*14,keep=i<3;d+=`<path d="M64 ${y} H${keep?206:226}" fill="none" stroke="currentColor" stroke-width="${keep?2:1}" ${keep?"":'opacity=".5"'}/>`;if(!keep)d+=`<path d="M66 ${y-4} L${222} ${y+4}" fill="none" stroke="${G}" stroke-width="1.1"/>`;}
d+=`<path d="M52 30 V80" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M52 30 h8 M52 80 h8" stroke="${G}" stroke-width="1.6"/>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${d}
<text x="150" y="207" text-anchor="middle" ${T} font-size="8" fill="${G}">${t.keep}</text></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g1out:BI(insideout,{alt:"An arrow from the company to the world",firm:"the firm",world:"people and planet",out:"what it does"},{alt:"Une flèche de l’entreprise vers le monde",firm:"l’entreprise",world:"les personnes et la planète",out:"ce qu’elle fait"}),
 g1eight:BI(eight,{alt:"Eight principles around one page"},{alt:"Huit principes autour d’une page"}),
 g1stamps:BI(stamps,{alt:"Two stamps on one page",a:"in accordance",a2:"all nine met",b:"with reference",b2:"a selection"},{alt:"Deux cachets sur une page",a:"en conformité",a2:"les neuf exigences",b:"en référence",b2:"une sélection"}),
 g1reasons:BI(reasons,{alt:"A page with four windows",r:["1","2","3","4"]},{alt:"Une page à quatre fenêtres",r:["1","2","3","4"]}),
 g1blocks:BI(blocks,{alt:"Five blocks making thirty",total:"30",disc:"disclosures"},{alt:"Cinq blocs qui font trente",total:"30",disc:"informations"}),
 g1crowd:BI(crowd,{alt:"Rows of people counted",a:"employees",b:"agency workers"},{alt:"Des rangées de personnes comptées",a:"salariés",b:"intérimaires"}),
 g1short:BI(shortlist,{alt:"A long list cut to three lines",keep:"what stays material"},{alt:"Une longue liste ramenée à trois lignes",keep:"ce qui reste matériel"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{g1:[
 ["g1m1l1",0,0,{l:"art",art:"g1out",h:_("The arrow points outward","La flèche pointe vers l’extérieur"),p:_("GRI starts from what the organisation does to people and the planet, not from what it does to its own results. The report answers for the impact, whoever paid for it.","La GRI part de ce que l’organisation fait aux personnes et à la planète, pas de ce qu’elle fait à ses propres résultats. Le rapport rend compte de l’impact, quel qu’en soit le payeur.")}],
 ["g1m2l1",0,0,{l:"art",art:"g1eight",h:_("Eight principles, one page","Huit principes, une page"),p:_("Accuracy, balance, clarity, comparability, completeness, sustainability context, timeliness and verifiability. Applying them is a requirement of the claim, not a matter of style.","Exactitude, équilibre, clarté, comparabilité, exhaustivité, contexte de durabilité, actualité et vérifiabilité. Les appliquer est une exigence de la déclaration, pas une question de style.")}],
 ["g1m2l1",0,5,{l:"hero",kick:_("Water, without context","De l’eau, sans contexte"),big:_("410,000 m³","410 000 m³"),sub:_("means one thing in a wet country and another in a basin under high water stress. The sustainability-context principle exists for this sentence.","ne veut pas dire la même chose dans un pays humide et dans un bassin en stress hydrique. Le principe de contexte de durabilité existe pour cette phrase.")}],
 ["g1m3l1",0,0,{l:"art",art:"g1stamps",h:_("Two claims, two obligations","Deux déclarations, deux obligations"),p:_("“In accordance” requires all nine requirements of GRI 1 and every GRI 2 disclosure. “With reference” requires a content index and a statement of use. Nothing else is recognised.","« En conformité » exige les neuf exigences de GRI 1 et toutes les informations GRI 2. « En référence » exige un index de contenu et une déclaration d’utilisation. Rien d’autre n’est reconnu.")}],
 ["g1m3l3",0,0,{l:"art",art:"g1reasons",h:_("Four reasons, each with conditions","Quatre motifs, chacun avec ses conditions"),p:_("Not applicable, legal prohibition, confidentiality, information unavailable. Each must be named and explained, and six disclosures can never be omitted.","Sans objet, interdiction légale, confidentialité, information indisponible. Chacun doit être nommé et expliqué, et six informations ne peuvent jamais être omises.")}],
 ["g1m4l1",0,1,{l:"art",art:"g1blocks",h:_("Thirty disclosures, five sections","Trente informations, cinq sections"),p:_("Governance alone takes thirteen of them. A report that covers the organisation well and the board thinly is not a complete GRI 2 report.","La seule gouvernance en prend treize. Un rapport qui couvre bien l’organisation et peu le conseil n’est pas un rapport GRI 2 complet.")}],
 ["g1m4l1",0,3,{l:"hero",kick:_("GRI 2, in full","GRI 2, au complet"),big:_("30","30"),sub:_("general disclosures in five sections, from 2-1 to 2-30. All of them, or a named and explained reason for each omission.","informations générales en cinq sections, de 2-1 à 2-30. Toutes, ou un motif nommé et expliqué pour chacune.")}],
 ["g1m4l3",0,0,{l:"art",art:"g1crowd",h:_("Who counts, and how","Qui compte, et comment"),p:_("Permanent, temporary, part-time and agency workers are counted separately, at a date and as an average. Two reports that add them differently are not comparable.","Salariés permanents, temporaires, à temps partiel et intérimaires se comptent séparément, à une date et en moyenne. Deux rapports qui les additionnent différemment ne sont pas comparables.")}],
 ["g1m5l1",0,0,{l:"art",art:"g1short",h:_("From a long list to a short one","D’une longue liste à une liste courte"),p:_("The long list comes from standards, sector guidance, peers and stakeholders. The short list comes from severity and likelihood, documented, and it is what the report must defend.","La liste longue vient des normes, des guides sectoriels, des pairs et des parties prenantes. La liste courte vient de la gravité et de la probabilité, documentées, et c’est elle que le rapport doit défendre.")}]
]});
})();
