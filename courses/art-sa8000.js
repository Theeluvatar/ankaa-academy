/* Engraved illustrations (style B1) for course sa8000, SA8000:2026 in Practice. Same style and placement mechanism as
   courses/art-i9.js. Case company: Alvorada Foods (Campinas biscuit factory). Inner labels: font size 10 or more, short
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
const person=(x,y,c)=>`<g fill="${c}"><circle cx="${x}" cy="${y}" r="6"/><path d="M${x-9} ${y+22} q9 -18 18 0 Z"/></g>`;

/* Disclosure is read; SA8000 is checked on site */
const audit=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><rect x="40" y="50" width="66" height="86" ${P}/><path d="M50 66 h46 M50 78 h46 M50 90 h46 M50 102 h30"/></g>
<path d="M100 50 h6 v86 h-6 Z" ${H}/>
${person(200,82,"currentColor")}${person(236,82,"currentColor")}${person(218,118,G)}
<g ${sw}><path d="M206 132 h24 M218 132 v26"/></g>
<g ${T} font-size="10" text-anchor="middle">${two(73,160,t.a1,t.a2)}${two(218,170,t.b1,t.b2)}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="73" y="36">ISSB · SASB · CDP</text><text x="218" y="36" fill="${G}">SA8000</text></g></svg>`;

/* Management system first, decent work on top */
const house=t=>{const D=["D1","D2","D3","D4","D5","D6","D7"];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="20" y="128" width="260" height="40" fill="${G}" stroke="${G}"/>
<g ${sw}>${D.map((d,i)=>`<rect x="${24+i*36.5}" y="70" width="32" height="58" ${P}/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${D.map((d,i)=>`<text x="${40+i*36.5}" y="103">${d}</text>`).join("")}<text x="150" y="56">${t.dw}</text></g>
<g ${PT} font-size="10" text-anchor="middle"><text x="150" y="146">${t.m1}</text><text x="150" y="159">${t.m2}</text></g>
<path d="M14 168 H286" ${sw}/></svg>`;};

/* Two Campinas findings: young workers on nights, fees for jobs */
const gaps=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<path d="M58 40 a16 16 0 1 0 14 24 a12 12 0 1 1 -14 -24 Z" fill="${G}"/>
${person(58,96,"currentColor")}${person(88,96,"currentColor")}
<path d="M40 82 l66 44 M106 82 l-66 44" stroke="${G}" stroke-width="2.2"/>
<g ${sw}><rect x="188" y="56" width="70" height="56" ${P}/><path d="M198 72 h50 M198 84 h30"/></g>
<text x="223" y="44" text-anchor="middle" ${TC} font-size="15">R$ 350</text>
<path d="M184 52 l78 64 M262 52 l-78 64" stroke="${G}" stroke-width="2.2"/>
<g ${T} font-size="10" text-anchor="middle">${two(73,150,t.a1,t.a2)}${two(223,150,t.b1,t.b2)}</g></svg>`;

