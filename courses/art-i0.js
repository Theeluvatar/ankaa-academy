/* Engraved illustrations (style B1) for course i0, management systems foundations.
   Same style and placement mechanism as courses/art-i9.js and art-i14.js. Case company: Cordova Components.
   Inner labels: three words at most, 8.5 px or more (Brahim's audit of PR #4). */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const thin='fill="none" stroke="currentColor" stroke-width=".8"';
const gear=(cx,cy,r,n)=>{let d="";for(let i=0;i<n;i++){const a=i*2*Math.PI/n,s=Math.PI/n;const pt=(rr,aa)=>`${(cx+rr*Math.cos(aa)).toFixed(1)} ${(cy+rr*Math.sin(aa)).toFixed(1)}`;d+=(i?"L":"M")+pt(r,a-s*.55)+"L"+pt(r+7,a-s*.32)+"L"+pt(r+7,a+s*.32)+"L"+pt(r,a+s*.55);}return d+"Z";};

/* A management system: policy, processes and people turning together toward the objectives */
const system=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="${gear(92,104,40,12)}" ${P}/><path d="${gear(158,66,26,8)}" ${P}/><path d="${gear(150,152,24,8)}" ${P}/></g>
<path d="${gear(92,104,40,12)}" ${H} opacity=".35"/>
<g ${sw}><circle cx="92" cy="104" r="28" ${P}/><circle cx="158" cy="66" r="16" ${P}/><circle cx="150" cy="152" r="14" ${P}/></g>
<g ${sw}><circle cx="92" cy="104" r="5"/><circle cx="158" cy="66" r="4"/><circle cx="150" cy="152" r="4"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="92" y="95">${t.a}</text><text x="158" y="24">${t.b}</text><text x="150" y="198">${t.c}</text></g>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M190 66 H232"/><path d="M226 61 l7 5 l-7 5"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="258" cy="66" r="20"/><circle cx="258" cy="66" r="12"/></g><circle cx="258" cy="66" r="4.5" fill="${G}"/>
<g ${T} font-size="9" text-anchor="middle"><text x="258" y="104">${t.obj}</text></g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M224 150 A26 26 0 1 1 250 176"/><path d="M244 171 l6 5 l-7 3"/></g>
<g ${T} font-size="9" fill="${G}" text-anchor="middle"><text x="250" y="154">${t.imp}</text></g></svg>`;

/* Who certifies whom: ISO writes, the accreditation body checks, the certification body audits */
const chain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 150 H290" ${sw}/>
<g ${sw}><path d="M18 74 L46 56 L74 74 Z"/><path d="M20 78 H72 M22 146 H70 M20 150 H72"/>${[26,38,50,62].map(x=>`<path d="M${x} 80 V144 M${x+6} 80 V144"/>`).join("")}</g>
<path d="M18 74 L46 56 L74 74 Z" ${H}/>
<g ${sw}><path d="M104 92 h40 v22 c0 18 -10 28 -20 34 c-10 -6 -20 -16 -20 -34 Z" ${P}/><path d="M114 112 l7 8 l13 -14"/></g>
<path d="M104 92 h20 v56 c-10 -6 -20 -16 -20 -34 Z" ${H} opacity=".7"/>
<g ${sw}><circle cx="184" cy="88" r="7"/><path d="M180 95 V108 H188 V95"/><rect x="170" y="108" width="28" height="12" rx="2" ${P}/><path d="M168 120 H200 V128 H168 Z"/></g>
<path d="M170 108 h28 v12 h-28 Z" ${H} opacity=".7"/>
<ellipse cx="184" cy="142" rx="16" ry="5" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${sw}><path d="M222 150 V108 l14 -10 v10 l14 -10 v10 l14 -10 V150"/><rect x="270" y="74" width="9" height="76"/><rect x="236" y="120" width="22" height="16" ${P}/></g>
<path d="M222 108 l14 -10 v10 l14 -10 v10 l14 -10 v10 Z" ${H}/>
<circle cx="252" cy="133" r="3" fill="${G}"/>
<g fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"><path d="M150 112 H164"/><path d="M159 107 l6 5 l-6 5"/><path d="M204 124 H216"/><path d="M211 119 l6 5 l-6 5"/></g>
<path d="M46 50 C90 14 210 14 248 90" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="5 4"/>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="26">${t.std}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="46" y="168">ISO</text><text x="124" y="168">${t.ab}</text><text x="184" y="168">${t.cb}</text><text x="250" y="168">Cordova</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="124" y="186">${t.v1}</text><text x="184" y="186">${t.v2}</text></g></svg>`;

