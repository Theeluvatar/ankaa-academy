/* Engraved illustrations (style B1) for course aif, AI Fundamentals for Professionals. Same style and placement
   mechanism as courses/art-i9.js. Case: Orvella Foods. The eight drawings are those listed in docs/PENDING.md item 1c.
   Inner labels: font size 10 or more, short words, inside the frame. Every figure comes from the lesson text. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const PT='font-family="Manrope,sans-serif" font-weight="700" fill="#FBF6EE"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Next-token prediction: pieces in, candidates ranked, one picked and added, loop */
const token=t=>{const W=[t.w1,t.w2,t.w3];let x=20,o="";W.forEach(w=>{const wd=12+w.length*6.2;o+=`<g ${sw}><rect x="${x}" y="30" width="${wd}" height="22" rx="3" ${P}/></g><text x="${x+wd/2}" y="45" text-anchor="middle" ${T} font-size="10">${w}</text>`;x+=wd+6;});
const nx=x;const C=[[t.c1,110,1],[t.c2,74,0],[t.c3,46,0]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<rect x="${nx}" y="30" width="52" height="22" rx="3" fill="${G}"/><text x="${nx+26}" y="45" text-anchor="middle" ${PT} font-size="10">?</text>
${C.map((c,i)=>{const y=86+i*26;return `<text x="20" y="${y+10}" ${T} font-size="10">${c[0]}</text><rect x="92" y="${y}" width="${c[1]}" height="13" ${c[2]?`fill="${G}"`:'fill="currentColor" fill-opacity=".18"'}/>`;}).join("")}
<path d="M206 92 C 250 92 ${nx+40} 80 ${nx+28} 58" fill="none" stroke="${G}" stroke-width="1.4"/><path d="M${nx+24} 64 l4 -7 l5 6" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10"><text x="20" y="74">${t.rank}</text>${two(214,110,t.pick1,t.pick2)}<text x="20" y="182">${t.loop}</text></g></svg>`;};

/* The context window as a desk that fills up */
const desk=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M20 150 H280" /><path d="M36 150 v34 M264 150 v34"/></g>
<path d="M20 150 h260 v8 h-260 Z" ${H}/>
<g ${sw}><rect x="34" y="104" width="62" height="46" ${P}/><rect x="40" y="96" width="62" height="46" ${P}/><rect x="46" y="88" width="62" height="46" ${P}/></g>
<g ${sw}>${[0,1,2,3,4].map(i=>`<rect x="${124+i*4}" y="${126-i*12}" width="64" height="24" rx="3" ${P}/>`).join("")}</g>
<rect x="208" y="112" width="58" height="38" fill="${G}"/>
<path d="M216 124 h40 M216 134 h30" stroke="#FBF6EE" stroke-width="1.4"/>
<path d="M20 38 H280" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>
<g ${T} font-size="10" text-anchor="middle">${two(74,66,t.a1,t.a2)}${two(158,52,t.b1,t.b2)}${two(240,72,t.c1,t.c2,` fill="${G}"`)}<text x="150" y="30">${t.edge}</text></g></svg>`;

/* The four model types as a family tree */
const family=t=>{const K=[[34,t.a1,t.u1,t.u1b],[112,t.b1,t.u2,t.u2b],[190,t.c1,t.u3,t.u3b],[266,t.d1,t.u4,t.u4b]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="96" y="20" width="108" height="30" rx="4" ${P}/><path d="M150 50 V72 M34 72 H266 ${K.map(k=>`M${k[0]} 72 V92`).join(" ")}"/></g>
<text x="150" y="39" text-anchor="middle" ${T} font-size="10">${t.root}</text>
<g ${sw}>${K.slice(0,3).map(k=>`<rect x="${k[0]-12}" y="92" width="24" height="24" rx="3" ${P}/>`).join("")}</g>
<rect x="254" y="92" width="24" height="24" rx="3" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle">${K.map((k,i)=>`<text x="${k[0]}" y="134"${i==3?` fill="${G}"`:""}>${k[1]}</text>`+two(k[0],154,k[2],k[3],' font-weight="500"')).join("")}</g></svg>`;};

/* A cost meter: tokens in, tokens out, price */
const meter=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="20" y="40" width="96" height="44" rx="4" ${P}/><rect x="20" y="112" width="96" height="44" rx="4" ${P}/></g>
<g ${sw}><path d="M116 62 C 150 62 150 98 176 98 M116 134 C 150 134 150 98 176 98"/></g>
<path d="M170 92 l8 6 l-8 6" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g ${sw}><circle cx="226" cy="98" r="44" ${P}/></g>
<path d="M194 106 A 33 33 0 0 1 258 106" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M226 106 L246 82" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/><circle cx="226" cy="106" r="3.5" fill="${G}"/>
<text x="226" y="128" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" fill="${G}">${t.amt}</text>
<g ${T} font-size="10" text-anchor="middle">${two(68,58,t.in1,t.pi)}${two(68,130,t.out1,t.po)}<text x="226" y="160">${t.month}</text><text x="150" y="186">${t.base}</text></g></svg>`;

/* Personal account versus business plan */
const plans=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="26" y="36" width="44" height="74" rx="6" ${P}/><rect x="80" y="54" width="44" height="74" rx="6" ${P}/><rect x="52" y="76" width="44" height="74" rx="6" ${P}/></g>
<g fill="currentColor"><circle cx="48" cy="58" r="5"/><circle cx="102" cy="76" r="5"/><circle cx="74" cy="98" r="5"/></g>
<path d="M150 30 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><rect x="166" y="40" width="124" height="104" rx="4" ${P}/></g>
<rect x="166" y="40" width="124" height="22" fill="${G}"/>
<text x="228" y="55" text-anchor="middle" ${PT} font-size="10">${t.plan}</text>
${[0,1,2].map(i=>`<rect x="176" y="${74+i*22}" width="10" height="10" fill="${G}"/><text x="192" y="${83+i*22}" ${T} font-size="10">${[t.r1,t.r2,t.r3][i]}</text>`).join("")}
<g ${T} font-size="10" text-anchor="middle">${two(75,170,t.l1,t.l2)}${two(228,170,t.p1,t.p2)}</g></svg>`;

/* The prompt as a brief with four parts */
const brief=t=>{const L=[[t.a,t.a2],[t.b,t.b2],[t.c,t.c2],[t.d,t.d2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="18" width="220" height="176" ${P}/></g>
<path d="M254 18 h6 v176 h-6 Z" ${H}/>
<g ${sw}><path d="M120 10 h60 v16 h-60 Z" ${P}/></g>
${L.map((l,i)=>{const y=38+i*38;return `<rect x="54" y="${y}" width="24" height="24" fill="${i==3?G:"currentColor"}"/><text x="66" y="${y+16}" text-anchor="middle" ${PT} font-size="11">${i+1}</text><text x="90" y="${y+10}" ${T} font-size="10">${l[0]}</text><text x="90" y="${y+23}" ${T} font-size="10" font-weight="500">${l[1]}</text>`;}).join("")}</svg>`;};

/* The verification funnel: locate, compare, recompute, record */
const funnel=t=>{const S=[[t.a,t.a2],[t.b,t.b2],[t.c,t.c2],[t.d,t.d2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${S.map((s,i)=>{const y=22+i*40,w=200-i*36;return `<path d="M${150-w/2} ${y} H${150+w/2} L${150+w/2-18} ${y+32} H${150-w/2+18} Z" ${i==3?`fill="${G}" stroke="${G}"`:P}/>`;}).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${S.map((s,i)=>`<text x="150" y="${41+i*40}"${i==3?' fill="#FBF6EE"':""}>${s[0]}</text>`).join("")}</g>
<g ${T} font-size="10">${S.map((s,i)=>i<3?`<text x="${258-i*18}" y="${41+i*40}" font-weight="500">${s[1]}</text>`:"").join("")}</g>
<text x="150" y="196" text-anchor="middle" ${T} font-size="10">${t.d2}</text></svg>`;};

/* The four data classes */
const classes=t=>{const R=[[t.a,t.a2,0],[t.b,t.b2,1],[t.c,t.c2,2],[t.d,t.d2,3]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${R.map((r,i)=>{const y=24+i*42;return `<g ${sw}><rect x="20" y="${y}" width="110" height="34" rx="4" ${i<2?P:""} ${i>=2?`fill="${G}" fill-opacity="${i==2?".3":"1"}" stroke="${G}"`:""}/></g><text x="75" y="${y+21}" text-anchor="middle" ${i==3?PT:T} font-size="10">${r[0]}</text><path d="M134 ${y+17} H150" stroke="currentColor" stroke-width="1.2"/><path d="M146 ${y+13} l5 4 l-5 4" fill="none" stroke="currentColor" stroke-width="1.2"/>${two(158,y+14,r[1].split("|")[0],r[1].split("|")[1]||"")}`;}).join("").replace(/<text x="158"/g,`<text ${T} font-size="10" x="158"`)}</svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 aiftoken:BI(token,{alt:"Text cut into pieces; the possible next pieces ranked by likelihood; the top one, in gold, is picked and added, and the loop repeats",w1:"Our",w2:"plant",w3:"used",rank:"possible next pieces, ranked",c1:"water",c2:"less",c3:"about",pick1:"pick and add,",pick2:"then repeat",loop:"Likely text, not checked text."},{alt:"Un texte découpé en morceaux ; les morceaux suivants possibles classés par probabilité ; le premier, en or, est choisi et ajouté, et la boucle recommence",w1:"L’usine",w2:"a",w3:"utilisé",rank:"suites possibles, classées",c1:"de l’eau",c2:"moins",c3:"environ",pick1:"choisir, ajouter,",pick2:"recommencer",loop:"Un texte probable, pas un texte vérifié."}),
 aifdesk:BI(desk,{alt:"A desk as the context window: attached files, the whole conversation and the answer being written in gold all take room under the same limit",a1:"instructions",a2:"and files",b1:"the whole",b2:"conversation",c1:"the answer",c2:"being written",edge:"the window’s limit, in tokens"},{alt:"Un bureau comme fenêtre de contexte : fichiers joints, toute la conversation et la réponse en cours, en or, prennent place sous la même limite",a1:"consignes",a2:"et fichiers",b1:"toute la",b2:"conversation",c1:"la réponse",c2:"en cours",edge:"la limite de la fenêtre, en jetons"}),
 aiffamily:BI(family,{alt:"A family tree of language models: general chat models, reasoning models, small models, and multimodal models in gold",root:"language models",a1:"chat",b1:"reasoning",c1:"small",d1:"multimodal",u1:"drafting,",u1b:"rewriting",u2:"analysis",u2b:"in steps",u3:"sorting,",u3b:"extraction",u4:"images,",u4b:"scans, audio"},{alt:"Un arbre de famille des modèles de langage : conversation, raisonnement, modèles légers, et multimodal en or",root:"modèles de langage",a1:"conversation",b1:"raisonnement",c1:"légers",d1:"multimodal",u1:"rédiger,",u1b:"reformuler",u2:"analyse",u2b:"par étapes",u3:"classer,",u3b:"extraire",u4:"images,",u4b:"scans, audio"}),
 aifmeter:BI(meter,{alt:"A cost meter: 3,000 input tokens at $3 per million and 500 output tokens at $15 per million, for 400 replies, give $6.60 a month",in1:"3,000 tokens in",out1:"500 tokens out",month:"a month",amt:"$6.60",pi:"$3 / million",po:"$15 / million",base:"400 supplier replies, example prices"},{alt:"Un compteur de coût : 3 000 jetons d’entrée à 3 $ le million et 500 jetons de sortie à 15 $ le million, pour 400 réponses, donnent 6,60 $ par mois",in1:"3 000 jetons entrée",out1:"500 jetons sortie",month:"par mois",amt:"6,60 $",pi:"3 $ / million",po:"15 $ / million",base:"400 réponses fournisseurs, prix d’exemple"}),
 aifplans:BI(plans,{alt:"Scattered personal phones on one side, each with its own settings; on the other, one business plan with contract terms, single sign-on and usage logs",plan:"business plan",r1:"contract terms",r2:"single sign-on",r3:"usage logs",l1:"personal accounts:",l2:"nobody knows what went in",p1:"one plan,",p2:"one set of rules"},{alt:"Des téléphones personnels dispersés, chacun avec ses réglages ; de l’autre côté, une offre entreprise avec contrat, authentification unique et journaux d’usage",plan:"offre entreprise",r1:"contrat",r2:"connexion unique",r3:"journaux d’usage",l1:"comptes personnels :",l2:"personne ne sait quoi",p1:"une offre,",p2:"une règle commune"}),
 aifbrief:BI(brief,{alt:"A brief on a clipboard with four numbered parts: goal and audience, context and sources, format, and limits in gold",a:"Goal and audience",a2:"what you want, for whom",b:"Context and sources",b2:"the facts and files to use",c:"Format",c2:"length, structure, language, tone",d:"Limits",d2:"what it must not do or promise"},{alt:"Un brief sur une écritoire en quatre parties numérotées : objectif et lecteur, contexte et sources, format, et limites en or",a:"Objectif et lecteur",a2:"ce que vous voulez, pour qui",b:"Contexte et sources",b2:"les faits et fichiers à utiliser",c:"Format",c2:"longueur, structure, langue, ton",d:"Limites",d2:"ce qu’il ne doit pas promettre"}),
 aiffunnel:BI(funnel,{alt:"A funnel of four steps to trace a claim: locate, compare, recompute, and record in gold",a:"Locate",a2:"",b:"Compare",b2:"",c:"Recompute",c2:"",d:"Record",d2:"source, page and date checked"},{alt:"Un entonnoir en quatre étapes pour remonter une affirmation : localiser, comparer, recalculer, et consigner en or",a:"Localiser",a2:"",b:"Comparer",b2:"",c:"Recalculer",c2:"",d:"Consigner",d2:"source, page et date du contrôle"}),
 aifclasses:BI(classes,{alt:"Four data classes, from public to personal, each with its rule: any approved tool, the company tool only, the company tool with the owner’s approval, and reduce first with a legal basis",a:"Public",a2:"any approved tool|",b:"Internal",b2:"company tool only|",c:"Confidential",c2:"company tool,|owner’s approval",d:"Personal",d2:"reduce first,|legal basis"},{alt:"Quatre catégories de données, de publiques à personnelles, chacune avec sa règle : tout outil autorisé, l’outil de l’entreprise, l’outil de l’entreprise avec l’accord du propriétaire, et réduire d’abord avec une base légale",a:"Publiques",a2:"tout outil autorisé|",b:"Internes",b2:"outil de l’entreprise|",c:"Confidentielles",c2:"outil d’entreprise,|accord du propriétaire",d:"Personnelles",d2:"réduire d’abord,|base légale"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{aif:[
 ["aifm1l1",0,2,{l:"art",art:"aiftoken",h:_("One piece at a time","Un morceau à la fois"),p:_("The model scores every possible next piece, picks one, adds it and starts again. Nothing in that loop checks whether the sentence is true.","Le modèle note chaque morceau suivant possible, en choisit un, l’ajoute et recommence. Rien dans cette boucle ne vérifie si la phrase est vraie.")}],
 ["aifm1l2",0,2,{l:"art",art:"aifdesk",h:_("The desk fills up","Le bureau se remplit"),p:_("Attached files, every earlier turn and the answer being written all share one limit. In a long chat, early instructions lose weight.","Fichiers joints, chaque échange passé et la réponse en cours partagent une seule limite. Dans une longue conversation, les premières consignes perdent du poids.")}],
 ["aifm1l3",0,1,{l:"art",art:"aiffamily",h:_("Four branches of one family","Quatre branches d’une même famille"),p:_("General chat models draft and explain, reasoning models work in steps, small models sort and extract, and multimodal models also read images, scans and audio.","Les modèles de conversation rédigent et expliquent, ceux de raisonnement procèdent par étapes, les modèles légers classent et extraient, et les multimodaux lisent aussi images, scans et audio.")}],
 ["aifm1l4",0,2,{l:"art",art:"aifmeter",h:_("$6.60 a month in tokens","6,60 $ par mois en jetons"),p:_("400 supplier replies, 3,000 tokens in and 500 out each, at example prices of $3 and $15 per million. The token bill is small; the checking time is the real cost.","400 réponses fournisseurs, 3 000 jetons d’entrée et 500 de sortie chacune, à 3 $ et 15 $ le million (prix d’exemple). La facture de jetons est faible ; le vrai coût, c’est le temps de vérification.")}],
 ["aifm2l1",0,2,{l:"art",art:"aifplans",h:_("Sixty accounts or one plan","Soixante comptes ou une offre"),p:_("With personal accounts, each user sets how data is used and nobody can see what was shared. A business plan brings contract terms, single sign-on and usage logs.","Avec des comptes personnels, chacun règle l’usage des données et personne ne voit ce qui a été partagé. Une offre entreprise apporte un contrat, une connexion unique et des journaux d’usage.")}],
 ["aifm3l1",0,2,{l:"art",art:"aifbrief",h:_("Brief it like a colleague","Briefer comme un collègue"),p:_("Goal and audience, context and sources, format, and limits. The fourth part is the one that stops the model promising payment terms nobody agreed.","Objectif et lecteur, contexte et sources, format, et limites. C’est la quatrième partie qui empêche le modèle de promettre des délais de paiement jamais convenus.")}],
 ["aifm4l2",0,1,{l:"art",art:"aiffunnel",h:_("From claim to checked figure","De l’affirmation au chiffre vérifié"),p:_("Find the exact passage, compare figure, unit, year and scope, recompute it yourself, and record what you checked. The 91 % rise did not survive the second step.","Trouver le passage exact, comparer chiffre, unité, année et périmètre, recalculer soi-même, et consigner le contrôle. La hausse de 91 % n’a pas passé la deuxième étape.")}],
 ["aifm5l1",0,2,{l:"art",art:"aifclasses",h:_("Classify before you paste","Classer avant de coller"),p:_("The class of the data decides the tool, not the purpose of the task. The supplier contract was confidential: company tool, with the owner’s approval.","C’est la catégorie des données qui décide de l’outil, pas le but de la tâche. Le contrat fournisseur était confidentiel : outil de l’entreprise, avec l’accord du propriétaire.")}]
]});
})();
