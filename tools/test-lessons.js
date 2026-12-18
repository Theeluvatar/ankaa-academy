/* Plays every lesson, module quiz and final exam of the given courses through the real tap UI (jsdom), solving each exercise.
   Usage from the repo root: node tools/test-lessons.js c1 g1 ...   Prints "<id> lessons N steps M {...} OK" per course, or the failures. */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8'),{runScripts:'dangerously',resources:'usable',beforeParse:w=>{w.ACAD_UI='classic';},url:'file://'+require('path').join(__dirname,'..','index.html')+'#home'});
const w=dom.window,d=w.document;w.scrollTo=()=>{};
const c=s=>{const e=d.querySelector(s);if(!e)throw new Error('missing '+s);e.click()};const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ids=process.argv.slice(2);
// solve via the real tap UI
function solve(st){
  const tx=w.eval('tx');
  switch(st.k){
    case 'mcq': c(`[data-pick="${st.a}"]`);break;
    case 'multi': st.a.forEach(j=>c(`[data-pick="${j}"]`));break;
    case 'spot': st.a.forEach(j=>c(`[data-spot="${j}"]`));break;
    case 'sort': st.items.forEach((it,i)=>{c(`[data-tapsort="${i}"]`);c(`[data-tapbucket="${it[1]}"]`)});break;
    case 'match': tx(st.pairs).forEach((p,i)=>{c(`[data-ml="${i}"]`);c(`[data-mr="${i}"]`)});break;
    case 'fill': st.a.forEach(b=>c(`[data-word="${b}"]`));break;
    case 'num': { const inp=d.getElementById('numIn'); inp.value=String(st.a); inp.dispatchEvent(new w.Event('input',{bubbles:true})); break; }
    case 'order': { // bubble sort with arrow buttons
      const n=tx(st.items).length;
      for(let pass=0;pass<n;pass++) for(let p=0;p<n-1;p++){ const L=w.eval('LS.ordList'); if(L[p]>L[p+1]) c(`[data-mv="${p}:1"]`); }
      break; }
  }
}
w.addEventListener('load',async()=>{try{
 await wait(50);
 for(const id of ids){
  w.location.hash="explore"; await wait(30); c(`[data-open="${id}"]`);await wait(30);
  const course=w.eval('cur()');let nles=0,nsteps=0,errs=[],types={};
  for(const m of course.modules){
   for(const l of m.lessons){
    c(`[data-lesson="${m.id}:${l.id}"]`);await wait(5);c('[data-start]');nles++;
    for(let s=0;s<l.steps.length;s++){
      const st=l.steps[s];nsteps++;types[st.k]=(types[st.k]||0)+1;
      if(st.k!=='learn'&&st.k!=='vis'){ solve(st); c('[data-chk]'); if(!d.querySelector('.sheet.ok'))errs.push(l.id+' step'+s+' '+st.k); }
      const h=d.getElementById('app').innerHTML; if(/undefined|\[object|\bNaN\b/.test(h)) {errs.push(l.id+' render '+s);const mm=h.match(/.{80}(undefined|\[object|\bNaN\b).{40}/);console.log('CTX',mm&&mm[0]);}
      d.querySelectorAll('[data-deckbtn]').forEach(x=>x.removeAttribute('data-deckbtn'));c('[data-next]');
    }
    if(!d.querySelector('.finish'))errs.push(l.id+' no finish');
    c('[data-go="course"]');await wait(5);
   }
   c(`[data-quiz="${m.id}"]`);await wait(5);
   m.quiz.forEach((q,i)=>c(`[data-ans="${i}:${q.a}"]`));c('[data-check]');
   if(!d.querySelector('.result'))errs.push(m.id+' quiz');
   c('[data-go="course"]');await wait(5);
  }
  console.log(id,'lessons',nles,'steps',nsteps,JSON.stringify(types),errs.length?'ERR '+errs.slice(0,8).join(','):'OK');
  c('[data-lang="fr"]');c('[data-go="home"]');await wait(10);
  if(/undefined|\[object/.test(d.getElementById('app').innerHTML))console.log('BAD FR');
  c('[data-lang="en"]');
 }
}catch(e){console.log("FAIL",e.message)} setTimeout(()=>process.exit(0),50);});
