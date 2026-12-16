/* Illustrated garden: an engraved landscape where each course the learner follows is a tree that grows with progress.
   gardenScene(items, opts) returns one SVG. items: [{id, label, prog, stage (0..4), cur, thirsty}], opts: {mode, vw, vh, empty, lang}. */
(function(){
function rng(seed){let a=0;for(const ch of String(seed))a=(a*31+ch.charCodeAt(0))|0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const f1=n=>Math.round(n*10)/10;
const PAL={
 day:{ink:"#25324F",leaf1:"#9CC28A",leaf2:"#4F8A5B",leafD:"#3E6B4A",leafL:"#E8F2C8",bloom:"#F6D9E0",bloomC:"#E0A33A",soil:"#B98E62",shadow:"rgba(40,60,40,.18)",
  sky1:"#F7E7CF",sky2:"#CFE3EC",mtn1:"#B9CBD6",mtn2:"#97B0C0",hill1:"#C9DDB0",hill2:"#A9C98F",hill3:"#86B074",grass:"#5E8F55",path:"#EAD9B6",water1:"#BBD6E0",water2:"#8FB7C8",sun:"#F6C65B",text:"#1B2540",acc:"#9A6414",bark1:"#8A6A4A",bark2:"#5E4630",label:"#FBF6EE",snow:.9},
 night:{ink:"#0A1128",leaf1:"#3F6E77",leaf2:"#1F4350",leafD:"#132C38",leafL:"#9FD3C7",bloom:"#F3D58A",bloomC:"#FFF4C8",soil:"#2A3550",shadow:"rgba(0,0,0,.35)",
  sky1:"#22305A",sky2:"#0B1430",mtn1:"#25345E",mtn2:"#1B284C",hill1:"#1E3A48",hill2:"#18303E",hill3:"#122634",grass:"#2E5A58",path:"#3A4466",water1:"#2B3E6A",water2:"#1B2A50",sun:"#F3E3B0",text:"#F5EEDD",acc:"#F3D58A",bark1:"#4A3F38",bark2:"#2A221E",label:"#16203A",snow:.35}};

function tree(x,y,sc,st,seed,p,uid){
  const R=rng(seed), o=[];
  if(st===0) return `<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="2" rx="22" ry="5" fill="${p.soil}" opacity=".9"/><path d="M-18 2q18-8 36 0" fill="none" stroke="${p.ink}" stroke-width=".8"/><path d="M0 0c-1-8 1-14 0-20" stroke="${p.ink}" stroke-width="1.4" fill="none"/><path d="M0-12c-7 1-13-3-15-10 8-1 13 3 15 10z" fill="url(#${uid})" stroke="${p.ink}" stroke-width=".8"/><path d="M0-17c5-4 12-6 17-3-4 6-11 7-17 3z" fill="url(#${uid})" stroke="${p.ink}" stroke-width=".8"/></g>`;
  const H=[0,48,84,120,138][st]*sc, sp=[0,22,40,58,66][st]*sc, tw=[0,3,6,9,11][st]*sc, lean=(R()*12-6)*sc;
  o.push(`<ellipse cx="${f1(x+sp*.25)}" cy="${y+2}" rx="${f1(sp*.9)}" ry="${f1(6*sc)}" fill="${p.shadow}"/>`);
  o.push(`<path d="M${f1(x-tw)} ${y} C${f1(x-tw*.7)} ${f1(y-H*.3)} ${f1(x-tw*.4+lean*.5)} ${f1(y-H*.5)} ${f1(x+lean-tw*.25)} ${f1(y-H*.62)} L${f1(x+lean+tw*.25)} ${f1(y-H*.62)} C${f1(x+tw*.4+lean*.5)} ${f1(y-H*.5)} ${f1(x+tw*.7)} ${f1(y-H*.3)} ${f1(x+tw)} ${y} Z" fill="url(#gBark)" stroke="${p.ink}" stroke-width=".9"/>`);
  o.push(`<path d="M${f1(x-tw*1.9)} ${y+1} Q${f1(x-tw)} ${y-2} ${f1(x-tw*.8)} ${f1(y-tw*1.4)} M${f1(x+tw*1.9)} ${y+1} Q${f1(x+tw)} ${y-2} ${f1(x+tw*.8)} ${f1(y-tw*1.4)}" fill="none" stroke="${p.ink}" stroke-width=".9"/>`);
  for(let k=0;k<3;k++){const bx=x-tw*.5+k*tw*.5;o.push(`<path d="M${f1(bx)} ${y-3} Q${f1(bx+R()*3-1.5)} ${f1(y-H*.3)} ${f1(bx+lean*.4)} ${f1(y-H*.55)}" fill="none" stroke="${p.ink}" stroke-width=".5" stroke-opacity=".5"/>`);}
  const nb=[0,2,4,6,7][st];
  for(let i=0;i<nb;i++){const a=(i%2?-1:1)*(25+R()*30)*Math.PI/180, yy=y-H*(.35+R()*.25), L=sp*(.45+R()*.35);
    const ex=x+lean*.6+Math.sin(a)*L, ey=yy-Math.cos(a)*L*.7;
    o.push(`<path d="M${f1(x+lean*.5)} ${f1(yy)} Q${f1((x+ex)/2)} ${f1(yy-8*sc)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="${p.ink}" stroke-width="${f1(Math.max(.8,tw*.35))}" stroke-linecap="round"/>`);}
  const cy=y-H*.72, n=[0,7,16,26,32][st], cl=[];
  for(let i=0;i<n;i++){const ang=R()*Math.PI*2, rr=Math.pow(R(),.6);
    cl.push([cy+Math.sin(ang)*sp*.7*rr-sp*.1, x+lean+Math.cos(ang)*sp*rr, (.28+R()*.14)*sp*(1.15-rr*.4)]);}
  cl.sort((a,b)=>a[0]-b[0]);
  cl.forEach(([cyy,cx,r])=>o.push(`<circle cx="${f1(cx+r*.18)}" cy="${f1(cyy+r*.2)}" r="${f1(r)}" fill="${p.leafD}"/>`));
  cl.forEach(([cyy,cx,r])=>o.push(`<circle cx="${f1(cx)}" cy="${f1(cyy)}" r="${f1(r*.92)}" fill="url(#${uid})" stroke="${p.ink}" stroke-width=".7" stroke-opacity=".55" filter="url(#gWob)"/>`));
  o.push(`<ellipse cx="${f1(x+lean+sp*.25)}" cy="${f1(cy+sp*.3)}" rx="${f1(sp*.75)}" ry="${f1(sp*.45)}" fill="url(#gHatchS)" opacity=".55"/>`);
  cl.slice(0,Math.max(2,n/3|0)).forEach(([cyy,cx,r])=>o.push(`<circle cx="${f1(cx-r*.3)}" cy="${f1(cyy-r*.35)}" r="${f1(r*.35)}" fill="${p.leafL}" opacity=".55"/>`));
  if(st===4) for(let i=0;i<22;i++){const ang=R()*Math.PI*2, rr=.1+R()*.9;
    o.push(`<g class="gbloom" transform="translate(${f1(x+lean+Math.cos(ang)*sp*rr*.95)} ${f1(cy+Math.sin(ang)*sp*.65*rr)})"><circle r="${f1(2.4*sc)}" fill="${p.bloom}" stroke="${p.ink}" stroke-width=".4"/><circle r="${f1(.9*sc)}" fill="${p.bloomC}"/></g>`);}
  return o.join("");
}

/* depth-ordered slots, as fractions of the planting band: [x, y, scale] */
const SLOTS=[[.25,420,1],[.76,466,.8],[.72,336,.55],[.16,322,.48],[.93,396,.52],[.06,392,.5],[.56,300,.42],[.88,300,.4],[.35,308,.4],[.62,410,.5],[.03,466,.62],[.97,470,.6]];

function gardenScene(items,opt){
  opt=opt||{}; const mode=opt.mode==="night"?"night":"day", p=PAL[mode], VH=opt.vh||460, VW=Math.max(390,Math.round(opt.vw||390)), fr=opt.lang==="fr";
  const R=rng("scene"+VW), o=[], band=Math.min(VW,640), bx0=(VW-band)/2, X=fx=>bx0+fx*band, dy=VH-560; // scene designed on 560 height; shift up
  o.push(`<svg class="gsvg" viewBox="0 ${-dy} ${VW} ${VH}" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${fr?"Votre jardin : un arbre par cours suivi":"Your garden: one tree per course"}"><defs>`);
  o.push(`<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky2}"/><stop offset=".75" stop-color="${p.sky1}"/></linearGradient>`);
  o.push(`<radialGradient id="gSun"><stop offset="0" stop-color="${p.sun}" stop-opacity=".9"/><stop offset=".35" stop-color="${p.sun}" stop-opacity=".35"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient>`);
  [[p.mtn1,p.mtn2],[p.hill1,p.hill2],[p.hill2,p.hill3],[p.hill3,p.grass]].forEach(([a,b],i)=>o.push(`<linearGradient id="gH${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`));
  o.push(`<linearGradient id="gBark" x1="0" x2="1"><stop offset="0" stop-color="${p.bark1}"/><stop offset="1" stop-color="${p.bark2}"/></linearGradient>`);
  o.push(`<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.water1}"/><stop offset="1" stop-color="${p.water2}"/></linearGradient>`);
  o.push(`<pattern id="gHatchS" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="3" stroke="${p.ink}" stroke-width=".5" stroke-opacity=".5"/></pattern>`);
  o.push(`<pattern id="gHatchM" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><line x1="0" y1="0" x2="3.2" y2="0" stroke="${p.ink}" stroke-width=".35" stroke-opacity=".35"/></pattern>`);
  o.push(`<filter id="gWob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><filter id="gSoft"><feGaussianBlur stdDeviation="4"/></filter>`);
  o.push(`<linearGradient id="gMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}" stop-opacity="0"/><stop offset="1" stop-color="${p.sky1}" stop-opacity=".7"/></linearGradient>`);
  items.forEach((it,i)=>o.push(`<radialGradient id="gL${i}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${p.leaf1}"/><stop offset="1" stop-color="${p.leaf2}"/></radialGradient>`));
  o.push(`</defs><rect x="0" y="${-dy-10}" width="${VW}" height="${VH+20}" fill="url(#gSky)"/>`);
  const sx=VW-90;
  if(mode==="day"){
    o.push(`<g class="gsun"><circle cx="${sx}" cy="120" r="70" fill="url(#gSun)"/><circle cx="${sx}" cy="120" r="22" fill="${p.sun}" stroke="${p.acc}" stroke-width=".8"/><g class="grays">`);
    for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%2?36:42;o.push(`<line x1="${f1(sx+Math.cos(a)*28)}" y1="${f1(120+Math.sin(a)*28)}" x2="${f1(sx+Math.cos(a)*l)}" y2="${f1(120+Math.sin(a)*l)}" stroke="${p.acc}" stroke-width=".9" stroke-linecap="round"/>`);}
    o.push(`</g></g>`);
    [[.54,168,.55],[.2,180,.5],[.92,196,.45]].forEach(([cx,cy,s])=>o.push(`<g opacity=".85" transform="translate(${f1(cx*VW)} ${cy}) scale(${s})"><g filter="url(#gSoft)" fill="#fff"><ellipse rx="46" ry="14"/><ellipse cx="-14" cy="-10" rx="22" ry="14"/><ellipse cx="14" cy="-14" rx="26" ry="18"/></g></g>`));
    [[0,0],[18,-10],[30,6]].forEach(([ax,ay])=>{const bx=VW*.3+ax,by=150+ay;o.push(`<path d="M${f1(bx-5)} ${by} q2.5-3 5 0 q2.5-3 5 0" fill="none" stroke="${p.ink}" stroke-width=".8"/>`);});
  } else {
    for(let i=0;i<Math.round(70*VW/390);i++) o.push(`<circle cx="${f1(R()*VW)}" cy="${f1(R()*250-dy*.3)}" r="${(.3+R()).toFixed(2)}" fill="#FFF4D6" opacity="${(.4+R()*.6).toFixed(2)}"/>`);
    o.push(`<circle cx="${sx}" cy="110" r="70" fill="url(#gSun)"/><path d="M${sx+6} 92a20 20 0 1 0 8 33a17 17 0 1 1 -8 -33z" fill="${p.sun}" stroke="#C9B57E" stroke-width=".6"/>`);
  }
  // mountains
  const pts=[];{let x=-10;while(x<=VW+20){pts.push([x,205+(R()*76-38)]);x+=18+R()*24;}}
  const md="M-10 330 "+pts.map(([a,b])=>`L${f1(a)} ${f1(b)}`).join(" ")+` L${VW+20} 330Z`;
  o.push(`<path d="${md}" fill="url(#gH0)" opacity=".75"/><path d="${md}" fill="url(#gHatchM)"/><path d="${pts.map(([a,b],i)=>(i?"L":"M")+f1(a)+" "+f1(b)).join(" ")}" fill="none" stroke="${p.ink}" stroke-width=".7" stroke-opacity=".6"/>`);
  pts.forEach(([a,b])=>{if(b<185)o.push(`<path d="M${f1(a-8)} ${f1(b+9)} L${f1(a)} ${f1(b)} L${f1(a+8)} ${f1(b+9)} l-4 -2 l-4 3 l-3 -3z" fill="#fff" opacity="${p.snow}"/>`);});
  o.push(`<rect x="0" y="200" width="${VW}" height="90" fill="url(#gMist)"/>`);
  const hill=(y0,amp,ph,fill)=>{let d=`M-10 600 L-10 ${y0} `;for(let x=0;x<=VW+30;x+=20)d+=`L${x} ${f1(y0+amp*Math.sin(x/70+ph)+amp*.4*Math.sin(x/23+ph*2))} `;d+=`L${VW+10} 600Z`;return `<path d="${d}" fill="${fill}"/><path d="${d}" fill="none" stroke="${p.ink}" stroke-width=".8" stroke-opacity=".5"/>`;};
  o.push(hill(262,10,.5,"url(#gH1)"));
  for(let i=0;i<Math.round(26*VW/390);i++){const fx=R()*VW,fy=262+10*Math.sin(fx/70+.5)+4,h=10+R()*12;o.push(`<path d="M${f1(fx)} ${f1(fy)} l${f1(-h*.25)} 0 l${f1(h*.25)} ${f1(-h)} l${f1(h*.25)} ${f1(h)}z" fill="${p.hill3}" stroke="${p.ink}" stroke-width=".4" stroke-opacity=".5"/>`);}
  o.push(hill(300,12,2.1,"url(#gH2)"));
  const px=X(.82);
  o.push(`<ellipse cx="${f1(px)}" cy="372" rx="62" ry="14" fill="url(#gWater)" stroke="${p.ink}" stroke-width=".8"/>`);
  for(let i=0;i<6;i++)o.push(`<path d="M${f1(px-40+i*4)} ${f1(367+i*2.4)} h${f1(20+R()*40)}" stroke="#fff" stroke-opacity=".5" stroke-width=".6"/>`);
  for(let i=0;i<9;i++){const rx=px-64+i*4+R()*4-2;o.push(`<path d="M${f1(rx)} 376 q${f1(R()*6-3)} -10 ${f1(R()*6-2)} -${f1(14+R()*8)}" fill="none" stroke="${p.grass}" stroke-width="1"/>`);}
  o.push(hill(372,8,4,"url(#gH3)"));
  const pa=X(.38), pb=X(.5);
  const pd=`M${f1(pa)} 600 C${f1(pa-10)} 470 ${f1(pa+60)} 440 ${f1(pa+20)} 400 S${f1(pa-30)} 340 ${f1(pb)} 300`;
  o.push(`<path d="${pd}" fill="none" stroke="${p.path}" stroke-width="26" stroke-linecap="round" opacity=".95"/><path d="${pd}" fill="none" stroke="${p.ink}" stroke-width=".6" stroke-dasharray="1 6" stroke-opacity=".6"/>`);
  // trees
  items=items.map((it,i)=>Object.assign({_i:i},it)).sort((a,b)=>((b.cur?1:0)-(a.cur?1:0))||(b.stage-a.stage));
  const placed=items.slice(0,SLOTS.length).map((it,i)=>({it,i,s:SLOTS[i]})).concat((opt.empty||0)>0?[]:[]);
  const empties=[]; for(let k=0;k<(opt.empty||0)&&items.length+k<SLOTS.length;k++) empties.push(SLOTS[items.length+k]);
  const all=placed.map(q=>({y:q.s[1],q})).concat(empties.map(s=>({y:s[1],e:s}))).sort((a,b)=>a.y-b.y);
  const labels=[], LB=[];
  all.forEach(({q,e})=>{
    if(e){const x=X(e[0]),y=e[1];o.push(`<a href="#cat" class="gempty"><g transform="translate(${f1(x)} ${y})"><ellipse rx="${f1(24*e[2]+6)}" ry="5" fill="none" stroke="${p.ink}" stroke-width=".9" stroke-dasharray="3 3" opacity=".6"/><circle cy="-14" r="9" fill="${p.label}" stroke="${p.ink}" stroke-opacity=".35"/><path d="M-4 -14h8M0 -18v8" stroke="${p.acc}" stroke-width="1.4" stroke-linecap="round"/></g></a>`);
      labels.push(`<a href="#cat"><g transform="translate(${f1(x)} ${y+10})"><text y="12" text-anchor="middle" font-family="Manrope,sans-serif" font-size="9.5" font-weight="700" fill="${p.text}" opacity=".7">${fr?"Planter un cours":"Plant a course"}</text></g></a>`);return;}
    const {it,i,s}=q, x=X(s[0]), y=s[1];
    o.push(`<g class="gtree${it.cur?" cur":""}" data-open="${it.id}" role="button" tabindex="0" aria-label="${it.aria||it.label}"><rect x="${f1(x-70*s[2]-10)}" y="${f1(y-175*s[2])}" width="${f1(140*s[2]+20)}" height="${f1(175*s[2]+24)}" fill="transparent"/>${tree(x,y,s[2]*1.15,it.stage,it.id,p,"gL"+i)}</g>`);
    const name=it.label.length>17?it.label.slice(0,16).trim()+"…":it.label, txt=`${name} · ${it.prog}`, w=Math.round(txt.length*5.6+(it.thirsty?36:24)), hl=it.stage===4, lx=Math.min(Math.max(x,w/2+6),VW-w/2-6); let ly=y+10; for(let g=0;g<6&&LB.some(r=>Math.abs(r[0]-lx)<(r[2]+w)/2+4&&Math.abs(r[1]-ly)<22);g++) ly+=22; LB.push([lx,ly,w]);
    labels.push(`<g class="glabel" data-open="${it.id}" transform="translate(${f1(lx)} ${ly})"><rect x="${-w/2}" y="0" width="${w}" height="20" rx="10" fill="${hl?p.acc:p.label}" stroke="${it.cur?p.acc:p.ink}" stroke-opacity="${it.cur?1:.25}" stroke-width="${it.cur?1.6:1}"/><text x="${it.thirsty?6:0}" y="13.5" text-anchor="middle" font-family="Manrope,sans-serif" font-size="10" font-weight="700" fill="${hl?p.label:p.text}">${esc_(name)} <tspan font-weight="600" opacity=".75">· ${esc_(it.prog)}</tspan></text>${it.thirsty?`<path transform="translate(${-w/2+12} 10)" d="M0-5c-2 3-3.5 4.6-3.5 6.2a3.5 3.5 0 0 0 7 0C3.5-.4 2-2 0-5z" fill="#6FA8C8"/>`:""}</g>`);
  });
  // card of the day on a signpost
  if(opt.card){ const cx=X(.485), cy=478, closed=opt.card==="closed";
    o.push(`<g class="gcard ${closed?"closed":"done"}" data-gcard="1" role="button" tabindex="0" aria-label="${fr?(closed?"Carte du jour : une carte vous attend":"Carte du jour"):(closed?"Card of the day: a card is waiting":"Card of the day")}">
<rect x="${f1(cx-34)}" y="${cy-104}" width="68" height="110" fill="transparent"/>
<ellipse cx="${f1(cx+6)}" cy="${cy+2}" rx="16" ry="4" fill="${p.shadow}"/>
<path d="M${f1(cx-2.5)} ${cy} L${f1(cx-2)} ${cy-62} L${f1(cx+2)} ${cy-62} L${f1(cx+2.5)} ${cy}Z" fill="url(#gBark)" stroke="${p.ink}" stroke-width=".8"/>
<path d="M${f1(cx-9)} ${cy-62}h18" stroke="${p.ink}" stroke-width="1.6" stroke-linecap="round"/>
${closed?`<circle class="gc-glow" cx="${f1(cx)}" cy="${cy-78}" r="30" fill="url(#gSun)"/>`:""}
<g class="gc-swing" style="transform-origin:${f1(cx)}px ${cy-62}px">
<path d="M${f1(cx)} ${cy-62}v5" stroke="${p.ink}" stroke-width=".8"/>
${closed?`<rect x="${f1(cx-15)}" y="${cy-99}" width="30" height="42" rx="4" fill="#16203A" stroke="#D9B45A" stroke-width="1.4"/><rect x="${f1(cx-12)}" y="${cy-96}" width="24" height="36" rx="2.5" fill="none" stroke="#D9B45A" stroke-width=".5" opacity=".7"/>
<text x="${f1(cx)}" y="${cy-70}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="22" font-weight="700" fill="#F3D58A">?</text>
<path class="gc-shine" d="M${f1(cx-22)} ${cy-60} l14 -44 h5 l-14 44z" fill="#fff" opacity="0"/>`
:`<rect x="${f1(cx-15)}" y="${cy-99}" width="30" height="42" rx="4" fill="#FBF6EA" stroke="#B7791F" stroke-width="1.2"/><path d="M${f1(cx-9)} ${cy-90}h18M${f1(cx-9)} ${cy-85}h13M${f1(cx-9)} ${cy-80}h16" stroke="${p.ink}" stroke-width=".6" opacity=".6"/><circle cx="${f1(cx)}" cy="${cy-68}" r="6" fill="#D9B45A"/><path d="M${f1(cx-3)} ${cy-68}l2 2 4-4" fill="none" stroke="#16203A" stroke-width="1.3"/>`}
</g>
${closed?[[-20,-96],[19,-88],[-17,-62],[22,-66]].map(([dx,dy],k)=>`<path class="gc-spark" style="animation-delay:${k*.45}s" transform="translate(${f1(cx+dx)} ${cy+dy})" d="M0-4L1 -1 4 0 1 1 0 4 -1 1 -4 0 -1 -1Z" fill="${p.acc}"/>`).join(""):""}
</g>`);
    labels.push(`<g class="glabel" data-gcard="1" transform="translate(${f1(cx)} ${cy+8})"><rect x="-40" y="0" width="80" height="18" rx="9" fill="${closed?"#16203A":p.label}" stroke="${closed?"#D9B45A":p.ink}" stroke-opacity="${closed?1:.25}"/><text y="12.5" text-anchor="middle" font-family="Manrope,sans-serif" font-size="9.5" font-weight="700" fill="${closed?"#F3D58A":p.text}">${fr?"Carte du jour":"Card of the day"}</text></g>`);
  }
  // foreground
  const pathX=y=>pa+ (y>440? (pa-10-pa)*(600-y)/160 : 20);
  for(let i=0;i<Math.round(160*VW/390);i++){const gx=R()*VW+(-5), gy=392+R()*168; if(Math.abs(gx-pathX(gy))<30&&gy>430) continue; const h=(4+R()*6)*(.6+(gy-380)/200);
    o.push(`<path d="M${f1(gx)} ${f1(gy)} q${f1(R()*4-2)} ${f1(-h/2)} ${f1(R()*6-3)} ${f1(-h)}" fill="none" stroke="${p.grass}" stroke-width=".9" stroke-opacity=".8"/>`);}
  const fc=[p.bloom,mode==="day"?"#FFFFFF":"#E8D9B0",p.sun];
  for(let i=0;i<Math.round(26*VW/390);i++){const fx=R()*VW,fy=420+R()*134; if(Math.abs(fx-pathX(fy))<30) continue; const c=fc[(R()*3)|0];
    o.push(`<g transform="translate(${f1(fx)} ${f1(fy)})"><path d="M0 0v6" stroke="${p.grass}" stroke-width=".8"/>${[0,1.26,2.51,3.77,5.03].map(a=>`<circle cx="${f1(Math.cos(a)*1.8)}" cy="${f1(Math.sin(a)*1.8)}" r="1.4" fill="${c}"/>`).join("")}<circle r="1" fill="${p.acc}"/></g>`);}
  if(mode==="night") for(let i=0;i<Math.round(22*VW/390);i++){const fx=20+R()*(VW-40),fy=300+R()*220;o.push(`<g class="gfly" style="animation-delay:${(R()*3).toFixed(2)}s"><circle cx="${f1(fx)}" cy="${f1(fy)}" r="5" fill="url(#gSun)"/><circle cx="${f1(fx)}" cy="${f1(fy)}" r="1.2" fill="#FFF4C8"/></g>`);}
  o.push(labels.join(""));
  o.push(`</svg>`);
  return o.join("");
}
function esc_(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
window.gardenScene=gardenScene;
// The home screen can be drawn before this file has loaded (slow network, first visit, app opened from another app):
// if the garden area is still empty, draw the screen again now that the garden exists.
try{ const g=document.querySelector(".gscene"); if(g&&!g.firstElementChild&&typeof render==="function") render(false); }catch(e){}
})();
