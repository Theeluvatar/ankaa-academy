/* Engraved illustrations (style B1) for course ai2, Connected AI Assistants: RAG and MCP. Same style and placement mechanism
   as courses/art-i9.js. Case company: Brightwater Advisory. Inner labels: font size 10 or more, short words, inside the frame. */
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
const arrow=(x1,x2,y)=>`<path d="M${x1} ${y} H${x2}" stroke="currentColor" stroke-width="1.4"/><path d="M${x2-5} ${y-4} l5 4 l-5 4" fill="none" stroke="currentColor" stroke-width="1.4"/>`;

/* The RAG pipeline */
const rag=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2].map(i=>`<rect x="${16+i*4}" y="${70+i*4}" width="34" height="44" ${P}/>`).join("")}</g>
${arrow(62,80,96)}
<g ${sw}>${[0,1,2,3].map(i=>`<rect x="84" y="${72+i*13}" width="30" height="10" ${P}/>`).join("")}</g>
${arrow(120,138,96)}
<g fill="currentColor">${[[150,80],[160,92],[152,104],[168,84],[172,108],[164,116]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g><circle cx="168" cy="84" r="5" fill="${G}"/>
${arrow(184,202,96)}
<g ${sw}><path d="M208 70 h70 v44 h-46 l-12 10 v-10 h-12 Z" ${P}/></g>
<path d="M218 84 h50 M218 96 h34" stroke="currentColor" stroke-width="1"/><rect x="254" y="92" width="14" height="8" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="36" y="134">${t.a}</text><text x="99" y="134">${t.b}</text><text x="161" y="134">${t.c}</text><text x="243" y="144">${t.d}</text></g>
<text x="150" y="176" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;

/* Three ways to give a model knowledge */
const three=t=>{const X=i=>58+i*92;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2].map(i=>`<circle cx="${X(i)}" cy="86" r="34" ${i==1?`fill="${G}" stroke="${G}"`:P}/>`).join("")}</g>
<g ${sw}><rect x="${X(0)-14}" y="72" width="16" height="22"/><rect x="${X(0)-2}" y="78" width="16" height="22"/></g>
<g fill="none" stroke="#FBF6EE" stroke-width="1.6"><path d="M${X(1)-16} 72 v28 M${X(1)-8} 72 v28 M${X(1)} 72 v28 M${X(1)+8} 76 v24"/><circle cx="${X(1)+12}" cy="92" r="6"/><path d="M${X(1)+16} 96 l6 6"/></g>
<g ${sw}><circle cx="${X(2)}" cy="86" r="14"/><path d="M${X(2)-8} 86 q8 -12 16 0 q-8 12 -16 0"/></g>
<g ${T} font-size="10" text-anchor="middle">${two(X(0),140,t.a1,t.a2)}${two(X(1),140,t.b1,t.b2,` fill="${G}"`)}${two(X(2),140,t.c1,t.c2)}</g>
<path d="M30 182 H270" stroke="currentColor" stroke-width="1"/><path d="M264 177 l6 5 l-6 5" fill="none" stroke="currentColor" stroke-width="1"/>
<text x="150" y="198" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* Search only what the person asking can open */
const perms=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2,3].map(i=>`<path d="M${30+i*62} 64 h20 l6 6 h26 v46 h-52 Z" ${P}/>`).join("")}</g>
<g ${sw}><rect x="${30+3*62+16}" y="86" width="20" height="16" ${P}/><path d="M${30+3*62+20} 86 v-5 a6 6 0 0 1 12 0 v5"/></g>
<g fill="none" stroke="${G}" stroke-width="2"><path d="M56 150 V122 M118 150 V122 M180 150 V122"/></g>
<path d="M242 150 V122" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M234 132 l16 12 M250 132 l-16 12" stroke="currentColor" stroke-width="2"/>
<g fill="${G}"><circle cx="118" cy="166" r="8"/><path d="M104 192 q14 -20 28 0 Z"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="108" y="48">${t.can}</text>${two(250,34,t.cf1,t.cf2)}<text x="210" y="178">${t.rule1}</text><text x="210" y="191">${t.rule2}</text></g></svg>`;

/* 36 of 50 test questions found the right source */
const test=t=>{let o="";for(let i=0;i<50;i++){const r=Math.floor(i/10),c=i%10,x=56+c*20,y=40+r*20;o+=`<circle cx="${x}" cy="${y}" r="6.5" ${i<36?`fill="${G}"`:'fill="none" stroke="currentColor" stroke-width="1.2"'}/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<text x="150" y="160" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="22" fill="${G}">36 / 50 = 72 %</text>
<text x="150" y="182" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* One standard plug for many apps */
const mcp=t=>{const A=[[44,50],[44,150]],S=[[240,40,t.crm],[250,105,t.files],[240,170,t.db]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.2">${A.map(([x,y])=>`<path d="M${x+30} ${y} L130 105"/>`).join("")}${S.map(([x,y])=>`<path d="M170 105 L${x-26} ${y}"/>`).join("")}</g>
<g ${sw}>${A.map(([x,y])=>`<rect x="${x-28}" y="${y-16}" width="58" height="32" rx="4" ${P}/>`).join("")}${S.map(([x,y])=>`<rect x="${x-24}" y="${y-14}" width="48" height="28" ${P}/>`).join("")}</g>
<rect x="128" y="88" width="44" height="34" rx="6" fill="${G}" stroke="${G}"/>
<g fill="none" stroke="#FBF6EE" stroke-width="2"><path d="M142 88 v-8 M158 88 v-8"/></g>
<text x="150" y="110" text-anchor="middle" ${PT} font-size="10">MCP</text>
<g ${T} font-size="10" text-anchor="middle"><text x="45" y="54">${t.as}</text><text x="45" y="154">${t.as}</text>${S.map(([x,y,l])=>`<text x="${x}" y="${y+4}">${l}</text>`).join("")}<text x="150" y="146" fill="${G}">${t.one}</text></g></svg>`;};

/* Hidden instructions, and the person who approves */
const inject=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="24" y="36" width="90" height="120" ${P}/><path d="M36 54 h66 M36 66 h66 M36 78 h50 M36 120 h66 M36 132 h40"/></g>
<rect x="34" y="92" width="70" height="16" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 2"/>
${arrow(120,150,96)}
<g ${sw}><rect x="154" y="78" width="46" height="36" rx="4" ${P}/></g>
${arrow(204,226,96)}
<g ${sw}><rect x="230" y="78" width="50" height="36" rx="4" ${P}/></g>
<path d="M244 96 l6 6 l12 -14" fill="none" stroke="${G}" stroke-width="2.4"/>
<g ${T} font-size="10" text-anchor="middle"><text x="69" y="174">${t.doc}</text><text x="177" y="100">AI</text><text x="255" y="134">${t.ap1}</text><text x="255" y="147">${t.ap2}</text><text x="69" y="28" fill="${G}">${t.hid}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ai2rag:BI(rag,{alt:"Documents are split into chunks, turned into points in a search index, the closest one in gold is retrieved, and the answer cites it",a:"documents",b:"chunks",c:"index",d:"answer + source",cap:"answers you can check in one click"},{alt:"Les documents sont découpés en passages, transformés en points dans un index, le plus proche en or est retrouvé, et la réponse le cite",a:"documents",b:"passages",c:"index",d:"réponse + source",cap:"des réponses vérifiables en un clic"}),
 ai2three:BI(three,{alt:"Three discs: long context with a few documents attached, RAG in gold searching a large library, fine-tuning reshaping the model itself",a1:"long context:",a2:"a few documents",b1:"RAG: search",b2:"a large library",c1:"fine-tuning:",c2:"change the model",cap:"pick the lightest option that works"},{alt:"Trois disques : contexte long avec quelques documents joints, RAG en or qui cherche dans une grande bibliothèque, ajustement fin qui modifie le modèle lui-même",a1:"contexte long :",a2:"quelques fichiers",b1:"RAG : chercher dans",b2:"une grande base",c1:"ajustement fin :",c2:"modifier le modèle",cap:"choisir l’option la plus légère qui marche"}),
 ai2perms:BI(perms,{alt:"Four folders; three the consultant can open are linked in gold to her search; a locked confidential pitch folder is cut off",can:"folders she can open",cf1:"confidential",cf2:"pitch",rule1:"search only what",rule2:"the asker can open"},{alt:"Quatre dossiers ; les trois que la consultante peut ouvrir sont reliés en or à sa recherche ; un dossier de proposition confidentielle, verrouillé, est coupé",can:"dossiers qu’elle peut ouvrir",cf1:"proposition",cf2:"confidentielle",rule1:"ne chercher que ce que",rule2:"le demandeur peut ouvrir"}),
 ai2test:BI(test,{alt:"Fifty dots for fifty test questions; 36 in gold where the right source was in the top five: 72 percent",cap:"right source in the top 5, on 50 real questions"},{alt:"Cinquante points pour cinquante questions de test ; 36 en or où la bonne source figurait dans les cinq premières : 72 %",cap:"bonne source dans les 5 premières, sur 50 vraies questions"}),
 ai2mcp:BI(mcp,{alt:"Two assistants on the left plug into one gold MCP connector, which reaches a CRM, files and a database on the right",as:"assistant",crm:"CRM",files:"files",db:"database",one:"one standard"},{alt:"Deux assistants à gauche se branchent sur un connecteur MCP doré, qui atteint un CRM, des fichiers et une base de données à droite",as:"assistant",crm:"CRM",files:"fichiers",db:"base",one:"un standard"}),
 ai2inject:BI(inject,{alt:"A supplier questionnaire with a hidden instruction outlined in gold goes to the assistant; any sending needs a person’s approval, marked by a gold tick",doc:"supplier file",hid:"hidden white text",ap1:"a person",ap2:"approves"},{alt:"Un questionnaire fournisseur avec une instruction cachée encadrée en or passe par l’assistant ; tout envoi demande l’accord d’une personne, marqué par une coche dorée",doc:"fichier fournisseur",hid:"texte blanc caché",ap1:"une personne",ap2:"valide"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai2:[
 ["ai2m1l1",0,2,{l:"art",art:"ai2rag",h:_("Look it up, then answer","Chercher, puis répondre"),p:_("Documents are converted to text, split into passages and indexed by meaning. For each question the closest passages are retrieved, and the answer links back to them.","Les documents sont convertis en texte, découpés en passages et indexés par leur sens. Pour chaque question, les passages les plus proches sont retrouvés, et la réponse renvoie vers eux.")}],
 ["ai2m1l2",0,1,{l:"art",art:"ai2three",h:_("The lightest option that works","L’option la plus légère qui marche"),p:_("Attach a few documents to the chat; search a large, changing library with RAG; or, rarely, fine-tune the model. Brightwater’s nine years of proposals call for RAG.","Joindre quelques documents à la conversation ; chercher dans une grande base changeante avec le RAG ; ou, rarement, ajuster le modèle. Les neuf ans de propositions de Brightwater appellent le RAG.")}],
 ["ai2m2l1",0,1,{l:"art",art:"ai2perms",h:_("Only what you could open anyway","Seulement ce que vous pourriez ouvrir"),p:_("The pilot index was built with an administrator’s access, so Priya saw a fee from a confidential pitch she is not on. A knowledge base must search only what the person asking can already open.","L’index du pilote avait été construit avec un accès administrateur : Priya a vu un tarif d’une proposition confidentielle hors de son périmètre. Une base de connaissances ne doit chercher que ce que le demandeur peut déjà ouvrir.")}],
 ["ai2m2l2",0,2,{l:"art",art:"ai2test",h:_("Measure before you trust","Mesurer avant de faire confiance"),p:_("On 50 real questions, the right source came back in the top five 36 times: 72 %. Answers were faithful to their sources 90 % of the time, and rated useful 64 %.","Sur 50 vraies questions, la bonne source est revenue dans les cinq premières 36 fois : 72 %. Les réponses étaient fidèles à leurs sources dans 90 % des cas, et jugées utiles dans 64 %.")}],
 ["ai2m3l1",0,1,{l:"art",art:"ai2mcp",h:_("One plug for many apps","Une prise pour de nombreuses applications"),p:_("The Model Context Protocol, an open standard introduced in November 2024, lets assistants reach apps and data through a common interface: tools to act, resources to read, prompts to reuse.","Le Model Context Protocol, standard ouvert lancé en novembre 2024, permet aux assistants d’atteindre applications et données par une interface commune : des outils pour agir, des ressources à lire, des modèles à réutiliser.")}],
 ["ai2m3l2",0,1,{l:"art",art:"ai2inject",h:_("When a document gives orders","Quand un document donne des ordres"),p:_("A supplier questionnaire hid white text telling the assistant to email the client list. Least privilege and a person’s approval for sending, deleting, paying or sharing stop it.","Un questionnaire fournisseur cachait un texte blanc demandant à l’assistant d’envoyer la liste des clients. Le moindre privilège et l’accord d’une personne pour envoyer, supprimer, payer ou partager l’arrêtent.")}]
]});
})();
