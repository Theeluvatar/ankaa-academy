/* Second batch of redrawn engravings (review of 10 Dec 2026): drawings of GRI 1, GRI 2, GRI 5 and course 9 that were
   boxes, lines or checklists. Same keys as the originals; loaded after art-g1/g2/g5/c9.js. */
(function(){
const G="#B7791F", P="#FBF6EE", NV="#16203A";
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const th='fill="none" stroke="currentColor" stroke-width=".6" stroke-linecap="round"';
const H='fill="url(#hatch)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const tag=(x,y,w,txt,dark)=>`<rect x="${x-w/2}" y="${y-9}" width="${w}" height="16" rx="8" fill="${dark?NV:P}" stroke="${dark?G:"currentColor"}" stroke-width="${dark?1:.8}"/><text x="${x}" y="${y+2.5}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="7.6" fill="${dark?"#F3D58A":"currentColor"}">${txt}</text>`;
const stones=(x,y,w,h,g)=>{let o="";for(let yy=y+g,k=0;yy<y+h;yy+=g,k++){o+=`M${x} ${yy}H${x+w}`;for(let xx=x+(k%2?9:18);xx<x+w-3;xx+=18)o+=`M${xx} ${yy-g}V${yy}`;}return `<path d="${o}" ${th} opacity=".55"/>`;};

/* GRI 1: four reasons for omission = a facade with four shuttered windows, each named */
const facade=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 46 L150 14 L270 46 Z" ${sw} ${H}/><rect x="30" y="46" width="240" height="150" ${sw}/>${stones(30,46,240,150,12)}
<path d="M22 196 H278" ${sw}/><path d="M22 200 H278" ${th}/>
${[0,1,2,3].map(i=>{const x=46+i*56;return `<g><rect x="${x}" y="66" width="40" height="52" fill="${P}" stroke="currentColor" stroke-width="1.3"/><path d="M${x+20} 66 V118 M${x} 92 H${x+40}" ${th}/>
<path d="M${x} 66 L${x-12} 70 V114 L${x} 118 Z" ${sw} ${H}/><path d="M${x+40} 66 L${x+52} 70 V114 L${x+40} 118 Z" ${sw} ${H}/>
<path d="M${x-4} 120 H${x+44}" ${sw}/><circle cx="${x+20}" cy="56" r="7" fill="${P}" stroke="${G}" stroke-width="1.2"/><text x="${x+20}" y="59.5" text-anchor="middle" ${TC} font-size="10" fill="${G}">${i+1}</text>
<rect x="${x-8}" y="130" width="56" height="30" rx="2" fill="${P}" stroke="currentColor" stroke-width=".9"/></g>`;}).join("")}
${t.r.map((r,i)=>{const x=66+i*56;const parts=r.split("|");return `<text x="${x}" y="${parts[1]?142:148}" text-anchor="middle" ${T} font-size="7.4">${parts[0]}</text>${parts[1]?`<text x="${x}" y="152" text-anchor="middle" ${T} font-size="7.4">${parts[1]}</text>`:""}`;}).join("")}
<path d="M138 196 V176 a12 12 0 0 1 24 0 V196 Z" ${sw} ${H}/>
</svg>`;

/* GRI 1: GRI 2 = thirty disclosures in five sections, shown as five books of proportional thickness */
const books=t=>{const W=[5,3,13,7,2];let x=46,o="";W.forEach((n,i)=>{const w=n*6.4+8,h=[96,84,110,92,78][i],y=172-h;
 o+=`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${P}" stroke="currentColor" stroke-width="1.3"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${H} opacity=".55"/>
 <path d="M${x} ${y+12} H${x+w} M${x} ${y+h-12} H${x+w}" ${th}/><path d="M${x} ${y+15} H${x+w} M${x} ${y+h-15} H${x+w}" ${th}/>
 <rect x="${x+w/2-9}" y="${y+h/2-14}" width="18" height="28" rx="2" fill="${P}" stroke="${G}" stroke-width="1"/>
 <text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" ${TC} font-size="14" fill="${G}">${n}</text>
 <text x="${x+w/2}" y="186" text-anchor="middle" ${T} font-size="7">${t.s[i]}</text></g>`;x+=w+4;});
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M34 172 H262" ${sw}/><path d="M34 176 H262" ${th}/>${o}
<g><path d="M${x+2} 172 L${x+22} 92 L${x+30} 94 L${x+12} 172 Z" ${sw} ${H}/></g>
<text x="150" y="28" text-anchor="middle" ${TC} font-size="26" fill="${G}">${t.total}</text><text x="150" y="42" text-anchor="middle" ${T} font-size="8.5">${t.disc}</text>
</svg>`;};

/* GRI 1: a long scroll of topics cut down to a short card of material topics */
const scroll=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 22 H118 V176 C118 190 106 196 96 192 H52" ${sw}/><path d="M40 22 C30 22 30 36 40 36 H48" ${sw}/><path d="M52 192 C42 196 34 186 40 178 C46 170 58 176 52 192" ${sw} ${H}/>
<path d="M40 22 C48 22 48 36 40 36" ${sw}/>
${Array.from({length:17},(_,i)=>`<path d="M54 ${46+i*8} H${104-((i*13)%22)}" ${th} stroke-width="${[2,6,11].includes(i)?1.8:.7}" ${[2,6,11].includes(i)?`stroke="${G}"`:""}/>`).join("")}
<path d="M126 104 C150 96 166 96 186 104" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/><path d="M180 98 L188 104 L180 110" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M140 120 l8 -8 l8 8 l-8 8 z" fill="none" stroke="currentColor" stroke-width="1"/><path d="M144 116 l8 -8" ${th}/>
<g><rect x="196" y="66" width="80" height="78" rx="3" fill="${P}" stroke="currentColor" stroke-width="1.3"/><rect x="200" y="70" width="72" height="70" rx="2" fill="none" stroke="${G}" stroke-width=".6"/>
${[0,1,2].map(i=>`<circle cx="210" cy="${90+i*18}" r="3" fill="${G}"/><path d="M218 ${90+i*18} H${262-i*6}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`).join("")}
<path d="M276 70 l6 4 v74 l-6 -4 z" ${sw} ${H}/></g>
<text x="236" y="162" text-anchor="middle" ${T} font-size="8.5">${t.keep}</text>
</svg>`;

/* GRI 2: severity = three engraved dials on one panel, scale, scope, irremediable */
const dials=t=>{const d=(cx,ang,lab)=>{let ticks="";for(let k=0;k<=10;k++){const a=Math.PI*(1+k/10);ticks+=`M${(cx+Math.cos(a)*30).toFixed(1)} ${(96+Math.sin(a)*30).toFixed(1)} L${(cx+Math.cos(a)*(k%5?26:23)).toFixed(1)} ${(96+Math.sin(a)*(k%5?26:23)).toFixed(1)}`;}
 const na=Math.PI*(1+ang);return `<g><circle cx="${cx}" cy="96" r="38" fill="${P}" stroke="currentColor" stroke-width="1.3"/><circle cx="${cx}" cy="96" r="34" fill="none" stroke="currentColor" stroke-width=".6"/>
 <path d="M${cx-34} 96 A34 34 0 0 1 ${cx+34} 96 L${cx+34} 106 L${cx-34} 106 Z" ${H} opacity=".35"/>
 <path d="${ticks}" stroke="currentColor" stroke-width=".9"/><path d="M${(cx+Math.cos(Math.PI*1.7)*30).toFixed(1)} ${(96+Math.sin(Math.PI*1.7)*30).toFixed(1)} A30 30 0 0 1 ${cx+30} 96" fill="none" stroke="${G}" stroke-width="2.4"/>
 <path d="M${cx} 96 L${(cx+Math.cos(na)*27).toFixed(1)} ${(96+Math.sin(na)*27).toFixed(1)}" stroke="${G}" stroke-width="2" stroke-linecap="round"/><circle cx="${cx}" cy="96" r="3.5" fill="currentColor"/>
 <text x="${cx}" y="150" text-anchor="middle" ${T} font-size="8.5">${lab}</text></g>`;};
 return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="14" y="44" width="272" height="118" rx="10" ${sw}/><rect x="14" y="44" width="272" height="118" rx="10" ${H} opacity=".35"/>
${[20,280].map(x=>[54,152].map(y=>`<circle cx="${x}" cy="${y}" r="2" fill="none" stroke="currentColor" stroke-width=".8"/>`).join("")).join("")}
${d(60,.72,t.d[0])}${d(150,.84,t.d[1])}${d(240,.95,t.d[2])}
${tag(150,186,90,t.total,true)}<path d="M150 162 V176" stroke="${G}" stroke-width="1" stroke-dasharray="2 2"/>
</svg>`;};

