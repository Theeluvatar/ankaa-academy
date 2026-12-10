/* Engraved illustrations (style B1) for the circular economy course. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});

/* A line and a loop */
const loop=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M24 62 H236" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<path d="M228 56 l12 6 l-12 6" fill="currentColor"/>
<g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M40 74 v10 M96 74 v10 M152 74 v10 M208 74 v10"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="40">${t.linear}</text></g>
<path d="M150 108 a46 46 0 1 1 -0.1 0" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"/>
<path d="M150 152 l-14 -4 l6 -12" fill="${G}"/>
<g ${sw}><rect x="122" y="130" width="56" height="30" rx="3" ${H}/></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="200">${t.circular}</text></g></svg>`;

/* The waste hierarchy */
const hierarchy=t=>{const rows=[["1",118],["2",96],["3",74],["4",52],["5",30]];let d="",y=36;rows.forEach(([n,w],i)=>{d+=`<rect x="${150-w/2}" y="${y}" width="${w}" height="24" ${i%2?H:""} stroke="currentColor" stroke-width="1.2"/><text x="150" y="${y+16}" text-anchor="middle" ${TC} font-size="11">${n}</text>`;y+=27;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${d}
<g ${T} font-size="8" fill="${G}" text-anchor="middle"><text x="150" y="204">${t.top}</text></g></svg>`;};

/* Take-back: the box that comes home */
const takeback=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><path d="M96 96 H204 V166 H96 Z"/><path d="M96 96 L120 78 H228 L204 96"/><path d="M204 96 L228 78 V148 L204 166"/></g>
<g fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"><path d="M150 60 C186 44 216 60 216 84"/><path d="M208 80 l8 8 l10 -6"/></g>
<g fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="5 4"><path d="M216 148 C216 176 168 180 150 180"/><path d="M156 174 l-8 6 l8 6"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="150" y="130">${t.box}</text><text x="150" y="200">${t.back}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 celoop:BI(loop,{alt:"A straight line and a closed loop",linear:"linear: take, make, discard",circular:"circular: the material comes back"},{alt:"Une ligne droite et une boucle fermée",linear:"linéaire : prendre, fabriquer, jeter",circular:"circulaire : la matière revient"}),
 cehierarchy:BI(hierarchy,{alt:"A five-step pyramid",top:"prevention first, disposal last"},{alt:"Une pyramide à cinq étages",top:"prévenir d’abord, éliminer en dernier"}),
 cetake:BI(takeback,{alt:"A box with a return path",box:"product",back:"take-back"},{alt:"Une boîte avec un chemin de retour",box:"produit",back:"reprise"}),
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ce:[
 ["ce11",1,0,{l:"art",art:"celoop",h:_("A line and a loop","Une ligne et une boucle"),p:_("Linear takes, makes and discards. Circular keeps the material in use: repair, reuse, remanufacture, recycle, and only then discard.","Le linéaire prend, fabrique et jette. Le circulaire garde la matière en usage : réparer, réutiliser, refabriquer, recycler, et seulement ensuite éliminer.")}],
 ["ce51",0,0,{l:"art",art:"cetake",h:_("The box comes home","La boîte revient"),p:_("Extended producer responsibility makes the producer pay for the end of life of what it puts on the market. The packaging is not sold, it is lent to the customer.","La responsabilité élargie du producteur fait payer au producteur la fin de vie de ce qu’il met sur le marché. L’emballage n’est pas vendu, il est prêté au client.")}],
 ["ce44",0,0,{l:"art",art:"cehierarchy",h:_("Prevent first, dispose last","Prévenir d’abord, éliminer en dernier"),p:_("A diagnostic that starts at recycling has already lost the cheapest tonnes. Look at the top of the hierarchy first: what could not have been produced at all.","Un diagnostic qui commence au recyclage a déjà perdu les tonnes les moins chères. Regardez d’abord le haut de la hiérarchie : ce qui aurait pu ne pas être produit.")}]
]});
})();
