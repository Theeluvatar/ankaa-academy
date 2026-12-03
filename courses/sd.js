/* Supply chain course — Demand Planning and S&OP. */
(function(){
const _=(en,fr)=>({en,fr});
window.ACAD_COURSES = window.ACAD_COURSES || {};
window.ACAD_COURSES.sd = {
  id:"sd", label:_("SUPPLY CHAIN · COURSE 1","SUPPLY CHAIN · COURS 1"),
  t:_("Demand Planning and S&OP","Planification de la demande et S&OP"),
  d:_("Clean a sales history, forecast it by hand with moving averages, exponential smoothing and seasonal indices, measure error and bias, and build the S&OP pack that turns a forecast into a decision.","Nettoyer un historique de ventes, le prévoir à la main par moyennes mobiles, lissage exponentiel et indices saisonniers, mesurer l’erreur et le biais, et construire le dossier S&OP qui transforme une prévision en décision."),
  case:{icon:"📦",name:"Atlas Foods",h:_("A Casablanca food manufacturer that keeps running out of stock during Ramadan","Un fabricant alimentaire casablancais toujours en rupture pendant le Ramadan"),p:_("About 900 people, biscuits, sauces and couscous, four regional warehouses and exports to France and Spain. You join as demand planner with a messy history and an S&OP meeting in five weeks.","Environ 900 personnes, biscuits, sauces et couscous, quatre entrepôts régionaux et des exportations vers la France et l’Espagne. Vous arrivez comme planificateur de la demande avec un historique désordonné et un S&OP dans cinq semaines.")},
  modules:(window.SDM||[]).filter(Boolean),
  exam:window.SDEXAM||[]
};
})();
