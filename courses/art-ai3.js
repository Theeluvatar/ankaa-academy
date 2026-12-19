/* Engraved illustrations (style B1) for course ai3, Automation and AI Agents. Same style and placement mechanism as
   courses/art-i9.js. Case: Brightwater × Verdel, supplier questionnaire triage. Inner labels: font size 10 or more, short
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
const arrow=(x1,x2,y)=>`<path d="M${x1} ${y} H${x2}" stroke="currentColor" stroke-width="1.4"/><path d="M${x2-5} ${y-4} l5 4 l-5 4" fill="none" stroke="currentColor" stroke-width="1.4"/>`;

/* Trigger, actions, AI step, route */
const anatomy=t=>{const X=i=>38+i*74;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2,3].map(i=>`<rect x="${X(i)-26}" y="70" width="52" height="46" rx="5" ${i==2?`fill="${G}" stroke="${G}"`:P}/>`).join("")}</g>
${[0,1,2].map(i=>arrow(X(i)+28,X(i+1)-28,93)).join("")}
<g ${sw}><path d="M${X(0)-14} 84 h28 v18 h-28 Z M${X(0)-14} 84 l14 10 l14 -10"/></g>
<g ${sw}><circle cx="${X(1)}" cy="93" r="9"/><circle cx="${X(1)}" cy="93" r="3"/></g>
<g fill="none" stroke="#FBF6EE" stroke-width="1.6"><path d="M${X(2)-12} 84 h24 M${X(2)-12} 93 h24 M${X(2)-12} 102 h14"/></g>
<g ${sw}><path d="M${X(3)-12} 93 h10 M${X(3)-2} 93 l12 -9 M${X(3)-2} 93 l12 9"/></g>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c,t.d].map((l,i)=>`<text x="${X(i)}" y="136"${i==2?` fill="${G}"`:""}>${l}</text>`).join("")}<text x="150" y="176">${t.cap}</text></g></svg>`;};

/* Workflow or agent */
const wfa=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}>${[46,82,118].map(y=>`<rect x="46" y="${y}" width="56" height="22" rx="3" ${P}/>`).join("")}</g>
<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M74 68 V82 M74 104 V118"/></g>
<circle cx="224" cy="96" r="18" fill="${G}"/>
<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3">${[[180,50],[268,60],[270,140],[182,146]].map(([x,y])=>`<path d="M224 96 L${x} ${y}"/>`).join("")}</g>
<g ${sw}>${[[180,50],[268,60],[270,140],[182,146]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" ${P}/>`).join("")}</g>
<path d="M210 70 a32 32 0 1 1 -10 20" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10" text-anchor="middle">${two(74,164,t.w1,t.w2)}${two(224,176,t.a1,t.a2)}</g></svg>`;

