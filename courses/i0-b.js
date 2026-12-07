/* Management systems foundations, extension (Dec 2026): accreditation, writing a policy and measurable objectives,
   a complete documented-information exercise, and managing an audit programme under ISO 19011. Loaded after i0.js. */
(function(){
const _=(en,fr)=>({en,fr});
const C=window.ACAD_COURSES&&window.ACAD_COURSES.i0; if(!C) return;
const mod=id=>C.modules.find(m=>m.id===id);

mod("i0m1").lessons.push(
{id:"i0m1l3",min:11,t:_("Who certifies the certifiers: accreditation","Qui certifie les certificateurs : l’accréditation"),
 goals:_(["Tell standard-setters, accreditation bodies and certification bodies apart","Check whether a certificate is accredited","Recognise worthless certificates"],["Distinguer organismes de normalisation, d’accréditation et de certification","Vérifier si un certificat est accrédité","Reconnaître les certificats sans valeur"]),
 steps:[
 {k:"vis",v:"deck",h:_("Three levels of trust","Trois niveaux de confiance"),slides:[
  {l:"flow",h:_("The chain","La chaîne"),steps:[
   {h:_("ISO","L’ISO"),p:_("Writes the standards. It does not certify anyone.","Rédige les normes. Elle ne certifie personne.")},
   {h:_("Accreditation body","Organisme d’accréditation"),p:_("Checks that certification bodies are competent and impartial, under ISO/IEC 17021-1. In Mexico, EMA.","Vérifie que les organismes de certification sont compétents et impartiaux, selon l’ISO/IEC 17021-1. Au Mexique, l’EMA.")},
   {h:_("Certification body","Organisme de certification"),p:_("Audits the company and issues the certificate.","Audite l’entreprise et délivre le certificat.")},
   {h:_("International recognition","Reconnaissance internationale"),p:_("Accreditation bodies that sign the IAF multilateral agreement recognise each other’s accredited certificates.","Les organismes d’accréditation signataires de l’accord multilatéral de l’IAF reconnaissent mutuellement les certificats accrédités.")}]},
  {l:"icons",h:_("How to check a certificate","Comment vérifier un certificat"),items:[
   {ic:"search",h:_("Accreditation mark","Marque d’accréditation"),p:_("The accreditation body’s mark and number on the certificate.","La marque et le numéro de l’organisme d’accréditation sur le certificat.")},
   {ic:"globe",h:_("Online database","Base en ligne"),p:_("IAF CertSearch and the certification body’s own register.","IAF CertSearch et le registre de l’organisme de certification.")},
   {ic:"doc",h:_("Scope and dates","Domaine et dates"),p:_("The scope covers the products and sites you buy from, and the certificate is in date.","Le domaine couvre les produits et sites concernés, et le certificat est valide.")}]}]},
 {k:"sort",q:_("Who does what?","Qui fait quoi ?"),cats:_(["ISO","Accreditation body","Certification body"],["ISO","Organisme d’accréditation","Organisme de certification"]),
  items:[[_("Publishes ISO 9001","Publie l’ISO 9001"),0],[_("Assesses a certifier’s competence","Évalue la compétence d’un certificateur"),1],[_("Runs Cordova’s stage 2 audit","Réalise l’audit d’étape 2 de Cordova"),2],[_("Issues Cordova’s certificate","Délivre le certificat de Cordova"),2]]},
 {k:"mcq",q:_("A supplier shows an ISO 14001 certificate with no accreditation mark and a scope of “all activities worldwide”. What should Cordova do?","Un fournisseur présente un certificat ISO 14001 sans marque d’accréditation, au domaine « toutes activités dans le monde ». Que doit faire Cordova ?"),
  o:_(["Verify it before relying on it","Accept it, a certificate is a certificate","Ask ISO to confirm it","Ignore the scope"],["Le vérifier avant de s’y fier","L’accepter, un certificat reste un certificat","Demander à l’ISO de le confirmer","Ignorer le domaine"]),a:0,
  w:_("Unaccredited certificates with vague scopes are a warning sign. ISO does not certify or confirm certificates.","Un certificat non accrédité au domaine vague est un signal d’alerte. L’ISO ne certifie pas et ne confirme pas les certificats.")}
 ]});

mod("i0m2").lessons.push(
{id:"i0m2l3",min:12,t:_("Writing a policy and a measurable objective","Rédiger une politique et un objectif mesurable"),
 goals:_(["Write a policy that fits the organization and contains the required commitments","Turn a policy into measurable objectives","Avoid slogans auditors will reject"],["Rédiger une politique adaptée qui contient les engagements exigés","Traduire une politique en objectifs mesurables","Éviter les slogans que les auditeurs rejettent"]),
 steps:[
 {k:"vis",v:"deck",h:_("From words to numbers","Des mots aux chiffres"),slides:[
  {l:"compare",neutral:true,h:_("Two quality policies","Deux politiques qualité"),
   left:{h:_("Generic","Générique"),items:_(["Quality is our passion. We strive for excellence in everything we do."],["La qualité est notre passion. Nous visons l’excellence en tout."])},
   right:{h:_("Fit for Cordova","Adaptée à Cordova"),items:_(["We machine pump parts that meet customer drawings first time, meet legal requirements and improve every year through measured objectives."],["Nous usinons des pièces de pompe conformes aux plans clients du premier coup, respectons les exigences légales et progressons chaque année par des objectifs mesurés."])}},
  {l:"flow",h:_("A measurable objective","Un objectif mesurable"),steps:[
   {h:_("Indicator","Indicateur"),p:_("Customer PPM.","PPM client.")},
   {h:_("Baseline","Référence"),p:_("120 PPM in 2025.","120 PPM en 2025.")},
   {h:_("Target and date","Cible et échéance"),p:_("60 PPM by December 2027.","60 PPM d’ici décembre 2027.")},
   {h:_("Owner and plan","Responsable et plan"),p:_("Quality manager; actions, resources, review monthly.","Responsable qualité ; actions, ressources, revue mensuelle.")}]}]},
 {k:"num",q:_("Cordova wants to halve customer PPM from 120. What is the target?","Cordova veut diviser par deux un PPM client de 120. Quelle est la cible ?"),a:60,tol:0,unit:_("PPM","PPM"),
  w:_("120 ÷ 2 = 60 PPM.","120 ÷ 2 = 60 PPM.")},
 {k:"num",q:_("After one year PPM is 84. What share of the planned reduction has been achieved?","Après un an, le PPM est de 84. Quelle part de la réduction prévue a été obtenue ?"),a:60,tol:0.1,unit:_("%","%"),
  w:_("(120 − 84) ÷ (120 − 60) = 36 ÷ 60 = 60%.","(120 − 84) ÷ (120 − 60) = 36 ÷ 60 = 60 %.")},
 {k:"spot",q:_("Cordova’s draft objectives. Tap those an auditor would challenge.","Les objectifs en projet de Cordova. Touchez ceux qu’un auditeur contesterait.") ,
  sents:_(["Cut customer PPM from 120 to 60 by December 2027.","Be the best supplier in Mexico.","Raise on-time delivery from 94% to 98% by June 2027.","Improve quality culture."],["Réduire le PPM client de 120 à 60 d’ici décembre 2027.","Être le meilleur fournisseur du Mexique.","Porter la livraison à l’heure de 94 % à 98 % d’ici juin 2027.","Améliorer la culture qualité."]),a:[1,3],
  w:_("Objectives must be measurable where practicable and monitored. Slogans cannot be tracked.","Les objectifs doivent être mesurables si possible et suivis. Un slogan ne se suit pas.")}
 ]},
{id:"i0m2l4",min:13,t:_("Documented information: a complete exercise","Information documentée : un exercice complet"),
 goals:_(["Build a document list for a small system","Apply approval, versioning and retention","Decide what not to write down"],["Construire la liste documentaire d’un petit système","Appliquer approbation, versions et conservation","Décider de ce qu’il ne faut pas écrire"]),
 steps:[
 {k:"vis",v:"deck",h:_("Cordova’s master list","La liste maîtresse de Cordova"),slides:[
  {l:"icons",h:_("What control means","Ce que signifie maîtriser"),items:[
   {ic:"check",h:_("Identified and approved","Identifiée et approuvée"),p:_("Title, number, owner, approval before use.","Titre, numéro, responsable, approbation avant usage.")},
   {ic:"doc",h:_("Current version where needed","Version en vigueur là où il faut"),p:_("Obsolete copies removed from workstations.","Copies périmées retirées des postes.")},
   {ic:"x",h:_("Protected","Protégée"),p:_("Against loss, misuse, unintended change.","Contre la perte, le mauvais usage, la modification involontaire.")},
   {ic:"clock",h:_("Retained for a set period","Conservée une durée définie"),p:_("Records kept as long as customers, law or the system need.","Enregistrements gardés aussi longtemps que l’exigent clients, loi ou système.")}]},
  {l:"bars",h:_("Retention periods at Cordova (years)","Durées de conservation chez Cordova (années)"),rows:[
   {lab:_("Inspection records, customer requirement","Enregistrements de contrôle, exigence client"),v:15,val:_("15","15")},
   {lab:_("Calibration certificates","Certificats d’étalonnage"),v:5,val:_("5","5")},
   {lab:_("Training records","Enregistrements de formation"),v:5,val:_("5","5")},
   {lab:_("Internal audit reports","Rapports d’audit interne"),v:3,val:_("3","3")}]}]},
 {k:"order",q:_("Order the life of a new work instruction.","Ordonnez la vie d’une nouvelle instruction de travail."),
  items:_(["Draft by the process owner with operators","Review and approve","Issue version 1 to the workstation and the master list","Train the operators","Revise when the process changes, as version 2","Withdraw version 1 from the workstation"],["Rédaction par le pilote avec les opérateurs","Revue et approbation","Diffusion de la version 1 au poste et dans la liste maîtresse","Formation des opérateurs","Révision en version 2 quand le procédé change","Retrait de la version 1 du poste"])},
 {k:"num",q:_("Cordova has 140 controlled documents. An audit finds 7 obsolete copies at workstations. What share of documents had an obsolete copy in use?","Cordova compte 140 documents maîtrisés. Un audit trouve 7 copies périmées aux postes. Quelle part des documents avait une copie périmée en usage ?"),a:5,tol:0.1,unit:_("%","%"),
  w:_("7 ÷ 140 = 5%. Moving to screens at workstations removes paper copies altogether.","7 ÷ 140 = 5 %. Passer aux écrans aux postes supprime totalement les copies papier.")},
 {k:"mcq",q:_("A skilled machinist with 20 years’ experience changes tools without a written instruction. Must Cordova write one?","Un régleur qualifié de 20 ans d’expérience change les outils sans instruction écrite. Cordova doit-elle en rédiger une ?"),
  o:_(["Only if needed for consistent results","Yes, every task needs one","No, never for skilled people","Only if the customer reads it"],["Seulement si c’est nécessaire à des résultats constants","Oui, chaque tâche en exige une","Non, jamais pour du personnel qualifié","Seulement si le client la lit"]),a:0,
  w:_("The extent of documented information depends on complexity and competence. If new staff or shifts produce different results, an instruction is needed.","L’étendue des informations documentées dépend de la complexité et des compétences. Si de nouveaux opérateurs ou d’autres équipes obtiennent des résultats différents, une instruction s’impose.")}
 ]});

mod("i0m3").lessons.push(
{id:"i0m3l3",min:12,t:_("Managing an audit programme (ISO 19011)","Gérer un programme d’audit (ISO 19011)"),
 goals:_(["Set audit frequency by risk and past results","Select competent, impartial auditors","Monitor and improve the programme"],["Fixer la fréquence des audits selon le risque et les résultats antérieurs","Choisir des auditeurs compétents et impartiaux","Suivre et améliorer le programme"]),
 steps:[
 {k:"vis",v:"deck",h:_("A programme, not a list of dates","Un programme, pas une liste de dates"),slides:[
  {l:"flow",h:_("ISO 19011 programme cycle","Le cycle de programme selon l’ISO 19011"),steps:[
   {h:_("Objectives","Objectifs"),p:_("What the programme must achieve this year.","Ce que le programme doit atteindre cette année.")},
   {h:_("Risks","Risques"),p:_("Processes with most risk, changes, past findings, customer complaints.","Processus les plus risqués, changements, constats passés, réclamations.")},
   {h:_("Plan and resource","Planifier et doter"),p:_("Frequency, auditors, time, methods, including remote audits.","Fréquence, auditeurs, temps, méthodes, y compris à distance.")},
   {h:_("Monitor and improve","Suivre et améliorer"),p:_("Audits done on time, quality of findings, follow-up of actions.","Audits faits à temps, qualité des constats, suivi des actions.")}]},
  {l:"bars",h:_("Audits per year at Cordova, set by risk","Audits par an chez Cordova, fixés selon le risque"),rows:[
   {lab:_("Machining (most customer complaints)","Usinage (le plus de réclamations)"),v:3,val:_("3","3")},
   {lab:_("Purchasing (new suppliers this year)","Achats (nouveaux fournisseurs cette année)"),v:2,val:_("2","2")},
   {lab:_("Shipping","Expédition"),v:2,val:_("2","2")},
   {lab:_("Training and HR","Formation et RH"),v:1,val:_("1","1")}]}]},
 {k:"num",q:_("Cordova planned 8 audits with an average of 1.5 auditor-days each. How many auditor-days does the programme need?","Cordova a prévu 8 audits de 1,5 jour-auditeur en moyenne. De combien de jours-auditeurs le programme a-t-il besoin ?"),a:12,tol:0,unit:_("days","jours"),
  w:_("8 × 1.5 = 12 auditor-days. Resources are part of the programme, not an afterthought.","8 × 1,5 = 12 jours-auditeurs. Les ressources font partie du programme, pas un ajout tardif.")},
 {k:"mcq",q:_("Machining had three major findings last year. How should the programme respond?","L’usinage a eu trois constats majeurs l’an dernier. Comment le programme doit-il réagir ?"),
  o:_(["Audit machining more often","Audit it less, it is known","Keep the same frequency everywhere","Drop it from the programme"],["Auditer l’usinage plus souvent","L’auditer moins, il est connu","Garder la même fréquence partout","Le retirer du programme"]),a:0,
  w:_("ISO 19011 bases the programme on risks and previous results. Weak areas get more attention.","L’ISO 19011 fonde le programme sur les risques et les résultats antérieurs. Les zones faibles reçoivent plus d’attention.")},
 {k:"sort",q:_("Can this person audit machining?","Cette personne peut-elle auditer l’usinage ?"),cats:_(["Yes","No"],["Oui","Non"]),
  items:[[_("A trained auditor from purchasing","Un auditeur formé des achats"),0],[_("The machining supervisor","Le chef d’atelier usinage"),1],[_("Ana, who wrote the machining procedures","Ana, qui a rédigé les procédures d’usinage"),1],[_("A trained auditor from shipping","Un auditeur formé de l’expédition"),0]]}
 ]});

const X=(window.ACAD_EXAMS=window.ACAD_EXAMS||{}).i0; if(X) X.push(
{q:_("Who issues an ISO 9001 certificate?","Qui délivre un certificat ISO 9001 ?"),o:_(["A certification body","ISO itself","The accreditation body","The customer"],["Un organisme de certification","L’ISO elle-même","L’organisme d’accréditation","Le client"]),a:0,w:_("ISO writes standards only.","L’ISO ne fait que rédiger les normes.")},
{q:_("Accreditation bodies assess certification bodies against…","Les organismes d’accréditation évaluent les certificateurs selon…"),o:_(["ISO/IEC 17021-1","ISO 9001:2026","ISO 19011:2018","ISO 31000:2018"],["ISO/IEC 17021-1","ISO 9001:2026","ISO 19011:2018","ISO 31000:2018"]),a:0,w:_("Competence and impartiality.","Compétence et impartialité.")},
{q:_("Mutual recognition of accredited certificates comes from…","La reconnaissance mutuelle des certificats accrédités vient de…"),o:_(["The IAF multilateral agreement","A listing on ISO’s website","Each customer’s own approval","National law and nothing else"],["L’accord multilatéral de l’IAF","Le site de l’ISO","Chaque client","La seule loi nationale"]),a:0,w:_("Signatory accreditation bodies.","Organismes d’accréditation signataires.")},
{q:_("A measurable objective includes…","Un objectif mesurable comprend…"),o:_(["Indicator, baseline, target, date","A short, memorable slogan","Only a target figure","Only a named owner and team"],["Indicateur, référence, cible, date","Un slogan","Seulement une cible","Seulement un responsable"]),a:0,w:_("Plus owner and plan.","Plus responsable et plan.")},
{q:_("“Be the best supplier in Mexico” is…","« Être le meilleur fournisseur du Mexique » est…"),o:_(["Not measurable","A good objective","Required wording","A legal requirement"],["Non mesurable","Un bon objectif","Une formulation exigée","Une exigence légale"]),a:0,w:_("It cannot be tracked.","Il ne peut pas être suivi.")},
{q:_("Obsolete documents at workstations break…","Des documents périmés aux postes enfreignent…"),o:_(["Control of documented information","Leadership and commitment","Context of the organization","Customer satisfaction"],["La maîtrise des informations documentées","Le leadership et l’engagement","Le contexte de l’organisme","La satisfaction des clients"]),a:0,w:_("Clause 7.5.3.","Clause 7.5.3.")},
{q:_("How long must records be retained?","Combien de temps faut-il conserver les enregistrements ?"),o:_(["As long as defined by needs","Exactly one year","Forever","Until the next audit"],["Aussi longtemps que défini par les besoins","Exactement un an, pas plus","Pour toujours, sans exception","Jusqu’au prochain audit externe"]),a:0,w:_("Customers, law, the system.","Clients, loi, système.")},
{q:_("Audit frequency under ISO 19011 depends on…","La fréquence des audits selon l’ISO 19011 dépend…"),o:_(["Risk and previous results","The alphabet","Auditors’ preferences","A fixed rule of once a year"],["Du risque et des résultats antérieurs","De l’ordre alphabétique","Des préférences des auditeurs","D’une règle fixe d’une fois par an"]),a:0,w:_("Weak areas get more attention.","Les zones faibles reçoivent plus d’attention.")},
{q:_("Which person cannot audit machining?","Qui ne peut pas auditer l’usinage ?"),o:_(["The machining supervisor","A trained purchasing auditor","A trained shipping auditor","An external auditor"],["Le chef d’atelier usinage","Un auditeur formé des achats","Un auditeur formé de l’expédition","Un auditeur externe"]),a:0,w:_("Impartiality.","Impartialité.")},
{q:_("8 audits of 1.5 auditor-days need…","8 audits de 1,5 jour-auditeur nécessitent…"),o:_(["12 auditor-days","8 auditor-days","15 auditor-days","9.5 auditor-days"],["12 jours-auditeurs","8 jours-auditeurs","15 jours-auditeurs","9,5 jours-auditeurs"]),a:0,w:_("8 × 1.5.","8 × 1,5.")}
);
})();
