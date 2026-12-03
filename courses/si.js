/* Supply chain course 2 — Inventory and Operations Planning. */
(function(){
const _=(en,fr)=>({en,fr});
window.ACAD_COURSES = window.ACAD_COURSES || {};
window.ACAD_COURSES.si = {
  id:"si", label:_("SUPPLY CHAIN · COURSE 2","SUPPLY CHAIN · COURS 2"),
  t:_("Inventory and Operations Planning","Stocks et planification des opérations"),
  d:_("Classify and value stock, size order quantities and safety stocks by hand, choose push or pull and the decoupling point, run MPS and MRP, compare them with DDMRP, and manage capacity and the bottleneck.","Classer et valoriser les stocks, dimensionner à la main quantités de commande et stocks de sécurité, choisir flux poussé ou tiré et le point de découplage, dérouler PDP et MRP, les comparer au DDMRP, et piloter la capacité et le goulot."),
  case:{icon:"🏭",name:"Atlas Foods",h:_("The same Casablanca plant, now from the supply side","La même usine casablancaise, côté approvisionnement"),p:_("The S&OP plan is agreed. Now flour, packaging and oven hours must match it, without stockouts and without tying up cash.","Le plan S&OP est validé. Il faut maintenant que farine, emballages et heures de four suivent, sans ruptures et sans immobiliser la trésorerie.")},
  modules:(window.SIM_||[]).filter(Boolean),
  exam:window.SIEXAM||[]
};
})();
