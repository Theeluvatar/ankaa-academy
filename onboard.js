/* Ankaa Academy onboarding: presentation (3 screens), 3 test questions, personal path, guided tour (4 stops), first-time tips.
   Loaded after the main script; uses its globals (store, S, L, LIVE, save, render, modeNow, lessonsOf, go). */
(function(){
const fr=()=>L()==="fr", T=(en,f)=>fr()?f:en;
const HP='<defs><pattern id="whp" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" stroke-width=".6"/></pattern></defs>';
const g='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
const ART=[
()=>`<svg viewBox="0 0 240 170" class="wo-art" aria-hidden="true">${HP}<circle cx="120" cy="84" r="62" ${g}/><circle cx="120" cy="84" r="56" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M120 28v112M64 84h112" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M84 122h72" ${g}/><path d="M92 128h56" fill="none" stroke="currentColor" stroke-width=".6"/><path d="M120 122C119 104 121 90 120 74" ${g}/><path d="M120 96C108 96 94 88 90 72c14 0 27 8 30 24z" ${g} fill="url(#whp)"/><path d="M120 84c3-15 15-25 32-26-2 17-15 26-32 26z" ${g} fill="url(#whp)"/><path d="M120 96c-8-6-15-11-24-20M120 84c8-6 16-13 26-21" fill="none" stroke="currentColor" stroke-width=".7"/><circle cx="120" cy="66" r="3" fill="none" class="ac" stroke-width="1.3"/><g class="ac-t" font-family="Manrope,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle"><text x="120" y="18">${T("SUSTAINABILITY","DURABILITÉ")}</text><text x="120" y="162">SUPPLY CHAIN</text><text x="30" y="88">ISO</text><text x="212" y="88">${T("AI","IA")}</text></g></svg>`,
()=>`<svg viewBox="0 0 240 170" class="wo-art" aria-hidden="true">${HP}<rect x="40" y="30" width="120" height="120" rx="10" ${g}/><rect x="60" y="20" width="120" height="120" rx="10" ${g} class="wo-bgf"/><rect x="80" y="10" width="120" height="120" rx="10" ${g} class="wo-bgf"/><path d="M96 40h88M96 52h70" fill="none" stroke="currentColor" stroke-width=".8"/><rect x="96" y="66" width="88" height="22" rx="5" fill="url(#whp)" stroke="currentColor" stroke-width=".8"/><circle cx="110" cy="108" r="8" fill="none" class="ac" stroke-width="1.4"/><path d="M106 108l3 3 6-6" fill="none" class="ac" stroke-width="1.4"/><path d="M124 108h50" fill="none" stroke="currentColor" stroke-width=".8"/></svg>`,
()=>`<svg viewBox="0 0 240 170" class="wo-art" aria-hidden="true">${HP}<rect x="30" y="22" width="180" height="120" rx="6" ${g}/><rect x="38" y="30" width="164" height="104" rx="3" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M70 60h100M84 76h72M92 90h56" fill="none" stroke="currentColor" stroke-width=".8"/><circle cx="176" cy="122" r="22" fill="url(#whp)" class="ac" stroke-width="1.4"/><circle cx="176" cy="122" r="14" class="ac wo-bgf" stroke-width="1"/><path d="M164 142l-6 22 10-6 6 8 2-20M188 142l6 22-10-6-6 8" fill="none" class="ac" stroke-width="1.2"/></svg>`];
const PRES=[
 [["Ankaa Academy","Ankaa Academy"],["The skills companies are looking for now.","Les compétences que les entreprises cherchent maintenant."],["50 short courses in sustainability, ISO standards, supply chain, energy and AI. In English and French, on your phone.","50 cours courts en durabilité, normes ISO, supply chain, énergie et IA. En français et en anglais, sur votre téléphone."]],
 [["The method","La méthode"],["One idea per screen, then you practise.","Une idée par écran, puis on s’exerce."],["Lessons of 5 to 10 minutes, an exercise after each idea, and a running company case to apply what you learn. Designed by the consultants of Ankaa Partners.","Des leçons de 5 à 10 minutes, un exercice après chaque notion et une entreprise fil rouge pour appliquer ce que vous apprenez. Conçu par les consultants d’Ankaa Partners."]],
 [["What you get","À la clé"],["A certificate for every course you pass.","Un certificat pour chaque cours réussi."],["Your garden grows with every lesson. Pass the final exam and earn a certificate you can share on LinkedIn.","Votre jardin grandit à chaque leçon. Réussissez l’examen final et obtenez un certificat à partager sur LinkedIn."]]];
const Q=[
 {big:["$174 bn","174 Md$"],q:["Enron, BP, Volkswagen, Facebook. Were these losses foreseeable?","Enron, BP, Volkswagen, Facebook. Ces pertes étaient-elles prévisibles ?"],o:[["No, they were unforeseeable accidents","Non, c’étaient des accidents imprévisibles"],["Yes, the warning signs were there","Oui, les signaux étaient là"]],a:1,
  e:["Fraud, safety, working conditions: ESG risks were visible long before they reached the balance sheet. Reading them is what you will learn here.","Fraude, sécurité, conditions de travail : des risques ESG visibles bien avant d’apparaître au bilan. C’est ce que vous apprendrez à lire."]},
 {big:["ISO 9001","ISO 9001"],q:["What does an ISO 9001 certificate attest?","Qu’atteste un certificat ISO 9001 ?"],o:[["That the company’s products are of high quality","Que les produits de l’entreprise sont de grande qualité"],["That its quality management system meets the standard","Que son système de management de la qualité respecte la norme"]],a:1,
  e:["ISO 9001 certifies a management system, not a product. A distinction many buyers miss.","ISO 9001 certifie un système de management, pas un produit. Une nuance que beaucoup d’acheteurs ignorent."]},
 {big:["AI","IA"],q:["An AI assistant cites a report with a precise page number. Can that source be invented?","Un assistant IA cite un rapport avec un numéro de page précis. Cette source peut-elle être inventée ?"],o:[["No, a precise reference shows it is real","Non, une référence précise prouve qu’elle existe"],["Yes, models can invent credible sources","Oui, les modèles peuvent inventer des sources crédibles"]],a:1,
  e:["A language model produces plausible text, not verified facts. Checking every source is part of the job.","Un modèle de langage produit du texte plausible, pas des faits vérifiés. Vérifier chaque source fait partie du métier."]}];
const DOM={sus:[["Sustainability","Durabilité"],["ESG, reporting, climate","ESG, reporting, climat"],["ESG specialist","Spécialiste ESG"],["c1","g1"]],
 sc:[["Supply chain","Supply chain"],["Responsible sourcing, planning","Achats responsables, planification"],["Responsible supply chain","Supply chain responsable"],["sc","sd"]],
 ai:[["Artificial intelligence","Intelligence artificielle"],["LLMs at work, AI for ESG","LLM au travail, IA pour l’ESG"],["AI at work","L’IA au travail"],["ai1","ai"]],
 opex:[["Operational excellence","Excellence opérationnelle"],["Lean Six Sigma","Lean Six Sigma"],["Lean Six Sigma","Lean Six Sigma"],["lw","ly"]],
 iso:[["ISO standards","Normes ISO"],["Management systems, ISO 9001","Systèmes de management, ISO 9001"],["ISO management systems","Systèmes de management ISO"],["i0","i9"]],
 ene:[["Climate & energy","Climat et énergie"],["Climate science, renewables","Science du climat, renouvelables"],["Climate and energy","Climat et énergie"],["e1","e2"]]};
const GOAL={cert:["Earn a certificate","Obtenir un certificat"],work:["Apply it at work","L’appliquer au travail"],disc:["Discover the field","Découvrir le domaine"]};
const IC={sus:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',sc:'<rect x="3" y="9" width="7" height="6" rx="3"/><rect x="14" y="9" width="7" height="6" rx="3"/><path d="M10 12h4"/>',ai:'<circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><path d="M7.6 8.4l3.2 7M16.4 8.4l-3.2 7M8 7h8"/>',opex:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',iso:'<path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6z"/><path d="M9 12l2 2 4-4"/>',ene:'<path d="M13 2L5 13h6l-1 9 8-12h-6z"/>'};
const ic=k=>`<i class="wc-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg></i>`;
const tt=a=>a[fr()?1:0];
const NSTEP=9;

function start(){
  let step=0, ans={}, dom=null, goal="cert", mins=10;
  const el=document.createElement("div"); el.id="welc"; el.className=modeNow(); document.body.appendChild(el);
  const score=()=>Q.filter((q,i)=>ans[i]===q.a).length;
  function path(){ const d=DOM[dom]||DOM.sus, ids=d[3].filter(id=>LIVE[id]); const min=ids.reduce((s,id)=>s+lessonsOf(LIVE[id]).reduce((a,l)=>a+(+l.min||8),0),0);
    return {d,ids,weeks:Math.max(1,Math.ceil(min/(mins*7)))}; }
  function draw(){
    const dots=Array.from({length:NSTEP},(_,i)=>`<i class="${i<=step?"on":""}"></i>`).join("");
    let body="", foot="", next=T("Next","Suivant");
    if(step<3){ const p=PRES[step]; body=`<div class="wo-pres">${ART[step]()}<div class="wc-kick">${tt(p[0])}</div><h2>${tt(p[1])}</h2><p class="wc-p">${tt(p[2])}</p></div>`;
      foot=`<button class="wc-go" data-wn="1">${step<2?next:T("Test my knowledge","Tester mes connaissances")}</button>`; }
    else if(step<6){ const i=step-3, q=Q[i], a=ans[i], done=a!=null;
      body=`<div class="wc-kick">${T(`Question ${i+1} of 3`,`Question ${i+1} sur 3`)}</div><div class="wo-big">${tt(q.big)}</div><h2 class="wo-q">${tt(q.q)}</h2>
       ${q.o.map((o,k)=>`<button class="wc-opt wo-o ${done?(k===q.a?"ok":k===a?"no":"dim"):""}" data-wa="${k}" ${done?"disabled":""}><div><b>${tt(o)}</b></div>${done&&k===q.a?'<span class="wo-tk">✓</span>':""}</button>`).join("")}
       ${done?`<div class="wo-ex"><b>${a===q.a?T("Well spotted.","Bien vu."):T("Not quite.","Pas tout à fait.")}</b> ${tt(q.e)}</div>`:""}`;
      foot=`<button class="wc-go" data-wn="1" ${done?"":"disabled"}>${i<2?T("Next question","Question suivante"):T("Build my path","Construire mon parcours")}</button>`; }
    else if(step===6){ body=`<div class="wc-kick">${T(`${score()} out of 3 · your path`,`${score()} sur 3 · votre parcours`)}</div><h2>${T("What would you like to learn first?","Par quoi voulez-vous commencer ?")}</h2><div class="wo-dom">
       ${Object.keys(DOM).map(k=>`<button class="wc-opt ${dom===k?"sel":""}" data-wd="${k}">${ic(k)}<div><b>${tt(DOM[k][0])}</b><span>${tt(DOM[k][1])}</span></div><i class="wc-tick"></i></button>`).join("")}</div>`;
      foot=`<button class="wc-go" data-wn="1" ${dom?"":"disabled"}>${next}</button>`; }
    else if(step===7){ body=`<div class="wc-kick">${T("Your path","Votre parcours")}</div><h2>${T("Your goal and your pace","Votre objectif et votre rythme")}</h2>
       ${Object.keys(GOAL).map(k=>`<button class="wc-opt ${goal===k?"sel":""}" data-wg="${k}"><div><b>${tt(GOAL[k])}</b></div><i class="wc-tick"></i></button>`).join("")}
       <div class="wc-kick" style="margin:18px 0 10px">${T("Time per day","Temps par jour")}</div><div class="wo-pace">${[5,10,20].map(m=>`<button class="wc-opt ${mins===m?"sel":""}" data-wm="${m}"><b>${m} min</b></button>`).join("")}</div>`;
      foot=`<button class="wc-go" data-wn="1">${T("See my path","Voir mon parcours")}</button>`; }
    else { const P=path(), c0=LIVE[P.ids[0]], c1=LIVE[P.ids[1]];
      body=`<div class="wc-kick">${T("Your path is ready","Votre parcours est prêt")}</div><h2>${tt(P.d[2])}</h2>
       <div class="wo-pills"><span>${P.ids.length} ${T("courses","cours")}</span><span>≈ ${P.weeks} ${T(P.weeks>1?"weeks":"week",P.weeks>1?"semaines":"semaine")}</span><span>${mins} min/${T("day","jour")}</span></div>
       <div class="wo-path">
        ${c0?`<div class="wo-ps now"><span class="wo-pn">1</span><div><b>${esc(tx(c0.t))}</b><span>${T("Start today","Commencez aujourd’hui")} · ${lessonsOf(c0).length} ${T("lessons","leçons")}</span></div></div>`:""}
        ${c1?`<div class="wo-ps"><span class="wo-pn">2</span><div><b>${esc(tx(c1.t))}</b><span>${T("Next","Ensuite")} · ${lessonsOf(c1).length} ${T("lessons","leçons")}</span></div></div>`:""}
        <div class="wo-ps"><span class="wo-pn">🎓</span><div><b>${T("Ankaa Academy certificates","Certificats Ankaa Academy")}</b><span>${goal==="cert"?T("Your goal, shareable on LinkedIn","Votre objectif, partageable sur LinkedIn"):T("One per course passed, shareable on LinkedIn","Un par cours réussi, partageable sur LinkedIn")}</span></div></div></div>`;
      foot=`<button class="wc-go" data-wn="1">${T("Let’s go","C’est parti")}</button>`; }
    el.innerHTML=`<div class="wc-top"><div class="wc-dots">${dots}</div><div class="wo-tr"><button class="wo-lang" data-wl="${fr()?"en":"fr"}" aria-label="${fr()?"English":"Français"}">${fr()?"EN":"FR"}</button>${step<8?`<button class="wc-skip" data-wskip="1">${T("Skip","Passer")}</button>`:""}</div></div><div class="wc-body"><div class="wc-pane">${body}</div></div><div class="wc-foot">${foot}</div>`;
  }
  function finish(full){
    store.set("welcomed",true);
    if(dom){ const P=path(); store.set("ints",[dom]); store.set("path",{dom,goal,mins,ids:P.ids}); if(P.ids[0]) S.course=P.ids[0]; }
    save(); el.classList.remove("on"); setTimeout(()=>el.remove(),420); go("home"); render(false);
    setTimeout(()=>tour(),full?700:900);
  }
  el.addEventListener("click",e=>{ e.stopPropagation(); const b=e.target.closest("button"); if(!b||b.disabled) return; const d=b.dataset;
    try{ sfx&&sfx("tap"); }catch(_){}
    if(d.wl){ S.lang=d.wl; save(); render(false); draw(); }
    else if(d.wa!=null){ const i=step-3; ans[i]=+d.wa; try{ sfx&&sfx(ans[i]===Q[i].a?"ok":"no"); }catch(_){} draw(); }
    else if(d.wd){ dom=d.wd; draw(); }
    else if(d.wg){ goal=d.wg; draw(); }
    else if(d.wm){ mins=+d.wm; draw(); }
    else if(d.wskip){ finish(false); }
    else if(d.wn){ if(step<NSTEP-1){ step++; draw(); el.querySelector(".wc-body").scrollTop=0; } else finish(true); }
  });
  draw(); requestAnimationFrame(()=>el.classList.add("on"));
}

/* Guided tour: 4 stops on the home screen */
const STOPS=[
 [".gscene .gtree",["Your garden","Votre jardin"],["Each course is a plant. Every lesson you finish makes it grow, from seed to tree.","Chaque cours est une plante. Chaque leçon terminée la fait grandir, de la graine à l’arbre."]],
 [".campcard",["Your next lesson","Votre prochaine leçon"],["It is always here. One tap and you pick up where you left off.","Elle est toujours ici. Un tap et vous reprenez là où vous vous êtes arrêté."]],
 [".gscene .gcard",["The card of the day","La carte du jour"],["A new card waits on this post every day: tap it to flip it and add it to your collection.","Chaque jour, une nouvelle carte vous attend sur ce poteau : touchez-la pour la retourner et l’ajouter à votre collection."]],
 ['[data-go="profile"]',["Your profile","Votre profil"],["Your certificates, your settings, and this tour if you want to see it again.","Vos certificats, vos réglages, et cette visite si vous voulez la revoir."]]];
function vis(sel){ return [...document.querySelectorAll(sel)].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(x).visibility!=="hidden";}); }
function tour(){
  if(document.getElementById("wtour")) return; let i=0;
  const o=document.createElement("div"); o.id="wtour"; document.body.appendChild(o);
  const end=()=>{ store.set("toured",true); o.remove(); window.removeEventListener("resize",place); };
  function place(){
    let s=STOPS[i], t=vis(s[0]); while(!t&&i<STOPS.length-1){ i++; s=STOPS[i]; t=vis(s[0]); } if(!t){ end(); return; }
    const r=t.getBoundingClientRect(), pad=8, vh=innerHeight, last=i===STOPS.length-1;
    const top=Math.max(8,r.top-pad), h=Math.min(r.height+pad*2, vh-16), below=top+h+190<vh;
    o.innerHTML=`<div class="wt-hole" style="top:${top}px;left:${Math.max(6,r.left-pad)}px;width:${Math.min(innerWidth-12,r.width+pad*2)}px;height:${h}px"></div>
     <div class="wt-bub" role="dialog" aria-live="polite" style="${below?`top:${top+h+12}px`:top>200?`bottom:${vh-top+12}px`:`bottom:16px`}"><div class="wt-k">${i+1} ${T("of","sur")} ${STOPS.length}</div><b>${tt(s[1])}</b><p>${tt(s[2])}</p>
     <div class="wt-act"><button data-wt="skip">${last?"":T("Skip","Passer")}</button><button class="go" data-wt="next">${last?T("Done","Terminer"):T("Next","Suivant")} →</button></div></div>`;
  }
  function show(){ const t=vis(STOPS[i][0]); if(t&&t.scrollIntoView){ const r=t.getBoundingClientRect(); if(r.top<60||r.bottom>innerHeight-200) t.scrollIntoView({block:"center"}); } setTimeout(place,t?260:0); }
  o.addEventListener("click",e=>{ const b=e.target.closest("[data-wt]"); if(!b) return; e.stopPropagation();
    if(b.dataset.wt==="skip"||i===STOPS.length-1){ end(); return; } i++; show(); });
  window.addEventListener("resize",place); show();
}

