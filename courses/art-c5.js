/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 5, corporate governance for ESG integration.
   Same drawing grammar as art-esg.js and art-c2.js: navy line work, fine hatching, gold accents, labels in both languages. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* The chain of accountability: information up, accountability down */
const chain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M40 178 V44"/><path d="M34 54 l6 -12 l6 12"/><path d="M260 32 V166"/><path d="M254 156 l6 12 l6 -12"/></g>
<g ${sw}><ellipse cx="150" cy="68" rx="10" ry="14"/><ellipse cx="150" cy="82" rx="10" ry="14"/><ellipse cx="150" cy="138" rx="10" ry="14"/><ellipse cx="150" cy="152" rx="10" ry="14"/></g>
<g ${sw}><rect x="96" y="18" width="108" height="28" rx="6"/><rect x="96" y="88" width="108" height="28" rx="6" ${H}/><rect x="96" y="158" width="108" height="28" rx="6"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="36">${t.board}</text><text x="150" y="106">${t.mgmt}</text><text x="150" y="176">${t.ops}</text></g>
<g ${T} font-size="8.5" fill="${G}"><text x="46" y="28" text-anchor="middle">${t.up}</text><text x="260" y="190" text-anchor="middle">${t.down}</text></g></svg>`;

/* The board seen from above: four executives, seven non-executives */
const table=t=>{const N=11;let seats="";for(let i=0;i<N;i++){const a=-Math.PI/2+i*2*Math.PI/N,x=150+106*Math.cos(a),y=98+54*Math.sin(a);seats+=`<rect x="${(x-9).toFixed(1)}" y="${(y-7).toFixed(1)}" width="18" height="14" rx="3" ${i<4?H:""} stroke="currentColor" stroke-width="1.1"/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<ellipse cx="150" cy="98" rx="86" ry="42" ${sw} ${H}/>
<ellipse cx="150" cy="98" rx="70" ry="30" fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"/>
${seats}
<g ${T} font-size="9"><rect x="70" y="182" width="12" height="10" ${H} stroke="currentColor" stroke-width="1"/><text x="88" y="191">${t.exec}</text><rect x="164" y="182" width="12" height="10" stroke="currentColor" stroke-width="1" fill="none"/><text x="182" y="191">${t.ned}</text></g></svg>`;};

/* Two gears that must mesh: the committee and the board */
const gear=(cx,cy,r,n,col)=>`<g fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round">${Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,x1=cx+(r-1)*Math.cos(a),y1=cy+(r-1)*Math.sin(a),x2=cx+(r+6)*Math.cos(a),y2=cy+(r+6)*Math.sin(a);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`}).join("")}<circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${(r*0.34).toFixed(1)}"/><path d="M${cx-r*0.34} ${cy} H${cx+r*0.34} M${cx} ${cy-r*0.34} V${cy+r*0.34}" stroke-width=".9"/></g>`;
const gears=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${gear(100,96,50,16,"currentColor")}${gear(190,120,30,12,G)}
<g ${T} font-size="9.5" text-anchor="middle"><text x="100" y="184">${t.board}</text><text x="196" y="176">${t.com}</text></g></svg>`;

/* A shield against bribery: six procedures, one defence */
const shield=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M158 16 L222 36 V102 C222 148 196 178 158 194 C120 178 94 148 94 102 V36 Z" ${sw} ${H}/>
<path d="M158 16 L222 36 V102 C222 148 196 178 158 194 C120 178 94 148 94 102 V36 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".85"><path d="M106 54 H210"/><path d="M102 76 H214"/><path d="M100 98 H216"/><path d="M102 120 H214"/><path d="M108 142 H208"/><path d="M122 164 H194"/></g>
<g fill="${G}"><circle cx="158" cy="54" r="2.2"/><circle cx="158" cy="76" r="2.2"/><circle cx="158" cy="98" r="2.2"/><circle cx="158" cy="120" r="2.2"/><circle cx="158" cy="142" r="2.2"/><circle cx="158" cy="164" r="2.2"/></g>
<g ${sw}><circle cx="52" cy="86" r="17"/><circle cx="52" cy="86" r="11" fill="none" stroke="${G}" stroke-width="1.3"/><path d="M52 79 v14" fill="none" stroke="${G}" stroke-width="1.3"/></g>
<path d="M72 92 C82 96 88 100 92 104" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 3"/>
<path d="M84 74 C92 82 96 88 98 94" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 3"/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="52" y="120">${t.coin}</text></g></svg>`;

