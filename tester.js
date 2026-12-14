/* Ankaa Academy tester programme: a one-time welcome letter and the tester questionnaire (Profile > Tester questionnaire).
   Loaded after onboard.js; uses the main script's globals (store, S, L, render, modeNow, esc).
   Answers go to Supabase table tester_feedback (tester-feedback.sql) through ACAD_AUTH.sendFeedback.
   To show the letter again to everyone, raise WELCOME_V. To end the programme, set ON=false. */
(function(){
const ON=true, WELCOME_V=1;
const fr=()=>L()==="fr", T=(en,f)=>fr()?f:en;

/* ---------- questions ---------- */
const Q=[
 {id:"device",k:"one",req:1,q:["Which device did you mainly use?","Quel appareil avez-vous surtout utilisé ?"],o:[["Android phone","Téléphone Android"],["iPhone","iPhone"],["Computer","Ordinateur"],["Tablet","Tablette"]]},
 {id:"courses",k:"one",req:1,q:["How many courses have you tried?","Combien de cours avez-vous essayés ?"],o:[["1","1"],["2 to 3","2 à 3"],["4 or more","4 ou plus"]]},
 {id:"overall",k:"scale",req:1,min:1,max:5,q:["Overall, how would you rate the app?","Globalement, quelle note donnez-vous à l’application ?"],ends:[["Poor","Faible"],["Excellent","Excellente"]]},
 {id:"clarity",k:"scale",req:1,min:1,max:5,q:["How clear are the lessons?","Les leçons sont-elles claires ?"],ends:[["Unclear","Peu claires"],["Very clear","Très claires"]]},
 {id:"difficulty",k:"one",req:1,q:["The exercises are…","Les exercices sont…"],o:[["Too easy","Trop faciles"],["About right","Bien dosés"],["Too hard","Trop difficiles"]]},
 {id:"design",k:"scale",req:1,min:1,max:5,q:["How easy is the design to read and use?","Le design est-il facile à lire et à utiliser ?"],ends:[["Hard","Difficile"],["Very easy","Très facile"]]},
 {id:"bugs",k:"one",req:1,q:["Did anything not work or look wrong?","Quelque chose a-t-il mal fonctionné ou mal affiché ?"],o:[["Yes","Oui"],["No","Non"]],more:{when:0,ph:["What happened, and on which screen or course?","Que s’est-il passé, et sur quel écran ou quel cours ?"]}},
 {id:"liked",k:"text",q:["What did you like most?","Qu’avez-vous le plus apprécié ?"],ph:["A course, a feature, the way it explains…","Un cours, une fonction, la façon d’expliquer…"]},
 {id:"improve",k:"text",q:["What should we improve first?","Que devrions-nous améliorer en priorité ?"],ph:["The one change that would help you most","Le changement qui vous aiderait le plus"]},
 {id:"topics",k:"text",q:["Which topics or courses would you like us to add?","Quels sujets ou cours aimeriez-vous que nous ajoutions ?"],ph:["Topics you need for your work","Les sujets dont vous avez besoin au travail"]},
 {id:"nps",k:"scale",req:1,min:0,max:10,q:["How likely are you to recommend Ankaa Academy to a colleague?","Recommanderiez-vous Ankaa Academy à un collègue ?"],ends:[["Not at all","Pas du tout"],["Certainly","Certainement"]]},
 {id:"pay",k:"one",req:1,q:["Would you pay for full access?","Paieriez-vous pour un accès complet ?"],o:[["No","Non"],["Yes, monthly","Oui, au mois"],["Yes, yearly","Oui, à l’année"],["Only for certificates","Seulement pour les certificats"]],more:{when:-1,ph:["How much would feel fair to you?","Quel prix vous semblerait juste ?"],key:"price"}},
 {id:"contact",k:"one",req:1,q:["May we contact you about your answers?","Pouvons-nous vous recontacter au sujet de vos réponses ?"],o:[["Yes","Oui"],["No","Non"]]}
];
const tt=a=>a[fr()?1:0];
const draft=()=>store.get("survey",{a:{},sent:0});
const keep=d=>store.set("survey",d);
let sendState="", missing=[];

/* ---------- styles ---------- */
const css=`
#tstw{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,12,28,.72);opacity:0;transition:opacity .45s}
#tstw.on{opacity:1}
#tstw .tl{position:relative;width:100%;max-width:430px;max-height:100%;overflow:auto;background:#0E1A3A;color:#F1EADB;border-radius:22px;padding:24px 24px 20px;box-shadow:0 30px 80px -30px rgba(0,0,0,.8);transform:translateY(18px) scale(.97);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
#tstw.on .tl{transform:none}
#tstw .tl:before{content:"";position:absolute;inset:9px;border:1px solid rgba(217,180,90,.55);border-radius:15px;pointer-events:none}
#tstw .tl:after{content:"";position:absolute;inset:13px;border:.5px solid rgba(217,180,90,.25);border-radius:12px;pointer-events:none}
#tstw .tl-em{display:block;width:54px;height:54px;margin:0 auto 8px;object-fit:contain}
#tstw .tl-k{font-family:Cinzel,serif;font-size:11px;letter-spacing:.28em;color:#D9B45A;text-align:center;margin:0}
#tstw .tl-rule{display:flex;align-items:center;gap:10px;margin:8px auto 10px;width:70%;color:#D9B45A}
#tstw .tl-rule i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#D9B45A,transparent)}
#tstw .tl-rule b{font-size:9px}
#tstw h2{font-family:"Cormorant Garamond",serif;font-weight:600;font-style:italic;font-size:29px;line-height:1.1;text-align:center;margin:0 0 12px;color:#F6EEDC;letter-spacing:0}
#tstw p.tb{font-family:"Cormorant Garamond",serif;font-size:17px;line-height:1.38;margin:0 0 8px;color:#E4DAC4}
#tstw .tl-note{display:flex;gap:10px;align-items:flex-start;border:1px solid rgba(217,180,90,.4);background:rgba(217,180,90,.08);border-radius:12px;padding:9px 12px;margin:10px 0 4px;font-size:13px;line-height:1.45;color:#EDE3CC}
#tstw .tl-note svg{flex:none;margin-top:2px;color:#D9B45A}
#tstw .tl-sig{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:16px;text-align:right;color:#D9B45A;margin:8px 4px 14px}
#tstw .tl-b{display:grid;gap:9px}
#tstw .tl-b button{all:unset;box-sizing:border-box;text-align:center;cursor:pointer;border-radius:12px;padding:13px;font:600 15px Manrope,sans-serif;min-height:48px}
#tstw .tl-b .tl-go{background:#D9B45A;color:#0E1A3A}
#tstw .tl-b .tl-sv{border:1px solid #D9B45A;color:#D9B45A}
#tstw.cmp .tl{padding:18px 20px 16px}#tstw.cmp .tl-em{width:44px;height:44px}#tstw.cmp h2{font-size:25px;margin-bottom:8px}#tstw.cmp p.tb{font-size:15.5px}#tstw.cmp .tl-b button{padding:11px;min-height:46px}
#tstw .tl-sp{position:absolute;width:5px;height:5px;border-radius:50%;background:#F3D98F;opacity:0;pointer-events:none}
#tstw.on .tl-sp{animation:tlsp 2.2s ease-out forwards}
@keyframes tlsp{0%{opacity:0;transform:translate(0,0) scale(.4)}20%{opacity:.95}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1)}}
@media (prefers-reduced-motion:reduce){#tstw,#tstw .tl{transition:none}#tstw .tl-sp{display:none}}
.tsv-card{display:flex;gap:14px;align-items:center;margin-top:14px;border:1.5px solid var(--gold);background:linear-gradient(135deg,rgba(217,180,90,.14),transparent 60%)}
.tsv-card .tsv-ic{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--navy);color:var(--gold)}
.tsv-q{margin:0 0 12px}
.tsv-q h3{font-size:15.5px;margin:0 0 10px;line-height:1.35}
.tsv-q .req{color:var(--bad);margin-left:3px}
.tsv-q.miss{outline:2px solid var(--bad);outline-offset:4px;border-radius:12px}
.tsv-sc{display:flex;gap:6px;flex-wrap:wrap}
.tsv-sc button{all:unset;box-sizing:border-box;cursor:pointer;min-width:44px;min-height:44px;flex:1 0 44px;display:grid;place-items:center;border-radius:10px;border:1.5px solid var(--line);font-weight:700;font-size:15px;color:var(--ink);background:var(--surface)}
.tsv-sc button.on{background:var(--navy);border-color:var(--navy);color:#F4EFE4}
[data-theme=night] .tsv-sc button.on{background:var(--gold);border-color:var(--gold);color:#0E1A3A}
.tsv-ends{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-top:6px}
.tsv-ta{width:100%;box-sizing:border-box;min-height:84px;resize:vertical;margin-top:4px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);padding:10px 12px;font:15px/1.45 Montserrat,sans-serif}
`;
function addCss(){ if(document.getElementById("tstcss")) return; const s=document.createElement("style"); s.id="tstcss"; s.textContent=css; document.head.appendChild(s); }

/* ---------- welcome letter ---------- */
function welcome(force){
  if(!force&&store.get("testerWelV",0)>=WELCOME_V) return;
  if(document.getElementById("tstw")) return;
  addCss();
  const el=document.createElement("div"); el.id="tstw"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true"); el.setAttribute("aria-labelledby","tstwh");
  const sp=Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2,r=110+(i%3)*40;return `<i class="tl-sp" style="left:50%;top:70px;--dx:${Math.round(Math.cos(a)*r)}px;--dy:${Math.round(Math.sin(a)*r*.7)}px;animation-delay:${(.15+i*.04).toFixed(2)}s"></i>`}).join("");
  el.innerHTML=`<div class="tl">${sp}
   <img class="tl-em" src="assets/ankaa-emblem.png" alt="">
   <p class="tl-k">${T("TESTER PREVIEW","VERSION TESTEUR")}</p>
   <div class="tl-rule"><i></i><b>◆</b><i></i></div>
   <h2 id="tstwh">${T("Welcome, dear tester","Bienvenue, cher testeur")}</h2>
   <p class="tb">${T("Thank you for helping us test Ankaa Academy. We built it with one aim: to be the place where professionals learn the skills they need, in the best way possible.","Merci de nous aider à tester Ankaa Academy. Nous l’avons conçue avec un seul objectif : être le lieu où les professionnels apprennent les compétences dont ils ont besoin, de la meilleure façon possible.")}</p>
   <p class="tb">${T("We put our hearts into every lesson, and we are counting on you to tell us what works and what does not. Your feedback will shape the experience for everyone who comes after you.","Nous avons mis tout notre cœur dans chaque leçon, et nous comptons sur vous pour nous dire ce qui fonctionne et ce qui ne fonctionne pas. Vos retours façonneront l’expérience de tous ceux qui viendront après vous.")}</p>
   <div class="tl-note"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg><span>${T("A short questionnaire is waiting for you in <b>Profile</b>, under <b>Tester questionnaire</b>. It takes about five minutes.","Un court questionnaire vous attend dans <b>Profil</b>, sous <b>Questionnaire testeur</b>. Il prend environ cinq minutes.")}</span></div>
   <p class="tl-sig">${T("The Ankaa Academy team","L’équipe Ankaa Academy")}</p>
   <div class="tl-b"><button class="tl-go" data-tstw="go">${T("Start learning","Commencer à apprendre")}</button><button class="tl-sv" data-tstw="sv">${T("Open the questionnaire","Ouvrir le questionnaire")}</button></div></div>`;
  document.body.appendChild(el);
  const t=el.querySelector(".tl"), fit=()=>{ if(t.scrollHeight>t.clientHeight+1) el.classList.add("cmp"); }; fit(); setTimeout(fit,60); try{ document.fonts&&document.fonts.ready.then(fit); }catch(e){}
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("on")));
  try{ if(S.hap&&navigator.vibrate) navigator.vibrate(18); }catch(e){}
  const close=sv=>{ store.set("testerWelV",WELCOME_V); el.classList.remove("on"); setTimeout(()=>el.remove(),400); if(sv) open(); };
  el.addEventListener("click",e=>{const b=e.target.closest("[data-tstw]"); if(b) close(b.dataset.tstw==="sv");});
  setTimeout(()=>{const b=el.querySelector(".tl-go"); b&&b.focus();},500);
}
function ready(){
  if(document.getElementById("acadAuth")||document.getElementById("welc")||document.getElementById("tstw")) return false;
  if(window.ACAD_AUTH&&!ACAD_AUTH.ready&&!STAGING) return false;
  if(!store.get("welcomed",false)) return false;
  if(S.sub&&["lesson","quiz","exam"].includes(S.sub.type)) return false;
  return true;
}
let tries=0; const timer=setInterval(()=>{ tries++; if(!ON||store.get("testerWelV",0)>=WELCOME_V||tries>600){clearInterval(timer);return;} if(ready()){clearInterval(timer); setTimeout(()=>{ if(ready()) welcome(); else tries=0; },600);} },1500);