/* First-time tips, once per kind of screen */
const TIPS={deck:["Swipe left, or tap ›, to move from one idea to the next.","Faites glisser vers la gauche, ou touchez ›, pour passer d’une idée à l’autre."],
 mind:["Tap each branch to open it. Explore them all to continue.","Touchez chaque branche pour la déplier. Explorez-les toutes pour continuer."],
 mcq:["Pick one answer, then check it. The explanation follows.","Choisissez une réponse, puis validez. L’explication s’affiche ensuite."],
 multi:["Several answers can be right. Select all that apply.","Plusieurs réponses peuvent être justes. Cochez toutes celles qui conviennent."],
 sort:["Tap a card, then the column it belongs to. You can change it before checking.","Touchez une carte, puis la colonne où elle va. Vous pouvez corriger avant de valider."],
 match:["Tap an item on the left, then the one that matches it on the right.","Touchez un élément à gauche, puis celui qui lui correspond à droite."],
 order:["Move the items until they are in the right order, then check.","Déplacez les éléments pour les remettre dans le bon ordre, puis validez."],
 spot:["Tap the passage that is a problem.","Touchez le passage qui pose problème."],
 num:["Do the calculation, enter the result, then check.","Faites le calcul, entrez le résultat, puis validez."],
 fill:["Tap the words offered to fill in the blanks.","Touchez les mots proposés pour compléter les blancs."]};
