/* Engraved illustrations (style B1) for course i14, environmental management ISO 14001:2026.
   Same style and placement mechanism as courses/art-i9.js. Case company: Cordova Components, Monterrey. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const thin='fill="none" stroke="currentColor" stroke-width=".7" opacity=".7"';
/* corrugated roof: parallel lines inside a rectangle */
const ribs=(x,y,w,h,s)=>{let o="";for(let xx=x+s;xx<x+w-1;xx+=s)o+=`<path d="M${xx} ${y} V${y+h}"/>`;return `<g ${thin}>${o}</g>`;};
/* masonry joints in a block, leaving the middle free for the label */
const joints=(x,y,w,h,free)=>{let o="";const cx=x+w/2;for(let xx=x+12;xx<x+w-4;xx+=14){if(Math.abs(xx-cx)<free)continue;o+=`<path d="M${xx} ${y+3} V${y+h-3}"/>`;}o+=`<path d="M${x+4} ${y+h/2} H${cx-free}"/><path d="M${cx+free} ${y+h/2} H${x+w-4}"/>`;return `<g ${thin}>${o}</g>`;};

/* Scope: the Monterrey site seen from above, the boundary drawn around everything, paint line included */
const scope=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="32" y="28" width="106" height="62" style="fill:var(--engpaper,#FBF6EE)"/><rect x="146" y="28" width="52" height="62" style="fill:var(--engpaper,#FBF6EE)"/><rect x="206" y="28" width="66" height="62" style="fill:var(--engpaper,#FBF6EE)"/><rect x="32" y="106" width="106" height="52" style="fill:var(--engpaper,#FBF6EE)"/><rect x="146" y="114" width="52" height="40" style="fill:var(--engpaper,#FBF6EE)"/></g>
${ribs(32,28,106,14,6)}${ribs(146,28,52,14,6)}${ribs(206,28,66,14,6)}${ribs(32,106,106,12,6)}
<g ${sw}><path d="M32 42 H138 M146 42 H198 M206 42 H272 M32 118 H138"/></g>
<circle cx="260" cy="58" r="7" ${H} stroke="currentColor" stroke-width="1.2"/><circle cx="260" cy="58" r="3" fill="none" stroke="currentColor" stroke-width=".8"/>
<g ${sw}>${[160,174,188].map(x=>`<circle cx="${x}" cy="138" r="5"/>`).join("")}</g>
<g ${sw}><circle cx="244" cy="134" r="11"/><path d="M237 127 l14 14 M251 127 l-14 14" stroke-width=".9"/></g>
<g ${sw}><path d="M118 194 V164 M150 194 V164"/></g><path d="M134 192 V166" stroke="${G}" stroke-width="1" stroke-dasharray="4 4"/>
<rect x="22" y="18" width="262" height="146" rx="8" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="7 4"/>
<g ${T} font-size="8" text-anchor="middle"><text x="85" y="72">${t.stamp}</text><text x="172" y="72">${t.wash}</text><text x="236" y="82">${t.paint}</text><text x="85" y="144">${t.ship}</text><text x="172" y="128">${t.waste}</text><text x="244" y="158">${t.well}</text></g>
<g ${T} font-size="8" fill="${G}"><text x="280" y="182" text-anchor="end">${t.bound}</text></g></svg>`;

/* Aspect and impact: solvent from the paint booth, smog over the city */
const aspect=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
<g ${sw}><path d="M20 172 V118 l18 -12 v12 l18 -12 v12 l18 -12 v12 l18 -12 V172"/><rect x="84" y="56" width="12" height="62"/><path d="M82 56 h16"/></g>
<path d="M20 118 l18 -12 v12 l18 -12 v12 l18 -12 v12 l18 -12 v12 Z" ${H}/>
<g ${sw}><rect x="32" y="132" width="52" height="26" rx="1"/><path d="M36 140 H80" stroke-width=".9"/></g>
<g fill="none" stroke="currentColor" stroke-width="1">${[44,56,68].map(x=>`<path d="M${x} 140 v6 M${x-4} 146 h8 v8 h-8 Z"/>`).join("")}</g>
<g fill="none" stroke="currentColor" stroke-width=".9"><path d="M92 52 c-4 -8 6 -14 12 -9 c3 -9 16 -9 18 0 c8 -5 18 2 13 10"/><path d="M118 40 c0 -10 14 -14 20 -6 c6 -8 20 -4 19 6 c9 -2 15 8 8 14"/><path d="M152 34 c4 -9 18 -9 22 -1 c8 -5 20 1 17 10"/></g>
<path d="M176 70 C200 54 250 52 288 66 V96 C250 88 210 90 176 98 Z" ${H} opacity=".9"/>
<g ${sw}><path d="M182 172 V112 h22 V172 M204 172 V96 h18 V172 M222 172 V122 h24 V172 M246 172 V104 h16 V172 M262 172 V128 h20 V172"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8">${[[188,120],[188,134],[188,148],[210,104],[210,118],[210,132],[228,130],[228,144],[250,112],[250,126],[250,140],[268,136],[268,150]].map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="7"/>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M112 186 H174"/><path d="M168 181 l8 5 l-8 5"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="56" y="190">${t.a}</text><text x="232" y="190">${t.b}</text></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="56" y="202">${t.ka}</text><text x="232" y="202">${t.kb}</text></g></svg>`;

