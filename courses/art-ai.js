/* Engraved illustrations (style B1) for course ai, AI for ESG Teams. Same style and placement mechanism as
   courses/art-i9.js. Case company: Nordline. The course is mostly text cards: drawings go into its four slide decks
   (ai11, ai13, ai32, ai51). Inner labels: font size 10 or more, short words, inside the frame. */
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

/* A precise number with no source */
const nosource=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M30 40 h150 v70 h-110 l-20 18 v-18 h-20 Z" ${P}/></g>
<path d="M48 64 h112 M48 80 h70" fill="none" stroke="currentColor" stroke-width="1.6"/>
<rect x="124" y="72" width="46" height="16" fill="${G}"/>
<g ${sw}><rect x="196" y="96" width="74" height="60" ${P}/><path d="M206 110 h54 M206 122 h54 M206 134 h34"/></g>
<path d="M190 92 l86 68 M276 92 l-86 68" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="140" y="126" fill="${G}">${t.num}</text><text x="233" y="180">${t.src}</text>${two(90,154,t.a1,t.a2)}</g></svg>`;

/* Think before you paste */
const paste=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="30" y="36" width="80" height="104" ${P}/><path d="M40 52 h60 M40 64 h60 M40 76 h40 M40 100 h60 M40 112 h50"/></g>
<rect x="40" y="84" width="60" height="10" fill="${G}"/><rect x="40" y="120" width="40" height="10" fill="${G}"/>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M120 88 H170"/><path d="M164 83 l6 5 l-6 5"/></g>
<g ${sw}><rect x="182" y="60" width="90" height="58" rx="6" ${P}/><circle cx="227" cy="89" r="12"/></g>
<path d="M176 54 l102 70 M278 54 l-102 70" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle">${two(70,160,t.a1,t.a2)}${two(227,140,t.b1,t.b2)}<text x="70" y="196" fill="${G}">${t.c}</text></g></svg>`;