/* One scale for every risk */
const ruler=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="150" y="16" width="34" height="180" rx="3" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width="1"><path d="M150 52 H166 M150 88 H166 M150 124 H166 M150 160 H166"/></g>
<g ${T} font-size="9" fill="currentColor"><text x="192" y="55">4</text><text x="192" y="91">3</text><text x="192" y="127">2</text><text x="192" y="163">1</text></g>
<g fill="none" stroke="${G}" stroke-width="1.1" stroke-dasharray="3 3"><path d="M104 58 H150"/><path d="M74 118 H150"/><path d="M44 148 H150"/></g>
<g ${sw}><circle cx="104" cy="58" r="12"/><circle cx="104" cy="58" r="7.5" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M104 52 v12" fill="none" stroke="${G}" stroke-width="1.2"/><rect x="62" y="106" width="24" height="22" rx="2"/><path d="M62 117 h24 M74 106 v22" fill="none" stroke="currentColor" stroke-width="1"/><path d="M32 146 h24 v18 h-24 Z"/><path d="M32 146 l12 9 l12 -9 M44 155 v9" fill="none" stroke="currentColor" stroke-width="1"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="104" y="86">${t.money}</text><text x="74" y="144">${t.climate}</text><text x="44" y="176">${t.chain}</text></g></svg>`;

