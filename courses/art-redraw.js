/* Redrawn engravings replacing drawings judged too schematic in review (10 Dec 2026).
   Loaded after art-c5.js and art-c6.js; same keys, so the slides that use them pick these up. */
(function(){
const G="#B7791F";
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const TC='font-family="Cormorant Garamond,serif" font-weight="700"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const merlons=(x,y,w,n,s)=>{let o="";const step=w/n;for(let i=0;i<n;i+=2)o+=`<rect x="${(x+i*step).toFixed(1)}" y="${y-s}" width="${step.toFixed(1)}" height="${s}"/>`;return o;};
const courses=(x,y,w,h,gap)=>{let o="";for(let yy=y+gap,k=0;yy<y+h-1;yy+=gap,k++){o+=`<path d="M${x} ${yy} H${x+w}"/>`;for(let xx=x+(k%2?10:20);xx<x+w-4;xx+=20)o+=`<path d="M${xx} ${yy-gap} V${yy}"/>`;}return o;};

/* Three lines of defence: a hill fort with three tiers of walls around the keep */
const fortress=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M4 206 C60 186 110 182 150 182 C190 182 240 186 296 206 Z" ${H} stroke="currentColor" stroke-width="1"/>
<g ${sw}>
<rect x="34" y="148" width="232" height="40"/><g>${merlons(34,148,232,23,8)}</g>
<rect x="66" y="110" width="168" height="38"/><g>${merlons(66,110,168,17,7)}</g>
<rect x="98" y="76" width="104" height="34"/><g>${merlons(98,76,104,11,6)}</g>
<rect x="128" y="34" width="44" height="42"/><g>${merlons(128,34,44,5,6)}</g>
<path d="M150 28 V6"/><path d="M150 6 L170 10 L150 15"/>
<path d="M136 188 V170 a14 14 0 0 1 28 0 V188"/>
</g>
<path d="M150 6 L170 10 L150 15 Z" fill="${G}" stroke="${G}" stroke-width=".8"/>
<g fill="none" stroke="currentColor" stroke-width=".55" opacity=".7">${courses(34,148,232,40,10)}${courses(66,110,168,38,9.5)}${courses(98,76,104,34,8.5)}</g>
<rect x="141" y="48" width="18" height="14" rx="1" ${sw}/><path d="M150 48 V62" stroke="currentColor" stroke-width="1"/>
<path d="M136 188 V170 a14 14 0 0 1 28 0 V188 Z" ${H}/>
${[[50,170,"1",t.l1],[82,131,"2",t.l2],[114,95,"3",t.l3]].map(([x,y,n,l])=>`<circle cx="${x}" cy="${y}" r="8" fill="#FBF6EE" stroke="${G}" stroke-width="1.3"/><text x="${x}" y="${y+4}" text-anchor="middle" ${TC} font-size="12" fill="${G}">${n}</text>`).join("")}
<g ${T} font-size="8.5"><text x="258" y="172" text-anchor="end">${t.l1}</text><text x="226" y="133" text-anchor="end">${t.l2}</text><text x="194" y="97" text-anchor="end">${t.l3}</text></g>
<rect x="122" y="20" width="56" height="0" />
<g><rect x="176" y="40" width="58" height="16" rx="8" fill="#16203A"/><text x="205" y="51.5" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="8.5" fill="#F3D58A">${t.board}</text><path d="M172 48 h4" stroke="currentColor" stroke-width="1"/></g>
</svg>`;

/* One strategy, three countries: one river from its source, splitting into three channels toward three towns */
const town=(x,y,lab)=>`<g ${sw}><path d="M${x-14} ${y} V${y-10} L${x-8} ${y-16} L${x-2} ${y-10} V${y}"/><path d="M${x-2} ${y} V${y-14} L${x+5} ${y-21} L${x+12} ${y-14} V${y}"/><path d="M${x-18} ${y} H${x+16}"/></g><g ${H}><path d="M${x-14} ${y-10} L${x-8} ${y-16} L${x-2} ${y-10} Z"/><path d="M${x-2} ${y-14} L${x+5} ${y-21} L${x+12} ${y-14} Z"/></g><text x="${x}" y="${y+13}" text-anchor="middle" ${T} font-size="9">${lab}</text>`;
const delta=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M4 120 L30 70 L44 86 L62 50 L92 112 Z" ${H} stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M56 62 l6 -12 l6 12 l-3 -2 l-3 3 l-3 -3 z" fill="#FBF6EE" stroke="currentColor" stroke-width=".8"/>
<path d="M60 108 C90 112 108 110 130 110" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity=".14"/>
<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
<path d="M60 104 C90 108 108 106 130 106"/><path d="M62 114 C90 116 110 114 130 114"/>
<path d="M130 106 C160 104 180 76 220 60"/><path d="M130 114 C160 118 182 140 220 158"/>
<path d="M130 106 C150 104 162 102 222 104"/><path d="M130 114 C150 116 162 114 222 114"/>
<path d="M136 110 C164 114 186 136 216 150" stroke-width=".6" opacity=".7"/><path d="M136 110 C164 106 186 84 216 68" stroke-width=".6" opacity=".7"/>
</g>
<g fill="none" stroke="currentColor" stroke-width=".55" opacity=".6"><path d="M74 109 h10 M96 110 h12 M150 109 h14 M176 109 h12 M164 92 l10 -5 M164 128 l10 5"/></g>
${town(246,66,t.c1)}${town(250,116,t.c2)}${town(246,166,t.c3)}
<g fill="none" stroke="currentColor" stroke-width=".7" opacity=".55"><path d="M100 150 q10 -4 20 0 t20 0 M96 162 q12 -4 24 0 t24 0 M104 174 q10 -4 20 0 t20 0"/><path d="M110 46 q8 -3 16 0 t16 0 M120 36 q8 -3 16 0"/></g>
<rect x="10" y="132" width="78" height="18" rx="9" fill="#16203A"/><text x="49" y="144.5" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="8.5" fill="#F3D58A">${t.one}</text>
<path d="M49 132 V122" stroke="${G}" stroke-width="1" stroke-dasharray="2 2"/>
</svg>`;

/* One label, three realities: three jars filled to different levels under one ribbon */
const jar=(x,level,lab)=>{const top=58,bot=176,h=bot-top-10,fy=bot-4-h*level;return `<g ${sw}><rect x="${x-26}" y="${top-12}" width="52" height="10" rx="3"/><path d="M${x-22} ${top-2} V${top+6} C${x-30} ${top+10} ${x-30} ${top+16} ${x-30} ${top+22} V${bot-6} Q${x-30} ${bot} ${x-24} ${bot} H${x+24} Q${x+30} ${bot} ${x+30} ${bot-6} V${top+22} C${x+30} ${top+16} ${x+30} ${top+10} ${x+22} ${top+6} V${top-2}"/></g>
<path d="M${x-29} ${fy} H${x+29} V${bot-6} Q${x+29} ${bot-1} ${x+24} ${bot-1} H${x-24} Q${x-29} ${bot-1} ${x-29} ${bot-6} Z" ${H}/>
<path d="M${x-29} ${fy} C${x-15} ${fy-3} ${x+15} ${fy+3} ${x+29} ${fy}" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M${x-20} ${top+28} V${bot-14}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
<g><path d="M${x+18} ${top+2} L${x+36} ${top+16}" stroke="currentColor" stroke-width=".8"/><rect x="${x+28}" y="${top+14}" width="24" height="14" rx="2" fill="#FBF6EE" stroke="${G}" stroke-width="1.1" transform="rotate(14 ${x+40} ${top+21})"/><text x="${x+40}" y="${top+24}" text-anchor="middle" ${T} font-size="8" transform="rotate(14 ${x+40} ${top+21})">${lab}</text></g>`;};
const jars=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<path d="M40 22 H260 L252 30 L260 38 H40 L48 30 Z" fill="#16203A" stroke="${G}" stroke-width="1"/>
<text x="150" y="33.5" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="9.5" fill="#F3D58A">${t.label}</text>
<g fill="none" stroke="${G}" stroke-width=".9" stroke-dasharray="2 2"><path d="M70 38 V46 M150 38 V46 M230 38 V46"/></g>
${jar(70,.2,t.c1)}${jar(150,.48,t.c2)}${jar(230,.82,t.c3)}
<path d="M22 178 H278" ${sw}/><path d="M22 182 H278" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6"/>
<g ${T} font-size="9" text-anchor="middle"><text x="70" y="198">${t.v1}</text><text x="150" y="198">${t.v2}</text><text x="230" y="198">${t.v3}</text></g>
</svg>`;

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 c5fortress:BI(fortress,{alt:"A hill fort with three tiers of walls around the keep",board:"Board",l1:"Operations",l2:"Risk and compliance",l3:"Internal audit"},{alt:"Une place forte à trois enceintes autour du donjon",board:"Conseil",l1:"Opérations",l2:"Risques et conformité",l3:"Audit interne"}),
 c6prism:BI(delta,{alt:"One river splitting into three channels toward three towns",one:"one strategy",c1:"Bangladesh",c2:"Türkiye",c3:"Portugal"},{alt:"Un fleuve qui se divise en trois bras vers trois villes",one:"une stratégie",c1:"Bangladesh",c2:"Turquie",c3:"Portugal"}),
 c6columns:BI(jars,{alt:"Three jars filled to different levels under one ribbon",label:"Freedom of association",c1:"BD",c2:"TR",c3:"PT",v1:"Bangladesh",v2:"Türkiye",v3:"Portugal"},{alt:"Trois bocaux remplis à des niveaux différents sous un même ruban",label:"Liberté d’association",c1:"BD",c2:"TR",c3:"PT",v1:"Bangladesh",v2:"Turquie",v3:"Portugal"})
});
})();
