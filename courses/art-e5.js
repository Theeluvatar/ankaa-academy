/* Engraved illustrations (style B1) for course e5, Carbon Capture, Storage and Removal. Same style and placement mechanism
   as courses/art-i9.js. Case company: Ondra Engineering (cement plant and cluster). Inner labels: font size 10 or more,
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

/* An amine unit: absorber, stripper, solvent loop */
const amine=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="66" y="40" width="40" height="120" rx="6" ${P}/><rect x="186" y="50" width="40" height="110" rx="6" ${P}/></g>
<path d="M100 40 h6 v120 h-6 Z M220 50 h6 v110 h-6 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M106 146 H186"/><path d="M180 141 l6 5 l-6 5"/><path d="M186 64 H106"/><path d="M112 59 l-6 5 l6 5"/></g>
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 140 H66"/><path d="M60 134 l6 6 l-6 6"/><path d="M86 40 V20"/></g>
<path d="M206 50 V26 H272" fill="none" stroke="${G}" stroke-width="3"/><path d="M266 20 l7 6 l-7 6" fill="none" stroke="${G}" stroke-width="2"/>
<path d="M240 120 h20" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="86" y="178">${t.abs}</text><text x="206" y="178">${t.str}</text><text x="38" y="130">${t.fg}</text><text x="86" y="14">${t.clean}</text><text x="146" y="138">${t.rich}</text><text x="146" y="58">${t.lean}</text><text x="250" y="110" fill="${G}">${t.steam}</text></g>
<text x="240" y="44" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.co2}</text></svg>`;

/* Trapping: a caprock dome, and four mechanisms that grow more secure */
const trap=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 40 H286" ${sw}/>
<path d="M14 92 C80 92 110 66 150 66 C190 66 220 92 286 92 V112 C220 112 190 86 150 86 C110 86 80 112 14 112 Z" ${H}/>
<path d="M14 92 C80 92 110 66 150 66 C190 66 220 92 286 92 M14 112 C80 112 110 86 150 86 C190 86 220 112 286 112" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M104 104 C120 92 136 88 150 88 C164 88 180 92 196 104 C180 112 120 112 104 104 Z" fill="${G}" opacity=".9"/>
<path d="M150 40 V88" stroke="currentColor" stroke-width="2.4"/>
<g fill="${G}">${[[96,132],[120,140],[176,136],[204,130],[150,148]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
<g ${T} font-size="10"><text x="200" y="62">${t.cap}</text><text x="34" y="190">${t.m}</text></g>
<path d="M34 176 H268" stroke="${G}" stroke-width="1.4"/><path d="M262 171 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.4"/>
<g ${T} font-size="10" text-anchor="middle"><text x="64" y="166">${t.a}</text><text x="128" y="166">${t.b}</text><text x="192" y="166">${t.c}</text><text x="252" y="166">${t.d}</text></g></svg>`;

/* Capture is not removal */
const capvrem=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 150 H286" ${sw}/>
<path d="M150 20 V176" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><path d="M40 150 V108 h40 V150" ${P}/><path d="M70 108 V80 h10 V108"/></g>
<path d="M75 76 V46" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><path d="M66 46 l18 -14 M84 46 l-18 -14" stroke="${G}" stroke-width="2.4"/>
<path d="M75 154 V184" stroke="currentColor" stroke-width="2"/><path d="M69 178 l6 7 l6 -7" fill="none" stroke="currentColor" stroke-width="2"/>
<g ${sw}><rect x="196" y="110" width="56" height="40" ${P}/><path d="M204 118 h40 v14 h-40 Z"/></g>
<path d="M224 34 V104" stroke="${G}" stroke-width="2.4"/><path d="M218 96 l6 8 l6 -8" fill="none" stroke="${G}" stroke-width="2"/>
<path d="M224 154 V184" stroke="${G}" stroke-width="2"/><path d="M218 178 l6 7 l6 -7" fill="none" stroke="${G}" stroke-width="2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="75" y="22">${t.a1}</text><text x="224" y="26" fill="${G}">${t.b1}</text>${two(110,124,t.a2,t.a3)}<text x="262" y="74" fill="${G}">${t.b2}</text></g></svg>`;