/* Water: the city tank running low, dry ground, the washing line waiting */
const water=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.2" stroke-linecap="round"><circle cx="258" cy="34" r="12"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return `<path d="M${(258+17*c).toFixed(1)} ${(34+17*s).toFixed(1)} L${(258+23*c).toFixed(1)} ${(34+23*s).toFixed(1)}"/>`}).join("")}</g>
<path d="M10 160 H290" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".75"><path d="M20 168 l14 6 l10 -4 l12 8 M70 166 l8 10 l16 -2 l6 8 M120 170 l14 4 l8 -6 l14 10 M184 166 l10 8 l18 -2 M228 168 l12 6 l8 -4 l16 8 M30 186 l18 -4 l10 8 M98 184 l16 4 l12 -6 M200 186 l14 -4 l12 6"/></g>
<g ${sw}><path d="M48 160 L58 86 M108 160 L98 86 M54 120 H102 M51 140 H105 M54 120 L105 140 M102 120 L51 140"/><rect x="40" y="30" width="76" height="56" rx="4"/><path d="M40 30 Q78 18 116 30"/></g>
<rect x="42" y="72" width="72" height="12" ${H}/><path d="M42 72 H114" stroke="currentColor" stroke-width="1"/>
<g fill="none" stroke="${G}" stroke-width="1.1" stroke-dasharray="4 3"><path d="M44 40 H112"/></g>
<g ${T} font-size="7" fill="${G}"><text x="112" y="37" text-anchor="end">${t.full}</text></g>
<g ${sw}><path d="M116 76 H168 V112 H196"/><path d="M164 70 h8 v12 h-8 Z"/></g>
<g ${sw}><rect x="196" y="100" width="80" height="60"/><path d="M196 112 H276"/><path d="M206 160 V128 h24 V160 M240 160 V128 h24 V160"/></g>
${ribs(196,100,80,12,6)}
<path d="M196 100 H276 V112 H196 Z" ${H}/>
<g transform="rotate(-6 236 80)"><rect x="206" y="68" width="62" height="22" rx="2" fill="none" stroke="${G}" stroke-width="1.6"/><text x="237" y="83" text-anchor="middle" ${TC} font-size="12">${t.score}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="78" y="200">${t.city}</text><text x="236" y="200">${t.line}</text></g></svg>`;

/* The hierarchy of controls: four stone blocks, strongest on top */
const controls=t=>{const B=[[40,30,214,t.e],[64,68,166,t.s],[88,106,118,t.g],[112,144,70,t.p]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${B.map(([x,y,w])=>`<path d="M${x+w} ${y} l6 -5 v31 l-6 5 Z" ${H} stroke="currentColor" stroke-width="1"/><path d="M${x} ${y} l6 -5 H${x+w+6} l-6 5 Z" fill="none" stroke="currentColor" stroke-width="1"/><rect x="${x}" y="${y}" width="${w}" height="31" rx="1" ${sw}/><path d="M${x+5} ${y+26} H${x+w-5}" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6"/>`).join("")}
<g ${T} font-size="8.5" text-anchor="middle">${B.map(([x,y,w,l])=>`<text x="${x+w/2}" y="${y+19}">${l}</text>`).join("")}</g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"><path d="M22 36 V168"/><path d="M17 160 l5 9 l5 -9"/></g>
<g ${T} font-size="7.5" fill="${G}"><text x="14" y="22">${t.hi}</text><text x="14" y="184">${t.lo}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="200">${t.line}</text></g></svg>`;};

/* Waste: drums, licensed carrier, a site nobody has seen */
const waste=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 168 H290" ${sw}/>
${[22,44].map(x=>`<g ${sw}><rect x="${x}" y="126" width="18" height="42" rx="3"/><path d="M${x} 138 H${x+18} M${x} 156 H${x+18}"/></g>`).join("")}
<g ${sw}><rect x="33" y="96" width="18" height="30" rx="3"/><path d="M33 106 H51 M33 118 H51"/></g>
<path d="M22 138 H40 V156 H22 Z M44 138 H62 V156 H44 Z" ${H}/>
<g ${sw}><path d="M78 160 V112 H150 V160 Z"/><path d="M150 160 V126 h18 l12 14 V160 Z"/><circle cx="98" cy="160" r="9" style="fill:var(--engpaper,#FBF6EE)"/><circle cx="162" cy="160" r="9" style="fill:var(--engpaper,#FBF6EE)"/><path d="M154 130 h12 l8 10 h-20 Z"/></g>
<path d="M78 112 H150 V122 H78 Z" ${H}/>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-dasharray="5 4" stroke-linecap="round"><path d="M182 154 C212 154 214 130 236 128"/></g>
<g ${sw}><path d="M228 168 V120 h22 v-10 h22 V168"/><rect x="256" y="76" width="9" height="34"/></g>
<path d="M250 110 h22 v8 h-22 Z" ${H}/>
<circle cx="250" cy="62" r="13" fill="none" stroke="${G}" stroke-width="1.6"/><text x="250" y="69" text-anchor="middle" ${TC} font-size="18">?</text>
<g ${sw}><path d="M96 24 h38 l8 8 v50 h-46 Z"/><path d="M134 24 v8 h8"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M102 42 H134 M102 52 H130 M102 62 H134 M102 72 H124"/></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="119" y="18">${t.mani}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="42" y="186">${t.drums}</text><text x="128" y="186">${t.carrier}</text><text x="250" y="186">${t.site}</text></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="150" y="202">${t.line}</text></g></svg>`;

