/* Games tab: hub (game of the day + grid), detail sheet, and the full-screen game player.
   The five games live in games/<dir>/index.html; their scores are read from the same localStorage. Uses the main script's globals. */
(function(){
const fr=()=>L()==="fr", T=(en,f)=>fr()?f:en;
const IC={"gk": "<svg viewBox=\"0 0 96 96\" aria-hidden=\"true\"><defs><linearGradient id=\"ggkG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3563C4\"/><stop offset=\"1\" stop-color=\"#15285C\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"24\" fill=\"url(#ggkG)\"/><path d=\"M22 74L36 60h12M74 22L60 36v12\" fill=\"none\" stroke=\"#F2C14E\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".25\"/><path d=\"M22 74L36 60h12\" fill=\"none\" stroke=\"#F2C14E\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M74 22L60 36v12\" fill=\"none\" stroke=\"#7FA6F5\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"12\" y=\"64\" width=\"20\" height=\"20\" rx=\"5\" fill=\"#F2C14E\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M22 64v20M12 74h20\" stroke=\"#B8902E\" stroke-width=\"2\"/><circle cx=\"74\" cy=\"22\" r=\"10\" fill=\"#7FA6F5\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#6BC489\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"50\" r=\"16\" fill=\"#F4EFE3\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M53 38l-9 14h6l-3 10 11-15h-6l3-9z\" fill=\"#F2C14E\" stroke=\"#0B1530\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/></svg>", "cr": "<svg viewBox=\"0 0 96 96\" aria-hidden=\"true\"><defs><linearGradient id=\"gcrG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F6B46A\"/><stop offset=\"1\" stop-color=\"#D8612C\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"24\" fill=\"url(#gcrG)\"/><ellipse cx=\"48\" cy=\"80\" rx=\"34\" ry=\"5\" fill=\"#0B1530\" opacity=\".25\"/><rect x=\"12\" y=\"38\" width=\"62\" height=\"38\" rx=\"4\" fill=\"#C0392B\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M22 42v30M30 42v30M38 42v30M46 42v30M54 42v30M62 42v30\" stroke=\"#8E2A20\" stroke-width=\"2.5\"/><rect x=\"74\" y=\"38\" width=\"9\" height=\"38\" rx=\"2\" fill=\"#E9C46A\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"44\" y=\"12\" width=\"24\" height=\"20\" rx=\"3\" fill=\"#C8955A\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M48 16l16 12M64 16L48 28\" stroke=\"#7A4F26\" stroke-width=\"2.5\"/><path d=\"M16 18h20M22 25h14\" stroke=\"#FFF3E0\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>", "br": "<svg viewBox=\"0 0 96 96\" aria-hidden=\"true\"><defs><linearGradient id=\"gbrG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#A88AEB\"/><stop offset=\"1\" stop-color=\"#553A9E\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"24\" fill=\"url(#gbrG)\"/><rect x=\"30\" y=\"22\" width=\"38\" height=\"52\" rx=\"8\" fill=\"#C9B8F2\" transform=\"rotate(-10 48 48)\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"rotate(9 48 50)\"><rect x=\"29\" y=\"22\" width=\"40\" height=\"54\" rx=\"8\" fill=\"#F4EFE3\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M36 66c2-7 7-10 13-10s11 3 13 10z\" fill=\"#2E4A7D\" stroke=\"#0B1530\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"49\" cy=\"44\" r=\"9\" fill=\"#E2B48E\" stroke=\"#0B1530\" stroke-width=\"2.5\"/><path d=\"M40 42c0-7 4-11 9-11s9 4 9 10c-3-3-6-4-9-4s-6 1-9 5z\" fill=\"#3A2A20\"/></g><path d=\"M17 46l-6 6 6 6\" fill=\"none\" stroke=\"#FFD95A\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M79 46l6 6-6 6\" fill=\"none\" stroke=\"#FFD95A\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"33\" cy=\"11\" r=\"4\" fill=\"#E9C46A\" stroke=\"#0B1530\" stroke-width=\"2\"/><circle cx=\"43\" cy=\"11\" r=\"4\" fill=\"#7FA6F5\" stroke=\"#0B1530\" stroke-width=\"2\"/><circle cx=\"53\" cy=\"11\" r=\"4\" fill=\"#6BC489\" stroke=\"#0B1530\" stroke-width=\"2\"/><circle cx=\"63\" cy=\"11\" r=\"4\" fill=\"#EF7D63\" stroke=\"#0B1530\" stroke-width=\"2\"/></svg>", "si": "<svg viewBox=\"0 0 96 96\" aria-hidden=\"true\"><defs><linearGradient id=\"gsiG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5CC28A\"/><stop offset=\"1\" stop-color=\"#22663F\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"24\" fill=\"url(#gsiG)\"/><path d=\"M14 30c10-18 34-22 46-12\" fill=\"none\" stroke=\"#F4EFE3\" stroke-width=\"3\" stroke-dasharray=\"4 6\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M24 50h46l-5 32H29z\" fill=\"#3E7BD6\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"20\" y=\"40\" width=\"50\" height=\"9\" rx=\"3\" fill=\"#3E7BD6\" transform=\"rotate(-22 20 48)\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M41 62l5-8 5 8M38 72h16\" fill=\"none\" stroke=\"#F4EFE3\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"rotate(32 70 26)\"><rect x=\"63\" y=\"14\" width=\"14\" height=\"24\" rx=\"5\" fill=\"#8FD3F4\" stroke=\"#0B1530\" stroke-width=\"2.6\"/><rect x=\"66\" y=\"8\" width=\"8\" height=\"7\" rx=\"2\" fill=\"#2E7DD1\" stroke=\"#0B1530\" stroke-width=\"2.2\"/><rect x=\"63\" y=\"24\" width=\"14\" height=\"6\" fill=\"#F4EFE3\"/></g></svg>", "pp": "<svg viewBox=\"0 0 96 96\" aria-hidden=\"true\"><defs><linearGradient id=\"gppG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4BC0CE\"/><stop offset=\"1\" stop-color=\"#16606F\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"24\" fill=\"url(#gppG)\"/><path d=\"M10 46h14M6 56h16M12 66h10\" stroke=\"#E6FBFF\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M26 44l24-11 24 11v26L50 81 26 70z\" fill=\"#D9A86C\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M26 44l24 11 24-11M50 55v26\" fill=\"none\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M38 38.5l24 11\" stroke=\"#F4EFE3\" stroke-width=\"6\"/><circle cx=\"74\" cy=\"24\" r=\"12\" fill=\"#FFD95A\" stroke=\"#0B1530\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M68 24l4 4 8-8\" fill=\"none\" stroke=\"#0B1530\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"};
const G=[
 {k:"gk",dir:"grid-keeper",lk:"gk-lang",sk:"gk-scores",n:["Grid Keeper","Grid Keeper"],tag:["Energy","Énergie"],tc:"#7FA6F5",tcd:"#2F5DB8",
  d:["Balance clean power and demand, day and night.","Équilibrez énergie propre et demande, de jour comme de nuit."],
  pr:[["Supply and demand","Solar and wind variability","Storage"],["Offre et demande","Variabilité solaire et éolienne","Stockage"]],
  best:a=>{const m=Math.max(...a.map(r=>+r.mwh||0));return m+" MWh";}, row:r=>(+r.mwh||0)+" MWh"},
 {k:"cr",dir:"cargo-rush",lk:"cr-lang",sk:"cr-scores",n:["Cargo Rush","Cargo Rush"],tag:["Logistics","Logistique"],tc:"#F6B46A",tcd:"#B35A1C",
  d:["Load containers fast and waste no space.","Chargez vite les conteneurs, sans perdre d’espace."],
  pr:[["Load efficiency","Space planning","Fewer trips, less CO₂"],["Taux de remplissage","Optimisation de l’espace","Moins de trajets, moins de CO₂"]],
  best:a=>pts(Math.max(...a.map(r=>+r.score||0))), row:r=>pts(+r.score||0)},
 {k:"br",dir:"boardroom",lk:"br-lang",sk:"br-scores",n:["Boardroom","Boardroom"],tag:["Leadership","Leadership"],tc:"#B896EE",tcd:"#6B45B8",
  d:["Run the company. Keep all four gauges alive.","Dirigez l’entreprise. Gardez les quatre jauges en vie."],
  pr:[["ESG trade-offs","Delayed consequences","Stakeholder balance"],["Arbitrages ESG","Conséquences différées","Équilibre des parties prenantes"]],
  best:a=>qtr(Math.max(...a.map(r=>+r.q||0))), row:r=>qtr(+r.q||0)},
 {k:"si",dir:"sort-it",lk:"si-lang",sk:"si-scores",n:["Sort It","Tri Express"],tag:["Circular economy","Économie circulaire"],tc:"#6BC489",tcd:"#2E7D4F",
  d:["Grab flying waste and throw it in the right bin.","Attrapez les déchets en vol et lancez-les dans la bonne poubelle."],
  pr:[["Sorting rules","Tricky items","Contamination"],["Règles de tri","Objets piégeux","Contamination"]],
  best:a=>pts(Math.max(...a.map(r=>+r.score||0))), row:r=>pts(+r.score||0)},
 {k:"pp",dir:"pick-pack",lk:"pp-lang",sk:"pp-scores",n:["Pick & Pack","Pick & Pack"],tag:["Supply chain","Supply chain"],tc:"#4BC0CE",tcd:"#16707F",
  d:["Pick, pack and ship every order the green way.","Préparez, emballez et expédiez chaque commande au plus propre."],
  pr:[["Order accuracy","Right-sized packaging","Low-carbon transport"],["Exactitude des commandes","Emballage ajusté","Transport bas carbone"]],
  best:a=>pts(Math.max(...a.map(r=>+r.score||0))), row:r=>pts(+r.score||0)}
];
const nfl=n=>Number(n).toLocaleString(fr()?"fr-FR":"en-US");
function pts(n){ return nfl(n)+" pts"; }
function qtr(q){ return T(`Year ${1+Math.floor(q/4)} · Q${1+q%4}`,`Année ${1+Math.floor(q/4)} · T${1+q%4}`); }
function scores(g){ try{ const a=JSON.parse(localStorage.getItem(g.sk)||"[]"); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
const nm=g=>g.n[fr()?1:0], tg=g=>g.tag[fr()?1:0], ds=g=>g.d[fr()?1:0];
function daily(){ const d=Math.floor(Date.now()/864e5); return G[d%G.length]; }
function tagCol(g){ return modeNow()==="day"?g.tcd:g.tc; }
function icon(g,cls){ return `<span class="gm-ic ${cls||""}">${IC[g.k]}</span>`; }

function view(){
  const dg=daily(), ds_=scores(dg);
  const u2=document.documentElement.classList.contains("ui2"), sub=T("Two-minute games to practise what you learn.","Des jeux de deux minutes pour pratiquer ce que vous apprenez.");
  /* new look: same header, subtitle and section headings as Explore (u2page, u2sub, u2h) */
  return `${u2?`<div class="u2page u2wide gm-wrap"><h1>${T("Games","Jeux")}</h1><p class="u2sub">${sub}</p>`:`<div class="wrap gm-wrap"><div class="herotop"><div><h1>${T("Games","Jeux")}</h1><p class="muted" style="margin:8px 0 0">${sub}</p></div></div>`}
  <button class="gm-day" data-game="${dg.k}" aria-label="${T("Game of the day","Jeu du jour")}: ${esc(nm(dg))}">
    ${icon(dg,"big")}
    <span class="gm-dt"><span class="gm-k">${T("Game of the day","Jeu du jour")}</span><b>${esc(nm(dg))}</b><span>${esc(ds(dg))}</span>${ds_.length?`<span class="gm-best">${T("Your best","Votre record")}: ${dg.best(ds_)}</span>`:""}</span>
    <span class="gm-play">${T("Play","Jouer")}</span></button>
  <h2 class="${u2?"u2h":"sec"}">${T("All games","Tous les jeux")}</h2>
  <div class="gm-grid">${G.map(g=>`<button class="gm-tile" data-game="${g.k}">${icon(g)}<b>${esc(nm(g))}</b><span style="color:${tagCol(g)}">${esc(tg(g))}</span></button>`).join("")}
   <div class="gm-tile gm-soon" aria-hidden="true"><span class="gm-ic gm-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><b>${T("More soon","Bientôt")}</b><span>&nbsp;</span></div></div></div>`;
}

function fmtD(ms){ try{ return new Date(ms).toLocaleDateString(fr()?"fr-FR":"en-GB",{day:"numeric",month:"short"}); }catch(e){ return ""; } }
function sheet(k){
  const g=G.find(x=>x.k===k); if(!g) return; close("gmsheet");
  const a=scores(g), recent=a.slice().sort((x,y)=>(y.at||0)-(x.at||0)).slice(0,3);
  const o=document.createElement("div"); o.id="gmsheet"; o.className="gm-sheet-ov"; o.setAttribute("role","dialog"); o.setAttribute("aria-label",nm(g));
  o.innerHTML=`<div class="gm-sheet"><span class="gm-grab"></span>
   <div class="gm-sh-top">${icon(g,"big")}<div><span class="gm-tag" style="color:${tagCol(g)};border-color:${tagCol(g)}">${esc(tg(g))}</span><h2>${esc(nm(g))}</h2><p>${esc(ds(g))}</p></div></div>
   <div class="gm-k">${T("What you practise","Ce que vous pratiquez")}</div>
   <div class="gm-chips">${g.pr[fr()?1:0].map(p=>`<span>${esc(p)}</span>`).join("")}</div>
   <div class="gm-stats"><div><b>${a.length?g.best(a):"–"}</b><small>${T("your best","votre record")}</small></div><div><b>${a.length}</b><small>${T("rounds played","parties jouées")}</small></div></div>
   ${recent.length?`<div class="gm-k">${T("Recent rounds","Parties récentes")}</div><div class="gm-recent">${recent.map((r,i)=>`<div class="${i===0?"on":""}"><span>${fmtD(r.at)}</span><b>${g.row(r)}</b></div>`).join("")}</div>`:""}
   <button class="btn gold gm-go" data-gplay="${g.k}">${T("Play","Jouer")}</button>
   <button class="btn line gm-close" data-gclose="1">${T("Back to games","Retour aux jeux")}</button></div>`;
  o.addEventListener("click",e=>{ if(e.target===o) close("gmsheet"); });
  document.body.appendChild(o); requestAnimationFrame(()=>o.classList.add("on"));
  setTimeout(()=>{ const b=o.querySelector(".gm-go"); b&&b.focus({preventScroll:true}); },60);
}
function close(id){ const o=document.getElementById(id); if(!o) return; o.classList.remove("on"); setTimeout(()=>o.remove(),280); if(id==="gmplay"){ document.body.classList.remove("gm-playing"); render(false); } }
function play(k){
  const g=G.find(x=>x.k===k); if(!g) return; close("gmsheet");
  try{ localStorage.setItem(g.lk,L()); }catch(e){}
  const o=document.createElement("div"); o.id="gmplay"; o.className="gm-play-ov"; o.setAttribute("role","dialog"); o.setAttribute("aria-label",nm(g));
  o.innerHTML=`<div class="gm-bar"><button class="gm-back" aria-label="${T("Back to games","Retour aux jeux")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>${T("Games","Jeux")}</button><b>${esc(nm(g))}</b><span></span></div>
   <iframe src="games/${g.dir}/index.html" title="${esc(nm(g))}" allow="autoplay"></iframe>`;
  document.body.appendChild(o); document.body.classList.add("gm-playing"); requestAnimationFrame(()=>o.classList.add("on"));
  o.querySelector(".gm-back").onclick=()=>{ if(history.state&&history.state.gm) history.back(); else close("gmplay"); };
  try{ history.pushState({gm:1},""); }catch(e){}
  setTimeout(()=>{ try{ o.querySelector("iframe").focus(); }catch(e){} },400);
}
window.addEventListener("popstate",()=>{ if(document.getElementById("gmplay")) close("gmplay"); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ if(document.getElementById("gmsheet")) close("gmsheet"); } });

const css=`
.gm-wrap{padding-bottom:24px}
.gm-day{width:100%;display:flex;align-items:center;gap:14px;margin:14px 0 4px;padding:14px;border-radius:24px;text-align:left;color:var(--ink);background:linear-gradient(135deg,rgba(53,99,196,.38),var(--surface));border:1.5px solid var(--gold);box-shadow:0 0 26px -6px rgba(243,213,138,.35);transition:transform .15s}
.gm-day:active{transform:scale(.98)}
.gm-dt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.gm-dt b{font-family:var(--serif);font-size:24px;line-height:1.05;font-weight:700}
.gm-dt>span:not(.gm-k){font-size:13px;color:var(--muted);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gm-dt .gm-best{color:var(--gold);font-weight:700}
.gm-k{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
.gm-play{flex:none;padding:10px 15px;border-radius:14px;background:var(--gold);color:#0B1430;font-weight:800;font-size:15px}
.gm-ic{display:block;flex:none;width:74px;height:74px;border-radius:20px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.3))}
.gm-ic svg{width:100%;height:100%;display:block}
.gm-ic.big{width:80px;height:80px}
.gm-wrap .herotop h1{margin-bottom:0}.gm-wrap .sec{margin:18px 0 10px}
.gm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 10px;margin-top:6px}
.gm-tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 2px;border:0;background:none;color:var(--ink);text-align:center;border-radius:20px;transition:transform .15s}
.gm-tile:active{transform:scale(.95)}
.gm-tile b{font-size:14.5px;font-weight:800;line-height:1.15}
.gm-tile>span:last-child{font-size:12px;font-weight:700;line-height:1.15;margin-top:-2px}
.gm-soon{color:var(--muted)}.gm-soon b{color:var(--muted)}
.gm-lock{border:2px dashed var(--line);display:flex;align-items:center;justify-content:center;filter:none}.gm-lock svg{width:30px;height:30px}
@media(min-width:760px){html:not(.ui2) .gm-grid{grid-template-columns:repeat(6,minmax(0,1fr))}html:not(.ui2) .gm-day{max-width:640px}}
.gm-sheet-ov{position:fixed;inset:0;z-index:120;background:rgba(4,8,22,.55);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .28s}
.gm-sheet-ov.on{opacity:1}
.gm-sheet{width:100%;max-width:520px;max-height:92vh;overflow:auto;padding:12px 20px calc(22px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:var(--sheetbg,#14234A);color:var(--ink);border-top:1.5px solid var(--gold);display:flex;flex-direction:column;gap:12px;transform:translateY(40px);transition:transform .35s cubic-bezier(.2,1.2,.4,1)}
[data-theme=day] .gm-sheet{--sheetbg:#FBF6EE}
.gm-sheet-ov.on .gm-sheet{transform:none}
.gm-grab{align-self:center;width:44px;height:5px;border-radius:3px;background:var(--line)}
.gm-sh-top{display:flex;gap:16px;align-items:center}
.gm-sh-top h2{margin:6px 0 2px;font-family:var(--serif);font-size:30px;line-height:1.05}
.gm-sh-top p{margin:0;font-size:14px;color:var(--muted)}
.gm-tag{display:inline-block;padding:2px 10px;border-radius:999px;border:1px solid;font-size:12px;font-weight:800}
.gm-chips{display:flex;flex-wrap:wrap;gap:6px}.gm-chips span{padding:6px 11px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-size:13px;font-weight:700}
.gm-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.gm-stats div{padding:10px;border-radius:16px;background:var(--bg);border:1px solid var(--line);text-align:center}
.gm-stats b{display:block;font-family:var(--serif);font-size:24px;color:var(--gold)}
.gm-stats small{font-size:12px;color:var(--muted);font-weight:700}
.gm-recent{display:flex;flex-direction:column;gap:6px}
.gm-recent div{display:flex;justify-content:space-between;padding:8px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-size:14px;font-weight:700}
.gm-recent div.on{border-color:var(--gold)}.gm-recent b{color:var(--gold)}
.gm-sheet .btn{width:100%;justify-content:center}
.gm-play-ov{position:fixed;inset:0;z-index:150;background:#0B1634;display:flex;flex-direction:column;opacity:0;transform:scale(.98);transition:opacity .3s,transform .3s}
.gm-play-ov.on{opacity:1;transform:none}
.gm-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:calc(6px + env(safe-area-inset-top,0px)) 10px 6px;background:#081028;border-bottom:1px solid rgba(243,213,138,.25);color:#F4EFE4}
.gm-bar b{font-family:var(--serif);font-size:19px;color:#F3D58A}.gm-bar>span{width:88px}
.gm-back{display:flex;align-items:center;gap:4px;min-height:44px;width:88px;padding:0 6px;border:0;background:none;color:#F3D58A;font-weight:800;font-size:14px}.gm-back svg{width:20px;height:20px}
.gm-play-ov iframe{flex:1;width:100%;border:0;display:block;background:#0B1634}
/* desktop: games are built for a phone, so they play in a phone-sized frame centred on a dimmed screen */
@media(min-width:700px){.gm-play-ov{inset:auto;left:50%;top:50%;width:min(460px,100vw);height:min(900px,calc(100vh - 32px));border-radius:24px;overflow:hidden;border:1px solid rgba(232,193,106,.35);box-shadow:0 0 0 100vmax rgba(4,9,26,.86),0 24px 60px rgba(0,0,0,.5);transform:translate(-50%,-50%) scale(.98)}.gm-play-ov.on{transform:translate(-50%,-50%)}}
body.gm-playing{overflow:hidden}body.gm-playing .tabs{display:none}
@media (prefers-reduced-motion:reduce){.gm-sheet,.gm-sheet-ov,.gm-play-ov,.gm-day,.gm-tile{transition:none}}`;
const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);

window.ACAD_GAMES={view,sheet,play,close};
})();