/* Three lines of defence: two walls and the keep */
const fortress=t=>{const cren=(x,y,w,n,vert)=>{let s="";for(let i=0;i<n;i++){const p=x+i*(w/(n-1));s+=vert?`<path d="M${p-3} ${y} h6"/>`:`<path d="M${x+i*(w/(n-1))} ${y} v-4"/>`;}return s;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="58" y="14" width="184" height="182" ${sw}/>
<rect x="88" y="44" width="124" height="122" ${sw} ${H}/>
<rect x="120" y="74" width="60" height="62" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width="1">${cren(58,14,184,11)}${cren(58,196,184,11)}${cren(88,44,124,8)}${cren(88,166,124,8)}${Array.from({length:9},(_,i)=>`<path d="M58 ${24+i*20} h-4"/><path d="M242 ${24+i*20} h4"/>`).join("")}${Array.from({length:6},(_,i)=>`<path d="M88 ${54+i*20} h-3"/><path d="M212 ${54+i*20} h3"/>`).join("")}</g>
<path d="M142 136 v-12 a8 8 0 0 1 16 0 v12" fill="none" stroke="${G}" stroke-width="1.3"/>
<g ${TC} font-size="12"><text x="72" y="34">1</text><text x="102" y="64">2</text><text x="132" y="94">3</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="130">${t.board}</text></g></svg>`;};

/* Four dials, four scores for the same company */
const dial=(cx,cy,r,ang)=>`<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy}"/><path d="M${cx-r} ${cy} h${r*0.3}" stroke-width="1"/><path d="M${cx+r} ${cy} h${-r*0.3}" stroke-width="1"/><path d="M${cx} ${cy-r} v${r*0.3}" stroke-width="1"/></g><path d="M${cx} ${cy} L${(cx+r*0.78*Math.cos(ang)).toFixed(1)} ${(cy+r*0.78*Math.sin(ang)).toFixed(1)}" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.6" fill="currentColor"/>`;
const gauges=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${dial(48,96,30,-Math.PI*0.86)}${dial(116,96,30,-Math.PI*0.62)}${dial(184,96,30,-Math.PI*0.9)}${dial(252,96,30,-Math.PI*0.7)}
<path d="M20 140 H280" fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"/>
<g ${T} font-size="9" text-anchor="middle"><text x="48" y="160">MSCI</text><text x="116" y="160">S&amp;P</text><text x="184" y="160">ISS</text><text x="252" y="160">${t.sus}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="188">${t.same}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c5chain:BI(chain,{alt:"A chain of accountability",board:"Board",mgmt:"Management",ops:"Operations",up:"Information",down:"Accountability"},{alt:"Une chaîne de redevabilité",board:"Conseil",mgmt:"Direction",ops:"Opérations",up:"Information",down:"Redevabilité"}),
 c5table:BI(table,{alt:"A board table seen from above",exec:"4 executives",ned:"7 non-executives"},{alt:"Une table de conseil vue de dessus",exec:"4 exécutifs",ned:"7 non-exécutifs"}),
 c5gears:BI(gears,{alt:"Two meshing gears",board:"Board",com:"Committee"},{alt:"Deux engrenages",board:"Conseil",com:"Comité"}),
 c5shield:BI(shield,{alt:"A shield against a coin",coin:"£"},{alt:"Un bouclier face à une pièce",coin:"£"}),
 c5ruler:BI(ruler,{alt:"One graduated scale",money:"Money",climate:"Climate",chain:"Suppliers"},{alt:"Une seule échelle graduée",money:"Argent",climate:"Climat",chain:"Fournisseurs"}),
 c5fortress:BI(fortress,{alt:"Three nested walls",board:"Board"},{alt:"Trois enceintes imbriquées",board:"Conseil"}),
 c5gauges:BI(gauges,{alt:"Four dials for one company",sus:"SUS",same:"one company, four scores"},{alt:"Quatre cadrans pour une entreprise",sus:"SUS",same:"une entreprise, quatre notes"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c5:[
 ["c5m1l1",0,1,{l:"art",art:"c5chain",h:_("Who knows, who answers, who is paid","Qui sait, qui répond, qui est payé"),p:_("Information travels up the chain and accountability travels down. Break either direction and the board governs on paper only.","L’information remonte la chaîne et la redevabilité descend. Rompez l’un des deux sens et le conseil ne gouverne que sur le papier.")}],
 ["c5m1l2",0,1,{l:"art",art:"c5table",h:_("Eleven seats, seven independent","Onze sièges, sept indépendants"),p:_("Half the board excluding the chair must be independent: five of Hartfield’s ten. It has seven non-executives, but three of them sat with the CEO before he was appointed.","La moitié du conseil hors président doit être indépendante : cinq des dix sièges de Hartfield. Elle compte sept non-exécutifs, mais trois siégeaient avec le PDG avant sa nomination.")}],
 ["c5m2l1",0,0,{l:"art",art:"c5gears",h:_("A committee only works if it meshes","Un comité ne sert que s’il engrène"),p:_("The committee needs a written mandate, a reporting line to the full board and power to commission reviews. Without those teeth, it turns next to nothing.","Le comité a besoin d’un mandat écrit, d’une ligne de reporting vers le conseil plénier et du pouvoir de commander des revues. Sans ces dents, il tourne à vide.")}],
 ["c5m2l2",0,4,{l:"hero",kick:_("When an ESG metric changes behaviour","Quand un indicateur ESG change les comportements"),big:_("20–25 %","20 à 25 %"),sub:_("The share of variable pay at which missing an ESG target costs an executive something they would notice. At 5% the financial metrics drown it.","La part de rémunération variable à partir de laquelle manquer un objectif ESG coûte au dirigeant quelque chose de sensible. À 5 %, les indicateurs financiers l’écrasent.")}],
 ["c5m3l2",0,0,{l:"art",art:"c5shield",h:_("The defence is the procedures","La défense, ce sont les procédures"),p:_("Under section 7 the company answers for its agents. Only adequate procedures, proportionate, owned at the top and tested, keep the coin from reaching the shield.","Au titre de l’article 7, l’entreprise répond de ses agents. Seules des procédures adéquates, proportionnées, portées au sommet et testées empêchent la pièce d’atteindre le bouclier.")}],
 ["c5m3l3",0,0,{l:"hero",kick:_("How occupational fraud is first detected","Comment la fraude interne est d’abord détectée"),big:_("43 %","43 %"),sub:_("come from a tip, against 14% from internal audit. A silent hotline is not a clean company; it is an untested one.","proviennent d’un signalement, contre 14 % par l’audit interne. Un dispositif muet n’est pas une entreprise propre : c’est un dispositif jamais éprouvé.")}],
 ["c5m4l1",0,0,{l:"art",art:"c5ruler",h:_("One scale, or none","Une échelle, ou aucune"),p:_("A separate ESG register with its own scoring cannot be compared with financial risks, so it competes for money and board time from a weaker position.","Un registre ESG séparé, avec sa propre notation, ne peut pas se comparer aux risques financiers : il se bat pour l’argent et le temps du conseil en position de faiblesse.")}],
 ["c5m4l3",0,0,{l:"art",art:"c5fortress",h:_("Three lines, one accountability","Trois lignes, une redevabilité"),p:_("Operations own the risk, risk and compliance set the framework, internal audit tests it. The board receives assurance from all three and is not itself a line.","Les opérations portent le risque, les fonctions risques et conformité fixent le cadre, l’audit interne le teste. Le conseil reçoit l’assurance des trois et n’est pas lui-même une ligne.")}],
 ["c5m5l2",0,3,{l:"hero",kick:_("Under the UK Code","Selon le Code britannique"),big:_("20 %","20 %"),sub:_("A vote with 20% or more against obliges the company to say what it will do about it and report back within six months.","Un vote avec 20 % ou plus de contre oblige l’entreprise à dire ce qu’elle fera et à en rendre compte sous six mois.")}],
 ["c5m5l3",0,0,{l:"art",art:"c5gauges",h:_("Four dials, one company","Quatre cadrans, une entreprise"),p:_("The ratings disagree mostly on measurement, not on what matters. Read each one against its own method before treating a score as a verdict.","Les notations divergent surtout sur la mesure, pas sur ce qui compte. Lisez chacune selon sa propre méthode avant de prendre une note pour un verdict.")}]
]});
})();
