/* Final exams loader (Nov 2026). Loaded after every course file.
   Each window.ACAD_EXAMS[courseId] is an array of {q, o, a, w} built with _(en, fr).
   a is an option index, or an array of indexes for "select all that apply".
   Options are written in a fixed order (correct answer usually first) and shuffled here
   with a seed per question, so the position of the right answer varies but never changes
   between visits. */
(function(){
const EX = window.ACAD_EXAMS || {};
const C = window.ACAD_COURSES || {};
function seedOf(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function shuffleQ(q,key){
  const n=q.o.en.length, idx=[...Array(n).keys()], r=rng(seedOf(key));
  for(let i=n-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
  const pos=k=>idx.indexOf(k);
  return {...q, o:{en:idx.map(k=>q.o.en[k]), fr:idx.map(k=>q.o.fr[k])}, a:Array.isArray(q.a)?q.a.map(pos).sort((x,y)=>x-y):pos(q.a)};
}
const READY = window.ACAD_EXAMS_READY = {};
Object.keys(EX).forEach(id=>{
  READY[id] = EX[id].map((q,i)=>shuffleQ(q,id+":"+i));
  if(C[id]) C[id].exam = READY[id];   /* courses built in the main script (c1) pick theirs up there */
});
/* Mock exams: window.ACAD_MOCKS[courseId] = [ [q...], [q...], ... ]. The first one is the default exam. */
Object.keys(window.ACAD_MOCKS||{}).forEach(id=>{
  const ms=window.ACAD_MOCKS[id].map((m,k)=>m.map((q,i)=>shuffleQ(q,id+":m"+k+":"+i)));
  READY[id]=ms[0]; if(C[id]){ C[id].mocks=ms; C[id].exam=ms[0]; }
});
/* Module quizzes of courses written with the correct option first are shuffled the same way. */
(window.ACAD_SHUFFLE_QUIZ||[]).forEach(id=>{
  const c=C[id]; if(!c) return;
  c.modules.forEach(m=>{ m.quiz=(m.quiz||[]).map((q,i)=>shuffleQ(q,id+":"+m.id+":"+i)); });
});
})();
