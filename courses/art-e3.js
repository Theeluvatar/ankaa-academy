/* Engraved illustrations (style B1) for course e3, Storage, Grids and Hydrogen. Same style and placement mechanism as
   courses/art-i9.js. Case company: Ondra Engineering (island utility). Inner labels: font size 10 or more, short words,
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

/* After a trip: frequency falls, then is caught and restored */
const freq=t=>{const X=s=>40+s*230;let d="M40 70";const f=x=>{if(x<.16)return 70+x/.16*60;if(x<.45)return 130-(x-.16)/.29*28;if(x<.8)return 102-(x-.45)/.35*32;return 70;};for(let x=0;x<=1;x+=.01)d+=` L${X(x).toFixed(1)} ${f(x).toFixed(1)}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="${X(0)}" y="40" width="${X(.16)-X(0)}" height="110" fill="${G}" opacity=".16"/>
<path d="M30 70 H280" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<path d="M40 150 H280 M40 156 V30" ${sw}/>
<path d="${d}" fill="none" stroke="${G}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M${X(.16)} 146 V154 M${X(.45)} 146 V154 M${X(.8)} 146 V154" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10"><text x="276" y="64" text-anchor="end">50 Hz</text></g>
<g ${T} font-size="10" text-anchor="middle">${two((X(0)+X(.16))/2,170,t.a1,t.a2)}${two((X(.16)+X(.45))/2,170,t.b1,t.b2)}${two((X(.45)+X(.8))/2,170,t.c1,t.c2)}</g></svg>`;};

