/* No-scroll rule for slide decks: opens every slide of every deck and checks that the page never scrolls and the slide
   does not overflow its card. Usage: node tools/check-fit.js [courseId ...]  (default: all courses)
   Options: W=411 H=760 (phone viewport). Exit code 1 if anything overflows. */
const {openApp,wait}=require('./lib');
(async()=>{const W=+process.env.W||411,H=+process.env.H||760;const {browser,page}=await openApp({width:W,height:H});
let ids=process.argv.slice(2);if(!ids.length)ids=await page.evaluate(()=>Object.keys(LIVE));const bad=[];let nd=0;
for(const cid of ids){const L=await page.evaluate(cid=>{const out=[];LIVE[cid].modules.forEach(m=>(m.lessons||[]).forEach(l=>(l.steps||[]).forEach((s,si)=>{if(s.k==='vis'&&s.v!=='mind')out.push([m.id,l.id,si,(s.slides||[]).length])})));return out},cid);
 for(const [mid,lid,si,n] of L){nd++;await page.evaluate((mid,lid,si,cid)=>{S.course=cid;openSub({type:'lesson',m:mid,l:lid});LS.started=true;LS.step=si;initStep(curStep().st);render();},mid,lid,si,cid);await wait(450);
   await page.evaluate(si=>{if(!document.querySelector('.deck')){LS.started=true;LS.step=si;initStep(curStep().st);render();}},si);await wait(200);
  for(let k=0;k<n;k++){if(k){await page.evaluate(()=>deckMove(1));await wait(380);}
   const r=await page.evaluate(()=>{const de=document.documentElement;const d=document.querySelector('.deck');if(!d)return {page:de.scrollHeight-innerHeight,inner:0,vfit:'no deck'};
     const i=Math.round(d.scrollLeft/Math.max(1,d.clientWidth));const s=[...d.querySelectorAll('.slide')][i];return {page:de.scrollHeight-innerHeight,inner:s?s.scrollHeight-s.clientHeight:0,vfit:!!document.querySelector('.lwrap.vfit')}});
   if(r.page>2||r.inner>4||r.vfit!==true)bad.push(`${lid} step${si} slide${k}: page +${r.page}px, inside slide +${r.inner}px, fit layout ${r.vfit}`);}}}
console.log(`${W}x${H}: ${nd} decks in ${ids.length} course(s), ${bad.length} problem(s)`);bad.forEach(b=>console.log(' - '+b));if(page.errors.length)console.log('page errors:',page.errors.slice(0,5));
await browser.close();process.exit(bad.length||page.errors.length?1:0);})();
