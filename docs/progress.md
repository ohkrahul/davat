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

## Round 2 (2026-12-01): Davat summary + RAVION (deck: D:\ecco\Ravion Creator Campaign.pptx)
- Ruling: one site, 24 slides: the Davat slides → Summary → 15 RAVION slides → Close (both brands). Nav gains Summary and RAVION.
- Ruling: RAVION in three looks paired with Davat's (user): Garba Night → Ultraviolet, Pan-shop Poster → Sticker Bomb, Modern Ghar → Studio Chrome; T switches both. Tokens on `.rv` (and on the header/presenter bar/flash while html.in-ravion), so the section restyles without switching code. Presenter bar names the pair.
- Ruling: world colours taken from the deck's own Phase 2 image tags (Fashion pink, Gaming blue, Sports & Fitness yellow, Music purple, Travel teal); RAVION palette sampled from its images (UV black, magenta, acid lime). RAVION is a type wordmark on an SVG can until the real logo arrives.
- Ruling: showpieces: can-crack world change (header joins RAVION at the crack, ← reverses), Unleash-the-Roar (mic RMS → meter; hold-to-roar if the mic is refused; mic released on leaving), anthem beat pad (deck's sound lists as pads + 7×16 sequencer at 100 BPM; Sports and Travel have no sounds in the deck, so a ball bounce and a whoosh stand in; "RAVION!" via the browser's speech voice), five-worlds selector (insight, build, UGC).
- Ruling: copy we wrote (flag): "Davat, in four lines.", the summary bridge "Next · Recruit the next generation: RAVION", "Crack it open / Enter RAVION", "Unleash the roar" as a headline (deck: "THE SHOWDOWN: UNLEASH THE ROAR"), roar/pad button and status lines. "Smarter Togather" kept exactly as the deck spells it.
- Ruling: never put a CSS transition on transform/opacity of an element GSAP animates (world cards stuck 30 px low at 1280×720) — hover highlight is a glow, not a lift.
- Checks: SMOKE PASS (dev server, 3 looks × 1440 + 1920: 24 slides; phone 390). scripts/_rvchecks.mjs: crack silent on arrival, sound 26 ms after the click, header in/out with ←; roar with Edge's fake mic peaks 91 and crowns the world, refused mic → hold fallback to 100; beat pad 32 sounds in 2.6 s, Stop and leaving the slide silence it; T keeps the slide and RAVION.

## Round 3 (2026-12-01): header
- Ruling: (user: "the nav is too big") one brand at a time — a DAVAT | RAVION switch plus only that brand's chapters, short names (Davat: Ask, Category, Consumer, Zone, Summary; RAVION: Mandate, Idea 1, Showdown, Idea 2, Finale); in RAVION the header logo becomes the RAVION wordmark. Nav now fits from 1100 px (menu below that).
- Ruling: (user: "height small") header 72 → 56 px, logo 44 → 34 px; slides follow --hdr.
- Deferred (user: "we will update this later"): a RAVION opening distinct from Davat's bottle pop. Options offered: five worlds collide (recommended), go live (creator stream), charge and unleash.
- Checks: SMOKE PASS on the production build (3 looks × 1440 + 1920, phone 390).