/* Peak season: six days, ten hours, three months */
const hours=t=>{let c="";for(let w=0;w<12;w++)for(let d=0;d<7;d++){const x=36+d*17,y=34+w*11;c+=`<rect x="${x}" y="${y}" width="14" height="8" ${d<6?`fill="${G}"`:'fill="none" stroke="currentColor" stroke-width=".8"'}/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${c}
<g ${T} font-size="10"><text x="168" y="60">${t.a1}</text><text x="168" y="74">${t.a2}</text><text x="168" y="110">${t.b1}</text><text x="168" y="124">${t.b2}</text></g>
<text x="104" y="186" text-anchor="middle" ${T} font-size="10">${t.cap}</text>
<text x="168" y="160" ${T} font-size="10" fill="${G}">${t.acc}</text></svg>`;};

/* Representatives chosen by workers, not picked by HR */
const ballot=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><rect x="40" y="70" width="66" height="70" ${P}/><path d="M52 84 h42 M52 96 h42 M52 108 h30"/></g>
<path d="M36 66 l74 78 M110 66 l-74 78" stroke="currentColor" stroke-width="1.8"/>
<g ${sw}><path d="M190 96 h66 v50 h-66 Z" ${P}/><path d="M210 96 v-4 h26 v4"/></g>
<rect x="214" y="70" width="18" height="24" fill="${G}" stroke="${G}"/>
<g ${T} font-size="10" text-anchor="middle">${two(73,164,t.a1,t.a2)}${two(223,164,t.b1,t.b2,` fill="${G}"`)}</g></svg>`;

/* How Alvorada is linked to each risk */
const link=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="118" y="84" width="64" height="40" ${P}/></g>
<g ${sw}><rect x="14" y="40" width="86" height="30" ${P}/><rect x="14" y="138" width="86" height="30" ${P}/><rect x="210" y="88" width="70" height="30" ${P}/></g>
<path d="M100 55 L118 92 M100 153 L118 116" stroke="${G}" stroke-width="3"/>
<path d="M182 104 H210" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="108">Alvorada</text><text x="57" y="59">${t.plan}</text><text x="57" y="157">${t.ag}</text><text x="245" y="107">${t.sup}</text>
<text x="66" y="108" fill="${G}">${t.cause}</text><text x="245" y="80">${t.linked}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 sa8000audit:BI(audit,{alt:"Left, a disclosure report read by investors; right, an auditor in gold interviewing workers on site for SA8000",a1:"what to",a2:"disclose",b1:"checked on site,",b2:"workers interviewed"},{alt:"À gauche, un rapport lu par les investisseurs ; à droite, un auditeur en or qui interroge des ouvriers sur site pour SA8000",a1:"ce qu’il faut",a2:"publier",b1:"vérifié sur site,",b2:"ouvriers interrogés"}),
 sa8000house:BI(house,{alt:"Seven decent work criteria, D1 to D7, standing on a gold base: the management system, clauses M1 to M10",dw:"decent work criteria",m1:"management system",m2:"M1–M10"},{alt:"Sept critères de travail décent, D1 à D7, posés sur un socle doré : le système de management, clauses M1 à M10",dw:"critères de travail décent",m1:"système de management",m2:"M1–M10"}),
 sa8000gaps:BI(gaps,{alt:"Two Campinas findings crossed out in gold: two 17-year-old apprentices on night shifts, and a R$ 350 registration fee charged to agency workers",a1:"apprentices of 17",a2:"on night shifts",b1:"agency",b2:"“registration fee”"},{alt:"Deux constats à Campinas barrés en or : deux apprentis de 17 ans en équipe de nuit, et des frais d’inscription de 350 réaux facturés aux intérimaires",a1:"apprentis de 17 ans",a2:"de nuit",b1:"frais",b2:"« d’inscription »"}),
 sa8000hours:BI(hours,{alt:"A calendar of twelve weeks with six gold days out of seven: peak season at Campinas, six days of ten hours for three months",a1:"6 days a week",a2:"10 hours a day",b1:"for 3 months",b2:"in peak season",cap:"12 weeks of peak season",acc:"accidents go up"},{alt:"Un calendrier de douze semaines avec six jours dorés sur sept : la haute saison à Campinas, six jours de dix heures pendant trois mois",a1:"6 jours par semaine",a2:"10 heures par jour",b1:"pendant 3 mois",b2:"en haute saison",cap:"12 semaines de haute saison",acc:"les accidents augmentent"}),
 sa8000ballot:BI(ballot,{alt:"Left, a list of three names picked by HR, crossed out; right, a ballot box with a gold vote: representatives the workers choose",a1:"picked",a2:"by HR",b1:"chosen",b2:"by the workers"},{alt:"À gauche, une liste de trois noms choisis par les RH, barrée ; à droite, une urne avec un bulletin doré : des représentants choisis par les ouvriers",a1:"désignés",a2:"par les RH",b1:"élus",b2:"par les ouvriers"}),
 sa8000link:BI(link,{alt:"Alvorada linked to three risks: its own peak planning and its low agency rates in gold, as causes or contributions; a packaging supplier, dashed, as a direct link",plan:"own planning",ag:"agency rates",sup:"supplier",cause:"causes",linked:"linked"},{alt:"Alvorada reliée à trois risques : sa propre planification et ses tarifs d’intérim bas, en or, comme cause ou contribution ; un fournisseur d’emballages, en pointillés, comme lien direct",plan:"planification",ag:"tarifs intérim",sup:"fournisseur",cause:"cause",linked:"lien direct"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sa8000:[
 ["sam1l1",0,2,{l:"art",art:"sa8000audit",h:_("Checked where the work happens","Vérifié là où l’on travaille"),p:_("ISSB, SASB and CDP say what to disclose and are read by investors and customers. SA8000 says how to treat workers, and auditors check it on site, interviewing the workers themselves.","ISSB, SASB et CDP disent quoi publier et sont lus par investisseurs et clients. SA8000 dit comment traiter les travailleurs, et des auditeurs le vérifient sur site, en interrogeant les travailleurs eux-mêmes.")}],
 ["sam1l2",0,2,{l:"art",art:"sa8000house",h:_("A system under the criteria","Un système sous les critères"),p:_("The 2026 edition puts the management system first: ten clauses, M1 to M10, aligned with ISO Annex SL and OECD due diligence. The seven decent work criteria stand on it.","L’édition 2026 met le système de management en premier : dix clauses, M1 à M10, alignées sur l’annexe SL de l’ISO et le devoir de vigilance de l’OCDE. Les sept critères de travail décent reposent dessus.")}],
 ["sam2l1",0,2,{l:"art",art:"sa8000gaps",h:_("Two findings on day one","Deux constats dès le premier jour"),p:_("Young workers are allowed above the legal minimum age, but never on nights or hazardous tasks. And no worker should pay to get a job: the R$ 350 fees must stop, and be repaid.","Les jeunes travailleurs sont admis au-dessus de l’âge légal, mais jamais de nuit ni sur des tâches dangereuses. Et nul ne doit payer pour un emploi : les frais de 350 réaux doivent cesser, et être remboursés.")}],
 ["sam2l2",0,2,{l:"art",art:"sa8000hours",h:_("Three months at the limit","Trois mois à la limite"),p:_("In peak season, line workers at Campinas work six days of ten hours for three months. People accept it for the money, the workers’ representative says, but accidents go up.","En haute saison, les ouvriers de Campinas travaillent six jours de dix heures pendant trois mois. Les gens l’acceptent pour l’argent, dit le représentant des ouvriers, mais les accidents augmentent.")}],
 ["sam3l1",0,2,{l:"art",art:"sa8000ballot",h:_("Chosen, not appointed","Élus, pas désignés"),p:_("HR had picked three “reliable” people to represent the workers. Under clause M2, workers take part through representatives they choose themselves.","Les RH avaient désigné trois personnes « fiables » pour représenter les ouvriers. Selon la clause M2, les ouvriers participent par des représentants qu’ils choisissent eux-mêmes.")}],
 ["sam3l2",0,2,{l:"art",art:"sa8000link",h:_("Cause, contribute, or linked","Causer, contribuer, ou être lié"),p:_("Peak overtime comes from Alvorada’s own planning; agency fees are encouraged by its low agency rates. Unsafe work at a packaging supplier is directly linked to it through the business relationship.","Les heures sup de pointe viennent de la planification d’Alvorada ; les frais d’intérim sont encouragés par ses tarifs bas. Le travail dangereux chez un fournisseur d’emballages lui est directement lié par la relation d’affaires.")}]
]});
})();
