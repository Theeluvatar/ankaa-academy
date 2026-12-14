/* Engraved illustrations (style B1) for course 3, carbon accounting and climate strategy.
   Same drawing grammar as art-c5.js: navy line work, fine hatching, gold accents, labels in both languages. Figures match the NovaCast case. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* The plant at the centre: scope 1 from its stacks, scope 2 down the power line, scope 3 along the road both ways */
const scopes=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 170 H286" ${sw}/>
<g ${sw}><path d="M118 170 V116 L142 100 V116 L166 100 V116 L190 100 V170 Z" ${H}/><rect x="126" y="68" width="10" height="44"/><rect x="172" y="76" width="10" height="36"/><rect x="146" y="138" width="16" height="32"/></g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M131 62 c-6 -8 6 -12 0 -22 c-5 -8 5 -12 1 -20"/><path d="M177 70 c-6 -8 6 -12 0 -20"/></g>
<g ${sw}><path d="M240 170 L252 84 L264 170"/><path d="M244 140 H260 M247 116 H257 M232 96 H272"/><path d="M232 96 C210 104 200 108 190 112"/></g>
<g ${sw}><rect x="22" y="146" width="40" height="18" rx="3"/><rect x="62" y="152" width="16" height="12" rx="2"/><circle cx="34" cy="168" r="4"/><circle cx="70" cy="168" r="4"/></g>
<g fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 3"><path d="M82 160 H112"/><path d="M196 160 H230"/></g>
<g ${T} font-size="9.5" text-anchor="middle"><text x="152" y="22">${t.s1}</text><text x="252" y="70">${t.s2}</text><text x="48" y="136">${t.s3up}</text><text x="230" y="196">${t.s3down}</text></g>
</svg>`;

/* Two dials on one meter: the same electricity, two scope 2 figures */
const meter=t=>{const dial=(cx,v,max,lab,val)=>{const a=Math.PI*(1-v/max),x=cx+42*Math.cos(a),y=118-42*Math.sin(a);let ticks="";for(let i=0;i<=10;i++){const b=Math.PI*(1-i/10),r1=48,r2=i%5?52:56;ticks+=`<path d="M${(cx+r1*Math.cos(b)).toFixed(1)} ${(118-r1*Math.sin(b)).toFixed(1)} L${(cx+r2*Math.cos(b)).toFixed(1)} ${(118-r2*Math.sin(b)).toFixed(1)}"/>`;}
 return `<g ${sw}><path d="M${cx-48} 118 A48 48 0 0 1 ${cx+48} 118"/>${ticks}</g><path d="M${cx} 118 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/><circle cx="${cx}" cy="118" r="4" fill="${G}"/><text x="${cx}" y="140" ${T} font-size="9.5" text-anchor="middle">${lab}</text><text x="${cx}" y="160" ${TC} font-size="17" text-anchor="middle">${val}</text>`;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="14" y="40" width="272" height="134" rx="12" ${sw}/><rect x="20" y="46" width="260" height="122" rx="9" fill="none" stroke="currentColor" stroke-width=".6" opacity=".5"/>
${dial(85,2880,3200,t.loc,t.lv)}${dial(215,1650,3200,t.mkt,t.mv)}
<path d="M150 58 V160" stroke="currentColor" stroke-width=".7" stroke-dasharray="2 3" opacity=".6"/>
<text x="150" y="28" ${T} font-size="9.5" text-anchor="middle">${t.top}</text>
<text x="150" y="196" ${T} font-size="8.5" text-anchor="middle" opacity=".75">${t.unit}</text></svg>`;};

/* The iceberg: what sits above the waterline is the part a plant can see */
const iceberg=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M126 62 L142 40 L156 50 L170 36 L184 62 Z" ${sw}/>
<path d="M10 62 H290" stroke="${G}" stroke-width="1.4"/><g fill="none" stroke="${G}" stroke-width=".8" opacity=".7"><path d="M20 70 q8 -4 16 0 t16 0"/><path d="M234 70 q8 -4 16 0 t16 0"/></g>
<path d="M126 62 L92 96 L80 140 L104 182 L150 198 L204 180 L226 132 L208 88 L184 62 Z" ${sw} ${H}/>
<g ${T} font-size="9.5"><text x="196" y="40">${t.top}</text><text x="234" y="150">${t.bottom}</text></g>
<g ${TC} font-size="20" text-anchor="middle"><text x="96" y="44">8 %</text><text x="154" y="132">92 %</text></g><path d="M108 40 L128 50" fill="none" stroke="currentColor" stroke-width=".8"/>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M190 42 L176 46"/><path d="M232 146 L216 140"/></g></svg>`;

