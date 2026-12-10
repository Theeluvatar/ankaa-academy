/* Case company rule: in every course, the fictional case company is introduced (first "casecard" slide, first:true)
   before any slide or step mentions it, and exactly one casecard carries the introduction.
   Usage: node tools/check-case-order.js [courseId ...]   Exit code 1 on any problem. */
const {openApp}=require('./lib');
(async()=>{const ids=process.argv.slice(2);const {browser,page}=await openApp();
const out=await page.evaluate(ids=>{const res=[];Object.values(LIVE).filter(c=>!ids.length||ids.includes(c.id)).forEach(c=>{const nm=c.case&&c.case.name;if(!nm)return;
  const key=nm.toLowerCase().split(/[\s×]+/)[0];let seen=false,firsts=0,introduced=false;
  c.modules.forEach(m=>(m.lessons||[]).forEach(l=>(l.steps||[]).forEach((st,si)=>{
   const items=st.k==='vis'&&Array.isArray(st.slides)?[[{h:st.h,intro:st.intro},`${l.id} step${si} deck header`,'hdr'],...st.slides.map((sl,j)=>[sl,`${l.id} step${si} slide${j}`])]:[[st,`${l.id} step${si}`]];
   items.forEach(([o,where,kind])=>{if(o.l==='casecard'){if(o.first)firsts++;if(o.first&&seen&&!introduced)res.push(`${c.id}: introduction comes late at ${where}`);seen=true;return;}
     const t=JSON.stringify(o).toLowerCase();if(!t.includes(key))return;
     if(kind==='hdr'&&o.intro&&JSON.stringify(o.intro).toLowerCase().includes(key)){seen=true;introduced=true;return;}  // a deck whose intro presents the company
     if(!seen)res.push(`${c.id}: "${nm}" mentioned before it is introduced, at ${where}`);});})));
  if(firsts>1)res.push(`${c.id}: ${firsts} introduction slides`);});return res;},ids);
console.log(`${out.length} problem(s)`);out.forEach(x=>console.log(' - '+x));await browser.close();process.exit(out.length?1:0);})();
