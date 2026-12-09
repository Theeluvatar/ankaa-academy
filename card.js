/* Card of the day: lives on a signpost in the garden, opens full screen with a 3D flip. Uses the main script's globals. */
(function(){
const fr=()=>L()==="fr", T=(en,f)=>fr()?f:en;
function collect(){ const cd=todayCard(); S.cardDay=today(); if(cd) S.coll=Object.assign({},S.coll,{[today()]:cd.id});
  if(!(S.cardLog||[]).includes(today())) S.cardLog=(S.cardLog||[]).concat(today()).slice(-400);
  save(); try{ sfx("flip"); setTimeout(()=>sfx("reveal",(cd||{}).r||1),260); setTimeout(()=>sfx("coin"),900); }catch(e){} addPts(2,"+2 "+xt("leaves")); }
function backHTML(){ const h=dailyCard(cur()); return h; }
function burst(host){ const n=18; let s=""; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, d=110+Math.random()*70;
  s+=`<i style="--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--d:${(Math.random()*.15).toFixed(2)}s;--s:${(.6+Math.random()*.8).toFixed(2)}"></i>`; }
  host.insertAdjacentHTML("beforeend",`<div class="cv-burst">${s}</div>`); setTimeout(()=>{const b=host.querySelector(".cv-burst"); b&&b.remove();},1400); }
function open(){
  if(document.getElementById("cardov")) return; const cd=todayCard(); if(!cd) return;
  const done=S.cardDay===today(), set=tx(SETN[cd.dom]);
  const o=document.createElement("div"); o.id="cardov"; o.className=modeNow(); o.setAttribute("role","dialog"); o.setAttribute("aria-label",xt("daily"));
  o.innerHTML=`<button class="cv-x" aria-label="${T("Close","Fermer")}">×</button>
   <div class="cv-k">${done?T("Card of the day","Carte du jour"):T("A card is waiting for you","Une carte vous attend")}</div>
   <div class="cv-stage"><div class="cv-card ${done?"flipped":""}">
     <button class="cv-front d-${cd.dom}" ${done?'tabindex="-1"':""} aria-label="${xt("dailytap")}"><span class="cv-frame"></span><span class="cv-shine"></span><b>?</b><span class="cv-set">${esc(set)} · ${stars(cd.r)} ${esc(tx(RAR[cd.r]))}</span></button>
     <div class="cv-back">${done?backHTML():""}</div></div></div>
   <div class="cv-hint">${done?"":T("Tap the card to flip it","Touchez la carte pour la retourner")}</div>
   <button class="cv-go" ${done?"":"hidden"}>${T("Back to the garden","Retour au jardin")}</button>`;
  document.body.appendChild(o); requestAnimationFrame(()=>o.classList.add("on"));
  const card=o.querySelector(".cv-card"), back=o.querySelector(".cv-back");
  const close=()=>{ o.classList.remove("on"); setTimeout(()=>{o.remove(); render(false);},320); document.removeEventListener("keydown",kd); };
  const kd=e=>{ if(e.key==="Escape") close(); }; document.addEventListener("keydown",kd);
  o.querySelector(".cv-x").onclick=e=>{e.stopPropagation();close();}; o.querySelector(".cv-go").onclick=e=>{e.stopPropagation();close();};
  o.querySelector(".cv-front").onclick=e=>{ e.stopPropagation(); if(card.classList.contains("flipped")) return;
    collect(); back.innerHTML=backHTML(); card.classList.add("flipped"); burst(o.querySelector(".cv-stage"));
    o.querySelector(".cv-k").textContent=T("New card","Nouvelle carte"); o.querySelector(".cv-hint").textContent="";
    setTimeout(()=>{ const g=o.querySelector(".cv-go"); g.hidden=false; g.focus(); },900); };
  // buttons inside the revealed card (listen, quiz, collection) go through the main handler; refresh the card after
  back.addEventListener("click",e=>{ if(e.target.closest("[data-coll]")){ setTimeout(()=>{o.remove();},0); return; } setTimeout(()=>{ back.innerHTML=backHTML(); },30); });
}
window.ACAD_CARD={open};
})();
