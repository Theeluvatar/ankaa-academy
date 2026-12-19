/* Engraved illustrations (style B1) for course wa, Water Stewardship. Same style and placement mechanism as
   courses/art-i9.js. Case company: Sabra Foods. The course is made of text cards with a single slide deck (wa11),
   so its three drawings all sit there. Inner labels: font size 10 or more, short words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;
const drop=(x,y,r,fill)=>`<path d="M${x} ${y-r*1.6} C${x+r*.9} ${y-r*.4} ${x+r} ${y} ${x+r} ${y} A${r} ${r} 0 0 1 ${x-r} ${y} C${x-r} ${y} ${x-r*.9} ${y-r*.4} ${x} ${y-r*1.6} Z" ${fill}/>`;

/* Carbon is global, water is local */
const local=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M150 24 V176" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<g ${sw}><circle cx="74" cy="96" r="44" ${P}/><ellipse cx="74" cy="96" rx="18" ry="44"/><path d="M30 96 H118 M36 74 H112 M36 118 H112"/></g>
<path d="M188 70 C210 50 250 56 262 80 C276 108 254 140 222 142 C190 144 172 120 176 98 C178 86 182 76 188 70 Z" ${P}/>
<path d="M188 70 C210 50 250 56 262 80 C276 108 254 140 222 142 C190 144 172 120 176 98 C178 86 182 76 188 70 Z" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M200 80 C214 96 230 104 240 126" fill="none" stroke="${G}" stroke-width="2"/>
${drop(222,112,8,`fill="${G}"`)}
<g ${T} font-size="10" text-anchor="middle">${two(74,164,t.c1,t.c2)}${two(222,164,t.w1,t.w2)}</g></svg>`;

/* Two plants, two basins */
const basins=t=>{const basin=(x,lvl,g)=>`<g ${sw}><path d="M${x} 70 v70 h96 v-70" ${P}/></g><rect x="${x+2}" y="${140-lvl}" width="92" height="${lvl}" ${g?`fill="${G}" opacity=".85"`:H}/>`;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${basin(30,22,1)}${basin(174,60,0)}
${drop(78,50,7,`fill="${G}"`)}${drop(210,50,7,'fill="currentColor"')}${drop(234,50,7,'fill="currentColor"')}
<g ${T} font-size="10" text-anchor="middle"><text x="78" y="160">Agadir</text><text x="222" y="160">Meknès</text>${two(78,178,t.a1,t.a2,` fill="${G}"`)}${two(222,178,t.m1,t.m2)}<text x="150" y="30">${t.use}</text></g></svg>`;};

/* Quality: polluted water is lost to the users downstream */
const quality=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M14 110 C70 96 120 124 170 110 C220 96 250 118 286 108" fill="none" stroke="currentColor" stroke-width="3"/>
<g ${sw}><path d="M74 104 V70 h40 V100" ${P}/></g>
<path d="M114 96 C124 104 130 108 136 110" fill="none" stroke="${G}" stroke-width="3"/>
<path d="M136 110 C180 104 210 112 236 108" fill="none" stroke="${G}" stroke-width="5" opacity=".7"/>
<g ${sw}><path d="M222 140 h20 v20 h-20 Z M248 140 h20 v20 h-20 Z"/><path d="M226 140 l6 -8 l6 8 M252 140 l6 -8 l6 8"/></g>
<path d="M246 124 v12" stroke="currentColor" stroke-width="1.2"/><path d="M241 131 l5 5 l5 -5" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g ${T} font-size="10" text-anchor="middle"><text x="94" y="60">${t.pl}</text><text x="186" y="94" fill="${G}">${t.dis}</text><text x="245" y="178">${t.down}</text><text x="40" y="94">${t.up}</text></g></svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 walocal:BI(local,{alt:"Left, a globe: a tonne of carbon has the same effect anywhere. Right, a single river basin with a gold drop: a litre counts where it is taken",c1:"carbon:",c2:"global",w1:"water:",w2:"the basin decides"},{alt:"À gauche, un globe : une tonne de carbone a le même effet partout. À droite, un bassin versant avec une goutte dorée : un litre compte là où il est prélevé",c1:"carbone :",c2:"global",w1:"eau :",w2:"le bassin décide"}),
 wabasins:BI(basins,{alt:"Two basins: Agadir, nearly empty in gold, where Sabra uses less water; Meknès, fuller, where it uses more",a1:"less water used,",a2:"far more stressed",m1:"more water used,",m2:"less stressed",use:"Sabra’s two plants"},{alt:"Deux bassins : Agadir, presque vide, en or, où Sabra prélève moins d’eau ; Meknès, plus plein, où elle en prélève plus",a1:"moins d’eau prélevée,",a2:"bien plus en stress",m1:"plus d’eau prélevée,",m2:"moins en stress",use:"les deux usines de Sabra"}),
 waquality:BI(quality,{alt:"A river: upstream a plant discharges polluted water in gold, which flows on to two villages downstream that can no longer use it",pl:"plant",dis:"polluted discharge",down:"users downstream",up:"upstream"},{alt:"Une rivière : en amont, une usine rejette une eau polluée en or, qui coule vers deux villages en aval qui ne peuvent plus l’utiliser",pl:"usine",dis:"rejet pollué",down:"usagers en aval",up:"amont"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{wa:[
 ["wa11",1,1,{l:"art",art:"waquality",h:_("Dirty water is used water","Une eau polluée est une eau consommée"),p:_("Water has a quality dimension too. What a plant returns to the river matters as much as what it takes: polluted water is lost to every user downstream.","L’eau a aussi une dimension qualité. Ce qu’une usine rend à la rivière compte autant que ce qu’elle prélève : une eau polluée est perdue pour tous les usagers en aval.")}],
 ["wa11",1,1,{l:"art",art:"wabasins",h:_("Less water, more risk","Moins d’eau, plus de risque"),p:_("Sabra’s Agadir plant uses less water than its Meknès plant, but sits in a far more stressed basin. The same company can be low risk at one site and high risk at another.","L’usine d’Agadir de Sabra prélève moins d’eau que celle de Meknès, mais se trouve dans un bassin bien plus en stress. Une même entreprise peut être peu exposée sur un site et très exposée sur un autre.")}],
 ["wa11",1,1,{l:"art",art:"walocal",h:_("A litre is not a litre everywhere","Un litre n’est pas le même partout"),p:_("A tonne of carbon has the same climate effect wherever it is emitted. A litre taken in a dry basin matters far more than one taken where water is plentiful.","Une tonne de carbone a le même effet sur le climat où qu’elle soit émise. Un litre prélevé dans un bassin sec compte bien plus qu’un litre là où l’eau abonde.")}]
]});
})();
