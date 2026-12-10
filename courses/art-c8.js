/* Engraved illustrations (style B1) and key-figure screens (style A3) for course 8, practical ESG reporting and disclosure.
   Same drawing grammar as art-esg.js, art-c2.js, art-c5.js, art-c6.js and art-c7.js. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Three tiers of obligation */
const tiers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M40 176 H260 V150 H40 Z"/><path d="M64 150 H236 V124 H64 Z" ${H}/><path d="M88 124 H212 V98 H88 Z"/></g>
<path d="M30 190 H270" ${sw}/>
<g ${T} font-size="9" text-anchor="middle"><text x="150" y="170">${t.a}</text><text x="150" y="143">${t.b}</text><text x="150" y="117">${t.c}</text></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 4"><path d="M150 90 V72"/></g>
<g ${TC} font-size="14" text-anchor="middle"><text x="150" y="64">${t.top}</text></g></svg>`;

/* Several threads, one cloth */
const weave=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M12 54 H96"/><path d="M12 88 H96"/><path d="M12 122 H96"/><path d="M12 156 H96"/></g>
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M96 54 C112 54 112 88 128 88 M96 88 C112 88 112 122 128 122 M96 122 C112 122 112 156 128 156 M96 156 C112 156 112 54 128 60"/></g>
<g ${sw}><rect x="128" y="40" width="20" height="140" rx="2"/><rect x="176" y="40" width="96" height="140" rx="2"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8" opacity=".65">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M176 ${52+i*17} H272"/>`).join("")}${[0,1,2,3,4,5].map(i=>`<path d="M${186+i*16} 40 V180"/>`).join("")}</g>
<g ${T} font-size="9" text-anchor="middle"><text x="52" y="192">${t.src}</text><text x="224" y="200">${t.out}</text></g></svg>`;

/* The reporting calendar */
const calendar=t=>{let cells="";for(let i=0;i<12;i++){const x=52+(i%4)*54,y=44+Math.floor(i/4)*44;cells+=`<rect x="${x}" y="${y}" width="44" height="32" rx="3" ${[2,5,9,11].includes(i)?H:""} stroke="currentColor" stroke-width="1.2"/><text x="${x+22}" y="${y+21}" text-anchor="middle" ${T} font-size="9">${t.m[i]}</text>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${cells}
<g fill="none" stroke="${G}" stroke-width="1.3"><path d="M52 190 H264"/><path d="M56 186 l-8 4 l8 4"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="158" y="204">${t.year}</text></g></svg>`;};

/* The content index: an address book */
const address=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M62 42 L150 34 V172 L62 180 Z" ${sw} ${H}/><path d="M158 34 L246 42 V180 L158 172 Z" ${sw}/>
<path d="M150 34 L158 34 M150 172 L158 172" fill="none" stroke="currentColor" stroke-width="1.3"/>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".8">${[0,1,2,3,4].map(i=>`<path d="M76 ${60+i*20} H134"/><path d="M172 ${60+i*20} H232"/>`).join("")}</g>
<g ${T} font-size="8" fill="${G}"><text x="136" y="64" text-anchor="end">12</text><text x="136" y="84" text-anchor="end">34</text><text x="136" y="104" text-anchor="end">7</text><text x="136" y="124" text-anchor="end">58</text><text x="136" y="144" text-anchor="end">21</text></g>
<g fill="${G}">${[0,1,2,3].map(i=>`<rect x="246" y="${60+i*24}" width="14" height="10" rx="2"/>`).join("")}</g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="198">${t.pages}</text></g></svg>`;

