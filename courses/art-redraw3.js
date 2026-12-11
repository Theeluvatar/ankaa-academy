/* Third batch of redrawn engravings (review of 11 Dec 2026): ISO 9001 and circular economy drawings that were
   still schematic. Same keys as the originals; loaded after art-i9.js and art-ce.js. */
(function(){
const G="#B7791F", P="#FBF6EE", NV="#16203A";
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const th='fill="none" stroke="currentColor" stroke-width=".6" stroke-linecap="round"';
const H='fill="url(#hatch)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const tag=(x,y,w,txt,dark)=>`<rect x="${x-w/2}" y="${y-9}" width="${w}" height="16" rx="8" fill="${dark?NV:P}" stroke="${dark?G:"currentColor"}" stroke-width="${dark?1:.8}"/><text x="${x}" y="${y+2.5}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="7.6" fill="${dark?"#F3D58A":"currentColor"}">${txt}</text>`;
const person=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-22" r="5" fill="${P}" stroke="currentColor" stroke-width="1.1"/><path d="M-8 0 V-10 C-8 -15 -4 -16 0 -16 C4 -16 8 -15 8 -10 V0" fill="${P}" stroke="currentColor" stroke-width="1.1"/></g>`;

/* ISO 9001 principles: a temple of seven columns under one pediment, each column named */
const temple=t=>{let cols="";t.p.forEach((n,i)=>{const x=40+i*37;cols+=`<rect x="${x-8}" y="74" width="16" height="92" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M${x-4} 78 V162 M${x} 78 V162 M${x+4} 78 V162" ${th} opacity=".7"/><rect x="${x-11}" y="68" width="22" height="6" ${sw} ${H}/><rect x="${x-11}" y="166" width="22" height="5" ${sw}/>
 <circle cx="${x}" cy="60" r="0"/><text x="${x}" y="${i%2?194:186}" text-anchor="middle" ${T} font-size="6.8">${n}</text><path d="M${x} 177 V${i%2?186:179}" ${th} opacity="${i%2?.6:0}"/><text x="${x}" y="122" text-anchor="middle" ${TC} font-size="10" fill="${G}">${i+1}</text>`;});
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><path d="M20 62 L150 18 L280 62 Z" ${sw} ${H}/><path d="M38 58 L150 26 L262 58" ${th}/><rect x="16" y="62" width="268" height="7" ${sw}/>
<rect x="128" y="36" width="44" height="18" fill="${P}" stroke="${G}" stroke-width="1"/><path d="M134 41 H166 M134 45 H160 M134 49 H164" stroke="currentColor" stroke-width=".6"/>
${cols}<rect x="12" y="171" width="276" height="6" ${sw} ${H}/><rect x="6" y="177" width="288" height="0"/></svg>`;};

/* ISO 9001 process approach: a C-frame stamping press fed by a coil, parts into a crate, three supports hanging above */
const press=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 186 H292" ${sw}/><path d="M8 190 H292" ${th}/>
<g><circle cx="44" cy="140" r="26" fill="${P}" stroke="currentColor" stroke-width="1.3"/><circle cx="44" cy="140" r="20" ${th}/><circle cx="44" cy="140" r="14" ${th}/><circle cx="44" cy="140" r="5" ${sw} ${H}/><path d="M30 186 L44 140 L58 186" ${sw}/></g>
<path d="M60 128 C80 128 96 136 112 136 H128" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M60 131 C80 131 96 139 112 139 H128" ${th}/>
<g><path d="M120 186 V170 H200 V186" ${sw} ${H}/><path d="M184 170 V44 H130 V70 H150 V60 H172 V150 H184" fill="${P}" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M184 170 V44 H130 V70 H150 V60 H172 V150 H184 Z" ${H} opacity=".4"/>
<rect x="134" y="70" width="34" height="34" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M151 70 V104" ${th}/><rect x="136" y="104" width="30" height="12" ${sw} ${H}/>
<rect x="128" y="138" width="46" height="8" ${sw}/><rect x="132" y="146" width="40" height="24" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M188 60 a12 12 0 1 1 0 24" ${sw}/><circle cx="188" cy="72" r="3" fill="${G}"/></g>
<g><path d="M228 150 L272 150 L266 186 H234 Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M228 150 L272 150 L266 186 H234 Z" ${H} opacity=".35"/>
${[[240,146],[252,144],[262,147],[246,140]].map(([x,y])=>`<path d="M${x-6} ${y} h12 l-2 -4 h-8 z" fill="${P}" stroke="currentColor" stroke-width=".9"/>`).join("")}<path d="M200 140 C212 136 222 138 232 142" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 3"/></g>
${[[60,"people"],[150,"gauge"],[240,"doc"]].map(([x,k])=>`<path d="M${x} 6 V14" ${th}/><rect x="${x-14}" y="14" width="28" height="22" rx="2" fill="${P}" stroke="${G}" stroke-width="1"/>${k==="people"?`<circle cx="${x-4}" cy="22" r="3" ${sw}/><circle cx="${x+5}" cy="22" r="3" ${sw}/><path d="M${x-10} 32 c0 -5 12 -5 12 0 M${x-1} 32 c0 -5 12 -5 12 0" ${sw}/>`:k==="gauge"?`<path d="M${x-8} 31 a8 8 0 0 1 16 0" ${sw}/><path d="M${x} 31 l5 -6" stroke="${G}" stroke-width="1.4"/>`:`<path d="M${x-6} 18 h9 l4 4 v11 h-13 z" ${sw}/><path d="M${x-3} 26 h7 M${x-3} 29 h7" ${th}/>`}<path d="M${x} 36 V${k==="gauge"?44:58}" stroke="${G}" stroke-width=".9" stroke-dasharray="2 2"/>`).join("")}
<g ${T} font-size="8.5" text-anchor="middle"><text x="44" y="202">${t.a}</text><text x="160" y="202">${t.b}</text><text x="250" y="202">${t.c}</text></g>
</svg>`;

/* ISO 9001 management review: a board room in perspective, chairs, folders, a wall screen with the indicators */
const room=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 120 L60 92 H240 L290 120" ${th}/><path d="M60 92 V18 M240 92 V18" ${th}/>
<rect x="100" y="24" width="100" height="56" fill="${NV}" stroke="currentColor" stroke-width="1.2"/>
<path d="M110 66 L128 56 L144 60 L162 42 L186 48" fill="none" stroke="#F3D58A" stroke-width="1.4" stroke-linecap="round"/>${[116,134,152,170].map((x,i)=>`<rect x="${x}" y="${74-[8,12,6,14][i]}" width="8" height="${[8,12,6,14][i]}" fill="#9FB4D8" opacity=".8"/>`).join("")}<path d="M150 80 V92" ${sw}/>
<path d="M74 128 L106 104 H194 L226 128 Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M74 128 L106 104 H194 L226 128 Z" ${H} opacity=".25"/><path d="M74 128 V134 H226 V128" ${sw}/>
${[[118,112],[150,110],[182,112]].map(([x,y])=>`<path d="M${x-8} ${y} l14 -2 l2 6 l-14 2 z" fill="${P}" stroke="currentColor" stroke-width=".8"/>`).join("")}
${[[90,126,-1],[118,104,-1],[182,104,1],[210,126,1]].map(([x,y,sd],i)=>`<g><path d="M${x} ${y+10} v-14 h${sd*-12} v14" ${sw}/><path d="M${x} ${y-4} h${sd*-12}" ${sw} ${H}/></g>`).join("")}
${person(86,170,1.15)}${person(150,176,1.25)}${person(214,170,1.15)}
<path d="M70 172 C90 160 110 158 150 158 C190 158 210 160 230 172" ${th}/>
${tag(150,198,110,t.review,true)}
</svg>`;

/* ISO 9001 objectives: three archery targets; the arrows show where each indicator landed against its target */
const targets=t=>{const tg=(cx,lab,val,ax,ay)=>`<g><circle cx="${cx}" cy="96" r="36" fill="${P}" stroke="currentColor" stroke-width="1.3"/><circle cx="${cx}" cy="96" r="27" ${th}/><circle cx="${cx}" cy="96" r="18" ${sw} ${H}/><circle cx="${cx}" cy="96" r="9" fill="${G}" stroke="currentColor" stroke-width=".9"/>
 <path d="M${cx-22} 134 L${cx} 96 L${cx+22} 134" ${sw}/><path d="M${cx+ax} ${96+ay} l14 -14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M${cx+ax+11} ${96+ay-17} l5 -1 l-1 5 m-2 -6 l-2 -2 m6 6 l2 2" stroke="currentColor" stroke-width="1" fill="none"/><circle cx="${cx+ax}" cy="${96+ay}" r="1.8" fill="currentColor"/>
 <text x="${cx}" y="152" text-anchor="middle" ${T} font-size="8.5">${lab}</text><text x="${cx}" y="166" text-anchor="middle" ${TC} font-size="11" fill="${G}">${val}</text></g>`;
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${tg(56,t.a,t.va,22,-12)}${tg(150,t.b,t.vb,14,10)}${tg(244,t.c,t.vc,2,-3)}
<path d="M14 172 H286" ${sw}/>${tag(150,192,130,t.tgt,true)}</svg>`;};

/* ISO 9001 receiving dock: a lorry backed onto the dock, a pallet held at the yellow line, an inspector with a clipboard */
const dock=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 186 V40 H292" ${sw}/><path d="M150 40 L180 22 H292" ${sw}/><rect x="166" y="60" width="78" height="76" fill="${NV}" stroke="currentColor" stroke-width="1.2"/>${[0,1,2,3,4,5].map(i=>`<path d="M166 ${66+i*12} H244" stroke="#9FB4D8" stroke-width=".6"/>`).join("")}
<path d="M150 136 H292 V186" ${sw}/><path d="M150 136 H292 V186 H150 Z" ${H} opacity=".35"/><path d="M196 136 V186" stroke="${G}" stroke-width="2.4" stroke-dasharray="6 4"/>
<g><rect x="16" y="86" width="104" height="74" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M120 106 H146 V160 H120" fill="${P}" stroke="currentColor" stroke-width="1.3"/><rect x="124" y="110" width="16" height="16" ${sw} ${H}/>
<circle cx="40" cy="166" r="11" fill="${P}" stroke="currentColor" stroke-width="1.3"/><circle cx="40" cy="166" r="4" ${sw}/><circle cx="124" cy="166" r="11" fill="${P}" stroke="currentColor" stroke-width="1.3"/><circle cx="124" cy="166" r="4" ${sw}/><path d="M16 160 H146" ${sw}/>
<path d="M24 96 H112 M24 104 H112" ${th}/><path d="M30 124 H106 M30 132 H90" stroke="currentColor" stroke-width="1.6" opacity=".5"/></g>
<g><rect x="208" y="112" width="34" height="22" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M208 120 H242 M225 112 V134" ${th}/><path d="M206 134 H244 M208 136 V130 M242 136 V130" ${sw}/>
<rect x="232" y="100" width="20" height="12" rx="1" fill="#F3D58A" stroke="${G}" stroke-width="1" transform="rotate(10 242 106)"/></g>
${person(270,136,1.2)}<rect x="258" y="112" width="10" height="13" fill="${P}" stroke="currentColor" stroke-width=".9"/><path d="M260 116 h6 M260 119 h6" ${th}/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="80" y="198">${t.truck}</text><text x="236" y="198">${t.dock}</text></g>
</svg>`;

/* ISO 9001 process audit: a production line of five stations; the auditor's footsteps follow one part along the line */
const line=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 130 H290 M10 138 H290" ${sw}/>${Array.from({length:14},(_,i)=>`<circle cx="${18+i*20}" cy="134" r="3" ${sw}/>`).join("")}
${[0,1,2,3,4].map(i=>{const x=36+i*58;return `<g><rect x="${x-18}" y="84" width="36" height="40" fill="${P}" stroke="currentColor" stroke-width="1.2"/><rect x="${x-18}" y="84" width="36" height="40" ${H} opacity=".35"/><rect x="${x-10}" y="92" width="20" height="12" fill="${NV}" stroke="currentColor" stroke-width=".8"/><path d="M${x} 124 V130" ${sw}/>
<circle cx="${x}" cy="70" r="9" fill="${P}" stroke="${G}" stroke-width="1.1"/><text x="${x}" y="74" text-anchor="middle" ${TC} font-size="10" fill="${G}">${i+1}</text><path d="M${x} 79 V84" ${th}/></g>`;}).join("")}
<g transform="translate(118 122)"><circle r="6" fill="#F3D58A" stroke="currentColor" stroke-width="1"/>${Array.from({length:8},(_,i)=>`<rect x="-1.4" y="-9" width="2.8" height="3.4" fill="currentColor" transform="rotate(${i*45})"/>`).join("")}<circle r="2" fill="${P}" stroke="currentColor" stroke-width=".6"/></g>
${Array.from({length:12},(_,i)=>{const x=20+i*22,y=158+(i%2?6:0);return `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" transform="rotate(80 ${x} ${y})" fill="currentColor" opacity="${.25+i*.05}"/>`;}).join("")}
${person(276,172,1.1)}<rect x="264" y="148" width="9" height="12" fill="${P}" stroke="currentColor" stroke-width=".9"/>
<g opacity=".55"><rect x="16" y="14" width="44" height="34" rx="2" fill="${P}" stroke="currentColor" stroke-width="1"/><path d="M22 22 H54 M22 28 H48 M22 34 H54 M22 40 H44" ${th}/><path d="M12 10 L64 52" stroke="currentColor" stroke-width="1.2"/></g><text x="38" y="62" text-anchor="middle" ${T} font-size="7.5" opacity=".7">${t.check}</text>
${tag(170,196,150,t.follow,true)}
</svg>`;

/* Circular economy: a straight road from mine to landfill, and a loop around the product (repair, reuse, remanufacture, recycle) */
const loop=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 34 L30 14 L40 24 L50 10 L66 34 Z" ${sw} ${H}/><path d="M66 30 H226" ${sw}/><path d="M220 24 L230 30 L220 36" ${sw}/>
<g><rect x="114" y="14" width="26" height="20" ${sw} fill="${P}"/><path d="M118 14 V6 h5 v8" ${sw}/><path d="M121 4 c2 -3 6 -2 7 -5" ${th}/></g>
<g><path d="M240 20 H270 L266 40 H244 Z" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M236 20 H274" ${sw}/><path d="M250 26 V36 M256 26 V36 M262 26 V36" ${th}/></g>
<text x="150" y="54" text-anchor="middle" ${T} font-size="8.5">${t.linear}</text>
<circle cx="150" cy="128" r="52" fill="none" stroke="${G}" stroke-width="1.8"/><path d="M150 76 l7 -4 l-1 8" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M202 128 l4 7 l-8 -1" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M150 180 l-7 4 l1 -8" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M98 128 l-4 -7 l8 1" fill="none" stroke="${G}" stroke-width="1.6"/>
<g><rect x="132" y="112" width="36" height="30" rx="3" fill="${P}" stroke="currentColor" stroke-width="1.3"/><rect x="138" y="118" width="24" height="14" fill="${NV}"/><path d="M146 142 v6 h8 v-6" ${sw}/></g>
${[[150,76,"wrench"],[202,128,"hands"],[150,180,"gear"],[98,128,"recy"]].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="13" fill="${P}" stroke="currentColor" stroke-width="1.2"/>${k==="wrench"?`<path d="M${x-5} ${y+5} l7 -7 m0 0 a4 4 0 1 1 3 -3" ${sw}/>`:k==="hands"?`<path d="M${x-7} ${y+2} c3 -4 6 -4 7 0 c1 -4 4 -4 7 0" ${sw}/><path d="M${x-6} ${y+5} h12" ${th}/>`:k==="gear"?`<circle cx="${x}" cy="${y}" r="5" ${sw}/>${[0,1,2,3,4,5].map(i=>`<rect x="${x-1.2}" y="${y-8}" width="2.4" height="3" fill="currentColor" transform="rotate(${i*60} ${x} ${y})"/>`).join("")}`:`<path d="M${x-5} ${y+3} l3 -7 l3 5 M${x+6} ${y} l-3 5 h-6 M${x} ${y-6} h5 l2 4" ${sw}/>`}`).join("")}
<text x="150" y="204" text-anchor="middle" ${T} font-size="8.5">${t.circular}</text>
</svg>`;

/* Circular economy, extended producer responsibility: a crate goes from the factory to the home and comes back */
const crate=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-16" width="40" height="30" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M-20 -6 H20 M-20 4 H20" ${th}/><path d="M-20 -16 L20 14 M20 -16 L-20 14" stroke="currentColor" stroke-width=".9"/><path d="M-20 -16 L-12 -22 H28 L20 -16 M20 14 L28 8 V-22" ${sw}/><path d="M20 -16 L28 -22 V8 L20 14 Z" ${H}/></g>`;
const loopBox=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M8 160 H292" ${sw}/><path d="M8 164 H292" ${th}/>
<g><path d="M18 160 V96 L46 80 V96 L74 80 V96 L102 80 V160 Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M18 160 V96 L46 80 V96 L74 80 V96 L102 80 V160 Z" ${H} opacity=".35"/><rect x="28" y="58" width="10" height="30" ${sw}/><path d="M33 52 c3 -4 8 -3 9 -8 M36 46 c3 -3 7 -2 8 -6" ${th}/><rect x="46" y="124" width="22" height="36" fill="${NV}" stroke="currentColor" stroke-width="1"/></g>
<g><path d="M206 160 V110 L242 82 L278 110 V160 Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M200 114 L242 78 L284 114" ${sw}/><path d="M200 114 L242 78 L284 114 L278 110 L242 82 L206 110 Z" ${H}/><rect x="234" y="128" width="16" height="32" ${sw} ${H}/><rect x="214" y="118" width="14" height="12" ${sw}/><rect x="256" y="118" width="14" height="12" ${sw}/></g>
<path d="M110 100 C140 80 170 80 198 100" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M190 94 L198 100 L189 104" ${sw}/>${crate(154,76,.8)}
<path d="M198 140 C170 168 140 168 110 140" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="5 3"/><path d="M118 136 L110 140 L118 146" fill="none" stroke="${G}" stroke-width="1.6"/>${crate(154,150,.8)}
${tag(154,40,64,t.box,false)}${tag(154,186,74,t.back,true)}
</svg>`;

/* Circular economy, waste hierarchy: an inverted pyramid of five stone courses, widest and lightest at the top */
const pyramid=t=>{let o="";t.l.forEach((lab,i)=>{const y=24+i*30,w=250-i*44,x=150-w/2;o+=`<path d="M${x} ${y} H${x+w} L${x+w-22} ${y+26} H${x+22} Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/>${i?`<path d="M${x} ${y} H${x+w} L${x+w-22} ${y+26} H${x+22} Z" ${H} opacity="${.15+i*.2}"/>`:""}
 <path d="M${x+10} ${y+13} H${x+w-10}" ${th} opacity=".5"/><text x="150" y="${y+17}" text-anchor="middle" ${T} font-size="8.5">${lab}</text>`;});
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<path d="M16 24 V166" stroke="${G}" stroke-width="1.4"/><path d="M11 160 L16 168 L21 160" fill="none" stroke="${G}" stroke-width="1.4"/>
${tag(150,194,170,t.top,true)}</svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i9principles:BI(temple,{alt:"A temple of seven columns, one per quality management principle",p:["Customer","Leadership","People","Process","Improve","Evidence","Relations"]},{alt:"Un temple de sept colonnes, une par principe de management de la qualité",p:["Client","Leadership","Personnes","Processus","Amélioration","Preuves","Relations"]}),
 i9process:BI(press,{alt:"A coil feeding a stamping press, parts falling into a crate, people, measurement and documents hanging above",a:"coil",b:"press",c:"parts"},{alt:"Une bobine qui alimente une presse, les pièces qui tombent dans une caisse, personnes, mesure et documents au-dessus",a:"bobine",b:"presse",c:"pièces"}),
 i9review:BI(room,{alt:"A board room with the indicators on the wall screen",review:"management review"},{alt:"Une salle de direction avec les indicateurs à l’écran",review:"revue de direction"}),
 i9objectives:BI(targets,{alt:"Three targets showing where each indicator landed",a:"PPM",b:"on time",c:"first pass",va:"85 / 50",vb:"95% / 98%",vc:"97.5% / 97%",tgt:"actual / target"},{alt:"Trois cibles qui montrent où chaque indicateur est arrivé",a:"PPM",b:"à l’heure",c:"1er passage",va:"85 / 50",vb:"95 % / 98 %",vc:"97,5 % / 97 %",tgt:"réel / cible"}),
 i9dock:BI(dock,{alt:"A lorry at the receiving dock, a pallet held at the line, an inspector with a clipboard",truck:"delivery",dock:"inspection before the flow"},{alt:"Un camion au quai de réception, une palette retenue à la ligne, un contrôleur avec sa fiche",truck:"livraison",dock:"contrôle avant le flux"}),
 i9audit:BI(line,{alt:"Footsteps following one part along five stations of a production line",check:"clause by clause",follow:"follow the part, not the clause"},{alt:"Des pas qui suivent une pièce le long de cinq postes",check:"clause par clause",follow:"suivre la pièce, pas la clause"}),
 celoop:BI(loop,{alt:"A straight road from mine to landfill, and a loop of repair, reuse, remanufacture and recycling around a product",linear:"linear: take, make, discard",circular:"circular: the material comes back"},{alt:"Une route de la mine à la décharge, et une boucle de réparation, réemploi, remanufacture et recyclage autour d’un produit",linear:"linéaire : prendre, fabriquer, jeter",circular:"circulaire : la matière revient"}),
 cetake:BI(loopBox,{alt:"A crate travelling from the factory to a home and back",box:"product",back:"take-back"},{alt:"Une caisse qui va de l’usine à la maison et revient",box:"produit",back:"reprise"}),
 cehierarchy:BI(pyramid,{alt:"An inverted pyramid of five courses, prevention at the top",top:"prevention first, disposal last",l:["prevention","reuse","recycling","recovery","disposal"]},{alt:"Une pyramide inversée de cinq assises, la prévention en haut",top:"prévenir d’abord, éliminer en dernier",l:["prévention","réemploi","recyclage","valorisation","élimination"]})
});
})();
