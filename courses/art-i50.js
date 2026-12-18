/* Engraved illustrations (style B1) for course i50, ISO 50001 energy management. Same style and placement mechanism
   as courses/art-i9.js. Case company: Cordova Components. Inner labels: three words at most, 8.5 px or more. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700" fill="'+G+'"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const thin='fill="none" stroke="currentColor" stroke-width=".8"';

/* Where the energy goes: one supply splitting into four streams */
const flows=t=>{const S=[[41,t.a],[22,t.b],[18,t.c],[12,t.d]];let sy=52,ey=30,o="";S.forEach(([v,l],i)=>{const w=v*1.05,s0=sy+w/2,e0=ey+w/2;o+=`<path d="M78 ${s0.toFixed(1)} C130 ${s0.toFixed(1)} 140 ${e0.toFixed(1)} 186 ${e0.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="${w.toFixed(1)}" opacity="${i==0?.3:.17}"/><path d="M186 ${e0.toFixed(1)} H194" stroke="${G}" stroke-width="${w.toFixed(1)}"/><text x="202" y="${(e0-1).toFixed(1)}" ${TC} font-size="12">${v} %</text><text x="202" y="${(e0+10).toFixed(1)}" ${T} font-size="8.5">${l}</text>`;sy+=w;ey+=w+16;});
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="70" y="52" width="10" height="${(93*1.05).toFixed(1)}" ${H}/>
<g ${sw}><rect x="18" y="80" width="44" height="44" rx="3" ${P}/><circle cx="40" cy="98" r="11"/><path d="M40 98 l6 -6"/><path d="M62 102 H70"/></g>
<text x="40" y="140" text-anchor="middle" ${T} font-size="8.5">${t.meter}</text>
${o}</svg>`;};

/* Pareto: a few uses make most of the total */
const pareto=t=>{const V=[3600,2300,1900,1000,700],tot=V.reduce((a,b)=>a+b),L=[t.a,t.b,t.c,"",""];let cum=0,pts=[];
const bars=V.map((v,i)=>{const h=v/3600*110,x=40+i*44;cum+=v;pts.push([x+16,160-cum/tot*130]);return `<rect x="${x}" y="${160-h}" width="32" height="${h}" ${P} stroke="currentColor" stroke-width="1.3"/><path d="M${x+24} ${160-h} h8 v${h} h-8 Z" ${H}/>${L[i]?`<text x="${x+16}" y="176" text-anchor="middle" ${T} font-size="8.5">${L[i]}</text>`:""}`}).join("");
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 160 H270 M30 160 V26" ${sw}/>${bars}
<path d="M30 ${(160-.8*130).toFixed(1)} H270" stroke="${G}" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="${pts.map(p=>p.join(" ")).join(" ")}" fill="none" stroke="${G}" stroke-width="1.6"/>
${pts.map(([x,y])=>`<circle cx="${x}" cy="${y.toFixed(1)}" r="2.6" fill="${G}"/>`).join("")}
<text x="268" y="${(160-.8*130-6).toFixed(1)}" text-anchor="end" ${TC} font-size="13">80 %</text>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="150" y="198">${t.line}</text></g></svg>`;};