/* Emergency: a 1,000-litre container standing in its bund, the storm drain beside it */
const bund=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 170 H290" ${sw}/>
<g ${sw}><path d="M34 170 V128 H46 V160 H202 V128 H214 V170"/></g>
<path d="M34 128 H46 V160 H202 V128 H214 V170 H34 Z" ${H}/>
<g ${sw}><rect x="70" y="56" width="108" height="94" rx="3"/><rect x="78" y="64" width="92" height="78" rx="8"/><rect x="112" y="48" width="24" height="8" rx="1"/><path d="M70 150 v10 M178 150 v10 M92 150 v10 M156 150 v10"/><path d="M118 142 v6 h12 v-6"/></g>
<g fill="none" stroke="currentColor" stroke-width=".9">${[1,2,3,4,5,6,7,8].map(i=>`<path d="M${70+i*12} 56 V150"/>`).join("")}<path d="M70 88 H178 M70 120 H178"/></g>
<path d="M80 110 H168 V136 Q168 140 164 140 H84 Q80 140 80 136 Z" ${H} opacity=".8"/>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="5 3"><path d="M46 134 H202"/></g>
<g ${T} font-size="8" fill="${G}"><text x="208" y="122">${t.pct}</text></g>
<g ${sw}><rect x="240" y="166" width="40" height="8" rx="1"/></g><g fill="none" stroke="currentColor" stroke-width=".9"><path d="M246 166 v8 M252 166 v8 M258 166 v8 M264 166 v8 M270 166 v8"/></g>
<g ${T} font-size="8" text-anchor="middle" fill="${G}"><text x="124" y="40">${t.vol}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="124" y="192">${t.bund}</text><text x="260" y="192">${t.drain}</text></g></svg>`;

/* Wastewater: the treatment tank, the pH probe, the discharge stopped */
const probe=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
<g ${sw}><ellipse cx="100" cy="70" rx="70" ry="14"/><path d="M30 70 V158 A70 14 0 0 0 170 158 V70"/></g>
<path d="M30 92 A70 14 0 0 0 170 92 V158 A70 14 0 0 1 30 158 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M30 92 A70 14 0 0 0 170 92"/><path d="M60 100 q8 -4 16 0 t16 0 M104 104 q8 -4 16 0 t16 0"/></g>
<g ${sw}><path d="M84 56 H152"/><path d="M136 56 V40 H206"/><path d="M120 56 V118"/><rect x="116" y="118" width="8" height="18" rx="2" style="fill:var(--engpaper,#FBF6EE)"/></g>
<g ${sw}><rect x="206" y="22" width="62" height="44" rx="3"/><path d="M216 54 A21 21 0 0 1 258 54"/></g>
<path d="M237 56 L224 38" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/><circle cx="237" cy="56" r="2" fill="${G}"/>
<text x="256" y="62" text-anchor="middle" ${T} font-size="7">pH</text>
<g transform="rotate(10 128 118)"><rect x="128" y="110" width="44" height="16" rx="2" fill="none" stroke="${G}" stroke-width="1.3"/><text x="150" y="121" text-anchor="middle" ${T} font-size="7" fill="${G}">${t.cal}</text></g>
<g ${sw}><path d="M170 150 H262 V172"/><path d="M170 160 H252 V172"/><circle cx="210" cy="155" r="9" style="fill:var(--engpaper,#FBF6EE)"/><path d="M204 149 l12 12 M216 149 l-12 12" stroke="${G}" stroke-width="1.6"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="100" y="192">${t.tank}</text><text x="236" y="192">${t.stop}</text></g></svg>`;

