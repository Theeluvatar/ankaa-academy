/* No-scroll rule for slide decks: opens every slide of every deck and checks that the page never scrolls and the slide
   does not overflow its card. Usage: node tools/check-fit.js [courseId ...]  (default: all courses)
   Options: W=411 H=760 (phone viewport), LANG=en|fr, MINZOOM=0.9.
   The app shrinks a crowded slide (CSS zoom, down to 0.66) so that it fits. A slide that needed shrinking below MINZOOM is
   reported as "dense": it fits only because its text was made smaller, which is what learners see as an overloaded slide.
   Real web fonts are used when tools/node_modules/@fontsource is installed (see lib.js); without them results are optimistic.
   Exit code 1 if anything overflows or is dense. */
const {openApp,wait}=require('./lib');
(async()=>{const W=+process.env.W||411,H=+process.env.H||760;const LG=process.env.LANG_||process.env.LANG2||'en',MINZ=+(process.env.MINZOOM||0.9);const {browser,page}=await openApp({width:W,height:H,lang:LG});if(!page.fontsOK)console.log('warning: web fonts not installed, run npm install in tools/');
let ids=process.argv.slice(2);if(!ids.length)ids=await page.evaluate(()=>Object.keys(LIVE));const bad=[];let nd=0;
for(const cid of ids){const L=await page.evaluate(cid=>{const out=[];LIVE[cid].modules.forEach(m=>(m.lessons||[]).forEach(l=>(l.steps||[]).forEach((s,si)=>{if(s.k==='vis'&&s.v!=='mind')out.push([m.id,l.id,si,(s.slides||[]).length])})));return out},cid);
 for(const [mid,lid,si,n] of L){nd++;await page.evaluate((mid,lid,si,cid)=>{S.course=cid;openSub({type:'lesson',m:mid,l:lid});LS.started=true;LS.step=si;initStep(curStep().st);render();},mid,lid,si,cid);await wait(450);
   await page.evaluate(si=>{if(!document.querySelector('.deck')){LS.started=true;LS.step=si;initStep(curStep().st);render();}},si);await wait(200);
  for(let k=0;k<n;k++){if(k){await page.evaluate(()=>deckMove(1));await wait(380);}
   const r=await page.evaluate(()=>{const de=document.documentElement;const d=document.querySelector('.deck');if(!d)return {page:de.scrollHeight-innerHeight,inner:0,vfit:'no deck'};
     const i=Math.round(d.scrollLeft/Math.max(1,d.clientWidth));const s=[...d.querySelectorAll('.slide')][i];const sl=s&&s.querySelector('.sl');return {page:de.scrollHeight-innerHeight,inner:s?s.scrollHeight-s.clientHeight:0,vfit:!!document.querySelector('.lwrap.vfit'),z:sl&&sl.style.zoom?+sl.style.zoom:1,kind:sl?[...sl.classList].join('.'):''}});
   if(r.page>2||r.inner>4||r.vfit!==true)bad.push(`${lid} step${si} slide${k}: page +${r.page}px, inside slide +${r.inner}px, fit layout ${r.vfit}`);else if(r.z<MINZ)bad.push(`${lid} step${si} slide${k}: dense, shrunk to ${Math.round(r.z*100)}% (${r.kind})`);}}}
console.log(`${W}x${H} ${LG}: ${nd} decks in ${ids.length} course(s), ${bad.length} problem(s)`);bad.forEach(b=>console.log(' - '+b));if(page.errors.length)console.log('page errors:',page.errors.slice(0,5));
await browser.close();process.exit(bad.length||page.errors.length?1:0);})();
