/* Engraved illustrations (style B1) for course lg, Lean Six Sigma Green Belt. Same style and placement mechanism as
   courses/art-i9.js. Case companies: Alvara Coffee, then Meridian Lab. Inner labels: font size 10 or more, short words,
   inside the frame. */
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
const bell=(cx,s,base,h)=>{let d=`M${cx-3.2*s} ${base}`;for(let x=-3.2;x<=3.2;x+=.2)d+=` L${(cx+x*s).toFixed(1)} ${(base-h*Math.exp(-x*x/2)).toFixed(1)}`;return d;};

/* Overfilling: the whole curve sits 6 g above the declared weight */
const overfill=t=>{const X=g=>30+(g-488)*10;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="${bell(X(506),25,150,90)} Z" ${P}/><path d="${bell(X(506),25,150,90)}" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M20 150 H284" ${sw}/>
<path d="M${X(500)} 40 V150" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3"/><path d="M${X(506)} 56 V150" stroke="${G}" stroke-width="1.6"/>
<path d="M${X(500)} 166 v6 H${X(506)} v-6" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(500)-6}" y="46" text-anchor="end">${t.dec}</text><text x="${X(506)+6}" y="50" fill="${G}" text-anchor="start">${t.avg}</text><text x="${(X(500)+X(506))/2}" y="190" fill="${G}">${t.give}</text></g></svg>`;};

/* Cpk: the distance to the nearest limit decides */
const cpk=t=>{const X=g=>30+(g-490)*9.6;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="${bell(X(506),24,140,80)} Z" ${P}/><path d="${bell(X(506),24,140,80)}" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M18 140 H284" ${sw}/>
<path d="M${X(495)} 30 V150 M${X(515)} 30 V150" stroke="currentColor" stroke-width="1.8"/>
<path d="M${X(506)} 60 V140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M${X(506)+3} 164 H${X(515)-3}" stroke="${G}" stroke-width="2"/><path d="M${X(515)-9} 159 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.8"/>
<path d="M${X(506)-3} 164 H${X(495)+3}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(495)}" y="22">${t.l} 495</text><text x="${X(515)}" y="22">${t.u} 515</text><text x="${X(506)}" y="54">506</text>
<text x="${(X(506)+X(515))/2}" y="182" fill="${G}">9 g</text><text x="${(X(495)+X(506))/2}" y="182">11 g</text></g></svg>`;};

/* Regression: density explains most of the fill */
const reg=t=>{const pts=[[52,150],[64,136],[72,144],[84,128],[96,132],[104,116],[118,120],[126,104],[138,110],[150,96],[162,100],[170,84],[184,90],[196,74],[208,80],[222,64],[234,70],[246,56]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M36 168 H276 M36 168 V28" ${sw}/>
<path d="M46 154 L256 52" stroke="${G}" stroke-width="2"/>
${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" ${P} stroke="currentColor" stroke-width="1.2"/>`).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="156" y="188">${t.x}</text></g>
<g ${T} font-size="10" text-anchor="middle" transform="rotate(-90 22 98)"><text x="22" y="98">${t.y}</text></g>
<text x="196" y="150" text-anchor="middle" ${TC} font-size="17">R² = ${t.r}</text></svg>`;};

/* A 2 × 2 experiment: four runs, two effects */
const doe=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="86" y="44" width="128" height="100" ${P}/></g>
<path d="M208 44 h6 v100 h-6 Z" ${H}/>
${[[86,144],[214,144],[86,44],[214,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${x>150?G:"currentColor"}"/>`).join("")}
<g ${TC} font-size="17" text-anchor="middle"><text x="62" y="150">498</text><text x="240" y="150">504</text><text x="62" y="50">500</text><text x="240" y="50">506</text></g>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="164">${t.a}</text><text x="150" y="190" fill="${G}">${t.eff}</text></g>
<g ${T} font-size="10" text-anchor="middle" transform="rotate(-90 70 94)"><text x="70" y="98">${t.b}</text></g></svg>`;

/* FMEA: three ratings multiplied */
const fmea=t=>{const dial=(cx,v,l)=>{const a=Math.PI*(1-v/10),x=cx+24*Math.cos(a),y=96-24*Math.sin(a);return `<g ${sw}><path d="M${cx-30} 96 A30 30 0 0 1 ${cx+30} 96 Z" ${P}/></g><path d="M${cx} 96 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="96" r="3" fill="${G}"/><text x="${cx}" y="124" text-anchor="middle" ${TC} font-size="20">${v}</text><text x="${cx}" y="146" text-anchor="middle" ${T} font-size="10">${l}</text>`;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${dial(54,8,t.s)}${dial(150,5,t.o)}${dial(246,6,t.d)}
<g ${T} font-size="16" text-anchor="middle"><text x="102" y="100">×</text><text x="198" y="100">×</text></g>
<text x="150" y="184" text-anchor="middle" ${TC} font-size="20">${t.rpn} = 240</text></svg>`;};

/* X-bar and R: read the ranges first */
const xbar=t=>{const pts=(y0,amp,seed)=>Array.from({length:12},(_,i)=>`${50+i*18} ${(y0+amp*Math.sin(i*seed+1)*Math.cos(i*.7)).toFixed(1)}`).join(" ");
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="40" y="110" width="216" height="70" fill="${G}" opacity=".1"/>
<path d="M40 30 H256 M40 82 H256 M40 116 H256 M40 166 H256" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5 3"/>
<path d="M40 56 H256 M40 146 H256" stroke="currentColor" stroke-width=".8"/>
<polyline points="${pts(56,16,1.3)}" fill="none" stroke="currentColor" stroke-width="1.4"/>
<polyline points="${pts(146,13,2.1)}" fill="none" stroke="${G}" stroke-width="1.6"/>
<g ${T} font-size="10"><text x="262" y="60">X̄</text><text x="262" y="150" fill="${G}">R</text></g>
<text x="148" y="198" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.first}</text></svg>`;};

