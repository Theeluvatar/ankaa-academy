/* Engraved illustrations (style B1) for course e2, Renewable Power. Same style and placement mechanism as
   courses/art-i9.js. Case company: Ondra Engineering. Inner labels: font size 10 or more, short words, inside the frame. */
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
const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/><g stroke="${G}" stroke-width="1.4">${[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<path d="M${(x+c*(r+3)).toFixed(1)} ${(y+s*(r+3)).toFixed(1)} L${(x+c*(r+7)).toFixed(1)} ${(y+s*(r+7)).toFixed(1)}"/>`}).join("")}</g>`;

/* Noon sun at 31° N: high in June, low in December */
const sunpath=t=>{const O=[200,160],at=(a,r)=>[O[0]-r*Math.cos(a*Math.PI/180),O[1]-r*Math.sin(a*Math.PI/180)];const J=at(82.45,112),D=at(35.55,112);
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M${J[0].toFixed(1)} ${J[1].toFixed(1)} L200 160 M${D[0].toFixed(1)} ${D[1].toFixed(1)} L200 160" fill="none" stroke="${G}" stroke-width="1.3"/>
<path d="M14 160 H286" ${sw}/>
<g ${sw}><path d="M192 160 v-10 l8 -6 l8 6 v10" ${P}/></g>
${sun(J[0],J[1],8)}${sun(D[0],D[1],8)}
<g ${T} font-size="10"><text x="${J[0]+16}" y="${J[1]+2}">${t.jun}</text><text x="${J[0]+16}" y="${J[1]+15}" fill="${G}">${t.jv}</text>
<text x="${D[0]}" y="${D[1]-34}" text-anchor="middle">${t.dec}</text><text x="${D[0]}" y="${D[1]-20}" text-anchor="middle" fill="${G}">${t.dv}</text></g>
<text x="200" y="182" text-anchor="middle" ${T} font-size="10">${t.site}</text></svg>`;};

/* GHI = direct beam on the ground plus diffuse light from the sky */
const ghi=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 160 A120 120 0 0 1 270 160" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M14 160 H286" ${sw}/><rect x="130" y="156" width="40" height="5" fill="currentColor"/>
${sun(84,58,11)}
<path d="M92 68 L148 154" stroke="${G}" stroke-width="3.5"/>
<path d="M150 154 V64" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M150 112 A42 42 0 0 0 127 119" fill="none" stroke="currentColor" stroke-width="1"/>
<g fill="none" stroke="currentColor" stroke-width="1.1">${[[200,62],[232,92],[250,128],[176,52]].map(([x,y])=>`<path d="M${x} ${y} L${150+(x-150)*.35} ${150+(y-150)*.35}"/>`).join("")}</g>
<g ${T} font-size="10"><text x="56" y="112" fill="${G}">${t.dir}</text><text x="210" y="58">${t.dif}</text><text x="136" y="104">θz</text><text x="150" y="182" text-anchor="middle">${t.g}</text></g></svg>`;

/* The I–V curve and its maximum power point */
const iv=t=>{const pts=[[0,14],[20,13.95],[30,13.85],[36,13.65],[39,13.5],[41.5,13.25],[44,12.4],[46,10.8],[47.5,8.5],[48.6,5],[49.6,0]],X=v=>44+v*4.3,Y=i=>170-i*9;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="${X(0)}" y="${Y(13.25)}" width="${X(41.5)-X(0)}" height="${Y(0)-Y(13.25)}" fill="${G}" opacity=".14"/>
<path d="M36 170 H270 M44 178 V30" ${sw}/>
<polyline points="${pts.map(([v,i])=>`${X(v).toFixed(1)} ${Y(i).toFixed(1)}`).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="${X(41.5)}" cy="${Y(13.25)}" r="5" fill="${G}"/>
<g ${T} font-size="10"><text x="52" y="${Y(14)-8}">${t.isc}</text><text x="${X(49.6)}" y="188" text-anchor="middle">${t.voc}</text><text x="${X(41.5)-6}" y="${Y(13.25)+30}" text-anchor="end" fill="${G}">${t.mpp}</text><text x="150" y="${Y(4)}" text-anchor="middle">${t.area}</text></g></svg>`;};

/* Two tanks of molten salt */
const tanks=t=>{const tank=(x,hot)=>`<g ${sw}><path d="M${x} 74 v70 a30 8 0 0 0 60 0 v-70" ${P}/><ellipse cx="${x+30}" cy="74" rx="30" ry="8" ${P}/></g>${hot?`<path d="M${x} 96 v48 a30 8 0 0 0 60 0 v-48 a30 8 0 0 1 -60 0 Z" fill="${G}" opacity=".85"/>`:`<path d="M${x} 96 v48 a30 8 0 0 0 60 0 v-48 a30 8 0 0 1 -60 0 Z" ${H}/>`}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${tank(40,0)}${tank(200,1)}
<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M100 90 H198"/><path d="M192 85 l6 5 l-6 5"/><path d="M200 136 H102"/><path d="M108 131 l-6 5 l6 5"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="150" y="80">${t.rec}</text><text x="150" y="154">${t.tur}</text><text x="70" y="176">${t.cold}</text><text x="230" y="176" fill="${G}">${t.hot}</text></g>
<g ${TC} font-size="15" text-anchor="middle"><text x="70" y="194">290 °C</text><text x="230" y="194">565 °C</text><text x="150" y="122">ΔT 275 K</text></g></svg>`;};

/* Betz: a rotor cannot take all the wind */
const betz=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M20 70 C90 70 120 62 150 54 C180 46 220 34 284 28 M20 140 C90 140 120 148 150 156 C180 164 220 176 284 182" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>
<g stroke="currentColor" stroke-width="1.5" fill="none">${[84,105,126].map(y=>`<path d="M26 ${y} H96"/><path d="M90 ${y-5} l6 5 l-6 5"/>`).join("")}${[78,105,132].map(y=>`<path d="M196 ${y} H236"/><path d="M230 ${y-5} l6 5 l-6 5"/>`).join("")}</g>
<path d="M150 48 V162" stroke="${G}" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="105" r="6" fill="${G}"/>
<g ${T} font-size="10" text-anchor="middle"><text x="60" y="160">${t.in}</text><text x="226" y="160">${t.out}</text></g>
<g ${TC} font-size="16" text-anchor="middle"><text x="150" y="30">16/27 ≈ ${t.b}</text></g>
<text x="150" y="190" text-anchor="middle" ${T} font-size="10">${t.real}</text></svg>`;

/* Wind shear: faster aloft */
const shear=t=>{const X=v=>40+v*20,Y=h=>176-h*1.15;let d="";for(let h=4;h<=130;h+=3){const v=6*Math.pow(h/10,.14);d+=(d?" L":"M")+X(v).toFixed(1)+" "+Y(h).toFixed(1);}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 176 H286 M40 176 V20" ${sw}/>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8"/>
<g ${sw}><path d="M262 176 V${Y(120)} M262 ${Y(120)} l-14 -24 M262 ${Y(120)} l26 6 M262 ${Y(120)} l-12 24"/></g><circle cx="262" cy="${Y(120)}" r="3" fill="currentColor"/>
<circle cx="${X(6)}" cy="${Y(10)}" r="4.5" fill="currentColor"/><circle cx="${X(8.5)}" cy="${Y(120)}" r="5" fill="${G}"/>
<path d="M${X(8.5)+6} ${Y(120)} H256" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/>
<g ${T} font-size="10"><text x="${X(6)-8}" y="${Y(10)+4}" text-anchor="end">${t.m}</text><text x="${X(8.5)-8}" y="${Y(120)-10}" text-anchor="end" fill="${G}">${t.h}</text></g>
<text x="150" y="196" text-anchor="middle" ${T} font-size="10">${t.x}</text></svg>`;};

/* The power curve: cut-in, cubic rise, rated, cut-out */
const curve=t=>{const X=v=>34+v*9,Y=p=>166-p*24;let d=`M${X(0)} ${Y(0)} L${X(3)} ${Y(0)}`;for(let v=3;v<=11.5;v+=.5){d+=` L${X(v).toFixed(1)} ${Y(4.5*Math.pow((v-3)/8.5,3)).toFixed(1)}`;}d+=` L${X(25)} ${Y(4.5)} L${X(25)} ${Y(0)} L${X(27)} ${Y(0)}`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="${X(11.5)}" y="${Y(4.5)}" width="${X(25)-X(11.5)}" height="${Y(0)-Y(4.5)}" fill="${G}" opacity=".12"/>
<path d="M26 166 H286 M34 172 V40" ${sw}/>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
<path d="M${X(3)} 166 V174 M${X(11.5)} 166 V174 M${X(25)} 166 V174" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="${X(3)}" y="188">3</text><text x="${X(11.5)}" y="188">11–12</text><text x="${X(25)}" y="188">25</text>
<text x="${X(5.5)}" y="${Y(2.6)}">${t.cub}</text><text x="${(X(11.5)+X(25))/2}" y="${Y(4.5)-8}" fill="${G}">${t.rated}</text><text x="${X(25)+4}" y="${Y(2)}" text-anchor="start">${t.co1}</text><text x="${X(25)+4}" y="${Y(2)+13}" text-anchor="start">${t.co2}</text></g>
<text x="${X(3)-4}" y="${Y(0)-6}" text-anchor="end" ${T} font-size="10">${t.ci}</text>
<text x="160" y="204" text-anchor="middle" ${T} font-size="10">${t.x}</text></svg>`;};

/* Run-of-river hydro: gross head minus losses */
const hydro=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 54 H96 L112 60" ${sw}/><path d="M14 58 H94 L96 54" fill="none"/><path d="M14 58 h82 l10 4 v8 h-92 Z" fill="${G}" opacity=".25"/>
<path d="M104 66 L214 150" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<g ${sw}><rect x="212" y="140" width="44" height="30" ${P}/><path d="M228 170 v-12 h12 v12"/></g>
<path d="M252 140 h4 v30 h-4 Z" ${H}/>
<path d="M14 170 H286" ${sw}/>
<path d="M50 58 V170" stroke="currentColor" stroke-width="1.2"/><path d="M46 64 l4 -6 l4 6 M46 164 l4 6 l4 -6" fill="none" stroke="currentColor" stroke-width="1.2"/>
<path d="M276 64 V170" stroke="${G}" stroke-width="1.4" stroke-dasharray="4 3"/>
<g ${T} font-size="10"><text x="58" y="112">${t.g1}</text><text x="58" y="125">120 m</text><text x="170" y="90" fill="${G}">${t.q}</text><text x="234" y="188" text-anchor="middle">${t.n}</text></g>
<text x="150" y="160" text-anchor="middle" ${TC} font-size="17">${t.mw}</text></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 e2sun:BI(sunpath,{alt:"Noon sun at a site at 31° N: high on 21 June, at 82.45° with air mass 1.01; low on 21 December, at 35.55° with air mass 1.72",jun:"21 June",dec:"21 December",jv:"82.45° · AM 1.01",dv:"35.55° · AM 1.72",site:"site at 31° N"},{alt:"Soleil de midi sur un site à 31° N : haut le 21 juin, à 82,45° avec une masse d’air de 1,01 ; bas le 21 décembre, à 35,55° avec une masse d’air de 1,72",jun:"21 juin",dec:"21 décembre",jv:"82,45° · AM 1,01",dv:"35,55° · AM 1,72",site:"site à 31° N"}),
 e2ghi:BI(ghi,{alt:"Sunlight reaching the ground in two parts: a gold direct beam at zenith angle θz, and diffuse light from the whole sky dome",dir:"direct (DNI)",dif:"diffuse (DHI)",g:"global horizontal (GHI)"},{alt:"La lumière arrive au sol en deux parts : un faisceau direct doré sous l’angle zénithal θz, et la lumière diffuse de toute la voûte du ciel",dir:"direct (DNI)",dif:"diffus (DHI)",g:"global horizontal (GHI)"}),
 e2iv:BI(iv,{alt:"The I–V curve of a 550 W module: flat near the short-circuit current of 14.0 A, a knee at the gold maximum power point, then down to the open-circuit voltage of 49.6 V",mpp:"MPP 41.5 V × 13.25 A",isc:"Isc 14.0 A",voc:"Voc 49.6 V",area:"550 W"},{alt:"La courbe I–V d’un module de 550 W : plate près du courant de court-circuit de 14,0 A, un coude au point de puissance maximale doré, puis la chute jusqu’à la tension de circuit ouvert de 49,6 V",mpp:"PPM 41,5 V × 13,25 A",isc:"Isc 14,0 A",voc:"Voc 49,6 V",area:"550 W"}),
 e2tanks:BI(tanks,{alt:"Two tanks of molten salt: a cold tank at 290 °C and a gold hot tank at 565 °C; salt goes to the hot tank through the receiver and back through the turbine’s steam generator",rec:"through the receiver",tur:"through the turbine",cold:"cold tank",hot:"hot tank"},{alt:"Deux réservoirs de sel fondu : un réservoir froid à 290 °C et un réservoir chaud doré à 565 °C ; le sel passe au chaud par le récepteur et revient par le générateur de vapeur de la turbine",rec:"par le récepteur",tur:"par la turbine",cold:"réservoir froid",hot:"réservoir chaud"}),
 e2betz:BI(betz,{alt:"Wind flowing through a gold rotor: fast arrows in, slower arrows out, the stream widening behind; at most 16/27 of the power can be captured",in:"wind in",out:"slower out",b:"59.3 %",real:"best rotors: about 45–50 %"},{alt:"Le vent traverse un rotor doré : flèches rapides en entrée, plus lentes en sortie, le tube de courant s’élargit derrière ; au plus 16/27 de la puissance peut être captée",in:"vent entrant",out:"plus lent en sortie",b:"59,3 %",real:"meilleurs rotors : environ 45 à 50 %"}),
 e2shear:BI(shear,{alt:"Wind speed rising with height: 6.0 m/s at a 10 m mast, 8.5 m/s in gold at a 120 m hub",m:"mast 10 m: 6.0 m/s",h:"hub 120 m: 8.5 m/s",x:"wind speed →"},{alt:"La vitesse du vent augmente avec la hauteur : 6,0 m/s à un mât de 10 m, 8,5 m/s en or au moyeu à 120 m",m:"mât 10 m : 6,0 m/s",h:"moyeu 120 m : 8,5 m/s",x:"vitesse du vent →"}),
 e2curve:BI(curve,{alt:"A turbine power curve: nothing below about 3 m/s, a cubic rise, flat at rated power from about 11–12 m/s, and a stop at about 25 m/s",cub:"cubic",rated:"rated power",ci:"cut-in",co1:"cut-",co2:"out",x:"wind speed (m/s)"},{alt:"La courbe de puissance d’une éolienne : rien sous environ 3 m/s, une montée cubique, un palier à puissance nominale dès environ 11–12 m/s, et un arrêt vers 25 m/s",cub:"cubique",rated:"puissance nominale",ci:"démarrage",co1:"arrêt",co2:"",x:"vitesse du vent (m/s)"}),
 e2hydro:BI(hydro,{alt:"A run-of-river scheme: water at the intake, a penstock down to the powerhouse; gross head 120 m, net head 114 m after 6 m of losses, 25 m³/s, 24.6 MW",g1:"gross head",q:"25 m³/s",n:"net head 114 m",mw:"24.6 MW"},{alt:"Un aménagement au fil de l’eau : l’eau à la prise, une conduite forcée jusqu’à la centrale ; hauteur brute 120 m, nette 114 m après 6 m de pertes, 25 m³/s, 24,6 MW",g1:"hauteur brute",q:"25 m³/s",n:"hauteur nette 114 m",mw:"24,6 MW"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{e2:[
 ["e2m1l1",0,3,{l:"art",art:"e2sun",h:_("Same site, two noons","Même site, deux midis"),p:_("At 31° N the noon sun stands at 82.45° on 21 June and 35.55° on 21 December. The low winter sun crosses 1.72 air masses instead of 1.01, and spreads its beam over more ground.","À 31° N, le soleil de midi est à 82,45° le 21 juin et à 35,55° le 21 décembre. Le soleil bas d’hiver traverse 1,72 masse d’air au lieu de 1,01, et étale son faisceau sur plus de sol.")}],
 ["e2m1l2",0,1,{l:"art",art:"e2ghi",h:_("Two kinds of light on the ground","Deux lumières au sol"),p:_("Global horizontal irradiance is the direct beam projected on the ground, DNI × cos θz, plus diffuse light from the whole sky, DHI.","L’éclairement global horizontal est le faisceau direct projeté au sol, DNI × cos θz, plus la lumière diffuse de tout le ciel, DHI.")}],
 ["e2m2l1",0,2,{l:"art",art:"e2iv",h:_("One point gives the most power","Un point donne le plus de puissance"),p:_("Current stays near 14.0 A until the knee, then falls to zero at 49.6 V. At 41.5 V and 13.25 A the rectangle under the curve is largest: 550 W.","Le courant reste près de 14,0 A jusqu’au coude, puis tombe à zéro à 49,6 V. À 41,5 V et 13,25 A, le rectangle sous la courbe est le plus grand : 550 W.")}],
 ["e2m2l2",0,2,{l:"hero",kick:_("A 550 W module at 35 °C ambient, full sun","Un module de 550 W à 35 °C ambiants, plein soleil"),big:_("≈ 470 W","≈ 470 W"),sub:_("The cells reach 66.3 °C. At −0.35 % per °C above 25 °C, the module keeps 0.855 of its rated power. Hot climates need ventilated mounting and a low temperature coefficient.","Les cellules montent à 66,3 °C. À −0,35 % par °C au-dessus de 25 °C, le module garde 0,855 de sa puissance nominale. Les climats chauds demandent une pose ventilée et un faible coefficient de température.")}],
 ["e2m3l2",0,1,{l:"art",art:"e2tanks",h:_("Heat kept for the evening","De la chaleur gardée pour le soir"),p:_("Salt is pumped from the cold tank at 290 °C through the receiver into the hot tank at 565 °C, then back through the steam generator when power is needed. Each kilogram stores heat over 275 K.","Le sel est pompé du réservoir froid à 290 °C à travers le récepteur vers le réservoir chaud à 565 °C, puis revient par le générateur de vapeur quand il faut produire. Chaque kilo stocke la chaleur sur 275 K.")}],
 ["e2m4l1",0,2,{l:"art",art:"e2betz",h:_("A rotor cannot stop the wind","Un rotor ne peut pas arrêter le vent"),p:_("If the rotor took all the energy, the air would stop and block the flow. Betz showed the most a rotor can capture is 16/27 of the power in the wind; the best rotors reach about 45–50 %.","Si le rotor prenait toute l’énergie, l’air s’arrêterait et bloquerait le flux. Betz a montré qu’un rotor capte au plus 16/27 de la puissance du vent ; les meilleurs atteignent environ 45 à 50 %.")}],
 ["e2m4l2",0,1,{l:"art",art:"e2shear",h:_("Measure low, generate high","Mesurer bas, produire haut"),p:_("6.0 m/s measured at a 10 m mast becomes about 8.5 m/s at a 120 m hub over open land, α = 0.14. Because power goes with v³, that gap matters a great deal.","6,0 m/s mesurés à un mât de 10 m deviennent environ 8,5 m/s au moyeu à 120 m en terrain ouvert, α = 0,14. Comme la puissance suit v³, cet écart compte énormément.")}],
 ["e2m4l3",0,1,{l:"art",art:"e2curve",h:_("Four zones of a power curve","Quatre zones d’une courbe de puissance"),p:_("Nothing below about 3 m/s, output rising roughly with v³, a flat top at rated power from about 11–12 m/s held by pitch control, and a stop at about 25 m/s.","Rien sous environ 3 m/s, une production qui monte à peu près en v³, un palier à puissance nominale dès environ 11–12 m/s tenu par le calage des pales, et un arrêt vers 25 m/s.")}],
 ["e2m5l1",0,1,{l:"art",art:"e2hydro",h:_("Head and flow make the power","La hauteur et le débit font la puissance"),p:_("120 m of gross head minus 6 m of penstock losses leaves 114 m. With 25 m³/s and 88 % efficiency, P = η ρ g Q H gives 24.6 MW.","120 m de hauteur brute moins 6 m de pertes dans la conduite laissent 114 m. Avec 25 m³/s et 88 % de rendement, P = η ρ g Q H donne 24,6 MW.")}]
]});
})();