/* ---------- Profile card ---------- */
function card(){
  if(!ON) return ""; addCss();
  const d=draft(), n=Object.keys(d.a).filter(k=>Q.some(q=>q.id===k)).length;
  const sub=d.sent?T("Sent. Thank you, you can still update your answers.","Envoyé. Merci, vous pouvez encore modifier vos réponses."):n?T(`In progress: ${n} of ${Q.length} answered`,`En cours : ${n} réponses sur ${Q.length}`):T("About five minutes. Your answers shape the next version.","Environ cinq minutes. Vos réponses orientent la prochaine version.");
  return `<button class="card crow tsv-card" data-tsv="open"><span class="tsv-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></span><div class="crow-b"><div class="num muted">${T("TESTERS","TESTEURS")}</div><h3>${T("Tester questionnaire","Questionnaire testeur")}</h3><div class="muted" style="font-size:13px">${sub}</div></div><span style="color:var(--gold);font-size:20px" aria-hidden="true">›</span></button>`;
}

/* ---------- questionnaire screen ---------- */
function open(){ sendState=""; missing=[]; S.sub={type:"survey"}; if(location.hash!=="#profile") location.hash="profile"; else render(); window.scrollTo(0,0); }
function view(){
  addCss(); const d=draft(), a=d.a;
  const qs=Q.map((q,i)=>{
    const head=`<h3>${i+1}. ${tt(q.q)}${q.req?`<span class="req" aria-hidden="true">*</span>`:""}</h3>`;
    let body="";
    if(q.k==="one") body=`<div class="fchips">${q.o.map((o,j)=>`<button class="fchip ${a[q.id]===o[0]?"on":""}" data-tsvq="${q.id}" data-v="${esc(o[0])}">${esc(tt(o))}</button>`).join("")}</div>`;
    if(q.k==="scale"){ const r=[]; for(let v=q.min;v<=q.max;v++) r.push(`<button class="${a[q.id]===v?"on":""}" data-tsvq="${q.id}" data-n="${v}" aria-label="${v}">${v}</button>`); body=`<div class="tsv-sc">${r.join("")}</div><div class="tsv-ends"><span>${esc(tt(q.ends[0]))}</span><span>${esc(tt(q.ends[1]))}</span></div>`; }
    if(q.k==="text") body=`<textarea class="tsv-ta" data-tsvt="${q.id}" placeholder="${esc(tt(q.ph))}" aria-label="${esc(tt(q.q))}">${esc(a[q.id]||"")}</textarea>`;
    if(q.more){ const key=q.more.key||q.id+"_detail", show=q.more.when<0?!!a[q.id]:a[q.id]===q.o[q.more.when][0]; if(show) body+=`<textarea class="tsv-ta" style="margin-top:10px" data-tsvt="${key}" placeholder="${esc(tt(q.more.ph))}" aria-label="${esc(tt(q.more.ph))}">${esc(a[key]||"")}</textarea>`; }
    return `<div class="card tsv-q ${missing.includes(q.id)?"miss":""}" id="tsvq-${q.id}">${head}${body}</div>`;
  }).join("");
  const msg=sendState==="busy"?T("Sending…","Envoi…"):sendState==="ok"?T("Thank you. Your answers have been sent to the Ankaa Academy team.","Merci. Vos réponses ont été envoyées à l’équipe Ankaa Academy."):sendState==="err"?T("Your answers could not be sent right now. They are kept on this device: try again later.","Vos réponses n’ont pas pu être envoyées pour l’instant. Elles sont gardées sur cet appareil : réessayez plus tard."):sendState==="out"?T("Sign in to send your answers. They are kept on this device until then.","Connectez-vous pour envoyer vos réponses. Elles restent sur cet appareil d’ici là."):missing.length?T(`Answer the ${missing.length} question${missing.length>1?"s":""} marked in red first.`,`Répondez d’abord ${missing.length>1?`aux ${missing.length} questions marquées`:"à la question marquée"} en rouge.`):"";
  return `<div class="wrap"><button class="btn line" data-tsv="back" style="width:auto;margin:14px 0 6px">‹ ${T("Profile","Profil")}</button>
   <div class="herotop"><div><div class="num muted">${T("TESTERS","TESTEURS")}</div><h1>${T("Tester questionnaire","Questionnaire testeur")}</h1></div></div>
   <p class="muted" style="margin:6px 0 16px">${T("Thank you for taking five minutes. Questions marked * need an answer; the others are optional but very welcome.","Merci de prendre cinq minutes. Les questions marquées * sont obligatoires ; les autres sont facultatives mais très utiles.")}</p>
   ${qs}
   ${msg?`<p role="status" style="margin:4px 0 12px;font-weight:600;color:${sendState==="ok"?"var(--ok)":sendState==="busy"?"var(--muted)":"var(--bad)"}">${msg}</p>`:""}
   <button class="btn gold" data-tsv="send" style="margin:4px 0 28px" ${sendState==="busy"?"disabled":""}>${d.sent?T("Send my updated answers","Envoyer mes réponses mises à jour"):T("Send my answers","Envoyer mes réponses")}</button></div>`;
}
function send(){
  const d=draft(); missing=Q.filter(q=>q.req&&(d.a[q.id]===undefined||d.a[q.id]==="")).map(q=>q.id);
  if(missing.length){ sendState=""; render(false); const f=document.getElementById("tsvq-"+missing[0]); f&&f.scrollIntoView({behavior:"smooth",block:"center"}); return; }
  if(!window.ACAD_AUTH||!ACAD_AUTH.sendFeedback||!ACAD_AUTH.ready){ sendState="out"; render(false); return; }
  sendState="busy"; render(false);
  ACAD_AUTH.sendFeedback(Object.assign({},d.a,{_app:"academy",_v:1}),L()).then(()=>{ const x=draft(); x.sent=Date.now(); keep(x); sendState="ok"; render(false); },e=>{ console.warn("[academy] feedback",e&&e.message); sendState="err"; render(false); });
}
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-tsv],[data-tsvq]"); if(!b) return; e.preventDefault();
  if(b.dataset.tsv==="open") return open();
  if(b.dataset.tsv==="back"){ S.sub=null; render(); return; }
  if(b.dataset.tsv==="send") return send();
  if(b.dataset.tsvq){ const d=draft(), id=b.dataset.tsvq, v=b.dataset.n!==undefined?Number(b.dataset.n):b.dataset.v; d.a[id]=(d.a[id]===v)?undefined:v; if(d.a[id]===undefined) delete d.a[id]; keep(d); missing=missing.filter(m=>m!==id); if(sendState!=="busy") sendState=""; render(false); }
});
document.addEventListener("input",e=>{ const t=e.target; if(!t||!t.dataset||!t.dataset.tsvt) return; const d=draft(); if(t.value.trim()) d.a[t.dataset.tsvt]=t.value.slice(0,2000); else delete d.a[t.dataset.tsvt]; keep(d); });

window.ACAD_TESTER={on:ON,card,view,open,welcome};
})();
