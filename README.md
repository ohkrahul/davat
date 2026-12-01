# Davat: brand build-up pitch site

One pitch, three looks: Davat (`D:\ecco\Davat build up.docx`, brief slides 1–4, in the ECCO flow), a summary, then
RAVION (`D:\ecco\Ravion Creator Campaign.pptx`) in its own design. Looks pair up: Garba Night · Ultraviolet,
Pan-shop Poster · Sticker Bomb, Modern Ghar · Studio Chrome.

```
npm run dev        # http://localhost:5173/garba · /poster · /ghar  (this session runs it on :5181)
npm run build && npm run preview
npm run smoke      # all three looks, desktop + phone (URL= to test the dev server)
```

## Presenting
- Clicker, → / Space / Enter: next click; ←: back. **T** (or the look's name in the presenter bar): same slide, next look.
- **P**: presenter bar (on by default on localhost or with `?present`). Sound button mutes pop, fizz and dhol.
- Opener: click to pop the Davat Jeera. Category: click → "And Davat?". Zone: click → the circles meet (dhol) → click → manifesto.
- Hover a pack shot (after moving the mouse) to enlarge it.
- RAVION: click the can to crack it open (the site switches to RAVION). Hover/click a world to light it up.
  Unleash the Roar: press a world's Roar and cheer for 3 s (the browser asks for the microphone once; if refused,
  hold the button to roar). Anthem: click any sound to hear it; Play the anthem loops the beat; click squares to change it.

## Where things live
- `src/data/content.js`: the Ask, the 8 brands, playbook, behaviours (word for word from the brief).
- `src/data/ravion.js`: every RAVION list (word for word from the deck); world colours from the deck's images.
- `index.html`: slide markup; `src/variants/<look>.css/.js`: palette, type, motion; `src/styles/base.css`: shared layout.
- `src/sections/`: opener pop (`open.js`), three circles (`zone.js`), per-slide builds (`slides.js`);
  `ravion/`: can crack (`open.js`), worlds selector, roar meter, anthem beat pad. RAVION layouts: `src/styles/ravion.css`.
- `public/img/davat-*`: Davat logo and bottles from public listings (IndiaMART, adukan); `cmp-*`: competitor pack shots
  from coca-cola.com/in, BigBasket, JioMart and Hyperpure product pages.
