/* Engraved illustrations (style B1) for course aa1000, AA1000 in Practice. Same style and placement mechanism as
   courses/art-i9.js. Case company: Alvorada Foods (cocoa in Ghana and Côte d’Ivoire). Inner labels: font size 10 or more,
   short words, inside the frame. */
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

/* Inclusivity is the foundation; the other three stand on it */
const found=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="24" y="138" width="252" height="30" fill="${G}" stroke="${G}"/>
<g ${sw}>${[0,1,2].map(i=>`<rect x="${40+i*80}" y="52" width="60" height="86" ${P}/>`).join("")}</g>
${[0,1,2].map(i=>`<path d="M${94+i*80} 52 h6 v86 h-6 Z" ${H}/>`).join("")}
<g ${sw}><path d="M30 52 H270"/></g>
<text x="150" y="158" text-anchor="middle" ${PT} font-size="10">${t.inc}</text>
<g ${T} font-size="10" text-anchor="middle"><text x="70" y="40">${t.mat}</text><text x="150" y="40">${t.res}</text><text x="230" y="40">${t.imp}</text></g>
<path d="M14 168 H286" ${sw}/></svg>`;

/* Activity, output, outcome, impact */
const steps=t=>{const S=[[t.a,t.a2],[t.b,t.b2],[t.c,t.c2],[t.d,t.d2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${S.map(([h,p],i)=>{const x=52+i*70;return `<g ${sw}><circle cx="${x}" cy="86" r="20" ${i==3?`fill="${G}" stroke="${G}"`:P}/></g>${i<3?`<path d="M${x+24} 86 H${x+46}" stroke="currentColor" stroke-width="1.4"/><path d="M${x+42} 82 l4 4 l-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/>`:""}<text x="${x}" y="91" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" fill="${i==3?"#FBF6EE":G}" font-size="14">${i+1}</text><text x="${x}" y="54" text-anchor="middle" ${T} font-size="10"${i==3?` fill="${G}"`:""}>${h}</text><g ${T} font-size="10" text-anchor="middle">${two(x,126,p.split("|")[0],p.split("|")[1]||"")}</g>`;}).join("")}
<path d="M18 160 H276" stroke="${G}" stroke-width="1.2"/><path d="M270 155 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.2"/>
<text x="150" y="180" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;};

