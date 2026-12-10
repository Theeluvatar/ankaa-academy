/* Engraved illustrations (style B1) and key-figure screens (style A3) for course g3, GRI Sector Standards. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* The sectors, one wheel */
const wheel=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="100" r="66" ${sw}/>
<path d="M150 34 V166 M84 100 H216 M103 53 L197 147 M197 53 L103 147" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M150 34 A66 66 0 0 1 216 100 L150 100 Z" ${H}/>
<circle cx="150" cy="100" r="14" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="24">${t.a}</text><text x="262" y="103" text-anchor="end">${t.b}</text><text x="150" y="186">${t.c}</text><text x="38" y="103" text-anchor="start">${t.d}</text></g></svg>`;

/* Several sectors, or none */
const venn=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="112" cy="92" r="52" fill="none" stroke="currentColor" stroke-width="1.3"/>
<circle cx="188" cy="92" r="52" ${H} stroke="currentColor" stroke-width="1.3"/>
<circle cx="150" cy="146" r="46" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="92" y="60">${t.a}</text><text x="208" y="60">${t.b}</text><text x="150" y="196">${t.c}</text></g>
<circle cx="150" cy="112" r="5" fill="${G}"/></svg>`;

/* A disclosure that carries its reference */
const tag=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M150 20 l38 22 v44 l-38 22 l-38 -22 v-44 Z" ${H}/><circle cx="150" cy="42" r="5"/></g>
<path d="M150 88 V110" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${sw}><rect x="66" y="112" width="168" height="66" rx="4"/><path d="M66 132 H234"/></g>
<g ${TC} font-size="12" text-anchor="middle"><text x="150" y="128">${t.ref}</text></g>
<g fill="none" stroke="currentColor" stroke-width=".9"><path d="M80 148 H200 M80 160 H160"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="196">${t.why}</text></g></svg>`;

/* Every listed topic needs an answer */
const answers=t=>{const rows=[1,1,0,1,0,1];let d="";rows.forEach((ok,i)=>{const y=44+i*22;d+=`<path d="M56 ${y} H188" fill="none" stroke="currentColor" stroke-width="1" opacity=".7"/>`+(ok?`<path d="M198 ${y-6} l5 7 l10 -12" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`:`<path d="M196 ${y-7} l14 14 M210 ${y-7} l-14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`);});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}"><path d="M42 26 H230 V186 H42 Z" ${sw}/>${d}
</svg>`;};

/* From the farm to the verified tonne */
const chain=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="18" y="76" width="66" height="58" rx="3"/><path d="M18 76 l10 -10 h66 l-10 10"/><rect x="117" y="76" width="66" height="58" rx="3" ${H}/><rect x="216" y="76" width="66" height="58" rx="3"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><path d="M86 105 H111"/><path d="M105 100 l8 5 l-8 5"/><path d="M185 105 H210"/><path d="M204 100 l8 5 l-8 5"/></g>
<g ${TC} font-size="13" text-anchor="middle"><text x="51" y="112">${t.n[0]}</text><text x="150" y="112">${t.n[1]}</text><text x="249" y="112">${t.n[2]}</text></g>
<g ${T} font-size="8" text-anchor="middle"><text x="51" y="152">${t.a}</text><text x="150" y="152">${t.b}</text><text x="249" y="152">${t.c}</text></g></svg>`;

