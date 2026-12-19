/* Engraved illustrations (style B1) for course ai4, AI-Assisted Development. Same style and placement mechanism as
   courses/art-i9.js. Case company: Brightwater Advisory (the ESG data checker). Inner labels: font size 10 or more, short
   words, inside the frame. */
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

/* Three kinds of help */
const kinds=t=>{const X=i=>52+i*98;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M${X(0)-30} 60 h60 v40 h-36 l-12 10 v-10 h-12 Z" ${P}/></g>
<g ${sw}><rect x="${X(1)-32}" y="56" width="64" height="52" rx="3" ${P}/><path d="M${X(1)-24} 70 h30 M${X(1)-24} 80 h40 M${X(1)-24} 90 h20"/></g><path d="M${X(1)} 86 v10" stroke="${G}" stroke-width="2"/>
<g ${sw}>${[0,1,2].map(i=>`<rect x="${X(2)-26+i*8}" y="${52+i*8}" width="36" height="44" ${P}/>`).join("")}</g>
<circle cx="${X(2)+22}" cy="${60}" r="9" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle">${two(X(0),140,t.a1,t.a2)}${two(X(1),140,t.b1,t.b2)}${two(X(2),140,t.c1,t.c2,` fill="${G}"`)}</g></svg>`;};

/* The one-page spec */
const spec=t=>{const L=[[t.a,t.a2],[t.b,t.b2],[t.c,t.c2],[t.d,t.d2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="30" y="18" width="240" height="176" ${P}/></g>
<path d="M264 18 h6 v176 h-6 Z" ${H}/>
${L.map(([h,p],i)=>{const y=40+i*40;return `<text x="46" y="${y}" ${T} font-size="10"${i==2?` fill="${G}"`:""}>${h}</text><text x="46" y="${y+15}" ${T} font-size="10" font-weight="600">${p}</text><path d="M46 ${y+24} H254" stroke="currentColor" stroke-width=".6"/>`;}).join("")}</svg>`;};

/* Ask, read the diff, run the tests, commit */
const cycle=t=>{const S=[t.a,t.b,t.c,t.d],A=[-90,0,90,180];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="100" r="58" fill="none" stroke="${G}" stroke-width="2"/>
${A.map(a=>{const r=(a+45)*Math.PI/180,x=150+58*Math.cos(r),y=100+58*Math.sin(r),d=r+Math.PI/2;return `<path d="M${(x-6*Math.cos(d)+4*Math.sin(d)).toFixed(1)} ${(y-6*Math.sin(d)-4*Math.cos(d)).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} L${(x-6*Math.cos(d)-4*Math.sin(d)).toFixed(1)} ${(y-6*Math.sin(d)+4*Math.cos(d)).toFixed(1)}" fill="none" stroke="${G}" stroke-width="2"/>`;}).join("")}
${A.map((a,i)=>{const r=a*Math.PI/180,x=150+58*Math.cos(r),y=100+58*Math.sin(r);return `<g ${sw}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" ${P}/></g><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="10" fill="currentColor">${i+1}</text>`;}).join("")}
<g ${T} font-size="10"><text x="150" y="30" text-anchor="middle">${S[0]}</text><text x="220" y="104">${S[1]}</text><text x="150" y="182" text-anchor="middle">${S[2]}</text><text x="80" y="104" text-anchor="end">${S[3]}</text></g>
<text x="150" y="104" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.one}</text></svg>`;};

/* Back to yesterday's working version */
const revert=t=>{const X=i=>40+i*55;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${X(0)} 100 H${X(4)}" stroke="currentColor" stroke-width="1.6"/>
${[0,1,2,3].map(i=>`<circle cx="${X(i)}" cy="100" r="9" ${i==3?`fill="${G}"`:'fill="currentColor"'}/>`).join("")}
<g ${sw}><circle cx="${X(4)}" cy="100" r="9" ${P}/></g><path d="M${X(4)-6} 94 l12 12 M${X(4)+6} 94 l-12 12" stroke="currentColor" stroke-width="2"/>
<path d="M${X(4)} 82 C${X(4)} 50 ${X(3)} 50 ${X(3)} 82" fill="none" stroke="${G}" stroke-width="1.8"/><path d="M${X(3)-5} 76 l5 6 l5 -6" fill="none" stroke="${G}" stroke-width="1.8"/>
<g ${T} font-size="10" text-anchor="middle">${two(X(3),126,t.y1,t.y2,` fill="${G}"`)}${two(X(4),126,t.b1,t.b2)}<text x="${(X(3)+X(4))/2}" y="44" fill="${G}">${t.rev}</text><text x="${X(1)}" y="126">${t.com}</text></g></svg>`;};

/* Edge cases to test */
const edges=t=>{const C=[[t.a,"∅"],[t.b,"| ? |"],[t.c,"0"],[t.d,"abc"]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${C.map(([l,s],i)=>{const x=24+(i%2)*134,y=30+Math.floor(i/2)*82;return `<g ${sw}><rect x="${x}" y="${y}" width="118" height="58" rx="3" ${P}/></g><text x="${x+59}" y="${y+28}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="16" fill="${G}">${s}</text><text x="${x+59}" y="${y+48}" text-anchor="middle" ${T} font-size="10">${l}</text>`;}).join("")}
<text x="150" y="200" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* A key in the code: revoke it, store it apart */
const key=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="40" width="110" height="120" rx="3" ${P}/><path d="M36 58 h70 M36 70 h50 M36 118 h80 M36 130 h60"/></g>
<rect x="34" y="84" width="90" height="16" fill="${G}"/>
<text x="79" y="96" text-anchor="middle" font-family="monospace" font-weight="700" font-size="10" fill="#FBF6EE">API_KEY=sk-…</text>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M144 100 H176"/><path d="M170 95 l6 5 l-6 5"/></g>
<g ${sw}><rect x="186" y="62" width="88" height="76" rx="6" ${P}/><circle cx="230" cy="100" r="16"/><path d="M230 100 l8 -8"/></g>
<g ${T} font-size="10" text-anchor="middle">${two(79,180,t.a1,t.a2)}${two(230,160,t.b1,t.b2)}</g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ai4kinds:BI(kinds,{alt:"Three kinds of help: a chat bubble, an editor with a gold cursor, and a stack of project files with a gold coding agent",a1:"chat:",a2:"explain, debug",b1:"in the editor:",b2:"suggestions",c1:"coding agent:",c2:"whole project"},{alt:"Trois formes d’aide : une bulle de conversation, un éditeur avec un curseur doré, et une pile de fichiers de projet avec un agent de code doré",a1:"conversation :",a2:"expliquer, corriger",b1:"dans l’éditeur :",b2:"suggestions",c1:"agent de code :",c2:"tout le projet"}),
 ai4spec:BI(spec,{alt:"A one-page spec with four parts: purpose, inputs, rules in gold, and output",a:"purpose",a2:"check site files before analysts do",b:"inputs",b2:"one .xlsx per site, five columns",c:"rules",c2:"3 months, no negatives, flag > 40 %",d:"output",d2:"one report: file, row, reason"},{alt:"Une spécification d’une page en quatre parties : objet, entrées, règles en or, et sortie",a:"objet",a2:"vérifier avant les analystes",b:"entrées",b2:"un .xlsx par site, cinq colonnes",c:"règles",c2:"3 mois, pas de négatif, alerte > 40 %",d:"sortie",d2:"un rapport : fichier, ligne, raison"}),
 ai4cycle:BI(cycle,{alt:"A gold loop of four steps around one small change: ask, read the diff, run the tests, commit",a:"ask",b:"read the diff",c:"run the tests",d:"commit",one:"one change"},{alt:"Une boucle dorée de quatre étapes autour d’un petit changement : demander, lire le diff, lancer les tests, valider",a:"demander",b:"lire le diff",c:"lancer les tests",d:"valider",one:"un changement"}),
 ai4revert:BI(revert,{alt:"A line of saved versions; the newest is broken and crossed out; a gold arrow goes back to yesterday’s working version",y1:"yesterday:",y2:"working",b1:"today:",b2:"broken",rev:"go back",com:"saved versions"},{alt:"Une ligne de versions enregistrées ; la plus récente est cassée et barrée ; une flèche dorée revient à la version d’hier qui marchait",y1:"hier :",y2:"fonctionne",b1:"aujourd’hui :",b2:"cassé",rev:"revenir",com:"versions enregistrées"}),
 ai4edges:BI(edges,{alt:"Four tiles of edge cases to test: an empty file, a missing column, zero last year, and text in a number cell",a:"empty file",b:"missing column",c:"zero last year",d:"text in a number",cap:"what breaks code is rarely the normal case"},{alt:"Quatre tuiles de cas limites à tester : un fichier vide, une colonne manquante, zéro l’an dernier, et du texte dans une cellule numérique",a:"fichier vide",b:"colonne manquante",c:"zéro l’an dernier",d:"texte dans un nombre",cap:"le cas normal casse rarement le code"}),
 ai4key:BI(key,{alt:"A script with an API key pasted in, in gold; an arrow to a locked secrets store",a1:"key in the script:",a2:"revoke it now",b1:"secrets store",b2:"or environment"},{alt:"Un script avec une clé d’API collée dedans, en or ; une flèche vers un coffre de secrets verrouillé",a1:"clé dans le script :",a2:"la révoquer",b1:"coffre de secrets",b2:"ou environnement"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai4:[
 ["ai4m1l1",0,2,{l:"art",art:"ai4kinds",h:_("From a chat to an agent","D’une conversation à un agent"),p:_("A chat explains code and debugs an error; an in-editor assistant suggests as you type; a coding agent reads the whole project, runs commands and tests, and shows you the changes.","Une conversation explique du code et corrige une erreur ; un assistant dans l’éditeur propose pendant la frappe ; un agent de code lit tout le projet, lance commandes et tests, et montre les changements.")}],
 ["ai4m1l2",0,1,{l:"art",art:"ai4spec",h:_("One page before any code","Une page avant tout code"),p:_("Purpose, inputs, rules and output, written before the first prompt. The rules are the part to get exactly right: three months present, no negatives, a flag for changes over 40 %.","Objet, entrées, règles et sortie, écrits avant la première demande. Les règles sont la partie à rédiger avec soin : trois mois présents, pas de valeur négative, une alerte au-delà de 40 % de variation.")}],
 ["ai4m2l1",0,1,{l:"art",art:"ai4cycle",h:_("Small steps you can undo","De petits pas réversibles"),p:_("Ask for one change, read exactly which lines changed, run the tests on the sample files, then commit a working version with a clear message.","Demander un seul changement, lire exactement les lignes modifiées, lancer les tests sur les fichiers d’exemple, puis valider une version qui marche avec un message clair.")}],
 ["ai4m2l1",0,2,{l:"art",art:"ai4revert",h:_("Yesterday’s version saves the day","La version d’hier sauve la journée"),p:_("Asked to add the 40 % rule, the assistant also rewrote how files are read, and nothing worked. Because yesterday’s working version was committed, Priya could go back to it.","Quand on lui a demandé la règle des 40 %, l’assistant a aussi réécrit la lecture des fichiers, et plus rien ne marchait. La version d’hier ayant été validée, Priya a pu y revenir.")}],
 ["ai4m2l2",0,1,{l:"art",art:"ai4edges",h:_("Test the awkward cases","Tester les cas gênants"),p:_("An empty file, a missing column, zero last year, text in a number cell: these are what break a checker. Ask the assistant to explain each changed block, and test each case.","Un fichier vide, une colonne manquante, zéro l’an dernier, du texte dans une cellule numérique : c’est ce qui casse un vérificateur. Demandez à l’assistant d’expliquer chaque bloc modifié, et testez chaque cas.")}],
 ["ai4m3l1",0,1,{l:"art",art:"ai4key",h:_("A key in the code is a key in public","Une clé dans le code est une clé publique"),p:_("An API key was pasted into the script, and the repository was shared with a contractor. Revoke the key now, issue a new one, and load it from a secrets store or the environment.","Une clé d’API était collée dans le script, et le dépôt partagé avec un prestataire. Révoquer la clé tout de suite, en émettre une nouvelle, et la charger depuis un coffre de secrets ou l’environnement.")}]
]});
})();