/* The Harmonized Structure: seven columns, clauses 4 to 10, one base, several standards on top */
const hs=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 70 H270 V82 H30 Z"/><path d="M24 156 H276 V170 H24 Z"/></g>
<path d="M30 70 H270 V76 H30 Z" ${H}/><path d="M24 156 H276 V170 H24 Z" ${H}/>
${[4,5,6,7,8,9,10].map((n,i)=>{const x=44+i*34;return `<g ${sw}><path d="M${x-3} 82 h22 v5 h-22 Z M${x-3} 151 h22 v5 h-22 Z"/><rect x="${x}" y="87" width="16" height="64" ${P}/></g><path d="M${x+11} 89 V149" ${thin} opacity=".7"/><path d="M${x+14} 89 V149" ${thin} opacity=".7"/><text x="${x+7}" y="126" text-anchor="middle" ${TC} font-size="14">${n}</text>`;}).join("")}
${[[78,"9001"],[150,"14001"],[222,"45001"]].map(([x,l])=>`<g ${sw}><path d="M${x} 70 V26"/><path d="M${x} 28 h40 l-7 8 l7 8 h-40" ${P}/></g><text x="${x+18}" y="39" text-anchor="middle" ${T} font-size="8.5">${l}</text>`).join("")}
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="190">${t.base}</text></g></svg>`;

/* Documented information: documents kept current, records kept unchanged */
const docs=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 160 H290" ${sw}/>
<g ${sw}><path d="M24 150 L76 128 L128 150 L76 160 Z" ${H}/><path d="M30 146 C44 120 64 118 76 128 C88 118 108 120 122 146 C108 140 90 140 76 150 C62 140 44 140 30 146 Z" ${P}/><path d="M76 128 V150"/></g>
<g ${thin}><path d="M40 136 C50 130 62 130 70 134 M42 142 C52 136 62 136 70 140 M82 134 C90 130 102 130 112 136 M82 140 C92 136 102 136 110 142"/></g>
<g ${sw}><path d="M96 112 L130 80 l6 6 L102 118 l-9 3 Z"/><path d="M130 80 l6 6"/></g>
<path d="M150 34 V168" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><path d="M186 92 H264 V160 H186 Z" ${P}/><path d="M264 92 l12 -8 V152 l-12 8"/><path d="M182 82 H268 l8 -6 H190 Z"/><path d="M182 82 H268 V92 H182 Z"/></g>
<path d="M264 92 l12 -8 V152 l-12 8 Z" ${H}/><path d="M182 82 H268 V92 H182 Z" ${H} opacity=".7"/>
<g ${sw}><rect x="204" y="104" width="42" height="20" rx="2"/></g>
<circle cx="225" cy="142" r="9" fill="${G}" opacity=".9"/><path d="M221 142 h8 M225 138 v8" stroke="#FBF6EE" stroke-width="1.2"/>
<g ${TC} font-size="15" text-anchor="middle"><text x="76" y="56">${t.m}</text><text x="226" y="56">${t.r}</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="76" y="182">${t.dm}</text><text x="226" y="182">${t.dr}</text></g></svg>`;

/* Evidence: the part, the measurement, the record an auditor can check */
const evidence=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M18 166 L36 150 H184 L166 166 Z"/></g><path d="M18 166 L36 150 H184 L166 166 Z" ${H} opacity=".7"/>
<g ${sw}><circle cx="96" cy="112" r="38" ${P}/><circle cx="96" cy="112" r="11"/></g>
<circle cx="96" cy="112" r="11" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1.1">${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a),b=a+.9;return `<path d="M${(96+12*c).toFixed(1)} ${(112+12*s).toFixed(1)} Q${(96+28*Math.cos(a+.45)).toFixed(1)} ${(112+28*Math.sin(a+.45)).toFixed(1)} ${(96+37*Math.cos(b)).toFixed(1)} ${(112+37*Math.sin(b)).toFixed(1)}"/>`}).join("")}</g>
<g ${sw}><rect x="40" y="46" width="150" height="12" ${P}/><path d="M48 58 V80 l10 32 V58 M134 58 V112 l10 -32 V58"/><rect x="128" y="42" width="22" height="20" rx="2"/></g>
<g ${thin}>${Array.from({length:14},(_,i)=>`<path d="M${62+i*5} 46 v${i%2?3:5}"/>`).join("")}</g>
<path d="M150 52 C180 50 196 62 204 78" fill="none" stroke="${G}" stroke-width="1.3" stroke-dasharray="4 3"/>
<g ${sw}><path d="M206 66 h64 v92 h-64 Z" ${P}/></g>
<g ${thin}><path d="M214 82 H262 M214 94 H254 M214 106 H262 M214 118 H248"/></g>
<path d="M214 136 l5 5 l10 -11" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="254" cy="140" r="8" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="96" y="186">${t.part}</text><text x="115" y="34">${t.cal}</text><text x="238" y="178">${t.rec}</text></g></svg>`;

/* Grading findings: three seals of decreasing weight */
const grade=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.8"><circle cx="64" cy="98" r="40"/><circle cx="64" cy="98" r="32" stroke-width="1"/></g>
<path d="M64 98 m-32 0 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0" ${H} opacity=".45"/>
<path d="M44 72 L60 96 L52 104 L74 126" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<g ${sw}><circle cx="162" cy="104" r="30"/><circle cx="162" cy="104" r="23" stroke-width=".9"/></g>
<path d="M162 104 m-23 0 a23 23 0 1 0 46 0 a23 23 0 1 0 -46 0" ${H} opacity=".35"/>
<path d="M176 88 L168 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<g ${sw}><circle cx="246" cy="110" r="22"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M238 120 C236 106 246 98 256 100 C256 112 248 120 238 120 Z"/><path d="M238 120 L252 104"/></g>
<g ${T} font-size="9" text-anchor="middle"><text x="64" y="160">${t.ma}</text><text x="162" y="160">${t.mi}</text><text x="246" y="160">${t.ofi}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="64" y="176">${t.ma2}</text><text x="162" y="176">${t.mi2}</text><text x="246" y="176">${t.ofi2}</text></g></svg>`;

