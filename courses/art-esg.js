/* Engraved illustrations (style B1) and key-figure screens (style A3) for the ESG Fundamentals visual pilot.
   Drawn as inline SVG in the app's engraving style: navy line work, fine hatching, gold accents.
   ACAD_ART holds the drawings; ACAD_ART_PLACE says where each new screen goes (lesson, visual step, index). */
(function(){
const _=(en,fr)=>({en,fr});
const N="#1B2540", G="#B7791F";
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
window.ACAD_ART={
iceberg:`<svg viewBox="0 0 300 210" role="img" aria-label="Iceberg"><path d="M0 70 q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" ${sw} stroke-width="1"/><path d="M0 76 q25 -3 50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6"/>
<path d="M118 70 L140 34 L152 46 L166 22 L190 70" ${sw}/><path d="M140 34 L146 70 M166 22 L170 70" fill="none" stroke="currentColor" stroke-width=".6"/>
<path d="M118 70 L78 120 L96 168 L150 198 L214 172 L236 116 L190 70" ${sw} ${H}/>
<text x="154" y="62" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="12" font-weight="700" fill="${G}">bilan</text>
<g font-family="Manrope,sans-serif" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle"><rect x="104" y="98" width="100" height="18" rx="3" fill="#FBF6EE"/><text x="154" y="111">fraude</text><rect x="92" y="124" width="124" height="18" rx="3" fill="#FBF6EE"/><text x="154" y="137">sécurité · climat</text><rect x="100" y="150" width="108" height="18" rx="3" fill="#FBF6EE"/><text x="154" y="163">conditions de travail</text></g></svg>`,
temple:`<svg viewBox="0 0 300 210" role="img" aria-label="Temple"><path d="M60 62 L150 22 L240 62 Z" ${sw} ${H}/><path d="M56 62 H244 V74 H56 Z" ${sw}/>
<g ${sw}><path d="M84 74 V170 M104 74 V170"/><path d="M140 74 V170 M160 74 V170"/><path d="M196 74 V170 M216 74 V170"/></g>
<g fill="none" stroke="currentColor" stroke-width=".5" opacity=".7"><path d="M89 78 V166 M94 78 V166 M99 78 V166 M145 78 V166 M150 78 V166 M155 78 V166 M201 78 V166 M206 78 V166 M211 78 V166"/></g>
<path d="M44 170 H256 V184 H44 Z" ${sw} ${H}/><path d="M32 184 H268 V196 H32 Z" ${sw}/>
<g font-family="Cormorant Garamond,serif" font-size="20" font-weight="700" fill="currentColor" text-anchor="middle"><text x="94" y="126" fill="${G}">E</text><text x="150" y="126" fill="${G}">S</text><text x="206" y="126" fill="${G}">G</text></g>
<text x="150" y="194" text-anchor="middle" font-family="Manrope,sans-serif" font-size="9.5" font-weight="700" fill="currentColor" letter-spacing="1.5">GOUVERNANCE</text></svg>`,
cascade:`<svg viewBox="0 0 300 210" role="img" aria-label="Cascade"><g ${sw}><rect x="20" y="18" width="92" height="34" rx="4"/><rect x="74" y="72" width="92" height="34" rx="4" ${H}/><rect x="128" y="126" width="92" height="34" rx="4"/><rect x="182" y="168" width="96" height="30" rx="4"/></g>
<g fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"><path d="M66 52 V62 H110 V70"/><path d="M106 66 l4 6 l4 -6"/><path d="M120 106 V116 H166 V124"/><path d="M162 120 l4 6 l4 -6"/><path d="M174 160 V164 H222 V166"/></g>
<g font-family="Manrope,sans-serif" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle"><text x="66" y="39">Investisseurs</text><rect x="86" y="81" width="68" height="16" rx="3" fill="#FBF6EE"/><text x="120" y="93">Grands clients</text><text x="174" y="147">MegaFab</text><text x="230" y="187">Fournisseurs</text></g></svg>`,
matrix:`<svg viewBox="0 0 300 210" role="img" aria-label="Carte de matérialité"><path d="M50 180 V24 M50 180 H276" ${sw}/><path d="M46 30 l4 -8 l4 8 M270 176 l8 4 l-8 4" ${sw}/>
<rect x="164" y="28" width="108" height="72" fill="url(#hatch)" stroke="currentColor" stroke-width=".6" stroke-dasharray="3 3"/>
<g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="90" cy="150" r="6"/><circle cx="118" cy="128" r="6"/><circle cx="140" cy="158" r="6"/><circle cx="150" cy="110" r="6"/></g>
<g fill="${G}" stroke="currentColor" stroke-width="1.2"><circle cx="196" cy="62" r="8"/><circle cx="228" cy="48" r="8"/><circle cx="244" cy="80" r="8"/></g>
<g font-family="Manrope,sans-serif" font-size="9.5" font-weight="700" fill="currentColor"><text x="56" y="198">Importance pour l’entreprise →</text><text x="20" y="150" transform="rotate(-90 20 150)">Parties prenantes →</text><text x="218" y="114" text-anchor="middle" fill="${G}">prioritaires</text></g></svg>`,
risks5:`<svg viewBox="0 0 300 210" role="img" aria-label="Cinq risques"><circle cx="150" cy="104" r="34" ${sw} ${H}/><circle cx="150" cy="104" r="22" fill="#FBF6EE" stroke="${G}" stroke-width="1.3"/>
<text x="150" y="108" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="13" font-weight="700" fill="currentColor">ESG</text>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M150 70 V38 M182 94 L226 80 M170 132 L198 168 M130 132 L102 168 M118 94 L74 80"/></g>
<g ${sw}><circle cx="150" cy="28" r="10"/><circle cx="236" cy="77" r="10"/><circle cx="204" cy="176" r="10"/><circle cx="96" cy="176" r="10"/><circle cx="64" cy="77" r="10"/></g>
<g font-family="Manrope,sans-serif" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle"><text x="196" y="30" text-anchor="start">Physique</text><text x="254" y="98" text-anchor="middle">Transition</text><text x="222" y="200">Réglementaire</text><text x="80" y="200">Chaîne d’appro.</text><text x="48" y="98">Réputation</text></g></svg>`,
coin:`<svg viewBox="0 0 300 210" role="img" aria-label="Deux faces"><ellipse cx="104" cy="104" rx="66" ry="70" ${sw} ${H}/><ellipse cx="104" cy="104" rx="52" ry="56" fill="#FBF6EE" stroke="currentColor" stroke-width="1"/>
<ellipse cx="200" cy="104" rx="66" ry="70" ${sw}/><ellipse cx="200" cy="104" rx="52" ry="56" fill="none" stroke="${G}" stroke-width="1.2"/>
<path d="M88 116 l16 -32 l16 32 z M104 98 v8 M104 110 v2" ${sw}/><path d="M184 120 l12 -14 l8 8 l16 -22 M214 92 h6 v6" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<g font-family="Cormorant Garamond,serif" font-size="14" font-weight="700" text-anchor="middle"><text x="104" y="196" fill="currentColor">Risque</text><text x="200" y="196" fill="${G}">Opportunité</text></g></svg>`,
rating:`<svg viewBox="0 0 300 210" role="img" aria-label="Notation"><g ${sw}><path d="M60 24 H170 L196 50 V190 H60 Z"/><path d="M170 24 V50 H196"/></g>
<g fill="none" stroke="currentColor" stroke-width=".8"><path d="M76 70 H178 M76 84 H178 M76 98 H160 M76 112 H178 M76 126 H150 M76 140 H170"/></g>
<circle cx="200" cy="128" r="40" ${sw} ${H}/><circle cx="200" cy="128" r="30" fill="#FBF6EE" stroke="currentColor" stroke-width="1"/><path d="M228 156 L262 190" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<text x="200" y="138" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="30" font-weight="700" fill="${G}">BB</text></svg>`,
roadmap:`<svg viewBox="0 0 300 210" role="img" aria-label="Feuille de route"><path d="M20 180 C80 180 70 120 130 120 S190 70 250 50" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" opacity=".12"/><path d="M20 180 C80 180 70 120 130 120 S190 70 250 50" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>
<g ${sw}><circle cx="60" cy="172" r="12" ${H}/><circle cx="140" cy="117" r="12" ${H}/><circle cx="236" cy="56" r="12" fill="${G}"/></g><path d="M236 44 V16 L262 24 L236 32" fill="none" stroke="${G}" stroke-width="1.4"/>
<g font-family="Manrope,sans-serif" font-size="10.5" font-weight="700" fill="currentColor" text-anchor="middle"><text x="60" y="202">0-12 mois</text><text x="140" y="148">12-36 mois</text><text x="214" y="90">36-60 mois</text></g></svg>`
};
/* where: [lesson id, visual step index (in the original course), insert before slide index of the ORIGINAL deck] */
window.ACAD_ART_PLACE={c1:[
 ["c1m1l1",0,1,{l:"hero",kick:_("Four failures, one blind spot","Quatre échecs, un même angle mort"),big:_("$174 bn","174 Md$"),sub:_("Lost or paid by Enron, BP, Volkswagen and Facebook, for non-financial risks that were visible in advance.","Perdus ou payés par Enron, BP, Volkswagen et Facebook, pour des risques non financiers visibles à l’avance.")}],
 ["c1m1l1",0,2,{l:"art",art:"iceberg",h:_("What the balance sheet does not show","Ce que le bilan ne montre pas"),p:_("Financial statements show the tip. ESG risks such as fraud, safety, climate and working conditions stay below the waterline until they cost money.","Les états financiers montrent la partie émergée. Les risques ESG, comme la fraude, la sécurité, le climat ou les conditions de travail, restent sous la ligne de flottaison jusqu’à ce qu’ils coûtent.")}],
 ["c1m1l3",1,1,{l:"art",art:"temple",h:_("Three pillars, one foundation","Trois piliers, une même fondation"),p:_("Governance carries the environmental and social pillars: when G gives way, E and S fall with it.","La gouvernance porte l’environnement et le social : quand le G cède, le E et le S tombent avec lui.")}],
 ["c1m1l4",0,1,{l:"art",art:"cascade",h:_("Pressure flows down the chain","La pression descend la chaîne"),p:_("Investors press large groups, which pass their requirements to suppliers such as MegaFab, which pass them on in turn.","Les investisseurs pressent les grands groupes, qui transmettent leurs exigences à des fournisseurs comme MegaFab, qui les répercutent à leur tour.")}],
 ["c1m2l1",1,1,{l:"art",art:"matrix",h:_("A materiality map","Une carte de matérialité"),p:_("Each topic is placed by its importance to the business and to stakeholders. Only those in the top right become priorities.","Chaque sujet est placé selon son importance pour l’entreprise et pour les parties prenantes. Seuls ceux en haut à droite deviennent prioritaires.")}],
 ["c1m2l1",1,2,{l:"hero",kick:_("What the evidence says","Ce que disent les preuves"),big:_("58 %","58 %"),sub:_("of the more than 1,000 studies reviewed by NYU Stern (2021) find a positive link between ESG and financial performance; 8% find a negative one.","des plus de 1 000 études revues par NYU Stern (2021) trouvent un lien positif entre ESG et performance financière ; 8 % un lien négatif.")}],
 ["c1m2l2",0,0,{l:"art",art:"risks5",h:_("Five families of risk","Cinq familles de risques"),p:_("Physical, transition, reputational, regulatory and supply chain: one event usually triggers several at once.","Physique, transition, réputation, réglementaire et chaîne d’approvisionnement : un même événement en déclenche généralement plusieurs.")}],
 ["c1m2l3",0,0,{l:"art",art:"coin",h:_("Two sides of the same decision","Les deux faces d’une même décision"),p:_("The same change, such as the end of combustion engines, threatens one company and rewards another, depending on how prepared each is.","Le même changement, comme la fin des moteurs thermiques, menace une entreprise et en enrichit une autre, selon sa préparation.")}],
 ["c1m3l2",0,0,{l:"art",art:"rating",h:_("A rating is built without you","Une notation se construit sans vous"),p:_("Agencies collect public information, weight it by their own method and produce a score, whether or not the company is consulted.","Les agences collectent l’information publique, la pondèrent selon leur méthode et produisent une note, que l’entreprise soit consultée ou non.")}],
 ["c1m3l2",0,2,{l:"hero",kick:_("How far ESG ratings agree","À quel point les notations ESG concordent"),big:_("0.54","0,54"),sub:_("Average correlation between major ESG raters, against 0.99 between Moody’s and S&P credit ratings (Berg, Kölbel and Rigobon, 2022).","Corrélation moyenne entre les grandes agences ESG, contre 0,99 entre les notations de crédit de Moody’s et S&P (Berg, Kölbel et Rigobon, 2022).")}],
 ["c1m4l3",0,0,{l:"art",art:"roadmap",h:_("Three horizons","Trois horizons"),p:_("Lay the foundations, build credibility, then differentiate: each stage is financed by the one before.","Poser les bases, construire la crédibilité, puis se différencier : chaque étape est financée par la précédente.")}]
]};
})();
/* English versions: the drawings above were labelled in French only. Each drawing becomes {en, fr}. */
(function(){
const EN={"bilan":"balance sheet","fraude":"fraud","sécurité · climat":"safety · climate","conditions de travail":"working conditions",
"GOUVERNANCE":"GOVERNANCE","Investisseurs":"Investors","Grands clients":"Major clients","Fournisseurs":"Suppliers",
"Importance pour l’entreprise →":"Importance to the business →","Parties prenantes →":"Stakeholders →","prioritaires":"priorities",
"Physique":"Physical","Réglementaire":"Regulatory","Chaîne d’appro.":"Supply chain","Réputation":"Reputation","Risque":"Risk",
"Opportunité":"Opportunity","Notation":"Rating","0-12 mois":"0-12 months","12-36 mois":"12-36 months","36-60 mois":"36-60 months"};
const A=window.ACAD_ART||{};
Object.keys(A).forEach(k=>{ const fr=A[k]; if(typeof fr!=="string") return;
  const en=fr.replace(/>([^<]+)</g,(m,t)=>{ const s=t.trim(); return EN[s]?m.replace(s,EN[s]):m; }).replace(/aria-label="([^"]+)"/g,(m,t)=>EN[t]?`aria-label="${EN[t]}"`:m);
  if(en!==fr) A[k]={en,fr}; });
})();