/* A copper mine */
const mine=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 170 H280" ${sw}/>
<g ${sw}><path d="M96 170 V70 M204 170 V70 M96 70 H204 M110 70 L150 34 L190 70"/><path d="M96 100 H204 M96 130 H204 M96 158 H204"/><circle cx="150" cy="86" r="9"/></g>
<path d="M96 70 L150 34 L204 70" fill="none" stroke="currentColor" stroke-width="1.6"/>
<g fill="none" stroke="${G}" stroke-width="1.4"><path d="M60 170 C60 150 80 148 80 170"/><path d="M220 170 C220 154 240 152 240 170"/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="192">${t.mine}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g3wheel:BI(wheel,{alt:"A wheel of sectors",a:"oil and gas",b:"agriculture",c:"mining",d:"coal"},{alt:"Une roue des secteurs",a:"pétrole et gaz",b:"agriculture",c:"mines",d:"charbon"}),
 g3venn:BI(venn,{alt:"Overlapping sector circles",a:"sector A",b:"sector B",c:"a third activity"},{alt:"Cercles de secteurs qui se recouvrent",a:"secteur A",b:"secteur B",c:"une troisième activité"}),
 g3tag:BI(tag,{alt:"A disclosure with its reference",ref:"GRI 13.x",why:"the reference shows the list was considered"},{alt:"Une publication avec son renvoi",ref:"GRI 13.x",why:"le renvoi montre que la liste a été examinée"}),
 g3answers:BI(answers,{alt:"A checklist of topics with ticks and crosses",in:"reported",out:"explained"},{alt:"Une liste d’enjeux cochés ou écartés",in:"publié",out:"justifié"}),
 g3chain:BI(chain,{alt:"Three stages of traceability",n:["520","468","412"],a:"soy bought",b:"traced to farm",c:"conversion-free"},{alt:"Trois étapes de traçabilité",n:["520","468","412"],a:"soja acheté",b:"tracé à la ferme",c:"sans conversion"}),
 g3mine:BI(mine,{alt:"A mine headframe",mine:"GRI 14, mining"},{alt:"Un chevalement de mine",mine:"GRI 14, mines"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{g3:[
 ["g3m1l1",0,0,{l:"art",art:"g3wheel",h:_("Four sectors, more coming","Quatre secteurs, d’autres à venir"),p:_("Oil and gas, coal, agriculture with aquaculture and fishing, and mining were the first Sector Standards. Each one lists the topics likely to be material for most organisations in the sector.","Pétrole et gaz, charbon, agriculture avec aquaculture et pêche, puis mines : les premières normes sectorielles. Chacune liste les enjeux probablement matériels pour la plupart des organisations du secteur.")}],
 ["g3m1l2",0,0,{l:"art",art:"g3venn",h:_("Real companies sit between the boxes","Les vraies entreprises sont entre les cases"),p:_("A group that farms, processes and sells food may fall under two sector standards at once, or under none. GRI asks which ones apply, and why.","Un groupe qui cultive, transforme et vend de l’alimentaire peut relever de deux normes sectorielles à la fois, ou d’aucune. La GRI demande lesquelles s’appliquent, et pourquoi.")}],
 ["g3m2l2",0,0,{l:"art",art:"g3tag",h:_("The reference shows the work","Le renvoi montre le travail"),p:_("Each item carries the Sector Standard number it comes from, so a reader can see that the whole sector list was examined, not only the flattering part of it.","Chaque élément porte le numéro de la norme sectorielle dont il vient, pour que le lecteur voie que toute la liste a été examinée, pas seulement la partie flatteuse.")}],
 ["g3m2l3",0,0,{l:"art",art:"g3answers",h:_("Every listed topic needs an answer","Chaque enjeu listé appelle une réponse"),p:_("Reported, or excluded for a stated reason: the impacts do not occur, or they are not significant. Never because the data is missing or the topic is uncomfortable.","Publié, ou écarté avec un motif énoncé : les impacts ne se produisent pas, ou ne sont pas significatifs. Jamais parce que la donnée manque ou que le sujet dérange.")}],
 ["g3m2l4",0,2,{l:"art",art:"g3chain",h:_("From the volume bought to the verified tonne","Du volume acheté à la tonne vérifiée"),p:_("520,000 tonnes bought, 468,000 traced to the farm, 412,000 verified conversion-free. A supply-chain commitment is worth the narrowest of the three numbers.","520 000 tonnes achetées, 468 000 tracées jusqu’à la ferme, 412 000 vérifiées sans conversion. Un engagement de chaîne d’approvisionnement vaut le plus étroit des trois chiffres.")}],
 ["g3m2l4",0,3,{l:"hero",kick:_("Serra Alta’s soy, in tonnes","Le soja de Serra Alta, en tonnes"),big:_("412 / 520","412 / 520"),sub:_("verified conversion-free out of the volume bought. The 108,000 tonnes in between are the real subject of the report.","vérifiées sans conversion sur le volume acheté. Les 108 000 tonnes d’écart sont le vrai sujet du rapport.")}],
 ["g3m2l5",0,1,{l:"hero",kick:_("Smallholder coffee households, a year","Ménages caféiers, par an"),big:_("3,100","3 100"),sub:_("dollars of actual income against a living income benchmark of 4,700. GRI 13 asks for the gap, not the average.","dollars de revenu réel contre 4 700 de revenu vital de référence. La GRI 13 demande l’écart, pas la moyenne.")}],
 ["g3m3l1",0,0,{l:"art",art:"g3mine",h:_("A mine is not a farm","Une mine n’est pas une ferme"),p:_("GRI 14 asks a mine about tailings, water, resettlement and closure. The same group reporting on agriculture would answer a completely different list.","La GRI 14 interroge une mine sur les résidus, l’eau, la réinstallation et la fermeture. Le même groupe, s’il publiait sur l’agriculture, répondrait à une liste entièrement différente.")}]
]});
})();
