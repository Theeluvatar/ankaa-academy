# Leaves: earning them and unlocking courses with them

Status: built on the test version 31 Dec 2026 (leaves.js, leaf-unlocks.sql, Edge Function leaf-unlock). Mockups approved by Brahim the same day (leaf card, option 2).

## Why

The subscription supports an independent team. Leaves are the way for someone who cannot pay to keep learning: real effort in the free part of the app opens paid courses, up to a limit.

## Decisions already taken by Brahim

- Leaves come only from correct answers: full amount on the first try, less on the second try, and the missing part can be won back once by answering right first time later (Dec 2026).
- Each course has a leaf cap proportional to its size, shown as "x of y leaves" only once the learner has started that course (Dec 2026).
- Courses unlocked with leaves are capped at about 30% of the catalogue (Dec 2026).
- A course unlocked with leaves stays unlocked for good (31 Dec 2026).
- The price in leaves is proportional to the course's size, not the same for every course (31 Dec 2026).
- A course unlocked with leaves includes its final exam and its certificate (31 Dec 2026).
- Price: 2 × the leaves the course can give, about 600 for a typical course (31 Dec 2026).
- Undo: an unlock can be undone, with every leaf given back, as long as no lesson of that course has been opened since. Once a lesson is opened, the unlock is final (31 Dec 2026).

## Proposal for the rest

**Earning (changes to today's rules)**

| What | Today | Proposed |
|---|---|---|
| Finishing a lesson (first time) | 10 | 10 |
| Exercise right on the first try | 5 | 5 |
| Exercise right on the second try | 0 | 2 |
| Winning back the missing 3 (once, when the lesson is redone and the exercise is right first time) | none | 3 |
| Module quiz passed | 50 | 50 |
| Final exam passed | 100 | 100 |
| Daily card | 2 to 3 | unchanged (small, keeps the daily habit) |

The course cap is simply the sum of what the course can give. Today: 64 courses, 922 lessons, about 20,700 leaves in total; a typical course gives about 310 (smallest 55, largest 710); module 1 of every course, which is free, gives about 4,200.

**Unlocking**

- Price of a course = 2 × the leaves that course can give, rounded to 50. Typical course about 600 leaves; range about 100 to 1,400.
- With the free modules alone, a learner can open about 6 or 7 typical courses; the leaves earned inside those open a few more.
- Ceiling: at most 19 courses per learner (30% of 64), whatever their leaf balance.
- Any course can be unlocked. Unlocking opens all its modules, its module quizzes, its final exam and its certificate.
- Leaves spent leave the balance; the lifetime total (garden, badges) does not go down.
- Subscribers earn leaves too. Courses unlocked with leaves stay open if a subscription ends.
- Works the same in the Android app: no money is involved.

**Safety**

Today leaves are counted on the device. Before leaves can open paid content, each unlock must be recorded on the server (a Supabase table and function that checks the learner's saved progress), so that editing the phone's storage cannot open a course.

## Screens to mock up after the rules are agreed

- Locked module on a course page: "Unlock this course with 600 leaves" next to "See plans" (website) or alone (Android).
- Confirmation: what opens, the leaf balance after, "stays yours for good", and the undo rule.
- Undo: on the course page until the first lesson is opened.
- The "x of y leaves" counter on a started course, and the "courses unlocked: 3 of 19" line in Profile.
