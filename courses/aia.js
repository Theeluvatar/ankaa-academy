/* Automation and AI Agents (aia). Rebuilt AI track, course 5, Dec 2026; replaces ai3 on Brahim's approval.
   Built from courses/aia-m1.js, aia-m2.js and aia-ex.js. Outline: docs/outline-aia.md.
   Sources: stable practice on workflows vs agents, least privilege, sandboxing and human checkpoints (OWASP Top 10 for LLM applications:
   excessive agency, prompt injection); French Labour Code art. L2312-8 (CSE consulted on the introduction of new technologies);
   Quebec Law 25 (automated decisions); Morocco Law 09-08. Case company, people and figures are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AIA_M||[]).filter(Boolean);
window.ACAD_COURSES.aia={id:"aia",label:_("AI TRACK · AUTOMATION","PARCOURS IA · AUTOMATISATION"),
 t:_("Automation and AI Agents","Automatisation et agents IA"),
 d:_("Automating real work with AI, safely: rules, workflows and agents, what an agent is made of, choosing what to automate, mapping the process first, rules for rules and AI for judgement, human checkpoints, errors and exceptions, permissions and budgets, testing in a sandbox and shadow mode, logs and accountability, measuring value, people and roles, and a register to scale. Played as the automation lead of a hotel group in Morocco, France and Canada.","Automatiser un vrai travail avec l’IA, en sécurité : règles, workflows et agents, de quoi est fait un agent, choisir quoi automatiser, cartographier d’abord, des règles pour les règles et l’IA pour le jugement, points de contrôle humains, erreurs et exceptions, droits et budgets, bac à sable et mode fantôme, journaux et responsabilité, mesure de la valeur, personnes et rôles, et un registre pour passer à l’échelle. Joué comme responsable de l’automatisation d’un groupe hôtelier présent au Maroc, en France et au Canada."),
 case:{icon:"🏨",name:"Solenne Hotels",h:_("244 hours a month on four tasks","244 heures par mois sur quatre tâches"),p:_("Nine hotels in Marrakech, Nice and Quebec City, 1,100 staff. Invoices, supplier questionnaires, guest complaints and energy reports eat hours every week. You automate them without losing control.","Neuf hôtels à Marrakech, Nice et Québec, 1 100 salariés. Factures, questionnaires fournisseurs, réclamations et rapports énergie dévorent des heures chaque semaine. Vous les automatisez sans perdre le contrôle.")},
 certDisc:_("Ankaa Partners training certificate. Not a qualification issued by any software or AI provider.","Certificat de formation Ankaa Partners. Ce n’est pas une qualification délivrée par un éditeur de logiciel ou d’IA."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aia=window.AIA_EX||[];
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aia");
})();