/* Meridian Lab: where the minutes go */
const minutes=t=>{const S=[[18,1],[8,0],[12,0],[9,2],[4,0]];let x=30,o="";S.forEach(([m,k])=>{const w=m*4.6;o+=`<rect x="${x}" y="86" width="${w}" height="30" ${k==1?`fill="${G}"`:P} stroke="${k==1?G:"currentColor"}" stroke-width="1.3"/>`+(k==2?`<path d="M${x} 86 h${w} v30 h-${w} Z" ${H}/>`:"");x+=w;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<path d="M30 70 v-6 H${30+18*4.6} v6" fill="none" stroke="${G}" stroke-width="1.2"/>
<path d="M${30+38*4.6} 132 v6 H${30+47*4.6} v-6" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="30" y="54" fill="${G}" text-anchor="start">${t.wait}</text><text x="${30+42.5*4.6}" y="156">${t.an}</text><text x="150" y="186">${t.cap}</text></g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 lgoverfill:BI(overfill,{alt:"The distribution of bag weights centred on 506 g, to the right of the declared 500 g; the 6 g gap is bracketed in gold as giveaway",dec:"declared 500 g",avg:"average 506 g",give:"6 g given away per bag"},{alt:"La distribution des poids de sachets centrée sur 506 g, à droite des 500 g déclarés ; l’écart de 6 g est marqué en or : de la matière offerte",dec:"déclaré 500 g",avg:"moyenne 506 g",give:"6 g offerts par sachet"}),
 lgcpk:BI(cpk,{alt:"A process centred at 506 g between limits of 495 and 515 g: 11 g to the lower limit, 9 g in gold to the upper, the nearest, which sets Cpk",l:"LSL",u:"USL"},{alt:"Un processus centré à 506 g entre des limites de 495 et 515 g : 11 g jusqu’à la limite basse, 9 g en or jusqu’à la haute, la plus proche, qui fixe le Cpk",l:"LIS",u:"LSS"}),
 lgreg:BI(reg,{alt:"A scatter of 40 hourly samples rising with bean density, with a gold regression line; R squared is 0.72",x:"bean density (g/L)",y:"fill weight (g)",r:"0.72"},{alt:"Un nuage de points qui monte avec la densité du grain, avec une droite de régression dorée ; R² vaut 0,72",x:"densité du grain (g/L)",y:"poids de remplissage (g)",r:"0,72"}),
 lgdoe:BI(doe,{alt:"A square of four runs: 498 and 500 g at low speed, 504 and 506 g at high speed in gold; speed adds 6 g, pressure 2 g",a:"line speed (A): low → high",b:"pressure (B)",eff:"effect of A: 6 g · of B: 2 g"},{alt:"Un carré de quatre essais : 498 et 500 g à vitesse basse, 504 et 506 g à vitesse haute, en or ; la vitesse ajoute 6 g, la pression 2 g",a:"vitesse (A) : basse → haute",b:"pression (B)",eff:"effet de A : 6 g · de B : 2 g"}),
 lgfmea:BI(fmea,{alt:"Three dials: severity 8, occurrence 5, detection 6; multiplied, they give a risk priority number of 240",s:"severity",o:"occurrence",d:"detection",rpn:"RPN"},{alt:"Trois cadrans : gravité 8, occurrence 5, détection 6 ; multipliés, ils donnent un indice de priorité de risque de 240",s:"gravité",o:"occurrence",d:"détection",rpn:"IPR"}),
 lgxbar:BI(xbar,{alt:"Two control charts stacked: averages on top, ranges below in gold, shaded to show they are read first",first:"read the R chart first"},{alt:"Deux cartes de contrôle superposées : les moyennes en haut, les étendues en bas en or, ombrées pour montrer qu’on les lit d’abord",first:"lire la carte R d’abord"}),
 lgminutes:BI(minutes,{alt:"One urgent test as a bar of its stages: a long gold block of 18 minutes waiting on the ward, then transport, reception, a hatched 9-minute analyser run, and validation",wait:"waiting on the ward: 18 min",an:"analyser: 9 min",cap:"median minutes by stage"},{alt:"Un test urgent en barre de ses étapes : un long bloc doré de 18 minutes d’attente dans le service, puis transport, réception, 9 minutes d’analyse hachurées, et validation",wait:"attente dans le service : 18 min",an:"analyse : 9 min",cap:"minutes médianes par étape"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{lg:[
 ["lgm1l1",0,1,{l:"art",art:"lgoverfill",h:_("Safe, and expensive","Sûr, et coûteux"),p:_("Line 3 fills 500 g bags at 506 g on average to keep underweight bags rare. On about 1.4 million bags a year, at €12 a kilo of roasted coffee, those grams add up.","La ligne 3 remplit les sachets de 500 g à 506 g en moyenne pour que les sachets trop légers restent rares. Sur environ 1,4 million de sachets par an, à 12 € le kilo de café torréfié, ces grammes s’additionnent.")}],
 ["lgm2l2",0,1,{l:"art",art:"lgcpk",h:_("The nearest limit decides","La limite la plus proche décide"),p:_("The specification runs from 495 to 515 g. Centred at 506 g, the process is 9 g from the upper limit and 11 g from the lower. Cpk uses the 9 g, and so penalises a process that is off centre.","La spécification va de 495 à 515 g. Centré à 506 g, le processus est à 9 g de la limite haute et 11 g de la basse. Le Cpk retient les 9 g : il pénalise un processus décentré.")}],
 ["lgm3l3",0,2,{l:"art",art:"lgreg",h:_("Denser beans, heavier bags","Grains plus denses, sachets plus lourds"),p:_("The filler doses by volume, so denser blends weigh more. Across 40 hourly samples, density explains 72 % of the variation in average fill.","La doseuse dose en volume : les mélanges plus denses pèsent plus. Sur 40 échantillons horaires, la densité explique 72 % de la variation du remplissage moyen.")}],
 ["lgm4l1",0,2,{l:"art",art:"lgdoe",h:_("Four runs, two answers","Quatre essais, deux réponses"),p:_("Raising line speed moves the average weight by 6 g; raising auger pressure by 2 g. Four planned runs show both effects, and whether they interact.","Monter la vitesse de ligne déplace le poids moyen de 6 g ; monter la pression de la vis, de 2 g. Quatre essais planifiés montrent les deux effets, et s’ils interagissent.")}],
 ["lgm4l2",0,1,{l:"art",art:"lgfmea",h:_("Three ratings, one priority","Trois notes, une priorité"),p:_("Underweight bags reaching customers: severity 8. No blend-change step in the checklist: occurrence 5. A checkweigher that rejects only below 485 g: detection 6. RPN 240.","Des sachets trop légers chez les clients : gravité 8. Aucune étape au changement de mélange : occurrence 5. Une trieuse pondérale qui ne rejette que sous 485 g : détection 6. IPR 240.")}],
 ["lgm5l1",0,2,{l:"art",art:"lgxbar",h:_("Spread before average","La dispersion avant la moyenne"),p:_("The limits of the averages chart are built from the average range. If the ranges are out of control, those limits cannot be trusted: read the R chart first.","Les limites de la carte des moyennes sont calculées à partir de l’étendue moyenne. Si les étendues sont hors contrôle, ces limites ne valent rien : lisez d’abord la carte R.")}],
 ["lgm6l2",0,1,{l:"art",art:"lgminutes",h:_("The longest step is waiting","L’étape la plus longue, c’est l’attente"),p:_("Only the analyser run truly adds value. The largest block is the sample waiting on the ward for transport, a median of 18 minutes.","Seule l’analyse apporte vraiment de la valeur. Le plus gros bloc est l’attente du prélèvement dans le service avant transport, 18 minutes en médiane.")}],
]});
})();