/* Who is affected: the traders have influence, the farmers are affected */
const map=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><circle cx="150" cy="105" r="80" stroke-dasharray="4 4"/><circle cx="150" cy="105" r="46" stroke-dasharray="4 4"/></g>
<g ${sw}><rect x="134" y="92" width="32" height="26" ${P}/></g>
${[[110,70],[190,70],[150,148]].map(([x,y])=>`<g ${sw}><rect x="${x-9}" y="${y-7}" width="18" height="14" ${P}/></g>`).join("")}
${[[50,64],[60,150],[240,62],[246,146],[150,24]].map(([x,y])=>`<g fill="${G}"><circle cx="${x}" cy="${y-6}" r="5"/><path d="M${x-7} ${y+10} q7 -14 14 0 Z"/></g>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="132">Alvorada</text><text x="150" y="166">${t.tr}</text><text x="56" y="182" fill="${G}">${t.far}</text><text x="248" y="182" fill="${G}">${t.far}</text></g>
<g ${T} font-size="10"><text x="200" y="30">${t.aff}</text></g></svg>`;

/* The SES cycle */
const cycle=t=>{const S=[t.a,t.b,t.c,t.d],A=[-90,0,90,180];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<circle cx="150" cy="104" r="62" fill="none" stroke="${G}" stroke-width="2"/>
${A.map(a=>{const r=a*Math.PI/180,x=150+62*Math.cos(r+.55),y=104+62*Math.sin(r+.55),d=r+.55+Math.PI/2;return `<path d="M${(x-6*Math.cos(d)+4*Math.sin(d)).toFixed(1)} ${(y-6*Math.sin(d)-4*Math.cos(d)).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} L${(x-6*Math.cos(d)-4*Math.sin(d)).toFixed(1)} ${(y-6*Math.sin(d)+4*Math.cos(d)).toFixed(1)}" fill="none" stroke="${G}" stroke-width="2"/>`;}).join("")}
${A.map((a,i)=>{const r=a*Math.PI/180,x=150+62*Math.cos(r),y=104+62*Math.sin(r);return `<g ${sw}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" ${P}/></g><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" ${T} font-size="10">${i+1}</text>`;}).join("")}
<g ${T} font-size="10"><text x="150" y="28" text-anchor="middle">${S[0]}</text><text x="224" y="108">${S[1]}</text><text x="150" y="190" text-anchor="middle">${S[2]}</text><text x="76" y="108" text-anchor="end">${S[3]}</text></g></svg>`;};

/* Closing the loop with the cooperative */
const loop=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="20" y="70" width="72" height="56" ${P}/><path d="M30 84 h52 M30 96 h52 M30 108 h36"/></g>
<g ${sw}><path d="M128 98 l22 -28 l22 28 l-22 28 Z" ${P}/></g>
<g ${sw}><rect x="208" y="70" width="72" height="56" ${P}/><path d="M218 82 l16 12 l16 -12 M218 82 h52 v34 h-52 Z"/></g>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M96 98 H124"/><path d="M118 93 l6 5 l-6 5"/><path d="M176 98 H204"/><path d="M198 93 l6 5 l-6 5"/></g>
<path d="M244 130 C244 176 56 176 56 130" fill="none" stroke="${G}" stroke-width="2"/><path d="M50 138 l6 -8 l6 8" fill="none" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="56" y="60">${t.a}</text><text x="150" y="60">${t.b}</text><text x="244" y="60">${t.c}</text><text x="150" y="194" fill="${G}">${t.cap}</text></g></svg>`;

/* Types and levels of AA1000AS assurance */
const grid=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="186" y="56" width="90" height="56" fill="${G}" stroke="${G}"/>
<path d="M96 56 H276 V168 H96 V56 M186 56 V168 M96 112 H276" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="141" y="46">${t.t1}</text><text x="231" y="46">${t.t2}</text></g>
<g ${T} font-size="10" text-anchor="end"><text x="88" y="88">${t.mod}</text><text x="88" y="144">${t.high}</text></g>
<g ${PT} font-size="10" text-anchor="middle">${two(231,82,t.alv1,t.alv2)}</g>
<g ${T} font-size="10" text-anchor="middle">${two(141,186,t.c1,t.c2)}${two(231,186,t.c3,t.c4)}</g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 aa1000found:BI(found,{alt:"A gold foundation, inclusivity, carrying three columns: materiality, responsiveness and impact",inc:"inclusivity",mat:"materiality",res:"responsiveness",imp:"impact"},{alt:"Une fondation dorée, l’inclusivité, qui porte trois colonnes : matérialité, réactivité et impact",inc:"inclusivité",mat:"matérialité",res:"réactivité",imp:"impact"}),
 aa1000steps:BI(steps,{alt:"Four discs in a row: activity, training in 40 cooperatives; output, 3,200 farmers trained; outcome, more children in school; impact in gold, fewer cases of child labour",a:"activity",a2:"training,|40 co-ops",b:"output",b2:"3,200|trained",c:"outcome",c2:"more children|at school",d:"impact",d2:"fewer cases|found",cap:"what counts is at the end"},{alt:"Quatre disques alignés : activité, formations dans 40 coopératives ; résultat, 3 200 producteurs formés ; effet, plus d’enfants scolarisés ; impact en or, moins de cas de travail des enfants",a:"activité",a2:"formations,|40 coop.",b:"résultat",b2:"3 200|formés",c:"effet",c2:"élèves|scolarisés",d:"impact",d2:"moins de cas|relevés",cap:"ce qui compte est au bout"}),
 aa1000map:BI(map,{alt:"Alvorada at the centre, its three traders in the inner ring, and farmers in gold in the outer ring: the people most affected",tr:"three traders",far:"farmers",aff:"most affected"},{alt:"Alvorada au centre, ses trois négociants dans le cercle intérieur, et les producteurs en or dans le cercle extérieur : les plus touchés",tr:"trois négociants",far:"producteurs",aff:"les plus touchés"}),
 aa1000cycle:BI(cycle,{alt:"A gold cycle of four steps: plan, prepare, implement, review and improve",a:"plan",b:"prepare",c:"implement",d:"review"},{alt:"Un cycle doré en quatre étapes : planifier, préparer, mettre en œuvre, revoir et améliorer",a:"planifier",b:"préparer",c:"mettre en œuvre",d:"revoir"}),
 aa1000loop:BI(loop,{alt:"Record, decide, report back: notes, a decision, a letter, and a gold arrow back to the cooperative that spoke",a:"record",b:"decide",c:"report back",cap:"back to the same people"},{alt:"Consigner, décider, restituer : des notes, une décision, une lettre, et une flèche dorée qui revient à la coopérative qui a parlé",a:"consigner",b:"décider",c:"restituer",cap:"retour aux mêmes personnes"}),
 aa1000grid:BI(grid,{alt:"A two by two grid of assurance types and levels; Alvorada’s first statement, Type 2 at moderate level, in gold",t1:"Type 1",t2:"Type 2",mod:"moderate",high:"high",alv1:"Alvorada,",alv2:"first year",c1:"principles",c2:"only",c3:"principles",c4:"+ figures"},{alt:"Une grille deux sur deux des types et niveaux d’assurance ; la première déclaration d’Alvorada, Type 2 niveau modéré, en or",t1:"Type 1",t2:"Type 2",mod:"modérée",high:"élevée",alv1:"Alvorada,",alv2:"première année",c1:"principes",c2:"seuls",c3:"principes",c4:"+ chiffres"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{aa1000:[
 ["aam1l1",0,2,{l:"art",art:"aa1000found",h:_("Inclusivity comes first","L’inclusivité d’abord"),p:_("Materiality, responsiveness and impact cannot be judged without first knowing who is affected and what they think. That is why inclusivity is the foundation.","Matérialité, réactivité et impact ne peuvent être jugés sans savoir d’abord qui est touché et ce qu’il pense. C’est pourquoi l’inclusivité est la fondation.")}],
 ["aam1l3",0,2,{l:"art",art:"aa1000steps",h:_("Count what changed, not what was done","Compter ce qui a changé, pas ce qui a été fait"),p:_("Training in 40 cooperatives is an activity; 3,200 farmers trained is an output; more children in school is an outcome. The impact is fewer cases of child labour found in monitoring.","Des formations dans 40 coopératives sont une activité ; 3 200 producteurs formés, un résultat ; plus d’enfants scolarisés, un effet. L’impact, c’est moins de cas de travail des enfants relevés au suivi.")}],
 ["aam2l1",0,2,{l:"art",art:"aa1000map",h:_("Influence is not the same as impact","L’influence n’est pas l’impact"),p:_("Alvorada buys cocoa from three traders, who have influence. The farmers have none over Alvorada, but they are the ones its decisions affect most.","Alvorada achète son cacao à trois négociants, qui ont de l’influence. Les producteurs n’en ont aucune sur Alvorada, mais ce sont eux que ses décisions touchent le plus.")}],
 ["aam2l2",0,1,{l:"art",art:"aa1000cycle",h:_("Engagement runs like a project","L’engagement se mène comme un projet"),p:_("Plan the purpose, scope and method; prepare people and information; implement, recording what is agreed; then review, report and improve before the next round.","Planifier l’objet, le périmètre et la méthode ; préparer les personnes et l’information ; mettre en œuvre en consignant ce qui est convenu ; puis revoir, rendre compte et améliorer avant le tour suivant.")}],
 ["aam2l3",0,2,{l:"art",art:"aa1000loop",h:_("Close the loop","Boucler la boucle"),p:_("Record what was said and agreed, decide on each request with reasons, and report back to the same people, in a form they can use.","Consigner ce qui a été dit et convenu, décider de chaque demande avec ses raisons, et restituer aux mêmes personnes, sous une forme qu’elles peuvent utiliser.")}],
 ["aam3l1",0,2,{l:"art",art:"aa1000grid",h:_("Two types, two levels","Deux types, deux niveaux"),p:_("Type 1 looks at how the four principles are applied; Type 2 also tests specified figures. Alvorada’s first statement is Type 2 at a moderate level.","Le Type 1 examine l’application des quatre principes ; le Type 2 vérifie aussi des chiffres précis. La première déclaration d’Alvorada est de Type 2, à niveau modéré.")}]
]});
})();