/* GRI 2: a grievance mechanism people use = a wooden box on a post, a letter going in, eight checks on its plate */
const gbox=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M136 120 V196 M164 120 V196" ${sw}/><path d="M136 120 H164 V196 H136 Z" ${H}/><path d="M118 196 H182" ${sw}/>
<path d="M92 50 L150 34 L208 50 Z" ${sw} ${H}/>
<rect x="96" y="50" width="108" height="72" fill="${P}" stroke="currentColor" stroke-width="1.3"/>
<path d="M96 68 H204 M96 86 H204 M96 104 H204" ${th}/><path d="M130 50 V68 M170 68 V86 M120 86 V104 M180 104 V122" ${th}/>
<rect x="124" y="58" width="52" height="6" rx="3" fill="${NV}" stroke="currentColor" stroke-width="1"/>
<g transform="rotate(-18 150 40)"><rect x="132" y="22" width="40" height="26" rx="1.5" fill="${P}" stroke="currentColor" stroke-width="1.1"/><path d="M132 22 L152 37 L172 22" fill="none" stroke="currentColor" stroke-width="1"/></g>
<rect x="114" y="76" width="72" height="38" rx="3" fill="${P}" stroke="${G}" stroke-width="1.2"/>
${Array.from({length:8},(_,i)=>{const x=124+(i%4)*17,y=88+Math.floor(i/4)*14;return `<path d="M${x-4} ${y} l3 3 l6 -7" fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;}).join("")}
<path d="M204 112 h10 v8 h-10" ${sw}/><circle cx="214" cy="124" r="5" ${sw}/>
<text x="150" y="208" text-anchor="middle" ${T} font-size="0"> </text>
${tag(232,170,118,t.eight,true)}
</svg>`;

/* GRI 5: three levels of text in a standard = an open book with three kinds of line, named in the margin */
const book=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 40 C70 30 120 32 150 46 C180 32 230 30 270 40 V176 C230 166 180 168 150 182 C120 168 70 166 30 176 Z" fill="${P}" stroke="currentColor" stroke-width="1.3"/>
<path d="M150 46 V182" ${sw}/><path d="M26 44 V180 C70 170 120 172 150 186 C180 172 230 170 274 180 V44" ${sw}/>
<path d="M150 46 C144 120 144 150 150 182 C156 150 156 120 150 46" ${H} opacity=".6"/>
<path d="M44 66 H134" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M44 74 H122" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M44 80 H134" stroke="${G}" stroke-width="1.2"/>
<path d="M44 100 H134 M44 108 H118" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="5 3"/>
<path d="M44 128 H134 M44 135 H128 M44 142 H134 M44 149 H112" ${th} opacity=".8"/>
${[0,1,2,3,4,5,6,7].map(i=>`<path d="M166 ${62+i*12} H${256-((i*17)%30)}" ${th} opacity=".7"/>`).join("")}
${tag(214,74,84,t.a,true)}${tag(214,104,96,t.b,false)}${tag(214,138,70,t.c,false)}
<path d="M136 70 C150 70 160 74 172 74" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="2 2"/><path d="M136 104 H166" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 2"/><path d="M136 138 H179" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 2"/>
</svg>`;

/* Course 9: from values to value = a road climbing past four milestones */
const road=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 196 C70 190 90 160 130 150 S200 120 230 90 S270 50 292 40" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" opacity=".12"/>
<path d="M10 192 C70 186 90 156 130 146 S200 116 230 86 S270 46 292 36" ${sw}/><path d="M10 200 C70 194 92 164 132 154 S204 124 234 94 S274 54 296 44" ${sw}/>
<path d="M12 190 C70 184 92 160 132 150" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="3 5"/>
<g><path d="M40 176 V148 M76 168 V146" ${sw}/><path d="M36 150 H80" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M38 150 h6 M50 150 h6 M62 150 h6 M74 150 h4" stroke="${P}" stroke-width="5"/></g>
<g><rect x="108" y="122" width="16" height="14" ${sw} ${H}/><rect x="124" y="114" width="16" height="22" fill="${P}" stroke="currentColor" stroke-width="1.3"/><rect x="140" y="126" width="16" height="10" ${sw} ${H}/><text x="132" y="128" text-anchor="middle" ${TC} font-size="10" fill="${G}">1</text></g>
<g transform="translate(196 88)"><circle r="13" fill="${P}" stroke="currentColor" stroke-width="1.3"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<rect x="-2.5" y="-17" width="5" height="5" fill="currentColor" transform="rotate(${i*45})"/>`;}).join("")}<circle r="4" ${sw}/><g transform="translate(20 -10)"><circle r="8" fill="${P}" stroke="${G}" stroke-width="1.2"/><circle r="2.5" fill="none" stroke="${G}" stroke-width="1"/></g></g>
<g transform="translate(262 40)"><path d="M0 0 C-2 -10 2 -18 0 -26" ${sw}/><path d="M0 -12 C-9 -12 -14 -18 -15 -26 C-6 -25 -1 -20 0 -12" fill="${P}" stroke="currentColor" stroke-width="1.1"/><path d="M0 -18 C6 -24 13 -26 18 -24 C14 -17 7 -15 0 -18" fill="${P}" stroke="${G}" stroke-width="1.1"/><ellipse cx="0" cy="2" rx="12" ry="3" ${H}/></g>
${tag(58,128,70,t.a,false)}${tag(132,100,74,t.b,false)}${tag(196,60,74,t.c,false)}${tag(244,10,58,t.d,true)}
<text x="20" y="40" ${T} font-size="8" fill="${G}">${t.arrow} →</text><path d="M20 46 C60 46 90 40 120 30" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/>
</svg>`;

/* Course 9: green bond = coins pouring into a fenced field with a wind turbine and solar panels */
const fenced=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M90 178 L150 146 L270 160 L210 196 Z" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M90 178 L150 146 L270 160 L210 196 Z" ${H} opacity=".35"/>
${[[90,178],[120,162],[150,146],[190,151],[230,155],[270,160],[240,178],[210,196],[170,190],[130,184]].map(([x,y])=>`<path d="M${x} ${y} V${y-18}" ${sw}/><path d="M${x-2} ${y-18} h4" ${sw}/>`).join("")}
<path d="M90 166 L150 134 L270 148 L210 184 Z M90 172 L150 140 L270 154 L210 190 Z" fill="none" stroke="currentColor" stroke-width=".9"/>
<g transform="translate(196 150)"><path d="M-2 0 L-1 -70 H1 L2 0 Z" ${sw} ${H}/><circle cx="0" cy="-70" r="3" fill="${P}" stroke="currentColor" stroke-width="1"/>
<path d="M0 -70 L-4 -104 L1 -72 Z M0 -70 L30 -56 L2 -67 Z M0 -70 L-28 -54 L-1 -67 Z" fill="${P}" stroke="currentColor" stroke-width="1"/></g>
${[0,1,2].map(i=>`<g transform="translate(${140+i*26} ${170+i*-2}) skewX(-20)"><rect x="0" y="-12" width="22" height="12" fill="${NV}" stroke="currentColor" stroke-width=".9"/><path d="M7 -12 V0 M15 -12 V0 M0 -6 H22" stroke="#9FB4D8" stroke-width=".5"/></g>`).join("")}
<g><path d="M28 34 h40 a6 6 0 0 1 6 6 v16 h-52 v-16 a6 6 0 0 1 6 -6 z" fill="${P}" stroke="currentColor" stroke-width="1.2"/><path d="M22 56 H74" ${sw}/><text x="48" y="50" text-anchor="middle" ${TC} font-size="13" fill="${G}">€ $</text></g>
${[[70,70],[84,86],[96,102],[108,118],[120,132]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="${i%2?2.5:5}" fill="#E8C66E" stroke="${G}" stroke-width=".9"/>`).join("")}
${tag(232,112,70,t.project,false)}${tag(72,196,110,t.ring,true)}
</svg>`;

/* Course 9: sustainability-linked bond = a certificate with coupons; the next coupon is stamped +0.25% because the target was missed */
const certificate=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="18" y="26" width="160" height="150" fill="${P}" stroke="currentColor" stroke-width="1.3"/><rect x="24" y="32" width="148" height="138" fill="none" stroke="${G}" stroke-width=".7"/>
<path d="M24 32 h148 v138 h-148 z" ${H} opacity=".18"/>
<text x="98" y="56" text-anchor="middle" ${TC} font-size="13" fill="currentColor">BOND</text><path d="M44 64 H152 M50 72 H146" ${th}/>
<path d="M40 92 H156 M40 100 H140 M40 108 H150 M40 116 H132" ${th} opacity=".8"/>
<circle cx="70" cy="146" r="14" fill="none" stroke="${G}" stroke-width="1.2"/><circle cx="70" cy="146" r="10" ${H}/><path d="M110 150 C120 140 126 154 138 144 C144 140 150 146 156 142" fill="none" stroke="currentColor" stroke-width="1"/>
${[0,1,2,3].map(i=>{const y=26+i*38, last=i===3;return `<g><rect x="184" y="${y}" width="56" height="34" fill="${P}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="${i?"0":"0"}"/><path d="M180 ${y} V${y+34}" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 2"/>
<text x="212" y="${y+15}" text-anchor="middle" ${T} font-size="7.5">${t.flat}</text><text x="212" y="${y+26}" text-anchor="middle" ${TC} font-size="10" fill="${last?G:"currentColor"}">${last?t.step:"–"}</text>${last?`<rect x="187" y="${y+3}" width="50" height="28" fill="none" stroke="${G}" stroke-width="1.6" transform="rotate(-6 212 ${y+17})"/>`:""}</g>`;}).join("")}
<g transform="translate(266 70)"><circle r="20" fill="${P}" stroke="currentColor" stroke-width="1.2"/><circle r="13" fill="none" stroke="currentColor" stroke-width="1"/><circle r="6" fill="${G}" stroke="currentColor" stroke-width=".8"/>
<path d="M-26 -30 L14 -24" stroke="currentColor" stroke-width="1.2"/><path d="M14 -24 l-6 -4 m6 4 l-5 4" stroke="currentColor" stroke-width="1.2" fill="none"/></g>
${tag(266,108,62,t.miss,true)}<path d="M266 116 C266 150 250 160 240 160" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/><path d="M244 156 l-5 4 l6 2" fill="none" stroke="${G}" stroke-width="1"/>
</svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g1reasons:BI(facade,{alt:"A facade with four shuttered windows, one per reason for omission",r:["not|applicable","legal|prohibition","confiden-|tiality","information|unavailable"]},{alt:"Une façade à quatre fenêtres à volets, une par motif d’omission",r:["sans|objet","interdiction|légale","confiden-|tialité","information|indisponible"]}),
 g1blocks:BI(books,{alt:"Five books whose thickness shows the thirty disclosures of GRI 2",total:"30",disc:"disclosures in GRI 2",s:["organisation","activities","governance","strategy","engagement"]},{alt:"Cinq livres dont l’épaisseur montre les trente informations de GRI 2",total:"30",disc:"informations dans GRI 2",s:["organisation","activités","gouvernance","stratégie","dialogue"]}),
 g1short:BI(scroll,{alt:"A long scroll of topics reduced to a short card of three",keep:"what stays material"},{alt:"Un long rouleau d’enjeux ramené à une fiche de trois",keep:"ce qui reste matériel"}),
 g2severity:BI(dials,{alt:"Three dials on one panel for scale, scope and irremediable character",d:["scale","scope","irremediable"],total:"severity"},{alt:"Trois cadrans sur un panneau : ampleur, portée, caractère irrémédiable",d:["ampleur","portée","irrémédiable"],total:"gravité"}),
 g2box:BI(gbox,{alt:"A grievance box on a post with a letter going in and eight checks on its plate",eight:"eight criteria, one box people use"},{alt:"Une boîte de réclamation sur un poteau, une lettre qui entre, huit coches sur sa plaque",eight:"huit critères, une boîte utilisée"}),
 g5text:BI(book,{alt:"An open standard with three kinds of line",a:"requirement · shall",b:"recommendation · should",c:"guidance"},{alt:"Une norme ouverte avec trois sortes de lignes",a:"exigence · doit",b:"recommandation · devrait",c:"guide"}),
 c9spectrum:BI(road,{alt:"A road climbing past a barrier, a podium, gears and a sprout",a:"exclusion",b:"best in class",c:"integration",d:"impact",arrow:"more control"},{alt:"Une route qui monte devant une barrière, un podium, des engrenages et une pousse",a:"exclusion",b:"best in class",c:"intégration",d:"impact",arrow:"plus de maîtrise"}),
 c9bond:BI(fenced,{alt:"Money pouring into a fenced field with a wind turbine and solar panels",project:"the project",ring:"proceeds ring-fenced"},{alt:"De l’argent versé dans un champ clôturé avec une éolienne et des panneaux solaires",project:"le projet",ring:"produit affecté"}),
 c9coupon:BI(certificate,{alt:"A bond certificate whose next coupon is stamped +0.25% after a missed target",step:"+0.25%",flat:"coupon",miss:"target missed"},{alt:"Un titre obligataire dont le prochain coupon porte +0,25 % après une cible manquée",step:"+0,25 %",flat:"coupon",miss:"cible manquée"})
});
})();
