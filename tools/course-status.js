/* Writes docs/COURSES.md: the status of every course in the catalogue, read from the app itself.
   Usage from the repo root: node tools/course-status.js   (run it after adding or deepening a course, then commit the file). */
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');
const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'dangerously',resources:'usable',url:'file://'+path.join(root,'index.html')+'#home'});
const w=dom.window;w.scrollTo=()=>{};
setTimeout(()=>{
  const LIVE=w.eval('LIVE'),EX=w.ACAD_EXAMS||{},PLACE=w.ACAD_ART_PLACE||{};let DOMAIN={};try{DOMAIN=w.eval('DOMAIN')}catch(e){}
  const DN={sus:'Sustainability',sc:'Supply chain',ai:'AI',opex:'Operational excellence',iso:'ISO management systems',ene:'Climate and energy'};
  const rows=[];
  for(const id of Object.keys(LIVE)){const c=LIVE[id];if(!c||!c.modules)continue;
    const ms=c.modules.filter(Boolean);let L=0,S=0;ms.forEach(m=>(m.lessons||[]).forEach(l=>{L++;S+=(l.steps||[]).length}));
    const ex=(EX[id]||c.exam||[]).length;const mocks=c.mocks?c.mocks.length:0;const art=(PLACE[id]||[]).length;
    const t=(c.t&&(c.t.en||c.t))||id;rows.push({id,t,dom:DN[DOMAIN[id]]||DOMAIN[id]||'',M:ms.length,L,S,ex:mocks?`${mocks} mocks`:String(ex),art});}
  rows.sort((a,b)=>(a.dom+a.id).localeCompare(b.dom+b.id));
  const today=new Date().toISOString().slice(0,10);
  let md=`# Course catalogue status\n\nGenerated ${today} by \`node tools/course-status.js\` from the app itself. Do not edit by hand: change the courses, then run the script again.\n\n${rows.length} courses, ${rows.reduce((s,r)=>s+r.L,0)} lessons. "Engravings" counts the drawings and key-figure screens placed in the course (0 = still to draw; see \`PENDING.md\`). Live or test only: compare with \`main\` in the review log.\n\n| Domain | Id | Course | Modules | Lessons | Steps | Final exam (questions) | Engravings |\n|---|---|---|---|---|---|---|---|\n`;
  rows.forEach(r=>{md+=`| ${r.dom} | \`${r.id}\` | ${r.t} | ${r.M} | ${r.L} | ${r.S} | ${r.ex} | ${r.art} |\n`});
  fs.writeFileSync(path.join(root,'docs','COURSES.md'),md);console.log('docs/COURSES.md:',rows.length,'courses');process.exit(0);
},2500);
