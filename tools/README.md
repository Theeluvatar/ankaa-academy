# Tools

Test scripts for Ankaa Academy. Run them from the repository root.

Setup once: `cd tools && npm install && cd ..`. This also installs the app's web fonts (`@fontsource/*`), which `lib.js` embeds in the test browser. Without them Chrome falls back to narrower system fonts and `check-fit.js` passes slides that overflow on a real phone. The browser scripts use Chrome at `/usr/bin/google-chrome`; set `CHROME=/path/to/chrome` otherwise. `test-lessons.js` uses jsdom only.

| Script | What it checks | Usage |
|---|---|---|
| `test-lessons.js` | Plays every lesson, module quiz and final exam through the real tap UI, solving each exercise; flags render errors (`undefined`, `NaN`) and unfinished lessons. | `node tools/test-lessons.js c1 g1` |
| `check-content.js` | Answer-length rule (correct ≤ 1.45x longest wrong option, EN and FR, all MCQs, quizzes, exams, mocks), missing language, unknown icons, suspicious text. | `node tools/check-content.js [ids]` (`ALL=1` lists every problem) |
| `check-fit.js` | No-scroll rule: every slide of every deck fits the phone screen and the page never scrolls. Also reports **dense** slides: ones the app had to shrink below 90 % to fit, which learners see as crowded, small text. | `node tools/check-fit.js [ids]` (`W=375 H=620` for another size, `LANG_=fr` for French, `MINZOOM=0.9`) |
| `check-case-order.js` | The case company is introduced before its first mention, with exactly one introduction. | `node tools/check-case-order.js [ids]` |
| `lib.js` | `openApp({width,height,lang,theme})` opens the app in headless Chrome with a clean profile, login overlay removed. Use it for screenshots. | `const {openApp,wait}=require('./tools/lib')` |

All scripts exit with code 1 when they find a problem.
