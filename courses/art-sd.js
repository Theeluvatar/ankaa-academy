/* Engraved illustrations (style B1) for course sd, Demand Planning and S&OP. Same style and placement mechanism as
   courses/art-i9.js. Case company: Atlas Foods. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* Censored demand: sales stop at zero when the shelf is empty */
const censor=t=>{const h=[58,66,52,70,62,56,68,60,64,54,60,66,58,62,56];
const bars=h.map((v,i)=>{const x=30+i*16;return i<10?`<rect x="${x}" y="${150-v}" width="10" height="${v}" ${P} stroke="currentColor" stroke-width="1.2"/>`:`<rect x="${x}" y="${150-v}" width="10" height="${v}" fill="${G}" fill-opacity=".14" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 2"/>`}).join("");
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${bars}
<path d="M22 150 H280" ${sw}/><path d="M186 82 V156" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="108" y="170">${t.sold}</text><text x="232" y="170">${t.out}</text><text x="238" y="74" fill="${G}">${t.lost}</text></g></svg>`;};

/* The bullwhip: swings grow at each step up the chain */
const whip=t=>{let d="M18 100";for(let x=18;x<=282;x+=2){const a=3+Math.pow((x-18)/264,1.6)*38;d+=` L${x} ${(100-a*Math.sin((x-18)/9)).toFixed(1)}`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M81 36 V158 M151 36 V158 M221 36 V158" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<path d="M18 100 H282" fill="none" stroke="currentColor" stroke-width=".8"/>
<path d="${d}" fill="none" stroke="${G}" stroke-width="2"/>
<g ${sw}><path d="M120 182 H186"/><path d="M180 178 l6 4 l-6 4"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="46" y="170">${t.a}</text><text x="116" y="170">${t.b}</text><text x="186" y="170">Atlas</text><text x="254" y="170">${t.c}</text><text x="100" y="186" text-anchor="end">${t.ord}</text></g></svg>`;};

/* Exponential smoothing: move a fifth of the way to the actual */
const smooth=t=>{const X=v=>40+(v-460)*3.25;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 120 H276" ${sw}/>
<path d="M${X(480)} 80 V120 M${X(520)} 80 V120" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="${X(480)}" cy="120" r="4.5" fill="currentColor"/><circle cx="${X(520)}" cy="120" r="4.5" fill="currentColor"/>
<path d="M${X(480)+6} 112 H${X(488)-2}" stroke="${G}" stroke-width="2"/><path d="M${X(488)-6} 108 l5 4 l-5 4" fill="none" stroke="${G}" stroke-width="1.6"/>
<circle cx="${X(488)}" cy="120" r="5" fill="${G}"/>
<path d="M${X(480)} 156 v6 H${X(520)} v-6" fill="none" stroke="currentColor" stroke-width="1.1"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(480)}" y="72">${t.fc} 480</text><text x="${X(520)}" y="72">${t.act} 520</text>
<text x="${X(488)+14}" y="142" fill="${G}">${t.nw} 488</text><text x="${(X(480)+X(520))/2}" y="180">${t.err}</text></g></svg>`;};

/* Seasonal indices: each quarter against the average */
const season=t=>{const V=[300,500,700,500],I=t.idx;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${V.map((v,i)=>{const h=v*.18,x=50+i*60;return `<g ${sw}><rect x="${x}" y="${160-h}" width="40" height="${h}" ${i==2?`fill="${G}" fill-opacity=".85"`:P}/></g><text x="${x+20}" y="${160-h-8}" text-anchor="middle" ${TC} font-size="15">${I[i]}</text><text x="${x+20}" y="178" text-anchor="middle" ${T} font-size="10">${t.q}${i+1}</text>`;}).join("")}
<path d="M20 160 H280" ${sw}/>
<path d="M20 70 H280" fill="none" stroke="${G}" stroke-width="1.1" stroke-dasharray="5 3"/>
<text x="20" y="62" ${T} font-size="10" fill="${G}">${t.avg}</text></svg>`;};