/* AI flags, people decide */
const flags=t=>{let rows="";for(let i=0;i<8;i++){const y=34+i*16,f=i==2||i==5;rows+=`<rect x="30" y="${y}" width="150" height="12" ${f?`fill="${G}" opacity=".85"`:'fill="none" stroke="currentColor" stroke-width=".8"'}/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${rows}
<g fill="${G}">${[2,5].map(i=>`<path d="M186 ${40+i*16} l10 -6 v12 Z"/>`).join("")}</g>
<g fill="currentColor"><circle cx="240" cy="74" r="10"/><path d="M222 112 q18 -30 36 0 Z"/></g>
<path d="M200 74 H226 M200 122 H226" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="105" y="176">${t.rows}</text><text x="240" y="134">${t.per1}</text><text x="240" y="147">${t.per2}</text></g>
<text x="214" y="34" ${T} font-size="10" fill="${G}">${t.flag}</text></svg>`;};

/* A tested script instead of two days by hand */
const script=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2].map(i=>`<rect x="${24+i*6}" y="${44+i*6}" width="60" height="76" ${P}/>`).join("")}</g>
<g ${sw}><rect x="112" y="56" width="80" height="64" rx="4" ${P}/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><path d="M124 74 l8 6 l-8 6 M138 88 h20"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M96 88 H108"/><path d="M103 83 l5 5 l-5 5"/><path d="M196 88 H212"/><path d="M207 83 l5 5 l-5 5"/></g>
<g ${sw}><rect x="216" y="56" width="62" height="64" ${P}/><path d="M224 72 h46 M224 84 h46 M224 96 h46 M224 108 h46 M246 66 v50"/></g>
<path d="M70 170 l8 8 l14 -16" fill="none" stroke="${G}" stroke-width="2.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="60" y="142">${t.files}</text><text x="152" y="50">${t.sc}</text><text x="247" y="142">${t.out}</text><text x="98" y="180" text-anchor="start" fill="${G}">${t.test}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ainosource:BI(nosource,{alt:"A chatbot answer with a precise number in gold, and beside it a source document crossed out: there is none",num:"precise number",src:"no source",a1:"fluent is not",a2:"the same as correct"},{alt:"Une réponse de chatbot avec un chiffre précis en or, et à côté un document source barré : il n’y en a pas",num:"chiffre précis",src:"aucune source",a1:"fluide ne veut pas",a2:"dire exact"}),
 aipaste:BI(paste,{alt:"A supplier contract with names and terms marked in gold, an arrow towards an unapproved chatbot, crossed out",a1:"full supplier",a2:"contract",b1:"free, unapproved",b2:"tool",c:"names, terms, prices"},{alt:"Un contrat fournisseur avec noms et clauses marqués en or, une flèche vers un chatbot non approuvé, barré",a1:"contrat fournisseur",a2:"complet",b1:"outil gratuit,",b2:"non approuvé",c:"noms, clauses, prix"}),
 aiflags:BI(flags,{alt:"Rows of supplier data; two rows flagged in gold by the tool; a person beside them decides what to correct",rows:"70 supplier files",per1:"a person",per2:"decides",flag:"flagged"},{alt:"Des lignes de données fournisseurs ; deux lignes signalées en or par l’outil ; une personne à côté décide quoi corriger",rows:"70 fichiers fournisseurs",per1:"une personne",per2:"décide",flag:"signalé"}),
 aiscript:BI(script,{alt:"A stack of supplier files goes through a short script into one clean table; a gold tick marks the test on a few rows checked by hand",files:"70 files",sc:"script",out:"one table",test:"tested on a few rows"},{alt:"Une pile de fichiers fournisseurs passe par un court script vers un tableau propre ; une coche dorée marque le test sur quelques lignes vérifiées à la main",files:"70 fichiers",sc:"script",out:"un tableau",test:"testé sur quelques lignes"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai:[
 ["ai11",1,1,{l:"art",art:"ainosource",h:_("Precise does not mean right","Précis ne veut pas dire juste"),p:_("Nordline asked a chatbot for a diesel emission factor. It gave a precise number with no source. A language model writes the most plausible words; it does not check facts unless connected to sources.","Nordline a demandé un facteur d’émission du diesel à un chatbot. Il a donné un chiffre précis, sans source. Un modèle de langage écrit les mots les plus plausibles ; il ne vérifie rien s’il n’est pas relié à des sources.")}],
 ["ai13",1,1,{l:"art",art:"aipaste",h:_("Think before you paste","Réfléchir avant de coller"),p:_("The team wanted to paste a full supplier contract into a free chatbot. Use only tools your company has approved, and remove names, personal data and terms you do not need.","L’équipe voulait coller un contrat fournisseur complet dans un chatbot gratuit. N’utilisez que des outils approuvés par l’entreprise, et retirez noms, données personnelles et clauses inutiles.")}],
 ["ai32",1,1,{l:"art",art:"aiflags",h:_("The tool flags, a person decides","L’outil signale, une personne décide"),p:_("Across 70 supplier files, AI and simple scripts spot mixed units, blanks, duplicates and boundary mismatches. A person decides each correction, keeps the original and logs the reason.","Sur 70 fichiers fournisseurs, l’IA et de petits scripts repèrent unités mélangées, vides, doublons et périmètres incohérents. Une personne décide chaque correction, garde l’original et note la raison.")}],
 ["ai51",1,1,{l:"art",art:"aiscript",h:_("Two days by hand, or a tested script","Deux jours à la main, ou un script testé"),p:_("Nordline spends two days a quarter converting MWh to kWh across 70 files. AI can write the script; test it on a few rows you can check by hand, then keep it with the result.","Nordline passe deux jours par trimestre à convertir des MWh en kWh sur 70 fichiers. L’IA peut écrire le script ; testez-le sur quelques lignes vérifiables à la main, puis gardez-le avec le résultat.")}]
]});
})();
