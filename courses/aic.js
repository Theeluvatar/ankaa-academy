/* Connected AI: Assistants on Your Own Documents and Tools (aic). Rebuilt AI track, course 4, Dec 2026; replaces ai2 on Brahim's approval.
   Built from courses/aic-m1.js, aic-m2.js and aic-ex.js. Outline: docs/outline-aic.md.
   Sources checked 19 Dec 2026: Model Context Protocol open-sourced by Anthropic in November 2024, now under the Agentic AI Foundation (Linux Foundation);
   specification 2026-07-28 with a stateless core and hardened authorisation (modelcontextprotocol.io blog, 28 Jul 2026; AAIF blog; The Register, 29 Jul 2026).
   Retrieval-augmented generation, least privilege and prompt-injection guidance are stable practice (OWASP Top 10 for LLM applications: prompt injection,
   excessive agency, sensitive information disclosure). Case company, people and pilot figures are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AIC_M||[]).filter(Boolean);
window.ACAD_COURSES.aic={id:"aic",label:_("AI TRACK · CONNECTED AI","PARCOURS IA · IA CONNECTÉE"),
 t:_("Connected AI: Assistants on Your Own Documents and Tools","IA connectée : des assistants sur vos documents et vos outils"),
 d:_("Giving AI your company’s context safely: why a model alone guesses, when to paste, retrieve or connect, choosing a pilot, how retrieval works, preparing documents, access rights, cited answers and “I don’t know”, the Model Context Protocol, read and write tools, vetting servers, prompt injection, test sets, quality measures, day-to-day running, build or buy. Played as the project lead of a packaging manufacturer in Morocco, France and Canada.","Donner à l’IA le contexte de l’entreprise en sécurité : pourquoi un modèle seul devine, quand coller, rechercher ou connecter, choisir un pilote, fonctionnement de la recherche documentaire, préparation des documents, droits d’accès, réponses citées et « je ne sais pas », le Model Context Protocol, outils de lecture et d’écriture, vérification des serveurs, injection d’instructions, jeux de test, mesures de qualité, exploitation, acheter ou construire. Joué comme chef de projet d’un fabricant d’emballages présent au Maroc, en France et au Canada."),
 case:{icon:"📦",name:"Veltis Packaging",h:_("300 questions a week, the same answers","300 questions par semaine, les mêmes réponses"),p:_("A packaging maker with 1,300 staff in Agadir, Lille and Montreal. Customers, auditors and staff ask about certificates, policies, ESG data and orders. You build the assistant that answers from Veltis’s own sources, safely.","Un fabricant d’emballages de 1 300 salariés à Agadir, Lille et Montréal. Clients, auditeurs et salariés posent des questions sur certificats, politiques, données ESG et commandes. Vous bâtissez l’assistant qui répond à partir des sources de Veltis, en sécurité.")},
 certDisc:_("Ankaa Partners training certificate. Not a qualification issued by any AI provider or standards body.","Certificat de formation Ankaa Partners. Ce n’est pas une qualification délivrée par un fournisseur d’IA ou un organisme de normalisation."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aic=window.AIC_EX||[];
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aic");
})();