/* Direct air capture: 0.04 % against 20–30 % */
const dac=t=>{const dots=(x0,n,seed)=>{let o="";for(let i=0;i<n;i++){const a=(i*137.5+seed)%360,r=8+((i*47)%46);o+=`<circle cx="${(x0+Math.cos(a*Math.PI/180)*r*.95).toFixed(1)}" cy="${(100+Math.sin(a*Math.PI/180)*r*.95).toFixed(1)}" r="3" fill="${G}"/>`;}return o;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><circle cx="78" cy="100" r="58" ${P}/><circle cx="222" cy="100" r="58" ${P}/></g>
<circle cx="70" cy="86" r="3" fill="${G}"/>
${dots(222,26,10)}
<g ${T} font-size="10" text-anchor="middle"><text x="78" y="178">${t.air}</text><text x="222" y="178">${t.flue}</text></g>
<g ${TC} font-size="17" text-anchor="middle"><text x="78" y="198">0${t.d}04 %</text><text x="222" y="198">20–30 %</text></g></svg>`;};

/* Depth: pressure and heat keep CO2 dense below about 800 m */
const depth=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 30 H286" ${sw}/>
<rect x="14" y="112" width="272" height="80" fill="${G}" opacity=".16"/>
<path d="M14 112 H286" stroke="${G}" stroke-width="1.6" stroke-dasharray="6 3"/>
<path d="M150 30 V196" stroke="currentColor" stroke-width="3"/>
<g ${sw}>${[[150,56,14],[150,84,10],[150,140,5],[150,170,5]].map(([x,y,r])=>`<circle cx="${x+34}" cy="${y}" r="${r}" ${P}/>`).join("")}</g>
<g ${T} font-size="10" text-anchor="end"><text x="140" y="60">${t.gas}</text><text x="140" y="108" fill="${G}">${t.lim}</text><text x="140" y="150">${t.dense}</text></g>
<g ${T} font-size="10">${two(204,132,t.p1,t.p2)}${two(204,168,t.t1,t.t2)}</g></svg>`;

/* Retention over 1,000 years */
const retain=t=>{const X=y=>40+y*.23,Y=r=>176-r*1.4;const L=[[.00001,t.a,1],[.0001,t.b,0],[.001,t.c,0]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 176 H276 M40 182 V30" ${sw}/>
${L.map(([k,l,g])=>{let d="";for(let y=0;y<=1000;y+=25)d+=(d?" L":"M")+X(y).toFixed(1)+" "+Y(100*Math.pow(1-k,y)).toFixed(1);const end=100*Math.pow(1-k,1000);return `<path d="${d}" fill="none" stroke="${g?G:"currentColor"}" stroke-width="${g?2.4:1.6}"${g?"":` stroke-dasharray="${k>.0005?"2 3":"6 3"}"`}/><text x="${X(1000)-4}" y="${Y(end)+(k>.0005?16:k>.00005?16:-8)}" text-anchor="end" ${T} font-size="10"${g?` fill="${G}"`:""}>${l}</text>`;}).join("")}
<g ${T} font-size="10" text-anchor="middle"><text x="${X(0)}" y="194">0</text><text x="${X(1000)}" y="194">${t.yr}</text></g>
<g ${T} font-size="10" text-anchor="end"><text x="36" y="${Y(100)+4}">100</text></g></svg>`;};

/* A removal portfolio for the cement plant's residual */
const port=t=>{const S=[[50,t.a,"€150",1],[30,t.b,"€250",0],[20,t.c,"€500",0]];let x=30,o="";S.forEach(([v,l,p,g])=>{const w=v*2.4;o+=`<rect x="${x}" y="76" width="${w}" height="44" ${g?`fill="${G}" stroke="${G}"`:P+' stroke="currentColor"'} stroke-width="1.3"/><text x="${x+w/2}" y="103" text-anchor="middle" ${g?PT:T} font-size="10">${v} %</text><text x="${x+w/2}" y="140" text-anchor="middle" ${T} font-size="10">${l}</text><text x="${x+w/2}" y="156" text-anchor="middle" ${T} font-size="10">${p} / t</text>`;x+=w;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<text x="150" y="60" text-anchor="middle" ${T} font-size="10">${t.cap}</text>
<path d="M30 180 H270" stroke="${G}" stroke-width="1.4"/><path d="M264 175 l6 5 l-6 5" fill="none" stroke="${G}" stroke-width="1.4"/>
<text x="150" y="196" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.dur}</text></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 e5amine:BI(amine,{alt:"An amine capture unit: flue gas enters the absorber, CO₂-rich solvent goes to the stripper, steam releases pure CO₂ in gold, lean solvent returns",abs:"absorber",str:"stripper",fg:"flue gas",clean:"cleaned gas",rich:"rich solvent",lean:"lean solvent",steam:"steam",co2:"pure CO₂"},{alt:"Une unité de captage aux amines : les fumées entrent dans l’absorbeur, le solvant chargé va au régénérateur, la vapeur libère du CO₂ pur en or, le solvant pauvre revient",abs:"absorbeur",str:"régénérateur",fg:"fumées",clean:"gaz épuré",rich:"solvant chargé",lean:"solvant pauvre",steam:"vapeur",co2:"CO₂ pur"}),
 e5trap:BI(trap,{alt:"A cross-section: a well injects CO₂ under a hatched caprock dome; a gold plume sits below it and droplets spread in the rock; an arrow shows four mechanisms growing more secure",cap:"caprock",m:"more secure over time",a:"structural",b:"residual",c:"solubility",d:"mineral"},{alt:"Une coupe : un puits injecte le CO₂ sous un dôme de roche couverture hachuré ; un panache doré se loge dessous et des gouttelettes se répartissent ; une flèche montre quatre mécanismes de plus en plus sûrs",cap:"roche couverture",m:"de plus en plus sûr",a:"structurel",b:"résiduel",c:"dissolution",d:"minéral"}),
 e5capvrem:BI(capvrem,{alt:"Left, a plant whose CO₂ is captured before reaching the air and stored: fewer emissions. Right, a unit taking CO₂ already in the air down into storage: removal",a1:"stops new CO₂",a2:"reduces,",a3:"never below 0",b1:"takes CO₂ from the air",b2:"removal"},{alt:"À gauche, une usine dont le CO₂ est capté avant d’atteindre l’air puis stocké : moins d’émissions. À droite, une unité qui prend du CO₂ déjà dans l’air pour le stocker : une absorption",a1:"bloque le CO₂ neuf",a2:"réduit, jamais",a3:"sous zéro",b1:"prend le CO₂ de l’air",b2:"absorption"}),
 e5dac:BI(dac,{alt:"Two circles of gas: air with a single gold CO₂ dot, 0.04 percent, and kiln flue gas crowded with gold dots, 20 to 30 percent",air:"ambient air",flue:"kiln flue gas",d:"."},{alt:"Deux cercles de gaz : l’air avec un seul point doré de CO₂, 0,04 %, et les fumées du four pleines de points dorés, 20 à 30 %",air:"air ambiant",flue:"fumées du four",d:","}),
 e5depth:BI(depth,{alt:"A well going down: CO₂ bubbles shrink with depth; below a gold line at about 800 m it stays dense, at about 10 MPa and 30 °C more per kilometre",gas:"gas near the surface",lim:"about 800 m",dense:"dense phase",p1:"+10 MPa",p2:"per km",t1:"+30 °C",t2:"per km"},{alt:"Un puits qui descend : les bulles de CO₂ rétrécissent avec la profondeur ; sous une ligne dorée vers 800 m, il reste dense, avec environ 10 MPa et 30 °C de plus par kilomètre",gas:"gaz près de la surface",lim:"environ 800 m",dense:"phase dense",p1:"+10 MPa",p2:"par km",t1:"+30 °C",t2:"par km"}),
 e5retain:BI(retain,{alt:"Share still stored over 1,000 years for three leak rates: 99.0 percent at 0.001 percent a year in gold, 90.5 percent at 0.01 percent, 36.8 percent at 0.1 percent",a:"0.001 %/yr: 99.0 %",b:"0.01 %/yr: 90.5 %",c:"0.1 %/yr: 36.8 %",yr:"1,000 years"},{alt:"Part encore stockée sur 1 000 ans pour trois taux de fuite : 99,0 % à 0,001 % par an en or, 90,5 % à 0,01 %, 36,8 % à 0,1 %",a:"0,001 %/an : 99,0 %",b:"0,01 %/an : 90,5 %",c:"0,1 %/an : 36,8 %",yr:"1 000 ans"}),
 e5port:BI(port,{alt:"The plant’s residual 60,000 t split into biochar 50 percent at about 150 euros a tonne in gold, BECCS 30 percent at 250, direct air capture 20 percent at 500; an arrow towards more durable removal",a:"biochar",b:"BECCS",c:"DAC",cap:"60,000 t a year after 90 % capture",dur:"durable share rises each year"},{alt:"Le résiduel de l’usine, 60 000 t, réparti en biochar 50 % à environ 150 € la tonne en or, BECCS 30 % à 250, captage direct dans l’air 20 % à 500 ; une flèche vers plus de durabilité",a:"biochar",b:"BECCS",c:"DAC",cap:"60 000 t par an après 90 % de captage",dur:"la part durable augmente chaque année"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{e5:[
 ["e5m1l1",0,2,{l:"art",art:"e5amine",h:_("Absorb, then boil it off","Absorber, puis libérer"),p:_("Cooled flue gas meets the solvent in the absorber and the CO₂ binds to it. In the stripper, steam heats the solvent to about 120 °C and pure CO₂ comes off, ready to be dried and compressed.","Les fumées refroidies rencontrent le solvant dans l’absorbeur et le CO₂ s’y lie. Dans le régénérateur, la vapeur chauffe le solvant vers 120 °C et libère du CO₂ pur, prêt à être séché et comprimé.")}],
 ["e5m1l2",0,2,{l:"art",art:"e5trap",h:_("Four locks, each stronger","Quatre verrous, chacun plus solide"),p:_("The caprock stops the buoyant CO₂ first. Then droplets stick in the pores, the CO₂ dissolves into the salty water, and over centuries it turns into carbonate rock.","La roche couverture arrête d’abord le CO₂ qui remonte. Puis des gouttelettes restent dans les pores, le CO₂ se dissout dans l’eau salée, et en quelques siècles il devient carbonate.")}],
 ["e5m2l1",0,1,{l:"art",art:"e5capvrem",h:_("Fewer emissions is not negative","Moins d’émissions n’est pas négatif"),p:_("Capture at a cement plant keeps new CO₂ out of the air: it reduces emissions, never below zero. Removal takes CO₂ already in the air or from biomass and stores it durably.","Le captage dans une cimenterie empêche du CO₂ neuf d’atteindre l’air : il réduit les émissions, jamais sous zéro. L’absorption prend du CO₂ déjà dans l’air ou issu de biomasse et le stocke durablement.")}],
 ["e5m2l2",0,1,{l:"art",art:"e5dac",h:_("A needle in a haystack of air","Une aiguille dans une botte d’air"),p:_("Air holds about 0.04 % CO₂; kiln flue gas holds 20–30 %. To catch the same tonne, a direct air capture plant moves far more gas, and pays for it in energy.","L’air contient environ 0,04 % de CO₂ ; les fumées d’un four, 20 à 30 %. Pour capter la même tonne, une unité de captage direct brasse bien plus de gaz, et le paie en énergie.")}],
 ["e5m4l1",0,2,{l:"art",art:"e5depth",h:_("Deep enough to stay dense","Assez profond pour rester dense"),p:_("Pressure rises about 10 MPa and temperature about 30 °C per kilometre. Below roughly 800 m CO₂ passes 31.1 °C and 7.38 MPa and stays in its dense phase, taking far less pore space.","La pression augmente d’environ 10 MPa et la température d’environ 30 °C par kilomètre. Sous 800 m environ, le CO₂ dépasse 31,1 °C et 7,38 MPa et reste en phase dense, dans bien moins de pores.")}],
 ["e5m4l2",0,1,{l:"art",art:"e5retain",h:_("Small leaks, long times","Petites fuites, temps longs"),p:_("Retention = (1 − annual leak)^years. Over 1,000 years, 0.001 % a year keeps 99.0 %, 0.01 % keeps 90.5 %, and 0.1 % keeps only 36.8 %.","Rétention = (1 − fuite annuelle)^années. Sur 1 000 ans, 0,001 % par an garde 99,0 %, 0,01 % garde 90,5 %, et 0,1 % ne garde que 36,8 %.")}],
 ["e5m6l2",0,1,{l:"art",art:"e5port",h:_("A mix that shifts over time","Un mélange qui évolue"),p:_("After 90 % capture the cement plant still emits 60,000 t a year. Today’s mix: half biochar at about €150 a tonne, 30 % BECCS at about €250, 20 % direct air capture at about €500, with the durable share rising.","Après 90 % de captage, la cimenterie émet encore 60 000 t par an. Le mélange actuel : moitié biochar à environ 150 € la tonne, 30 % BECCS à environ 250 €, 20 % de captage direct à environ 500 €, avec une part durable en hausse.")}]
]});
})();