/* Bias: the same errors, cancelling or piling up */
const bias=t=>{const row=(y,s)=>`<path d="M96 ${y} H214" fill="none" stroke="currentColor" stroke-width="1"/>${[112,140,168,196].map((x,i)=>{const dy=s[i]*12;return `<path d="M${x} ${y} V${y-dy}" stroke="${s.every(v=>v>0)?G:"currentColor"}" stroke-width="1.4"/><circle cx="${x}" cy="${y-dy}" r="4.5" fill="${s.every(v=>v>0)?G:"currentColor"}"/>`}).join("")}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${row(70,[1,-1,1,-1])}${row(150,[1,1,1,1])}
<g ${T} font-size="10"><text x="18" y="74">${t.ub}</text><text x="18" y="154">${t.bi}</text><text x="226" y="74">${t.s0}</text><text x="226" y="154" fill="${G}">${t.s40}</text></g>
<text x="154" y="186" text-anchor="middle" ${T} font-size="10">${t.mad}</text></svg>`;};

/* The planning hierarchy: shorter horizon, finer detail */
const hier=t=>{const R=[[270,t.a1,t.a2],[230,t.b1,t.b2],[190,t.c1,t.c2],[150,t.d1,t.d2]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${R.map(([w,a,b],i)=>{const y=20+i*44,x=150-w/2;return i==1?`<rect x="${x}" y="${y}" width="${w}" height="36" fill="${G}" stroke="${G}" stroke-width="1.3"/><g font-family="Manrope,sans-serif" font-weight="700" font-size="10" fill="#FBF6EE" text-anchor="middle"><text x="150" y="${y+15}">${a}</text><text x="150" y="${y+29}">${b}</text></g>`:`<g ${sw}><rect x="${x}" y="${y}" width="${w}" height="36" ${P}/></g><g ${T} font-size="10" text-anchor="middle"><text x="150" y="${y+15}">${a}</text><text x="150" y="${y+29}" font-weight="600">${b}</text></g>`}).join("")}</svg>`;};

/* Level against chase on the same demand */
const plans=t=>{const D=[900,1100,1300,1100],Y=v=>150-(v-700)*.15;
const chart=(x0,chase)=>D.map((v,i)=>`<rect x="${x0+i*26}" y="${Y(v)}" width="20" height="${150-Y(v)}" ${P} stroke="currentColor" stroke-width="1.1"/>`).join("")+
 (chase?`<polyline points="${D.map((v,i)=>`${x0+i*26+10} ${Y(v)}`).join(" ")}" fill="none" stroke="${G}" stroke-width="2"/>${D.map((v,i)=>`<circle cx="${x0+i*26+10}" cy="${Y(v)}" r="3" fill="${G}"/>`).join("")}`
 :`<rect x="${x0}" y="${Y(1100)}" width="20" height="${Y(900)-Y(1100)}" fill="${G}" opacity=".35"/><path d="M${x0-4} ${Y(1100)} H${x0+100}" stroke="${G}" stroke-width="2"/>`);
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${chart(28,0)}${chart(176,1)}
<path d="M18 150 H134 M166 150 H282" ${sw}/>
<g ${T} font-size="10" text-anchor="middle"><text x="75" y="170">${t.lev}</text><text x="223" y="170">${t.ch}</text><text x="75" y="186" fill="${G}">${t.lc}</text><text x="223" y="186" fill="${G}">${t.cc}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 sdcensor:BI(censor,{alt:"Daily sales bars that stop when the warehouse runs out; the missing days drawn as dashed gold bars of lost demand",sold:"sales recorded",out:"out of stock",lost:"lost demand"},{alt:"Des barres de ventes qui s’arrêtent quand l’entrepôt est en rupture ; les jours manquants en barres dorées pointillées : la demande perdue",sold:"ventes enregistrées",out:"rupture",lost:"demande perdue"}),
 sdwhip:BI(whip,{alt:"A gold wave that grows from shoppers to retailers, Atlas and the flour mills: the bullwhip effect",a:"shoppers",b:"retailers",c:"mills",ord:"orders"},{alt:"Une vague dorée qui grandit des consommateurs aux distributeurs, à Atlas puis aux minoteries : l’effet coup de fouet",a:"magasins",b:"distributeurs",c:"minoteries",ord:"commandes"}),
 sdsmooth:BI(smooth,{alt:"A line with the forecast at 480 and the actual at 520; the new forecast, 488, moves a fifth of the 40-carton error",fc:"forecast",act:"actual",nw:"new",err:"error +40, α = 0.2"},{alt:"Une ligne avec la prévision à 480 et le réel à 520 ; la nouvelle prévision, 488, corrige un cinquième de l’erreur de 40 cartons",fc:"prévision",act:"réel",nw:"nouvelle",err:"erreur +40, α = 0,2"}),
 sdseason:BI(season,{alt:"Four quarterly columns, 300, 500, 700 and 500, against an average line at 500; their indices are 0.6, 1.0, 1.4 and 1.0",idx:["0.6","1.0","1.4","1.0"],q:"Q",avg:"average 500"},{alt:"Quatre colonnes trimestrielles, 300, 500, 700 et 500, face à une moyenne de 500 ; indices 0,6, 1,0, 1,4 et 1,0",idx:["0,6","1,0","1,4","1,0"],q:"T",avg:"moyenne 500"}),
 sdbias:BI(bias,{alt:"Two rows of four errors of 10: one alternating above and below the line, summing to 0; one always above, summing to +40",ub:"unbiased",bi:"biased",s0:"sum 0",s40:"sum +40",mad:"same MAD: 10"},{alt:"Deux rangées de quatre erreurs de 10 : l’une alterne au-dessus et au-dessous, somme 0 ; l’autre toujours au-dessus, somme +40",ub:"sans biais",bi:"biaisée",s0:"somme 0",s40:"somme +40",mad:"même MAD : 10"}),
 sdhier:BI(hier,{alt:"Four stacked bars narrowing downwards: business plan 3 to 5 years, S&OP 18 to 24 months in gold, master production schedule in weeks, MRP in days",a1:"strategic and business plan",a2:"3–5 years",b1:"S&OP",b2:"18–24 months",c1:"master schedule",c2:"weeks",d1:"MRP, scheduling",d2:"days"},{alt:"Quatre barres empilées qui se resserrent : plan stratégique 3 à 5 ans, S&OP 18 à 24 mois en or, programme directeur en semaines, MRP en jours",a1:"plan stratégique et budget",a2:"3 à 5 ans",b1:"S&OP",b2:"18 à 24 mois",c1:"programme directeur",c2:"semaines",d1:"MRP, ordonnancement",d2:"jours"}),
 sdplans:BI(plans,{alt:"Two charts of the same demand, 900, 1,100, 1,300, 1,100 tonnes: a flat gold level line at 1,100 with stock built in Q1, and a gold chase line following demand",lev:"level",ch:"chase",lc:"€800",cc:"€3,200"},{alt:"Deux graphiques de la même demande, 900, 1 100, 1 300, 1 100 tonnes : une ligne dorée nivelée à 1 100 avec du stock constitué au T1, et une ligne dorée de poursuite qui suit la demande",lev:"nivelé",ch:"poursuite",lc:"800 €",cc:"3 200 €"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{sd:[
 ["sdm1l1",0,1,{l:"art",art:"sdcensor",h:_("An empty shelf records nothing","Un rayon vide n’enregistre rien"),p:_("While the warehouse was out of stock, customers still wanted the sauce. The sales history shows zero for those days, and a forecast built on it repeats the shortage.","Pendant la rupture, les clients voulaient toujours la sauce. L’historique de ventes affiche zéro ces jours-là, et une prévision construite dessus reproduit la pénurie.")}],
 ["sdm1l3",0,2,{l:"art",art:"sdwhip",h:_("Small ripples, big waves","Petites vagues, grosses lames"),p:_("Each stage forecasts from the orders it receives, orders in batches and reacts to promotions. A small swing at the shelf becomes a large one by the time it reaches the flour mills.","Chaque maillon prévoit à partir des commandes reçues, commande par lots et réagit aux promotions. Une petite variation en rayon devient une forte variation en arrivant aux minoteries.")}],
 ["sdm2l2",0,2,{l:"art",art:"sdsmooth",h:_("Correct part of the error","Corriger une part de l’erreur"),p:_("July was forecast at 480 and came in at 520. With α = 0.2, August’s forecast moves a fifth of the 40-carton gap: 488. A higher α reacts faster, and chases more noise.","Juillet était prévu à 480 et a fait 520. Avec α = 0,2, la prévision d’août corrige un cinquième de l’écart de 40 cartons : 488. Un α plus élevé réagit plus vite, et suit davantage le bruit.")}],
 ["sdm2l3",0,1,{l:"art",art:"sdseason",h:_("Each quarter against the average","Chaque trimestre face à la moyenne"),p:_("Last year’s quarters, 300, 500, 700 and 500, average 500. Dividing each by the average gives the indices 0.6, 1.0, 1.4 and 1.0, which add up to 4.","Les trimestres de l’an dernier, 300, 500, 700 et 500, font 500 en moyenne. Diviser chacun par la moyenne donne les indices 0,6, 1,0, 1,4 et 1,0, dont la somme fait 4.")}],
 ["sdm3l2",0,1,{l:"art",art:"sdbias",h:_("Same size of error, different story","Même taille d’erreur, autre histoire"),p:_("Both forecasts miss by 10 each month. In the first, the misses cancel out and safety stock absorbs them. In the second, they pile up to +40: demand is always under-forecast.","Les deux prévisions se trompent de 10 chaque mois. Dans la première, les écarts s’annulent et le stock de sécurité les absorbe. Dans la seconde, ils s’accumulent à +40 : la demande est toujours sous-estimée.")}],
 ["sdm4l1",0,1,{l:"art",art:"sdhier",h:_("S&OP sits in the middle","Le S&OP est au milieu"),p:_("Above it, the business plan in money over years. Below it, the master schedule by product over weeks, then materials and machines by the day. S&OP joins them every month, by product family.","Au-dessus, le plan stratégique en valeur, sur des années. En dessous, le programme directeur par produit en semaines, puis les matières et machines au jour. Le S&OP les relie chaque mois, par famille.")}],
 ["sdm4l2",0,1,{l:"art",art:"sdplans",h:_("Same demand, two answers","Même demande, deux réponses"),p:_("Levelling at 1,100 tonnes builds stock in the first quarter and costs €800 in holding. Chasing demand changes output every quarter and costs €3,200 in hiring and layoffs.","Niveler à 1 100 tonnes constitue du stock au premier trimestre et coûte 800 € de stockage. Poursuivre la demande change la production chaque trimestre et coûte 3 200 € d’embauches et de licenciements.")}],
 ["sdm4l3",1,0,{l:"hero",kick:_("Biscuits, Ramadan quarter: demand above capacity","Biscuits, trimestre du Ramadan : demande au-delà de la capacité"),big:_("200 t","200 t"),sub:_("Agreed demand is 1,450 tonnes; two shifts make 1,250. The 200-tonne gap goes to the executive S&OP as costed scenarios, not as a problem for the plant to absorb alone.","La demande validée est de 1 450 tonnes ; deux équipes en produisent 1 250. L’écart de 200 tonnes va au S&OP exécutif sous forme de scénarios chiffrés, pas comme un problème que l’usine absorbe seule.")}]
]});
})();
