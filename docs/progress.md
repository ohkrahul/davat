# Davat build-up: progress and rulings

Plan: C:\Users\Admin\.claude\plans\unified-greeting-muffin.md (approved 2026-12-01). Brief: D:\ecco\Davat build up.docx.

## Round 1 (2026-12-01)
- Ruling: project at D:\ecco\davat, gitignored from the public ECCO repo; own local git repo, nothing committed or pushed yet.
- Ruling: Davat assets from public listings (user's pick): logo (IndiaMART seller image, 1500×1200) cut to the badge — the Hindi "swadeshi" line and teal background removed; Davat Jeera, Pepyo, Soda, Love Apple, Orange bottles cut out. The Jeera bottle is split into cap + body for the pop.
- Ruling: competitor pack shots (current Indian packs) from coca-cola.com/in (Coca-Cola, Thums Up, Sprite, RimZim), BigBasket CDN (Pepsi, Zyro Jeera Soda), JioMart (Campa, Reliance relaunch bottle), Hyperpure (Lahori Zeera).
- Ruling: slide order follows the brief: Ask → Category (wall) → Playbook (+ takeaway) → Brand positioning → Consumer → Zone (three circles → "No Davat. No Party." → manifesto) → Close. Opener and close are ours.
- Ruling: copy we wrote (flag for the team): "Brand build-up · Round 1", "Open the Davat / Click to pop", "And Davat?", "The category playbook." as a headline, "Consumer · Category · Brand" label, header nav names.
- Ruling: the takeaway sits on the playbook slide as its click; the brief lists it after the positioning lines — cost if wrong: one move in index.html.
- Ruling: sound synthesised (pop, fizz, dhol) — offline, nothing to license.
- Checks: `npm run smoke` (dev server) → SMOKE PASS (3 looks × 1440 + 1920: 14 clicks through 8 slides, frame p95 16.8 ms; phone 390). Interaction: silent on arrival, pop 31 ms after the click; dhol at 1.17 s with the core; hover-zoom only after a real move; T keeps the slide.
- Ruling: (user: the zone's right-hand text "appears late, sometimes not") — two causes. Late: the manifesto waited for the sparkles and took ~2.5 s to finish; it now starts on its click (visible at 0.3 s, complete ~1.2 s). Not at all: the circles' build runs ~3 s, and clicks during it jumped ahead — three quick clicks left the slide before the manifesto showed. deck.js `next()` now finishes a playing build instead of advancing (PowerPoint behaviour). Checked with scripts/_zone.mjs: normal pace, quick clicks, clicks during arrival, back from the close.
- Ruling: published on the user's word (2026-12-01): GitHub ohkrahul/davat (PUBLIC, as the user created it) and Vercel project davat-brand-build-up, Git-connected (push to main = production deploy). vercel.json rewrites /garba, /poster, /ghar to index.html.
- Checks: SMOKE PASS on the production build (vite preview: 3 looks × 1440 + 1920, phone 390; frame p95 16.8 ms).
