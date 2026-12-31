const {openApp,wait}=require('/home/claude/ankaa-academy/tools/lib.js');
(async()=>{const {browser,page}=await openApp({lang:'en',width:411,height:760});
const r=await page.evaluate(()=>{const ids=["c1"].concat(SPEC); const chk=new Set(["mcq","multi","sort","match","order","spot","num","fill"]); const o={};
ids.forEach(id=>{const c=LIVE[id]; let L=0,E=0; c.modules.forEach(m=>m.lessons.forEach(l=>{L++; E+=(l.steps||[]).filter(s=>chk.has(s.k)).length;})); const y=10*L+5*E; o[id]=Math.max(50,Math.round(2*y/50)*50);}); return o;});
console.log(Object.keys(r).length, JSON.stringify(r).slice(0,200)); await browser.close();})();