/* A melting ladle and the recycled loop that cuts the factor */
const ladle=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 70 H120 L112 120 Q80 134 48 120 Z" ${H}/><path d="M120 76 L150 64"/><path d="M40 76 L26 70"/></g>
<path d="M112 104 C126 112 130 130 128 150" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/>
<g ${sw}><path d="M100 158 L156 158 L148 172 L108 172 Z"/><path d="M110 150 L150 150 L156 158 M100 158 L110 150"/></g>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M190 118 A40 40 0 1 1 262 128"/><path d="M256 120 l6 8 l-9 4"/></g>
<g ${sw}><path d="M212 92 h20 v18 h-20z"/><path d="M216 98 h12 M216 104 h8"/></g>
<g ${T} font-size="9.5" text-anchor="middle"><text x="80" y="48">${t.primary}</text><text x="230" y="48">${t.recycled}</text></g>
<g ${TC} font-size="18" text-anchor="middle"><text x="80" y="198">${t.a}</text><text x="230" y="198">${t.b}</text></g>
<text x="150" y="198" ${T} font-size="8" text-anchor="middle" opacity=".75">${t.unit}</text></svg>`;

/* The staircase down: each step needs a named lever */
const stairs=t=>{const P=[[30,40,"2022",t.v[0]],[110,92,"2032",t.v[1]],[180,138,"2040",t.v[2]],[250,170,"2045","≈4"]];let s="",lab="";
 P.forEach(([x,y,yr,v],i)=>{const nx=i<3?P[i+1][0]:286;s+=`${i?"V"+y:"M"+x+" "+y} H${nx} `;lab+=`<text x="${x+4}" y="${y-6}" ${T} font-size="9">${yr}</text><text x="${x+4}" y="${y+16}" ${TC} font-size="14">${v}</text>`;});
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="${s}V194 H30 Z" ${sw} ${H}/>${lab}
<path d="M40 30 C120 40 200 110 270 156" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M262 150 l10 8 l-12 2" fill="none" stroke="${G}" stroke-width="1.4"/>
<text x="286" y="24" ${T} font-size="8.5" text-anchor="end" opacity=".75">${t.unit}</text></svg>`;};

