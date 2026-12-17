/* "New look" layer (app shell). Sits on top of the classic design and changes nothing underneath:
   same data, same click handlers (data-lesson, data-quiz, data-exam, data-open, data-go).
   On by default on the test version only; off on live until approved. Profile > Design switches it.
   To remove completely: delete this file, ui2.css and their two tags in index.html. */
(function(){
"use strict";
const KEY="ankaaAcad_ui";
const pref=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
const isTest=/\/staging\//.test(location.pathname)||location.protocol==="file:";
const on=(window.ACAD_UI||pref()||(isTest?"new":"classic"))==="new";
const fr=()=>L()==="fr";
const w=(en,f)=>fr()?f:en;
function setUI(v){try{localStorage.setItem(KEY,v)}catch(e){} location.reload();}
function switchCard(){
  return `<div class="card ui2-switch" style="margin-top:12px"><div class="num muted">${w("Design","Design")}</div><div class="fchips">
    <button class="fchip ${on?"on":""}" data-ui="new">${w("New look","Nouveau")}</button><button class="fchip ${on?"":"on"}" data-ui="classic">${w("Classic look","Classique")}</button></div></div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ui]"); if(b){e.stopPropagation(); setUI(b.dataset.ui);}},true);

/* The switch is offered in Profile on the test version, or to anyone already on the new look */
const classicProfile=viewProfile;
viewProfile=function(){
  let h=classicProfile();
  if(!isTest&&!on) return h;
  let extra=switchCard();
  if(on) extra=`<div class="card" style="margin-top:12px"><div class="num muted">${w("Language","Langue")}</div><div class="fchips"><button class="fchip ${L()==="en"?"on":""}" data-lang="en">English</button><button class="fchip ${L()==="fr"?"on":""}" data-lang="fr">Français</button></div></div>`+extra;
  const i=h.indexOf('<h2 class="sec">'); return i<0?h+extra:h.slice(0,i)+extra+h.slice(i);
};
if(!on){ if(isTest) render(false); return; }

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

/* ---------- garden ---------- */
function seeded(s){return function(){s=(s*16807)%2147483647; return (s-1)/2147483646;};}
const tree=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="26" ry="7" fill="#000" opacity=".15"/><rect x="-5" y="-26" width="10" height="28" rx="4" fill="#7A5230"/><circle cy="-48" r="28" fill="${b}"/><circle cx="-7" cy="-55" r="20" fill="${a}"/></g>`;
const bush=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="30" ry="6" fill="#000" opacity=".14"/><circle cx="-14" cy="-8" r="14" fill="${d}"/><circle cx="13" cy="-8" r="15" fill="${d}"/><circle cy="-17" r="18" fill="${c}"/></g>`;
/* growth stages 0..4: seed, sprout, young plant, tree, flowering */
function plant(st){
  let s=`<ellipse cy="2" rx="${[18,22,26,30,38][st]}" ry="${[6,7,8,9,10][st]}" fill="#6B4428"/>`;
  if(st===0) return s+`<ellipse cy="-4" rx="7" ry="5" fill="#C99A5B" transform="rotate(-20 0 -4)"/>`;
  if(st===1) return s+`<g transform="scale(.6)"><path d="M0 0C0-22-2-34 0-48" stroke="#2F8F5B" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0-42C-8-72-40-76-52-68-44-42-20-34 0-42z" fill="#4CC07A"/><path d="M0-48C6-82 38-90 54-80 48-54 24-40 0-48z" fill="#6BD98F"/></g>`;
  if(st===2) return s+`<path d="M0 0V-56" stroke="#2F8F5B" stroke-width="5" stroke-linecap="round"/>`+[[-1,20,"#4CC07A"],[1,31,"#6BD98F"],[-1,43,"#6BD98F"],[1,52,"#4CC07A"]].map(([d,h,c])=>`<ellipse cx="${d*12}" cy="${-h}" rx="13" ry="6.5" fill="${c}" transform="rotate(${d*-28} ${d*12} ${-h})"/>`).join("")+`<circle cy="-60" r="8" fill="#6BD98F"/>`;
  if(st===3) return s+tree(0,0,1.3,"#5DBB63","#3E9C55");
  return s+tree(0,0,1.65,"#5DBB63","#3E9C55")+[[-25,-84],[7,-108],[27,-80],[-9,-68],[-34,-64],[21,-57],[-18,-100],[34,-97]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#FFB3C4"/><circle cx="${x}" cy="${y}" r="1.6" fill="#FFD45C"/>`).join("");
}
const stageOf=(c)=>{const g=growth(c),n=nDone(c); return g>=1?4:n===0?0:g<.34?1:g<.67?2:3;};
/* positions in a 390 x 764 scene: the first is the current course, front left */
const SPOTS=[[112,500,1.15],[314,486,.85],[72,374,.6],[292,388,.58],[186,372,.5]];
function scene(planted){
  const night=modeNow()==="night", R=seeded(11), lift=innerHeight<700?28:0;
  let b;
  const g=night?"#2E7A72":"#5DBB63", h=night?"#1F5A5C":"#3E9C55";
  if(night){
    b=`<defs><linearGradient id="u2n" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0A1230"/><stop offset="1" stop-color="#17335A"/></linearGradient><radialGradient id="u2g"><stop stop-color="#FFD978" stop-opacity=".55"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient></defs><rect x="-300" y="-200" width="990" height="1200" fill="url(#u2n)"/>`;
    for(let i=0;i<60;i++) b+=`<circle class="u2tw" style="animation-delay:-${f1(R()*4)}s" cx="${f1(R()*380+5)}" cy="${f1(R()*220+90)}" r="${[1,1,1.6,2][i%4]}" fill="#fff"/>`;
    b+=`<circle cx="315" cy="165" r="60" fill="url(#u2g)"/><path d="M327 140a28 28 0 1 0 12 43 23 23 0 0 1-12-43z" fill="#FFE29A"/><path d="M-300 345H0Q100 270 210 335T390 310H690V1000H-300z" fill="#15304F"/><path d="M-300 450H0Q140 400 250 460T390 440H690V1000H-300z" fill="#122A44"/><path d="M-300 640H0Q120 600 230 650T390 620H690V1000H-300z" fill="#0E2238"/>`;
  } else {
    b=`<rect x="-300" y="-200" width="990" height="1200" fill="#BFE6F5"/><circle class="u2glow" cx="315" cy="165" r="48" fill="#FFD45C" opacity=".3"/><circle cx="315" cy="165" r="33" fill="#FFD45C"/><g class="u2cloud" fill="#fff"><ellipse cx="80" cy="190" rx="38" ry="13"/><ellipse cx="96" cy="181" rx="21" ry="15"/><ellipse cx="220" cy="245" rx="30" ry="10"/></g><path d="M-300 345H0Q90 270 190 335T390 312H690V1000H-300z" fill="#A9DB86"/><path d="M-300 450H0Q130 390 250 460T390 445H690V1000H-300z" fill="#8ECC6B"/><path d="M-300 660H0Q120 615 240 675T390 640H690V1000H-300z" fill="#79BC5B"/>`;
  }
  const sway=(x,y,d,inner)=>`<g class="u2sway" style="transform-origin:${x}px ${y}px;animation-delay:-${d}s">${inner}</g>`;
  b+=sway(36,365,1,tree(36,365,.85,g,h))+sway(78,350,3,tree(78,350,.6,g,h))+sway(356,370,2,tree(356,370,1,g,h))+sway(365,520,4,tree(365,520,.8,g,h))+bush(26,540,1,g,h);
  b+=`<path d="M150 900C130 690 250 650 215 570S150 470 205 400 190 350 200 330" stroke="${night?"#31507E":"#F1DDB0"}" stroke-width="30" fill="none" stroke-linecap="round" opacity="${night?.45:1}"/>`;
  b+=`<ellipse cx="322" cy="418" rx="50" ry="15" fill="${night?"#1F4D78":"#8FD0EA"}"/>`;
  const ink=night?"#C9D3F0":"#1F4A2E";
  /* empty plots invite a new course */
  for(let i=planted.length;i<3;i++){const [x,y0]=SPOTS[i], y=y0-lift;
    b+=`<g class="u2plot" data-go="explore" role="button" tabindex="0" transform="translate(${x} ${y})"><rect x="-55" y="-52" width="110" height="94" fill="transparent"/><ellipse rx="36" ry="12" fill="none" stroke="${night?"#8FA2D6":"#fff"}" stroke-width="3" stroke-dasharray="7 7"/><circle cy="-24" r="17" fill="#fff"/><path d="M-7-24h14M0-31v14" stroke="#B9861B" stroke-width="3.5" stroke-linecap="round"/><text y="31" text-anchor="middle" font-size="12" font-weight="800" fill="${ink}">${w("Plant a course","Planter un cours")}</text></g>`;}
  /* one plant per course, back to front */
  planted.slice(0,SPOTS.length).map((c,i)=>({c,i})).sort((a,b)=>SPOTS[a.i][1]-SPOTS[b.i][1]).forEach(({c,i})=>{
    const [x,y0,s]=SPOTS[i], y=y0-lift, st=stageOf(c), nm=tx(c.short||c.t), name=nm.length>14?nm.slice(0,13).trim()+"…":nm, lab=`${name} · ${nDone(c)}/${lessonsOf(c).length}`, wd=Math.round(lab.length*6.3+22), lx=Math.min(Math.max(x,wd/2+6),384-wd/2);
    b+=`<g class="u2tree" data-open="${c.id}" role="button" tabindex="0" aria-label="${esc(tx(c.t))} · ${nDone(c)}/${lessonsOf(c).length}">${i===0&&night?`<circle cx="${x}" cy="${y-20}" r="80" fill="url(#u2g)"/>`:""}<rect x="${x-50}" y="${y-110*s}" width="100" height="${110*s+34}" fill="transparent"/><g transform="translate(${x} ${y}) scale(${s})"><g class="u2grow">${plant(st)}</g></g><g transform="translate(${lx} ${y+14})"><rect x="${-wd/2}" width="${wd}" height="22" rx="11" fill="#fff"/><text y="15" text-anchor="middle" font-size="11.5" font-weight="900" fill="#162546">${esc(lab)}</text></g></g>`;});
  /* card of the day on a signpost */
  if(todayCard()){const done=S.cardDay===today();
    b+=`<g class="u2post ${done?"done":""}" data-gcard="1" role="button" tabindex="0" aria-label="${w("Card of the day","Carte du jour")}" transform="translate(204 456)"><rect x="-30" y="-56" width="60" height="96" fill="transparent"/><rect x="-4" y="-6" width="8" height="40" rx="3" fill="#7A5230"/><g class="u2swing"><rect x="-21" y="-48" width="42" height="52" rx="9" fill="${done?"#FBF6EA":"#1F3A6B"}" stroke="#F2BE45" stroke-width="3"/><text y="-13" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="30" font-weight="700" fill="${done?"#2E9E6B":"#F2BE45"}">${done?"✓":"?"}</text></g></g>`;}
  b+=`<g pointer-events="none">`; for(let i=0;i<24;i++){const x=f1(R()*360+15),y=f1(R()*170+370);
    b+=night?`<g class="u2fly" style="animation-delay:-${f1(R()*6)}s"><circle cx="${x}" cy="${y}" r="8" fill="url(#u2g)"/><circle cx="${x}" cy="${y}" r="2" fill="#FFE29A"/></g>`:`<circle cx="${x}" cy="${y}" r="3.2" fill="${["#fff","#FFD45C","#FF9FB2"][i%3]}"/>`;}
  b+="</g>";
  return `<svg class="u2scene" viewBox="0 0 390 764" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${w("Your garden","Votre jardin")}">${b}</svg>`;
}
const classicHome=viewHome;
viewHome=function(){
  try{
    const c=cur(), nl=nextLesson(c);
    const planted=Object.values(LIVE).filter(x=>x&&x.modules&&(x.id===c.id||(nDone(x)>0&&!(S.hid||{})[x.id]))).sort((a,b)=>(b.id===c.id)-(a.id===c.id));
    const grown=planted.reduce((a,x)=>a+nDone(x),0);
    return `<div class="u2home">${scene(planted)}
      <div class="u2title"><h1>${w("Your garden","Votre jardin")}</h1><p>${planted.length} ${w(planted.length>1?"courses planted":"course planted",planted.length>1?"cours plantés":"cours planté")} · ${grown} ${w(grown===1?"lesson done":"lessons done",grown===1?"leçon terminée":"leçons terminées")}</p>${planted.length>SPOTS.length?`<button class="u2more" data-go="mycourses">+${planted.length-SPOTS.length} ${w("more","autres")}</button>`:""}</div>
      <div class="u2next"><p><b>${esc(nl?tx(nl.l.t):t("all_done"))}</b>${nl?` <span>· ${nl.l.min} ${t("min")}</span>`:""}</p>
        <button class="btn gold u2cta" ${nl?`data-lesson="${nl.m.id}:${nl.l.id}"`:`data-cert="1"`}>${nl?(nDone(c)?xt("resume"):w("Plant the first leaf","Planter la première feuille")):t("cert_open")}</button></div></div>`;
  }catch(e){ console.error("ui2 home",e); return classicHome(); }
};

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
    const c=cur(), list=nodes(c), OFF=[0,-88,-112,-62,28,92,104,48];
    let k=0;
    const rows=list.map((n,i)=>{
      if(n.banner) return `<div class="u2band"><small>${w("MODULE","MODULE")} ${n.mi+1} · ${n.m.lessons.filter(l=>S.done[l.id]).length}/${n.m.lessons.length}</small><b>${esc(tx(n.m.t))}</b></div>`;
      const dx=OFF[k++%OFF.length];
      return `<button class="u2node ${n.state}" style="--dx:${dx}px" data-u2n="${i}" aria-label="${esc(info(n,c).t)}">${n.state==="now"?`<span class="u2bub">${nDone(c)?w("NEXT","SUITE"):w("START","DÉBUT")}</span>`:""}${stone(n,i)}</button>`;
    });
    let about="";
    if(showAbout[c.id]) about=`<div class="u2about" id="u2about">${classicCourse()}</div>`;
    return `<div class="u2course"><div class="u2head"><button class="u2back" data-go="home" aria-label="${w("Back to the garden","Retour au jardin")}">‹</button><div><small>${pct(c)}% · ${nDone(c)}/${lessonsOf(c).length} ${xt("lessons")}</small><h1>${esc(tx(c.t))}</h1><div class="u2bar"><i style="width:${pct(c)}%"></i></div></div></div>
      <button class="u2aboutbtn" data-u2about="1">${showAbout[c.id]?w("Hide course details","Masquer les détails"):w("Course details","Détails du cours")}</button>${about}
      <div class="u2path">${rows.reverse().join("")}<svg class="u2sprout" viewBox="-60 -80 120 92" aria-hidden="true">${plant(1)}</svg></div></div>`;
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
  if(nb){ const n=nodes(cur())[+nb.dataset.u2n]; if(n){ sfx("tap"); openSheet(n); } return; }
  if(e.target.closest("[data-u2about]")){ const id=cur().id; showAbout[id]=sheetNode?true:!showAbout[id]; closeSheet(); render(false); window.scrollTo(0,0); return; }
  if(e.target.closest("#u2sheet button")) setTimeout(closeSheet,0);
});

/* ---------- screen transitions, scroll to the current stone, leaves flying to the counter ---------- */
const DEPTH={home:0,mycourses:1,explore:2,profile:3,course:4};
let last={key:null,d:0,pts:null};
const classicRender=render;
render=function(scroll){
  classicRender(scroll);
  try{
    const sub=S.sub?S.sub.type+":"+(S.sub.l||S.sub.m||""):"", r=route(), key=r+"|"+sub+(sub.startsWith("lesson")?"|"+(LS.started?1:0)+(LS.done?1:0):"");
    closeSheet(); chrome();
    const b=document.body; b.classList.toggle("u2-home",r==="home"&&!S.sub); b.classList.toggle("u2-path",r==="course"&&!S.sub);
    const app=document.getElementById("app"), d=S.sub?5:(DEPTH[r]??0);
    if(key!==last.key){
      if(!reduce()&&last.key!==null&&app.animate){ const dir=d>=last.d?1:-1;
        app.animate([{opacity:0,translate:`${28*dir}px 0`},{opacity:1,translate:"0 0"}],{duration:300,easing:"cubic-bezier(.2,.9,.25,1)"}); }
      if(r==="course"&&!S.sub){ const now=app.querySelector(".u2node.now");
        requestAnimationFrame(()=>{ if(now&&!showAbout[cur().id]) now.scrollIntoView({block:"center"}); else if(!showAbout[cur().id]) window.scrollTo(0,document.body.scrollHeight); }); }
    }
    if(last.pts!==null&&S.pts>last.pts) fly();
    last={key,d,pts:S.pts};
  }catch(e){ console.error("ui2",e); }
};
function fly(){
  const t_=document.getElementById("ptsBadge"); if(!t_||reduce()||!t_.animate) return;
  const r=t_.getBoundingClientRect(); if(!r.width) return;
  const x0=innerWidth/2, y0=innerHeight*.55;
  for(let k=0;k<5;k++){const l=document.createElement("div"); l.className="u2fl"; l.innerHTML=LEAF2; document.body.appendChild(l);
    const an=l.animate([{transform:`translate(${x0}px,${y0}px) scale(.4)`,opacity:0},{transform:`translate(${x0+(k-2)*34}px,${y0-70}px) scale(1.5)`,opacity:1,offset:.35},{transform:`translate(${r.left+8}px,${r.top+6}px) scale(1)`,opacity:1}],{duration:850,delay:k*90,easing:"cubic-bezier(.45,0,.25,1)",fill:"both"});
    an.onfinish=()=>{l.remove(); t_.animate([{scale:1},{scale:1.18},{scale:1}],{duration:220});};}
}
addEventListener("resize",()=>chrome());
if(!document.getElementById("u2font")){const f=document.createElement("link"); f.id="u2font"; f.rel="stylesheet"; f.href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap"; document.head.appendChild(f);}
render(false);
})();