/* The light on the report */
const light=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 8 V48" fill="none" stroke="currentColor" stroke-width="1.4"/>
<path d="M118 48 H182 L196 82 H104 Z" ${sw} ${H}/>
<path d="M104 82 H196" fill="none" stroke="${G}" stroke-width="1.4"/>
<g fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="5 5"><path d="M104 84 L64 172"/><path d="M196 84 L236 172"/></g>
<g ${sw}><path d="M52 152 H248 V196 H52 Z"/><path d="M68 164 H232 M68 174 H214 M68 184 H226"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="206">${t.what}</text></g></svg>`;

/* Assurance: a conclusion, not a guarantee */
const stamp=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M52 20 H248 V190 H52 Z" ${sw}/>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".7">${[0,1,2,3,4,5].map(i=>`<path d="M68 ${44+i*14} H${200-i*10}"/>`).join("")}</g>
<g transform="rotate(-8 196 132)"><rect x="152" y="106" width="90" height="54" rx="4" fill="none" stroke="${G}" stroke-width="1.8"/><text x="197" y="128" text-anchor="middle" ${TC} font-size="10">${t.limited}</text><text x="197" y="144" text-anchor="middle" ${T} font-size="7.5" fill="${G}">${t.scope}</text><path d="M164 150 H228" fill="none" stroke="${G}" stroke-width="1"/></g>
<g ${sw}><circle cx="120" cy="150" r="26"/><path d="M138 168 L158 188" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></g></svg>`;

