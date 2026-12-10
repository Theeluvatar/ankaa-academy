# Content standard

Ankaa Academy competes with paid professional training, not with free YouTube overviews. A learner who finishes a course must be able to do the work: read a GRI index, run an internal audit, size a PV system, plan inventory, write a credible ESG risk register. Brahim reviews content as a sustainability expert and rejects anything generic.

## Voice

- Sober, precise, professional. Write like a senior consultant briefing a capable junior, not like a marketing page or a chatbot.
- Prose first. Few bullets. No inline bold words. No emojis in course text. No exclamation marks.
- Concrete over abstract: numbers, named mechanisms, dates, consequences. "Fraud, safety, working conditions" beats "various ESG issues".
- No AI tells: no "it's not X, it's Y" reveals, no "in today's fast-paced world", no triplets of adjectives, no "delve", no "crucial/pivotal/robust/seamless", no sentences that trail into comma clauses.
- International examples. A Moroccan case is fine as one example among others; never frame what Morocco as a country does.
- Teamwork: no personal author names on courses or certificates. Sustainability is a domain like the others, never "core".

## Bilingual

- Every learner-facing string is written in both languages with `_(en, fr)` (or `_([..en],[..fr])` for arrays). Both versions are written with the same care; the French is natural French, not a calque (use « », non-breaking spaces before ; : ! ? are handled by typography, write "l’entreprise" with the curly apostrophe as the files do).
- Terms: ESG, RSE, ODD in French; "écoblanchiment" for greenwashing; "système de management" (not "de gestion") for ISO.

## Accuracy

- Every figure, date, threshold and requirement must be true as of the date of writing and checked against a primary source (the standard, the regulator, the study). Note sources and dates in the comment at the top of the course file (see `courses/e1.js`).
- Standards (GRI, ISO, IFRS, GHG Protocol) are **paraphrased**, never copied: they are copyrighted. Clause numbers may be cited.
- Ankaa is not GRI, ISO or ASCM. Courses prepare for external certifications; Ankaa certificates attest completion of Ankaa's course and exam only, never the external certification, never "lead auditor/implementer". Certificates for ISO courses are "Standard knowledge certificate"; the track is "ISO Management Systems Specialist, attested by Ankaa Academy". See `courses/certs.js`.
- Level: each course must let a learner pass the matching university module or professional exam. Technical courses (supply chain, energy, Lean, GHG) include real hand calculations: worked example first, then problems (`num` steps with tolerance and unit).

## Course structure

- Course: modules, each with lessons and a module quiz; a final exam (20 to 40 questions; GRI 5 has 3 timed mock exams of 40). Course length follows the real depth of the subject; courses Brahim's team scripted keep their 5 x 3 structure.
- Lesson: 8 to 12 minutes, 3 goals, a deck of slides (one idea per slide), then 2 to 4 exercises, alternating learning and practice. Every exercise has `w`, the explanation shown after answering: say why the right answer is right and why the tempting wrong one is wrong.
- The fictional **case company** (`c.case`: MegaFab, Tessaro, Cordova Components, Atlas Foods, Ondra Engineering, Brightwater…) runs through the course. It must be **introduced before its first mention**. The app inserts the "Course case study" slide before the first slide that names the company and adds a "Meet X" introduction when needed (`applyNewNav` in `index.html`); `tools/check-case-order.js` verifies it. Don't write a slide that names the company in a lesson that comes before its introduction.
- ISO and GRI courses are serious simulations: the learner plays the auditor, quality manager or report preparer; scenes with realistic professional characters and dry workplace dialogue. On the pilot (ISO 9001, `SOBER=["i9"]`), dialogue renders as a sober transcript with the learner's role named (`SOBER_ROLE`). Nothing cheesy.

## Exercises and exams

- Types: `mcq`, `multi`, `sort`, `match`, `order`, `spot`, `fill`, `num` (schemas in `docs/CODE.md`).
- **Answer length rule:** in every multiple-choice question (lesson, module quiz, final exam, mock exam), the correct answer is at most **1.45 times** the length of the longest wrong option, in EN **and** in FR. Learners must not be able to guess by length. Fix by making distractors equally specific and plausible, not by padding. `tools/check-content.js` enforces it.
- Distractors are real misconceptions a professional could hold, never jokes or obvious nonsense.
- Exam options are written in a fixed order and shuffled by `courses/exams.js` with a seed per question.

## Before submitting content

- Run `node tools/check-content.js <id>`, `node tools/test-lessons.js <id>`, `node tools/check-case-order.js`, `node tools/check-fit.js <id>`.
- Read the lesson on a phone-size screen, in FR and EN, start to finish, as a learner.
- Flag in `docs/REVIEW-LOG.md` any figure you could not verify.
