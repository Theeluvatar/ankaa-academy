/* Supply chain course 4 — Logistics, Networks and Distribution. */
(function(){
const _=(en,fr)=>({en,fr});
window.ACAD_COURSES = window.ACAD_COURSES || {};
window.ACAD_COURSES.sl = {
  id:"sl", label:_("SUPPLY CHAIN · COURSE 4","SUPPLY CHAIN · COURS 4"),
  t:_("Logistics, Networks and Distribution","Logistique, réseaux et distribution"),
  d:_("Decide how many warehouses and where, choose transport modes and loads, plan routes, size and staff a warehouse, handle export documents, customs value and origin, and design reverse flows and circular packaging.","Décider combien d’entrepôts et où, choisir modes de transport et chargements, planifier les tournées, dimensionner et staffer un entrepôt, gérer documents export, valeur en douane et origine, et concevoir flux inverses et emballages circulaires."),
  case:{icon:"🚚",name:"Atlas Foods",h:_("Four warehouses, fifteen export containers a month: is it the right network?","Quatre entrepôts, quinze conteneurs export par mois : est-ce le bon réseau ?"),p:_("The board wants a costed answer. You will build it from the warehouse map to the customs bill to the crates that come back.","Le conseil veut une réponse chiffrée. Vous la construirez de la carte des entrepôts à la facture de douane jusqu’aux caisses qui reviennent.")},
  modules:(window.SLM||[]).filter(Boolean),
  exam:window.SLEXAM||[]
};
})();