/* The duck curve: net load through a sunny day */
const duck=t=>{const V=[[6,210],[10,120],[13,70],[17,170],[19,290]],X=h=>30+(h-5)*16,Y=v=>178-v*.5;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 178 H284 M30 184 V24" ${sw}/>
<path d="M${V.map(([h,v])=>`${X(h)} ${Y(v)}`).join(" L")}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M${X(17)} ${Y(170)} L${X(19)} ${Y(290)}" stroke="${G}" stroke-width="3.4"/>
${V.map(([h,v])=>`<circle cx="${X(h)}" cy="${Y(v)}" r="3.6" fill="currentColor"/><text x="${X(h)}" y="196" text-anchor="middle" ${T} font-size="10">${t.h[h]}</text>`).join("")}
<g ${T} font-size="10"><text x="${X(13)}" y="${Y(70)+16}" text-anchor="middle">70 MW</text><text x="${X(19)}" y="${Y(290)-10}" text-anchor="middle">290 MW</text><text x="${X(17)-6}" y="${Y(290)+4}" text-anchor="end" fill="${G}">${t.ramp}</text></g></svg>`;};

/* Higher voltage, smaller current, quarter of the losses */
const volts=t=>{const line=(y,w,lab,loss,gold)=>`<g ${sw}><rect x="24" y="${y-16}" width="34" height="32" ${P}/><rect x="242" y="${y-16}" width="34" height="32" ${P}/></g>
<path d="M58 ${y} H242" stroke="${gold?G:"currentColor"}" stroke-width="${w}"/>
<text x="150" y="${y-14}" text-anchor="middle" ${T} font-size="10">${lab}</text><text x="150" y="${y+26}" text-anchor="middle" ${T} font-size="10"${gold?` fill="${G}"`:""}>${loss}</text>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${line(62,9,t.a,t.la,0)}${line(146,3,t.b,t.lb,1)}</svg>`;};

/* Pumped hydro: water lifted 300 m */
const pumped=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 60 H110 L130 70" ${sw}/><path d="M18 64 h88 l8 4 v10 h-96 Z" fill="${G}" opacity=".85"/>
<path d="M160 168 L286 168" ${sw}/><path d="M176 172 h106 v12 h-106 Z" fill="${G}" opacity=".4"/>
<path d="M118 76 L200 160" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
<g ${sw}><rect x="194" y="146" width="34" height="22" ${P}/></g>
<path d="M40 82 V168" stroke="currentColor" stroke-width="1.2"/><path d="M36 88 l4 -6 l4 6 M36 162 l4 6 l4 -6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M30 168 H160" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="3 3"/>
<g ${T} font-size="10"><text x="48" y="124">300 m</text><text x="62" y="48" text-anchor="middle">${t.vol}</text></g>
<g ${TC} font-size="16" text-anchor="end"><text x="282" y="92">${t.st}</text><text x="282" y="124">${t.back}</text></g>
<g ${T} font-size="10" text-anchor="end"><text x="282" y="104">${t.stl}</text><text x="282" y="136">${t.backl}</text></g></svg>`;

/* Power to hydrogen to power: the chain narrows */
const chain=t=>{const S=[[100,t.a],[64,t.b],[60,t.c],[33,t.d]];const X=i=>24+i*60;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${X(0)} ${100-50} ${S.map(([v],i)=>`L${X(i)+44} ${100-v/2}`).join(" ")} L${X(3)+44} ${100+33/2} ${S.slice().reverse().map(([v],i)=>`L${X(3-i)+44} ${100+v/2}`).join(" ")} L${X(0)} 150 Z" fill="${G}" opacity=".85"/>
<g ${sw}>${[1,2,3].map(i=>`<path d="M${X(i)} 40 V160"/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="middle">${S.map(([,l],i)=>`<text x="${X(i)+22}" y="${i%2?190:177}">${l}</text>`).join("")}</g>
<g ${PT} font-size="10" text-anchor="middle"><text x="${X(0)+26}" y="104">${t.in}</text></g>
<text x="${X(3)+46}" y="70" text-anchor="middle" ${TC} font-size="17">${t.out}</text></svg>`;};

/* Arbitrage with losses */
const arb=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="112" y="70" width="76" height="70" rx="4" ${P}/><rect x="140" y="62" width="20" height="8" ${P}/></g>
<rect x="120" y="102" width="60" height="30" fill="${G}" opacity=".85"/>
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 105 H106"/><path d="M99 99 l7 6 l-7 6"/><path d="M194 105 H270"/><path d="M263 99 l7 6 l-7 6"/></g>
<path d="M150 140 V170" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
<g ${T} font-size="10" text-anchor="middle">${two(68,86,t.b1,t.b2)}${two(232,86,t.s1,t.s2)}<text x="150" y="186">${t.loss}</text></g>
<g ${TC} font-size="17" text-anchor="middle"><text x="68" y="134">€30</text><text x="232" y="134">€120</text></g></svg>`;

/* Installed is not firm: capacity at the 7 p.m. peak */
const firm=t=>{const R=[[240,240,t.a],[100,100,t.b],[80,12,t.c],[200,0,t.d]];const X=i=>36+i*62;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${R.map(([inst,f,l],i)=>`<g ${sw}><rect x="${X(i)}" y="${160-inst*.5}" width="40" height="${inst*.5}" fill="none" stroke-dasharray="4 3"/></g>${f?`<rect x="${X(i)}" y="${160-f*.5}" width="40" height="${f*.5}" fill="${G}" stroke="${G}"/>`:""}<text x="${X(i)+20}" y="178" text-anchor="middle" ${T} font-size="10">${l}</text><text x="${X(i)+20}" y="${160-Math.max(inst,f)*.5-6}" text-anchor="middle" ${T} font-size="10">${f} / ${inst}</text>`).join("")}
<path d="M24 160 H284" ${sw}/>
<text x="150" y="198" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.cap}</text></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 e3freq:BI(freq,{alt:"Frequency after a 30 MW engine trips: it falls fast in the first seconds, inertia slows the fall, primary response stops it, secondary reserves bring it back to 50 Hz",a1:"inertia",a2:"0–2 s",b1:"primary",b2:"2–30 s",c1:"secondary",c2:"minutes"},{alt:"La fréquence après le déclenchement d’un moteur de 30 MW : elle chute vite les premières secondes, l’inertie freine la chute, le réglage primaire l’arrête, les réserves secondaires la ramènent à 50 Hz",a1:"inertie",a2:"0–2 s",b1:"primaire",b2:"2–30 s",c1:"secondaire",c2:"minutes"}),
 e3duck:BI(duck,{alt:"Net load on a sunny day: 210 MW at 6 a.m., down to 70 MW at 1 p.m., then a steep gold ramp from 170 MW at 5 p.m. to 290 MW at 7 p.m.",h:{6:"6 a.m.",10:"10 a.m.",13:"1 p.m.",17:"5 p.m.",19:"7 p.m."},ramp:"evening ramp"},{alt:"La charge nette un jour ensoleillé : 210 MW à 6 h, 70 MW à 13 h, puis une rampe dorée de 170 MW à 17 h jusqu’à 290 MW à 19 h",h:{6:"6 h",10:"10 h",13:"13 h",17:"17 h",19:"19 h"},ramp:"rampe du soir"}),
 e3volts:BI(volts,{alt:"Two lines carrying the same power: at voltage V a thick current and losses I²R; at 2V half the current and a quarter of the losses",a:"voltage V: current I",la:"losses I²R",b:"voltage 2V: current I/2",lb:"losses ÷ 4"},{alt:"Deux lignes qui transportent la même puissance : à la tension V, un fort courant et des pertes I²R ; à 2V, la moitié du courant et le quart des pertes",a:"tension V : courant I",la:"pertes I²R",b:"tension 2V : courant I/2",lb:"pertes ÷ 4"}),
 e3pumped:BI(pumped,{alt:"An upper reservoir of one million cubic metres, 300 m above the turbine; it stores about 817 MWh and returns about 736 MWh",vol:"1 million m³",st:"817 MWh",stl:"stored",back:"736 MWh",backl:"back at 90 %"},{alt:"Un réservoir haut d’un million de mètres cubes, 300 m au-dessus de la turbine ; il stocke environ 817 MWh et en rend environ 736",vol:"1 million de m³",st:"817 MWh",stl:"stockés",back:"736 MWh",backl:"rendus à 90 %"}),
 e3chain:BI(chain,{alt:"A gold band narrowing through electrolysis, compression and a fuel cell: of the electricity put in, only 30 to 40 percent comes back",a:"electricity",b:"electrolysis",c:"storage",d:"fuel cell",in:"100",out:"30–40 %"},{alt:"Une bande dorée qui se rétrécit à travers l’électrolyse, la compression et la pile à combustible : de l’électricité injectée, il ne revient que 30 à 40 %",a:"électricité",b:"électrolyse",c:"stockage",d:"pile",in:"100",out:"30–40 %"}),
 e3arb:BI(arb,{alt:"A battery charged with 113.6 MWh at 30 euros at midday and discharging 100 MWh at 120 euros in the evening, after 12 percent losses",b1:"buy 113.6 MWh",b2:"at midday",s1:"sell 100 MWh",s2:"in the evening",loss:"12 % lost in the round trip"},{alt:"Une batterie chargée de 113,6 MWh à 30 euros à midi, qui restitue 100 MWh à 120 euros le soir, après 12 % de pertes",b1:"achat 113,6 MWh",b2:"à midi",s1:"vente 100 MWh",s2:"le soir",loss:"12 % perdus aller-retour"}),
 e3firm:BI(firm,{alt:"Four resources at the 7 p.m. peak, installed capacity dashed and firm capacity in gold: engines 240 of 240 MW, battery 100 of 100, wind 12 of 80, solar 0 of 200",a:"engines",b:"battery",c:"wind",d:"solar",cap:"firm MW / installed MW at 7 p.m."},{alt:"Quatre ressources à la pointe de 19 h, capacité installée en pointillés et capacité garantie en or : moteurs 240 sur 240 MW, batterie 100 sur 100, éolien 12 sur 80, solaire 0 sur 200",a:"moteurs",b:"batterie",c:"éolien",d:"solaire",cap:"MW garantis / MW installés à 19 h"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{e3:[
 ["e3m1l1",0,2,{l:"art",art:"e3freq",h:_("Seconds, then minutes","Des secondes, puis des minutes"),p:_("When a 30 MW engine trips, spinning machines slow the fall for the first two seconds, governors and batteries stop it within thirty, and secondary reserves bring the grid back to 50 Hz.","Quand un moteur de 30 MW déclenche, les machines tournantes freinent la chute les deux premières secondes, régulateurs et batteries l’arrêtent en trente, et les réserves secondaires ramènent le réseau à 50 Hz.")}],
 ["e3m1l1",0,3,{l:"art",art:"e3duck",h:_("A dip at noon, a cliff at dusk","Un creux à midi, une falaise au soir"),p:_("Solar pulls net load down to 70 MW at 1 p.m. Then the sun sets as people come home: 170 MW at 5 p.m., 290 MW at 7 p.m. That ramp is what the island must cover.","Le solaire fait descendre la charge nette à 70 MW à 13 h. Puis le soleil se couche quand les gens rentrent : 170 MW à 17 h, 290 MW à 19 h. C’est cette rampe que l’île doit couvrir.")}],
 ["e3m1l2",0,1,{l:"art",art:"e3volts",h:_("Double the voltage, quarter the loss","Doubler la tension, diviser les pertes par quatre"),p:_("For the same power, doubling the voltage halves the current, and losses go with the square of the current. That is why bulk power travels at hundreds of kilovolts.","À puissance égale, doubler la tension divise le courant par deux, et les pertes suivent le carré du courant. C’est pourquoi le transport se fait à des centaines de kilovolts.")}],
 ["e3m2l2",0,1,{l:"art",art:"e3pumped",h:_("A lake as a battery","Un lac comme batterie"),p:_("A million cubic metres lifted 300 m holds about 817 MWh. With 90 % turbine efficiency, about 736 MWh comes back as electricity.","Un million de mètres cubes remonté de 300 m contient environ 817 MWh. Avec une turbine à 90 % de rendement, environ 736 MWh reviennent en électricité.")}],
 ["e3m3l1",0,2,{l:"art",art:"e3chain",h:_("Most of the energy stays behind","L’essentiel de l’énergie reste en route"),p:_("About 50–55 kWh go in per kilogram of hydrogen, which holds 33.3 kWh; compression loses more; a fuel cell or turbine returns 50–60 %. Power to power, 30–40 % comes back.","Il faut 50 à 55 kWh par kilo d’hydrogène, qui en contient 33,3 ; la compression en perd encore ; une pile ou une turbine rend 50 à 60 %. D’électricité à électricité, 30 à 40 % reviennent.")}],
 ["e3m4l2",0,1,{l:"art",art:"e3arb",h:_("Buy cheap, sell dear, lose some","Acheter bas, vendre haut, perdre un peu"),p:_("To sell 100 MWh in the evening at €120, the battery buys 113.6 MWh at midday at €30: an 88 % round trip loses 12 % on the way.","Pour vendre 100 MWh le soir à 120 €, la batterie achète 113,6 MWh à midi à 30 € : un rendement aller-retour de 88 % en perd 12 % en route.")}],
 ["e3m5l1",0,1,{l:"art",art:"e3firm",h:_("What counts at 7 p.m.","Ce qui compte à 19 h"),p:_("Engines count in full and the battery for its 100 MW. Wind counts for 12 of its 80 MW at a 15 % credit, and 200 MW of solar count for nothing after sunset.","Les moteurs comptent en entier et la batterie pour ses 100 MW. L’éolien compte pour 12 de ses 80 MW avec un crédit de 15 %, et 200 MW de solaire ne comptent pour rien après le coucher du soleil.")}]
]});
})();
