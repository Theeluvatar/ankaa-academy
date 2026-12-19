/* Engraved illustrations (style B1) for course ai5, AI Visual Content. Same style and placement mechanism as
   courses/art-i9.js. Case: Brightwater × Verdel (supplier carousel and video). Inner labels: font size 10 or more, short
   words, inside the frame. */
(function(){
const _=(en,fr)=>({en,fr});
const sw='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const H='fill="url(#hatch)"';
const G="#B7791F";
const P='style="fill:var(--engpaper,#FBF6EE)"';
const T='font-family="Manrope,sans-serif" font-weight="700" fill="currentColor"';
const PT='font-family="Manrope,sans-serif" font-weight="700" fill="#FBF6EE"';
const BI=(f,en,fr)=>({en:f(en),fr:f(fr)});
const two=(x,y,a,b,extra)=>`<text x="${x}" y="${y}"${extra||""}>${a}</text>${b?`<text x="${x}" y="${y+13}"${extra||""}>${b}</text>`:""}`;

/* Parts of an image prompt, on a 4:5 frame */
const frame=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="20" width="136" height="170" ${P}/></g>
<rect x="48" y="28" width="120" height="44" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 3"/>
<g ${sw}><rect x="62" y="122" width="50" height="30" ${P}/><path d="M112 130 h18 l10 12 v10 h-28 Z" ${P}/><circle cx="76" cy="156" r="6" ${P}/><circle cx="128" cy="156" r="6" ${P}/></g>
<circle cx="150" cy="96" r="9" fill="${G}"/><path d="M48 170 H168" stroke="currentColor" stroke-width="1"/>
<g ${T} font-size="10"><text x="190" y="40">${t.comp}</text><text x="190" y="54" font-weight="600">${t.comp2}</text><text x="190" y="100">${t.pal}</text><text x="190" y="132">${t.sub}</text><text x="190" y="146" font-weight="600">${t.sub2}</text>${two(190,172,t.st1,t.st2)}</g>
<text x="108" y="54" text-anchor="middle" ${T} font-size="10" fill="${G}">${t.txt}</text></svg>`;

/* Eight slides, one family */
const family=t=>{let o="";for(let i=0;i<8;i++){const x=30+(i%4)*62,y=38+Math.floor(i/4)*68;o+=`<g ${sw}><rect x="${x}" y="${y}" width="52" height="58" rx="3" ${i==0?`fill="${G}" stroke="${G}"`:P}/></g><circle cx="${x+40}" cy="${y+14}" r="5" fill="${i==0?"#FBF6EE":G}"/><path d="M${x+8} ${y+44} h30" stroke="${i==0?"#FBF6EE":"currentColor"}" stroke-width="1.4"/>`;}
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">${o}
<g ${T} font-size="10" text-anchor="middle"><text x="56" y="28" fill="${G}">${t.ref}</text><text x="150" y="190">${t.cap}</text></g></svg>`;};

/* A consent record */
const consent=t=>{const L=[t.a,t.b,t.c,t.d];
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="46" y="20" width="214" height="170" ${P}/></g>
<path d="M254 20 h6 v170 h-6 Z" ${H}/>
${L.map((l,i)=>{const y=50+i*28;return `<rect x="62" y="${y-10}" width="13" height="13" fill="${G}"/><path d="M65 ${y-3} l3 3 l6 -7" fill="none" stroke="#FBF6EE" stroke-width="1.6"/><text x="84" y="${y+1}" ${T} font-size="10">${l}</text>`;}).join("")}
<path d="M66 164 c10 -12 18 4 26 -6 s16 4 26 -4 s12 6 24 -2" fill="none" stroke="${G}" stroke-width="1.6"/>
<path d="M62 170 H240" stroke="currentColor" stroke-width=".8"/>
<text x="148" y="184" text-anchor="middle" ${T} font-size="10">${t.sig}</text></svg>`;};

/* Three layers of transparency */
const layers=t=>`<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}><rect x="40" y="30" width="130" height="100" rx="4" ${P}/></g>
<g fill="currentColor"><circle cx="105" cy="68" r="12"/><path d="M85 100 q20 -26 40 0 Z"/></g>
<rect x="42" y="108" width="126" height="16" fill="${G}"/>
<text x="105" y="120" text-anchor="middle" ${PT} font-size="10">${t.lab}</text>
<g ${sw}><path d="M188 60 h104 v26 h-104 Z"/><path d="M188 104 h104 v26 h-104 Z"/></g>
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"><path d="M170 73 H188 M170 117 H188"/></g>
<g ${T} font-size="10" text-anchor="middle"><text x="240" y="77">C2PA</text><text x="240" y="121">${t.pf}</text><text x="105" y="152">${t.l1}</text><text x="240" y="152">${t.l2}</text><text x="240" y="50">${t.l3}</text></g></svg>`;

/* The axis that started at 4 % */
const axis=t=>{const bars=(x0,base,g)=>{const Y=v=>160-(v-base)*(base?13:9);return `<g ${sw}><rect x="${x0}" y="${Y(12)}" width="30" height="${160-Y(12)}" ${g?`fill="${G}" stroke="${G}"`:P}/><rect x="${x0+40}" y="${Y(6)}" width="30" height="${160-Y(6)}" ${P}/></g>`;};
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
${bars(40,4,0)}${bars(186,0,1)}
<path d="M24 160 H130 M170 160 H276" ${sw}/>
<path d="M150 24 V180" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="4 3"/>
<path d="M120 160 l6 -6 M124 160 l6 -6" stroke="currentColor" stroke-width="1"/>
<g ${T} font-size="10" text-anchor="middle"><text x="55" y="176">12 %</text><text x="95" y="176">6 %</text><text x="201" y="176">12 %</text><text x="241" y="176">6 %</text>${two(84,30,t.a1,t.a2)}${two(230,30,t.b1,t.b2,` fill="${G}"`)}</g></svg>`;};

/* Four accessibility checks */
const access=t=>{const X=i=>42+i*72;
return `<svg viewBox="0 0 300 210" role="img" aria-label="${t.alt}">
<g ${sw}>${[0,1,2,3].map(i=>`<rect x="${X(i)-28}" y="62" width="56" height="48" rx="5" ${P}/>`).join("")}</g>
<text x="${X(0)}" y="92" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="13" fill="${G}">alt</text>
<g ${sw}><rect x="${X(1)-18}" y="72" width="36" height="24"/></g><rect x="${X(1)-14}" y="90" width="28" height="4" fill="${G}"/>
<rect x="${X(2)-18}" y="72" width="36" height="28" fill="currentColor"/><rect x="${X(2)-12}" y="80" width="24" height="12" fill="${G}"/>
<text x="${X(3)}" y="92" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="14" fill="currentColor">Aa</text>
<g ${T} font-size="10" text-anchor="middle">${[t.a,t.b,t.c,t.d].map((l,i)=>{const p=l.split("|");return two(X(i),132,p[0],p[1]||"");}).join("")}</g></svg>`;};

window.ACAD_ART=Object.assign(window.ACAD_ART||{},{
 ai5frame:BI(frame,{alt:"A 4:5 frame with a delivery truck as subject, a gold sun for palette and mood, and an empty gold-dashed area kept free for text",comp:"composition:",comp2:"4:5, room for text",pal:"palette and mood",sub:"subject:",sub2:"a delivery truck",st1:"style:",st2:"name the medium",txt:"space for text"},{alt:"Un cadre 4:5 avec un camion de livraison comme sujet, un soleil doré pour la palette et l’ambiance, et une zone en pointillés dorés laissée libre pour le texte",comp:"composition :",comp2:"4:5, place pour le texte",pal:"palette et ambiance",sub:"sujet :",sub2:"un camion de livraison",st1:"style :",st2:"nommer le médium",txt:"place pour le texte"}),
 ai5family:BI(family,{alt:"Eight slides of the same family; the first, approved one in gold is used as the reference for the other seven",ref:"approved first slide",cap:"same style block and palette on every slide"},{alt:"Huit visuels de la même famille ; le premier, validé, en or, sert de référence aux sept autres",ref:"premier visuel validé",cap:"même bloc de style et palette sur chaque visuel"}),
 ai5consent:BI(consent,{alt:"A consent record with four ticked items, scope, duration, script approval and disclosure, signed in gold",a:"scope: project, channels",b:"duration, and how to withdraw",c:"every line approved",d:"how it is labelled",sig:"signed by the person"},{alt:"Un accord écrit avec quatre points cochés, portée, durée, validation du script et mention, signé en or",a:"portée : projet, canaux",b:"durée, et comment retirer",c:"chaque phrase validée",d:"comment c’est signalé",sig:"signé par la personne"}),
 ai5layers:BI(layers,{alt:"A video frame with a visible gold label saying the presenter is AI-generated, plus C2PA content credentials and a platform label",lab:"AI-generated",pf:"platform label",l1:"visible label",l2:"",l3:"content credentials"},{alt:"Une image de vidéo avec une mention dorée visible indiquant que le présentateur est généré par IA, plus des identifiants de contenu C2PA et une mention de plateforme",lab:"généré par IA",pf:"mention plateforme",l1:"mention visible",l2:"",l3:"identifiants de contenu"}),
 ai5axis:BI(axis,{alt:"The same two results, 12 and 6 percent, drawn twice: with the axis starting at 4 percent the first bar looks four times taller; drawn from zero in gold, twice as tall",a1:"axis from 4 %:",a2:"looks 4 times taller",b1:"from zero:",b2:"twice as tall"},{alt:"Les mêmes deux résultats, 12 et 6 %, dessinés deux fois : avec un axe qui part de 4 %, la première barre paraît quatre fois plus haute ; depuis zéro, en or, deux fois",a1:"axe à partir de 4 % :",a2:"4 fois plus haut",b1:"depuis zéro :",b2:"deux fois plus haut"}),
 ai5access:BI(access,{alt:"Four tiles: alt text, captions, contrast with a solid panel, and real text instead of text baked into an image",a:"alt text|",b:"captions|",c:"contrast|",d:"real text|"},{alt:"Quatre tuiles : texte alternatif, sous-titres, contraste avec un fond uni, et vrai texte plutôt que du texte incrusté dans l’image",a:"texte|alternatif",b:"sous-titres|",c:"contraste|",d:"vrai texte|"})
});

window.ACAD_ART_PLACE=Object.assign(window.ACAD_ART_PLACE||{},{ai5:[
 ["ai5m1l1",0,2,{l:"art",art:"ai5frame",h:_("Brief the image like a photographer","Briefer l’image comme un photographe"),p:_("Say the subject and what it is doing, name a medium rather than an artist, set the framing and a 4:5 ratio with room for text, and give the brand palette and mood.","Dire le sujet et ce qu’il fait, nommer un médium plutôt qu’un artiste, fixer le cadrage et un format 4:5 avec de la place pour le texte, et donner la palette de la marque et l’ambiance.")}],
 ["ai5m1l2",0,1,{l:"art",art:"ai5family",h:_("One approved slide sets the rest","Un visuel validé guide les autres"),p:_("Reuse the same style, palette and composition wording on every slide, feed the approved first slide back as a reference, and edit one area at a time instead of regenerating.","Réutiliser les mêmes mots de style, de palette et de composition sur chaque visuel, redonner le premier visuel validé comme référence, et modifier une zone à la fois au lieu de tout régénérer.")}],
 ["ai5m2l1",0,2,{l:"art",art:"ai5consent",h:_("Her face, her voice, her signature","Son visage, sa voix, sa signature"),p:_("The CEO’s avatar is made only with her written consent: which project and channels, for how long and how to withdraw, every line approved, and how the video is labelled.","L’avatar de la PDG n’est créé qu’avec son accord écrit : quel projet et quels canaux, pour combien de temps et comment le retirer, chaque phrase validée, et comment la vidéo est signalée.")}],
 ["ai5m2l2",0,1,{l:"art",art:"ai5layers",h:_("Say it on screen, and in the file","Le dire à l’écran, et dans le fichier"),p:_("A visible label on screen and in the caption, C2PA content credentials kept when exporting, and the platform’s own AI label. Since 2 August 2026 the EU AI Act requires deepfakes to be disclosed.","Une mention visible à l’écran et dans la légende, des identifiants de contenu C2PA conservés à l’export, et la mention IA de la plateforme. Depuis le 2 août 2026, l’AI Act européen impose de signaler les hypertrucages.")}],
 ["ai5m3l1",0,2,{l:"art",art:"ai5axis",h:_("Start the axis at zero","Faire partir l’axe de zéro"),p:_("Pilot suppliers cut emissions 12 %, the others 6 %. With the axis starting at 4 %, the first bar looked four times taller. Drawn from zero, twice as much looks twice as much.","Les fournisseurs pilotes ont réduit leurs émissions de 12 %, les autres de 6 %. Avec un axe partant de 4 %, la première barre paraissait quatre fois plus haute. Depuis zéro, deux fois plus paraît deux fois plus.")}],
 ["ai5m3l2",0,1,{l:"art",art:"ai5access",h:_("For the people who cannot see it","Pour ceux qui ne le voient pas"),p:_("Alt text that says what an image means, captions checked for names and figures, text on a solid panel for contrast, and real text rather than text baked into the image.","Un texte alternatif qui dit ce que l’image signifie, des sous-titres vérifiés pour les noms et les chiffres, du texte sur un fond uni pour le contraste, et du vrai texte plutôt que du texte incrusté.")}]
]});
})();
