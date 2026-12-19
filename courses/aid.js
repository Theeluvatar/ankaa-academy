/* AI-Assisted Development (aid). Rebuilt AI track, course 6, Dec 2026; replaces ai4 on Brahim's approval.
   Built from courses/aid-m1.js, aid-m2.js and aid-ex.js. Outline: docs/outline-aid.md.
   Sources: stable practice on specs, version control (Git), testing, secret management, dependency hygiene; package hallucination
   ("slopsquatting") documented in 2025 research on AI code generation; Morocco Law 09-08, EU GDPR, Quebec Law 25.
   Case organisation, people and figures are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AID_M||[]).filter(Boolean);
window.ACAD_COURSES.aid={id:"aid",label:_("AI TRACK · BUILDING TOOLS","PARCOURS IA · CRÉER DES OUTILS"),
 t:_("AI-Assisted Development for Professionals","Le développement assisté par l’IA pour les professionnels"),
 d:_("Building small, useful tools with AI coding assistants, without being a developer: choosing the lightest tool, chat assistants and coding agents, writing a spec, small checked steps, version control and a test version, testing, debugging, secrets and keys, personal data, packages, releasing, knowing when to call a professional, documentation and ownership. Played as the traceability lead of an argan oil cooperative network exporting to France and Canada.","Construire de petits outils utiles avec des assistants de code IA, sans être développeur : choisir l’outil le plus léger, assistants de conversation et agents de code, rédiger une spécification, petites étapes vérifiées, contrôle de version et version de test, tests, débogage, secrets et clés, données personnelles, paquets, publication, savoir quand faire appel à un professionnel, documentation et responsabilité. Joué comme responsable traçabilité d’un réseau de coopératives d’huile d’argan exportant en France et au Canada."),
 case:{icon:"🌳",name:"Arganis Cooperative",h:_("38 cooperatives, one traceability need","38 coopératives, un besoin de traçabilité"),p:_("A network of women’s cooperatives near Essaouira producing argan oil for buyers in France and Canada, who now ask for traceability from tree to bottle. No developer on staff: you build the tools with AI, safely.","Un réseau de coopératives féminines près d’Essaouira produisant de l’huile d’argan pour des acheteurs en France et au Canada, qui exigent la traçabilité de l’arbre au flacon. Aucun développeur : vous construisez les outils avec l’IA, en sécurité.")},
 certDisc:_("Ankaa Partners training certificate. Not a software engineering qualification and not issued by any AI provider.","Certificat de formation Ankaa Partners. Ce n’est pas une qualification d’ingénieur logiciel ni un titre délivré par un fournisseur d’IA."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aid=window.AID_EX||[];
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aid");
})();