/* Regression: energy against its relevant variable */
const regress=t=>{const pts=[[60,140],[78,128],[92,132],[108,112],[124,116],[140,98],[156,102],[172,84],[188,88],[204,70],[222,74],[238,58]];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<rect x="40" y="24" width="230" height="140" ${P} stroke="currentColor" stroke-width="1"/>
<g fill="none" stroke="currentColor" stroke-width=".5" opacity=".35">${Array.from({length:10},(_,i)=>`<path d="M${40+i*23} 24 V164"/>`).join("")}${Array.from({length:6},(_,i)=>`<path d="M40 ${24+i*28} H270"/>`).join("")}</g>
<path d="M48 148 L258 52" stroke="${G}" stroke-width="1.8"/>
<path d="M48 148 L258 52 L258 66 L48 162 Z M48 148 L258 52 L258 38 L48 134 Z" fill="${G}" opacity=".08"/>
${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" ${P} stroke="currentColor" stroke-width="1.2"/>`).join("")}
<circle cx="214" cy="104" r="4" fill="currentColor"/><path d="M214 100 V75" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="155" y="184">${t.x}</text><text x="236" y="120">${t.now}</text></g>
<g ${T} font-size="8.5" transform="rotate(-90 28 94)"><text x="28" y="94" text-anchor="middle">${t.y}</text></g>
<g ${T} font-size="8.5" fill="${G}"><text x="92" y="48">${t.model}</text></g></svg>`;};

/* The weekend leak, heard by the guard */
const leak=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g fill="none" stroke="${G}" stroke-width="1.2"><path d="M262 22 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24 Z"/></g>
<path d="M10 176 H290" ${sw}/>
<g ${sw}><path d="M14 66 H176 a10 10 0 0 1 10 10 V176"/><path d="M14 76 H172 a4 4 0 0 1 4 4 V176"/></g>
<path d="M14 66 H176 a10 10 0 0 1 10 10 V176 h-10 V80 a4 4 0 0 0 -4 -4 H14 Z" ${H} opacity=".5"/>
<g ${sw}><rect x="96" y="60" width="12" height="22" rx="1" ${P}/></g>
<g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"><path d="M110 54 l10 -10 M114 60 l14 -6 M110 48 l4 -14"/></g>
<path d="M232 120 L120 60 L118 74 L230 128 Z" fill="${G}" opacity=".12"/>
<g ${sw}><path d="M230 120 l14 -6 l6 12 l-14 6 Z" ${P}/></g>
<g ${sw}><circle cx="258" cy="98" r="9"/><path d="M240 176 V138 a18 18 0 0 1 36 0 V176"/><path d="M248 126 l-6 0"/></g>
<g ${T} font-size="8.5" text-anchor="middle"><text x="104" y="104">${t.leak}</text><text x="258" y="194">${t.guard}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="96" y="160">${t.wk}</text></g></svg>`;

/* Measurement and verification: adjusted baseline against actual */
const mv=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M30 168 H270" ${sw}/>
<g ${sw}><rect x="66" y="40" width="56" height="128" ${P}/><rect x="178" y="76" width="56" height="92" ${P}/></g>
<path d="M110 40 h12 v128 h-12 Z M222 76 h12 v92 h-12 Z" ${H}/>
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".6">${[60,80,100,120,140].map(y=>`<path d="M70 ${y} H108"/>`).join("")}${[96,116,136].map(y=>`<path d="M182 ${y} H220"/>`).join("")}</g>
<path d="M122 40 H246 M246 40 V76 M240 40 V76" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
<path d="M246 40 V76" stroke="${G}" stroke-width="3"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="94" y="186">${t.base}</text><text x="206" y="186">${t.act}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="270" y="56">${t.sav.split(" ")[0]}</text><text x="270" y="67">${t.sav.split(" ").slice(1).join(" ")}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="94" y="30">${t.same}</text></g></svg>`;

/* Correction and corrective action: the idling oven and the automatic standby */
const oven=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M10 168 H290" ${sw}/>
<path d="M150 30 V178" stroke="${G}" stroke-width="1" stroke-dasharray="3 4"/>
<g ${sw}><rect x="24" y="70" width="104" height="70" rx="3" ${P}/><path d="M30 140 V168 M122 140 V168"/><rect x="38" y="84" width="76" height="40" rx="2"/></g>
<path d="M24 70 h104 v8 h-104 Z" ${H}/>
<path d="M60 124 c3 -10 8 -10 10 -18 c3 8 8 10 10 18 Z" fill="${G}" opacity=".85"/>
<g ${sw}><rect x="172" y="70" width="104" height="70" rx="3" ${P}/><path d="M178 140 V168 M270 140 V168"/><rect x="186" y="84" width="76" height="40" rx="2"/></g>
<path d="M172 70 h104 v8 h-104 Z" ${H}/><rect x="188" y="86" width="72" height="36" ${H} opacity=".5"/>
<g ${sw}><rect x="196" y="36" width="56" height="26" rx="3" ${P}/><circle cx="214" cy="49" r="6"/></g>
<path d="M214 49 V44 M214 49 h4" stroke="currentColor" stroke-width="1"/>
<circle cx="238" cy="49" r="4" fill="${G}"/>
<g ${T} font-size="8.5" text-anchor="middle"><text x="76" y="186">${t.a}</text><text x="224" y="186">${t.b}</text></g>
<g ${T} font-size="8.5" fill="${G}" text-anchor="middle"><text x="76" y="30">${t.a2}</text><text x="224" y="30">${t.b2}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 i50flows:BI(flows,{alt:"One energy supply splitting into four streams: ovens, compressed air, motors, lighting",meter:"site meters",a:"paint ovens",b:"compressed air",c:"presses, motors",d:"lighting, HVAC"},{alt:"Une alimentation qui se divise en quatre flux : fours, air comprimé, moteurs, éclairage",meter:"compteurs",a:"fours peinture",b:"air comprimé",c:"presses, moteurs",d:"éclairage, CVC"}),
 i50pareto:BI(pareto,{alt:"Five bars of energy use from largest to smallest with a cumulative line crossing 80 %",a:"ovens",b:"air",c:"motors",line:"three uses, most of the energy"},{alt:"Cinq barres de consommation, de la plus grande à la plus petite, avec une courbe cumulée qui passe 80 %",a:"fours",b:"air",c:"moteurs",line:"trois usages, l’essentiel"}),
 i50regress:BI(regress,{alt:"Monthly points of energy against degree days, with a fitted line and one month below it",x:"cooling degree days",y:"kWh",model:"baseline model",now:"this month"},{alt:"Des points mensuels d’énergie selon les degrés-jours, une droite ajustée et un mois en dessous",x:"degrés-jours de froid",y:"kWh",model:"modèle de référence",now:"ce mois-ci"}),
 i50leak:BI(leak,{alt:"An air pipe leaking at night, lit by a guard’s torch",leak:"air leak",guard:"security guard",wk:"weekend"},{alt:"Un tuyau d’air qui fuit la nuit, éclairé par la lampe d’un gardien",leak:"fuite d’air",guard:"agent de sécurité",wk:"week-end"}),
 i50mv:BI(mv,{alt:"Two columns: the adjusted baseline and the actual consumption; the gap is the verified saving",base:"adjusted baseline",act:"actual",sav:"verified saving",same:"today’s conditions"},{alt:"Deux colonnes : la référence ajustée et la consommation réelle ; l’écart est l’économie vérifiée",base:"référence ajustée",act:"réel",sav:"économie vérifiée",same:"conditions du jour"}),
 i50oven:BI(oven,{alt:"An oven burning with no parts inside, and an oven on automatic standby with a controller",a:"oven idling",b:"automatic standby",a2:"correction",b2:"corrective action"},{alt:"Un four allumé sans pièces, et un four en veille automatique piloté par un automate",a:"four à vide",b:"veille automatique",a2:"correction",b2:"action corrective"})
});

/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck, slide] */
window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{i50:[
 ["i50m1l1",0,2,{l:"art",art:"i50flows",h:_("Follow the energy from the meter","Suivre l’énergie depuis le compteur"),p:_("Gas for the paint ovens takes 41 % of Cordova’s energy, compressed air 22 %. The bills say how much was paid; the energy review says where it went.","Le gaz des fours de peinture représente 41 % de l’énergie de Cordova, l’air comprimé 22 %. Les factures disent combien on a payé ; la revue énergétique dit où l’énergie est allée.")}],
 ["i50m1l3",0,1,{l:"art",art:"i50pareto",h:_("Three uses carry the plant","Trois usages portent l’usine"),p:_("Ovens, compressed air and motors together pass 80 % of the total. They are Cordova’s significant energy uses: where controls, competence and monitoring are concentrated.","Fours, air comprimé et moteurs dépassent ensemble 80 % du total. Ce sont les usages énergétiques significatifs de Cordova : là où se concentrent maîtrise, compétences et surveillance.")}],
 ["i50m1l4",0,1,{l:"art",art:"i50regress",h:_("Compare like with like","Comparer ce qui est comparable"),p:_("Cooling depends on the weather. A model built on degree days predicts what this month should have used; a month below the line is a real saving, not a cooler summer.","Le froid dépend de la météo. Un modèle fondé sur les degrés-jours prédit ce que le mois aurait dû consommer ; un mois sous la droite est une vraie économie, pas un été plus frais.")}],
 ["i50m4l2",0,2,{l:"art",art:"i50leak",h:_("The guard heard it first","Le gardien l’a entendu le premier"),p:_("With the plant stopped for the weekend, the compressors kept running to feed leaks. A security guard noticed. Anyone working for Cordova can raise an energy improvement, and should know how.","Usine à l’arrêt le week-end, les compresseurs tournaient pour alimenter des fuites. Un agent de sécurité l’a remarqué. Toute personne travaillant pour Cordova peut proposer une amélioration énergétique, et doit savoir comment.")}],
 ["i50m2l2",0,2,{l:"hero",kick:_("Saved over ten years by the dearer compressor","Économisé en dix ans par le compresseur le plus cher"),big:_("46,000","46 000"),sub:_("The fixed-speed machine costs 31,000 to buy and 231,000 in energy; the variable-speed one 40,000 and 176,000. Ten-year totals: 262,000 against 216,000.","La machine à vitesse fixe coûte 31 000 à l’achat et 231 000 en énergie ; la variable 40 000 et 176 000. Totaux sur dix ans : 262 000 contre 216 000.")}],
 ["i50m3l1",0,2,{l:"art",art:"i50mv",h:_("A saving is a gap you can prove","Une économie est un écart démontrable"),p:_("The baseline model, adjusted to today’s production and weather, says what Cordova would have used without the actions. The meter says what it did use. Only the difference counts.","Le modèle de référence, ajusté à la production et à la météo du jour, dit ce que Cordova aurait consommé sans les actions. Le compteur dit ce qu’elle a consommé. Seule la différence compte.")}],
 ["i50m3l1b",0,2,{l:"art",art:"i50oven",h:_("Today’s fix, and the one that lasts","La réparation du jour, et celle qui dure"),p:_("Switching the ovens to standby and retraining the shift is a correction. Programming the line controller to trigger standby on its own removes the cause.","Mettre les fours en veille et reformer l’équipe, c’est une correction. Programmer l’automate de ligne pour déclencher la veille de lui-même supprime la cause.")}],
 ["i50m3l1c",0,2,{l:"hero",kick:_("Plant EnPI, kWh per normalized part","IPÉ usine, kWh par pièce normalisée"),big:_("−10 %","−10 %"),sub:_("From 3.20 in the baseline year to 2.88 in year 2. Normalized for production, this is the improvement ISO 50003 asks the certification body to see.","De 3,20 l’année de référence à 2,88 en année 2. Normalisée selon la production, c’est l’amélioration que l’ISO 50003 demande à l’organisme de certification de constater.")}]
]});
})();
