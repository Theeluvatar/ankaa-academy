# Code

Plain static site, no build step, no framework. Everything runs in the browser.

## Files

| File | Role |
|---|---|
| `index.html` | The whole app: CSS, views, renderers, state, course transforms (~2,750 lines). Loads every course file with `<script src="courses/...">`. |
| `courses/<id>.js` | One course: `window.ACAD_COURSES.<id> = {...}`. |
| `courses/<id>-b.js`, `-c.js` | Extensions loaded after the base file: they push or insert lessons into existing modules (`mod("i50m1").lessons.unshift({...})`). Add a `<script src="courses/<id>-b.js?v=1">` after the base file in `index.html`. |
| `courses/c1v2.js` | ESG Fundamentals content (`window.C1V2`); `LIVE.c1` is built from it in `index.html`. |
| `courses/exams.js` | Final exams `window.ACAD_EXAMS[id]` (shuffled with a seed). `courses/g5.js` has `ACAD_MOCKS`. |
| `courses/certs.js` | Certificate titles, levels (`lvl`), statements (`prep`, `sub`), specialisation tracks. |
| `courses/cards.js` | Cards of the day. `courses/art-esg.js`: engravings and their placement for the ESG pilot. |
| `engrave.js` | Engraving finish applied at render to every `ACAD_ART` drawing: paper face, hatched offset shadow, crisper hatch, slight hand-drawn wobble, viewBox cropped to the content. Drawings stay simple SVG; the finish is automatic. `courses/art-redraw.js` holds redrawn drawings that replace weak ones by key. |
| `garden.js` | Procedural engraved garden (`gardenScene(items, opts)`). |
| `card.js` | Card of the day overlay with 3D flip (`ACAD_CARD.open()`). |
| `onboard.js` | Onboarding, guided tour, first-time tips (`ACAD_ONBOARD`), `?demo=` links on staging. |
| `auth.js`, `supabase-config.js`, `vendor-supabase.js` | Supabase sign-in and progress sync (localStorage keys `ankaaAcad_*` mirrored to `public.progress`). Public anon key only. |
| `admin.html` | Admin dashboard (Brahim only, enforced by row-level security). |
| `*.sql` | Scripts Brahim runs himself in Supabase. |
| `tools/` | Test scripts (see `tools/README.md`). |

Cache busting: when you change `garden.js`, `card.js`, `onboard.js` or a course file already referenced with `?v=N`, bump N in `index.html`.

## Data model

```js
const _=(en,fr)=>({en,fr});            // every learner-facing string
course = { id, n, label, t:_(), d:_(), case:{icon,name,h:_(),p:_()}, modules:[...], skills:_([...],[...]) }
module = { id:"c1m1", t:_(), lessons:[...], quiz:[{q,o,a,w}] }
lesson = { id:"c1m1l1", min:9, t:_(), goals:_([3 items],[3 items]), steps:[...] }
```

Step types (`st.k`):

| k | Fields | Notes |
|---|---|---|
| `vis` | `v:"deck"` or `"mind"`, `h`, `slides:[...]`, optional `intro`, `c` (case text) | Visual deck or mind map |
| `learn` | `h`, `b` | Plain text card (legacy, avoid) |
| `mcq` | `q`, `o:_([..],[..])`, `a` index, `w` | Length rule 1.45x |
| `multi` | `q`, `o`, `a:[indexes]`, `w` | "Select all that apply" |
| `sort` | `q`, `cats:_([..],[..])`, `items:[[_(),catIndex],...]`, `w` | Tap card then column |
| `match` | `q`, `pairs:_([[l,r],...],[[l,r],...])`, `w` | |
| `order` | `q`, `items:_([..correct order..],[..])`, `w` | Shuffled at display |
| `spot` | `q`, `sents:_([..],[..])`, `a:[indexes]`, `w` | Tap the faulty passages |
| `fill` | `q`, `text:_("... {0} ... {1}")`, `bank:_([..])`, `a:[words]`, `w` | |
| `num` | `q`, `a` number, `tol`, `unit:_()`, `h` hint, `w` | Hand calculations |

Slide layouts (`sl.l`): `cover {h,p}`, `big {kick,big,sub}`, `hero {kick,big,sub}` (A3 figure), `icons {h,items:[{ic,h,p}]}` (icon names must exist in `ICON`), `compare {h,left:{h,items},right:{h,items},neutral?}`, `flow {h,steps}`, `timeline {h,ev:[{d,t}]}`, `bars {h,rows:[{lab,val,v}],note}`, `sim {h,intro,inputs,outs,note}`, `claim {h,claim,small,ok,verdict}`, `dialog {scene,lines}`, `case {stamp,name,meta,facts,lesson}`, `casecard {c,first}` (inserted by the app), `art {art,h,p}` (engraving from `ACAD_ART`).

Available icons: leaf scale eye alert check x chart coin tag mega factory doc globe target clock recycle bank plane cup search. Map any other name to one of these or add it to `ICON` in `index.html`.

## Transforms at load (in `index.html`)

- `applyNewNav(c)` (all courses with a case): moves each step's case text `st.c` into a "Course case study" slide placed **before the first slide that mentions the company**, inserts a "Meet X" introduction if the company is named before any case slide, and derives `skills` from lesson goals.
- `applyVis2(c)` (pilot list `VIS2`): adds a cover slide, splits long icon/timeline/flow slides into chunks, renders with `slideV2`. `applyArt(c)` inserts engraving and hero slides from `ACAD_ART_PLACE`.
- `SOBER` / `SOBER_ROLE`: dialogue rendered as a sober transcript (pilot: i9).
- `ACAD_MOCKS` wiring sets `c.mocks` and `c.exam`.

## State and views

- `S` (state) persisted with `store` / `save()` in localStorage (`ankaaAcad_*`), synced to Supabase by `auth.js`. Main keys: `done` (lessons), `quiz` (module scores), `pts` (leaves), `course` (current), `coll` (cards), `theme`, `lang`.
- Routing by hash: `home`, `course`, `explore`, `profile`, … (`route()`, `render()`). Lesson and quiz views are "subs" (`openSub`, `S.sub`), lesson runtime state in `LS`.
- Renderers: `viewHome`, `viewCourse`, `viewProfile`, `viewLesson`, `renderStep`, `renderDeck`, `slideV2`. Helpers: `tx()` picks the language, `fmt()` formats text, `esc()` escapes, `L()` current language, `modeNow()` day/night, `lessonsOf(c)` returns `[{m,l}]`, `growth(c)`, `nDone(c)`.
- After every render: `postRender()`, first-time tips, `fitSlides()` (no-scroll fit).
- One delegated click handler on the document reads `data-*` attributes (`data-open`, `data-go`, `data-start`, `data-next`, `data-gcard`, `data-demo`, …). Use the same pattern.

## Conventions

- Keep code style consistent with the file you edit (compact, single quotes avoided in markup, template literals).
- New strings: always `_(en, fr)`. Read the language with `tx()`.
- Accessibility: buttons are `<button>` or have `role="button"` and `tabindex`; images and SVGs have `aria-label`; every animation has a `prefers-reduced-motion` override.
- No new dependencies or CDNs without Brahim's approval. No tracking.
