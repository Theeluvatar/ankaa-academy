/* Engraved illustrations (style B1) and key-figure screens (style A3) for course g5, GRI certification exam preparation. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Ninety seconds a question */
const clock=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="100" r="70" ${sw}/><circle cx="150" cy="100" r="58" fill="none" stroke="currentColor" stroke-width=".7"/>
${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=-Math.PI/2+i*Math.PI/6,x1=150+64*Math.cos(a),y1=100+64*Math.sin(a),x2=150+70*Math.cos(a),y2=100+70*Math.sin(a);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="currentColor" stroke-width="1.4"/>`}).join("")}
<path d="M150 100 L150 54" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
<path d="M150 100 L188 118" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"/>
<circle cx="150" cy="100" r="5" fill="currentColor"/>
<g ${TC} font-size="13" text-anchor="middle"><text x="150" y="142">${t.q}</text></g></svg>`;

/* Three kinds of text in one Standard */
const threetext=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M58 18 H242 V192 H58 Z" ${sw}/>
<rect x="58" y="18" width="184" height="44" ${H} stroke="currentColor" stroke-width="1.1"/>
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M74 40 H210"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M74 78 H226 M74 90 H206 M74 102 H226"/></g>
<g fill="none" stroke="currentColor" stroke-width=".9" opacity=".75"><path d="M74 130 H226 M74 142 H198 M74 154 H226 M74 166 H180"/></g>
<g ${T} font-size="8" text-anchor="start"><text x="246" y="46">${t.a}</text><text x="246" y="96">${t.b}</text><text x="246" y="154">${t.c}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 g5clock:BI(clock,{alt:"A clock and forty questions",q:"40"},{alt:"Une horloge et quarante questions",q:"40"}),
 g5text:BI(threetext,{alt:"A page with three kinds of text",a:"requirement",b:"recommendation",c:"guidance"},{alt:"Une page à trois niveaux de texte",a:"exigence",b:"recommandation",c:"guide"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{g5:[
 ["g5m1l1",0,0,{l:"art",art:"g5clock",h:_("Ninety seconds a question","Quatre-vingt-dix secondes par question"),p:_("Forty questions in sixty minutes, and 30 correct answers to pass. The pace is part of the test: a question you cannot settle in a minute is a question to mark and come back to.","Quarante questions en soixante minutes, et 30 bonnes réponses pour réussir. Le rythme fait partie de l’épreuve : une question qu’on ne tranche pas en une minute se marque et se reprend ensuite.")}],
 ["g5m1l1",0,4,{l:"hero",kick:_("The pass mark","La barre"),big:_("30 / 40","30 / 40"),sub:_("75%, or three questions in four. One in four can be wrong and the certificate is still earned.","75 %, soit trois questions sur quatre. Une sur quatre peut être fausse et le certificat reste acquis.")}],
 ["g5m1l2",0,0,{l:"art",art:"g5text",h:_("Read the level of the sentence","Lisez le niveau de la phrase"),p:_("A requirement uses “shall”. A recommendation uses “should”. Guidance explains and can be ignored. Half the wrong answers in the mock exams come from reading a “should” as a “shall”.","Une exigence emploie « doit ». Une recommandation emploie « devrait ». Le guide explique et peut être ignoré. La moitié des mauvaises réponses aux examens blancs viennent d’un « devrait » lu comme un « doit ».")}],
 ["g5m2l1",0,4,{l:"hero",kick:_("Time per question","Temps par question"),big:_("90 s","90 s"),sub:_("Sixty minutes divided by forty questions. Practise with a timer, not with the answers open.","Soixante minutes divisées par quarante questions. Entraînez-vous avec un minuteur, pas avec les réponses ouvertes.")}]
]});
})();
