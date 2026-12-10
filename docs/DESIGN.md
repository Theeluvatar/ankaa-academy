# Design

The look is a **moonlit engraved garden**: navy and gold, cream paper, fine line engraving with hatching, serif display type. It must feel premium and calm, never cartoonish or "primitive". Brahim compares against Headspace, Duolingo and Khan Academy and expects better.

## Brand

- App name shown: "Ankaa Academy" (existing Ankaa logo unchanged with "Academy" beside it: `assets/ankaa-logo-*.png`, `ankaa-emblem.png`). Slogan "Wisdom in Practice". Promote Ankaa Academy, not Ankaa Partners as a company.
- Colours (CSS variables in `index.html`): navy `#162546`, gold `#D9B45A` (accent gold for text/lines on light backgrounds `#B7791F` / `#9A6414`, on dark `#F3D58A`), cream background `#FBF6EE`, ok `#3E8E6A`, bad `#C0563B`. Night theme: background `#0E1830`, surface `#18264A`, ink `#F4EFE4`.
- Type: **Cormorant Garamond** (display, titles, big figures), **Manrope** (UI and body). Small caps labels: Manrope 700, 11–12 px, letter-spacing .12em, gold.
- Day and night follow the device time, with a manual override (`S.theme`). Every screen must work in both.

## Illustration style (B1 "engraved")

- Inline SVG, navy line work (stroke 1–1.4, round caps), fills with the `#hatch` pattern (fine 45° lines), gold accents, labels in Cormorant or Manrope. Use `currentColor` so the drawing follows the theme. Reference: `courses/art-esg.js` (8 drawings for the ESG pilot) and the garden in `garden.js`.
- Process or cycle diagrams: annotated case schema (B3) with dashed gold connectors and numbered steps.
- Every drawing is shown in an engraved plate (thin gold double frame, diamond studs) and gets the automatic engraving finish from `engrave.js`. Draw real scenes and objects with texture (stone courses, water lines, hatched volumes), not boxes and arrows: the redrawn fort, river delta and jars in `courses/art-redraw.js` are the reference level for new drawings, with the c1 iceberg and the garden.
- Every drawing must be immediately readable: a plant must read as a plant. Brahim rejected a sprout that looked like a shell. Check your drawing at real size before showing it.
- No copyrighted characters, logos or artworks. No photos of real people.

## Screens

- **No scrolling on slide screens.** A lesson deck fills the phone height between the top bar and the "Next" button; slides are vertically centred when short and shrink slightly (`fitSlides()`, floor 0.66) when dense. The page itself never scrolls during a deck (`.lwrap.vfit`). `tools/check-fit.js` verifies it at 411 x 760. Design every new slide to fit at that size. Exercises may scroll for now (pending decision).
- Home must also avoid scrolling for the essentials: the garden, the next lesson card, the card of the day (on the signpost in the garden).
- One idea per slide (VIS2 pilot, `VIS2=["c1"]`): cover slide, then adaptive layouts: A3 hero for a single figure or key word (`hero`, very large serif number), A2 progressive reveal for sequences (icons in chunks of 3, timelines of 3, flows of 4, `.rv` with delays), A1 clean card for definitions, `art` slides for engravings.
- End of module (C1): tree growth + "skills acquired". End of course (C3): seal + recap of skills. `showModuleEnd`, `showCourseEnd`.
- Desktop: multi-column grids, full-width backgrounds (garden spans the screen).

## The garden (home)

`garden.js` draws an engraved landscape procedurally: sky (sun with slow rays by day; moon, stars and fireflies by night), engraved mountains with snow, mist, a line of firs, hills, a pond with reeds, a path, grass and flowers, paper grain. Each course the learner follows is a **tree** that grows with progress (stage 0 seed, 1 sprout, 2 shrub, 3 tree, 4 flowering tree when certified, gold label). The current course is in front with a gold-ringed label and a gentle sway. Tapping a tree or its label opens the course. A water drop marks a course untouched for 7 days. Fewer than 3 courses: "Plant a course" spots link to the catalogue. Stable randomness (seeded by course id).

## Card of the day

A sealed card on a signpost by the path (sways, glow pulse, shine, sparkles). Tap: full-screen navy overlay, the card arrives with a spring, floats; tap to flip in 3D with a burst of gold stars, +2 leaves, then "Back to the garden". Collected: cream card with a gold check on the post. `card.js`.

## Onboarding and help

`onboard.js`: 3 engraved presentation screens (what the app is, how you learn, what you get) → 3 real test questions (174 bn, ISO 9001, AI sources) with feedback → personal path (domain, goal, pace) → guided tour of 4 stops (tree, next lesson, card, profile) → first-time tips once per screen type. EN/FR toggle, "Skip" everywhere until the path.

## Motion

Gentle and purposeful: 0.3–0.9 s, ease-out or soft spring. Always respect `prefers-reduced-motion` (every animation has a reduced-motion override).

## Process for any new visual

1. Mock 2–3 options as rendered images (headless Chrome screenshots or a design board), at phone size, in the real style.
2. Recommend one, explain the trade-off in one line each.
3. Build only the chosen one, on one course first (pilot). Show screenshots. Extend after approval.
