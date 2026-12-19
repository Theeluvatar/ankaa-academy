/* Engraved illustrations (style B1) for course ai1, Working Professionally with LLMs. Same style and placement mechanism
   as courses/art-i9.js. Case company: Brightwater Advisory. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const PT='font-family="Manrope,sans-serif" font-weight="700" fill="#FBF6EE"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Personal accounts or a company plan */
const plans=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}>${[40,72,104].map(x=>`<rect x="${x}" y="64" width="24" height="44" rx="4" ${P}/><path d="M${x+8} 102 h8"/>`).join("")}</g>
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"><path d="M52 60 C60 30 90 30 96 44 M84 60 C96 40 116 40 120 52"/></g>
<g ${sw}><rect x="186" y="64" width="80" height="50" rx="4" ${P}/><path d="M206 120 h40 M226 114 v6"/></g>
<path d="M226 74 l14 5 v10 c0 8 -6 13 -14 16 c-8 -3 -14 -8 -14 -16 v-10 Z" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle">${two(76,136,t.a1,t.a2)}${two(226,146,t.b1,t.b2)}</g></svg>`;

/* Four things that change the answer */
const caps=t=>{const X=i=>42+i*72;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2,3].map(i=>`<rect x="${X(i)-26}" y="58" width="52" height="52" rx="6" ${P}/>`).join("")}</g>
<g ${sw}><path d="M${X(0)-14} 72 h28 v26 h-28 Z M${X(0)-14} 80 h28"/></g><path d="M${X(0)+4} 84 l6 10 M${X(0)+10} 84 l-6 10" stroke="${G}" stroke-width="2"/>
<g ${sw}><rect x="${X(1)-16}" y="70" width="32" height="28"/><path d="M${X(1)} 70 v28 M${X(1)-16} 84 h32"/></g>
<g ${sw}><path d="M${X(2)-14} 96 l12 -12 M${X(2)-2} 84 a6 6 0 1 0 6 -8 l-3 3 l-3 -3 l3 -3 a6 6 0 0 0 -6 8"/><path d="M${X(2)+6} 94 h10 M${X(2)+11} 89 v10"/></g>
<g fill="none" stroke="${G}" stroke-width="2"><path d="M${X(3)-12} 96 a14 14 0 0 1 24 -12"/><path d="M${X(3)} 92 l8 -10"/></g>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c,t.d].map((l,i)=>{const p=l.split("|");return two(X(i),130,p[0],p[1]||"");}).join("")}</g></svg>`;};

/* A brief in six parts */
const brief=t=>{const L=[t.a,t.b,t.c,t.d,t.e,t.f];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="70" y="24" width="160" height="170" rx="4" ${P}/><rect x="120" y="16" width="60" height="16" rx="3" ${P}/></g>
<path d="M224 24 h6 v170 h-6 Z" ${H}/>
${L.map((l,i)=>{const y=52+i*24;return `<circle cx="88" cy="${y}" r="9" fill="${i==0?G:"none"}" stroke="${i==0?G:"currentColor"}" stroke-width="1.3"/><text x="88" y="${y+4}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="10" fill="${i==0?"#FBF6EE":"currentColor"}">${i+1}</text><text x="104" y="${y+4}" ${T} font-size="10">${l}</text>`;}).join("")}</svg>`;};

