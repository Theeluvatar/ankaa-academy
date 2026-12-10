/* Engraving finish for the course drawings (ACAD_ART): gives every line drawing the depth of an engraved plate.
   - closed shapes get a solid paper face and a hatched shadow offset down-right, like a copperplate engraving;
   - existing hatch fills get a denser, crisper hatch;
   - outlines get a very slight hand-drawn wobble.
   Runs in the browser once per drawing and language, results cached. Shapes that already sit on top of earlier
   content are left transparent so nothing gets covered. */
(function(){
const cache={};
const NS="http://www.w3.org/2000/svg";
const SHAPES="rect,circle,ellipse,polygon,path";
let host=null;
function hostEl(){ if(host) return host; host=document.createElement("div"); host.setAttribute("aria-hidden","true");
  host.style.cssText="position:absolute;left:-9999px;top:0;width:300px;height:210px;overflow:hidden;visibility:hidden"; document.body.appendChild(host); return host; }
function closed(el){ const t=el.tagName.toLowerCase(); if(t!=="path") return true; return /z\s*$/i.test((el.getAttribute("d")||"").trim()); }
function inSkip(el){ return !!el.closest("defs,pattern,clipPath,mask,marker,text"); }
function stroked(el){ const s=el.getAttribute("stroke")||(el.closest("[stroke]")&&el.closest("[stroke]").getAttribute("stroke")); return s&&s!=="none"; }
function fillOf(el){ const f=el.getAttribute("fill"); if(f!=null) return f; const p=el.parentNode&&el.parentNode.closest&&el.parentNode.closest("[fill]"); return p?p.getAttribute("fill"):"black"; }
function engrave(svgText){
  if(!svgText||svgText.indexOf("<svg")<0) return svgText;
  const h=hostEl(); h.innerHTML=svgText; const svg=h.querySelector("svg"); if(!svg) return svgText;
  if(svg.getAttribute("data-engraved")) return svgText;
  const uid="e"+Math.random().toString(36).slice(2,7);
  const defs=document.createElementNS(NS,"defs");
  defs.innerHTML=`<pattern id="${uid}h" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.6" stroke="currentColor" stroke-width=".55" opacity=".8"/></pattern>
<pattern id="${uid}s" width="2.1" height="2.1" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.1" stroke="currentColor" stroke-width=".7" opacity=".85"/></pattern>
<filter id="${uid}w" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1400" height="1200"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.4"/></filter>`;
  svg.insertBefore(defs,svg.firstChild);
  // crisper hatch everywhere the drawing used the global one
  svg.querySelectorAll('[fill="url(#hatch)"]').forEach(e=>e.setAttribute("fill",`url(#${uid}h)`));
  const all=[...svg.querySelectorAll(SHAPES)].filter(e=>!inSkip(e));
  const boxes=new Map(); all.forEach(e=>{ try{ const b=e.getBBox(); boxes.set(e,b); }catch(_){ } });
  const texts=[...svg.querySelectorAll("text")].map(t=>{ try{ return [t,t.getBBox()]; }catch(_){ return null; } }).filter(Boolean);
  const vb=(svg.getAttribute("viewBox")||"0 0 300 210").split(/\s+/).map(Number), area=vb[2]*vb[3];
  all.forEach((e,i)=>{
    if(!stroked(e)||!closed(e)) return; const b=boxes.get(e); if(!b||b.width<6||b.height<6) return;
    if(b.width*b.height>area*.75) return;                      // frames around the whole drawing stay as they are
    const f=fillOf(e); const isNone=f==="none"||f==="transparent", isHatch=/url\(#/.test(f);
    if(!isNone&&!isHatch) return;                               // solid colour fills keep their colour
    // does an earlier element sit inside this shape? then keep it transparent so it is not covered
    let covers=false; for(let k=0;k<i&&!covers;k++){ const o=boxes.get(all[k]); if(o&&o.x>=b.x-1&&o.y>=b.y-1&&o.x+o.width<=b.x+b.width+1&&o.y+o.height<=b.y+b.height+1&&o.width*o.height<b.width*b.height) covers=true; }
    // hatched shadow, offset down-right
    const sh=e.cloneNode(false); ["stroke","stroke-width","stroke-dasharray","filter","class","style","id","opacity"].forEach(a=>sh.removeAttribute(a));
    sh.setAttribute("fill",`url(#${uid}s)`); sh.setAttribute("stroke","none");
    const g=document.createElementNS(NS,"g"); g.setAttribute("transform","translate(4 4)"); g.setAttribute("class","eng-sh"); g.appendChild(sh);
    e.parentNode.insertBefore(g,e);
    if(!covers) for(const [t,o] of texts){ if((e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_PRECEDING)&&o.x>=b.x-2&&o.y>=b.y-2&&o.x+o.width<=b.x+b.width+2&&o.y+o.height<=b.y+b.height+2){ covers=true; break; } }
    if(isNone&&!covers) e.setAttribute("style",(e.getAttribute("style")||"")+";fill:var(--engpaper,#FBF6EE)");
    e.setAttribute("filter",`url(#${uid}w)`);
  });
  // open strokes (lines, curves) get the same slight wobble
  svg.querySelectorAll("path,line,polyline").forEach(e=>{ if(!inSkip(e)&&!e.getAttribute("filter")&&!e.closest(".eng-sh")) e.setAttribute("filter",`url(#${uid}w)`); });
  // fit the drawing to its content so it fills the plate
  try{ const bb=svg.getBBox(); if(bb.width>20&&bb.height>20){ const pad=8, x=bb.x-pad, y=bb.y-pad, w=bb.width+pad*2+4, hh=bb.height+pad*2+4;
    if(w*hh<area*.92) svg.setAttribute("viewBox",[x,y,w,hh].map(n=>Math.round(n*10)/10).join(" ")); } }catch(_){ }
  svg.setAttribute("data-engraved","1");
  const out=svg.outerHTML; h.innerHTML=""; return out;
}
window.engraveArt=function(key,svgText){ if(cache[key]!=null) return cache[key]; let r=svgText; try{ r=engrave(svgText); }catch(e){ r=svgText; } return cache[key]=r; };
})();