/* The AI step fills a form */
const form=t=>{const F=["supplier_id","scope1_2_tco2e","risk_flags","evidence_quote"];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="26" width="220" height="150" rx="4" ${P}/></g>
<path d="M254 26 h6 v150 h-6 Z" ${H}/>
${F.map((f,i)=>{const y=52+i*32;return `<text x="56" y="${y}" font-family="monospace" font-weight="700" font-size="10" fill="currentColor">${f}</text><rect x="56" y="${y+6}" width="186" height="14" fill="${i==3?G:"none"}" ${i==3?"":'stroke="currentColor" stroke-width="1"'}/>`;}).join("")}
<text x="149" y="${52+3*32+17}" text-anchor="middle" ${PT} font-size="10">${t.q}</text>
<text x="150" y="196" text-anchor="middle" ${T} font-size="10">${t.cap}</text></svg>`;};

/* Where people check */
const route=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="20" y="80" width="54" height="40" ${P}/></g>
<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M74 92 C106 92 114 56 142 56 M74 108 C106 108 114 144 142 144"/></g>
<g ${sw}><rect x="146" y="38" width="96" height="36" ${P}/><rect x="146" y="126" width="96" height="36" rx="4" ${P}/></g>
<g fill="${G}"><circle cx="270" cy="132" r="7"/><path d="M258 158 q12 -20 24 0 Z"/></g>
<path d="M192 74 V104" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 3"/><path d="M187 98 l5 6 l5 -6" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10" text-anchor="middle"><text x="47" y="104">${t.in}</text>${two(194,52,t.a1,t.a2)}${two(194,140,t.b1,t.b2)}<text x="200" y="94" fill="${G}" text-anchor="start">${t.spot}</text><text x="270" y="180">${t.an}</text></g></svg>`;

/* The weekend email loop */
const loop=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="30" y="70" width="70" height="50" rx="4" ${P}/><rect x="200" y="70" width="70" height="50" rx="4" ${P}/></g>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M104 84 C140 60 160 60 196 84"/><path d="M190 78 l6 6 l-8 3"/><path d="M196 106 C160 130 140 130 104 106"/><path d="M110 112 l-6 -6 l8 -3"/></g>
<text x="150" y="104" text-anchor="middle" ${TC} font-size="20">${t.n}</text>
<g ${T} font-size="10" text-anchor="middle"><text x="65" y="99">${t.rem}</text><text x="235" y="99">${t.auto}</text><text x="150" y="152">${t.wk}</text></g>
<g ${sw}><rect x="128" y="164" width="44" height="24" rx="12" fill="${G}" stroke="${G}"/></g><circle cx="160" cy="176" r="8" fill="#FBF6EE"/>
<text x="182" y="181" ${T} font-size="10">${t.kill}</text></svg>`;

/* Hold the launch until the target is met */
const gate=t=>{const Y=v=>170-(v-80)*7;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 170 H270" ${sw}/>
<g ${sw}><rect x="80" y="${Y(96)}" width="50" height="${170-Y(96)}" ${P}/></g>
<rect x="180" y="${Y(94)}" width="50" height="${170-Y(94)}" fill="${G}" stroke="${G}"/>
<path d="M70 ${Y(95)} H140" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 3"/><path d="M170 ${Y(98)} H240" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="105" y="${Y(96)-20}">96 %</text><text x="205" y="${Y(94)+16}" fill="#FBF6EE">94 %</text></g>
<g ${T} font-size="10" text-anchor="end">${two(66,Y(95)-2,t.tg,"95 %")}</g><g ${T} font-size="10" text-anchor="start">${two(246,Y(98)-2,t.tg,"98 %")}</g>
<g ${T} font-size="10" text-anchor="middle">${two(105,188,t.a1,t.a2)}${two(205,188,t.b1,t.b2,` fill="${G}"`)}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ai3anatomy:BI(anatomy,{alt:"Four boxes in a row: a trigger email, fixed actions, a gold AI step that reads and extracts, and routing",a:"trigger",b:"actions",c:"AI step",d:"route",cap:"fixed steps around one AI step"},{alt:"Quatre cases en ligne : un e-mail déclencheur, des actions fixes, une étape d’IA dorée qui lit et extrait, et l’aiguillage",a:"déclencheur",b:"actions",c:"étape IA",d:"aiguillage",cap:"des étapes fixes autour d’une étape d’IA"}),
 ai3wfa:BI(wfa,{alt:"Left, a workflow: three steps in a fixed order. Right, an agent in gold choosing among tools and looping until it judges the goal met",w1:"workflow:",w2:"steps set in advance",a1:"agent: the model",a2:"picks the next step"},{alt:"À gauche, un flux : trois étapes dans un ordre fixe. À droite, un agent doré qui choisit parmi des outils et boucle jusqu’à juger le but atteint",w1:"flux :",w2:"étapes fixées d’avance",a1:"agent : le modèle",a2:"choisit l’étape suivante"}),
 ai3form:BI(form,{alt:"A form with four fields the AI step must fill: supplier_id, scope1_2_tco2e, risk_flags and, in gold, evidence_quote",q:"the exact sentence",cap:"a fixed structure, nothing invented"},{alt:"Un formulaire à quatre champs que l’étape d’IA doit remplir : supplier_id, scope1_2_tco2e, risk_flags et, en or, evidence_quote",q:"la phrase exacte",cap:"une structure fixe, rien d’inventé"}),
 ai3route:BI(route,{alt:"Questionnaires split two ways: complete ones with no flags are auto-filed, with a gold 5 percent spot check; flagged ones go to an analyst",in:"inbox",a1:"auto-file:",a2:"no flags",b1:"analyst queue:",b2:"any flag",spot:"5 % checked",an:"analyst"},{alt:"Les questionnaires partent dans deux directions : complets et sans alerte, classés automatiquement avec un contrôle doré de 5 % ; avec alerte, vers un analyste",in:"boîte",a1:"classement auto :",a2:"sans alerte",b1:"file analyste :",b2:"une alerte",spot:"5 % contrôlés",an:"analyste"}),
 ai3loop:BI(loop,{alt:"A reminder and an auto-reply sending emails back and forth: 3,100 over one weekend; below, a gold kill switch",n:"3,100",rem:"reminder",auto:"auto-reply",wk:"emails over one weekend",kill:"kill switch"},{alt:"Une relance et une réponse automatique qui se renvoient des e-mails : 3 100 en un week-end ; en dessous, un interrupteur d’arrêt doré",n:"3 100",rem:"relance",auto:"réponse auto",wk:"e-mails en un week-end",kill:"arrêt d’urgence"}),
 ai3gate:BI(gate,{alt:"Two pilot results against their targets: fields extracted correctly, 96 percent against 95; real risks flagged, 94 percent in gold against 98",tg:"target",a1:"fields",a2:"extracted",b1:"risks",b2:"flagged"},{alt:"Deux résultats du pilote face à leurs cibles : champs bien extraits, 96 % pour 95 ; vrais risques signalés, 94 % en or pour 98",tg:"cible",a1:"champs",a2:"extraits",b1:"risques",b2:"signalés"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai3:[
 ["ai3m1l1",0,2,{l:"art",art:"ai3anatomy",h:_("Mostly rules, one AI step","Surtout des règles, une étape d’IA"),p:_("A new email triggers fixed actions: save the file, find the supplier, update the tracker. Only reading the answers and flagging risks needs AI; the result is then routed.","Un nouvel e-mail déclenche des actions fixes : enregistrer le fichier, retrouver le fournisseur, mettre à jour le suivi. Seules la lecture des réponses et la détection des risques demandent l’IA ; le résultat est ensuite aiguillé.")}],
 ["ai3m2l1",0,2,{l:"art",art:"ai3wfa",h:_("Known steps call for a workflow","Des étapes connues appellent un flux"),p:_("In a workflow you design the steps and AI fills some of them: predictable and easy to audit. An agent chooses its next tool and loops until it judges the goal met: flexible, harder to control.","Dans un flux, vous concevez les étapes et l’IA en remplit certaines : prévisible et facile à auditer. Un agent choisit son outil suivant et boucle jusqu’à juger le but atteint : souple, plus difficile à contrôler.")}],
 ["ai3m2l2",0,1,{l:"art",art:"ai3form",h:_("A form, not free text","Un formulaire, pas du texte libre"),p:_("The AI step fills set fields: a supplier ID matched against the list, emissions as a number or empty, risk flags from a fixed list, and the exact sentence that supports each flag.","L’étape d’IA remplit des champs fixes : un identifiant fournisseur vérifié dans la liste, les émissions en nombre ou vides, des alertes tirées d’une liste fermée, et la phrase exacte qui justifie chaque alerte.")}],
 ["ai3m2l2",0,2,{l:"art",art:"ai3route",h:_("People check where it matters","Les personnes vérifient là où ça compte"),p:_("Complete items with no flags are filed automatically, with a random 5 % checked each week. Any risk flag, missing key field or figure out of range goes to an analyst.","Les dossiers complets sans alerte sont classés automatiquement, avec 5 % contrôlés au hasard chaque semaine. Toute alerte, champ clé manquant ou chiffre hors norme va à un analyste.")}],
 ["ai3m3l1",0,1,{l:"art",art:"ai3loop",h:_("The Friday night loop","La boucle du vendredi soir"),p:_("A supplier’s auto-reply answered a reminder, which triggered another reminder: 3,100 emails over the weekend. Limits per run, alerts, logs and a kill switch with an owner prevent it.","La réponse automatique d’un fournisseur a répondu à une relance, qui en a déclenché une autre : 3 100 e-mails en un week-end. Des plafonds, des alertes, des journaux et un arrêt d’urgence avec un responsable l’empêchent.")}],
 ["ai3m3l2",0,1,{l:"art",art:"ai3gate",h:_("One target missed, launch on hold","Une cible manquée, lancement suspendu"),p:_("On 200 questionnaires, fields were extracted correctly 96 % of the time, above the 95 % target. Real risks were flagged 94 % of the time, below the 98 % target: the launch waits.","Sur 200 questionnaires, les champs ont été bien extraits dans 96 % des cas, au-dessus de la cible de 95 %. Les vrais risques ont été signalés dans 94 % des cas, sous la cible de 98 % : le lancement attend.")}]
]});
})();
