/* Engraved illustrations (style B1) for course jt, Just Transition and Social Impact. Same style and placement mechanism as
   courses/art-i9.js. Case company: Kasba Energy. The course is made of text cards with a single slide deck (jt11),
   so its three drawings all sit there. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* The coal unit, its 900 workers and the town around it */
const town=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/>
<g ${sw}><path d="M30 150 V96 h60 V150" ${P}/><path d="M44 96 V50 h12 V96 M66 96 V60 h12 V96"/></g>
<path d="M84 96 h6 v54 h-6 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M50 44 q-6 -8 0 -16 q6 -8 0 -16 M72 54 q-6 -8 0 -16"/></g>
<g ${sw}>${[[150,120],[176,110],[202,124],[228,112],[254,122]].map(([x,y])=>`<path d="M${x} 150 V${y} l12 -10 l12 10 V150" ${P}/>`).join("")}</g>
<g fill="${G}">${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${112+i*8}" cy="164" r="3"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle"><text x="60" y="170">${t.coal}</text><text x="210" y="96">${t.town}</text><text x="140" y="186" fill="${G}">${t.wk}</text></g></svg>`;

/* Where the idea comes from */
const origins=t=>{const E=[[50,"1990s",t.a1,t.a2],[150,"2015",t.b1,t.b2],[250,"2015",t.c1,t.c2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 100 H276" ${sw}/><path d="M270 95 l6 5 l-6 5" ${sw}/>
${E.map(([x,d,a,b],i)=>`<circle cx="${x}" cy="100" r="${i?7:6}" fill="${i?G:"currentColor"}"/><text x="${x}" y="80" text-anchor="middle" ${TC} font-size="18">${d}</text><g ${T} font-size="10" text-anchor="middle">${two(x,126,a,b)}</g>`).join("")}</svg>`;};

/* Climate action and the people affected, on the same scale */
const scale=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 50 V160" ${sw}/><path d="M126 168 h48 l-24 -10 Z" ${P} stroke="currentColor" stroke-width="1.3"/>
<path d="M60 70 H240" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
<g ${sw}><path d="M60 70 L40 110 H80 Z M240 70 L220 110 H260 Z"/></g>
<g ${sw}><path d="M40 110 q20 12 40 0 M220 110 q20 12 40 0"/></g>
<g fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"><circle cx="60" cy="98" r="6"/><path d="M60 88 v-4 M60 108 v4 M50 98 h-4 M70 98 h4"/></g>
<g fill="${G}"><circle cx="232" cy="92" r="4"/><path d="M226 106 q6 -10 12 0 Z"/><circle cx="248" cy="92" r="4"/><path d="M242 106 q6 -10 12 0 Z"/></g>
<g ${T} font-size="10" text-anchor="middle">${two(60,136,t.a1,t.a2)}${two(240,136,t.b1,t.b2)}<text x="150" y="190" fill="${G}">${t.cap}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 jttown:BI(town,{alt:"A coal unit with its chimneys beside a small town; a row of gold figures stands for the 900 people the site employs",coal:"coal unit",town:"the town",wk:"900 people employed"},{alt:"Une unité au charbon et ses cheminées à côté d’une petite ville ; une rangée de silhouettes dorées représente les 900 personnes employées sur le site",coal:"unité charbon",town:"la ville",wk:"900 salariés"}),
 jtorigins:BI(origins,{alt:"A timeline: trade unions in North America from the 1990s; in 2015, the Paris Agreement preamble and the ILO Guidelines in gold",a1:"trade unions,",a2:"North America",b1:"Paris",b2:"Agreement",c1:"ILO",c2:"Guidelines"},{alt:"Une frise : les syndicats nord-américains dès les années 1990 ; en 2015, le préambule de l’Accord de Paris et les Principes directeurs de l’OIT en or",a1:"syndicats",a2:"nord-américains",b1:"Accord",b2:"de Paris",c1:"Principes",c2:"de l’OIT"}),
 jtscale:BI(scale,{alt:"A balance with climate action on one pan and the workers and communities affected on the other, level: a just transition weighs both",a1:"climate",a2:"action",b1:"workers and",b2:"communities",cap:"no one left behind"},{alt:"Une balance avec l’action climatique sur un plateau et les salariés et communautés concernés sur l’autre, à l’équilibre : une transition juste pèse les deux",a1:"action",a2:"climatique",b1:"salariés et",b2:"communautés",cap:"n’oublier personne"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{jt:[
 ["jt11",1,1,{l:"art",art:"jtorigins",h:_("An idea with a history","Une idée qui a une histoire"),p:_("It grew out of North American trade unions from the 1990s. In 2015 the Paris Agreement named it in its preamble, and the ILO adopted Guidelines agreed by governments, employers and workers.","Elle est née dans les syndicats nord-américains à partir des années 1990. En 2015, l’Accord de Paris l’a citée dans son préambule, et l’OIT a adopté des Principes directeurs approuvés par gouvernements, employeurs et salariés.")}],
 ["jt11",1,1,{l:"art",art:"jtscale",h:_("Fair to the people affected","Équitable pour les personnes concernées"),p:_("A just transition moves to a low-carbon economy in a way that is fair to the people affected, especially workers and communities that depend on high-carbon activities.","Une transition juste mène vers une économie bas carbone de façon équitable pour les personnes concernées, en particulier les salariés et communautés qui dépendent d’activités très carbonées.")}],
 ["jt11",1,1,{l:"art",art:"jttown",h:_("The question nobody has asked","La question que personne n’a posée"),p:_("Kasba’s board approved retiring the coal unit by 2035. The site employs 900 people and supports a small town’s economy. Nobody has yet asked what happens to them.","Le conseil de Kasba a approuvé la fermeture de l’unité au charbon d’ici 2035. Le site emploie 900 personnes et fait vivre une petite ville. Personne n’a encore demandé ce qu’elles deviendront.")}]
]});
})();
