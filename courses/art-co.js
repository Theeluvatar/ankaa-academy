/* Engraved illustrations (style B1) for course co, Becoming an ESG Consultant. Same style and placement mechanism as
   courses/art-i9.js. Case: Yasmine, a former HSE manager, and her first client, Dar Zitoun. The course is mostly text cards;
   drawings go into its six slide decks. Inner labels: font size 10 or more, short words, inside the frame. */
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

/* Four kinds of ESG work */
const four=t=>{const X=i=>42+i*72;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2,3].map(i=>`<circle cx="${X(i)}" cy="96" r="28" ${i==0?`fill="${G}" stroke="${G}"`:P}/>`).join("")}</g>
<g fill="none" stroke="#FBF6EE" stroke-width="2" stroke-linecap="round"><circle cx="${X(0)-4}" cy="92" r="9"/><path d="M${X(0)+3} 99 l9 9"/></g>
<g ${sw}><path d="M${X(1)-12} 108 l16 -16 M${X(1)+4} 92 a7 7 0 1 0 6 -10 l-4 4 l-4 -4 l4 -4 a7 7 0 0 0 -6 10"/></g>
<g ${sw}><rect x="${X(2)-10}" y="80" width="20" height="28"/><path d="M${X(2)-6} 88 h12 M${X(2)-6} 94 h12 M${X(2)-6} 100 h8"/></g>
<g fill="currentColor">${[-10,0,10].map(d=>`<circle cx="${X(3)+d}" cy="${d?90:86}" r="4"/><path d="M${X(3)+d-6} ${d?106:102} q6 -12 12 0 Z"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c,t.d].map((l,i)=>`<text x="${X(i)}" y="146"${i==0?` fill="${G}"`:""}>${l}</text>`).join("")}</g>
<text x="150" y="182" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* The foundations before the first invoice */
const found=t=>{const L=[t.a,t.b,t.c,t.d];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="132" width="220" height="30" ${P}/><rect x="60" y="102" width="180" height="30" ${P}/><rect x="80" y="72" width="140" height="30" ${P}/><rect x="100" y="42" width="100" height="30" ${P}/></g>
<path d="M254 132 h6 v30 h-6 Z M234 102 h6 v30 h-6 Z M214 72 h6 v30 h-6 Z M194 42 h6 v30 h-6 Z" ${H}/>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="151">${L[0]}</text><text x="150" y="121">${L[1]}</text><text x="150" y="91">${L[2]}</text><text x="150" y="61">${L[3]}</text></g>
<text x="150" y="186" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;};

/* Pricing the diagnostic: days, rate, contingency */
const price=t=>{const D=[[1,t.a],[3,t.b],[2,t.c],[2,t.d]];let x=24,o="";D.forEach(([d,l],i)=>{const w=d*24;o+=`<rect x="${x}" y="64" width="${w}" height="30" ${P} stroke="currentColor" stroke-width="1.3"/><text x="${x+w/2}" y="84" text-anchor="middle" ${T} font-size="10">${d}</text><text x="${x+w/2}" y="${i%2?128:112}" text-anchor="middle" ${T} font-size="10">${l}</text>`;x+=w;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<rect x="${24+192}" y="64" width="${192*.15}" height="30" fill="${G}" stroke="${G}"/>
<text x="${24+192+14.4}" y="84" text-anchor="middle" ${PT} font-size="10">15 %</text>
<path d="M24 50 v-6 H216 v6" fill="none" stroke="currentColor" stroke-width="1"/>
<g ${T} font-size="10" text-anchor="middle"><text x="120" y="36">${t.days}</text></g>
<g ${TC} font-size="18" text-anchor="middle"><text x="120" y="166">${t.base}</text><text x="236" y="166">${t.fee}</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="120" y="182">${t.bl}</text><text x="236" y="182">${t.fl}</text></g></svg>`;};

/* Strong evidence and weak evidence */
const evid=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><rect x="34" y="50" width="48" height="60" ${P}/><path d="M42 64 h32 M42 74 h32 M42 84 h24"/></g>
<g ${sw}><circle cx="108" cy="80" r="16" ${P}/><path d="M100 78 h16 M108 70 v16"/></g>
<path d="M58 96 q8 8 18 -4" fill="none" stroke="${G}" stroke-width="2"/>
<g ${sw}><path d="M186 60 h68 v34 h-40 l-14 12 v-12 h-14 Z" ${P}/></g>
<g ${T} font-size="10" text-anchor="middle">${two(80,140,t.s1,t.s2)}<text x="220" y="82">“…”</text>${two(220,140,t.w1,t.w2)}<text x="80" y="36" fill="${G}">${t.strong}</text><text x="220" y="36">${t.weak}</text></g></svg>`;

/* Dar Zitoun: the requirement, the practice, the gap */
const pond=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 100 H96 M204 100 H286" ${sw}/>
<path d="M96 100 C110 140 190 140 204 100 Z" fill="${G}" opacity=".85"/>
<path d="M96 100 C110 140 190 140 204 100" fill="none" stroke="currentColor" stroke-width="1.4"/>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 4">${[120,150,180].map(x=>`<path d="M${x} 134 q-6 20 0 44"/>`).join("")}</g>
<rect x="14" y="104" width="272" height="80" ${H} opacity=".45"/>
<g ${sw}><rect x="22" y="54" width="54" height="46" ${P}/><path d="M28 64 h42 M28 74 h42 M28 84 h30"/></g>
<path d="M232 60 l12 12 M244 60 l-12 12" stroke="currentColor" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="49" y="44">${t.req}</text><text x="150" y="88">${t.pr}</text><text x="238" y="90">${t.rec}</text><text x="150" y="200" fill="${G}">${t.risk}</text></g></svg>`;

/* Ten pages that lead to decisions */
const report=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${[3,2,1].map(i=>`<g ${sw}><rect x="${40+i*6}" y="${40-i*6}" width="90" height="120" ${P}/></g>`).join("")}
<g ${sw}><rect x="40" y="40" width="90" height="120" ${P}/></g>
<rect x="48" y="50" width="74" height="30" fill="${G}"/>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M48 92 h74 M48 102 h74 M48 112 h60 M48 128 h74 M48 138 h50"/></g>
<g ${sw}><path d="M170 120 H280"/>${[170,206,242,280].map(x=>`<path d="M${x} 114 V126"/>`).join("")}</g>
<g ${sw}><rect x="172" y="88" width="32" height="22" ${P}/><rect x="208" y="88" width="32" height="22" ${P}/><rect x="244" y="88" width="34" height="22" ${P}/></g>
<g ${PT} font-size="10" text-anchor="middle">${two(85,62,t.su1,t.su2)}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="188" y="142">0–3</text><text x="224" y="142">3–6</text><text x="261" y="142">6–12</text><text x="225" y="78">${t.road}</text><text x="225" y="160">${t.mo}</text><text x="85" y="178">${t.pages}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 cofour:BI(four,{alt:"Four discs: diagnose in gold with a magnifier, build with a spanner, report with a document, train with a group of people",a:"diagnose",b:"build",c:"report",d:"train",cap:"clients buy a fix for a pressing problem"},{alt:"Quatre disques : diagnostiquer en or avec une loupe, construire avec une clé, rendre compte avec un document, former avec un groupe",a:"diagnostiquer",b:"construire",c:"rendre compte",d:"former",cap:"les clients achètent une solution à un problème pressant"}),
 cofound:BI(found,{alt:"Four stacked blocks: legal form, registration and tax ID, a separate bank account, bookkeeping from day one",a:"legal form",b:"registration and tax ID",c:"separate bank account",d:"bookkeeping",cap:"settled once, before the first client"},{alt:"Quatre blocs empilés : forme juridique, immatriculation et identifiant fiscal, compte bancaire séparé, comptabilité dès le premier jour",a:"forme juridique",b:"immatriculation, n° fiscal",c:"compte bancaire séparé",d:"comptabilité",cap:"réglé une fois, avant le premier client"}),
 coprice:BI(price,{alt:"A bar of 8 days: 1 kick-off, 3 interviews and site visit, 2 analysis, 2 report; plus a gold 15 percent contingency; 5,200 euros becomes a fixed fee of 5,980",a:"kick-off",b:"interviews, visit",c:"analysis",d:"report",days:"8 days",base:"€5,200",bl:"8 × €650",fee:"€5,980",fl:"fixed fee"},{alt:"Une barre de 8 jours : 1 lancement, 3 entretiens et visite, 2 analyse, 2 rapport ; plus 15 % de marge d’imprévus en or ; 5 200 euros deviennent un forfait de 5 980",a:"lancement",b:"entretiens, visite",c:"analyse",d:"rapport",days:"8 jours",base:"5 200 €",bl:"8 × 650 €",fee:"5 980 €",fl:"forfait"}),
 coevid:BI(evid,{alt:"Strong evidence on the left: a signed register and a meter reading; weak evidence on the right: a speech bubble saying we have always done it this way",strong:"strong",weak:"weak",s1:"records, invoices,",s2:"what you see",w1:"“we have always",w2:"done it this way”"},{alt:"Preuves solides à gauche : un registre signé et un relevé de compteur ; preuves faibles à droite : une bulle « on a toujours fait comme ça »",strong:"solide",weak:"faible",s1:"registres, factures,",s2:"ce que vous voyez",w1:"« on a toujours",w2:"fait comme ça »"}),
 copond:BI(pond,{alt:"The customer code requires treated wastewater with records; the practice is olive mill wastewater in an unlined gold pond seeping into the ground, with no records",req:"customer code",pr:"unlined pond",rec:"no records",risk:"soil and water pollution, permit risk"},{alt:"Le code client exige des eaux traitées et des enregistrements ; la pratique : des margines dans un bassin doré non étanche qui s’infiltre dans le sol, sans enregistrements",req:"code client",pr:"bassin non étanche",rec:"sans registre",risk:"pollution des sols et de l’eau, risque de permis"}),
 coreport:BI(report,{alt:"A short report with a gold one-page summary on top, and a roadmap in three steps: 0 to 3, 3 to 6 and 6 to 12 months",su1:"one-page",su2:"summary",road:"roadmap",mo:"months",pages:"about ten pages"},{alt:"Un rapport court avec un résumé d’une page doré en tête, et une feuille de route en trois étapes : 0 à 3, 3 à 6 et 6 à 12 mois",su1:"résumé",su2:"d’une page",road:"feuille de route",mo:"mois",pages:"une dizaine de pages"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{co:[
 ["co11",1,1,{l:"art",art:"cofour",h:_("Four families of work","Quatre familles de missions"),p:_("Diagnose, build, report, train. Clients rarely buy “ESG”: they buy a fix for a customer request, a bank question or a deadline. Yasmine’s HSE background already covers diagnose and build work.","Diagnostiquer, construire, rendre compte, former. Les clients achètent rarement « de l’ESG » : ils achètent une réponse à une demande client, une question de banque ou une échéance. Le parcours HSE de Yasmine couvre déjà le diagnostic et la construction.")}],
 ["co51",1,1,{l:"art",art:"cofound",h:_("Foundations before the first invoice","Les fondations avant la première facture"),p:_("Choose a legal form, register to invoice legally, keep business money in its own account, and record income and expenses from day one. Rules differ by country: check with a local accountant.","Choisir une forme juridique, s’immatriculer pour facturer légalement, garder l’argent de l’activité sur un compte à part, et tenir les comptes dès le premier jour. Les règles varient selon les pays : voyez un comptable local.")}],
 ["co61",0,2,{l:"art",art:"coprice",h:_("From days to a fixed fee","Des jours au forfait"),p:_("Eight days at €650 make €5,200. A first engagement with unknown data quality earns a 15 % contingency, €780: Yasmine quotes a fixed €5,980 with two review rounds included.","Huit jours à 650 € font 5 200 €. Une première mission aux données incertaines justifie 15 % d’imprévus, 780 € : Yasmine propose un forfait de 5 980 € avec deux tours de relecture inclus.")}],
 ["co62",0,1,{l:"art",art:"coevid",h:_("Ask for less, verify more","Demander moins, vérifier plus"),p:_("Invoices, meter readings, signed and dated registers, and what you observe yourself are strong. “We have always done it this way”, an unread policy or an estimate with no source are weak.","Factures, relevés de compteur, registres signés et datés, et ce que vous voyez vous-même sont solides. « On a toujours fait comme ça », une politique que personne n’a lue ou une estimation sans source sont faibles.")}],
 ["co63",0,2,{l:"art",art:"copond",h:_("Requirement, practice, gap","Exigence, pratique, écart"),p:_("The customer code asks for wastewater treated before discharge, with records. At Dar Zitoun, olive mill wastewater sits in an unlined pond, with no records: a high gap, with pollution, permit and delisting risk.","Le code client demande des eaux traitées avant rejet, avec des enregistrements. Chez Dar Zitoun, les margines sont dans un bassin non étanche, sans enregistrements : un écart élevé, avec risque de pollution, de permis et de déréférencement.")}],
 ["co64",0,1,{l:"art",art:"coreport",h:_("Short enough to be read","Assez court pour être lu"),p:_("A one-page summary with three risks, three quick wins and the cost of the roadmap; findings by topic; a roadmap at 0–3, 3–6 and 6–12 months with owners and budgets; the evidence in annexes.","Un résumé d’une page avec trois risques, trois gains rapides et le coût de la feuille de route ; les constats par thème ; une feuille de route à 0–3, 3–6 et 6–12 mois avec responsables et budgets ; les preuves en annexe.")}]
]});
})();
