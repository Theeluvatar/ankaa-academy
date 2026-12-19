/* AI Fundamentals for Professionals (aif). Pilot of the rebuilt AI track, Dec 2026. Built from courses/aif-m1.js to aif-m5.js.
   Sources checked 19 Dec 2026:
   - EU AI Act Article 4 (AI literacy) as amended by the Digital Omnibus on AI (in force mid-July 2026): providers and deployers must
     "take measures to support the development of AI literacy"; no specific level mandated; national market surveillance authorities
     supervise from 2 August 2026; applies since 2 February 2025. European Commission, AI Literacy Q&A, digital-strategy.ec.europa.eu.
   - GDPR (Regulation (EU) 2016/679): Art. 5 principles, Art. 6 lawful bases, Art. 9 special categories, Art. 22 automated decisions,
     Art. 28 processors, Chapter V transfers. The broader Digital Omnibus on data and privacy is still in the legislative process.
   - Morocco: Law 09-08 (18 Feb 2009) and Decree 2-09-165, supervised by the CNDP; prior declaration or authorisation of processing;
     reform discussed but not enacted as of Nov 2026 (Chambers Data Protection 2026; CMS expert guide).
   - Canada: PIPEDA remains in force; Bill C-36 (Protecting Privacy and Consumer Data Act) tabled 15 June 2026 to replace Part 1,
     before Parliament (Gowling WLG, McCarthy Tétrault, June 2026).
   - Token rule of thumb and pricing model from providers' public documentation; all prices in the course are labelled as examples.
   Independent training; not affiliated with any AI provider. Case company and people are fictional. */
(function(){
const _=(en,fr)=>({en,fr});
const M=(window.AIF_M||[]).filter(Boolean);
const EX=window.AIF_EX||[];
window.ACAD_COURSES.aif={id:"aif",label:_("AI TRACK · FOUNDATION","PARCOURS IA · FONDAMENTAUX"),
 t:_("AI Fundamentals for Professionals","Les fondamentaux de l’IA pour les professionnels"),
 d:_("How language models produce answers and why they fail, tokens, context and cost, choosing the right model and plan, prompts that give usable work, checking every output, and keeping confidential and personal data safe under the GDPR, Moroccan and Canadian rules and the EU AI literacy duty. Played as the new AI adoption lead of a food manufacturer.","Comment les modèles de langage produisent leurs réponses et pourquoi ils se trompent, jetons, contexte et coût, choix du bon modèle et de la bonne offre, requêtes qui donnent un travail exploitable, vérification de chaque résultat, et protection des données confidentielles et personnelles selon le RGPD, les règles marocaines et canadiennes et l’obligation européenne de maîtrise de l’IA. Joué comme nouveau responsable du déploiement de l’IA d’un industriel de l’agroalimentaire."),
 case:{icon:"🥫",name:"Orvella Foods",h:_("Three teams, one quarter, no rules yet","Trois équipes, un trimestre, aucune règle encore"),p:_("Sustainability, HR and finance start using AI assistants at once. You choose the tools, teach the teams to brief and check them, and keep supplier contracts and employee data out of the wrong places.","Développement durable, RH et finance adoptent l’IA en même temps. Vous choisissez les outils, apprenez aux équipes à bien les briefer et à vérifier, et gardez contrats fournisseurs et données salariés hors des mauvais endroits.")},
 certDisc:_("Ankaa Partners training certificate. Not a qualification issued by any AI provider or regulator. Ankaa Partners is not affiliated with any AI provider.","Certificat de formation Ankaa Partners. Ce n’est pas une qualification délivrée par un fournisseur d’IA ou un régulateur. Ankaa Partners n’est affilié à aucun fournisseur d’IA."),
 modules:M,exam:[]};
(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).aif=EX;
(window.ACAD_SHUFFLE_QUIZ=window.ACAD_SHUFFLE_QUIZ||[]).push("aif");
})();