/* The certification cycle: five standing stones along a path, the certificate valid three years */
const cycle=t=>{const P=[[36,t.s1],[84,t.s2],[150,t.y1],[206,t.y2],[262,t.y3]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M6 178 C80 168 220 168 294 178" ${sw}/>
<path d="M6 178 C80 168 220 168 294 178 V196 H6 Z" ${H} opacity=".6"/>
<path d="M20 162 C90 152 210 152 280 162" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="5 4"/>
${P.map(([x],i)=>{const h=i==4?54:i<2?46:38;return `<path d="M${x-12} 166 V${166-h+8} Q${x} ${166-h-4} ${x+12} ${166-h+8} V166 Z" ${sw} style="fill:var(--engpaper,#FBF6EE)"/><path d="M${x+6} 166 V${166-h+2} Q${x+10} ${166-h+4} ${x+12} ${166-h+8} V166 Z" ${H}/><text x="${x-2}" y="${166-h/2+6}" text-anchor="middle" ${TC} font-size="15">${i<2?"0":i-1}</text>`;}).join("")}
<g ${sw}><path d="M118 26 h88 v34 h-88 Z"/><path d="M114 26 a4 4 0 0 0 0 8 h4 M210 26 a4 4 0 0 1 0 8 h-4 M118 60 a4 4 0 0 1 -4 4 M206 60 a4 4 0 0 0 4 4"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M128 38 H176 M128 46 H166"/></g>
<circle cx="192" cy="50" r="8" fill="${G}" opacity=".85"/><path d="M188 58 l-3 10 M196 58 l3 10" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>
<g fill="none" stroke="${G}" stroke-width="1.1"><path d="M84 92 V82 H262 V92"/><path d="M162 82 V64"/></g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="232" y="78">${t.valid}</text></g>
<g ${T} font-size="7.5" text-anchor="middle">${P.map(([x,l])=>`<text x="${x}" y="190">${l}</text>`).join("")}</g>
<g ${T} font-size="7.5" fill="${G}" text-anchor="middle"><text x="60" y="204">${t.y0}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i14scope:BI(scope,{alt:"The Cordova site seen from above, with the scope boundary around every building",stamp:"stamping",wash:"washing",paint:"paint line",ship:"storage, shipping",waste:"waste store",well:"well",bound:"scope boundary"},{alt:"Le site de Cordova vu du ciel, le périmètre entourant tous les bâtiments",stamp:"emboutissage",wash:"lavage",paint:"ligne peinture",ship:"stock, expédition",waste:"déchets",well:"puits",bound:"périmètre"}),
 i14aspect:BI(aspect,{alt:"Solvent fumes from a paint booth drifting into haze over a city",a:"solvent use",b:"smog over the city",ka:"ASPECT",kb:"IMPACT"},{alt:"Les vapeurs de solvant d’une cabine de peinture formant une brume sur la ville",a:"usage de solvant",b:"smog sur la ville",ka:"ASPECT",kb:"IMPACT"}),
 i14water:BI(water,{alt:"A city water tank running low above dry ground, piped to the washing line",full:"full",score:"16 / 25",city:"city supply",line:"washing line"},{alt:"Un réservoir municipal presque vide au-dessus d’un sol sec, relié à la ligne de lavage",full:"plein",score:"16 / 25",city:"réseau de la ville",line:"ligne de lavage"}),
 i14controls:BI(controls,{alt:"Four stone blocks from strongest control to weakest",e:"eliminate",s:"substitute",g:"engineering",p:"procedures",hi:"stronger",lo:"weaker",line:"climb as high as you can"},{alt:"Quatre blocs de pierre, de la maîtrise la plus forte à la plus faible",e:"éliminer",s:"substituer",g:"ingénierie",p:"procédures",hi:"plus forte",lo:"plus faible",line:"montez aussi haut que possible"}),
 i14waste:BI(waste,{alt:"Waste drums loaded on a carrier’s truck toward a disposal site nobody has checked",mani:"manifest",drums:"solvent waste",carrier:"licensed carrier",site:"final site",line:"control ends where the waste ends"},{alt:"Des fûts de déchets chargés vers un site d’élimination que personne n’a vérifié",mani:"bordereau",drums:"déchets solvants",carrier:"transporteur agréé",site:"site final",line:"la maîtrise s’arrête où s’arrête le déchet"}),
 i14bund:BI(bund,{alt:"A 1,000-litre container standing in a bund, a storm drain beside it",vol:"1,000 L",pct:"110 %",bund:"bund",drain:"storm drain"},{alt:"Un conteneur de 1 000 litres posé dans une rétention, un avaloir pluvial à côté",vol:"1 000 L",pct:"110 %",bund:"rétention",drain:"avaloir pluvial"}),
 i14probe:BI(probe,{alt:"A wastewater tank with a pH probe and a stopped discharge valve",cal:"calibrated?",tank:"treatment tank",stop:"discharge stopped"},{alt:"Une cuve de traitement avec sonde pH et rejet fermé",cal:"étalonnée ?",tank:"cuve de traitement",stop:"rejet arrêté"}),
 i14cycle:BI(cycle,{alt:"Five standing stones along a path: stage 1, stage 2, then three yearly audits",s1:"stage 1",s2:"stage 2",y1:"surveillance",y2:"surveillance",y3:"recertification",valid:"certificate: 3 years",y0:"year 0"},{alt:"Cinq pierres levées sur un chemin : étape 1, étape 2, puis trois audits annuels",s1:"étape 1",s2:"étape 2",y1:"surveillance",y2:"surveillance",y3:"renouvellement",valid:"certificat : 3 ans",y0:"année 0"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i14:[
 ["i14m1l2",0,2,{l:"art",art:"i14scope",h:_("Draw the line around everything","Tracez la ligne autour de tout"),p:_("Stamping, washing, the paint line, the waste store and the well all sit inside Cordova’s boundary. Leave out the line with the most solvent and the most hazardous waste, and the auditor rejects the scope.","Emboutissage, lavage, ligne de peinture, stock de déchets et puits sont tous dans le périmètre de Cordova. Exclure la ligne qui émet le plus de solvant et produit le plus de déchets dangereux, c’est un périmètre que l’auditeur refuse.")}],
 ["i14m2l1",0,0,{l:"art",art:"i14aspect",h:_("The cause in the plant, the change outside","La cause dans l’usine, le changement dehors"),p:_("The aspect is what Cordova does: spraying solvent-based paint. The impact is what changes in the environment: smog over Monterrey. Registers that mix the two cannot be scored.","L’aspect, c’est ce que fait Cordova : pulvériser une peinture au solvant. L’impact, c’est ce qui change dans l’environnement : le smog sur Monterrey. Un registre qui mélange les deux ne peut pas être coté.")}],
 ["i14m2l3",0,1,{l:"art",art:"i14water",h:_("A risk that comes from outside the fence","Un risque qui vient d’au-delà de la clôture"),p:_("In a drought the city rations water, and the washing line stops. Nothing inside the plant has failed, yet it is Cordova’s highest-scored risk: 4 for likelihood, 4 for consequence.","En sécheresse, la ville rationne l’eau et la ligne de lavage s’arrête. Rien n’a lâché dans l’usine, et c’est pourtant le risque le mieux coté de Cordova : 4 en probabilité, 4 en conséquence.")}],
 ["i14m2l4",0,2,{l:"hero",kick:_("Cordova’s water baseline, 2025","La référence eau de Cordova, 2025"),big:_("80 L","80 L"),sub:_("Per part: 96,000 m³ for 1.2 million parts. Measured per part, the objective cannot be met just by producing less, or missed just by selling more.","Par pièce : 96 000 m³ pour 1,2 million de pièces. Mesuré par pièce, l’objectif ne s’atteint pas en produisant moins et ne se rate pas en vendant plus.")}],
 ["i14m3l1",0,0,{l:"art",art:"i14controls",h:_("Start at the top of the ladder","Commencez en haut de l’échelle"),p:_("Removing the solvent beats replacing it, a closed-loop washer beats an instruction sheet. Procedures and training are needed, but they are the weakest control: they work only when every person follows them on every shift.","Supprimer le solvant vaut mieux que le remplacer, un lavage en boucle fermée vaut mieux qu’une consigne. Procédures et formation sont nécessaires, mais c’est la maîtrise la plus faible : elle ne tient que si chacun l’applique à chaque poste.")}],
 ["i14m3l2",0,2,{l:"art",art:"i14waste",h:_("Follow the drum to its end","Suivez le fût jusqu’au bout"),p:_("The carrier is licensed and the manifest is signed. Under 8.1, that is where checking starts: where the solvent waste actually goes, and the certificate that proves it was treated.","Le transporteur est agréé et le bordereau signé. Au titre de 8.1, c’est là que la vérification commence : où va réellement le déchet solvant, et le certificat qui prouve qu’il a été traité.")}],
 ["i14m3l3",0,2,{l:"art",art:"i14bund",h:_("The spill stays in the tray","Le déversement reste dans le bac"),p:_("A ruptured 1,000-litre container next to the storm drain is Cordova’s first emergency scenario. The bund decides whether it becomes a cleaning job or a pollution incident.","Un conteneur de 1 000 litres percé près de l’avaloir pluvial est le premier scénario d’urgence de Cordova. La rétention décide s’il devient un nettoyage ou une pollution.")}],
 ["i14m4l1",0,0,{l:"hero",kick:_("Solvent purchased, year one","Solvant acheté, première année"),big:_("−34 %","−34 %"),sub:_("Target −30 %, beaten. Water per part reached −17 % against −20 %, hazardous waste −6 % against −10 %: the management review starts with those two gaps.","Cible −30 %, dépassée. L’eau par pièce atteint −17 % pour −20 %, les déchets dangereux −6 % pour −10 % : la revue de direction commence par ces deux écarts.")}],
 ["i14m6l1",0,1,{l:"art",art:"i14probe",h:_("Close the valve, then find the probe","Fermez la vanne, puis trouvez la sonde"),p:_("Stopping the discharge and treating the batch again is the correction. The corrective action goes to the cause: a pH probe replaced and never calibrated, and the other probes that may share the fault.","Arrêter le rejet et retraiter le lot, c’est la correction. L’action corrective va à la cause : une sonde pH remplacée et jamais étalonnée, et les autres sondes qui pourraient avoir le même défaut.")}],
 ["i14m7l2",0,2,{l:"art",art:"i14cycle",h:_("Certified once, audited every year","Certifié une fois, audité chaque année"),p:_("Stage 1 and stage 2 lead to the certificate. It is valid three years, with a surveillance audit in each of the first two and a recertification audit before it expires.","Les étapes 1 et 2 mènent au certificat. Il vaut trois ans, avec un audit de surveillance chacune des deux premières années et un audit de renouvellement avant l’échéance.")}]
]});
})();
