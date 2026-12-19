/* AI for ESG and Sustainability Work (aie). Rebuilt AI track, course 2, Dec 2026. Built from courses/aie-m1.js to aie-m3.js and aie-ex.js.
   Sources checked 19 Dec 2026:
   - Revised ESRS: Commission delegated act adopted 3 July 2026, published in the OJ 21 Sept 2026; applies to financial years beginning on or
     after 1 Jan 2027, early use for 2026 allowed; over 60% fewer mandatory and over 70% fewer total datapoints (European Commission, EFRAG, Forvis Mazars).
   - Canada: CSSB CSDS 1 and 2 (Dec 2024) voluntary; CSA paused its mandatory climate rule on 23 April 2025 (CSA notice; IFRS jurisdictional snapshot).
   - Morocco: ESG report required of issuers by AMMC circular 03/19 (AMMC; SNRT News).
   - IFRS S2 structure (strategy, risk management, metrics and targets; internal carbon price disclosed if used): IFRS Foundation.
   - EU Directive 2024/825 (Empowering Consumers for the Green Transition) applies from 27 Sept 2026 (Commission Q&A; Baker McKenzie; Freshfields).
   - Canada Competition Act environmental claims provisions (2024): claims must rest on adequate and proper testing / internationally recognised methodology.
   - AI footprint: Google, Aug 2025, median Gemini Apps text prompt 0.24 Wh, 0.03 gCO2e, 0.26 mL water; other published estimates range to several Wh
     and 10-50 mL per prompt (Google technical paper arXiv 2508.15734 and the estimates it reviews). IEA "Energy and AI" (2025) for data centre totals.
   Independent training; case company and people fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AIE_M||[]).filter(Boolean);
const EX=window.AIE_EX||[];
window.ACAD_COURSES.aie={id:"aie",label:_("AI TRACK · SUSTAINABILITY PRACTICE","PARCOURS IA · PRATIQUE DURABILITÉ"),
 t:_("AI for ESG and Sustainability Work","L’IA pour le travail ESG et développement durable"),
 d:_("Using AI on real sustainability work: regulatory watch and reading standards, supplier data requests, extraction from bills, quality checks and honest estimation, double materiality support, supplier screening, peer benchmarking, climate risk summaries, disclosures traced to evidence, green claims under the 2026 EU rules, ratings questionnaires, assurable records and AI’s own footprint. Played as the ESG reporting lead of a cement group in Morocco, France and Canada.","Utiliser l’IA sur un vrai travail de durabilité : veille réglementaire et lecture des normes, demandes de données fournisseurs, extraction de factures, contrôles qualité et estimation honnête, appui à la double matérialité, criblage des fournisseurs, comparaison avec les pairs, synthèses de risque climatique, publications rattachées aux preuves, allégations environnementales sous les règles européennes de 2026, questionnaires de notation, traces vérifiables et empreinte propre de l’IA. Joué comme responsable du reporting ESG d’un cimentier présent au Maroc, en France et au Canada."),
 case:{icon:"🏗️",name:"Norvia Building Materials",h:_("A first assured report, three rulebooks","Un premier rapport vérifié, trois référentiels"),p:_("A listed cement group facing its first limited assurance, with data spread over three countries and 212 suppliers. You decide where AI speeds the work and where it must not touch it.","Un cimentier coté face à sa première vérification limitée, avec des données dans trois pays et 212 fournisseurs. Vous décidez où l’IA accélère le travail et où elle ne doit pas y toucher.")},
 certDisc:_("Ankaa Partners training certificate. Not a qualification issued by any regulator, standard setter or AI provider.","Certificat de formation Ankaa Partners. Ce n’est pas une qualification délivrée par un régulateur, un normalisateur ou un fournisseur d’IA."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aie=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aie");
})();
