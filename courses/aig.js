/* AI Governance, Risk and Regulation (aig). Rebuilt AI track, course 3, Dec 2026. Built from courses/aig-m1.js to aig-m3.js and aig-ex.js. Outline: docs/outline-aig.md.
   Sources checked 19 Dec 2026:
   - EU AI Act, Regulation (EU) 2024/1689, as amended by the Digital Omnibus on AI, Regulation (EU) 2026/1744 (signed 8 July 2026, OJ 24 July 2026,
     in force 27 July 2026): Annex III high-risk from 2 Dec 2027, Annex I from 2 Aug 2028; Article 50 from 2 Aug 2026, Art. 50(2) marking for systems
     already on the market by 2 Dec 2026; new ban on non-consensual sexual deepfake apps (European Parliament, Council, White & Case, Paul Weiss, CMS).
   - Prohibited practices (Art. 5) and AI literacy (Art. 4) since 2 Feb 2025; deployer duties Art. 26 (oversight, logs at least six months,
     informing workers' representatives and affected people); penalties Art. 99 (EUR 35M/7%, 15M/3%, 7.5M/1%; lower of the two for SMEs).
   - Canada: AIDA died with Bill C-27 (prorogation, Jan 2025); Bill C-36 (Protecting Privacy and Consumer Data Act) tabled 15 June 2026, privacy only,
     with transparency duties for automated decision systems (ISED, Fasken, Bennett Jones). Quebec Law 25: notice of decisions based exclusively on
     automated processing (s. 12.1, private sector act), in force Sept 2023.
   - Morocco: no AI-specific law in force; Law 09-08 and the CNDP; draft framework law "Digital X.0" (Nov 2025); "Morocco AI 2030" roadmap (12 Jan 2026);
     EU clients pass AI Act duties to suppliers (TelQuel, Aug 2026).
   - NIST AI RMF 1.0 (Jan 2023) and Generative AI Profile NIST AI 600-1 (July 2024); ISO/IEC 42001:2023.
   Independent training; case company and people fictional; not legal advice. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AIG_M||[]).filter(Boolean);
const EX=window.AIG_EX||[];
window.ACAD_COURSES.aig={id:"aig",label:_("AI TRACK · GOVERNANCE","PARCOURS IA · GOUVERNANCE"),
 t:_("AI Governance, Risk and Regulation","Gouvernance, risques et réglementation de l’IA"),
 d:_("Governing the AI a company actually uses: the AI inventory and shadow AI, the risks that matter, provider and deployer roles, the EU AI Act after its 2026 amendment (prohibited practices, high-risk duties, transparency, AI literacy, penalties), Canada and Quebec, Morocco, reach through contracts, the NIST AI RMF, ISO/IEC 42001, the AI policy, the risk register, vendor checks, human oversight, incidents and board reporting. Played as the AI governance lead of a logistics group in Morocco, France and Canada.","Gouverner l’IA qu’une entreprise utilise vraiment : inventaire et IA de l’ombre, risques qui comptent, rôles de fournisseur et de déployeur, l’AI Act après sa modification de 2026 (pratiques interdites, haut risque, transparence, maîtrise de l’IA, sanctions), le Canada et le Québec, le Maroc, la portée par les contrats, le NIST AI RMF, l’ISO/IEC 42001, la politique IA, le registre des risques, le contrôle des fournisseurs, la surveillance humaine, les incidents et le compte rendu au conseil. Joué comme responsable de la gouvernance de l’IA d’un groupe logistique présent au Maroc, en France et au Canada."),
 case:{icon:"🚚",name:"Talmar Logistics",h:_("24 AI systems, 21 never reviewed","24 systèmes d’IA, 21 jamais examinés"),p:_("A logistics group with 2,400 staff in Tangier, Lyon and Montreal, using AI to screen applicants, plan routes, answer customers and watch for driver fatigue. You build its AI governance before the deadlines arrive.","Un groupe logistique de 2 400 salariés à Tanger, Lyon et Montréal, qui utilise l’IA pour trier des candidats, planifier des tournées, répondre aux clients et détecter la fatigue des chauffeurs. Vous bâtissez sa gouvernance de l’IA avant les échéances.")},
 certDisc:_("Ankaa Partners training certificate. Not legal advice, and not a qualification issued by any regulator, standard setter or AI provider.","Certificat de formation Ankaa Partners. Ce n’est pas un conseil juridique ni une qualification délivrée par un régulateur, un normalisateur ou un fournisseur d’IA."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aig=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aig");
})();
