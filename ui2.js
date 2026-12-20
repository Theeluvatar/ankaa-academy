/* "New look" layer (app shell). Sits on top of the classic design and changes nothing underneath:
   same data, same click handlers (data-lesson, data-quiz, data-exam, data-open, data-go).
   On by default on the test version only; off on live until approved. Profile > Design switches it.
   To remove completely: delete this file, ui2.css and their two tags in index.html. */
(function(){
"use strict";
const KEY="ankaaAcad_ui";
const pref=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
const isTest=/\/staging\//.test(location.pathname)||location.protocol==="file:";
const on=(window.ACAD_UI||pref()||"new")==="new"; /* new look is the default everywhere since 18 Dec 2026; isTest kept for reference */
const fr=()=>L()==="fr";
const w=(en,f)=>fr()?f:en;
function setUI(v){try{localStorage.setItem(KEY,v)}catch(e){} location.reload();}
function switchCard(){
  return `<div class="card ui2-switch" style="margin-top:12px"><div class="num muted">${w("Design","Design")}</div><div class="fchips">
    <button class="fchip ${on?"on":""}" data-ui="new">${w("New look","Nouveau")}</button><button class="fchip ${on?"":"on"}" data-ui="classic">${w("Classic look","Classique")}</button></div></div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ui]"); if(b){e.stopPropagation(); setUI(b.dataset.ui);}},true);

const classicProfile=viewProfile;
if(!on){ { viewProfile=function(){const h=classicProfile(), i=h.indexOf('<h2 class="sec">'); return i<0?h+switchCard():h.slice(0,i)+switchCard()+h.slice(i);}; render(false);} return; }

document.documentElement.classList.add("ui2");
const reduce=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const f1=n=>Math.round(n*10)/10;

/* ---------- icons ---------- */
const SUN=`<svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true"><path d="M4 14a7 7 0 0 1 14 0z" fill="#F2A93B"/><path d="M1 17h20M11 1v3M2.5 6l2.3 2M19.5 6l-2.3 2" stroke="#F2A93B" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const LEAF2=`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C3 9 10 3 21 3c0 11-6 18-17 17z" fill="#4CC07A"/><path d="M5 19 15 9" stroke="#1F7A4C" stroke-width="2" stroke-linecap="round"/></svg>`;
const TAB={home:'<path d="M3 21h18M12 21v-9"/><path d="M12 13C11 7 7 5 3 6c1 5 4 7 9 7zM12 11c1-6 5-8 9-7-1 5-4 7-9 7z" fill="currentColor"/>',
  mycourses:'<rect x="4" y="3" width="13" height="17" rx="2"/><path d="M8 22h11a2 2 0 0 0 2-2V7M10.5 7.5v7M7.5 11h6"/>',
  explore:'<circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor"/>',
  profile:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3.2" fill="currentColor"/><path d="M6 19c2-5 10-5 12 0"/>'};
function ico(n,c,a){
  if(n==="sprout") return `<path d="M0 14V0" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M0 2C-2-9-10-12-17-10-15-1-8 3 0 2zM0-1C1-13 10-17 18-15 16-4 9 0 0-1z" fill="${c}"/>`;
  if(n==="drop") return `<path d="M0-16C6-7 11-1 11 5A11 11 0 0 1-11 5C-11-1-6-7 0-16z" fill="${c}"/><path d="M-6 6q1 6 6 6" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(n==="bloom"){let s="";for(let i=0;i<6;i++)s+=`<ellipse cy="-10" rx="6.5" ry="9.5" fill="${c}" transform="rotate(${i*60})"/>`; return s+`<circle r="6" fill="${a}"/>`;}
  if(n==="check") return `<path d="M-13 1l9 9 17-19" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="M0 15V3" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M0-15C10-8 11 3 0 8-11 3-10-8 0-15z" fill="${c}"/><path d="M0 9C-9 10-12 3-12-2-5-1-1 3 0 9zM0 9C9 10 12 3 12-2 5-1 1 3 0 9z" fill="${a}"/>`;
}

/* ---------- header, tab bar ---------- */
function chrome(){
  const brand=document.querySelector("header .brand");
  if(brand&&!brand.querySelector(".u2lock")) brand.insertAdjacentHTML("beforeend",`<span class="u2lock"><img class="em nt" src="assets/ui2/em-light.png" alt=""><img class="em dy" src="assets/ui2/em-dark.png" alt=""><span class="u2wm"><img class="nt" src="assets/ui2/wm-light.png" alt="Ankaa"><img class="dy" src="assets/ui2/wm-dark.png" alt="Ankaa"><span class="u2ac"><i></i><b>ACADEMY</b><i></i></span></span></span>`);
  const tools=document.querySelector("header .tools"); if(!tools) return;
  let st=document.getElementById("u2streak");
  if(!st){ tools.insertAdjacentHTML("afterbegin",`<button id="u2streak" class="u2chip" data-gcard="1"></button>`); st=document.getElementById("u2streak"); }
  const n=dailyStreak(); st.innerHTML=SUN+"<b>"+n+"</b>"; st.setAttribute("aria-label",w("Card of the day, streak ","Carte du jour, série ")+n);
  document.getElementById("ptsBadge").innerHTML=LEAF2+"<b>"+nf(S.pts)+"</b>";
  const nav=document.querySelector("nav.tabs");
  if(nav&&!nav.querySelector(".u2pill")){
    nav.insertAdjacentHTML("afterbegin",'<i class="u2pill" aria-hidden="true"></i>');
    nav.querySelectorAll("button[data-go]").forEach(b=>{const s=b.querySelector("svg"); if(s&&TAB[b.dataset.go]) s.innerHTML=TAB[b.dataset.go];});
  }
  if(nav){const bs=[...nav.querySelectorAll("button[data-go]")].filter(b=>b.offsetParent!==null), a=bs.find(b=>b.classList.contains("on")), p=nav.querySelector(".u2pill");
    if(a){p.style.opacity=1; p.style.width=a.offsetWidth+"px"; p.style.transform=`translateX(${a.offsetLeft}px)`;} else p.style.opacity=0;}
}

/* ---------- garden: one meadow that grows upward along a path, with a pole for the daily card ---------- */
function seeded(s){return function(){s=(s*16807)%2147483647; return (s-1)/2147483646;};}
const lf=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5.5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
/* one size scale for every stage: seed, sprout, young plant, tree, flowering tree */
function plant(st){
  if(st===0) return `<ellipse cy="-27" rx="7" ry="5" fill="#C99A5B" transform="rotate(-20 0 -27)"/>`;
  if(st===1) return `<path d="M0-25V-40" stroke="#2F8F5B" stroke-width="4" stroke-linecap="round"/>`+lf(-9,-42,28,"#4CC07A")+lf(9,-44,-28,"#6BD98F");
  if(st===2) return `<path d="M0-25V-58" stroke="#2F8F5B" stroke-width="4" stroke-linecap="round"/>`+lf(-10,-38,26,"#4CC07A")+lf(10,-45,-26,"#6BD98F")+lf(-9,-53,30,"#6BD98F")+lf(8,-59,-34,"#4CC07A");
  return `<rect x="-3.5" y="-52" width="7" height="28" rx="3" fill="#7A5230"/><circle cy="-60" r="21" fill="#3E9C55"/><circle cx="-5" cy="-65" r="15" fill="#5DBB63"/>`+(st===4?[[-13,-66],[4,-75],[13,-58],[-3,-53],[10,-70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#FFB3C4"/>`).join(""):"");
}
const stageOf=(c)=>{const g=growth(c),n=nDone(c); return g>=1?4:n===0?0:g<.34?1:g<.67?2:3;};
const soil=`<ellipse rx="44" ry="13" fill="#8A5A36"/><ellipse cy="-2" rx="37" ry="9" fill="#70472A"/>`;
const tree=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".9"><rect x="-4" y="-18" width="8" height="20" rx="3" fill="#8E6A4C"/><circle cy="-32" r="20" fill="${b}"/><circle cx="-5" cy="-37" r="13" fill="${a}"/></g>`;
function lines(t,max){ const out=[""]; t.split(" ").forEach(x=>{const k=out.length-1; if(!out[k]) out[k]=x; else if((out[k]+" "+x).length<=max) out[k]+=" "+x; else out.push(x);});
  if(out.length>2){out.length=2; out[1]=out[1].slice(0,max-1)+"…";} return out.map(l=>l.length>max+2?l.slice(0,max)+"…":l); }
function scene(all){
  const night=modeNow()==="night", R=seeded(7), W=411;
  const fin=all.filter(x=>x.id!==cur().id&&pct(x)>=100), orch=fin.length>=2, planted=orch?all.filter(x=>!fin.includes(x)):all, n=planted.length;
  const vh=Math.round(innerHeight*W/Math.min(innerWidth,480));
  const rows=Math.max(2,n+1), G0=120, G=92, X0=-420, X1=831, topY=orch?455:340;
  const H0=topY+G0+(rows-2)*G+335, H=Math.max(vh,H0), base=H-335, sc=H0>vh-32?Math.max(.72,(vh-32)/H0):1, VW=W/sc, VX=-(VW-W)/2;
  const far=night?"#1D4A52":"#A9DB86", near=night?"#163E46":"#93CF70", white=night?"#7F93C4":"#fff", ink=night?"#DCE5FF":"#1F4A2E";
  let o="";
  if(night){
    o+=`<defs><linearGradient id="u2n" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0A1230"/><stop offset="1" stop-color="#1B3A66"/></linearGradient></defs><rect x="${X0}" width="${X1-X0}" height="${H}" fill="url(#u2n)"/>`;
    for(let i=0;i<40;i++) o+=`<circle class="u2tw" style="animation-delay:-${f1(R()*4)}s" cx="${f1(R()*(X1-X0)+X0)}" cy="${f1(R()*170+60)}" r="${[1,1,1.5,2][i%4]}" fill="#fff"/>`;
    o+=`<path d="M356 96a26 26 0 1 0 11 40 21 21 0 0 1-11-40z" fill="#FFE29A"/>`;
  } else o+=`<rect x="${X0}" width="${X1-X0}" height="${H}" fill="#BFE6F5"/><circle class="u2glow" cx="345" cy="116" r="40" fill="#FFD45C" opacity=".3"/><circle cx="345" cy="116" r="26" fill="#FFD45C"/><g class="u2cloud" fill="#fff"><ellipse cx="90" cy="104" rx="36" ry="11"/><ellipse cx="104" cy="95" rx="19" ry="13"/><ellipse cx="240" cy="166" rx="28" ry="9"/></g>`;
  o+=`<path d="M${X0} ${H}V240H0Q100 190 210 232T411 215H${X1}V${H}z" fill="${far}"/><path d="M${X0} ${H}V300H0Q180 262 411 300H${X1}V${H}z" fill="${near}"/><path d="M${X0} 246H${X1}M${X0} 256H${X1}" stroke="${white}" stroke-width="4"/>`;
  for(let x=X0+6;x<X1;x+=22) o+=`<path d="M${x-4} 264v-24l4-6 4 6v24z" fill="${white}"/>`;
  const tg=night?["#2F6F6A","#245A5C"]:["#86C28A","#6FAF78"];
  o+=tree(38,240,1,...tg)+tree(78,236,.7,...tg)+tree(372,232,1.05,...tg);
  let d=`M205 ${H}`; for(let y=H-90,i=0;y>300;y-=118,i++) d+=` S${i%2?150:262} ${y+40} 205 ${y-40}`;
  o+=`<path d="${d}" stroke="${night?"#31507E":"#F1DDB0"}" stroke-width="40" fill="none" stroke-linecap="round" opacity="${night?.6:1}"/>`;
  o+=`<g pointer-events="none">`; for(let i=0;i<rows*11;i++){const x=f1(R()*(X1-X0)+X0),y=f1(R()*(H-330)+310);
    o+=night?(i%3?"":`<g class="u2fly" style="animation-delay:-${f1(R()*6)}s"><circle cx="${x}" cy="${y}" r="2" fill="#FFE29A"/></g>`):`<g transform="translate(${x} ${y})"><path d="M0 0v7" stroke="#4E9447" stroke-width="1.5"/><circle r="3.2" fill="${["#fff","#FFD45C","#FF9FB2","#C9B6FF"][i%4]}"/></g>`;}
  o+="</g>";
  for(let i=rows-1;i>=0;i--){
    const left=i<2||i%2===1, x=left?92:318, y=i===0?base:base-G0-(i-1)*G;
    if(i<n){ const c=planted[i], name=lines(tx(c.short||c.t),22), sub=`${nDone(c)}/${lessonsOf(c).length}`, th=name.length*13+19, wd=Math.max(...name.map(l=>l.length*6.6),40)+22;
      o+=`<g class="u2tree" data-open="${c.id}" role="button" tabindex="0" aria-label="${esc(tx(c.t))} · ${sub}" transform="translate(${x} ${y})"><rect x="-60" y="-100" width="120" height="${th+116}" fill="transparent"/>${soil}<g transform="scale(1.25) translate(0 22)"><g class="u2grow">${plant(stageOf(c))}</g></g><g transform="translate(0 15)"><rect x="${-wd/2}" width="${wd}" height="${th}" rx="12" fill="#fff"/>${name.map((l,k)=>`<text y="${14+k*13}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#162546">${esc(l)}</text>`).join("")}<text y="${14+name.length*13}" text-anchor="middle" font-size="10" font-weight="800" fill="#6C7890">${sub}</text></g></g>`;
    } else o+=`<g class="u2plot" data-go="explore" role="button" tabindex="0" transform="translate(${x} ${y})"><rect x="-55" y="-48" width="110" height="86" fill="transparent"/><ellipse rx="44" ry="13" fill="#9C6B43" opacity=".75"/><path d="M-30-3h60M-33 4h66" stroke="#70472A" stroke-width="2" stroke-linecap="round" opacity=".6"/><circle cy="-22" r="15" fill="#fff"/><path d="M-6-22h12M0-28v12" stroke="#B9861B" stroke-width="3" stroke-linecap="round"/><text y="30" text-anchor="middle" font-size="11" font-weight="900" fill="${ink}">${w("Plant a course","Planter un cours")}</text></g>`;
  }
  if(orch){ const show=fin.slice(0,15), lab=w("Your orchard","Votre verger"), cnt=fin.length;
    const ft=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="24" ry="6" fill="#000" opacity=".15"/><rect x="-5" y="-24" width="10" height="26" rx="4" fill="#7A5230"/><circle cy="-44" r="27" fill="${night?"#1F5A5C":"#2F8F4E"}"/><circle cx="-7" cy="-51" r="19" fill="${night?"#2E7A72":"#52B55F"}"/><circle cx="9" cy="-52" r="5" fill="#F2BE45"/><circle cx="-12" cy="-38" r="5" fill="#F2BE45"/><circle cx="8" cy="-33" r="4.5" fill="#F2BE45"/></g>`;
    o+=`<g class="u2orch" data-go="mycourses" role="button" tabindex="0" aria-label="${lab} · ${cnt}"><rect x="14" y="262" width="383" height="96" rx="44" fill="${night?"#123C46":"#7DBE5C"}"/>`;
    show.forEach((c,i)=>{const r=Math.floor(i/8); o+=ft(46+(i%8)*45+(r?22:0),300+r*36,.42);});
    o+=`<g transform="translate(205 366)"><rect x="-122" y="-24" width="244" height="46" rx="14" fill="#1F3A6B" stroke="#F2BE45" stroke-width="2.5"/><text y="-5" text-anchor="middle" style="font:700 16px 'Cormorant Garamond',serif" fill="#F2BE45">${lab}</text><text y="12" text-anchor="middle" style="font:800 10px Manrope,sans-serif" fill="#fff">${cnt} ${w("courses completed · tap to see them","cours terminés · touchez pour les voir")}</text></g></g>`; }
  if(todayCard()){ const done=S.cardDay===today(), lab=w("Card of the day","Carte du jour");
    o+=`<g class="u2post ${done?"done":""}" data-gcard="1" role="button" tabindex="0" aria-label="${lab}" transform="translate(284 ${base+24})"><rect x="-55" y="-140" width="120" height="178" fill="transparent"/><ellipse rx="26" ry="7" fill="#000" opacity=".18"/><rect x="-6" y="-128" width="12" height="130" rx="4" fill="#8A5A36"/><rect x="-6" y="-128" width="4" height="130" rx="2" fill="#A8744A"/><circle cy="-132" r="8" fill="#F2BE45"/><path d="M0-112h44" stroke="#70472A" stroke-width="6" stroke-linecap="round"/><path d="M0-92 22-112" stroke="#70472A" stroke-width="4"/><g class="u2swing"><path d="M18-110v10M42-110v10" stroke="#B9861B" stroke-width="2"/><g transform="translate(30 -100)"><rect x="-23" width="46" height="60" rx="8" fill="${done?"#FBF6EA":"#1F3A6B"}" stroke="#F2BE45" stroke-width="3"/><text y="42" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="34" font-weight="700" fill="${done?"#2E9E6B":"#F2BE45"}">${done?"✓":"?"}</text></g></g><g transform="translate(8 14)"><rect x="-56" width="112" height="22" rx="11" fill="#1F3A6B"/><text y="15" text-anchor="middle" font-size="11" font-weight="900" fill="#FFE29A">${lab}</text></g></g>`; }
  return `<svg class="u2scene" viewBox="${VX} 0 ${VW} ${H}" role="group" aria-label="${w("Your garden","Votre jardin")}">${o}</svg>`;
}
const classicHome=viewHome;
/* Brahim, 18 Dec 2026: keep the classic garden for now; set OLD_GARDEN=false to bring the path garden back */
const OLD_GARDEN=true;
viewHome=function(){
  if(OLD_GARDEN) return classicHome();
  try{
    const c=cur(), nl=nextLesson(c);
    const planted=Object.values(LIVE).filter(x=>x&&x.modules&&(x.id===c.id||(nDone(x)>0&&!(S.hid||{})[x.id]))).sort((a,b)=>(b.id===c.id)-(a.id===c.id));
    const grown=planted.reduce((a,x)=>a+nDone(x),0);
    return `<div class="u2home">${scene(planted)}
      <div class="u2title"><h1>${w("Your garden","Votre jardin")}</h1><p>${planted.length} ${w(planted.length>1?"courses planted":"course planted",planted.length>1?"cours plantés":"cours planté")} · ${grown} ${w(grown===1?"lesson done":"lessons done",grown===1?"leçon terminée":"leçons terminées")}</p></div>
      <div class="u2dock"><div class="u2dt"><small>${esc(tx(c.short||c.t))}</small>${nl?`<b>${esc(tx(nl.l.t))}<span> · ${nl.l.min} ${t("min")}</span></b>`:`<b>${w("Course complete","Cours terminé")}</b>`}</div>
      <button class="btn gold u2cta u2next" ${nl?`data-lesson="${nl.m.id}:${nl.l.id}"`:`data-cert="1"`}>${nl?(nDone(c)?w("Keep growing","Continuer à grandir"):w("Plant the first leaf","Planter la première feuille")):t("cert_open")}</button></div></div>`;
  }catch(e){ console.error("ui2 home",e); return classicHome(); }
};

/* ---------- each course's own drawing, cropped to a thumbnail ---------- */
const thumb=c=>coverSVG(c.id,domOf(c)).replace('viewBox="0 0 360 160"','viewBox="194 18 168 136"');
const TILEART={sus:"c1",std:"c2",sc:"sl",ai:"ai1",iso:"i9",opex:"lg",ene:"jt"};
const motif=k=>`<svg class="u2motif" viewBox="194 18 168 136" aria-hidden="true">${MOTIF[TILEART[k]]||""}</svg>`;

const DOMS={sus:"#27795E",std:"#8E3A5C",sc:"#A8651C",ai:"#4A59BE",iso:"#177389",opex:"#7A49AE",ene:"#B4532A"};
const domOf=c=>DOMAIN[c.id]||"sus";
const row=(c)=>`<button class="u2g u2li" data-open="${c.id}"><span class="u2thumb">${thumb(c)}</span><span class="u2tx"><b>${esc(tx(c.t))}</b><small>${lessonsOf(c).length} ${t("lessonsW")}${nDone(c)?` · ${pct(c)}%`:""}</small></span><em>›</em></button>`;

/* ---------- Explore: themes first ---------- */
const classicExplore=viewExplore;
viewExplore=function(){
  try{
    const f=S.exf||"all", all=browseCourses(), keys=Object.keys(DOMS);
    const search=`<input type="search" id="u2q" class="u2g u2search" placeholder="${xt("search")}" aria-label="${xt("search")}" autocomplete="off"><div id="u2res" hidden></div>`;
    let body;
    if(f==="all"){
      const next=all.filter(c=>!nDone(c)&&c.id!==cur().id).sort((a,b)=>(domOf(b)===domOf(cur()))-(domOf(a)===domOf(cur()))).slice(0,3);
      body=`<div class="u2doms">${keys.map((k,i)=>`<button class="u2dom" data-exf="${k}" style="background:${DOMS[k]}"><b>${xt(k)}</b><small>${all.filter(c=>domOf(c)===k).length} ${w("courses","cours")}</small>${motif(k)}</button>`).join("")}<button class="u2dom u2az" data-exf="az"><b>${w("All courses","Tous les cours")}</b><small>${all.length} ${w("courses, A to Z","cours, de A à Z")}</small><span class="u2azgo" aria-hidden="true">›</span></button></div>
        <h2 class="u2h">${w("Good next step for you","Une bonne suite pour vous")}</h2><div class="u2rows">${next.map(row).join("")}</div>`;
    } else if(f==="az"){
      const az=all.slice().sort((a,b)=>tx(a.t).localeCompare(tx(b.t),L()==="fr"?"fr":"en",{sensitivity:"base"}));
      body=`<button class="u2pillbtn" data-exf="all">‹ ${w("All themes","Tous les thèmes")}</button><h2 class="u2h">${w("All courses, A to Z","Tous les cours, de A à Z")}</h2><div class="u2rows">${az.map(row).join("")}</div>`;
    } else {
      body=`<button class="u2pillbtn" data-exf="all">‹ ${w("All themes","Tous les thèmes")}</button><h2 class="u2h" style="color:${DOMS[f]}">${xt(f)}</h2><div class="u2rows">${all.filter(c=>domOf(c)===f).map(row).join("")||`<p class="muted">${t("soon")}</p>`}</div>`;
    }
    return `<div class="u2page u2wide u2ex"><h1>${xt("explore_h")}</h1><p class="u2sub">${all.length} ${w("courses. Each one plants a new seed.","cours. Chacun plante une nouvelle graine.")}</p>${search}<div id="u2body">${body}</div></div>`;
  }catch(e){ console.error("ui2 explore",e); return classicExplore(); }
};
const fold=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
document.addEventListener("input",e=>{
  if(e.target.id!=="u2q") return;
  const q=fold(e.target.value.trim()), res=document.getElementById("u2res"), body=document.getElementById("u2body");
  res.hidden=!q; body.hidden=!!q; if(!q) return;
  // match from the start of a word, titles first
  const starts=x=>(" "+fold(x).replace(/[^a-z0-9]+/g," ")).includes(" "+q.replace(/[^a-z0-9]+/g," "));
  const hit=[...browseCourses().filter(c=>starts(tx(c.t))),...browseCourses().filter(c=>!starts(tx(c.t))&&starts(tx(c.d)))];
  res.innerHTML=hit.length?hit.map(row).join(""):`<p class="muted">${xt("nores")}</p>`;
});

/* ---------- badges (all worked out from saved progress, nothing new is stored) ---------- */
function bestRun(){ const d=[...new Set(S.cardLog||[])].sort(); let best=0,n=0,prev=null;
  d.forEach(k=>{const at=Date.parse(k); n=prev!==null&&Math.round((at-prev)/864e5)===1?n+1:1; prev=at; best=Math.max(best,n);}); return best; }
const ART={
  leaf:'<path d="M-15 13C-17-6-4-17 17-17 17 3 5 15-15 13z" fill="#fff"/><path d="M-13 12 6-6" stroke="C" stroke-width="3" stroke-linecap="round"/>',
  bloom:[0,72,144,216,288].map(a=>`<ellipse cy="-11" rx="7" ry="10" fill="#fff" transform="rotate(${a})"/>`).join("")+'<circle r="6" fill="#FFD45C"/>',
  water:'<path d="M0-19C7-9 13-2 13 6A13 13 0 0 1-13 6C-13-2-7-9 0-19z" fill="#fff"/><path d="M-7 7q1 7 8 7" stroke="C" stroke-width="3" fill="none" stroke-linecap="round"/>',
  beds:'<g fill="#fff"><rect x="-21" y="7" width="12" height="8" rx="2"/><rect x="-6" y="7" width="12" height="8" rx="2"/><rect x="9" y="7" width="12" height="8" rx="2"/><path d="M-15 7v-8M0 7v-18M15 7v-12" stroke="#fff" stroke-width="3"/><circle cx="-15" cy="-4" r="5"/><circle cy="-13" r="7"/><circle cx="15" cy="-8" r="6"/></g>',
  suns:'<circle r="9" fill="#fff"/>'+[0,51,103,154,206,257,309].map(a=>`<path d="M0-14v-6" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join(""),
  cards:'<g stroke="C" stroke-width="2" fill="#fff"><rect x="-19" y="-12" width="19" height="27" rx="4" transform="rotate(-14 -9 2)"/><rect x="1" y="-12" width="19" height="27" rx="4" transform="rotate(14 10 2)"/><rect x="-9.5" y="-17" width="19" height="29" rx="4"/></g><path d="M0-9l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFD45C"/>',
  tree:'<rect x="-3.5" width="7" height="18" rx="2" fill="#fff"/><g fill="#fff"><circle cy="-7" r="14"/><circle cx="-10" cy="1" r="8"/><circle cx="10" cy="1" r="8"/></g>',
  stars:'<path d="M-17 9-6-6 5 3 16-14" stroke="#fff" stroke-width="2" fill="none"/><g fill="#fff"><circle cx="-17" cy="9" r="4"/><circle cx="-6" cy="-6" r="5"/><circle cx="5" cy="3" r="3.5"/><circle cx="16" cy="-14" r="6"/></g>'};
function badges(){
  const lc=liveCourses(), mods=lc.flatMap(c=>c.modules), started=lc.filter(c=>nDone(c)>0).length;
  const B=(art,col,en,f,den,df,have,need)=>({art,col,n:w(en,f),d:w(den,df),have:Math.min(have,need),need,on:have>=need});
  return [
    B("leaf","#2E9E6B","First leaf","Première feuille","Finish a lesson","Terminer une leçon",lc.reduce((a,c)=>a+nDone(c),0),1),
    B("bloom","#D6608A","First bloom","Première fleur","Pass a module quiz","Réussir un quiz de module",mods.filter(quizPassed).length,1),
    B("water","#2D8FC4","Clear water","Eau claire","A quiz with no mistakes","Un quiz sans faute",mods.filter(m=>m.quiz&&m.quiz.length&&S.quiz[m.id]===m.quiz.length).length,1),
    B("beds","#B4763A","Three beds","Trois parterres","Start three courses","Commencer trois cours",started,3),
    B("suns","#E09A1F","Seven suns","Sept soleils","Open the daily card seven days in a row","Ouvrir la carte du jour sept jours de suite",bestRun(),7),
    B("cards","#5B6BD0","Collector","Collectionneur","Collect ten cards","Réunir dix cartes",collected().size,10),
    B("tree","#3E7F4A","First tree","Premier arbre","Complete a course","Terminer un cours",lc.filter(c=>certified(c)).length,1),
    B("stars","#27376E","Constellation","Constellation","Earn a specialisation","Obtenir une spécialisation",TRACKS().filter(tr=>trackEarned(tr)).length,1)];
}
function medal(b,size){
  const c=b.on?b.col:"#C3CAD8";
  return `<svg viewBox="-40 -40 80 80" width="${size}" height="${size}" aria-hidden="true"><circle r="37" fill="${b.on?"#F2BE45":"#BCC4D3"}"/><circle r="32" fill="${b.on?b.col:"#D9DEE8"}"/><circle r="28" fill="none" stroke="#fff" stroke-dasharray="1 4" opacity=".7"/><path d="M-24-12A27 27 0 0 1-6-27" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>${ART[b.art].split('"C"').join(`"${c}"`)}</svg>`;
}

/* ---------- Profile: gardener card, with the classic blocks regrouped behind it ---------- */
let pv="home";
const glyph=(c,p)=>`<span class="u2ic" style="background:${c}26"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
const G={cert:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/>',card:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M12 8v5M12 16v.5"/>',track:'<path d="M4 20 10 8l4 7 3-4 3 9z"/>',plan:'<path d="M12 3 21 8v8l-9 5-9-5V8z"/>',set:'<circle cx="12" cy="8" r="4"/><path d="M4 21q8-9 16 0"/>'};
/* the classic Profile, cut at its own section titles, so every control keeps working as it did */
function sections(){
  const box=document.createElement("div"); box.innerHTML=classicProfile();
  const wrap=box.querySelector(".wrap"), out={top:""}; let k="top";
  const names={[xt("stats")]:"stats",[xt("badges")]:"badges",[xt("certs")]:"certs","Collection":"coll",[w("Specialisations","Spécialisations")]:"tracks",[w("Appearance","Apparence")]:"look",[w("Sound","Son")]:"sound",[xt("lang")]:"lang",[xt("plans")]:"plans"};
  [...wrap.children].forEach(el=>{ if(el.classList.contains("herotop")) return;
    if(el.matches("h2.sec")){ k=names[el.textContent.trim()]||k; out[k]=out[k]||""; return; }
    if(k==="top"&&window.ACAD_TESTER&&el.outerHTML.includes("data-tsv=\"open\"")) { out.tester=el.outerHTML; return; }
    out[k]+=el.outerHTML; });
  return out;
}
viewProfile=function(){
  try{
    const sec=sections(), back=title=>`<button class="u2pillbtn" data-pv="home">‹ ${xt("prof_h")}</button><h1>${title}</h1>`;
    const lc=liveCourses(), certs=lc.filter(c=>certified(c)).length, B=badges(), got=B.filter(b=>b.on).length;
    const nxt=B.filter(b=>!b.on).sort((a,b)=>b.have/b.need-a.have/a.need)[0];
    if(pv==="badges") return `<div class="u2page u2mid">${back(xt("badges"))}<p class="u2sub">${got} ${w("of","sur")} ${B.length} ${w("earned","obtenus")}</p>
      ${nxt?`<div class="u2g u2next1">${medal(Object.assign({},nxt,{on:true}),84)}<div><small>${w("NEXT BADGE","PROCHAIN BADGE")}</small><b class="u2serif">${nxt.n}</b><span class="u2bar"><i style="width:${Math.round(nxt.have/nxt.need*100)}%"></i></span><small>${nxt.d} · ${nxt.have}/${nxt.need}</small></div></div>`:""}
      <div class="u2medals">${B.map(b=>`<div>${medal(b,92)}<b>${b.n}</b><small>${b.on?w("Earned","Obtenu"):b.have+" / "+b.need}</small><small class="u2how">${b.d}</small></div>`).join("")}</div></div>`;
    if(pv==="certs") return `<div class="u2page u2mid">${back(xt("certs"))}${sec.certs||""}</div>`;
    if(pv==="tracks") return `<div class="u2page u2mid">${back(w("Specialisations","Spécialisations"))}${sec.tracks||""}</div>`;
    if(pv==="plans") return `<div class="u2page u2mid">${back(xt("plans"))}${sec.plans.split('<div style="margin:6px 0 24px')[0]}</div>`;
    if(pv==="settings"){
      const acct=(sec.plans||"").indexOf("data-delacct")>-1?[...new DOMParser().parseFromString(sec.plans,"text/html").body.children].filter(el=>el.querySelector("[data-delacct]")&&!el.classList.contains("grid")).map(el=>el.outerHTML).join(""):"";
      const h=x=>`<h2 class="u2h">${x}</h2>`;
      return `<div class="u2page u2mid">${back(w("Settings and account","Réglages et compte"))}${sec.top}${h(w("Appearance","Apparence"))}${sec.look||""}${switchCard()}${h(w("Sound","Son"))}${sec.sound||""}${h(xt("lang"))}${sec.lang||""}${acct}</div>`;
    }
    const name=(S.name||"").trim(), show=[...B.filter(b=>b.on),...B.filter(b=>!b.on)].slice(0,4);
    const tile=(k,c,title,sub,attr)=>`<button class="u2g u2tile" ${attr}>${glyph(c,G[k])}<span class="u2tx"><b>${title}</b><small>${sub}</small></span></button>`;
    return `<div class="u2page u2wide u2prof"><div class="u2ava">${esc((name[0]||"A").toUpperCase())}</div><h1>${esc(name||w("Gardener","Jardinier"))}</h1>
      <div class="u2stats">${[[nf(S.pts),xt("leaves")],[dailyStreak(),w("day streak","jours de suite")],[lc.reduce((a,c)=>a+nDone(c),0),xt("lessonsdone")]].map(([a,b])=>`<div class="u2g"><b>${a}</b><small>${b}</small></div>`).join("")}</div>
      ${sec.tester||""}
      <div class="u2hrow"><h2 class="u2h">${xt("badges")}</h2><button class="u2link" data-pv="badges">${w("See all","Tout voir")} ${B.length} ›</button></div>
      <button class="u2g u2four" data-pv="badges">${show.map(b=>`<span>${medal(b,66)}<small>${b.n}</small></span>`).join("")}</button>
      <h2 class="u2h">${w("My collection","Ma collection")}</h2><div class="u2two">
        ${tile("cert","#A9781A",xt("certs"),`${certs} ${w("earned","obtenus")}`,'data-pv="certs"')}
        ${tile("card","#5B6BD0",w("Cards of the day","Cartes du jour"),`${collected().size} ${w("collected","réunies")}`,'data-coll="1"')}
        ${tile("track","#2E8B6E",w("Specialisations","Spécialisations"),`${TRACKS().filter(tr=>trackEarned(tr)).length} ${w("earned","obtenues")}`,'data-pv="tracks"')}
        ${tile("plan","#1E8FA8",xt("plans"),w("Individual · Team","Individuel · Équipe"),'data-pv="plans"')}
      </div>
      <button class="u2g u2li" data-pv="settings" style="margin-top:12px">${glyph("#6C7FB8",G.set)}<span class="u2tx"><b>${w("Settings and account","Réglages et compte")}</b></span><em>›</em></button></div>`;
  }catch(e){ console.error("ui2 profile",e); return classicProfile(); }
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-pv]");
  if(b){ pv=b.dataset.pv; render(false); window.scrollTo(0,0); return; }
  if(e.target.closest('nav.tabs [data-go="profile"]')&&pv!=="home"){ pv="home"; setTimeout(()=>render(false),0); }
});

/* ---------- course path, climbing from bottom to top ---------- */
let sheetNode=null, showAbout={};
const classicCourse=viewCourse;
function nodes(c){
  const nl=nextLesson(c), list=[];
  c.modules.forEach((m,mi)=>{
    list.push({banner:true,m,mi});
    m.lessons.forEach(l=>list.push({kind:"lesson",m,mi,l,state:S.done[l.id]?"done":(nl&&nl.l.id===l.id?"now":"open")}));
    list.push({kind:"quiz",m,mi,state:quizPassed(m)?"done":(!nl||nl.m.id!==m.id?"open":"open")});
  });
  if(hasExam(c)) list.push({kind:"exam",state:examPassed(c)?"done":(allPassed(c)?"open":"locked")});
  list.push({kind:"cert",state:certified(c)?"done":"locked"});
  return list;
}
function stone(n,i){
  const night=modeNow()==="night", big=n.kind!=="lesson", r=big?39:34;
  let face=night?"#1B2C55":"#FFFFFF", c=night?"#A9BBEA":"#7F8DA6", a=night?"#6F86C4":"#AAB6C9", op=.86;
  if(n.state==="now"){face="#F2BE45";c=a="#fff";op=1;}
  if(n.state==="done"){face="#2E9E6B";c="#fff";a="#FFE29A";op=1;}
  const icon=n.kind==="quiz"?"drop":n.kind==="exam"||n.kind==="cert"?"bloom":n.state==="done"?"check":n.state==="now"?"sprout":"bud";
  const ring=night?"#F3D58A":"#B9861B";
  return `<svg viewBox="-50 -50 100 104" width="100" height="104" aria-hidden="true">${n.state==="now"?'<circle class="u2ring" r="42" fill="none" stroke="#FFD978" stroke-width="5"/>':""}<ellipse cy="${r*.95}" rx="${r*.8}" ry="7" fill="#000" opacity=".18"/><circle r="${r}" fill="${face}" fill-opacity="${op}"/><circle r="${r+4}" fill="none" stroke="${ring}" stroke-width="1.5"/><circle r="${r-6}" fill="none" stroke="${ring}" stroke-width=".9" stroke-dasharray="1 4" opacity=".8"/><path d="M${-r*.68} ${-r*.34}A${r*.76} ${r*.76} 0 0 1 ${-r*.06} ${-r*.76}" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>${ico(icon,c,a)}</svg>`;
}
function info(n,c){
  if(n.kind==="lesson") return {t:tx(n.l.t),s:`${w("Module","Module")} ${n.mi+1} · ${n.l.min} ${t("min")}${n.state==="done"?" · "+w("completed","terminée"):""}`,attr:`data-lesson="${n.m.id}:${n.l.id}"`,cta:n.state==="done"?w("Read again","Relire"):w("Start lesson","Commencer")};
  if(n.kind==="quiz") return {t:t("quiz"),s:`${w("Module","Module")} ${n.mi+1} · ${S.quiz[n.m.id]!=null?S.quiz[n.m.id]+"/"+n.m.quiz.length:n.m.quiz.length+" Q"}`,attr:`data-quiz="${n.m.id}"`,cta:w("Start quiz","Commencer le quiz")};
  if(n.kind==="exam") return {t:c.mocks?w("Mock exams","Examens blancs"):xt("ex_title"),s:n.state==="locked"?xt("ex_lock"):`${c.exam.length} Q · ${xt("ex_need")} ${examPass(c)}`,attr:n.state==="locked"?"":(c.mocks?`data-u2about="1"`:`data-exam="${c.id}"`),cta:n.state==="locked"?"":(c.mocks?w("Choose a mock exam","Choisir un examen blanc"):xt("ex_start"))};
  return {t:w("Your certificate","Votre certificat"),s:certified(c)?w("Earned","Obtenu"):(hasExam(c)?xt("ex_certlock"):t("cert_lock")),attr:`data-cert="1"`,cta:t("cert_open")};
}
viewCourse=function(){
  try{
    const c=cur(), list=nodes(c), OFF=[-44,-96,-116,-70,44,96,116,70];
    let k=0;
    const rows=list.map((n,i)=>{
      if(n.banner) return `<div class="u2band"><small>${w("MODULE","MODULE")} ${n.mi+1} · ${n.m.lessons.filter(l=>S.done[l.id]).length}/${n.m.lessons.length}</small><b>${esc(tx(n.m.t))}</b></div>`;
      const dx=OFF[k++%OFF.length];
      return `<button class="u2node ${n.state}" style="--dx:${dx}px;--adx:${Math.abs(dx)}px" data-u2n="${i}" aria-label="${esc(info(n,c).t)}"><span class="u2lab ${dx<0?"r":"l"}">${esc(n.kind==="quiz"?w("Module quiz","Quiz du module"):info(n,c).t)}</span>${n.state==="now"?`<span class="u2bub">${nDone(c)?w("NEXT","SUITE"):w("START","DÉBUT")}</span>`:""}${stone(n,i)}</button>`;
    });
    let about="";
    if(showAbout[c.id]) about=`<div class="u2about" id="u2about">${classicCourse()}</div>`;
    return `<div class="u2course"><div class="u2cover">${coverSVG(c.id,DOMAIN[c.id]||"sus")}</div><div class="u2head"><button class="u2back" data-go="home" aria-label="${w("Back to the garden","Retour au jardin")}">‹</button><div><small>${pct(c)}% · ${nDone(c)}/${lessonsOf(c).length} ${xt("lessons")}</small><h1>${esc(tx(c.t))}</h1><div class="u2bar"><i style="width:${pct(c)}%"></i></div></div></div>
      <button class="u2aboutbtn" data-u2about="1">${showAbout[c.id]?w("Hide course details","Masquer les détails"):w("Course details","Détails du cours")}</button>${about}
      <div class="u2path">${rows.reverse().join("")}<svg class="u2sprout" viewBox="-60 -80 120 92" aria-hidden="true">${soil}<g transform="scale(${(0.9+stageOf(c)*.12).toFixed(2)}) translate(0 22)"><g class="u2grow">${plant(Math.max(1,stageOf(c)))}</g></g></svg></div></div>`;
  }catch(e){ console.error("ui2 course",e); return classicCourse(); }
};
function closeSheet(){ const s=document.getElementById("u2sheet"), v=document.getElementById("u2veil"); if(s){s.classList.remove("on"); v.classList.remove("on");} sheetNode=null; }
function openSheet(n){
  const i=info(n,cur()); let s=document.getElementById("u2sheet");
  if(!s){ document.body.insertAdjacentHTML("beforeend",'<div id="u2veil"></div><div id="u2sheet" role="dialog" aria-modal="true"></div>'); s=document.getElementById("u2sheet");
    document.getElementById("u2veil").addEventListener("click",closeSheet);
    let y0=null; s.addEventListener("pointerdown",e=>{if(!e.target.closest("button"))y0=e.clientY});
    addEventListener("pointermove",e=>{if(y0!=null){s.style.transition="none"; s.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`}});
    addEventListener("pointerup",e=>{if(y0!=null){s.style.transition=""; s.style.transform=""; if(e.clientY-y0>70) closeSheet(); y0=null}});
    addEventListener("pointercancel",()=>{y0=null; s.style.transition=""; s.style.transform=""});
    addEventListener("keydown",e=>{if(e.key==="Escape") closeSheet()});
  }
  s.innerHTML=`<hr><h2>${esc(i.t)}</h2><p>${esc(i.s)}</p>${i.cta?`<button class="btn gold u2cta" ${i.attr}>${i.cta}</button>`:""}`;
  sheetNode=n; s.getBoundingClientRect(); s.classList.add("on"); document.getElementById("u2veil").classList.add("on");
}
document.addEventListener("click",e=>{
  const nb=e.target.closest("[data-u2n]");
  if(nb){ const n=nodes(cur())[+nb.dataset.u2n]; if(n){ sfx("tap");
    if(n.state==="locked"&&!reduce()){ nb.classList.remove("u2shake"); void nb.offsetWidth; nb.classList.add("u2shake"); try{S.hap&&navigator.vibrate&&navigator.vibrate([15,40,15])}catch(e){} }
    openSheet(n); } return; }
  if(e.target.closest("[data-u2about]")){ const id=cur().id; showAbout[id]=sheetNode?true:!showAbout[id]; closeSheet(); render(false); window.scrollTo(0,0); return; }
  if(e.target.closest("#u2sheet button")) setTimeout(closeSheet,0);
});

document.addEventListener("click",e=>{
  const tr=e.target.closest(".u2tree"); if(!tr||tr.__go||reduce()) return;
  const sv=tr.closest("svg"); if(!sv||!sv.animate) return;
  e.stopImmediatePropagation(); e.preventDefault();
  const r=tr.getBoundingClientRect(), sr=sv.getBoundingClientRect(), ox=r.left+r.width/2-sr.left, oy=r.top+r.height/2-sr.top;
  sv.style.transformOrigin=`${ox}px ${oy}px`;
  const a=sv.animate([{transform:"scale(1)",opacity:1},{transform:"scale(2.4)",opacity:0}],{duration:340,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  document.querySelector(".u2dock")?.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards"});
  let done=false; const go=()=>{ if(done) return; done=true; tr.__go=1; zoomIn=true; tr.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true})); setTimeout(()=>{tr.__go=0},50); };
  a.onfinish=go; setTimeout(go,420);
},true);