/* A figure anyone could reproduce */
const recipe=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="62" y="16" width="176" height="180" rx="4" ${sw}/>
<path d="M62 48 H238" ${sw}/>
<g ${TC} font-size="13" text-anchor="middle"><text x="150" y="38">${t.title}</text></g>
<g ${T} font-size="8.5"><text x="78" y="66">${t.ing}</text><text x="78" y="130">${t.step}</text></g>
<g fill="none" stroke="currentColor" stroke-width="1.1">${[0,1,2].map(i=>`<path d="M80 ${80+i*14} h6"/><path d="M92 ${80+i*14} H222"/>`).join("")}</g>
<g fill="none" stroke="currentColor" stroke-width="1.1">${[0,1,2,3].map(i=>`<path d="M80 ${146+i*13} H222"/>`).join("")}</g>
<g ${TC} font-size="11" fill="${G}"><text x="70" y="84">1</text><text x="70" y="98">2</text><text x="70" y="112">3</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c8tiers:BI(tiers,{alt:"Three stacked tiers of obligation",a:"voluntary",b:"listing rules",c:"law",top:"what applies"},{alt:"Trois niveaux d’obligation empilés",a:"volontaire",b:"règles de cotation",c:"loi",top:"ce qui s’applique"}),
 c8weave:BI(weave,{alt:"Several threads woven into one cloth",src:"frameworks",out:"one report"},{alt:"Plusieurs fils tissés en une étoffe",src:"référentiels",out:"un seul rapport"}),
 c8calendar:BI(calendar,{alt:"A twelve-month calendar",m:["J","F","M","A","M","J","J","A","S","O","N","D"],year:"collection → validation → assurance → publication"},{alt:"Un calendrier sur douze mois",m:["J","F","M","A","M","J","J","A","S","O","N","D"],year:"collecte → validation → assurance → publication"}),
 c8address:BI(address,{alt:"An address book with page references",pages:"an address book, not a quality stamp"},{alt:"Un carnet d’adresses avec renvois de page",pages:"un carnet d’adresses, pas un label de qualité"}),
 c8light:BI(light,{alt:"A lamp lighting a page",what:"what the report leaves in the dark"},{alt:"Une lampe éclaire une page",what:"ce que le rapport laisse dans l’ombre"}),
 c8stamp:BI(stamp,{alt:"A stamp on a page",limited:"assurance",scope:"limited scope"},{alt:"Un cachet sur une page",limited:"assurance",scope:"périmètre limité"}),
 c8recipe:BI(recipe,{alt:"A recipe card",title:"the method",ing:"what you used",step:"how you got there"},{alt:"Une fiche recette",title:"la méthode",ing:"ce que vous avez utilisé",step:"comment vous y êtes arrivé"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{c8:[
 ["c8m1l1",0,0,{l:"art",art:"c8tiers",h:_("Three tiers, three masters","Trois niveaux, trois maîtres"),p:_("The law binds everyone, listing rules bind the quoted company, voluntary frameworks bind nobody but are read by everyone. Most reporting failures come from confusing the three.","La loi lie tout le monde, les règles de cotation lient la société cotée, les référentiels volontaires ne lient personne mais tout le monde les lit. La plupart des échecs de reporting viennent de confondre les trois.")}],
 ["c8m1l2",0,0,{l:"art",art:"c8weave",h:_("One cloth, many threads","Une étoffe, plusieurs fils"),p:_("GRI, UK SRS and the customer’s questionnaire are not three reports. They are threads pulled from the same data and woven once, in the order the reader needs.","La GRI, les UK SRS et le questionnaire d’un client ne sont pas trois rapports. Ce sont des fils tirés des mêmes données et tissés une fois, dans l’ordre dont le lecteur a besoin.")}],
 ["c8m1l3",0,0,{l:"art",art:"c8calendar",h:_("The calendar sets the quality","Le calendrier fixe la qualité"),p:_("Data that closes in four weeks can be assured. Data that closes in twelve weeks arrives after the draft is written, and gets estimated under pressure.","Une donnée qui se clôt en quatre semaines peut être vérifiée. Une donnée qui se clôt en douze semaines arrive après la rédaction du projet et se fait estimer sous pression.")}],
 ["c8m2l2",0,2,{l:"hero",kick:_("Scope 2, two methods","Scope 2, deux méthodes"),big:_("1,420","1 420"),sub:_("tCO₂e market-based, against 3,680 location-based, for the same electricity. Both are right; the report must say which one it used.","tCO₂e en méthode marché, contre 3 680 en méthode localisation, pour la même électricité. Les deux sont justes ; le rapport doit dire laquelle il a utilisée.")}],
 ["c8m2l3",0,0,{l:"art",art:"c8address",h:_("An index finds things. It does not prove them.","Un index retrouve. Il ne prouve rien."),p:_("A content index tells a reader where each disclosure sits. The quality is in the disclosure, not in the table that points at it.","Un index de contenu dit au lecteur où se trouve chaque publication. La qualité est dans la publication, pas dans le tableau qui la désigne.")}],
 ["c8m3l3",0,3,{l:"hero",kick:_("Under the net-zero scenario, by 2030","Sous le scénario neutralité, d’ici 2030"),big:_("£75–95m","75 à 95 M£"),sub:_("of revenue at risk a year, before the £18m asset replacement after a flood. A scenario with no number attached is a paragraph, not an analysis.","de chiffre d’affaires menacé chaque année, avant 18 M£ de remplacement d’actif après une inondation. Un scénario sans chiffre est un paragraphe, pas une analyse.")}],
 ["c8m4l2",0,2,{l:"hero",kick:_("Lost-time injuries, disaggregated","Accidents avec arrêt, désagrégés"),big:_("2.1","2,1"),sub:_("for contractors against 1.4 for employees. The blended figure would have hidden the gap the board needed to see.","pour les sous-traitants, contre 1,4 pour les salariés. Le chiffre agrégé aurait caché l’écart que le conseil devait voir.")}],
 ["c8m4l3",0,0,{l:"art",art:"c8light",h:_("What the report leaves in the dark","Ce que le rapport laisse dans l’ombre"),p:_("A material incident that is missing from the report is still material. The reader who finds it later reads every other sentence differently.","Un incident matériel absent du rapport reste matériel. Le lecteur qui le découvre plus tard relit chaque autre phrase autrement.")}],
 ["c8m5l1",0,0,{l:"art",art:"c8stamp",h:_("A conclusion, not a guarantee","Une conclusion, pas une garantie"),p:_("Limited assurance says the assurer found nothing that contradicts the figure. It does not say the figure is right, and it never covers the whole report.","L’assurance limitée dit que l’auditeur n’a rien trouvé qui contredise le chiffre. Elle ne dit pas que le chiffre est juste, et elle ne couvre jamais tout le rapport.")}],
 ["c8m5l2",0,0,{l:"art",art:"c8recipe",h:_("Could a stranger reproduce it?","Un inconnu pourrait-il le refaire ?"),p:_("The method, the source, the factor and the date: written down, a figure can be rebuilt by someone who was not there. Without them, it can only be believed.","La méthode, la source, le facteur et la date : écrits, un chiffre peut être reconstruit par quelqu’un qui n’était pas là. Sans eux, il ne peut qu’être cru.")}]
]});
})();