function tipCheck(){
  const old=document.getElementById("wtip"); if(old) old.remove();
  if(!S.sub||S.sub.type!=="lesson"||!store.get("welcomed",false)) return; if(document.querySelector("[data-start]")) return;
  let st; try{ st=curStep().st; }catch(e){ return; } if(!st) return;
  const k=st.k==="vis"?(st.v==="mind"?"mind":"deck"):st.k; if(!TIPS[k]) return; const seen=store.get("tips",{}); if(seen[k]) return;
  const b=document.createElement("div"); b.id="wtip"; b.setAttribute("role","status");
  b.innerHTML=`<b>${T("First time?","Première fois ?")}</b> ${tt(TIPS[k])}<button>${T("Got it","Compris")}</button>`;
  b.querySelector("button").onclick=ev=>{ ev.stopPropagation(); seen[k]=1; store.set("tips",seen); b.remove(); };
  const anc=[...document.querySelectorAll(".deckctl,.actbar")].map(x=>x.getBoundingClientRect()).filter(r=>r.height>0&&r.top>innerHeight*.4).reduce((m,r)=>Math.min(m,r.top),innerHeight-96);
  b.style.bottom=Math.max(12,innerHeight-anc+10)+"px";
  document.body.appendChild(b);
}
window.ACAD_ONBOARD={start,tour,tipCheck};
try{ if(!store.get("welcomed",false)&&!Object.keys(S.done||{}).length) start(); }catch(e){}
})();
/* Test version: ?demo=intro|tour|tips|endm|endc|esg opens the screen directly */
try{ const d=new URLSearchParams(location.search).get("demo"); if(d&&typeof STAGING!=="undefined"&&STAGING&&typeof runDemo==="function"){ if(d!=="intro") store.set("welcomed",true); setTimeout(()=>{ const w=document.getElementById("welc"); if(w&&d!=="intro") w.remove(); if(d!=="intro"||!w) runDemo(d); },1200); } }catch(e){}