/* In steps, not in one leap */
const steps=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 170 H90 V136 H150 V102 H210 V68 H270" /></g>
<path d="M30 170 C60 60 200 40 270 60" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>
<path d="M150 70 l16 16 M166 70 l-16 16" stroke="currentColor" stroke-width="2"/>
<g fill="${G}">${[[60,170],[120,136],[180,102],[240,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="60" y="190">${t.a}</text><text x="120" y="156">${t.b}</text><text x="180" y="122">${t.c}</text><text x="240" y="88">${t.d}</text><text x="158" y="40">${t.leap}</text></g></svg>`;

/* The study that does not exist */
const ghost=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="30" y="40" width="110" height="130" ${P}/><path d="M42 58 h86 M42 70 h86 M42 82 h60 M42 140 h86 M42 152 h70"/></g>
<text x="85" y="122" text-anchor="middle" ${TC} font-size="28">63 %</text>
<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 4"><rect x="176" y="56" width="90" height="100"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M150 110 h10 M172 110 h-6"/></g>
<text x="221" y="114" text-anchor="middle" ${TC} font-size="30">?</text>
<g ${T} font-size="10" text-anchor="middle"><text x="85" y="188">${t.memo}</text>${two(221,176,t.s1,t.s2)}</g></svg>`;

/* Brightwater's standard workflow */
const flow=t=>{const S=[t.a,t.b,t.c,t.d,t.e],X=i=>34+i*58;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${X(0)} 100 H${X(4)}" stroke="currentColor" stroke-width="1.4"/>
<g ${sw}>${S.map((s,i)=>`<circle cx="${X(i)}" cy="100" r="17" ${i==4?`fill="${G}" stroke="${G}"`:P}/>`).join("")}</g>
<g font-family="Manrope,sans-serif" font-weight="800" font-size="12" text-anchor="middle">${S.map((s,i)=>`<text x="${X(i)}" y="104" fill="${i==4?"#FBF6EE":"currentColor"}">${i+1}</text>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${S.map((s,i)=>{const p=s.split("|");return two(X(i),i%2?60:136,p[0],p[1]||"",i==4?` fill="${G}"`:"");}).join("")}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ai1plans:BI(plans,{alt:"Left, three personal phones sharing data in all directions; right, one company workstation with a gold shield",a1:"personal accounts:",a2:"nobody knows what left",b1:"company plan:",b2:"contract and control"},{alt:"À gauche, trois téléphones personnels qui partagent des données dans tous les sens ; à droite, un poste d’entreprise avec un bouclier doré",a1:"comptes personnels :",a2:"rien n’est tracé",b1:"offre entreprise :",b2:"contrat et contrôle"}),
 ai1caps:BI(caps,{alt:"Four tiles: a calendar crossed after a date for the knowledge cutoff, a window for the context window, tools, and a gold dial for model size and mode",a:"knowledge|cutoff",b:"context|window",c:"tools|",d:"size and|mode"},{alt:"Quatre tuiles : un calendrier barré après une date pour la date de coupure, une fenêtre pour la fenêtre de contexte, des outils, et un cadran doré pour la taille et le mode du modèle",a:"date de|coupure",b:"fenêtre de|contexte",c:"outils|",d:"taille et|mode"}),
 ai1brief:BI(brief,{alt:"A clipboard brief with six numbered parts, the first in gold: goal, context, constraints, format, examples, check",a:"goal",b:"context",c:"constraints",d:"format",e:"examples",f:"check"},{alt:"Un brief sur porte-documents en six parties numérotées, la première en or : objectif, contexte, contraintes, format, exemples, vérification",a:"objectif",b:"contexte",c:"contraintes",d:"format",e:"exemples",f:"vérification"}),
 ai1steps:BI(steps,{alt:"A staircase with gold points at outline, sections, revisions and final; a dashed leap straight to the top is crossed out",a:"outline",b:"sections",c:"revisions",d:"final",leap:"20 pages in one go"},{alt:"Un escalier avec des points dorés au plan, aux sections, aux révisions et à la version finale ; un saut en pointillés directement en haut est barré",a:"plan",b:"sections",c:"révisions",d:"final",leap:"20 pages d’un coup"}),
 ai1ghost:BI(ghost,{alt:"A memo citing 63 percent, and beside it a dashed empty frame with a question mark: the 2025 EU study it cites does not exist",memo:"client memo",s1:"cited study:",s2:"does not exist"},{alt:"Une note qui cite 63 %, et à côté un cadre vide en pointillés avec un point d’interrogation : l’étude européenne de 2025 citée n’existe pas",memo:"note client",s1:"étude citée :",s2:"introuvable"}),
 ai1flow:BI(flow,{alt:"Five numbered stations: classify, brief, draft in steps, verify, and own it in gold",a:"classify|",b:"brief|",c:"draft|in steps",d:"verify|",e:"own it|"},{alt:"Cinq étapes numérotées : classer, briefer, rédiger par étapes, vérifier, et assumer en or",a:"classer|",b:"briefer|",c:"rédiger|par étapes",d:"vérifier|",e:"assumer|"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai1:[
 ["ai1m1l1",0,2,{l:"art",art:"ai1plans",h:_("A company account, not a ban","Un compte d’entreprise, pas une interdiction"),p:_("A ban pushes people to their phones, where data use depends on each person’s settings and nobody knows what was shared. A business plan brings contract terms, central settings and an audit trail.","Une interdiction pousse vers les téléphones, où l’usage des données dépend des réglages de chacun et où personne ne sait ce qui a été partagé. Une offre entreprise apporte un contrat, des réglages centraux et une traçabilité.")}],
 ["ai1m1l2",0,1,{l:"art",art:"ai1caps",h:_("Know the machine before you type","Connaître l’outil avant de taper"),p:_("A training cutoff date, a limited context window, tools such as search and file reading, and a choice of model and mode: each changes what you can trust the answer to cover.","Une date de coupure, une fenêtre de contexte limitée, des outils comme la recherche et la lecture de fichiers, et un choix de modèle et de mode : chacun change ce que la réponse peut couvrir.")}],
 ["ai1m2l1",0,1,{l:"art",art:"ai1brief",h:_("A brief, not a wish","Un brief, pas un souhait"),p:_("Say the goal and why, give the context and documents, set constraints and the format, show an example, and ask it to flag uncertainty and list its sources.","Dire l’objectif et pourquoi, donner le contexte et les documents, fixer les contraintes et le format, montrer un exemple, et demander de signaler les incertitudes et de citer ses sources.")}],
 ["ai1m2l2",0,1,{l:"art",art:"ai1steps",h:_("Step by step beats one leap","Pas à pas plutôt que d’un bond"),p:_("A 20-page tender response asked for in one go came back generic, with invented numbers. An outline first, then each section with case studies attached, then revisions, gives a draft you can use.","Une réponse d’appel d’offres de 20 pages demandée d’un coup est revenue générique, avec des chiffres inventés. Un plan d’abord, puis chaque section avec les références jointes, puis les révisions, donnent un texte utilisable.")}],
 ["ai1m3l1",0,2,{l:"art",art:"ai1ghost",h:_("Open every source","Ouvrir chaque source"),p:_("The memo cited a 2025 EU study saying 63 % of companies missed their targets. Asked for the link, Priya searched: the study does not exist. Invented sources look exactly like real ones.","La note citait une étude européenne de 2025 selon laquelle 63 % des entreprises avaient manqué leurs objectifs. Priya a cherché le lien : l’étude n’existe pas. Une source inventée ressemble exactement à une vraie.")}],
 ["ai1m3l2",0,1,{l:"art",art:"ai1flow",h:_("Five steps to a memo you can sign","Cinq étapes vers une note signable"),p:_("Classify what can go into the tool, brief it, draft in steps, verify sources, numbers and dates, and own the result: a consultant edits, signs and is accountable.","Classer ce qui peut aller dans l’outil, le briefer, rédiger par étapes, vérifier sources, chiffres et dates, et assumer le résultat : un consultant relit, signe et en répond.")}]
]});
})();