/* One integrated system: one trunk, two crowns */
const crown=(dx)=>{const C=[[58,72,19],[74,50,21],[100,44,22],[122,62,20],[114,84,17],[88,86,21],[64,90,14]].map(([x,y,r])=>[x+dx,y,r]);
return C.map(([x,y,r])=>`<circle cx="${x+3}" cy="${y+4}" r="${r}" ${H}/>`).join("")+C.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" ${P} stroke="currentColor" stroke-width="1.3"/>`).join("")+C.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r-1.4}" ${P}/>`).join("")
+`<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"><path d="M${62+dx} 84 q5 4 11 2 M${78+dx} 40 q-4 6 0 11 M${108+dx} 36 q5 5 2 11"/></g>`;};
const tree=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 172 H290" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".8"><path d="M140 174 C128 180 110 182 96 190 M146 176 C142 184 134 190 126 198 M160 176 C166 186 176 190 190 196 M156 174 C170 178 190 178 206 186"/></g>
<path d="M134 172 C140 146 138 126 122 108 L112 98 L118 93 L132 104 C142 116 147 130 150 142 C153 130 158 116 168 104 L182 93 L188 98 L178 108 C162 126 160 146 166 172 Z" ${P} stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M134 172 C140 146 138 126 122 108 L112 98 L118 93 L132 104 C142 116 146 132 147 172 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".7"><path d="M154 168 C156 150 156 138 160 126 M159 166 C160 152 162 142 166 132"/></g>
${crown(0)}${crown(130)}
<g ${TC} font-size="16" text-anchor="middle"><text x="90" y="64">ISO 9001</text><text x="220" y="64">ISO 14001</text></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="40" y="124">${t.q}</text><text x="262" y="124">${t.e}</text></g>
<g ${T} font-size="8.5" fill="${G}"><text x="172" y="156">${t.core}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i0system:BI(system,{alt:"Three gears, policy, processes and people, turning toward a target",a:"policy",b:"processes",c:"people",obj:"objectives",imp:"improve"},{alt:"Trois engrenages, politique, processus et personnes, tournés vers une cible",a:"politique",b:"processus",c:"personnes",obj:"objectifs",imp:"améliorer"}),
 i0chain:BI(chain,{alt:"ISO writes the standard; the accreditation body checks the certification body, which audits Cordova",std:"the standard",ab:"accreditation",cb:"certification",v1:"checks",v2:"audits"},{alt:"L’ISO écrit la norme ; l’accréditeur contrôle l’organisme de certification, qui audite Cordova",std:"la norme",ab:"accréditation",cb:"certification",v1:"contrôle",v2:"audite"}),
 i0hs:BI(hs,{alt:"A portico of seven columns numbered 4 to 10 on one base, flags for ISO 9001, 14001 and 45001",base:"one shared structure"},{alt:"Un portique de sept colonnes numérotées de 4 à 10 sur un même socle, avec les drapeaux ISO 9001, 14001 et 45001",base:"une structure commune"}),
 i0docs:BI(docs,{alt:"An open procedure book with a pencil, and a sealed archive box",m:"maintain",r:"retain",dm:"documents",dr:"records"},{alt:"Un manuel ouvert avec un crayon, et une boîte d’archives scellée",m:"tenir à jour",r:"conserver",dm:"documents",dr:"enregistrements"}),
 i0evidence:BI(evidence,{alt:"A pump impeller measured with a caliper, the result written on a signed record",part:"pump part",cal:"caliper",rec:"record"},{alt:"Une roue de pompe mesurée au pied à coulisse, le résultat sur un enregistrement signé",part:"pièce de pompe",cal:"pied à coulisse",rec:"enregistrement"}),
 i0grade:BI(grade,{alt:"Three seals of decreasing size: a cracked one, a notched one, one with a leaf",ma:"major",mi:"minor",ofi:"opportunity",ma2:"system in doubt",mi2:"isolated gap",ofi2:"no breach"},{alt:"Trois sceaux de taille décroissante : un fendu, un entaillé, un avec une feuille",ma:"majeure",mi:"mineure",ofi:"piste de progrès",ma2:"système en doute",mi2:"écart isolé",ofi2:"aucun écart"}),
 i0tree:BI(tree,{alt:"One tree with two crowns, ISO 9001 and ISO 14001, on a single trunk",q:"quality",e:"environment",core:"shared core"},{alt:"Un arbre à deux couronnes, ISO 9001 et ISO 14001, sur un seul tronc",q:"qualité",e:"environnement",core:"socle commun"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i0:[
 ["i0m1l1",0,2,{l:"art",art:"i0system",h:_("Three parts that turn together","Trois pièces qui tournent ensemble"),p:_("A policy nobody applies, processes nobody owns, or people who don’t know their role: any one of them stops the others. The system is the three working toward the same objectives.","Une politique que personne n’applique, des processus sans responsable, des personnes qui ignorent leur rôle : un seul suffit à bloquer les autres. Le système, ce sont les trois tournés vers les mêmes objectifs.")}],
 ["i0m1l3",0,0,{l:"art",art:"i0chain",h:_("Three bodies, three jobs","Trois organismes, trois métiers"),p:_("ISO writes the standard and certifies no one. The accreditation body checks that the certification body is competent and impartial; only then is the certificate Cordova receives worth something to its customer.","L’ISO écrit la norme et ne certifie personne. L’organisme d’accréditation vérifie que l’organisme de certification est compétent et impartial ; c’est seulement alors que le certificat de Cordova vaut quelque chose pour son client.")}],
 ["i0m2l1",0,1,{l:"art",art:"i0hs",h:_("One building, several flags","Un bâtiment, plusieurs drapeaux"),p:_("Clauses 4 to 10 carry every recent management system standard. Learn the structure once and each new standard adds only its own specific requirements.","Les clauses 4 à 10 portent toutes les normes de système de management récentes. Une fois la structure connue, chaque nouvelle norme n’ajoute que ses exigences propres.")}],
 ["i0m2l2",0,0,{l:"art",art:"i0docs",h:_("One is kept current, one is never changed","L’un est tenu à jour, l’autre ne change jamais")
,p:_("A procedure is revised when the work changes. A calibration certificate is evidence of what happened on a given day: correcting it afterwards destroys the evidence.","Une procédure est révisée quand le travail change. Un certificat d’étalonnage prouve ce qui s’est passé un jour donné : le corriger après coup détruit la preuve.")}],
 ["i0m2l3",0,1,{l:"hero",kick:_("Cordova’s objective, customer PPM","L’objectif de Cordova, PPM client"),big:_("120 → 60","120 → 60"),sub:_("Defective parts per million reaching customers: 120 in 2025, 60 by December 2027. Indicator, baseline, target date and owner: remove one and it is a wish, not an objective.","Pièces défectueuses par million chez les clients : 120 en 2025, 60 d’ici décembre 2027. Indicateur, référence, échéance et responsable : retirez-en un et c’est un souhait, pas un objectif.")}],
 ["i0m3l1",0,0,{l:"art",art:"i0evidence",h:_("Evidence you can check","Une preuve vérifiable"),p:_("“The operator says the parts are measured” is not evidence. The measured part, the calibrated caliper and the signed record are: another auditor could check them and reach the same finding.","« L’opérateur dit que les pièces sont mesurées » n’est pas une preuve. La pièce mesurée, le pied à coulisse étalonné et l’enregistrement signé en sont une : un autre auditeur pourrait les vérifier et arriver au même constat.")}],
 ["i0m3l2",0,0,{l:"art",art:"i0grade",h:_("Weigh the finding before you write it","Pesez le constat avant de l’écrire"),p:_("The grade depends on what the gap says about the whole system, not on how bad it looks. One missed calibration is minor; no calibration process at all is major.","La gravité dépend de ce que l’écart dit du système entier, pas de son allure. Un étalonnage oublié est mineur ; aucun processus d’étalonnage est majeur.")}],
 ["i0m4l1",0,1,{l:"art",art:"i0tree",h:_("One trunk, two crowns","Un tronc, deux couronnes"),p:_("Cordova runs document control, internal audit, management review and corrective action once, for both standards. Only the branches differ: production control for quality, aspects and emergencies for the environment.","Cordova gère une seule fois la maîtrise documentaire, l’audit interne, la revue de direction et les actions correctives, pour les deux normes. Seules les branches diffèrent : maîtrise de la production pour la qualité, aspects et urgences pour l’environnement.")}]
]});
})();