/* ---------- the course path as a walk through the woods (as in the approved preview) ---------- */
function paintForest(){
  const box=document.querySelector(".u2course .u2path"); if(!box) return;
  const old=box.querySelector(".u2forest"); if(old) old.remove();
  const br=box.getBoundingClientRect(), W=br.width, H=box.scrollHeight; if(!W) return;
  const night=modeNow()==="night", R=seeded(23);
  /* stone centres, measured from the layout (offsets ignore the pop-in animation) */
  const pts=[...box.querySelectorAll(".u2node")].map(n=>[n.offsetLeft+n.offsetWidth/2,n.offsetTop+52]).sort((a,b)=>b[1]-a[1]);
  if(!pts.length) return;
  const all=[[W/2,H+20],...pts,[W/2,pts[pts.length-1][1]-80]];
  let d=`M${all[0][0]} ${all[0][1]}`;
  for(let i=1;i<all.length;i++){const [x0,y0]=all[i-1],[x,y]=all[i],m=(y0+y)/2; d+=` C${f1(x0)} ${f1(m)} ${f1(x)} ${f1(m)} ${f1(x)} ${f1(y)}`;}
  const lo=night?"#1F5A5C":"#3E9C55", hi=night?"#2E7A72":"#5DBB63";
  const oak=(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g class="u2sway" style="transform-origin:0px 0px;animation-delay:-${f1(R()*4)}s"><ellipse cy="2" rx="26" ry="7" fill="#000" opacity=".15"/><rect x="-5" y="-26" width="10" height="28" rx="4" fill="#7A5230"/><circle cy="-48" r="28" fill="${lo}"/><circle cx="-7" cy="-55" r="20" fill="${hi}"/></g></g>`;
  const pine=(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cy="2" rx="22" ry="6" fill="#000" opacity=".15"/><rect x="-4" y="-12" width="8" height="14" fill="#7A5230"/><path d="M0-84 20-46H8L28-8H-28L-8-46h-12z" fill="${lo}"/><path d="M0-84-20-46h12L-28-8H0z" fill="${hi}"/></g>`;
  const bush=(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cy="3" rx="30" ry="6" fill="#000" opacity=".14"/><circle cx="-14" cy="-8" r="14" fill="${lo}"/><circle cx="13" cy="-8" r="15" fill="${lo}"/><circle cy="-17" r="18" fill="${hi}"/></g>`;
  const fill=night?["#122A44","#15304F","#0E2238"]:["#A9DB86","#93CF70","#86C765"];
  let o=`<path d="M0 ${H}V46Q${W*.25} 0 ${W*.55} 36T${W} 22V${H}z" fill="${fill[0]}"/>`;
  for(let y=240,i=0;y<H;y+=420,i++) o+=`<path d="M0 ${y}Q${W*.3} ${y-60} ${W*.65} ${y+10}T${W} ${y-10}V${y+210}Q${W*.6} ${y+150} ${W*.3} ${y+210}T0 ${y+190}z" fill="${fill[1+i%2]}"/>`;
  o+=night?`<path d="${d}" stroke="#F2BE45" stroke-width="5" stroke-dasharray="2 16" fill="none" stroke-linecap="round"/>`
          :`<path d="${d}" stroke="#F1DDB0" stroke-width="42" fill="none" stroke-linecap="round"/>`;
  const woods=[oak,pine,bush,oak,pine];
  for(let y=120,i=0;y<H-20;y+=74,i++){ const left=i%2===0, t=woods[i%woods.length];
    o+=t(left?8+R()*20:W-8-R()*20, y+R()*22, +(0.8+R()*.45).toFixed(2));
    if(i%3===0) o+=bush(left?W-4-R()*14:4+R()*14, y+44, .7); }
  for(let i=0;i<H/22;i++){ const x=f1(R()*W), y=f1(R()*(H-80)+70);
    o+=night?(i%4?"":`<g class="u2fly" style="animation-delay:-${f1(R()*6)}s"><circle cx="${x}" cy="${y}" r="7" fill="#FFD978" opacity=".18"/><circle cx="${x}" cy="${y}" r="2" fill="#FFE29A"/></g>`)
      :`<circle cx="${x}" cy="${y}" r="3.2" fill="${["#fff","#FFD45C","#FF9FB2"][i%3]}"/>`; }
  box.insertAdjacentHTML("afterbegin",`<svg class="u2forest" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`);
}


/* glow colours for the glass cards (Explore rows, My courses, Account tiles): read from each course cover's own gradient */
function u2glow(){
  try{
    document.querySelectorAll(".u2li[data-open],.u2mine[data-open]").forEach(b=>{const st=b.querySelectorAll("linearGradient stop"); if(st.length>1){ b.style.setProperty("--c1",st[0].getAttribute("stop-color")); b.style.setProperty("--c2",st[1].getAttribute("stop-color")); }});
    const PV={certs:"#C89A2B",tracks:"#3A9A63",plans:"#22909F",badges:"#C89A2B",settings:"#6C7FB8"};
    document.querySelectorAll(".u2two .u2g,.u2four").forEach(b=>{const k=b.dataset.pv||(b.dataset.coll?"coll":""); b.style.setProperty("--c1",PV[k]||"#6B7BE0");});
  }catch(e){}
}
/* ---------- My courses, in the same style as Explore ---------- */
const classicMine=viewMyCourses;
viewMyCourses=function(){
  try{
    const mine=liveCourses().filter(x=>(nDone(x)>0||x.id===S.course)&&!(S.hid||{})[x.id]);
    const prog=mine.filter(x=>pct(x)<100).sort((a,b)=>(b.id===S.course)-(a.id===S.course)), done=mine.filter(x=>pct(x)>=100);
    const big=x=>{const nl=nextLesson(x); return `<button class="u2g u2mine" data-open="${x.id}"><span class="u2cover">${coverSVG(x.id,domOf(x))}</span><span class="u2tx"><b>${esc(tx(x.t))}</b><span class="u2bar"><i style="width:${pct(x)}%"></i></span><small>${nDone(x)}/${lessonsOf(x).length} ${xt("lessons")} · ${pct(x)}%</small><small class="u2nl">${w("Next","Ensuite")}: ${nl?esc(tx(nl.l.t)):w("final exam","examen final")}</small></span></button>`;};
    return `<div class="u2page u2wide u2my"><h1>${xt("my_h")}</h1><p class="u2sub">${prog.length} ${w("in progress","en cours")} · ${done.length} ${w("completed",done.length>1?"terminés":"terminé")}</p>
      ${prog.length?`<div class="u2minegrid">${prog.map(big).join("")}</div>`:`<p class="muted">${xt("nostart")}</p>`}
      ${done.length?`<h2 class="u2h">${xt("completed")}</h2><div class="u2rows">${done.map(row).join("")}</div>`:""}
      <button class="u2pillbtn" data-go="explore">${xt("explore_h")} →</button></div>`;
  }catch(e){ console.error("ui2 mine",e); return classicMine(); }
};

/* ---------- screen transitions, scroll to the current stone, leaves flying to the counter ---------- */
const DEPTH={home:0,mycourses:1,explore:2,profile:3,course:4};
let last={key:null,d:0,pts:null,mode:null}, zoomIn=false;
const classicRender=render;
render=function(scroll){
  classicRender(scroll);
  try{
    const r=route(); if(r!=="profile") pv="home";
    const sub=(S.sub?S.sub.type+":"+(S.sub.l||S.sub.m||""):"")+(r==="profile"?pv:"")+(r==="explore"?S.exf||"all":""), key=r+"|"+sub+(sub.startsWith("lesson")?"|"+(LS.started?1:0)+(LS.done?1:0):"");
    closeSheet(); chrome();
    const md=modeNow(); if(last.mode&&last.mode!==md&&!reduce()&&document.body.animate) document.body.animate([{opacity:.15},{opacity:1}],{duration:600,easing:"ease-out"}); last.mode=md;
    const b=document.body; b.classList.toggle("u2-home",r==="home"&&!S.sub); b.classList.toggle("u2-path",r==="course"&&!S.sub); b.classList.toggle("u2lp",S.course==="c1"); u2glow();
    const app=document.getElementById("app"), d=S.sub?5:(DEPTH[r]??0)+(r==="profile"&&pv!=="home"?.5:0);
    if(key!==last.key){
      if(!reduce()&&last.key!==null&&app.animate){ const dir=d>=last.d?1:-1;
        if(zoomIn&&r==="course") app.animate([{opacity:0,scale:1.18},{opacity:1,scale:1}],{duration:420,easing:"cubic-bezier(.2,.9,.25,1)"});
        else app.animate([{opacity:0,translate:`${28*dir}px 0`},{opacity:1,translate:"0 0"}],{duration:300,easing:"cubic-bezier(.2,.9,.25,1)"}); }
      zoomIn=false;
      if(r==="course"&&!S.sub){ const now=app.querySelector(".u2node.now");
        requestAnimationFrame(()=>{ if(now&&!showAbout[cur().id]) now.scrollIntoView({block:"center"}); else if(!showAbout[cur().id]) window.scrollTo(0,document.body.scrollHeight); }); }
    }
    if(r==="home"&&!S.sub&&(scroll!==false||key!==last.key)){ const down=()=>window.scrollTo(0,document.body.scrollHeight); requestAnimationFrame(down); setTimeout(down,350); }
    if(r==="course"&&!S.sub){ requestAnimationFrame(paintForest); setTimeout(paintForest,400); }
    let shown=last.pts;
    if(!S.sub){ if(shown!==null&&S.pts>shown){ const from=shown,to=S.pts; setTimeout(()=>fly(from,to),r==="course"?650:420); } shown=S.pts; }
    else if(shown===null) shown=S.pts;
    last={key,d,pts:shown,mode:last.mode};
  }catch(e){ console.error("ui2",e); }
};
function fly(from,to){
  const chip=document.getElementById("ptsBadge"); if(!chip||reduce()||!chip.animate) return;
  const r=chip.getBoundingClientRect(); if(!r.width) return;
  const src=document.querySelector(".u2node.now svg")||document.querySelector(".u2tree"), sr=src&&src.getBoundingClientRect();
  const x0=sr&&sr.width?sr.left+sr.width/2:innerWidth/2, y0=sr&&sr.width?Math.min(Math.max(sr.top+sr.height/2,120),innerHeight-140):innerHeight*.55;
  const show=v=>chip.innerHTML=LEAFI+nf(v), n=Math.min(5,to-from); show(from);
  for(let k=0;k<n;k++){const l=document.createElement("div"); l.className="u2fl"; l.innerHTML=LEAF2; document.body.appendChild(l);
    const an=l.animate([{transform:`translate(${x0}px,${y0}px) scale(.4)`,opacity:0},{transform:`translate(${x0+(k-2)*34}px,${y0-70}px) scale(1.5)`,opacity:1,offset:.35},{transform:`translate(${r.left+8}px,${r.top+6}px) scale(1)`,opacity:1}],{duration:850,delay:k*90,easing:"cubic-bezier(.45,0,.25,1)",fill:"both"});
    an.onfinish=()=>{l.remove(); show(k===n-1?S.pts:from+Math.round((to-from)*(k+1)/n)); chip.animate([{scale:1},{scale:1.22},{scale:1}],{duration:220}); try{navigator.vibrate&&S.hap&&navigator.vibrate(6)}catch(e){}};}
}
addEventListener("resize",()=>{chrome(); paintForest();});
const _st=window.scrollTo.bind(window);
window.scrollTo=function(x,y){ if(document.documentElement.classList.contains("ui2")){ if(typeof x==="object"&&x) document.body.scrollTo(x); else document.body.scrollTo(x||0,y||0); } else _st.apply(null,arguments); };
const shade=()=>document.body.classList.toggle("u2-scrolled",document.body.scrollTop>24);
document.body.addEventListener("scroll",shade,{passive:true});
if(!document.getElementById("u2font")){const f=document.createElement("link"); f.id="u2font"; f.rel="stylesheet"; f.href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap"; document.head.appendChild(f);}
render(false);
})();
