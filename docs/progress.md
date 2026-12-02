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

## Round 4 (2026-12-02): Davat ideas (D:\ecco\Davat ideas.pptx)
- Ruling: 17 new slides between the zone and the summary — "No Davat, No Party": the insight, the platform (funnel), the film (VO line by line; click → end frame), ideas 02–07; then the Jeera King Sugar Free launch: launch line, launch arc (one step per click), Royal Munadi, Halwai Test, #ShakkarSeBreakup, Muh Meetha Bina Shakkar, King's Corner, close. 41 slides in all. Nav adds Ideas and Sugar Free.
- Ruling: summary rewritten as two columns (masterbrand ideas | Sugar Free launch arc), ECCO-style, then the bridge to RAVION.
- Ruling: deck numbering used as the deck's top-left headers (02 Sound … 07 In-store); the deck's inner labels disagree on slides 9–10 (05 COMMUNITY / 06 TRADE) — flagged.
- Ruling: "[100 million]" in the deck (Muh Meetha) shown as "100 million" without brackets — the figure needs checking by the team. Deck slide 2 ("KV") and 20 are empty: skipped; deck 11 ("Davat sugar free launch") folded into the launch-line slide.
- Ruling: interactive — "Play the sound" (crack, fizz, party's on), the cooler (open the door: crack + a two-bar party beat; Enter works too), "Hear the munadi" (dhol roll).
- Ruling: the deck uses a "Davat Soft Drinks" logo tile (only 400 px); the site keeps the hi-res "Davat Beverages" badge — flagged.
- Checks: SMOKE PASS (dev server; 3 looks × 1440 + 1920: 41 slides; phone 390). scripts/_dvchecks.mjs: mnemonic, cooler open/close (click and Enter, slide unchanged), munadi, film (2 stops, end frame on click), arc (4 stops).
- Ruling: (user added three KVs to the project folder) new "Key visuals" slide after the insight (the deck's empty slide 2): the English KV large, the Gujarati and birthday KVs stacked beside it, each at its own shape. Sources stay out of git (/*.png); the site uses webp copies. The KVs spell the brand "Dawat" (deck, brief and bottles: "Davat") — flagged. 42 slides.
- Ruling: figures had the browser's default 40 px side margin (the Davat reset missed `figure`) — fixed; pictures on the idea and RAVION slides now use their full column.
- Ruling (2026-12-02): brand stays spelled **Davat** on the site. The KVs still print "Dawat"; the client will supply KVs with the Davat spelling later, so alt texts say "Davat".

## Round 5 (2026-12-02, team notes)
- **Key visuals:** replaced with the team's corrected files, which carry the Davat spelling; the Gujarati KV also has the corrected bottle shape.
  - "Davat Jeera King Party Advertisement" → dv-kv-main
  - "Davat Jeera Gujarati Party Celebration" → dv-kv-gujarati
  - "Davat Mango Birthday Party" → dv-kv-birthday
- **Logo:** re-cut from the IndiaMART source. The old cutout had sliced off the top of the white oval and its green border when the Hindi line was removed. The new one (1238×808) keeps the full oval and the ® on its dark disc. It is used on the opener, header, hub, cooler and close.
- **Opener cap:** the cap now hops up in view and tumbles down to rest left of the bottle. Before, it shot off past the header and faded, which read as "cut off". Ruling: it lands left so it stays clear of the presenter bar.
- **The Category slide:** removed the "And Davat?" moment (team: no meaning in the current flow). The brand wall stays. The slide is now a single build.
- **Order:** Brand positioning ("While the category celebrates togetherness…") now comes after the consumer insight and before the venn (Zone): Consumer → Positioning → Zone.
- **RAVION summary** (user ask): new slide 42 "Summary · RAVION" after the grand finale, before the shared close, with a "Summary" link in the RAVION nav. It uses the Davat summary's two-card layout.
  - Heading: the Creative Mandate line.
  - Idea 1 card: Phases 01–04 with the deck's notes.
  - Idea 2 card: Steps 1–3 and the finale.
  - All copy is from the deck. 43 slides total.
- **No Pratik Gandhi No party** (team note): Pratik Gandhi's photo (the team's still, 623×779, uncropped) now sits on the right above the Davat bot card, aligned to its left edge.
- **No Pratik Gandhi No party: three options for the client** (user: build all three; the client picks one and the other two go). Slides 15–17, each tagged "Option A/B/C of 3", with the same idea copy on the left.
  - **A · Davat inbox:**
    - Click 1: 8 invites flood in around his photo and the count climbs to 12,480.
    - Click 2: "Birthday · Rajkot" is picked and stamped ACCEPTED.
    - Click 3: "Rajkot · He's on his way.", confetti, fizz and dhol.
    - The Davat bot box is live: type a party and city, Send, and it flies into the pile (+1).
  - **B · Knock knock:**
    - A society-flat door (A-402) with a marigold toran and party light under it.
    - Click 1: knock knock. Click 2: the door swings open on him: "Surprise! 🎉", confetti, crack + fizz + party beat.
    - Clicking the door works too.
  - **C · Make your invite:**
    - A live invite card on his photo follows the form (party, city, when, why).
    - Click 1: a sample types itself in. Click 2: it's sent (stamp + whoosh).
    - The client can type their own and press Send.
  - **Code:** in src/sections/pratik.js. The deck now ignores keys typed into inputs. To keep one option, delete the other two `<section>`s and their entries in `own` (slides.js).
  - **Lines I wrote:** the invite list (party · city), "Accepted ✓", "Rajkot · He's on his way.", "Davat bot · try it", "Knock knock…", "Surprise! 🎉", "One party gets a guest they'll never forget." (from the old bot card), "The surprise visit", "Davat invite", the sample invite ("Kitty party · Vadodara · Saturday, 8 pm · Aao na, bhai! Davat chilled hai, bas aap missing ho."), "Sent ✓".
- **No Pratik Gandhi No party: the client chose the opening door** (user). The Davat inbox and Make-your-invite options are removed, along with their code and styles. One slide remains (slide 15): the door, with the team's new grey-suit photo of Pratik Gandhi (500×500 cutout on white, shown whole) behind it. Option tags are gone.
- **The film slide (slide 11)** (user): the "This is how India parties" key-visual image is replaced by the team's film, "davat music opt 1.mp4" (51 s, 1920×1080, 125 MB). It is encoded for the web at 1280×720, 9 MB, with sound. Poster frame and normal play controls; sound starts when it is played. It stops when you leave the slide. The film's controls keep the space key. The image file dv-kv.webp stays in the repo, unused.
- **RAVION real assets** (team: "change the logo and the opening can; take the red one"):
  - The opener's drawn SVG can is now the real RAVION Classic can ("Ravion Classic (1).png", a cutout). The crack and flood still start from its lid.
  - The eagle icon ("Ravion Icon Logo.png", trimmed to its edges) now appears in the RAVION header, above the opener's RAVION title, and on the close.
  - The name "RAVION" stays as type beside it: no wordmark file was supplied. The chrome lettering only exists on the cans and on POSTER _2.png, not as a cut-out. If the team sends it, swap the type for it.
  - The Jamun can and the poster are not used yet.
- **Team notes (2026-12-02, afternoon):**
  - **Order:** Consumer → Brand positioning → **The film** → Consumer · Category · Brand (Zone). The film used to sit among the ideas.
  - **The film slide shows only the film:** the VO lines, chip and end-frame card are gone (and their styles), and the film is as large as the screen allows.
  - **RAVION Idea 1 ("Five worlds…"):** the image is now the team's "Ravion Unleashed.png" (the three real cans under the eagle). The old five-can rv-kv.webp stays in the repo, unused.
  - **Brand positioning h2** (user; first edited in dist/index.html): "…no brand distinctly owns social occasions in Gujarat." (was "the party occasion").
  - **KVs:** the birthday KV is now "Davat Mozzy Mango Birthday Party.png", and the Gujarati KV is "abc.png" (the team's latest). The older files are replaced.
  - **RAVION Phase 3 (Unleash Your Tribe):** the image is now the team's "Steps.png" (Buy / Scan / Unlock with the three real cans), same 3:1 frame.
