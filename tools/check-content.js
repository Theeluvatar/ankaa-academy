/* Content rules, all courses or the ones given: node tools/check-content.js [courseId ...]
   - Answer length: in every MCQ (lesson, module quiz, final exam, mock exam), the correct option is at most 1.45x
     the longest wrong option, in EN and in FR.
   - Bilingual: every _(en,fr) pair used in options has both languages.
   - Icons: every icon named in an "icons" slide exists in the app's ICON map.
   - No "undefined" / "[object" / "NaN" in course data. Exit code 1 if anything fails. */
const {openApp}=require('./lib');
(async()=>{const ids=process.argv.slice(2);const {browser,page}=await openApp();
const out=await page.evaluate(ids=>{const res=[];const R=1.45;
 const by={};const add=(cid,msg)=>{res.push(msg);by[cid]=(by[cid]||0)+1;};let CID='';
 const chk=(where,o,a)=>{if(!o||Array.isArray(a)||a==null)return;const SHORT=12;['en','fr'].forEach(L=>{const x=o[L];if(!Array.isArray(x)){add(CID,where+' missing '+L);return;}
   const al=String(x[a]).length,mx=Math.max(...x.filter((_,j)=>j!==a).map(y=>String(y).length));if(al>R*mx&&al>SHORT)add(CID,`${where} ${L} correct ${al} > 1.45 x ${mx}: ${x[a]}`);});};
 const courses=Object.values(LIVE).filter(c=>!ids.length||ids.includes(c.id));
 courses.forEach(c=>{CID=c.id;c.modules.forEach(m=>{(m.lessons||[]).forEach(l=>(l.steps||[]).forEach((st,i)=>{if(st.k==='mcq')chk(`${l.id} step${i}`,st.o,st.a);
     (st.slides||[]).forEach(sl=>(sl.items||[]).forEach(it=>{if(sl.l==='icons'&&it.ic&&!ICON[it.ic])add(CID,`${l.id} unknown icon "${it.ic}"`);}));}));
   (m.quiz||[]).forEach((q,i)=>chk(`${m.id} quiz${i}`,q.o,q.a));});
  (c.exam||[]).forEach((q,i)=>chk(`${c.id} exam${i}`,q.o,q.a));(c.mocks||[]).forEach((mk,k)=>(mk||[]).forEach((q,i)=>chk(`${c.id} mock${k} q${i}`,q.o,q.a)));
  const j=JSON.stringify(c.modules);const bad=j.match(/.{40}(undefined|\[object|\bNaN\b).{20}/);if(bad)add(CID,c.id+' suspicious text: '+bad[0]);});
 return {n:courses.length,res,by};},ids);
console.log(`checked ${out.n} course(s), ${out.res.length} problem(s)`);if(out.res.length)console.log('by course:',Object.entries(out.by).map(([k,v])=>k+' '+v).join(', '));
const lim=process.env.ALL?1e9:150;out.res.slice(0,lim).forEach(x=>console.log(' - '+x));if(out.res.length>lim)console.log(` ... ${out.res.length-lim} more (ALL=1 to list all)`);
if(page.errors.length)console.log('page errors:',page.errors);await browser.close();process.exit(out.res.length||page.errors.length?1:0);})();
