/* Engraved illustrations (style B1) for course sp, Sustainable Procurement for Buyers. Same style and placement mechanism
   as courses/art-i9.js. Case company: Medina Hotels. The course is made of text cards with a single slide deck (sp11),
   so its three drawings all sit there. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Value, risk, impact: a stool that needs all three legs */
const stool=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 168 H286" ${sw}/>
<g ${sw}><path d="M96 82 L70 166 M150 88 V166 M204 82 L230 166"/><path d="M104 120 H196" stroke-width="1"/></g>
<g ${sw}><ellipse cx="150" cy="76" rx="70" ry="16" ${P}/></g>
<path d="M80 80 q70 22 140 0 v8 q-70 22 -140 0 Z" ${H}/>
<rect x="132" y="50" width="36" height="22" rx="2" fill="${G}" stroke="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="66" y="186">${t.v}</text><text x="150" y="186">${t.r}</text><text x="234" y="186">${t.i}</text><text x="150" y="38" fill="${G}">${t.d}</text></g></svg>`;

/* The whole life cycle: made, moved, used, disposed of */
const life=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 140 H286" ${sw}/>
<g ${sw}><path d="M22 140 V104 l12 -8 v8 l12 -8 v8 l12 -8 V140 Z" ${P}/><path d="M50 96 V78 h6 V96"/></g>
<g ${sw}><rect x="88" y="112" width="34" height="20" ${P}/><path d="M122 118 h12 l6 8 v6 h-18 Z" ${P}/><circle cx="98" cy="136" r="4"/><circle cx="130" cy="136" r="4"/></g>
<g ${sw}><path d="M164 140 V92 h42 V140" ${P}/><path d="M160 92 l25 -14 l25 14"/><path d="M172 104 h8 M190 104 h8 M172 118 h8 M190 118 h8 M181 140 v-12 h8 v12"/></g>
<g ${sw}><path d="M240 104 h30 l-4 36 h-22 Z" ${P}/><path d="M236 104 h38 M248 98 h14"/><path d="M250 114 v18 M260 114 v18"/></g>
<path d="M40 60 C110 30 190 30 258 60" fill="none" stroke="${G}" stroke-width="1.6"/><path d="M250 52 l9 8 l-11 4" fill="none" stroke="${G}" stroke-width="1.6"/>
<text x="150" y="30" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.lc}</text>
<g ${T} font-size="10" text-anchor="middle"><text x="40" y="160">${t.a}</text><text x="112" y="160">${t.b}</text><text x="185" y="160">${t.c}</text><text x="256" y="160">${t.d}</text></g></svg>`;

/* What Medina's buyers are scored on, against what tour operators now ask */
const card=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="34" width="220" height="132" rx="4" ${P}/><rect x="120" y="26" width="60" height="16" rx="3" ${P}/></g>
<path d="M254 34 h6 v132 h-6 Z" ${H}/>
${[52,90,114,138].map((y,i)=>`<rect x="60" y="${y}" width="14" height="14" fill="none" stroke="${i?G:"currentColor"}" stroke-width="1.3"/>`).join("")}
<path d="M63 59 l4 4 l8 -10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<path d="M56 78 H244" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="3 3"/>
<g ${T} font-size="10"><text x="84" y="63">${t.save}</text><text x="84" y="101" fill="${G}">${t.loc}</text><text x="84" y="125" fill="${G}">${t.pla}</text><text x="84" y="149" fill="${G}">${t.staff}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 spstool:BI(stool,{alt:"A three-legged stool carrying a buying decision; its legs are value, risk and impact",v:"value",r:"risk",i:"impact",d:"decision"},{alt:"Un tabouret à trois pieds qui porte une décision d’achat ; ses pieds sont la valeur, le risque et l’impact",v:"valeur",r:"risque",i:"impact",d:"décision"}),
 splife:BI(life,{alt:"A gold arc over four stages of a product’s life: made, moved, used, end of life",lc:"whole life cycle",a:"made",b:"moved",c:"used",d:"end of life"},{alt:"Un arc doré au-dessus des quatre étapes de la vie d’un produit : fabrication, transport, usage, fin de vie",lc:"tout le cycle de vie",a:"fabrication",b:"transport",c:"usage",d:"fin de vie"}),
 spcard:BI(card,{alt:"A buyer’s scorecard: price savings ticked; local sourcing, plastics and supplier staff, the tour operators’ questions, left empty in gold",save:"price savings",loc:"local sourcing",pla:"plastics",staff:"supplier staff"},{alt:"La fiche d’évaluation d’un acheteur : économies cochées ; achat local, plastique et personnel des fournisseurs, les questions des tour-opérateurs, vides en doré",save:"économies",loc:"achat local",pla:"plastique",staff:"personnel fournisseurs"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sp:[
 ["sp11",1,1,{l:"art",art:"spcard",h:_("Scored on one line, asked about three","Notés sur une ligne, interrogés sur trois"),p:_("Medina’s buyers are measured only on price savings. The tour operators who score Medina now ask about local sourcing, plastics and conditions for suppliers’ staff.","Les acheteurs de Medina ne sont évalués que sur les économies. Les tour-opérateurs demandent désormais l’achat local, le plastique et les conditions de travail chez les fournisseurs.")}],
 ["sp11",1,1,{l:"art",art:"splife",h:_("The impact lasts longer than the purchase","L’impact dure plus longtemps que l’achat")
  ,p:_("ISO 20400 asks for the most positive impacts over the entire life cycle: how a product is made, moved, used and disposed of, not only what it costs on the day.","L’ISO 20400 demande les impacts les plus positifs sur tout le cycle de vie : comment un produit est fabriqué, transporté, utilisé et éliminé, pas seulement ce qu’il coûte le jour de l’achat.")}],
 ["sp11",1,1,{l:"art",art:"spstool",h:_("Three legs under every decision","Trois pieds sous chaque décision"),p:_("Buyers weigh value (quality, price, total cost), risk (labour, environmental, ethical, supply) and impact (emissions, waste, local benefit) together. Drop one and the decision tips.","L’acheteur pèse ensemble la valeur (qualité, prix, coût total), le risque (social, environnemental, éthique, approvisionnement) et l’impact (émissions, déchets, retombées locales). Retirez-en un et la décision bascule.")}]
]});
})();