/* Two pans: avoided tonnes cannot balance residual tonnes; only removals can */
const scales=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M150 40 V180"/><path d="M118 186 H182"/><path d="M60 64 L240 52"/><circle cx="150" cy="58" r="5"/></g>
<g ${sw}><path d="M60 64 L36 114 M60 64 L84 114"/><path d="M28 114 H92 Q60 132 28 114 Z" ${H}/><path d="M240 52 L216 102 M240 52 L264 102"/><path d="M208 102 H272 Q240 120 208 102 Z"/></g>
<g ${sw}><path d="M48 112 c0 -14 8 -20 12 -26 c4 6 12 12 12 26"/><path d="M60 86 V112"/></g>
<g ${sw}><rect x="226" y="80" width="28" height="20" rx="3" ${H}/><path d="M240 70 V80" stroke="${G}"/></g>
<g ${T} font-size="9.5" text-anchor="middle"><text x="60" y="152">${t.left}</text><text x="240" y="140">${t.right}</text></g>
<g ${T} font-size="8.5" text-anchor="middle" fill="${G}"><text x="60" y="166">${t.lnote}</text><text x="240" y="154">${t.rnote}</text></g></svg>`;

/* A fork in the road: two plausible futures, one strategy tested against both */
const fork=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M130 200 L140 130 Q146 100 110 64 L70 26"/><path d="M170 200 L160 130 Q154 100 190 64 L230 26"/><path d="M150 196 V182 M150 170 V156 M150 144 V134"/></g>
<path d="M140 130 Q146 100 110 64 L70 26 L96 26 L126 60 Q150 84 150 104 Q150 84 174 60 L204 26 L230 26 L190 64 Q154 100 160 130 Z" ${H} stroke="none" opacity=".7"/>
<g ${sw}><circle cx="64" cy="18" r="10"/></g><path d="M64 13 v10 M59 18 h10" stroke="${G}" stroke-width="1.4"/>
<g ${sw}><path d="M228 22 c0 -8 12 -8 12 0 v14 a8 8 0 1 1 -12 0 Z"/></g><path d="M234 28 v10" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="9.5"><text x="14" y="150">${t.left}</text><text x="286" y="150" text-anchor="end">${t.right}</text></g>
<g ${T} font-size="8.5" fill="${G}"><text x="14" y="164">${t.lnote}</text><text x="286" y="164" text-anchor="end">${t.rnote}</text></g>
<text x="150" y="208" ${T} font-size="9" text-anchor="middle">${t.you}</text></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c3scopes:BI(scopes,{alt:"A plant with its three scopes",s1:"Scope 1: own combustion",s2:"Scope 2: power",s3up:"Scope 3 upstream",s3down:"Scope 3 downstream",plant:"NovaCast"},{alt:"Une usine et ses trois scopes",s1:"Scope 1 : combustion propre",s2:"Scope 2 : électricité",s3up:"Scope 3 amont",s3down:"Scope 3 aval",plant:"NovaCast"}),
 c3meter:BI(meter,{alt:"One meter, two readings",top:"Same 8,000 MWh, two methods",loc:"Location-based",mkt:"Market-based",lv:"2,880 t",mv:"1,650 t",unit:"tonnes CO₂e, NovaCast"},{alt:"Un compteur, deux lectures",top:"Mêmes 8 000 MWh, deux méthodes",loc:"Localisation",mkt:"Marché",lv:"2 880 t",mv:"1 650 t",unit:"tonnes CO₂e, NovaCast"}),
 c3iceberg:BI(iceberg,{alt:"An iceberg of emissions",top:"Scopes 1 and 2",bottom:"Scope 3"},{alt:"Un iceberg d’émissions",top:"Scopes 1 et 2",bottom:"Scope 3"}),
 c3ladle:BI(ladle,{alt:"A ladle of molten aluminium and a recycling loop",primary:"Current mix",recycled:"Recycled ingot",unit:"t CO₂e per t",a:"3.94",b:"0.6"},{alt:"Une poche d’aluminium et une boucle de recyclage",primary:"Mix actuel",recycled:"Lingot recyclé",unit:"t CO₂e par t",a:"3,94",b:"0,6"}),
 c3stairs:BI(stairs,{alt:"A staircase down to net zero",unit:"thousand t CO₂e",v:["45.6","31.5","13.5"]},{alt:"Un escalier vers le zéro net",unit:"milliers de t CO₂e",v:["45,6","31,5","13,5"]}),
 c3scales:BI(scales,{alt:"A balance of avoidance against removal",left:"Avoidance credit",right:"Removal",lnote:"no weight on residuals",rnote:"can neutralise"},{alt:"Une balance entre évitement et absorption",left:"Crédit d’évitement",right:"Absorption",lnote:"ne pèse pas sur le résiduel",rnote:"peut neutraliser"}),
 c3fork:BI(fork,{alt:"A road forking into two futures",left:"1.5 °C, orderly",right:"3 °C or more",lnote:"carbon costs",rnote:"floods, heat",you:"Today’s plan"},{alt:"Une route qui bifurque vers deux futurs",left:"1,5 °C, ordonné",right:"3 °C ou plus",lnote:"coût du carbone",rnote:"crues, chaleur",you:"Le plan actuel"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c3:[
 ["c3m2l1",0,1,{l:"art",art:"c3scopes",h:_("One plant, three scopes","Une usine, trois scopes"),p:_("What burns on site is scope 1, the power it buys is scope 2, and everything that travels along the road before and after the plant is scope 3.","Ce qui brûle sur le site relève du scope 1, l’électricité achetée du scope 2, et tout ce qui circule sur la route avant et après l’usine du scope 3.")}],
 ["c3m2l3",0,1,{l:"art",art:"c3meter",h:_("Same electrons, two figures","Mêmes électrons, deux chiffres"),p:_("The grid average gives 2,880 t. The solar PPA and the residual mix give 1,650 t. Both are reported; neither replaces the other.","La moyenne du réseau donne 2 880 t. Le PPA solaire et le mix résiduel donnent 1 650 t. Les deux sont publiés ; aucun ne remplace l’autre.")}],
 ["c3m3l1",0,1,{l:"art",art:"c3iceberg",h:_("The part above the water","La partie émergée"),p:_("NovaCast’s plants emit about 3,600 t. Its value chain emits about 42,000 t. A strategy built on the visible tip misses nine tenths of the problem.","Les usines de NovaCast émettent environ 3 600 t. Sa chaîne de valeur, environ 42 000 t. Une stratégie bâtie sur la pointe visible manque les neuf dixièmes du problème.")}],
 ["c3m4l1",0,4,{l:"art",art:"c3stairs",h:_("Every step needs a lever","Chaque marche demande un levier"),p:_("From 45,600 t in 2022 to a residual of about 4,000 t in 2045. A step down without a named lever, owner and budget is a hope, not a plan.","De 45 600 t en 2022 à un résiduel d’environ 4 000 t en 2045. Une marche sans levier nommé, sans responsable ni budget est un espoir, pas un plan.")}],
 ["c3m4l2",0,2,{l:"art",art:"c3ladle",h:_("Where the tonnes melt","Là où fondent les tonnes"),p:_("Every tonne of ingot moved from the current mix to post-consumer recycled metal removes more than three tonnes of CO₂e from category 1.","Chaque tonne de lingot qui passe du mix actuel au métal recyclé post-consommation retire plus de trois tonnes de CO₂e à la catégorie 1.")}],
 ["c3m4l3",0,2,{l:"art",art:"c3scales",h:_("What can balance a residual tonne","Ce qui peut équilibrer une tonne résiduelle"),p:_("A credit for emissions avoided elsewhere does not take anything out of the air. Only a durable removal can sit against a tonne that is still emitted.","Un crédit pour des émissions évitées ailleurs ne retire rien de l’air. Seule une absorption durable peut faire face à une tonne encore émise.")}],
 ["c3m5l2",0,1,{l:"art",art:"c3fork",h:_("Two futures, one plan","Deux futurs, un plan"),p:_("Scenario analysis does not pick the likely road. It checks whether today’s plan still works on both.","L’analyse de scénarios ne choisit pas la route probable. Elle vérifie que le plan actuel tient sur les deux.")}]
]});
})();
